# Lancaster's Oil Change Shop (Lancaster, CA): preview brief

Slug: `lancasters-oil-change-shop` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/lancasters-oil-change-shop/

Checked 2026-12-19 (batch 9b; every fact below re-checked today, not copied from the lead file).

## Contact for the pitch
- **Email:** lancaster76@live.com
- **Source:** YellowPages https://www.yellowpages.com/lancaster-ca/mip/lancasters-oil-change-shop-4529602 ("Email Business" mailto, re-checked today). YP listing **unclaimed**, same name and street address (45181 Fern Ave). YP's main phone is **(661) 723-7220**; Google's (661) 729-0080 appears only as YP's extra phone. live.com (Microsoft) has MX.
- **Doubt (moderate):** "lancaster76" echoes the shop name but could just as well be a personal handle (a surname or the city + a year). Only on an unclaimed listing; web search finds nothing else. Treat as MEDIUM/WEAK.
- **Owner:** not named anywhere I found. A 2021 YP review thanks "Chris"; a 2016 one names "Anir". "Hi there".

## Website status
- **None.** Google Maps shows no website and "Claim this business" (unclaimed profile). lancastersoilchangeshop.com, lancasteroilchange.com: NXDOMAIN. YP links only its localsearch microsite.
- **Google profile also shows no opening hours at all** (no hours table on desktop or mobile today).
- Email hook: **"No website, and your Google listing shows no hours at all, so people searching can't tell when you're open."**

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 45181 Fern Ave B, Lancaster, CA 93534, +1 661-729-0080 | Google Maps place page, read 2026-12-19 on desktop (Playwright, logged out, ?hl=en) and on the mobile page (iPhone 13 profile, ?hl=en); YP same name and street, Google's number listed as an extra phone |
| Google rating **4.3**, **138** reviews | Google Maps, desktop and mobile (iPhone profile, ?hl=en), 2026-12-19 |
| Hours Mon–Fri 8 AM–6 PM, Sat 8 AM–5 PM, **labelled "from the shop's directory listing, please call to confirm"** | YP regular hours only (Google lists none). Birdeye snapshot "closes 6 PM" (consistent). |
| Oil change (20 reviews), "oils" (14) | Google review topic chips; YP "Services: Oil Change"; Google About "Offerings: Oil change" |
| Brake checks / brake repair | Google topic "brake check" (2); YP category "Brake Repair" |
| Smog checks | Google topic "smog check" (2); Ardria Crawford review (EVAP leak + smog check) |
| A/C service, radiators, tune-ups | YP categories "Automobile Air Conditioning Equipment-Service & Repair", "Radiators-Repairing & Rebuilding", "Automotive Tune Up Service" |
| Head gasket problem | Iverson Mitchell review |
| "Quality work" 4, "friendly technician" 2, "good folks" 2 | Google review topic chips |
| Credit cards, debit cards, NFC mobile pay | Google About > Payments |

