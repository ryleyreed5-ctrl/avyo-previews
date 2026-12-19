# Chuy's Auto Repair Inc. (Cathedral City, CA): preview brief

Slug: `chuys-auto-repair` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/chuys-auto-repair/

Checked 2026-12-19 (batch 9b; every fact below re-checked today, not copied from the lead file).

## Contact for the pitch
- **Email:** marylu1965@hotmail.com
- **Source:** YellowPages https://www.yellowpages.com/cathedral-city-ca/mip/chueys-auto-repair-508380701 ("Email Business" mailto, re-checked today). Listing spelled "Chuey's Auto Repair", **unclaimed**, AKA "Chuy's Alignment And Auto Repair" and "Parts Plus - Chuey's Auto Repair #1 Vella", same address (67390 Sarah St) and phone (760) 325-1800 (extra phone (760) 325-6269). hotmail.com has MX.
- **DOUBT (for the auditor):** a personal address (a woman's name + 1965), not the shop's name; only on an unclaimed YP listing; a web search for it finds nothing tying it to the shop. Could be the owner's spouse or office manager, or stale. Treat as WEAK.
- **Owner:** not clearly named. "Chuy" is in the business name and Arnulfo Rosales's review says "Chuy's shop and he was able to fix...", but no source gives a full owner name. "Hi there" is safest.

## Website status
- **None.** Google Maps shows "Add website" today. chuysautorepair.com, chueysautorepair.com, chuysautorepairinc.com: NXDOMAIN. YP links only its localsearch microsite. Web search: directories only (Birdeye, autobodyshopnear, BBB category pages).
- Email hook: **"No website at all: your Google profile still shows 'Add website' under 148 reviews."**

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name "Chuy's Auto Repair Inc.", 67-390 Sarah St, Cathedral City, CA 92234, +1 760-325-1800 | Google Maps place page, read 2026-12-19 on desktop (Playwright, logged out, ?hl=en) and on the mobile page (iPhone 13 profile, ?hl=en); YP same street number and phone |
| Google rating **4.5**, **148** reviews | Google Maps, desktop and mobile (iPhone profile, ?hl=en), 2026-12-19 |
| Hours Mon–Fri 8 AM–6 PM, Sat 8 AM–3 PM, Sun closed | Google Maps hours table |
| "Can often finish repairs the same day" | Google "Know before you go" review summary (mobile place page) |
| Radiators & leaks | Google topics "radiator replacement" (2), "leak" (2); Kasey Stewart review |
| Muffler, clean weld | Sam review |
| Power parking brake, same day | Mike Lucca review |
| Alternator diagnosed and replaced same day; stalling traced to a circuit board | Koyote Cow review; clovie101 review |
| Fuel pump same day after a tow-in | Arnulfo Rosales review |
| Oil change | Google About "Offerings: Oil change" |
| "Good work" 11, "work quality" 7, "honest mechanic" 3, "honest work" 3 | Google review topic chips |
| Credit cards, debit cards, NFC mobile pay | Google About > Payments |

## Review quotes used (verbatim, Google Maps, first names only)
1. Kasey: "I had a great experience with this shop. It’s always hard to find mechanics willing to work on my vehicle, but they took me in the same day and got my radiator replaced quickly." (first two whole sentences; Google truncates the rest; 5★, 7 months ago)
2. Sam: "Called them in the morning, the price I was told is the price I paid. I am extremely pleased with my new muffler for my civic, weld was done very clean as I asked. I would recommend this place to my friends and family." (full review; 5★, 4 years ago)
3. Mike: "This place is great. I was doing a friend’s brakes and messed up the power parking brake. These guys gave me a number to a tow guy at 9am and they had the car done by 5pm same day and the bill was drastically lower than I expected. Honest, fast and skilled." (full review; 5★, a year ago)

## Photos
None used (17 Google photos, app only). Original SVG: a mid-century desert sunburst with palms, the Santa Rosa mountains and a striped road, on a teal hero with a breeze-block dot pattern.

## Left out on purpose
- **Alignment**: only in the YP AKA "Chuy's Alignment And Auto Repair"; no review or Google mention. Not used. **Exhaust** kept only via Sam's muffler review.
- **Towing** (lead list): the shop *gave a customer a tow driver's number* (Mike Lucca); it does not tow. Left out.
- **Hours disagree:** YP Mon–Fri 8–5 (no Saturday); Birdeye Mon–Thu 7–6; Google Mon–Fri 8–6, Sat 8–3. Page uses Google's, labelled.
- **"Customer-supplied parts"** (Google topic, 2): true per Google, left out (policy could change).
- **Prices:** "fair pricing" is the biggest topic (12); not stated as a promise. Sam's and Mike's quotes mention price in their own words, no figures.
- **Adam Ramirez quote** (lead): 9 years old; replaced by Kasey (7 months). 
- **Negative reviews:** 1 of 8 visible is 1★ (isaac c, a Mini Cooper oil-leak dispute, a month ago).
- No years, warranties, certifications.

## Design idea
"Desert modern": Palm Springs mid-century cues for a Cathedral City shop: deep teal hero with a breeze-block dot pattern and a curved sand edge, an SVG sunburst with palms and mountains, Righteous rounded display type with Nunito Sans body, coral-topped service cards, mustard-outlined why-us tiles and pill-shaped rating badges.

## QA
Playwright at 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1 (2026-12-19): no console errors, no horizontal scroll (scrollWidth 390/1280), all 6 tel: links are `tel:+17603251800`, form submit is blocked (URL unchanged) and shows "This is a preview. Call us at (760) 325-1800.", robots `noindex,nofollow`, og:image absolute (`https://ryleyreed5-ctrl.github.io/avyo-previews/chuys-auto-repair/og.jpg`), no "$" in the HTML, call bar shown on phones only. Contrast: the DOM scan passes everywhere outside the hero; hero text sits on a gradient, so it was re-checked pixel by pixel (text hidden, worst background pixel vs text colour) at both widths: all pass 4.5:1 (3:1 for large text). Fixed during QA: removed the section padding that doubled the hero's top space, raised the hero sub-line to 13.8px on phones, darkened the hero teal so the gold lines pass 4.5:1. og.jpg is a 1200x630 hero screenshot (1680x882 viewport, scaled).

---

# AUDIT: Chuy's Auto Repair Inc. (audited 2026-12-19)

**Verdict:** PASS-WITH-FIXES (the email is weak, see below)

**Google today:** 4.5 stars, 148 reviews. Name "Chuy's Auto Repair Inc.", 67-390 Sarah St, Cathedral City, CA 92234 and +1 760-325-1800 match on mobile and desktop. The shop is open (Mon to Fri 8 to 6, Sat 8 to 3, Sun closed on Google).

**Website check:** Google shows "Add website". chuysautorepair.com, chuysautorepairinc.com, chueysautorepair.com and chuysalignment.com are NXDOMAIN. YP links only its auto-made localsearch.com directory page. No working website.

**Verified email:** marylu1965@hotmail.com. It is the "Email Business" mailto on YP https://www.yellowpages.com/cathedral-city-ca/mip/chueys-auto-repair-508380701 ("Chuey's Auto Repair", **unclaimed**, same street number and phone). hotmail.com has MX.
**Email strength:** WEAK. It is a personal name plus a year, not the business name, and its only tie is an unclaimed directory listing.

**Final email hook:** "but no website: your Google listing still shows 'Add website' where your site should be."

**Greeting name:** none.

## Checks
- All 3 quotes match visible Google reviews word for word: Kasey (first two sentences), Sam (full), Mike (full). First names only.
- Topics match today: radiator replacement 2, leak 2, good work 11, work quality 7, honest mechanic 3, honest work 3, quick repairs 2. Google summary: "Reviewers say they can often finish repairs the same day." Google About lists Oil change.
- Services are traceable: muffler (Sam), power parking brake (Mike Lucca), alternator (Koyote Cow), circuit board (clovie101), fuel pump after a tow (Arnulfo Rosales).
- Page rules all pass.

## Edits made (index.html)
1. Removed the why-us tile "SAT / Open Saturdays / Saturday 8 AM to 3 PM". YP lists Mon to Fri 8 to 5 with no Saturday, so a disputed fact should not be a selling point. Replaced it with "Same day / Quick repairs: Google's review summary says they can often finish repairs the same day, and 'quick repairs' is a review topic". Both parts are on Google today.
2. Hours note now says other listings show different hours (some with no Saturday) and asks people to call to confirm. The footer hours now carry "(call to confirm)".
3. "good work 11, with work quality in 7 more" changed to "in 11 reviews, and ... in 7". Topic counts can overlap.
4. Brakes card "towed in at 9 and done by 5" changed to "done by 5 PM the same day". At 9 AM the shop gave him a tow driver's number; the review does not say the car arrived at 9.
5. Payment note: Google lists cards and NFC, but YP says cash only. Changed to "Google lists credit cards, debit cards and mobile pay. Please call to confirm payment options."
No hero change, so og.jpg was not re-made.
