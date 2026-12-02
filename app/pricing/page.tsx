import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { plans } from "@/lib/plans";

export const metadata = { title: "Pricing" };
export default function Page() {
  return (
    <SiteShell>
      <section className="wrap py-20">
        <span className="tag">Pricing</span>
        <h1 className="display mt-6 text-5xl md:text-7xl">Choose how much you enrich.</h1>
        <p className="mt-6 max-w-2xl text-xl text-muted">One credit fills one contact or writes one AI brief. Paid prices are confirmed by our team.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <article key={p.id} className="card flex flex-col">
              <h2 className="text-2xl font-medium">{p.name}</h2>
              <p className="mt-2 text-muted">{p.blurb}</p>
              <p className="display mt-6 text-4xl">{p.credits.toLocaleString("en-US")}</p>
              <p className="text-sm text-muted">credits each month</p>
              <ul className="my-6 flex-1 space-y-2">{p.features.map((f) => <li key={f}><span className="text-brand">✓</span> {f}</li>)}</ul>
              <Link href={p.linkEnv ? `/contact?topic=${p.id}` : "/signup"} className={p.linkEnv ? "btn-outline" : "btn-primary"}>{p.linkEnv ? "Contact sales" : "Start free trial"}</Link>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
