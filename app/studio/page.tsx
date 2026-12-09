"use client";

import { useState } from "react";
import { API_KEY_HEADER } from "@/app/lib/byok";
import { getApiKey, openSettings, useApiKey } from "@/app/lib/apiKeyStore";
import ComicStrip, { type ComicPanel } from "@/app/components/ComicStrip";
import { Cloud, FallingLeaves, Leaf, Pencil, Squiggle } from "@/app/components/Doodles";

type QA = { question: string; answer: string };

type Suggestion = {
  summary: string;
  painting: {
    title: string;
    description: string;
    colors: string;
    composition: string;
  };
  comic: { title: string; panels: ComicPanel[] };
  encouragement: string;
};

type Stage = "mood" | "question" | "result";

const STEP_LABELS = ["心情", "第一問", "第二問", "靈感"];

export default function StudioPage() {
  const [stage, setStage] = useState<Stage>("mood");
  const [mood, setMood] = useState("");
  const [history, setHistory] = useState<QA[]>([]);
  const [question, setQuestion] = useState("");
  const [questionNo, setQuestionNo] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(2);
  const [answer, setAnswer] = useState("");
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const apiKey = useApiKey();

  const currentStep = stage === "mood" ? 0 : stage === "result" ? 3 : questionNo;

  async function callInterview(nextHistory: QA[]) {
    const key = getApiKey();
    if (!key) {
      setError("請先設定你的 OpenAI API 金鑰。");
      openSettings("請先設定你的 OpenAI API 金鑰，畫家才能開始。");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json", [API_KEY_HEADER]: key },
        body: JSON.stringify({ mood, history: nextHistory }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.code === "missing_api_key" || data.code === "invalid_api_key") openSettings(data.error);
        throw new Error(data.error || "發生錯誤");
      }

      setHistory(nextHistory);
      if (data.type === "question") {
        setQuestion(data.question);
        setQuestionNo(data.questionNo);
        setTotalQuestions(data.totalQuestions);
        setAnswer("");
        setStage("question");
      } else {
        setSuggestion(data.suggestion);
        setStage("result");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "發生錯誤");
    } finally {
      setLoading(false);
    }
  }

  function handleStart(e: React.FormEvent) {
    e.preventDefault();
    if (!mood.trim() || loading) return;
    callInterview([]);
  }

  function handleAnswer(e: React.FormEvent) {
    e.preventDefault();
    if (!answer.trim() || loading) return;
    callInterview([...history, { question, answer: answer.trim() }]);
  }

  function reset() {
    setStage("mood");
    setMood("");
    setHistory([]);
    setQuestion("");
    setQuestionNo(0);
    setAnswer("");
    setSuggestion(null);
    setError("");
  }

  return (
    <main className="relative isolate flex-1 overflow-hidden">
      <FallingLeaves count={10} />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        {/* 標題 */}
        <header className="text-center">
          <p className="font-display text-2xl text-ink-soft">welcome to the studio!</p>
          <h1 className="mt-1 text-5xl font-bold tracking-[0.12em] text-clay">
            今日畫架
          </h1>
          <p className="mt-3 text-lg">在畫架前坐下，說說今天吧。畫家就在後面聽著。</p>
        </header>

        {/* 尚未設定金鑰的提示（瀏覽器確認沒有金鑰後才顯示） */}
        {apiKey === null && (
          <div className="ink pop-shadow-sm mx-auto mt-8 max-w-xl -rotate-[0.6deg] bg-butter px-6 py-5">
            <p className="text-lg font-bold">開始前，需要一組你自己的 OpenAI API 金鑰</p>
            <p className="mt-2 leading-7 text-ink-soft">
              靈感畫室不收費，畫家會透過你的 OpenAI 帳戶回覆。設定一次大約 2 分鐘，每聊一輪通常不到新台幣 1 毛。
            </p>
            <p className="mt-2 flex items-center gap-2 font-bold text-leaf">
              <span aria-hidden="true">✓</span>
              放心使用：網站不會記住你的金鑰，它只留在你自己的瀏覽器裡。
            </p>
            <button
              type="button"
              onClick={() => openSettings()}
              className="ink-thin pop-shadow-sm mt-4 bg-clay px-5 py-1.5 font-bold text-paper transition-transform hover:-translate-y-0.5"
            >
              設定金鑰 →
            </button>
          </div>
        )}

        {/* 進度 */}
        <ol className="mx-auto mt-10 flex max-w-md items-center justify-between">
          {STEP_LABELS.map((label, i) => (
            <li key={label} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full border-[1.6px] border-ink font-display text-xl transition-all ${
                    i < currentStep
                      ? "bg-leaf text-paper"
                      : i === currentStep
                        ? "scale-110 bg-sunlit"
                        : "bg-paper text-ink/40"
                  }`}
                >
                  {i < currentStep ? "✓" : i + 1}
                </span>
                <span className={`text-sm ${i <= currentStep ? "font-bold" : "text-ink/45"}`}>{label}</span>
              </div>
              {i < STEP_LABELS.length - 1 && (
                <span
                  className={`mx-1.5 mb-6 h-0 flex-1 border-t-[1.6px] ${i < currentStep ? "border-ink" : "border-dashed border-ink/30"}`}
                />
              )}
            </li>
          ))}
        </ol>

        {/* 對話紀錄 */}
        {history.length > 0 && (
          <section className="mt-12 space-y-6">
            <Say who="you">{mood}</Say>
            {history.map((qa, i) => (
              <div key={i} className="space-y-6">
                <Say who="artist">{qa.question}</Say>
                <Say who="you">{qa.answer}</Say>
              </div>
            ))}
          </section>
        )}

        {/* 輸入心情 */}
        {stage === "mood" && (
          <form onSubmit={handleStart} className="rise mt-12">
            <Panel>
              <label htmlFor="mood" className="caption inline-block -rotate-1 text-2xl font-bold">
                現在的你，感覺怎麼樣？
              </label>
              <p className="mt-3">隨意寫下就好，一句話或一段話都可以。</p>
              <textarea
                id="mood"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                rows={5}
                placeholder="例如：今天下雨，有點懶洋洋的，但中午吃到很好吃的拉麵……"
                className={TEXTAREA}
              />
              <SubmitButton loading={loading} disabled={!mood.trim()}>
                說給畫家聽 →
              </SubmitButton>
            </Panel>
          </form>
        )}

        {/* 回答問題 */}
        {stage === "question" && (
          <form key={questionNo} onSubmit={handleAnswer} className="rise mt-10">
            <p className="mb-3 font-display text-xl text-ink-soft">
              question {questionNo} of {totalQuestions}
            </p>
            <div className="pop-in mb-8 flex items-end gap-3">
              <ArtistAvatar />
              <p className="bubble max-w-[85%] text-xl font-bold leading-9">{question}</p>
            </div>
            <Panel>
              <label htmlFor="answer" className="font-bold">
                你的回答
              </label>
              <textarea
                id="answer"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                rows={4}
                autoFocus
                placeholder="寫下你的回答……"
                className={TEXTAREA}
              />
              <SubmitButton loading={loading} disabled={!answer.trim()}>
                {questionNo >= totalQuestions ? "請畫家給點建議 ✨" : "回答 →"}
              </SubmitButton>
            </Panel>
          </form>
        )}

        {/* 靈感處方 */}
        {stage === "result" && suggestion && (
          <section className="mt-14 space-y-14">
            <div className="pop-in flex flex-col items-center gap-4 text-center">
              <p className="font-display text-2xl text-ink-soft">a note from the studio</p>
              <div className="flex items-end gap-3">
                <ArtistAvatar />
                <p className="bubble max-w-xl text-xl font-bold leading-9">{suggestion.summary}</p>
              </div>
            </div>

            {/* 單幅畫：速寫本 */}
            <article className="ink pop-shadow pop-in relative bg-paper p-7 sm:p-9" style={{ "--tilt": "-0.8deg" } as React.CSSProperties}>
              <span className="absolute -top-3 left-10 h-6 w-24 rotate-[-4deg] bg-sunlit/80" aria-hidden="true" />
              <p className="font-display text-xl text-clay">no.1 — a single painting</p>
              <h2 className="mt-1 text-3xl font-bold">《{suggestion.painting.title}》</h2>
              <Squiggle className="mt-2 h-3 w-24" />
              <dl className="mt-6 space-y-4 text-lg leading-8">
                <Field label="畫面">{suggestion.painting.description}</Field>
                <Field label="色調">{suggestion.painting.colors}</Field>
                <Field label="構圖">{suggestion.painting.composition}</Field>
              </dl>
              <Leaf className="absolute -bottom-4 -right-3 h-10 w-10 rotate-12" color="#9cc28c" />
            </article>

            {/* 直式四格漫畫 */}
            <article>
              <p className="mb-3 text-center font-display text-xl text-ink-soft">no.2 — a 4-panel comic strip</p>
              <ComicStrip title={suggestion.comic.title} panels={suggestion.comic.panels} />
            </article>

            <div className="text-center">
              <p className="caption ink-thin inline-block rotate-1 px-5 py-3 text-xl font-bold">✿ {suggestion.encouragement} ✿</p>
              <div className="mt-8">
                <button
                  onClick={reset}
                  className="ink pop-shadow bg-sunlit px-8 py-3 text-lg font-bold transition-transform hover:-translate-y-1 active:translate-y-0.5 active:shadow-none"
                >
                  再畫一次心情 ↺
                </button>
              </div>
            </div>
          </section>
        )}

        {error && (
          <p role="alert" className="ink-thin mt-6 bg-clay/15 px-5 py-4 font-bold text-clay">
            {error}
          </p>
        )}
      </div>
    </main>
  );
}

const TEXTAREA =
  "ink-thin mt-5 w-full resize-none bg-white px-4 py-3 text-lg leading-8 outline-none transition-shadow placeholder:text-ink/35 focus:shadow-[3px_4px_0_0_var(--color-clay)]";

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="panel ink pop-shadow bg-sky p-6 pb-14 sm:p-8 sm:pb-16">
      <Cloud className="pointer-events-none absolute right-4 top-4 h-10 w-16" />
      <div className="relative">{children}</div>
      <div className="leaf-ground absolute inset-x-0 bottom-0 h-6 border-t-[1.6px] border-ink bg-grass" aria-hidden="true" />
    </div>
  );
}

function ArtistAvatar() {
  return (
    <span className="flex shrink-0 flex-col items-center gap-0.5" aria-hidden="true">
      <span className="flex h-14 w-14 items-center justify-center rounded-full border-[1.6px] border-ink bg-paper">
        <Pencil className="h-9 w-9" />
      </span>
      <span className="text-xs font-bold">畫家</span>
    </span>
  );
}

function Say({ who, children }: { who: "you" | "artist"; children: React.ReactNode }) {
  if (who === "artist") {
    return (
      <div className="flex items-end gap-3">
        <ArtistAvatar />
        <p className="bubble max-w-[80%] whitespace-pre-wrap text-lg">{children}</p>
      </div>
    );
  }
  return (
    <div className="flex justify-end">
      <p className="bubble bubble-right max-w-[80%] whitespace-pre-wrap bg-butter text-lg ">
        <span className="mr-1 text-xs text-ink-soft">我：</span>
        {children}
      </p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[3.5rem_1fr] sm:gap-4">
      <dt className="font-bold text-clay">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function SubmitButton({
  loading,
  disabled,
  children,
}: {
  loading: boolean;
  disabled: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      disabled={loading || disabled}
      className="ink pop-shadow mt-6 w-full bg-sunlit py-3.5 text-xl font-bold transition-transform enabled:hover:-translate-y-1 enabled:active:translate-y-0.5 enabled:active:shadow-none disabled:cursor-not-allowed disabled:opacity-50"
    >
      {loading ? (
        <span className="inline-flex items-center gap-3">
          <Pencil className="wiggle h-7 w-7" />
          畫家正在想……
        </span>
      ) : (
        children
      )}
    </button>
  );
}
