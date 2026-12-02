import Link from "next/link";
import Logo from "./Logo";
import { Submit } from "./Form";

export type Search = Promise<Record<string, string | undefined>>;

export function Notice({ q }: { q: Record<string, string | undefined> }) {
  if (q.error) return <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-red-800">{q.error}</p>;
  if (q.ok) return <p role="status" className="mb-4 rounded-xl bg-mark p-3">{q.ok}</p>;
  return null;
}

export function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return <label className="block text-sm font-medium">{label}<input className="field mt-1" {...props} /></label>;
}

export function AuthCard({ title, q, action, button, children, footer }: { title: string; q: Record<string, string | undefined>; action: (f: FormData) => Promise<void>; button: string; children: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <main className="grid min-h-screen place-items-center p-6">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 flex justify-center"><Logo /></Link>
        <div className="card">
          <h1 className="display mb-6 text-4xl">{title}</h1>
          <Notice q={q} />
          <form action={action} className="grid gap-4">{children}<Submit>{button}</Submit></form>
          <div className="mt-5 text-sm text-muted">{footer}</div>
        </div>
      </div>
    </main>
  );
}
