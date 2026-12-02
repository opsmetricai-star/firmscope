import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const toLogin = () => NextResponse.redirect(new URL("/login", request.url));
  if (!url || !key) return toLogin();
  let response = NextResponse.next({ request });
  const db = createServerClient(url, key, {
    global: { fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(15_000) }) },
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach((c) => request.cookies.set(c.name, c.value));
        response = NextResponse.next({ request });
        list.forEach((c) => response.cookies.set(c.name, c.value, c.options));
      },
    },
  });
  const { data: { user } } = await db.auth.getUser();
  return user ? response : toLogin();
}

export const config = { matcher: ["/app/:path*"] };
