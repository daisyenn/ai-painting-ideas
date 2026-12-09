import Link from "next/link";
import Logo from "./Logo";
import { Leaf, Squiggle } from "./Doodles";

export default function SiteFooter() {
  return (
    <footer className="relative mt-auto border-t-[1.6px] border-ink bg-sky">
      {/* 落葉地面 */}
      <div className="leaf-ground h-5 border-b-[1.6px] border-ink bg-grass" aria-hidden="true" />

      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <Logo className="h-10 w-10" />
            <span className="text-2xl font-bold tracking-[0.12em] text-clay">
              靈感畫室
            </span>
          </div>
          <p className="caption mt-4 max-w-sm text-sm leading-7">
            一間收藏心情的小畫室。每一天的情緒都值得被畫下來——不論是一幅畫，還是四格小小的故事。
          </p>
        </div>

        <div>
          <h3 className="font-display text-xl">Explore</h3>
          <Squiggle className="mt-1 h-3 w-20" />
          <ul className="mt-3 space-y-1.5">
            <li><Link href="/#about" className="hover:text-clay">關於畫室</Link></li>
            <li><Link href="/#process" className="hover:text-clay">怎麼玩</Link></li>
            <li><Link href="/#works" className="hover:text-clay">靈感範例</Link></li>
            <li><Link href="/studio" className="hover:text-clay">走進畫室</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xl">Opening Hours</h3>
          <Squiggle className="mt-1 h-3 w-20" />
          <p className="mt-3 leading-7">
            全年無休，24 小時開放
            <br />
            畫家隨時在畫架後等你
          </p>
        </div>
      </div>

      <div className="border-t border-ink/30 bg-paper">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-4 text-sm sm:flex-row">
          <span>© 2026 靈感畫室</span>
          <span className="flex items-center gap-1 font-display text-lg">
            ～ the end, see you tomorrow! ～
            <Leaf className="h-5 w-5" />
          </span>
        </div>
      </div>
    </footer>
  );
}
