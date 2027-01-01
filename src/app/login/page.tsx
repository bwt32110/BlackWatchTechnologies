import { AuthForm } from "@/look/AuthForm";

export const metadata = { title: "Client log in" };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  return <AuthForm who="client" mode="login" next={typeof next === "string" ? next : undefined} problem={!!error} />;
}
