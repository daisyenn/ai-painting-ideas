"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import painting from "@/public/hero-watercolor.jpg";
import { Cloud } from "./Doodles";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// 聚光的位置與大小（以畫作寬、高的百分比表示）
const DOG = { x: 86, y: 65, rx: 13, ry: 12 };
const PERSON = { x: 45, y: 54, rx: 17, ry: 40 };

/**
 * 「走進畫裡」三段式導覽：
 *   1. 先看見整幅畫，四周暗下來，聚光在狗身上
 *   2. 聚光移到人身上
 *   3. 聚光散開，畫作放大成滿版，浮現標語
 */
export default function PaintingScene() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const set = (name: string, v: number | string) =>
      el.style.setProperty(name, typeof v === "number" ? v.toFixed(4) : v);

    const apply = (p: number) => {
      const seg = (from: number, to: number) => ease(clamp((p - from) / (to - from)));

      // 聚光：狗 → 人
      const move = seg(0.36, 0.5);
      set("--fx", `${lerp(DOG.x, PERSON.x, move).toFixed(2)}%`);
      set("--fy", `${lerp(DOG.y, PERSON.y, move).toFixed(2)}%`);
      set("--rx", `${lerp(DOG.rx, PERSON.rx, move).toFixed(2)}%`);
      set("--ry", `${lerp(DOG.ry, PERSON.ry, move).toFixed(2)}%`);
      set("--fo", seg(0.06, 0.2) * (1 - seg(0.62, 0.74)));

      // 旁白
      set("--cap1", seg(0.12, 0.22) * (1 - seg(0.36, 0.44)));
      set("--cap2", seg(0.46, 0.54) * (1 - seg(0.62, 0.68)));

      // 放大成滿版與標語
      set("--a", seg(0.64, 0.86));
      set("--b", seg(0.8, 0.9));
      set("--c", seg(0.88, 0.97));
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const scrollable = r.height - window.innerHeight;
      apply(scrollable > 0 ? clamp(-r.top / scrollable) : 1);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const spotlight =
    "radial-gradient(ellipse var(--rx) var(--ry) at var(--fx) var(--fy), transparent 0%, transparent 55%, black 100%)";

  return (
    <section
      ref={ref}
      aria-label="早晨散步"
      className="relative h-[260vh] border-y-[1.6px] border-ink bg-sky motion-reduce:h-auto"
      style={
        {
          "--a": 0,
          "--b": 0,
          "--c": 0,
          "--fo": 0,
          "--cap1": 0,
          "--cap2": 0,
          "--fx": `${DOG.x}%`,
          "--fy": `${DOG.y}%`,
          "--rx": `${DOG.rx}%`,
          "--ry": `${DOG.ry}%`,
          // 起始尺寸：整幅畫依原始比例（正方形），62vh，小螢幕以 84vw 為上限
          "--w0": "min(84vw, 62vh)",
          "--h0": "min(84vw, 62vh)",
          backgroundImage: "radial-gradient(rgb(28 27 26 / 0.12) 1.2px, transparent 1.5px)",
          backgroundSize: "16px 16px",
        } as React.CSSProperties
      }
    >
      <div className="sticky top-0 h-screen overflow-hidden motion-reduce:relative">
        {/* 雲 */}
        <div className="pointer-events-none absolute inset-0" style={{ opacity: "calc(1 - var(--a))" }} aria-hidden="true">
          <Cloud className="absolute left-[8%] top-[22%] h-16 w-28" />
          <Cloud className="absolute right-[9%] top-[30%] h-12 w-20" />
          <Cloud className="absolute bottom-[18%] left-[14%] h-10 w-16" />
        </div>

        {/* 標題牌 */}
        <div
          className="absolute inset-x-0 top-[12%] flex justify-center"
          style={{ opacity: "calc(1 - var(--a) * 2.5)" }}
        >
          <p className="caption ink-thin -rotate-1 px-4 text-lg font-bold">
            <span className="mr-2 font-display text-xl font-normal text-clay">the gallery ·</span>《早晨散步》
          </p>
        </div>

        {/* 畫作（漫畫格墨線框） */}
        <div
          className="absolute left-1/2 top-[calc(50%+2.5rem)] overflow-hidden border-ink bg-paper"
          style={{
            width: "calc(var(--w0) + (100vw - var(--w0)) * var(--a))",
            height: "calc(var(--h0) + (100vh - var(--h0)) * var(--a))",
            transform: "translate(-50%, calc(-50% - 2.5rem * var(--a)))",
            borderWidth: "calc((1 - var(--a)) * 1.8px)",
            borderRadius: "calc((1 - var(--a)) * 5px)",
            boxShadow: "0 24px 48px -24px rgb(90 74 62 / calc((1 - var(--a)) * 0.5))",
          }}
        >
          <Image
            src={painting}
            alt="水彩畫《早晨散步》：林蔭小路上，一人牽著黑色長毛小狗散步"
            fill
            sizes="100vw"
            quality={90}
            className="object-cover object-[50%_55%]"
          />

          {/* 聚光：聚光圈以外變暗、微微模糊 */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              opacity: "var(--fo)",
              backdropFilter: "blur(2px) brightness(0.45) saturate(0.7)",
              WebkitBackdropFilter: "blur(2px) brightness(0.45) saturate(0.7)",
              maskImage: spotlight,
              WebkitMaskImage: spotlight,
            }}
          />

          {/* 狗狗的想法泡泡 */}
          <span
            className="thought bubble absolute left-[80%] top-[48%] px-3 py-0.5 font-display text-3xl"
            style={{ opacity: "var(--cap1)", transform: "scale(calc(0.6 + var(--cap1) * 0.4))" }}
            aria-hidden="true"
          >
            !
          </span>
          {/* 主人的想法泡泡 */}
          <span
            className="thought bubble absolute left-[50%] top-[12%] px-3 py-0.5 font-display text-2xl"
            style={{ opacity: "var(--cap2)", transform: "scale(calc(0.6 + var(--cap2) * 0.4))" }}
            aria-hidden="true"
          >
            ♪～
          </span>

          {/* 放大後壓上淡淡的漸層，讓標語清楚 */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent"
            style={{ opacity: "var(--b)" }}
          />
        </div>

        {/* 旁白 */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[4%] flex justify-center">
          <div className="relative h-10 w-[min(90vw,30rem)]">
            <p className="caption ink-thin absolute inset-x-0 text-center text-lg" style={{ opacity: "var(--cap1)" }}>
              那天早上，牠先停下了腳步——
            </p>
            <p className="caption ink-thin absolute inset-x-0 text-center text-lg" style={{ opacity: "var(--cap2)" }}>
              牽繩另一端的人，也停下來等牠。
            </p>
          </div>
        </div>

        {/* 標語 */}
        <div className="absolute inset-x-0 bottom-[10%] px-6 text-center">
          <div
            className="caption ink pop-shadow mx-auto inline-block -rotate-1 px-7 py-5"
            style={{ opacity: "var(--b)", transform: "translateY(calc((1 - var(--b)) * 40px)) rotate(-1deg)" }}
          >
            <p className="font-display text-xl text-clay">morning walk · watercolor &amp; ink</p>
            <h2 className="mt-1 text-3xl font-bold leading-tight md:text-5xl">
              每一天，都有一道
              <span className="marker">值得畫下的光</span>。
            </h2>
            <p className="mt-3 text-base leading-8 text-ink-soft md:text-lg" style={{ opacity: "var(--c)" }}>
              牽著狗走過的那段路、樹影落在地上的形狀——這些平凡的片刻，就是最好的題材。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
