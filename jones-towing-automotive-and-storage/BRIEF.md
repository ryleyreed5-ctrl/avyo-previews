# Jones Towing Automotive & Storage (Lemoore, CA): preview brief

Slug: `jones-towing-automotive-and-storage` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/jones-towing-automotive-and-storage/

Checked 2026-12-19.

## Contact for the pitch
- **Email:** jonestow@att.net
- **Source:** YellowPages https://www.yellowpages.com/nationwide/mip/jones-towing-19689064 (mailto, re-checked today). The YP listing is "Jones Towing" (AKA "Jones Towing and Storage"), **unclaimed**, no street address shown; main phone (559) 924-0294, extra phones (559) 924-1252 (fax) and **(559) 924-4415, the Google number**; website jonestowing.com. att.net has MX.
- **Plausibly the company's:** yes ("jonestow"), tied by the shared Google phone and the name. Moderate: the YP listing has no address.
- **Owner:** unknown. Nearly every review names **Bobby** (tow driver). Open with "Hi there".

## Website status
- **Broken old site.** Google Maps shows "Add website" today. YP lists **jonestowing.com**: today https returns "Error. Page cannot be displayed. Please contact your service provider for more details." (Playwright), http times out. jonestowingautomotiveandstorage.com: NXDOMAIN (batch check).
- **Email hook:** "jonestowing.com, the website Yellow Pages lists for you, now shows "Error. Page cannot be displayed. Please contact your service provider for more details.", and Google lists no website, so your 179 Google reviews (many naming Bobby) aren't on a page you own." (rewritten by audit 2026-12-19; see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 345 N 19th Ave, Lemoore, CA 93245, (559) 924-4415 | Google Maps https://www.google.com/maps/place/Jones+Towing+Automotive+%26+Storage/data=!4m7!3m6!1s0x8094bf67cc5b6091:0x46ed1bbed2507c05!8m2!3d36.3017226!4d-119.7991071!16s%2Fg%2F1pty78s21!19sChIJkWBbzGe_lIARBXxQ0r4b7UY (re-read today) |
| Google rating **4.4**, **179** reviews | Google Maps, iPhone 13 profile `?hl=en` + desktop, 2026-12-19 (unchanged) |
| Open 24 hours, 7 days | Google Maps hours today (every day "Open 24 hours"); page says "per Google" in the hours note |
| Towing; flatbed; to the mechanic or dealer | Google category "Towing service"; YP "Towing"; M C (flatbed, dealership); Pearl Isquierdo (to the mechanic shop) |
| Roadside help, jump starts | YP "Automotive Roadside Service"; Google topic "jump start" (2); Pearl ("getting the car started") |
| Automotive (repair & service) | YP category "Auto Repair & Service"; business name |
| Storage | Business name "Jones Towing Automotive & Storage"; YP AKA "Jones Towing and Storage" (card only says it's in the name, "call to ask") |
| Why-us: friendly driver 16, quick arrival 6, courteous staff 6 | Google topic chips today |
| Discover, debit, checks | YP payment methods |

## Review quotes used (verbatim, Google Maps, first names only)
All three found word-for-word on the Google Maps place page today (logged-out desktop read).
1. Boo (Boo Yamas): full review (2 months ago)
2. Pearl (Pearl Isquierdo): full review (3 months ago)
3. Joshua (Joshua Snell): full review (a week ago). Replaced the lead's "D Hansen" (initial only, so no first name to show).

## Photos
None. Original SVG night scene: moon over Kings County crop rows, a road with a yellow center line, and a red tow truck with an amber light bar.

## Left out on purpose
- **Years in business:** YP "36 Years" badge only. Not used.
- **Service area** (Hanford, Visalia, Laton appear in reviews): not stated by the company. No service-area claim.
- **Prices:** old YP reviews (2009, 2013) mention dollar amounts. None on the page.
- YP main number (559) 924-0294 not used; only the Google number.
- Old negative YP review (2013) noted, not relevant.
- Google rating is 4.4 (lower than most in the batch); shown as-is with a partial 5th star.

## Design idea
"Kings County night road": charcoal asphalt hero with a faint amber glow, hazard-stripe band along the bottom, a pulsing "Open 24 hours · 7 days a week" pill, Oswald condensed caps (roadside signage) with Source Sans 3 body. Safety-yellow left bars on service cards, yellow-topped why-us tiles on black. The request form is a tow request (where is the vehicle, vehicle, what happened) with "Calling is fastest" at the top. Sticky black/yellow call bar on phones.

## QA
Playwright at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800, 2026-12-19: no console errors, no horizontal scroll (scrollWidth 390 = clientWidth 390 on mobile), all 7 tel: links are `tel:+15599244415`, no "$" in the HTML, robots `noindex,nofollow`, og:image absolute (`https://ryleyreed5-ctrl.github.io/avyo-previews/jones-towing-automotive-and-storage/og.jpg`), form submit stays on the page and shows "This is a preview. Call us at (559) 924-4415.", call bar shown on phones only. Automated contrast scan of every visible text node: 0 failures at 4.5:1 (3:1 for large text); decorative stars and SVG art are aria-hidden. Visual check of both screenshots done. og.jpg is a 1440x756 hero screenshot scaled to 1200x630.

## Audit (independent, 2026-12-19)

**Verdict: PASS-WITH-FIXES**

Checked 2026-12-19 (~03:00 UTC) by independent audit. Google data from the Maps place page (iPhone 13 mobile profile `?hl=en` for name/rating/count, desktop for phone/address/hours/reviews/topic chips). Logged-out Google shows 8 reviews per place; every quote on the page was matched word for word against those.

| Item | Result |
|---|---|
| Google rating / count today | **4.4 / 179** (same as page) |
| Verified email | jonestow@att.net |
| Email source | YellowPages https://www.yellowpages.com/nationwide/mip/jones-towing-19689064 (mailto today). That listing has no street address; its tie is extra phone (559) 924-4415 (= Google), AKA "Jones Towing and Storage", website jonestowing.com, reviews mentioning Hanford/Visalia. att.net MX ok. |
| Email strength | strong (business-named address; tie via matching phone, not address) |
| Greeting name ("Hi {name},") | none (reviews name Bobby, the driver) |

## Final email hook
"jonestowing.com, the website Yellow Pages lists for you, now shows "Error. Page cannot be displayed. Please contact your service provider for more details.", and Google lists no website, so your 179 Google reviews (many naming Bobby) aren't on a page you own."

Status: rewritten: old line called it "your old site" (unproven) and said all "179 reviews praising Bobby" (rating is 4.4; not all reviews are about Bobby).

## Checks
- **Business:** Google: "Jones Towing Automotive & Storage", 345 N 19th Ave, Lemoore, CA 93245, +1 559-924-4415, Open 24 hours all week, "Add website". Owner responses on Google (2 months ago). Independent local company (public carrier records: Jones Towing Inc dba Jones Towing & Storage, Lemoore). Note: one recent review says "Jones/K&D driver Bobby"; no source shows a change of ownership.
- **Website:** No website on Google. YP lists jonestowing.com: https returns 200 with "Error. Page cannot be displayed. Please contact your service provider for more details."; http times out. jonestowingautomotive.com is a different business (Kalamazoo, MI, suspended Hostinger page) - unrelated. jonestowingautomotiveandstorage.com / jonestowinglemoore.com do not resolve.
- **Claims on the page:** 24h hours (Google). Flatbed tows to dealer/mechanic (M C, Pearl). Jump start topic 2 + YP "Automotive Roadside Service". Auto repair = YP category. Storage = name/AKA. Chips: friendly driver 16, quick arrival 6, courteous staff 6. Payment YP: discover, debit, check. Quotes Boo, Pearl, Joshua (Joshua Snell): full reviews verbatim.
- **Page rules:** Page rules (Playwright, 390px mobile): `noindex,nofollow` present; og:image absolute `https://ryleyreed5-ctrl.github.io/avyo-previews/jones-towing-automotive-and-storage/og.jpg` (og.jpg is 1200x630); no "$" in the HTML; all tel: links = `tel:+15599244415` = Google phone; form has no action, submit stays on the page and shows "This is a preview. Call us at (559) 924-4415."; scrollWidth 390 = clientWidth 390; no console errors. All edits were outside the hero, so og.jpg was not re-made.

## Edits made to index.html
- Removed "Locked out" from the tow-request form's "What happened?" options (lockout service is not in any source).
