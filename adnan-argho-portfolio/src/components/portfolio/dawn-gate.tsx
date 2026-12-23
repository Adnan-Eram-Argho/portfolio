"use client";

import { useEffect, useRef } from "react";
import { useLang } from "@/lib/lang";
import { LangToggle } from "./lang-toggle";
import { spreadFrom } from "@/lib/theme";

/** How far below its place the sun waits, and how far it can be dragged, in picture units. */
const SUN_DEPTH = 90;

/**
 * The way in: the field is still dark and the visitor lifts the sun. A drag, a tap, a key
 * or a scroll all do it. That first touch is also what lets the browser play the music.
 *
 * The script in layout.tsx sets data-gate before first paint; everything else hangs on it.
 */
export function DawnGate() {
  const { t } = useLang();
  const gate = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; scale: number } | null>(null);

  const dawn = () => {
    const root = document.documentElement;
    if (!("gate" in root.dataset) || root.dataset.gate === "opening") return;
    root.dataset.gate = "opening";
    const sun = document.querySelector(".sky-disc")?.getBoundingClientRect();
    spreadFrom(
      sun ? sun.left + sun.width / 2 : innerWidth / 2,
      sun ? sun.top + 20 : innerHeight / 2,
      () => delete root.dataset.gate,
      1500,
    );
  };

  const onRelease = (e: React.SyntheticEvent) => {
    if (!(e.target as Element).closest("[data-lang-switch]")) dawn();
  };

  useEffect(() => {
    const root = document.documentElement;
    if (!("gate" in root.dataset)) return;
    root.dataset.gate = "ready";
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as Element).closest?.("[data-lang-switch]")) return;
      if (!["Tab", "Shift", "Control", "Alt", "Meta"].includes(e.key)) dawn();
    };
    // Tabbing on into the page is a way in too, so the keyboard is never stuck here.
    const onFocus = (e: FocusEvent) => {
      if (!gate.current?.contains(e.target as Node)) dawn();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", dawn, { passive: true });
    document.addEventListener("focusin", onFocus);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", dawn);
      document.removeEventListener("focusin", onFocus);
    };
  }, []);

  return (
    <div
      ref={gate}
      className="dawn-gate fixed inset-0 z-[60] cursor-grab touch-none select-none active:cursor-grabbing"
      onPointerDown={(e) => {
        if ((e.target as Element).closest("[data-lang-switch]")) return;
        const svg = document.querySelector<SVGGraphicsElement>("#top svg");
        drag.current = { y: e.clientY, scale: svg?.getScreenCTM()?.d || 1 };
      }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        const lift = (drag.current.y - e.clientY) / drag.current.scale;
        const depth = SUN_DEPTH - Math.min(SUN_DEPTH, Math.max(0, lift));
        document.documentElement.style.setProperty("--sun-from", `${depth}px`);
      }}
      onClick={onRelease}
      onPointerUp={onRelease}
    >
      <button
        type="button"
        className="btn sr-only bg-white text-[#0c2b20] focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        {t({ en: "Raise the sun and enter", bn: "সূর্য তুলে ঢুকুন" })}
      </button>
      <LangToggle className="absolute right-4 top-2.5 text-white hover:bg-white/15" />
      <button
        type="button"
        data-quiet
        className="absolute bottom-5 left-1/2 min-h-11 -translate-x-1/2 cursor-pointer whitespace-nowrap px-4 font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white"
      >
        {t({ en: "Enter without music", bn: "গান ছাড়া ঢুকুন" })}
      </button>
    </div>
  );
}
