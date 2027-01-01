import { LegalPage } from "@/components/LegalPage";
import { TERMS } from "@/lib/legal";

export const metadata = { title: "Terms of use | BlackWatch Technologies" };

export default function Page() {
  return <LegalPage doc={TERMS} />;
}
