import SiteShell from "@/components/SiteShell";
import { Submit } from "@/components/Form";
import { Field, Notice, type Search } from "@/components/ui";
import { contactSales } from "@/lib/auth-actions";

export const metadata = { title: "Contact sales" };
export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  return (
    <SiteShell>
      <section className="wrap max-w-2xl py-20">
        <h1 className="display mb-8 text-5xl">Talk to our team.</h1>
        <Notice q={q} />
        <form action={contactSales} className="card grid gap-4">
          <input type="hidden" name="topic" value={q.topic ?? "sales"} />
          <Field label="Name" name="name" />
          <Field label="Business email" name="email" type="email" required />
          <label className="text-sm font-medium">Message<textarea name="message" rows={5} maxLength={4000} className="field mt-1" /></label>
          <Submit>Send message</Submit>
        </form>
      </section>
    </SiteShell>
  );
}
