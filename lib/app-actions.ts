"use server";
import { z } from "zod";
import { parseCsv } from "./csv";
import { generateBrief } from "./gemini";
import { back, requireUser } from "./supabase";
import { bestMatch, type Candidate } from "./waterfall";

const text = (f: FormData, k: string, max = 300) => String(f.get(k) ?? "").trim().slice(0, max);
const domain = (v: string) => v.toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0];

async function readCsv(f: FormData, path: string) {
  const file = f.get("file");
  if (!(file instanceof File) || !file.size) back(path, "error", "Choose a CSV file.");
  if (file.size > 900_000) back(path, "error", "File is larger than 900 KB.");
  const rows = parseCsv(await file.text());
  if (!rows.length) back(path, "error", "No data rows found.");
  if (rows.length > 2000) back(path, "error", "Import at most 2,000 rows at a time.");
  return rows;
}

const accountRow = (r: Record<string, string>) => {
  const n = Number.parseInt(r.employees ?? "", 10);
  return { name: (r.name ?? "").slice(0, 200), domain: domain(r.domain ?? ""), industry: (r.industry ?? "").slice(0, 100), employees: n >= 0 && n < 1e8 ? n : null, notes: (r.notes ?? "").slice(0, 4000) };
};
const contactRow = (r: Record<string, string>) => ({
  full_name: (r.full_name ?? "").slice(0, 200), title: (r.title ?? "").slice(0, 200), company_domain: domain(r.company_domain ?? ""),
  email: (r.email ?? "").slice(0, 254), phone: (r.phone ?? "").slice(0, 50),
});
const formRow = (f: FormData) => Object.fromEntries([...f.keys()].map((k) => [k, text(f, k, 4000)]));

export async function addAccount(f: FormData) {
  const { db } = await requireUser();
  const row = accountRow(formRow(f));
  if (!row.name) back("/app/accounts", "error", "Name is required.");
  const { error } = await db.from("accounts").insert(row);
  back("/app/accounts", error ? "error" : "ok", error ? "The change could not be saved. Please try again." : "Account added.");
}

export async function importAccounts(f: FormData) {
  const { db } = await requireUser();
  const rows = (await readCsv(f, "/app/accounts")).map(accountRow).filter((r) => r.name);
  if (!rows.length) back("/app/accounts", "error", "No rows had a name column.");
  const { error } = await db.from("accounts").insert(rows);
  back("/app/accounts", error ? "error" : "ok", error ? "The change could not be saved. Please try again." : `Imported ${rows.length} accounts.`);
}

export async function addContact(f: FormData) {
  const { db } = await requireUser();
  const row = contactRow(formRow(f));
  if (!row.full_name) back("/app/contacts", "error", "Full name is required.");
  const { error } = await db.from("contacts").insert(row);
  back("/app/contacts", error ? "error" : "ok", error ? "The change could not be saved. Please try again." : "Contact added.");
}

export async function importContacts(f: FormData) {
  const { db } = await requireUser();
  const rows = (await readCsv(f, "/app/contacts")).map(contactRow).filter((r) => r.full_name);
  if (!rows.length) back("/app/contacts", "error", "No rows had a full_name column.");
  const { error } = await db.from("contacts").insert(rows);
  back("/app/contacts", error ? "error" : "ok", error ? "The change could not be saved. Please try again." : `Imported ${rows.length} contacts.`);
}

export async function importSources(f: FormData) {
  const { db } = await requireUser();
  const source = text(f, "source", 100), reliability = Number(f.get("reliability"));
  if (!source || !(reliability >= 1 && reliability <= 5)) back("/app/sources", "error", "Name the source and rate it 1 to 5.");
  const rows = (await readCsv(f, "/app/sources")).map((r) => {
    const { title: _title, ...c } = contactRow(r);
    const observed = z.iso.date().safeParse(r.observed_at);
    return { ...c, source, reliability, observed_at: observed.success ? observed.data : null };
  }).filter((r) => r.full_name && r.company_domain && (r.email || r.phone));
  if (!rows.length) back("/app/sources", "error", "Rows need full_name, company_domain and an email or phone.");
  const { error } = await db.from("source_records").insert(rows);
  back("/app/sources", error ? "error" : "ok", error ? "The change could not be saved. Please try again." : `Loaded ${rows.length} records from ${source}.`);
}

