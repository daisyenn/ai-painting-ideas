"use client";

import { useSyncExternalStore } from "react";

// 使用者的 OpenAI 金鑰只存在這個瀏覽器的 localStorage
const STORAGE_KEY = "lingan-studio:openai-api-key";
const CHANGE_EVENT = "lingan-studio:api-key-change";
const OPEN_SETTINGS_EVENT = "lingan-studio:open-settings";

export function getApiKey(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setApiKey(key: string) {
  window.localStorage.setItem(STORAGE_KEY, key.trim());
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function clearApiKey() {
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage); // 其他分頁的變更
  window.addEventListener(CHANGE_EVENT, callback); // 本分頁的變更
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

/**
 * 目前儲存的金鑰。
 * undefined：還在伺服器端／尚未讀取瀏覽器；null：確定沒有金鑰；string：已設定。
 */
export function useApiKey(): string | null | undefined {
  return useSyncExternalStore<string | null | undefined>(subscribe, getApiKey, () => undefined);
}

/** 只顯示頭尾，例如 sk-pr…x7Qa */
export function maskKey(key: string) {
  return key.length <= 12 ? "•".repeat(key.length) : `${key.slice(0, 5)}…${key.slice(-4)}`;
}

/** 開啟設定對話框；reason 會顯示在對話框裡（例如「金鑰無效」） */
export function openSettings(reason?: string) {
  window.dispatchEvent(
    new CustomEvent<string | undefined>(OPEN_SETTINGS_EVENT, {
      detail: typeof reason === "string" ? reason : undefined,
    }),
  );
}

export function onOpenSettings(callback: (reason?: string) => void) {
  const handler = (e: Event) => callback((e as CustomEvent<string | undefined>).detail);
  window.addEventListener(OPEN_SETTINGS_EVENT, handler);
  return () => window.removeEventListener(OPEN_SETTINGS_EVENT, handler);
}
