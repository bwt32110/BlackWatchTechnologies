"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { AuthShell, FormError } from "@/components/AuthShell";
import { GOOGLE_LOGIN } from "@/lib/flags";
import { safeNext } from "@/lib/safe";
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
  const next = safeNext(params.get("next"));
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

  async function onGoogle() {
    setErr(null);
    setBusy(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });
    if (error) {
      setErr(error.message);
      setBusy(false);
    }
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
      {GOOGLE_LOGIN && (
      <div className="space-y-4">
        <button
          type="button"
          onClick={onGoogle}
          disabled={busy}
          className="btn btn-ink flex w-full items-center justify-center gap-2 !py-3"
        >
          <span>Continue with Google</span>
        </button>
        <div className="flex items-center gap-2 text-xs text-faint">
          <span className="h-px flex-1 bg-line" />
          <span>or email</span>
          <span className="h-px flex-1 bg-line" />
        </div>
      </div>
      )}
      <form onSubmit={onSubmit} className="mt-4 space-y-4">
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
