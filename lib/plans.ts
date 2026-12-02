// Names and monthly prices match the Stripe payment links.
// Credit allowances are placeholders; keep them in step with the consume_credits function in supabase/.
export const plans = [
  { id: "trial", name: "Free trial", price: 0, credits: 50, blurb: "Try the workspace with your own data.", features: ["Accounts and contacts", "CSV import", "Waterfall enrichment", "AI account briefs"], linkEnv: null },
  { id: "starter", name: "Starter", price: 47, credits: 500, blurb: "For one person building pipeline.", features: ["Everything in the trial", "500 credits each month"], linkEnv: "PAYMENT_LINK_STARTER" },
  { id: "plus", name: "Plus", price: 57, credits: 1000, blurb: "For people working pipeline every day.", features: ["Everything in the trial", "1,000 credits each month"], linkEnv: "PAYMENT_LINK_PLUS" },
  { id: "pro", name: "Pro", price: 97, credits: 3000, blurb: "For heavier enrichment volume.", features: ["Everything in the trial", "3,000 credits each month"], linkEnv: "PAYMENT_LINK_PRO" },
] as const;
