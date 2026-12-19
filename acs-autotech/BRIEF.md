# AC's AutoTech Inc (Duarte, CA): preview brief

Slug: `acs-autotech` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/acs-autotech/

Checked 2026-12-19.

**Email hook:** I saw AC's AutoTech has 134 Google reviews at 4.7 stars, but no website on Google, and your YellowPages listing still links to Brian's old website, which no longer works. _(audited 2026-12-19, see AUDIT.md)_

## Contact for the pitch
- **Email:** acautotechshop@gmail.com
- **Where listed:** YellowPages https://www.yellowpages.com/duarte-ca/mip/acs-auto-tech-8885075 ("AC's Auto Tech", "Email Business" mailto, re-checked today). YP listing is **unclaimed**. Same address and phone.
- **Tie to this shop:** handle "acautotechshop" matches the new business name (the YP page was updated with the new name and email but still carries the old owner's website). gmail.com has MX. Only the unclaimed YP listing ties it.
- **Owner:** **AC**, per Google reviews only: Sweetpea Sal (10 months ago) "I met AC, the new owner of Brian's automotive today"; Lenora Flint and Tony Casteneda also credit AC. No official source (state records not checked; BAR lookup blocked by a bot check). "Hi AC" fits the reviews but is review-sourced.

## Website status
- **None of its own.** Google Maps (today): "Add website". YP "Visit Website" → https://brianleeauto.com/index.php/contact-us = **HTTP 404**; the domain root shows "brianleeauto.com is registered at Namecheap. Domain registration has expired." (Playwright, today). That was the previous owner's site (Wayback 200 capture 2024-12-23). acsautotech.com and acautotech.com: NXDOMAIN.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name "AC's AutoTech Inc", 2104 Huntington Dr, Duarte, CA 91010; +1 626-256-6018 | Google Maps, today |
| **4.7 stars, 134 reviews** | Google Maps mobile and desktop, today. Histogram 5★ 113, 4★ 13, 3★ 3, 2★ 2, 1★ 3 |
| Hours Mon–Fri 8 AM–5 PM, Sat 8 AM–4 PM, Sun closed | Google; YP agrees |
| Electrical problems, wiring short | David Wiggins (2 weeks ago) |
| Oil changes, oil/air/cabin filters | chips "oil change" (4), "oil filter replacement" (2), "air & cabin filter replacement" (2) |
| Thermostat, water pump | chips "thermostat replacement" (2), "water pump replacement" (2) |
| Wheel bearing, grinding noise | Michael (6 months ago) |
| Diagnostics, kept informed | David Wiggins ("kept me informed of his findings all along the way") |
| Why-us: "honest mechanic" 8 | Google topic chip |
| Carrying on from Brian's automotive | Sweetpea Sal, Lenora Flint reviews; YP still links brianleeauto.com; older reviews on the same Google listing thank Brian |
| Cash, check, debit, Apple Pay, major cards; wheelchair-accessible entrance | YP payment list; Google About (wheelchair-accessible entrance, parking, restroom) |

## Review quotes used (verbatim, Google Maps, first names only)
1. Tony: "AC is a very great guy! He honest and up straight with you. I would highly recommend anybody to take their car there. There work is very excellent and a lot better price than the dealers." (full; 3 months ago, 5★)
2. David: "I had an electrical problem that no one else wanted to touch.AC and his crew worked very hard to find the exact source of the problem that was most likely somewhere in the wiring harness.They worked for at least 5 hours to pin point the short." (first three sentences, spacing as written; 2 weeks ago, 5★. The rest of his review contains a dollar amount and is not used.)
3. Michael: "I've been here a few times and had great experiences every time. Today I picked up my car for a wheel bearing replacement. My car was making a subtle grinding noise and I decided to take it here to get it diagnosed and repaired. The car came back sounding smooth, like a new car when driving." (first four sentences; 6 months ago, 5★)

## Photos
None. Original inline SVG: San Gabriel foothills over Duarte, a white car hooked to a yellow multimeter, teal circuit traces.

## Left out on purpose
- **Smog checks** (lead file; Google chip "smog check", 2): couldn't confirm the shop is a smog station (David's review implies the opposite situation). Not listed.
- **Brakes / ABS** (Raul Lopez) and Karrie Ogden's quote: from the Brian era, before the ownership change. Not used for services or quotes.
- **A/C repair** (lead file): no source found. **Car wash / detailing** (YP categories): leftover categories, not used.
- Google "Know before you go" (refreshed waiting room with coffee bar): AI-generated, not used.
- "Cost" chip (32) and dealer-price comparisons: no price claims beyond Tony's verbatim quote.
- **Negative signals:** 3 one-star and 2 two-star reviews; none among the 8 visible (no sort on logged-out Maps).

