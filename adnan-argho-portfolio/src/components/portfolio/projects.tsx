"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projectId, projects, type Project } from "@/lib/data";
import { useLang } from "@/lib/lang";

function ProjectLinks({ project }: { project: Project }) {
  const { t } = useLang();
  return (
    <div className="flex flex-wrap gap-x-6">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
          aria-label={`${project.title}: live site`}
        >
          {t({ en: "View live", bn: "Live দেখুন" })} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
      {project.codeUrl && (
        <a
          href={project.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
          aria-label={`${project.title}: source code on GitHub`}
        >
          {t({ en: "Code", bn: "কোড" })}
        </a>
      )}
    </div>
  );
}

function Featured({ project }: { project: Project }) {
  const { t } = useLang();
  return (
    <article id={projectId(project)} className="on-dark overflow-hidden rounded-3xl bg-paddy text-white">
      <div className="grid items-center gap-10 px-6 pt-10 sm:px-12 md:grid-cols-[1.25fr_1fr] md:pt-0">
        <div className="md:py-16">
          <p className="font-medium text-sprout">{t(project.category)}</p>
          <h3 className="mt-2 text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.08] tracking-tight">
            {project.title}
          </h3>
          <p className="mt-5 max-w-[36rem] text-white/85">{t(project.description)}</p>
          <p className="mt-5 text-base text-white/75">{project.tags.join(", ")}</p>
          <div className="mt-4">
            <ProjectLinks project={project} />
          </div>
        </div>
        <div className="mx-auto h-[22rem] w-full max-w-[17.5rem] self-end overflow-hidden md:h-[29.25rem]">
          <div className="rise overflow-hidden rounded-[2.25rem] border-[9px] border-[#06170f] bg-white">
            <Image
              src={project.image}
              alt={t({
                en: `${project.title} app: start screen, identifying rice disease in 3 steps`,
                bn: `${project.title} app: ৩ ধাপে ধানের রোগ চেনার শুরুর স্ক্রিন`,
              })}
              width={460}
              height={900}
              sizes="280px"
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  const { t } = useLang();
  return (
    <article id={projectId(project)} className={`group flex flex-col ${wide ? "lg:col-span-3" : "lg:col-span-2"}`}>
      <div className="rise overflow-hidden rounded-2xl border border-line">
        <Image
          src={project.image}
          alt={`${project.title} homepage screenshot`}
          width={1280}
          height={800}
          sizes={wide ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 1024px) 400px, 100vw"}
          className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <p className="mt-5 font-medium text-moss">{t(project.category)}</p>
      <h3 className={`font-bold leading-tight tracking-tight ${wide ? "text-3xl" : "text-2xl"}`}>
        {project.title}
      </h3>
      <p className="mt-3 text-moss">{t(project.description)}</p>
      <p className="mt-3 text-base font-medium">{project.tags.join(", ")}</p>
      <div className="mt-auto pt-2">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export function Projects() {
  const { t } = useLang();
  const [featured, ...others] = projects;
  // The study platform and EconHub are the two most-used products: give them the wide slots.
  const rest = [...others].sort((a, b) => Number(isWide(b)) - Number(isWide(a)));

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="wrap">
        <h2 className="section-title mb-10">{t({ en: "What I've built", bn: "যা যা বানিয়েছি" })}</h2>
        <Featured project={featured} />
        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-6">
          {rest.map((project) => (
            <ProjectCard key={project.title} project={project} wide={isWide(project)} />
          ))}
        </div>
      </div>
    </section>
  );
}

function isWide(project: Project) {
  return project.title === "SAU Study Platform" || project.title === "SAU EconHub";
}
