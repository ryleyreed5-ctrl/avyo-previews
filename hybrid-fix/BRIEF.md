# Hybrid Fix (Los Angeles, CA): preview brief

Slug: `hybrid-fix` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/hybrid-fix/

Checked 2026-12-19. Google rating and count re-read today on the mobile Maps page (Playwright, iPhone 13 profile, ?hl=en). Name, address, phone, hours, website field and review topic chips re-read on the desktop place page the same day. Logged-out Maps shows a limited set of 8 reviews per place; every quote on the page was found verbatim in that text today. No "closed" banner on the place.

## Contact for the pitch
- **Email:** hybridfix@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/los-angeles-ca/mip/hybrid-fix-537666254 ("Email Business" mailto, re-checked 2026-12-19). YP listing is **claimed**; phone (310) 426-8432 matches Google. YP lists no street address or hours. gmail.com has MX.
- **Plausibly the shop's:** yes, the mailbox is the shop name on a claimed listing. Strong.
- **Owner:** not clearly named. Reviews center on **Avi** ("Avi is the best", "I've been going to him for years"), but none calls him the owner. "Hi Avi" is likely right, unconfirmed.

## Website status
- **None on Google; placeholder domain.** Google Maps shows "Add website", no website field (2026-12-19). **hybridfix.com** (Squarespace) shows a "Coming Soon / We're under construction" page over https, and http://hybridfix.com redirects (302) to the Yelp page m.yelp.com/biz/hybrid-fix-los-angeles-4. Not proven to be this shop's domain, but the redirect points at a Hybrid Fix in Los Angeles.
- **Email hook:** "No website at all: your Google listing shows "Add website" (and no hours), so your 113 Google reviews (4.8 stars) aren't on a page you own." (set by audit 2026-12-19, see AUDIT.md)

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 3790 S Western Ave B, Los Angeles, CA 90018, +1 310-426-8432 | Google Maps https://www.google.com/maps/place/Hybrid+Fix/data=!4m7!3m6!1s0x80c2b6fa1fedb4c5:0x2c7e0566cd160d70!8m2!3d34.0176917!4d-118.3084659!16s%2Fg%2F1ptzgy1xw!19sChIJxbTtH_q2woARcA0WzWYFfiw (desktop, 2026-12-19); YP same phone |
| Google **4.8**, **113** reviews | Google Maps mobile page, iPhone profile, ?hl=en, 2026-12-19 |
| No hours listed (page says call ahead) | Google Maps shows no hours table; YP lists none |
| Hybrid repair, "check hybrid system" warning (throttle) | Google topics "hybrid repair" (5), "hybrid expertise" (3); brianna rodrigues review |
| Hybrid battery replacement; battery air filter cleaning | Google topic "battery replacement" (2); Andy Hermann review |
| Pre-purchase inspections (used Prius, RAV4 hybrid) | Google topic "pre-inspection" (2); Bo Watson, Samuel Young reviews |
| Warranty & phone advice | Google topics "warranty advice" (5), "phone advice" (2) |
| "Knowledgeable staff" 24, "honest staff" 3 | Google topic chips, 2026-12-19 |
| "Ask for Avi" | Avi named in Andy Hermann, Bo Watson, Samuel Young, Dheeraj Goel reviews |

