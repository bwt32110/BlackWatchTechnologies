"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "./Providers";
import { COURSES, findCourse } from "./courses";
import { Shell } from "./Shell";
import { Field, shortDate } from "./forms";
import { Icon } from "./icons";
import { CONTACT } from "./site";

export function Verify({ code = "", found = null }) {
  let { tr, l: r, lang } = useApp(),
    o = useRouter(),
    [s, setS] = useState(code ?? ""),
    [l, setL] = useState(""),
    c = found && (COURSES.find((p) => p.title.en === found.track_title) ?? findCourse(found.track_title));
  return (
    <Shell>
      <section className="wrap max-w-[820px] pb-24 pt-14 md:pt-20">
        <h1 className="t-1">{tr("Check a certificate", "সার্টিফিকেট যাচাই")}</h1>
        <form
          className="mt-8 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-start"
          onSubmit={(p) => {
            p.preventDefault();
            let h = s.trim().toUpperCase();
            if (!/^BW-(CERT|LOR)-\d{4}-[0-9A-Z]{4,12}$/.test(h)) {
              setL(tr("A code looks like BW-CERT-2026-1A2B3C4D.", "কোড দেখতে এরকম: BW-CERT-2026-1A2B3C4D।"));
              return;
            }
            (setL(""), o.push(`/verify/${h}`));
          }}
        >
          <Field label={tr("Code on the certificate or letter", "সার্টিফিকেট বা চিঠির কোড")} error={l}>
            {(p) => (
              <input
                {...p}
                className="field uppercase tabular-nums placeholder:normal-case"
                value={s}
                onChange={(h) => setS(h.target.value)}
                placeholder="BW-CERT-2026-1A2B3C4D"
                autoCapitalize="characters"
                spellCheck={false}
                maxLength={40}
              />
            )}
          </Field>
          <button className="btn btn-gold sm:mt-[33px]">{tr("Check", "যাচাই করুন")}</button>
        </form>
        {code &&
          (found ? (
            <div className="a-rise mt-10 overflow-hidden rounded-sheet [box-shadow:0_0_0_1.5px_var(--line)]">
              <p className="flex items-center gap-3 bg-okbg px-6 py-4 text-[1.1rem] font-semibold text-ok sm:px-9">
                <Icon name="check" />
                {/SAMPLE/.test(code)
                  ? tr("A sample. A real certificate looks like this here.", "এটা নমুনা। আসল সার্টিফিকেট এখানে এমন দেখায়।")
                  : tr("This certificate is real. We issued it.", "সার্টিফিকেটটা আসল। আমরাই দিয়েছি।")}
              </p>
              <div className="p-6 sm:p-9">
                <h2 className="t-1">{found.student_name}</h2>
                <p className="t-lead mt-2 text-soft">{c ? r(c.title) : found.track_title}</p>
                <dl className="mt-7 [border-bottom:1px_solid_var(--line)]">
                  {[
                    [tr("Length", "সময়কাল"), tr(`${found.duration_weeks} weeks`, `${found.duration_weeks} সপ্তাহ`)],
                    [tr("Issued on", "দেওয়া হয়েছে"), found.issued_at ? shortDate(found.issued_at, lang) : "-"],
                    [tr("Certificate", "সার্টিফিকেট"), found.certificate_code],
                    [tr("Letter", "চিঠি"), found.lor_code],
                    [tr("Issued by", "যারা দিয়েছে"), `BlackWatch Technologies, ${CONTACT.udyam}`],
                  ].map(([p, h]) => (
                    <div key={p} className="rule flex flex-wrap justify-between gap-x-6 py-3.5">
                      <dt className="text-soft">{p}</dt>
                      <dd className="font-semibold">{h}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          ) : (
            <div className="a-rise mt-10 rounded-sheet bg-badbg p-6 text-bad sm:p-9">
              <h2 className="t-2">{tr("We did not issue this code", "এই কোড আমরা দিইনি")}</h2>
              <p className="mt-2 break-all font-semibold">{code}</p>
              <p className="mt-3">
                {tr(
                  "Check the letters and numbers once more. If they match the paper, call us on ",
                  "অক্ষর আর সংখ্যাগুলো আর একবার মিলিয়ে দেখুন। কাগজের সঙ্গে মিললে ফোন করুন ",
                )}
                <a className="font-semibold underline underline-offset-4" href={CONTACT.phoneHref}>
                  {CONTACT.phone}
                </a>
                .
              </p>
            </div>
          ))}
      </section>
    </Shell>
  );
}
