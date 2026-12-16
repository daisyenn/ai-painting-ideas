import OpenAI from "openai";
import { API_KEY_HEADER } from "@/app/lib/byok";
import { describeOpenAIError, MODEL, samplingOptions } from "@/app/lib/openaiServer";

// 驗證使用者自備的金鑰：實際用畫家會用的模型產生一個極短的回覆。
// 只列出模型清單不夠——權限受限的金鑰也能列清單，卻無法產生回覆。
// 這次呼叫只用到幾個 token，費用幾乎為零。伺服器只把金鑰轉給 OpenAI，不儲存也不記錄。
export async function POST(request: Request) {
  const apiKey = request.headers.get(API_KEY_HEADER)?.trim();
  if (!apiKey) {
    return Response.json({ ok: false, error: "請先輸入金鑰。" }, { status: 400 });
  }

  try {
    await new OpenAI({ apiKey }).chat.completions.create({
      model: MODEL,
      ...samplingOptions(0),
      max_completion_tokens: 16,
      messages: [{ role: "user", content: "回覆「好」。" }],
    });
    return Response.json({ ok: true });
  } catch (err) {
    if (err instanceof OpenAI.APIError) {
      console.error("[/api/verify-key] OpenAI error", err.status, err.code);
      const { status, error, code } = describeOpenAIError(err);
      // 額度不足或太頻繁時金鑰本身沒問題，但仍無法使用，一樣不存
      return Response.json({ ok: false, error, code }, { status });
    }
    console.error("[/api/verify-key]", err instanceof Error ? err.message : "unknown error");
    return Response.json(
      { ok: false, error: "暫時無法連線到 OpenAI 驗證，請稍後再試。" },
      { status: 502 },
    );
  }
}
