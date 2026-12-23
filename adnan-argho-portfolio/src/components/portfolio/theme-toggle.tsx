"use client";

import { Moon, Sun } from "lucide-react";
import { toggleTheme } from "@/lib/theme";

export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggleTheme(r.left + r.width / 2, r.top + r.height / 2);
      }}
      className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-ink/10"
      aria-label="দিন / রাত বদলান"
      title="দিন / রাত"
    >
      <Moon className="h-5 w-5 dark:hidden" aria-hidden="true" />
      <Sun className="hidden h-5 w-5 dark:block" aria-hidden="true" />
    </button>
  );
}

/** The sun in the hero is a shortcut for the same switch; the navbar button is the accessible one. */
export function SkyDisc() {
  return (
    <g className="sunset">
      <circle
        className="sunrise cursor-pointer"
        cx="1010"
        cy="172"
        r="112"
        fill="var(--disc)"
        onClick={(e) => toggleTheme(e.clientX, e.clientY)}
      />
    </g>
  );
}
