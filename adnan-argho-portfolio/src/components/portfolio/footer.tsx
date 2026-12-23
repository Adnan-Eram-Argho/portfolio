"use client";

import { useLang } from "@/lib/lang";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="on-dark bg-paddy text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-white/20 py-6 text-base text-white/80">
        <p>© 2026 Adnan Eram Argho, {t({ en: "Bangladesh", bn: "বাংলাদেশ" })}</p>
        <a href="#top" className="text-link text-white">
          {t({ en: "Back to top", bn: "উপরে যান" })}
        </a>
      </div>
    </footer>
  );
}
