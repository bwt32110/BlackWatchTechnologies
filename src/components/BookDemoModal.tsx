"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SERVICES, loc } from "@/lib/data";
import { CONTACT } from "@/lib/site";
import { useApp } from "@/components/Providers";

/** A free demo is asked for on WhatsApp: no account, no Google, nothing between the customer and us. */
export function BookDemoModal({ open, initialServiceKey = "erp", onClose }: { open: boolean; initialServiceKey?: string; onClose: () => void }) {
  const { lang } = useApp();
  const t = (en: string, bn: string) => (lang === "bn" ? bn : en);
  const box = useRef<HTMLDivElement>(null);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceKey, setServiceKey] = useState(initialServiceKey);
  const [notes, setNotes] = useState("");
  const [err, setErr] = useState("");
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (!open) return;
    setServiceKey(initialServiceKey);
    setOpened(false);
    setErr("");
    box.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
    // onClose is a new function on every render of the page behind
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialServiceKey]);

  if (!open) return null;

  const service = SERVICES.find((s) => s.key === serviceKey) ?? SERVICES[0];
  const message = [
    t("Hello BlackWatch, I would like a free demo.", "নমস্কার BlackWatch, আমি একটা ফ্রি ডেমো চাই।"), "",
    `${t("What", "কী দরকার")}: ${loc(service.name, lang)}`,
    `${t("Name", "নাম")}: ${fullName.trim()}`,
    `${t("Phone", "ফোন")}: ${phone.trim()}`,
    ...(notes.trim() ? [`${t("About", "বিবরণ")}: ${notes.trim()}`] : []),
  ].join("\n");
  const href = `https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(message)}`;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (fullName.trim().length < 2) return setErr(t("Write your name.", "আপনার নাম লিখুন।"));
    if (phone.replace(/\D/g, "").length < 10) return setErr(t("Write a 10-digit phone number.", "১০ সংখ্যার ফোন নম্বর লিখুন।"));
    setErr("");
    window.open(href, "_blank", "noopener");
    setOpened(true);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="demo_title"
        className="my-auto w-full max-w-[460px] rounded-3xl border border-line2 bg-surface p-6 text-fg outline-none" style={{ boxShadow: "var(--shadow)" }}>
        <div className="flex items-start justify-between gap-3">
          <h2 id="demo_title" className="h-display text-xl">
            {opened ? t("One more step: press Send in WhatsApp", "আর একটা ধাপ: WhatsApp-এ Send চাপুন") : t("Book a free demo", "ফ্রি ডেমো নিন")}
          </h2>
          <button type="button" onClick={onClose} className="shrink-0 rounded-full border border-line px-3.5 py-2 text-xs font-bold text-muted hover:text-fg">{t("Close", "বন্ধ")}</button>
        </div>

        {opened ? (
          <div className="mt-4 space-y-4" role="status">
            <p className="text-sm text-muted">{t("Your request reaches us when you press Send there. We call you within 12 hours.", "ওখানে Send চাপলে আপনার অনুরোধ আমাদের কাছে পৌঁছাবে। ১২ ঘণ্টার মধ্যে ফোন করব।")}</p>
            <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full !py-3">{t("Open WhatsApp again", "আবার WhatsApp খুলুন")}</a>
            <a href={CONTACT.phoneHref} className="btn btn-ghost w-full !py-3">{t("Or call", "বা ফোন করুন")} {CONTACT.phone}</a>
            <button type="button" onClick={() => setOpened(false)} className="w-full text-sm font-semibold text-primary">{t("Change my answers", "উত্তর বদলান")}</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-4 space-y-3.5">
            <div>
              <label className="field-label" htmlFor="demo_name">{t("Your name", "আপনার নাম")}</label>
              <input id="demo_name" autoComplete="name" maxLength={120} className="field-input" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </div>
            <div>
              <label className="field-label" htmlFor="demo_phone">{t("Phone or WhatsApp", "ফোন বা WhatsApp")}</label>
              <input id="demo_phone" type="tel" autoComplete="tel" maxLength={18} className="field-input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="98765 43210" />
            </div>
            <div>
              <label className="field-label" htmlFor="demo_service">{t("What do you need?", "কী দরকার?")}</label>
              <select id="demo_service" className="field-input" value={serviceKey} onChange={(e) => setServiceKey(e.target.value)}>
                {SERVICES.map((s) => <option key={s.key} value={s.key}>{loc(s.name, lang)}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label" htmlFor="demo_notes">{t("About your business (if you like)", "আপনার ব্যবসা নিয়ে (ইচ্ছে হলে)")}</label>
              <textarea id="demo_notes" rows={2} maxLength={800} className="field-input" value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>
            {err && <p role="alert" className="rounded-xl bg-crit-soft p-2.5 text-sm font-semibold text-crit">{err}</p>}
            <button type="submit" className="btn btn-primary w-full !py-3">{t("Send on WhatsApp", "WhatsApp-এ পাঠান")}</button>
            <p className="text-xs text-muted">
              {t("The demo is free. We use your number only to call you about this.", "ডেমো বিনামূল্যে। নম্বরটা শুধু এই ব্যাপারে ফোন করতে লাগবে।")}{" "}
              <Link href="/privacy" className="font-semibold text-primary underline">{t("Privacy policy", "প্রাইভেসি পলিসি")}</Link>
            </p>
            <p className="border-t border-line pt-3 text-center text-sm text-muted">
              {t("Already a client?", "আগে থেকেই ক্লায়েন্ট?")} <Link href="/login" className="font-bold text-primary">{t("Log in", "লগইন")}</Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
