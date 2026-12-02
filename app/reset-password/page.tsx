import { AuthCard, Field, type Search } from "@/components/ui";
import { resetPassword } from "@/lib/auth-actions";

export const metadata = { title: "Set a new password" };
export default async function Page({ searchParams }: { searchParams: Search }) {
  return (
    <AuthCard title="Set a new password" q={await searchParams} action={resetPassword} button="Save password">
      <Field label="New password" name="password" type="password" minLength={8} required autoComplete="new-password" />
    </AuthCard>
  );
}
