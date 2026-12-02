import Link from "next/link";
import { AuthCard, Field, type Search } from "@/components/ui";
import { logIn } from "@/lib/auth-actions";
import { configured } from "@/lib/supabase";

export const metadata = { title: "Log in" };
export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  return (
    <AuthCard title="Log in" q={configured() ? q : { error: "Account access is temporarily unavailable. Please try again shortly." }} action={logIn} button="Log in"
      footer={<><Link className="underline" href="/forgot-password">Forgot password?</Link> | <Link className="underline" href={`/signup?plan=${q.plan ?? ""}`}>Create account</Link></>}>
      <input type="hidden" name="plan" value={q.plan ?? ""} />
      <Field label="Email" name="email" type="email" required autoComplete="email" />
      <Field label="Password" name="password" type="password" required autoComplete="current-password" />
    </AuthCard>
  );
}
