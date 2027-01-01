"use client";
import { useApp } from "./Providers";
import Link from "next/link";
import { Icon } from "./icons";
import { Brand, LanguageButton, ThemeButton } from "./Shell";
import { signOut } from "@/app/actions/auth";
import { STEPS, statusOf, stepAt } from "./services";

export function PortalHeader({ name, admin, to = "client" }) {
  let { tr } = useApp();
  return (
    <header className="no-print sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div className="glass mx-auto flex max-w-page items-center justify-between gap-2 rounded-full p-1.5 pl-2.5">
        <span className="flex items-center">
          <Link
            href={to === "student" ? "/student" : "/"}
            aria-label={tr("Back to the website", "ওয়েবসাইটে ফিরুন")}
            title={tr("Back to the website", "ওয়েবসাইটে ফিরুন")}
            className="-ml-1 grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-black/5 dark:hover:bg-white/10"
          >
            <Icon name="left" />
          </Link>
          <Brand />
        </span>
        <div className="flex items-center gap-0.5">
          {admin && to !== "admin" && (
            <Link
              href="/admin"
              className="flex min-h-[44px] items-center rounded-full px-3.5 font-semibold hover:bg-black/5 dark:hover:bg-white/10"
            >
              {tr("Admin", "অ্যাডমিন")}
            </Link>
          )}
          <span className="hidden max-w-[180px] truncate px-3 font-semibold lg:block">{name}</span>
          <LanguageButton />
          <span className="hidden sm:block">
            <ThemeButton />
          </span>
          <form action={signOut.bind(null, to)}>
            <button
              aria-label={tr("Log out", "লগআউট")}
              title={tr("Log out", "লগআউট")}
              className="grid h-11 w-11 place-items-center rounded-full hover:bg-black/5 dark:hover:bg-white/10"
            >
              <Icon name="out" size={20} />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}

export const TONES = {
  new: "bg-gold text-black",
  progress: "bg-goldbg text-ink",
  good: "bg-okbg text-ok",
  muted: "bg-mist text-soft",
};

export function StatusPill({ status }) {
  let { l } = useApp(),
    n = statusOf(status);
  return <span className={`tag ${TONES[n.tone]}`}>{l(n.label)}</span>;
}

export function ProgressLine({ status }) {
  let { l, tr } = useApp(),
    r = stepAt(status),
    i = status === "delivered" || status === "closed";
  return (
    <ol className="relative grid grid-cols-5 pt-9" aria-label={tr("Progress", "অগ্রগতি")}>
      <span aria-hidden={true} className="absolute left-[10%] right-[10%] top-[47px] h-1.5 rounded-full bg-line" />
      <span
        aria-hidden={true}
        className="absolute left-[10%] top-[47px] h-1.5 rounded-full bg-gold transition-[width] duration-700"
        style={{
          width: `${r * 20}%`,
        }}
      />
      <span
        aria-hidden={true}
        className="absolute top-0 -ml-[21px] transition-[left] duration-700"
        style={{
          left: `${10 + r * 20}%`,
        }}
      >
        <OwnerMark />
      </span>
      {STEPS.map((o, s) => (
        <li key={o.label.en} aria-current={s === r ? "step" : undefined} className="flex flex-col items-center gap-2.5 px-0.5 text-center">
          <span
            className={`relative mt-[1px] h-[22px] w-[22px] rounded-full border-[5px] ${s < r || (i && s === r) ? "border-gold bg-black dark:bg-white" : s === r ? "border-gold bg-white" : "border-line bg-paper"}`}
          />
          <span className={`text-[.86rem] leading-tight sm:text-base ${s === r ? "font-semibold" : "text-soft"}`}>{l(o.label)}</span>
        </li>
      ))}
    </ol>
  );
}

export function OwnerMark({ size = 42 }) {
  return (
    <svg width={size} height={(size * 30) / 42} viewBox="0 0 42 30" aria-hidden={true}>
      <rect x="1" y="1" width="36" height="3.6" rx="1.8" fill="#ffcd00" />
      <path d="M4 4v15M15 4v14M32 4l4 10" stroke="#8b93a3" strokeWidth="1.5" />
      <path d="M2.500 16.500h13V20h11l2.500-7h6.500l3.500 4.500V22a2 2 0 0 1-2 2h-32a2.500 2.500 0 0 1-2.500-2.500v-5Z" fill="#ffcd00" />
      <path d="M5 11.500h2.200v5H14V19H5z" fill="#20242f" />
      <circle cx="22.500" cy="8.800" r="2.300" fill="#d9b888" />
      <path d="M20 20v-6a2.500 2.500 0 0 1 5 0v6" fill="#fff" stroke="#c9ced6" strokeWidth=".6" />
      <circle cx="9" cy="24.500" r="4.300" fill="#20242f" />
      <circle cx="33" cy="24.500" r="4.300" fill="#20242f" />
      <circle cx="9" cy="24.500" r="1.600" fill="#fff" />
      <circle cx="33" cy="24.500" r="1.600" fill="#fff" />
    </svg>
  );
}

export const Tabs = ({ all, value, onPick, label }) => (
  <nav
    aria-label={label}
    className="no-print -mx-5 flex gap-1 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:sticky lg:top-24 lg:flex-col lg:self-start lg:overflow-visible"
  >
    {all.map((i) => (
      <button
        key={i.key}
        type="button"
        aria-current={value === i.key ? "page" : undefined}
        onClick={() => onPick(i.key)}
        className={`flex min-h-[48px] shrink-0 items-center gap-3 rounded-full px-4 text-left font-semibold lg:w-full ${value === i.key ? "bg-ink text-paper" : "hover:bg-mist"}`}
      >
        <Icon name={i.icon} size={20} />
        <span className="flex-1">{i.name}</span>
        {!!i.count && (
          <span className="grid h-6 min-w-6 place-items-center rounded-full bg-gold px-1.5 text-[.85rem] font-bold text-black">
            {i.count}
          </span>
        )}
      </button>
    ))}
  </nav>
);
