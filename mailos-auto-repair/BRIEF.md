# Mailo's Auto Repair (Fontana, CA): preview brief

Slug: `mailos-auto-repair` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/mailos-auto-repair/

Checked 2026-12-19 (batch 9b; every fact below re-checked today, not copied from the lead file).

## Contact for the pitch
- **Email:** mailo1965@yahoo.com
- **Source:** YellowPages https://www.yellowpages.com/fontana-ca/mip/mailos-auto-repair-465984495 ("Email Business" mailto, re-checked today). YP listing **unclaimed**, AKA "Mailo's Auto Repair and Transmissions", same address and phone (fax (909) 471-4116). yahoo.com has MX.
- **Doubt (mild):** a personal-style address, but it carries the owner's first name, which is also the shop's name, so it plausibly belongs to the owner. Only source is the unclaimed YP listing; web search for the address finds nothing else.
- **Owner:** **Mailo** (business name; Google review by Henry K Sawicki Jr: "Malio (Owner)"; Tom D's review: "Mailo assured me..."). Reviews also spell him Milo/Marlo. "Hi Mailo" fits.

## Website status
- **None.** Google Maps shows "Add website" and "Claim this business" today (Google profile unclaimed). mailosautorepair.com, mailosauto.com: NXDOMAIN. YP's "Website" field points to **bolgerbrosautorepair.com**, a different business.
- Email hook: **"No website at all, and your YellowPages listing sends people to another shop's website (bolgerbrosautorepair.com)."**

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 16624 Ceres Ave, Fontana, CA 92335, +1 909-427-9202 | Google Maps place page, read 2026-12-19 on desktop (Playwright, logged out, ?hl=en) and on the mobile page (iPhone 13 profile, ?hl=en); YP same address and phone |
| Google rating **4.4**, **153** reviews | Google Maps, desktop and mobile (iPhone profile, ?hl=en), 2026-12-19 |
| Hours Mon–Sat 8 AM–6 PM, Sun closed | Google Maps hours table; YP "Mon - Sat 8:00 am - 6:00 pm" (agree) |
| Transmissions | YP AKA "Mailo's Auto Repair and Transmissions"; Adam S review (transmission changed out, faster than expected) |
| Engine work | thenelsyguzman review (engine swapped in a week); Henry K Sawicki Jr (overheating) |
| Fuel pump, tensioner, pulley, belt (I-10 traveler) | Tom D review |
| Alternator and battery in one day | Josefina Juarez review |
| Fluids and spark plugs | Matthew Reyes review; Google topic "spark plug replacement" (2) |
| Trucks | Google topic "truck" (6) |
| "Many repairs wrap up the same day" | Google "Know before you go" review summary on the mobile place page ("Reviewers say prices are fair and many repairs wrap up the same day"; price half not used) |
| "Honest mechanic" 5, "trustworthy" 4, "humble owner" 2 | Google review topic chips; owner answering questions: thenelsyguzman, Adam S ("went over everything he did") |
| Credit cards, debit cards, NFC mobile pay | Google About > Payments |

## Review quotes used (verbatim, Google Maps, first names only)
1. Josefina: "I brought my car in because it kept dying and Milo was so helpful and honest he told me I needed a new alternator and battery,  he repaired it in one day and hadn’t had problems since. Highly recommend especially for women." (full review; 5★, a year ago; she spells the owner "Milo")
2. Tom: "Thanks to Mailo and his staff I made the final leg of my trip without a hitch. Mailo restored my faith in my fellow man." (two whole sentences near the end of Tom D's long review; 5★, 2 months ago)
3. Matthew: "I had a great experience here. I brought my car in to change all the fluids and check the engine and transmission mounts because the car started to shake. 2021 Rav4 They changed all my fluids and spark plugs." (first three sentences of Matthew Reyes (Matticus404); 5★, a year ago)

## Photos
None used (12 Google photos, app only). Original SVG: a riveted steel plate with an orange gear and crossed wrench, sparks, and a "FONTANA, CA" plate, a nod to Fontana's steel-mill history.

## Left out on purpose
- **Tom D quote changed** from the lead's opening (which calls the owner "Marlo") to his closing lines that name "Mailo".
- **Towing** (lead list): Tom needed a tow truck to get there; no source says the shop tows. Left out. **Electrical repair** generic card: folded into alternators & batteries.
- **YP payment "Cash"**: not used; Google About lists cards and mobile pay.
- **Prices:** Google summary and several reviews call prices fair/affordable; not stated on the page.
- **"Family-owned"** (Birdeye blurb): not used. Birdeye 4.5/175 and other directory phone (909) 319-8049: not used.
- **Negative reviews:** 1 of 8 visible is 1★ (K Stew, engine replacement redone many times).
- No years, warranties, certifications.

## Design idea
"Fontana steel": a gunmetal hero with a rivet-dot pattern and a molten-orange glow, a molten stripe under the hero, riveted steel-plate service cards with corner bolts, Big Shoulders Display condensed caps (industrial signage) with IBM Plex Sans body. Orange call buttons, a dark why-us band with orange top bars.

## QA
Playwright at 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1 (2026-12-19): no console errors, no horizontal scroll (scrollWidth 390/1280), all 6 tel: links are `tel:+19094279202`, form submit is blocked (URL unchanged) and shows "This is a preview. Call us at (909) 427-9202.", robots `noindex,nofollow`, og:image absolute (`https://ryleyreed5-ctrl.github.io/avyo-previews/mailos-auto-repair/og.jpg`), no "$" in the HTML, call bar shown on phones only. Contrast: the DOM scan passes everywhere outside the hero; hero text sits on a gradient, so it was re-checked pixel by pixel (text hidden, worst background pixel vs text colour) at both widths: all pass 4.5:1 (3:1 for large text). Fixed during QA: removed the section padding that doubled the hero's top space, raised the hero sub-line to 13.8px on phones. og.jpg is a 1200x630 hero screenshot (1680x882 viewport, scaled).

---

# AUDIT: Mailo's Auto Repair (audited 2026-12-19)

**Verdict:** PASS-WITH-FIXES

**Google today:** 4.4 stars, 153 reviews. Name, 16624 Ceres Ave, Fontana, CA 92335 and +1 909-427-9202 match on mobile and desktop. Hours Mon to Sat 8 AM to 6 PM, Sun closed, and YP agrees. Google shows "Claim this business" and "Add website".

**Website check:** No website on Google. mailosautorepair.com, mailosauto.com and mailosautorepairandtransmissions.com are NXDOMAIN. The YP listing's link points to **www.bolgerbrosautorepair.com**. That site works and belongs to Bolger Bro's Auto Repair, 16571 Arrow Blvd, Fontana, (909) 350-1114, a different Fontana shop. Neither "Mailo" nor "Ceres" appears anywhere on that site. No working website of this business.

**Verified email:** mailo1965@yahoo.com. It is the "Email Business" mailto on YP https://www.yellowpages.com/fontana-ca/mip/mailos-auto-repair-465984495 (unclaimed; same address and phone; AKA "Mailo's Auto Repair and Transmissions"). yahoo.com has MX.
**Email strength:** strong (moderate). The handle is the owner's first name, which is also the shop's name. The only source is an unclaimed listing, and that listing also has a wrong website link, so it is not a perfect source.

**Final email hook:** "but no website, and your YellowPages listing sends people to the website of another Fontana shop, Bolger Bro's Auto Repair."

**Greeting name:** Mailo. The shop is named for him, Henry K Sawicki Jr's Google review (a year ago) says "Malio (Owner)", and Tom D's review (2 months ago) says "Thanks to Mailo and his staff". These are customer reviews, not an official record, but they are recent and consistent.

## Checks
- All 3 quotes match visible Google reviews word for word: Josefina (full), Tom (two whole sentences), Matthew (first three sentences). First names only.
- Topics match today: honest mechanic 5, trustworthy 4, humble owner 2, spark plug replacement 2, truck 6. Google's "Know before you go" summary says "...many repairs wrap up the same day".
- Services are traceable: transmission (Adam S), engine swap (thenelsyguzman), overheating (Henry), fuel pump, tensioner, pulley and belt (Tom D), alternator and battery (Josefina), fluids and plugs (Matthew).
- Page rules all pass.

## Edits made (index.html)
1. Why-us tile "trustworthy in 4 more" changed to "A Google review topic in 5 reviews, and 'trustworthy' in 4". Topic counts can overlap.
2. Payment note: Google lists credit cards, debit cards and NFC, but YP says "cash" only. Changed to "Google lists credit cards, debit cards and mobile pay. Please call to confirm payment options."
No hero change, so og.jpg was not re-made.
