"use client";
import { useApp } from "./Providers";
import { COURSES, findCourse, weekTitle } from "./courses";
import { Shell } from "./Shell";
import Link from "next/link";

export function Course({ slug, state }) {
  let { tr, l: r } = useApp(),
    i = findCourse(slug),
    o = COURSES.filter((l) => l.category === i.category && l.slug !== slug).slice(0, 3),
    s = `/student/dashboard?course=${slug}`,
    a = encodeURIComponent(s);
  return (
    <Shell>
      <section className="wrap grid gap-12 pb-20 pt-12 md:pt-16 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div>
          <Link href="/student#courses" className="link">
            {tr("All courses", "সব কোর্স")}
          </Link>
          <h1 className="t-1 mt-5">{r(i.title)}</h1>
          <p className="t-lead mt-4 max-w-[52ch] text-soft">{r(i.summary)}</p>
          {state !== "busy" && (
            <Link className="btn btn-gold mt-6 lg:hidden" href={state === "out" ? `/student/login?next=${a}` : s}>
              {state === "out" ? tr("Log in to apply", "লগইন করে আবেদন") : tr("Apply on my page", "আমার পাতায় আবেদন")}
            </Link>
          )}
          <h2 className="t-2 mt-14">{tr("Week by week", "সপ্তাহ ধরে ধরে")}</h2>
          <ol className="mt-4 [border-bottom:1px_solid_var(--line)]" lang="en">
            {i.syllabus.map((l, u) => (
              <li key={l} className="rule grid grid-cols-[92px_1fr] gap-3 py-4">
                <span className="font-semibold">{tr(`Week ${u + 1}`, `সপ্তাহ ${u + 1}`)}</span>
                <span className="text-soft">{weekTitle(l)}</span>
              </li>
            ))}
          </ol>
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="t-2">{tr("What you make", "কী বানাবে")}</h2>
              <ul className="mt-3 space-y-2 text-soft">
                {i.deliverables.map((l) => (
                  <li key={l.en}>{r(l)}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="t-2">{tr("What you use", "কী দিয়ে")}</h2>
              <p className="mt-3 text-soft">{i.techStack.join(", ")}</p>
            </div>
          </div>
        </div>
        <aside className="self-start rounded-sheet bg-mist p-6 sm:p-8 lg:sticky lg:top-24">
          <h2 className="t-2">{tr("Apply for this course", "এই কোর্সে আবেদন")}</h2>
          {state === "out" && (
            <>
              <p className="mt-3 text-soft">
                {tr(
                  "Log in first. Then you apply on your own page, where your work and certificate stay too.",
                  "আগে লগইন করো। তার পরে নিজের পাতা থেকে আবেদন, কাজ আর সার্টিফিকেটও সেখানেই থাকবে।",
                )}
              </p>
              <Link className="btn btn-gold mt-6 w-full" href={`/student/login?next=${a}`}>
                {tr("Log in to apply", "লগইন করে আবেদন")}
              </Link>
              <p className="mt-4 text-soft">
                {tr("New here? ", "প্রথমবার? ")}
                <Link className="link text-ink" href={`/student/signup?next=${a}`}>
                  {tr("Make an account", "অ্যাকাউন্ট খোলো")}
                </Link>
              </p>
            </>
          )}
          {state === "busy" && (
            <>
              <p className="mt-3 text-soft">
                {tr(
                  "You already have a course running. Finish it, then come back for this one.",
                  "তোমার একটা কোর্স চলছে। শেষ করে এটায় এসো।",
                )}
              </p>
              <Link className="btn btn-gold mt-6" href="/student/dashboard">
                {tr("Go to my course", "আমার কোর্সে যাও")}
              </Link>
            </>
          )}
          {state === "free" && (
            <>
              <p className="mt-3 text-soft">
                {tr("Apply from your own page. It takes a minute.", "নিজের পাতা থেকেই আবেদন করো। এক মিনিট লাগবে।")}
              </p>
              <Link className="btn btn-gold mt-6" href={s}>
                {tr("Apply on my page", "আমার পাতায় আবেদন")}
              </Link>
            </>
          )}
        </aside>
      </section>
      {o.length > 0 && (
        <section className="band rule">
          <div className="wrap">
            <h2 className="t-2 mb-4">{tr("Close to this one", "এর কাছাকাছি")}</h2>
            <ul className="grid gap-x-14 md:grid-cols-3">
              {o.map((l) => (
                <li key={l.slug}>
                  <Link href={`/student/courses/${l.slug}`} className="group block py-4">
                    <span className="t-3 font-semibold group-hover:underline group-hover:underline-offset-4">{r(l.title)}</span>
                    <span className="mt-1 block text-soft">{l.techStack.join(", ")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </Shell>
  );
}
