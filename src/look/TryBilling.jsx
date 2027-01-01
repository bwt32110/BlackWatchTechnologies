"use client";
import { useState } from "react";
import { useApp } from "./Providers";
import { rupees } from "./forms";
import { Icon } from "./icons";

export const two = (t, e) => ({
  en: t,
  bn: e,
});

export const PIECES = two("pc", "পিস");

export const KILOS = two("kg", "কেজি");

export const FEET = two("ft", "ফুট");

export const TRY_DATA = {
  hardware: {
    shop: two("City Hardware", "সিটি হার্ডওয়্যার"),
    items: [
      {
        name: two("Wire nails 2 inch", "পেরেক ২ ইঞ্চি"),
        rate: 110,
        unit: KILOS,
        gst: 18,
        step: 0.5,
      },
      {
        name: two("PVC pipe 1 inch", "PVC পাইপ ১ ইঞ্চি"),
        rate: 28,
        unit: FEET,
        gst: 18,
        step: 5,
      },
      {
        name: two("LED bulb 9W", "LED বাল্ব 9W"),
        rate: 99,
        unit: PIECES,
        gst: 18,
      },
      {
        name: two("Brass tap", "পিতলের কল"),
        rate: 340,
        unit: PIECES,
        gst: 18,
      },
      {
        name: two("White paint 1 L", "সাদা রং ১ লিটার"),
        rate: 320,
        unit: PIECES,
        gst: 18,
      },
      {
        name: two("Switch 6A", "সুইচ 6A"),
        rate: 35,
        unit: PIECES,
        gst: 18,
      },
    ],
  },
  restaurant: {
    shop: two("Khaai Khaai", "খাই খাই"),
    items: [
      {
        name: two("Chicken biryani", "চিকেন বিরিয়ানি"),
        rate: 220,
        unit: PIECES,
        gst: 5,
      },
      {
        name: two("Mutton kosha", "মাটন কষা"),
        rate: 380,
        unit: PIECES,
        gst: 5,
      },
      {
        name: two("Luchi (4)", "লুচি (৪টে)"),
        rate: 40,
        unit: PIECES,
        gst: 5,
      },
      {
        name: two("Fish fry", "ফিশ ফ্রাই"),
        rate: 120,
        unit: PIECES,
        gst: 5,
      },
      {
        name: two("Mishti doi", "মিষ্টি দই"),
        rate: 50,
        unit: PIECES,
        gst: 5,
      },
      {
        name: two("Masala tea", "মশলা চা"),
        rate: 20,
        unit: PIECES,
        gst: 5,
      },
    ],
  },
  "oil-mill": {
    shop: two("Annapurna Oil Mill", "অন্নপূর্ণা তেল মিল"),
    items: [
      {
        name: two("Mustard oil 1 L", "সর্ষের তেল ১ লিটার"),
        rate: 165,
        unit: PIECES,
        gst: 5,
      },
      {
        name: two("Mustard oil 5 L", "সর্ষের তেল ৫ লিটার"),
        rate: 813,
        unit: PIECES,
        gst: 5,
      },
      {
        name: two("Mustard oil 15 L tin", "সর্ষের তেল ১৫ লিটার টিন"),
        rate: 2404,
        unit: PIECES,
        gst: 5,
      },
      {
        name: two("Mustard cake", "সর্ষের খোল"),
        rate: 29,
        unit: KILOS,
        gst: 5,
        step: 5,
      },
    ],
  },
};

