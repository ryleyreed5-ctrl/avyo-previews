# Mission Electrical Contractor (Hemet, CA): preview brief

Slug: `mission-electrical-contractor` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/mission-electrical-contractor/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (iPhone 13 profile, ?hl=en). Hours, phone, address and review topics re-read on the desktop place page. All three quotes were found verbatim in today's Maps text. The place shows no "closed" banner.

## Contact for the pitch
- **Email:** missionecca@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/hemet-ca/mip/mission-electrical-contractor-550437687 ("Email Business" mailto, re-checked 2026-12-19). The YP listing is **claimed**, its phone (951) 438-3706 matches Google, and the business description is the owner's own. gmail.com has MX. Strong.
- **Owner/name to use:** **Jeff** (every review names Jeff, one says "Jeffrey of Mission Electrical"). "Hi Jeff" is safe. A third-party CSLB aggregator says sole owner, license 943876, but I did not open the CSLB record, so it is not used.

## Website status
- **Broken.** Google Maps has no website field ("Add website"). YP links **missionec.com**. Today in a headless browser, http://missionec.com gives **"404 Not Found" (openresty)** and https gives 502. missionelectricalcontractor.com: NXDOMAIN (lead data). Web search finds only directories (HomeAdvisor, Lantern, Expertise).
- **Email hook:** "Your listed site missionec.com now shows a '404 Not Found' page, so your 122 Google reviews (4.8 stars) aren't on a page you own."

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 2360 San Arturo Ave, Hemet, CA 92545, (951) 438-3706 | Google Maps place page (desktop read 2026-12-19); YP (claimed) same phone |
| Google **4.8**, **122** reviews | Google Maps mobile page, iPhone 13 profile, ?hl=en, 2026-12-19 (unchanged from lead data) |
| Hours: open daily 7 AM–7 PM | Google Maps 2026-12-19 (YP lists no hours, "Add Hours") |
| "Residential and commercial electrical construction, service and repair" | YP General Info (claimed listing) |
| Troubleshooting / diagnosis | Google topic "problem diagnosis" (7); Maps "Reviewers say they quickly diagnose tricky electrical problems and restore power fast"; reviews Carlos Vasquez, Darryl Hill, Solar Powered (outlets lost power) |
| Outlets & NEMA 14-50 EV charger outlets | Google topic "outlet repair" (4); Maps "Reviewers say they handle electric vehicle charger installations quickly and tidily"; reviews Ilya Burkov, Marco Rubio |
| Ceiling fans; five fans in about a day | Google topic "ceiling fan installation" (6); Erwin Sosa review |
| Recessed (can) lights, replacing fluorescent kitchen lights | kevin stone review (6 years ago) |
| Switch replacement | Google topic "switch replacement" (2) |
| Why-us: issue resolution 9, punctuality 8, problem diagnosis 7, detailed explanations 6 | Google Maps reviews tab, topic chips, 2026-12-19 |
| "Arrived within an hour of my call" | Darryl Hill review |

