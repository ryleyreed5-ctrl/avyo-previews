# Low price tires & wheels (San Jose, CA): preview brief

Slug: `low-price-tires-and-wheels` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/low-price-tires-and-wheels/

Checked 2026-12-19.

## Contact for the pitch
- **Email:** danielalesandrocastellanos@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/san-jose-ca/mip/low-price-tires-wheels-16262190 ("Email Business" link, decoded today; it is the only email on the listing). YP listing is **unclaimed**. gmail.com has MX.
- **DOUBT (auditor decides):** it is a personal-looking address. What ties it to the shop: the surname matches the owner on the shop's BBB profile (https://www.bbb.org/us/ca/san-jose/profile/auto-repair/low-price-tires-wheels-1216-228570, opened today): **"Owner: Giberto Catellanos"** (BBB spelling; likely Gilberto Castellanos), and a Google reviewer mentions "The two Gilbert’s (sr and jr)". So it is plausibly a family member's inbox, but no source says Daniel works at the shop. Web searches for the exact address found nothing else. The same YP listing also carries bad links (another shop's site, a dead domain), so its data is not tidy. Treat as WEAK-ish.
- **Owner:** BBB names **Giberto Catellanos** as owner (spelling as BBB shows it); reviewer says "Gilbert sr and jr". If greeting by name, "Hi Gilberto" is a guess on spelling; a neutral greeting is safer.

## Website status
- **None.** Google Maps place page (logged out, today): "Add website", no website field.
- YP "Other Links": **calderontiresandwheels.com** is a different shop's "Unofficial Website" (Calderon Tires: 2416 Whipple Rd, Hayward and 798 Almaden Ave, San Jose), and **lowpricetiressanjose.com** does not answer (connection timeout). **lowpricetiresandwheels.com** shows a Duda "SITE NOT FOUND" 404 over https and a Cloudflare 522 over http today.
- Email hook: **"Google shows no website for you, and your YellowPages listing sends people to Calderon Tires' page instead of yours."**

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 1056 S 1st St, San Jose, CA 95110, (408) 293-1762 | Google Maps place page (link in batch file), today; YP same. Google writes the name "Low price tires & wheels"; page uses title case "Low Price Tires & Wheels" (BBB writes it that way) |
| Google rating **4.4**, **181** reviews | Google Maps mobile (iPhone 13) and desktop, today (5★ 142, 4★ 12, 3★ 8, 2★ 3, 1★ 16) |
| Hours Mon–Sat 8:30 AM–7 PM, Sun closed ("open until 7 PM") | Google Maps today; YP agrees |
| Used tires | Brian Sanders review ("Best price in San Jose for a used tire") |
| Tire replacement (sales and installation) | YP category "Tire Dealers"; jAz jAz review ("replace my tires") |
| Tire repair | YP category "Tire Recap, Retread & Repair" |
| Quick wheel alignments | John Whitworth review ("honest shop around for alignment… very quick"); Desirae review (alignment, out in 30 minutes) |
| "Reviewers call the service quick and fast" | John Whitworth, Brian Sanders ("In and out SUPER fast"), jAz jAz ("fast service"), Payam ("Fast service") |
| 8 ways to pay: cash, check, debit, Amex, Diners Club, Discover, Mastercard, Visa | YP "Payment method" |

## Review quotes used (verbatim, Google Maps, first names only)
1. John: "Best and most honest shop around for alignment.  Very small place but very quick.   The two Gilbert’s (sr and jr) are nice and professional.  I trust their service and shop.  Great value!" (full; 3 months ago, 5★)
2. Catherine: "Really kind and honest. I inquired about another tire when one tire was in obvious need of service he didn’t lie to me and try to get more money out of me he told me the other tire was fine. I called prior they were friendly and told me to come on in. I highly recommend!" (full; 2 months ago, 5★)
3. Payam: "I had a great experience here. The team was responsible, polite, and very trustworthy. They explained everything clearly and didn’t try to overcharge me." (first three sentences; 9 months ago, 5★)

All three checked as exact substrings of the review text on Google Maps today.

## Photos
None used. Original inline SVG: a big tire with tread blocks and a slowly turning five-spoke rim, plus a yellow "S 1ST / SAN JOSE" street tag. No stock photos, no people.

## Left out on purpose
- **Years in business:** YP description says "Founded in 2000 … the last 18 years"; YP badge says 23 years; BBB says business started 5/1/2002 (24 years). They disagree, so no years.
- **YP description promises** ("highest quality service", "#1 goal is your complete satisfaction", "affordable price"): not used.
- **BBB rating A** (not accredited; 1 unresolved complaint) and BBB-listed license 225236: not used. BBB phone (408) 620-4542 differs from Google; not used.
- **Brian Sanders and jAz quotes** from the batch: Brian's is a price superlative; jAz has no usable first name. Swapped for Catherine and Payam.
- **TPMS/tire sensors, snow tires, wheels sales:** only in negative reviews or not sourced. Not used.
- **Review mix:** 19 of 181 are 1–2★, including "the owner is a scammer" (All that Jass, 4 months ago) and "Scammer alert" (Jorge Jimenez, a year ago). Worth knowing before the pitch.

## Design idea
"South First tread": asphalt-black hero with a diamond tread texture and a yellow/black lane stripe, a giant tire SVG with a turning rim and a yellow street tag, Anton condensed caps (tire-shop signage) with Barlow body, yellow buttons with black text, black-and-yellow "why" panels. Dark header, sticky black call bar with yellow Call button on phones. The form adds an optional "Tire size" field.

## QA
Playwright 2026-12-19 at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800: no console errors, no horizontal scroll, all 6 tel: links are `tel:+14082931762`, form submit shows "This is a preview. Call us at (408) 293-1762." and the URL does not change, robots `noindex,nofollow`, og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/low-price-tires-and-wheels/og.jpg), no "$" in the HTML, call bar on phones only, contrast scan found no text under 4.5:1. Only external asset is Google Fonts. Fixed during QA: why-us heading "Fast, open late, close by" trimmed to "Fast and open late" ("close by" said nothing sourced). og.jpg is a 1200x630 hero screenshot (1440x756 scaled).

