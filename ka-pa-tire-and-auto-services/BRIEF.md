# Ka-Pa Tire & Auto Services (San Francisco, CA): preview brief

Slug: `ka-pa-tire-and-auto-services` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/ka-pa-tire-and-auto-services/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (iPhone 13 profile, ?hl=en). Hours, phone, address and review topics re-read on the desktop place page. All three quotes were found verbatim in today's Maps text. The place shows no "closed" banner.

## Contact for the pitch
- **Email:** whitemount_2002@yahoo.com
- **Source:** YellowPages https://www.yellowpages.com/san-francisco-ca/mip/ka-pa-tire-svc-4077938 (listed as "Ka-Pa Tire Svc"; "Email Business" mailto, re-checked 2026-12-19). The YP listing is **unclaimed**. Its address and phone (415) 824-5272 match Google exactly. yahoo.com has MX.
- **Doubt:** it is a personal-looking address with no business name in it, from an unclaimed directory listing. It is probably the owner's, but treat it as medium strength.
- **Owner/name to use:** reviews name **John** again and again ("John is the best!!!", "Very respectful man John is"). Daniel says "the owners", so John may be one of them. "Hi John" is reasonable.

## Website status
- **Broken.** Google Maps has no website field. YP links a Wix site, **cskysurfer.wixsite.com/kapatiresautoservice**. Today it returns **HTTP 404 "Page Not Found | Wix.com"** (curl and headless browser). kapatireandautoservices.com: NXDOMAIN (lead data). Web search finds directories only (Checkbook, MapQuest, StopWaste).
- **Email hook:** "The Wix site listed for you on YellowPages (cskysurfer.wixsite.com/kapatiresautoservice) now shows Wix's '404 - This page isn't available' error, so your 154 Google reviews (4.7 stars) aren't on a page you own." (rewritten by audit 2026-12-19, see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 4011 3rd St, San Francisco, CA 94124 (Bayview), (415) 824-5272 | Google Maps (desktop read 2026-12-19); YP; Checkbook |
| Google **4.7**, **154** reviews | Google Maps mobile page, iPhone profile, ?hl=en, 2026-12-19 (unchanged) |
| Mon–Fri 8 AM–5:30 PM, Sat–Sun closed | Google Maps and YP agree |
| Cash, checks, debit, Visa, MC, Amex, Discover, Diners | YP payment methods (unclaimed) |
| New tires + recommendations; order ahead to get the car back same day | YP "Tire Dealers"; Daniel Flores review |
| Alignment (truck) and control arm bushings | Irv Wraps review |
| Check-engine diagnosis with a scanner, estimate first | DyannaLuna review |
| Service & maintenance | Veronica, Michael Shaulis, Angela Wight reviews |
| Fixing a previous mechanic's errors | Angela Wight review |
| Why-us: 5+ years regulars, John's straight talk and referrals, "a dozen cars lined up", call ahead | Daniel Flores, Jon Beckham, DyannaLuna reviews |

## Review quotes used (verbatim, Google Maps, first names only)
1. Veronica (Veronica De S, 5 months ago): full review (a double space collapsed).
2. Jon (Jon Beckham, a year ago): full review.
3. Daniel (Daniel Flores, 3 years ago): first four sentences.
(The lead file's Irv and Michael quotes were swapped out because they mention prices or pricing.)

## Photos
None used. Original SVG: a tire rolling past fog-banded San Francisco hills, with a green "3RD ST / 4000" street sign.

## Left out on purpose
- **Google review topics:** Google shows no topic chips for this place, so why-us is built from quotes and listing facts, not counts.
- **Transmission repair, engine repair** (lead services): only one review mentions a transmission switch. Not listed as services.
- **"Gas Stations"** YP category: looks like a directory error. Not used.
- **Oil changes** (only in a Yelp-sourced MapQuest snippet): not used.
- **One 1-star review** (Temirlan, a year ago) about a parts mix-up: noted, not on the page.
- **Prices / saving money:** several reviews praise prices. None on the page.
- StopWaste lists "8 to 10" hours. That is stale and disagrees with Google and YP, so not used.

## Design idea
"Bayview fog": slate-blue hero with a fog gradient, Bebas Neue display caps (street-sign lettering), Work Sans body, and International-Orange buttons as a nod to the Bay. A chevron tread strip sits under the hero. The hero art is a round "porthole" with fog bands, Bayview hills, a big tire and a Third Street sign. Cards have orange left rails, and reviews are set in italics. Sticky dark-slate call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_qa7a/ka-pa-tire-and-auto-services-mobile.png` and `../_qa7a/ka-pa-tire-and-auto-services-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 7, all `tel:+14158245272` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/ka-pa-tire-and-auto-services/og.jpg).
- Form: submit is blocked and shows "This is a preview. Call us at (415) 824-5272. On your live site, this form would go straight to your phone and email." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its background, using the worst gradient stop): 0 items below 4.5:1 (3:1 for large text) on mobile, 0 on desktop. Decorative SVG art and aria-hidden stars are excluded.
- Fonts loaded: Bebas Neue, Work Sans.
- og.jpg: 1200x630 hero screenshot (1440x756 viewport at 0.833 scale).
- Fixed during QA: the hero art's hills and fog spilled outside the round frame, so they are now clipped.

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent auditor (primary sources only; BRIEF.md not trusted).

