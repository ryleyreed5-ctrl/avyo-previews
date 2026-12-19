# Advanced Automotive Smog & Repair (Madera, CA): preview brief

Slug: `advanced-automotive-smog-and-repair` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/advanced-automotive-smog-and-repair/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (Playwright, iPhone 13 profile, ?hl=en). Name, address, phone, hours, website field and review topic chips re-read on the desktop place page the same day. Logged-out Maps shows a limited set of 8 reviews per place; every quote on the page was found verbatim in that text today. No "closed" banner on the place.

## Contact for the pitch
- **Email:** advanceautollc@att.net
- **Source:** YellowPages https://www.yellowpages.com/madera-ca/mip/advanced-automotive-smog-5601326 ("Email Business" mailto, re-checked 2026-12-19). YP listing ("Advanced Automotive Smog") is **unclaimed**; phone (559) 661-8744 and 311 S Pine St match Google. att.net has MX.
- **Plausibly the shop's:** yes ("advanceauto llc" fits the shop name; same phone/address). From an unclaimed directory listing only. Note the reviews themselves often write "Advance Automotive".
- **Owner:** **Vince** (and **Whitney**). Gina Thompson's Google review: "The shop owners, Vince and Whitney are awesome"; Ciera Good's review also names Vince. "Hi Vince" is safe; "Hi Vince and Whitney" also fine. Their names are not on the page.

## Website status
- **None.** Google Maps shows "Add website", no website field (2026-12-19). YP "Other Links" list **advanceautoparts.com** (the parts chain) and **advancedautomotivesmog.com**, which today is the site of a *different* shop, "Advanced Automotive Smog" in **Temecula** ((951) 296-1242, Land Rover/European focus). advancedautomotivesmogandrepair.com and advancedautosmogmadera.com: NXDOMAIN (dns.google today).
- **Email hook:** "You don't have a website yet, and your YellowPages listing sends people to two other companies' sites: Advance Auto Parts and a different smog shop in Temecula." (set by audit 2026-12-19, see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 311 S Pine St #106, Madera, CA 93637, +1 559-661-8744 | Google Maps https://www.google.com/maps/place/Advanced+Automotive+Smog+%26+Repair/data=!4m7!3m6!1s0x80940b8273814547:0xad7d04dcb27cad0b!8m2!3d36.9497032!4d-120.0732116!16s%2Fg%2F1x6q1_md!19sChIJR0WBc4ILlIARC618stwEfa0 (desktop, 2026-12-19); YP same phone and street |
| Google **4.8**, **130** reviews | Google Maps mobile page, iPhone profile, ?hl=en, 2026-12-19 |
| Hours Mon–Fri 8 AM–5 PM, Sat–Sun closed | Google Maps (YP says 9–5; see Left out) |
| Smog checks; "smog check" in 15 reviews; one family brings all three vehicles | Google topic chips; Deborah Alvarado review; YP categories Emissions Inspection Stations, YP Services "Smog Test & Repair" |
| Diagnosis, explained simply; "diagnosis" in 7 reviews | Google topic chip; Robert Sandoval review; YP Services "Diagnosis" |
| Engine replacement on a work truck within a week | Gina Thompson review |
| Pickups & diesels (Silverado 1500 diesel rattle; Ram intake and grid heater install) | Robert Sandoval and Ivan Garcia reviews |
| A/C service & tune-ups | YP Services/Products "AC Service, Tune-Ups"; YP category Automotive Tune Up Service |
| Brake lights & inspections | Google topics "brake light repair" (2), "vehicle inspection" (2) |
| "Family owned shop" 4, "family-like atmosphere" 4, "kind staff" 6, "nice technicians" 3 | Google topic chips, 2026-12-19 |
| Cash, check, debit, Amex, Mastercard, Visa | YP payment methods |

## Review quotes used (verbatim, Google Maps, first names only)
1. Gina (Gina Thompson, 4 months ago): first sentence.
2. Deborah (Deborah Alvarado, 5 months ago): first three sentences (her "Advance Automotive" and "for year now" kept as written).
3. Mark (Mark Dierberger, 5 months ago): full review.
4. (The lead file's Vstar 1601 quote was swapped: a handle, and the full review turns to prices.)

## Photos
None used (YP has no photos; Google photos are customer uploads). Original inline SVG: Madera orchard rows converging to a harvest sun with a smog-gauge needle, and a pickup in the foreground, under a "MADERA" plaque. No stock photos, no people.

## Left out on purpose
- **"ASE Certified"** and **"State of California Licensed Smog Check Inspection & Repair Station"**: YP Services/Associations text on an unclaimed listing only; not verified against BAR today. No certification or license claims on the page. Worth adding once confirmed.
- **"13 Years in Business"** (YP) vs. a reviewer who has come "since they opened" and mentions "previous ownership": no years on the page.
- **Hours conflict:** YP says Mon–Fri 9 AM–5 PM; Google says 8 AM–5 PM. Page uses Google.
- **Rides home or to work** (one review): not promised.
- **Prices** (Google topic "fair pricing" 9; Robert Sandoval, Vstar 1601): not used.
- Owner names Vince and Whitney, and staff (Cassandra, David, Chad): kept off the page.
- Not the same business as the existing `advanced-auto-smog` preview in avyo-previews (that one is in Visalia, different phone and address).

## Design idea
"Madera harvest": walnut-brown hero with a faint wood-grain stripe, Zilla Slab headings with Karla body, harvest-gold buttons and orchard-green accents ("madera" is Spanish for wood). The art is a square farm-country tile: orchard rows to the horizon, a gold sun with a gauge needle, a pickup. Why-us on walnut with gold-topped cream cards. Sticky brown/gold call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_tools8a/qa/advanced-automotive-smog-and-repair-mobile.png` and `../_tools8a/qa/advanced-automotive-smog-and-repair-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 6, all `tel:+15596618744` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/advanced-automotive-smog-and-repair/og.jpg).
- Form: submit is blocked (URL unchanged) and shows "This is a preview. Call us at (559) 661-8744." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its resolved background; gradients checked against their lightest stop): 0 items below 4.5:1 (3:1 for large text). Decorative SVG art and aria-hidden stars are excluded.
- og.jpg: 1200x630, the hero at 1440x756 (hero padding trimmed for the shot, animations off) scaled down.

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent check against primary sources (Google Maps via Playwright, YellowPages page fetched fresh, curl/browser on domains, dns.google MX). BRIEF.md was not relied on.

