import Link from "next/link";
import Logo from "./Logo";

export default function SiteFooter() {
  return (
    <footer className="canvas-texture bg-canopy text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Logo className="h-9 w-9 rounded-full bg-paper p-1" />
            <span className="text-lg font-semibold tracking-[0.2em]">靈感畫室</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-paper/70">
            一間收藏心情的小畫室。我們相信，每一天的情緒都值得被畫下來——不論是一幅畫，還是四格小小的故事。
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm italic tracking-widest text-sunlit">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm text-paper/80">
            <li><Link href="/#about" className="hover:text-sunlit">關於畫室</Link></li>
            <li><Link href="/#process" className="hover:text-sunlit">創作流程</Link></li>
            <li><Link href="/#works" className="hover:text-sunlit">靈感處方</Link></li>
            <li><Link href="/studio" className="hover:text-sunlit">走進畫室</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm italic tracking-widest text-sunlit">Opening Hours</h3>
          <p className="mt-4 text-sm leading-7 text-paper/80">
            全年無休，24 小時開放
            <br />
            畫家隨時在畫架後等你
          </p>
        </div>
      </div>

      <div className="border-t border-paper/15">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs tracking-wider text-paper/50 sm:flex-row">
          <span>© 2026 靈感畫室 Atelier of Moods</span>
          <span className="font-display italic">Every mood deserves a canvas.</span>
        </div>
      </div>
    </footer>
  );
}
