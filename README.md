# PackSure AI — Marketing Website

Next.js App Router marketing website for **PackSure AI**, written in **UK English**, built with TypeScript and Tailwind CSS for deployment on Vercel.

## Routes

All views are refresh-safe App Router routes:

- `/` — Home (split hero, illustrative E1/E5 prototype dashboard, problem section, What works today / What’s planned, E1–E6 overview)
- `/about` — About (mission, both co-founders with equal weight, operating principles)
- `/platform` — Platform (six engine cards E1–E6 with `#e1`–`#e6` anchors and today vs planned breakdowns)
- `/market` — Market (primary UK segments and later Germany/Netherlands EU expansion segment)
- `/how-it-works` — How It Works (alternating 6-step planned workflow with E1/E5 prototype notes)
- `/pricing` — Pricing (planned subscription tiers: Evidence, Growth, 3PL Network; prefills Contact enquiry)
- `/faq` — FAQ (keyboard-operable accordions covering all eight required questions + GOV.UK links)
- `/contact` — Contact (split layout, demo enquiry form with validation, abuse controls, prefill from pricing, and preview email fallback)
- `/privacy` — Interim Privacy Notice (pending final approved notice and verified entity details)
- `/robots.txt` & `/sitemap.xml` — Dynamic SEO routes (`noindex` automatically on non-production Vercel previews)

## Local Setup

Prerequisites: Node.js 20+ (tested on Node 24) and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

### Quality Checks

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

## Environment Variables

See `.env.example` for variable names only (no secrets committed):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL without trailing slash (e.g. `https://packsureai.co.uk`) |
| `NEXT_PUBLIC_PROTOTYPE_URL` | Optional separate prototype URL; defaults to the owner-supplied artifact URL in `src/lib/site-content.ts` |
| `RESEND_API_KEY` | Optional server-side API key for Resend email delivery |
| `CONTACT_FROM_EMAIL` | Sender address verified with Resend |
| `CONTACT_TO_EMAIL` | Production demo enquiry recipient |
| `CONTACT_WEBHOOK_URL` | Alternative server-side HTTPS webhook endpoint for form delivery |
| `CONTACT_WEBHOOK_SECRET` | Optional shared secret header (`x-packsure-secret`) sent with webhook requests |
| `NEXT_PUBLIC_INDEXING_ENABLED` | Leave unset so Vercel preview deployments remain `noindex` and only `VERCEL_ENV=production` is indexed |

When neither Resend nor a webhook URL is configured, `/api/contact` returns HTTP `503` with `status: "unconfigured"`, and the UI displays a clearly labelled `mailto:` fallback to `packsureaiuk@outlook.com`. **It never shows a false submission confirmation.**

## Where to Edit Content

All structured marketing copy lives in a single typed module:

- [`src/lib/site-content.ts`](src/lib/site-content.ts) — Brand settings, navigation, hero/problem/status copy, illustrative dashboard figures, co-founders, E1–E6 engine names/statuses/details, market segments, 6-step workflow, pricing tiers, FAQ items, and contact select options.
- [`src/lib/metadata.ts`](src/lib/metadata.ts) — Canonical URL, indexing guard, and Open Graph metadata builder.
- [`src/app/globals.css`](src/app/globals.css) — Brand palette (`#041D5C`, `#08143A`, `#F4F8FF`, electric blue, teal), fluid type scale, button styles, reveal animations, and `prefers-reduced-motion` rules.

## Consistency Checklist

Before approving a production release, confirm:

