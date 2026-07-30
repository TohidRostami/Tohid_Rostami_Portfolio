"use client";

import { useLanguage } from "./LanguageProvider";
import { SectionEyebrow } from "./SectionEyebrow";
import { RevealOnScroll } from "./RevealOnScroll";
import { iconMap } from "@/lib/icon-map";
import Link from "next/link";
import { SiLinkerd } from "react-icons/si";

export function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <SectionEyebrow>{t.skills.eyebrow}</SectionEyebrow>
          <h2 className="mt-5 font-display text-3xl font-bold text-sand sm:text-4xl">
            {t.skills.heading}
          </h2>
          <p className="mt-3 max-w-xl text-sand/70">{t.skills.subheading}</p>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.skills.categories.map((cat, i) => (
            <RevealOnScroll key={cat.label} delay={i * 0.07}>
              <div className="h-full rounded-xl border border-rust/30 bg-bark/40 p-6 transition-colors hover:border-amber/50">
                <h3 className="mb-4 font-display text-base font-semibold text-amber">
                  {cat.label}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {cat.items.map((item) => {
                    const Icon = iconMap[item.icon];
                    return (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-2 rounded-full border border-rust/40 bg-ink/50 px-3 py-1.5 text-sm text-sand/85 transition-all hover:-translate-y-0.5 hover:border-amber/60 hover:text-sand"
                      >
                        {Icon && (
                          <Icon size={15} className="text-amber shrink-0" />
                        )}
                        {item.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <div className="my-6">
          <RevealOnScroll>
            <h2 className="mt-5 font-display text-3xl font-bold text-sand sm:text-4xl">
              {t.projects.name}
            </h2>
            <p className="mt-3 max-w-xl text-sand/70">
              {t.projects.subheading}
            </p>
          </RevealOnScroll>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.projects.items.map((item, i) => (
            <RevealOnScroll key={item.name} delay={i * 0.07}>
              <div className="h-full rounded-xl border border-rust/30 bg-bark/40 p-6 transition-colors hover:border-amber/50">
                <h3 className="mb-4 font-display text-base font-semibold text-amber">
                  {item.name}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {item.language.map((item) => {
                    const Icon = iconMap[item.icon];
                    return (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-2 rounded-full border border-rust/40 bg-ink/50 px-3 py-1.5 text-sm text-sand/85 transition-all hover:-translate-y-0.5 hover:border-amber/60 hover:text-sand"
                      >
                        {Icon && (
                          <Icon size={15} className="text-amber shrink-0" />
                        )}
                        {item.name}
                      </span>
                    );
                  })}
                </div>
                <p className="inline-flex items-center gap-2 rounded-2xl border border-rust/40  mt-2 px-3 py-1.5 text-sm text-sand/85 transition-all hover:-translate-y-0.5 hover:border-amber/60 hover:text-sand">
                  {item.description}
                </p>

                <Link
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-rust/40 bg-ink/50 mt-2 px-3 py-1.5 text-sm text-sand/85 transition-all hover:-translate-y-0.5 hover:border-amber/60 hover:text-sand"
                >
                  <SiLinkerd className="text-amber shrink-0" />
                   {item.linkName} 
                </Link>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
