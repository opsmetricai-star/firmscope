"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { back, configured, supabase } from "./supabase";

const email = z.email();
const password = z.string().min(8).max(72);
const site = () => process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

function guard(path: string) {
  if (!configured()) back(path, "error", "Supabase is not configured yet.");
}

export async function signUp(f: FormData) {
  guard("/signup");
  const e = email.safeParse(text(f, "email")), p = password.safeParse(f.get("password"));
  if (!e.success || !p.success) back("/signup", "error", "Enter a valid email and a password of at least 8 characters.");
  const db = await supabase();
  const { data, error } = await db.auth.signUp({ email: e.data, password: p.data, options: { data: { full_name: text(f, "full_name") }, emailRedirectTo: `${site()}/auth/callback` } });
  if (error) back("/signup", "error", error.message);
  if (f.get("updates")) await db.from("leads").insert({ email: e.data, topic: "updates" });
  if (!data.session) back("/login", "ok", "Check your email to confirm your account.");
  redirect("/app");
}

export async function logIn(f: FormData) {
  guard("/login");
  const db = await supabase();
  const { error } = await db.auth.signInWithPassword({ email: text(f, "email"), password: String(f.get("password") ?? "") });
  if (error) back("/login", "error", error.message);
  redirect("/app");
}

export async function logOut() {
  if (configured()) await (await supabase()).auth.signOut();
  redirect("/login");
}

export async function forgotPassword(f: FormData) {
  guard("/forgot-password");
  const e = email.safeParse(text(f, "email"));
  if (!e.success) back("/forgot-password", "error", "Enter a valid email.");
  const { error } = await (await supabase()).auth.resetPasswordForEmail(e.data, { redirectTo: `${site()}/auth/callback?next=/reset-password` });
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

export async function contactSales(f: FormData) {
  guard("/contact");
  const e = email.safeParse(text(f, "email"));
  if (!e.success) back("/contact", "error", "Enter a valid email.");
  const { error } = await (await supabase()).from("leads").insert({ email: e.data, name: text(f, "name").slice(0, 200), topic: text(f, "topic").slice(0, 50), message: text(f, "message").slice(0, 4000) });
  if (error) back("/contact", "error", "Your message could not be saved. Please try again.");
  back("/contact", "ok", "Thanks. Your message has been received.");
}
