# United Alignment & Tire Center (North Hollywood, CA): preview brief

Slug: `united-alignment-and-tire-center` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/united-alignment-and-tire-center/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (iPhone 13 profile, ?hl=en). Hours, phone, address and review topics re-read on the desktop place page. All three quotes were found verbatim in today's Maps text. The place shows no "closed" banner.

## Contact for the pitch
- **Email:** unitedalignment@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/north-hollywood-ca/mip/united-alignment-tire-center-11027546 ("Email Business" mailto, re-checked 2026-12-19). The YP listing is **unclaimed**, but the address and phone match Google, and the address carries the shop name. gmail.com has MX. Strong.
- **Owner/name to use:** unknown. One reviewer names **Brandon** (staff). The owner actively replies to Google reviews ("Response from the owner a month ago"), so the profile is managed. Use "Hi there" or the shop name.

## Website status
- **Broken.** Google Maps has **no website field** ("Add website"). It does have a Google **"Book online" button run by autoops.com**, which is a third-party booking widget, not a site. YP links **www.unitedalignment.com**. Today in a headless browser it shows **Cloudflare "Error 1001 DNS resolution error"** (CNAME to cdn.webflow.com, not connected). unitedalignmentandtirecenter.com: NXDOMAIN (lead data).
- **Email hook:** "The site listed for you on YellowPages, unitedalignment.com, now shows a Cloudflare 'DNS resolution error' instead of a website, so your 140 Google reviews (4.7 stars) aren't on a page you own." (rewritten by audit 2026-12-19, see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 11251 Burbank Blvd, North Hollywood, CA 91601, (818) 980-8550 | Google Maps (desktop read 2026-12-19); YP |
| Google **4.7**, **140** reviews | Google Maps mobile page, iPhone profile, ?hl=en, 2026-12-19 (unchanged) |
| Mon–Fri 8:30 AM–5:30 PM, Sat–Sun closed | Google Maps and YP agree |
| Book online from Google Maps | Google Maps "Book online" / autoops.com booking link, 2026-12-19 |
| Wheel alignment (topics: "wheel alignment" 12, "alignment" 9); set to your specs; tire mounting | Google topics; Ben Norton review |
| Tires & tire repair | Google topics "tire repair" (5), "tire sales" (2); YP "Tire Dealers" |
| Wheel balancing; fixing a bad install | YP "Wheels-Aligning & Balancing"; Cory Hubbard review |
| Lowered-car-friendly lift | Google topic "lowered car friendly" (2); Elmer Pablo Ureña Jr review |
| Oil changes, engine diagnostics, suspension, A/C, transmission | Mendy review; YP "Auto Repair & Service" |
| Quick work, even for walk-ins | Maps "Reviewers say they handle wheel alignments and tire fixes quickly, even for walk-ins" |
| "No upsell" (3); spotless shop | Google topic; Ben Norton review |
| Visa, MC, Amex, Discover, cash | YP payment methods |

## Review quotes used (verbatim, Google Maps, first names only)
1. Ben (Ben Norton, 3 months ago): full review.
2. Albert (Albert Shnidelman, 4 months ago): full review.
3. Cory (Cory Hubbard, a month ago): first sentence only. The rest mentions a fee.
(Johnny Garcia's quote from the lead file was swapped out because it says "the price was excellent".)

## Photos
None used. Original SVG: a NoHo-theater marquee sign reading "UNITED · ALIGNMENT · TIRE" over a wheel with alignment crosshairs.

## Left out on purpose
- **Service area** (YP description: "North Hollywood, Studio City, Burbank and surrounding areas"): comes from an unclaimed directory. Not used.
- **"First timers get a discount"** (one 7-year-old review) and **"affordable"** (topic 11): price-related. Not used.
- **Camera-sensor alignment system** (one 5-year-old review): may be out of date. Not used.
- **Brands Michelin/Bridgestone/Toyo**: only in a search-engine summary, not verified on a page. Not used.
- YP extra phone (818) 358-4471 and AKA "United Tire Alignment Center": not used. Another "United Alignment Tire Center Inc" on W Burbank Blvd in Burbank is a different business.
- One 1-star review (Professor, 9 months ago): noted, not on the page.

## Design idea
"NoHo marquee": black hero with a row of marquee-bulb dots and thin vertical "curtain" lines (NoHo Arts District theaters), Big Shoulders Display caps and DM Sans. Marquee-yellow buttons. The why-us band is solid yellow with black-bordered cards. Service cards have hard black borders with yellow offset shadows. The hero art is a lit marquee sign over a wheel with alignment crosshairs. Sticky black/yellow call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_qa7a/united-alignment-and-tire-center-mobile.png` and `../_qa7a/united-alignment-and-tire-center-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 7, all `tel:+18189808550` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/united-alignment-and-tire-center/og.jpg).
- Form: submit is blocked and shows "This is a preview. Call us at (818) 980-8550. On your live site, this form would go straight to your phone and email." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its background, using the worst gradient stop): 0 items below 4.5:1 (3:1 for large text) on mobile, 0 on desktop. Decorative SVG art and aria-hidden stars are excluded.
- Fonts loaded: Big Shoulders Display, DM Sans.
- og.jpg: 1200x630 hero screenshot (1440x756 viewport at 0.833 scale).

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent auditor (primary sources only; BRIEF.md not trusted).

