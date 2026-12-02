import { NextResponse, type NextRequest } from "next/server";
import { configured, supabase } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  // Only two destinations are allowed, so the link cannot be used as an open redirect.
  const next = request.nextUrl.searchParams.get("next") === "/reset-password" ? "/reset-password" : "/app";
  if (code && configured()) {
    const { error } = await (await supabase()).auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, request.url));
  }
  return NextResponse.redirect(new URL("/login?error=That+link+is+invalid+or+expired.", request.url));
}
