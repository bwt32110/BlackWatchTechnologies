import { AuthForm } from "@/look/AuthForm";

export const metadata = { title: "Student log in" };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  return <AuthForm who="student" mode="login" next={typeof next === "string" ? next : undefined} problem={!!error} />;
}
