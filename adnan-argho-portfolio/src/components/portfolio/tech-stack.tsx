"use client";

import Image from "next/image";
import { useState } from "react";
import { projectId, projectsUsing, techStack } from "@/lib/data";
import { useLang } from "@/lib/lang";

function UsedIn({ skill }: { skill: string }) {
  const { t } = useLang();
  return (
    <>
      <p className="mb-4 text-xl font-bold">{t({ en: `Built with ${skill}`, bn: `${skill} দিয়ে বানানো` })}</p>
      <ul className="space-y-3">
        {projectsUsing(skill).map((p) => (
          <li key={p.title}>
            <a
              href={`#${projectId(p)}`}
              className="flex items-center gap-4 rounded-xl bg-mist p-2.5 pr-4 font-semibold leading-tight hover:underline"
            >
              <Image
                src={p.image}
                alt=""
                width={240}
                height={150}
                sizes="112px"
                className="h-[4.4rem] w-28 shrink-0 rounded-lg object-cover object-top"
              />
              {p.title}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export function TechStack() {
  const { t } = useLang();
  const [skill, setSkill] = useState("React");
  const [group, setGroup] = useState<string>(techStack[0].title);

  return (
    <section id="skills" className="py-20 md:py-28">
      <div className="wrap">
        <h2 className="section-title">{t({ en: "What I work with", bn: "যা যা দিয়ে কাজ করি" })}</h2>
        <p className="mt-4 max-w-[36rem] text-lg text-moss">
          {t({
            en: "Tap a coloured skill to see which projects use it.",
            bn: "রঙিন skill-এ চাপ দিন, কোন project-এ ব্যবহার করেছি দেখাবে।",
          })}
        </p>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div className="space-y-8">
            {techStack.map((g) => (
              <div key={g.title}>
                <h3 className="mb-3 text-xl font-bold">{g.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li key={item}>
                      {projectsUsing(item).length > 0 ? (
                        <button
                          type="button"
                          aria-pressed={skill === item}
                          onClick={() => {
                            setSkill(item);
                            setGroup(g.title);
                          }}
                          className="min-h-11 rounded-lg bg-sprout px-4 font-semibold text-[#0c2b20] transition-colors hover:bg-[#d8f07c] aria-pressed:bg-sun aria-pressed:text-white"
                        >
                          {item}
                        </button>
                      ) : (
                        <span className="flex min-h-11 items-center rounded-lg border border-line px-4 text-moss">
                          {item}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
                {/* Phones: answer right where the tap happened */}
                {group === g.title && (
                  <div className="mt-5 lg:hidden" aria-live="polite">
                    <UsedIn skill={skill} />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden lg:sticky lg:top-24 lg:block lg:self-start" aria-live="polite">
            <UsedIn skill={skill} />
          </div>
        </div>
      </div>
    </section>
  );
}
