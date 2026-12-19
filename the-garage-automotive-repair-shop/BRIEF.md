# The Garage Automotive Repair Shop (Tehachapi, CA): preview brief

Slug: `the-garage-automotive-repair-shop` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/the-garage-automotive-repair-shop/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (Playwright, iPhone 13 profile, ?hl=en). Name, address, phone, hours, website field and review topic chips re-read on the desktop place page the same day. Logged-out Maps shows a limited set of 8 reviews per place; every quote on the page was found verbatim in that text today. No "closed" banner on the place.

## Contact for the pitch
- **Email:** the1garage@yahoo.com
- **Source:** YellowPages https://www.yellowpages.com/tehachapi-ca/mip/the-garage-483301874 ("Email Business" mailto, re-checked 2026-12-19). YP listing is **claimed** (shown as "The Garage"); YP phone (661) 823-1833 and street 431 N Green St Ste D match Google. yahoo.com has MX.
- **Plausibly the shop's:** yes (claimed listing, same phone and address). Generic mailbox, not a business domain.
- **Owner:** not named in any source I found. Reviews name "Amy" (front desk/staff); no owner. Use "Hi there" or "Hi, team at The Garage".

## Website status
- **None.** Google Maps place page shows "Add website" and no website field (2026-12-19). YP links only its directory microsite thegarageca.localsearch.com. thegarageautomotiverepairshop.com and thegarageca.com: NXDOMAIN (dns.google today).
- **Email hook:** "No website at all: your Google listing shows "Add website", so your 144 Google reviews (4.8 stars) aren't on a page you own." (set by audit 2026-12-19, see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 431 N Green St D, Tehachapi, CA 93561, +1 661-823-1833 | Google Maps https://www.google.com/maps/place/The+Garage+Automotive+Repair+Shop/data=!4m7!3m6!1s0x80c1f7c9e67e2963:0x7759216833ea9e5d!8m2!3d35.1362439!4d-118.4469716!16s%2Fg%2F1tfrxrbb!19sChIJYyl-5sn3wYARXZ7qM2ghWXc (desktop, 2026-12-19); YP (same phone, 431 N Green St Ste D) |
| Google **4.8**, **144** reviews | Google Maps mobile page, iPhone profile, ?hl=en, 2026-12-19 |
| Hours Mon–Fri 8 AM–5 PM, Sat–Sun closed; "Holiday hours may differ" | Google Maps hours table (Thursday is Christmas Eve, "Hours might differ") |
| Diagnostics (coolant warning, Nissan problem) | Google topic "problem diagnosis" (2); reviews Kelsey Sigrest (coolant notification, sensor), YUnG NINO (Nissan), Gypsy van Melle Seaton (fast diagnostic) |
| Transmission work, incl. travelers passing through | Google topic "transmission work" (2); William Dewey, Gypsy van Melle Seaton reviews |
| A/C inspections | Google topic "ac inspection" (2); W B review (AC inspection) |
| Oil changes & tire rotation | Google topics "oil change" (2), "tire rotation" (2); YP category Auto Oil & Lube |
| Alternator install (F350), sensor problems | Blake Booth review (alternator on F350); Kelsey Sigrest (sensor malfunction) |
| "Friendly staff" topic in 42 reviews | Google Maps reviews tab topic chips, 2026-12-19 |
| Travelers helped (transmission passing through; Vegas rental coolant warning) | Gypsy van Melle Seaton and Kelsey Sigrest reviews |
| Check, cash, all major credit cards | YP payment methods (claimed listing) |

## Review quotes used (verbatim, Google Maps, first names only)
1. Gypsy (Gypsy van Melle Seaton, 5 months ago): first three sentences.
2. William (William Dewey, 4 months ago): full review text.
3. Tiffany (Tiffany C, a year ago): full review.
4. (The lead file's YUnG NINO quote was swapped out: a handle, not a first name, and it is mostly about prices.)

## Photos
None used (YP gallery has one small image; Google photos are customer uploads). Original inline SVG: Tehachapi Pass ridgelines with three slowly turning wind turbines and a small garage with a "THE GARAGE" sign. No stock photos, no people.

## Left out on purpose
- **Smog checks.** The lead's trade said "auto repair & smog", but neither Google nor YP says smog; YP only has the category "Automobile Inspection Stations & Services". Not claimed on the page.
- **YP hours** say Mon–Fri 8:30 AM–5 PM; Google says 8 AM–5 PM. The page uses Google's hours. Worth confirming with the owner.
- **Veteran's discount** (one review, 2 years ago) and **waived diagnostic fees** (Google "Know before you go" summary, W B and Kelsey reviews): not promised on the page.
- **Prices**: "BEST Prices in town", "best price I could find", Google's "straightforward estimates" summary. No pricing claims on the page (the Tiffany quote's "prices are fair" is her own words).
- Electrical repair, wheel alignment, general "inspections" (lead's auto-filled list): no review or category support found today. Not used.
- Staff name Amy (W B review): not used.

## Design idea
"Tehachapi Pass": a slate-blue sky gradient hero with a jagged ridge silhouette along the bottom edge, Big Shoulders Display condensed caps (highway-sign feel) with Work Sans body, sunset-orange buttons. Art: wind turbines (blades rotate slowly; off for reduced motion) on the ridges above a little garage. Why-us cards on dark slate; orange top rules on service cards. Sticky slate/orange call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_tools8a/qa/the-garage-automotive-repair-shop-mobile.png` and `../_tools8a/qa/the-garage-automotive-repair-shop-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 6, all `tel:+16618231833` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/the-garage-automotive-repair-shop/og.jpg).
- Form: submit is blocked (URL unchanged) and shows "This is a preview. Call us at (661) 823-1833." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its resolved background; gradients checked against their lightest stop): 0 items below 4.5:1 (3:1 for large text). Decorative SVG art and aria-hidden stars are excluded.
- og.jpg: 1200x630, the hero at 1440x756 (hero padding trimmed for the shot, animations off) scaled down.

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent check against primary sources (Google Maps via Playwright, YellowPages page fetched fresh, curl/browser on domains, dns.google MX). BRIEF.md was not relied on.

