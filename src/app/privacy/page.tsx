import { LegalPage } from "@/components/LegalPage";
import { PRIVACY } from "@/lib/legal";

export const metadata = { title: "Privacy policy | BlackWatch Technologies" };

export default function Page() {
  return <LegalPage doc={PRIVACY} />;
}
