import { plans, paymentLink } from "@/lib/plans";
import { getUsage } from "@/lib/usage";

export const metadata = { title: "Billing" };
export default async function Page() {
  const { plan, used, user } = await getUsage();
  return (
    <>
      <h1 className="display mb-2 text-4xl">Billing</h1>
      <p className="mb-6">Current plan: <b>{plan.name}</b>. {used} of {plan.credits} credits used this month.</p>
      <div className="grid gap-4 lg:grid-cols-3">
        {plans.filter((p) => p.price > 0).map((p) => {
          const checkout = `${paymentLink(p)}?client_reference_id=${user.id}`;
          return (
            <div key={p.id} className="card">
              <h2 className="text-xl font-medium">{p.name}</h2>
              <p className="display mt-3 text-4xl">${p.price}<span className="font-sans text-base text-muted"> / month</span></p>
              <p className="my-3 text-muted">{p.credits.toLocaleString("en-US")} credits each month</p>
              {p.id === plan.id ? <p className="text-brand">Your plan</p>
                : plan.id === "trial" ? <a href={checkout} className="btn-primary" rel="noreferrer">Upgrade</a>
                : <p className="text-muted">One active subscription per workspace</p>}
            </div>
          );
        })}
      </div>
      <p className="mt-6 text-sm text-muted">Your plan changes once Stripe confirms the payment to us, not when checkout redirects back.</p>
    </>
  );
}
