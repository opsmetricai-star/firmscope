import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { NetworkArt, OneMark, ProductMock } from "@/components/Art";
import HomeSections from "@/components/HomeSections";

const waterfall: [string, string][] = [
  ["Every source you load, searched together", "If an email or phone number is missing, we check all of the sources in your workspace in a single pass."],
  ["The strongest match, not just the first", "Each candidate is scored on how recent it is, how much you trust its source and how many sources agree."],
  ["Nothing extra to wire up", "There is no source ordering to maintain. A credit is spent only when a record is actually filled."],
];

export default function Home() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute left-0 top-0 h-44 w-72 bg-[repeating-linear-gradient(55deg,transparent_0_12px,#d9d6ce_12px_13px)] [mask-image:linear-gradient(135deg,black,transparent_75%)]" />
        <div className="wrap relative py-24 text-center">
          <h1 className="display mx-auto max-w-4xl text-[clamp(3.75rem,17vw,7rem)] !leading-[0.98] !tracking-[-0.035em]">The AI platform for go-to-market teams</h1>
          <p className="mx-auto mt-8 max-w-md text-xl text-muted">Grounded in your own B2B data, so each signal has a route to pipeline.</p>
          <form action="/signup" className="mx-auto mt-10 max-w-xl">
            <div className="flex gap-3 rounded-2xl border border-neutral-300 bg-neutral-100/70 p-3">
              <input name="email" type="email" required placeholder="Business email" aria-label="Business email" className="field min-w-0" />
              <button className="btn-primary shrink-0 !px-6">Free trial</button>
            </div>
            <label className="mt-4 flex gap-2 text-left text-sm text-slate-800">
              <input type="checkbox" name="updates" value="1" className="mt-0.5 size-5 shrink-0 accent-brand" />
              Yes, send me Firmscope product news, event invitations and offers by email.
            </label>
            <p className="mt-5 text-sm text-neutral-500">Continuing means you accept the Firmscope <Link className="underline" href="/privacy">Privacy Policy</Link> and <Link className="underline" href="/terms">Terms of Use</Link>. Opt out whenever you like.</p>
          </form>
        </div>
      </section>

      <section className="wrap py-16">
        <p className="flex items-center gap-3 text-4xl"><OneMark /><span className="rounded bg-brand px-2 py-1 font-mono text-sm text-white">NEW</span></p>
        <h2 className="display mt-12 text-[2.75rem] md:text-6xl">One context.<br />Agents built on it.<br />A workspace<br />for each team.</h2>
        <p className="mt-8 max-w-xl text-xl leading-relaxed text-muted">What your company knows about an account lives together, AI can draw on it, and nobody keeps a private spreadsheet.</p>
        <div className="mt-10 grid gap-3 sm:flex">
          <Link href="/signup" className="btn-primary">Start free trial ↗</Link>
          <Link href="/product" className="btn-outline">Explore Firmscope One ↗</Link>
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
