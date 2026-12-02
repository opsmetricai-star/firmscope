# Firmscope

Go-to-market workspace built with Next.js, TypeScript, Tailwind CSS, Supabase and Gemini.
See [docs/BLUEPRINT.md](docs/BLUEPRINT.md) for what is and is not done.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in.
3. In the Supabase SQL editor run `supabase/schema.sql` once, then `supabase/002_plans_and_grants.sql`.
4. In Supabase Auth > URL configuration, set the site URL and allow `<site>/auth/callback`.
5. `npm run dev`

`npm test` runs the CSV and enrichment tests. `npm run build` makes a production build.

## Deploying to Vercel
Import this repository, add every variable in `.env.example`, set `NEXT_PUBLIC_SITE_URL` to the deployed URL, and deploy.

## Payments
Set the three `PAYMENT_LINK_*` variables (Starter $47, Plus $57, Pro $97 a month). In Stripe, add a webhook endpoint `<site>/api/stripe/webhook` for `checkout.session.completed`, `checkout.session.async_payment_succeeded` and `customer.subscription.deleted`, then set `STRIPE_WEBHOOK_SECRET` and `SUPABASE_SERVICE_ROLE_KEY`. Plans are matched on the pre-tax amount.

## Before launch
- Credit allowances (50, 500, 1,000, 3,000) are placeholders.
- Privacy Policy and Terms need legal review, a legal entity name and a contact address.
- In Supabase Auth > URL configuration, set Site URL to the live address and allow `<site>/**`.
- Paste the templates in `supabase/email/` into Supabase Auth > Email templates.
- Payment links default to Stripe test links; set live links before charging.
- Marketing opt-ins are stored in the `leads` table.
