"use client";

import { FiArrowUp } from "react-icons/fi";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-rust/20 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center sm:flex-row sm:justify-between sm:px-8 sm:text-start">
        <div>
          <p dir="ltr" className="font-mono text-xs text-sand/40">
            {t.footer.tagline}
          </p>
          <p className="mt-1 text-xs text-sand/40">{t.footer.rights}</p>
        </div>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-1.5 text-xs font-medium text-sand/60 transition-colors hover:text-amber"
        >
          {t.footer.backToTop}
          <FiArrowUp size={13} />
        </button>
      </div>
    </footer>
  );
}