export async function enrich() {
  const { db } = await requireUser();
  const path = "/app/contacts";
  const { data: contacts, error } = await db.from("contacts").select("*").or("email.eq.,phone.eq.").neq("company_domain", "").order("created_at").limit(1000);
  if (error) back(path, "error", "The data could not be loaded. Please try again.");
  if (!contacts.length) back(path, "ok", "No contacts are missing details.");

  const domains = [...new Set(contacts.map((c) => c.company_domain))];
  const records: any[] = [];
  for (let d = 0; d < domains.length; d += 100) {
    for (let from = 0; ; from += 1000) {
      const page = await db.from("source_records").select("*").in("company_domain", domains.slice(d, d + 100)).order("id").range(from, from + 999);
      if (page.error) back(path, "error", "The data could not be loaded. Please try again.");
      records.push(...page.data);
      if (page.data.length < 1000) break;
    }
  }

  const key = (r: { full_name: string; company_domain: string }) => `${r.full_name.toLowerCase()}|${r.company_domain}`;
  const index = new Map<string, any[]>();
  for (const r of records) index.set(key(r), [...(index.get(key(r)) ?? []), r]);

  const updates = contacts.flatMap((c) => {
    const patch: Record<string, string | number> = {};
    for (const field of ["email", "phone"] as const) {
      if (c[field]) continue;
      const candidates: Candidate[] = (index.get(key(c)) ?? []).map((r) => ({ value: r[field], source: r.source, reliability: r.reliability, observedAt: r.observed_at }));
      const match = bestMatch(candidates);
      if (match) { patch[field] = match.value; patch[`${field}_score`] = match.score; }
    }
    return Object.keys(patch).length ? [{ id: c.id as string, patch }] : [];
  });
  if (!updates.length) back(path, "ok", "No matching source records found. No credits used.");

  const spend = await db.rpc("consume_credits", { amount: updates.length });
  if (spend.error || !spend.data) back(path, "error", `This run needs ${updates.length} credits, more than you have left this month.`);
  let failed = 0;
  for (const u of updates) if ((await db.from("contacts").update(u.patch).eq("id", u.id)).error) failed++;
  back(path, failed ? "error" : "ok", failed ? `${failed} of ${updates.length} updates failed.` : `Enriched ${updates.length} contacts.`);
}

export async function createList(f: FormData) {
  const { db } = await requireUser();
  const name = text(f, "name", 100);
  if (!name) back("/app/lists", "error", "Name the list.");
  const { error } = await db.from("lists").insert({ name });
  back("/app/lists", error ? "error" : "ok", error ? "The change could not be saved. Please try again." : "List created.");
}

export async function addToList(f: FormData) {
  const { db } = await requireUser();
  const list_id = text(f, "list_id");
  const ids = f.getAll("contact").map(String);
  if (!list_id || !ids.length) back("/app/contacts", "error", "Select contacts and a list.");
  const { error } = await db.from("list_members").upsert(ids.map((contact_id) => ({ list_id, contact_id })), { onConflict: "list_id,contact_id", ignoreDuplicates: true });
  back("/app/contacts", error ? "error" : "ok", error ? "The change could not be saved. Please try again." : "Added to list.");
}

export async function remove(f: FormData) {
  const { db } = await requireUser();
  const table = z.enum(["accounts", "contacts", "lists", "source_records"]).parse(f.get("table"));
  const path = table === "source_records" ? "/app/sources" : `/app/${table}`;
  const q = db.from(table).delete();
  const { error } = table === "source_records" ? await q.eq("source", text(f, "id", 100)) : await q.eq("id", text(f, "id"));
  back(path, error ? "error" : "ok", error ? "The change could not be saved. Please try again." : "Deleted.");
}

const unavailable = "AI analysis is temporarily unavailable. Please try again shortly.";

/** Analyzes one account. Returns an error message, or null on success. */
async function analyze(db: Awaited<ReturnType<typeof requireUser>>["db"], account: Record<string, any>) {
  const { data: contacts } = account.domain
    ? await db.from("contacts").select("full_name,title").eq("company_domain", account.domain).limit(50)
    : { data: [] };
  const spend = await db.rpc("consume_credits", { amount: 1 });
  if (spend.error) return unavailable;
  if (!spend.data) return "No credits left this month.";
  try {
    const content = await generateBrief({ name: account.name, domain: account.domain, industry: account.industry, employees: account.employees, notes: account.notes, contacts: contacts ?? [] });
    const { error } = await db.from("ai_briefs").insert({ account_id: account.id, content });
    return error ? unavailable : null;
  } catch (e) {
    console.warn("AI analysis failed", e);
    return unavailable;
  }
}

export async function createBrief(f: FormData) {
  const { db } = await requireUser();
  const path = "/app/ai";
  if (!process.env.GEMINI_API_KEY) back(path, "error", unavailable);
  const { data: account } = await db.from("accounts").select("*").eq("id", text(f, "account_id")).single();
  if (!account) back(path, "error", "Add an account first, then run the analysis.");
  const failure = await analyze(db, account);
  back(path, failure ? "error" : "ok", failure ?? "Analysis complete.");
}

export async function analyzeNew() {
  const { db } = await requireUser();
  const path = "/app/ai";
  if (!process.env.GEMINI_API_KEY) back(path, "error", unavailable);
  const { data, error } = await db.from("accounts").select("*, ai_briefs(id)").order("created_at").limit(500);
  if (error) back(path, "error", unavailable);
  const pending = data.filter((a) => !a.ai_briefs.length).slice(0, 5);
  if (!pending.length) back(path, "ok", "No accounts are waiting for analysis.");
  let done = 0;
  for (const account of pending) {
    const failure = await analyze(db, account);
    if (failure) back(path, "error", `Analyzed ${done} of ${pending.length}. ${failure}`);
    done++;
  }
  back(path, "ok", `Analysis complete: ${done} processed.`);
}

export async function saveProfile(f: FormData) {
  const { db, user } = await requireUser();
  const { error } = await db.from("profiles").update({ full_name: text(f, "full_name", 200), company: text(f, "company", 200) }).eq("id", user.id);
  back("/app/settings", error ? "error" : "ok", error ? "The change could not be saved. Please try again." : "Saved.");
}
