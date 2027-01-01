import { LegalText } from "@/look/Legal";
import { TERMS } from "@/lib/legal";

export const metadata = { title: TERMS.title.en };

export default function Page() {
  return <LegalText doc={TERMS} />;
}