## Review quotes used (verbatim, Google Maps, first names only)
1. Adrianne: "Always fast and efficient I have no complaints. Thanks fellas!!" (full review; 5★, 2 months ago)
2. Jerry: "Very pleasant people and helping above and beyond.reasonable pricing for mechanical repairs and oil change" (full review, original punctuation; 5★, 10 months ago)
3. Iverson: "Staff was very nice and communicated about my head gasket issue and gave fair pricing for the job." (last whole sentence of Iverson Mitchell's review; 5★, 5 months ago)

## Photos
None used. Original SVG: an amber oil drop holding an Antelope Valley poppy field with a Joshua tree under a pale sun; a poppy-dot strip edges the hero.

## Left out on purpose
- **Hours:** Google has none; YP's are used with a clear "call to confirm" label. If the auditor wants zero risk, replace the hours list with "Call for hours".
- **Phone:** YP main (661) 723-7220 differs from Google's (661) 729-0080; page uses Google's (per rules).
- **Diesel:** a 1★ review (Joshua Roe) says they refused a diesel oil change. Page says nothing about diesels or trucks.
- **Steven Arther quote** (lead; "Grateful for prices...less then everyone else's shop"): price-focused, swapped for Iverson.
- **"Top off fluids and put air in tires"** (MapQuest-quoted review): not on Google; not used.
- **Negative reviews:** 3 of 8 visible are 1★ (Joshua Roe diesel refusal; Rafa oil-cap incident; Kenny Reese oil grade), plus a 2016 YP review about an engine seizure after an oil change. The pitch should not oversell reviews.
- No prices, years, warranties, certifications.

## Design idea
"Antelope Valley poppies": a motor-oil-brown hero glowing poppy-orange at the bottom, an SVG amber oil drop filled with a poppy field and Joshua tree, a poppy-dot meadow strip under the hero, Archivo Black headings with Hind body, leaf-shaped icon chips, orange-topped review cards and a dark why-us band with amber underlines.

## QA
Playwright at 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1 (2026-12-19): no console errors, no horizontal scroll (scrollWidth 390/1280), all 6 tel: links are `tel:+16617290080`, form submit is blocked (URL unchanged) and shows "This is a preview. Call us at (661) 729-0080.", robots `noindex,nofollow`, og:image absolute (`https://ryleyreed5-ctrl.github.io/avyo-previews/lancasters-oil-change-shop/og.jpg`), no "$" in the HTML, call bar shown on phones only. Contrast: the DOM scan passes everywhere outside the hero; hero text sits on a gradient, so it was re-checked pixel by pixel (text hidden, worst background pixel vs text colour) at both widths: all pass 4.5:1 (3:1 for large text). Fixed during QA: removed the section padding that doubled the hero's top space, raised the hero sub-line to 13.8px on phones, shrank the art caption so "LANCASTER" no longer clips. og.jpg is a 1200x630 hero screenshot (1680x882 viewport, scaled).

---

# AUDIT: Lancaster's Oil Change Shop (audited 2026-12-19)

**Verdict:** PASS-WITH-FIXES (the email is weak, see below)

**Google today:** 4.3 stars, 138 reviews. Name, 45181 Fern Ave B, Lancaster, CA 93534 and +1 661-729-0080 match on mobile and desktop. Recent reviews are from 2 months ago, and nothing says the shop is closed.

**Hours on Google:** it is literally true that Google shows none. The desktop place page shows "Add hours" and "Add website" with no hours row and no open/closed status. The mobile page shows no hours either.

**Website check:** No website on Google. lancastersoilchangeshop.com, lancasteroilchange.com and lancastersoilchange.com are NXDOMAIN. YP links only its auto-made localsearch.com directory page. No working website.

**Verified email:** lancaster76@live.com. It is the "Email Business" mailto on YP https://www.yellowpages.com/lancaster-ca/mip/lancasters-oil-change-shop-4529602 (**unclaimed**; same name and street). YP's main phone is (661) 723-7220; Google's (661) 729-0080 appears only as YP's extra phone. live.com has MX.
**Email strength:** WEAK. It reads as a personal handle (a surname or the city plus a number), its only tie is an unclaimed listing, and that listing's main phone differs from Google's.

**Final email hook:** "but no website, and your Google listing shows no opening hours at all, so people can't tell when you're open."

**Greeting name:** none.

## Checks
- All 3 quotes match visible Google reviews word for word: Adrianne (full), Jerry (full, original punctuation), Iverson (last sentence). First names only.
- Topics match today: oil change 20, oils 14, brake check 2, smog check 2, quality work 4, friendly technician 2, good folks 2. YP categories cover A/C, radiators, tune-ups and brake repair, plus "Services: Oil Change". Head gasket: Iverson Mitchell.
- Hours on the page come from YP (Mon to Fri 8 to 6, Sat 8 to 5) and are labelled "Hours from the shop's directory listing. Please call to confirm before you come in."
- Page rules all pass.

## Edits made (index.html)
1. Hero line "Oil change is the top topic" changed to "Oil change comes up in 20 of the shop's Google reviews". "Top" cannot be proven, because 6 topics are hidden.
2. "it's the shop's main listed service" changed to "it's a listed service on the shop's directory listing". "Main" was not sourced.
3. "Google's most-mentioned topic" tile changed to "A topic in 20 of the shop's Google reviews".
4. "friendly technician ... good folks in 2 more" changed to "in 2 reviews, and ... in 2".
5. Footer "Listed hours: ..." now ends with "(call to confirm)".
6. Re-made og.jpg because the hero line changed.
