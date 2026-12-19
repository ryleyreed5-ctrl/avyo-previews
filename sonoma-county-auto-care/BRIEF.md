# Sonoma County Auto Care (Santa Rosa, CA): preview brief

Slug: `sonoma-county-auto-care` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/sonoma-county-auto-care/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (Playwright, iPhone 13 profile, ?hl=en). Name, address, phone, hours, website field and review topic chips re-read on the desktop place page the same day. Logged-out Maps shows a limited set of 8 reviews per place; every quote on the page was found verbatim in that text today. No "closed" banner on the place.

## Contact for the pitch
- **Email:** neighborhoodac@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/sebastopol-ca/mip/sonoma-county-auto-care-529583316 ("Email Business" mailto, re-checked 2026-12-19). YP listing is **claimed**, named "Sonoma County Auto Care", same phone (707) 823-3832, but its address is **3610 Gravenstein Hwy S, Sebastopol** (Google: 518 College Ave, Santa Rosa). gmail.com has MX.
- **Plausibly the shop's:** yes (claimed listing, same name and phone). Doubt: the local part "neighborhoodac" hints at an older name ("Neighborhood Auto Care"?); neighborhoodautocare.com is a GoDaddy for-sale page. Medium-strong.
- **Owner:** **Chris**. Shannon's Google review: "The owner, Chris, was very easy to talk with"; Google topic "trustworthy owner" (5). "Hi Chris" is safe.

## Website status
- **None.** Google Maps shows "Add website", no website field (2026-12-19). YP links only sonomacountyautocare.localsearch.com. sonomacountyautocare.com: NXDOMAIN; neighborhoodautocare.com: parked, for sale on GoDaddy (dns.google today).
- **Email hook:** "No website at all: your Google listing shows "Add website", so your 121 Google reviews (4.9 stars) aren't on a page you own." (set by audit 2026-12-19, see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 518 College Ave, Santa Rosa, CA 95404, +1 707-823-3832 | Google Maps https://www.google.com/maps/place/Sonoma+County+Auto+Care/data=!4m7!3m6!1s0x808436ebebf95765:0xd1e16e284cce9d17!8m2!3d38.4452393!4d-122.7168355!16s%2Fg%2F1vyswrph!19sChIJZVf56-s2hIARF53OTChu4dE (desktop, 2026-12-19); YP same name and phone (different address, see Left out) |
| Google **4.9**, **121** reviews | Google Maps mobile page, iPhone profile, ?hl=en, 2026-12-19 |
| Hours Mon–Fri 8 AM–5 PM, Sat–Sun closed | Google Maps (YP shows Sat 8–1; see Left out) |
| Auto repair (failed pulley on a honeymoon) | Ian Weber review |
| Oil changes | Google topic "oil change" (2); jessica astley review |
| Mileage services (60k service) | jessica astley review |
| Cars & trucks, whole households | Tina Boaz (truck), Jayson Challenger ("all of our cars") reviews |
| Honest, knowledgeable team | Google topics "honest staff" (7), "honest mechanic" (3), "knowledgeable team" (2) |
| "Trustworthy owner" 5, "courteous staff" 5 | Google topic chips, 2026-12-19 |
| Amex, Visa, Discover, Mastercard, checks, insurance | YP payment methods (claimed) |
| English and Spanish spoken | YP Languages (claimed) |

## Review quotes used (verbatim, Google Maps, first names only)
1. Jayson (Jayson Challenger, 5 months ago): first four sentences, verbatim (including his space before the comma and the all-caps shop name).
2. Ian (Ian Weber, a year ago): full review.
3. Shannon (Shannon, 3 months ago): first three sentences.
4. (The lead file's Anthony, Becca and Tina quotes were swapped: each centers on price, and Becca's misnames the shop "Auto Great".)

## Photos
None used (YP has two gallery images; Google photos are customer uploads). Original inline SVG: a round Sonoma County landscape (rolling hills, vineyard rows, a valley oak, a gold sun) over a wine-red "SANTA ROSA" band. No stock photos, no people.

## Left out on purpose
- **Address conflict:** YP (claimed) shows 3610 Gravenstein Hwy S, Sebastopol; Google shows 518 College Ave, Santa Rosa, and recent reviews say Santa Rosa. Page uses Google. Ask the owner whether the Sebastopol shop is closed.
- **Hours conflict:** YP adds Saturday 8 AM–1 PM; Google says closed Saturday. Page uses Google.
- **"10 Years in Business"** (YP) and "over 10 years" (Tina): no years on the page.
- **Towing** (the lead's auto-filled list): not in YP categories or reviews today. Not used.
- **Prices**: Google's biggest topic is "fair pricing" (15), plus "labor rate" (2). Not used.
- Owner Chris and staff (Scott, Lulu) are named only inside the quotes.

## Design idea
"Sonoma hills": a light cream hero with faint diagonal vine-row lines, Libre Baskerville headings in wine red with Nunito Sans body, olive and oak-gold accents. The art is a round hill-and-vineyard scene with an oak. Why-us cards with olive bottom rules; serif review quotes. Sticky wine/gold call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_tools8a/qa/sonoma-county-auto-care-mobile.png` and `../_tools8a/qa/sonoma-county-auto-care-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 6, all `tel:+17078233832` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/sonoma-county-auto-care/og.jpg).
- Form: submit is blocked (URL unchanged) and shows "This is a preview. Call us at (707) 823-3832." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its resolved background; gradients checked against their lightest stop): 0 items below 4.5:1 (3:1 for large text). Decorative SVG art and aria-hidden stars are excluded.
- og.jpg: 1200x630, the hero at 1440x756 (hero padding trimmed for the shot, animations off) scaled down.

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent check against primary sources (Google Maps via Playwright, YellowPages page fetched fresh, curl/browser on domains, dns.google MX). BRIEF.md was not relied on.

