import { Submit } from "@/components/Form";
import { Notice, type Search } from "@/components/ui";
import { createList, remove } from "@/lib/app-actions";
import { requireUser } from "@/lib/supabase";

export const metadata = { title: "Lists" };
export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  const { db } = await requireUser();
  const { data, error } = await db.from("lists").select("id,name,list_members(contacts(id,full_name,email))").order("created_at");
  if (error) throw new Error(error.message);
  return (
    <>
      <h1 className="display mb-6 text-4xl">Lists</h1>
      <Notice q={q} />
      <form action={createList} className="flex max-w-xl gap-2"><input name="name" required placeholder="New list name" aria-label="New list name" className="field" /><Submit>Create</Submit></form>
      <div className="mt-6 grid gap-4">
        {(data as any[]).map((l) => (
          <details key={l.id} className="card">
            <summary className="cursor-pointer font-medium">{l.name} ({l.list_members.length})</summary>
            <ul className="mt-3 space-y-1">{l.list_members.map((m: any) => <li key={m.contacts.id}>{m.contacts.full_name} <span className="text-muted">{m.contacts.email}</span></li>)}</ul>
            <form action={remove} className="mt-4"><input type="hidden" name="table" value="lists" /><input type="hidden" name="id" value={l.id} /><button className="cursor-pointer text-red-700">Delete list</button></form>
          </details>
        ))}
        {!data.length && <p className="text-muted">No lists yet.</p>}
      </div>
    </>
  );
}
