# Foreign Auto Tech (Redlands, CA): preview brief

Slug: `foreign-auto-tech` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/foreign-auto-tech/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (Playwright, iPhone 13 profile, ?hl=en). Name, address, phone, hours, website field and review topic chips re-read on the desktop place page the same day. Logged-out Maps shows a limited set of 8 reviews per place; every quote on the page was found verbatim in that text today. No "closed" banner on the place.

## Contact for the pitch
- **Email:** said.takkouche@fatinc.com
- **Source:** YellowPages https://www.yellowpages.com/redlands-ca/mip/foreign-auto-tech-12814988 ("Email Business" mailto, re-checked 2026-12-19). YP listing is **unclaimed**; phone (909) 335-9575, 1635 W Redlands Blvd and hours match Google. fatinc.com has Google Workspace MX (aspmx.l.google.com).
- **Plausibly the shop's:** yes: "fatinc" = Foreign Auto Tech Inc, a business-domain address on the shop's listing. Strong.
- **Owner:** not clearly named. The mailbox is Said Takkouche; a review mentions "Yasir ... and also Sid", and Yaser as service advisor. None says owner. "Hi Said" is reasonable (it's his inbox) but owner status is unconfirmed.

## Website status
- **Broken / none.** Google Maps shows "Add website", no website field (2026-12-19). The shop's email domain **fatinc.com** returns **HTTP 503 "upstream connect error or disconnect/reset before headers"** on http and www today (curl and headless browser); https does not connect. YP's "Other Link" is walkertireomaha.com (unrelated). foreignautotech.com: parked, for sale on GoDaddy.
- **Email hook:** "No website at all: your Google listing shows "Add website", so your 115 Google reviews (4.5 stars) aren't on a page you own." (set by audit 2026-12-19, see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 1635 W Redlands Blvd, Redlands, CA 92373, +1 909-335-9575 | Google Maps https://www.google.com/maps/place/Foreign+Auto+Tech/data=!4m7!3m6!1s0x80dcaa4fd3b851e1:0x7751749cdf779b8!8m2!3d34.0626401!4d-117.2115959!16s%2Fg%2F1wfvmyyz!19sChIJ4VG400-q3IARuHn3zUkXdQc (desktop, 2026-12-19); YP same |
| Google **4.5**, **115** reviews | Google Maps mobile page, iPhone profile, ?hl=en, 2026-12-19 |
| Hours Mon–Fri 8 AM–6 PM, Sat–Sun closed | Google Maps; YP agrees |
| European cars: Mercedes-Benz, BMW, VW, Jaguar; BMW in 7 reviews | Google topics "BMW" (7), "european car repair" (2); Jessi Vigil, Bilal Zafar, Anthony McKinney (Mercedes), Gabrielle McDonnell (VW GTI), Carl Dameron (Jaguar XJ6), Ares Carrillo (BMW 3 Series) |
| Transmission, drivetrain, differential | Google topic "transmission" (2); Ares Carrillo review |
| Engine rebuilding/exchange, machine shop | YP categories Auto Engines Installation & Exchange, Engine Rebuilding & Exchange, Automobile Machine Shop |
| Same-day repair (one reviewer) | Jessi Vigil review |
| "Quality work" 9, "honesty" 5, "trustworthy staff" 4, "nice people" 4, "courteous staff" 3 | Google topic chips, 2026-12-19 |
| All major credit cards | YP payment methods |

## Review quotes used (verbatim, Google Maps, first names only)
1. Gabrielle (Gabrielle McDonnell, 2 months ago): full review.
2. Carl (Carl Dameron, 4 years ago): full review.
3. Anthony (Anthony McKinney, 10 months ago): first sentence.
4. (The lead file's Jessi quote was swapped for price talk and a misspelled shop name; Bizzo RU is a handle.)

## Photos
None used (YP gallery has one image; Google photos are customer uploads). Original inline SVG: a Redlands orange-crate label: a big orange with leaves over a European sedan silhouette and a "REDLANDS" banner. No stock photos, no people.

## Left out on purpose
- **"36 Years in Business"** (YP, unclaimed): single source. No years on the page.
- **BF Goodrich brand** (YP): not used (no tire service shown elsewhere).
- **Rating 4.5**: some low reviews exist; shown as-is from Google.
- **Prices** ("very reasonable", "great price"): not used.
- Staff names (Yaser/Yasir, Sid): not used.

## Design idea
"Redlands crate label": racing-green hero with a warm orange glow, Alegreya Sans SC headings with Alegreya Sans body, orange buttons and a double-rule header. The art nods to Redlands' citrus-label history: an orange, leaves and a European sedan on a framed label. Cream why-us cards with orange borders on green. Sticky green/orange call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_tools8a/qa/foreign-auto-tech-mobile.png` and `../_tools8a/qa/foreign-auto-tech-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 6, all `tel:+19093359575` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/foreign-auto-tech/og.jpg).
- Form: submit is blocked (URL unchanged) and shows "This is a preview. Call us at (909) 335-9575." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its resolved background; gradients checked against their lightest stop): 0 items below 4.5:1 (3:1 for large text). Decorative SVG art and aria-hidden stars are excluded.
- og.jpg: 1200x630, the hero at 1440x756 (hero padding trimmed for the shot, animations off) scaled down.

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent check against primary sources (Google Maps via Playwright, YellowPages page fetched fresh, curl/browser on domains, dns.google MX). BRIEF.md was not relied on.

- **Verdict:** PASS-WITH-FIXES
- **Google rating today:** 4.5 from 115 reviews (mobile Maps place page, iPhone 13 profile, ?hl=en; desktop page agrees). Matches the page.
- **Verified email:** said.takkouche@fatinc.com
- **Source:** YellowPages https://www.yellowpages.com/redlands-ca/mip/foreign-auto-tech-12814988 (mailto, fetched 2026-12-19). UNCLAIMED listing; phone (909) 335-9575 and address match. fatinc.com has Google Workspace MX (aspmx.l.google.com), registered since 1996.
- **Email strength:** WEAK (a person's name; only tie is an unclaimed listing). fatinc.com is NOT proven to be the shop's domain: no listing, chamber page or Google profile links it; only the "Foreign Auto Tech Inc" acronym and a review mentioning a "Sid" hint at it.
- **Final email hook line:** No website at all: your Google listing shows "Add website", so your 115 Google reviews (4.5 stars) aren't on a page you own.
  - Builder hook called fatinc.com "your own domain" — not proven. Replaced with the plain no-website line (true today). fatinc.com still errors today if you want to mention it, but do not call it their site.
- **Greeting name:** none (Reviews name Yaser/Yasir (service advisor) and Sid; no owner named.)

## Business check
Google Maps (2026-12-19): 1635 W Redlands Blvd, Redlands, CA 92373, +1 909-335-9575, Mon-Fri 8-6. Independent.

## Website check
Google shows "Add website". YP "website" = walkertireomaha.com (unrelated). Redlands Chamber directory lists only the YP page as its website. foreignautotech.com: GoDaddy for-sale parking. fatinc.com and www.fatinc.com today: HTTP 503 "upstream connect error ..." in curl and in a real browser (HTTPS connection reset).

## Claims on the page
3 quotes verbatim (Gabrielle full; Carl full; Anthony first sentence). Chips match (quality work 9, honesty 5, trustworthy staff 4, nice people 4, courteous staff 3, BMW 7, transmission 2). VW GTI, Jaguar XJ6, Mercedes, BMW 3 Series drivetrain/differential (Ares Carrillo), same-day Mercedes (Jessi Vigil). Engine rebuilding/exchange and machine shop from YP categories. "All major credit cards" = YP. Hours = Google.

## Page rules
noindex,nofollow present; og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/foreign-auto-tech/og.jpg); no "$" in HTML; 6 tel: links, all tel:+19093359575 (= Google phone); form submit blocked, URL unchanged, shows "This is a preview. Call us at (909) 335-9575."; scrollWidth 390 at 390px; 0 console/page errors on mobile (390x844) and desktop (1280x800). og.jpg 1200x630 present.

## Edits made
- None to index.html.
- og.jpg: not re-made (no edit touched the hero).

## Residual risk
Email weak.