- **Verdict:** PASS-WITH-FIXES
- **Google rating today:** 4.8 from 144 reviews (mobile Maps place page, iPhone 13 profile, ?hl=en; desktop page agrees). Matches the page.
- **Verified email:** the1garage@yahoo.com
- **Source:** YellowPages https://www.yellowpages.com/tehachapi-ca/mip/the-garage-483301874 ("Email Business" mailto, fetched 2026-12-19). Listing is CLAIMED, name "The Garage", phone (661) 823-1833 and 431 N Green St Ste D match Google. yahoo.com MX ok.
- **Email strength:** strong (business-style handle on a claimed listing with matching phone/address)
- **Final email hook line:** No website at all: your Google listing shows "Add website", so your 144 Google reviews (4.8 stars) aren't on a page you own.
  - Builder hook is literally true today (Google shows "Add website", 144 reviews, 4.8). Kept as is.
- **Greeting name:** none (No source names the owner (Amy is front-desk staff in a review).)

## Business check
Google Maps place page (desktop + iPhone 13 mobile, ?hl=en, 2026-12-19): same name, 431 N Green St D, Tehachapi, CA 93561, +1 661-823-1833, hours Mon-Fri 8-5, Sat/Sun closed. No closed banner. Unclaimed on Google ("Claim this business"), independent shop.

## Website check
Google shows "Add website" (no website field). YP links only its YP directory microsite thegarageca.localsearch.com (a YellowPages profile page, not the shop's own site). thegarageautomotiverepairshop.com, thegarageca.com, thegaragetehachapi.com: do not resolve.

## Claims on the page
All 3 quotes verbatim on Google (Gypsy van Melle Seaton: first 3 sentences; William Dewey: full; Tiffany C: full), first names only. Topic chips match today (friendly staff 42, transmission work 2, problem diagnosis 2, ac inspection 2, oil change 2, tire rotation 2). Alternator on F350 (Blake Booth), coolant warning on Vegas rental/sensor (Kelsey Sigrest), Nissan (YUnG NINO). Hours = Google. Payment (check, cash, all major credit cards) = YP claimed listing.

## Page rules
noindex,nofollow present; og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/the-garage-automotive-repair-shop/og.jpg); no "$" in HTML; 6 tel: links, all tel:+16618231833 (= Google phone); form submit blocked, URL unchanged, shows "This is a preview. Call us at (661) 823-1833."; scrollWidth 390 at 390px; 0 console/page errors on mobile (390x844) and desktop (1280x800). og.jpg 1200x630 present.

## Edits made
- Why-us card "Travelers helped too": "Reviewers include a family whose transmission gave out passing through" -> "Reviewers include travelers whose transmission gave out passing through". Gypsy's review says "we"/"us", never "family".
- og.jpg: not re-made (no edit touched the hero).

## Residual risk
YP hours say 8:30 AM; page uses Google's 8 AM.
