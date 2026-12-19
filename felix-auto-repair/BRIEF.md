# Felix Auto Repair (Beaumont, CA): preview brief

Slug: `felix-auto-repair` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/felix-auto-repair/

Checked 2026-12-19.

**Email hook:** I saw Felix Auto Repair has 109 Google reviews at 4.5 stars, but no website on Google, and the website on your MapQuest listing, felixautorepair.net, no longer loads. (revised by audit 2026-12-19; see AUDIT.md)

## Contact for the pitch
- **Email:** felix_autorepair@yahoo.com
- **Where listed:** YellowPages https://www.yellowpages.com/beaumont-ca/mip/felix-auto-repair-462025954 ("Email Business" mailto, re-checked today). YP listing is **unclaimed** ("Claim This Business"). yahoo.com has MX.
- **Ties to this shop:** local part is the shop name; YP has the same address (515 Egan Ave) and phone as Google. Nothing else ties it. Google profile is also unclaimed ("Claim this business").
- **Owner:** not clearly named. One review (Arianna, 5 years ago) mentions "meeting Felix himself"; no source says he is the current owner.

## Website status
- **None.** Google shows "Add website". YP shows "Add Website". MapQuest's "Web" link is https://felixautorepair.net/ — NXDOMAIN today (also www.). felixautorepair.com, felixautorepairbeaumont.com: NXDOMAIN. Web search: directories only.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 515 Egan Ave, Beaumont, CA 92223, (951) 769-8905 | Google Maps (today); YP same |
| Google rating **4.5**, **109** reviews | Google Maps mobile + desktop today (5★ 89, 4★ 7, 3★ 3, 2★ 2, 1★ 8) |
| Hours Mon–Fri 8 AM–5 PM, Sat–Sun closed | Google; YP Mon–Fri 8–5 (agrees) |
| Downtown Beaumont | YP neighborhood |
| Oil changes, in under an hour | Google "Offerings: Oil change"; topic "oil change" (2); Johana's review |
| Alternator & serpentine belt | Rebecca's review |
| Diagnosis | Arianna ("make sure your aware of excatly whats wrong"), Rising ("look at the vehicle diagnose it and fix it") |
| Pre-trip checks | Anthony Gregory ("checked out the whole car and gave me suggestions ... before my long trip") |
| General auto repair | YP category |
| "Quality work" topic, 3 reviews | Google topic chips today |
| Credit and debit cards | Google About tab (Payments) |

## Review quotes used (verbatim, Google Maps, first names only)
1. Johana: first two sentences (2 years ago).
2. Rebecca: first three sentences (7 years ago).
3. Arianna: first three sentences (5 years ago).
The input's Johana quote ended in "…"; replaced with the full two sentences.

## Recent low ratings (important)
The three reviews Google shows first are all negative and recent: **3lise, 1★, 5 months ago** (front desk texted the wrong number, car held overnight and not fixed); **Andrea Swan, 1★, a year ago** (car could not be found at pickup); **Brayden Mayes, 2★, a year ago** (no updates during a transmission fluid flush). Google's "Know before you go": "Reviewers say communication can be hit or miss, so follow up for updates." Review summary also shows "The owner doesn't even try to give best customer service....". Histogram: 8 one-star, 2 two-star. The positive quotes used are 2–7 years old.

## Photos
None used. Original SVG: San Gorgonio Pass at dusk with slowly turning wind turbines (motion off under reduced-motion) and a pair of cherries for Beaumont's Cherry Festival heritage.

## Left out on purpose
- **Towing** (input services list): only one 8-year-old review says they towed a truck in from the street once; not a service claim.
- "Rebuilt the rear end on my yukon" (Google summary snippet only; full review not visible).
- "fair pricing" topic (8) and price comments: no price claims on the page.
- "14 Years in Business" (YP): not used.
- autobodyshopnear.com "Felix Automotive ... body and collision" listing and a "(909) 769-8905" variant: unverified, not used.

