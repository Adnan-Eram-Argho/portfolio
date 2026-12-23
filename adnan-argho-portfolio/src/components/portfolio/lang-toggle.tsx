"use client";

import { setLang, useLang } from "@/lib/lang";

/** Shows the language a click switches to. */
export function LangToggle({ className = "" }: { className?: string }) {
  const { lang } = useLang();
  const next = lang === "en" ? "bn" : "en";
  const label = next === "bn" ? "বাংলায় দেখুন" : "View in English";
  return (
    <button
      type="button"
      lang={next}
      data-lang-switch
      onClick={() => setLang(next)}
      aria-label={label}
      title={label}
      className={`flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-full px-2.5 font-semibold hover:bg-ink/10 ${className}`}
    >
      {next === "bn" ? "বাংলা" : "English"}
    </button>
  );
}
