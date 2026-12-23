"use client";

import { LANG_KEY } from "./lang-key";
import { useSyncExternalStore } from "react";

export type Lang = "en" | "bn";
/** Text in both languages. A plain string is the same in both. */
export type Text = string | { en: string; bn: string };

/** <html lang> is the single source: the script in layout.tsx sets it before first paint. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["lang"] });
  return () => observer.disconnect();
}

export function useLang() {
  const lang = useSyncExternalStore<Lang>(
    subscribe,
    () => (document.documentElement.lang === "bn" ? "bn" : "en"),
    () => "en",
  );
  const t = (text: Text) => (typeof text === "string" ? text : text[lang]);
  return { lang, t };
}

export function setLang(lang: Lang) {
  document.documentElement.lang = lang;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Storage can be blocked; the switch still works for this visit.
  }
}