## Design idea
"San Gorgonio Pass": slate-navy hero, cherry-red buttons, blush-pink accent text, Barlow Condensed headings over Barlow, rounded white cards. Sticky navy/red call bar on phones.

## QA
Playwright, 2026-12-19, at 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1: no horizontal scroll (scrollWidth 390 at 390), no console errors, all 7 tel: links are `tel:+19517698905`, the form shows "This is a preview. Call us at ..." and does not submit or navigate, robots `noindex,nofollow`, og:image is an absolute URL, no "$" anywhere in the HTML, call bar on phones only. Contrast scan of every visible text node: nothing below 4.5:1 (3:1 for large text). All three quotes re-matched word for word against today's Google review dump (only whitespace collapsed). og.jpg = 1440x756 hero screenshot scaled to 1200x630. Live GitHub Pages URL returns 404 until pushed.

---

# Audit: Felix Auto Repair (felix-auto-repair)

Audited 2026-12-19 by an independent check of primary sources (Google Maps, YellowPages, MapQuest, DNS/curl, browser loads). BRIEF.md was not trusted.

- **Verdict:** PASS-WITH-FIXES
- **Google rating today:** 4.5 stars, 109 reviews (Google Maps place page (mobile iPhone profile + desktop, ?hl=en, checked 2026-12-19)); matches the page.
- **Verified email:** felix_autorepair@yahoo.com
- **Source:** YellowPages https://www.yellowpages.com/beaumont-ca/mip/felix-auto-repair-462025954 (mailto present today; listing Unclaimed). yahoo.com MX OK.
- **Email strength:** strong. Business-name address on a listing with the same address (515 Egan Ave) and phone as Google. Only tie is the unclaimed YP listing, but the address is the business name, not a personal handle.
- **Final email hook line:** I saw Felix Auto Repair has 109 Google reviews at 4.5 stars, but no website on Google, and the website on your MapQuest listing, felixautorepair.net, no longer loads.
- **Hook evidence:** MapQuest https://www.mapquest.com/us/california/felix-auto-repair-273784655 (same name, address, phone) links https://felixautorepair.net/. Today felixautorepair.net and www. are NXDOMAIN (dns.google Status 3; browser cannot connect). Google shows "Add website".
- **Greeting name:** none. Only a 5-year-old review mentions "meeting Felix himself"; nothing says he is the current owner.
- **Recent 1-2 star reviews:** yes. The three reviews Google shows first are negative and about communication: 3lise 1★ 5 months ago (front desk texted the wrong number, car held overnight unrepaired); Andrea Swan 1★ a year ago (car lost at pickup, oil not drained); Brayden Mayes 2★ a year ago (no updates all day). Google "Know before you go": "Reviewers say communication can be hit or miss, so follow up for updates." Page makes no communication/updates claim (checked). Arianna's 5-year-old quote says "They are very transparent with everything" - not a contradiction, but the email should not lean on service/communication.

## Edits made
- Oil changes card: "in and out in under an hour" -> "done within an hour"; Why card: "done in under an hour" -> "done within an hour". Johana's review says "took no more than an hour", not under an hour.

No hero text changed, so og.jpg was not re-made (checked: it shows the current name, rating and count).

## What was checked
- Name/phone/address match Google. Open. No website on Google/YP; felixautorepair.com NXDOMAIN. Hours Mon-Fri 8-5, Sat-Sun closed match Google. Downtown Beaumont = YP neighborhood. Quotes Johana, Rebecca, Arianna verbatim. Quality work = 3 (chip). Alternator/belt (Rebecca), diagnosis (Arianna), pre-trip check (Anthony), Felix mention (Arianna), credit/debit cards (Google About) all sourced.
- Page rules (Playwright, 390x844 mobile): robots noindex,nofollow; og:image = https://ryleyreed5-ctrl.github.io/avyo-previews/felix-auto-repair/og.jpg; no "$" in the HTML; every tel: link equals the Google phone; form does not navigate and shows "This is a preview. Call us at ..."; scrollWidth 390 (no horizontal scroll); no console errors.
