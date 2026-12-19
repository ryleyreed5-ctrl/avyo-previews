# A & L Muffler & Auto Repair (Visalia, CA): preview brief

Slug: `a-and-l-muffler-and-auto-repair` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/a-and-l-muffler-and-auto-repair/

Checked 2026-12-19.

**Email hook:** I saw A & L Muffler & Auto Repair has 110 Google reviews at 4.3 stars, but no website on Google, and the website on your MapQuest listing, aandlmuffler.com, now just shows a "this domain may be for sale" page. (revised by audit 2026-12-19; see AUDIT.md)

## Contact for the pitch
- **Email:** anlmuffler559@gmail.com
- **Where listed:** YellowPages https://www.yellowpages.com/visalia-ca/mip/a-l-muffler-auto-repair-461700872 ("Email Business" mailto, re-checked today). The YP listing is **claimed**. The same email is printed on the YP-hosted microsite https://almufflerautorepair.localsearch.com (contact block). gmail.com has MX.
- **Ties to this shop:** the local part reads "A n L muffler 559" (Visalia's area code). The claimed YP listing has the same phone as Google, (559) 734-7430, but a **different street address: 1020 E Acequia Ave** (Google: 505 N Burke St). BBB search results list both addresses under the same phone, so it looks like one business with an older address. Auditor decides strong/weak.
- **Owner:** not named in any source I found. Reviews name "Willy" (Google topic "Willy", 2 reviews) as helpful staff, not as owner. Use "Hi there" / the shop name.

## Website status
- **None.** Google profile shows "Add website" (only a third-party "Book online" link to way.com). YP "Visit Website" goes to its own localsearch.com microsite. MapQuest's "Web" link is https://aandlmuffler.com/ — today a parked page: "This domain may be for sale" (Wayback has a 2016 snapshot; could not open it, archive.org is blocked here). aandlmufflerandautorepair.com, almufflerautorepair.com, anlmuffler.com: NXDOMAIN today. Web search finds only directories (BBB, MapQuest).

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 505 N Burke St, Visalia, CA 93292, (559) 734-7430 | Google Maps place page (today); BBB search result lists 505 N Burke St with the same phone |
| Google rating **4.3**, **110** reviews | Google Maps mobile + desktop, today (5★ 84, 4★ 6, 3★ 5, 2★ 1, 1★ 14) |
| Hours Mon–Fri 8 AM–6 PM, Sat 8 AM–4 PM, Sun closed | Google; YP agrees exactly |
| Mufflers & exhaust (incl. exhaust leaks) | YP categories "Mufflers & Exhaust Systems"; Google topic "auto exhaust system repair" (2); Nate's review |
| Brake repair | YP category "Brake Repair" |
| Tires & alignment, new and used tires | YP Services/Products: "TIRE SHOP AVAILABLE AND ALIGNMENT SERVICE, USE AND NEW TIRES"; YP category "Tire Dealers"; BBB category "Tire Repair" |
| Auto A/C | YP brands "Air Conditioning"; BBB category "Auto Air Conditioning" |
| Trucks too (diesel truck maintenance, a 1950s truck) | Reviews: Angela Miller, Klynton Frederick |
| General auto repair | YP category "Auto Repair & Service" |
| "Quality work" topic, 6 reviews | Google reviews tab topic chips (today) |
| Same-day / 20-minute fix | Reviews: Lucy Flores, Nate Laemmlen |
| Spanish spoken | YP "Languages: Spanish" |
| Identifies as Latino-owned | Google profile "From the business" |
| Amex, Discover, Visa, Mastercard | YP payment methods |

## Review quotes used (verbatim, Google Maps, first names only)
1. Lucy: full review (a month ago).
2. Nate: first three sentences (2 years ago). Mentions "a terrific price" (no amount).
3. Angela: first three sentences (2 years ago).
Skipped: Abel C (profanity, answers another review), Juan (resonator delete), Luanne (emoji-heavy).

## Recent low ratings
None of the 8 visible reviews is 1–2 stars, but the histogram shows **14 one-star** reviews, and Google's "Know before you go" says "Reviewers suggest confirming itemized pricing upfront before signing paperwork". Abel C's review (a year ago) answers a negative review about invoices.

## Photos
None used. Original SVG: a valley oak and Sierra ridgeline (Visalia, gateway to Sequoia) over a chrome muffler with a heat-shimmer tailpipe and a "VISALIA · 559" plate.

## Left out on purpose
- YP description "Honest - Reliable*Reasonable Rates*Free Estimates*Guaranteed Repairs" and the microsite slogan "Si Se Puede": promises/warranty language, not used.
- "22 Years in Business" (YP) and MapQuest's "over 4 decades": years disagree, not used.
- BBB rating A+ (search results only; the BBB profile page sits behind a bot check, so not opened). Fine to add if verified.
- Muffler/resonator deletes (Google topic "muffler delete", 2; Juan's review): left out (legality in CA).
- Old address 1020 E Acequia Ave (YP, localsearch, MapQuest): page uses Google's 505 N Burke St.
- Google "Book online" (way.com) link, NFC payments: not used.

## Design idea
"Valley Oak & Chrome": charcoal hero with faint diagonal heat stripes, flame-orange accents, Oswald caps headings over Source Sans 3, orange-topped service cards, a "Se habla español" badge next to the Google rating. Sticky charcoal/orange call bar on phones.

## QA
Playwright, 2026-12-19, at 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1: no horizontal scroll (scrollWidth 390 at 390), no console errors, all 7 tel: links are `tel:+15597347430`, the form shows "This is a preview. Call us at ..." and does not submit or navigate, robots `noindex,nofollow`, og:image is an absolute URL, no "$" anywhere in the HTML, call bar on phones only. Contrast scan of every visible text node: nothing below 4.5:1 (3:1 for large text). All three quotes re-matched word for word against today's Google review dump (only whitespace collapsed). og.jpg = 1440x756 hero screenshot scaled to 1200x630. Live GitHub Pages URL returns 404 until pushed.

---

# Audit: A & L Muffler & Auto Repair (a-and-l-muffler-and-auto-repair)

Audited 2026-12-19 by an independent check of primary sources (Google Maps, YellowPages, MapQuest, DNS/curl, browser loads). BRIEF.md was not trusted.

- **Verdict:** PASS-WITH-FIXES
- **Google rating today:** 4.3 stars, 110 reviews (Google Maps place page (mobile iPhone profile + desktop, ?hl=en, checked 2026-12-19)); matches the page.
- **Verified email:** anlmuffler559@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/visalia-ca/mip/a-l-muffler-auto-repair-461700872 (mailto present today; listing is Claimed). gmail.com MX OK.
- **Email strength:** strong. Claimed YP listing, same phone as Google (559) 734-7430, local part reads as the shop name + 559. Caveat: YP/MapQuest show the old street address 1020 E Acequia Ave (Google: 505 N Burke St); same phone, so same business that moved.
- **Final email hook line:** I saw A & L Muffler & Auto Repair has 110 Google reviews at 4.3 stars, but no website on Google, and the website on your MapQuest listing, aandlmuffler.com, now just shows a "this domain may be for sale" page.
- **Hook evidence:** MapQuest listing https://www.mapquest.com/us/california/a-l-muffler-auto-repair-24102464 (same name and phone) has "Visit this location's website => https://aandlmuffler.com/". Today aandlmuffler.com loads a parked page: "This domain may be for sale". Google profile shows "Add website".
- **Greeting name:** none. No source names an owner. Reviews mention "Willy" (staff, not owner).
- **Recent 1-2 star reviews:** no. None of the reviews Google shows logged out is 1-2 stars. Google "Know before you go": "Reviewers suggest confirming itemized pricing upfront before signing paperwork" (histogram has a block of 1-star reviews not shown logged out).

## Edits made
- Services intro: "From the shop’s YellowPages and BBB listings and its Google reviews" -> "From the shop’s YellowPages listing and its Google reviews". BBB profile was never opened (only search snippets), so it is not a verified source.
- "Trucks too" card: "Reviewers bring in diesel trucks for maintenance and even a 1950s truck" -> "One reviewer brings a diesel truck in for maintenance; another brought in a 1950s truck." Only one review (Angela) mentions a diesel truck; plural overstated it.

No hero text changed, so og.jpg was not re-made (checked: it shows the current name, rating and count).

## What was checked
- Name/phone/address match Google (505 N Burke St, Visalia). Open (hours shown, not closed). No website on Google; YP website = its own localsearch microsite; aandlmufflerandautorepair.com, almufflerautorepair.com, anlmuffler.com NXDOMAIN. Hours Mon-Fri 8-6, Sat 8-4, Sun closed match Google. Quotes Lucy, Nate, Angela match Google word for word (sentence-boundary trims). "Quality work" topic = 6 (Google chip). Latino-owned = Google profile. Spanish, payment cards, tire shop/alignment, brake repair, A/C (YP Brands "Air Conditioning") = YP.
- Page rules (Playwright, 390x844 mobile): robots noindex,nofollow; og:image = https://ryleyreed5-ctrl.github.io/avyo-previews/a-and-l-muffler-and-auto-repair/og.jpg; no "$" in the HTML; every tel: link equals the Google phone; form does not navigate and shows "This is a preview. Call us at ..."; scrollWidth 390 (no horizontal scroll); no console errors.
