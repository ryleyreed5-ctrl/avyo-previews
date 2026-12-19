# Allen's Wrench (San Marcos, CA): preview brief

Slug: `allens-wrench` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/allens-wrench/

Checked 2026-12-19.

**Email hook:** I saw Allen's Wrench has 224 Google reviews at 4.9 stars, but no website on your Google listing. _(audited 2026-12-19, see AUDIT.md)_

## Contact for the pitch
- **Email:** allenswrenchca@aol.com
- **Where listed:** YellowPages https://www.yellowpages.com/san-marcos-ca/mip/allens-wrench-6067124 ("Email Business" mailto, re-checked today). YP listing is **unclaimed**. Same address and phone; YP extra phone (760) 744-4661.
- **Tie to this shop:** handle "allenswrenchca" = business name + CA. aol.com has MX. Only the unclaimed YP listing ties it to the shop.
- **Owner:** not identified. Reviews name "Kyle" (staff, Kelly Hathaway's review). No source names an owner (an "Allen" is implied by the name only). Greeting: "Hi Allen's Wrench team".

## Website status
- **None.** Google Maps (today): "Add website". YP links only the directory microsite allenswrench.localsearch.com. allenswrench.com is a ParkLogic parked/redirect domain (today: HTTP 503 via http, earlier "Redirecting..."), not shown to be theirs. allenswrenchsanmarcos.com NXDOMAIN.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 1620 Grand Ave #8, San Marcos, CA 92078; +1 760-744-1192 | Google Maps, today |
| **4.9 stars, 224 reviews** | Google Maps mobile and desktop, today. Histogram 5★ 217, 4★ 2, 3★ 1, 2★ 1, 1★ 3 |
| Hours Mon–Fri 8 AM–5 PM, Sat–Sun closed | Google (Thu/Fri Christmas week marked "hours might differ"); YP and localsearch agree (Mon–Fri 8–5) |
| Oil changes (and leak found) | Google chip "oil change" (6); gabrielle shortt; Google About "Oil change" |
| Diagnostics (leaks, stalling, noises) | YP category "Automobile Diagnostic Service"; Brooke Weber (stalling, throttle body), Kelly Hathaway (cold-start screech), Cat Mom (oil leak) |
| Timing belt, drive belt | chip "timing belt replacement" (4); Henry Clift (Miata timing belt); Kelly Hathaway (drive belt) |
| Brake pads | hannah buckley |
| Battery replacement, valve adjustment | chips "auto battery replacement" (2), "valve adjustment" (2) |
| Hondas, Mazdas (Miatas), Toyotas | Ron ("I believe they specialize in Honda, Toyota and Mazda"), Henry Clift (Miata), Kelly Hathaway (Honda Fit), Brooke Weber (Honda). Page says "reviewers bring in", not "specialists" |
| Why-us: "trustworthy mechanics" 6, "no upselling" 4 | Google topic chips |
| Appointments recommended | Google About tab; hannah buckley ("called ahead to schedule a drop-off") |
| Visa, Mastercard, Amex, debit, tap-to-pay | YP (Amex, MasterCard, Visa); Google About (credit, debit, NFC) |

## Review quotes used (verbatim, Google Maps, first names only)
1. Ariel: "I am a repeat customer because I love the attention to detail that my car gets at the service center. Everyone there wants to make sure that you're well informed about your car. The staff is super friendly." (first three sentences; 3 months ago, 5★)
2. Gabrielle: "Went there this morning because my car had a small oil leak. They found it quickly with no charge and then did an oil change. Very reasonable. Everyone was very polite and efficient. Definitely recommend." (full; a month ago, 5★)
3. Henry: "Allen's Wrench was cited as the go to place for all things Mazda Miata via online discussion/forum groups. Let me start by saying these guys are the real deal. Excellent people, Excellent service." (first three sentences; 10 months ago, 5★)

## Photos
None. Original inline SVG pegboard with a big wrench, screwdriver and hammer outlines and a "SAN MARCOS" tag; the hero itself is a CSS pegboard.

## Left out on purpose
- **"Specializes in Honda/Toyota/Mazda/Acura":** from one reviewer's "I believe", a Google AI note and a Google summary line ("If you're a Honda, Mazda, or Acura owner..."); YP lists brand "acura". Page only says reviewers bring these makes; Acura not named.
- Brooke Weber's "My family has been going here for 20 years": not used as a years-in-business claim.
- Free diagnosis ("didn't charge me", "no charge"): appears inside Gabrielle's quote only; no "free" promise elsewhere.
- Tire rotation, glass-repair referral, follow-up calls (single reviews): not listed.
- **Negative signals:** 3 one-star and 1 two-star review total; none among the 8 reviews logged-out Maps shows (all 5★, no sort).

## Design idea
"Pegboard tool wall": the whole hero is a tan pegboard (CSS dot grid) with dark-charcoal text and a deep teal call button; the art is a pegboard with tool silhouettes. Space Grotesk headings, IBM Plex Sans body. Service cards are hard-edged with an offset tan shadow, why-us cards dashed like a tool outline. Charcoal footer and call bar.

## QA
Playwright 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1, 2026-12-19: no console errors, no horizontal scroll, 6 tel: links all `tel:+17607441192`, no "$" in the HTML, `noindex, nofollow`, og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/allens-wrench/og.jpg), form shows "This is a preview. Call us at (760) 744-1192..." without navigating, call bar phones only. Contrast: fixed the hero subtitle (3.91:1 → darker brown); scan now clean. Quotes verified verbatim. og.jpg 1200x630.


