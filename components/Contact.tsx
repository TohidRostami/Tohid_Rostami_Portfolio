"use client";

import { FiMail, FiPhone, FiArrowUpRight } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import { useLanguage } from "./LanguageProvider";
import { SectionEyebrow } from "./SectionEyebrow";
import { RevealOnScroll } from "./RevealOnScroll";
import { CONTACT } from "@/lib/content";

export function Contact() {
  const { t } = useLanguage();

  const cards = [
    {
      icon: FiMail,
      label: t.contact.emailLabel,
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
      external: false,
    },
    {
      icon: FiPhone,
      label: t.contact.phoneLabel,
      value: CONTACT.phoneDisplay,
      href: CONTACT.phoneHref,
      external: false,
    },
    {
      icon: SiGithub,
      label: t.contact.githubLabel,
      value: `github.com/${CONTACT.github}`,
      href: CONTACT.githubUrl,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-rust/20 bg-bark/30 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll className="text-center">
          <div className="flex justify-center">
            <SectionEyebrow>{t.contact.eyebrow}</SectionEyebrow>
          </div>
          <h2 className="mt-5 font-display text-3xl font-bold text-sand sm:text-4xl">
            {t.contact.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sand/70">{t.contact.subheading}</p>
        </RevealOnScroll>

        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          {cards.map((card, i) => (
            <RevealOnScroll key={card.label} delay={i * 0.08}>
              <a
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noreferrer" : undefined}
                dir="ltr"
                className="group flex h-full flex-col justify-between rounded-xl border border-rust/30 bg-ink/50 p-5 transition-all hover:-translate-y-1 hover:border-amber/60"
              >
                <div className="flex items-center justify-between">
                  <card.icon className="text-amber" size={22} />
                  <FiArrowUpRight
                    size={16}
                    className="text-sand/30 transition-colors group-hover:text-amber"
                  />
                </div>
                <div className="mt-6">
                  <p className="text-xs uppercase tracking-wide text-sand/45">{card.label}</p>
                  <p className="mt-1 break-words text-sm font-medium text-sand">{card.value}</p>
                </div>
              </a>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={0.3}>
          <p className="mt-8 text-center text-sm text-sand/45">{t.contact.formNote}</p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
