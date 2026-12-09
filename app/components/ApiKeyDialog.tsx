"use client";

import { useEffect, useRef, useState } from "react";
import { API_KEY_HEADER } from "@/app/lib/byok";
import { clearApiKey, maskKey, onOpenSettings, setApiKey, useApiKey } from "@/app/lib/apiKeyStore";

type Status = { kind: "idle" } | { kind: "checking" } | { kind: "error"; message: string } | { kind: "ok"; message: string };

/** 全站共用的「設定」對話框：說明 BYOK，並讓使用者輸入、測試、更換或移除自己的 OpenAI API 金鑰 */
export default function ApiKeyDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const savedKey = useApiKey();
  const [draft, setDraft] = useState("");
  const [reveal, setReveal] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [reason, setReason] = useState("");

  useEffect(
    () =>
      onOpenSettings((why) => {
        setDraft("");
        setReveal(false);
        setStatus({ kind: "idle" });
        setReason(why ?? "");
        dialogRef.current?.showModal();
      }),
    [],
  );

  function close() {
    dialogRef.current?.close();
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const key = draft.trim();
    if (!key || status.kind === "checking") return;

    setStatus({ kind: "checking" });
    try {
      const res = await fetch("/api/verify-key", { method: "POST", headers: { [API_KEY_HEADER]: key } });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({ kind: "error", message: data.error || "金鑰驗證失敗。" });
        return;
      }
    } catch {
      setStatus({ kind: "error", message: "網路連線有問題，請稍後再試。" });
      return;
    }

    setApiKey(key);
    setDraft("");
    setReason("");
    setStatus({ kind: "ok", message: "金鑰有效，已儲存在這個瀏覽器。可以開始和畫家聊聊了！" });
  }

  function handleClear() {
    clearApiKey();
    setStatus({ kind: "ok", message: "已從這個瀏覽器移除金鑰。" });
  }

  const trimmed = draft.trim();
  const looksOdd = trimmed !== "" && !trimmed.startsWith("sk-");

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="api-key-title"
      className="ink m-auto max-h-[90vh] w-[min(94vw,38rem)] overflow-y-auto bg-paper p-0 text-ink shadow-[10px_10px_0_0_var(--color-canopy)] backdrop:bg-canopy/60 backdrop:backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === dialogRef.current) close(); // 點背景關閉
      }}
    >
      <form onSubmit={handleSave} className="p-7 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-sm italic tracking-widest text-clay">Settings · Bring Your Own Key</p>
            <h2 id="api-key-title" className="mt-1 text-2xl font-black tracking-wider">
              設定你的 OpenAI 金鑰
            </h2>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="關閉"
            className="-mr-2 -mt-1 h-9 w-9 shrink-0 rounded-full text-xl text-ink-soft hover:bg-ink/5 hover:text-ink"
          >
            ×
          </button>
        </div>

        <p className="mt-4 leading-7 text-ink-soft">
          靈感畫室不向你收費。畫家是透過
          <strong className="font-semibold text-ink">你自己的 OpenAI 帳戶</strong>
          來回覆你，所以需要一組 OpenAI API 金鑰；費用由 OpenAI 直接向你的帳戶計算。
        </p>

        {/* 隱私保證 */}
        <div className="mt-5 flex gap-4 border border-leaf/40 bg-leaf/10 px-5 py-4">
          <svg viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0 text-leaf" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" />
            <path d="m8.8 12.2 2.2 2.2 4.3-4.6" />
          </svg>
          <div className="text-sm leading-7">
            <p className="font-semibold tracking-wider text-ink">放心使用：網站不會記住你的金鑰</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-4 text-ink-soft marker:text-leaf">
              <li>我們的伺服器不儲存、不記錄你的金鑰，也沒有任何資料庫保存它。</li>
              <li>金鑰只留在你自己的瀏覽器裡，只有在請畫家回覆時，才轉交給 OpenAI 使用。</li>
              <li>隨時可以一鍵移除；也能到 OpenAI 停用這組金鑰。</li>
            </ul>
          </div>
        </div>

        {reason && (
          <p role="alert" className="mt-5 border-l-2 border-clay bg-clay/10 px-4 py-3 text-sm text-clay">
            {reason}
          </p>
        )}

        {/* 目前狀態 */}
        <div
          className={`mt-5 flex items-center gap-3 border-l-2 px-4 py-3 text-sm ${
            savedKey ? "border-leaf bg-leaf/10" : "border-ink/30 bg-ink/5"
          }`}
        >
          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${savedKey ? "bg-leaf" : "bg-clay"}`} />
          {savedKey ? (
            <span>
              已設定，目前使用 <code className="font-mono">{maskKey(savedKey)}</code>
            </span>
          ) : (
            <span>尚未設定金鑰。照下面的步驟取得一組，貼上後按「儲存並測試」。</span>
          )}
        </div>

        {/* 取得金鑰的步驟 */}
        <details open={!savedKey} className="group mt-6 border border-ink/15 bg-paper/60">
          <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-semibold tracking-wider">
            還沒有金鑰？三個步驟取得
            <span className="text-ink-soft transition-transform group-open:rotate-180">⌄</span>
          </summary>
          <ol className="space-y-4 px-4 pb-5 text-sm leading-7 text-ink-soft">
            <Step n={1}>
              登入{" "}
              <ExtLink href="https://platform.openai.com/">OpenAI 開發者平台</ExtLink>
              （沒有帳號就先註冊）。注意：這和 ChatGPT 訂閱是分開的，ChatGPT Plus 不包含 API 額度。
            </Step>
            <Step n={2}>
              到 <ExtLink href="https://platform.openai.com/settings/organization/billing">Billing（帳單）</ExtLink>
              {" "}儲值少量額度。沒有額度時，金鑰雖然有效，畫家也無法回覆。
            </Step>
            <Step n={3}>
              到 <ExtLink href="https://platform.openai.com/api-keys">API keys</ExtLink> 按「Create new secret
              key」，複製以 <code className="font-mono text-ink">sk-</code> 開頭的金鑰，貼到下方。
              <span className="block text-clay">金鑰只會顯示一次，請直接複製貼上。</span>
            </Step>
          </ol>
        </details>

        {/* 輸入 */}
        <label htmlFor="api-key-input" className="mt-6 block text-sm font-semibold tracking-widest">
          {savedKey ? "更換金鑰" : "貼上你的金鑰"}
        </label>
        <div className="mt-2 flex gap-2">
          <input
            id="api-key-input"
            type={reveal ? "text" : "password"}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              if (status.kind !== "checking") setStatus({ kind: "idle" });
            }}
            placeholder="sk-..."
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 border border-ink/25 bg-paper px-3 py-2.5 font-mono text-sm outline-none focus:border-clay"
          />
          <button
            type="button"
            onClick={() => setReveal((v) => !v)}
            className="shrink-0 border border-ink/25 px-3 text-sm text-ink-soft hover:border-ink hover:text-ink"
          >
            {reveal ? "隱藏" : "顯示"}
          </button>
        </div>
        {looksOdd && (
          <p className="mt-2 text-sm text-clay">OpenAI 的金鑰通常以「sk-」開頭，請確認是否貼對了。</p>
        )}

        {status.kind === "error" && (
          <p role="alert" className="mt-3 text-sm text-clay">
            ✕ {status.message}
          </p>
        )}
        {status.kind === "ok" && (
          <p role="status" className="mt-3 text-sm text-leaf">
            ✓ {status.message}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          {savedKey ? (
            <button
              type="button"
              onClick={handleClear}
              className="text-sm text-ink-soft underline-offset-4 hover:text-clay hover:underline"
            >
              從這個瀏覽器移除金鑰
            </button>
          ) : (
            <span />
          )}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={close}
              className="rounded-full border border-ink/30 px-5 py-2 text-sm tracking-widest hover:border-ink"
            >
              {status.kind === "ok" ? "完成" : "關閉"}
            </button>
            <button
              type="submit"
              disabled={!trimmed || status.kind === "checking"}
              className="rounded-full bg-ink px-6 py-2 text-sm tracking-widest text-paper transition-colors hover:bg-clay disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-ink"
            >
              {status.kind === "checking" ? "測試中…" : "儲存並測試"}
            </button>
          </div>
        </div>

        {/* 常見問題 */}
        <div className="mt-8 space-y-2 border-t border-dashed border-ink/25 pt-6">
          <Faq q="金鑰存在哪裡？安全嗎？">
            網站不會記住你的金鑰：它只存在<strong className="font-semibold text-ink">你自己的瀏覽器</strong>
            （localStorage）。只有在你請畫家回覆時，會隨請求經過我們的伺服器轉交給 OpenAI；伺服器只轉交，不保存、也不寫進任何紀錄。
            <br />
            建議：不要在公用電腦上儲存金鑰；用完可以按「從這個瀏覽器移除金鑰」；如果擔心外洩，隨時可以到 OpenAI
            的 API keys 頁面刪除這組金鑰。
          </Faq>
          <Faq q="大概要花多少錢？">
            每次完整聊一輪（兩個問題＋最後的建議）只會用到幾千個 token，以目前使用的小型模型計算，通常不到新台幣 1
            毛錢。實際價格以 OpenAI 公告為準，你也可以在 OpenAI 的 Billing 頁面設定每月使用上限。
          </Faq>
          <Faq q="換一台電腦或瀏覽器怎麼辦？">
            金鑰只存在目前的瀏覽器，換裝置、換瀏覽器或清除瀏覽資料後，需要重新貼上一次。
          </Faq>
        </div>
      </form>
    </dialog>
  );
}

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-canopy font-display text-xs text-paper">
        {n}
      </span>
      <span>{children}</span>
    </li>
  );
}

function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="text-clay underline underline-offset-4 hover:text-ink">
      {children}
      <span className="sr-only">（另開新視窗）</span>
    </a>
  );
}

function Faq({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <details className="group">
      <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-sm font-semibold tracking-wider">
        {q}
        <span className="text-ink-soft transition-transform group-open:rotate-180">⌄</span>
      </summary>
      <p className="pb-3 text-sm leading-7 text-ink-soft">{children}</p>
    </details>
  );
}
