"use client";

import Link from "next/link";
import { Logo } from "@/components/Brand";
import { LangToggle, ThemeToggle } from "@/components/Switchers";
import { useApp } from "@/components/Providers";
import { loc } from "@/lib/data";
import { LEGAL_VERSION, type LegalDoc } from "@/lib/legal";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const { lang } = useApp();
  return (
    <main className="mx-auto w-full max-w-[760px] px-5 py-12">
      <div className="mb-10 flex items-center justify-between gap-3">
        <Logo />
        <div className="flex items-center gap-2"><LangToggle /><ThemeToggle /></div>
      </div>
      <h1 className="h-display text-[2.2rem] leading-tight">{loc(doc.title, lang)}</h1>
      <p className="mt-2 text-sm text-muted">{lang === "bn" ? "চালু হয়েছে" : "In force from"} {LEGAL_VERSION}</p>
      <p className="mt-6 leading-relaxed">{loc(doc.intro, lang)}</p>
      {doc.parts.map((s) => (
        <section key={s.h.en} className="mt-9">
          <h2 className="h-display text-xl">{loc(s.h, lang)}</h2>
          {s.p.map((t) => <p key={t.en} className="mt-3 leading-relaxed text-muted">{loc(t, lang)}</p>)}
        </section>
      ))}
      <p className="mt-12 flex flex-wrap gap-5 text-sm font-semibold text-primary">
        <Link href="/">{lang === "bn" ? "ওয়েবসাইটে ফিরুন" : "Back to the website"}</Link>
        <Link href="/privacy">{lang === "bn" ? "প্রাইভেসি পলিসি" : "Privacy policy"}</Link>
        <Link href="/terms">{lang === "bn" ? "ব্যবহারের শর্ত" : "Terms of use"}</Link>
      </p>
    </main>
  );
}

/** For the foot of every page. */
export function LegalLinks() {
  const { lang } = useApp();
  return (
    <nav aria-label={lang === "bn" ? "আইনি" : "Legal"} className="flex flex-wrap justify-center gap-4 text-[0.82rem] font-semibold text-muted">
      <Link href="/privacy" className="hover:text-primary">{lang === "bn" ? "প্রাইভেসি পলিসি" : "Privacy policy"}</Link>
      <Link href="/terms" className="hover:text-primary">{lang === "bn" ? "ব্যবহারের শর্ত" : "Terms of use"}</Link>
    </nav>
  );
}

/** The tick box under every sign-up form. Never ticked beforehand. */
export function AgreeBox({ checked, onChange }: { checked?: boolean; onChange?: (v: boolean) => void }) {
  const { lang } = useApp();
  const a = "font-bold text-primary underline";
  return (
    <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
      <input type="checkbox" name="agree" value="yes" required className="mt-0.5 h-5 w-5 shrink-0 accent-[#6d4aec]"
        {...(onChange ? { checked, onChange: (e) => onChange(e.target.checked) } : {})} />
      {lang === "bn" ? (
        <span>আমার বয়স ১৮ বা বেশি। আমি <Link href="/privacy" target="_blank" className={a}>প্রাইভেসি পলিসি</Link> আর <Link href="/terms" target="_blank" className={a}>ব্যবহারের শর্ত</Link> পড়েছি এবং রাজি।</span>
      ) : (
        <span>I am 18 or older. I have read the <Link href="/privacy" target="_blank" className={a}>privacy policy</Link> and the <Link href="/terms" target="_blank" className={a}>terms of use</Link>, and I agree.</span>
      )}
    </label>
  );
}
