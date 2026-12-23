import { FileText } from "lucide-react";
import { RESUME_URL } from "@/lib/data";
import { PaddyField } from "./paddy-field";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[max(46rem,100svh)] flex-col overflow-hidden hero-sky pt-28 sm:pt-32"
    >
      <PaddyField className="absolute -left-[30%] bottom-0 h-1/2 w-[130%] max-w-none sm:left-0 sm:h-[58%] sm:w-full" />
      <div className="wrap relative">
        <h1 className="text-[clamp(3rem,9vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.035em]">
          Adnan Eram Argho
        </h1>
        <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[38rem] text-lg leading-relaxed sm:text-xl">
            Full-stack developer, আর Sher-e-Bangla Agricultural University-তে Agricultural
            Economics-এর student। বাংলাদেশি farmers ও students-দের জন্য real products আর AI
            tools বানাই।
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href="#projects" className="btn bg-sun text-white hover:bg-[#b52d14]">
              Projects দেখুন
            </a>
            <a href="#contact" className="btn bg-background text-ink hover:bg-ink hover:text-background">
              যোগাযোগ করুন
            </a>
            {/* Phones get this in the menu: a third button would cover the picture */}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn hidden border-2 border-ink py-1.5 hover:bg-ink hover:text-background sm:inline-flex"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
