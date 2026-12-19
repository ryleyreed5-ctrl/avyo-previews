# A1 Automotive Service. Inc. (San Gabriel, CA): preview brief

Slug: `a1-automotive-service` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/a1-automotive-service/

Checked 2026-12-19.

**Email hook:** "I saw A1 Automotive Service has 118 Google reviews at 4.5 stars, but no website on your Google listing." (revised by audit 2026-12-19; was: "I saw A1 Automotive Service has 118 Google reviews at 4.5 stars, but no website.")

## Contact for the pitch
- **Email:** a1harix@gmail.com
- **Where listed:** YellowPages https://www.yellowpages.com/san-gabriel-ca/mip/a1-automotive-services-460402622 (listing "A1 Automotive Services", "Email Business" mailto re-read today). YP listing is **unclaimed**.
- **Ties to the shop:** same address (8803 E Las Tunas Dr, San Gabriel). YP's main phone is (626) 286-8996, **but YP also lists Google's number (626) 286-8277 under "Extra Phones"**, so both numbers sit on the same listing. Handle "a1harix" = "A1" + "Harix", which reads like the shop name plus Harry. gmail.com MX OK. Only an unclaimed directory.
- **Owner:** **Harry**, per one Google review ("The owner, Harry, is so personable", William Haner, 2 weeks ago); other reviews praise Harry as the mechanic. No non-review source. iATN lists "A1 Automotive Services, Inc" in San Gabriel with a technician named Danh Vo. Reviews also name "Alan"/"Allen". "Hi Harry" is likely right but unconfirmed.

