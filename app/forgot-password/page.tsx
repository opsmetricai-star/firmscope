import { AuthCard, Field, type Search } from "@/components/ui";
import { forgotPassword } from "@/lib/auth-actions";

export const metadata = { title: "Recover password" };
export default async function Page({ searchParams }: { searchParams: Search }) {
  return (
    <AuthCard title="Recover password" q={await searchParams} action={forgotPassword} button="Send reset link">
      <Field label="Email" name="email" type="email" required />
    </AuthCard>
  );
}