- **Verdict:** PASS-WITH-FIXES
- **Google rating / count today:** 4.7 / 154 (mobile place page, iPhone 13 profile, ?hl=en; same as the page, no update needed)
- **Verified email:** whitemount_2002@yahoo.com
- **Email source:** YellowPages https://www.yellowpages.com/san-francisco-ca/mip/ka-pa-tire-svc-4077938 ("Ka-Pa Tire Svc", "Email Business" mailto). Listing is UNCLAIMED; address 4011 3rd St and phone (415) 824-5272 match Google. yahoo.com MX OK.
- **Email strength:** weak
- **Greeting name:** none. Reviews repeatedly name "John" (and one says "the owners"), but no source says John is the owner.

## Final email hook line
"The Wix site listed for you on YellowPages (cskysurfer.wixsite.com/kapatiresautoservice) now shows Wix's '404 - This page isn't available' error, so your 154 Google reviews (4.7 stars) aren't on a page you own."

Hook check: Rewritten. Old line called it 'your old Wix site' and quoted '404: This page isn't available'. Today the page reads 'ERROR: PAGE NOT FOUND 404 This page isn't available.' (HTTP 404). The new line says only what we can see: it is the site YP lists for them.

## Business
Open, independent, San Francisco. Google: Ka-Pa Tire & Auto Services, 4011 3rd St, San Francisco, CA 94124, +1 415-824-5272, Mon-Fri 8 AM-5:30 PM, Sat-Sun closed. Matches page.

## Website check
No website on Google. YP-listed Wix site returns 404. kapatireandautoservices.com, kapatire.com, kapatireandauto.com: NXDOMAIN.

## Edits made
- Why-us card "John / Straight talk": "Reviewers say John explains the trade-offs..." changed to "One reviewer says John explains the trade-offs..." (only Jon's review says this).
- BRIEF.md email hook rewritten (see above).
No hero text changed, so og.jpg was not re-made.

## Notes
Email strength WEAK: personal-looking yahoo address with no business name, on an unclaimed directory listing; exact-match web search finds nothing else tying it to the shop. It is listed on this business's own YP entry (matching address/phone), so there is a real tie, just not a strong one. Other claims traced: Daniel (5+ years, order tires ahead, recommendations), Dyanna (dozen cars lined up, call ahead, check-engine scanner + estimate), Irv (truck alignment, control arm bushing), Angela (fixing a prior mechanic's errors, safer and more reliable), YP payment methods. Quotes Veronica (full), Jon (full), Daniel (first four sentences) verbatim.

## Checks run today (2026-12-19, all by the auditor, not taken from BRIEF.md)
- Google Maps mobile place page (Playwright, iPhone 13 profile, ?hl=en) for rating/count; desktop place page for name, address, phone, hours, "Add website" (no website field), review topics and review text. No "closed" banner.
- YellowPages mip page fetched fresh with curl: name, phone, address, mailto email, listed websites, claimed status.
- Websites: curl (http and https, apex and www) plus headless Chromium on every site listed on Google/YP and the obvious name.com.
- MX: dns.google MX lookup for the email domain.
- Every review quote: found as an exact substring of today's Google review text (sentence-boundary trims only), first names only.
- Page rules (Playwright, 390x844 mobile and 1280x800): robots noindex,nofollow present; og:image = https://ryleyreed5-ctrl.github.io/avyo-previews/ka-pa-tire-and-auto-services/og.jpg; no "$" in the HTML; all 7 tel: links = Google phone; form has no action, submit does not navigate or send any request and shows "This is a preview. Call us at ..."; scrollWidth 390 at 390px; 0 console errors; Maps links use the correct place ID. Only external requests: Google Fonts.
