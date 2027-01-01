import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LEGAL_VERSION } from "@/lib/legal";

/** The signed-in person, or off to the log-in page. */
export async function requireUser(login: string, here: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(login);
  // Everyone agrees to the current privacy policy and terms before using a portal, also after Google log-in.
  const { data, error } = await supabase.from("legal_consents").select("version").eq("user_id", user.id).eq("version", LEGAL_VERSION).maybeSingle();
  if (!data && !error) redirect(`/agree?next=${encodeURIComponent(here)}`);
  if (error) throw new Error("The consent record could not be read. Has supabase/2027-01-security.sql been run?");
  return { supabase, user };
}

/** Asks the database, not the browser or an environment variable. */
export async function isAdmin(supabase: Awaited<ReturnType<typeof createClient>>): Promise<boolean> {
  const { data } = await supabase.rpc("is_admin");
  return data === true;
}
