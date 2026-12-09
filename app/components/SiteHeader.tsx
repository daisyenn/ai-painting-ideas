import Link from "next/link";
import Logo from "./Logo";
import SettingsButton from "./SettingsButton";

const NAV = [
  { href: "/#about", label: "關於畫室" },
  { href: "/#process", label: "怎麼玩" },
  { href: "/#works", label: "靈感範例" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b-[1.6px] border-ink bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <Logo className="h-10 w-10 transition-transform duration-300 group-hover:-rotate-12" />
          <span className="leading-none">
            <span className="block whitespace-nowrap text-2xl font-bold tracking-[0.12em] text-clay">
              靈感畫室
            </span>
            <span className="mt-0.5 hidden font-display text-sm text-ink-soft sm:block">doodle your day!</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-base md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="underline-offset-[6px] decoration-wavy decoration-clay hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SettingsButton />
          <Link
            href="/studio"
            className="ink-thin pop-shadow-sm hidden whitespace-nowrap bg-sunlit px-4 py-1.5 text-base font-bold transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none sm:inline-block"
          >
            走進畫室 →
          </Link>
        </div>
      </div>
    </header>
  );
}
