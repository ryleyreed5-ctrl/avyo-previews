# Basic Auto Repair (Ontario, CA): preview brief

Slug: `basic-auto-repair` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/basic-auto-repair/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (Playwright, iPhone 13 profile, ?hl=en). Name, address, phone, hours, website field and review topic chips re-read on the desktop place page the same day. Logged-out Maps shows a limited set of 8 reviews per place; every quote on the page was found verbatim in that text today. No "closed" banner on the place.

## Contact for the pitch
- **Email:** hgetahun@aol.com
- **Source:** YellowPages https://www.yellowpages.com/ontario-ca/mip/basic-auto-repair-8981506 ("Email Business" mailto, re-checked 2026-12-19). YP listing is **unclaimed**; phone (909) 984-8011 and hours match Google; YP still shows the old street number **810** E Holt Blvd. aol.com has MX.
- **Plausibly the shop's:** yes. "hgetahun" fits the owner's first initial (Henok), on the shop's own listing. Personal-style address; unclaimed listing.
- **Owner:** **Henok**. Jayna Williams' Google review: "Henok is the owne[r] and a fair man"; Google topic "honest owner" (2); several reviews name Henok (also spelled Hanok/Hennock). "Hi Henok" is safe.

## Website status
- **None.** Google Maps shows "Add website", no website field (2026-12-19). YP links only basicautorepair.localsearch.com. basicautorepair.com resolves but returns "502 upstream request failed" today (earlier a GoDaddy placeholder), with nothing tying it to this shop; basicautorepairontario.com: NXDOMAIN (dns.google today).
- **Email hook:** "No website at all: your Google listing shows "Add website", so your 115 Google reviews (4.8 stars) aren't on a page you own." (set by audit 2026-12-19, see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 803 E Holt Blvd, Ontario, CA 91764, +1 909-984-8011 | Google Maps https://www.google.com/maps/place/Basic+Auto+Repair/data=!4m7!3m6!1s0x80c33477592891d1:0xf893191059c49da7!8m2!3d34.0638897!4d-117.6389201!16s%2Fg%2F1v8gc9h_!19sChIJ0ZEoWXc0w4ARp53EWRAZk_g (desktop, 2026-12-19); YP same phone (old 810 address) |
| Google **4.8**, **115** reviews | Google Maps mobile page, iPhone profile, ?hl=en, 2026-12-19 |
| Hours Mon–Fri 8 AM–5 PM, Sat 8 AM–1 PM, Sun closed | Google Maps; YP agrees |
| New location across the street | Connie MK Reyes review ("New location right across the street"); Google topic "new location" (4); YP old 810 vs Google 803 |
| Smog checks / emission testing | YP categories Emissions Inspection Stations; YP General Info ("smog inspection ... emission testing") |
| Brakes | YP category Brake Repair; YP General Info |
| Radiators, one done in a day | Google topic "radiator repair" (2); Claudia Guerrero review |
| Starters & electrical | Google topic "starter replacement" (2); YP category Automobile Electric Service |
| Diagnosis explained, parts shown | Diana Cano review |
| Tune-ups, belts, routine maintenance | YP General Info |
| "Honest mechanic" 7, "honest staff" 3, "honest owner" 2 | Google topic chips, 2026-12-19 |
| Cash, check, Diners Club, Amex, debit, Discover, Mastercard, Visa | YP payment methods |

## Review quotes used (verbatim, Google Maps, first names only)
1. Diana (Diana Cano, a year ago): first three sentences.
2. Christopher (Christopher Garrison, 2 years ago): first four sentences (his "Hanok" spelling kept).
3. Nairobi (Nairobi Duran, a year ago): first five sentences.
4. (The lead file's WASTELANDER 909 quote was swapped: a handle. Jayna's was swapped for the "owne" typo.)

## Photos
None used (YP has two gallery images; Google photos are customer uploads). Original inline SVG: a Swiss-style grid poster with a black wrench across a big safety-yellow circle, "803 E HOLT" and "ONTARIO" in the corners. No stock photos, no people.

## Left out on purpose
- **Years in business:** YP says "serving Ontario since 1995" and "30 Years in Business"; reviewers say 20 and 23 years. Directory-only and not exact: no founding year on the page (Christopher's "20 years" is his own words in a quote).
- **Body repair & painting** (YP category only): not used.
- **"They back their work"** (Jayna): no warranty claim on the page.
- **Battery refund** (Google topic, 2) and **fleet accounts** (one review): not used.
- **Prices** (Google "fair pricing" 9; "labor rate is lower"): not used except inside Nairobi's own words.
- The section heading "Anything but basic" echoes a reviewer's line (WASTELANDER 909: "they are anything but basic") without quoting it.

## Design idea
"Anything but basic": a stark Swiss-grid look in off-white, black and safety yellow; Archivo Black caps with Archivo body, square corners, 3px black outlines, a black-on-yellow subtitle strip. The art is a grid poster with a geometric wrench. Yellow why-us band with outlined white cards. Sticky black/yellow call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_tools8a/qa/basic-auto-repair-mobile.png` and `../_tools8a/qa/basic-auto-repair-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 6, all `tel:+19099848011` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/basic-auto-repair/og.jpg).
- Form: submit is blocked (URL unchanged) and shows "This is a preview. Call us at (909) 984-8011." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its resolved background; gradients checked against their lightest stop): 0 items below 4.5:1 (3:1 for large text). Decorative SVG art and aria-hidden stars are excluded.
- og.jpg: 1200x630, the hero at 1440x756 (hero padding trimmed for the shot, animations off) scaled down.

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent check against primary sources (Google Maps via Playwright, YellowPages page fetched fresh, curl/browser on domains, dns.google MX). BRIEF.md was not relied on.

