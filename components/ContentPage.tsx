import Link from "next/link";
import SiteShell from "./SiteShell";

export default function ContentPage({ tag, title, intro, items }: { tag: string; title: string; intro: string; items: [string, string][] }) {
  return (
    <SiteShell>
      <section className="wrap py-20">
        <span className="tag">{tag}</span>
        <h1 className="display mt-6 max-w-3xl text-5xl md:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-xl text-muted">{intro}</p>
        <ol className="mt-14 border-t border-line">
          {items.map(([h, p], i) => (
            <li key={h} className="flex gap-6 border-b border-line py-8">
              <span className="font-mono text-brand">{String(i + 1).padStart(2, "0")}</span>
              <div><h2 className="text-2xl font-medium">{h}</h2><p className="mt-2 max-w-2xl text-lg text-muted">{p}</p></div>
            </li>
          ))}
        </ol>
        <Link href="/signup" className="btn-primary mt-10">Start free trial ↗</Link>
      </section>
    </SiteShell>
  );
}
