# Valley Muffler & Radiator (La Puente, CA): preview brief

Slug: `valley-muffler-and-radiator` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/valley-muffler-and-radiator/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (Playwright, iPhone 13 profile, ?hl=en). Name, address, phone, hours, website field and review topic chips re-read on the desktop place page the same day. Logged-out Maps shows a limited set of 8 reviews per place; every quote on the page was found verbatim in that text today. No "closed" banner on the place.

## Contact for the pitch
- **Email:** igarcia101@hotmail.com
- **Source:** YellowPages https://www.yellowpages.com/la-puente-ca/mip/valley-muffler-radiator-465952301 ("Email Business" mailto, re-checked 2026-12-19). YP listing is **unclaimed**; phone (626) 336-4420, 13602 Valley Blvd and hours all match Google. hotmail.com has MX.
- **Plausibly the shop's:** probably, but it is a **personal-looking address** (I. Garcia) on an unclaimed listing; nothing else ties it to the shop. Treat as medium strength.
- **Owner:** not named. Reviews name "Ricky the Manager" / Rick, Johnny and "the supervisor". Use "Hi Valley Muffler team" (or "Hi Rick" if you want the manager).

## Website status
- **None.** Google Maps shows "Add website", no website field (2026-12-19). YP links only valleymufflerradiator.localsearch.com. valleymufflerandradiator.com and valleymufflerradiator.com: NXDOMAIN (dns.google today).
- **Email hook:** "No website at all: your Google listing shows "Add website", so your 127 Google reviews (4.7 stars) aren't on a page you own." (set by audit 2026-12-19, see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 13602 Valley Blvd, La Puente, CA 91746, +1 626-336-4420 | Google Maps https://www.google.com/maps/place/Valley+Muffler+%26+Radiator/data=!4m7!3m6!1s0x80c2d6e035f18aa1:0xa3fddb2ee2fa333!8m2!3d34.0468878!4d-117.9927272!16s%2Fg%2F1tmz7646!19sChIJoYrxNeDWwoARM6Mv7rLdPwo (desktop, 2026-12-19; Google's address line reads "13602 East, 13602 Valley Blvd", shown cleaned up); YP "13602 Valley Blvd" |
| Google **4.7**, **127** reviews | Google Maps mobile page, iPhone profile, ?hl=en, 2026-12-19 |
| Hours Mon–Fri 8 AM–6 PM, Sat 8 AM–3 PM, Sun closed | Google Maps; YP agrees |
| Mufflers & tail pipes; "muffler work" top topic (8) | Google topic chips; YP General Info ("stock mufflers and tail pipes"); Rick Guzman, Erik Justin Dojillo, Emil Wolfe reviews |
| OBD II catalytic converters, converter guards | YP General Info; Google topic "catalytic converter" (4); Rick Guzman review (catalytic converter guard) |
| Custom duals & headers, welds | YP General Info ("custom duals ... headers"); Emil Wolfe review (custom exhaust, welds) |
| Radiators & coolant flushes | Google topic "radiator work" (3); Jaron Andersen review (flushed the whole system twice) |
| Oxygen sensors | YP General Info |
| Foreign, domestic & classic ('75 Caprice, '83 Malibu wagon) | YP General Info ("foreign or domestic vehicles"); Evander Prebot review |
| Muffler fix in 15 minutes or less; swap in 30 | Rick Guzman and Erik Justin Dojillo reviews |
| Family-run | Google topic "family run business" (2); Evander Prebot review |
| Mastercard, Visa, Amex | YP payment methods |

## Review quotes used (verbatim, Google Maps, first names only)
1. Emil (Emil Wolfe, 6 years ago): full review.
2. Evander (Evander Prebot, a year ago): first two sentences.
3. Erik (Erik Justin Dojillo, 3 years ago): first two sentences.
4. (The lead file's quotes from Rick Guzman, Im2Lost and Jaron Andersen were swapped: all three end on price, and Im2Lost is a handle.)

## Photos
None used (YP gallery has one image; Google photos are customer uploads). Original inline SVG: two chrome exhaust pipes with heat-tint bands (gold to blue) and a "VALLEY BLVD" plate. No stock photos, no people.

## Left out on purpose
- **Straight pipes / catalytic converter deletes** (Evander's review mentions both on a '75 Caprice): not on the page (not street-legal in CA as a general offer). His quote uses only the first two sentences.
- **Pick-up from home** (Jaron Andersen, one review): not promised.
- **Prices** ("good price", "affordable", "a little more expensive"): not used.
- Staff names (Rick/Ricky, Johnny): not used.
- Google's odd address string "13602 East, 13602 Valley Blvd": shown as "13602 Valley Blvd" (matches YP). The map link uses name + address.

## Design idea
"Chrome on Valley Blvd": near-black hero with a heat-tint stripe (gold, orange, violet, blue) along the bottom, Saira Condensed caps with Saira body, flame-orange buttons, a brushed-chrome rating badge. The art is a pair of chrome tailpipes with heat-blued sections. Service cards with a thick black left rule; dark why-us band. Sticky black/orange call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_tools8a/qa/valley-muffler-and-radiator-mobile.png` and `../_tools8a/qa/valley-muffler-and-radiator-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 6, all `tel:+16263364420` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/valley-muffler-and-radiator/og.jpg).
- Form: submit is blocked (URL unchanged) and shows "This is a preview. Call us at (626) 336-4420." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its resolved background; gradients checked against their lightest stop): 0 items below 4.5:1 (3:1 for large text). Decorative SVG art and aria-hidden stars are excluded.
- og.jpg: 1200x630, the hero at 1440x756 (hero padding trimmed for the shot, animations off) scaled down.

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent check against primary sources (Google Maps via Playwright, YellowPages page fetched fresh, curl/browser on domains, dns.google MX). BRIEF.md was not relied on.

