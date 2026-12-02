# Reference audit and implementation checklist

**Status: incomplete. This is a foundation, not a finished replica.**

## Audit limitation
On 2026-12-02 zoominfo.com answered the automated browser with a Cloudflare block (HTTP 403).
The block was not bypassed. The only verified references are four mobile screenshots supplied by the owner.
Desktop layout, fonts, exact colours, animations and all other pages are unverified.
The fonts here (Newsreader, Public Sans, IBM Plex Mono) are look-alike choices.

## Verified from screenshots (built, in green, with original copy)
- [x] Dismissible dark product banner
- [x] Mobile header and slide-in menu
- [x] Hero: serif headline, email capture, consent checkbox, legal line, corner line texture
- [x] Product introduction: headline, text, two buttons, workspace illustration (simplified)
- [x] Dark network illustration (approximation; only its lower edge was visible)
- [x] Waterfall enrichment: tag, highlighted heading, three numbered rows

## Not verified, therefore not replicated
- [ ] Reference homepage sections beyond the screenshots (components/HomeSections.tsx is our own design in the same style)
- [ ] Reference footer (current footer is a minimal stand-in)
- [ ] Navigation dropdowns
- [ ] Solutions, Product, Data, Resources, Pricing pages (current pages are short stand-ins)
- [ ] About and company pages, support pages, further subpages
- [ ] Desktop and tablet comparison
- [ ] The reference's logged-in application

## Application
- [x] Sign-up, login, logout, password recovery, protected routes
- [x] Accounts, contacts: add, CSV import, search, delete
- [x] Sources and waterfall enrichment with confidence score
- [x] Lists
- [x] Gemini account briefs with schema validation
- [x] Monthly credits, billing page, settings
- [ ] Organizations and team roles
- [ ] Notifications, third-party integrations, analytics reports, intent signals
- [ ] File storage (CSV files are parsed and not retained)
- [x] Stripe webhook with signature check (not yet tested with a live event)
- [ ] End-to-end test against a live Supabase project and Gemini key

## To finish the replica
Save each reference page from a normal browser as full-page screenshots (desktop and mobile)
and add them to `docs/reference/`.
