# Transmission City (Fresno, CA): preview brief

Slug: `transmission-city` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/transmission-city/

Checked 2026-12-19.

**Email hook:** I saw Transmission City has 371 Google reviews at 4.5 stars, but no website on your Google listing. _(audited 2026-12-19, see AUDIT.md)_

## Contact for the pitch
- **Email:** info@transmissioncity.net
- **Where listed:** YellowPages https://www.yellowpages.com/fresno-ca/mip/transmission-city-21943776 ("Email Business" mailto, re-checked today). YP listing is **unclaimed** (`mip_unclaimed`). Same address (509 N Maple Ave) and phone (559) 251-3300; YP also lists extra phone (559) 761-1470.
- **Tie to this shop:** the domain transmissioncity.net matches the business name and has MX records, but it has **no website** (no A record; dns.google status NOERROR with no answer). Nothing else ties the domain to this shop beyond the unclaimed YP listing. transmissioncity.com is a HugeDomains for-sale page (not shown to be theirs).
- **Owner:** not confirmed. Reviews name "Tony" and "Tony Jr." (Vincente Ferreyra, Ruthina Estrada, Danny Sanchez); owner replies on Google are signed by no one. Yelp photo captions on MapQuest mention "MR TONY CHAVEZ". No source clearly says Tony owns it, so no owner name. Safe greeting: "Hi Tony" is plausible but unconfirmed; use "Hi Transmission City team".

## Website status
- **None.** Google Maps (today): "Add website", no website field. YP links only its directory microsite transmissioncityca.localsearch.com (YP/Thryv page). transmissioncity.net: no web host. Hook "but no website" is true.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 509 N Maple Ave, Fresno, CA 93702; +1 559-251-3300 | Google Maps place page, today |
| **4.5 stars, 371 reviews** | Google Maps mobile (iPhone profile) and desktop, today. Histogram 5★ 290, 4★ 38, 3★ 4, 2★ 6, 1★ 33 |
| Hours Mon–Fri 7 AM–4 PM, Sat–Sun closed (call to confirm) | Google shows Mon–Wed 7 AM–4 PM and Christmas holiday hours for Thu Dec 24 (7 AM–12 PM) and Fri Dec 25 (closed); MapQuest https://www.mapquest.com/us/california/transmission-city-284356980 shows Mon–Fri 7 am–4 pm, Sat–Sun closed. Holiday hours shown on the page. |
| Transmission diagnosis and repair (cars, vans, trucks) | YP category "Auto Transmission"; reviews Danny Sanchez, Vincente Ferreyra (truck), Ruthina Estrada (van), Peyton Dunn |
| Torque converter and rear main seal | richard tavares |
| Engine installation and exchange | YP category "Auto Engines Installation & Exchange" |
| Diagnostics, check engine light | Magic World Party Rentals review (diagnostic, options explained); Vincente (check engine light); Danny (dealership couldn't find the problem) |
| Wheel alignment | Vincente Ferreyra ("Transmission, Alignment") |
| Oil changes | Google About tab "Offerings: Oil change" |
| Appointments recommended | Google About tab ("Appointment required" and "Appointments recommended" both shown; page says "recommended") |
| Visa, Mastercard, Discover, debit, tap-to-pay | YP payment (Discover, Mastercard, Visa); Google About (credit, debit, NFC mobile payments) |

## Review quotes used (verbatim, Google Maps, first names only)
1. Danny: "Great service from Transmission City. The Dealership couldn't figure out what was wrong with my transmission. I was recommended to Transmission City, and good thing I did. Tony Thank you Very MUCH!!! And also your Team!" (full; edited 5 months ago, 5★)
2. Peyton: "I brought my transmission out of my car their turn around was quick their staff was friendly and informative the next time I need transmission work done I know where I'll be taking my business" (full; 2 months ago, 5★)
3. Ruthina: "My van has never ran better!! They kept me informed from start to finish. I recommend them highly!" (first three sentences; 5 months ago, 5★)

## Photos
None. Original inline SVG planetary gearset (sun gear, three planet gears, toothed ring) on an oxblood hero, plus a P-R-N-D shift-gate motif under the name.

## Left out on purpose
- **Smog checks** (in the lead file): the only mention is Helene's review saying they told her what to do *before taking it to smog*, which suggests smog is done elsewhere. Not listed.
- **YP and localsearch hours** (Mon–Fri 7:30 am–5 pm, Sat 8 am–1 pm) disagree with Google/MapQuest; Google used, page says call to confirm.
- **"30 Years in Business"** (YP badge, unclaimed) and MapQuest's AI-generated blurb ("over 19 years of experience", "locally owned"): conflicting and not first-party; not used.
- Google "Know before you go" AI notes (cars washed before pickup; wait times vary): not used.
- Car washed before pickup (Helene): not used. Payment plans ("worked with me on paying"): not used.
- **Negative signals:** 33 one-star and 6 two-star reviews (about 10% of 371). A Google review-summary line reads "These people quoted me $6,000 made me wait 3 weeks to diagnose my car." The 8 reviews logged-out Maps shows are all 5★ (no sort available), so recent low reviews may exist. A 2018 YP review (1★) complains about the front office.

## Design idea
"Shift gate": oxblood-red hero with fine diagonal hatching, condensed uppercase Saira Condensed headings, signal-yellow call buttons, a planetary-gear illustration, and a P-R-N-D gate (D lit) under the name. Dark oxblood why-us tiles with yellow numbers, service cards with a red left rail. Sticky dark-red/yellow call bar on phones.

## QA
Playwright 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1, 2026-12-19: no console errors, no horizontal scroll, 6 tel: links all `tel:+15592513300`, no "$" in the HTML, `noindex, nofollow`, og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/transmission-city/og.jpg), form shows "This is a preview. Call us at (559) 251-3300..." without navigating, call bar phones only, contrast scan clean (all ≥ 4.5:1). The hero rating shows 4.5 stars as a partial-star meter. Quotes verified verbatim against today's Google text. og.jpg 1200x630.


