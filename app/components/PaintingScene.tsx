"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import painting from "@/public/hero-painting.jpg";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// 聚光的位置與大小（以畫作寬、高的百分比表示）
const DOG = { x: 48.5, y: 73, rx: 20, ry: 14 };
const PERSON = { x: 63, y: 52, rx: 17, ry: 25 };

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
      className="canvas-texture relative h-[260vh] bg-canopy motion-reduce:h-auto"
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
          // 起始尺寸：整幅畫依原始比例（1112:1500），高 64vh，小螢幕以 72vw 為上限
          "--w0": "min(72vw, 47.4vh)",
          "--h0": "min(97vw, 64vh)",
        } as React.CSSProperties
      }
    >
      <div className="sticky top-0 h-screen overflow-hidden motion-reduce:relative">
        {/* 展牌 */}
        <div
          className="absolute inset-x-0 top-[11%] text-center text-paper"
          style={{ opacity: "calc(1 - var(--a) * 2.5)" }}
        >
          <p className="font-display text-sm italic tracking-[0.3em] text-sunlit">From the Studio Collection</p>
          <p className="mt-1 tracking-[0.4em]">《早晨散步》</p>
        </div>

        {/* 畫作 */}
        <div
          className="absolute left-1/2 top-[calc(50%+2.5rem)] overflow-hidden shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)]"
          style={{
            width: "calc(var(--w0) + (100vw - var(--w0)) * var(--a))",
            height: "calc(var(--h0) + (100vh - var(--h0)) * var(--a))",
            transform: "translate(-50%, calc(-50% - 2.5rem * var(--a)))",
            borderRadius: "calc((1 - var(--a)) * 3px)",
          }}
        >
          <Image
            src={painting}
            alt="油畫《早晨散步》：樹蔭下的小路，一人牽著長毛小狗散步，晨光灑落一地"
            fill
            sizes="100vw"
            quality={90}
            className="object-cover object-[50%_58%]"
          />

          {/* 聚光：聚光圈以外變暗、微微模糊 */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              opacity: "var(--fo)",
              backdropFilter: "blur(2px) brightness(0.42) saturate(0.7)",
              WebkitBackdropFilter: "blur(2px) brightness(0.42) saturate(0.7)",
              maskImage: spotlight,
              WebkitMaskImage: spotlight,
            }}
          />

          {/* 放大後壓上漸層，讓標語清楚 */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-canopy via-canopy/40 to-transparent"
            style={{ opacity: "calc(var(--b) * 0.92)" }}
          />
        </div>

        {/* 旁白 */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[5%] h-8 text-center font-display text-lg italic tracking-[0.2em] text-paper/90">
          <p className="absolute inset-x-0" style={{ opacity: "var(--cap1)" }}>
            那天早上，牠先停下了腳步——
          </p>
          <p className="absolute inset-x-0" style={{ opacity: "var(--cap2)" }}>
            牽繩另一端的人，也停下來看著光。
          </p>
        </div>

        {/* 標語 */}
        <div className="absolute inset-x-0 bottom-[12%] px-6 text-center text-paper">
          <div style={{ opacity: "var(--b)", transform: "translateY(calc((1 - var(--b)) * 40px))" }}>
            <p className="font-display text-lg italic tracking-wider text-sunlit">Morning Walk · oil on canvas</p>
            <h2 className="mt-4 text-4xl font-black leading-tight tracking-wide drop-shadow-[0_2px_12px_rgb(0_0_0/0.35)] md:text-6xl">
              每一天，
              <br />
              都有一道值得畫下的光。
            </h2>
          </div>
          <p
            className="mx-auto mt-8 max-w-xl text-lg leading-9 text-paper/90"
            style={{ opacity: "var(--c)", transform: "translateY(calc((1 - var(--c)) * 30px))" }}
          >
            牽著狗走過的那段路、樹影落在地上的形狀——
            <br className="hidden md:block" />
            這些再平凡不過的片刻，就是最好的題材。
          </p>
        </div>
      </div>
    </section>
  );
}
