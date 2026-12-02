# Firmscope

Go-to-market workspace built with Next.js, TypeScript, Tailwind CSS, Supabase and Gemini.
See [docs/BLUEPRINT.md](docs/BLUEPRINT.md) for what is and is not done.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in.
3. Run `supabase/schema.sql` once in the Supabase SQL editor.
4. In Supabase Auth > URL configuration, set the site URL and allow `<site>/auth/callback`.
5. `npm run dev`

`npm test` runs the CSV and enrichment tests. `npm run build` makes a production build.

## Deploying to Vercel
Import this repository, add every variable in `.env.example`, set `NEXT_PUBLIC_SITE_URL` to the deployed URL, and deploy.

## Payments
Set `PAYMENT_LINK_PRO` and `PAYMENT_LINK_TEAM`. After confirming a payment in your provider, update the plan:

```sql
update public.profiles set plan = 'pro'
where id = (select id from auth.users where email = 'customer@example.com');
```

## Before launch
- Plan names and credit limits are placeholders; no prices are set.
- Privacy Policy and Terms pages need real legal text.
- The public contact form has no rate limiting.
- Read contact-form and newsletter entries in the `leads` table.
