"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { STATUSES, serviceLabel, serviceByKey, loc } from "@/lib/data";
import { updateProject } from "@/app/actions/projects";
import { StatusPill } from "@/components/StatusPill";
import { useApp } from "@/components/Providers";
import { FormError } from "@/components/AuthShell";
import { ERROR_KEYS } from "@/lib/i18n";
import type { Project } from "@/lib/types";

export function AdminProjectCard({ p }: { p: Project }) {
  const router = useRouter();
  const { t, lang } = useApp();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState(p.status);
  const [quote, setQuote] = useState(p.quoted_price ?? "");
  const [notes, setNotes] = useState(p.admin_notes ?? "");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const svc = serviceByKey(p.service);
  const est = svc ? loc(svc.price, lang) : p.budget_range ?? "—";
  const when = new Date(p.created_at).toLocaleString(lang === "bn" ? "bn-IN" : "en-IN", {
    day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
  });

  async function save() {
    setBusy(true);
    setErr(null);
    const fd = new FormData();
    fd.set("id", p.id);
    fd.set("status", status);
    fd.set("quoted_price", quote);
    fd.set("admin_notes", notes);
    const res = await updateProject(fd);
    setBusy(false);
    if (!res.ok) {
      setErr(t(ERROR_KEYS[res.code ?? "GENERIC"] ?? "err.generic"));
      return;
    }
    setSaved(true);
    router.refresh();
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-primary">
              {serviceLabel(p.service, lang)}
            </span>
            <span className="text-[0.72rem] text-faint">{when}</span>
          </div>
          <h3 className="h-display mt-1 text-[1.05rem]">{p.title}</h3>
        </div>
        <StatusPill status={p.status} />
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.82rem] text-muted">
        <span className="font-semibold text-fg">{p.contact_name || "—"}</span>
        {p.company && <span>· {p.company}</span>}
        {p.contact_email && (
          <a href={`mailto:${p.contact_email}`} className="hover:text-primary">{p.contact_email}</a>
        )}
        {p.contact_phone && (
          <a href={`tel:${p.contact_phone}`} className="hover:text-primary">{p.contact_phone}</a>
        )}
      </div>

      <p className="mt-3 whitespace-pre-wrap rounded-xl border border-line bg-surface2 p-3 text-sm text-muted">
        {p.description}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.78rem] text-faint">
        <span>{t("card.est")} <span className="font-semibold text-primary">{est}</span></span>
        {p.quoted_price && (
          <span>{t("card.quote")} <span className="font-bold text-fg">{p.quoted_price}</span></span>
        )}
      </div>

      <button onClick={() => setOpen((o) => !o)}
        className="mt-4 text-sm font-bold text-primary hover:underline">
        {open ? t("admin.close") : `${t("admin.manage")} ↓`}
      </button>

      {open && (
        <div className="mt-4 space-y-4 border-t border-line pt-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="field-label">{t("admin.status")}</label>
              <select className="field-input" value={status} onChange={(e) => setStatus(e.target.value)}>
                {STATUSES.map((s) => (
                  <option key={s.key} value={s.key}>{loc(s.label, lang)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="field-label">{t("admin.quotedPrice")}</label>
              <input className="field-input" value={quote} onChange={(e) => setQuote(e.target.value)}
                placeholder={t("admin.quotedPh")} />
            </div>
          </div>
          <div>
            <label className="field-label">{t("admin.noteToClient")}</label>
            <textarea className="field-input" rows={3} value={notes}
              onChange={(e) => setNotes(e.target.value)} placeholder={t("admin.notePh")} />
          </div>
          {err && <FormError>{err}</FormError>}
          <div className="flex items-center gap-3">
            <button onClick={save} disabled={busy} className="btn btn-primary !py-2.5">
              {busy ? t("admin.saving") : t("admin.save")}
            </button>
            {saved && <span className="text-sm font-semibold" style={{ color: "var(--ok)" }}>{t("admin.saved")}</span>}
          </div>
        </div>
      )}
    </div>
  );
}
