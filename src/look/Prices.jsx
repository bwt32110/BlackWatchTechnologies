"use client";
import { useApp } from "./Providers";
import { Shell } from "./Shell";
import { CallToAction, Counter, PriceNote } from "./Bits";

export function Prices() {
  let { tr } = useApp();
  return (
    <Shell>
      <section className="wrap pb-20 pt-14 md:pb-28 md:pt-20">
        <h1 className="t-hero max-w-[11ch]">{tr("What it costs to start", "শুরু করতে কত লাগে")}</h1>
        <p className="t-lead mb-12 mt-5 max-w-[48ch] text-soft">
          {tr(
            "These are starting prices. After a free demo you get one written price for exactly what you need.",
            "এগুলো শুরুর দাম। ফ্রি ডেমোর পরে ঠিক যা দরকার তার লিখিত দাম পাবেন।",
          )}
        </p>
        <Counter />
      </section>
      <section className="band bg-mist">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <h2 className="t-1 max-w-[11ch]">{tr("How the work goes", "কাজ কীভাবে এগোয়")}</h2>
          <PriceNote />
        </div>
      </section>
      <CallToAction
        title={tr("Not sure what you need?", "কী দরকার বুঝতে পারছেন না?")}
        text={tr("Tell us the problem. If something small will do, we will say so.", "সমস্যাটা বলুন। ছোট কিছুতেই হয়ে গেলে সেটাই বলব।")}
      />
    </Shell>
  );
}
