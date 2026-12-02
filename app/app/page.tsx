import Link from "next/link";
import { getUsage } from "@/lib/usage";

export const metadata = { title: "Home" };
export default async function Page() {
  const { db, profile, plan, used } = await getUsage();
  const count = async (t: string) => (await db.from(t).select("*", { count: "exact", head: true })).count ?? 0;
  const [accounts, contacts, sources, briefs] = await Promise.all(["accounts", "contacts", "source_records", "ai_briefs"].map(count));
  const stats: [string, number, string][] = [["Accounts", accounts, "/app/accounts"], ["Contacts", contacts, "/app/contacts"], ["Source records", sources, "/app/sources"], ["AI briefs", briefs, "/app/ai"]];
  return (
    <>
      <h1 className="display text-4xl">Welcome{profile.full_name ? `, ${profile.full_name}` : ""}</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([l, n, h]) => <Link key={l} href={h} className="card hover:border-brand"><p className="text-muted">{l}</p><p className="display mt-2 text-4xl">{n}</p></Link>)}
      </div>
      <div className="card mt-4">
        <p>{used} of {plan.credits} credits used this month ({plan.name})</p>
        <progress value={used} max={plan.credits} className="mt-3 w-full accent-brand" />
      </div>
    </>
  );
}
