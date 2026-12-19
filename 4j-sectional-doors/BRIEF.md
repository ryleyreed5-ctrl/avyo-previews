# 4J Sectional Doors (Ripon, CA): preview brief

Slug: `4j-sectional-doors` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/4j-sectional-doors/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (Playwright, iPhone 13 profile, ?hl=en). Name, address, phone, hours, website field and review topic chips re-read on the desktop place page the same day. Logged-out Maps shows a limited set of 8 reviews per place; every quote on the page was found verbatim in that text today. No "closed" banner on the place.

## Contact for the pitch
- **Email:** 4jsectionaldoors@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/ripon-ca/mip/4j-sectional-doors-21975756 ("Email Business" mailto, re-checked 2026-12-19). YP listing is **claimed**; main phone (209) 456-0607 matches Google; YP also lists an extra phone (925) 383-8428 and the street as 517 **W** Shasta Ave. gmail.com has MX.
- **Plausibly the business's:** yes, the mailbox is the business name on a claimed listing. Strong.
- **Owner:** not clearly named. Reviews name **Jeff** as the person who does the work ("Jeff (and 1 helper) was the one doing the actual work"), but none says owner. "Hi Jeff" is likely right but not confirmed.

## Website status
- **None.** Google Maps shows "Add website", no website field (2026-12-19). YP links only 4jsectionaldoors.localsearch.com. 4jsectionaldoors.com: NXDOMAIN (dns.google today).
- **Email hook:** "No website at all: your Google listing shows "Add website", so your 118 Google reviews (5.0 stars) aren't on a page you own." (set by audit 2026-12-19, see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 517 Shasta Ave, Ripon, CA 95366, +1 209-456-0607; category Garage door supplier | Google Maps https://www.google.com/maps/place/4J+Sectional+Doors/data=!4m7!3m6!1s0x2b731306c513e63f:0xae4ab5c72f0c9928!8m2!3d37.7514671!4d-121.1301107!16s%2Fg%2F11rxp5cy91!19sChIJP-YTxQYTcysRKJkML8e1Sq4 (desktop, 2026-12-19); YP (517 W Shasta Ave, same phone) |
| Google **5.0**, **118** reviews | Google Maps mobile page, iPhone profile, ?hl=en, 2026-12-19 |
| Open every day 7 AM–7 PM | Google Maps (YP says 24 hours; see Left out) |
| Garage door repair; same-day visits | Algera Jones, Joshua McBride, Laura Walker (Sunday evening), William Pearson reviews; Google topic "quick repair" (3) |
| Springs & torsion conversions | Google topic "spring repair" (4); Joshua McBride (broken spring), Bernardo Reyes (complete torsion conversion) |
| Openers incl. LiftMaster and direct-drive motors for low ceilings | Google topic "LiftMaster openers" (2); Marissa Mertes (opener replaced); Gerald Daniels (3 doors, direct drive motors, low ceiling) |
| New sectional doors, help choosing | Google topics "sectional doors" (4), "new garage doors" (2), "door selection" (2); Gerald Daniels; YP category Garage Doors & Openers |
| Door maintenance and tips | Joshua McBride ("door maintenance"); Denton Texas (recommendations to preserve the door) |
| "Knowledgeable contractor" 5, "craftsmanship" 4 | Google topic chips, 2026-12-19 |
| Visa, Mastercard, debit | YP payment methods (claimed) |

## Review quotes used (verbatim, Google Maps, first names only)
1. William (William Pearson, 2 months ago): first five sentences (stops before the price sentence).
2. Laura (Laura Walker, 5 months ago): first two sentences.
3. Marissa (Marissa Mertes, 11 months ago): first three sentences.
4. (The lead file's Algera and Bernardo quotes are fine but were swapped for ones that show the Sunday call-out and the opener work.)

## Photos
None used (YP has none; Google photos are customer uploads). Original inline SVG: a house outline with a four-panel sectional garage door and an almond-blossom branch across the gable (Ripon, almond country), "RIPON" lettered on it. No stock photos, no people.

## Left out on purpose
- **Hours conflict:** YP (claimed) says "Open 24 Hours"; Google says 7 AM–7 PM daily. Page uses Google.
- **Extra phone (925) 383-8428** (YP) and the "W" in 517 W Shasta Ave: not used; page uses Google's phone and address.
- **Prices** (Google topic "competitive pricing" 10; several reviews compare prices): not used.
- **Service area**: none stated by a source, so the page only says "around Ripon" and shows the Google address.
- Jeff's name appears only inside quotes.

## Design idea
"Almond blossom": blush-pink hero striped like garage door panels, Outfit headings with Libre Franklin body, bark-brown buttons and leaf-green numbers. The art is a house with a white four-panel sectional door and an almond branch in bloom. Soft white cards with shadows; the form asks for address or cross streets instead of a vehicle. Sticky brown/pink call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_tools8a/qa/4j-sectional-doors-mobile.png` and `../_tools8a/qa/4j-sectional-doors-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 6, all `tel:+12094560607` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/4j-sectional-doors/og.jpg).
- Form: submit is blocked (URL unchanged) and shows "This is a preview. Call us at (209) 456-0607." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its resolved background; gradients checked against their lightest stop): 0 items below 4.5:1 (3:1 for large text). Decorative SVG art and aria-hidden stars are excluded.
- og.jpg: 1200x630, the hero at 1440x756 (hero padding trimmed for the shot, animations off) scaled down.

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent check against primary sources (Google Maps via Playwright, YellowPages page fetched fresh, curl/browser on domains, dns.google MX). BRIEF.md was not relied on.

