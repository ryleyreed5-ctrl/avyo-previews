# S.M.G. Auto Repair (Los Angeles, CA): preview brief

Slug: `smg-auto-repair` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/smg-auto-repair/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (iPhone 13 profile, ?hl=en). Hours, phone, address and review topics re-read on the desktop place page. All three quotes were found verbatim in today's Maps text. The place shows no "closed" banner.

## Contact for the pitch
- **Email:** smgautoshop@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/los-angeles-ca/mip/smg-auto-repair-9453313 ("Email Business" mailto, re-checked 2026-12-19). The YP listing is **unclaimed**, but the address and phone match Google, and the address carries the shop initials. gmail.com has MX. Strong.
- **Owner/name to use:** **Irvin**. One review calls him "Irvin (Boss Man!)", and another names Irvin and Edgar. "Hi Irvin" is reasonable.

## Website status
- **Broken.** Google Maps has no website field. YP links **www.smgautorepair.com**. Today it gets **NXDOMAIN** (dns.google Status 3; curl "Could not resolve host"). The domain no longer exists. Web search finds Birdeye only.
- **Email hook:** "Your listed site smgautorepair.com no longer exists (the domain doesn't resolve), so your 134 Google reviews (4.9 stars) aren't on a page you own."

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 4700 Beverly Blvd, Los Angeles, CA 90004, (323) 462-8400 | Google Maps (desktop read 2026-12-19); YP; Birdeye |
| "Inside the Chevron station" | Google Maps "Located in: Chevron" |
| Google **4.9**, **134** reviews | Google Maps mobile page, iPhone profile, ?hl=en, 2026-12-19 (unchanged) |
| Mon–Fri 8 AM–5 PM, Sat–Sun closed | Google Maps (see Left out: YP disagrees on Saturday) |
| Oil changes (topic 11); ask about bringing your own oil | Google topic; Maps "Reviewers say to call ahead to schedule or ask about bringing your own oil"; Sandra Johnson review |
| Brakes & rotors | Google topics "brakes" (3), "rotors" (2) |
| Electrical problems, alternator, serpentine belt | Frank Buran review |
| Noises & warning lights diagnosed | Laura Cheek review; Annappa Nandihal ("explained the repair in plain language") |
| TPMS sensors | Cindy Park review |
| Why-us: honest staff 8, honest mechanic 6, no upselling 5, kind staff 7, clear explanations 4 | Google topic chips, 2026-12-19 |
| Call ahead to schedule | Maps summary above |

## Review quotes used (verbatim, Google Maps, first names only)
1. Arca (Arca Coruh, 2 months ago): full review.
2. Laura (Laura Cheek, a month ago): first four sentences.
3. Megan (Megan Waddell, 7 months ago): first three sentences.
(The lead file's Cindy and Frank quotes were swapped out because they mention price.)

## Photos
None used. Original SVG: a mid-century "Googie" roadside sign reading "BEVERLY · BLVD · LA" over a striped LA sunset with two palms.

## Left out on purpose
- **Saturday hours:** YP says Sat 8 AM–1 PM, Google says closed. The page follows Google (closed). Worth asking the owner.
- **"35 Years in Business"** (YP): no second source, and an AKA "W And V Auto Repair" suggests a name change. Not used.
- **Fair pricing** (topic 22) and "cheaper than anyone": price-related. Not used.
- **Fleet service** (one review, "fleet of Nissans"): not used.
- YP extra phones (323) 669-0051 / 669-1630 and AKA "Parts Plus - SMG Auto Repair": not used.

## Design idea
"Beverly Boulevard Googie": deep-teal hero with a soft coral starburst and four-point sparkles (mid-century LA roadside style, fitting a shop inside a gas station), Syne display and Manrope body. Coral pill buttons on cream paper, rounded soft-shadow cards, and coral-topped review cards. The hero art is a Googie sign over a striped sunset with palms. Sticky teal/coral call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_qa7a/smg-auto-repair-mobile.png` and `../_qa7a/smg-auto-repair-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 7, all `tel:+13234628400` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/smg-auto-repair/og.jpg).
- Form: submit is blocked and shows "This is a preview. Call us at (323) 462-8400. On your live site, this form would go straight to your phone and email." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its background, using the worst gradient stop): 0 items below 4.5:1 (3:1 for large text) on mobile, 0 on desktop. Decorative SVG art and aria-hidden stars are excluded.
- Fonts loaded: Manrope, Syne.
- og.jpg: 1200x630 hero screenshot (1440x756 viewport at 0.833 scale).
- Fixed during QA: the hero subtitle was 4.31:1 on the lightest gradient stop, so it was lightened to pass. The h1 was made smaller so the rating shows in og.jpg. The sparkle decorations are hidden on phones (they overlapped the h1).

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent auditor (primary sources only; BRIEF.md not trusted).

