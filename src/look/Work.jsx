"use client";
import { useEffect, useRef, useState } from "react";
import { useApp } from "./Providers";
import { Icon } from "./icons";
import Link from "next/link";
import { ScrollLink, Shell } from "./Shell";
import { SHOPS } from "./shops";
import { CallToAction, DemoSteps } from "./Bits";

export const SPANS = [
  "md:col-span-6",
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-3",
  "md:col-span-3",
];

export function ScreenViewer({ shots, name, at: n, set, slug }) {
  let { tr, l: s } = useApp(),
    a = useRef(null),
    l = useRef(null),
    u = useRef(0),
    c = n === null ? null : shots[n],
    p = (h) => set((n + h + shots.length) % shots.length),
    [z, setZ] = useState(false);
  useEffect(() => setZ(false), [n]);
  useEffect(() => {
    let h = a.current;
    h && (n !== null && !h.open && h.showModal(), n === null && h.open && h.close());
    if (n === null) return;
    let m = l.current?.children[n],
      q = l.current;
    m &&
      q &&
      q.scrollTo({
        left: m.offsetLeft - q.clientWidth / 2 + m.clientWidth / 2,
        behavior: "smooth",
      });
    for (let g of [1, -1]) new Image().src = shots[(n + g + shots.length) % shots.length].src;
  }, [n]);
  return (
    <dialog
      ref={a}
      className="wk-view"
      aria-label={`${name}: ${c ? s(c.alt) : ""}`}
      onClose={() => set(null)}
      onClick={(h) => {
        h.target === a.current && set(null);
      }}
      onKeyDown={(h) => {
        (h.key === "ArrowRight" && (h.preventDefault(), p(1)), h.key === "ArrowLeft" && (h.preventDefault(), p(-1)));
      }}
    >
      {c && (
        <div className="wk-view-in">
          <div className="wk-view-top">
            <p aria-live="polite">
              <b>{s(c.alt)}</b>
              <span>{`${name}, ${n + 1} / ${shots.length}`}</span>
            </p>
            <button
              type="button"
              autoFocus={true}
              className="wk-round wk-close"
              onClick={() => set(null)}
              aria-label={tr("Close", "বন্ধ করুন")}
            >
              <Icon name="close" />
            </button>
          </div>
          <div
            className="wk-view-mid"
            onTouchStart={(h) => {
              u.current = h.touches[0].clientX;
            }}
            onTouchEnd={(h) => {
              let m = h.changedTouches[0].clientX - u.current,
                q = h.target.closest(".wk-pan");
              if (q && q.scrollWidth > q.clientWidth + 4) return;
              Math.abs(m) > 45 && p(m < 0 ? 1 : -1);
            }}
          >
            <button type="button" className="wk-round wk-side" onClick={() => p(-1)} aria-label={tr("Previous screen", "আগের স্ক্রিন")}>
              <Icon name="left" />
            </button>
            <div key={c.src + z} className={`wk-pan${z ? " wk-zoom" : ""}`}>
              <img
                key={c.src}
                src={c.src}
                alt={s(c.alt)}
                width={c.tall ? 640 : 1440}
                height={c.tall ? 1385 : 900}
                className={c.tall ? "wk-tall" : "wk-wide-pic"}
              />
            </div>
            <button type="button" className="wk-round wk-side" onClick={() => p(1)} aria-label={tr("Next screen", "পরের স্ক্রিন")}>
              <Icon name="right" />
            </button>
            {!c.tall && (
              <button type="button" className="wk-zoombtn" onClick={() => setZ(!z)}>
                {z ? tr("Whole screen", "পুরো স্ক্রিন") : tr("Read it big", "বড় করে পড়ুন")}
              </button>
            )}
          </div>
          <div ref={l} className="wk-strip">
            {shots.map((h, m) => (
              <button
                key={h.src}
                type="button"
                onClick={() => set(m)}
                aria-label={s(h.alt)}
                aria-current={m === n ? "true" : undefined}
                className={h.tall ? "wk-thumb wk-thumb-tall" : "wk-thumb"}
              >
                <img src={h.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
          {slug && (
            <Link href={`/work/${slug}`} className="wk-more-link">
              {tr("Features and price", "কী কী আছে আর দাম")}
            </Link>
          )}
        </div>
      )}
    </dialog>
  );
}

export function WorkCard({ item, big }) {
  let { tr, l: r } = useApp(),
    o = item.shots,
    s = o.filter((d) => !d.tall),
    a = o.find((d) => d.tall),
    [l, setL] = useState(0),
    [c, setC] = useState(null),
    h = s[l],
    m = (d) => setL((l + d + s.length) % s.length),
    q = r(item.name);
  return (
    <article className={`wk-card wk-${item.slug}${big ? " wk-big" : ""}`}>
      <div className="wk-stage">
        <button
          type="button"
          className="wk-open"
          onClick={() => setC(o.indexOf(h))}
          aria-label={tr(`${q}: open the screen "${r(h.alt)}" big`, `${q}: "${r(h.alt)}" স্ক্রিন বড় করে দেখুন`)}
        >
          <img key={h.src} src={h.src} alt={r(h.alt)} width={1440} height={900} loading={big ? "eager" : "lazy"} className="wk-shot" />
          {a && (
            <span className="wk-phone">
              <img src={a.src} alt="" width={640} height={1385} loading="lazy" />
            </span>
          )}
        </button>
        {s.length > 1 && (
          <div className="wk-turn">
            <button type="button" onClick={() => m(-1)} aria-label={tr("Previous screen", "আগের স্ক্রিন")}>
              <Icon name="left" size={20} />
            </button>
            <span aria-live="polite">{r(h.alt)}</span>
            <button type="button" onClick={() => m(1)} aria-label={tr("Next screen", "পরের স্ক্রিন")}>
              <Icon name="right" size={20} />
            </button>
          </div>
        )}
      </div>
      <div className="wk-text">
        <h2 className={big ? "t-1" : "t-2"}>
          <Link href={`/work/${item.slug}`}>{q}</Link>
        </h2>
        <p className="text-soft">{r(item.line)}</p>
        <div className="wk-do">
          <button type="button" className="btn btn-gold" onClick={() => setC(0)}>
            {tr(`See all ${o.length} screens`, `${o.length}টা স্ক্রিন দেখুন`)}
          </button>
          <Link href={`/work/${item.slug}`} className="btn btn-line">
            {tr("Features and price", "কী কী আছে আর দাম")}
          </Link>
        </div>
      </div>
      <ScreenViewer shots={o} name={q} at={c} set={setC} slug={item.slug} />
    </article>
  );
}

export function TopScreens({ item }) {
  let { tr, l: n } = useApp(),
    i = item.shots,
    o = i.find((u) => !u.tall),
    s = i.find((u) => u.tall),
    [a, setA] = useState(null);
  return (
    <section className={`wk-top wk-${item.slug}`}>
      <div className="wrap wk-top-in">
        <div>
          <h1 className="t-1">{n(item.name)}</h1>
          <p className="t-lead mt-4 text-soft">{n(item.line)}</p>
          <p className="mt-5 text-[1.3rem] font-semibold">{n(item.price)}</p>
          <p className="mt-1 text-soft">{n(item.runs)}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ScrollLink to="demo" className="btn btn-gold">
              {tr("Book a free demo", "ফ্রি ডেমো নিন")}
            </ScrollLink>
            <button type="button" onClick={() => setA(0)} className="btn [box-shadow:inset_0_0_0_1.5px_currentColor]">
              {tr(`See all ${i.length} screens`, `${i.length}টা স্ক্রিন দেখুন`)}
            </button>
          </div>
        </div>
        <button
          type="button"
          className="wk-open wk-top-pic"
          onClick={() => setA(0)}
          aria-label={tr("Open the screens big", "স্ক্রিন বড় করে দেখুন")}
        >
          <img src={o.src} alt={n(o.alt)} width={1440} height={900} fetchPriority="high" className="wk-shot" />
          {s && (
            <span className="wk-phone">
              <img src={s.src} alt="" width={640} height={1385} />
            </span>
          )}
        </button>
      </div>
      <ScreenViewer shots={i} name={n(item.name)} at={a} set={setA} />
    </section>
  );
}

export function Work() {
  let { tr } = useApp();
  return (
    <Shell>
      <section className="wrap pb-12 pt-14 md:pt-20">
        <h1 className="t-hero max-w-[12ch]">{tr("What we have built", "আমরা যা বানিয়েছি")}</h1>
        <p className="t-lead mt-5 max-w-[46ch] text-soft">
          {tr(
            "Open any of them to see every screen. It is the real software with sample names and numbers.",
            "যেটা খুশি খুলে সব স্ক্রিন দেখুন। আসল সফটওয়্যার, শুধু নাম আর সংখ্যা নমুনা।",
          )}
        </p>
      </section>
      <section aria-label={tr("Software", "সফটওয়্যার")} className="wk-grid">
        {SHOPS.map((r, i) => (
          <WorkCard key={r.slug} item={r} big={i === 0 || i === SHOPS.length - 1} />
        ))}
      </section>
      <section className="band rule">
        <div className="wrap">
          <h2 className="t-1 mb-10 max-w-[18ch]">{tr("Websites and apps for clients", "ক্লায়েন্টদের ওয়েবসাইট আর অ্যাপ")}</h2>
          <DemoSteps />
        </div>
      </section>
      <CallToAction />
    </Shell>
  );
}
