# Master-Tech (Woodland, CA): preview brief

Slug: `master-tech` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/master-tech/

Checked 2026-12-19.

## Contact for the pitch
- **Email (batch lead):** ezresen@sbcglobal.net
- **Source:** YellowPages https://www.yellowpages.com/woodland-ca/mip/master-tech-9339668 (listing is **claimed**). Re-checked today: the YP listing carries **three** addresses, the "Email Business" mailto **ezresen@sbcglobal.net** plus two "Other Emails": **richcruz1966@sbcglobal.net** and **visit_chiapas@yahoo.com** (decoded from the page's protected-email links). sbcglobal.net has MX.
- **DOUBT (auditor decides):** nothing public ties "ezresen" to the shop (web searches for the address return nothing). **richcruz1966@sbcglobal.net matches the BBB-listed CEO, Mr. Richard Cruz** (https://www.bbb.org/us/ca/woodland/profile/auto-repair/master-tech-1156-33009443), so it is the more likely owner inbox. visit_chiapas@yahoo.com looks unrelated. Suggest the auditor picks richcruz1966@ or sends to both sbcglobal addresses.
- **Owner:** **Richard** (Mr. Richard Cruz, CEO, per the BBB profile, opened today). "Hi Richard" is safe. Not on the page.

## Website status
- **Broken.** Google Maps place page (logged out, today) shows "Add website", no website field. The claimed YP listing links **www.mastertechauto.com**, which today returns HTTP 404 "SITE NOT FOUND" (Duda/multiscreensite placeholder; DNS CNAME to s.multiscreensite.com). mastertechwoodland.com: NXDOMAIN. mastertech.com is an unrelated company.
- Email hook: **"The website on your YellowPages listing, mastertechauto.com, shows 'Site not found', and Google lists no website for you."**

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name Master-Tech, 60 W Main St, Woodland, CA 95695, (530) 668-1340 | Google Maps place page (link in batch file, `?hl=en`), today; YP and BBB same phone and address |
| Google rating **4.3**, **172** reviews | Google Maps, iPhone 13 mobile page and desktop, today (5★ 119, 4★ 21, 3★ 10, 2★ 8, 1★ 14) |
| Hours Mon–Fri 7:30 AM–5:30 PM, Sat 9 AM–3 PM, Sun closed | Google Maps today (Thu Dec 24 shows "Hours might differ"); YP agrees |
| **BBB Accredited since 2/20/2003, BBB rating A+** | BBB profile above, opened in Playwright today (normal page load) |
| American Express, Mastercard, Visa | YP "Payment method" |
| Brakes | BBB category "Brake Services"; YP category "Brake Service Equipment" |
| Smog checks / emissions testing | BBB "Auto Smog Inspections"; YP Services "Emissions Testing" |
| Auto A/C | BBB "Auto Air Conditioning" |
| Diagnostics (check-engine lights, breakdowns) | Stanley S review ("started diagnosis right away"); check-engine-light jobs in James Jenkins and Russell Labs reviews |
| Alternators | Google topic chip "alternator replacement" (2); Stanley S review |
| Oil changes, transmission fluid, maintenance | BBB "Auto Maintenance"; Google chip "oil change" (4); Mark Denman review (transmission fluid change) |
| Japanese makes: Acura, Honda, Lexus, Mazda, Nissan, Subaru, Toyota "and more" | YP "Brands" list (Acura, Chevrolet, Dodge, Ford, Honda, Infiniti, Isuzu, Lexus, Mazda, Mitsubishi, Nissan, Pennzoil, Subaru, Toyota); Zach Greenlee review ("Asian imports") |
| "Courteous staff" topic in 11 reviews | Google Maps reviews tab topic chips, read today (also: honest staff 6, fair pricing 7, oil change 4, no appointment needed 2, no upselling 2) |

## Review quotes used (verbatim, Google Maps, first names only)
1. Zach: "Absolutely the best mechanic in Woodland for Asian imports. Very fair and straight up" (full review; 4 months ago, 5★)
2. Michael: "I absolutely love Master Tech and trust them with my 2014 Mazda. I’ve had my car serviced three or four times now; every experience has been relatively quick and pleasant." (first two sentences; a year ago, 5★)
3. Stanley: "This business saved me and my truck. I was from out of town and my alternator went bad. They took me in without an appointment and started diagnosis right away." (first three sentences; 7 months ago, 5★)

All three checked as exact substrings of the expanded review text on Google Maps today.

## Photos
None used (Google photos are customer uploads; YP has none). Original inline SVG: a brick Main Street storefront with a marquee-bulb sign reading "60 W MAIN" and a car in the open bay. No stock photos, no people.

## Left out on purpose
- **Years in business / "since 2001":** BBB says business started 6/1/2001, YP shows 25 years, a Yelp snippet says "Established in 2001". They agree, but BBB also shows a 2009 formation date and the batch rule is cautious; left off the page. BBB accreditation year (2003) is used instead, as a BBB fact. Could be added later.
- **BBB license number 261368 (BAR):** not used.
- **Prices:** Mark Denman's quote ("half what everyone else quoted") skipped; "fair pricing" chip not used. No "$" anywhere.
- **Walk-ins / "no appointment needed"** (chip 2, one review): not promised on the page.
- **Windshield replacement, towing, radiator, engine/transmission repair** from the batch list: not confirmed by BBB/YP today or by the readable reviews. Dropped.
- **Review mix:** the two newest visible reviews are 3★ (James Jenkins, 2 weeks ago) and 2★ (Russell Labs, a month ago); 1★ Tony Bruno and Y C a year ago. 22 of 172 reviews are 1–2★. Worth knowing before the pitch.
- YP lists three emails (see above). BBB alternate names "Mater Tech, Inc.", "Master Tech Automotive Inc." not used.

## Design idea
"Main Street brick": Woodland's historic downtown. Brick-red hero with a mortar-line CSS pattern and a gold/oxblood checker strip, a marquee storefront SVG with blinking bulbs. Alfa Slab One headings (old storefront lettering) with Source Sans 3 body; cream paper sections, dashed-gold "why" cards on oxblood. Sticky oxblood call bar with a gold Call button on phones.

## QA
Playwright 2026-12-19 at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800: no console errors, no horizontal scroll (scrollWidth 390/1280), all 6 tel: links are `tel:+15306681340`, form submit shows "This is a preview. Call us at (530) 668-1340." and the URL does not change, robots `noindex,nofollow`, og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/master-tech/og.jpg), no "$" in the HTML, call bar shown on phones only, contrast scan found no text under 4.5:1 (3:1 for large text). Only external asset is Google Fonts. Fixed during QA: "JDM" label changed to "Imports" (JDM means Japan-market cars, which the source does not say). og.jpg is a 1200x630 hero screenshot (1440x756 scaled).