- **Verdict:** PASS-WITH-FIXES
- **Google rating today:** 5.0 from 118 reviews (mobile Maps place page, iPhone 13 profile, ?hl=en; desktop page agrees). Matches the page.
- **Verified email:** 4jsectionaldoors@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/ripon-ca/mip/4j-sectional-doors-21975756 (mailto, fetched 2026-12-19). CLAIMED listing, phone (209) 456-0607 matches Google (YP also lists an extra (925) number). gmail MX ok.
- **Email strength:** strong (business-name address on a claimed listing)
- **Final email hook line:** No website at all: your Google listing shows "Add website", so your 118 Google reviews (5.0 stars) aren't on a page you own.
  - Builder hook said "nowhere to send people except your Google listing" (not literal; they also have a YP listing). Rewritten to the plain no-website line, true today.
- **Greeting name:** Jeff (Google "Response from the owner" replies are signed "Jeff" (e.g. 2 months ago); reviews also name Jeff.)

## Business check
Google Maps (2026-12-19): 517 Shasta Ave, Ripon, CA 95366, +1 209-456-0607, open daily 7 AM-7 PM. Owner replies to reviews, signed "Jeff".

## Website check
Google shows "Add website". YP links only 4jsectionaldoors.localsearch.com (YP profile). 4jsectionaldoors.com, 4jdoors.com: do not resolve.

## Claims on the page
3 quotes verbatim (William first 5 sentences; Laura first sentence-pair; Marissa first 3). Chips match (knowledgeable contractor 5, craftsmanship 4, quick repair 3, LiftMaster openers 2, spring repair 4, door selection 2, new garage doors 2). Torsion conversion (Bernardo Reyes), direct-drive motors for low ceiling (Gerald Daniels), same-day (Algera Jones, Joshua McBride), maintenance tips (Denton Texas). Payment = YP claimed. Hours = Google.

## Page rules
noindex,nofollow present; og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/4j-sectional-doors/og.jpg); no "$" in HTML; 6 tel: links, all tel:+12094560607 (= Google phone); form submit blocked, URL unchanged, shows "This is a preview. Call us at (209) 456-0607."; scrollWidth 390 at 390px; 0 console/page errors on mobile (390x844) and desktop (1280x800). og.jpg 1200x630 present.

## Edits made
- None to index.html.
- og.jpg: not re-made (no edit touched the hero).

## Residual risk
None found.
