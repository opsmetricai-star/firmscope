import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { NetworkArt, ProductMock } from "@/components/Art";
import HomeSections from "@/components/HomeSections";

const waterfall: [string, string][] = [
  ["Every source, searched in one pass", "Cut manual research cost. Firmscope checks all loaded sources at once for each missing email address or phone number."],
  ["The strongest match wins", "Reduce outreach risk. Every candidate is scored on source reliability, recency and agreement between sources."],
  ["Spend tied to results", "Control cost with no source ordering to maintain. Enrichment uses a credit only when a contact is filled."],
];

export default function Home() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute left-0 top-0 h-44 w-72 bg-[repeating-linear-gradient(55deg,transparent_0_12px,#d9d6ce_12px_13px)] [mask-image:linear-gradient(135deg,black,transparent_75%)]" />
        <div className="wrap relative py-24 text-center">
          <h1 className="display mx-auto max-w-4xl text-[clamp(3.75rem,17vw,7rem)] !leading-[0.98] !tracking-[-0.035em]">The AI engine for B2B revenue teams</h1>
          <p className="mx-auto mt-8 max-w-md text-xl text-muted">Firmscope AI analyzes accounts, predicts priority, decides the next action and automates the research behind it.</p>
          <form action="/signup" className="mx-auto mt-10 max-w-xl">
            <div className="flex gap-3 rounded-2xl border border-neutral-300 bg-neutral-100/70 p-3">
              <input name="email" type="email" required placeholder="Business email" aria-label="Business email" className="field min-w-0" />
              <button className="btn-primary shrink-0 !px-6">Sign up</button>
            </div>
            <label className="mt-4 flex gap-2 text-left text-sm text-slate-800">
              <input type="checkbox" name="updates" value="1" className="mt-0.5 size-5 shrink-0 accent-brand" />
              Send our team Firmscope product news and offers by email.
            </label>
            <p className="mt-5 text-sm text-neutral-500">By signing up, your organization accepts the Firmscope <Link className="underline" href="/privacy">Privacy Policy</Link> and <Link className="underline" href="/terms">Terms of Use</Link>.</p>
          </form>
        </div>
      </section>

      <section className="wrap py-16">
        <span className="tag">The AI core</span>
        <h2 className="display mt-12 text-[2.75rem] md:text-6xl">One data layer.<br />AI at the core.<br />Faster revenue<br />decisions.</h2>
        <p className="mt-8 max-w-xl text-xl leading-relaxed text-muted">Concentrate selling capacity on the accounts that matter. Firmscope AI reads each account record, scores its priority, surfaces risk and recommends the next move.</p>
        <div className="mt-10 grid gap-3 sm:flex">
          <Link href="/signup" className="btn-primary">Sign up</Link>
          <Link href="/login" className="btn-outline">Log in</Link>
        </div>
        <ProductMock />
      </section>

      <section className="overflow-hidden bg-ink px-2 py-28"><NetworkArt /></section>

      <section className="wrap py-24">
        <span className="tag">Waterfall enrichment</span>
        <h2 className="mt-8 text-4xl leading-tight tracking-tight md:text-6xl">Many sources.<br /><mark className="highlight">One best match.</mark></h2>
        <ol className="mt-10 border-t border-line">
          {waterfall.map(([h, p], i) => (
            <li key={h} className="flex gap-5 border-b border-line py-7">
              <span className="font-mono text-brand">0{i + 1}</span>
              <div><h3 className="text-2xl font-medium">{h}</h3><p className="mt-2 text-lg leading-relaxed text-muted">{p}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <HomeSections />
    </SiteShell>
  );
}
