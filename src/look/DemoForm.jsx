"use client";
import { useEffect, useRef, useState } from "react";
import { useApp } from "./Providers";
import { SERVICES, serviceName } from "./services";
import { createClient } from "@/lib/supabase/client";
import { CONTACT, isPhone, waLink } from "./site";
import { Field } from "./forms";
import { Icon, WhatsAppIcon } from "./icons";
import Link from "next/link";
import { SHOPS } from "./shops";

export const DRAFT_KEY = "bw_demo_draft";

export const saveDraft = (t) => {
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(t));
  } catch {}
};

export const readDraft = () => {
  try {
    let t = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? "null");
    return t && typeof t.need == "string"
      ? {
          email: "",
          ...t,
        }
      : null;
  } catch {
    return null;
  }
};

export const clearDraft = () => {
  try {
    sessionStorage.removeItem(DRAFT_KEY);
  } catch {}
};

export const BLANK = {
  need: "",
  name: "",
  phone: "",
  email: "",
  note: "",
};

export function DemoForm({ need = "" }) {
  let { tr, l: n, lang } = useApp(),
    [o, setO] = useState({
      ...BLANK,
      need: need,
    }),
    [u, setU] = useState({}),
    [p, setP] = useState(""),
    [g, setG] = useState(null);
  useEffect(() => {
    let x = readDraft();
    (x &&
      setO({
        ...x,
        need: need || x.need,
      }),
      createClient()
        .auth.getUser()
        .then(({ data }) => {
          let w = data?.user;
          if (!w?.email) return;
          let T = w.user_metadata ?? {};
          (setG({
            email: w.email,
            client: T.role !== "student",
          }),
            setO((A) => ({
              ...A,
              name: A.name || T.full_name || T.name || "",
              phone: A.phone || T.phone || "",
            })));
        })
        .catch(() => {}));
  }, [need]);
  let y = useRef(null);
  useEffect(() => {
    p &&
      (y.current?.scrollIntoView({
        block: "start",
      }),
      y.current?.focus({
        preventScroll: true,
      }));
  }, [p]);
  let _ = (x) => (k) => {
      let w = {
        ...o,
        [x]: k.target.value,
      };
      (setO(w),
        saveDraft(w),
        u[x] &&
          setU({
            ...u,
            [x]: undefined,
          }));
    },
    S = () =>
      tr(
        `Hello BlackWatch, I would like a demo.

What: ${serviceName(o.need || "advice", "en")}
Name: ${o.name || "-"}
Phone: ${o.phone || "-"}${
          o.note
            ? `
About: ${o.note}`
            : ""
        }`,
        `নমস্কার BlackWatch, আমি একটা ডেমো চাই।

কী দরকার: ${serviceName(o.need || "advice", "bn")}
নাম: ${o.name || "-"}
ফোন: ${o.phone || "-"}${
          o.note
            ? `
বিবরণ: ${o.note}`
            : ""
        }`,
      ),
    b = (x) => {
      x.preventDefault();
      let k = {};
      (o.need || (k.need = tr("Pick what you need.", "কী দরকার বেছে নিন।")),
        o.name.trim().length < 2 && (k.name = tr("Write your name.", "আপনার নাম লিখুন।")),
        isPhone(o.phone) || (k.phone = tr("Write a 10-digit phone number.", "১০ সংখ্যার ফোন নম্বর লিখুন।")));
      setU(k);
      if (Object.keys(k).length) return;
      window.open(waLink(S()), "_blank", "noopener");
      setP("wa");
      clearDraft();
    };
  return p ? (
    <div
      ref={y}
      tabIndex={-1}
      className="a-rise scroll-mt-24 rounded-sheet outline-none bg-card p-6 [box-shadow:0_0_0_1px_var(--line)] sm:p-9"
      role="status"
    >
      <h3 className="t-2">{tr("One more step: press Send in WhatsApp", "আর একটা ধাপ: WhatsApp-এ Send চাপুন")}</h3>
      <p className="mt-3 text-soft">
        {tr(
          `Your request reaches us only when you press Send there. If WhatsApp did not open, use the button, or call ${CONTACT.phone}.`,
          `ওখানে Send চাপলে তবেই আপনার অনুরোধ আমাদের কাছে পৌঁছাবে। WhatsApp না খুললে নিচের বোতামে চাপুন, বা ফোন করুন ${CONTACT.phone}।`,
        )}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a className="btn btn-gold" href={waLink(S())} target="_blank" rel="noreferrer">
          <WhatsAppIcon /> {tr("Send on WhatsApp", "WhatsApp-এ পাঠান")}
        </a>
        <button type="button" className="btn btn-line" onClick={() => setP("")}>
          {tr("Change my answers", "উত্তর বদলান")}
        </button>
      </div>
    </div>
  ) : (
    <form
      onSubmit={b}
      noValidate={true}
      className="grid gap-5 rounded-sheet bg-card p-5 [box-shadow:0_0_0_1px_var(--line),0_30px_60px_-44px_rgba(8,16,60,.5)] sm:p-9"
    >
      {g ? (
        <p className="rounded-field bg-mist px-4 py-3 text-soft">
          {tr("Logged in as ", "লগইন আছে: ")}
          <b className="break-all font-semibold text-ink">{g.email}</b>
        </p>
      ) : (
        <Link
          href={`/login?next=${encodeURIComponent(need ? `/contact?need=${need}` : "/contact")}`}
          className="flex min-h-[52px] items-center justify-between gap-3 rounded-field bg-mist px-4 py-3 hover:bg-line"
        >
          <span>
            {tr("Already our client? ", "আগে থেকেই ক্লায়েন্ট? ")}
            <b className="font-semibold">{tr("Log in first", "আগে লগইন করুন")}</b>
          </span>
          <Icon name="right" size={20} />
        </Link>
      )}
      <Field label={tr("What do you need?", "আপনার কী দরকার?")} error={u.need}>
        {(x) => (
          <select {...x} className="field" value={o.need} onChange={_("need")}>
            <option value="" disabled={true}>
              {tr("Choose one", "একটা বেছে নিন")}
            </option>
            <optgroup label={tr("Software", "সফটওয়্যার")}>
              {SERVICES.slice(0, SHOPS.length).map((k) => (
                <option key={k.key} value={k.key}>
                  {n(k.name)}
                </option>
              ))}
            </optgroup>
            <optgroup label={tr("Other work", "অন্য কাজ")}>
              {SERVICES.slice(SHOPS.length).map((k) => (
                <option key={k.key} value={k.key}>
                  {n(k.name)}
                </option>
              ))}
            </optgroup>
          </select>
        )}
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={tr("Your name", "আপনার নাম")} error={u.name}>
          {(x) => <input {...x} className="field" autoComplete="name" maxLength={80} value={o.name} onChange={_("name")} />}
        </Field>
        <Field label={tr("Phone or WhatsApp", "ফোন বা WhatsApp")} error={u.phone}>
          {(x) => (
            <input
              {...x}
              className="field"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={18}
              placeholder="98765 43210"
              value={o.phone}
              onChange={_("phone")}
            />
          )}
        </Field>
      </div>
      <Field label={tr("About your business (if you like)", "আপনার ব্যবসা নিয়ে (ইচ্ছে হলে)")}>
        {(x) => (
          <textarea
            {...x}
            className="field"
            rows={3}
            maxLength={1200}
            placeholder={tr("Two shops, about 900 products, three people at the counter.", "দুটো দোকান, প্রায় ৯০০ মাল, কাউন্টারে তিনজন।")}
            value={o.note}
            onChange={_("note")}
          />
        )}
      </Field>
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn btn-gold flex-1 sm:flex-none">{tr("Ask for a demo", "ডেমো চাই")}</button>
        <a className="btn btn-line flex-1 sm:flex-none" href={waLink(S())} target="_blank" rel="noreferrer">
          <WhatsAppIcon /> {tr("Send on WhatsApp", "WhatsApp-এ পাঠান")}
        </a>
      </div>
      <p className="t-small text-faint">
        {lang === "bn"
          ? "ডেমো ফ্রি। আপনার নম্বর শুধু এই কাজে ফোন করার জন্য।"
          : "The demo is free. We use your number only to call you about this."}
      </p>
    </form>
  );
}
