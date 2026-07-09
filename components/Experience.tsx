"use client";

import { useLanguage } from "./LanguageProvider";
import { SectionEyebrow } from "./SectionEyebrow";
import { RevealOnScroll } from "./RevealOnScroll";

const HASHES: Record<string, string> = {
  farazapp: "f4a9c2e",
  rokla: "b8e21d0",
  confidential: "3c7f1a9",
  taha: "9d2e6b4",
};

export function Experience() {
  const { t } = useLanguage();

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-rust/20 bg-bark/30 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <SectionEyebrow>{t.experience.eyebrow}</SectionEyebrow>
          <h2 className="mt-5 font-display text-3xl font-bold text-sand sm:text-4xl">
            {t.experience.heading}
          </h2>
          <p className="mt-3 max-w-xl text-sand/70">{t.experience.subheading}</p>
        </RevealOnScroll>

        <div className="relative mt-14 ps-7 sm:ps-9">
          <div className="absolute start-[7px] top-1 bottom-1 w-px bg-rust/40 sm:start-[9px]" aria-hidden />

          <div className="space-y-12">
            {t.experience.items.map((item, i) => (
              <RevealOnScroll key={item.id} delay={i * 0.08} className="relative">
                <span
                  className="absolute start-[-28px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-amber bg-ink sm:start-[-36px]"
                  aria-hidden
                />

                <div dir="ltr" className="mb-2 font-mono text-xs text-sand/45">
                  commit {HASHES[item.id]} <span className="text-rust">·</span> {item.id}
                </div>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-display text-lg font-semibold text-sand sm:text-xl">
                    {item.role}
                  </h3>
                  <span className="text-sand/50">@</span>
                  <span className="font-medium text-amber">{item.company}</span>
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-sand/50">
                  <span dir="ltr">{item.period}</span>
                  {item.companyNote && (
                    <span className="italic text-sand/40">({item.companyNote})</span>
                  )}
                </div>

                <p className="mt-3 max-w-2xl text-[0.98rem] leading-relaxed text-sand/75">
                  {item.description}
                </p>

                {item.tags && item.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-rust/40 bg-ink/50 px-2.5 py-1 text-xs text-sand/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {item.highlight && (
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-amber/10 px-3 py-1 text-xs font-medium text-amber">
                    ★ {item.highlight}
                  </div>
                )}
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
