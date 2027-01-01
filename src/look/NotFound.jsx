"use client";
import { useApp } from "./Providers";
import { Shell } from "./Shell";
import { streetPhoto } from "./shops";
import { CONTACT } from "./site";
import Link from "next/link";

export function NotFound() {
  let { tr } = useApp();
  return (
    <Shell>
      <section className="wrap pb-20 pt-10">
        <img
          src={streetPhoto("custom", true)}
          alt=""
          width={1440}
          height={900}
          className="h-[46svh] w-full rounded-sheet object-cover object-[16%_50%]"
        />
        <h1 className="t-1 mt-9">{tr("Nothing is built here yet", "এখানে এখনও কিছু বানানো হয়নি")}</h1>
        <p className="t-lead mt-3 text-soft">{tr("The address may be old or mistyped.", "ঠিকানাটা পুরনো বা ভুল হতে পারে।")}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-gold">
            {tr("Back to the street", "রাস্তায় ফিরুন")}
          </Link>
          <Link href="/work" className="btn btn-line">
            {tr("See our work", "আমাদের কাজ দেখুন")}
          </Link>
        </div>
      </section>
    </Shell>
  );
}

/** A page that broke: say so, and let people try again or call. */
export function Broken({ again }) {
  let { tr } = useApp();
  return (
    <main className="wrap max-w-[620px] pb-24 pt-14">
      <h1 className="t-1">{tr("This page did not open", "পাতাটা খুলল না")}</h1>
      <p className="t-lead mt-3 text-soft">
        {tr("It is our fault, not yours. Nothing you saved is lost.", "দোষটা আমাদের, আপনার নয়। আপনার রাখা কিছু হারায়নি।")}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="btn btn-gold" onClick={again}>
          {tr("Try again", "আবার চেষ্টা করুন")}
        </button>
        <a className="btn btn-line" href={CONTACT.phoneHref}>
          {tr(`Call ${CONTACT.phone}`, `ফোন করুন ${CONTACT.phone}`)}
        </a>
      </div>
    </main>
  );
}
