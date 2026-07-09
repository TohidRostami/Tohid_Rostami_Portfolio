"use client";

import { useLanguage } from "./LanguageProvider";
import { SectionEyebrow } from "./SectionEyebrow";
import { RevealOnScroll } from "./RevealOnScroll";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-20 border-t border-rust/20 bg-bark/30 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <SectionEyebrow>{t.about.eyebrow}</SectionEyebrow>
          <h2 className="mt-5 font-display text-3xl font-bold text-sand sm:text-4xl">
            {t.about.heading}
          </h2>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <RevealOnScroll delay={0.1}>
            <div className="space-y-5">
              {t.about.paragraphs.map((p, i) => (
                <p key={i} className="text-balance text-[1.05rem] leading-relaxed text-sand/80">
                  {p}
                </p>
              ))}
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2}>
            <div
              dir="ltr"
              className="rounded-lg border border-rust/40 bg-ink/70 font-mono text-sm shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]"
            >
              <div className="flex items-center gap-1.5 border-b border-rust/30 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-rust/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-sand/40" />
                <span className="ms-3 text-xs text-sand/50">whoami.sh</span>
              </div>
              <div className="space-y-2.5 px-5 py-5">
                <p className="text-amber">
                  <span className="text-sand/50">$</span> whoami --verbose
                </p>
                {t.about.info.map((line) => (
                  <p key={line.label} className="ps-4 text-sand/85">
                    <span className="text-rust">{line.label}</span>
                    <span className="text-sand/40">: </span>
                    <span dir="auto">{line.value}</span>
                  </p>
                ))}
                <p className="pt-1 text-sand/50">
                  <span className="text-amber">$</span>
                  <span className="ms-1 inline-block h-3.5 w-[7px] animate-blink bg-sand/60 align-middle" />
                </p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
