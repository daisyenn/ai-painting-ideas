// 手繪風小塗鴉：全部是簡單的原創 SVG 形狀（雲、葉子、閃光、燈泡、問號泡泡）

type P = { className?: string; style?: React.CSSProperties };
const stroke = { stroke: "#5a4a3e", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function Cloud({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 120 70" className={className} style={style} aria-hidden="true">
      <path
        d="M22 58c-11 0-17-8-15-16 2-7 9-10 15-8 1-11 11-19 23-16 5-9 18-12 27-5 8-6 21-2 24 8 10-1 18 7 16 17-2 9-10 13-18 12-3 6-11 9-18 6-6 4-14 4-19 0-6 3-14 3-20 2Z"
        fill="#fff"
        {...stroke}
      />
    </svg>
  );
}

export function Leaf({ className = "", style, color = "#efb48f" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true">
      <path d="M6 34C4 18 16 5 34 5c1 17-11 30-28 29Z" fill={color} {...stroke} strokeWidth={1.4} />
      <path d="M8 32 28 12M16 24l-1-7M22 18l6 1" fill="none" {...stroke} strokeWidth={1.2} />
    </svg>
  );
}

export function Sparkle({ className = "", style, color = "#f6e2a6" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true">
      <path d="M20 3c2 9 6 14 16 17-10 3-14 8-16 17-2-9-6-14-16-17 10-3 14-8 16-17Z" fill={color} {...stroke} strokeWidth={1.4} />
    </svg>
  );
}

export function Squiggle({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 120 20" className={className} style={style} aria-hidden="true">
      <path d="M3 12c10-9 18 7 28-1s18-8 28 0 18 7 28-1 17-8 30 0" fill="none" {...stroke} />
    </svg>
  );
}

export function Bulb({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 64 80" className={className} style={style} aria-hidden="true">
      <path d="M32 6c-14 0-23 10-23 22 0 9 5 14 9 19 3 4 4 7 4 11h20c0-4 1-7 4-11 4-5 9-10 9-19C55 16 46 6 32 6Z" fill="#f6e2a6" {...stroke} />
      <path d="M23 64h18M25 71h14" fill="none" {...stroke} />
      <path d="M27 40c2-6 8-6 10 0" fill="none" {...stroke} strokeWidth={1.4} />
      <path d="M4 10 10 15M60 10l-6 5M32 0v-0" fill="none" {...stroke} strokeWidth={1.4} />
    </svg>
  );
}

export function Pencil({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 80 80" className={className} style={style} aria-hidden="true">
      <path d="M14 66 20 48 56 12l12 12-36 36-18 6Z" fill="#f6e2a6" {...stroke} />
      <path d="M50 18l12 12M20 48l12 12" fill="none" {...stroke} />
      <path d="M14 66l3-9 6 6-9 3Z" fill="#5a4a3e" />
      <path d="M56 12 62 6l12 12-6 6" fill="#e3a08a" {...stroke} />
    </svg>
  );
}

export function TalkBubbles({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 90 70" className={className} style={style} aria-hidden="true">
      <path d="M8 30c0-14 13-24 30-24s30 10 30 24-13 24-30 24c-4 0-7 0-10-1l-14 8 4-12C11 44 8 37 8 30Z" fill="#fff" {...stroke} />
      <circle cx="26" cy="30" r="3" fill="#5a4a3e" />
      <circle cx="38" cy="30" r="3" fill="#5a4a3e" />
      <circle cx="50" cy="30" r="3" fill="#5a4a3e" />
    </svg>
  );
}

/** 一片花瓣（無線稿的淡粉水彩） */
export function Petal({ className = "", style, color = "#f3c4bb" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} style={style} aria-hidden="true">
      <path d="M10 2c4 3 6 7 4 12-1 3-3 4-4 4s-3-1-4-4C4 9 6 5 10 2Z" fill={color} opacity="0.85" />
    </svg>
  );
}

/** 背景緩緩飄落的花瓣（裝飾，不影響操作） */
export function FallingLeaves({ count = 6 }: { count?: number }) {
  const colors = ["#f3c4bb", "#f7d8d1", "#ffffff", "#f3c4bb"];
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="leaf-fall absolute top-0"
          style={
            {
              left: `${(i * 97) % 100}%`,
              "--dur": `${14 + ((i * 3) % 8)}s`,
              "--delay": `${-i * 2.3}s`,
              "--drift": `${i % 2 ? 60 : -50}px`,
              "--spin": `${i % 2 ? 320 : -280}deg`,
            } as React.CSSProperties
          }
        >
          <Petal className={i % 3 ? "h-3 w-3" : "h-4 w-4"} color={colors[i % colors.length]} />
        </span>
      ))}
    </div>
  );
}
