import OpenAI from "openai";
import { API_KEY_HEADER } from "@/app/lib/byok";

// 問答輪數：問滿這麼多題後，畫家就給出建議
const TOTAL_QUESTIONS = 2;
// 預設用最便宜的 gpt-5-nano；可在 .env.local 以 OPENAI_MODEL 覆寫
const MODEL = process.env.OPENAI_MODEL || "gpt-5-nano";

// gpt-5 系列是推理模型：不接受 temperature，並把推理強度調到最低以節省 token 與時間
// （gpt-5 / gpt-5-mini / gpt-5-nano 用 "minimal"，gpt-5.x 新版用 "none"）
function samplingOptions(temperature: number) {
  if (/^gpt-5-|^gpt-5$/.test(MODEL)) return { reasoning_effort: "minimal" as const };
  if (/^gpt-5\./.test(MODEL)) return { reasoning_effort: "none" as const };
  if (/^o\d/.test(MODEL)) return { reasoning_effort: "low" as const };
  return { temperature };
}

type QA = { question: string; answer: string };

type InterviewRequest = {
  mood: string;
  history: QA[];
};

const SYSTEM_PROMPT = `你是一位在畫室裡工作的資深畫家，像在畫架後面隨口和來訪者聊天，給出創作上的意見，幫助對方把今天的心情轉化為畫畫靈感。
請以畫家的口吻說話：自然、有點隨性、帶著對光影色彩的敏感，不要自稱 AI、大師或助理。
請一律使用繁體中文回覆，語氣親切、有畫面感，不要說教。`;

function buildContext(mood: string, history: QA[]) {
  const lines = [`使用者今天的心情描述：${mood}`];
  history.forEach((qa, i) => {
    lines.push(`第 ${i + 1} 題提問：${qa.question}`);
    lines.push(`使用者回答：${qa.answer}`);
  });
  return lines.join("\n");
}

function isValidBody(body: unknown): body is InterviewRequest {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  if (typeof b.mood !== "string" || !b.mood.trim()) return false;
  if (!Array.isArray(b.history)) return false;
  return b.history.every(
    (qa) =>
      qa &&
      typeof qa === "object" &&
      typeof (qa as QA).question === "string" &&
      typeof (qa as QA).answer === "string",
  );
}

