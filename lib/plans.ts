// Names and monthly prices match the Stripe payment links.
// Credit allowances are placeholders; keep them in step with the consume_credits function in supabase/.
export const plans = [
  { id: "trial", name: "Free trial", price: 0, credits: 50, blurb: "Prove the AI on live account data.", features: ["AI account analysis", "Waterfall enrichment", "Accounts, contacts and lists", "CSV import"], linkEnv: null, link: "" },
  { id: "starter", name: "Starter", price: 47, credits: 500, blurb: "Launch AI-led pipeline research.", features: ["Full platform access", "500 credits each month"], linkEnv: "PAYMENT_LINK_STARTER", link: "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00" },
  { id: "plus", name: "Plus", price: 57, credits: 1000, blurb: "Scale daily analysis across active pipeline.", features: ["Full platform access", "1,000 credits each month"], linkEnv: "PAYMENT_LINK_PLUS", link: "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01" },
  { id: "pro", name: "Pro", price: 97, credits: 3000, blurb: "Run high-volume enrichment and AI decisions.", features: ["Full platform access", "3,000 credits each month"], linkEnv: "PAYMENT_LINK_PRO", link: "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02" },
] as const;

export const paidPlan = (id: unknown) => plans.find((p) => p.price > 0 && p.id === id);
export const paymentLink = (p: (typeof plans)[number]) => (p.linkEnv && process.env[p.linkEnv]) || p.link;
