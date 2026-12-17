"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { SHOWCASE_CATEGORIES, type ShowcaseCategory } from "@/lib/showcaseData";
import { loc } from "@/lib/data";
import { useApp } from "@/components/Providers";
import { DemoPreview } from "@/components/DemoPreview";

export function ScrollZoomShowcase({
  onBookDemo,
}: {
  onBookDemo: (serviceKey: string) => void;
}) {
  const { lang } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeBeat, setActiveBeat] = useState(0); // 0..7 (2 beats per category for 4 categories)
  const [mobileOpen, setMobileOpen] = useState<string>(SHOWCASE_CATEGORIES[0].id);

  const totalBeats = SHOWCASE_CATEGORIES.length * 2;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(totalBeats - 1, Math.max(0, Math.floor(latest * totalBeats)));
    if (idx !== activeBeat) setActiveBeat(idx);
  });

  const activeCategoryIndex = Math.floor(activeBeat / 2);
  const isDetailPhase = activeBeat % 2 === 1;
  const activeCategory: ShowcaseCategory = SHOWCASE_CATEGORIES[activeCategoryIndex];

  const jumpToBeat = (beatIndex: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetY = top + ((beatIndex + 0.25) / totalBeats) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section id="services" className="relative bg-bg2 py-16 lg:py-0">
      {/* ── Desktop: 8-Beat Sticky Scroll-Expanding Stage (4 Service Cards) ── */}
      <div ref={containerRef} className="relative hidden lg:block" style={{ height: "480vh" }}>
        <div className="sticky top-16 flex min-h-[calc(100vh-4rem)] flex-col justify-center px-5 py-8">
          <div className="mx-auto w-full max-w-[1160px]">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="chip">
                  {lang === "bn"
                    ? "প্রায়োরিটি শোকেস · স্ক্রল করে এক্সপ্লোর করুন"
                    : "4 Core Services · Scroll to Expand"}
                </span>
                <h2 className="h-display mt-2 text-[1.9rem]">
                  {lang === "bn"
                    ? "বাস্তব ব্যবসার জন্য তৈরি সফটওয়্যার"
                    : "Explore deliverables openly · OTP only when booking"}
                </h2>
              </div>

              <div className="flex items-center gap-1.5 rounded-full border border-line bg-surface/90 p-1.5 backdrop-blur-md">
                {SHOWCASE_CATEGORIES.map((cat, idx) => {
                  const selected = idx === activeCategoryIndex;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => jumpToBeat(idx * 2)}
                      className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                        selected
                          ? "bg-primary text-primary-fg shadow-sm"
                          : "text-muted hover:text-fg"
                      }`}
                    >
                      {cat.priority} · {loc(cat.shortTitle, lang)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ perspective: "1400px" }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeCategory.id}-${isDetailPhase ? "detail" : "zoom"}`}
                  initial={{ opacity: 0, scale: isDetailPhase ? 0.97 : 0.89, rotateX: isDetailPhase ? 0 : 7, y: 16 }}
                  animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="card relative overflow-hidden border border-line2 bg-surface p-8"
                  style={{ boxShadow: "var(--shadow)" }}
                >
                  <div
                    className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-15 blur-3xl"
                    style={{ background: activeCategory.accent }}
                  />

                  {!isDetailPhase ? (
                    <div className="flex min-h-[370px] flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span
                          className="rounded-full px-3.5 py-1 text-xs font-extrabold text-white"
                          style={{ background: activeCategory.accent }}
                        >
                          SERVICE {activeCategory.priority}
                        </span>
                        <span className="text-xs font-semibold text-muted">
                          {lang === "bn"
                            ? `ধাপ ${activeBeat + 1} / ${totalBeats} · ডিটেইলস দেখতে স্ক্রল করুন`
                            : `Step ${activeBeat + 1} of ${totalBeats} · Scroll or click to expand`}
                        </span>
                      </div>

                      <div className="my-auto max-w-[820px] py-6">
                        <h3 className="h-display text-[2.5rem] leading-[1.08] text-fg">
                          {loc(activeCategory.title, lang)}
                        </h3>
                        <p className="mt-4 text-lg text-muted">
                          {loc(activeCategory.subtitle, lang)}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2">
                          {activeCategory.demos.map((d) => (
                            <span
                              key={d.id}
                              className="rounded-full border border-line bg-surface2 px-3.5 py-1.5 text-xs font-semibold text-fg"
                            >
                              {loc(d.title, lang)}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-line pt-4">
                        <span className="text-xs font-medium text-faint">
                          {lang === "bn"
                            ? "নিচে স্ক্রল করলে রিয়েল প্রিভিউ ও ডেমো বুকিং খুলবে"
                            : "Scroll down for real previews, architecture & Book a Demo"}
                        </span>
                        <button
                          type="button"
                          onClick={() => jumpToBeat(activeBeat + 1)}
                          className="btn btn-primary !px-5 !py-2 !text-xs"
                        >
                          {lang === "bn" ? "ডিটেইলস দেখুন ↓" : "Expand Details ↓"}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="grid min-h-[410px] grid-cols-12 gap-8">
                      {/* Left: Title, Capabilities, Business Impact & Book a Demo */}
                      <div className="col-span-5 flex flex-col justify-between border-r border-line pr-6">
                        <div>
                          <span
                            className="inline-block rounded-full px-3 py-1 text-[0.7rem] font-extrabold text-white"
                            style={{ background: activeCategory.accent }}
                          >
                            SERVICE {activeCategory.priority} · 12h CALLBACK SLA
                          </span>
                          <h3 className="h-display mt-3 text-[1.75rem] leading-tight text-fg">
                            {loc(activeCategory.title, lang)}
                          </h3>
                          <p className="mt-2 text-sm text-muted">
                            {loc(activeCategory.subtitle, lang)}
                          </p>

                          <div className="mt-4">
                            <h4 className="text-xs font-extrabold uppercase tracking-wider text-primary">
                              {lang === "bn" ? "আমরা যা প্রোভাইড করি" : "What we provide"}
                            </h4>
                            <ul className="mt-2 space-y-1.5 text-sm text-fg">
                              {activeCategory.capabilities.map((cap, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                  <span>{loc(cap, lang)}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-4 rounded-xl bg-surface2 p-3">
                            <h4 className="text-[0.72rem] font-extrabold uppercase tracking-wider text-ok">
                              {lang === "bn" ? "ব্যবসায়িক লাভ" : "Business Impact"}
                            </h4>
                            <ul className="mt-1.5 space-y-1 text-xs text-muted">
                              {activeCategory.businessImpact.map((imp, i) => (
                                <li key={i}>✓ {loc(imp, lang)}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-5 flex items-center gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => onBookDemo(activeCategory.serviceKey)}
                            className="btn btn-primary !px-6 !py-3 !text-sm"
                          >
                            {lang === "bn" ? "বুক আ ডেমো →" : "Book a Demo →"}
                          </button>
                          <span className="text-[0.72rem] text-faint">
                            {lang === "bn" ? "OTP ভেরিফায়েড · ১২ ঘণ্টায় কল" : "OTP Verified · 12h SLA"}
                          </span>
                        </div>
                      </div>

                      {/* Right: Pipeline (if Cloud/Analytics) + Real Shipped Previews / School AI Screenshot */}
                      <div className="col-span-7 flex flex-col justify-between">
                        <div className="space-y-4">
                          {activeCategory.pipelineSteps && (
                            <div className="rounded-2xl border border-line bg-surface2 p-4">
                              <h4 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-primary">
                                {lang === "bn"
                                  ? "ডেটা ও ক্লাউড পাইপলাইন কীভাবে কাজ করে"
                                  : "How Our Cloud & Data Pipeline Works"}
                              </h4>
                              <div className="grid grid-cols-4 gap-2">
                                {activeCategory.pipelineSteps.map((st) => (
                                  <div
                                    key={st.step}
                                    className="rounded-xl border border-line bg-surface p-2.5 text-xs"
                                  >
                                    <span className="text-[0.65rem] font-extrabold text-primary">
                                      STEP {st.step}
                                    </span>
                                    <div className="mt-1 font-bold text-fg">
                                      {loc(st.title, lang)}
                                    </div>
                                    <div className="mt-0.5 text-[0.68rem] text-muted">
                                      {loc(st.detail, lang)}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {activeCategory.demos.map((demo) => (
                              <div
                                key={demo.id}
                                className={`rounded-2xl border border-line bg-surface2/70 p-3.5 ${
                                  activeCategory.demos.length === 1 ? "sm:col-span-2" : ""
                                }`}
                              >
                                <div className="mb-2 flex items-start justify-between gap-2">
                                  <div>
                                    <h5 className="text-sm font-bold text-fg">
                                      {loc(demo.title, lang)}
                                    </h5>
                                    <p className="mt-0.5 text-[0.72rem] text-muted">
                                      {loc(demo.summary, lang)}
                                    </p>
                                  </div>
                                  <span className="shrink-0 rounded-full bg-ok-soft px-2 py-0.5 text-[0.65rem] font-bold text-ok">
                                    {loc(demo.tag, lang)}
                                  </span>
                                </div>
                                <DemoPreview item={demo} />
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs text-muted">
                          <span>
                            {activeBeat < totalBeats - 1
                              ? lang === "bn"
                                ? "পরবর্তী সার্ভিস দেখতে স্ক্রল করুন ↓"
                                : "Scroll down for next service ↓"
                              : lang === "bn"
                                ? "নিচে আমাদের প্রকৃত শিপ করা কাজগুলো দেখুন ↓"
                                : "Explore our shipped work portfolio below ↓"}
                          </span>
                          {activeBeat < totalBeats - 1 && (
                            <button
                              type="button"
                              onClick={() => jumpToBeat(activeBeat + 1)}
                              className="font-bold text-primary hover:underline"
                            >
                              {lang === "bn" ? "পরবর্তী কার্ড →" : "Next Card →"}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile / Tablet: Smooth Expandable Cards ── */}
      <div className="mx-auto max-w-[780px] px-4 lg:hidden">
        <div className="mb-8 text-center">
          <span className="chip">
            {lang === "bn" ? "সার্ভিসেস ও লাইভ ডেমো" : "4 Core Services · 12h Callback SLA"}
          </span>
          <h2 className="h-display mt-2 text-[1.75rem]">
            {lang === "bn"
              ? "বাস্তব ব্যবসার জন্য তৈরি সফটওয়্যার"
              : "Software engineered for real business"}
          </h2>
        </div>

        <div className="space-y-4">
          {SHOWCASE_CATEGORIES.map((cat) => {
            const expanded = mobileOpen === cat.id;
            return (
              <div
                key={cat.id}
                className="card overflow-hidden border border-line bg-surface transition"
                style={{ boxShadow: "var(--shadow-sm)" }}
              >
                <button
                  type="button"
                  onClick={() => setMobileOpen(expanded ? "" : cat.id)}
                  className="flex w-full items-center justify-between gap-3 p-5 text-left"
                >
                  <div>
                    <span
                      className="inline-block rounded-full px-2.5 py-0.5 text-[0.68rem] font-extrabold text-white"
                      style={{ background: cat.accent }}
                    >
                      SERVICE {cat.priority}
                    </span>
                    <h3 className="h-display mt-2 text-lg text-fg">{loc(cat.title, lang)}</h3>
                    <p className="mt-1 text-xs text-muted">{loc(cat.subtitle, lang)}</p>
                  </div>
                  <span className="shrink-0 text-xl font-bold text-primary">
                    {expanded ? "−" : "+"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden border-t border-line"
                    >
                      <div className="space-y-4 p-5">
                        <ul className="space-y-1.5 text-sm text-fg">
                          {cat.capabilities.map((cap, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                              <span>{loc(cap, lang)}</span>
                            </li>
                          ))}
                        </ul>

                        {cat.pipelineSteps && (
                          <div className="grid grid-cols-2 gap-2">
                            {cat.pipelineSteps.map((st) => (
                              <div key={st.step} className="rounded-xl border border-line bg-surface2 p-2.5 text-xs">
                                <span className="text-[0.65rem] font-extrabold text-primary">STEP {st.step}</span>
                                <div className="font-bold text-fg">{loc(st.title, lang)}</div>
                                <div className="text-[0.68rem] text-muted">{loc(st.detail, lang)}</div>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="space-y-3">
                          {cat.demos.map((demo) => (
                            <div
                              key={demo.id}
                              className="rounded-xl border border-line bg-surface2 p-3"
                            >
                              <div className="mb-2 flex items-center justify-between">
                                <span className="text-xs font-bold text-fg">
                                  {loc(demo.title, lang)}
                                </span>
                                <span className="rounded-full bg-ok-soft px-2 py-0.5 text-[0.65rem] font-bold text-ok">
                                  {loc(demo.tag, lang)}
                                </span>
                              </div>
                              <DemoPreview item={demo} />
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => onBookDemo(cat.serviceKey)}
                          className="btn btn-primary w-full !py-3 !text-sm"
                        >
                          {lang === "bn" ? "বুক আ ডেমো →" : "Book a Demo →"}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
