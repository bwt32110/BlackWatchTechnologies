"use client";

import { AuthShell, FormError } from "@/components/AuthShell";
import { AgreeBox } from "@/components/LegalPage";
import { useApp } from "@/components/Providers";
import { acceptLegal } from "@/app/actions/legal";
import { signOut } from "@/app/actions/auth";

export function AgreeView({ next, problem }: { next: string; problem: "" | "missing" | "failed" }) {
  const { lang } = useApp();
  const bn = lang === "bn";
  return (
    <AuthShell
      title={bn ? "শুরু করার আগে" : "Before you start"}
      subtitle={bn ? "আপনার তথ্য কীভাবে রাখি তা পড়ে নিন। রাজি হলে তবেই আপনার পাতা খুলবে।" : "Please read how we handle your data. Your page opens once you agree."}
      footer={<form action={signOut}><button className="font-bold text-primary hover:underline">{bn ? "রাজি নই, বেরিয়ে যান" : "I do not agree, log me out"}</button></form>}
    >
      <form action={acceptLegal} className="space-y-5">
        <input type="hidden" name="next" value={next} />
        <AgreeBox />
        {problem && <FormError>{problem === "missing" ? (bn ? "এগোতে হলে টিক দিন।" : "Tick the box to go on.") : (bn ? "জমা হয়নি। আবার চেষ্টা করুন।" : "That did not save. Try again.")}</FormError>}
        <button type="submit" className="btn btn-primary w-full !py-3">{bn ? "রাজি, এগিয়ে চলুন" : "Agree and go on"}</button>
      </form>
    </AuthShell>
  );
}
