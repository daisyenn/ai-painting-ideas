import Image from "next/image";
import Link from "next/link";
import heroPainting from "@/public/hero-watercolor.jpg";
import ComicStrip, { type ComicPanel } from "./components/ComicStrip";
import { Bulb, Cloud, FallingLeaves, Leaf, Pencil, Sparkle, Squiggle, TalkBubbles } from "./components/Doodles";
import PaintingScene from "./components/PaintingScene";
import Parallax from "./components/Parallax";
import Reveal from "./components/Reveal";

const STEPS = [
  {
    no: 1,
    title: "說說心情",
    text: "寫下現在的感覺，一句話也好，一段碎碎念也好。",
    art: <TalkBubbles className="h-20 w-24" />,
    sky: "bg-sky",
    tilt: "-1deg",
  },
  {
    no: 2,
    title: "畫家問兩句",
    text: "畫家從畫架後探出頭，隨口問你兩個小問題。",
    art: <div className="thought bubble px-5 py-2 font-display text-3xl">？！</div>,
    sky: "bg-butter",
    tilt: "0.8deg",
  },
  {
    no: 3,
    title: "帶走靈感",
    text: "收到一幅畫的題材，和一則讓人會心一笑的直式四格漫畫。",
    art: <Bulb className="h-24 w-20" />,
    sky: "bg-mint",
    tilt: "-0.6deg",
  },
];

const SAMPLE: { title: string; panels: ComicPanel[] } = {
  title: "一萬步的約定",
  panels: [
    { scene: "主人一早換好運動鞋，鬥志滿滿地站在門口。", speaker: "我", dialogue: "今天要走一萬步！", sound: "" },
    { scene: "狗狗慢吞吞走出來，伸了一個超長的懶腰。", speaker: "", dialogue: "", sound: "哈～啊" },
    { scene: "才走到第一棵樹，狗狗就一屁股坐下不動了。", speaker: "我", dialogue: "……這才第 37 步耶？", sound: "咚" },
    { scene: "最後主人抱著狗回家，計步器顯示：52 步。", speaker: "狗狗", dialogue: "今天也好充實呢。", sound: "嗶！" },
  ],
};

