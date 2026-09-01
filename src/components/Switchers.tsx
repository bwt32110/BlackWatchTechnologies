"use client";

import { LANGS } from "@/lib/i18n";
import { useApp } from "@/components/Providers";

export function LangToggle() {
  const { lang, setLang, t } = useApp();
  return (
    <div
      className="inline-flex shrink-0 items-center rounded-full border border-line2 bg-surface p-0.5"
      role="group"
      aria-label={t("nav.language")}
    >
      {LANGS.map((l) => {
        const active = l.key === lang;
        return (
          <button
            key={l.key}
            onClick={() => setLang(l.key)}
            aria-pressed={active}
            className={`rounded-full px-2 py-1 text-[0.68rem] font-bold transition sm:px-2.5 sm:text-[0.72rem] ${
              active ? "bg-primary text-primary-fg" : "text-muted hover:text-fg"
            }`}
          >
            {l.short}
          </button>
        );
      })}
    </div>
  );
}
