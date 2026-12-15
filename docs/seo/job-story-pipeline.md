# Job story pipeline

Goal: every week, one or two real Brimer jobs become a page on brimercon.com that reads like the plumber who did the work wrote it, in the town where it happened. Nothing is made up. Nothing goes live without Milton's yes.

## 1. What the crew captures on each job (Zach, Wes, Sam, Ernie)

Done in Housecall Pro on the job, about two minutes.

| Item | How | Rules |
|---|---|---|
| Before photo | Phone photo attached to the HCP job | The problem itself: the leak, the split pipe, the old tank label |
| During photo | Same | Optional. The repair open, the crawlspace run |
| After photo | Same | The finished work, labels and straps visible |
| One wide photo | Same | Snow, the closet, the crawlspace door. No house numbers, no faces, no gate signs, no license plates |
| Voice note or three lines in job notes | HCP notes | What the customer saw, what you found, what you did, one detail only someone standing there would know |
| Photo OK | Tick or note in HCP | Ask the owner or property manager: "Mind if we use photos of the work on our site? No address or names." No OK, no story |

Town comes from the HCP job address. The street address never leaves HCP.

## 2. How it becomes a page

1. **Grok pulls (weekly, Monday).** Grok's Housecall Pro agent lists last week's completed jobs that have the photo OK and at least two photos. For each job it writes a short job card with the HCP job number, service, town, month, tech, line items in plain words, the tech's notes, and the photos. It strips customer names, phone numbers, emails and street addresses before handing anything over. Job cards go to one Google Drive folder ("Brimer job stories inbox").
2. **Claude picks and drafts.** From the inbox, pick one or two jobs, favoring the gaps in the keyword map (Tahoe City, Kings Beach, water heaters, tankless, frozen pipes). Write the story as a Markdown file in `src/content/jobs/`, copy the photos to `public/images/jobs/<slug>/`, write honest alt text, and open a pull request. Every unknown stays as a [bracket] question rather than a guess.
3. **Tech check (Dexter).** Dexter sends the tech the draft's facts section by text: "Is this right?" Any correction goes back into the draft.
4. **Milton approves.** Milton reads the PR preview link. His yes is the merge, which sets `draft: false` and publishes. Vercel deploys it.
5. **After it is live.** Merchant gets the page link for a Google profile post with one of the photos. Dexter sends the customer's review ask (below).

## 3. What the page does (built on this branch, not live)

- URL: `/recent-work/<slug>/`, for example `/recent-work/water-heater-replacement-tahoe-city-jan-2027/`.
- Template shows the problem and fix summary, photos, the story, and links to the service page and the town page.
- Schema: an `Article` with `about` the Service, `contentLocation` the town (City in California), `publisher` linked to the Brimer Plumbing business node, `image` from the photos, plus breadcrumbs.
- The matching service page and town page list the three newest stories for that service or town automatically. With no published stories, nothing shows.
- `/recent-work/` hub page only builds once there is at least one published story, so no empty page ever ships.
- Build checks: service and town must be real slugs, title 70 characters or fewer, description 160 or fewer, no dashes, no Nevada, phone rule, no prices (the existing content checks run on every build).

## 4. Writing rules for every story

- First person plural, the crew talking: "The label put the tank at 14 years old."
- Calm and plain. No dashes, no exclamation points, no superlatives, no urgency words.
- One detail per story that only the person there would know.
- Never: customer names, street addresses, gate codes, prices, "best", promises about arrival times, Nevada towns.
- Gated communities (Martis Camp, Lahontan and similar): name the community only if the owner said OK.
- 300 to 600 words. Two to four photos.

## 5. The review ask that goes with it

Dexter sends it from Housecall Pro the day after the job, in Brimer's voice: "Thanks for having us out to fix the [water heater] at your [Tahoe City] place. If you have a minute, a Google review helps neighbors find us." Reviews that mention the service and town help the map pack directly, and those words come from the customer, not from us.

## 6. Who does what

| Who | What | When |
|---|---|---|
| Techs | Photos, three lines of notes, photo OK | Every job |
| Grok (HCP agent) | Job cards with names and addresses stripped, to the Drive inbox | Monday |
| Claude | Pick, draft, open the PR, update the keyword map | Monday or Tuesday |
| Dexter | Fact check with the tech, review ask, citation fixes | Tuesday to Thursday |
| Milton | Approve or edit the PR | When convenient, about 10 minutes |
| Merchant | Google profile and social post from the published story | After publish |

## 7. What Claude needs before the first real story

- One real job with photos and the owner's OK.
- The Drive inbox folder, shared to the Google account Claude can read (milton.armistead.tech).
- Grok's HCP agent set up to write the job cards. A prompt for it is in the weekly routine doc.
