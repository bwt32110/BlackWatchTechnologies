import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AuthForm } from "@/look/AuthForm";

export const metadata = { title: "Pick a new password" };

export default async function Page() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/reset-password");
  return <AuthForm who={user.user_metadata?.role === "student" ? "student" : "client"} mode="reset" />;
}
