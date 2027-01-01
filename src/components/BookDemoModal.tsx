"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { SERVICES, loc } from "@/lib/data";
import { useApp } from "@/components/Providers";

export function BookDemoModal({
  open,
  initialServiceKey = "erp",
  onClose,
}: {
  open: boolean;
  initialServiceKey?: string;
  onClose: () => void;
}) {
  const { lang } = useApp();

  const [tab, setTab] = useState<"book" | "login">("book");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceKey, setServiceKey] = useState(initialServiceKey);
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    setServiceKey(initialServiceKey);
  }, [initialServiceKey]);

  if (!open) return null;

  async function handleContinueWithGoogle(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);

    if (tab === "book" && (!fullName.trim() || !phone.trim())) {
      setErr(
        lang === "bn"
          ? "নাম এবং ফোন নম্বর বাধ্যতামূলক।"
          : "Full name & phone number are mandatory before continuing with Google."
      );
      return;
    }

    setBusy(true);
    const supabase = createClient();

    // Kept in this tab while Google signs them in. It never goes into the address bar or server logs.
    if (tab === "book") {
      sessionStorage.setItem("bw_demo", JSON.stringify({ serviceKey, fullName: fullName.trim(), phone: phone.trim(), notes: notes.trim() }));
    }
    const nextPath = "/dashboard";

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
      },
    });

    if (error) {
      setBusy(false);
      setErr(error.message);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div
        className="w-full max-w-[460px] rounded-3xl border border-line2 bg-surface p-6 text-fg shadow-2xl"
        style={{ boxShadow: "var(--shadow)" }}
      >
        <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-primary-soft text-xs font-extrabold text-primary">
              ✓
            </span>
            <h2 className="h-display text-base font-bold">
              {tab === "book"
                ? lang === "bn"
                  ? "ডেমো বুক করুন · Google ভেরিফাইড"
                  : "Book a Free Demo · Google Verified"
                : lang === "bn"
                  ? "রিটার্নিং ক্লায়েন্ট লগইন"
                  : "Returning Client Login"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-line px-3 py-1 text-xs font-bold text-muted hover:text-fg"
          >
            Close
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-full border border-line bg-surface2 p-1">
          <button
            type="button"
            onClick={() => {
              setTab("book");
              setErr(null);
            }}
            className={`rounded-full py-1.5 text-xs font-bold transition ${
              tab === "book" ? "bg-primary text-primary-fg" : "text-muted hover:text-fg"
            }`}
          >
            {lang === "bn" ? "ফ্রি ডেমো বুক করুন" : "Book a Demo"}
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("login");
              setErr(null);
            }}
            className={`rounded-full py-1.5 text-xs font-bold transition ${
              tab === "login" ? "bg-primary text-primary-fg" : "text-muted hover:text-fg"
            }`}
          >
            {lang === "bn" ? "আগেই অ্যাকাউন্ট আছে? লগইন" : "Already a Client? Login"}
          </button>
        </div>

        <form onSubmit={handleContinueWithGoogle} className="mt-4 space-y-3.5">
          {tab === "book" ? (
            <>
              <div>
                <label className="field-label" htmlFor="demo_name">
                  Full Name *
                </label>
                <input
                  id="demo_name"
                  required
                  className="field-input"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Arjun Sen"
                />
              </div>
              <div>
                <label className="field-label" htmlFor="demo_phone">
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="demo_phone"
                  required
                  className="field-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98300 41290"
                />
              </div>
              <div>
                <label className="field-label" htmlFor="demo_service">
                  Service for Demo *
                </label>
                <select
                  id="demo_service"
                  className="field-input"
                  value={serviceKey}
                  onChange={(e) => setServiceKey(e.target.value)}
                >
                  {SERVICES.filter((s) => s.key !== "advice").map((s) => (
                    <option key={s.key} value={s.key}>
                      {loc(s.name, lang)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label" htmlFor="demo_notes">
                  Quick Requirement (optional)
                </label>
                <input
                  id="demo_notes"
                  className="field-input"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Need GST billing + inventory for 2 branches"
                />
              </div>
            </>
          ) : (
            <p className="rounded-xl border border-line bg-surface2 p-3.5 text-xs text-muted">
              {lang === "bn"
                ? "আপনার Google অ্যাকাউন্ট দিয়ে সরাসরি ক্লায়েন্ট ট্র্যাকার ও ড্যাশবোর্ডে প্রবেশ করুন।"
                : "Sign in instantly with your verified Google account to view your 12h SLA tracker and project milestones."}
            </p>
          )}

          <p className="text-[0.72rem] text-muted">
            {lang === "bn"
              ? "Google ভেরিফিকেশনের মাধ্যমে ভুয়া লিড ছাড়াই ১২ ঘণ্টার কলব্যাক SLA ও লাইভ ট্র্যাকার অ্যাক্টিভ হবে।"
              : "Instant Google verification — no OTP wait, zero fake leads, unlocks your 12-hour callback SLA & live tracker."}
          </p>

          {err && (
            <div className="rounded-xl border border-crit/40 bg-crit-soft p-2.5 text-xs font-semibold text-crit">
              {err}
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="btn btn-ink flex w-full items-center justify-center gap-2.5 !py-3 !text-sm"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>{busy ? "Redirecting to Google…" : "Continue with Google"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
