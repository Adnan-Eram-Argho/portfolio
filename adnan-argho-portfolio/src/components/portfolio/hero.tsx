"use client";

import { FileText } from "lucide-react";
import { RESUME_URL } from "@/lib/data";
import { useLang } from "@/lib/lang";
import { FieldLife } from "./field-life";
import { PaddyField } from "./paddy-field";

export function Hero() {
  const { t } = useLang();
  return (
    <section
      id="top"
      className="relative flex min-h-[max(46rem,100svh)] flex-col overflow-hidden hero-sky pt-28 sm:pt-32"
    >
      <PaddyField className="absolute -left-[30%] bottom-0 h-1/2 w-[130%] max-w-none sm:left-0 sm:h-[58%] sm:w-full" />
      <FieldLife className="pointer-events-none absolute inset-0 h-full w-full" />
      <div className="wrap relative">
        <h1 className="text-[clamp(3rem,9vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.035em]">
          Adnan Eram Argho
        </h1>
        <p className="gate-only absolute mt-5 max-w-[34rem] text-balance pr-5 text-xl leading-relaxed sm:text-2xl" aria-hidden="true">
          <span className="dark:hidden">
            {t({
              en: "It isn't dawn yet. Pull up the sun and wake the field.",
              bn: "ভোর হয়নি এখনো। সূর্যটা টেনে তুলুন, ক্ষেত জেগে উঠবে।",
            })}
          </span>
          <span className="hidden dark:inline">
            {t({
              en: "The moon isn't up yet. Pull it up and wake the field.",
              bn: "চাঁদ ওঠেনি এখনো। চাঁদটা টেনে তুলুন, ক্ষেত জেগে উঠবে।",
            })}
          </span>
        </p>
        <div className="gated mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[38rem] text-lg leading-relaxed sm:text-xl">
            {t({
              en: "Full-stack developer and Agricultural Economics student at Sher-e-Bangla Agricultural University. I build real products and AI tools for farmers and students in Bangladesh.",
              bn: "Full-stack developer, আর শেরেবাংলা কৃষি বিশ্ববিদ্যালয়ে কৃষি অর্থনীতির ছাত্র। বাংলাদেশের কৃষক ও শিক্ষার্থীদের জন্য সত্যিকারের product আর AI tool বানাই।",
            })}
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href="#projects" className="btn bg-sun text-white hover:bg-[#b52d14]">
              {t({ en: "See projects", bn: "কাজ দেখুন" })}
            </a>
            <a href="#contact" className="btn bg-background text-ink hover:bg-ink hover:text-background">
              {t({ en: "Contact me", bn: "যোগাযোগ করুন" })}
            </a>
            {/* Phones get this in the menu: a third button would cover the picture */}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn hidden border-2 border-ink py-1.5 hover:bg-ink hover:text-background sm:inline-flex"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              {t({ en: "Resume", bn: "জীবনবৃত্তান্ত" })}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
