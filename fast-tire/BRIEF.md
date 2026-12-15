# Fast Tire Service (Cypress): preview brief

Slug: `fast-tire` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/fast-tire/

Checked 2026-12-15.

## Contact for the pitch
- **Email:** gustavo@fasttire.com
- **Email source:** https://www.yellowpages.com/cypress-ca/mip/fast-tire-service-529278874. YP listing "Fast Tire Service" (mailto gustavo@fasttire.com). YP general info names "Manager gustavo R". fasttire.com does not serve a site (502) but its MX is Google Workspace (lead data). Greeting "Hi Gustavo" is reasonable (he is named as manager, not owner).
- **Website status:** None. Birdeye lists no website; YP only a localsearch.com page.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name "Fast Tire Service" (Birdeye: "Fast Tire") | Google Maps place title; YP |
| 5351 Lincoln Ave, Unit B, Cypress, CA 90630; (714) 920-3543 | Google Maps (Unit B); Birdeye; YP |
| Google rating 4.5 from 300 reviews | Birdeye Google tally (lead data); Google limited view shows 4.5 |
| Hours Mon–Fri 8–6, Sat 8–4, Sun 10–3 | YP. Google confirms Monday 8–6. Birdeye shows Sat 8–5 and Sun 10–4; I used the narrower YP hours |
| Established 2015 | YP general info ("Established in 2015. We open 2015") |
| New & used tires, tire repair, brakes, shocks, wheels | YP general info ("New & used tires fix tires brakes shock wheels") |
| Wheels, rims, alloy wheels | YP Services/Products |
| Payment: Mastercard, Discover, cash, Visa | YP |

Sources: Birdeye https://reviews.birdeye.com/fast-tire-156070964044128 · YP https://www.yellowpages.com/cypress-ca/mip/fast-tire-service-529278874 · Google Maps https://www.google.com/maps/place/?q=place_id:ChIJwTYEzB8s3YAR9akzIosHfg0 (limited view: name, address, phone, rating, Monday hours)

## Review quotes used (verbatim, first names only)
- Joshua: "excellent service! friendly staff! 👍👍" (Google review shown on Birdeye, https://reviews.birdeye.com/fast-tire-156070964044128)
- James: "Quick and their price is very reasonable compared to some of the other tire shops around the area!" (Google review shown on Birdeye, https://reviews.birdeye.com/fast-tire-156070964044128)

## Photos
None. The YellowPages gallery images (Unique Wheels has 8, El Caballo, Sang's and Woodcrest 1 each) sit behind a Cloudflare bot check, and Google Maps only served a limited view without photos, so I could not download any. Birdeye has only reviewer avatars. The page is built from type, SVG icons and CSS shapes, with no stock photos.

## Left out on purpose
- Brand list (Goodyear, Pirelli, Nitto, Lexani, etc.): YP list, not proof they stock them.
- "Chrome spinners", "retreads", "hub caps": YP product tags only.
- "Anytime, anywhere!" from the YP blurb: it could read as mobile or 24/7 service, which is not verified.
- "More than 10 year experience" (the manager's): kept off the page.
- No years, licenses, warranties, certifications, "family-owned", "24/7" or prices beyond what is sourced above.

## Design idea
Speed lane: midnight navy and electric yellow, Barlow Condensed extra-bold italic. Slanted (skewed) buttons, diagonal speed lines, a speedometer gauge whose reading is the 4.5 Google rating, and a skewed yellow service stripe under the hero.

Sections: hero (name, trade, town, Google rating and count, tap-to-call), services, why us, reviews, hours and address with directions, request form (preview only), footer. A sticky call/directions bar shows on phones only. The banner reads "Free website preview built for ... by Avyo. Not live yet."

## QA
Playwright at 390x844 and 1280x800 (2026-12-15): no horizontal scroll, no console errors, all 5 tel: links are tel:+17149203543, form shows the "Preview only" message, no "$" anywhere on the page, robots noindex/nofollow present, og:image absolute URL. The automated contrast scan found no text failures. og.jpg is a 1200x630 card rendered in the site's palette.

## Audit 2026-12-15
Removed / changed:
- "has been on Lincoln Ave since 2015" / "opened on Lincoln Ave in 2015": YP's business text says only "Established in 2015. We open 2015", not that it was on Lincoln Ave the whole time. Now "Established in 2015" / "Fast Tire Service opened in 2015".
- "Customers call us quick, and fairly priced..." (one review) now quotes James verbatim as one reviewer.
- "Reviews keep coming back to the friendly crew" (one review) now quotes Joshua verbatim ("excellent service! friendly staff!").

Confirmed: name, 5351 Lincoln Ave Unit B, phone (Google, YP, Birdeye); Google 4.5 (Google limited view), 300 Google reviews (Birdeye, all Google); hours (YP; Birdeye wider, both 7 days); services and payment (YP); quotes verbatim.
Website: none (Google shows "Add website").

**EMAIL PROBLEM, do not send:** gustavo@fasttire.com is listed on the YP page and its localsearch.com mirror, but fasttire.com now serves the site of an unrelated shop, "Fast Tire & Auto Service", 30027 Winter Hawk Rd, Menifee (Goodyear TSN dealer), with no mention of Cypress. The mailbox would land in another business's Google Workspace (or bounce). No other public email found for the Cypress shop.

## Audit 2026-12-15 (counts)
- Google Maps mobile view (Playwright, iPhone 13), searched name + address on 2026-12-15: Google shows 4.5 stars from 268 reviews. Page said 300 (Birdeye tally). Updated every count in index.html (meta description, hero, why-us/reviews text) from 300 to 268; rating 4.5 unchanged. og.jpg re-rendered at 1200x630 with the new count. Note: the facts table above still records the earlier 300 figure; 268 is the current Google count.
