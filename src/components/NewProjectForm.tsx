"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SERVICES, loc } from "@/lib/data";
import { createProject } from "@/app/actions/projects";
import { useApp } from "@/components/Providers";
import { FormError, FormOk } from "@/components/AuthShell";
import { ERROR_KEYS } from "@/lib/i18n";

export function NewProjectForm() {
  const router = useRouter();
  const { t, lang } = useApp();
  const [serviceKey, setServiceKey] = useState(SERVICES[0].key);
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);

  const selected = SERVICES.find((s) => s.key === serviceKey)!;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr(null);
    setBusy(true);
    const el = e.currentTarget;
    const res = await createProject(new FormData(el));
    setBusy(false);
    if (!res.ok) {
      setErr(t(ERROR_KEYS[res.code ?? "GENERIC"] ?? "err.generic"));
      return;
    }
    el.reset();
    setServiceKey(SERVICES[0].key);
    setOk(true);
    router.refresh();
    setTimeout(() => setOk(false), 4500);
  }

  return (
    <form onSubmit={onSubmit} className="card p-6 sm:p-7">
      <span className="chip">{t("form.eyebrow")}</span>
      <h2 className="h-display mb-1.5 mt-3 text-[1.5rem]">{t("form.title")}</h2>
      <p className="mb-6 text-sm text-muted">{t("form.sub")}</p>

      <div className="space-y-5">
        <div>
          <label className="field-label">{t("form.whichService")}</label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {SERVICES.map((s) => {
              const active = serviceKey === s.key;
              return (
                <label
                  key={s.key}
                  className="flex cursor-pointer items-start gap-3 rounded-2xl border p-3 transition"
                  style={{
                    borderColor: active ? "var(--primary)" : "var(--border-strong)",
                    background: active ? "var(--primary-soft)" : "var(--surface-2)",
                  }}
                >
                  <input
                    type="radio" name="service" value={s.key} checked={active}
                    onChange={() => setServiceKey(s.key)}
                    className="mt-1 accent-[var(--primary)]"
                  />
                  <span>
                    <span className="block text-[0.9rem] font-bold text-fg">{loc(s.name, lang)}</span>
                    <span className="block text-[0.75rem] font-semibold text-primary">
                      {loc(s.price, lang)}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-line2 bg-surface2 px-4 py-3 text-sm text-muted">
          {t("form.priceNote", {
            service: loc(selected.name, lang),
            price: loc(selected.price, lang),
          })}
        </div>

        <div>
          <label className="field-label" htmlFor="title">{t("form.projectTitle")}</label>
          <input id="title" name="title" required className="field-input"
            placeholder={t("form.projectTitlePh")} />
        </div>

        <div>
          <label className="field-label" htmlFor="description">
            {t("form.describe")} <span className="text-primary">{t("form.required")}</span>
          </label>
          <textarea id="description" name="description" required rows={5} className="field-input"
            placeholder={t("form.describePh")} />
          <p className="mt-2 text-[0.75rem] text-faint">{t("form.describeHint")}</p>
        </div>

        {err && <FormError>{err}</FormError>}
        {ok && <FormOk>{t("form.success")}</FormOk>}

        <button type="submit" disabled={busy} className="btn btn-primary w-full !py-3">
          {busy ? t("form.submitting") : t("form.submit")}
        </button>
      </div>
    </form>
  );
}
