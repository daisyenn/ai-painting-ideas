"use client";

import { useState } from "react";

type QA = { question: string; answer: string };

type Suggestion = {
  summary: string;
  painting: {
    title: string;
    description: string;
    colors: string;
    composition: string;
  };
  comic: { title: string; panels: string[] };
  encouragement: string;
};

type Stage = "mood" | "question" | "result";

const STEP_LABELS = ["心情", "第一問", "第二問", "靈感"];
const PANEL_TAGS = ["起", "承", "轉", "合"];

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

  const currentStep = stage === "mood" ? 0 : stage === "result" ? 3 : questionNo;

  async function callInterview(nextHistory: QA[]) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood, history: nextHistory }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "發生錯誤");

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
    <main className="dappled flex-1">
      <div className="mx-auto max-w-3xl px-6 py-14">
        {/* 標題 */}
        <header className="text-center">
          <p className="font-display text-lg italic tracking-wider text-clay">The Studio</p>
          <h1 className="mt-2 text-4xl font-black tracking-[0.15em]">今日畫架</h1>
          <p className="mt-4 text-ink-soft">在畫架前坐下，說說今天吧。畫家就在後面聽著。</p>
        </header>

        {/* 進度 */}
        <ol className="mx-auto mt-10 flex max-w-md items-center justify-between">
          {STEP_LABELS.map((label, i) => (
            <li key={label} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-2">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border font-display text-sm transition-colors ${
                    i < currentStep
                      ? "border-ink bg-ink text-paper"
                      : i === currentStep
                        ? "border-clay bg-clay text-paper"
                        : "border-ink/30 text-ink/40"
                  }`}
                >
                  {["I", "II", "III", "IV"][i]}
                </span>
                <span className={`text-xs tracking-widest ${i <= currentStep ? "text-ink" : "text-ink/40"}`}>
                  {label}
                </span>
              </div>
              {i < STEP_LABELS.length - 1 && (
                <span className={`mx-2 mb-6 h-px flex-1 ${i < currentStep ? "bg-ink" : "bg-ink/20"}`} />
              )}
            </li>
          ))}
        </ol>

        {/* 對話紀錄 */}
        {history.length > 0 && (
          <section className="mt-12 space-y-5">
            <Note who="you">{mood}</Note>
            {history.map((qa, i) => (
              <div key={i} className="space-y-5">
                <Note who="master">{qa.question}</Note>
                <Note who="you">{qa.answer}</Note>
              </div>
            ))}
          </section>
        )}

        {/* 輸入心情 */}
        {stage === "mood" && (
          <form onSubmit={handleStart} className="rise mt-12">
            <Easel>
              <label htmlFor="mood" className="block text-xl font-semibold tracking-widest">
                今天的心情，是什麼顏色？
              </label>
              <p className="mt-2 text-sm text-ink-soft">隨意寫下就好，一句話或一段話都可以。</p>
              <textarea
                id="mood"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                rows={5}
                placeholder="例如：今天下雨，有點懶洋洋的，但中午吃到很好吃的拉麵……"
                className="mt-6 w-full resize-none border-0 border-b-2 border-ink/20 bg-[repeating-linear-gradient(transparent,transparent_35px,rgb(31_27_22/0.08)_36px)] bg-transparent px-1 text-lg leading-[36px] outline-none transition-colors placeholder:text-ink/35 focus:border-clay"
              />
              <SubmitButton loading={loading} disabled={!mood.trim()}>
                說給畫家聽
              </SubmitButton>
            </Easel>
          </form>
        )}

        {/* 回答問題 */}
        {stage === "question" && (
          <form key={questionNo} onSubmit={handleAnswer} className="rise mt-8">
            <Easel>
              <p className="font-display text-sm italic tracking-widest text-clay">
                Question {questionNo} of {totalQuestions}
              </p>
              <p className="mt-3 text-xl leading-9">
                                {question}
              </p>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                rows={4}
                autoFocus
                placeholder="寫下你的回答……"
                className="mt-6 w-full resize-none border-0 border-b-2 border-ink/20 bg-[repeating-linear-gradient(transparent,transparent_35px,rgb(31_27_22/0.08)_36px)] bg-transparent px-1 text-lg leading-[36px] outline-none transition-colors placeholder:text-ink/35 focus:border-clay"
              />
              <SubmitButton loading={loading} disabled={!answer.trim()}>
                {questionNo >= totalQuestions ? "請畫家給點建議" : "回答"}
              </SubmitButton>
            </Easel>
          </form>
        )}

        {/* 靈感處方 */}
        {stage === "result" && suggestion && (
          <section className="rise mt-14 space-y-12">
            <div className="text-center">
              <p className="font-display text-lg italic tracking-wider text-clay">A Note from the Studio</p>
              <p className="mx-auto mt-4 max-w-xl text-2xl leading-10">「{suggestion.summary}」</p>
            </div>

            {/* 單幅畫 */}
            <article className="frame bg-[#faf5ea] p-8 md:p-10">
              <p className="font-display text-sm italic tracking-widest text-clay">No. 1 — A Single Canvas</p>
              <h2 className="mt-2 text-2xl font-black tracking-wider">《{suggestion.painting.title}》</h2>
              <dl className="mt-6 space-y-5 border-t border-dashed border-ink/25 pt-6 leading-8">
                <Field label="畫面">{suggestion.painting.description}</Field>
                <Field label="色調">{suggestion.painting.colors}</Field>
                <Field label="構圖">{suggestion.painting.composition}</Field>
              </dl>
            </article>

            {/* 四格漫畫 */}
            <article>
              <p className="font-display text-sm italic tracking-widest text-shade">No. 2 — A Four-Panel Strip</p>
              <h2 className="mt-2 text-2xl font-black tracking-wider">《{suggestion.comic.title}》</h2>
              <div className="mt-6 grid gap-3 bg-canopy p-3 sm:grid-cols-2">
                {suggestion.comic.panels.map((panel, i) => (
                  <div key={i} className="min-h-40 bg-paper p-5">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-clay text-sm font-semibold text-paper">
                        {PANEL_TAGS[i] ?? i + 1}
                      </span>
                      <span className="font-display text-sm italic text-ink-soft">Panel {i + 1}</span>
                    </div>
                    <p className="mt-3 leading-8 text-ink-soft">{panel}</p>
                  </div>
                ))}
              </div>
            </article>

            <div className="border-y border-ink/15 py-8 text-center">
              <p className="text-lg leading-9">✶ {suggestion.encouragement} ✶</p>
              <button
                onClick={reset}
                className="mt-8 rounded-full border border-ink px-8 py-3 tracking-[0.2em] transition-colors hover:bg-ink hover:text-paper"
              >
                再畫一次心情
              </button>
            </div>
          </section>
        )}

        {error && (
          <p role="alert" className="mt-6 border-l-4 border-clay bg-clay/10 px-5 py-4 text-clay">
            {error}
          </p>
        )}
      </div>
    </main>
  );
}

function Easel({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative border border-ink/20 bg-[#faf5ea] p-8 shadow-[8px_8px_0_0_var(--color-canopy)] md:p-10">
      <span className="absolute -top-3 left-8 h-6 w-24 rotate-[-3deg] bg-sunlit/70" aria-hidden="true" />
      {children}
    </div>
  );
}

function Note({ who, children }: { who: "you" | "master"; children: React.ReactNode }) {
  const isYou = who === "you";
  return (
    <div className={`flex ${isYou ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] whitespace-pre-wrap px-5 py-3 leading-8 ${
          isYou
            ? "rotate-[0.6deg] bg-canopy text-paper"
            : "-rotate-[0.6deg] border border-ink/20 bg-[#faf5ea]"
        }`}
      >
        <span className={`mb-1 block font-display text-xs italic tracking-widest ${isYou ? "text-paper/70" : "text-clay"}`}>
          {isYou ? "You" : "畫家"}
        </span>
        {children}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[4rem_1fr] sm:gap-4">
      <dt className="font-semibold tracking-[0.3em] text-clay">{label}</dt>
      <dd className="text-ink-soft">{children}</dd>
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
      className="mt-8 w-full rounded-full bg-ink py-4 tracking-[0.25em] text-paper transition-colors hover:bg-clay disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-ink"
    >
      {loading ? (
        <span className="inline-flex items-center gap-3">
          <span className="h-2 w-2 animate-bounce rounded-full bg-sunlit" />
          畫家正在想……
        </span>
      ) : (
        children
      )}
    </button>
  );
}