- **Verdict:** PASS-WITH-FIXES
- **Google rating today:** 4.8 from 115 reviews (mobile Maps place page, iPhone 13 profile, ?hl=en; desktop page agrees). Matches the page.
- **Verified email:** hgetahun@aol.com
- **Source:** YellowPages https://www.yellowpages.com/ontario-ca/mip/basic-auto-repair-8981506 (mailto, fetched 2026-12-19). UNCLAIMED listing; phone (909) 984-8011 matches, address is the OLD one (810 E Holt Blvd). aol MX ok. Owner per reviews is Henok (initial H matches), but no source confirms the surname Getahun.
- **Email strength:** WEAK (personal-name address; only tie is an unclaimed directory listing, though the "H" fits owner Henok)
- **Final email hook line:** No website at all: your Google listing shows "Add website", so your 115 Google reviews (4.8 stars) aren't on a page you own.
  - Replaced the stale-address hook with the simple no-website line (true today). The stale YP address (810 vs 803) is true but not needed.
- **Greeting name:** Henok (Jayna Williams review (3 years ago): "Henok is the owne[r]"; Connie MK Reyes (11 months ago): "Henok and his crew"; Google topic "honest owner".)

## Business check
Google Maps (2026-12-19): 803 E Holt Blvd, Ontario, CA 91764, +1 909-984-8011, Mon-Fri 8-5, Sat 8-1. Unclaimed on Google. Topic "new location" (4); review: "New location right across the street".

## Website check
Google shows "Add website". YP links only basicautorepair.localsearch.com (YP profile). basicautorepair.com: browser gets "502 upstream request failed" (no site; not proven theirs anyway). basicautorepairontario.com: does not resolve.

## Claims on the page
3 quotes verbatim (Diana first 3 sentences; Christopher first 4; Nairobi first 5). Chips match (honest mechanic 7, honest staff 3, honest owner 2, radiator repair 2, starter replacement 2, new location 4). Radiator in one day (Claudia Guerrero), shown replacement parts (Diana). Smog inspection, emission testing, brakes, tune-ups, belts, maintenance from YP description; electrical from YP category. Payment = YP. Hours = Google.

## Page rules
noindex,nofollow present; og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/basic-auto-repair/og.jpg); no "$" in HTML; 6 tel: links, all tel:+19099848011 (= Google phone); form submit blocked, URL unchanged, shows "This is a preview. Call us at (909) 984-8011."; scrollWidth 390 at 390px; 0 console/page errors on mobile (390x844) and desktop (1280x800). og.jpg 1200x630 present.

## Edits made
- None to index.html.
- og.jpg: not re-made (no edit touched the hero).

## Residual risk
"Smog checks" rests only on the YP description (unclaimed listing with the pre-move address); no Google review mentions smog. Not removed because it is traceable, but worth confirming with the owner.
