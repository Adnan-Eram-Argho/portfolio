"use client";

import { stats } from "@/lib/data";
import { useLang } from "@/lib/lang";

export function About() {
  const { t } = useLang();
  return (
    <section id="about" className="bg-mist py-20 md:py-28">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <h2 className="section-title">
            {t({
              en: "Knowledge from the field, plus machine learning",
              bn: "মাঠের কৃষিজ্ঞান, সাথে machine learning",
            })}
          </h2>
          <div className="max-w-[42rem] space-y-5 text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
            <p>
              {t({
                en: "I'm an Agricultural Economics student and a self-taught full-stack developer. I build real products: a study platform used by SAU students, an academic blog platform, and an offline rice disease detection app for Bangladeshi farmers.",
                bn: "আমি Agricultural Economics-এর ছাত্র এবং self-taught full-stack developer। আমি সত্যিকারের product বানাই: SAU-র শিক্ষার্থীদের ব্যবহৃত study platform, একটি academic blog platform, আর বাংলাদেশি কৃষকদের জন্য একটি offline ধানের রোগ চেনার app।",
              })}
            </p>
            <p>
              {t({
                en: "My focus is bringing agriculture and machine learning together, so that technology is genuinely useful to people.",
                bn: "কৃষির সাথে machine learning মেলানোই আমার focus, যেন প্রযুক্তি সত্যিই মানুষের কাজে লাগে।",
              })}
            </p>
          </div>
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-20 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.value.en} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 max-w-[13rem] text-base text-moss">{t(stat.label)}</dt>
              <dd className="text-[clamp(2.4rem,5.5vw,4.25rem)] font-bold leading-none tracking-tight">
                {t(stat.value)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
