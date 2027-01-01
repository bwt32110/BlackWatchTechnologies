import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { text } from "@/lib/safe";
import { Logo, Reg } from "@/components/Brand";

export const dynamic = "force-dynamic";

type VerifyResult = {
  student_name: string;
  track_title: string;
  duration_weeks: number;
  certificate_code: string;
  lor_code: string;
  issued_at: string;
  status: string;
};

export default async function VerifyCredentialPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const code = text(decodeURIComponent((await params).code), 40).toUpperCase();
  const supabase = await createClient();

  const { data } = await supabase.rpc("verify_credential", { code });
  const record = (Array.isArray(data) ? data[0] : data) as VerifyResult | undefined;

  return (
    <main className="mx-auto flex min-h-screen max-w-[680px] flex-col justify-center px-5 py-16">
      <div className="mb-8 flex items-center justify-between">
        <Logo small />
        <Reg />
      </div>

      {record ? (
        <div className="card border border-ok/40 bg-surface p-8" style={{ boxShadow: "var(--shadow)" }}>
          <span className="rounded-full bg-ok-soft px-3 py-1 text-xs font-extrabold text-ok">
            VERIFIED CREDENTIAL ✓
          </span>
          <h1 className="h-display mt-4 text-2xl text-fg">{record.student_name}</h1>
          <p className="mt-1 text-sm text-muted">
            Completed <b>{record.duration_weeks}-week</b> MSME-registered internship in{" "}
            <b className="text-primary">{record.track_title}</b>
          </p>

          <div className="mt-6 space-y-2 rounded-2xl bg-surface2 p-4 text-xs">
            <div className="flex justify-between">
              <span className="text-muted">Certificate ID</span>
              <span className="font-bold text-fg">{record.certificate_code}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">LOR ID</span>
              <span className="font-bold text-fg">{record.lor_code}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Issued On</span>
              <span className="font-bold text-fg">
                {new Date(record.issued_at).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Issuing Entity</span>
              <span className="font-bold text-fg">BlackWatch Technologies (UDYAM-WB-02-0058922)</span>
            </div>
          </div>

          <div className="mt-6">
            <Link href="/" className="btn btn-primary !px-5 !py-2.5 !text-xs">
              ← Back to BlackWatch Technologies
            </Link>
          </div>
        </div>
      ) : (
        <div className="card border border-crit/30 bg-surface p-8 text-center">
          <span className="rounded-full bg-crit-soft px-3 py-1 text-xs font-extrabold text-crit">
            CREDENTIAL NOT FOUND
          </span>
          <h1 className="h-display mt-4 text-xl text-fg">No verified record for &quot;{code}&quot;</h1>
          <p className="mt-2 text-sm text-muted">
            Please check the Certificate or LOR ID and try again.
          </p>
          <Link href="/" className="btn btn-ink mt-6 inline-flex !px-5 !py-2.5 !text-xs">
            ← Back to Home
          </Link>
        </div>
      )}
    </main>
  );
}
