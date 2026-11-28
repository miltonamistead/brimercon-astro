# Swap runbook: production cutover (executed 2026-11-28)

brimercon.com moved to this build on Saturday 28 November 2026 at about 9:50 AM Pacific. This file records what was done, in the order it was done, and what a rollback or a repeat would take. It replaces the earlier plan, which assumed a DNS-driven swap; the domain actually moves when Vercel verifies ownership, not when DNS changes.

## Where things live now

| Asset | Owner | Notes |
|---|---|---|
| Website repo | Milton | `miltonamistead/brimercon-astro`, production branch `main` |
| Vercel project serving the domain | Milton | `brimercon-astro`, team "Milton's projects", Pro plan. `brimercon-astro-staging` also builds every push and stays noindex. |
| Lead email | Milton | Resend account "brimerplumbing", sending domain `brimerplumbing.com` (DNS at GoDaddy). From `website@brimerplumbing.com` to `service@brimerplumbing.com`. No CRM, no webhook. |
| GoHighLevel | Dream Surge | Not used by this site. Forms no longer post there. Cancelling is a separate decision. |
| Search Atlas and the OTTO worker | Milton | Brimer's own Search Atlas account. The Cloudflare worker `otto-pixel-worker` runs on `brimercon.com/*` and `www.brimercon.com/*` and stays (decision D9, 2026-11-28). Zero OTTO fixes deployed; any deployed later would override titles and meta sent by this site. |
| DNS for brimercon.com | Milton | Cloudflare, proxied. Registrar is GoDaddy. |
| Analytics | Milton | GA4 `G-JN4WLJHEZJ`, Production only. Tag Manager (`GTM-N4VT3XS5`) and GoHighLevel tracking were on the old site and are not loaded here. Add Google Ads conversion tracking when ads start. |

## What was done, in order

1. **Lead email.** Added Resend's three records for `brimerplumbing.com` at GoDaddy (TXT `resend._domainkey`, CNAME `rsend`, CNAME `send`), verified the domain, created an API key, and set `RESEND_API_KEY`, `LEAD_TO_EMAIL` and `LEAD_FROM_EMAIL` on the `brimercon-astro` project. A test from `service@` to `service@` was accepted by Google but skipped the inbox; sending from `website@` fixed it.
2. **Production branch.** Merged the rebuild into `main` (PR #1) so the project's Production environment builds it.
3. **Content decisions.** Titles and H1s signed off with a town-title pattern and a water heaters fix (PR #3). Lead form added to the homepage and every service and town page (PR #4). 22 old addresses forwarded (PR #6).
4. **Indexing switches.** Set `PUBLIC_INDEXABLE=true` in Production and removed the `X-Robots-Tag` header from `vercel.json` (PR #5). Checked on `brimercon-astro.vercel.app`: `index, follow` on every page except `/thank-you/` and 404, 65 sitemap URLs, canonicals on `https://www.brimercon.com`.
5. **Pre-move checks.** All 53 addresses in the old sitemap returned 200 on the new build. Search Atlas showed nearly all backlinks pointing at the homepage, about 2,300 of them at the non-www address, so the non-www forward was the thing to protect.
6. **Domain move.** In the `brimercon-astro` project, added `www.brimercon.com` (Production) with "redirect apex to www" on. Vercel reported both names as linked to another account and asked for two TXT records at `_vercel.brimercon.com`. Added both in Cloudflare. Vercel verified within a minute and the domain moved; that was the switch.
7. **Verification on the real domain.** 53 of 53 old addresses 200; `https://brimercon.com/`, `http://brimercon.com/` and `http://www.brimercon.com/` all end at `https://www.brimercon.com/`; no noindex anywhere; sitemap and robots.txt correct; GA4 and the OTTO tag present; a test lead from `/services/water-heaters/` delivered.
8. **DNS tidy-up.** Changed the `www` CNAME from the old project's target (`1cbdc8d318c66e5a.vercel-dns-016.com`) to this project's (`1bd3814762323cf7.vercel-dns-017.com`), still proxied. The apex A record (`76.76.21.21`) is Vercel's general address and was left alone.
9. **Search Console.** Submitted `https://www.brimercon.com/sitemap-index.xml`. No sitemap for the current site had been submitted before.
10. **Monitoring.** A scheduled daily check runs for 14 days, through 2026-12-12.

## Things that differ from what the old plan expected

- Vercel answers redirects with **308**, not 301. An unslashed address takes two hops (add the slash, then forward).
- Indexable pages carry a robots meta tag reading `index, follow`. "No robots meta" is not the test; "no noindex" is.
- Vercel shows **Proxy Detected** on both domain names because Cloudflare sits in front. It is advisory. The old site ran the same way and OTTO depends on the proxy.
- Cloudflare prepends its managed robots.txt, which blocks several AI crawlers (GPTBot, ClaudeBot, Google-Extended and others). That is a Cloudflare setting, not part of this repo.

## Rollback

- **To an earlier build of this site:** Vercel project, Deployments, pick a previous Production deployment and promote it. Seconds, no DNS involved.
- **To hide the site from search again:** set `PUBLIC_INDEXABLE` to `false` in Production and restore the `X-Robots-Tag` header in `vercel.json`, then redeploy.
- **To the old Dream Surge site:** not possible from this side. The domain now belongs to Milton's Vercel team; the old project lost it at step 6. Dream Surge would have to re-add and re-verify the domain in their account. Changing DNS alone does not do it, because Vercel serves a domain from whichever project holds it.

## Still open

- Watch Search Console for the sitemap moving from "Couldn't fetch" to "Success", and for coverage changes over the first two weeks.
- The lead form's rate limit may be keyed on Cloudflare's address rather than the visitor's (`docs/lead-capture.md`). Not verified.
- A page left open more than 24 hours silently drops its submission (`trippedTimeTrap` in `src/lib/leads.ts`). Worth changing to a visible error.
- `scripts/qa-form.mjs` still expects a webhook channel, which the email-only setup does not have.
- `scripts/qa-first-screen-static.mjs` fails on `/membership/` (missing first-screen markers). It is not part of `npm run build`.
- About 2,000 new backlinks to the homepage appeared in Search Atlas in late 2026, some from sources that look like paid link networks. Origin unknown.

## What this project still never does

Contact Hunter or Dream Surge. Write to the Google Business Profile. Deploy OTTO fixes. Cancel GoHighLevel. Move the registrar or the Cloudflare zone. Add out-of-area place names. Each of those is Milton's call alone.