---

# Audit: transmission-city

Independent audit, 2026-12-19. Sources checked directly (Google Maps place page mobile + desktop, YellowPages mip page, curl + headless Chromium on every listed/guessed site, dns.google MX), not the builder's notes.

- **Verdict:** PASS (hook rewritten)
- **Google today:** 4.5 stars, 371 reviews (unchanged). Histogram 290/38/4/6/33.
- **Business:** Open. Google: Transmission City, 509 N Maple Ave, Fresno, CA 93702, +1 559-251-3300. Independent shop.
- **Website check:** Google: no website. YP website field -> transmissioncityca.localsearch.com: a YP/Thryv auto-generated one-page profile (name, phone, hours, 3 old reviews) - loads, but it is a directory stub, not a shop website. MapQuest lists www.transmissioncity.net - does not resolve (NXDOMAIN), does not load. transmissioncity.com is a HugeDomains for-sale page. Because the YP stub loads, the hook says "no website on your Google listing" rather than a flat "no website".
- **Verified email and source:** info@transmissioncity.net - YP mip https://www.yellowpages.com/fresno-ca/mip/transmission-city-21943776 (mailto; listing unclaimed; same phone/address). Domain transmissioncity.net has MX (Cloudflare email routing) and MapQuest lists that domain as the shop's website. Also on the YP localsearch stub (same YP source family).
- **Email strength:** strong (business domain email, domain also tied to the shop on MapQuest)
- **Final email hook line:** but no website on your Google listing.
- **Greeting name:** none (Tony / Tony Jr. named in reviews; no source says owner).
- **Recent 1-2 star reviews:** Unknown recency (8 visible reviews all 5 stars). 33 one-star + 6 two-star in total. Review summary snippet: "These people quoted me $6,000 made me wait 3 weeks to diagnose my car."

## Claims check
All checked: transmission repair (topic 14), torque converter + rear main seal (richard), engine installation & exchange (YP category), diagnostics/check engine (Vincente, Magic World, topic 11), alignment (Vincente, topic), oil change (Google Offerings). Tony/Tony Jr. (Ruthina, Vincente); dealership couldn't find it (Danny). Appointments recommended (Google About). Visa/MC/Discover (YP), debit + NFC (Google). Hours: Google Mon-Wed 7-4, Thu Dec 24 7-12, Fri Dec 25 closed; MapQuest Mon-Fri 7-4 Sat/Sun closed - matches page note. Quotes Danny, Peyton, Ruthina verbatim.

## Page rules
Page rules (Playwright, 390x844 iPhone 13 profile): noindex,nofollow present; og:image absolute https://ryleyreed5-ctrl.github.io/avyo-previews/transmission-city/og.jpg (1200x630); no "$" in HTML; all 6 tel: links = Google phone tel:+15592513300; form has no action, preventDefault, shows the "This is a preview. Call us at ..." message without navigating; scrollWidth 390 = clientWidth (no horizontal scroll); no console errors or failed requests.

## Edits made
index.html: none. BRIEF.md hook rewritten (was "but no website." - a YP-made page does load, so scoped to Google).
