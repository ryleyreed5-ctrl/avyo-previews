# Desert Tires #2 (Desert Hot Springs): preview brief

Slug: `desert-tires-2` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/desert-tires-2/

Checked 2026-12-15.

## Contact for the pitch
- **Email:** deserttires@hotmail.com
- **Email source:** https://www.yellowpages.com/desert-hot-springs-ca/mip/desert-tires-2-465260294. YP listing "Desert Tires #2" (the listing HTML carries mailto:deserttires@hotmail.com, matching the lead data).
- **Website status:** Broken: deserttires2.webstarts.com gives 404 "Page not found - WebStarts".

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name (Google: "Desert Tires II"); 12425 Palm Dr, Desert Hot Springs, CA 92240; (760) 288-4292 | Google Maps; Birdeye; YP |
| Google rating 4.3 from 239 reviews | Birdeye Google tally (lead data); Google shows 4.3 |
| Hours Mon–Sat 8 AM–6 PM, Sun 9 AM–4 PM | YP. Google confirms Monday 8–6. Birdeye lists only Mon–Fri 9–6, so the Sunday hours rest on YP alone |
| Brake repair, oil & lube, tires, wheel alignment, wheels | YP categories |
| Tire ordered and in the next day; truck back on the road in 15 minutes | Thomas's Google review on Birdeye |
| Payment: all major credit cards, debit | YP |

Sources: Birdeye https://reviews.birdeye.com/desert-tires-2-149681147892444 · YP https://www.yellowpages.com/desert-hot-springs-ca/mip/desert-tires-2-465260294 · Google Maps https://www.google.com/maps/place/?q=place_id:ChIJnUT5KuUh24AR4Jq8kDlD47E (limited view: name, address, phone, rating, Monday hours)

## Review quotes used (verbatim, first names only)
- Thomas: "Literally top notch service! 10 out of 10 recommend! Came in yesterday at 4 PM and they took off my tire and threw the spare on, They ordered me the exact same tire and it was in the next day and got me right in. I had my truck back on the road in 15 minutes which I really appreciate." (Google review shown on Birdeye (ending trimmed), https://reviews.birdeye.com/desert-tires-2-149681147892444)
- Kujo: "Have not given a review in many years but this place gave me the best tire service anyone can get. … the technician put my spare tire and tools i had used to drive there back in their spots in the wheel well!!! I was extremely shocked at the service and how amazing of a job they did." (Google review shown on Birdeye (reviewer "KujoIsHere"; middle trimmed with …), https://reviews.birdeye.com/desert-tires-2-149681147892444)

## Photos
None. The YellowPages gallery images (Unique Wheels has 8, El Caballo, Sang's and Woodcrest 1 each) sit behind a Cloudflare bot check, and Google Maps only served a limited view without photos, so I could not download any. Birdeye has only reviewer avatars. The page is built from type, SVG icons and CSS shapes, with no stock photos.

## Left out on purpose
- Brands (BF Goodrich, Bridgestone, Michelin, etc.): YP list only.
- Years in business: no source.
- Any link to a "Desert Tires #1": not researched, not mentioned.
- No years, licenses, warranties, certifications, "family-owned", "24/7" or prices beyond what is sourced above.

## Design idea
Retro desert-sunset lane: deep purple to orange gradient sky, a striped 70s sun and mountain line, Syne extra-bold with DM Sans, pill shapes. Under the hero, a 7-day strip of sun-colored tabs for "open 7 days".

Sections: hero (name, trade, town, Google rating and count, tap-to-call), services, why us, reviews, hours and address with directions, request form (preview only), footer. A sticky call/directions bar shows on phones only. The banner reads "Free website preview built for ... by Avyo. Not live yet."

## QA
Playwright at 390x844 and 1280x800 (2026-12-15): no horizontal scroll, no console errors, all 5 tel: links are tel:+17602884292, form shows the "Preview only" message, no "$" anywhere on the page, robots noindex/nofollow present, og:image absolute URL. The automated contrast scan found no text failures. og.jpg is a 1200x630 card rendered in the site's palette.

## Audit 2026-12-15
Removed / changed:
- **"Open 7 days" / Sunday 9–4 / Saturday 8–6** (meta description, hero sentence, weekly strip, "open daily" heading, why-us card, hours card, footer, form day list, og.jpg). Weekend hours conflict: YP Sat 8–6 Sun 9–4; Birdeye Sat and Sun closed (and weekdays 9–6); MapQuest Sat 8–2, Sun closed. Page now shows Mon–Fri 8 AM – 6 PM (YP, MapQuest and Google Monday agree) and "Saturday & Sunday: call ahead". og.jpg patched to drop "· Open 7 days".
- "Customers notice the details..." (one review) softened to "One customer noticed the details...".

Confirmed: name (Google "Desert Tires II"), 12425 Palm Dr, (760) 288-4292; Google 4.3 (limited view), 239 Google reviews (Birdeye); YP categories (claimed YP listing); payment (YP); quotes verbatim (Thomas ending trimmed, Kujo middle trimmed with …).
Website: none. deserttires2.webstarts.com is 404; Google shows "Add website" and "Claim this business".
Unverified lead: a BizQuest ad "Tire Shop (Desert Hot Springs)" for sale exists (page blocked, 403), so it may or may not be this shop.
Email: deserttires@hotmail.com, mailto on https://www.yellowpages.com/desert-hot-springs-ca/mip/desert-tires-2-465260294 ; hotmail.com MX OK.

## Audit 2026-12-15 (counts)
- Google Maps mobile view (Playwright, iPhone 13), searched name + address on 2026-12-15: Google shows 4.3 stars from 226 reviews. Page said 239 (Birdeye tally). Updated every count in index.html (meta description, hero, why-us/reviews text) from 239 to 226; rating 4.3 unchanged. og.jpg re-rendered at 1200x630 with the new count. Note: the facts table above still records the earlier 239 figure; 226 is the current Google count.