## Review quotes used (verbatim, Google Maps, first names only)
1. Andy (Andy Hermann, 3 weeks ago): full review.
2. Samuel (Samuel Young, a year ago): full review.
3. Brianna (brianna rodrigues, 11 months ago): first three sentences.
4. (The lead file's A C quote was swapped: initials, not a first name. Bo Watson's was swapped for Samuel's, which covers the same pre-purchase inspection without the trailing emoji.)

## Photos
None used (YP has none; Google photos are customer uploads). Original inline SVG: a hybrid battery pack whose five cells pulse like a charge meter (off for reduced motion), a lightning-bolt badge, and two LA palm silhouettes; "HYBRID FIX · S WESTERN AVE · LA". No stock photos, no people.

## Left out on purpose
- **Hours:** none on Google or YP, so the page says to call ahead instead of guessing.
- **Free repairs** (Google topic, 2) and **"saved me a bundle"**-type savings: no promises on the page (Andy's quote is his own words).
- **Key batteries / keys** (lead's auto-filled list; one review mentions free key batteries): not a service card.
- **One 1-star review** (missed appointment, 6 months ago): no action; rating shown as Google reports it.
- Avi is named only in the why-us heading and inside quotes; not called the owner.

## Design idea
"Charge it up": charcoal hero on a faint electric-lime grid, Sora headings with Manrope body, lime buttons. The art is a hybrid battery pack with pulsing cells and a bolt, flanked by palm silhouettes. Dark why-us band with lime numbers. The hours card says "Call ahead" and the form drops the day picker. Sticky charcoal/lime call bar on phones.

## QA
Playwright + Chromium, 2026-12-19, at 390x844 (mobile, touch, deviceScaleFactor 1) and 1280x800 (deviceScaleFactor 1). Screenshots: `../_tools8a/qa/hybrid-fix-mobile.png` and `../_tools8a/qa/hybrid-fix-desktop.png`.
- Console errors: 0 on mobile, 0 on desktop.
- Horizontal scroll at 390px: none (scrollWidth 390).
- tel: links: 6, all `tel:+13104268432` (pass).
- "$" in the HTML: none. Robots `noindex,nofollow`: present. og:image is absolute: yes (https://ryleyreed5-ctrl.github.io/avyo-previews/hybrid-fix/og.jpg).
- Form: submit is blocked (URL unchanged) and shows "This is a preview. Call us at (310) 426-8432." (pass).
- Sticky call bar: shown on phones (flex), hidden on desktop (none).
- Contrast scan (each visible text node against its resolved background; gradients checked against their lightest stop): 0 items below 4.5:1 (3:1 for large text). Decorative SVG art and aria-hidden stars are excluded.
- og.jpg: 1200x630, the hero at 1440x756 (hero padding trimmed for the shot, animations off) scaled down.

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent check against primary sources (Google Maps via Playwright, YellowPages page fetched fresh, curl/browser on domains, dns.google MX). BRIEF.md was not relied on.

- **Verdict:** PASS-WITH-FIXES
- **Google rating today:** 4.8 from 113 reviews (mobile Maps place page, iPhone 13 profile, ?hl=en; desktop page agrees). Matches the page.
- **Verified email:** hybridfix@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/los-angeles-ca/mip/hybrid-fix-537666254 (mailto, fetched 2026-12-19). CLAIMED listing, phone (310) 426-8432 matches Google. gmail MX ok.
- **Email strength:** strong (business-name address on a claimed listing)
- **Final email hook line:** No website at all: your Google listing shows "Add website" (and no hours), so your 113 Google reviews (4.8 stars) aren't on a page you own.
  - Builder hook called hybridfix.com their page; not proven. Rewritten without it; true today.
- **Greeting name:** none (Avi is named in many reviews but never as the owner.)

## Business check
Google Maps (2026-12-19): 3790 S Western Ave B, Los Angeles, CA 90018, +1 310-426-8432. Google shows "Add hours" (no hours) and "Add website". Independent.

## Website check
No website on Google. hybridfix.com: over https a Squarespace "Coming Soon" parking page (no business info); over http a 302 redirect to m.yelp.com/biz/hybrid-fix-los-angeles-4. Registrar is Squarespace (domain since 2008). NOT proven to be the shop's. YP links only hybridfix.localsearch.com (YP profile). hybridfixla.com: does not resolve.

## Claims on the page
3 quotes verbatim (Andy full; Samuel full; brianna first 3 sentences). Chips match (knowledgeable staff 24, hybrid repair 5, hybrid expertise 3, honest staff 3, warranty advice 5, phone advice 2, battery replacement 2, pre-inspection 2). Throttle / check hybrid system (brianna), battery air filter (Andy), used Prius (Samuel) and RAV4 hybrid (Bo Watson) inspections. "Hours aren't listed on Google yet" is true.

## Page rules
noindex,nofollow present; og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/hybrid-fix/og.jpg); no "$" in HTML; 6 tel: links, all tel:+13104268432 (= Google phone); form submit blocked, URL unchanged, shows "This is a preview. Call us at (310) 426-8432."; scrollWidth 390 at 390px; 0 console/page errors on mobile (390x844) and desktop (1280x800). og.jpg 1200x630 present.

## Edits made
- Service card "Hybrid battery service": "Hybrid battery replacement, and battery air filter cleaning..." -> "Battery replacement, and battery air filter cleaning...". The Google topic is just "battery replacement" (2); no review says hybrid battery replacement.
- og.jpg: not re-made (no edit touched the hero).

## Residual risk
None after fix.
