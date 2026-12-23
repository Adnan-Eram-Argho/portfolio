"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, RESUME_URL } from "@/lib/data";
import { useLang } from "@/lib/lang";
import { LangToggle } from "./lang-toggle";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    // A section is current while it crosses the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const href = `#${e.target.id}`;
          if (e.isIntersecting) setActive(href);
          else setActive((now) => (now === href ? "" : now));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const { href } of navLinks) {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`gated fixed inset-x-0 top-0 z-50 ${open ? "" : "transition-colors duration-300"} ${
        scrolled || open ? "bg-background shadow-[0_1px_0_var(--color-line)]" : ""
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main navigation">
        <a href="#top" onClick={() => setOpen(false)} className="text-xl font-bold tracking-tight">
          A.argho
        </a>
        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} aria-current={active === link.href ? "true" : undefined}
                className="py-3 font-medium decoration-2 underline-offset-8 hover:underline aria-[current]:underline aria-[current]:decoration-sun"
              >
                {t(link.label)}
              </a>
            </li>
          ))}
          <li className="flex">
            <LangToggle />
            <ThemeToggle />
          </li>
          <li>
            <a href="#contact" className="btn min-h-11 bg-ink text-background hover:bg-sun hover:text-white">
              {t({ en: "Let's talk", bn: "কথা বলি" })}
            </a>
          </li>
        </ul>
        <div className="-mr-2.5 flex md:hidden">
        <LangToggle />
        <ThemeToggle />
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center"
          aria-label={open ? t({ en: "Close menu", bn: "মেনু বন্ধ করুন" }) : t({ en: "Open menu", bn: "মেনু খুলুন" })}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="wrap border-t border-line pb-5 pt-2 md:hidden">
          {[...navLinks, { label: { en: "Contact", bn: "যোগাযোগ" }, href: "#contact" }].map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-2xl font-semibold"
              >
                {t(link.label)}
              </a>
            </li>
          ))}
          <li>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="block py-3 text-2xl font-semibold"
            >
              {t({ en: "Resume", bn: "জীবনবৃত্তান্ত" })}
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
