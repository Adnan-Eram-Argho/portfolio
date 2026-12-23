"use client";

import { Moon, Sun } from "lucide-react";
import { useLang } from "@/lib/lang";
import { toggleTheme } from "@/lib/theme";

export function ThemeToggle() {
  const { t } = useLang();
  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggleTheme(r.left + r.width / 2, r.top + r.height / 2);
      }}
      className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-ink/10"
      aria-label={t({ en: "Switch day / night", bn: "দিন / রাত বদলান" })}
      title={t({ en: "Day / night", bn: "দিন / রাত" })}
    >
      <Moon className="h-5 w-5 dark:hidden" aria-hidden="true" />
      <Sun className="hidden h-5 w-5 dark:block" aria-hidden="true" />
    </button>
  );
}

/** The sun in the hero is a shortcut for the same switch; the navbar button is the accessible one. */
export function SkyDisc() {
  const { t } = useLang();
  return (
    <g className="sunset">
      <g className="sunrise sky-disc" onClick={(e) => toggleTheme(e.clientX, e.clientY)}>
        <circle className="disc-ring" cx="1010" cy="172" r="112" fill="var(--disc)" />
        <circle cx="1010" cy="172" r="112" fill="var(--disc)" />
        {/* Says what a click does, so nobody has to guess that the sun is a button */}
        <g className="gated" textAnchor="middle" fontSize="29" fontWeight="700">
          <text className="day-only" x="1010" y="150" fill="#fff">
            {t({ en: "Bring night", bn: "রাত নামান" })}
          </text>
          <text className="night-only" x="1010" y="150" fill="#0a2530">
            {t({ en: "Bring morning", bn: "সকাল আনুন" })}
          </text>
        </g>
      </g>
    </g>
  );
}
