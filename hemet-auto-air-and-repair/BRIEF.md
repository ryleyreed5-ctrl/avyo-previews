# Hemet Auto Air & Repair (Hemet, CA): preview brief

Slug: `hemet-auto-air-and-repair` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/hemet-auto-air-and-repair/

Checked 2026-12-19 (batch 9b; every fact below re-checked today, not copied from the lead file).

## Contact for the pitch
- **Email:** bayleebelle@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/hemet-ca/mip/hemet-auto-air-conditioning-radiator-service-9271728 ("Email Business" mailto, re-checked today). Listing name "Hemet Auto Air Conditioning & Radiator Service", **unclaimed**, same address (186 S Western Ave) and same phone (951) 652-7878. gmail.com has MX.
- **DOUBT (for the auditor):** the address looks personal (a first name + "belle"), not the shop's name. It is listed only on an unclaimed YP listing; a web search for "bayleebelle" finds no page tying it to the shop (or to anyone). It may belong to an owner, family member or office person, or be stale. Treat as WEAK.
- **Owner:** not named in any source I found. Reviews name staff Alex (front desk), Max (mechanic) and Armondo. "Hi there" is safest.

## Website status
- **None.** Google Maps shows "Add website" (no website field) today. hemetautoairandrepair.com, hemetautoair.com, hemetautoairrepair.com: NXDOMAIN (dns.google, today). YP links only its localsearch microsite. Web search finds only directories (U-Haul dealer page, Birdeye, BBB category pages).
- Email hook: **"No website at all: your Google profile still says 'Add website'."**

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 186 S Western Ave, Hemet, CA 92543, +1 951-652-7878 | Google Maps place page, read 2026-12-19 on desktop (Playwright, logged out, ?hl=en) and on the mobile page (iPhone 13 profile, ?hl=en); YP same address and phone |
| Google rating **4.4**, **162** reviews | Google Maps, desktop and mobile (iPhone profile, ?hl=en), 2026-12-19 |
| Hours Mon–Sat 9 AM–6 PM, Sun closed | Google Maps hours table (Thu Dec 24 shows "Christmas Eve, hours might differ") |
| A/C repair (16 reviews), compressor (7), condenser replacement (2), leaking (5) | Google review topic chips |
| Radiators & cooling | YP listing name "...Air Conditioning & Radiator Service"; Ryan Berg review (coolant hose/flange repaired next day) |
| Check engine / diagnosis | Google topic "quick diagnosis" (2); Mr ortega review (check engine light resolved right away) |
| Brakes & rotors, walk-ins | Rebecca Macias review (rotors and brakes as a walk-in); michael cortez review (Saturday walk-in) |
| Trucks | Google topic "truck care" (2); michael cortez (2014 Silverado, condenser) |
| Oil change / tune-ups | Google About "Offerings: Oil change"; YP category "Automotive Tune Up Service" |
| "Informative staff" 3, "clear explanations" 2 | Google review topic chips |
| Credit cards, debit cards, NFC mobile pay | Google About > Payments |

