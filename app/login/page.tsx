import Link from "next/link";
import { AuthCard, Field, type Search } from "@/components/ui";
import { logIn } from "@/lib/auth-actions";
import { configured } from "@/lib/supabase";

export const metadata = { title: "Log in" };
export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  return (
    <AuthCard title="Log in" q={configured() ? q : { error: "Supabase is not configured yet. See .env.example." }} action={logIn} button="Log in"
      footer={<><Link className="underline" href="/forgot-password">Forgot password?</Link> · <Link className="underline" href="/signup">Create an account</Link></>}>
      <Field label="Email" name="email" type="email" required autoComplete="email" />
      <Field label="Password" name="password" type="password" required autoComplete="current-password" />
    </AuthCard>
  );
}
