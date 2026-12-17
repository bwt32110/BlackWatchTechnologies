"use client";

import Link from "next/link";
import { useApp } from "@/components/Providers";

export function Logo({ small = false }: { small?: boolean }) {
  const { t } = useApp();
  const s = small ? 28 : 32;
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2 sm:gap-2.5">
      <span
        className="grid place-items-center rounded-[10px] bg-primary"
        style={{ width: s, height: s, boxShadow: "0 6px 16px -8px var(--primary)" }}
        aria-hidden
      >
        <svg width={s * 0.58} height={s * 0.58} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2.5l2.3 6.1 6.2 2.3-6.2 2.3-2.3 6.3-2.3-6.3-6.2-2.3 6.2-2.3L12 2.5z"
            fill="var(--primary-fg)"
          />
        </svg>
      </span>
      <span className="min-w-0 leading-none">
        <b className="block font-display text-[0.92rem] font-extrabold tracking-[-0.02em] text-fg sm:text-[1.02rem]">
          BlackWatch
        </b>
        <span className="mt-0.5 hidden text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-faint sm:block">
          {t("brand.sub")}
        </span>
      </span>
    </Link>
  );
}

export function Reg() {
  const { t } = useApp();
  return <span className="chip">{t("reg.chip")}</span>;
}

export function Sparkles() {
  const pts = [
    { top: "12%", left: "7%", s: 14 },
    { top: "26%", right: "10%", s: 10 },
    { top: "62%", left: "4%", s: 9 },
    { top: "48%", right: "5%", s: 13 },
  ];
  return (
    <>
      {pts.map((p, i) => (
        <span
          key={i}
          className="sparkle animate-twinkle"
          style={{ ...p, animationDelay: `${i * 0.7}s` }}
          aria-hidden
        >
          <svg width={p.s} height={p.s} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.5l2.3 6.1 6.2 2.3-6.2 2.3-2.3 6.3-2.3-6.3-6.2-2.3 6.2-2.3L12 2.5z" />
          </svg>
        </span>
      ))}
    </>
  );
}
