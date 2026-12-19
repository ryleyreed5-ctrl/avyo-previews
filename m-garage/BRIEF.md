# M-Garage (Tracy, CA): preview brief

Slug: `m-garage` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/m-garage/

Checked 2026-12-19 (batch 10a; every fact re-checked today, not copied from the lead file).

## Contact for the pitch
- **Email:** mgarage209@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/tracy-ca/mip/m-garage-498380268 ("Email Business" mailto, re-read today in Chromium). YP listing is **unclaimed** ("Claim This Business" shown).
- **Ties to the shop:** the YP listing has the same name, address (2461 Holly Dr, Tracy, CA 95376) and main phone (209) 597-5522 as Google. YP also lists fax (209) 597-5516 and an extra phone (209) 833-5078. The address "mgarage209" matches the shop name plus the 209 area code and the YP website mgarage209.com. gmail.com has MX. Unclaimed directory only.
- **Owner:** not named in any source I found (web search, YP, iATN Tracy directory). Reviews mention a "family owned business" but give no owner name. "Hi there" is safest.

## Website status
- **Broken / none.** Google Maps place page (desktop and mobile, logged out, ?hl=en, today): no website field. YP "Other Link"/Website: http://mgarage209.com, which does **not resolve today** (dns.google: NXDOMAIN, Status 3; curl fails). mgarage.com is a parked domain (HTTP 445), not the shop.
- **Email hook:** "I saw M-Garage has 106 Google reviews at 4.6 stars, **but the website on your YellowPages listing, mgarage209.com, doesn't load, and Google shows no website for you.**"

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name M-Garage, 2461 Holly Dr, Tracy, CA 95376, +1 209-597-5522 | Google Maps place page (desktop, Playwright, logged out, ?hl=en), 2026-12-19; YP same address/phone |
| Google rating **4.6**, **106** reviews | Google Maps mobile place page (iPhone 13 profile, ?hl=en) and desktop, 2026-12-19 |
| Hours Mon–Fri 9 AM–5:30 PM, Sat 9 AM–2 PM, Sun closed | Google hours table today. YP shows Mon–Fri 9–5:30 only (no Saturday), so Saturday is labelled "please call to confirm" |
| Auto repair & service, including complex jobs | YP category "Auto Repair & Service"; Christie Beckham review ("completed a complex job same day") |
| Diagnostics ("unique issue") | Christie Beckham review; Google topic "easy fix" (2) |
| Oil changes | Google topic chip "oil change, mentioned in 2 reviews" |
| "Family owned" topic in 8 reviews (hero chip and why-us) | Google review topic chips today: family owned business 8 |
| "Honest mechanic" 5, "honest staff" 5 | Google topic chips today |
| "Explained first": tell you what's needed and what's recommended | Eddie G review; Saida S review ("explanations and the recommendations ... ahead of time") |
| Quick turnaround; complex job same day | Dominique Caceres and Christie Beckham reviews |
| Visa, Mastercard, Amex, Discover, Diners Club, debit, cash, check | YP "Payment method" (unclaimed listing) |

## Review quotes used (verbatim, Google Maps, first names only)
1. Eddie: "They are an awesome hard working family owned business that go above and beyond. They tell you exactly what’s needed and what’s is recommended. They are brutally honest which is great!" (full review; 5★, 6 months ago)
2. Dominique: "Excellent customer service and a quick turnaround on the services! I’m very happy with the experience and would definitely recommend them to anyone looking for a reliable mechanic." (full review; 5★, 3 months ago)
3. Christie: "Friendly and fair price for service. The went above and beyond to diagnose a unique issue on my car and completed a complex job same day. I'm never going anywhere else!" (full review, typo "The" kept; 5★, 11 months ago)

All three checked programmatically against today's Google review text. No "$", no "…" cuts.

## Photos
None used. Original inline SVG: a boxcar-red railroad boxcar stencilled "M-GARAGE / TRACY · CA / 209" on a track with a signal light (Tracy grew up as a Central/Southern Pacific railroad town). No stock photos, no people.