## Review quotes used (verbatim, Google Maps, first names only)
1. Carlos (Carlos Vasquez, a year ago): full review.
2. Ilya (Ilya Burkov, a year ago): from "Jeff did an excellent job…" to the end. Left off the opening "5/5 ⭐️ Mission Electrical."
3. Marco (Marco Rubio, 2 years ago): full review.
(Erwin Sosa's quote from the lead file was swapped out because it talks about price.)

## Photos
None used. Google shows 36 photos, but they are customer and owner uploads that we have no rights to. The page uses an original SVG of a light-switch plate framing the San Jacinto mountains at dusk, with power lines and a bolt.

## Left out on purpose
- **CSLB license #943876 / "since 2010"**: only from a third-party aggregator (prelien.co), not opened on cslb.ca.gov. Not used.
- **"Same-day service"** (Lantern) and **"free estimates, no warranties, no emergency service"** (HomeAdvisor): these directories contradict each other. Not used.
- **Service area** ("Inland Empire", "Riverside County"): only reviewer and directory wording. Not used.
- **Prices:** "reasonable pricing" (10) is a topic, and many reviews mention fair prices. None on the page.
- **Wire & Cable / Construction Consultants** (YP categories): not used.
- Note: the hours show the same 7–7 every day. That is what Google lists, so the brief says to call ahead on holidays.

## Design idea
"Valley circuit": a night-indigo hero with a faint amber blueprint grid fading in from the right, Space Grotesk headings, Inter body, and electric-amber buttons and accents. The hero art is a cream switch plate with a dusk view of the San Jacinto mountains (Hemet's skyline), power poles and an amber bolt. Service cards have amber left rails, and why-us cards sit on navy with amber top rules. Sticky navy/amber call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_qa7a/mission-electrical-contractor-mobile.png` and `../_qa7a/mission-electrical-contractor-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 7, all `tel:+19514383706` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/mission-electrical-contractor/og.jpg).
- Form: submit is blocked and shows "This is a preview. Call us at (951) 438-3706. On your live site, this form would go straight to your phone and email." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its background, using the worst gradient stop): 0 items below 4.5:1 (3:1 for large text) on mobile, 0 on desktop. Decorative SVG art and aria-hidden stars are excluded.
- Fonts loaded: Inter, Space Grotesk.
- og.jpg: 1200x630 hero screenshot (1440x756 viewport at 0.833 scale).

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent auditor (primary sources only; BRIEF.md not trusted).

- **Verdict:** PASS-WITH-FIXES
- **Google rating / count today:** 4.8 / 122 (mobile place page, iPhone 13 profile, ?hl=en; same as the page, no update needed)
- **Verified email:** missionecca@gmail.com
- **Email source:** YellowPages https://www.yellowpages.com/hemet-ca/mip/mission-electrical-contractor-550437687 ("Email Business" mailto). Listing is CLAIMED, phone (951) 438-3706 matches Google. gmail.com MX OK.
- **Email strength:** strong
- **Greeting name:** none. Every review names "Jeff"/"Jeffrey", and CSLB license 943876 (checked on cslb.ca.gov today) is a sole ownership, current and active, certified no employees. That strongly suggests Jeff is the owner, but no public source names him as owner, so per the rule: none. ("Hi Jeff" is a reasonable judgment call if you accept the inference.)

## Final email hook line
"Your listed site missionec.com now shows a '404 Not Found' page, so your 122 Google reviews (4.8 stars) aren't on a page you own."

Hook check: Unchanged. http://missionec.com and www return openresty '404 Not Found' today; https fails (no working TLS).

## Business
Open, independent, Hemet CA. Google: MISSION ELECTRICAL CONTRACTOR, 2360 San Arturo Ave, Hemet, CA 92545, +1 951-438-3706, daily 7 AM-7 PM. Matches page. CSLB confirms same name/address/phone.

## Website check
No website on Google ("Add website"). missionec.com: http 404 openresty; https TLS failure. missionelectricalcontractor.com: NXDOMAIN. missionelectric.com: not resolving to a working site (503/timeouts).

## Edits made
- Services card "Outlets & EV charger outlets": removed "240-volt" (no source says 240 volts; the reviewer says "220v"). Now: "Outlet repair and new NEMA 14-50 outlets for EV charging."
No hero text changed, so og.jpg was not re-made.

## Notes
All other claims traced: YP description (residential and commercial electrical construction, service and repair); Google topics issue resolution 9, punctuality 8, problem diagnosis 7, detailed explanations 6, switch replacement 2, outlet repair 4, ceiling fan 6; Maps summaries; reviews Erwin (5 fans in about a day), kevin (can lights / fluorescent), Darryl ("arrived within an hour"), Marco (last minute), Solar Powered/Carlos (diagnosis). Quotes Carlos (full), Ilya (opening "5/5 Mission Electrical." trimmed), Marco (full) verbatim.

## Checks run today (2026-12-19, all by the auditor, not taken from BRIEF.md)
- Google Maps mobile place page (Playwright, iPhone 13 profile, ?hl=en) for rating/count; desktop place page for name, address, phone, hours, "Add website" (no website field), review topics and review text. No "closed" banner.
- YellowPages mip page fetched fresh with curl: name, phone, address, mailto email, listed websites, claimed status.
- Websites: curl (http and https, apex and www) plus headless Chromium on every site listed on Google/YP and the obvious name.com.
- MX: dns.google MX lookup for the email domain.
- Every review quote: found as an exact substring of today's Google review text (sentence-boundary trims only), first names only.
- Page rules (Playwright, 390x844 mobile and 1280x800): robots noindex,nofollow present; og:image = https://ryleyreed5-ctrl.github.io/avyo-previews/mission-electrical-contractor/og.jpg; no "$" in the HTML; all 7 tel: links = Google phone; form has no action, submit does not navigate or send any request and shows "This is a preview. Call us at ..."; scrollWidth 390 at 390px; 0 console errors; Maps links use the correct place ID. Only external requests: Google Fonts.
