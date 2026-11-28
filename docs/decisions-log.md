# Decisions log

Running record of judgment calls made during the rebuild. Newest first.

## 2026-09-22 — Remove all "heat trace" service claims (kickoff brief constraint)

The kickoff brief (governing order 1) explicitly forbids claiming heat trace, but the
M0/M1 baseline carried eight such claims: five in `src/data/services.ts`
(frozen-burst-pipes FAQ, "Freeze prevention" section heading/copy, two process
copies), two in the Truckee town content FAQs in `src/data/town-content.ts`, and one
on the homepage (`src/pages/index.astro`). Replaced with "insulation", "pipe
protection" and "freeze protection" wording; no dashes introduced. Golden-page copy
changed, so golden screenshots need a re-shoot at review. This was not in the six
stop-and-ask categories, so work continued.

## 2026-09-22 — Extend qa-headings.mjs word lists for all 24 towns

`scripts/qa-headings.mjs` was written when only Truckee existed: its PLACE_WORDS list
did not recognise Agate, Dollar, Meeks, Gray, Schaffer, Greenwood, Old, Serene or
Lakes as places, and its PROPER set did not know real local names used in M2 town
H2s (Bear Creek, Gold Coast, Emerald Bay, El Dorado County, Donner Pass, Highlands
View, Alpine Ridge, Mountain Lodge, Tahoe Cedars, Schaffer Mill Road, Old Tahoe,
Brockway, I-80, Village). Extended both lists rather than dumbing the headings down;
all names verified against the town facts. Gate intent unchanged.

## 2026-09-22 — New Vercel project brimercon-astro-staging

Per the kickoff brief: created a separate free project `brimercon-astro-staging`
(`prj_kA7IW1MvTxkt8dxuJ9zQxcuhagON`) linked to the same GitHub repo instead of
reusing the existing `brimercon-astro` project's preview URLs, keeping staging
fully separate from the likely production target. Vercel Authentication
(Deployment Protection) enabled on all deployments; no custom domain. Baseline
deployment of `cursor/astro-rebuild-d8c5` @ `ef6838c` is READY.

## 2026-11-28: Title and H1 sign-off, town title pattern, water heaters title

Milton reviewed the live-versus-rebuild title comparison (50 of 53 titles, 37
descriptions and 17 H1s differ) and approved the rebuilt titles and H1s, with the
goal that they do the most work for SEO and answer engines. This lifts two earlier
holds: the homepage title/H1 freeze (PLAN.md rule in 3c) and the Homewood
"do not retarget" hold (PLAN.md rule 8). Homewood no longer needs protecting as the
accidental landing page for `emergency plumber truckee`, because
`/services/emergency-plumber/` now exists.

Two changes made with that approval:

- Town and Martis Valley titles: `{Town}, CA Plumber | Water Heaters, Gas & Leak Repair`
  via `townTitle()` in `src/data/towns.ts`. Restores ", CA" (`plumber truckee ca` had
  63 impressions, 18 to 26 Aug 2026) and keeps every title at 60 characters or fewer;
  long names take a shorter service tail.
- Water heaters title: `Water Heater Repair, Installation & Replacement | Truckee`.
  The previous title had dropped "Repair", which the live title carried.

Also on this date: lead email goes out from `website@brimerplumbing.com` to
`service@brimerplumbing.com`. A first test sent from `service@` to itself was accepted
by Google but skipped the inbox; the second, from `website@`, landed.

## 2026-11-28: Cutover to production

brimercon.com moved to this build at about 9:50 AM Pacific. Full record in
`docs/swap-runbook.md`. Decisions Milton made on the day:

- Production project is `brimercon-astro`; the rebuild was merged to `main` (PR #1).
- Lead form goes on the homepage and every service and town page, bottom of page,
  town or service prefilled; timing dropdown and urgent checkbox stay dropped (PR #4).
- OTTO stays (D9). The Search Atlas account is Brimer's own, not the agency's, so
  earlier notes calling the worker agency-installed are wrong on ownership.
- GA4 on in Production with the existing property `G-JN4WLJHEZJ`. Tag Manager and
  GoHighLevel tracking are not carried over; Google Ads tracking is deferred until
  ads start.
- Old town photo addresses are not forwarded: the new town photos are different,
  AI-generated images made during the build. 22 old page addresses are forwarded (PR #6).
- Vercel plan moved from Hobby to Pro.
- The `www` DNS record now targets this project's own Vercel address.
- A 14-day daily check of the live site runs through 2026-12-12.
