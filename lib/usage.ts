import { plans } from "./plans";
import { requireUser } from "./supabase";

export async function getUsage() {
  const { db, user } = await requireUser();
  const month = `${new Date().toISOString().slice(0, 7)}-01`;
  const [profile, usage] = await Promise.all([
    db.from("profiles").select("*").eq("id", user.id).single(),
    db.from("usage").select("used").eq("period", month).maybeSingle(),
  ]);
  if (profile.error) throw new Error(profile.error.message);
  const plan = plans.find((p) => p.id === profile.data.plan) ?? plans[0];
  return { db, user, profile: profile.data, plan, used: (usage.data?.used as number) ?? 0 };
}
