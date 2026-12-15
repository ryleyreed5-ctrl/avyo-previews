# El Caballo Tire Shop (San Bernardino): preview brief

Slug: `el-caballo-tire-shop` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/el-caballo-tire-shop/

Checked 2026-12-15.

## Contact for the pitch
- **Email:** hmorales25@roadrunner.com
- **Email source:** https://www.yellowpages.com/san-bernardino-ca/mip/el-caballo-tire-shop-8138298. YP listing "El Caballo Tire Shop" (mailto hmorales25@roadrunner.com). Personal-looking Roadrunner address, so the owner may be an H. Morales, but that is not verified. Use a neutral greeting.
- **Website status:** Broken: el-caballo-tire-shop.business.site gives 404 (Google Business Sites shut down).

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name; Google shows "El Caballo Tire Shop & Auto Repair" | Google Maps place; Birdeye; YP |
| 1107 W 5th St, San Bernardino, CA 92411; (909) 885-1395 | YP; Birdeye; Google (Google shows "1107 5th St"). The lead's "2701, 1107 W 5th St, 1107 W 5th St" is a Birdeye data glitch |
| Google rating 4.3 from 283 reviews | Birdeye Google tally (lead data); Google shows 4.3 |
| Hours Mon–Fri 8 AM–6 PM, Sat 8 AM–5 PM | YP and Birdeye agree; Google confirms Monday 8–6. Sunday is not listed anywhere, so the page does not list Sunday |
| 34 years in business | YP "34 Years in Business" |
| Tires, auto repair & service, brake repair, wheel alignment, tire repair | YP categories |
| Flat/nail repair, in and out in under 9 minutes | Carlos's Google review on Birdeye |
| Payment: Mastercard, Amex, cash, check, debit, Diners Club, Discover, Visa | YP |

Sources: Birdeye https://reviews.birdeye.com/el-caballo-tire-shop-156071198235734 · YP https://www.yellowpages.com/san-bernardino-ca/mip/el-caballo-tire-shop-8138298 · Google Maps https://www.google.com/maps/place/?q=place_id:ChIJPy09ZCFTw4ARgooincC2akU (limited view: name, address, phone, rating, Monday hours)

## Review quotes used (verbatim, first names only)
- Carlos: "This place was cheap and fast, not sure which one I'm happier about. … He located a nail, removed it, patched my tire, and put it back on the car as if he was auditioning for a Nascar pit crew. I was in and out in under 9 minutes." (Google review shown on Birdeye (the middle of the review is trimmed with …; the words are his), https://reviews.birdeye.com/el-caballo-tire-shop-156071198235734)
- Carla: "Been coming here for years and have appreciated the work, customer service, friendly staff, and efficiency." (Google review shown on Birdeye, https://reviews.birdeye.com/el-caballo-tire-shop-156071198235734)
- Olga: "Always friendly, they tell you exactly what's wrong with your tires" (Google review shown on Birdeye, https://reviews.birdeye.com/el-caballo-tire-shop-156071198235734)

## Photos
None. The YellowPages gallery images (Unique Wheels has 8, El Caballo, Sang's and Woodcrest 1 each) sit behind a Cloudflare bot check, and Google Maps only served a limited view without photos, so I could not download any. Birdeye has only reviewer avatars. The page is built from type, SVG icons and CSS shapes, with no stock photos.

## Left out on purpose
- Second phone (909) 888-0555 (YP extra phone): kept off the page.
- Brand "Flowmaster" (YP).
- Retread/recap: generic YP category.
- Sunday hours: no source says either way.
- Owner name.
- No years, licenses, warranties, certifications, "family-owned", "24/7" or prices beyond what is sourced above.

## Design idea
Western lane for "El Caballo": saddle brown, terracotta and mustard on cream. Rye western display face with Libre Franklin. Horseshoe mark, a stitched (dashed) frame around a centered hero, a zig-zag edge under the hero, round icon badges, and short Spanish/English kickers ("Servicios · What we do").

Sections: hero (name, trade, town, Google rating and count, tap-to-call), services, why us, reviews, hours and address with directions, request form (preview only), footer. A sticky call/directions bar shows on phones only. The banner reads "Free website preview built for ... by Avyo. Not live yet."

## QA
Playwright at 390x844 and 1280x800 (2026-12-15): no horizontal scroll, no console errors, all 5 tel: links are tel:+19098851395, form shows the "Preview only" message, no "$" anywhere on the page, robots noindex/nofollow present, og:image absolute URL. The automated contrast scan found no text failures. og.jpg is a 1200x630 card rendered in the site's palette.

## Audit 2026-12-15
Removed / changed:
- **"34 years in business"** / "Desde hace 34 años" (meta description, hero eyebrow, hero sentence, "Fast, friendly, 34 years" heading, why-us card, og.jpg). Only source was the YP badge; MapQuest says "over 15 years", so no second source agrees. og.jpg recomposed to "San Bernardino · ★ 4.3 from 283 Google reviews".
- "customers say we tell you exactly what's wrong" / "Customers say we explain exactly..." (one review, Olga) now quotes her verbatim as one customer; hero line now "Reviewers call it fast and friendly."
- "San Bernardino drivers have been coming back for years" (one review) softened to "Some customers have been coming back for years."

Confirmed: Google name "El Caballo Tire Shop & Auto Repair", 1107 (W) 5th St, (909) 885-1395, Google 4.3 (limited view); 283 Google reviews (Birdeye); hours Mon–Fri 8–6, Sat 8–5 (YP + Birdeye; Google Monday 8–6); YP categories and payment list; quotes verbatim (Carlos trimmed with …).
Website: none. Old business.site URL is 404; YP "website" ethicalcommunity.org/elcaballoautorepair returns an empty 4-byte page; Google shows "Add website".
Email: hmorales25@roadrunner.com, mailto on https://www.yellowpages.com/san-bernardino-ca/mip/el-caballo-tire-shop-8138298 ; roadrunner.com MX OK (cloudfilter.net).

## Audit 2026-12-15 (counts)
- Google Maps mobile view (Playwright, iPhone 13), searched name + address on 2026-12-15: Google shows 4.3 stars from 259 reviews. Page said 283 (Birdeye tally). Updated every count in index.html (meta description, hero, why-us/reviews text) from 283 to 259; rating 4.3 unchanged. og.jpg re-rendered at 1200x630 with the new count. Note: the facts table above still records the earlier 283 figure; 259 is the current Google count.