- **Verdict:** PASS-WITH-FIXES
- **Google rating today:** 4.7 from 127 reviews (mobile Maps place page, iPhone 13 profile, ?hl=en; desktop page agrees). Matches the page.
- **Verified email:** igarcia101@hotmail.com
- **Source:** YellowPages https://www.yellowpages.com/la-puente-ca/mip/valley-muffler-radiator-465952301 (mailto, fetched 2026-12-19). Listing UNCLAIMED; phone (626) 336-4420 and 13602 Valley Blvd match. hotmail MX ok. No other source ties "I. Garcia" to the shop (web search found no owner name; reviews name Ricky/Rick the manager and Johnny).
- **Email strength:** WEAK (personal-looking name address; only tie is an unclaimed directory listing)
- **Final email hook line:** No website at all: your Google listing shows "Add website", so your 127 Google reviews (4.7 stars) aren't on a page you own.
  - Builder hook true today. Kept.
- **Greeting name:** none ("Ricky the Manager" (review, 4 years ago) is a manager, not named owner.)

## Business check
Google Maps (2026-12-19): 13602 Valley Blvd, La Puente, CA 91746, +1 626-336-4420, Mon-Fri 8-6, Sat 8-3. Independent, family-run per reviews.

## Website check
Google shows "Add website". YP links only valleymufflerradiator.localsearch.com (YP profile). valleymufflerandradiator.com, valleymufflerradiator.com: do not resolve. valleymuffler.com: an unrelated "A Brand New Domain!" link page.

## Claims on the page
3 quotes verbatim (Emil full; Evander first 2 sentences; Erik first 2). Chips match (muffler work 8, catalytic converter 4, family run business 2, radiator work 3). 15-min muffler fix (Rick Guzman), 30-min swap (Erik), coolant flush (Jaron Andersen), '75 Caprice / '83 Malibu (Evander). Converters, tail pipes, duals, O2 sensors, headers, foreign/domestic from YP description. Payment = YP. Hours = Google.

## Page rules
noindex,nofollow present; og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/valley-muffler-and-radiator/og.jpg); no "$" in HTML; 6 tel: links, all tel:+16263364420 (= Google phone); form submit blocked, URL unchanged, shows "This is a preview. Call us at (626) 336-4420."; scrollWidth 390 at 390px; 0 console/page errors on mobile (390x844) and desktop (1280x800). og.jpg 1200x630 present.

## Edits made
- Service card "Custom duals & headers": "with welds reviewers notice" -> "with welds one reviewer compared to a fine bicycle's". Only one review (Emil Wolfe) mentions welds.
- og.jpg: not re-made (no edit touched the hero).

## Residual risk
Email is weak: may be a personal or old address. Consider calling instead or sending with low expectations.