## Design idea
"Circuit & foothills": deep slate hero with a faint teal circuit grid, Exo 2 headings with Barlow body, electric-teal pill buttons, an illustration of a car on a multimeter in front of the San Gabriel foothills. Why-us leads with the Brian's-to-AC's continuity; an "Open Saturday" hero badge. Sticky slate/teal call bar on phones.

## QA
Playwright 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1, 2026-12-19: no console errors, no horizontal scroll, 6 tel: links all `tel:+16262566018`, no "$" in the HTML, `noindex, nofollow`, og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/acs-autotech/og.jpg), form shows "This is a preview. Call us at (626) 256-6018..." without navigating, call bar phones only. Contrast: hero given a solid fallback colour (the scanner misread the gradient) and the teal kicker darkened (was 4.45:1); scan now clean (all text ≥ 4.5:1). Quotes verified verbatim. og.jpg 1200x630.


---

# Audit: acs-autotech

Independent audit, 2026-12-19. Sources checked directly (Google Maps place page mobile + desktop, YellowPages mip page, curl + headless Chromium on every listed/guessed site, dns.google MX), not the builder's notes.

- **Verdict:** PASS (hook rewritten)
- **Google today:** 4.7 stars, 134 reviews (unchanged). Histogram 113/13/3/2/3.
- **Business:** Open. Google: AC's AutoTech Inc, 2104 Huntington Dr, Duarte, CA 91010, +1 626-256-6018. Took over Brian's automotive at the same address (Sweetpea Sal: "AC, the new owner of Brian's automotive"; Lenora Flint: "AC who bought Brian's business").
- **Website check:** Google: no website. YP website -> brianleeauto.com/index.php/contact-us = 404; brianleeauto.com root = Namecheap "Domain registration has expired" page. acsautotech.com / acsautotechinc.com / acautotech.com do not resolve. MapQuest listing (AC's AutoTech, same address) has no website.
- **Verified email and source:** acautotechshop@gmail.com - YP mip https://www.yellowpages.com/duarte-ca/mip/acs-auto-tech-8885075 (listing titled "AC's Auto Tech", mailto present; unclaimed; same phone/address). The handle names the CURRENT business (AC's AutoTech), not Brian's, so it was added after the change of owner. gmail MX OK.
- **Email strength:** strong (handle = current business name)
- **Final email hook line:** but no website on Google, and your YellowPages listing still links to Brian's old website, which no longer works.
- **Greeting name:** AC (Google reviews name AC as the new owner who bought Brian's business, 6-10 months ago).
- **Recent 1-2 star reviews:** Unknown recency (8 visible: 7x5, 1x4). Only 3 one-star + 2 two-star in total.

## Claims check
Checked: electrical/wiring short (David), oil change + oil/air/cabin filter (Google topics), thermostat + water pump (topics), wheel bearing + grinding noise (Michael), diagnostics/kept informed (David). Honest mechanic topic 8. Brian's -> AC (Lenora, Sweetpea Sal). Sat 8-4 (Google). Cash/check/debit/Apple Pay/major cards (YP), wheelchair-accessible entrance (Google). Quotes Tony, David verbatim; Michael verified verbatim after expanding the full review. Hero SVG shows a decorative multimeter reading "12.6" (a battery-voltage illustration, not a business claim) - left as is.

## Page rules
Page rules (Playwright, 390x844 iPhone 13 profile): noindex,nofollow present; og:image absolute https://ryleyreed5-ctrl.github.io/avyo-previews/acs-autotech/og.jpg (1200x630); no "$" in HTML; all 6 tel: links = Google phone tel:+16262566018; form has no action, preventDefault, shows the "This is a preview. Call us at ..." message without navigating; scrollWidth 390 = clientWidth (no horizontal scroll); no console errors or failed requests.

## Edits made
index.html: none. BRIEF.md hook shortened and de-jargoned (dropped "domain registration has expired").
