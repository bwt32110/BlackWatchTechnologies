import { LegalText } from "@/look/Legal";
import { PRIVACY } from "@/lib/legal";

export const metadata = { title: PRIVACY.title.en };

export default function Page() {
  return <LegalText doc={PRIVACY} />;
}
