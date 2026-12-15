# Sang's Smog (Anaheim): preview brief

Slug: `sangs-smog` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/sangs-smog/

Checked 2026-12-15.

## Contact for the pitch
- **Email:** sunkistunocal76@gmail.com
- **Email source:** https://www.yellowpages.com/anaheim-ca/mip/sangs-smog-auto-repair-483353388. YP listing "Sang's Smog & Auto Repair" (mailto sunkistunocal76@gmail.com). Owner is likely "Sang" (business name; a review names "Andrew (aka Sang Jr.)"), but the owner is not verified. "Hi Sang" is a reasonable guess; a neutral greeting is safer.
- **Website status:** None. Birdeye lists no website; YP only a localsearch.com page.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name "Sang's Smog" (YP: "Sang's Smog & Auto Repair") | Google Maps; Birdeye; YP |
| 895 S East St, Ste 105, Anaheim, CA 92805; (714) 778-2415 | Birdeye (Ste 105); Google; YP |
| Google rating 4.9 from 259 reviews | Birdeye Google tally (lead data); Google shows 4.9 |
| Hours Mon–Fri 8:30 AM–5:30 PM, Sat 8 AM–1:30 PM | YP. Birdeye agrees on weekdays (Birdeye shows Sat 8:30–1:30). Google shows Monday 8 AM–5:30 PM. I used the later 8:30 opening that both directories give |
| 15 years in business | YP "15 Years in Business" |
| Smog check / emissions inspection, automobile inspection, auto repair & service | YP categories |
| "In and out within 10 min", "less than 15 minutes" | Davin's and Dante's Google reviews on Birdeye |
| Payment: Discover, Visa, Amex, Mastercard; wheelchair accessible | YP |

Sources: Birdeye https://reviews.birdeye.com/sangs-smog-156069432936024 · YP https://www.yellowpages.com/anaheim-ca/mip/sangs-smog-auto-repair-483353388 · Google Maps https://www.google.com/maps/place/?q=place_id:ChIJFT345krW3IAReDLYcdpSaxw (limited view: name, address, phone, rating, Monday hours)

## Review quotes used (verbatim, first names only)
- Davin: "Technician was super nice was in and out within 10 min. Excellent service" (Google review shown on Birdeye, https://reviews.birdeye.com/sangs-smog-156069432936024)
- Ron: "This business really puts the customer first. Very efficient and friendly." (Google review shown on Birdeye, https://reviews.birdeye.com/sangs-smog-156069432936024)
- Dante: "Needed a smog check after work, and Andrew (aka Sang Jr.) was kind enough to help me out. The whole process took less than 15 minutes, and the price was very fair. Quick, easy, and great service. Highly recommended!" (Google review shown on Birdeye, https://reviews.birdeye.com/sangs-smog-156069432936024)

## Photos
None. The YellowPages gallery images (Unique Wheels has 8, El Caballo, Sang's and Woodcrest 1 each) sit behind a Cloudflare bot check, and Google Maps only served a limited view without photos, so I could not download any. Birdeye has only reviewer avatars. The page is built from type, SVG icons and CSS shapes, with no stock photos.

## Left out on purpose
- STAR certification, "test-only" vs repair status, any pass guarantee: not verified.
- Smog prices or coupons.
- Owner name on the page (Andrew appears only inside Dante's quote).
- No years, licenses, warranties, certifications, "family-owned", "24/7" or prices beyond what is sourced above.

## Design idea
Clean "inspection ticket" lane: teal-blue and fresh green on pale sky, Sora with Nunito Sans, soft rounded corners. The hero card is a ticket with green check marks for the services and the 4.9 rating; a stopwatch band quotes the "10 min / 15 minutes" reviews.

Sections: hero (name, trade, town, Google rating and count, tap-to-call), services, why us, reviews, hours and address with directions, request form (preview only), footer. A sticky call/directions bar shows on phones only. The banner reads "Free website preview built for ... by Avyo. Not live yet."

## QA
Playwright at 390x844 and 1280x800 (2026-12-15): no horizontal scroll, no console errors, all 5 tel: links are tel:+17147782415, form shows the "Preview only" message, no "$" anywhere on the page, robots noindex/nofollow present, og:image absolute URL. The automated contrast scan found no text failures. og.jpg is a 1200x630 card rendered in the site's palette.

## Audit 2026-12-15
Removed / changed:
- **Auto repair** (title, meta description, header tagline, hero sentence, hero tag list, services heading/lead, "Auto repair & service" card, og.jpg). The shop's own Google/Birdeye description reads "Smog Test only STAR certified", so it is a test-only station; "Auto Repair & Service" was only a YP category. Page now says "test-only smog check station"; og.jpg now reads "Smog checks on East Street".
- "Vehicle inspection" tag/card (generic YP category) replaced with "Test-only station".
- **"15 years in business"** (meta, hero, why-us card). YP badge only; MapQuest says "operating since 1988" and a web listing says it moved to East St in 2010, so nothing agrees with 15. Card replaced with "Friendly crew" quoting Davin verbatim.
- Saturday hours: YP 8–1:30, Birdeye 8:30–1:30, MapQuest 8–3. Page now shows 8:30 AM – 1:30 PM (inside every source).
- "Customers tell us they were done in 10 to 15 minutes" softened to "Reviewers say...".

Confirmed: name, 895 S East St Ste 105, phone (Google, YP, Birdeye); Google 4.9 (limited view), 259 Google reviews (Birdeye); weekday hours 8:30–5:30 (YP + Birdeye); payment and wheelchair access (YP); quotes verbatim.
Website: none of its own (Google "Add website"). NOTE: another agency already built an unsolicited demo, https://sangs-smog-b6.pages.dev/ ("Built by SiteDone.co, Demo site, not affiliated with the actual business"). Not the shop's site, but they have likely been pitched already.
Email: sunkistunocal76@gmail.com, mailto on https://www.yellowpages.com/anaheim-ca/mip/sangs-smog-auto-repair-483353388 (also on sangssmogautorepair.localsearch.com); gmail.com MX OK.

## Audit 2026-12-15 (counts)
- Google Maps mobile view (Playwright, iPhone 13), searched name + address on 2026-12-15: Google shows 4.9 stars from 253 reviews. Page said 259 (Birdeye tally). Updated every count in index.html (meta description, hero, why-us/reviews text) from 259 to 253; rating 4.9 unchanged. og.jpg re-rendered at 1200x630 with the new count. Note: the facts table above still records the earlier 259 figure; 253 is the current Google count.
