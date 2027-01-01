"use client";

import { useState } from "react";
import type { DemoItem } from "@/lib/showcaseData";

export function DemoPreview({ item }: { item: DemoItem }) {
  const [imgError, setImgError] = useState(false);

  // If a real or AI-generated screenshot exists at item.imageSrc and loads cleanly, show it!
  if (item.imageSrc && !imgError) {
    return (
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.imageSrc}
          alt={item.title.en}
          onError={() => setImgError(true)}
          className="h-[190px] w-full object-cover object-top"
        />
      </div>
    );
  }

  if (item.kind === "restaurant") {
    return (
      <div className="rounded-xl border border-line bg-surface p-3.5 text-xs">
        <div className="mb-2 flex items-center justify-between border-b border-line pb-1.5">
          <span className="font-bold text-fg">POS · Table #04 (KOT #109)</span>
          <span className="rounded-full bg-ok-soft px-2 py-0.5 text-[0.68rem] font-bold text-ok">GST Ready</span>
        </div>
        <div className="space-y-1 text-[0.74rem] text-muted">
          <div className="flex justify-between"><span>2× Chicken Biryani</span><span className="font-semibold text-fg">₹520</span></div>
          <div className="flex justify-between"><span>1× Butter Naan + Paneer</span><span className="font-semibold text-fg">₹340</span></div>
          <div className="flex justify-between border-t border-line pt-1 font-bold text-primary">
            <span>Total (incl. 5% GST)</span><span>₹903</span>
          </div>
        </div>
      </div>
    );
  }

  if (item.kind === "hardware") {
    return (
      <div className="rounded-xl border border-line bg-surface p-3.5 text-xs">
        <div className="mb-2 flex items-center justify-between border-b border-line pb-1.5">
          <span className="font-bold text-fg">Hardware shop · Invoice &amp; Udhar</span>
          <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[0.68rem] font-bold text-primary">Multi-Unit</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[0.72rem]">
          <div className="rounded-lg bg-surface2 p-2">
            <div className="text-muted">PVC Pipe 4&quot;</div>
            <div className="font-bold text-fg">42 pcs · Low Alert</div>
          </div>
          <div className="rounded-lg bg-surface2 p-2">
            <div className="text-muted">Party Ledger</div>
            <div className="font-bold text-warn">Due ₹12,450</div>
          </div>
        </div>
      </div>
    );
  }

  if (item.kind === "oil") {
    return (
      <div className="rounded-xl border border-line bg-surface p-3.5 text-xs">
        <div className="mb-2 flex items-center justify-between border-b border-line pb-1.5">
          <span className="font-bold text-fg">Oil &amp; Lubricant · Batch Dispatch</span>
          <span className="rounded-full bg-ok-soft px-2 py-0.5 text-[0.68rem] font-bold text-ok">E-Way Ready</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-surface2 px-2.5 py-2 text-[0.72rem]">
          <div>
            <div className="font-semibold text-fg">20W-40 Engine Oil · 210L Drum</div>
            <div className="text-muted">Dealer Slab B · Route #03</div>
          </div>
          <span className="font-bold text-primary">₹48,200</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-line bg-surface p-3.5 text-xs">
      <div className="flex items-center justify-between">
        <span className="font-bold text-fg">{item.title.en}</span>
        <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[0.68rem] font-bold text-primary">
          {item.metrics[0]}
        </span>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {item.metrics.map((m) => (
          <span key={m} className="rounded-md bg-surface2 px-2 py-0.5 text-[0.68rem] font-semibold text-muted">
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}
