# Mike's Automotive Services (Moreno Valley, CA): preview brief

Slug: `mikes-automotive-services` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/mikes-automotive-services/

Checked 2026-12-19 (batch 13a). Every fact re-checked today on Google Maps (desktop and iPhone 13 profile, ?hl=en, logged out), YellowPages and the other sources named; not copied from the lead file. Google place page: https://www.google.com/maps/place/Mike%27s+Automotive+Services/data=!4m7!3m6!1s0x80dca61fb39bcef5:0x69fa63a4b5b46467!8m2!3d33.93929!4d-117.2466909!16s%2Fg%2F1vnrl9km!19sChIJ9c6bsx-m3IARZ2S0taRj-mk

**Email hook:** I saw Mike's Automotive Services has 202 Google reviews at 4.7 stars, **but no website on your Google listing** (and kerberauto.com, the site on your YellowPages listing, doesn't load).

## Contact for the pitch
- **Email:** espinoza.auto@gmail.com
- **Where listed:** YellowPages https://www.yellowpages.com/moreno-valley-ca/mip/mikes-automotive-service-455525896 (listing "Mikes Automotive Service", "Email Business" mailto, re-read today). YP listing is **unclaimed**.
- **Ties to the shop:** same phone (951) 247-9400 and address (23848 Sunnymead Blvd) as Google. The handle "espinoza.auto" is a surname, not the shop name, and nothing else ties "Espinoza" to the shop (the only name on YP is a 2007 review naming the manager "Mr. Hernandez Miguel"; Google reviews name Mike and his sons Eric and Richard). gmail.com has MX. **Likely WEAK**; auditor decides.
- **Owner:** not confirmed. Reviews describe a family shop ("Mike has been my go to mechanic for years... His sons Eric and Richard have stepped up"), but none says "owner". "Hi Mike" is plausible; "Hi there" is safest.

## Website status
- **None on Google.** Google Maps place page today: no website field ("Add website"). YP lists kerberauto.com: does not resolve today (DNS SERVFAIL, lame delegation). mikesautomotiveservices.com is a live premium Wix site, but rendered today it has only menu items (Home, About, Services, Contact Us, Terms & Conditions, Promotions, Track My Repair), no address or phone, a Contact page with only a form, and its Terms page footer reads "© 2026 Mike's Mechanic Services". Nothing ties it to this shop, so it is not treated as the shop's website, but the auditor should know it exists (it could be the owner's unfinished site).

## Facts used (each with source)
| Fact | Source |
|---|---|
| Mike's Automotive Services, 23848 Sunnymead Boulevard A, Moreno Valley, CA 92553, +1 951-247-9400 | Google Maps place page today; YP same phone/address |
| Google **4.7**, **202** reviews (5★ 174, 4★ 13, 3★ 5, 2★ 0, 1★ 10) | Google Maps mobile + desktop, today |
| Hours Mon–Sat 8 AM–5 PM, Sun closed | Google hours today; YP "Mon - Sat 8:00 am - 5:00 pm" (agree) |
| A/C service & repair | YP categories "Automobile Air Conditioning Equipment-Service & Repair"; Glenda Guillen review |
| Tune-ups | Glenda Guillen review |
| Belts (same visit) | Andrea Castañeda review (fan belt, "get it done on the spot") |
| Cooling systems | Admin L review (air trapped in cooling system) |
| Oil changes | Google review summary snippet "Best place in town for an oil change."; 2012 YP review (oil change) |
| Mike and his sons Eric and Richard | lari dawan, Andrea Castañeda reviews |
| "Great honest service, knows what he can do and not" | DaFonzie99 review |

## Review quotes used (verbatim, Google Maps, first names only)
1. Lari: "Mike has been my go to mechanic for years. I’ve never been disappointed with the service he’s rendered. His honesty and his friendly manner are a breath of fresh air. His sons Eric and Richard have stepped up in recent years offering the same friendly service and honesty." (full review; 5★, 3 weeks ago)
2. Andrea: "Mike, Richard, and Eric were all incredibly personable, professional, and honest. I stopped by just to get a quote on replacing my fan belt, and the price was so reasonable I decided to go ahead and get it done on the spot. Mike quickly ordered the part, and within minutes it arrived." (first three sentences; 5★, 7 months ago)
3. Jesse: "amazing service and good prices, honest work from a family owned business. definitely the best auto shop in moreno valley, maybe even the whole inland empire." (full review; 5★, a month ago)

Google showed only 8 reviews per place to a logged-out browser today (the same 8 under every sort order), so quotes and the negative-review check come from those 8 plus the star histogram.

## Photos
None used. Original SVG: a big rising sun with rays behind indigo hills and a road with a SUNNYMEAD BLVD sign. No stock photos, no people.

## Left out on purpose
- **Email weakness** (see Contact) and the blank Wix site (see Website status).
- YP brands Centerforce, Detroit Diesel, Raybestos and AKA "Mike's Auto Repair": not used.
- "Family owned" and "best auto shop in moreno valley" appear only inside Jesse's verbatim quote; no superlative claims on the page.
- **Prices:** "good prices" (Jesse, DaFonzie99), "price was really good" (Glenda), Admin L's "save me a lot of money": no pricing claims.
- Low ratings: 10 one-star in total; none in the 8 Google shows (all 5★, newest 2 weeks ago).

