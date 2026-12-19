# Attwood & Son Automotive (Lancaster, CA): preview brief

Slug: `attwood-and-son-automotive` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/attwood-and-son-automotive/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (iPhone 13 profile, ?hl=en). Hours, phone, address and review topics re-read on the desktop place page. All three quotes were found verbatim in today's Maps text. The place shows no "closed" banner.

## Contact for the pitch
- **Email:** attwoodandson@hotmail.com
- **Source:** YellowPages https://www.yellowpages.com/nationwide/mip/morgan-attwood-son-475244203 (listed as **"Morgan Attwood & Son"**, AKA "Attwood & Son Automotive", phone (661) 948-5716 matches Google; "Email Business" mailto, re-checked 2026-12-19). The YP listing is **unclaimed**. hotmail.com has MX.
- **Doubt:** an AutoVitals shop page lists **Brian Armstrong** as owner, and one review says the shop "was sold and changed hands". The hotmail address may date from the earlier owners. It carries the shop name, so it is still plausible, but medium strength.
- **Owner/name to use:** unclear. Reviews name **Sam** (service writer, most often) and **Rafael/Raphael**. Brian Armstrong comes only from AutoVitals. Safest opener: "Hi there" or "Hi Sam".

## Website status
- **Broken.** Google Maps has no website field. YP links **www.attwoodandson.com** (and https). Today it returns **"Domain not found" (HTTP 404)** in a headless browser. attwoodandsonautomotive.com: NXDOMAIN (lead data). The AutoVitals "Welcome to Attwood and Son" page is a review platform, not the shop's site.
- **Email hook:** "Your old site attwoodandson.com now shows 'Domain not found', so your 110 Google reviews (4.8 stars) aren't on a page you own."

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 843 W Kildare St, Lancaster, CA 93534, (661) 948-5716 | Google Maps (desktop read 2026-12-19); YP; Angi |
| Google **4.8**, **110** reviews | Google Maps mobile page, iPhone profile, ?hl=en, 2026-12-19 (unchanged) |
| Mon–Fri 6 AM–6 PM, Sat–Sun closed | Google Maps and YP (Mon–Fri 6–6) agree |
| Brakes, rotors and pads | Google topic "auto brake repair" (2); YP "Brake Repair"; Kene Mays Jr, Ej Lloyd reviews |
| Oil changes | Google topic "oil change" (4); Kene Mays Jr |
| A/C up to compressor replacement | Google topic "AC compressor" (2); YP A/C service category; Aaron DeVille |
| Transmission fluid change | Lise Freeman review ("transmission oil change"); YP "Auto Transmission" |
| Radiator / cooling-system replacement, same day | Dean Miller Jr review |
| Front-end work on a 1971 Charger | LeadFoot Productions review |
| Same-day turnaround | Maps "Reviewers say they often finish major repairs the same day, so ask about turnaround"; Barbara, Dean, Lise reviews |
| Why-us: polite staff 6, 2nd opinion 4, thorough mechanic 4 | Google topic chips, 2026-12-19 |
| Final bill matched the estimate | Dean Miller Jr; LeadFoot Productions |
| Cash, checks, debit, major cards | YP payment methods |

## Review quotes used (verbatim, Google Maps, first names only)
1. Vianey (a month ago): first three sentences.
2. Dean (Dean Miller Jr, 3 weeks ago): first three sentences.
3. Kene (Kene Mays Jr, 2 months ago): first two sentences.
(The lead file's Aaron quote is cut off with "…", and LeadFoot Productions is a business handle, so both were swapped out.)

## Photos
None used. Original SVG: an arched window onto the Antelope Valley, with a Joshua tree, distant hills and a field of California poppies.

## Left out on purpose
- **"Serving Antelope Valley since 1969", "family-owned", "ASE Certified / Master Technician", "57 Years in Business"**: from the unclaimed YP description. AutoVitals says "over 27 years", lists a different owner, and a review says the shop changed hands. Sources disagree, so no years, family or certification claims. Even "& Son" is shown only as part of the name.
- **Towing, diesel up to 1.5 tons, ACDelco** (YP): single directory claims. Not used.
- **Smog check** (topic 2): could be reviewers mentioning a smog check elsewhere. Not verified, not used.
- **Prices:** many reviews compare dealer prices (Lise: "$2200… less than $800"). None on the page.
- "No warranties" (Angi listing): not used either way.

## Design idea
"Antelope Valley poppy": warm desert-brown hero with a row of poppy dots along its bottom edge, Alfa Slab One headings (old-garage sign lettering), Libre Franklin body, and poppy-orange buttons on sand paper. The hero art is an arched window with a Joshua tree and a poppy field (the Antelope Valley Poppy Reserve is just west of Lancaster). Petal-shaped icon tiles. Sticky brown/orange call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_qa7a/attwood-and-son-automotive-mobile.png` and `../_qa7a/attwood-and-son-automotive-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 7, all `tel:+16619485716` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/attwood-and-son-automotive/og.jpg).
- Form: submit is blocked and shows "This is a preview. Call us at (661) 948-5716. On your live site, this form would go straight to your phone and email." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its background, using the worst gradient stop): 0 items below 4.5:1 (3:1 for large text) on mobile, 0 on desktop. Decorative SVG art and aria-hidden stars are excluded.
- Fonts loaded: Alfa Slab One, Libre Franklin.
- og.jpg: 1200x630 hero screenshot (1440x756 viewport at 0.833 scale).

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent auditor (primary sources only; BRIEF.md not trusted).

