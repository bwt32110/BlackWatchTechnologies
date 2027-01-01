"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { AuthShell, FormError } from "@/components/AuthShell";
import { GOOGLE_LOGIN } from "@/lib/flags";
import { safeNext } from "@/lib/safe";
import { useApp } from "@/components/Providers";

export default function StudentLoginPage() {
  return (
    <Suspense fallback={null}>
      <StudentLoginInner />
    </Suspense>
  );
}

function StudentLoginInner() {
  const router = useRouter();
  const params = useSearchParams();
  const track = params.get("track");
  const next = safeNext(params.get("next"), track ? `/student/dashboard?enroll=${encodeURIComponent(track)}` : "/student/dashboard");
  const { lang } = useApp();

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
      title={lang === "bn" ? "স্টুডেন্ট পোর্টাল লগইন" : "Student Portal Login"}
      subtitle={
        lang === "bn"
          ? "আপনার ইন্টার্নশিপ, LinkedIn প্রুফ এবং সার্টিফিকেট দেখতে সাইন ইন করুন।"
          : "Sign in to manage your active internship, submit LinkedIn demo proofs & download your Certificate + LOR."
      }
      footer={
        <>
          {lang === "bn" ? "নতুন স্টুডেন্ট?" : "New student?"}{" "}
          <Link
            href={track ? `/student/signup?track=${track}` : "/student/signup"}
            className="font-bold text-primary hover:underline"
          >
            {lang === "bn" ? "স্টুডেন্ট অ্যাকাউন্ট তৈরি করুন" : "Create student account"}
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
          <label className="field-label" htmlFor="email">
            {lang === "bn" ? "ইমেইল" : "Email"}
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            className="field-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="student@college.edu"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="password">
            {lang === "bn" ? "পাসওয়ার্ড" : "Password"}
          </label>
          <input
            id="password"
            type="password"
            required
            autoComplete="current-password"
            className="field-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>
        {err && <FormError>{err}</FormError>}
        <button type="submit" disabled={busy} className="btn btn-primary w-full !py-3">
          {busy
            ? lang === "bn"
              ? "সাইন ইন হচ্ছে…"
              : "Signing in…"
            : lang === "bn"
              ? "স্টুডেন্ট পোর্টালে প্রবেশ করুন"
              : "Sign in to Student Portal"}
        </button>
      </form>
    </AuthShell>
  );
}