## Design idea
"Sunnymead sunrise": deep-indigo hero with a faint orange sunburst, a bold rising-sun SVG over hills and a Sunnymead Blvd road sign, Anton uppercase headings and Work Sans body, square corners, orange buttons and an orange why-us band with indigo-framed tiles. Hero badges: Google 4.7 / 202 and "Open Saturdays". Sticky indigo/orange call bar on phones.

## QA
Playwright at 390x844 (isMobile, touch, deviceScaleFactor 1) and 1280x800, 2026-12-19: no horizontal scroll at either size, no console or page errors, all 6 tel: links are `tel:+19512479400`, the request form does not submit anywhere and shows "This is a preview. Call us at (951) 247-9400. ..." on Send (page URL unchanged), `<meta name="robots" content="noindex, nofollow">` present, og:image is the absolute URL https://ryleyreed5-ctrl.github.io/avyo-previews/mikes-automotive-services/og.jpg, no "$" anywhere in the HTML (also asserted by the generator), sticky call bar shows on phones only. Contrast scan of every visible text node: 0 failures (fixed during QA: darker review-star colours, solid fallback colours behind gradient heroes, wrapped brand name on phones). og.jpg = 1440x756 hero screenshot scaled to 1200x630. All 3 quotes re-matched verbatim against today's Google review text by script.


---

# AUDIT: Mike's Automotive Services (mikes-automotive-services)

**Verdict:** PASS-WITH-FIXES

**Google today (2026-12-19):** 4.7 stars, 202 reviews (5★ 174, 4★ 13, 3★ 5, 2★ 0, 1★ 10). Page shows 4.7 / 202 (matches).

**Verified email:** espinoza.auto@gmail.com  
**Source:** https://www.yellowpages.com/moreno-valley-ca/mip/mikes-automotive-service-455525896 (mailto on the page today)  
**Email strength:** weak  
**Why:** A surname-based personal address. Its only tie is an unclaimed YP listing ('Mikes Automotive Service') with the same phone and address. Nothing else links 'Espinoza' to the shop (Google reviews name Mike and his sons Eric and Richard). The same listing's website, kerberauto.com, looks like stale data from elsewhere. gmail.com has MX. Phone pitch is safer.

**Final email hook:** I saw Mike's Automotive Services has 202 Google reviews at 4.7 stars, but no website.

**Greeting name:** none  
**Why:** Reviews describe Mike and his sons Eric and Richard, but no source says Mike owns it.

**Recent 1-2 star reviews:** No. All 8 visible are 5★ (newest 2 weeks ago); 10 one-star in total.

## Business check
Open, independent, Moreno Valley CA. Google: 23848 Sunnymead Boulevard A, Moreno Valley, CA 92553, +1 951-247-9400. Hours Mon-Sat 8 AM-5 PM, Sun closed (page matches).

## Website check
No website on Google. YP lists kerberauto.com: does not resolve (SERVFAIL). mikesautomotiveservices.com is a live Wix site, but it is NOT this shop's. The site's own header frame says 'Mike's AUTOMOTIVE SERVICES ... (832) 356-2340 ... 22955 Tomball Pkwy, Tomball, TX 77377 Suite 21', and its footer says '© 2026 Mike's Mechanic Services'. The domain was registered 2026-04-13 via Wix. It is a different shop in Texas, so 'no website' stays true for the Moreno Valley shop.

## Page claims
Verified: A/C (YP category; Glenda; chip 'ac recharge' 3); tune-ups (Glenda; chip 'tune-up' 2); fan belt done on the spot (Andrea); air trapped in the cooling system (Admin L); oil changes (chip 'oil change' 8); Mike and his sons Eric and Richard (lari); family-owned (Jesse); 'Great honest service, knows what he can do and not' (DaFonzie99, verbatim, end punctuation changed to a comma before 'one reviewer writes'). Quotes lari, Andrea, Jesse match Google word for word. One line overgeneralised (see edits).

## Edits made
Services, Belts: 'Fan belt replacement, often done the same visit.' changed to 'Fan belt replacement, done on the spot for one reviewer.' Only one review (Andrea) supports this; 'often' was not traceable. Not in the hero, so og.jpg was not re-made. QA re-run: all checks pass.

## Method
Checked 2026-12-19 by independent audit (did not rely on BRIEF.md). Google Maps place page loaded via Playwright (iPhone 13 profile + desktop, ?hl=en, logged out): name, phone, address, hours, rating/count, no website field. YellowPages mip page re-opened and mailto read from the HTML. Domains curled / resolved via dns.google. MX checked via dns.google (gmail.com, yahoo.com, aol.com all have MX). Every review quote re-matched by script against today's Google review text (Google shows only 8 reviews to logged-out browsers, same 8 under every sort). Page QA (Playwright 390x844 mobile + 1280x800): noindex,nofollow present; og:image absolute and correct; no dollar sign in HTML; all 6 tel: links equal the Google phone; form has no action, shows the preview message, URL unchanged; no horizontal scroll; no console errors.
