import Link from "next/link";

const modules: [string, string, string[]][] = [
  ["Accounts", "Every company in one record", ["Add by hand or import a CSV", "Search by name, domain or industry", "Keep notes beside the facts"]],
  ["Contacts", "The people behind each account", ["Import contacts in bulk", "See a confidence score on enriched fields", "Select people and save them to lists"]],
  ["Sources", "Your data, rated by you", ["Load as many files as you hold", "Give each source a trust rating", "Remove a source whenever you like"]],
  ["Lists", "Working sets for each campaign", ["Group contacts by territory or play", "Open a list to see who is on it", "Delete lists without losing contacts"]],
];

const steps: [string, string][] = [
  ["Bring your records", "Import accounts and contacts from the files you already have."],
  ["Add your sources", "Upload source files and say how much you trust each one."],
  ["Fill the gaps", "Run enrichment to complete missing emails and phone numbers."],
  ["Brief the team", "Turn an account's records into talking points and next steps."],
];

const faqs: [string, string][] = [
  ["Does Firmscope sell contact data?", "No. It organises and matches data you supply and are entitled to use."],
  ["How is the best match chosen?", "By source reliability, how recent the observation is and how many sources agree."],
  ["What uses a credit?", "Filling a contact through enrichment, or requesting one AI brief."],
  ["What can the AI see?", "The account you choose, plus the names and titles of its contacts."],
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
          <Heading tag="The workspace" first="Less tab hopping." second="More context." />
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
            <p className="font-mono text-sm uppercase tracking-wider text-emerald-400">AI account briefs</p>
            <h2 className="display mt-5 text-5xl md:text-6xl">Walk in knowing the account.</h2>
            <p className="mt-6 text-xl leading-relaxed text-neutral-300">Pick an account and get a structured brief drawn from your own records, with the gaps called out.</p>
            <Link href="/signup" className="btn-primary mt-8">Try it free ↗</Link>
          </div>
          <div className="space-y-3">
            {["Summary", "Talking points", "Risks and gaps", "Next steps"].map((h, i) => (
              <div key={h} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <p className="font-medium"><span className="mr-3 font-mono text-emerald-400">0{i + 1}</span>{h}</p>
                <p className="mt-3 h-2 w-11/12 rounded bg-white/10" /><p className="mt-2 h-2 w-2/3 rounded bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-24">
        <Heading tag="How it works" first="From spreadsheet" second="to next step." />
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
        <h2 className="display mx-auto max-w-3xl text-5xl md:text-7xl">Put your account data to work.</h2>
        <div className="mt-10 grid justify-center gap-3 sm:flex">
          <Link href="/signup" className="btn-primary">Start free trial ↗</Link>
          <Link href="/contact" className="btn-outline">Contact sales</Link>
        </div>
      </section>
    </>
  );
}
