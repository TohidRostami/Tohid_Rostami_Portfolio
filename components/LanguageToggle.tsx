"use client";

import { useLanguage } from "./LanguageProvider";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      dir="ltr"
      aria-label="Switch language / تغییر زبان"
      className={`relative flex h-8 w-[85px] items-center rounded-full border border-rust/60 bg-ink/60 px-1 font-mono text-[11px] font-medium transition-colors hover:border-amber/60 ${className}`}
    >
      <span
        className={`absolute top-0.5 h-6 w-8 rounded-full bg-amber transition-transform duration-300 ease-out ${
          lang === "fa" ? "translate-x-[35px]" : "translate-x-0"
        }`}
      />
      <span
        className={`z-10 flex-1 text-center transition-colors duration-300 ${
          lang === "en" ? "text-ink" : "text-sand/70"
        }`}
      >
        EN
      </span>
      <span
        className={`z-10 flex-1 text-center transition-colors duration-300 ${
          lang === "fa" ? "text-ink" : "text-sand/70"
        }`}
      >
        FA
      </span>
    </button>
  );
}
