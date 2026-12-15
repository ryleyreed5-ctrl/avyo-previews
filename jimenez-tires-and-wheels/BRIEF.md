# Jimenez Tires & Wheels (Victorville): preview brief

Slug: `jimenez-tires-and-wheels` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/jimenez-tires-and-wheels/

Checked 2026-12-15.

## Contact for the pitch
- **Email:** aguayoklawdya@yahoo.com
- **Email source:** https://www.yellowpages.com/victorville-ca/mip/jimenez-tires-and-wheels-542202711. YP listing "Jimenez Tires and Wheels" (the listing HTML carries mailto:aguayoklawdya@yahoo.com, matching the lead data). It looks like a personal inbox (Klawdya Aguayo?), not verified. Use a neutral greeting.
- **Website status:** None. Birdeye lists no website; YP only a localsearch.com page.

## Facts used (each with source)
| Fact | Source |
|---|---|
| 17061 D St, Victorville, CA 92395; (442) 327-9487 | Google Maps; Birdeye; YP |
| Google rating 4.9 from 221 reviews | Birdeye Google tally (lead data); Google shows 4.9 |
| Hours Mon–Sat 8 AM–5 PM, Sun 8 AM–3 PM | YP. Google confirms Monday 8–5. Birdeye shows Mon–Sat 8–6 and no Sunday. Sunday rests on YP alone |
| Used tires, new tires, tire repair, rotation & balancing | YP general info ("Best price in quality used tires and new tires Tire repair, Rotation, and balanced.") |
| Quick, helpful service | Shane's and Noyer's Google reviews on Birdeye |

Sources: Birdeye https://reviews.birdeye.com/jimenez-tires-wheels-156070974321012 · YP https://www.yellowpages.com/victorville-ca/mip/jimenez-tires-and-wheels-542202711 · Google Maps https://www.google.com/maps/place/?q=place_id:ChIJuyWHw2lkw4AR6KujhBuTOVw (limited view: name, address, phone, rating, Monday hours)

## Review quotes used (verbatim, first names only)
- Shane: "Customer service was great, got a great price on tires and was in and out of the shop pretty quick. Will definitely be my new tire shop!" (Google review shown on Birdeye, https://reviews.birdeye.com/jimenez-tires-wheels-156070974321012)
- Noyer: "I was expecting just a basic tire place, honestly, but I was pleasently surprised by how quick and helpful they were." (Google review shown on Birdeye (spelling as written), https://reviews.birdeye.com/jimenez-tires-wheels-156070974321012)

## Photos
None. The YellowPages gallery images (Unique Wheels has 8, El Caballo, Sang's and Woodcrest 1 each) sit behind a Cloudflare bot check, and Google Maps only served a limited view without photos, so I could not download any. Birdeye has only reviewer avatars. The page is built from type, SVG icons and CSS shapes, with no stock photos.

## Left out on purpose
- "Best price" (YP blurb): a price claim.
- Payment methods: none listed anywhere.
- Wheels/rims as a service: only in the business name, no description, so not a service card.
- Years in business, owner name.
- No years, licenses, warranties, certifications, "family-owned", "24/7" or prices beyond what is sourced above.

## Design idea
High Desert road lane: cobalt blue, highway-sign yellow and navy on warm white. Alfa Slab One with Karla. A highway-shield badge holds the 4.9 Google rating, a dashed yellow center-line "road" closes the hero, and the logo is a small shield with a "J".

Sections: hero (name, trade, town, Google rating and count, tap-to-call), services, why us, reviews, hours and address with directions, request form (preview only), footer. A sticky call/directions bar shows on phones only. The banner reads "Free website preview built for ... by Avyo. Not live yet."

## QA
Playwright at 390x844 and 1280x800 (2026-12-15): no horizontal scroll, no console errors, all 5 tel: links are tel:+14423279487, form shows the "Preview only" message, no "$" anywhere on the page, robots noindex/nofollow present, og:image absolute URL. The automated contrast scan found no text failures (the scan flagged the shield text only because it cannot see the cream SVG behind it; it is navy on cream, about 15:1). og.jpg is a 1200x630 card rendered in the site's palette.

## Audit 2026-12-15
Removed / changed:
- **"Open 7 days" / Sunday 8–3 / Saturday 8–5** (meta description, hero sentence, why-us card, hours card, footer, form day list, og.jpg). Weekend hours conflict: YP Sat 8–5 Sun 8–3; Birdeye Sat 8–6 Sun closed; MapQuest Sat 8–3 Sun closed. Page now shows Mon–Fri 8 AM – 5 PM (YP, Google Monday 8–5, MapQuest Tue–Fri) and "Saturday & Sunday: call ahead". og.jpg patched to drop "· Open 7 days".
- Noyer quote in the why-us card was not verbatim ("Pleasantly", capitalized fragment). Now "I was pleasently surprised by how quick and helpful they were." as written.
- "Customers say they were in and out..." (one review) now quotes Shane as one reviewer; "Flats and leaks fixed fast" softened to "Flats and leaks repaired."

Confirmed: name, 17061 D St, (442) 327-9487 (Google, YP, Birdeye); Google 4.9 (limited view), 221 Google reviews (Birdeye); services (YP business text); quotes verbatim.
Website: none (Google "Add website"; YP only a localsearch.com listing page).
Email: aguayoklawdya@yahoo.com, mailto on https://www.yellowpages.com/victorville-ca/mip/jimenez-tires-and-wheels-542202711 (also on jimeneztiresandwheels.localsearch.com); yahoo.com MX OK.

## Audit 2026-12-15 (counts)
- Google Maps mobile view (Playwright, iPhone 13), searched name + address on 2026-12-15: Google shows 4.9 stars from 214 reviews. Page said 221 (Birdeye tally). Updated every count in index.html (meta description, hero, why-us/reviews text) from 221 to 214; rating 4.9 unchanged. og.jpg re-rendered at 1200x630 with the new count. Note: the facts table above still records the earlier 221 figure; 214 is the current Google count.
