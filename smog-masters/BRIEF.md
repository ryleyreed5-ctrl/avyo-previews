# Smogmasters (Smog Masters), Anderson CA: preview brief

Slug: `smog-masters` · Preview URL: https://ryleyreed5-ctrl.github.io/avyo-previews/smog-masters/
Built 2026-12-04.

## Website status (re-checked 2026-12-04)
- Google Maps listing (https://www.google.com/maps/place/Smogmasters/@40.4640862,-122.3222119,17z) shows **no website** and an "Add website" prompt.
- `kaammauto.com` (YP "Other Link"): Google DNS-over-HTTPS returns NXDOMAIN (status 3) for A, MX and NS, so the domain is unregistered.
- `smogmasters.com` (on Birdeye): DNS returns SERVFAIL (status 2) and curl cannot connect, so no page loads.
- Web searches for the name plus Anderson and Highway 273 found only directories (Superpages, emissions.org). No working business-owned site and no Yelp or Facebook page.
- The business is open: there is a 5-star Google review from 2 weeks ago, and Google shows normal weekday hours.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name "Smogmasters" (Google and YP); "Smog Masters" (Birdeye); the sign reads "SMOGMASTERS II, Store 3" | Google listing; https://www.yellowpages.com/anderson-ca/mip/smogmasters-17968534; Birdeye; Google listing photos g1/g5 |
| Address 6060 CA-273 (6060 State Highway 273), Anderson, CA 96007 | Google listing; YP; Birdeye https://reviews.birdeye.com/smog-masters-156069484728286 |
| Phone (530) 378-2222 | Google listing; YP; Birdeye; shop sign (photo g1) |
| Google rating 4.7 from 305 reviews (Google today). Birdeye shows Google (315), total 316. | Google listing 2026-12-04; Birdeye |
| Category: Smog inspection station | Google listing |
| State of California licensed Smog Check station, **Test & Repair** (wall sign; a second sign reads "Inspection & Repair Station") | Google listing photos g5/g6 |
| Services from the shop's sign: engine repairs, tune-ups, brakes, smog, diagnostics, computerized engine analysis | Google listing photos g1/g5/g6 |
| Services from the small signs: oil change and filter, radiator and water pumps, air conditioning | Google listing photo g5 |
| Mufflers and exhaust systems (YP category) | YP listing |
| Hours Mon–Fri 8:00 am–5:00 pm, Sat–Sun closed | YP listing. Google mostly agrees (Mon/Tue/Thu 8–5, Sat/Sun closed) but shows Wed 9–5 and Fri "8 AM–12 AM", which looks like a data error. Birdeye shows Sat 8 am–midnight, which conflicts. The site shows Mon–Fri 8–5 and tells people to call to confirm. |
| Payment: Discover, all major credit cards, Amex, Mastercard, Visa | YP listing |
| "46 Years in Business" | YP listing |
| Appointment suggested ("appointment needed"); customers report quick visits (~10 minutes) | Google reviews by Scott P. and Antonio W. |
| Extra YP numbers: fax (530) 378-1777, phone (530) 378-1092 | YP (not used on the site) |

Owner name: **not found**. The DCA/BAR license lookup (search.dca.ca.gov) is behind a Cloudflare challenge from this environment, so I did not get the license number or owner, and the page shows no license number.

## Review quotes used (verbatim, Google, first name only)
1. Gabriel (5★, 2 weeks ago): "I have brought them my cars for years. They are straight up and honest. Fast, excellent service, and very knowledgeable. I highly recommend them!"
2. Scott (5★, 5 months ago): "Moved here from down south and needed my first smog. On recommendation from a friend, found the hands down best smog service of my life." (the first two sentences of his review)
3. Rocco (5★, 3 years ago): "They are the Masters of smog, I've been going here for many years now! Yesterday I arrived a little early and was finnished before my appointment time." (his spelling is kept)

## Email
- `kars@kaammauto.com`, from the YellowPages listing https://www.yellowpages.com/anderson-ca/mip/smogmasters-17968534 (the "Email Business" link; I decoded the Cloudflare-protected mailto). That listing matches this business: name Smogmasters, 6060 State Highway 273, (530) 378-2222.
- **Caveat:** kaammauto.com does not exist in DNS (NXDOMAIN, no MX), so mail to it will bounce. Treat this as a **phone-first lead**: call (530) 378-2222 or stop by the shop.

## Photos (all from the Google listing, saved locally; see photos/SOURCES.txt)
- `g6.jpg`: long storefront with bays. Used in the hero as `hero.jpg`, a crop that removes the photographer's car mirror, and in the gallery.
- `g5.jpg`: bay and office with the main sign and small service signs (gallery, wide). The license plate on the car in the bay is cut off by the frame and can't be read.
- `g1.jpg`: the main sign and office door against blue sky (gallery).
- Deleted: g2 (a customer's Mini in a lot, not clearly this shop), g7 (readable NJ license plate), g3 and g4 (duplicates).

## Design idea
"Highway 273" roadside-sign language, matched to the shop's own blue steel building. Overpass (a typeface based on US highway signage) with Overpass Mono labels. The palette is the siding blue, night navy and reflective amber. A spade-shaped "HWY 273" route shield serves as the logo mark. Services are blue highway service-sign tiles labeled "EXIT 02…08", with the smog check tile set apart in navy and a red check like the state Smog Check sign. "Why us" uses yellow diamond warning-sign icons. The request form looks like a perforated inspection slip. This differs from advanced-auto-smog (green fields, Bricolage) and from the other auto previews. Tugwell Roofing, the other Anderson lead, has no page yet.

## QA
Checked with Playwright at 390x844 and 1280x800. No horizontal scroll. The phone call bar shows only on mobile. The form submit shows the exact preview message. Hero text sits on an 80–95% navy overlay (contrast is well above 4.5:1). og.jpg is 1200x630.

## Fact audit (2026-12-04)
- Re-checked: YP listing (hours, 46 years, payment, Mufflers & Exhaust category, mailto kars@kaammauto.com), Birdeye (4.7, Google 315 / 316 total), Google Maps data (4.7 from 305 reviews; the Gabriel, Scott and Rocco quotes are verbatim and all 5 stars; a second review says "in and out in less than 10 minutes"). kaammauto.com is still NXDOMAIN.
- The page keeps 305 because Google itself shows 305 today. Birdeye's 315 is an older count.
- Softened: "the bays out back" became "the bays", "What Anderson drivers say" became "What drivers say", and the hero line now reads "Reviewers mention smog checks done in about ten minutes."
