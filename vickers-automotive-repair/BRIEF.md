# Vickers Automotive Repair (Davis, CA): preview brief

Slug: `vickers-automotive-repair` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/vickers-automotive-repair/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (Playwright, iPhone 13 profile, ?hl=en). Name, address, phone, hours, website field and review topic chips re-read on the desktop place page the same day. Logged-out Maps shows a limited set of 8 reviews per place; every quote on the page was found verbatim in that text today. No "closed" banner on the place.

## Contact for the pitch
- **Email:** vickersautomotive@att.net
- **Source:** YellowPages https://www.yellowpages.com/davis-ca/mip/vickers-automotive-repair-461595799 ("Email Business" mailto, re-checked 2026-12-19). YP listing is **unclaimed**. Same name, 975 Olive Dr, and (530) 750-1900 (the Google number) as a listed phone. Oddity: YP's main dial number is (847) 870-0117 (an Illinois number, also shown as "Fax"); ignore it. att.net has MX.
- **Plausibly the shop's:** yes, the mailbox is the shop name. From an unclaimed directory listing only.
- **Owner:** not named. Reviews name Mark (runs the related "Vickers Tow"), David (mechanic) and "the lovely ladies at the front". "Family-run" per Google topics. Use "Hi Vickers team".

## Website status
- **None.** Google Maps shows "Add website", no website field (2026-12-19). YP links only vickersautomotiverepair.localsearch.com. vickersautomotiverepair.com and vickersauto.com: NXDOMAIN; vickersautomotive.com resolves but returns 403 Forbidden (openresty), no site, and nothing ties it to the shop (dns.google today).
- **Email hook:** "No website at all: your Google listing shows "Add website", so your 132 Google reviews (4.8 stars) aren't on a page you own." (set by audit 2026-12-19, see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 975 Olive Dr Ste A, Davis, CA 95616, +1 530-750-1900 | Google Maps https://www.google.com/maps/place/Vickers+Automotive+Repair/data=!4m7!3m6!1s0x8085297264fa8d0b:0xb2988619cc1606f9!8m2!3d38.5405049!4d-121.739658!16s%2Fg%2F1tz71mch!19sChIJC436ZHIphYAR-QYWzBmGmLI (desktop, 2026-12-19); YP same street and phone |
| Google **4.8**, **132** reviews | Google Maps mobile page, iPhone profile, ?hl=en, 2026-12-19 |
| Hours Mon–Fri 8 AM–5:30 PM, Sat–Sun closed | Google Maps; YP "Mon - Fri: 8:00 am - 5:30 pm" agrees |
| Family-run | Google topic "family-run business" (5); YP General Info "Family Owned and Operated"; Chris Griesemer review ("this family prioritizes service") |
| Check-engine diagnosis (truck powering down) | Google topic "check engine light diagnosis" (4); Ryan Brandt review; YP category Automobile Diagnostic Service |
| Alternators & headlamps (hard-to-reach bulbs) | Google topics "headlamp replacement" (3), "alternator replacement" (2); Chris Griesemer review; YP Automobile Electric Service |
| A/C & heating | Google topic "a/c installation & repair" (2); YP category A/C Service & Repair; YP description "AC/Heating" |
| Brakes | YP category Brake Repair; YP description "Brakes" |
| Oil changes & tune-ups | YP category Auto Oil & Lube; YP description "Oil Changes", "Tune-Ups" |
| Guards & shields, same day | Lawrence Lee (guard beneath vehicle) and lea yahsharala (weather shield, same-day) reviews |
| "Kind staff" 11, "honest mechanic" 4 | Google topic chips, 2026-12-19 |
| Visa, Mastercard, Discover | YP payment methods |

## Review quotes used (verbatim, Google Maps, first names only)
1. Lisa (Lisa Diaz, 4 months ago): first sentence.
2. Lea (lea yahsharala, 7 months ago): full review.
3. Lawrence (Lawrence Lee, a month ago): full review.
4. (The lead file's Luna and Sophia Caster quotes are about Mark and the towing company, so they were swapped for repair-shop reviews.)

## Photos
None used (YP has no photos; Google photos are customer uploads). Original inline SVG: a round "Vickers" badge with a line-drawn bicycle above a green bike lane marked OLIVE DR · DAVIS (Davis bike-city nod). No stock photos, no people.

## Left out on purpose
- **Towing.** Reviews describe "Vickers Tow" (Mark) towing cars to the shop, but Google and YP don't list towing for this place. Not offered on the page; worth asking the owner.
- **"Certified Technicians"** and **"Serving Davis and Yolo County"**: YP description only (unclaimed). No certification or service-area claims on the page.
- **Transmissions, fuel injection, truck service, engines**: YP categories/description only; left off to keep six well-supported cards.
- **Free inspection / free headlamp labor** (Google topic "free inspection" 2; Chris Griesemer): no free-service promises on the page.
- **Prices**: Chris Griesemer's dealer labor comparison and Lisa Diaz's story about another shop's prices. Lisa's quote uses only her first sentence.
- Staff names (Mark, David): not used.

## Design idea
"Bike City": deep teal hero with a green bike lane and white dashed stripe running along its bottom, Bricolage Grotesque headings with Source Sans 3 body, mustard pill buttons. The art is a cream roundel with a line-drawn bicycle (spoked wheels) and the shop name. Why-us cards with dashed green borders on a pale sage band. Sticky teal/mustard call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_tools8a/qa/vickers-automotive-repair-mobile.png` and `../_tools8a/qa/vickers-automotive-repair-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 6, all `tel:+15307501900` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/vickers-automotive-repair/og.jpg).
- Form: submit is blocked (URL unchanged) and shows "This is a preview. Call us at (530) 750-1900." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its resolved background; gradients checked against their lightest stop): 0 items below 4.5:1 (3:1 for large text). Decorative SVG art and aria-hidden stars are excluded.
- og.jpg: 1200x630, the hero at 1440x756 (hero padding trimmed for the shot, animations off) scaled down.

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent check against primary sources (Google Maps via Playwright, YellowPages page fetched fresh, curl/browser on domains, dns.google MX). BRIEF.md was not relied on.

