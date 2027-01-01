"use client";
import { useApp } from "./Providers";
import { OTHER_SERVICES } from "./services";
import Link from "next/link";
import { CLIENT_SITES, MORE_WORK } from "./shops";
import { CONTACT, waLink } from "./site";
import { WhatsAppIcon } from "./icons";
import { DemoForm } from "./DemoForm";

export function Counter() {
  let { l } = useApp();
  return (
    <ul className="[border-bottom:1px_solid_var(--line)]">
      {OTHER_SERVICES.map((e) => (
        <li key={e.key} className="rule">
          <Link
            href={`/contact?need=${e.key === "erp" ? "hardware" : e.key}`}
            className="group grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[1.1fr_1.5fr_auto] sm:items-baseline sm:py-6"
          >
            <h3 className="t-3 font-semibold group-hover:underline group-hover:decoration-[2px] group-hover:underline-offset-[.22em]">
              {l(e.name)}
            </h3>
            <p className="text-soft">{l(e.blurb)}</p>
            <p className="text-[1.15rem] font-semibold sm:min-w-[190px] sm:text-right">{l(e.price)}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export const HOW = [
  {
    h: {
      en: "Free demo",
      bn: "ফ্রি ডেমো",
    },
    p: {
      en: "We show you the software and listen to how your business runs.",
      bn: "আমরা সফটওয়্যার দেখাই, আর আপনার ব্যবসা কীভাবে চলে শুনি।",
    },
  },
  {
    h: {
      en: "One written price",
      bn: "লিখিত দাম",
    },
    p: {
      en: "What we will build, how long it takes and what it costs.",
      bn: "কী বানাব, কতদিন লাগবে, কত খরচ, সব লেখা থাকে।",
    },
  },
  {
    h: {
      en: "We build, you watch",
      bn: "আমরা বানাই, আপনি দেখেন",
    },
    p: {
      en: "You see the work in small steps and can ask for changes on the way.",
      bn: "কাজ ছোট ছোট ধাপে দেখতে পান, মাঝপথে বদলও বলতে পারেন।",
    },
  },
  {
    h: {
      en: "We stay after it opens",
      bn: "চালু হওয়ার পরেও আমরা আছি",
    },
    p: {
      en: "We put it live, watch it and fix what breaks. You keep calling the same people.",
      bn: "আমরা চালু করি, নজর রাখি, কিছু খারাপ হলে সারাই। ফোন ধরেন সেই একই মানুষ।",
    },
  },
];

export function PriceNote() {
  let { l } = useApp();
  return (
    <ol>
      {HOW.map((e, n) => (
        <li key={e.h.en} className="grid grid-cols-[52px_1fr] gap-4 py-6 first:pt-0 sm:grid-cols-[72px_1fr]">
          <span aria-hidden={true} className="grid h-11 w-11 place-items-center rounded-full bg-gold text-[1.2rem] font-bold text-black">
            {n + 1}
          </span>
          <div>
            <h3 className="t-2">{l(e.h)}</h3>
            <p className="mt-1.5 max-w-[46ch] text-soft">{l(e.p)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function DemoSteps() {
  let { tr, l } = useApp();
  return (
    <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
      {CLIENT_SITES.map((n) => (
        <a key={n.name} href={n.url} target="_blank" rel="noreferrer" className="group block">
          <img
            src={n.image}
            alt={tr(`${n.name}, the front page`, `${n.name}, প্রথম পাতা`)}
            width={1e3}
            height={620}
            loading="lazy"
            className="w-full rounded-sheet object-cover [aspect-ratio:16/9.6]"
          />
          <h3 className="t-2 mt-5">{n.name}</h3>
          <p className="mt-1.5 text-soft">{l(n.what)}</p>
          <p className="mt-2 font-semibold underline decoration-[1.5px] underline-offset-[.22em] [text-decoration-color:var(--line)] group-hover:[text-decoration-color:currentColor]">
            {tr("Open the website", "ওয়েবসাইট খুলুন")}
          </p>
        </a>
      ))}
      <div>
        <h3 className="t-3 font-semibold">{tr("More work", "আরও কাজ")}</h3>
        <ul className="mt-3 [border-bottom:1px_solid_var(--line)]">
          {MORE_WORK.map((n) => (
            <li key={n.name} className="rule flex items-baseline justify-between gap-4 py-4">
              <span>
                <span className="block font-semibold">{n.name}</span>
                <span className="text-soft">{l(n.what)}</span>
              </span>
              {n.url && (
                <a className="link shrink-0" href={n.url} target="_blank" rel="noreferrer">
                  {tr("Open", "খুলুন")}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function CallToAction({ need, title, text }) {
  let { tr } = useApp();
  return (
    <section id="demo" className="band bg-mist">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <h2 className="t-1 max-w-[12ch]">{title ?? tr("See it with your own shop in mind", "নিজের দোকানের কথা ভেবে দেখুন")}</h2>
          <p className="t-lead mt-5 max-w-[36ch] text-soft">
            {text ??
              tr(
                "Ask for a free demo. We call you within 12 hours and fix a time that suits you.",
                "ফ্রি ডেমো চান। ১২ ঘণ্টার মধ্যে ফোন করে আপনার সুবিধামতো সময় ঠিক করব।",
              )}
          </p>
          <p className="mt-8 flex flex-col items-start gap-2 text-[1.15rem]">
            <a className="link" href={CONTACT.phoneHref}>
              {CONTACT.phone}
            </a>
            <a
              className="link inline-flex items-center gap-2"
              href={waLink(
                tr("Hello BlackWatch, I would like to know about your software.", "নমস্কার BlackWatch, আপনাদের সফটওয়্যার নিয়ে জানতে চাই।"),
              )}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon />
              {" WhatsApp"}
            </a>
          </p>
        </div>
        <DemoForm need={need} />
      </div>
    </section>
  );
}
