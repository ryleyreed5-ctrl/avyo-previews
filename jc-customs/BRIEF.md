# JC Customs (San Jose, CA): preview brief

Slug: `jc-customs` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/jc-customs/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (iPhone 13 profile, ?hl=en). Hours, phone, address and review topics re-read on the desktop place page. All three quotes were found verbatim in today's Maps text. The place shows no "closed" banner.

## Contact for the pitch
- **Email:** juanjcauto@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/san-jose-ca/mip/jc-automotive-repair-485390423 (listed as **"JC Automotive Repair"**, same phone (408) 452-8838 and same address; "Email Business" mailto, re-checked 2026-12-19). The YP listing is **unclaimed**. gmail.com has MX.
- **Name note:** Google says "JC Customs", while YP and several reviews say "JC Automotive". A Birdeye review mentions "Juan at JC Customs". Same shop, two names. The page uses Google's name.
- **Owner/name to use:** **Juan** (email juanjcauto@, Birdeye review). Reviewers also say "JC … He's a hardworking guy". "Hi Juan".

## Website status
- **Broken.** Google Maps has no website field. YP lists **jccustomauto.com**. Today it **redirects to srcsco.com, which returns Cloudflare "522: Connection timed out"** (headless browser). jccustoms.com is for sale (BuyDomains, lead data). YP also links a directory microsite, jcautomotiverepair.localsearch.com, which is a directory page, not the shop's own site.
- **Email hook:** "jccustomauto.com, the site YellowPages lists for your shop, now forwards to a dead page (Cloudflare '522: Connection timed out'), so your 110 Google reviews (4.8 stars) aren't on a page you own." (rewritten by audit 2026-12-19, see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name JC Customs, 11571 Berryessa Rd, San Jose, CA 95133, (408) 452-8838 | Google Maps (desktop read 2026-12-19); YP; BBB category page (per search summary) |
| Google **4.8**, **110** reviews | Google Maps mobile page, iPhone profile, ?hl=en, 2026-12-19 (unchanged) |
| Mon–Fri 9 AM–5 PM, Sat 9 AM–1 PM, Sun closed | Google Maps (see Left out: YP disagrees) |
| Repairs, including an issue another shop couldn't figure out | Luis Sanchez review; Mateen Ahsan |
| Oil changes | _nathan, Omar Al-lahham reviews |
| Tire and rim swaps, TPMS sensors installed and calibrated | _nathan review |
| Front-suspension bolt found during a hose job | Mas Arte review |
| Lockouts & jump-starts | Luis Sanchez review |
| Why-us: honesty 6, quality of work 5, hard workers 3 | Google topic chips, 2026-12-19 |
| Visa, MC, Amex, checks, cash | YP payment methods |

## Review quotes used (verbatim, Google Maps, first names only)
1. Mateen (Mateen Ahsan, 3 months ago): full review.
2. Brandon (Brandon Burchard, 7 months ago): full review.
3. Luis (Luis Sanchez, edited a month ago): first two sentences. The third mentions prices.
(_nathan's quote from the lead file is a handle and says "very affordable", so it was swapped out.)

## Photos
None used. Original SVG: a chrome ten-spoke custom rim with a candy-red hub in front of the Mount Hamilton ridge and the Lick Observatory dome (east San Jose's skyline).

## Left out on purpose
- **Hours conflict:** YP says Mon–Fri 8–5 and closed weekends, Google says Mon–Fri 9–5 and Sat 9–1. The page follows Google and says "Hours as listed on Google". Worth confirming.
- **"Family owned since 2004", "ASE certified technicians", "19 Years in Business"**: from an unclaimed YP description that reads like network boilerplate, and 2004 does not match 19 years. Not used.
- **Spanish spoken** (YP "Languages: English, Spanish"): one unclaimed source. Not used.
- **BBB rating B-** (search summary of BBB category page): not opened and not flattering. Not used.
- **Pricing** (topic "pricing" 19, Omar's review with dollar amounts, Regan "half the price"): none on the page.

## Design idea
"Berryessa custom": charcoal hero with candy-red diagonal pinstripes, Teko condensed caps (custom-shop lettering), Rubik body, and candy-red buttons. Cards have chamfered corners like plate steel, with red bottom rails. The hero art is a chrome rim against a dusk Mount Hamilton ridge with the observatory dome. Sticky black/red call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_qa7a/jc-customs-mobile.png` and `../_qa7a/jc-customs-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 7, all `tel:+14084528838` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/jc-customs/og.jpg).
- Form: submit is blocked and shows "This is a preview. Call us at (408) 452-8838. On your live site, this form would go straight to your phone and email." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its background, using the worst gradient stop): 0 items below 4.5:1 (3:1 for large text) on mobile, 0 on desktop. Decorative SVG art and aria-hidden stars are excluded.
- Fonts loaded: Rubik, Teko.
- og.jpg: 1200x630 hero screenshot (1440x756 viewport at 0.833 scale).
- Fixed during QA: the rim was made smaller so the Mount Hamilton ridge and dome show in the hero art.

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent auditor (primary sources only; BRIEF.md not trusted).

- **Verdict:** PASS-WITH-FIXES
- **Google rating / count today:** 4.8 / 110 (mobile place page, iPhone 13 profile, ?hl=en; same as the page, no update needed)
- **Verified email:** juanjcauto@gmail.com
- **Email source:** YellowPages https://www.yellowpages.com/san-jose-ca/mip/jc-automotive-repair-485390423 ("JC Automotive Repair", "Email Business" mailto). Listing UNCLAIMED; address 11571 Berryessa Rd and phone (408) 452-8838 match Google; reviews also call the shop "JC Automotive". gmail.com MX OK.
- **Email strength:** strong
- **Greeting name:** none. "Juan" comes only from the email local part and one Birdeye customer review ("Juan at JC Customs"); no source names the owner.

## Final email hook line
"jccustomauto.com, the site YellowPages lists for your shop, now forwards to a dead page (Cloudflare '522: Connection timed out'), so your 110 Google reviews (4.8 stars) aren't on a page you own."

Hook check: Rewritten. jccustomauto.com is NOT on the JC Automotive Repair YP listing; it is on a second YP listing, https://www.yellowpages.com/san-jose-ca/mip/jc-custom-auto-561327089 ('JC Custom Auto', same address and phone, unclaimed). Calling it 'your old site' could not be verified. Verified today: http/https (apex and www) redirect to srcsco.com, which returns Cloudflare 'error code: 522' / 'Connection timed out'.

## Business
Open, independent, San Jose. Google: JC Customs, 11571 Berryessa Rd, San Jose, CA 95133, +1 408-452-8838, Mon-Fri 9 AM-5 PM, Sat 9 AM-1 PM, Sun closed. Matches page.

## Website check
No website on Google. jccustomauto.com: redirect to srcsco.com, 522. jccustoms.com: for sale (BuyDomains). jcautomotiverepair.com: Wix "ConnectYourDomain Error" 404. YP also links jcautomotiverepair.localsearch.com, which loads but is a YP/Thryv LocalSearch directory profile page (template, shows 8-5 hours that disagree with Google), not the shop's own site.

## Edits made
- Services card "Suspension & safety checks": "Reviewers say the shop inspects what it sees, like a missing front-suspension bolt found during a hose job." changed to "One reviewer says the shop found a missing front-suspension bolt during a hose job." (only Mas Arte's review).
- BRIEF.md email hook rewritten (see above).
No hero text changed, so og.jpg was not re-made.

## Notes
Other claims traced: Google topics honesty 6, quality of work 5, hard workers 3; _nathan (oil changes, rim and tire swaps, TPMS sensors installed and calibrated); Omar (oil change, straightforward); Luis (lockouts, jump-starts, another shop couldn't figure out, "hardworking guy"); Brandon ("Honest professionals doing honest work."); YP payment (amex, cash, check, visa, mastercard). Quotes Mateen (full), Brandon (full), Luis (first two sentences) verbatim.

## Checks run today (2026-12-19, all by the auditor, not taken from BRIEF.md)
- Google Maps mobile place page (Playwright, iPhone 13 profile, ?hl=en) for rating/count; desktop place page for name, address, phone, hours, "Add website" (no website field), review topics and review text. No "closed" banner.
- YellowPages mip page fetched fresh with curl: name, phone, address, mailto email, listed websites, claimed status.
- Websites: curl (http and https, apex and www) plus headless Chromium on every site listed on Google/YP and the obvious name.com.
- MX: dns.google MX lookup for the email domain.
- Every review quote: found as an exact substring of today's Google review text (sentence-boundary trims only), first names only.
- Page rules (Playwright, 390x844 mobile and 1280x800): robots noindex,nofollow present; og:image = https://ryleyreed5-ctrl.github.io/avyo-previews/jc-customs/og.jpg; no "$" in the HTML; all 7 tel: links = Google phone; form has no action, submit does not navigate or send any request and shows "This is a preview. Call us at ..."; scrollWidth 390 at 390px; 0 console errors; Maps links use the correct place ID. Only external requests: Google Fonts.
