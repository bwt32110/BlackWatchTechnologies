"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { AuthShell, FormError } from "@/components/AuthShell";
import { useApp } from "@/components/Providers";

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginInner />
    </Suspense>
  );
}

function LoginInner() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/dashboard";
  const { t } = useApp();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setBusy(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setErr(error.message);
      setBusy(false);
      return;
    }
    router.push(next);
    router.refresh();
  }

  return (
    <AuthShell
      title={t("login.title")}
      subtitle={t("login.sub")}
      footer={
        <>
          {t("login.newHere")}{" "}
          <Link href="/signup" className="font-bold text-primary hover:underline">
            {t("login.createAccount")}
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="field-label" htmlFor="email">{t("login.email")}</label>
          <input id="email" type="email" required autoComplete="email" className="field-input"
            value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" />
        </div>
        <div>
          <label className="field-label" htmlFor="password">{t("login.password")}</label>
          <input id="password" type="password" required autoComplete="current-password"
            className="field-input" value={password}
            onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </div>
        {err && <FormError>{err}</FormError>}
        <button type="submit" disabled={busy} className="btn btn-primary w-full !py-3">
          {busy ? t("login.signingIn") : t("login.signIn")}
        </button>
      </form>
    </AuthShell>
  );
}
