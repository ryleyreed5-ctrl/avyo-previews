# Airco Smog (Lake Elsinore, CA): preview brief

Slug: `airco-smog` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/airco-smog/

Checked 2026-12-15.

## Contact for the pitch
- **Email:** aircosmog@outlook.com
- **Email source:** YellowPages listing https://www.yellowpages.com/lake-elsinore-ca/mip/airco-smog-7928995 ("Email Business" mailto link, re-checked today). Same phone (951) 245-9762 and address 16790 Saint Charles.
- **Name to use:** "Steve" is named in a Google review ("Steve is the best"). That does not show he is the owner. Use "Hi Steve" only if you are comfortable; a neutral greeting is safer.

## Website status
- The old Google Business Site airco-smog.business.site returns 404 (Google shut those down). The Google Maps listing has no website and shows "Add website".

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name (Google: "Airco Smog Inc."), 16790 St Charles Pl, Ste B, Lake Elsinore, CA 92530, (951) 245-9762 | Google Maps https://www.google.com/maps/place/Airco+Smog+Inc./@33.6836758,-117.3681129,17z/data=!4m6!3m5!1s0x80dc975de5f5b6b3:0x9e6b35b8b48344b8 ; Birdeye https://reviews.birdeye.com/airco-smog-156041530602840 (Ste B; "B" is also on the door in the photo) |
| Google rating **4.8 from 231 reviews** | Birdeye (Google 231); Google Maps shows 4.8 |
| Category: smog inspection station | Google Maps |
| **Test-only** smog station, **STAR certified** | The shop's own signs in its Google listing photo: "AIRCO SMOG TEST ONLY", banner "SMOG CHECK · AIRCO SMOG · STAR Certified · TEST ONLY", window sign "Airco · Test only smog center" |
| Hours Mon–Fri 8 AM–5 PM, Sat 8 AM–2 PM, Sun closed | Birdeye and YP agree; Google Maps shows Monday 8 AM–5 PM |
| 21 years in business ("21+" on the page) | YP "21 Years in Business" |
| Wheelchair accessible | YP amenity "Wheelchair accessible"; Google shows the accessibility icon |
| Cash, check, debit, Visa, Mastercard, Amex, Discover, Diners Club | YP "Payment method" |
| No appointment needed / quick visits | Customer reviews (Mark, Ricky, Jennifer), presented as "customers say" |

## Review quotes used (Google reviews shown on Birdeye, verbatim, first names only)
Source: https://reviews.birdeye.com/airco-smog-156041530602840
1. Anthony: "Steve is the best, always get our vehicles in and out. Fair priced and great service."
2. Jennifer: "This place was great. Think it's my second time using them. The young man that assisted me was very pleasant. Was in and out in 15 minutes." (cut: "Got to love it")
3. Mark: "They are so professional and the office was a welcoming place to wait in. Very reasonable prices as well..No appointments needed, first come first serve" (the middle of his review; the opening line and last line were cut)
4. Ricky: "Great service. I take all of my cars here. Mostly just drop in and not a long wait."

## Photos
- photos/shop.jpg: the storefront with the "Airco Smog Test Only" lettering and the "Smog Check / STAR Certified" banner (Google listing). **License plates on the van and the pickup are blurred**, and so is a person in the office doorway. URL in photos/SOURCES.txt.

## Left out on purpose
- **Emission repair and auto repair.** YP lists "Emission Repair" and "Auto Repair & Service" as categories, but the shop's signs say TEST ONLY, and test-only stations do not repair. Both are left out.
- **"State of California Licensed"** (small window sign): no licence number is visible and it was not checked with BAR. Left out.
- The second phone (951) 471-8903 and the fax on YP. Owner name, warranties, any pass guarantee.
- A small "New & used tires / flat tire repair / wheels" sign in the photo seems to belong to a neighbour. Not used.

## Design idea
"Clean air over the lake": light sky-blue gradient hero with layered lake-wave SVGs along the bottom, Lexend headings (italic for "Smog", echoing their italic Airco logo) and Nunito Sans body text, soft rounded 18–24px corners, red call buttons taken from their banner. Signature pieces: a wave-and-checkmark logo, a green emissions gauge next to the rating, a white "STAR certified · Test-only station" stamp on the photo, and a navy "In and out" band with four stats (21+ years, 15 min, 0 appointments, accessible). Four review cards with initial avatars.

## QA
Playwright at 390x844 and 1280x800: no horizontal scroll, no console errors, all tel: links are +19512459762, form shows the preview message. The star color was darkened to #9a5c00 after the contrast check flagged 3.99:1. It now passes. og.jpg is 1200x630 (hero). No prices; "priced"/"prices" appear only inside quoted reviews.

## Audit 2026-12-15
Result: FIXED (one claim removed, photo edited).
- **STAR certified is now verified with BAR:** the station report card https://www.bar.ca.gov/star/report/station?id=302818 shows AIRCO SMOG INC, TEST ONLY, Current STAR Status CERTIFIED. The DCA license https://search.dca.ca.gov/profile/1310/TC/302818/ is "Smog Station - Test Only", Valid until June 30, 2027. The service text now cites BAR instead of "as it says on our sign".
- **Removed "21+ years in business / more than two decades".** The YP badge says 21 years and MapQuest's generated summary says "since 2002". But the earlier license (TC 264112, "AIRCO SMOG") was **cancelled** (expired Feb 28, 2023), and the current "AIRCO SMOG INC" license dates from about 2022. That points to a change of entity or ownership, so a tenure claim is risky. The stat now reads "STAR · Certified station · Licensed by the state as a test-only smog station".
- **Softened:** the wheelchair card text "Easy access to our office and waiting area" (not sourced) became "Need a hand when you arrive? Just let us know." The "Wheelchair accessible" heading stays (YP amenity).
- **Photo:** shop.jpg had a **readable plate on the white Subaru** (left). It is now pixelated and blurred. The pickup and van plates and the person in the doorway were already blurred. og.jpg was re-rendered.
- **Re-checked and kept:** hours Mon–Fri 8–5, Sat 8–2 (YP, Birdeye, MapQuest); payment methods (YP); 4.8 and 231 Google (Birdeye). All four quotes match Birdeye word for word (Mark's is a marked excerpt).
- **Website:** none. airco-smog.business.site returns 404; aircosmog.com/.net and aircosmoginc.com are NXDOMAIN; YP shows "Add Website".
- **Email:** aircosmog@outlook.com, from the "Email Business" mailto on YP https://www.yellowpages.com/lake-elsinore-ca/mip/airco-smog-7928995 (listing not marked claimed; the address matches the business name). outlook.com has MX records.
- **Technical:** noindex is present; all 5 tel: links are +19512459762; no prices; the banner is present; og:image is the absolute URL; og.jpg is 1200x630 (404 live until pushed).

## Audit 2026-12-15 (counts)
- Google Maps mobile view (Playwright, iPhone 13), searched name + address on 2026-12-15: Google shows 4.8 stars from 215 reviews. Page said 231 (Birdeye tally). Updated every count in index.html (meta description, hero, why-us/reviews text) from 231 to 215; rating 4.8 unchanged. og.jpg re-rendered at 1200x630 with the new count. Note: the facts table above still records the earlier 231 figure; 215 is the current Google count.
