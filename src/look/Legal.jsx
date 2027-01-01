"use client";
import { acceptLegal } from "@/app/actions/legal";
import { signOut } from "@/app/actions/auth";
import { LEGAL_VERSION } from "@/lib/legal";
import { useApp } from "./Providers";
import { Brand, LanguageButton, Shell } from "./Shell";

export function LegalText({ doc }) {
  let { l, tr } = useApp();
  return (
    <Shell>
      <article className="wrap max-w-[820px] pb-24 pt-14 md:pt-20">
        <h1 className="t-1">{l(doc.title)}</h1>
        <p className="mt-2 text-soft">{tr("In force from ", "চালু হয়েছে ") + LEGAL_VERSION}</p>
        <p className="t-lead mt-6">{l(doc.intro)}</p>
        {doc.parts.map((part) => (
          <section key={part.h.en} className="mt-10">
            <h2 className="t-2">{l(part.h)}</h2>
            {part.p.map((text) => (
              <p key={text.en} className="mt-3 max-w-[68ch] text-[1.1rem] text-soft">
                {l(text)}
              </p>
            ))}
          </section>
        ))}
      </article>
    </Shell>
  );
}

/** The one place that asks for consent: on sign-up and on /agree. */
export function AgreeBox({ checked, onChange, error }) {
  let { lang } = useApp(),
    bn = lang === "bn",
    page = (href, name) => (
      <a className="link text-ink" href={href} target="_blank" rel="noopener">
        {name}
      </a>
    );
  return (
    <div>
      <div className="flex items-start gap-3.5">
        <input
          id="bw-agree"
          name="agree"
          value="yes"
          type="checkbox"
          required={true}
          className="mt-0.5 h-6 w-6 shrink-0 accent-[#e0a800]"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "bw-agree-note" : undefined}
          {...(onChange ? { checked, onChange: (e) => onChange(e.target.checked) } : {})}
        />
        <label htmlFor="bw-agree" className="text-soft">
          {bn ? (
            <>
              {"আমার বয়স ১৮ বা বেশি। আমি "}
              {page("/privacy", "প্রাইভেসি পলিসি")}
              {" আর "}
              {page("/terms", "ব্যবহারের শর্ত")}
              {" পড়েছি এবং রাজি।"}
            </>
          ) : (
            <>
              {"I am 18 or older. I have read the "}
              {page("/privacy", "privacy policy")}
              {" and the "}
              {page("/terms", "terms of use")}
              {", and I agree."}
            </>
          )}
        </label>
      </div>
      {error && (
        <p id="bw-agree-note" className="t-small mt-1.5 font-semibold text-bad">
          {error}
        </p>
      )}
    </div>
  );
}

export function Agree({ next, problem }) {
  let { tr } = useApp();
  return (
    <main className="wrap max-w-[620px] pb-24 pt-10">
      <div className="flex items-center justify-between">
        <Brand />
        <LanguageButton />
      </div>
      <h1 className="t-1 mt-14">{tr("Before you start", "শুরু করার আগে")}</h1>
      <p className="t-lead mt-3 text-soft">
        {tr(
          "Please read how we handle your data. Your page opens once you agree.",
          "আপনার তথ্য কীভাবে রাখি তা পড়ে নিন। রাজি হলে তবেই আপনার পাতা খুলবে।",
        )}
      </p>
      <form action={acceptLegal} className="mt-8 grid gap-6">
        <input type="hidden" name="next" value={next} />
        <AgreeBox
          error={
            problem === "missing"
              ? tr("Tick the box to go on.", "এগোতে হলে টিক দিন।")
              : problem
                ? tr("That did not save. Try again.", "জমা হয়নি। আবার চেষ্টা করুন।")
                : undefined
          }
        />
        <button className="btn btn-gold">{tr("Agree and go on", "রাজি, এগিয়ে চলুন")}</button>
      </form>
      <form action={signOut.bind(null, next.startsWith("/student") ? "student" : "client")} className="mt-6">
        <button className="link">{tr("I do not agree, log me out", "রাজি নই, বেরিয়ে যান")}</button>
      </form>
    </main>
  );
}