- **Verdict:** PASS-WITH-FIXES
- **Google rating today:** 4.9 from 121 reviews (mobile Maps place page, iPhone 13 profile, ?hl=en; desktop page agrees). Matches the page.
- **Verified email:** neighborhoodac@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/sebastopol-ca/mip/sonoma-county-auto-care-529583316 (mailto, fetched 2026-12-19). Listing is CLAIMED and titled "Sonoma County Auto Care", phone (707) 823-3832 = Google phone today, but it still shows the old address 3610 Gravenstein Hwy S (Sebastopol) and Saturday hours. gmail MX ok.
- **Email strength:** strong (moderate certainty): the claimed listing is in the CURRENT business name with the CURRENT phone, so the email was put there by Sonoma County Auto Care itself, not a different business. The shop is the same one that moved (same phone; YP "10 years in business"; a review says "using Sonoma auto for over 10 years"; Birdeye shows Sonoma County Auto Care 4.9/120 at the old Sebastopol address). "neighborhoodac" is likely an older name of the same owner's shop; no evidence of a different owner. Residual risk: the listing data is old, so the mailbox could be stale.
- **Final email hook line:** No website at all: your Google listing shows "Add website", so your 121 Google reviews (4.9 stars) aren't on a page you own.
  - Builder hook leaned on stale YP data; replaced with the simple no-website line, true today.
- **Greeting name:** Chris (Google reviews: Shannon (3 months ago) "The owner, Chris"; Dan Oxley (a year ago) "Chris, the owner".)

## Business check
Google Maps (2026-12-19): 518 College Ave, Santa Rosa, CA 95404, +1 707-823-3832, Mon-Fri 8-5, Sat/Sun closed. Owner Chris named in reviews.

## Website check
Google shows "Add website". sonomacountyautocare.com: does not resolve. sonomacountyautocare.localsearch.com (YP profile): 404. neighborhoodautocare.com: GoDaddy for-sale parking. neighborhoodac.com: HugeDomains for-sale.

## Claims on the page
3 quotes verbatim (Jayson first 4 sentences; Ian full; Shannon first 3). Chips match (trustworthy owner 5, honest staff 7, honest mechanic 3, courteous staff 5, oil change 2, knowledgeable team 2). Honeymoon pulley (Ian Weber), 60k service (jessica astley), truck (Tina Boaz), "all of our cars" (Jayson). Hours = Google.

## Page rules
noindex,nofollow present; og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/sonoma-county-auto-care/og.jpg); no "$" in HTML; 6 tel: links, all tel:+17078233832 (= Google phone); form submit blocked, URL unchanged, shows "This is a preview. Call us at (707) 823-3832."; scrollWidth 390 at 390px; 0 console/page errors on mobile (390x844) and desktop (1280x800). og.jpg 1200x630 present.

## Edits made
- Hours card: removed "Visa, Mastercard, Discover, American Express, checks and insurance accepted. English and Spanish spoken." Its only source is the YP listing that still shows the old Sebastopol address and old hours, so it may be out of date.
- og.jpg: not re-made (no edit touched the hero).

## Residual risk
Email mailbox could be stale (see strength).
