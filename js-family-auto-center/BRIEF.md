# J's Family Auto Center (Moreno Valley, CA): preview brief

Slug: `js-family-auto-center` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/js-family-auto-center/

Checked 2026-12-15.

## Contact for the pitch
- **Email:** jsfamilyauto1@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/moreno-valley-ca/mip/jays-family-auto-center-504716711 (listed as "Jays Family Auto Center", AKA "J's Family Auto Center"; "Email Business" link, decoded).
- **Owner name:** not verified. A Facebook review thanks "Bobby", but I don't know his role. Use a neutral greeting.

## Website status
- Google Maps lists **jsfamilyautocenter.com**. In a browser it redirects to an unrelated parked "headlinelogic.com" news page (2026-12-15), so the domain no longer serves their site. The lead research had also seen a 503 error.
- Birdeye's website field is only their Facebook page.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 13231 Perris Blvd, Moreno Valley, CA 92553, (951) 242-2886 | Google Maps; Birdeye https://reviews.birdeye.com/js-family-auto-center-149421359402177; YP |
| **4.2 stars, 256 Google reviews** | Google Maps listing (full view, 2026-12-15): "4.2 · 256 reviews" (5★ 191, 4★ 13, 3★ 6, 2★ 5, 1★ 41) |
| Hours: Mon–Fri 8 AM–5 PM, Sat 8 AM–4 PM, Sun closed | Google Maps (full week shown); Birdeye and YP agree |
| Auto repair & service; diagnostics | YP categories ("Auto Repair & Service, Automobile Diagnostic Service") |
| Review topics: experienced mechanics (19), family business (7), courteous staff (6), oil change (5), thorough explanations (3), alignment (3) | Google Maps review topic chips on the listing |
| Oil changes and alignments (as services) | Based on the Google review topics above. Customers mention having them done |
| Payment: Amex, cash, check, debit, Diners Club, Discover, Mastercard, Visa | YP |

## Review quotes used (verbatim, first names only)
All from Birdeye (Facebook reviews shown on Birdeye). No stars are shown on the quotes, because Facebook recommendations have no star value.
1. Justin: "Took my 2007 cobalt here after it had been hit. They helped secure my back bumper at virtually no charge and got me back on the road. Thanks Bobby and all the other guys!"
2. Edward: "Thank you for repairing my Jeep Grand Cherokee. You have another loyal customer." (The source has a stray space before the final period. I removed it.)
3. Bob: "top of the line service👍will be going back🗽"

## Photos
None. Google showed photos only in the logged-out limited view, which I couldn't download, and Birdeye/YP have none. The design uses a CSS "diagnostic scan tool" panel and a blueprint grid. No stock photos.

## Left out on purpose
- **The lead sheet's "563 Google reviews" (Birdeye tally).** Google itself shows 256 today, so the page uses 256. Birdeye's count is probably stale or merged.
- **The 4.2 rating is shown as-is**, as the brief requires. It's lower than the others in this batch and comes from 41 one-star reviews. Worth knowing before the pitch: a site plus review follow-up could be part of the offer.
- **"Family-owned".** The name says "Family" and Google shows "family business" as a review topic, but no listing states ownership. The page only reports the review topic.
- Brakes, A/C, transmission, smog and other services named only in individual reviews. Collision/body work (the bumper review) is not a listed service.
- The second YP phone (951) 867-9023.

## Design idea
"Diagnostic readout": deep navy with a faint blueprint grid, cyan and amber accents, Space Grotesk for headings and body, and IBM Plex Mono for labels. The hero pairs "Check engine light on? Let's find out why." with a scan-tool style panel (rows: Diagnostic scan READY, Auto repair, Oil change DUE?, Alignment). Service cards are labeled SVC-01…04. The "Why us" section turns Google's real review-topic counts into bar meters. A sticky call/directions bar shows on phones.

## QA
Playwright at 390x844 and 1280x800. No horizontal scroll, no console errors, no contrast failures, and all 5 tel: links are +19512422886. The form shows the "Preview only" message. No prices. og.jpg is 1200x630 (hero screenshot).

## Audit 2026-12-15
Independent fact check against Birdeye, YP (https://www.yellowpages.com/moreno-valley-ca/mip/jays-family-auto-center-504716711) and the web.
- Removed "we'll tell you what's going on, in plain words" (hero), "We'll find the cause, explain it and fix it" and "a problem nobody could find? We'll track it down" (promises with no source). Replaced with neutral "call or bring it in" wording.
- "Thorough explanations" tile text changed from "Customers say we explain what we found, clearly" to "A topic Google picks out of our customer reviews."
- og.jpg re-rendered so the hero text matches the page.
- Could not re-open Google Maps myself, so the 256-review count and the review-topic counts rest on the builder's Google Maps reading (its star breakdown does add up to 256 and averages 4.20). Birdeye's tally says Google (563). The 4.2 rating matches both.
- Verified: name, address, phone, hours, YP categories and payment list, quotes (Edward's has a stray space removed before the final period; otherwise word-for-word).
- No website: jsfamilyautocenter.com returns 503 "upstream connect error"; jsfamilyauto.com is a different mobile mechanic ((760) number); Birdeye only links Facebook.
- Email jsfamilyauto1@gmail.com is on the YP page above ("Email Business"); gmail.com has MX.

## Audit 2026-12-15 (counts)
- Google Maps mobile view (Playwright, iPhone 13), searched name + address on 2026-12-15: Google shows 4.2 stars from 256 reviews. Page already says 256, so no change; og.jpg not touched.
