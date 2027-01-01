import { AuthForm } from "@/look/AuthForm";

export const metadata = { title: "Forgot your password?" };

export default function Page() {
  return <AuthForm who="student" mode="forgot" />;
}
