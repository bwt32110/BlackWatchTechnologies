import { Contact } from "@/look/Contact";
import { findService } from "@/look/services";

export const metadata = { title: "Book a free demo" };

export default async function Page({ searchParams }: { searchParams: Promise<{ need?: string | string[] }> }) {
  const need = String((await searchParams).need ?? "");
  return <Contact need={findService(need) ? need : undefined} />;
}
