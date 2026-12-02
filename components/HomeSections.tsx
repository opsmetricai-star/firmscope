import Link from "next/link";

const modules: [string, string, string[]][] = [
  ["Accounts", "A system of record AI can act on", ["Import the account base in bulk", "Search by name, domain or industry", "Feed notes and company data into AI analysis"]],
  ["Contacts", "Reach decision-makers with confidence", ["Import buying committees in bulk", "Score every enriched field automatically", "Segment contacts into campaign lists"]],
  ["Sources", "Data quality that operators control", ["Load licensed data files", "Rate each source for reliability", "Retire a weak source in one step"]],
  ["Lists", "From analysis to execution", ["Group contacts by territory or campaign", "Review list membership at a glance", "Keep contact records intact when lists change"]],
];

const steps: [string, string][] = [
  ["Unify records", "Import accounts and contacts into one governed workspace."],
  ["Rank sources", "Load data files and set the reliability of each source."],
  ["Automate enrichment", "Fill missing contact details with scored matches."],
  ["Decide with AI", "Predict account priority and act on the recommended next move."],
];

const faqs: [string, string][] = [
  ["What does the AI do?", "It analyzes each account, estimates a priority score, identifies risk and recommends the next action. It can process several accounts in one automated run."],
  ["Does Firmscope sell contact data?", "No. The platform organizes, scores and analyzes data that a company supplies and is entitled to use."],
  ["How is the best match chosen?", "By source reliability, recency of the observation and agreement between sources."],
  ["What uses a credit?", "Filling one contact through enrichment, or one AI account analysis."],
  ["What data does the AI read?", "The selected account record, plus the names and titles of its contacts."],
];

function Heading({ tag, first, second }: { tag: string; first: string; second: string }) {
  return (
    <>
      <span className="tag">{tag}</span>
      <h2 className="mt-8 text-4xl leading-tight tracking-tight md:text-6xl">{first}<br /><mark className="highlight">{second}</mark></h2>
    </>
  );
}

export default function HomeSections() {
  return (
    <>
      <section className="border-t border-line bg-white py-24">
        <div className="wrap">
          <Heading tag="The workspace" first="Every account signal." second="One decision layer." />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {modules.map(([name, title, points]) => (
              <article key={name} className="card bg-cream">
                <p className="font-mono text-sm uppercase text-brand">{name}</p>
                <h3 className="display mt-3 text-3xl">{title}</h3>
                <ul className="mt-5 divide-y divide-line border-t border-line">{points.map((p) => <li key={p} className="py-3 text-muted">{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-white">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-mono text-sm uppercase tracking-wider text-emerald-400">AI account analysis</p>
            <h2 className="display mt-5 text-5xl md:text-6xl">AI that decides where revenue teams focus.</h2>
            <p className="mt-6 text-xl leading-relaxed text-neutral-300">Firmscope AI analyzes account records, predicts priority, exposes risk and recommends the next action, cutting research time before every sales motion.</p>
            <Link href="/signup" className="btn-primary mt-8">Sign up</Link>
          </div>
          <div className="space-y-3">
            {["Priority score", "Recommended decision", "Risks and gaps", "Next steps"].map((h, i) => (
              <div key={h} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <p className="font-medium"><span className="mr-3 font-mono text-emerald-400">0{i + 1}</span>{h}</p>
                <p className="mt-3 h-2 w-11/12 rounded bg-white/10" /><p className="mt-2 h-2 w-2/3 rounded bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-24">
        <Heading tag="How it works" first="From raw records" second="to revenue action." />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([h, p], i) => (
            <li key={h} className="border-t-2 border-ink pt-5"><span className="font-mono text-brand">0{i + 1}</span><h3 className="mt-3 text-2xl font-medium">{h}</h3><p className="mt-2 text-muted">{p}</p></li>
          ))}
        </ol>
      </section>

      <section className="border-t border-line bg-white py-24">
        <div className="wrap max-w-3xl">
          <h2 className="display text-5xl">Questions, answered.</h2>
          <div className="mt-10 border-t border-line">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group border-b border-line py-5">
                <summary className="flex cursor-pointer list-none justify-between gap-4 text-xl font-medium">{question}<span className="text-brand group-open:rotate-45">+</span></summary>
                <p className="mt-3 text-lg text-muted">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-24 text-center">
        <h2 className="display mx-auto max-w-3xl text-5xl md:text-7xl">Turn account data into revenue decisions.</h2>
        <div className="mt-10 grid justify-center gap-3 sm:flex">
          <Link href="/signup" className="btn-primary">Sign up</Link>
          <Link href="/login" className="btn-outline">Log in</Link>
        </div>
      </section>
    </>
  );
}
