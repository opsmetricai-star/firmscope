// Placeholder plan structure: no prices have been supplied. Credit limits mirror supabase/schema.sql.
export const plans = [
  { id: "trial", name: "Free trial", credits: 50, blurb: "Try the workspace with your own data.", features: ["Accounts and contacts", "CSV import", "Waterfall enrichment", "AI account briefs"], linkEnv: null },
  { id: "pro", name: "Professional", credits: 1000, blurb: "For people working pipeline every day.", features: ["Everything in the trial", "Higher monthly credit allowance"], linkEnv: "PAYMENT_LINK_PRO" },
  { id: "team", name: "Team", credits: 5000, blurb: "For heavier enrichment volume.", features: ["Everything in Professional", "Largest monthly credit allowance"], linkEnv: "PAYMENT_LINK_TEAM" },
] as const;
