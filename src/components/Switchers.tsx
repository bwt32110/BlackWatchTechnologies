"use client";

import { LANGS } from "@/lib/i18n";
import { useApp } from "@/components/Providers";

export function ThemeToggle() {
  const { theme, toggleTheme, t } = useApp();
  const dark = theme === "dark";
  return (
    <button
      onClick={toggleTheme}
      aria-label={t("nav.theme")}
      title={t("nav.theme")}
      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line2 bg-surface text-fg transition hover:border-primary hover:text-primary sm:h-9 sm:w-9"
    >
      {dark ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"
            stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M20 14.2A8.2 8.2 0 019.8 4a8.2 8.2 0 100 16 8.2 8.2 0 0010.2-5.8z"
            stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}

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
