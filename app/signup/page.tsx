import Link from "next/link";
import { AuthCard, Field, type Search } from "@/components/ui";
import { signUp } from "@/lib/auth-actions";

export const metadata = { title: "Start your free trial" };
export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  return (
    <AuthCard title="Start your free trial" q={q} action={signUp} button="Create account" footer={<>Already registered? <Link className="underline" href="/login">Log in</Link></>}>
      <Field label="Full name" name="full_name" autoComplete="name" />
      <Field label="Business email" name="email" type="email" required defaultValue={q.email} />
      <Field label="Password" name="password" type="password" minLength={8} required autoComplete="new-password" />
      <label className="flex gap-2 text-sm"><input type="checkbox" name="updates" defaultChecked={q.updates === "1"} className="accent-brand" />Send me product news by email.</label>
    </AuthCard>
  );
}
