# Smoggies Smog Check (Bakersfield / Oildale, CA): preview brief

Slug: `smoggies-smog-check` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/smoggies-smog-check/

Checked 2026-12-15.

## Contact for the pitch
- **Email:** hugocochoa@yahoo.com
- **Source:** YellowPages https://www.yellowpages.com/bakersfield-ca/mip/smoggies-smog-check-512190416 ("Email Business" mailto, re-checked today). The listing is marked **Claimed**; its photos were uploaded by "Hugo O."
- **Owner:** The state license record lists the owner as **OCHOA, HUGO C** (https://search.dca.ca.gov/profile/1310/TC/273287/), and Yelp reviews on MapQuest call him "Hugo, the owner". "Hi Hugo" is safe. His name is on the page only inside Tracy's quote.

## Website status
- Birdeye lists https://smoggies-smog-check.business.site/ : HTTP 404 (Google shut down business.site).
- MapQuest's smoggiessmogcheck1.com and smoggiessmogcheck.com: NXDOMAIN. smoggies.com: GoDaddy parked page (/lander).
- **Google Maps now lists "smogcheck.com" as the website.** That link goes to https://www.smogcheck.com/locations/1300_airport_dr_bakersfield_ca_93308, a profile page in the "Smog Check Network" directory (with a "Book online" button). It is a third-party directory listing, not their own website, so I treated the shop as having no site. Worth knowing for the pitch: they are paying attention to online booking.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 1300 Airport Dr, Bakersfield, CA 93308, (661) 380-5437 | Google Maps (limited view, 2026-12-15); Birdeye https://reviews.birdeye.com/smoggies-smog-check-156069424451721 ; YP above; DCA record |
| "Oildale" as the area | Birdeye lists the city as Oildale, CA |
| Google rating **4.8**, **258** Google reviews | Google Maps shows 4.8; Birdeye tally "Google (258)" |
| BAR license **#273287**, Smog Station – **Test Only**, status **Valid**, expires June 30, 2027 | https://search.dca.ca.gov/profile/1310/TC/273287/ (viewed 2026-12-15) |
| **STAR: "Current STAR Status: CERTIFIED"**, current quarter result Pass, "Date Station Certified 11/17/2014" | BAR STAR report card https://bar.ca.gov/star/report/station/?id=273287 (viewed 2026-12-15) |
| Registration renewals / certificate for a car sale | Standard smog-check use; Richard's Yelp review mentions needing the certificate for a car sale |
| English and Spanish | Claimed YP listing ("Languages: English, Spanish") |
| Major credit and debit cards | Claimed YP listing (discover, visa, mastercard, all major credit cards, debit, amex) |
| Hours: Tue–Thu 10 AM–5:30 PM, Sun closed; Mon/Fri/Sat "call ahead" | Overlap of all sources, see "Left out" |

## Review quotes used (verbatim, first names only)
All three are Yelp reviews shown on MapQuest https://startpage.mapquest.com/us/california/smoggies-smog-check-366892836 :
1. Richard: "Excellent service and value. We were seen quickly and he was friendly and professional." (first two sentences)
2. Tracy: "Hugo, the owner, is a great guy. Always greats you with a smile. Quick service and you're on your way." (first three sentences; "greats" is her spelling)
3. Damian: "Great customer service and price is very reasonable, it took around 15 minutes. I was home before I knew it. I highly recommend this Smog Shop."
- The batch's "James" Google quote no longer shows on Birdeye (Birdeye now shows only one Facebook review), so I could not re-verify it and did not use it.

## Photos
None. The YP gallery has 6 photos uploaded by "Hugo O.", but the image CDN (i*.ypcdn.com) returned a Cloudflare 403 bot check, so I did not download them. The page uses type, an SVG star mark, CSS runway stripes and a split-flap "station board".

## Left out on purpose
- **Hours conflict badly.** Birdeye: Mon–Fri 9–6, Sat 9–2:30. Claimed YP: Mon–Fri 8:30–5:30, Sat 9–2:30. MapQuest: Mon 9–5, Tue–Fri 8:30–5:30, Sat closed. SmogCheck.com: Mon closed, Tue 10–5:30, Wed–Thu 8:30–5:30, Fri 8:30–3:30, Sat closed. Google: "Opens 8:30 AM Tue". The page shows only what all agree on (Tue–Thu 10–5:30, Sun closed) and "call ahead" for Mon, Fri, Sat. Ask Hugo for his real hours.
- Years in business: YP says founded 2013 ("13 Years"), but only one source. The page says "STAR certified since 2014" from the BAR report card instead.
- "ASE Certified" (claimed YP "Associations"): unverifiable, not used.
- "DMV registration services" and "Pre-2000 smog check" (SmogCheck.com profile only): not used.
- The 2022 BAR citation on the DCA record: not on the page (not a selling point; just be aware).
- Cash discount (one review), prices, owner name outside the quote.

## Design idea
"Airport Drive departure board": the shop sits on Airport Dr next to Meadows Field, so the hero is a dusk-blue Oildale sky with a low orange sun, a runway centre line along the bottom, and a split-flap station board reading STAR status CERTIFIED / Station type TEST ONLY / BAR license 273287 / License VALID (all from the state records). Barlow Condensed uppercase headings, Barlow body, JetBrains Mono for labels. Night-navy and runway-orange palette on warm sand. Service cards have a hazard-stripe edge. Sticky navy/orange call bar on phones.

## QA
Playwright at 390x844 and 1280x800 (2026-12-15): no horizontal scroll, no console errors, all 5 tel: links are tel:+16613805437, form shows the "Preview only" message, robots noindex/nofollow present, og:image is the absolute URL, no "$" on the page. The contrast scan flagged the orange kickers (4.45:1); the orange was darkened to #995000 and now passes. og.jpg is a 1200x630 screenshot of the hero.

## Audit 2026-12-15
Independent fact audit. Changes made:
- **Review count corrected 258 → 233.** Google Maps (mobile view, 2026-12-15) shows "4.8 (233)". The 258 was Birdeye's "Google (258)" tally, which runs higher than Google's own count. Fixed in the meta description, hero badge, why-us tile and reviews header. og.jpg re-rendered (1200x630) with the new count.
- Why-us tile: "A 4.8-star average from Bakersfield drivers on Google" → "A 4.8-star average on Google" (reviewer locations aren't known).
- Re-verified, unchanged: BAR STAR report card (id 273287) "Current STAR Status: CERTIFIED", "Date Station Certified 11/17/2014", current quarter Pass; DCA license 273287 Smog Station – Test Only, Valid, expires June 30, 2027, owner OCHOA, HUGO C; claimed YP listing (STAR test-only, English/Spanish, cards, mailto hugocochoa@yahoo.com); the three Yelp quotes on MapQuest are verbatim.
- Website: still none of its own. business.site 404, smoggiessmogcheck1.com / smoggiessmogcheck.com NXDOMAIN, smoggies.com parked. Google's website link is smogcheck.com (a Smog Check Network directory profile with "Book online").
- Hours note: Google now shows Mon 9 AM–5 PM and "Opens 8:30 AM Tue"; SmogCheck.com shows Tue 10–5:30. The page keeps the conservative overlap plus "call ahead". Ask Hugo for his real hours.
