"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { AuthShell, FormError } from "@/components/AuthShell";
import { AgreeBox } from "@/components/LegalPage";
import { LEGAL_VERSION } from "@/lib/legal";
import { useApp } from "@/components/Providers";

export default function SignupPage() {
  const router = useRouter();
  const { t } = useApp();
  const [form, setForm] = useState({
    full_name: "", email: "", phone: "", company: "", password: "",
  });
  const [err, setErr] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!agree) return;
    setErr(null);
    setBusy(true);
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: { full_name: form.full_name, phone: form.phone, company: form.company, legal_version: LEGAL_VERSION },
        emailRedirectTo:
          typeof window !== "undefined"
            ? `${window.location.origin}/auth/callback?next=/dashboard`
            : undefined,
      },
    });
    if (error) {
      setErr(error.message);
      setBusy(false);
      return;
    }
    if (data.session) {
      router.push("/dashboard");
      router.refresh();
      return;
    }
    setSent(true);
    setBusy(false);
  }

  if (sent) {
    return (
      <AuthShell
        title={t("signup.checkInbox")}
        subtitle={t("signup.checkInboxSub")}
        footer={
          <Link href="/login" className="font-bold text-primary hover:underline">
            {t("signup.goSignIn")}
          </Link>
        }
      >
        <div className="rounded-xl border border-line2 bg-surface2 p-4 text-sm text-muted">
          {t("signup.sentTo")} <b className="text-fg">{form.email}</b>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title={t("signup.title")}
      subtitle={t("signup.sub")}
      footer={
        <>
          {t("signup.have")}{" "}
          <Link href="/login" className="font-bold text-primary hover:underline">
            {t("login.signIn")}
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="field-label" htmlFor="full_name">{t("signup.fullName")}</label>
          <input id="full_name" required className="field-input" value={form.full_name}
            onChange={set("full_name")} placeholder="Debjit Sarkar" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="email">{t("login.email")}</label>
            <input id="email" type="email" required autoComplete="email" className="field-input"
              value={form.email} onChange={set("email")} placeholder="you@company.com" />
          </div>
          <div>
            <label className="field-label" htmlFor="phone">{t("signup.phone")}</label>
            <input id="phone" required className="field-input" value={form.phone}
              onChange={set("phone")} placeholder="+91 …" />
          </div>
        </div>
        <div>
          <label className="field-label" htmlFor="company">
            {t("signup.company")} <span className="text-faint">{t("signup.optional")}</span>
          </label>
          <input id="company" className="field-input" value={form.company}
            onChange={set("company")} placeholder="Acme Pvt Ltd" />
        </div>
        <div>
          <label className="field-label" htmlFor="password">{t("login.password")}</label>
          <input id="password" type="password" required minLength={10} autoComplete="new-password"
            className="field-input" value={form.password} onChange={set("password")}
            placeholder={t("signup.passwordHint")} />
        </div>
        <AgreeBox checked={agree} onChange={setAgree} />
        {err && <FormError>{err}</FormError>}
        <button type="submit" disabled={busy} className="btn btn-primary w-full !py-3">
          {busy ? t("signup.creating") : t("signup.create")}
        </button>
      </form>
    </AuthShell>
  );
}
