# European Auto Services (Palm Desert, CA): preview brief

Slug: `european-auto-services` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/european-auto-services/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (iPhone 13 profile, ?hl=en). Hours, phone, address and review topics re-read on the desktop place page. All three quotes were found verbatim in today's Maps text. The place shows no "closed" banner.

## Contact for the pitch
- **Email:** pdaddy0718@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/palm-desert-ca/mip/european-auto-service-12013948 ("European Auto Service", same address and phone; "Email Business" mailto, re-checked 2026-12-19). The YP listing is **unclaimed**. gmail.com has MX.
- **Doubt:** it is a personal-looking address with no shop name in it. It is plausibly the owner's, since it is on the shop's own listing, but it could be stale. Medium strength. (I did not web-search the address.)
- **Owner/name to use:** unknown. Reviews name **Jake** (mechanic) and **Natalie** (front desk), and Larry the shop cat. "Hi there" is safest.

## Website status
- **Broken / placeholder.** Google Maps has no website field. YP lists **www.europeautoservice.com**, which today is a **Squarespace "Coming Soon – We're under construction" parking page** (HTTP 200, no content). YP also lists **www.europeanautoserviceinc.com/contact-us** (a Webflow-hosted domain). It does not load today: curl gets a TLS "internal error", a headless browser gets 502, and an outside fetcher gets **HTTP 503**. So there is no working site. It is possible a Webflow site was started and never published. Mention it carefully, if at all.
- **Email hook:** "Your listed site europeautoservice.com shows only a Squarespace 'Coming Soon - We're under construction' page, so your 100 Google reviews (4.7 stars) aren't on a page you own." (rewritten by audit 2026-12-19, see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 39635 Entrepreneur Ln, Palm Desert, CA 92211, (760) 345-3334 | Google Maps (desktop read 2026-12-19); YP; Birdeye |
| Google **4.7**, **100** reviews | Google Maps mobile page, iPhone profile, ?hl=en, 2026-12-19 (unchanged) |
| Mon–Fri 8 AM–4 PM, Sat–Sun closed | Google Maps and YP agree |
| BMW, Mini, Smart and other European cars | Steven Stein and Alistair Steel (BMW), Grace (2023 Mini Cooper), Griff Griffith (Smart); YP brand "bmw" |
| Oil changes & maintenance; batteries | Grace review |
| Diagnostics / check-engine (topic "diagnostic test" 7) | Google topic; Griff Griffith review |
| Overheating fixed quickly | Bill Heald review |
| Free parking, wheelchair accessible | YP "Other Information" and amenities |
| Book ahead, they get busy | Maps "Reviewers say they get busy, so plan to book an appointment ahead"; David Judd review |
| Why-us: diagnostic test 7, knowledgeable mechanics 6, nice people 6, front desk staff 5 | Google topic chips, 2026-12-19 |
| "Lovely shop ran by lovely people" | Grace review |
| Cash, checks, debit, major cards | YP payment methods |

## Review quotes used (verbatim, Google Maps, first names only)
1. Bill (Bill Heald, 2 weeks ago): first three sentences.
2. Grace (4 months ago): first two sentences.
3. Danielle (Danielle Dragotta, 3 months ago): full review.

## Photos
None used. Original SVG: a mid-century breeze-block frame around a desert sunset over the Santa Rosa mountains, with a palm and a "PALM DESERT" plaque.

## Left out on purpose
- **Mercedes**: implied by one review ("another Mercedes repair shop") but not stated. Left out of the list of makes.
- **Engine repair** (lead services): not supported by a review or the YP categories. Not used.
- **"24 Years in Business"** (YP) and Birdeye's "we use to be at 74817 Joni Drive": not used.
- **Pricing** (topic 23, "reasonable", "wouldn't charge me"): none on the page.
- YP extra phone (760) 340-0297 and AKA "Parts Plus - European Auto Service": not used.
- Birdeye shows 4.6 / 102 (a different platform). The page uses Google's 4.7 / 100.

## Design idea
"Desert modern": Palm Springs mid-century. Deep-teal hero with a breeze-block pattern fading in from the right, Outfit geometric headings and Karla body, sunset-apricot square buttons and sharp-cornered cards with alternating teal and apricot top rules. The hero art is a breeze-block wall framing a Coachella Valley sunset and a palm. Sticky teal/apricot call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_qa7a/european-auto-services-mobile.png` and `../_qa7a/european-auto-services-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 7, all `tel:+17603453334` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/european-auto-services/og.jpg).
- Form: submit is blocked and shows "This is a preview. Call us at (760) 345-3334. On your live site, this form would go straight to your phone and email." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its background, using the worst gradient stop): 0 items below 4.5:1 (3:1 for large text) on mobile, 0 on desktop. Decorative SVG art and aria-hidden stars are excluded.
- Fonts loaded: Karla, Outfit.
- og.jpg: 1200x630 hero screenshot (1440x756 viewport at 0.833 scale).

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent auditor (primary sources only; BRIEF.md not trusted).

