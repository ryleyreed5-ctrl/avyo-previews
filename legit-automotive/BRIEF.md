# Legit Automotive (Los Angeles, CA): preview brief

Slug: `legit-automotive` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/legit-automotive/

Checked 2026-12-19.

## Contact for the pitch
- **Email:** legitauto10@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/los-angeles-ca/mip/legit-automotive-456837537 (mailto, re-checked today). YP listing is **claimed** (owner-managed); same address and phone. gmail.com has MX.
- **Plausibly the shop's:** yes, strong (claimed listing).
- **Owner:** unknown for sure. Reviews name **Gary and Greg** together ("Gary and Greg at Legit Automotive"); one says "Gary has always taken cared of my car needs" for 10+ years. "Hi Gary and Greg" is reasonable but not confirmed as owners.

## Website status
- **None.** Google Maps shows "Add website" today; YP shows "Add Website". **legitautomotive.com is a different business**: today it loads "Home - Legit Automotive - West Edmonton Subaru Specialist" (curl, 2026-12-19).
- **Email hook:** "No website at all, and legitautomotive.com is a Subaru shop in Edmonton, Canada, so people searching your name can land there instead of your 159 Google reviews."

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 1065 N Gower St, Los Angeles, CA 90038, (323) 469-2886 | Google Maps https://www.google.com/maps/place/Legit+Automotive/data=!4m7!3m6!1s0x80c2bf4aa42730d3:0xb1258e51558641f3!8m2!3d34.0900727!4d-118.3224969!16s%2Fg%2F1v41_qtx!19sChIJ0zAnpEq_woAR80GGVVGOJbE; YP same |
| Google rating **4.8**, **159** reviews | Google Maps, iPhone 13 profile `?hl=en` + desktop, 2026-12-19 (unchanged) |
| Hours Mon–Fri 8 AM–5 PM, Sat 8 AM–1 PM, Sun closed | Google Maps today (YP weekday close differs; Google used) |
| "Hollywood" | YP neighborhood "Hollywood Studio District" |
| Tires: new tires (10), tire repair (4), rotation (2) | Google topic chips today |
| Oil changes (7), brake job (2) | Google topic chips today |
| Diagnosis, shows worn parts | Annappa Nandihal; A Demery (diagnosed loose catalytic converter bolts) |
| Why-us: fair pricing 19, no overselling 4, honest mechanic 4 | Google topic chips today |
| Free street parking, wheelchair accessible | YP (claimed) "Parking: Street, Free; Wheelchair Accessible: Yes" |
| Amex, Mastercard, Visa, Discover | YP payment methods |

## Review quotes used (verbatim, Google Maps, first names only)
All three found word-for-word on the Google Maps place page today (logged-out desktop read).
1. Joey (Joey Paul): full review (2 months ago)
2. Annappa (Annappa Nandihal): first two sentences (2 weeks ago)
3. Howard (Howard Nourmand): first two sentences (2 months ago)

## Photos
None. Original SVG film clapperboard ("PRODUCTION: LEGIT AUTOMOTIVE / LOCATION: N GOWER ST / RATING: 4.8 / SCENE: HOLLYWOOD").

## Left out on purpose
- **Towing and exhaust/muffler** (in the lead's services list): no category or topic I could confirm today. Left out.
- **Years in business:** YP "16 Years" badge; reviews say 10+ years as customers. Not used as a founding claim.
- **Second opinions on dealer quotes:** Google AI summary only. Left out.
- **Prices:** the biggest topic ("fair pricing", 19) is shown as a count only; no amounts.
- Gary / Greg names appear only inside Howard's quote.

## Design idea
"Studio District slate": black hero framed by film-strip sprocket bands, a tilted clapperboard with the shop's details, Archivo Black caps with Archivo body, marquee-gold accents. Service cards wear a black-and-white clapper stripe on top; why-us is a gold band with hard-shadow white cards; reviews are black cards. Square corners throughout. Sticky black/gold call bar on phones.

## QA
Playwright at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800, 2026-12-19: no console errors, no horizontal scroll (scrollWidth 390 = clientWidth 390 on mobile), all 6 tel: links are `tel:+13234692886`, no "$" in the HTML, robots `noindex,nofollow`, og:image absolute (`https://ryleyreed5-ctrl.github.io/avyo-previews/legit-automotive/og.jpg`), form submit stays on the page and shows "This is a preview. Call us at (323) 469-2886.", call bar shown on phones only. Automated contrast scan of every visible text node: 0 failures at 4.5:1 (3:1 for large text); decorative stars and SVG art are aria-hidden. Visual check of both screenshots done. og.jpg is a 1440x756 hero screenshot scaled to 1200x630.

## Audit (independent, 2026-12-19)

**Verdict: PASS-WITH-FIXES**

Checked 2026-12-19 (~03:00 UTC) by independent audit. Google data from the Maps place page (iPhone 13 mobile profile `?hl=en` for name/rating/count, desktop for phone/address/hours/reviews/topic chips). Logged-out Google shows 8 reviews per place; every quote on the page was matched word for word against those.

| Item | Result |
|---|---|
| Google rating / count today | **4.8 / 159** (same as page) |
| Verified email | legitauto10@gmail.com |
| Email source | YellowPages https://www.yellowpages.com/los-angeles-ca/mip/legit-automotive-456837537 (mailto today; listing is "Claimed"; same address/phone). gmail MX ok. |
| Email strength | strong (claimed listing, business-named address) |
| Greeting name ("Hi {name},") | none (Gary and Greg are named in reviews but never as owners) |

## Final email hook
"No website at all, and legitautomotive.com is a Subaru shop in Edmonton, Canada, so people searching your name can land there instead of your 159 Google reviews."

Status: kept (verified today).

## Checks
- **Business:** Google: "Legit Automotive", 1065 N Gower St, Los Angeles, CA 90038, +1 323-469-2886, "Add website". Independent. Hours Mon–Fri 8–5, Sat 8–1, Sun closed (match page; YP says 5:30 weekdays, page follows Google).
- **Website:** No website on Google or YP ("Add Website"). legitautomotive.com loads "Home - Legit Automotive - West Edmonton Subaru Specialist" (unrelated Canadian shop). legitautomotivela.com does not resolve.
- **Claims on the page:** Chips: new tires 10, tire repair 4, tire rotation 2, oil change 7, brake job 2, fair pricing 19, no overselling 4, honest mechanic 4. Diagnosis + worn parts (Annappa). YP: wheelchair accessible, parking "Street, Free", payment amex/all major/mc/visa/discover. "Hollywood" label: not in Google/YP (YP neighborhood says "Central LA") but 1065 N Gower St, 90038 is geographically in Hollywood; left as is. Quotes Joey (full), Annappa (first two sentences), Howard (first two sentences, as Google shows them): verbatim.
- **Page rules:** Page rules (Playwright, 390px mobile): `noindex,nofollow` present; og:image absolute `https://ryleyreed5-ctrl.github.io/avyo-previews/legit-automotive/og.jpg` (og.jpg is 1200x630); no "$" in the HTML; all tel: links = `tel:+13234692886` = Google phone; form has no action, submit stays on the page and shows "This is a preview. Call us at (323) 469-2886."; scrollWidth 390 = clientWidth 390; no console errors. All edits were outside the hero, so og.jpg was not re-made.

## Edits made to index.html
- Services card "Brakes": "Brake jobs done right." -> "Brake jobs. “Brake job” is a topic in the shop’s Google reviews." ("done right" not traceable).
