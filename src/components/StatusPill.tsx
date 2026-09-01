"use client";

import { loc, statusMeta } from "@/lib/data";
import { useApp } from "@/components/Providers";

const TONES: Record<string, { bg: string; bd: string; fg: string }> = {
  new: { bg: "var(--primary-soft)", bd: "var(--primary)", fg: "var(--primary)" },
  progress: { bg: "var(--warn-soft)", bd: "var(--warn)", fg: "var(--warn)" },
  good: { bg: "var(--ok-soft)", bd: "var(--ok)", fg: "var(--ok)" },
  muted: { bg: "var(--surface-2)", bd: "var(--border-strong)", fg: "var(--fg-muted)" },
};

export function StatusPill({ status }: { status: string }) {
  const { lang } = useApp();
  const m = statusMeta(status);
  const tone = TONES[m.tone] ?? TONES.muted;
  return (
    <span className="pill" style={{ background: tone.bg, borderColor: tone.bd, color: tone.fg }}>
      <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: tone.fg }} />
      {loc(m.label, lang)}
    </span>
  );
}