- **Verdict:** PASS-WITH-FIXES
- **Google rating / count today:** 4.7 / 100 (mobile place page, iPhone 13 profile, ?hl=en; same as the page, no update needed)
- **Verified email:** pdaddy0718@gmail.com
- **Email source:** YellowPages https://www.yellowpages.com/palm-desert-ca/mip/european-auto-service-12013948 ("European Auto Service", "Email Business" mailto). Listing UNCLAIMED; address 39635 Entrepreneur Ln and phone (760) 345-3334 match Google. gmail.com MX OK.
- **Email strength:** weak
- **Greeting name:** none. Reviews name Jake (mechanic), Natalie (front desk) and Larry (shop cat); no owner named.

## Final email hook line
"Your listed site europeautoservice.com shows only a Squarespace 'Coming Soon - We're under construction' page, so your 100 Google reviews (4.7 stars) aren't on a page you own."

Hook check: Rewritten: removed 'still' (we can only see today's state). Verified today: HTTP 200 Squarespace parking page, title 'Coming Soon', text 'We're under construction. Please check back for an update soon.'

## Business
Open, independent, Palm Desert. Google: European Auto Services, 39635 Entrepreneur Ln, Palm Desert, CA 92211, +1 760-345-3334, Mon-Fri 8 AM-4 PM. Matches page.

## Website check
No website on Google. europeautoservice.com: Squarespace "Coming Soon" parking page. europeanautoserviceinc.com (the Webflow URL on YP): NOT a working site today. DNS points at Webflow (www CNAME proxy-ssl.webflow.com, apex 75.2.70.75/99.83.190.102); http gives only a bare nginx 301 to https; https fails the TLS handshake (no certificate served) from this sandbox, headless Chromium gets 502, and an independent outside fetcher (WebFetch) gets HTTP 503 for both / and /contact-us. The Wayback Machine's latest capture is 2023-03-27, nothing since. A known live Webflow site (www.jasper.ai) loads fine through the same proxy, so this is not a proxy artifact. Conclusion: an old Webflow site that is no longer published. europeanautoservices.com: TLS failure, no page. europeanautoservice.com: redirects to a Texas shop (unrelated).

## Edits made
- Why-us card "Knowledgeable mechanics": "Six reviews call out the mechanics' know-how with European cars." changed to "Six reviews call out the mechanics' know-how." (the topic chip does not say "with European cars").
- BRIEF.md email hook rewritten (see above).
No hero text changed, so og.jpg was not re-made.

## Notes
Email strength WEAK: personal-looking gmail on an unclaimed YP listing; exact-match web search finds nothing else. Real tie: it is on this shop's own YP entry with matching address and phone. Other claims traced: Google topics diagnostic test 7 (most-mentioned job; pricing 23 is not a job), knowledgeable mechanics 6, nice people 6, front desk staff 5; Maps summary ("they get busy, so plan to book ahead"); YP (Free parking, Wheelchair accessible, payment methods, BMW); Google accessibility; reviews Grace (Mini, battery, "lovely shop ran by lovely people"), Griff (Smart car diagnostic), Steven/Alistair (BMW), Bill (overheating). Quotes Bill (first three sentences), Grace (first two sentences), Danielle (full) verbatim.

## Checks run today (2026-12-19, all by the auditor, not taken from BRIEF.md)
- Google Maps mobile place page (Playwright, iPhone 13 profile, ?hl=en) for rating/count; desktop place page for name, address, phone, hours, "Add website" (no website field), review topics and review text. No "closed" banner.
- YellowPages mip page fetched fresh with curl: name, phone, address, mailto email, listed websites, claimed status.
- Websites: curl (http and https, apex and www) plus headless Chromium on every site listed on Google/YP and the obvious name.com.
- MX: dns.google MX lookup for the email domain.
- Every review quote: found as an exact substring of today's Google review text (sentence-boundary trims only), first names only.
- Page rules (Playwright, 390x844 mobile and 1280x800): robots noindex,nofollow present; og:image = https://ryleyreed5-ctrl.github.io/avyo-previews/european-auto-services/og.jpg; no "$" in the HTML; all 7 tel: links = Google phone; form has no action, submit does not navigate or send any request and shows "This is a preview. Call us at ..."; scrollWidth 390 at 390px; 0 console errors; Maps links use the correct place ID. Only external requests: Google Fonts.
