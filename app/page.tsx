import Image from "next/image";
import Link from "next/link";
import heroPainting from "@/public/hero-painting.jpg";
import PaintingScene from "./components/PaintingScene";
import Parallax from "./components/Parallax";
import Reveal from "./components/Reveal";

const STEPS = [
  {
    no: "I",
    title: "訴說心情",
    en: "Confide",
    text: "寫下今天的心情，一句話也好，一段碎碎念也好。這是畫布上的第一筆底色。",
    color: "bg-clay",
  },
  {
    no: "II",
    title: "兩道提問",
    en: "Converse",
    text: "畫室裡的畫家會隔著畫架，隨口問你兩句——今天發生了什麼、心裡正想著什麼——把模糊的情緒描出輪廓。",
    color: "bg-leaf",
  },
  {
    no: "III",
    title: "靈感處方",
    en: "Compose",
    text: "畫家在速寫本上留下一幅畫的主題、色調與構圖，再附上一則讓人會心一笑的四格漫畫。",
    color: "bg-sky",
  },
];

export default function Home() {
  return (
    <main>
      {/* ── Hero ── */}
      <section className="dappled relative overflow-hidden">
        {/* 遠景：模糊的油畫色彩 */}
        <Parallax speed={0.35} className="pointer-events-none absolute -inset-y-[30%] inset-x-0 -z-10" >
          <Image
            src={heroPainting}
            alt=""
            fill
            sizes="100vw"
            className="scale-125 object-cover opacity-[0.13] blur-3xl"
          />
        </Parallax>
        {/* 中景：漂浮的光斑 */}
        <Parallax speed={-0.25} className="pointer-events-none absolute inset-0 -z-10">
          <span className="absolute left-[38%] top-[18%] h-40 w-64 rounded-full bg-sunlit/30 blur-3xl" />
          <span className="absolute left-[8%] top-[70%] h-28 w-44 rounded-full bg-mint/40 blur-2xl" />
        </Parallax>

        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-16 md:grid-cols-[1.1fr_1fr] md:pt-24">
          <Parallax speed={0.12}>
          <div className="rise">
            <p className="font-display text-lg italic tracking-wider text-clay">
              — Where morning light meets your everyday moods
            </p>
            <h1 className="mt-5 text-5xl font-black leading-[1.25] tracking-wide md:text-6xl">
              把今天的心情，
              <br />
              <span className="brush-underline">畫成一幅畫</span>。
            </h1>
            <p className="mt-8 max-w-md text-lg leading-9 text-ink-soft">
              就像早晨樹蔭下，牽著狗散步時忽然看見的那道光——
              靈感常藏在最平凡的日常裡。走進畫室說說今天，畫架後的畫家會給你一點建議，讓心情變成下一張畫，或是一則四格漫畫。
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href="/studio"
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 tracking-[0.2em] text-paper transition-colors hover:bg-clay"
              >
                走進畫室
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <a href="#process" className="text-sm tracking-widest text-ink-soft underline-offset-8 hover:underline">
                看看怎麼進行
              </a>
            </div>
          </div>
          </Parallax>

          <HeroArtwork />
        </div>

        {/* 跑馬燈 */}
        <div className="canvas-texture border-y border-canopy bg-canopy py-4">
          <p className="mx-auto max-w-6xl overflow-hidden whitespace-nowrap px-6 font-display text-xl italic tracking-wider text-sunlit/90">
            Oil on Canvas · Dappled Light · Morning Walk · Gouache · Ink · Comic Strip · Sketchbook · Plein Air · Oil on Canvas
          </p>
        </div>
      </section>

      {/* ── 走進畫裡（滾動展開） ── */}
      <PaintingScene />

      {/* ── About ── */}
      <section id="about" className="scroll-mt-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <SectionLabel no="01" en="About the Atelier" />
            <h2 className="mt-4 text-3xl font-semibold leading-snug md:text-4xl">
              靈感不是等來的，
              <br />
              是聊出來的。
            </h2>
          </Reveal>
          <Reveal delay={150} className="space-y-6 text-lg leading-9 text-ink-soft">
            <p>
              許多人拿起畫筆，卻卡在第一個問題：「今天要畫什麼？」
              靈感畫室相信，最好的題材其實一直都在——在你今天搭的那班公車、喝的那杯咖啡、心裡那一點說不清的悶。
            </p>
            <p>
              畫室深處，總有一位畫家在畫架後忙著。你說說今天，
              偶爾從畫架後探出頭來問一兩句，再隨手在速寫本上留下幾筆建議——
              把生活裡的小片段，轉譯成顏色、構圖與故事。
            </p>
            <blockquote className="border-l-2 border-clay pl-6 font-display text-2xl italic leading-relaxed text-ink">
              “Painting is just another way of keeping a diary.”
              <footer className="mt-2 text-base not-italic tracking-widest text-ink-soft">— Pablo Picasso</footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* ── Process ── */}
      <section id="process" className="scroll-mt-24 bg-paper-deep/50">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal>
            <SectionLabel no="02" en="The Process" />
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">三個步驟，從心情到畫布</h2>
          </Reveal>

          <ol className="mt-14 grid gap-8 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <Reveal
                as="li"
                key={step.no}
                delay={i * 140}
                className="group relative border border-ink/20 bg-paper p-8"
              >
                <span className={`absolute left-0 top-0 h-1.5 w-full ${step.color}`} />
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-5xl text-ink/25">{step.no}</span>
                  <span className="font-display text-sm italic tracking-widest text-ink-soft">{step.en}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-widest">{step.title}</h3>
                <p className="mt-4 leading-8 text-ink-soft">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Works ── */}
      <section id="works" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal>
            <SectionLabel no="03" en="What You Take Home" />
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">每一位來訪者，都會帶走兩份靈感處方</h2>
            <p className="mt-4 text-ink-soft">以下為示意範例，實際內容會依你的心情量身調配。</p>
          </Reveal>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {/* 單幅畫 */}
            <Reveal as="article" className="border border-ink/20 bg-paper p-8">
              <p className="font-display text-sm italic tracking-widest text-clay">No. 1 — A Single Canvas</p>
              <h3 className="mt-2 text-2xl font-semibold">單幅畫建議</h3>
              <div className="mt-6 border-t border-dashed border-ink/25 pt-6">
                <p className="text-lg font-semibold">《雨天裡的一碗熱湯》</p>
                <dl className="mt-4 space-y-3 text-sm leading-7 text-ink-soft">
                  <div className="flex gap-4">
                    <dt className="w-16 shrink-0 tracking-widest text-ink">畫面</dt>
                    <dd>窗外灰藍的雨絲，窗內一碗冒著白煙的拉麵，筷子靜靜擱在碗緣。</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="w-16 shrink-0 tracking-widest text-ink">色調</dt>
                    <dd className="flex items-center gap-2">
                      <Swatch c="#7f93a8" />
                      <Swatch c="#e8c98a" />
                      <Swatch c="#b8623e" />
                      冷灰藍襯暖黃湯色
                    </dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="w-16 shrink-0 tracking-widest text-ink">構圖</dt>
                    <dd>窗框切成三等分，熱湯置於右下黃金分割點。</dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            {/* 四格漫畫 */}
            <Reveal as="article" delay={160} className="border border-ink/20 bg-paper p-8">
              <p className="font-display text-sm italic tracking-widest text-shade">No. 2 — A Four-Panel Strip</p>
              <h3 className="mt-2 text-2xl font-semibold">四格漫畫劇本</h3>
              <div className="mt-6 grid grid-cols-2 gap-2 border-t border-dashed border-ink/25 pt-6">
                {[
                  ["起", "早上出門，發現忘了帶傘。"],
                  ["承", "雨越下越大，主角躲進拉麵店。"],
                  ["轉", "熱湯一入口，整個人亮了起來。"],
                  ["合", "走出店門，雨停了，彩虹掛在天邊。"],
                ].map(([k, t]) => (
                  <div key={k} className="aspect-[4/3] border-2 border-ink p-3">
                    <span className="font-semibold text-clay">{k}</span>
                    <p className="mt-1 text-sm leading-6 text-ink-soft">{t}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="px-6 pb-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden bg-canopy px-8 py-20 text-center text-paper md:px-16">
          <Parallax speed={0.3} className="pointer-events-none absolute -inset-y-[35%] inset-x-0">
            <Image
              src={heroPainting}
              alt=""
              fill
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="object-cover object-[center_70%] opacity-25 mix-blend-luminosity"
            />
          </Parallax>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-canopy/70 via-canopy/40 to-canopy/80" />
          <p className="relative font-display text-xl italic tracking-wider text-sunlit">The easel is ready.</p>
          <h2 className="relative mt-4 text-4xl font-black tracking-wide md:text-5xl">今天，畫什麼？</h2>
          <p className="relative mx-auto mt-6 max-w-lg leading-8 text-paper/80">
            只需要三分鐘，兩個問題，就能帶走屬於今天的創作靈感。
          </p>
          <Link
            href="/studio"
            className="relative mt-10 inline-flex items-center gap-3 rounded-full bg-paper px-10 py-4 tracking-[0.2em] text-ink transition-colors hover:bg-sunlit"
          >
            開始創作 →
          </Link>
        </div>
      </section>
    </main>
  );
}

function SectionLabel({ no, en }: { no: string; en: string }) {
  return (
    <p className="flex items-center gap-4 font-display text-sm italic tracking-[0.25em] text-ink-soft">
      <span className="text-clay">{no}</span>
      <span className="h-px w-10 bg-ink/30" />
      {en}
    </p>
  );
}

function Swatch({ c }: { c: string }) {
  return <span className="inline-block h-4 w-4 rounded-full border border-ink/20" style={{ background: c }} />;
}

function HeroArtwork() {
  return (
    <figure className="rise relative mx-auto w-full max-w-md [animation-delay:150ms]">
      <Parallax speed={0.18} className="absolute -right-6 -top-6 h-full w-full">
        <span aria-hidden="true" className="block h-full w-full bg-leaf/25" />
      </Parallax>
      <Parallax speed={-0.08} className="relative">
      <div className="frame relative rotate-[1deg] bg-canopy">
        <Image
          src={heroPainting}
          alt="油畫：早晨樹蔭下，一位戴白帽的女子牽著長毛小狗散步，陽光穿過樹葉灑落在小路上"
          sizes="(min-width: 768px) 448px, 90vw"
          preload
          className="block h-auto w-full"
        />
      </div>
      </Parallax>
      <figcaption className="mt-8 text-center font-display text-sm italic tracking-widest text-ink-soft">
        《早晨散步》 · oil on canvas
      </figcaption>
    </figure>
  );
}