---

# AUDIT: master-tech (Master-Tech, Woodland, CA)
Audited 2026-12-19 (independent checks; BRIEF.md not relied on).

- **Verdict:** PASS
- **Google today:** 4.3 stars, 172 reviews (iPhone 13 mobile place page and desktop, ?hl=en). Histogram 119/21/10/8/14. Name "Master-Tech", 60 W Main St, Woodland, CA 95695, +1 530-668-1340. Open; hours Mon–Fri 7:30–5:30, Sat 9–3, Sun closed ("Hours might differ" on Thu Dec 24 only). Google lists no website ("Add website").
- **Verified email:** richcruz1966@sbcglobal.net (recommended). Source: YellowPages https://www.yellowpages.com/woodland-ca/mip/master-tech-9339668 (claimed listing), under "Other Emails". MX ok (sbcglobal.net -> mx-att.mail.am0.yahoodns.net).
- **Email strength:** strong. The handle "richcruz" matches Richard Cruz, named as CEO on the shop's BBB profile (https://www.bbb.org/us/ca/woodland/profile/auto-repair/master-tech-1156-33009443, same address/phone) and as **President, Richard Anthony Cruz** on the state BAR license for Master Tech Inc, 60 W Main St (license 261368, Smog Station Test & Repair + Automotive Repair Dealer, status Valid, expires 3/31/2027: https://search.dca.ca.gov/profile/1310/RC/261368/).
  - Other YP addresses: **ezresen@sbcglobal.net** is the listing's main "Email Business" address. It plausibly belongs to **Ismael Resendiz**, Secretary/Treasurer on the same BAR license ("ez" + "resen[diz]"), so it is a reasonable CC/second choice, but the tie is inferred, not stated. **visit_chiapas@yahoo.com**: no tie to the shop found; do not use.
- **Greeting name:** Richard (current President per the valid state license record; CEO per BBB).
- **Final email hook:** "but no website on Google, and the website on your YellowPages listing, mastertechauto.com, just shows a "Site not found" page."
  - Verified today: Google shows "Add website"; YP website link is http://www.mastertechauto.com; curl (http/https, with and without www) returns HTTP 404, title "SITE NOT FOUND". mastertechwoodland.com and mastertechautowoodland.com: NXDOMAIN. BBB lists no website.
- **No working website:** confirmed.
- **Claims check:** all traced. Brakes, A/C, maintenance, smog (BBB categories; BAR license is Smog Check Test & Repair, valid); alternators (Google chip "alternator replacement" 2, Stanley S review); oil/transmission fluid (chip "oil change" 4, Mark Denman review); BBB A+ and Accredited since 2/20/2003 (BBB); "courteous staff" 11 (Google chip); brand list (YP Brands); Amex/Mastercard/Visa (YP). All 3 quotes (Zach Greenlee, Michael Muniz, Stanley S) are exact substrings of the Google reviews, first names only.
- **Page rules:** noindex,nofollow; og:image absolute https://ryleyreed5-ctrl.github.io/avyo-previews/master-tech/og.jpg (1200x630); no "$"; all 6 tel: links = +15306681340 (Google phone); form prevents submit and shows "This is a preview. Call us at (530) 668-1340."; no horizontal scroll at 390px; no console errors.
- **Edits made:** none.
- **Heads-up for the pitch:** the two newest visible Google reviews are 3★ and 2★ (check-engine-light complaints).