- **Verdict:** PASS-WITH-FIXES
- **Google rating today:** 4.8 from 130 reviews (mobile Maps place page, iPhone 13 profile, ?hl=en; desktop page agrees). Matches the page.
- **Verified email:** advanceautollc@att.net
- **Source:** YellowPages https://www.yellowpages.com/madera-ca/mip/advanced-automotive-smog-5601326 (mailto, fetched 2026-12-19). Unclaimed listing; phone (559) 661-8744 and 311 S Pine St match Google. att.net MX ok.
- **Email strength:** strong (business-style name "advanceauto llc", matching phone/address)
- **Final email hook line:** You don't have a website yet, and your YellowPages listing sends people to two other companies' sites: Advance Auto Parts and a different smog shop in Temecula.
  - Builder hook was true but wordy; rewritten in plain words. Verified today: YP links advanceautoparts.com and advancedautomotivesmog.com; the latter is a Temecula shop; Google shows "Add website".
- **Greeting name:** Vince (Gina Thompson's Google review (4 months ago): "The shop owners, Vince and Whitney". Could also use "Vince and Whitney".)

## Business check
Google Maps (2026-12-19): 311 S Pine St #106, Madera, CA 93637, +1 559-661-8744, Mon-Fri 8-5. Owner responds to reviews. Independent, family-owned (reviews).

## Website check
Google shows "Add website". YP "website" = advanceautoparts.com (parts chain) and YP "other link" = advancedautomotivesmog.com, which today is a DIFFERENT shop: "Advanced Automotive Smog | Auto Repair & Smog Check in Temecula", phone (951) 296-1242 (Netlify site). advancedautomotivesmogandrepair.com, advancedautomotivemadera.com: do not resolve.

## Claims on the page
3 quotes verbatim (Gina first sentence; Deborah first 3 sentences; Mark full). Chips match (smog check 15, family owned shop 4, family-like atmosphere 4, kind staff 6, nice technicians 3, diagnosis 7, brake light repair 2, vehicle inspection 2). Engine replaced within a week (Gina), Silverado 1500 rattle (Robert Sandoval), three vehicles for smog (Deborah). AC service/tune-ups from YP Services. Payment = YP. Hours = Google.

## Page rules
noindex,nofollow present; og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/advanced-automotive-smog-and-repair/og.jpg); no "$" in HTML; 6 tel: links, all tel:+15596618744 (= Google phone); form submit blocked, URL unchanged, shows "This is a preview. Call us at (559) 661-8744."; scrollWidth 390 at 390px; 0 console/page errors on mobile (390x844) and desktop (1280x800). og.jpg 1200x630 present.

## Edits made
- Service card "Pickups & diesels": removed "on a Ram" from "an intake and grid heater install on a Ram". Ivan Garcia's review says "Banks Monster Ram intake" (a product name); it never says the truck is a Ram.
- og.jpg: not re-made (no edit touched the hero).

## Residual risk
None after fix.
