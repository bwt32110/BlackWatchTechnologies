"use client";
import { useApp } from "./Providers";
import { Shell } from "./Shell";
import { streetPhoto } from "./shops";
import { CONTACT } from "./site";
import { CallToAction } from "./Bits";

export function About() {
  let { tr, l } = useApp(),
    n = [
      [
        tr("An honest size", "সৎ মাপ"),
        tr(
          "We would rather quote a small real project than a big one you do not need.",
          "আপনার দরকার নেই এমন বড় কাজের চেয়ে ছোট আসল কাজের দাম বলতেই আমরা ভালোবাসি।",
        ),
      ],
      [
        tr("We stay", "আমরা থাকি"),
        tr(
          "The opening day is not the end. We fix what breaks and build the next part.",
          "চালু হওয়ার দিনেই কাজ শেষ নয়। খারাপ হলে সারাই, পরের অংশও বানাই।",
        ),
      ],
      [
        tr("One person answers", "একজনই উত্তর দেন"),
        tr("The one who builds your software is the one who picks up the phone.", "যিনি আপনার সফটওয়্যার বানান, ফোনও তিনিই ধরেন।"),
      ],
    ];
  return (
    <Shell>
      <section className="wrap pb-12 pt-14 md:pt-20">
        <h1 className="t-hero max-w-[13ch]">{tr("A small software company from West Bengal", "পশ্চিমবঙ্গের একটা ছোট সফটওয়্যার কোম্পানি")}</h1>
      </section>
      <picture>
        <source media="(min-width: 860px)" srcSet={streetPhoto("street", true)} />
        <img
          src={streetPhoto("street")}
          alt={tr("A hill bazaar in the snow, drawn by us", "বরফে ঢাকা পাহাড়ি বাজার, আমাদেরই আঁকা")}
          width={1440}
          height={900}
          className="h-[52svh] w-full object-cover object-[50%_76%] md:h-[70svh] md:object-[50%_72%]"
        />
      </picture>
      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div className="t-lead space-y-6 text-soft">
            <p className="text-ink">
              {tr(
                `${CONTACT.owner.en} started BlackWatch because shops and small companies kept being passed between account managers, and then the agency vanished after launch.`,
                `দোকান আর ছোট কোম্পানিগুলোকে এক ম্যানেজার থেকে আর এক ম্যানেজারের কাছে ঘোরানো হত, আর কাজ চালু হলেই এজেন্সি উধাও। সেই কারণেই ${CONTACT.owner.bn} BlackWatch শুরু করেন।`,
              )}
            </p>
            <p>
              {tr(
                "We do the opposite. A few people, one owner, and the same phone number before and after the work is done. We make billing software for shops, larger systems for schools and hospitals, and websites and apps for anyone who needs one.",
                "আমরা উল্টোটা করি। অল্প কয়েকজন, একজন মালিক, আর কাজের আগে-পরে একই ফোন নম্বর। আমরা দোকানের বিলিং সফটওয়্যার, স্কুল আর হাসপাতালের বড় সিস্টেম, আর যাঁর দরকার তাঁর ওয়েবসাইট বা অ্যাপ বানাই।",
              )}
            </p>
          </div>
          <dl className="self-start [border-bottom:1px_solid_var(--line)]">
            {[
              [tr("Owner", "মালিক"), l(CONTACT.owner)],
              [tr("Based in", "ঠিকানা"), tr("West Bengal, India", "পশ্চিমবঙ্গ, ভারত")],
              [tr("Registered as", "নিবন্ধন"), tr("Sole proprietorship, Udyam (MSME)", "একক মালিকানা, উদ্যম (MSME)")],
              [tr("Udyam number", "উদ্যম নম্বর"), CONTACT.udyam],
            ].map(([r, i]) => (
              <div key={r} className="rule flex flex-wrap items-baseline justify-between gap-x-6 py-4">
                <dt className="text-soft">{r}</dt>
                <dd className="font-semibold">{i}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="band bg-mist">
        <div className="wrap grid gap-10 md:grid-cols-3 md:gap-12">
          {n.map(([r, i]) => (
            <div key={r}>
              <h2 className="t-2">{r}</h2>
              <p className="mt-2.5 text-[1.1rem] text-soft">{i}</p>
            </div>
          ))}
        </div>
      </section>
      <CallToAction />
    </Shell>
  );
}
