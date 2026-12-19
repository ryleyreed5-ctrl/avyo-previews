# Adams Import Car Specialists (San Diego, CA): preview brief

Slug: `adams-import-car-specialists` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/adams-import-car-specialists/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (Playwright, iPhone 13 profile, ?hl=en). Name, address, phone, hours, website field and review topic chips re-read on the desktop place page the same day. Logged-out Maps shows a limited set of 8 reviews per place; every quote on the page was found verbatim in that text today. No "closed" banner on the place.

## Contact for the pitch
- **Email:** adamsimport@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/san-diego-ca/mip/adams-import-car-specialist-inc-537682547 ("Email Business" mailto, re-checked 2026-12-19). YP listing ("Adams Import Car Specialist Inc") is **unclaimed**; phone (619) 282-5555 and 3166 Adams Ave match Google; YP hours match Google exactly. gmail.com has MX.
- **Plausibly the shop's:** yes, the mailbox is the shop name. From an unclaimed directory listing only.
- **Owner:** not clearly named. Reviews center on **Milad** ("Milad and team", "ask for Milad"), but none calls him the owner. "Hi Milad" is reasonable but not confirmed as owner.

## Website status
- **None.** Google Maps shows "Add website", no website field (2026-12-19). YP links only adamsimportcarspecialistinc.localsearch.com. adamsimportcarspecialists.com, adamsimport.com, adamsimports.com: NXDOMAIN (dns.google today).
- **Email hook:** "No website at all: your Google listing shows "Add website", so your 129 Google reviews (4.7 stars) aren't on a page you own." (set by audit 2026-12-19, see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 3166 Adams Ave, San Diego, CA 92116, +1 619-282-5555 | Google Maps https://www.google.com/maps/place/Adams+Import+Car+Specialists/data=!4m7!3m6!1s0x80d954555d928d1f:0x1f7f8290283e410c!8m2!3d32.7637333!4d-117.1260009!16s%2Fg%2F1tvw56jc!19sChIJH42SXVVU2YARDEE-KJCCfx8 (desktop, 2026-12-19); YP same |
| Google **4.7**, **129** reviews | Google Maps mobile page, iPhone profile, ?hl=en, 2026-12-19 |
| Hours Mon–Fri 8 AM–5:30 PM, Sat 8 AM–2:30 PM, Sun closed | Google Maps; YP agrees |
| German & import cars (Mercedes, BMW, Audi) | Google topics "german car repairs" (3), "foreign car repair" (3), "import car specialist" (2), "Audi maintenance" (4); reviews Samrawit Girma, Emarie Gutierrez, Josh Williams, Angela Chang, Ashley Brooks |
| Check-engine diagnostics; fit in next day | Sriram Sankar review; Levi D. review |
| Transmission (ML350), front differential (BMW X5 diesel) | Markiedub and Ashley Brooks reviews |
| Leaks & cooling (thermostat, hose) | Google topic "leak repair" (3); Levi D. review; Josh Williams (leaks) |
| Electrical, A/C & lights | Google topic "electronics repair" (2); Josh Williams review (a/c issues, headlight issues) |
| Maintenance & oil changes | Google topic "Audi maintenance" (4); Josh Williams review (oil change) |
| "Ask for Milad" | Samrawit Girma review ("I highly recommend asking for Milad") |
| "Trustworthy mechanic" 3, "no upselling" 2, "fast repairs" 3 | Google topic chips, 2026-12-19 |
| Debit, Diners Club, Discover, Mastercard, Visa | YP payment methods |

## Review quotes used (verbatim, Google Maps, first names only)
1. Samrawit (Samrawit Girma, a month ago): first two sentences; the leading ⭐⭐⭐⭐⭐ emoji row dropped.
2. Sriram (Sriram Sankar, 2 months ago): first two sentences.
3. Josh (Josh Williams, 8 months ago): first three sentences.
4. (The lead file's Markiedub quote was swapped: a handle, not a first name.)

## Photos
None used (YP gallery has one image; Google photos are customer uploads). Original inline SVG: a hanging neon-style sign reading ADAMS / IMPORTS with a coupe outline (Adams Avenue's vintage-sign streetscape), softly flickering (off for reduced motion). No stock photos, no people.

## Left out on purpose
- **"40 Years in Business"** (YP, unclaimed): single source. No years on the page.
- **Body repair & painting, engine installation/rebuilding** (YP categories only): not used.
- **Smog checks** (lead's auto-filled list): no support found; Levi's review mentions a separate "smog place". Not used.
- **Prices**: "fair quote", "without price gauging", the BMW dealer estimate in Ashley Brooks' review, Google "diagnostic fee" topic. Not used.
- Milad is named only in the why-us heading/lead and inside quotes; not called the owner.

## Design idea
"Adams Ave neon": midnight-navy radial hero, Righteous display type with Rubik body, neon-coral buttons and mint accents, a soft coral glow on the H1. The art is a hanging neon sign with mint tubing and a coupe outline. Why-us cards on navy with mint hairlines. Sticky navy/coral call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_tools8a/qa/adams-import-car-specialists-mobile.png` and `../_tools8a/qa/adams-import-car-specialists-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 6, all `tel:+16192825555` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/adams-import-car-specialists/og.jpg).
- Form: submit is blocked (URL unchanged) and shows "This is a preview. Call us at (619) 282-5555." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its resolved background; gradients checked against their lightest stop): 0 items below 4.5:1 (3:1 for large text). Decorative SVG art and aria-hidden stars are excluded.
- og.jpg: 1200x630, the hero at 1440x756 (hero padding trimmed for the shot, animations off) scaled down.

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent check against primary sources (Google Maps via Playwright, YellowPages page fetched fresh, curl/browser on domains, dns.google MX). BRIEF.md was not relied on.

- **Verdict:** PASS-WITH-FIXES
- **Google rating today:** 4.7 from 129 reviews (mobile Maps place page, iPhone 13 profile, ?hl=en; desktop page agrees). Matches the page.
- **Verified email:** adamsimport@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/san-diego-ca/mip/adams-import-car-specialist-inc-537682547 (mailto, fetched 2026-12-19). Unclaimed, but name "Adams Import Car Specialist Inc", phone (619) 282-5555 and 3166 Adams Ave match. gmail MX ok.
- **Email strength:** strong (business-name address)
- **Final email hook line:** No website at all: your Google listing shows "Add website", so your 129 Google reviews (4.7 stars) aren't on a page you own.
  - Builder hook said the 129 reviews are "from Mercedes, BMW and Audi owners" — not true of all 129. Rewritten to the plain no-website line (true today).
- **Greeting name:** none (Milad is named in many reviews but never as the owner.)

## Business check
Google Maps (2026-12-19): 3166 Adams Ave, San Diego, CA 92116, +1 619-282-5555, Mon-Fri 8-5:30, Sat 8-2:30. Independent.

## Website check
Google shows "Add website". YP links only adamsimportcarspecialistinc.localsearch.com (YP profile). adamsimportcarspecialists.com, adamsimport.com, adamsimportcar.com, adamsimportcarspecialist.com: do not resolve.

## Claims on the page
3 quotes verbatim (Samrawit first 2 sentences after a star-emoji line; Sriram first 2; Josh first 2). Chips match (Audi maintenance 4, german car repairs 3, foreign car repair 3, leak repair 3, electronics repair 2, trustworthy mechanic 3, no upselling 2, fast repairs 3). ML350 transmission (Markiedub), X5 diesel differential (Ashley Brooks), thermostat/hose (Levi D.), next-day diagnostics (Sriram), A/C, headlights, leaks, oil change (Josh). Payment = YP. Hours = Google.

## Page rules
noindex,nofollow present; og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/adams-import-car-specialists/og.jpg); no "$" in HTML; 6 tel: links, all tel:+16192825555 (= Google phone); form submit blocked, URL unchanged, shows "This is a preview. Call us at (619) 282-5555."; scrollWidth 390 at 390px; 0 console/page errors on mobile (390x844) and desktop (1280x800). og.jpg 1200x630 present.

## Edits made
- None to index.html.
- og.jpg: not re-made (no edit touched the hero).

## Residual risk
None found.
