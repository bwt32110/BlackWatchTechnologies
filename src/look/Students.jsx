"use client";
import { useState } from "react";
import { useApp } from "./Providers";
import { CATEGORIES, CATEGORY_BN, COURSES } from "./courses";
import { ScrollLink, Shell } from "./Shell";
import { streetPhoto } from "./shops";
import Link from "next/link";
import { Pills } from "./forms";
import { CertificateSheet } from "./Certificate";

export function Students() {
  let { tr, l, lang } = useApp(),
    [r, setR] = useState("all"),
    o = COURSES.filter((a) => r === "all" || a.category === r),
    s = [
      [
        tr("Log in and apply", "লগইন করে আবেদন করো"),
        tr(
          "Pick one course from your own page. One at a time, so that you finish it.",
          "নিজের পাতা থেকে একটা কোর্স বাছো। একবারে একটাই, যাতে শেষ করতে পারো।",
        ),
      ],
      [
        tr("Build for four weeks", "চার সপ্তাহ বানাও"),
        tr("Each week has its own topic. Your page shows where you are.", "প্রতি সপ্তাহে আলাদা বিষয়। কোথায় আছ তোমার পাতায় দেখা যায়।"),
      ],
      [
        tr("Show your work", "কাজটা দেখাও"),
        tr("Record a short demo video and send us the link.", "ছোট একটা ডেমো ভিডিও বানিয়ে লিংক পাঠাও।"),
      ],
      [
        tr("Get the certificate", "সার্টিফিকেট নাও"),
        tr(
          "We look at the project first. Then you get a certificate and a letter, each with a code to check it.",
          "আগে আমরা প্রজেক্ট দেখি। তার পরে সার্টিফিকেট আর চিঠি, দুটোতেই যাচাইয়ের কোড থাকে।",
        ),
      ],
    ];
  return (
    <Shell over={true}>
      <section className="relative flex min-h-[86svh] items-end bg-[#7d6f78] pb-4 pt-[42svh] md:items-center md:pb-10 md:pt-[110px]">
        <picture>
          <source media="(min-width: 860px)" srcSet={streetPhoto("school", true)} />
          <img
            src={streetPhoto("school")}
            alt=""
            width={1440}
            height={900}
            fetchPriority="high"
            className="absolute inset-x-0 top-0 h-[66svh] w-full object-cover object-[50%_0%] md:h-full md:object-[26%_50%]"
          />
        </picture>
        <div className="wrap relative max-md:px-3">
          <div className="day glass max-w-[560px] rounded-sheet p-6 md:ml-auto max-md:[--g1:rgba(255,255,255,.86)] max-md:[--g2:rgba(255,255,255,.8)] sm:p-9">
            <h1 className="t-hero md:text-[4.6rem]">{tr("Four weeks. One real project.", "চার সপ্তাহ। একটা আসল প্রজেক্ট।")}</h1>
            <p className="t-lead glass-soft mt-4">
              {tr(
                "An internship you do from home, and a certificate that anyone can check.",
                "বাড়ি থেকেই ইন্টার্নশিপ, আর এমন সার্টিফিকেট যা যে কেউ যাচাই করতে পারে।",
              )}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ScrollLink to="courses" className="btn btn-gold">
                {tr("See the courses", "কোর্সগুলো দেখো")}
              </ScrollLink>
              <Link href="/student/login" className="btn [box-shadow:inset_0_0_0_1.5px_currentColor]">
                {tr("Log in", "লগইন")}
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section id="courses" className="band">
        <div className="wrap">
          <h2 className="t-1 mb-8">{tr(`${COURSES.length} courses`, `${COURSES.length}টা কোর্স`)}</h2>
          <Pills
            label={tr("Kind of course", "কোর্সের ধরন")}
            value={r}
            onPick={setR}
            all={[
              {
                key: "all",
                name: tr("All", "সব"),
                count: COURSES.length,
              },
              ...CATEGORIES.map((a) => ({
                key: a,
                name: lang === "bn" ? CATEGORY_BN[a] : a,
                count: COURSES.filter((l) => l.category === a).length,
              })),
            ]}
          />
          <ul className="mt-8 grid gap-x-14 [border-bottom:1px_solid_var(--line)] md:grid-cols-2">
            {o.map((a) => (
              <li key={a.slug} className="rule">
                <Link href={`/student/courses/${a.slug}`} className="group block h-full py-6">
                  <h3 className="t-2 text-[1.5rem] group-hover:underline group-hover:decoration-[2px] group-hover:underline-offset-[.18em]">
                    {l(a.title)}
                  </h3>
                  <p className="mt-2 text-soft">{l(a.summary)}</p>
                  <p className="t-small mt-2.5 font-semibold">{a.techStack.join(", ")}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="band bg-mist">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          <ol>
            {s.map(([a, l], u) => (
              <li key={a} className="grid grid-cols-[52px_1fr] gap-3 py-5">
                <span aria-hidden={true} className="grid h-10 w-10 place-items-center rounded-full bg-gold font-bold text-black">
                  {u + 1}
                </span>
                <div>
                  <h2 className="t-2">{a}</h2>
                  <p className="mt-1 text-soft">{l}</p>
                </div>
              </li>
            ))}
          </ol>
          <figure>
            <div className="overflow-hidden rounded-2xl [box-shadow:0_36px_60px_-34px_rgba(8,16,60,.55)]">
              <CertificateSheet
                f={{
                  name: tr("Your name", "Your name"),
                  track: "Data Science",
                  weeks: 4,
                  issued: "2026-12-31T00:00:00Z",
                  certificate: "BW-CERT-2026-SAMPLE",
                  letter: "BW-LOR-2026-SAMPLE",
                }}
              />
            </div>
            <figcaption className="t-small mt-4 text-soft">
              {tr("A sample of the certificate.", "সার্টিফিকেটের নমুনা।")}{" "}
              <Link href="/verify" className="link text-ink">
                {tr("Check a real one", "আসল একটা যাচাই করো")}
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>
    </Shell>
  );
}
