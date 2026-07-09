"use client";

import { FiCheckCircle } from "react-icons/fi";
import { useLanguage } from "./LanguageProvider";
import { SectionEyebrow } from "./SectionEyebrow";
import { RevealOnScroll } from "./RevealOnScroll";

export function EducationCompetencies() {
  const { t } = useLanguage();

  return (
    <section id="education" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-10">
          {/* Education */}
          <div>
            <RevealOnScroll>
              <SectionEyebrow>{t.education.eyebrow}</SectionEyebrow>
              <h2 className="mt-5 font-display text-3xl font-bold text-sand sm:text-4xl">
                {t.education.heading}
              </h2>
            </RevealOnScroll>

            <div className="mt-8 space-y-4">
              {t.education.items.map((item, i) => (
                <RevealOnScroll key={item.degree} delay={0.1 + i * 0.08}>
                  <div className="rounded-lg border border-rust/30 bg-bark/40 p-5 transition-colors hover:border-amber/50">
                    <p className="font-display font-semibold text-sand">{item.degree}</p>
                    <p className="mt-1 text-sm text-amber">{item.institution}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          {/* Competencies */}
          <div>
            <RevealOnScroll delay={0.05}>
              <span
                dir="ltr"
                className="inline-flex items-center gap-2 rounded-full border border-rust/50 bg-bark/60 px-3 py-1 font-mono text-[13px] tracking-tight text-amber"
              >
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-amber/80" />
                --skills
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold text-sand sm:text-4xl">
                {t.competencies.heading}
              </h2>
            </RevealOnScroll>

            <div className="mt-8 space-y-6">
              {t.competencies.groups.map((group, i) => (
                <RevealOnScroll key={group.label} delay={0.15 + i * 0.08}>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-sand/55">
                    {group.label}
                  </h3>
                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2 text-sm text-sand/80"
                      >
                        <FiCheckCircle className="shrink-0 text-amber" size={15} />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
