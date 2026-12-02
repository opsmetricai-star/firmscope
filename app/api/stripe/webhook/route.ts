import { createClient } from "@supabase/supabase-js";
import { plans } from "@/lib/plans";
import { verifyStripeSignature } from "@/lib/stripe";

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET, key = process.env.SUPABASE_SERVICE_ROLE_KEY, url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!secret || !key || !url) return new Response("Webhook is not configured", { status: 503 });
  const body = await request.text();
  if (!verifyStripeSignature(body, request.headers.get("stripe-signature") ?? "", secret)) return new Response("Bad signature", { status: 400 });

  const event = JSON.parse(body);
  const object = event.data.object;
  const db = createClient(url, key, { auth: { persistSession: false } });
  let result: { error: unknown } | undefined;

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const plan = plans.find((p) => p.price > 0 && p.price * 100 === object.amount_subtotal);
    if (object.payment_status === "paid" && object.mode === "subscription" && object.currency === "usd" && plan && object.client_reference_id) {
      result = await db.from("profiles").update({ plan: plan.id, stripe_subscription_id: object.subscription }).eq("id", object.client_reference_id);
    } else console.warn("Checkout not applied", event.id);
  } else if (event.type === "customer.subscription.deleted") {
    result = await db.from("profiles").update({ plan: "trial", stripe_subscription_id: null }).eq("stripe_subscription_id", object.id);
  }

  // A non-2xx reply makes Stripe retry.
  if (result?.error) {
    console.error("Webhook database update failed", event.id, result.error);
    return new Response("Update failed", { status: 500 });
  }
  return Response.json({ received: true });
}
