import { NextResponse, type NextRequest } from "next/server";
import { configured, supabase } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  // Only known destinations are allowed, so the link cannot be used as an open redirect.
  const wanted = request.nextUrl.searchParams.get("next") ?? "";
  const next = /^\/(app|reset-password|checkout\/(starter|plus|pro))$/.test(wanted) ? wanted : "/app";
  if (code && configured()) {
    const { error } = await (await supabase()).auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, request.url));
  }
  return NextResponse.redirect(new URL("/login?error=This+link+could+not+sign+you+in.+If+your+email+is+confirmed,+log+in+below.", request.url));
}
