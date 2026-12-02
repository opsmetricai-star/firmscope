import { Submit } from "@/components/Form";
import { Notice, type Search } from "@/components/ui";
import { analyzeNew, createBrief } from "@/lib/app-actions";
import { Brief } from "@/lib/gemini";
import { requireUser } from "@/lib/supabase";

export const metadata = { title: "AI analysis" };
export const maxDuration = 60;
export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  const { db } = await requireUser();
  const [accounts, briefs] = await Promise.all([
    db.from("accounts").select("id,name").order("name").limit(500),
    db.from("ai_briefs").select("id,content,created_at,accounts(name)").order("created_at", { ascending: false }).limit(20),
  ]);
  if (briefs.error) throw new Error(briefs.error.message);
  return (
    <>
      <h1 className="display mb-6 text-4xl">AI analysis</h1>
      <Notice q={q} />
      <form action={createBrief} className="flex max-w-xl flex-wrap gap-2">
        <select name="account_id" required aria-label="Account" className="field flex-1">{accounts.data?.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select>
        <Submit>Analyze account</Submit>
      </form>
      <form action={analyzeNew} className="mt-3"><Submit className="btn-outline">Analyze new accounts (up to 5)</Submit></form>
      <p className="mt-2 text-sm text-muted">Each analysis uses one credit. AI scores and recommendations are estimates: review them before acting.</p>
      <div className="mt-6 grid gap-4">
        {(briefs.data as any[]).map((b) => {
          const c = Brief.safeParse(b.content);
          if (!c.success) return null;
          return (
            <article key={b.id} className="card">
              <h2 className="text-xl font-medium">{b.accounts?.name}</h2>
              {c.data.priority != null && <p className="mt-2 w-fit rounded bg-mark px-2 py-1 text-sm">Priority {c.data.priority} of 100</p>}
              {c.data.decision && <p className="mt-2 font-medium">Decision: {c.data.decision}</p>}
              <p className="mt-2">{c.data.summary}</p>
              {([["Talking points", c.data.talkingPoints], ["Risks and gaps", c.data.risks], ["Next steps", c.data.nextSteps]] as const).map(([h, items]) => (
                <div key={h} className="mt-4"><h3 className="font-medium">{h}</h3><ul className="list-disc pl-5">{items.map((i, n) => <li key={n}>{i}</li>)}</ul></div>
              ))}
            </article>
          );
        })}
        {!briefs.data.length && <p className="text-muted">No analysis yet. Add an account, then run the AI.</p>}
      </div>
    </>
  );
}
