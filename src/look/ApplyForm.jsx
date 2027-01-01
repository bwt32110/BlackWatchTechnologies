"use client";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useApp } from "./Providers";
import { isPhone } from "./site";
import { enrollInInternship } from "@/app/actions/student";
import { explain } from "./answers";
import { Field } from "./forms";

export function ApplyForm({ slug, onDone }) {
  let { tr, lang } = useApp(),
    r = useRouter(),
    [i, setI] = useState({
      whatsappNumber: "",
      college: "",
      degree: "",
      graduationYear: "",
    }),
    [cv, setCv] = useState(null),
    [s, setS] = useState({}),
    [l, u] = useTransition(),
    c = (h) => (d) => {
      (setI({
        ...i,
        [h]: d.target.value,
      }),
        setS({}));
    };
  return (
    <form
      noValidate={true}
      onSubmit={(h) => {
        h.preventDefault();
        let d = {};
        (isPhone(i.whatsappNumber) || (d.whatsappNumber = tr("Write a 10-digit number.", "১০ সংখ্যার নম্বর লেখো।")),
          i.college.trim().length < 3 && (d.college = tr("Write your college or school.", "কলেজ বা স্কুলের নাম লেখো।")),
          i.graduationYear && !/^20\d\d$/.test(i.graduationYear) && (d.graduationYear = tr("A year like 2028.", "সাল, যেমন 2028।")),
          cv && cv.size > 4 * 1024 * 1024 && (d.cv = tr("Keep the CV under 4 MB.", "CV ৪ MB-র কম রাখো।")),
          cv && !/\.pdf$/i.test(cv.name) && (d.cv = tr("Send the CV as a PDF file.", "CV-টা PDF ফাইলে দাও।")),
          setS(d),
          !Object.keys(d).length &&
            u(async () => {
              let form = new FormData();
              form.set("track", slug);
              form.set("whatsapp", i.whatsappNumber);
              form.set("college", i.college);
              form.set("degree", i.degree);
              form.set("graduationYear", i.graduationYear);
              cv && form.set("cv", cv);
              let v = await enrollInInternship(form).catch(() => ({ ok: false }));
              v.ok
                ? (onDone(), r.replace("/student/dashboard"), r.refresh())
                : setS({
                    all: explain(v.error, lang),
                  });
            }));
      }}
      className="mt-5 grid gap-4"
    >
      <Field label={tr("WhatsApp number", "WhatsApp নম্বর")} error={s.whatsappNumber}>
        {(h) => (
          <input
            {...h}
            className="field"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={18}
            value={i.whatsappNumber}
            onChange={c("whatsappNumber")}
          />
        )}
      </Field>
      <Field label={tr("College or school", "কলেজ বা স্কুল")} error={s.college}>
        {(h) => <input {...h} className="field" autoComplete="organization" maxLength={120} value={i.college} onChange={c("college")} />}
      </Field>
      <div className="grid grid-cols-[1.4fr_1fr] gap-4">
        <Field label={tr("Studying", "কী পড়ছ")}>
          {(h) => <input {...h} className="field" maxLength={80} placeholder="B.Tech CSE" value={i.degree} onChange={c("degree")} />}
        </Field>
        <Field label={tr("Passing out", "পাশের সাল")} error={s.graduationYear}>
          {(h) => (
            <input
              {...h}
              className="field"
              inputMode="numeric"
              maxLength={4}
              placeholder="2028"
              value={i.graduationYear}
              onChange={c("graduationYear")}
            />
          )}
        </Field>
      </div>
      <Field
        label={tr("Your CV (if you have one)", "তোমার CV (থাকলে)")}
        hint={tr("A PDF under 4 MB. Only we can open it.", "৪ MB-র কম PDF। শুধু আমরাই খুলতে পারি।")}
        error={s.cv}
      >
        {(h) => (
          <input
            {...h}
            className="field file-field"
            type="file"
            accept="application/pdf,.pdf"
            onChange={(d) => {
              setCv(d.target.files?.[0] ?? null);
              setS({});
            }}
          />
        )}
      </Field>
      {s.all && (
        <p role="alert" className="rounded-field bg-badbg px-4 py-3 font-semibold text-bad">
          {s.all}
        </p>
      )}
      <button className="btn btn-gold" disabled={l}>
        {l ? tr("Sending", "পাঠানো হচ্ছে") : tr("Apply", "আবেদন করো")}
      </button>
      <p className="t-small text-faint">{tr("One course at a time.", "একবারে একটাই কোর্স।")}</p>
    </form>
  );
}
