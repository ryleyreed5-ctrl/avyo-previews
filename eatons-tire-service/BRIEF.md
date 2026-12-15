# Eaton's Tire Service, Inc. (Fontana, CA): preview brief

Slug: `eatons-tire-service` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/eatons-tire-service/

Checked 2026-12-15.

## Contact for the pitch
- **Email:** renatomar@yahoo.com
- **Email source:** YellowPages listing "Eaton Tire Repair" https://www.yellowpages.com/fontana-ca/mip/eaton-tire-repair-30457437 ("Email Business" mailto link, re-checked today). Same address, 15319 Valley Blvd, and phone (909) 350-9970. The listing is marked "Claimed".
- **Owner first name:** not verified. The email suggests "Renato", but nothing confirms who that is. Facebook reviewers named Marcus and Alan Eaton show up on Birdeye; they may be family, but that is a guess. Use a neutral greeting.

## Website status
- Listed site usedtiresfontana.com does not resolve (NXDOMAIN, from the lead data). Google Maps listing shows no website.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 15319 Valley Blvd, Fontana, CA 92335, (909) 350-9970 | Google Maps https://www.google.com/maps/place/Eaton's+Tire+Service,+Inc./@34.0698786,-117.4708223,17z/data=!4m6!3m5!1s0x80c34b42530d685f:0x813957359b700037 ; Birdeye https://reviews.birdeye.com/eatons-tire-service-inc-156070542480499 |
| Google rating **4.6 from 352 reviews** | Birdeye (Google 352 as tallied there); Google Maps shows 4.6 |
| Established 1981; family-owned and operated; "friendly and knowledgeable tire experts"; mission "quality services that get you back on the road quickly"; "request an estimate" | Birdeye business description (written by the business) |
| "In Business Since 1981", "Se Habla Español", "New & Used Tires & Custom Wheels", "Most Cars & Trucks" | The shop's pole sign, YP gallery photo (photos/sign.jpg) |
| Tire repair | YP category "Tire Recap, Retread & Repair"; Renee's review ("tire repairs for emergency replacements") |
| Hours Mon–Fri 7 AM–5 PM, Sat 7 AM–4 PM, Sun closed | Birdeye hours; Google Maps shows Monday 7 AM–5 PM, which matches |

## Review quotes used (Facebook reviews shown on Birdeye, verbatim, first names only)
Source: https://reviews.birdeye.com/eatons-tire-service-inc-156070542480499
1. Eric: "I love this place, I’ve been coming here for years. Good prices on tires and always great work done. I’ve recommended this place to several friends who are all happy and very satisfied. Great employees as well." (cut: "Thanks guys! ERIC/RIALTO CA")
2. Renee: "My whole family has been coming here for all of our tire repairs for emergency replacements for as long as I can remember!" (first sentence of a longer review)
3. Luis: "Great service with affordable prices and all done fairly quick"
- These reviews are 7 to 10 years old. The current Google reviews could not be opened.

## Photos (URLs in photos/SOURCES.txt)
- photos/sign.jpg: pole sign "In Business Since 1981 / Se Habla Español / Eaton's Tire Service Inc." (YP gallery). Hero.
- photos/yard1.jpg, photos/yard2.jpg: stacks of tires under the canopy (YP gallery).
- photos/brakes.jpg: a vehicle on a floor jack with a wheel off (Google listing). **Cropped** to remove a readable license plate.
- Not used: a YP photo of an empty lot with a parked car, and a tire close-up.
- The YP photos are small (448–576 px wide) and several years old.

## Left out on purpose
- **"Road Service"**: it is printed on the old pole sign, but no current listing mentions it and the photo's age is unknown. Ask the owner.
- **Tire recap and retread**: only a YP category name. Not on the page.
- Weekday closing at 6 PM (YP says 7–6; Birdeye and Google say 7–5). The page uses 7–5.
- "More than 30 years of experience" (from the Birdeye text, now out of date). The page says "since 1981" instead.
- Brands (YP links to a Falken Twitter page; that does not show they sell Falken), owner name, warranties.

## Design idea
"1981 roadside" lane: Fontana-sky blue hero with a dashed-lane road along the bottom, the real 1981 pole sign in a white frame with a navy block shadow and a yellow "Se habla español" tag. Late-70s/early-80s red-orange-yellow racing stripes as the recurring motif (under the header, on service cards, in the kickers and on the phone call bar). Alfa Slab One headings with text shadow, Work Sans body text, pill buttons. A navy "since 1981" band with three stats. A three-photo gallery.

## QA
Playwright at 390x844 and 1280x800: no horizontal scroll, no console errors, all tel: links are +19093509970, form shows the preview message. The hero gradient was darkened after the first contrast check flagged white text at 3.1:1. It now passes. og.jpg is 1200x630 (hero). No prices; "prices" appears only inside quoted reviews.

## Audit 2026-12-15
Result: FIXED (small wording change).
- **Softened:** "Family-owned and operated on Valley Blvd for decades" became "Family-owned and operated, in business since 1981", and the hero chip "Family-owned on Valley Blvd" became "Family-owned & operated". The sources show 1981 and family-owned. Nothing shows the shop has been at Valley Blvd since 1981. og.jpg was re-rendered to match.
- **Re-checked and kept:** Since 1981 (two sources: the Birdeye business description "Established in 1981 ... family-owned and operated" and the pole sign "In Business Since 1981"); new and used tires, custom wheels, most cars and trucks, Se habla español (pole sign); 4.6 and 352 Google reviews (Birdeye: 4.6 overall, Google 352). Hours Mon–Fri 7–5, Sat 7–4, Sun closed: Birdeye and a Yelp-based Roadtrippers listing agree (the claimed YP listing says weekdays to 6, so the page uses the earlier closing time). The Eric, Renee and Luis quotes match Birdeye word for word, and the trims are marked in the brief. A Yelp review from Nov 2025 (seen in search) suggests the shop is still open.
- **Photos:** pass. sign/yard1/yard2 are in the YP gallery for this listing (the blob IDs match the live YP page). brakes.jpg has its plate cropped out. No faces, no prices.
- **Website:** none. usedtiresfontana.com and other likely domains are NXDOMAIN. eatonstire.com belongs to a different shop in St Helens, OR.
- **Email:** renatomar@yahoo.com, from the "Email Business" mailto on the *claimed* YP listing "Eaton Tire Repair" (same address and phone): https://www.yellowpages.com/fontana-ca/mip/eaton-tire-repair-30457437. yahoo.com has MX records.
- **Technical:** noindex is present; all 5 tel: links are +19093509970; no prices; the banner is present; og:image is the absolute URL; og.jpg is 1200x630 (404 live until pushed).

## Audit 2026-12-15 (counts)
- Google Maps mobile view (Playwright, iPhone 13), searched name + address on 2026-12-15: Google shows 4.6 stars from 345 reviews. Page said 352 (Birdeye tally). Updated every count in index.html (meta description, hero, why-us/reviews text) from 352 to 345; rating 4.6 unchanged. og.jpg re-rendered at 1200x630 with the new count. Note: the facts table above still records the earlier 352 figure; 345 is the current Google count.
