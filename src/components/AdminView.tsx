"use client";

import { useMemo, useState } from "react";
import { PortalNav } from "@/components/PortalNav";
import { AdminProjectCard } from "@/components/AdminProjectCard";
import { Sparkles } from "@/components/Brand";
import { useApp } from "@/components/Providers";
import { useGsap, revealOnScroll, countUp, EASE } from "@/lib/motion";
import gsap from "gsap";
import { STATUSES, loc } from "@/lib/data";
import type { Project } from "@/lib/types";

const ACTIVE = ["in_review", "demo_scheduled", "quoted", "confirmed", "in_progress"];

export function AdminView({ email, projects }: { email: string; projects: Project[] }) {
  const { t, lang } = useApp();
  const [filter, setFilter] = useState<string | null>(null);

  const count = (k: string) => projects.filter((p) => p.status === k).length;

  const stats = useMemo(
    () => [
      { label: t("admin.newRequests"), value: count("new") },
      { label: t("admin.active"), value: projects.filter((p) => ACTIVE.includes(p.status)).length },
      { label: t("admin.delivered"), value: count("delivered") },
      { label: t("admin.total"), value: projects.length },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [projects, lang],
  );

  const shown = filter ? projects.filter((p) => p.status === filter) : projects;

  const scope = useGsap<HTMLDivElement>(({ q }) => {
    const tl = gsap.timeline({ defaults: { ease: EASE, duration: 0.6 } });
    tl.fromTo(q("[data-anim='nav']"), { autoAlpha: 0, y: -16 }, { autoAlpha: 1, y: 0, duration: 0.5 })
      .fromTo(q("[data-anim='head']"), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, stagger: 0.08 }, "-=0.2")
      .fromTo(q("[data-anim='stat']"), { autoAlpha: 0, y: 24, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, stagger: 0.07 }, "-=0.3")
      .fromTo(q("[data-anim='chips']"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.35");

    // count the stat tiles up from zero
    q("[data-count]").forEach((el) => {
      const to = Number(el.getAttribute("data-count") || 0);
      el.textContent = "0";
      countUp(el, to);
    });

    revealOnScroll(q("[data-anim='pcard']"), { stagger: 0.07, y: 26 });
  }, [lang, projects.length]);

  return (
    <div ref={scope}>
      <div data-anim="nav">
        <PortalNav name={email} isAdmin active="admin" />
      </div>

      <main className="relative mx-auto w-full max-w-[1120px] px-4 pb-24 pt-10">
        <Sparkles />
        <div className="mb-8">
          <span data-anim="head" className="chip">{t("admin.eyebrow")}</span>
          <h1 data-anim="head" className="h-display mt-4 text-[2.2rem] leading-[1.08]">{t("admin.title")}</h1>
          <p data-anim="head" className="mt-2 max-w-[68ch] text-muted">{t("admin.sub")}</p>
        </div>

        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} data-anim="stat" className="card p-5">
              <div className="h-display text-[1.9rem] tabular-nums" data-count={s.value}>{s.value}</div>
              <div className="mt-1 text-[0.82rem] text-muted">{s.label}</div>
            </div>
          ))}
        </div>

        <div data-anim="chips" className="mb-6 flex flex-wrap gap-2">
          <Chip label={t("admin.all")} active={!filter} onClick={() => setFilter(null)} />
          {STATUSES.map((s) => (
            <Chip
              key={s.key}
              label={`${loc(s.label, lang)} (${count(s.key)})`}
              active={filter === s.key}
              onClick={() => setFilter(s.key)}
            />
          ))}
        </div>

        {shown.length === 0 ? (
          <div className="card p-6 text-sm text-muted">
            {filter ? t("admin.noneFiltered") : t("admin.none")}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {shown.map((p) => (
              <div key={p.id} data-anim="pcard">
                <AdminProjectCard p={p} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="rounded-full border px-3.5 py-1.5 text-[0.78rem] font-semibold transition"
      style={{
        borderColor: active ? "var(--primary)" : "var(--border-strong)",
        background: active ? "var(--primary-soft)" : "var(--surface)",
        color: active ? "var(--primary)" : "var(--fg-muted)",
      }}
    >
      {label}
    </button>
  );
}
