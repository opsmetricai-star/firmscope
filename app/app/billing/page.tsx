import { plans } from "@/lib/plans";
import { getUsage } from "@/lib/usage";

export const metadata = { title: "Billing" };
export default async function Page() {
  const { plan, used, user } = await getUsage();
  return (
    <>
      <h1 className="display mb-2 text-4xl">Billing</h1>
      <p className="mb-6">Current plan: <b>{plan.name}</b>. {used} of {plan.credits} credits used this month.</p>
      <div className="grid gap-4 lg:grid-cols-3">
        {plans.filter((p) => p.linkEnv).map((p) => {
          const link = process.env[p.linkEnv!];
          return (
            <div key={p.id} className="card">
              <h2 className="text-xl font-medium">{p.name}</h2>
              <p className="my-3 text-muted">{p.credits.toLocaleString("en-US")} credits each month</p>
              {p.id === plan.id ? <p className="text-brand">Your plan</p>
                : link ? <a href={link} className="btn-primary" rel="noreferrer">Upgrade</a>
                : <a href={`/contact?topic=${p.id}`} className="btn-outline">Contact sales</a>}
            </div>
          );
        })}
      </div>
      <p className="mt-6 text-sm text-muted">Pay using {user.email}. Your plan changes after we verify the payment, not when checkout redirects back.</p>
    </>
  );
}
