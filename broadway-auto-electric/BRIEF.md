# Broadway Auto Electric (El Cajon, CA): preview brief

Slug: `broadway-auto-electric` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/broadway-auto-electric/

Checked 2026-12-19 (batch 9b; every fact below re-checked today, not copied from the lead file).

## Contact for the pitch
- **Email:** broadwayautoelectric@cox.net
- **Source:** YellowPages https://www.yellowpages.com/lemon-grove-ca/mip/broadway-auto-electric-6556269 ("Email Business" mailto, re-checked today). YP listing **unclaimed**, at the **old address** 7825 North Ave, Lemon Grove, with the same main phone (619) 461-4555 (extra (619) 461-4556, fax (619) 461-4899). cox.net has MX.
- **Plausibly the shop's:** yes, the address is the exact shop name. Not WEAK, but cox.net addresses are often old and the listing has the old address.
- **Owner:** not clearly named. A Google review (Robert Tellez, 3 years ago) describes "a father and son team... Rick... his son Brian"; a 2019 YP review names "Neal, Rick and Brian". "Hi Rick" is plausible but unconfirmed; "Hi there" is safest.

## Website status
- **None.** Google Maps shows "Add website" and "Claim this business" today (Google profile unclaimed). broadwayautoelectric.com, broadwayautoelectric.net: NXDOMAIN. YP's "Other Link" points to another shop's YP page (Asmar's Auto Care, Spring Valley).
- Email hook: **"No website at all, and your YellowPages listing still shows the old Lemon Grove address (7825 North Ave)."**

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 1243 Greenfield Dr, El Cajon, CA 92021, +1 619-461-4555 | Google Maps place page, read 2026-12-19 on desktop (Playwright, logged out, ?hl=en) and on the mobile page (iPhone 13 profile, ?hl=en) (Google address); YP same phone at the older Lemon Grove address |
| Google rating **4.5**, **140** reviews | Google Maps, desktop and mobile (iPhone profile, ?hl=en), 2026-12-19 |
| Hours Mon–Fri 8 AM–5 PM, Sat–Sun closed | Google Maps hours table |
| "Reviewers recommend them for tricky electrical issues and alternator repairs"; "Locals bring classic and older vehicles here for electrical troubleshooting" | Google "Know before you go" review summary (mobile place page) |
| Electrical components (36), electrical problems (22), alternator repair (3), starter repair (2), parasitic draw diagnosis (2), quick fixes (3), informative staff (5) | Google review topic chips |
| Alternators rebuilt over the years | william evans review |
| Speedometer cluster (1995 F-150) | M.A. J. review |
| Boats, trailers, tow-hitch wiring | Eric Schwertzel ("boat, trailer, car"), Sisco Jameson (boat; F250 tow hitch system) reviews |
| Credit cards, debit cards, NFC mobile pay | Google About > Payments |

## Review quotes used (verbatim, Google Maps, first names only)
1. M.A.: "Helpful & Fair. I brought them my 1995 F-150 with speedometer cluster issues and they got it taken care of and were good with communication. I would recommend them if you need electrical for your vehicle." (full review by "M.A. J."; only initials given; 5★, a month ago)
2. William: "Old company, great reputation. Came here to get alternator rebuilt. Different  vehicles over the years. Same great service." (full review; 5★, edited 4 months ago)
3. Sisco: "Same great service same great price no substitutions on anything. This time I brought him an F250 that had a hodgepodge of issues with the tow hitch system and random electrical problem. They knocked it out in a timely manner very friendly, and the price was beyond reasonable." (first three sentences after the "Edit April 21, 2026" line; 5★, edited 7 months ago)

## Photos
None used (33 Google photos, app only). Original SVG: a wiring schematic (battery, resistor, alternator, switch, ground) in live-wire yellow on a blueprint grid.

## Left out on purpose
- **"Over 40 years" / "since 1975" / "father and son"**: one Google review and one 2019 YP review; customer claims, not a source for years. Not used. William's quote says "Old company" in his own words.
- **Old Lemon Grove address** (YP) vs Google's El Cajon address: page uses Google's. Worth asking the owner which is current (Google's newest reviews are weeks old).
- **YP categories "Automobile Body Repairing & Painting"** and YP Saturday hours (8–12): not used; no other source, and Google says Saturday closed.
- **Towing, diagnostics-as-generic, batteries** (lead list): towing unsupported; battery kept only as parasitic-draw diagnosis.
- **Eric Schwertzel quote**: contains an hourly rate with "$"; not used. Ryan Walker's review mentions "Southwest Auto Repair", unclear; not used.
- All 8 visible reviews are 5★. No years, warranties, certifications.

## Design idea
"Wiring schematic": a blueprint-grid navy hero with a live-wire yellow circuit diagram (BATT, R1, ALT, SW, ground) in dashed frame, a yellow-and-navy fuse-strip edge, Space Grotesk headings with Space Mono labels, yellow call buttons, square cards with a hard yellow offset shadow, dashed-outline why-us tiles.

## QA
Playwright at 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1 (2026-12-19): no console errors, no horizontal scroll (scrollWidth 390/1280), all 6 tel: links are `tel:+16194614555`, form submit is blocked (URL unchanged) and shows "This is a preview. Call us at (619) 461-4555.", robots `noindex,nofollow`, og:image absolute (`https://ryleyreed5-ctrl.github.io/avyo-previews/broadway-auto-electric/og.jpg`), no "$" in the HTML, call bar shown on phones only. Contrast: the DOM scan passes everywhere outside the hero; hero text sits on a gradient, so it was re-checked pixel by pixel (text hidden, worst background pixel vs text colour) at both widths: all pass 4.5:1 (3:1 for large text). Fixed during QA: removed the section padding that doubled the hero's top space, raised the hero sub-line to 13.8px on phones. og.jpg is a 1200x630 hero screenshot (1680x882 viewport, scaled).

---

# AUDIT: Broadway Auto Electric (audited 2026-12-19)

**Verdict:** PASS-WITH-FIXES

**Google today:** 4.5 stars, 140 reviews. Name, 1243 Greenfield Dr, El Cajon, CA 92021 and +1 619-461-4555 match on mobile and desktop. Hours Mon to Fri 8 to 5, Sat and Sun closed. Google shows "Claim this business" and "Add website". A Maps search for the old "7825 North Ave, Lemon Grove" address resolves to this same El Cajon listing, so there is one location and it has moved.

**Website check:** No website on Google. broadwayautoelectric.com and broadwayautoelectric.net are NXDOMAIN. YP's only link points to another shop's YP page (Asmar's Auto Care). No working website.

**Verified email:** broadwayautoelectric@cox.net. It is the "Email Business" mailto on YP https://www.yellowpages.com/lemon-grove-ca/mip/broadway-auto-electric-6556269 (unclaimed; same main phone (619) 461-4555). cox.net has MX (Yahoo-hosted).
**Email strength:** strong. The address is the exact business name. It is an older cox.net address on a listing with the old address, so it could be stale, but it clearly belongs to this business.

**Final email hook:** "but no website, and your YellowPages listing still shows your old Lemon Grove address (7825 North Ave)." I checked today that YP still shows 7825 North Ave, Lemon Grove.

**Greeting name:** none. Reviews mention Rick and his son Brian (3 years ago), but no source states the current owner.

## Checks
- All 3 quotes match visible Google reviews word for word: "M.A. J." shown as "M.A." (only initials given), William (full), Sisco (first three sentences after the edit date). No "$" quotes used.
- Topics match today: electrical components 36, electrical problems 22, alternator repair 3, starter repair 2, parasitic draw diagnosis 2, informative staff 5, quick fixes 3. Both Google summary lines are quoted correctly.
- Boats, trailers and tow-hitch wiring: Eric Schwertzel and Sisco Jameson reviews. F-150 cluster: M.A. J.
- Page rules all pass.

## Edits made (index.html)
1. "Electrical components: Google's most-mentioned topic" changed to "A topic in 36 of the shop's Google reviews". "Most" cannot be proven, because 6 topics are hidden.
2. "informative staff ... plus quick fixes in 3 more" changed to "in 5 reviews, and ... in 3". Topic counts can overlap.
3. Hours: YP shows Saturday 8 AM to 12 PM, but Google says closed. The note now says "An older listing shows Saturday mornings, so please call to confirm". The footer hours now carry "(call to confirm)".
No hero change, so og.jpg was not re-made.