- **Verdict:** PASS
- **Google rating / count today:** 4.9 / 134 (mobile place page, iPhone 13 profile, ?hl=en; same as the page, no update needed)
- **Verified email:** smgautoshop@gmail.com
- **Email source:** YellowPages https://www.yellowpages.com/los-angeles-ca/mip/smg-auto-repair-9453313 ("Email Business" mailto). Listing UNCLAIMED, but address and phone (323) 462-8400 match Google and the address carries the shop initials. gmail.com MX OK.
- **Email strength:** strong
- **Greeting name:** none. A review calls Irvin "Boss Man!" and another names Irvin and Edgar; that is a nickname, not a clear statement of ownership.

## Final email hook line
"Your listed site smgautorepair.com no longer exists (the domain doesn't resolve), so your 134 Google reviews (4.9 stars) aren't on a page you own."

Hook check: Unchanged. dns.google returns NXDOMAIN (Status 3) for smgautorepair.com and www today; YP still lists it.

## Business
Open, independent, Los Angeles. Google: S.M.G. Auto Repair, 4700 Beverly Blvd, Los Angeles, CA 90004, located in Chevron, +1 323-462-8400, Mon-Fri 8 AM-5 PM. Matches page.

## Website check
No website on Google. smgautorepair.com and smgautoshop.com: NXDOMAIN.

## Edits made
- None.
No hero text changed, so og.jpg was not re-made.

## Notes
Claims traced: Google topics oil change 11 (most-mentioned job), honest staff 8, honest mechanic 6, no upselling 5, kind staff 7, clear explanations 4, brakes 3, rotors 2; Maps summaries (call ahead, bring your own oil); "Located in: Chevron"; Frank (alternator, serpentine belt); Cindy (TPMS sensors); Annappa (plain language, nothing felt like an upsell); Sandra/Arca (respect, kept updated). Quotes Arca (full), Laura (first four sentences), Megan (first three sentences) verbatim.

## Checks run today (2026-12-19, all by the auditor, not taken from BRIEF.md)
- Google Maps mobile place page (Playwright, iPhone 13 profile, ?hl=en) for rating/count; desktop place page for name, address, phone, hours, "Add website" (no website field), review topics and review text. No "closed" banner.
- YellowPages mip page fetched fresh with curl: name, phone, address, mailto email, listed websites, claimed status.
- Websites: curl (http and https, apex and www) plus headless Chromium on every site listed on Google/YP and the obvious name.com.
- MX: dns.google MX lookup for the email domain.
- Every review quote: found as an exact substring of today's Google review text (sentence-boundary trims only), first names only.
- Page rules (Playwright, 390x844 mobile and 1280x800): robots noindex,nofollow present; og:image = https://ryleyreed5-ctrl.github.io/avyo-previews/smg-auto-repair/og.jpg; no "$" in the HTML; all 7 tel: links = Google phone; form has no action, submit does not navigate or send any request and shows "This is a preview. Call us at ..."; scrollWidth 390 at 390px; 0 console errors; Maps links use the correct place ID. Only external requests: Google Fonts.
