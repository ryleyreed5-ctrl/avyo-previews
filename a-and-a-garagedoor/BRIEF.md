# A&A GarageDoor (Bakersfield, CA): preview brief

Slug: `a-and-a-garagedoor` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/a-and-a-garagedoor/

Checked 2026-12-19.

**Email hook:** I saw A&A GarageDoor has 141 Google reviews at 4.9 stars, but no website. _(audited 2026-12-19, see AUDIT.md)_

## Contact for the pitch
- **Email:** monicaaldaco@ymail.com
- **Where listed:** YellowPages https://www.yellowpages.com/bakersfield-ca/mip/a-a-garage-door-481017798 ("A & A Garage Door", "Email Business" mailto; Playwright got a 503 today, curl with a browser user agent got the page and the mailto). The YP listing is **claimed** (`mip_claimed`, "Claimed" badge) and shows the same phone (661) 380-6299 (plus cell (661) 679-2061). YP shows an older address, 5117 Canyon Peak Dr, Bakersfield 93307.
- **Tie to this shop: strong.** The **California CSLB** personnel search lists **ALDACO, MONICA (Bakersfield)** on license **1075142, A & A GARAGE DOOR**, associated since 04/26/2021, status active (cslb.ca.gov, checked today). That license's address and phone are the Google ones: 11105 Philip Place, Bakersfield, CA 93306, (661) 380-6299. The address is personal-looking (ymail) but it is on the claimed listing and matches a person on the license.
- **Owner:** **Monica.** CSLB lists Monica Aldaco on the partnership license (CSLB shows no title; it is a partnership), and a Google review (Elena Benavidez, a year ago) says "We recommend Mr. Beto and Mrs. Monica, owners of A&A Garage Door"; rlopezespitia661 (4 months ago) writes "Mónica and her team". "Hi Monica" is safe. Names are not on the page.

## Website status
- **None.** Google Maps (today): "Add website". YP "Visit Website" points to http://yp.com (placeholder). aandagaragedoor.com is an unrelated lead-gen/parked page (888 number). aagaragedoor.com is a St. Paul, MN company. aagaragedoorbakersfield.com NXDOMAIN.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name "A&A GarageDoor", 11105 Philip Pl, Bakersfield, CA 93306; +1 661-380-6299; category Garage door supplier | Google Maps, today |
| **4.9 stars, 141 reviews** | Google Maps mobile and desktop, today. Histogram 5★ 139, 4–2★ 0, 1★ 2 |
| Hours Mon–Sat 7 AM–5 PM, Sun closed | Google (YP claimed listing says "Open 24 Hours"; page uses Google and says call to confirm) |
| **CSLB license 1075142, C-61/D-28 (doors, gates and activating devices), active**, partnership, issued 04/26/2021, expires 04/30/2027 | CSLB License Detail (cslb.ca.gov), today; same address and phone as Google |
| New doors (insulated with window inserts; custom wood-look with horizontal windows) | YP Services "Garage door installs"; Karla Aldape; Michelle (2 weeks ago) |
| Garage door repair | YP Services "garage door repairs"; Erin Parra, Maya Zubia, Elena Benavidez |
| Openers: repair and installation; LiftMaster, Chamberlain | YP Services "Opener repair and installation"; YP Brands |
| Spring replacement | Google chip "garage door spring replacement" (4) |
| Sensors and remotes | Elena Benavidez ("a sensor was accidentally moved... remotes not working properly") |
| Tech comes out to measure | Karla Aldape ("They had a tech come out to take measurements") |
| Family owned and operated, serving new and existing clients | YP General Info (claimed): "We are a family owned and operated company... friendly service to our new and existing clients" |
| English and Spanish | YP Languages (claimed) |
| Check, debit, Visa, Mastercard, Discover | YP payment |

