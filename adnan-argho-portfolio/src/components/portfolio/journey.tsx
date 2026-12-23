"use client";

import { journey } from "@/lib/data";
import { useLang } from "@/lib/lang";

const LEAF = "var(--leaf)";

/** One rice plant, from sprout to harvest: each year is a later stage. */
function RicePlant({ stage }: { stage: number }) {
  const h = [52, 84, 116, 146, 156][stage];
  const blades = [4, 6, 8, 10, 10][stage];
  return (
    <svg viewBox="0 0 160 180" className="grow h-24 w-auto md:h-44" aria-hidden="true">
      {Array.from({ length: blades }, (_, i) => {
        const side = i % 2 ? 1 : -1;
        const spread = side * (14 + Math.floor(i / 2) * 15) * (0.62 + stage * 0.1);
        const top = 180 - h * (1 - Math.floor(i / 2) * 0.13);
        return (
          <path
            key={i}
            d={`M${80 - 6} 180Q${80 + spread * 0.25} ${top + h * 0.3} ${80 + spread} ${top}Q${80 + spread * 0.55} ${top + h * 0.42} ${80 + 6} 180Z`}
            fill={i % 4 === 1 ? "#a9cc45" : LEAF}
          />
        );
      })}
      {stage === 4 &&
        [-1, 1].map((side) => (
          <g key={side}>
            <path
              d={`M80 180Q${80 + side * 6} 60 ${80 + side * 26} 30Q${80 + side * 46} 14 ${80 + side * 62} 62`}
              stroke="#c98a14"
              strokeWidth="3"
              fill="none"
            />
            {Array.from({ length: 9 }, (_, i) => {
              const t = i / 8;
              const x = 80 + side * ((1 - t) ** 2 * 26 + 2 * t * (1 - t) * 46 + t * t * 62);
              const y = (1 - t) ** 2 * 30 + 2 * t * (1 - t) * 14 + t * t * 62;
              return (
                <g key={i} fill={i % 2 ? "#f0b429" : "#dd9a1a"}>
                  <ellipse cx={x - 5} cy={y + 7} rx="4" ry="8" transform={`rotate(20 ${x - 5} ${y + 7})`} />
                  <ellipse cx={x + 5} cy={y + 7} rx="4" ry="8" transform={`rotate(-20 ${x + 5} ${y + 7})`} />
                </g>
              );
            })}
          </g>
        ))}
    </svg>
  );
}

export function Journey() {
  const { t } = useLang();
  return (
    <section id="journey" className="bg-mist py-20 md:py-28">
      <div className="wrap">
        <h2 className="section-title">{t({ en: "My journey", bn: "আমার যাত্রা" })}</h2>
        <p className="mb-10 mt-4 text-lg text-moss">
          {t({ en: "From seed to harvest, one year at a time.", bn: "বীজ থেকে ফসল, এক এক বছর করে।" })}
        </p>
        <ol className="grid gap-y-10 lg:grid-cols-5">
          {journey.map((item, i) => (
            <li key={item.year.en} className="grid grid-cols-[5.5rem_1fr] gap-x-4 lg:block">
              <div className="flex items-end justify-center self-start border-b-4 border-[#8a5a34] lg:h-48 lg:justify-start">
                <RicePlant stage={i} />
              </div>
              <div className="lg:pr-7 lg:pt-5">
                <p className="text-2xl font-bold leading-tight text-ember">{t(item.year)}</p>
                <h3 className="mt-1 text-xl font-bold leading-tight">{t(item.title)}</h3>
                <p className="mt-2 text-base text-moss">{t(item.description)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