- **Verdict:** PASS-WITH-FIXES
- **Google rating / count today:** 4.7 / 140 (mobile place page, iPhone 13 profile, ?hl=en; same as the page, no update needed)
- **Verified email:** unitedalignment@gmail.com
- **Email source:** YellowPages https://www.yellowpages.com/north-hollywood-ca/mip/united-alignment-tire-center-11027546 ("Email Business" mailto). Listing UNCLAIMED, but address and phone (818) 980-8550 match Google and the address carries the shop name. gmail.com MX OK.
- **Email strength:** strong
- **Greeting name:** none. Owner replies on Google are unsigned; reviewers name Brandon (staff only).

## Final email hook line
"The site listed for you on YellowPages, unitedalignment.com, now shows a Cloudflare 'DNS resolution error' instead of a website, so your 140 Google reviews (4.7 stars) aren't on a page you own."

Hook check: Rewritten from 'Your old site unitedalignment.com...' to name where the site is listed. Verified today: http (apex and www) returns Cloudflare 'DNS resolution error / Error 1001' (HTTP 409); https fails TLS. DNS: www CNAME cdn.webflow.com (domain not connected to a live site).

## Business
Open, independent, North Hollywood. Google: United Alignment & Tire Center, 11251 Burbank Blvd, North Hollywood, CA 91601, +1 818-980-8550, Mon-Fri 8:30 AM-5:30 PM. Matches page.

## Website check
No website on Google. Google shows a booking button (autoops.com "Open booking link"), which is a third-party booking tool, not a website. unitedalignment.com: Cloudflare 1001 error. unitedalignmentandtirecenter.com, unitedalignmentandtire.com: NXDOMAIN.

## Edits made
- Services card "Wheel alignment": "as reviewers describe" changed to "as one reviewer describes" (only Ben's review).
- BRIEF.md email hook rewritten (see above).
No hero text changed, so og.jpg was not re-made.

## Notes
Other claims traced: Google topics wheel alignment 12 (highest), no upsell 3, tire repair 5, tire sales 2, lowered car friendly 2; Elmer ("the lift is lowered car friendly"); Cory (bad install fixed, fair and honest); Mendy (oil changes, engine diagnostics, suspension, AC, transmission); Maps summaries (quick, walk-ins); Google "Book online"; YP payment methods. Quotes Ben (full), Albert (full), Cory (first sentence) verbatim.

## Checks run today (2026-12-19, all by the auditor, not taken from BRIEF.md)
- Google Maps mobile place page (Playwright, iPhone 13 profile, ?hl=en) for rating/count; desktop place page for name, address, phone, hours, "Add website" (no website field), review topics and review text. No "closed" banner.
- YellowPages mip page fetched fresh with curl: name, phone, address, mailto email, listed websites, claimed status.
- Websites: curl (http and https, apex and www) plus headless Chromium on every site listed on Google/YP and the obvious name.com.
- MX: dns.google MX lookup for the email domain.
- Every review quote: found as an exact substring of today's Google review text (sentence-boundary trims only), first names only.
- Page rules (Playwright, 390x844 mobile and 1280x800): robots noindex,nofollow present; og:image = https://ryleyreed5-ctrl.github.io/avyo-previews/united-alignment-and-tire-center/og.jpg; no "$" in the HTML; all 7 tel: links = Google phone; form has no action, submit does not navigate or send any request and shows "This is a preview. Call us at ..."; scrollWidth 390 at 390px; 0 console errors; Maps links use the correct place ID. Only external requests: Google Fonts.
