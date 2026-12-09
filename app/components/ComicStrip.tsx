import { Cloud, Leaf } from "./Doodles";

export type ComicPanel = {
  scene: string;
  speaker: string;
  dialogue: string;
  sound: string;
};

const TAGS = ["起", "承", "轉", "合"];
// 每格不同的天空色調與微微傾斜，讓直條看起來像手繪
const SKIES = ["bg-sky", "bg-blush", "bg-butter", "bg-mint"];
const TILTS = ["0deg", "0deg", "0deg", "0deg"];

/** 直式四格漫畫：一格一格往下讀，每格有旁白、對白泡泡與狀聲詞 */
export default function ComicStrip({
  title,
  panels,
  animate = true,
}: {
  title: string;
  panels: ComicPanel[];
  animate?: boolean;
}) {
  return (
    <figure className="mx-auto w-full max-w-md">
      <figcaption className="ink pop-shadow-sm mb-4 inline-block -rotate-2 bg-sunlit px-4 py-1.5 text-lg font-bold">
        《{title}》
      </figcaption>

      <ol className="space-y-4">
        {panels.map((p, i) => (
          <li
            key={i}
            className={`panel ink ${SKIES[i % 4]} min-h-52 ${animate ? "pop-in" : ""}`}
            style={{ "--tilt": TILTS[i % 4], animationDelay: `${i * 0.18}s` } as React.CSSProperties}
          >
            {/* 起承轉合 */}
            <span className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-ink bg-paper text-sm font-bold">
              {TAGS[i] ?? i + 1}
            </span>

            {/* 裝飾：雲與落葉地面 */}
            <Cloud className="absolute -right-3 top-10 h-8 w-14 opacity-90" />
            <div className="leaf-ground absolute inset-x-0 bottom-0 h-6 border-t border-ink/50 bg-grass" />
            {i % 2 === 0 && <Leaf className="absolute bottom-7 left-[60%] h-5 w-5 rotate-45" color="#e3a08a" />}

            {/* 旁白 */}
            <p className="caption relative z-10 m-2 mr-12 inline-block max-w-[80%] text-sm">{p.scene}</p>

            {/* 對白 */}
            {p.dialogue && (
              <div className={`relative z-10 mb-10 mt-3 flex ${i % 2 ? "justify-end pr-6" : "justify-start pl-6"}`}>
                <p className={`bubble max-w-[78%] text-base font-bold ${i % 2 ? "bubble-right" : ""}`}>
                  {p.speaker && <span className="mr-1 text-xs font-normal text-ink-soft">{p.speaker}：</span>}
                  {p.dialogue}
                </p>
              </div>
            )}

            {/* 狀聲詞 */}
            {p.sound && (
              <span
                className={`sfx absolute z-10 text-3xl ${
                  p.dialogue ? (i % 2 ? "bottom-8 left-5 -rotate-12" : "bottom-8 right-6 rotate-12") : "bottom-10 left-1/2 -translate-x-1/2 -rotate-6 text-4xl"
                }`}
              >
                {p.sound}
              </span>
            )}
            {!p.dialogue && !p.sound && <div className="h-12" />}
          </li>
        ))}
      </ol>
    </figure>
  );
}
