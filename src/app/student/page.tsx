import { createClient } from "@/lib/supabase/server";
import { StudentLanding } from "@/components/StudentLanding";

export const dynamic = "force-dynamic";

export default async function StudentPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return <StudentLanding signedIn={Boolean(user)} />;
}
