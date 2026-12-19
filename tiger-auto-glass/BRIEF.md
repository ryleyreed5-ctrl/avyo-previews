# Tiger Auto Glass (Chula Vista, CA): preview brief

Slug: `tiger-auto-glass` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/tiger-auto-glass/

Checked 2026-12-19.

## Contact for the pitch
- **Email:** pizana05@aol.com
- **Source:** YellowPages https://www.yellowpages.com/chula-vista-ca/mip/tiger-auto-glass-481517223 (mailto, re-checked today). YP listing is **unclaimed**; same address and phone. aol.com has MX.
- **Plausibly the shop's:** probably. A personal address (not the shop name), so it may be the owner's personal email or an old one. Moderate.
- **Owner:** **Adam**. F S's Google review: "Adam, the owner, offered me a very reasonable price"; Rillis Enterprise also names Adam. Kevin's quote spells it "Adan". "Hi Adam" is reasonable.

## Website status
- **None.** Google Maps shows "Add website" today. YP links only the microsite tigerautoglassca.localsearch.com. tigerautoglass.com is a parked domain (http returns HTTP 445; https www redirects to a "resultslookup.com" ad search page, checked today).
- **Email hook:** "No website at all (Google shows "Add website", and tigerautoglass.com is a parked "This website is for sale!" page), so your 4.9 stars from 146 Google reviews aren't on a page you own." (rewritten by audit 2026-12-19; see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 1420 Broadway, Chula Vista, CA 91911, (619) 735-0143 | Google Maps https://www.google.com/maps/place/Tiger+Auto+Glass/data=!4m7!3m6!1s0x80d94fa47dbe8eb5:0x9ed9f9fe116b57bc!8m2!3d32.601134!4d-117.0781556!16s%2Fg%2F11f9xqbfbj!19sChIJtY6-faRP2YARvFdrEf752Z4; YP same |
| Google rating **4.9**, **146** reviews | Google Maps, iPhone 13 profile `?hl=en` + desktop, 2026-12-19 (unchanged) |
| Open 24 hours, 7 days | Google Maps hours today; YP also says "Open 24 Hours". Page labels it "per Google" |
| Windshield replacement (35) | Google topic chip |
| Rock chip & crack repair; same-day appointments | Topics "rock chip repair" (2), "crack repair" (2); Kevin Ong (same-day appointment) |
| Back window repair, glass cleaned up | Topic "back window repair" (4); Richard Lozano (rear window, vacuumed broken glass) |
| Side & power windows | Topic "power window repair" (2); F S (shattered front passenger window) |
| Why-us: polite staff 10, clean work 5 | Google topic chips today |

## Review quotes used (verbatim, Google Maps, first names only)
All three found word-for-word on the Google Maps place page today (logged-out desktop read).
1. Kevin (Kevin Ong): first two sentences (a month ago); dropped the pricing sentence.
2. Richard (Richard Lozano): first three sentences (2 months ago)
3. Lucio (Lucio Calderon): first three sentences, ending "…" where Google's logged-out text is cut (7 months ago). Replaced the lead's F S (initials only) and Stephanie Lue (only half her text visible today).

## Photos
None. Original SVG windshield with a glass gradient, reflection streaks, a star-shaped chip and faint tiger-stripe reflections; CSS tiger-stripe pattern behind a frosted-glass hero panel.

## Left out on purpose
- **Mobile service / comes to you:** one review (Oscar Hernandez) says he came to their home. Not stated as a service. Left out.
- **Spanish spoken:** Google AI summary only. Left out.
- **Payment:** YP lists only "amex", which looks incomplete. Left off the page.
- **Years in business:** YP "29 Years" badge only. Not used.
- **Insurance work, prices** (several reviews mention quotes and prices): none on the page.

## Design idea
"Tiger glass": near-black hero with orange tiger stripes and a frosted-glass panel holding the copy, a glossy windshield illustration with a chip, Anton condensed caps with Sora body, orange-on-black. Service cards with an orange stripe; why-us tiles are frosted glass over a striped dark band. Sticky black/orange call bar on phones.

## QA
Playwright at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800, 2026-12-19: no console errors, no horizontal scroll (scrollWidth 390 = clientWidth 390 on mobile), all 6 tel: links are `tel:+16197350143`, no "$" in the HTML, robots `noindex,nofollow`, og:image absolute (`https://ryleyreed5-ctrl.github.io/avyo-previews/tiger-auto-glass/og.jpg`), form submit stays on the page and shows "This is a preview. Call us at (619) 735-0143.", call bar shown on phones only. Automated contrast scan of every visible text node: 0 failures at 4.5:1 (3:1 for large text); decorative stars and SVG art are aria-hidden. Visual check of both screenshots done. og.jpg is a 1440x756 hero screenshot scaled to 1200x630.

## Audit (independent, 2026-12-19)

**Verdict: PASS-WITH-FIXES**

Checked 2026-12-19 (~03:00 UTC) by independent audit. Google data from the Maps place page (iPhone 13 mobile profile `?hl=en` for name/rating/count, desktop for phone/address/hours/reviews/topic chips). Logged-out Google shows 8 reviews per place; every quote on the page was matched word for word against those.

| Item | Result |
|---|---|
| Google rating / count today | **4.9 / 146** (same as page) |
| Verified email | pizana05@aol.com |
| Email source | YellowPages https://www.yellowpages.com/chula-vista-ca/mip/tiger-auto-glass-481517223 (mailto today; same address/phone). aol.com MX ok. |
| Email strength | WEAK: a personal address; the only tie is this YP listing (no source links the name Pizana to the shop). |
| Greeting name ("Hi {name},") | Adam (F S's Google review, 2 weeks ago: "Adam, the owner, offered me..."; Rillis Enterprise also names Adam; Kevin's review spells it "Adan") |

## Final email hook
"No website at all (Google shows "Add website", and tigerautoglass.com is a parked "This website is for sale!" page), so your 4.9 stars from 146 Google reviews aren't on a page you own."

Status: rewritten lightly (quotes the actual parked-page wording).

## Checks
- **Business:** Google: "Tiger Auto Glass", 1420 Broadway, Chula Vista, CA 91911, +1 619-735-0143, Open 24 hours, "Add website". Independent.
- **Website:** No website on Google. YP links only a localsearch.com microsite. tigerautoglass.com loads a parked page titled "tigerautoglass.com - This website is for sale!" (raw curl: HTTP 445/405 from a parking server). tigerautoglasschulavista.com does not resolve.
- **Claims on the page:** Chips: windshield replacement 35 (largest of 10), back window repair 4, rock chip repair 2, crack repair 2, power window repair 2, polite staff 10, clean work 5. Same-day (Kevin, F S). Shattered side window (F S). Glass vacuumed (Richard). 24h hours (Google). Quotes Kevin (first two sentences), Richard (first three sentences): verbatim.
- **Page rules:** Page rules (Playwright, 390px mobile): `noindex,nofollow` present; og:image absolute `https://ryleyreed5-ctrl.github.io/avyo-previews/tiger-auto-glass/og.jpg` (og.jpg is 1200x630); no "$" in the HTML; all tel: links = `tel:+16197350143` = Google phone; form has no action, submit stays on the page and shows "This is a preview. Call us at (619) 735-0143."; scrollWidth 390 = clientWidth 390; no console errors. All edits were outside the hero, so og.jpg was not re-made.

## Edits made to index.html
- Lucio's quote was cut mid-sentence ("...installed in under 24 hours…"). Extended to the end of that sentence: "...installed in under 24 hours, and the best part? They came to my house, so I didn't have to rearrange my day or drive anywhere." (verbatim).
