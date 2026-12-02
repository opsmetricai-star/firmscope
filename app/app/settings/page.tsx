import Link from "next/link";
import { Submit } from "@/components/Form";
import { Field, Notice, type Search } from "@/components/ui";
import { saveProfile } from "@/lib/app-actions";
import { getUsage } from "@/lib/usage";

export const metadata = { title: "Settings" };
export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  const { profile, user } = await getUsage();
  return (
    <>
      <h1 className="display mb-6 text-4xl">Settings</h1>
      <Notice q={q} />
      <form action={saveProfile} className="card grid max-w-xl gap-3">
        <Field label="Email" value={user.email} disabled readOnly />
        <Field label="Full name" name="full_name" defaultValue={profile.full_name} />
        <Field label="Company" name="company" defaultValue={profile.company} />
        <Submit>Save</Submit>
      </form>
      <p className="mt-4"><Link href="/reset-password" className="underline">Change password</Link></p>
    </>
  );
}
