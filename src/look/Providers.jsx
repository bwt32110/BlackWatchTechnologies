"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";

const AppContext = createContext(null);

/** Language, theme and the small messages at the bottom of the screen. */
export const useApp = () => {
  const app = useContext(AppContext);
  if (!app) throw new Error("useApp needs <Providers>");
  return app;
};

const remember = (name, value) => {
  try {
    document.cookie = `${name}=${value}; path=/; max-age=31536000; samesite=lax`;
  } catch {}
};

// The pages seen in this visit, so that "Back" stays on the website.
const trail = [];
export function cameFrom() {
  const last = trail[trail.length - 2];
  return last && !/^\/(dashboard|admin|agree|student\/dashboard)/.test(last) ? last : null;
}

export function Providers({ initialLang, initialTheme, children }) {
  const [lang, setLangState] = useState(initialLang);
  const [theme, setTheme] = useState(initialTheme);
  const [notes, setNotes] = useState([]);
  const path = usePathname() ?? "/";

  useEffect(() => {
    if (trail[trail.length - 1] === path) return;
    if (trail[trail.length - 2] === path) trail.pop();
    else trail.push(path);
  }, [path]);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const setLang = useCallback((next) => {
    setLangState(next);
    remember("bw_lang", next);
  }, []);
  const toggleTheme = useCallback(() => {
    setTheme((now) => {
      const next = now === "dark" ? "light" : "dark";
      remember("bw_theme", next);
      return next;
    });
  }, []);
  const say = useCallback((text, bad) => {
    const id = Date.now() + Math.random();
    setNotes((all) => [...all.slice(-2), { id, text, bad }]);
    setTimeout(() => setNotes((all) => all.filter((n) => n.id !== id)), bad ? 7000 : 4200);
  }, []);

  const app = useMemo(
    () => ({
      lang,
      theme,
      setLang,
      toggleTheme,
      say,
      tr: (en, bn) => (lang === "bn" ? bn : en),
      l: (both) => both[lang] ?? both.en,
    }),
    [lang, theme, setLang, toggleTheme, say],
  );

  return (
    <AppContext.Provider value={app}>
      {children}
      <div
        className="no-print pointer-events-none fixed inset-x-0 bottom-5 z-[90] flex flex-col items-center gap-2 px-4"
        role="status"
        aria-live="polite"
      >
        {notes.map((n) => (
          <p
            key={n.id}
            className={`a-rise pointer-events-auto max-w-md rounded-[22px] px-5 py-3 font-semibold shadow-xl ${n.bad ? "bg-bad text-white dark:text-black" : "bg-ink text-paper"}`}
          >
            {n.text}
          </p>
        ))}
      </div>
    </AppContext.Provider>
  );
}
