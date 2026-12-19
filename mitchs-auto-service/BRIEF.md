# Mitch's Auto Service (Pasadena, CA): preview brief

Slug: `mitchs-auto-service` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/mitchs-auto-service/

Checked 2026-12-19.

**Email hook:** I saw Mitch's Auto Service has 106 Google reviews at 4.9 stars, but no website on Google, and your YellowPages listing links to a different Mitch's Auto Service in another state. _(audited 2026-12-19, see AUDIT.md)_

## Contact for the pitch
- **Email:** mitchsauto@outlook.com
- **Where listed:** YellowPages https://www.yellowpages.com/pasadena-ca/mip/mitchs-auto-460485568 ("Mitch's Auto", "Email Business" mailto, re-checked today). YP listing is **unclaimed**. Same phone; YP address 767 E Green St (no suite).
- **Tie to this shop:** handle "mitchsauto" matches the name; outlook.com has MX. Only the unclaimed YP listing ties it to this shop, and that same listing carries the wrong (Philadelphia) website, so the auditor may want to treat the email as moderate.
- **Owner:** **Mitch**, per Google reviews only ("Mitch and his team" in several; Duran Morley: "go see Mitch. He's built a local gem"). No official source. Front desk: Sydney (Jenny Garcia, 4 months ago); Kayla named a year ago. "Hi Mitch" fits the reviews.

## Website status
- **None of its own.** Google Maps (today): "Add website". YP website field http://mitchsautoservice.com loads **"Auto Inspections | Repairs | Philadelphia | Mitch's Auto Service"**, MITCH'S Auto Inspection and Repair Center, Inc., 4747 Pennypack Street, Philadelphia, PA, 215-624-8000 (Playwright, today). Unrelated business. mitchsautopasadena.com NXDOMAIN.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 767 E Green St #359, Pasadena, CA 91101; +1 626-795-2495 | Google Maps, today |
| **4.9 stars, 106 reviews** | Google Maps mobile and desktop, today. Histogram 5★ 102, 4★ 2, 3★ 0, 2★ 1, 1★ 1 |
| Hours Mon–Fri 8 AM–5 PM, Sat–Sun closed | Google; YP agrees |
| Check engine lights | Jenny Garcia (engine light before a road trip, fixed same morning) |
| Won't start | Cristina Soto (RAV4 refused to start) |
| Oil changes | Google About "Offerings: Oil change" |
| Accident repair, working with insurance | Jenny Garcia ("someone hit my car... came out looking even better than before, they worked tirelessly with geico") |
| Explains before work; communicates | Talon Pommier ("communicate everything that is needed"), Duran Morley ("took the time to explain") |
| Cars & Toyota trucks | Brad Strain (Toyota truck); Talon (family cars) |
| Mitch, Sydney and the team; lot often full | Jenny Garcia ("their lot is always full and are always busy") |
| Appointments recommended | Google About |
| Cash, check, debit, all major cards | YP (Amex, cash, check, debit, Diners Club, Discover, MasterCard, Visa) |

## Review quotes used (verbatim, Google Maps, first names only)
1. Talon: "Once I brought in my car here for repairs the first time, I knew I would be back for future work between my car and other cars in the family. They have an honest and caring take towards repairs. They are efficient and communicate everything that is needed. The whole crew here is top notch." (second paragraph, whole; 4 months ago, 5★)
2. Cristina: "I stopped to get a coffee this morning and my RAV4 refused to start with all four of my dogs in the car. It was already a very warm morning on what's supposed to be one of the hottest days in LA so far, but Mitch and his team came to the rescue. They not only got my car started quickly, but the entire team was honest, trustworthy, and genuinely helpful." (first three sentences; 4 months ago, 5★)
3. Brad: "Stopped in to drop my Toyota truck off for a problem I've been trying to solve myself for a couple of weeks now. Mitch took one look, told me what to do and how to do it and his solution worked." (first two sentences; 4 months ago, 5★)
(The lead file's one-line quotes from Talon, Jenny and Barclay were replaced with fuller passages; Barclay's visible text is truncated mid-sentence.)

## Photos
None. Original inline SVG: a theatre marquee ("NOW SERVICING Mitch's Auto Service, E GREEN ST · PASADENA") ringed with bulbs, a nod to the Playhouse District (YP lists the neighborhoods Downtown Pasadena and Playhouse District).

