import Link from "next/link";
import Logo from "./Logo";

const NAV = [
  { href: "/#about", label: "關於畫室" },
  { href: "/#process", label: "創作流程" },
  { href: "/#works", label: "靈感處方" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink/15 bg-paper/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <Logo className="h-9 w-9 transition-transform duration-500 group-hover:rotate-12" />
          <span className="leading-tight">
            <span className="block text-lg font-semibold tracking-[0.2em]">靈感畫室</span>
            <span className="block font-display text-xs italic tracking-wider text-ink-soft">
              Atelier of Moods
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm tracking-widest md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-ink-soft transition-colors hover:text-clay"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/studio"
          className="rounded-full border border-ink px-5 py-2 text-sm tracking-widest transition-colors hover:bg-ink hover:text-paper"
        >
          走進畫室
        </Link>
      </div>
    </header>
  );
}
