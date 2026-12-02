import { Submit } from "@/components/Form";
import { Field, Notice, type Search } from "@/components/ui";
import { addAccount, importAccounts, remove } from "@/lib/app-actions";
import { requireUser } from "@/lib/supabase";

export const metadata = { title: "Accounts" };
export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  const { db } = await requireUser();
  let query = db.from("accounts").select("*").order("created_at", { ascending: false }).limit(200);
  const term = q.q?.replace(/[^\p{L}\p{N} .-]/gu, "");
  if (term) query = query.or(`name.ilike.%${term}%,domain.ilike.%${term}%,industry.ilike.%${term}%`);
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (
    <>
      <h1 className="display mb-6 text-4xl">Accounts</h1>
      <Notice q={q} />
      <div className="grid gap-4 xl:grid-cols-2">
        <form action={addAccount} className="card grid gap-3 sm:grid-cols-2">
          <Field label="Name" name="name" required /><Field label="Domain" name="domain" />
          <Field label="Industry" name="industry" /><Field label="Employees" name="employees" type="number" min={0} />
          <label className="text-sm font-medium sm:col-span-2">Notes<textarea name="notes" className="field mt-1" /></label>
          <Submit>Add account</Submit>
        </form>
        <form action={importAccounts} className="card grid content-start gap-3">
          <Field label="CSV: name, domain, industry, employees, notes" name="file" type="file" accept=".csv" required />
          <Submit className="btn-outline">Import CSV</Submit>
        </form>
      </div>
      <form className="my-6 flex gap-2"><input name="q" defaultValue={q.q} placeholder="Search accounts" aria-label="Search accounts" className="field max-w-sm" /><button className="btn-soft">Search</button></form>
      <div className="card overflow-x-auto !p-0">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b border-line">{["Name", "Domain", "Industry", "Employees", ""].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
          <tbody>
            {data.map((a) => (
              <tr key={a.id} className="border-b border-line">
                <td className="p-3 font-medium">{a.name}</td><td className="p-3">{a.domain}</td><td className="p-3">{a.industry}</td><td className="p-3">{a.employees}</td>
                <td className="p-3"><form action={remove}><input type="hidden" name="table" value="accounts" /><input type="hidden" name="id" value={a.id} /><button className="cursor-pointer text-red-700">Delete</button></form></td>
              </tr>
            ))}
            {!data.length && <tr><td colSpan={5} className="p-6 text-muted">No accounts found.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
