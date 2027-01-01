"use client";

import { useApp } from "@/components/Providers";
import { loc } from "@/lib/data";
import { STEPS, stepOf } from "@/lib/student";
import type { InternshipEnrollment } from "@/lib/types";

/** Where the student is: six steps, the current one named in words. */
export function StepLine({ e }: { e: InternshipEnrollment }) {
  const { lang } = useApp();
  const at = stepOf(e);
  return (
    <div>
      <ol className="grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-6">
        {STEPS.map((s, i) => (
          <li key={s.key} aria-current={i === at ? "step" : undefined}>
            <span className={`block h-2 rounded-full ${i <= at ? "bg-primary" : "bg-surface2 ring-1 ring-line2"}`} />
            <span className={`mt-2 block text-xs ${i === at ? "font-extrabold text-fg" : i < at ? "font-semibold text-muted" : "text-faint"}`}>
              {i < at && "✓ "}{loc(s.name, lang)}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-sm font-semibold" role="status">{loc(STEPS[at].now, lang)}</p>
    </div>
  );
}

export function ProjectBrief({ e }: { e: InternshipEnrollment }) {
  const { lang } = useApp();
  if (!e.project_brief) return null;
  const bn = lang === "bn";
  const due = e.project_due ? new Date(`${e.project_due}T00:00:00`).toLocaleDateString(bn ? "bn-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric" }) : "";
  return (
    <section className="mt-6 rounded-2xl border border-line2 bg-surface2 p-5 sm:p-6">
      <p className="text-sm font-semibold text-primary">{bn ? "তোমার প্রজেক্ট" : "Your project"}</p>
      <h3 className="h-display mt-1 text-xl">{e.project_title}</h3>
      {due && <p className="mt-1 text-sm text-muted">{bn ? `${due}-এর মধ্যে পাঠাও` : `Send it by ${due}`}</p>}
      {/* Plain text: React writes it as letters, so nothing in a brief can run. */}
      <div className="mt-4 whitespace-pre-line break-words text-[0.95rem] leading-relaxed">{e.project_brief}</div>
    </section>
  );
}