## Review quotes used (verbatim, Google Maps, first names only)
1. Rebecca: "First time coming in for rotors and brakes and was very happy with my experience. The younger gentleman at the front desk was very  kind and helpful. They were also pretty quick for being a walk in. Definitely coming back." (full review; 5★, a month ago)
2. Ryan: "My car blew a coolant hose/flange in the mountains and I had it towed here. They looked into it quickly and confirmed the issue, and were able to repair it the next day so I could make the long drive home. Great communication, excellent service, friendly and respectful. A+ thank you." (full review; 5★, a year ago)
3. Michael: "I ended up having a bad condenser they were more then happy to show me where the leak was and teach me on how they would fix it. Max was the mechanic that worked on my vehicle. And he was very patient with me answered all my questions." (sentences 5–7 of michael cortez's review, whole sentences; 5★, 3 years ago)

## Photos
None used. Google shows 24 photos (app only); no stock photos. The page uses an original SVG: a dashboard A/C vent with a snowflake in front of the San Jacinto mountains and a desert sun.

## Left out on purpose
- **Lead quote from "lionel DjiPhantomPro"** replaced: Google truncates it after two sentences that say nothing about the result; Ryan Berg's full review used instead.
- **Towing** (lead services list): no source says the shop tows; one customer *had his car towed* there. Left out.
- **Diesel / fuel injection** (YP category "Engines-Diesel-Fuel Injection Parts & Service"): no review or Google source. Left out.
- **"Since 1984"** (Birdeye only) and **"Hemet Auto Air and Repair LLC"** name variant: one directory each, not on the page.
- **Hours disagreement:** YP lists Mon–Fri 9–6 only (no Saturday); Birdeye shows Saturday closed; U-Haul's dealer page and Google say Mon–Sat 9–6. A review describes a Saturday-morning walk-in (3 years ago). Page shows Google's hours with "Hours as listed on Google... call ahead". Auditor may prefer to drop Saturday.
- **Other phone numbers** in directories ((951) 305-4878 U-Haul, (951) 562-7878 body-shop directory): not used; Google and YP both say (951) 652-7878.
- **YP "Parking: Valet"** and payment list (Diners Club, check, cash): not used; payments come from Google About.
- **Negative reviews:** 2 of 8 visible reviews are 1★ (Marcus Kelly / marcus kelly, an A/C + power-steering dispute with the owner replying). Nothing on the page contradicts them, but the pitch should not claim spotless reviews.
- No prices, no warranties, no years, no certifications.

## Design idea
"San Jacinto Valley cool air": deep navy hero with a jagged mountain edge, an SVG A/C vent and snowflake under a desert sun, ice-blue call button and peach accents. Saira Condensed caps for headings (gauge/label feel) and Work Sans body; services in white rounded cards with ice-blue icon dots; a navy why-us band; pill-shaped buttons. Navy/ice-blue sticky call bar on phones.

## QA
Playwright at 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1 (2026-12-19): no console errors, no horizontal scroll (scrollWidth 390/1280), all 6 tel: links are `tel:+19516527878`, form submit is blocked (URL unchanged) and shows "This is a preview. Call us at (951) 652-7878.", robots `noindex,nofollow`, og:image absolute (`https://ryleyreed5-ctrl.github.io/avyo-previews/hemet-auto-air-and-repair/og.jpg`), no "$" in the HTML, call bar shown on phones only. Contrast: the DOM scan passes everywhere outside the hero; hero text sits on a gradient, so it was re-checked pixel by pixel (text hidden, worst background pixel vs text colour) at both widths: all pass 4.5:1 (3:1 for large text). Fixed during QA: removed the section padding that doubled the hero's top space, raised the hero sub-line to 13.8px on phones, removed an orange glow that sat behind the hero text on phones. og.jpg is a 1200x630 hero screenshot (1680x882 viewport, scaled).

---

# AUDIT: Hemet Auto Air & Repair (audited 2026-12-19)

**Verdict:** PASS-WITH-FIXES (the email is weak, see below)

**Google today:** 4.4 stars, 162 reviews. I checked the mobile place page (iPhone 13 profile, ?hl=en) and the desktop page. Name, 186 S Western Ave, Hemet, CA 92543 and +1 951-652-7878 all match. Hours are listed and nothing says the shop is closed.

**Website check:** Google shows "Add website". hemetautoairandrepair.com, hemetautoair.com, hemetautoairrepair.com and hemetautoairconditioning.com do not resolve (NXDOMAIN). YP links only its own auto-made localsearch.com directory page. No working website.

**Verified email:** bayleebelle@gmail.com. It is the "Email Business" mailto on YP https://www.yellowpages.com/hemet-ca/mip/hemet-auto-air-conditioning-radiator-service-9271728 (listing name "Hemet Auto Air Conditioning & Radiator Service", same address and phone, **unclaimed**). gmail.com has MX.
**Email strength:** WEAK. It is a personal handle that does not contain the business name, and its only tie to the shop is an unclaimed directory listing.

**Final email hook:** "but no website: your Google listing still shows 'Add website' where your site should be."

**Greeting name:** none (no source names an owner).

## Checks
- All 3 quotes match visible Google reviews word for word: Rebecca (full review), Ryan (full review), Michael (whole sentences 5 to 7). First names only.
- Topic counts match Google today: ac repair 16, compressor 7, leaking 5, condenser replacement 2, informative staff 3, clear explanations 2, truck care 2, quick diagnosis 2. Google About lists Oil change and credit/debit/NFC payments. YP lists the "Automotive Tune Up Service" category.
- Page rules: noindex,nofollow. og:image is absolute. No "$". All 6 tel: links are +19516527878. The form is blocked and shows the preview message. scrollWidth is 390 at 390px. No console errors.

## Edits made (index.html)
1. Hero line "A/C repair is the topic customers mention most" changed to "A/C repair comes up in 16 of the shop's Google reviews". Logged out, Google shows only 10 of 16 topics, so I could not prove "most".
2. Trucks card "Silverado got a new condenser" changed to "had a bad A/C condenser fixed". The review says it was fixed, not replaced.
3. Why-us tiles: "compressor in 7 more" and "clear explanations in 2 more" changed to "and ... in 7/2". Topic counts can overlap, so "more" overstated them.
4. Hours note: Google says Mon to Sat 9 to 6, but YP lists no Saturday hours. The note now says other listings show different Saturday hours and asks people to call to confirm. The footer hours now carry "(call to confirm)".
5. The meta description no longer says "Open Mon–Sat", because the Saturday hours are disputed.
6. Re-made og.jpg (1200x630 screenshot of the hero) because the hero line changed.