## Left out on purpose
- **Saida S quote** (the lead's first pick): it talks about "recommendations with prices ahead of time"; skipped to keep price talk off the page. **Yousif Hassan quote** ("The best garage in California", "affordable"): skipped as a superlative.
- **"Pricing" topic (20 reviews)** and **"warranty" topic (2)**: not used (no price or warranty claims).
- **"Customers for 13 years"** (Nor Cal review, truncated): not used.
- **Hours conflict:** YP has no Saturday hours; Google says Sat 9–2. Google's hours shown, Saturday marked "call to confirm".
- **Recent 1–2 star reviews (2 of the 8 visible logged out):** Mina Habib, 1★, 4 months ago ("avoid M Garage ... dismissive attitude"); Joe Sierra, 1★, 4 months ago (says he was charged for a misdiagnosis; contains dollar amounts). No owner replies visible.
- Google profile appears claimed (no "Claim this business" link today).

## Design idea
"Tracy rail town": slate-steel hero with a rail-and-tie stripe along its bottom edge, boxcar red (#8e2b1d) and signal amber accents on warm paper, tall condensed Big Shoulders Display caps for headings with Source Sans 3 body. Service cards cast a hard red offset shadow like stencilled freight; why-us cards carry a red top band. Sticky slate call bar with a red rule on phones.

## QA
Playwright, 2026-12-19, at 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1: no console errors, no horizontal scroll (scrollWidth 390/1280), all 7 tel: links are `tel:+12095975522`, form submit shows "This is a preview. Call us at (209) 597-5522." and does not navigate, robots "noindex, nofollow", og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/m-garage/og.jpg), no "$" anywhere in the HTML, call bar shows on phones only. Contrast scan: no text below 4.5:1 (3:1 for large). Fixed during QA: boxcar lettering overflowed its panel (font reduced). og.jpg: 1440x756 hero screenshot scaled to 1200x630 (demo bar hidden).

---

# AUDIT: M-Garage (Tracy, CA) — independent check, 2026-12-19

**Verdict: PASS** (no edits needed)

- **Google today:** 4.6 stars, 106 reviews (mobile place page, iPhone 13 profile, ?hl=en; desktop agrees). Name M-Garage, 2461 Holly Dr, Tracy, CA 95376, tel:+12095975522. Open, hours Mon–Fri 9–5:30, Sat 9–2, Sun closed. No website field ("Add website"). Profile appears claimed (no "Claim this business").
- **Verified email:** mgarage209@gmail.com, found as the "Email Business" mailto on https://www.yellowpages.com/tracy-ca/mip/m-garage-498380268 (same name, address, main phone as Google; YP listing unclaimed). gmail.com MX OK.
- **Email strength:** strong (the address is the shop name plus the 209 area code and matches the shop's own domain name on YP, mgarage209.com).
- **Website check:** YP "Other Link" is http://mgarage209.com. Today: dns.google Status 3 (NXDOMAIN), curl fails. mgarage.com = HTTP 445 parked; m-garage.com = GoDaddy for-sale page; mgaragetracy.com NXDOMAIN. No working site.
- **Final email hook:** "but the website on your YellowPages listing, mgarage209.com, doesn't load, and Google shows no website for you."
- **Greeting name:** none (no public source names the owner; reviews say "family owned" only).
- **Recent 1–2★ reviews:** yes. Mina Habib, 1★, 4 months ago ("avoid M Garage ... dismissive attitude"); Joe Sierra, 1★, 4 months ago (says he was charged for a misdiagnosis). No owner replies visible.

## Claims checked
- Three quotes (Eddie, Dominique, Christie) match Google word for word (full reviews).
- Topic chips match today: family owned business 8, honest mechanic 5, honest staff 5, oil change 2.
- Services (repair, diagnostics, oil changes) trace to YP category, Christie review, oil change chip. Payment list matches YP. Hours match Google.
- Page rules: noindex,nofollow; og:image absolute correct URL; no "$"; all tel: = +12095975522; form stays on page and shows "This is a preview. Call us at (209) 597-5522."; scrollWidth 390 at 390px; no console errors.

## Edits made
None.
