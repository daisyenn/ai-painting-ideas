"use client";

import { openSettings, useApiKey } from "@/app/lib/apiKeyStore";

/** Header 上的金鑰設定按鈕：用鑰匙圖示加文字，直接說明狀態與用途 */
export default function SettingsButton() {
  const apiKey = useApiKey();
  const isSet = typeof apiKey === "string";

  return (
    <button
      type="button"
      onClick={() => openSettings()}
      title={isSet ? "查看或更換你的 OpenAI 金鑰" : "設定你的 OpenAI 金鑰，才能和畫家聊天"}
      className={`ink-thin flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 text-base transition-transform hover:-translate-y-0.5 ${
        isSet ? "bg-paper" : "pop-shadow-sm bg-clay font-bold text-paper"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="8" cy="15" r="4" />
        <path d="m10.8 12.2 8.7-8.7M16.5 6.5l2.5 2.5M14 9l2 2" />
      </svg>
      {isSet ? (
        <span className="flex items-center gap-1.5">
          金鑰已設定
          <span className="h-2 w-2 rounded-full border border-ink bg-leaf" aria-hidden="true" />
        </span>
      ) : (
        <span>設定金鑰</span>
      )}
    </button>
  );
}
