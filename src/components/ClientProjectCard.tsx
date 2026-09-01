"use client";

import { StatusPill } from "@/components/StatusPill";
import { serviceLabel, serviceByKey, loc } from "@/lib/data";
import { useApp } from "@/components/Providers";
import type { Project } from "@/lib/types";

export function ClientProjectCard({ p }: { p: Project }) {
  const { t, lang } = useApp();
  const svc = serviceByKey(p.service);
  const est = svc ? loc(svc.price, lang) : p.budget_range ?? "—";
  const date = new Date(p.created_at).toLocaleDateString(lang === "bn" ? "bn-IN" : "en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });

  return (
    <div className="card p-5">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <span className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-primary">
            {serviceLabel(p.service, lang)}
          </span>
          <h3 className="h-display mt-1 text-[1.05rem]">{p.title}</h3>
        </div>
        <StatusPill status={p.status} />
      </div>

      <p className="mb-4 line-clamp-3 text-sm text-muted">{p.description}</p>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-3 text-[0.78rem]">
        <span className="text-faint">
          {t("card.est")} <span className="font-semibold text-primary">{est}</span>
        </span>
        {p.quoted_price && (
          <span className="text-faint">
            {t("card.quote")} <span className="font-bold text-fg">{p.quoted_price}</span>
          </span>
        )}
        <span className="ml-auto text-faint">{date}</span>
      </div>

      {p.admin_notes && (
        <div className="mt-3 rounded-xl border border-line2 bg-surface2 px-3 py-2">
          <span className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-primary">
            {t("card.noteFrom")}
          </span>
          <p className="mt-1 text-[0.85rem] text-fg">{p.admin_notes}</p>
        </div>
      )}
    </div>
  );
}
