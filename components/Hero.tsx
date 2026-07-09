"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowDown, FiMail, FiGithub, FiPhone } from "react-icons/fi";
import { useLanguage } from "./LanguageProvider";
import { CONTACT } from "@/lib/content";

export function Hero() {
  const { t } = useLanguage();
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = t.hero.roles;
  const currentRole = roles[roleIndex % roles.length];

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length);
    }, 2600);
    return () => clearInterval(id);
  }, [roles.length]);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="bg-grain relative flex min-h-screen scroll-mt-20 items-center overflow-hidden pt-28 pb-16"
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, rgba(211,152,88,0.14) 1px, transparent 0)",
        backgroundSize: "28px 28px",
      }}
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Text column */}
        <div className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            dir="ltr"
            className="mb-6 inline-flex items-center gap-2 font-mono text-sm text-amber"
          >
            {t.hero.eyebrow}
            <span className="inline-block h-4 w-[2px] animate-blink bg-amber" aria-hidden />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mb-2 text-lg text-sand/80"
          >
            {t.hero.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight text-sand sm:text-6xl lg:text-[3.6rem]"
          >
            <span className="bg-gradient-to-r from-sand to-amber bg-clip-text text-transparent">
              {t.hero.name}
            </span>
          </motion.h1>

          <div className="mt-4 h-10 sm:h-12">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentRole}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="font-display text-xl font-medium text-amber sm:text-2xl"
              >
                {currentRole}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-5 max-w-xl text-balance text-base leading-relaxed text-sand/75 sm:text-lg"
          >
            {t.hero.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => scrollTo("experience")}
              className="rounded-md bg-amber px-6 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              {t.hero.ctaPrimary}
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="rounded-md border border-rust px-6 py-3 text-sm font-semibold text-sand transition-colors hover:border-amber hover:text-amber"
            >
              {t.hero.ctaSecondary}
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="mt-9 flex items-center gap-5"
          >
            <SocialIcon href={CONTACT.githubUrl} label="GitHub">
              <FiGithub size={19} />
            </SocialIcon>
            <SocialIcon href={`mailto:${CONTACT.email}`} label="Email">
              <FiMail size={19} />
            </SocialIcon>
            <SocialIcon href={CONTACT.phoneHref} label="Phone">
              <FiPhone size={19} />
            </SocialIcon>
          </motion.div>
        </div>

        {/* Photo column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 relative mx-auto w-56 sm:w-72 lg:order-2 lg:w-full lg:max-w-sm"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-amber/40 via-rust/30 to-transparent blur-2xl" />
            <div className="relative aspect-square overflow-hidden rounded-full border-2 border-amber/70 shadow-[0_0_0_10px_rgba(21,12,12,0.6)]">
              <Image
                src="/Tohid-rostami.png"
                alt="Tohid Rostami"
                fill
                sizes="(min-width: 1024px) 22rem, 18rem"
                className="object-cover"
                priority
              />
            </div>
            <div
              dir="ltr"
              className="absolute bottom-2 end-2 flex items-center gap-1.5 rounded-full border border-rust/60 bg-ink/85 px-3 py-1.5 font-mono text-[11px] text-sand backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {t.hero.situation}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute inset-x-0 bottom-7 mx-auto flex w-fit flex-col items-center gap-1.5 text-sand/50 transition-colors hover:text-amber"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[11px] uppercase tracking-widest">{t.hero.scrollHint}</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <FiArrowDown size={16} />
        </motion.span>
      </motion.button>
    </section>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-rust/50 text-sand/80 transition-all hover:-translate-y-0.5 hover:border-amber hover:text-amber"
    >
      {children}
    </a>
  );
}
