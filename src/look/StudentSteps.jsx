"use client";
import { useState, useTransition } from "react";
import { adminSendProject } from "@/app/actions/student";
import { STEPS, draftBrief, stepOf } from "@/lib/student";
import { findCourse } from "./courses";
import { useApp } from "./Providers";
import { Field, shortDate } from "./forms";
import { explain } from "./answers";

export const studentStep = stepOf;

/** Applied or verified, but without a project: somebody here has to act. */
export const isWaiting = (e) => e.status !== "cancelled" && stepOf(e) < 2;

export function StepLine({ e: t }) {
  let { l } = useApp(),
    n = studentStep(t);
  return (
    <div>
      <ol className="sp-line">
        {STEPS.map((r, i) => (
          <li key={r.key} aria-current={i === n ? "step" : undefined} className={i < n ? "sp-done" : i === n ? "sp-now" : ""}>
            <i aria-hidden={true} />
            {l(r.name)}
          </li>
        ))}
      </ol>
      <p className="mt-4 font-semibold" role="status">
        {l(STEPS[n].now)}
      </p>
    </div>
  );
}

export function ProjectBrief({ e: t }) {
  let { tr, lang } = useApp();
  return t.project_brief ? (
    <section className="rounded-sheet bg-card p-6 [box-shadow:0_0_0_1px_var(--line)] sm:p-9">
      <h2 className="t-2">{tr("Your project", "তোমার প্রজেক্ট")}</h2>
      <p className="mt-3 text-[1.2rem] font-semibold">{t.project_title}</p>
      {t.project_due && (
        <p className="text-soft">{tr(`Send it by ${shortDate(t.project_due, "en")}`, `${shortDate(t.project_due, lang)}-এর মধ্যে পাঠাও`)}</p>
      )}
      <div className="sp-brief" lang="en">
        {t.project_brief}
      </div>
    </section>
  ) : null;
}

export function AdminBrief({ e: t, done }) {
  let { tr, lang, say } = useApp(),
    course = findCourse(t.track_slug),
    i = course ? draftBrief(course) : { title: t.track_title, brief: "" },
    [o, setO] = useState({
      title: t.project_title ?? i.title,
      brief: t.project_brief ?? i.brief,
      due: (t.project_due ?? "").slice(0, 10),
    }),
    [a, l] = useTransition(),
    u = (c) => (p) =>
      setO({
        ...o,
        [c]: p.target.value,
      });
  return (
    <form
      className="mt-6 grid gap-5"
      onSubmit={(c) => {
        (c.preventDefault(),
          l(async () => {
            let p = await adminSendProject(t.id, o).catch(() => ({
              ok: false,
            }));
            (say(p.ok ? tr("Sent. The student can read it now.", "পাঠানো হয়েছে। ছাত্র এখন পড়তে পারবে।") : explain(p.error, lang), !p.ok),
              p.ok && done());
          }));
      }}
    >
      <Field label={tr("Project name", "প্রজেক্টের নাম")}>
        {(c) => <input {...c} className="field" maxLength={200} value={o.title} onChange={u("title")} />}
      </Field>
      <Field label={tr("Brief", "ব্রিফ")} hint={tr("The student reads exactly this.", "ছাত্র ঠিক এটাই পড়বে।")}>
        {(c) => <textarea {...c} className="field" rows={12} maxLength={8e3} value={o.brief} onChange={u("brief")} />}
      </Field>
      <Field label={tr("Send it by", "কবের মধ্যে")}>
        {(c) => <input {...c} className="field" type="date" value={o.due} onChange={u("due")} />}
      </Field>
      <button className="btn btn-gold" disabled={a}>
        {isWaiting(t) ? tr("Verify and send the project", "যাচাই করে প্রজেক্ট পাঠান") : tr("Save the brief", "ব্রিফ রাখুন")}
      </button>
    </form>
  );
}