## Left out on purpose
- **Engine repair** (lead file): no specific source beyond general repair; not listed as its own service.
- **"48 Years in Business"** (YP, unclaimed): not used.
- Same-day work (Google summary line "Work done same day"; Jenny "not two hours later"): not promised on the page.
- Duran Morley's review (fair and transparent pricing, no upselling) and Natasha's (reasonable prices): not used, to avoid price claims.
- "#359" suite: Google shows it; YP doesn't. Page uses Google's address. (It may be a mailbox-style suite; the Maps link uses the place ID, so directions are right.)
- **Negative signals:** 1 one-star and 1 two-star review total; none among the 8 visible. A Google review-summary line reads "I never saw place that charge for labor fee for Oil change."

## Design idea
"Playhouse marquee": deep plum hero with a string of marquee bulbs along the top, DM Serif Display headings with DM Sans body, marquee-gold pill buttons, a marquee-sign illustration, review cards styled as dashed-edge tickets with an "ADMIT ONE" tab, plum why-us tiles. (Differs from the Pasadena Craftsman look used for Hrant.) Sticky plum/gold call bar on phones.

## QA
Playwright 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1, 2026-12-19: no console errors, no horizontal scroll, 6 tel: links all `tel:+16267952495`, no "$" in the HTML, `noindex, nofollow`, og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/mitchs-auto-service/og.jpg), form shows "This is a preview. Call us at (626) 795-2495..." without navigating, call bar phones only, contrast scan clean. Quotes verified verbatim. og.jpg 1200x630.


---

# Audit: mitchs-auto-service

Independent audit, 2026-12-19. Sources checked directly (Google Maps place page mobile + desktop, YellowPages mip page, curl + headless Chromium on every listed/guessed site, dns.google MX), not the builder's notes.

- **Verdict:** PASS-WITH-FIXES (email WEAK - phone instead)
- **Google today:** 4.9 stars, 106 reviews (unchanged). Histogram 102/2/0/1/1.
- **Business:** Open. Google: Mitch's Auto Service, 767 E Green St #359, Pasadena, CA 91101, +1 626-795-2495.
- **Website check:** Google: no website. YP (and MapQuest) list mitchsautoservice.com -> live site of "MITCH'S Auto Inspection and Repair Center, Inc., 4747 Pennypack Street, Phila. PA 19136, 215-624-8000" - a different business in Pennsylvania. mitchsauto.com -> expired Wix domain page. mitchsautopasadena.com does not resolve.
- **Verified email and source:** mitchsauto@outlook.com - YP mip https://www.yellowpages.com/pasadena-ca/mip/mitchs-auto-460485568 (listing "Mitch's Auto", Pasadena; mailto; unclaimed; same phone/address). The Philadelphia site shows no email (checked home page). outlook.com MX OK.
- **Email strength:** WEAK - only tie is an unclaimed YP listing that is demonstrably mixed with another Mitch's (its website is the Philadelphia shop's), so the email could be mismatched too. Suggest phoning, or email only with low confidence.
- **Final email hook line:** but no website on Google, and your YellowPages listing links to a different Mitch's Auto Service in another state.
- **Greeting name:** none ("Mitch and his team" in many reviews and "He's built a local gem", so Mitch is very likely the owner, but no source says owner; "Hi Mitch" is a reasonable optional choice).
- **Recent 1-2 star reviews:** Unknown recency (8 visible all 5 stars). 1 one-star + 1 two-star in total. Summary snippet: "I never saw place that charge for labor fee for Oil change."

## Claims check
Checked: check engine light + accident/insurance (Jenny), no-start (Cristina), oil change (Google Offerings/topic), explained (Mark, Duran), Toyota truck (Brad). Mitch, Sydney (Jenny). Honest/communicates (Talon). Appointments recommended (About); "lot always full" (Jenny). Cash/check/debit/all major cards (YP). Hours Mon-Fri 8-5 (Google). Quotes Talon, Cristina, Brad verbatim.

## Page rules
Page rules (Playwright, 390x844 iPhone 13 profile): noindex,nofollow present; og:image absolute https://ryleyreed5-ctrl.github.io/avyo-previews/mitchs-auto-service/og.jpg (1200x630); no "$" in HTML; all 6 tel: links = Google phone tel:+16267952495; form has no action, preventDefault, shows the "This is a preview. Call us at ..." message without navigating; scrollWidth 390 = clientWidth (no horizontal scroll); no console errors or failed requests.

## Edits made
index.html: "Reviewers thank Mitch, Sydney at the front desk and the whole team." -> "Reviewers thank Mitch, Sydney and the whole team." (no source says Sydney works the front desk; a different person, Kayla, is named "in the front office" a year ago). Not in hero; og.jpg unchanged. BRIEF.md hook rewritten kindly ("a different Mitch's Auto Service in another state").