---

# Audit: allens-wrench

Independent audit, 2026-12-19. Sources checked directly (Google Maps place page mobile + desktop, YellowPages mip page, curl + headless Chromium on every listed/guessed site, dns.google MX), not the builder's notes.

- **Verdict:** PASS-WITH-FIXES
- **Google today:** 4.9 stars, 224 reviews (unchanged). Histogram 217/2/1/1/3.
- **Business:** Open. Google: Allen's Wrench, 1620 Grand Ave #8, San Marcos, CA 92078, +1 760-744-1192.
- **Website check:** Google: no website. YP website -> allenswrench.localsearch.com (YP auto-generated stub; loads with name/phone/hours only). MapQuest lists allenswrench.com -> ParkLogic parked page ("This page has been created by ParkLogic"), not a site. allenswrenchca.com does not resolve.
- **Verified email and source:** allenswrenchca@aol.com - YP mip https://www.yellowpages.com/san-marcos-ca/mip/allens-wrench-6067124 (mailto; unclaimed; same phone/address). Also on the YP localsearch stub (same source family). aol.com MX OK.
- **Email strength:** strong (handle = business name; only tie is YP, but not a personal-looking address)
- **Final email hook line:** but no website on your Google listing.
- **Greeting name:** none (Kyle named as staff; no owner named).
- **Recent 1-2 star reviews:** Unknown recency (8 visible all 5 stars). Only 3 one-star + 1 two-star in total.

## Claims check
Checked: oil change + leak check (gabrielle, Cat Mom), diagnostics leaks/stalling/noise (gabrielle, Brooke, Kelly), timing belt (topic 4, Henry), drive belt (Kelly), brake pads (hannah), battery replacement + valve adjustment (Google topics, 2 each), Honda/Mazda/Miata/Toyota (Ron, Henry, Kelly). Topics trustworthy mechanics 6, no upselling 4. Appointments recommended (About). Visa/MC/Amex (YP), debit + NFC (Google). Hours Mon-Fri 8-5 (Google). Quotes Ariel, Gabrielle, Henry verbatim.

## Page rules
Page rules (Playwright, 390x844 iPhone 13 profile): noindex,nofollow present; og:image absolute https://ryleyreed5-ctrl.github.io/avyo-previews/allens-wrench/og.jpg (1200x630); no "$" in HTML; all 6 tel: links = Google phone tel:+17607441192; form has no action, preventDefault, shows the "This is a preview. Call us at ..." message without navigating; scrollWidth 390 = clientWidth (no horizontal scroll); no console errors or failed requests.

## Edits made
index.html: service card title "Batteries & tune-ups" -> "Batteries & valve adjustments" ("tune-ups" not in any source; card text already said battery replacement and valve adjustments). Not in hero, so og.jpg unchanged. BRIEF.md hook rewritten (was "but no website.").
