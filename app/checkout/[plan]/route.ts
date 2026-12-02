import { NextResponse, type NextRequest } from "next/server";
import { paidPlan, paymentLink } from "@/lib/plans";
import { configured, supabase } from "@/lib/supabase";

export async function GET(request: NextRequest, { params }: { params: Promise<{ plan: string }> }) {
  const plan = paidPlan((await params).plan);
  const to = (path: string) => NextResponse.redirect(new URL(path, request.url));
  if (!plan) return to("/pricing");
  if (!configured()) return to(`/signup?plan=${plan.id}`);
  const db = await supabase();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return to(`/signup?plan=${plan.id}`);
  const { data } = await db.from("profiles").select("plan").eq("id", user.id).single();
  // A second checkout for a paying customer would bill twice.
  if (data?.plan !== "trial") return to("/app/billing");
  return NextResponse.redirect(`${paymentLink(plan)}?client_reference_id=${user.id}`);
}
