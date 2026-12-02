import { Submit } from "@/components/Form";
import { Field, Notice, type Search } from "@/components/ui";
import { importSources, remove } from "@/lib/app-actions";
import { requireUser } from "@/lib/supabase";

export const metadata = { title: "Sources" };
export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  const { db } = await requireUser();
  const { data, error } = await db.from("source_records").select("source,reliability").limit(1000);
  if (error) throw new Error(error.message);
  const sources = [...new Map(data.map((r) => [r.source, r.reliability])).entries()];
  return (
    <>
      <h1 className="display mb-6 text-4xl">Sources</h1>
      <Notice q={q} />
      <form action={importSources} className="card grid max-w-xl gap-3">
        <Field label="Source name" name="source" required />
        <Field label="Reliability (1 low, 5 high)" name="reliability" type="number" min={1} max={5} defaultValue={3} required />
        <Field label="CSV: full_name, company_domain, email, phone, observed_at" name="file" type="file" accept=".csv" required />
        <Submit>Load source</Submit>
      </form>
      <ul className="mt-6 grid gap-3">
        {sources.map(([name, rel]) => (
          <li key={name} className="card flex items-center justify-between">
            <span><b>{name}</b> <span className="text-muted">reliability {rel}/5</span></span>
            <form action={remove}><input type="hidden" name="table" value="source_records" /><input type="hidden" name="id" value={name} /><button className="cursor-pointer text-red-700">Delete</button></form>
          </li>
        ))}
        {!sources.length && <li className="text-muted">No sources loaded.</li>}
      </ul>
    </>
  );
}