export function TryBilling({ kind }) {
  let { tr, l: n } = useApp(),
    { shop, items } = TRY_DATA[kind],
    [o, setO] = useState({}),
    [a, setA] = useState("cash"),
    [u, setU] = useState(false),
    p = (g, f) => {
      (setU(false),
        setO((y) => {
          let _ = Math.max(0, Math.round(((y[g] ?? 0) + f) * 100) / 100),
            S = {
              ...y,
              [g]: _,
            };
          return (_ || delete S[g], S);
        }));
    },
    h = items
      .map((g, f) => ({
        ...g,
        i: f,
        n: o[f] ?? 0,
        sum: (o[f] ?? 0) * g.rate,
      }))
      .filter((g) => g.n),
    d = h.reduce((g, f) => g + f.sum, 0),
    v = Math.round(h.reduce((g, f) => g + (f.sum * f.gst) / (100 + f.gst), 0) * 100) / 100,
    m = Math.round(d),
    N = [
      {
        key: "cash",
        name: tr("Cash", "নগদ"),
      },
      {
        key: "upi",
        name: "UPI",
      },
      {
        key: "due",
        name: tr("On khata", "বাকি"),
      },
    ];
  return (
    <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
      <ul className="grid grid-cols-2 content-start gap-3 sm:grid-cols-3">
        {items.map((g, f) => (
          <li key={g.name.en}>
            <button
              type="button"
              onClick={() => p(f, g.step ?? 1)}
              className="relative flex h-full min-h-[112px] w-full flex-col justify-between rounded-pic bg-card p-4 text-left transition active:scale-[.97] [box-shadow:inset_0_0_0_1.5px_var(--line)] hover:[box-shadow:inset_0_0_0_1.5px_currentColor]"
            >
              <span className="font-semibold leading-tight">{n(g.name)}</span>
              <span className="text-soft">
                {rupees(g.rate)} {g.unit !== PIECES && `/ ${n(g.unit)}`}
              </span>
              {!!o[f] && (
                <span className="absolute -right-1.5 -top-1.5 grid h-8 min-w-8 place-items-center rounded-full bg-gold px-2 font-bold text-black">
                  {o[f]}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
      <section
        aria-label={tr("Bill", "বিল")}
        className="flex min-h-[380px] flex-col rounded-pic bg-white p-5 text-black [box-shadow:0_30px_50px_-34px_rgba(8,16,60,.6),0_0_0_1px_rgba(0,0,0,.08)] sm:p-6"
      >
        <div className="flex items-baseline justify-between gap-3 border-b border-dashed border-black/30 pb-3">
          <h3 className="t-3 font-semibold">{n(shop)}</h3>
          <span className="text-black/65">{tr("Sample bill", "নমুনা বিল")}</span>
        </div>
        {h.length ? (
          <ul className="flex-1 py-2">
            {h.map((g) => (
              <li key={g.i} className="flex items-center gap-2 py-1.5">
                <span className="min-w-0 flex-1 leading-tight">{n(g.name)}</span>
                <button
                  type="button"
                  onClick={() => p(g.i, -(g.step ?? 1))}
                  aria-label={`${tr("Less", "কমান")}: ${n(g.name)}`}
                  className="grid h-10 w-10 place-items-center rounded-full bg-black/5 text-xl font-semibold"
                >
                  −
                </button>
                <span className="w-9 text-center font-semibold tabular-nums">{g.n}</span>
                <button
                  type="button"
                  onClick={() => p(g.i, g.step ?? 1)}
                  aria-label={`${tr("More", "বাড়ান")}: ${n(g.name)}`}
                  className="grid h-10 w-10 place-items-center rounded-full bg-black/5 text-xl font-semibold"
                >
                  +
                </button>
                <span className="w-[76px] text-right tabular-nums">{rupees(g.sum)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="grid flex-1 place-items-center px-6 text-center text-black/65">
            {tr("Tap a product to put it on the bill.", "মালের উপর চাপ দিলে বিলে উঠবে।")}
          </p>
        )}
        <dl className="border-t border-dashed border-black/30 pt-3">
          <div className="flex justify-between text-black/70">
            <dt>{tr("GST inside the price", "দামের ভিতরে GST")}</dt>
            <dd className="tabular-nums">{rupees(v)}</dd>
          </div>
          <div className="mt-1 flex items-baseline justify-between">
            <dt className="text-lg font-semibold">{tr("Total", "মোট")}</dt>
            <dd className="text-[2.1rem] font-[680] leading-none tabular-nums tracking-[-.02em]" aria-live="polite">
              {rupees(m)}
            </dd>
          </div>
        </dl>
        <div
          role="group"
          aria-label={tr("How it is paid", "কীভাবে টাকা দিলেন")}
          className="mt-4 grid grid-cols-3 gap-1 rounded-full bg-black/5 p-1"
        >
          {N.map((g) => (
            <button
              key={g.key}
              type="button"
              aria-pressed={a === g.key}
              onClick={() => {
                (setA(g.key), setU(false));
              }}
              className={`min-h-[42px] rounded-full font-semibold ${a === g.key ? "bg-white shadow" : ""}`}
            >
              {g.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          disabled={!h.length}
          onClick={() => (u ? (setO({}), setU(false)) : setU(true))}
          className="btn btn-gold mt-3 w-full"
        >
          {u ? tr("Next bill", "পরের বিল") : tr("Take payment", "টাকা নিন")}
        </button>
        <p role="status" className="mt-3 flex min-h-[28px] items-center justify-center gap-2 text-center font-semibold text-[#08683f]">
          {u && (
            <>
              <Icon name="check" size={20} />
              {a === "due"
                ? tr(`${rupees(m)} added to the khata`, `${rupees(m)} খাতায় উঠল`)
                : tr(`${rupees(m)} received`, `${rupees(m)} জমা হল`)}
            </>
          )}
        </p>
      </section>
    </div>
  );
}
