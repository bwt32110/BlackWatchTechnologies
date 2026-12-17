"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { StatusPill } from "@/components/StatusPill";
import { serviceLabel, serviceByKey, loc } from "@/lib/data";
import { useApp } from "@/components/Providers";
import type { Project } from "@/lib/types";
import { submitClientFeedback } from "@/app/actions/projects";

const MILESTONES = [
  { key: "discovery", label: "Discovery" },
  { key: "design", label: "Design" },
  { key: "development", label: "Development" },
  { key: "testing", label: "Testing" },
  { key: "delivered", label: "Delivered" },
];

function milestoneIndex(status: string): number {
  switch (status) {
    case "new":
    case "demo_scheduled":
      return 0;
    case "in_review":
    case "quoted":
      return 1;
    case "confirmed":
      return 2;
    case "in_progress":
      return 3;
    case "delivered":
    case "closed":
      return 4;
    default:
      return 0;
  }
}

export function ClientProjectCard({ p }: { p: Project }) {
  const { t, lang } = useApp();
  const router = useRouter();
  const svc = serviceByKey(p.service);
  const est = svc ? loc(svc.price, lang) : p.budget_range ?? "—";
  const date = new Date(p.created_at).toLocaleDateString(lang === "bn" ? "bn-IN" : "en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  // 12-hour callback SLA countdown
  const [remainingText, setRemainingText] = useState<string>("");
  useEffect(() => {
    const deadline = new Date(p.created_at).getTime() + 12 * 60 * 60 * 1000;
    const update = () => {
      const diff = deadline - Date.now();
      if (diff <= 0) {
        setRemainingText("SLA Window Reached");
        return;
      }
      const hrs = Math.floor(diff / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);
      setRemainingText(
        `${String(hrs).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}s`
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [p.created_at]);

  const [rating, setRating] = useState<number>(p.client_rating ?? 5);
  const [feedback, setFeedback] = useState<string>(p.client_feedback ?? "");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);

  const activeStep = milestoneIndex(p.status);
  const showSla = p.status === "new" || p.status === "demo_scheduled" || p.status === "in_review";

  async function handleFeedback(e: React.FormEvent) {
    e.preventDefault();
    if (!feedback.trim()) return;
    setBusy(true);
    const res = await submitClientFeedback({ projectId: p.id, rating, feedback });
    setBusy(false);
    if (res.ok) {
      setSaved(true);
      router.refresh();
    }
  }

  return (
    <div className="card space-y-4 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-primary">
            {serviceLabel(p.service, lang)}
          </span>
          <h3 className="h-display mt-1 text-[1.05rem]">{p.title}</h3>
        </div>
        <StatusPill status={p.status} />
      </div>

      {/* 12-Hour Callback SLA Countdown */}
      {showSla && remainingText && (
        <div className="flex items-center justify-between rounded-xl border border-primary/25 bg-primary-soft px-3.5 py-2 text-xs">
          <span className="font-semibold text-primary">12h Callback SLA Timer</span>
          <span className="font-extrabold tabular-nums text-fg">{remainingText}</span>
        </div>
      )}

      <p className="line-clamp-3 text-sm text-muted">{p.description}</p>

      {/* 5-Stage Milestone Tracker */}
      <div className="rounded-xl border border-line bg-surface2 p-3">
        <div className="mb-2 flex items-center justify-between text-[0.7rem] font-bold text-muted">
          <span>Project Milestones</span>
          <span className="text-primary">{MILESTONES[activeStep].label}</span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {MILESTONES.map((m, idx) => {
            const done = idx <= activeStep;
            return (
              <div key={m.key} className="space-y-1">
                <div
                  className={`h-1.5 rounded-full transition ${
                    done ? "bg-primary" : "bg-line2"
                  }`}
                />
                <div
                  className={`truncate text-center text-[0.65rem] font-semibold ${
                    done ? "text-fg" : "text-faint"
                  }`}
                >
                  {m.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-3 text-[0.78rem]">
        <span className="text-faint">
          {t("card.est")} <span className="font-semibold text-primary">{est}</span>
        </span>
        {p.quoted_price && (
          <span className="text-faint">
            {t("card.quote")} <span className="font-bold text-fg">{p.quoted_price}</span>
          </span>
        )}
        <span className="ml-auto text-faint">{date}</span>
      </div>

      {p.admin_notes && (
        <div className="rounded-xl border border-line2 bg-surface2 px-3 py-2">
          <span className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-primary">
            {t("card.noteFrom")}
          </span>
          <p className="mt-1 text-[0.85rem] text-fg">{p.admin_notes}</p>
        </div>
      )}

      {/* Final Delivery Feedback Form (unlocks on Delivered) */}
      {p.status === "delivered" && (
        <div className="rounded-2xl border border-ok/30 bg-ok-soft/40 p-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-ok">
            Final Delivery Feedback
          </h4>
          {p.client_feedback && !saved ? (
            <p className="mt-1.5 text-xs text-fg">
              ★ {p.client_rating}/5 — &quot;{p.client_feedback}&quot;
            </p>
          ) : (
            <form onSubmit={handleFeedback} className="mt-2 space-y-2.5">
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`text-lg ${star <= rating ? "text-warn" : "text-faint"}`}
                  >
                    ★
                  </button>
                ))}
                <span className="ml-1 text-xs font-semibold text-muted">{rating}/5</span>
              </div>
              <textarea
                rows={2}
                required
                className="field-input !py-2 !text-xs"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Share your experience with BlackWatch Technologies..."
              />
              <button type="submit" disabled={busy} className="btn btn-primary !px-4 !py-1.5 !text-xs">
                {busy ? "Submitting…" : saved ? "Feedback Saved ✓" : "Submit Feedback"}
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
