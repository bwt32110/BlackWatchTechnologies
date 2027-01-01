"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { AuthShell, FormError } from "@/components/AuthShell";
import { AgreeBox } from "@/components/LegalPage";
import { LEGAL_VERSION } from "@/lib/legal";
import { useApp } from "@/components/Providers";

export default function StudentSignupPage() {
  return (
    <Suspense fallback={null}>
      <StudentSignupInner />
    </Suspense>
  );
}

function StudentSignupInner() {
  const router = useRouter();
  const params = useSearchParams();
  const track = params.get("track");
  const nextPath = track ? `/student/dashboard?enroll=${encodeURIComponent(track)}` : "/student/dashboard";
  const { lang } = useApp();

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    college: "",
    password: "",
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
        data: {
          full_name: form.full_name,
          phone: form.phone,
          company: form.college,
          role: "student",
          legal_version: LEGAL_VERSION,
        },
        emailRedirectTo:
          typeof window !== "undefined"
            ? `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`
            : undefined,
      },
    });
    if (error) {
      setErr(error.message);
      setBusy(false);
      return;
    }
    if (data.session) {
      router.push(nextPath);
      router.refresh();
      return;
    }
    setSent(true);
    setBusy(false);
  }

  if (sent) {
    return (
      <AuthShell
        title={lang === "bn" ? "আপনার ইমেইল চেক করুন" : "Check your inbox."}
        subtitle={
          lang === "bn"
            ? "আমরা আপনার ইমেইলে একটি কনফার্মেশন লিঙ্ক পাঠিয়েছি। অ্যাক্টিভ করে সাইন ইন করুন।"
            : "We sent a confirmation link to your email. Activate your student account, then sign in."
        }
        footer={
          <Link href="/student/login" className="font-bold text-primary hover:underline">
            {lang === "bn" ? "স্টুডেন্ট লগইনে যান" : "Go to student login"}
          </Link>
        }
      >
        <div className="rounded-xl border border-line2 bg-surface2 p-4 text-sm text-muted">
          {lang === "bn" ? "কনফার্মেশন পাঠানো হয়েছে:" : "Confirmation sent to"}{" "}
          <b className="text-fg">{form.email}</b>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title={lang === "bn" ? "স্টুডেন্ট অ্যাকাউন্ট তৈরি করুন" : "Create Student Account"}
      subtitle={
        lang === "bn"
          ? "প্রজেক্ট-বেসড ইন্টার্নশিপ, MSME সার্টিফিকেট এবং LOR-এর জন্য সাইন আপ করুন।"
          : "Enroll in one active project track at a time and earn your MSME-registered Certificate & LOR."
      }
      footer={
        <>
          {lang === "bn" ? "ইতিমধ্যে অ্যাকাউন্ট আছে?" : "Already registered?"}{" "}
          <Link href="/student/login" className="font-bold text-primary hover:underline">
            {lang === "bn" ? "লগইন করুন" : "Sign in"}
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="field-label" htmlFor="full_name">
            {lang === "bn" ? "পুরো নাম (সার্টিফিকেটে যেমন থাকবে)" : "Full name (as on Certificate)"}
          </label>
          <input
            id="full_name"
            required
            className="field-input"
            value={form.full_name}
            onChange={set("full_name")}
            placeholder="Ananya Chatterjee"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="email">
              {lang === "bn" ? "ইমেইল" : "Email"}
            </label>
            <input
              id="email"
              type="email"
              required
              className="field-input"
              value={form.email}
              onChange={set("email")}
              placeholder="you@college.edu"
            />
          </div>
          <div>
            <label className="field-label" htmlFor="phone">
              {lang === "bn" ? "ফোন / WhatsApp" : "Phone / WhatsApp"}
            </label>
            <input
              id="phone"
              required
              className="field-input"
              value={form.phone}
              onChange={set("phone")}
              placeholder="+91 …"
            />
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor="college">
            {lang === "bn" ? "কলেজ / ইউনিভার্সিটি" : "College / University"}
          </label>
          <input
            id="college"
            required
            className="field-input"
            value={form.college}
            onChange={set("college")}
            placeholder="e.g. MAKAUT / Heritage Institute"
          />
        </div>

        <div>
          <label className="field-label" htmlFor="password">
            {lang === "bn" ? "পাসওয়ার্ড (কমপক্ষে ১০ অক্ষর)" : "Password (at least 10 characters)"}
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={10}
            className="field-input"
            value={form.password}
            onChange={set("password")}
            placeholder="••••••••"
          />
        </div>

        <AgreeBox checked={agree} onChange={setAgree} />
        {err && <FormError>{err}</FormError>}

        <button type="submit" disabled={busy} className="btn btn-primary w-full !py-3">
          {busy
            ? lang === "bn"
              ? "অ্যাকাউন্ট তৈরি হচ্ছে…"
              : "Creating account…"
            : lang === "bn"
              ? "স্টুডেন্ট অ্যাকাউন্ট খুলুন"
              : "Create Student Account"}
        </button>
      </form>
    </AuthShell>
  );
}
