import OpenAI from "openai";
import { API_KEY_HEADER } from "@/app/lib/byok";

// 驗證使用者自備的金鑰是否有效：列出模型清單不會產生費用。
// 伺服器只把金鑰轉給 OpenAI，不儲存也不記錄。
export async function POST(request: Request) {
  const apiKey = request.headers.get(API_KEY_HEADER)?.trim();
  if (!apiKey) {
    return Response.json({ ok: false, error: "請先輸入金鑰。" }, { status: 400 });
  }

  try {
    await new OpenAI({ apiKey }).models.list();
    return Response.json({ ok: true });
  } catch (err) {
    if (err instanceof OpenAI.APIError && err.status === 401) {
      return Response.json(
        { ok: false, error: "OpenAI 不接受這組金鑰，請確認有完整複製（以 sk- 開頭）。" },
        { status: 401 },
      );
    }
    console.error("[/api/verify-key]", err instanceof OpenAI.APIError ? err.status : "unknown error");
    return Response.json(
      { ok: false, error: "暫時無法連線到 OpenAI 驗證，請稍後再試。" },
      { status: 502 },
    );
  }
}
