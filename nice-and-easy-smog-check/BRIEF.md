# Nice & Easy Smog Check (Temecula, CA): preview brief

Slug: `nice-and-easy-smog-check` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/nice-and-easy-smog-check/

Checked 2026-12-15.

## Contact for the pitch
- **Email:** niceneasysmogcheck@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/temecula-ca/mip/nice-easy-smog-check-480727042 ("Email Business" link, decoded; the listing is marked "Claimed").
- **Owner / officer:** The California DCA license record lists **Adriana L. Mejia** as President/Secretary/Treasurer (https://search.dca.ca.gov/profile/1310/RC/277194/). "Hi Adriana" is a reasonable greeting. Her name is not on the page.

## Website status
- Google Maps lists **niceneasysmogcheck.com**. It redirects to their Yelp page (yelp.com/biz/nice-and-easy-smog-check-temecula), so they have no website of their own.
- Birdeye lists no website. YP links only a localsearch.com listing page.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name (Google: "Nice & Easy Smog Check Star Station"), 28710-A Las Haciendas St, Ste A & B, Temecula, CA 92590, (951) 308-4555 | Google Maps; Birdeye https://reviews.birdeye.com/nice-easy-smog-check-star-temecula-156069438752441; DCA record |
| 4.9 stars, 456 Google reviews | Birdeye "Google (456)"; Google Maps shows 4.9 |
| STAR station | Google Maps business name "…Star Station"; Birdeye name "Nice & Easy Smog Check Star Temecula" |
| BAR license **#277194**, type "Smog Station – Test & Repair", status **Valid**, expires July 31, 2027; also an Automotive Repair Dealer under the same number | California DCA/BAR lookup https://search.dca.ca.gov/profile/1310/RC/277194/ (viewed 2026-12-14 PT). The page links "verify" to it |
| Smog repair | Same license type: "Test & Repair" |
| Hours: Mon–Thu 9 AM–5 PM, Fri 9 AM–4 PM, Sat 9 AM–3 PM, Sun closed | MapQuest https://www.mapquest.com/us/california/nice-easy-smog-check-temecula-443691187. Google Maps showed Monday 9 AM–5 PM, which matches. See "Left out" for older conflicting hours |
| In and out in 15 minutes; office dog Turbo | Google reviews (Jack; Miguel also mentions Turbo) shown on Birdeye |
| Cash and all major credit cards | YP |

## Review quotes used (verbatim, Google reviews shown on Birdeye, first names only)
1. Jack: "It really was nice and easy! The people are great and the office dog Turbo is adorable. In and out in 15 minutes"
2. Miguel: "I always have a great experience when I come to get my smog here! The staff is friendly, professional, and they make the whole process quick and stress-free." (The first two sentences of a longer review.)
3. Maria: "Super nice, family owned place. Even my 7 year old daughter enjoyed the waiting time!"

## Photos
None available (YP: no photos; Birdeye: default image; Google gave a limited view). The design uses CSS clouds, soft green hills and a "smog check ticket" card with a PASS stamp. No stock photos.

## Left out on purpose
- **Older hours** on Birdeye (Mon–Fri 8–6, Sat 9–4) and YP/localsearch (Mon–Fri 8–6, Sat 8–4, Sun 10–3). Google's current Monday 9–5 matches MapQuest, so I used MapQuest's week. Confirm with the owner.
- **"Family owned"** is not claimed. It appears only inside Maria's quote.
- **"Nice/easy Vehicle Registration Services More"**, a DMV business partner at the same address (Suite A). It may be the same family's business, but I couldn't confirm it, so registration services are not on the page.
- **Prices** (none on the page), the 2017 holiday closures on YP, and the officer name.

## Design idea
"Clean air, nice and easy": fresh leaf green and sky blue with a sunny yellow accent. Fredoka (rounded, friendly) headings and Nunito body text, matching the "nice and easy" name. The hero has a pale sky, soft CSS clouds, rolling Temecula-style green hills, and a tilted ticket card showing the real BAR license #277194, "Test & Repair", "Valid", with a green PASS stamp. The why-us tiles are 15 min / 4.9★ / #277194 / Turbo. Review cards are white speech bubbles on deep green. Hours sit with a "verify" link to the state license. The form has a "My DMV notice says STAR station" option. A sticky call/directions bar shows on phones (white, so it differs from the others).

## QA
Playwright at 390x844 and 1280x800. No horizontal scroll, no console errors, no contrast failures (gold stars were darkened to #8f6a00 to pass on white), and all 5 tel: links are +19513084555. The form shows the "Preview only" message. No prices. og.jpg is 1200x630 (hero screenshot).

## Audit 2026-12-15
Independent fact check against Birdeye, YP (https://www.yellowpages.com/temecula-ca/mip/nice-easy-smog-check-480727042), MapQuest, the DCA license page and the BAR STAR report card.
- Changed the services heading "Everything you need to pass" (implies a pass) to "Smog checks, start to finish".
- STAR claim verified: BAR STAR report card https://bar.ca.gov/star/report/station/?id=277194 shows "Current STAR Status: CERTIFIED". **Warning:** the same page says the current quarter result is Fail and "The station's STAR certification is under review". If BAR decertifies them, every STAR mention must come off the page. Don't bring up STAR in the pitch.
- Verified: license 277194 Smog Station Test & Repair, Valid, expires July 31, 2027 (DCA); 4.9 / Google (456) on Birdeye; all three quotes word-for-word; YP payment "cash, all major credit cards".
- Hours (Mon–Thu 9–5, Fri 9–4, Sat 9–3) match MapQuest. The claimed YP listing still says Mon–Fri 8–6, Sat 8–4, Sun 10–3, and Birdeye differs too, so confirm the hours with the owner.
- No website: niceneasysmogcheck.com 302-redirects to their Yelp page. BBB shows an older "Nice & Easy Smog Check Temecula" at 43062 Via Dos Picos (not used).
- Email niceneasysmogcheck@gmail.com is on the claimed YP page above ("Email Business"); gmail.com has MX.

## Coordinator edit 2026-12-15
Removed all STAR wording (title, brand line, hero, ticket, services card, form option, meta description). The BAR report card shows the STAR certification "under review" with a failing current quarter, so STAR is not claimed. Kept the verified license #277194 (Test & Repair).

## Audit 2026-12-15 (counts)
- Google Maps mobile view (Playwright, iPhone 13), searched name + address on 2026-12-15: Google shows 4.9 stars from 478 reviews. Page said 456 (Birdeye tally). Updated every count in index.html (meta description, hero, why-us/reviews text) from 456 to 478; rating 4.9 unchanged. og.jpg re-rendered at 1200x630 with the new count. Note: the facts table above still records the earlier 456 figure; 478 is the current Google count.
