"use client";

import { useEffect, useRef } from "react";

/**
 * 視差圖層：依據「父元素」相對於視窗中心的位置位移。
 * speed > 0：移動得比頁面慢（像遠景）；speed < 0：移動得比頁面快（像前景）。
 * 量測父元素而非自己，避免 transform 影響量測造成抖動。
 */
export default function Parallax({
  speed,
  className = "",
  children,
}: {
  speed: number;
  className?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const anchor = el.parentElement ?? el;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = anchor.getBoundingClientRect();
      const fromCenter = r.top + r.height / 2 - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${(-fromCenter * speed).toFixed(1)}px, 0)`;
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
  }, [speed]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
