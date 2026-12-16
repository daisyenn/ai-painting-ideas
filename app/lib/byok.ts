// BYOK（Bring Your Own Key）共用常數：前後端都會用到
export const API_KEY_HEADER = "x-openai-key";

// 金鑰相關的錯誤代碼：前端看到這些 code 時會打開「設定」，讓使用者換一把金鑰
export const KEY_ERROR_CODES = ["missing_api_key", "invalid_api_key", "key_permission", "model_access"] as const;

export type KeyErrorCode = (typeof KEY_ERROR_CODES)[number];

export function isKeyErrorCode(code: unknown): code is KeyErrorCode {
  return typeof code === "string" && (KEY_ERROR_CODES as readonly string[]).includes(code);
}
