import OpenAI from "openai";
import type { KeyErrorCode } from "./byok";

// 僅供伺服器端（API route）使用的 OpenAI 共用設定與錯誤翻譯

// 預設用最便宜的 gpt-6-luna（gpt-5-nano 已於 2026-12-11 停用，官方指定的替代模型）；
// 可在 .env.local 或 Vercel 環境變數以 OPENAI_MODEL 覆寫
export const MODEL = process.env.OPENAI_MODEL || "gpt-6-luna";

// gpt-5 之後都是推理模型：不接受 temperature，並把推理強度調到最低以節省 token 與時間
// （舊的 gpt-5 / gpt-5-mini / gpt-5-nano 用 "minimal"；gpt-5.x 與 gpt-6 系列用 "none"）
export function samplingOptions(temperature: number) {
  if (/^gpt-5-|^gpt-5$/.test(MODEL)) return { reasoning_effort: "minimal" as const };
  if (/^gpt-5\.|^gpt-6/.test(MODEL)) return { reasoning_effort: "none" as const };
  if (/^o\d/.test(MODEL)) return { reasoning_effort: "low" as const };
  return { temperature };
}

export type FriendlyError = { status: number; error: string; code?: KeyErrorCode | "quota" | "rate_limit" | "openai_error" };

// 把 OpenAI 的錯誤翻成使用者看得懂、知道怎麼處理的訊息。
// BYOK 模式下每位訪客的金鑰權限、可用模型、額度都不同，所以要盡量說清楚原因。
export function describeOpenAIError(err: InstanceType<typeof OpenAI.APIError>): FriendlyError {
  const status = err.status ?? 500;
  const code = String(err.code ?? "");
  const message = String(err.message ?? "").toLowerCase();

  if (status === 401) {
    if (code === "expired_secret_key" || message.includes("expired")) {
      return { status: 401, code: "invalid_api_key", error: "這組 OpenAI API 金鑰已經過期，請到 OpenAI 建立新的金鑰，再到「設定」重新輸入。" };
    }
    if (message.includes("insufficient permissions") || message.includes("missing scopes")) {
      return {
        status: 403,
        code: "key_permission",
        error: "這組金鑰的權限不足，無法讓畫家回覆。請到 OpenAI 建立權限為「All」的金鑰（或在 Restricted 金鑰中開啟 Model capabilities 的寫入權限），再到「設定」重新輸入。",
      };
    }
    return { status: 401, code: "invalid_api_key", error: "這組 OpenAI API 金鑰無效，請到「設定」重新輸入。" };
  }

  if (status === 403) {
    if (message.includes("insufficient permissions") || message.includes("missing scopes")) {
      return {
        status: 403,
        code: "key_permission",
        error: "這組金鑰的權限不足，無法讓畫家回覆。請到 OpenAI 建立權限為「All」的金鑰（或在 Restricted 金鑰中開啟 Model capabilities 的寫入權限），再到「設定」重新輸入。",
      };
    }
    return {
      status: 403,
      code: "model_access",
      error: `這組金鑰所屬的 OpenAI 專案無法使用 ${MODEL} 模型。請到 OpenAI 後台的 Project → Limits 允許這個模型，或換一把其他專案的金鑰。`,
    };
  }

  if (status === 404 || code === "model_not_found") {
    return {
      status: 403,
      code: "model_access",
      error: `這組金鑰無法使用 ${MODEL} 模型（找不到模型或沒有使用權限）。請確認 OpenAI 專案允許這個模型，或換一把金鑰。`,
    };
  }

  if (status === 429) {
    const quota = code === "insufficient_quota" || err.type === "insufficient_quota";
    return quota
      ? { status: 429, code: "quota", error: "這組金鑰的 OpenAI 額度不足，請到 OpenAI 帳戶儲值後再試。" }
      : { status: 429, code: "rate_limit", error: "請求太頻繁了，請稍等一下再試。" };
  }

  if (status >= 500) {
    return { status: 502, code: "openai_error", error: `OpenAI 那邊暫時出了狀況（錯誤 ${status}），請稍後再試。` };
  }

  return {
    status: 502,
    code: "openai_error",
    error: `OpenAI 拒絕了這次請求（錯誤 ${status}${code ? `：${code}` : ""}）。請確認金鑰與 OpenAI 專案設定後再試。`,
  };
}
