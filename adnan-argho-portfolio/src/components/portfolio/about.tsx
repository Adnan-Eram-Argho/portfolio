import { stats } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="bg-mist py-20 md:py-28">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <h2 className="section-title">মাঠের কৃষিজ্ঞান, সাথে machine learning</h2>
          <div className="max-w-[42rem] space-y-5 text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
            <p>
              আমি Agricultural Economics student এবং self-taught full-stack developer। আমি real
              products বানাই: SAU students-দের ব্যবহৃত study platform, একটি academic blog
              platform, আর বাংলাদেশি farmers-দের জন্য একটি offline rice-disease detection app।
            </p>
            <p>
              কৃষির সাথে machine learning মেলানোই আমার focus, যেন প্রযুক্তি সত্যিই মানুষের কাজে
              লাগে।
            </p>
          </div>
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-20 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 max-w-[13rem] text-base text-moss">{stat.label}</dt>
              <dd className="text-[clamp(2.4rem,5.5vw,4.25rem)] font-bold leading-none tracking-tight">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