---

# AUDIT: low-price-tires-and-wheels (Low price tires & wheels, San Jose, CA)
Audited 2026-12-19 (independent checks; BRIEF.md not relied on).

- **Verdict:** PASS (page). Email is WEAK; decide whether to send.
- **Google today:** 4.4 stars, 181 reviews (mobile and desktop, ?hl=en). Histogram 142/12/8/3/16. Name "Low price tires & wheels", 1056 S 1st St, San Jose, CA 95110, +1 408-293-1762. Open; Mon–Sat 8:30–7, Sun closed. No website ("Add website").
- **Verified email:** danielalesandrocastellanos@gmail.com. Source: YellowPages https://www.yellowpages.com/san-jose-ca/mip/low-price-tires-wheels-16262190 ("Email Business", the only email; listing is **unclaimed**). MX ok (gmail.com).
- **Email strength:** WEAK. It is a personal name, found only on an unclaimed directory listing. The only tie is the surname: BBB (https://www.bbb.org/us/ca/san-jose/profile/auto-repair/low-price-tires-wheels-1216-228570) lists the owner as "Giberto Catellanos" (spelled that way), and a reviewer mentions "the two Gilbert's (sr and jr)". Nothing names a Daniel. The same YP listing also carries wrong links (another shop's site), so its data is unreliable.
- **Greeting name:** none (BBB spelling of the owner's name is doubtful, and the address appears to be someone named Daniel).
- **Final email hook:** "but no website on Google, and the website link on your YellowPages listing opens a page for a different shop, Calderon Tires."
  - Verified today: YP website link = http://calderontiresandwheels.com, which loads a page titled calderontiresandwheels.com showing "2416 Whipple Road Hayward … 798 Almaden Ave. San Jose … Unofficial Website" (Calderon Tires), not 1056 S 1st St. Other YP link lowpricetiressanjose.com: HTTPS fails, HTTP 503. lowpricetiresandwheels.com: HTTPS 404 "SITE NOT FOUND", HTTP 522. BBB: no website.
- **No working website:** confirmed.
- **Claims check:** all traced. Used tires (Brian Sanders review; chip "used tires" 11), tire replacement (YP Tire Dealers; jAz review; chip "new tires" 6), tire repair (YP Tire Recap, Retread & Repair; chips "tire repair" 7, "tire plug" 3), wheel alignment (chips "alignment" 8, "wheel alignment" 5; John Whitworth), open until 7 PM Mon–Sat (Google), 142 of 181 five-star (histogram), "quick and fast" (John Whitworth, Brian Sanders, jAz, Payam reviews), 8 payment methods (YP list has exactly 8). Quotes (John Whitworth, Catherine Mayshack, Payam) exact substrings of Google reviews, first names only.
- **Page rules:** noindex,nofollow; og:image absolute (…/low-price-tires-and-wheels/og.jpg, 1200x630); no "$"; all 6 tel: = +14082931762; form preview message, no submit; no horizontal scroll at 390px; no console errors.
- **Edits made:** none.
- **Heads-up:** recent 1★ reviews call the owner a "scammer" (4 months and 1 year ago).