- **Verdict:** PASS
- **Google rating today:** 4.8 from 132 reviews (mobile Maps place page, iPhone 13 profile, ?hl=en; desktop page agrees). Matches the page.
- **Verified email:** vickersautomotive@att.net
- **Source:** YellowPages https://www.yellowpages.com/davis-ca/mip/vickers-automotive-repair-461595799 (mailto, fetched 2026-12-19). Listing unclaimed, but name and 975 Olive Dr, Davis match, and its main phone is (530) 750-1900 = Google. The Illinois number (847) 870-0117 is listed only as the FAX, not the main number. att.net MX ok.
- **Email strength:** strong (business-name address; same name, address and main phone)
- **Final email hook line:** No website at all: your Google listing shows "Add website", so your 132 Google reviews (4.8 stars) aren't on a page you own.
  - Builder hook literally true today. Kept.
- **Greeting name:** none (Reviews name John, Jennifer, Cindy, David (mechanic) and Mark (tow company); none is called the owner.)

## Business check
Google Maps (desktop + mobile, 2026-12-19): Vickers Automotive Repair, 975 Olive Dr Ste A, Davis, CA 95616, +1 530-750-1900, Mon-Fri 8-5:30. No closed banner. Family-run independent shop (YP "Family Owned and Operated", Google topic "family-run business" 5).

## Website check
Google shows "Add website". YP links only vickersautomotiverepair.localsearch.com (YP directory profile). vickersautomotive.com: 403 Forbidden from a parking IP (208.91.197.27), browser times out; not a site. vickersautomotiverepair.com, vickersauto.com: do not resolve.

## Claims on the page
3 quotes verbatim (Lisa Diaz first sentence; lea yahsharala full; Lawrence Lee full). Chips match (kind staff 11, family-run business 5, honest mechanic 4, check engine light diagnosis 4, headlamp 3, alternator 2, a/c 2). Truck powering down (Ryan Brandt), hard-to-reach headlamp (Chris Griesemer), weather shield same day (lea), guard (Lawrence). Brakes, oil changes, tune-ups, AC/heating, electrical from YP description. Visa/MC/Discover = YP. Hours = Google.

## Page rules
noindex,nofollow present; og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/vickers-automotive-repair/og.jpg); no "$" in HTML; 6 tel: links, all tel:+15307501900 (= Google phone); form submit blocked, URL unchanged, shows "This is a preview. Call us at (530) 750-1900."; scrollWidth 390 at 390px; 0 console/page errors on mobile (390x844) and desktop (1280x800). og.jpg 1200x630 present.

## Edits made
- None to index.html.
- og.jpg: not re-made (no edit touched the hero).

## Residual risk
None found.