## Website status
- **None working.** Google Maps today: no website field (it shows only a "Services" link to places.singleplatform.com). YP links only its localsearch microsite. a1automotiveservice.com is a different shop in Beaver Falls, PA (rendered today); a1automotiveservices.com returns a 502 "upstream request failed".
- A web search result shows **a1-automotive-service.pages.dev** ("Est. 2003 • San Gabriel"); today that host does not resolve (NXDOMAIN on dns.google). Probably an old preview or test site (possibly another vendor's), now gone. Its "Est. 2003" claim is not used.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 8803 E Las Tunas Dr, San Gabriel, CA 91776, +1 626-286-8277 | Google Maps place page today |
| Google rating **4.5**, **118** reviews | Google Maps mobile (iPhone profile, ?hl=en) and desktop, today |
| Mon–Thu 8 AM–5:30 PM, Sat–Sun closed; Friday "call for hours" | Google hours table today shows holiday hours this week (Thu Christmas Eve 8–5:30, Fri Christmas closed), so regular Friday hours aren't visible. YP says Mon–Fri 8–5, Sat 8–1. Labelled "call to confirm" |
| Lotus recommended in 3 reviews; Evora oil change and brake fluid flush; Esprit spotted | William Haner, Daniel Yim, Jason Hoffer reviews |
| Vibration and steering fixes | Franky G review |
| Alignment, tire and wheel balancing | MICHAEL RAMOS review |
| Smog checks; problem diagnosis | Google topic chips "smog check" 2, "problem diagnosis" 2 |
| "Cleanliness" 6, "clean garages" 3, "knowledgeable mechanic" 5, "honest mechanic" 3 | Google topic chips today |
| Payment: Amex, Discover, Mastercard, Visa, cash, check, debit, Diners Club | YP (unclaimed) |

## Review quotes used (verbatim, Google Maps, first names only)
1. William (William Haner, 5★, 2 weeks ago): full review.
2. Jason (Jason Hoffer, 5★, 3 years ago): full review.
3. Franky (Franky G, 5★, 10 months ago): first three sentences.
No "$", no "…" cuts. Alexander Campbell's quote (lead pick) skipped: it refers to "one picture here".

## Photos
None used. Original inline SVG: a cream mission-arch panel with a San Gabriel Mission-style bell wall (campanario) and a low green sports coupe with gold stripes and an "A1" roundel. Generic car, no brand marks. No stock photos, no people.

## Left out on purpose
- **RV repair** (YP category, unclaimed) and **BMW** (YP brand): not on the page (no review backs them).
- **Brake repair, tires, engine repair** (lead list): only a brake fluid flush and tire balancing are sourced; page says exactly that.
- **Years:** YP "26 Years in Business" and pages.dev "Est. 2003": not used.
- "Family business" chip (2): not used.
- **Recent 1–2★ reviews (2 of the 8 visible):** Nowhere Man 1★ 9 months ago (charged for an extra quart of oil on a Highlander oil change); Christina Park 1★ 3 years ago (parts markup). Not a pattern; built.
- Hours conflict: see table.

## Design idea
"Racing green & mission bells": reviews show a following among Lotus owners, and San Gabriel is the home of the Mission San Gabriel, so the page is British racing green and cream with gold, a mission bell wall inside an arch, DM Serif Display headings and DM Sans body, double-rule borders, and green why-us tiles. "Lotus owners' pick" badge beside the rating.

## QA
Playwright, 2026-12-19, at 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1: no console errors, no horizontal scroll (layout viewport checked too, after fixing a header brand-name overflow found in QA), all 6 tel: links are `tel:+16262868277`, form shows "This is a preview. Call us at (626) 286-8277." without navigating, robots "noindex, nofollow", og:image is the absolute URL https://ryleyreed5-ctrl.github.io/avyo-previews/a1-automotive-service/og.jpg, no "$" anywhere in the HTML, call bar on phones only. Contrast scan of all visible text: no failures (). og.jpg is a 1440x756 hero screenshot scaled to 1200x630.
Redrew the hero art during QA (the first car was invisible against the green).


---

# Audit: a1-automotive-service (2026-12-19)

Independent check against primary sources (Google Maps place page, mobile iPhone 13 profile and desktop, ?hl=en, logged out; YellowPages mip page; curl/Chromium on every listed and name-guess domain; MapQuest; web search). BRIEF.md was not trusted.

- **Verdict:** PASS
- **Google rating today:** 4.5 stars, 118 reviews (unchanged). Name, phone and address on Google match the page. Business shows regular hours (not closed), independent, in California.
- **Verified email and source:** a1harix@gmail.com, on the UNCLAIMED YellowPages listing "A1 Automotive Services" https://www.yellowpages.com/san-gabriel-ca/mip/a1-automotive-services-460402622 ("Email Business" mailto). Same address 8803 E Las Tunas Dr; YP main phone is (626) 286-8996 but Google's (626) 286-8277 is listed there as the extra phone. gmail.com MX OK. Web search: no other hits for the address.
- **Email strength:** strong (borderline). Unclaimed listing, but the handle starts with the shop name "a1" and "harix" fits the owner Harry named in recent reviews, and the listing carries Google's phone. If you want to be strict, treat it as weak and phone.
- **Final email hook line:** "I saw A1 Automotive Service has 118 Google reviews at 4.5 stars, but no website on your Google listing."
- **Greeting name:** Harry. "The owner, Harry, is so personable" (William Haner, 2 weeks ago); "Harry is the best! ... his Lotus expertise" (John Clabby, 2 days ago). Only reviews name him; other reviews mention "Alan"/"Allen" at the shop, so Harry as owner rests on a recent review.
- **Recent 1-2 star reviews:** no recent ones. One 1-star (Christina Park, parts mark-up) is 3 years old.

## Website check
Google: no website ("Add website"); its only link is a "Services" menu on places.singleplatform.com. YP links only its Thryv microsite a1automotiveservicesca.localsearch.com. a1automotiveservice.com = unrelated shop in Beaver Falls, PA. A search result "a1-automotive-service.pages.dev" (Est. 2003, San Gabriel) no longer exists (NXDOMAIN today). No working site.

## Claims on the page
Traced: oil change + brake fluid flush on the Evora (Jason); vibration and steering (Franky); alignment + tire and wheel balancing (Michael Ramos); smog check (chip "smog check" 2); problem diagnosis (chip 2, John review); Lotus owners (William, Daniel, John, Jason); chips cleanliness 6, clean garages 3, knowledgeable mechanic 5, honest mechanic 3 all confirmed; hours Mon-Thu 8-5:30, Sat-Sun closed match Google; Friday shown as "Call for hours" because Google only shows holiday hours (closed Dec 25) this week; payments from YP. Quotes William, Jason, Franky (first 3 sentences) match Google word for word.

## Page rules
Page rules (Playwright, 390x844 iPhone 13 + 1280x800, today): robots "noindex, nofollow"; og:image is the absolute https://ryleyreed5-ctrl.github.io/avyo-previews/a1-automotive-service/og.jpg; no "$" anywhere in the HTML; all 6 tel: links = tel:+16262868277 (Google's phone); form has no action, does not navigate, shows the "This is a preview. Call us at ..." message; scrollWidth = viewport at 390 and 1280 (no horizontal scroll); no console errors, page errors or failed requests.

## Edits made
- BRIEF.md hook: "but no website" -> "but no website on your Google listing".
- No page edits needed.