// BYOK：使用者自備 OpenAI 金鑰，由前端以 API_KEY_HEADER 帶上。伺服器只拿來轉呼叫 OpenAI，不儲存也不記錄。
export async function POST(request: Request) {
  const apiKey = request.headers.get(API_KEY_HEADER)?.trim();
  if (!apiKey) {
    return Response.json(
      { error: "請先在「設定」中輸入你的 OpenAI API 金鑰。", code: "missing_api_key" },
      { status: 401 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "請求格式錯誤。" }, { status: 400 });
  }
  if (!isValidBody(body)) {
    return Response.json({ error: "請提供心情描述與正確的問答紀錄。" }, { status: 400 });
  }

  const { mood, history } = body;
  if (history.length > TOTAL_QUESTIONS) {
    return Response.json({ error: "問答紀錄超過題數上限。" }, { status: 400 });
  }

  const client = new OpenAI({ apiKey });
  const context = buildContext(mood.trim(), history);

  try {
    // 還沒問滿：繼續提問
    if (history.length < TOTAL_QUESTIONS) {
      const questionNo = history.length + 1;
      const completion = await client.chat.completions.create({
        model: MODEL,
        ...samplingOptions(0.9),
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: `${context}

現在請你提出第 ${questionNo} 題（共 ${TOTAL_QUESTIONS} 題）。
目的是更了解使用者今天發生的事、目前的心情或腦中的想法，好在之後給出畫畫靈感。
${questionNo > 1 ? "請順著使用者先前的回答輕輕延伸，不要重複問過的內容。" : ""}
提問規則：
- 開放式問題，讓使用者自由發揮，不要是「是／否」或選擇題
- 非常簡短：一句話，最多 20 個字
- 輕鬆口語，像朋友隨口問，不要一次問兩件事
- 只問感受、心情或發生的事，不要問顏色或要使用者自己想畫面——色彩與構圖由你在最後建議
只輸出這個問題本身，不要加編號、前言或其他說明。`,
          },
        ],
      });

      const question = completion.choices[0]?.message?.content?.trim();
      if (!question) throw new Error("Empty question from model");

      return Response.json({
        type: "question",
        questionNo,
        totalQuestions: TOTAL_QUESTIONS,
        question,
      });
    }

    // 已問滿：畫家給建議
    const completion = await client.chat.completions.create({
      model: MODEL,
      ...samplingOptions(1),
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "drawing_inspiration",
          strict: true,
          schema: {
            type: "object",
            additionalProperties: false,
            required: ["summary", "painting", "comic", "encouragement"],
            properties: {
              summary: { type: "string", description: "一句話總結使用者今天的心情" },
              painting: {
                type: "object",
                additionalProperties: false,
                required: ["title", "description", "colors", "composition"],
                properties: {
                  title: { type: "string" },
                  description: { type: "string" },
                  colors: { type: "string" },
                  composition: { type: "string" },
                },
              },
              comic: {
                type: "object",
                additionalProperties: false,
                required: ["title", "panels"],
                properties: {
                  title: { type: "string" },
                  panels: {
                    type: "array",
                    items: {
                      type: "object",
                      additionalProperties: false,
                      required: ["scene", "speaker", "dialogue", "sound"],
                      properties: {
                        scene: { type: "string", description: "這一格的畫面，一句話" },
                        speaker: { type: "string", description: "說話的角色，例如「我」「狗狗」；沒有對白時為空字串" },
                        dialogue: { type: "string", description: "對白，15 字內，不加引號；沒有時為空字串" },
                        sound: { type: "string", description: "狀聲詞，例如「咚！」「嘩～」；沒有時為空字串" },
                      },
                    },
                  },
                },
              },
              encouragement: { type: "string" },
            },
          },
        },
      },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `${context}

問答結束了。請根據以上內容，以畫家的身分給出畫畫建議：
- summary：一句話溫柔地總結使用者今天的心情
- painting：一幅單張畫的建議，包含 title（畫名）、description（畫面內容）、colors（建議色調）、composition（構圖建議）
  畫面要簡單、好下筆：只有一個主角或焦點，最多搭配一兩樣小物件，背景單純，不要堆疊很多元素或複雜場景。
  description 一到兩句話；colors 列出 2～3 種主要顏色即可；composition 一句話說明主角擺在哪裡。
- comic：一則直式四格漫畫，title 為標題（俏皮一點），panels 必須剛好 4 格，依序是起、承、轉、合
  要活潑、帶點幽默、讓人會心一笑：取材自使用者今天的小事，前三格鋪陳，第四格來個出乎意料但溫暖的反轉或吐槽。
  幽默要溫和友善，不嘲笑使用者。角色和場景保持簡單好畫。每一格：
    scene：畫面描述一句話（誰在哪裡、在做什麼、表情）
    speaker／dialogue：誰說了什麼。使用者本人一律寫「我」，不要寫「使用者」；dialogue 只放說出口的話，
      不要加「笑著說：」之類的動作描述，對白要短（15 字內）、口語、有個性；可以有一兩格沒有對白
    sound：適合的狀聲詞讓畫面更生動（例如「咚！」「啪噠啪噠」「嘆～」），沒有就留空，四格中至少用一次
- encouragement：一句鼓勵使用者動筆的話`,
        },
      ],
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) throw new Error("Empty suggestion from model");
    const suggestion = JSON.parse(raw);
    suggestion.comic.panels = suggestion.comic.panels.slice(0, 4);
    if (suggestion.comic.panels.length < 4) throw new Error("Comic has fewer than 4 panels");

    return Response.json({ type: "suggestion", suggestion });
  } catch (err) {
    // 只記錄狀態與訊息，避免把任何請求內容（含金鑰）寫進伺服器日誌
    if (err instanceof OpenAI.APIError) {
      console.error("[/api/interview] OpenAI error", err.status, err.code);
      if (err.status === 401) {
        return Response.json(
          { error: "這組 OpenAI API 金鑰無效，請到「設定」重新輸入。", code: "invalid_api_key" },
          { status: 401 },
        );
      }
      if (err.status === 429) {
        const quota = err.code === "insufficient_quota" || err.type === "insufficient_quota";
        return Response.json(
          {
            error: quota
              ? "這組金鑰的 OpenAI 額度不足，請到 OpenAI 帳戶儲值後再試。"
              : "請求太頻繁了，請稍等一下再試。",
          },
          { status: 429 },
        );
      }
    } else {
      console.error("[/api/interview]", err instanceof Error ? err.message : err);
    }
    return Response.json({ error: "畫家暫時離開畫架了，請稍後再試。" }, { status: 500 });
  }
}
