import Link from "next/link";
import Header from "./Header";
import Logo from "./Logo";

const cols: [string, [string, string][]][] = [
  ["Platform", [["Platform", "/product"], ["Solutions", "/solutions"], ["Data", "/data"], ["Pricing", "/pricing"]]],
  ["Company", [["Resources", "/resources"], ["Sign up", "/signup"], ["Log in", "/login"]]],
  ["Legal", [["Privacy Policy", "/privacy"], ["Terms of Use", "/terms"]]],
];

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <footer className="bg-ink text-white">
        <div className="wrap grid gap-10 py-16 md:grid-cols-4">
          <Logo onDark />
          {cols.map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 font-mono text-sm uppercase text-neutral-400">{title}</h3>
              <ul className="space-y-3">{links.map(([l, h]) => <li key={h}><Link href={h} className="hover:text-emerald-400">{l}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <p className="wrap border-t border-white/10 py-6 text-sm text-neutral-400">Copyright {new Date().getFullYear()} Firmscope</p>
      </footer>
    </>
  );
}
