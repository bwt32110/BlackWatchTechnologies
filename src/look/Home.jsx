"use client";
import { useApp } from "./Providers";
import { Shell } from "./Shell";
import { Ride } from "./Ride";
import { CallToAction, Counter, DemoSteps, PriceNote } from "./Bits";
import { streetPhoto } from "./shops";
import { COURSES } from "./courses";
import Link from "next/link";

export function Home() {
  let { tr } = useApp();
  return (
    <Shell over={true}>
      <Ride />
      <p className="bg-mist px-5 py-5 text-center text-soft">
        {tr(
          "Every screen above is the real software. The names and numbers in it are samples.",
          "উপরের প্রতিটা স্ক্রিন আসল সফটওয়্যারের। ভিতরের নাম আর সংখ্যা নমুনা।",
        )}
      </p>
      <section className="band">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <h2 className="t-1 max-w-[11ch]">{tr("From first call to a running shop", "প্রথম ফোন থেকে চালু দোকান")}</h2>
          <PriceNote />
        </div>
      </section>
      <section className="band bg-mist">
        <div className="wrap">
          <h2 className="t-1 mb-10 max-w-[16ch]">{tr("Starting prices", "কত থেকে শুরু")}</h2>
          <Counter />
          <p className="mt-6 text-soft">
            {tr(
              "The final price depends on what you need changed. You get it in writing before any work starts.",
              "কী কী বদলাতে হবে তার উপর শেষ দাম। কাজ শুরুর আগেই লিখিত পাবেন।",
            )}
          </p>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="t-1 mb-10 max-w-[18ch]">{tr("Websites and apps for clients", "ক্লায়েন্টদের ওয়েবসাইট আর অ্যাপ")}</h2>
          <DemoSteps />
        </div>
      </section>
      <section className="relative flex min-h-[78svh] items-end overflow-hidden bg-[#7d6f78] md:items-center">
        <picture>
          <source media="(min-width: 860px)" srcSet={streetPhoto("school", true)} />
          <img
            src={streetPhoto("school")}
            alt=""
            width={1440}
            height={900}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[50%_0%] md:object-[24%_50%]"
          />
        </picture>
        <div className="wrap relative py-5 md:py-20">
          <div className="day glass ml-auto max-w-[470px] rounded-sheet p-6 sm:p-8">
            <h2 className="t-1 md:text-[3.1rem]">{tr("Are you a student?", "তুমি কি ছাত্র?")}</h2>
            <p className="t-lead glass-soft mt-4">
              {tr(
                `Four weeks, one real project, and a certificate that anyone can check. ${COURSES.length} subjects, from websites to data.`,
                `চার সপ্তাহ, একটা আসল প্রজেক্ট, আর এমন সার্টিফিকেট যা যে কেউ যাচাই করতে পারে। ওয়েবসাইট থেকে ডেটা, ${COURSES.length}টা বিষয়।`,
              )}
            </p>
            <Link href="/student" className="btn btn-gold mt-6">
              {tr("See the courses", "কোর্সগুলো দেখো")}
            </Link>
          </div>
        </div>
      </section>
      <CallToAction />
    </Shell>
  );
}
