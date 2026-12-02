"use server";
import { redirect } from "next/navigation";
import { paidPlan } from "./plans";
import { siteUrl } from "./site";
import { z } from "zod";
import { back, configured, supabase } from "./supabase";

const email = z.email();
const password = z.string().min(8).max(72);
const destination = (f: FormData) => { const plan = paidPlan(f.get("plan")); return plan ? `/checkout/${plan.id}` : "/app"; };
const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

function guard(path: string) {
  if (!configured()) back(path, "error", "Account access is temporarily unavailable. Please try again shortly.");
}

export async function signUp(f: FormData) {
  guard("/signup");
  const e = email.safeParse(text(f, "email")), p = password.safeParse(f.get("password"));
  if (!e.success || !p.success) back("/signup", "error", "Enter a valid email and a password of at least 8 characters.");
  const db = await supabase();
  const { data, error } = await db.auth.signUp({ email: e.data, password: p.data, options: { data: { full_name: text(f, "full_name") }, emailRedirectTo: `${await siteUrl()}/auth/callback?next=${destination(f)}` } });
  if (error) back("/signup", "error", error.message);
  if (f.get("updates")) await db.from("leads").insert({ email: e.data, topic: "updates" });
  if (!data.session) back(`/login?plan=${paidPlan(f.get("plan"))?.id ?? ""}`, "ok", "Check your email to confirm your account.");
  redirect(destination(f));
}

export async function logIn(f: FormData) {
  guard("/login");
  const db = await supabase();
  const { error } = await db.auth.signInWithPassword({ email: text(f, "email"), password: String(f.get("password") ?? "") });
  if (error) back("/login", "error", error.message);
  redirect(destination(f));
}

export async function logOut() {
  if (configured()) await (await supabase()).auth.signOut();
  redirect("/login");
}

export async function forgotPassword(f: FormData) {
  guard("/forgot-password");
  const e = email.safeParse(text(f, "email"));
  if (!e.success) back("/forgot-password", "error", "Enter a valid email.");
  const { error } = await (await supabase()).auth.resetPasswordForEmail(e.data, { redirectTo: `${await siteUrl()}/auth/callback?next=/reset-password` });
  if (error) back("/forgot-password", "error", error.message);
  back("/forgot-password", "ok", "If that address has an account, a reset link is on its way.");
}

export async function resetPassword(f: FormData) {
  guard("/reset-password");
  const p = password.safeParse(f.get("password"));
  if (!p.success) back("/reset-password", "error", "Use at least 8 characters.");
  const { error } = await (await supabase()).auth.updateUser({ password: p.data });
  if (error) back("/reset-password", "error", error.message);
  redirect("/app");
}

