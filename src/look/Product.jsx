"use client";
import { useApp } from "./Providers";
import { SHOPS, findShop } from "./shops";
import { Shell } from "./Shell";
import { TopScreens } from "./Work";
import { Gallery } from "./Gallery";
import { TryBilling } from "./TryBilling";
import Link from "next/link";
import { CallToAction } from "./Bits";

export function Product({ slug }) {
  let { tr, l } = useApp(),
    r = findShop(slug),
    i = SHOPS.indexOf(r),
    o = [1, 2, 3].map((a) => SHOPS[(i + a) % SHOPS.length]);
  return (
    <Shell over={true}>
      <TopScreens item={r} />
      <section id="screens" className="pb-12 pt-[104px] md:pb-20 md:pt-24">
        <div className="wrap mb-7">
          <h2 className="t-1">{slug === "custom" ? tr("Three samples", "তিনটে নমুনা") : tr("The real screens", "আসল স্ক্রিন")}</h2>
          <p className="mt-3 text-soft">
            {tr("Names and numbers are samples. Press a screen to make it big.", "নাম আর সংখ্যা নমুনা। স্ক্রিনে চাপ দিলে বড় হবে।")}
          </p>
        </div>
        <Gallery shots={r.shots} name={l(r.name)} />
      </section>
      <section className="band rule">
        <div className="wrap grid gap-x-16 gap-y-10 md:grid-cols-2 lg:gap-x-24">
          {r.points.map((a) => (
            <div key={a.h.en}>
              <h2 className="t-2">{l(a.h)}</h2>
              <p className="mt-2.5 max-w-[46ch] text-[1.12rem] text-soft">{l(a.p)}</p>
            </div>
          ))}
        </div>
      </section>
      {r.till && (
        <section className="band bg-mist">
          <div className="wrap">
            <h2 className="t-1 max-w-[14ch]">{tr("Make a bill yourself", "নিজে একটা বিল করে দেখুন")}</h2>
            <p className="mb-9 mt-4 max-w-[52ch] text-soft">
              {tr(
                "A small till with sample goods and prices. Nothing is saved.",
                "নমুনা মাল আর দাম দিয়ে ছোট্ট একটা কাউন্টার। কিছুই জমা থাকে না।",
              )}
            </p>
            <TryBilling kind={r.till} />
          </div>
        </section>
      )}
      <section className="band">
        <div className="wrap">
          <h2 className="t-2 mb-7">{tr("Other software", "আরও সফটওয়্যার")}</h2>
          <ul className="grid gap-4 sm:grid-cols-3">
            {o.map((a) => (
              <li key={a.slug}>
                <Link href={`/work/${a.slug}`} className="group block">
                  <span className="wk-also">
                    <img src={a.cover} alt="" width={1440} height={900} loading="lazy" />
                  </span>
                  <span className="t-3 mt-3.5 block font-semibold group-hover:underline group-hover:underline-offset-4">{l(a.name)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallToAction
        need={slug}
        title={
          slug === "custom"
            ? tr("Tell us how your business runs", "আপনার ব্যবসা কীভাবে চলে বলুন")
            : tr(`See ${r.name.en} working`, `${r.name.bn} চালিয়ে দেখুন`)
        }
      />
    </Shell>
  );
}
