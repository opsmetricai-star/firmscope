import { Submit } from "@/components/Form";
import { Field, Notice, type Search } from "@/components/ui";
import { addContact, addToList, enrich, importContacts, remove } from "@/lib/app-actions";
import { requireUser } from "@/lib/supabase";

export const metadata = { title: "Contacts" };
export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  const { db } = await requireUser();
  let query = db.from("contacts").select("*").order("created_at", { ascending: false }).limit(200);
  const term = q.q?.replace(/[^\p{L}\p{N} .@-]/gu, "");
  if (term) query = query.or(`full_name.ilike.%${term}%,title.ilike.%${term}%,company_domain.ilike.%${term}%,email.ilike.%${term}%`);
  const [{ data, error }, lists] = await Promise.all([query, db.from("lists").select("id,name").order("name")]);
  if (error) throw new Error(error.message);
  const scored = (v: string, s: number | null) => v ? <>{v}{s != null && <span className="ml-1 rounded bg-mark px-1 text-xs">{s}</span>}</> : <span className="text-muted">Missing</span>;
  return (
    <>
      <h1 className="display mb-6 text-4xl">Contacts</h1>
      <Notice q={q} />
      <div className="grid gap-4 xl:grid-cols-2">
        <form action={addContact} className="card grid gap-3 sm:grid-cols-2">
          <Field label="Full name" name="full_name" required /><Field label="Title" name="title" />
          <Field label="Company domain" name="company_domain" /><Field label="Email" name="email" type="email" />
          <Field label="Phone" name="phone" /><div className="self-end"><Submit>Add contact</Submit></div>
        </form>
        <div className="grid content-start gap-4">
          <form action={importContacts} className="card grid gap-3">
            <Field label="CSV: full_name, title, company_domain, email, phone" name="file" type="file" accept=".csv" required />
            <Submit className="btn-outline">Import CSV</Submit>
          </form>
          <form action={enrich} className="card"><p className="mb-3 text-muted">Fill missing emails and phones from your sources. One credit per contact filled.</p><Submit>Run waterfall enrichment</Submit></form>
        </div>
      </div>
      <form className="my-6 flex gap-2"><input name="q" defaultValue={q.q} placeholder="Search contacts" aria-label="Search contacts" className="field max-w-sm" /><button className="btn-soft">Search</button></form>
      <form id="to-list" action={addToList} className="mb-3 flex gap-2">
        <select name="list_id" aria-label="List" className="field max-w-xs">{lists.data?.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</select>
        <Submit className="btn-soft">Add selected to list</Submit>
      </form>
      <div className="card overflow-x-auto !p-0">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b border-line">{["", "Name", "Title", "Company", "Email", "Phone", ""].map((h, i) => <th key={i} className="p-3">{h}</th>)}</tr></thead>
          <tbody>
            {data.map((c) => (
              <tr key={c.id} className="border-b border-line">
                <td className="p-3"><input type="checkbox" form="to-list" name="contact" value={c.id} aria-label={`Select ${c.full_name}`} /></td>
                <td className="p-3 font-medium">{c.full_name}</td><td className="p-3">{c.title}</td><td className="p-3">{c.company_domain}</td>
                <td className="p-3">{scored(c.email, c.email_score)}</td><td className="p-3">{scored(c.phone, c.phone_score)}</td>
                <td className="p-3"><form action={remove}><input type="hidden" name="table" value="contacts" /><input type="hidden" name="id" value={c.id} /><button className="cursor-pointer text-red-700">Delete</button></form></td>
              </tr>
            ))}
            {!data.length && <tr><td colSpan={7} className="p-6 text-muted">No contacts found.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