## Review quotes used (verbatim, Google Maps, first names only)
1. Erin: "Wonderful service! They responded right away and were able to squeeze me in between jobs and do the repair within an hour of my call. I highly recommend A & A!" (full; 5 months ago, 5★)
2. Michelle: "Absolutely love our new garage door! A&A Garage Door brought our vision to life with a custom wood-look garage door that completely transformed the exterior of our home. The modern design, beautiful wood finish, and horizontal windows were exactly what we were looking for." (first three sentences; 2 weeks ago, 5★)
3. Maya: "A&A Garage Door is very professional and friendly. They fixed my garage door in a timely manner and is working better than before, price was reasonable." (first two sentences; 11 months ago, 5★)
(rlopezespitia661's quote in the lead file was skipped: no first name.)

## Photos
None. Original inline SVG: a golden-hour Bakersfield scene with an arch sign reading BAKERSFIELD (a nod to the city's landmark arch sign), a house and a wood-look sectional door with a row of windows. No photos of people.

## Left out on purpose
- **Free estimates** (YP claimed: "Call for a FREE ESTIMATE!", amenity "Free local estimates"; Google chip "free quotes" 2): a sourced offer, but left off to avoid a promise that may be out of date. Easy to add if the owner confirms.
- **"Open 24 Hours"** (YP) and the 2017 YP review about an after-hours visit: no 24/7 or emergency claims.
- **"26 Years in Business"** (YP) vs CSLB license issued 2021: conflicting, not used.
- **Bond amount** on the CSLB record (has a dollar figure) and the workers'-comp exemption: not used.
- "Serving Bakersfield and surrounding areas" (YP): no service-area claim on the page.
- Pricing chips ("affordable pricing" 16, "fair pricing" 13): no price claims beyond Maya's verbatim words.
- YP's older address (5117 Canyon Peak Dr) not used; Google and CSLB agree on 11105 Philip Pl.
- Aldaco Garage Doors (a separate CSLB license, 1088356, at a different address): not linked to this business; not used.
- **Negative signals:** only 2 one-star reviews total; none among the 8 visible (all 5★; no sort).

## Design idea
"Golden-hour garage door": the hero is a charcoal sectional door (horizontal panel seams in CSS) with a sunset-orange gradient rule; the art is a Bakersfield arch sign over a house with a wood-look door. Chivo headings, Manrope body, amber call buttons. Hero badge shows the CSLB license. The form asks for the address and the job (repair, new door, opener, spring, sensors) instead of a vehicle. Sticky charcoal/amber call bar on phones.

## QA
Playwright 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1, 2026-12-19: no console errors, no horizontal scroll, 6 tel: links all `tel:+16613806299`, no "$" in the HTML, `noindex, nofollow`, og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/a-and-a-garagedoor/og.jpg), form shows "This is a preview. Call us at (661) 380-6299..." without navigating, call bar phones only. Contrast: amber-brown kicker darkened (was 4.15:1); scan now clean. Quotes verified verbatim. og.jpg 1200x630.


---

# Audit: a-and-a-garagedoor

Independent audit, 2026-12-19. Sources checked directly (Google Maps place page mobile + desktop, YellowPages mip page, curl + headless Chromium on every listed/guessed site, dns.google MX), not the builder's notes.

- **Verdict:** PASS
- **Google today:** 4.9 stars, 141 reviews (unchanged). Histogram 139/0/0/0/2.
- **Business:** Open. Google: A&A GarageDoor, 11105 Philip Pl, Bakersfield, CA 93306, +1 661-380-6299. CSLB lists the same name, address and phone.
- **Website check:** Google: no website. YP website field is just "http://yp.com" (junk). aandagaragedoor.com = parked lead-gen page with an 888 number; aagaragedoor.com = a St. Paul, MN company. No MapQuest listing found.
- **Verified email and source:** monicaaldaco@ymail.com - YP mip https://www.yellowpages.com/bakersfield-ca/mip/a-a-garage-door-481017798 (mailto; listing CLAIMED; phone (661) 380-6299 matches; YP street address is an older 5117 Canyon Peak Dr). CSLB personnel search: ALDACO, MONICA (Bakersfield) is currently associated with license 1075142 A & A GARAGE DOOR, active since 04/26/2021. Google review (Elena Benavidez): "Mr. Beto and Mrs. Monica, owners of A&A Garage Door"; rlopezespitia661: "Monica and her team". ymail.com MX OK.
- **Email strength:** strong
- **Final email hook line:** but no website.
- **Greeting name:** Monica (CSLB lists Monica Aldaco on the active license; a Google review calls her an owner).
- **Recent 1-2 star reviews:** Unknown recency (8 visible all 5 stars). Only 2 one-star total.

## Claims check
CSLB #1075142 verified on cslb.ca.gov 2026-12-19: A & A GARAGE DOOR, 11105 Philip Place, Bakersfield 93306, (661) 380-6299, Partnership, issued 04/26/2021, expires 04/30/2027, "current and active", C-61/D28 Doors, Gates and Activating Devices - matches the page. Services: installs/repairs/opener repair & installation (YP Services), LiftMaster/Chamberlain (YP brands), springs (topic 4), insulated door w/ window inserts + measuring (Karla), wood-look (Michelle), sensors/remotes (Elena). Family owned (YP description), English/Spanish (YP). Check/debit/Visa/MC/Discover (YP). Hours Mon-Sat 7-5 (Google). Quotes Erin, Michelle, Maya verbatim.

## Page rules
Page rules (Playwright, 390x844 iPhone 13 profile): noindex,nofollow present; og:image absolute https://ryleyreed5-ctrl.github.io/avyo-previews/a-and-a-garagedoor/og.jpg (1200x630); no "$" in HTML; all 6 tel: links = Google phone tel:+16613806299; form has no action, preventDefault, shows the "This is a preview. Call us at ..." message without navigating; scrollWidth 390 = clientWidth (no horizontal scroll); no console errors or failed requests.

## Edits made
None (license kept - verified).
