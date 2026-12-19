# Bee Z Auto Care (Upland, CA): preview brief

Slug: `bee-z-auto-care` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/bee-z-auto-care/

Checked 2026-12-19.

## Contact for the pitch
- **Email:** beezautoyes@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/upland-ca/mip/bee-z-auto-care-7041121 (mailto, re-checked today). YP listing is **unclaimed** (AKA "Parts Plus - Bee Z Auto Care"); same address and phone. gmail.com has MX.
- **Plausibly the shop's:** yes ("beezauto").
- **Owner:** unknown. **Esther** runs the front desk and is named in most reviews ("Esther and her team"); Google topic "kind owner" (3). "Hi Esther" is a good bet but not confirmed as owner. Parts Plus is a parts-supplier program, not a chain owner.

## Website status
- **Dead link on Google.** Google Maps has no website field ("Add website"), but its **"Services" link points to http://www.beezautocare.com/home**, and **beezautocare.com does not resolve** (NXDOMAIN via dns.google today, for both the bare and www names). YP links only the microsite beezautocare.localsearch.com.
- **Email hook:** "Your Google profile's "Services" link points to beezautocare.com, a domain that doesn't resolve, so anyone who taps it gets an error instead of your 145 Google reviews." (rewritten by audit 2026-12-19; see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 231 E Arrow Hwy, Upland, CA 91786, (909) 982-4321 | Google Maps https://www.google.com/maps/place/Bee+Z+Auto+Care/data=!4m7!3m6!1s0x80c33152384b8a39:0xf101c67535dddf3b!8m2!3d34.0998994!4d-117.6479077!16s%2Fg%2F1v_z4lr3!19sChIJOYpLOFIxw4ARO9_dNXXGAfE; YP same |
| Google rating **4.7**, **145** reviews | Google Maps, iPhone 13 profile `?hl=en` + desktop, 2026-12-19 (unchanged) |
| Hours Mon–Fri 7:30 AM–5 PM, Sat 7:30 AM–12 PM, Sun closed; Christmas Eve 7:30–12 | Google Maps today (Thursday shows holiday hours this week; regular Thursday assumed same as other weekdays; holiday noted on the page) |
| Brakes (9), brake replacement (2) | Google topic chips; YP "Brake Repair"; Angelique Ramirez |
| Batteries | David Darling (battery swap); Derek Flores (battery systems check) |
| Oil changes | Angelique Ramirez |
| Tire repair (2), inspection (2), quotes (3) | Google topic chips today |
| Why-us: kind staff 9, honest mechanics 5, efficient work 5 | Google topic chips today |
| Major credit cards | YP payment methods |

## Review quotes used (verbatim, Google Maps, first names only)
All three found word-for-word on the Google Maps place page today (logged-out desktop read).
1. David (David Darling): full review (2 months ago)
2. Manny (Manny Sanchez): full review (4 months ago)
3. Derek (Derek Flores): full review (5 months ago)

## Photos
None. Original SVG: a friendly cartoon bee carrying a wrench over honeycomb cells, on a CSS honeycomb-pattern hero.

## Left out on purpose
- **"Helping drivers for more than 23 years"** (YP description, unclaimed): no second source. Not used.
- **Transmission and A/C:** only YP categories on an unclaimed listing. Left out (I built cards for them first, then removed them).
- **"Mom and pop" shop** (Jackie's review): not used as a claim.
- **Prices:** "reasonable price" appears only inside Manny's quote; no amounts.
- One negative review summary on Google ("Customer beware..."), noted for context.

## Design idea
"Honeycomb": honey-yellow hero with a faint hex pattern and a scalloped bottom edge, a friendly bee with a wrench over honey cells, Fredoka rounded headings with Nunito body. Hexagon icon tiles, dark-brown why-us band with honey numerals, a dark Call button on yellow for contrast. Sticky brown/honey call bar on phones.

## QA
Playwright at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800, 2026-12-19: no console errors, no horizontal scroll (scrollWidth 390 = clientWidth 390 on mobile), all 6 tel: links are `tel:+19099824321`, no "$" in the HTML, robots `noindex,nofollow`, og:image absolute (`https://ryleyreed5-ctrl.github.io/avyo-previews/bee-z-auto-care/og.jpg`), form submit stays on the page and shows "This is a preview. Call us at (909) 982-4321.", call bar shown on phones only. Automated contrast scan of every visible text node: 0 failures at 4.5:1 (3:1 for large text); decorative stars and SVG art are aria-hidden. Visual check of both screenshots done. og.jpg is a 1440x756 hero screenshot scaled to 1200x630.

## Audit (independent, 2026-12-19)

**Verdict: PASS-WITH-FIXES**

Checked 2026-12-19 (~03:00 UTC) by independent audit. Google data from the Maps place page (iPhone 13 mobile profile `?hl=en` for name/rating/count, desktop for phone/address/hours/reviews/topic chips). Logged-out Google shows 8 reviews per place; every quote on the page was matched word for word against those.

| Item | Result |
|---|---|
| Google rating / count today | **4.7 / 145** (same as page) |
| Verified email | beezautoyes@gmail.com |
| Email source | YellowPages https://www.yellowpages.com/upland-ca/mip/bee-z-auto-care-7041121 (mailto today; same address/phone). gmail MX ok. |
| Email strength | strong |
| Greeting name ("Hi {name},") | none (Esther runs the front desk; chip "kind owner" 3 but no review names the owner) |

## Final email hook
"Your Google profile's "Services" link points to beezautocare.com, a domain that doesn't resolve, so anyone who taps it gets an error instead of your 145 Google reviews."

Status: rewritten lightly: "which no longer exists" -> "a domain that doesn't resolve" (we can't show it ever existed).

## Checks
- **Business:** Google: "Bee Z Auto Care", 231 E Arrow Hwy, Upland, CA 91786, +1 909-982-4321, "Add website", plus a "Services: beezautocare.com" link. Independent (YP AKA "Parts Plus - Bee Z Auto Care" is a parts program; a review calls it "a true mom and pop car shop"). Hours Mon–Fri 7:30–5, Sat 7:30–12, Sun closed; Thu Dec 24 7:30–12 (holiday) - matches page.
- **Website:** No working website. beezautocare.com: NXDOMAIN (does not resolve). beezauto.com: expired Squarespace page (no tie to this shop). YP links only beezautocare.localsearch.com.
- **Claims on the page:** Chips: brakes 9, brake replacement 2, tire repair 2, inspection 2, quotes 3, kind staff 9, honest mechanics 5, efficient work 5. Battery swap/check (David, Derek). Oil change (Angelique). Payment YP "all major credit cards". Quotes David, Manny, Derek: full reviews verbatim.
- **Page rules:** Page rules (Playwright, 390px mobile): `noindex,nofollow` present; og:image absolute `https://ryleyreed5-ctrl.github.io/avyo-previews/bee-z-auto-care/og.jpg` (og.jpg is 1200x630); no "$" in the HTML; all tel: links = `tel:+19099824321` = Google phone; form has no action, submit stays on the page and shows "This is a preview. Call us at (909) 982-4321."; scrollWidth 390 = clientWidth 390; no console errors. All edits were outside the hero, so og.jpg was not re-made.

## Edits made to index.html
- Card "Clear quotes / Know the plan before work starts." -> "Quotes / Ask for a quote." (topic chip "quotes" does not say quotes are clear or given before work).
