import { createClient } from "@/lib/supabase/server";
import { text } from "@/lib/safe";
import { Verify } from "@/look/Verify";

export const metadata = { title: "Check a certificate", robots: { index: false } };

const decoded = (s: string) => { try { return decodeURIComponent(s); } catch { return s; } };

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const code = text(decoded((await params).code), 40).toUpperCase();
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("verify_credential", { code });
  // A broken connection must not look like a false certificate.
  if (error) throw new Error("The certificate could not be looked up.");
  const found = Array.isArray(data) ? data[0] : data;
  return <Verify key={code} code={code} found={found ?? null} />;
}