export default function Home() {
  return (
    <main>
      {/* ── 開場：週日漫畫版面 ── */}
      <section className="relative isolate overflow-hidden">
        <FallingLeaves count={14} />
        <Parallax speed={0.3} className="pointer-events-none absolute inset-0 -z-10">
          <Cloud className="absolute left-[4%] top-[12%] h-14 w-24 opacity-90" />
          <Cloud className="absolute right-[6%] top-[62%] h-12 w-20 opacity-90" />
        </Parallax>

        <div className="mx-auto grid max-w-6xl gap-5 px-4 pb-14 pt-10 sm:px-6 md:grid-cols-[1.25fr_1fr] md:pt-14">
          {/* 標題格 */}
          <div className="panel ink pop-shadow rise flex flex-col justify-between bg-sky p-7 pb-12 sm:p-10 sm:pb-14">
            <Parallax speed={-0.15} className="pointer-events-none absolute inset-0">
              <Cloud className="absolute right-6 top-6 h-12 w-20" />
              <Sparkle className="wiggle absolute bottom-[30%] right-[8%] h-7 w-7" />
              <Cloud className="absolute bottom-24 right-10 h-10 w-16" />
            </Parallax>

            <div className="relative">
              <p className="font-display text-2xl text-ink-soft">a little studio for your everyday moods</p>
              <h1 className="mt-4 text-5xl font-bold leading-[1.2] text-clay sm:text-6xl">
                把今天的心情，
                <br />
                <span className="text-ink">
                  畫成<span className="marker">一幅畫</span>！
                </span>
              </h1>
              <p className="caption mt-7 max-w-md text-base leading-8 sm:text-lg">
                就像早晨樹蔭下，牽著狗散步時忽然看見的那道光——靈感常藏在最平凡的日常裡。說說今天，畫架後的畫家會給你一點建議：一幅畫，或一則四格漫畫。
              </p>
            </div>

            <div className="relative mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/studio"
                className="ink pop-shadow group inline-flex items-center gap-2 bg-sunlit px-7 py-3 text-xl font-bold transition-transform hover:-translate-y-1 active:translate-y-0.5 active:shadow-none"
              >
                走進畫室
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <a href="#process" className="font-display text-xl underline decoration-clay decoration-wavy underline-offset-4">
                how does it work?
              </a>
            </div>

            <div className="leaf-ground absolute inset-x-0 bottom-0 h-5 border-t-[1.6px] border-ink bg-grass" aria-hidden="true" />
          </div>

          {/* 油畫格 */}
          <figure className="rise relative [animation-delay:150ms]">
            <Parallax speed={-0.06}>
              <div className="panel ink pop-shadow rotate-[1.2deg] bg-paper p-2.5">
                <div className="relative overflow-hidden border border-ink/60">
                  <Image
                    src={heroPainting}
                    alt="水彩畫：林蔭小路上，穿條紋衣的人牽著一隻黑色長毛小狗，路邊還有一隻米色小狗"
                    sizes="(min-width: 768px) 460px, 92vw"
                    preload
                    className="block h-auto w-full"
                  />
                  {/* 狗狗頭上的驚嘆號 */}
                  <span className="thought bubble pop-in absolute left-[78%] top-[50%] px-3 py-0.5 font-display text-2xl [animation-delay:0.9s]">
                    !
                  </span>
                </div>
              </div>
            </Parallax>
            <figcaption className="caption ink-thin absolute -bottom-4 left-4 -rotate-2 text-sm">
              《早晨散步》 · watercolor & ink
            </figcaption>
          </figure>
        </div>

        {/* 膠帶跑馬燈 */}
        <div className="border-y-[1.6px] border-ink bg-sunlit py-2.5">
          <p className="mx-auto max-w-6xl overflow-hidden whitespace-nowrap px-6 font-display text-2xl">
            doodle ✿ sketch ✿ comic strip ✿ morning walk ✿ watercolor ✿ crayon ✿ doodle ✿ sketch ✿ comic strip
          </p>
        </div>
      </section>

      {/* ── 走進畫裡（滾動導覽） ── */}
      <PaintingScene />

      {/* ── 關於 ── */}
      <section id="about" className="scroll-mt-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <SectionLabel n="01" en="about the studio" />
            <h2 className="mt-3 text-4xl font-bold leading-snug sm:text-5xl">
              靈感不是等來的，
              <br />
              是<span className="marker">聊</span>出來的。
            </h2>
            <p className="mt-6 text-lg leading-9 text-ink-soft">
              許多人拿起畫筆，卻卡在第一個問題：「今天要畫什麼？」其實最好的題材一直都在——在你今天搭的那班公車、喝的那杯咖啡、心裡那一點說不清的悶。
            </p>
          </Reveal>

          {/* 兩格小漫畫 */}
          <div className="grid grid-cols-2 gap-4">
            <Reveal
              className="panel ink pop-shadow-sm flex min-h-64 flex-col items-center justify-end bg-sky p-4 pb-9"
              style={{ "--tilt": "-1.5deg" } as React.CSSProperties}
            >
              <div className="thought bubble mb-10 text-center text-base font-bold">今天要畫什麼……？</div>
              <Pencil className="h-16 w-16" />
              <div className="leaf-ground absolute inset-x-0 bottom-0 h-5 border-t border-ink/50 bg-grass" />
            </Reveal>
            <Reveal
              delay={180}
              className="panel ink pop-shadow-sm flex min-h-64 flex-col items-center justify-end bg-butter p-4 pb-9"
              style={{ "--tilt": "1.5deg" } as React.CSSProperties}
            >
              <div className="bubble bubble-right mb-8 text-center text-base font-bold">說說今天吧！</div>
              <Bulb className="h-20 w-16" />
              <span className="sfx absolute right-3 top-3 rotate-12 text-2xl">叮！</span>
              <div className="leaf-ground absolute inset-x-0 bottom-0 h-5 border-t border-ink/50 bg-grass" />
            </Reveal>
            <Reveal delay={300} className="caption ink-thin col-span-2 text-base leading-8">
              畫室深處，總有一位畫家在畫架後忙著。你說說今天，偶爾探出頭來問一兩句，再隨手在速寫本上留下幾筆建議——把生活裡的小片段，變成顏色、構圖與故事。
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 怎麼玩 ── */}
      <section id="process" className="scroll-mt-24 border-y-[1.6px] border-ink bg-paper-deep">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <SectionLabel n="02" en="how it works" />
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">三格就看懂！</h2>
          </Reveal>

          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal
                as="li"
                key={s.no}
                delay={i * 150}
                className={`panel ink pop-shadow flex min-h-80 flex-col ${s.sky} p-5`}
                style={{ "--tilt": s.tilt } as React.CSSProperties}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border-[1.6px] border-ink bg-paper font-display text-2xl">
                  {s.no}
                </span>
                <div className="flex flex-1 items-center justify-center py-4">{s.art}</div>
                <div className="caption">
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="mt-1 leading-7 text-ink-soft">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 靈感範例 ── */}
      <section id="works" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <SectionLabel n="03" en="what you take home" />
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">每次都帶走兩份靈感</h2>
            <p className="mt-3 text-ink-soft">以下為示意範例，實際內容會依你的心情量身調配。</p>
          </Reveal>

          <div className="mt-12 grid items-start gap-12 md:grid-cols-2">
            {/* 單幅畫：速寫本 */}
            <Reveal className="ink pop-shadow relative bg-paper p-7" style={{ "--tilt": "-1deg" } as React.CSSProperties}>
              <span className="absolute -top-3 left-10 h-6 w-24 rotate-[-4deg] bg-sunlit/80" aria-hidden="true" />
              <p className="font-display text-xl text-clay">no.1 — a single painting</p>
              <h3 className="mt-1 text-2xl font-bold">單幅畫建議</h3>
              <Squiggle className="mt-2 h-3 w-24" />
              <p className="mt-5 text-xl font-bold">《樹蔭下的等待》</p>
              <dl className="mt-4 space-y-3 leading-8">
                <div className="flex gap-3">
                  <dt className="shrink-0 font-bold text-clay">畫面</dt>
                  <dd>一隻小狗坐在樹蔭邊緣，半個身子曬在陽光裡，抬頭望著你。</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="shrink-0 font-bold text-clay">色調</dt>
                  <dd className="flex flex-wrap items-center gap-2">
                    <Swatch c="#f2b45c" /> <Swatch c="#5d6f9e" /> <Swatch c="#8bbf6a" />
                    暖黃陽光、藍紫樹影、嫩綠葉子
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="shrink-0 font-bold text-clay">構圖</dt>
                  <dd>小狗放在畫面下方三分之一，頭頂留一大片樹葉。</dd>
                </div>
              </dl>
              <Leaf className="absolute -bottom-4 -right-3 h-10 w-10 rotate-12" color="#9cc28c" />
            </Reveal>

            {/* 直式四格 */}
            <Reveal delay={150}>
              <p className="mb-3 font-display text-xl text-ink-soft">no.2 — a 4-panel comic strip</p>
              <ComicStrip title={SAMPLE.title} panels={SAMPLE.panels} animate={false} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 行動呼籲 ── */}
      <section className="px-4 pb-20 sm:px-6">
        <Reveal className="panel ink pop-shadow relative mx-auto max-w-5xl bg-sky px-6 pb-20 pt-16 text-center">
          <Parallax speed={0.2} className="pointer-events-none absolute inset-0">
            <Cloud className="absolute left-6 top-6 h-14 w-24" />
            <Cloud className="absolute right-10 top-16 h-10 w-16" />
            <Sparkle className="wiggle absolute bottom-16 left-[18%] h-8 w-8" />
          </Parallax>
          <span className="sfx absolute right-[12%] top-8 rotate-12 text-4xl">咻——！</span>
          <p className="relative font-display text-2xl">the easel is ready.</p>
          <h2 className="relative mt-2 text-5xl font-bold text-clay sm:text-6xl">
            今天，畫什麼？
          </h2>
          <p className="caption relative mx-auto mt-6 inline-block text-lg">三分鐘、兩個問題，帶走屬於今天的創作靈感。</p>
          <div className="relative mt-8">
            <Link
              href="/studio"
              className="ink pop-shadow inline-flex items-center gap-2 bg-sunlit px-9 py-3.5 text-xl font-bold transition-transform hover:-translate-y-1 active:translate-y-0.5 active:shadow-none"
            >
              開始創作 →
            </Link>
          </div>
          <div className="leaf-ground absolute inset-x-0 bottom-0 h-6 border-t-[1.6px] border-ink bg-grass" aria-hidden="true" />
        </Reveal>
      </section>
    </main>
  );
}

function SectionLabel({ n, en }: { n: string; en: string }) {
  return (
    <p className="flex items-center gap-3 font-display text-xl text-ink-soft">
      <span className="flex h-9 w-9 items-center justify-center rounded-full border-[1.6px] border-ink bg-sunlit text-lg text-ink">
        {n}
      </span>
      {en}
    </p>
  );
}

function Swatch({ c }: { c: string }) {
  return <span className="inline-block h-5 w-5 rounded-full border-[1.5px] border-ink" style={{ background: c }} />;
}