- **Verdict:** FAIL
- **Google rating / count today:** 4.8 / 110 (mobile place page, iPhone 13 profile, ?hl=en; same as the page, no update needed)
- **Verified email:** attwoodandson@hotmail.com (NOT verified for current owners)
- **Email source:** YellowPages https://www.yellowpages.com/nationwide/mip/morgan-attwood-son-475244203 ("Morgan Attwood & Son", AKA Attwood & Son Automotive, "Email Business" mailto). Listing UNCLAIMED. Phone (661) 948-5716 matches Google. hotmail.com MX OK.
- **Email strength:** weak (cannot be tied to current business)
- **Greeting name:** none. AutoVitals shop page (motorist.autovitals.com/ShopInformation/14085) says "Brian Armstrong, Owner"; that is a review platform and the shop changed hands recently, so not relied on. Reviews name Sam and Rafael (staff).

## Final email hook line
n/a (do not send). If it were sent, this line is literally true today: "Your old site attwoodandson.com now shows 'Domain not found', so your 110 Google reviews (4.8 stars) aren't on a page you own." (http returns 'Domain not found', https fails TLS).

Hook check: Verified true today, but moot because of the email FAIL.

## Business
Open, independent, Lancaster. Google: Attwood & Son Automotive, 843 W Kildare St, Lancaster, CA 93534, +1 661-948-5716, Mon-Fri 6 AM-6 PM. Matches page. No working website (attwoodandson.com "Domain not found"; attwoodandsonautomotive.com, morganattwoodandson.com NXDOMAIN).

## Website check
No website on Google. attwoodandson.com: "Domain not found" (http), TLS failure (https).

## Edits made
- None (page not to be sent).
No hero text changed, so og.jpg was not re-made.

## Notes
WHY FAIL: the business changed hands recently. An AutoVitals review dated 6/20/2026 (Denise B.) says "even though they have a new ownership"; AutoVitals names Brian Armstrong as owner and says "Founded in 1998", while the YP listing that carries the hotmail address says "since 1969, family-owned" (old-owner text). The hotmail address appears only on that unclaimed, older YP listing; an exact-match web search finds it nowhere else, and nothing ties it to the current owners. Per instructions, an email that cannot be tied to the CURRENT business is a FAIL. The page itself passed every technical rule and all three quotes (Vianey, Dean, Kene) are verbatim, so it can be reused if a current email is found (e.g. by calling the shop).

## Checks run today (2026-12-19, all by the auditor, not taken from BRIEF.md)
- Google Maps mobile place page (Playwright, iPhone 13 profile, ?hl=en) for rating/count; desktop place page for name, address, phone, hours, "Add website" (no website field), review topics and review text. No "closed" banner.
- YellowPages mip page fetched fresh with curl: name, phone, address, mailto email, listed websites, claimed status.
- Websites: curl (http and https, apex and www) plus headless Chromium on every site listed on Google/YP and the obvious name.com.
- MX: dns.google MX lookup for the email domain.
- Every review quote: found as an exact substring of today's Google review text (sentence-boundary trims only), first names only.
- Page rules (Playwright, 390x844 mobile and 1280x800): robots noindex,nofollow present; og:image = https://ryleyreed5-ctrl.github.io/avyo-previews/attwood-and-son-automotive/og.jpg; no "$" in the HTML; all 7 tel: links = Google phone; form has no action, submit does not navigate or send any request and shows "This is a preview. Call us at ..."; scrollWidth 390 at 390px; 0 console errors; Maps links use the correct place ID. Only external requests: Google Fonts.
