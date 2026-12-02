import Link from "next/link";
import { Brief } from "@/lib/gemini";
import { getUsage } from "@/lib/usage";

export const metadata = { title: "Home" };
export default async function Page() {
  const { db, profile, plan, used } = await getUsage();
  const count = async (t: string) => (await db.from(t).select("*", { count: "exact", head: true })).count ?? 0;
  const [accounts, contacts, sources, briefs] = await Promise.all(["accounts", "contacts", "source_records", "ai_briefs"].map(count));
  const recent = await db.from("ai_briefs").select("id,content,accounts(name)").order("created_at", { ascending: false }).limit(50);
  const queue = ((recent.data ?? []) as any[]).flatMap((b) => {
    const c = Brief.safeParse(b.content);
    return c.success && c.data.priority != null ? [{ id: b.id as string, name: b.accounts?.name as string, priority: c.data.priority, decision: c.data.decision }] : [];
  }).sort((a, b) => b.priority - a.priority).slice(0, 5);
  const stats: [string, number, string][] = [["Accounts", accounts, "/app/accounts"], ["Contacts", contacts, "/app/contacts"], ["Source records", sources, "/app/sources"], ["AI analysis", briefs, "/app/ai"]];
  return (
    <>
      <h1 className="display text-4xl">Welcome{profile.full_name ? `, ${profile.full_name}` : ""}</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([l, n, h]) => <Link key={l} href={h} className="card hover:border-brand"><p className="text-muted">{l}</p><p className="display mt-2 text-4xl">{n}</p></Link>)}
      </div>
      <section className="card mt-4">
        <h2 className="text-xl font-medium">AI priority queue</h2>
        {queue.length ? (
          <ol className="mt-3 divide-y divide-line">{queue.map((a) => <li key={a.id} className="flex gap-4 py-3"><b className="text-brand">{a.priority}</b><span><b>{a.name}</b><br /><span className="text-muted">{a.decision}</span></span></li>)}</ol>
        ) : <p className="mt-2 text-muted">Run <Link href="/app/ai" className="underline">AI analysis</Link> to rank accounts and get recommended actions.</p>}
      </section>
      <div className="card mt-4">
        <p>{used} of {plan.credits} credits used this month ({plan.name})</p>
        <progress value={used} max={plan.credits} className="mt-3 w-full accent-brand" />
      </div>
    </>
  );
}
