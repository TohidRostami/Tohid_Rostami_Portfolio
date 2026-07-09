"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";

const SECTION_IDS = [
  "home",
  "about",
  "skills",
  "experience",
  "education",
  "contact",
] as const;

export function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [pendingSection, setPendingSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (menuOpen || !pendingSection) return;

    requestAnimationFrame(() => {
      document.getElementById(pendingSection)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      setPendingSection(null);
    });
  }, [menuOpen, pendingSection]);
  
  const links: { id: (typeof SECTION_IDS)[number]; label: string }[] = [
    { id: "home", label: t.nav.home },
    { id: "about", label: t.nav.about },
    { id: "skills", label: t.nav.skills },
    { id: "experience", label: t.nav.experience },
    { id: "education", label: t.nav.education },
    { id: "contact", label: t.nav.contact },
  ];

  const handleNav = (id: string) => {
    setPendingSection(id);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink/85 backdrop-blur-md border-b border-rust/30"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8 py-3.5">
        <button
          onClick={() => handleNav("home")}
          dir="ltr"
          className="flex items-center gap-2.5 font-mono text-sm text-sand/90 hover:text-amber transition-colors"
          aria-label="Scroll to top"
        >
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-rust/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-sand/40" />
          </span>
          <span className="hidden sm:inline">tohidrostami@portfolio:~$</span>
          <span className="inline sm:hidden">tr@pf:~$</span>
        </button>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                active === link.id
                  ? "text-amber"
                  : "text-sand/75 hover:text-sand"
              }`}
            >
              {link.label}
              {active === link.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-3 -bottom-0.5 h-px bg-amber"
                />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <LanguageToggle className="hidden sm:flex" />
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-md border border-rust/50 text-sand"
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            <div className="flex flex-col gap-1.5">
              <span
                className={`h-px w-4 bg-current transition-transform ${menuOpen ? "translate-y-[6.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-4 bg-current transition-opacity ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`h-px w-4 bg-current transition-transform ${menuOpen ? "-translate-y-[6.5px] -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-rust/30 bg-ink/95 backdrop-blur-md"
          >
            <div className="flex flex-col px-5 py-3">
              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`py-2.5 text-start text-sm font-medium ${
                    active === link.id ? "text-amber" : "text-sand/80"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-2 sm:hidden">
                <LanguageToggle />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
