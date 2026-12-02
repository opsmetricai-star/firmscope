import Link from "next/link";
import Logo from "@/components/Logo";
import { logOut } from "@/lib/auth-actions";
import { requireUser } from "@/lib/supabase";

const nav = [["Home", ""], ["Accounts", "/accounts"], ["Contacts", "/contacts"], ["Sources", "/sources"], ["Lists", "/lists"], ["AI analysis", "/ai"], ["Billing", "/billing"], ["Settings", "/settings"]];

export const dynamic = "force-dynamic";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const { user } = await requireUser();
  return (
    <div className="min-h-screen md:flex">
      <aside className="border-line bg-white p-4 md:w-60 md:shrink-0 md:border-r">
        <Link href="/app"><Logo /></Link>
        <nav className="mt-4 flex gap-1 overflow-x-auto md:flex-col">
          {nav.map(([l, h]) => <Link key={l} href={`/app${h}`} className="whitespace-nowrap rounded-lg px-3 py-2 hover:bg-mark">{l}</Link>)}
        </nav>
        <form action={logOut} className="mt-4 border-t border-line pt-4">
          <p className="truncate text-sm text-muted">{user.email}</p>
          <button className="mt-1 cursor-pointer text-sm underline">Log out</button>
        </form>
      </aside>
      <main className="min-w-0 flex-1 p-5 md:p-10">{children}</main>
    </div>
  );
}
