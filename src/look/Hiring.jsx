"use client";
import { useState } from "react";
import { useApp } from "./Providers";
import { Shell } from "./Shell";
import { CONTACT, waLink } from "./site";
import { WhatsAppIcon } from "./icons";
import { rupees } from "./forms";

export function Hiring() {
  let { tr } = useApp(),
    [e, setE] = useState(5e4);
  return (
    <Shell>
      <section className="wrap pb-20 pt-14 md:pb-28 md:pt-20">
        <h1 className="t-hero max-w-[12ch]">{tr("Bring us a client, take 15%", "ক্লায়েন্ট আনুন, ১৫% আপনার")}</h1>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <h2 className="t-2">{tr("Sales, on commission", "সেলস, কমিশনে")}</h2>
            <p className="t-lead mt-4 text-soft">
              {tr(
                "You know a shop, school or clinic that needs software. You introduce us. We show the demo, set the price and do the work. When the client signs, 15% of the project value is yours.",
                "আপনি এমন দোকান, স্কুল বা ক্লিনিক চেনেন যাদের সফটওয়্যার দরকার। আমাদের সঙ্গে আলাপ করিয়ে দিন। ডেমো, দাম আর কাজ আমাদের। ক্লায়েন্ট সই করলে প্রজেক্টের দামের ১৫% আপনার।",
              )}
            </p>
            <p className="mt-4 text-soft">
              {tr(
                "Work from anywhere, at your own hours. There is no fixed salary.",
                "যেখান থেকে খুশি, নিজের সময়ে কাজ করুন। বাঁধা মাইনে নেই।",
              )}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                className="btn btn-gold"
                target="_blank"
                rel="noreferrer"
                href={waLink(
                  tr(
                    `Hello BlackWatch, I would like to do sales on commission.

My name:
My town:`,
                    `নমস্কার BlackWatch, আমি কমিশনে সেলসের কাজ করতে চাই।

আমার নাম:
আমার শহর:`,
                  ),
                )}
              >
                <WhatsAppIcon /> {tr("Apply on WhatsApp", "WhatsApp-এ আবেদন")}
              </a>
              <a className="btn btn-line" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Sales on commission")}`}>
                {tr("Apply by email", "ইমেলে আবেদন")}
              </a>
            </div>
          </div>
          <div className="rounded-sheet bg-gold p-6 text-black sm:p-9">
            <label htmlFor="v" className="block text-[1.1rem] font-semibold">
              {tr("If the project is worth", "প্রজেক্টের দাম যদি হয়")}
            </label>
            <output htmlFor="v" className="mt-1 block text-[2rem] font-semibold tabular-nums">
              {rupees(e)}
            </output>
            <input
              id="v"
              type="range"
              min={15e3}
              max={3e5}
              step={5e3}
              value={e}
              onChange={(r) => setE(+r.target.value)}
              className="mt-4 h-11 w-full accent-black"
            />
            <p className="mt-4 text-[1.1rem] font-semibold">{tr("you get", "আপনি পাবেন")}</p>
            <p className="text-[clamp(3rem,2rem+5vw,5.4rem)] font-[680] leading-none tabular-nums tracking-[-.03em]" aria-live="polite">
              {rupees(e * 0.15)}
            </p>
          </div>
        </div>
      </section>
      <section className="band bg-mist">
        <div className="wrap grid gap-8 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <h2 className="t-1">{tr("Do you build things?", "আপনি কি কিছু বানান?")}</h2>
          <div>
            <p className="t-lead text-soft">
              {tr(
                "There is no engineering or design post open today. Send us something you made, and we will write when there is one.",
                "আজ ইঞ্জিনিয়ার বা ডিজাইনারের কোনও পদ খালি নেই। নিজের বানানো কিছু পাঠিয়ে রাখুন, পদ খুললে জানাব।",
              )}
            </p>
            <a className="btn btn-line mt-6" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Something I made")}`}>
              {tr("Send your work", "আপনার কাজ পাঠান")}
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