- [ ] UK English spelling throughout (`optimiser`, `fulfilment`, `modelling`, `behaviour`, `centre`).
- [ ] Both co-founders (**Kaushal Bobade** and **Harshal Jadhav**) appear with exact approved public roles and equal visual weight.
- [ ] No legacy computer-vision inspection imagery, “live engine” claims, Packaging DNA, TFFE, legacy prices, guarantees, or unsupported accuracy/savings/compliance percentages.
- [ ] E1 90% interval is described solely as statistical uncertainty around the estimate, never as an accuracy claim.
- [ ] E4 is described as a PackSure AI evidence record, not a regulatory/statutory certificate.
- [ ] Planned pricing exactly matches Evidence (£249/month per brand account, £450 onboarding, Month 3), Growth (£590/month per brand account, £1,100 onboarding, Month 8), and 3PL Network (£1,450/site/month, £1,200 onboarding, Month 12).
- [ ] Official business plan PDF and confidential notes are excluded from `public/` and `.gitignore`d.
- [ ] No public “Confidential Business Plan” link, unverified company number, registered office, or ICO registration statement is published.
- [ ] Preview deployments serve `noindex, nofollow` and disallow crawling in `robots.txt`.

## Deploying to Vercel

1. Push this repository to the owner’s Git provider (GitHub, GitLab, or Bitbucket).
2. In Vercel, click **Add New → Project** and import the repository.
3. Confirm framework preset **Next.js** (build command `npm run build`, install command `npm install`).
4. Add environment variables from `.env.example` under **Project Settings → Environment Variables** (configure **Preview** separately from **Production**).
5. Deploy and verify the generated `*.vercel.app` preview URL:
   - Check all 8 routes load directly and on browser refresh.
   - Check `/robots.txt` disallows crawling on preview.
   - Check `/contact` displays the email fallback if unconfigured, or confirms receipt once an approved mail endpoint is configured.

## Production Cutover (`packsureai.co.uk`)

Keep existing DNS and the current live deployment in place until the owner explicitly approves cutover.

1. In Vercel **Project Settings → Domains**, add `packsureai.co.uk` and `www.packsureai.co.uk`.
2. Choose one canonical host (recommended: `packsureai.co.uk` redirecting `www` with HTTP 308/301, or vice versa) and set `NEXT_PUBLIC_SITE_URL` to match.
3. Apply **only** the project-specific `A` / `CNAME` records shown by Vercel in the DNS provider.
4. **Preserve all existing mail DNS records** (`MX`, `TXT` SPF/DKIM/DMARC, autodiscover CNAMEs) — do not overwrite or delete them.
5. Wait for Vercel SSL certificates to show **Valid Configuration**.
6. Verify HTTPS, canonical redirect, `/sitemap.xml`, `/robots.txt` (allowing indexing on production), and a live test submission on `/contact` against the approved recipient.
7. **Rollback**: if any issue arises after cutover, revert the `A` / `CNAME` records to the previous host values (or promote the prior deployment in Vercel) while leaving mail DNS records untouched.

## Production Confirmations Still Required

Before enabling live lead collection and switching DNS, the owner should confirm:

1. **Production demo recipient & sender domain**: confirm whether `packsureaiuk@outlook.com` remains the live destination or provide an approved Resend/webhook endpoint.
2. **Approved Privacy Notice & Terms**: replace the interim `/privacy` notice and confirm whether a Terms page link should be added.
3. **Verified legal details**: confirm legal entity name, company number, registered office, and ICO registration status (only after checking the [ICO register of fee payers](https://ico.org.uk/about-the-ico/what-we-do/register-of-fee-payers/)).
4. **Approved photography & founder portraits**: supply approved headshots (neutral initials `KB` / `HJ` are currently shown) and any packaging/fulfilment photography.
5. **Prototype URL access**: verify whether `https://claude.ai/code/artifact/b9a30ee7-d928-440f-a89f-7d7115d4c4a9` is publicly accessible to prospective customers or requires login (if restricted, clear `NEXT_PUBLIC_PROTOTYPE_URL` or link visitors only to the demo enquiry form).
6. **Business plan PDF cross-check**: if `PackSure_AI_Business_Plan (4).pdf` is added to a private local folder later, cross-check sections 5, 6, 9, 10, and 12 before handover (do not commit the PDF).
