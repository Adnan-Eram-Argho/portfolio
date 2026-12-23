"use client";

import { useLang } from "@/lib/lang";
import { SkyDisc } from "./theme-toggle";

const HORIZON = 230;
const HEIGHT = 700;
const CENTER = 800;

/** Rows of rice seedlings, planted in perspective from the horizon to the viewer. */
const seedlings = Array.from({ length: 12 }, (_, i) => {
  const depth = 1.2 ** (11 - i);
  const scale = 1 / depth;
  const y = HORIZON + (HEIGHT - HORIZON + 10) * scale;
  const gap = 150 * scale;
  const half = Math.ceil(840 / gap);
  const plants = Array.from({ length: half * 2 }, (_, j) => {
    const lane = j - half + 0.5;
    const wobble = Math.sin(i * 12.9 + j * 78.2);
    return {
      key: `${i}-${j}`,
      transform: `translate(${(CENTER + lane * gap + wobble * 7 * scale).toFixed(1)} 0) scale(${((wobble > 0 ? 1 : -1) * scale).toFixed(3)} ${(scale * (1 + wobble * 0.13)).toFixed(3)})`,
    };
  });
  return { y: y.toFixed(1), near: i > 7, delay: `${(-i * 0.7).toFixed(1)}s`, growDelay: `${(0.25 + i * 0.07).toFixed(2)}s`, plants };
});

const stars = Array.from({ length: 46 }, (_, i) => ({
  x: (i * 373) % 1600,
  y: 56 + ((i * 97) % 120),
  r: 1 + (i % 3) * 0.6,
}));

const glints = Array.from({ length: 9 }, (_, i) => ({
  y: HORIZON + 10 + i * 20 + i * i * 2,
  w: 230 - i * 17 + (i % 2) * 34,
  h: 7 + i * 1.3,
  x: 1010 + (i % 2 ? 9 : -7),
}));

export function PaddyField({ className }: { className?: string }) {
  const { t } = useLang();
  return (
    <svg
      viewBox={`0 50 1600 ${HEIGHT - 50}`}
      preserveAspectRatio="xMidYMin slice"
      className={className}
      role="img"
      aria-label={t({ en: "The sun over a paddy field", bn: "ধানক্ষেতের উপর সূর্য" })}
    >
      <defs>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--water-top)" />
          <stop offset=".45" stopColor="var(--water-mid)" />
          <stop offset="1" stopColor="var(--water-low)" />
        </linearGradient>
        <clipPath id="sky">
          <rect width="1600" height={HORIZON} />
        </clipPath>
        <g id="seedling">
          <ellipse cy="3" rx="34" ry="6" fill="#0e3f2c" opacity=".22" />
          <path d="M-3 2C-10-40-30-66-56-78C-34-52-20-26-7 2Z" />
          <path d="M-4 2C-8-50-12-88-24-122C2-88 6-40 4 2Z" />
          <path d="M-2 2C2-52 14-90 38-112C24-76 14-34 6 2Z" />
          <path d="M1 2C14-30 34-50 64-56C40-38 22-18 8 2Z" />
          <path d="M1 2C4-44 16-84 38-112C24-76 14-34 6 2Z" fill="var(--rice-light)" />
        </g>
      </defs>

      <g clipPath="url(#sky)">
        <g className="night-only" fill="#f6efcf">
          {stars.map((s) => (
            <circle
              key={s.x}
              className="twinkle"
              style={{ animationDelay: `${-(s.x % 37) / 9}s` }}
              cx={s.x}
              cy={s.y}
              r={s.r}
            />
          ))}
        </g>
        <SkyDisc />
      </g>

      <g className="gate-only lift-hint" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M990 128l20-18 20 18" />
        <path d="M990 106l20-18 20 18" opacity=".55" />
      </g>

      {/* Far villages and tree lines */}
      <path
        fill="var(--hill-far)"
        d={`M0 ${HORIZON}V186C70 168 120 190 180 178S300 150 370 174S500 190 580 176S760 160 850 182S1010 196 1100 184S1290 154 1380 172S1530 184 1600 166V${HORIZON}Z`}
      />
      <path
        fill="var(--hill-near)"
        d={`M0 ${HORIZON}V196C40 172 84 178 112 198C150 184 190 190 214 208C300 200 380 214 470 208C510 188 560 190 588 210C700 216 840 210 960 218C1080 214 1160 214 1220 206C1250 178 1310 176 1340 200C1380 180 1440 184 1470 204C1510 190 1560 188 1600 200V${HORIZON}Z`}
      />
      <g stroke="var(--palm)" strokeWidth="4" fill="none" strokeLinecap="round">
        {[
          [250, 1],
          [282, 0.75],
          [1175, 0.9],
          [1410, 1.1],
        ].map(([x, s]) => (
          <g key={x} transform={`translate(${x} ${HORIZON - 6}) scale(${s})`}>
            <path d="M0 0C2-34-3-62 4-92" />
            <path d="M4-92C-10-108-26-104-36-90M4-92C-6-112-16-120-30-118M4-92C12-112 26-116 38-108M4-92C20-102 34-94 40-80M4-92C-6-88-16-80-20-68M4-92C14-86 20-78 22-66" />
          </g>
        ))}
      </g>

      <rect y={HORIZON} width="1600" height={HEIGHT - HORIZON} fill="url(#water)" />
      <rect y={HORIZON} width="1600" height="7" fill="var(--palm)" />
      {glints.map((g) => (
        <rect key={g.y} x={g.x - g.w / 2} y={g.y} width={g.w} height={g.h} rx={g.h / 2} fill="var(--disc)" opacity=".72" />
      ))}
      {seedlings.map((row) => (
        <g key={row.y} transform={`translate(0 ${row.y})`} fill={row.near ? "var(--rice-near)" : "var(--rice-far)"}>
          <g className="sprouting" style={{ animationDelay: row.growDelay }}>
            <g className={row.near ? "sway" : undefined} style={row.near ? { animationDelay: row.delay } : undefined}>
              {row.plants.map((p) => (
                <use key={p.key} href="#seedling" transform={p.transform} />
              ))}
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
