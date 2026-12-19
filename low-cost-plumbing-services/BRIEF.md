# Low Cost Plumbing Services (Fresno, CA): preview brief

Slug: `low-cost-plumbing-services` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/low-cost-plumbing-services/

Checked 2026-12-19.

**Email hook:** I saw Low Cost Plumbing Services has 838 Google reviews at 4.9 stars, but no website on Google, and the site on your YellowPages listing, lowcostplumbingservices.com, now just shows a for-sale page. _(audited 2026-12-19, see AUDIT.md)_

## Contact for the pitch
- **Email:** lowcostplumber559@gmail.com
- **Where listed:** YellowPages https://www.yellowpages.com/nationwide/mip/low-cost-plumbing-service-480808261 ("Email Business" mailto, re-checked today with curl and Playwright). The YP listing ("Low Cost Plumbing Service") is **claimed** (`mip_claimed` in the page data; "Claimed" badge) and shows the same phone, (559) 981-5008.
- **Tie to this shop:** handle "lowcostplumber559" = business name + Fresno area code 559, on a claimed listing with the Google phone. gmail.com has MX. No other source for the address found.
- **Owner:** not confirmed. "Jesse" is named in many reviews as the technician who did the work ("Jesse and his team", "Jesse and Orlando"); Stephan and Orlando are also named. No source says who owns the company, so no owner name is used. Safe greeting: "Hi there" / "Hi Low Cost Plumbing team".

## Website status
- **Google Maps (today, logged out, desktop and iPhone):** no website field ("Add website"). The listing has a **"Book online"** button that opens a Housecall Pro booking page (book.housecallpro.com/book/Low-Cost-Plumbing-Services/e8876b62...; asks for a ZIP code). That is a booking widget, not a website. The page links to it.
- **YP "Primary Website":** http://www.lowcostplumbingservices.com → JS redirect to /lander → https://forsale.godaddy.com/forsale/www.lowcostplumbingservices.com (GoDaddy domain-for-sale page; Wayback had a capture on 2025-10-09, so it lapsed within the last year or so).
- **lowcostplumbing559.com** (named in the lead file as a second YP site): not on today's YP page. It resolves but returns Netlify "Site not found" (HTTP 404). Wayback capture 2024-08-15. Not used in the hook.
- lowcostplumbingfresno.com: NXDOMAIN.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 2793 N Sunnyside Ave Ste 104, Fresno, CA 93727; +1 559-981-5008; category Plumber | Google Maps place page (cid 0x208799921c5cc734), today |
| **4.9 stars, 838 reviews** | Google Maps mobile (iPhone 13 profile, hl=en) and desktop, today. Histogram 5★ 793, 4★ 22, 3★ 4, 2★ 6, 1★ 13 |
| Hours Mon–Thu 7 AM–5 PM, Sat–Sun closed; Friday "call to confirm" | Google hours table (this week shows Thu Dec 24 "7 AM–5 PM, hours might differ" and **Fri Dec 25 "Closed, Holiday hours"**, so regular Friday hours are not visible) |
| Book online link | Google "Book online" button → Housecall Pro page |
| Cash, check, all major credit cards | YP (claimed). Google: "Credit cards" |
| Water heater replacement and old water heater removal | Google topic chips "water heater replacement" (18), "old water heater removal" (2) |
| Toilet installs and repairs | Joanne Silveira (new toilet + fixed another), Rob Belter (toilet repair per owner reply) |
| Faucets, shower valves, cartridge replacement | katie p (faucets, shower drain, shower valves); James Ferstl (cartridge replacement) |
| Drain work (shower drain) | katie p |
| Water filtration system installation | Jenna Seaton |
| Main water line repair | Google topic chip "main water line repair" (2) |
| Why-us: "polite staff" 38, "clear explanations" 15 | Google review topic chips (stated as topics, not as "most mentioned") |

## Review quotes used (verbatim, Google Maps, first names only)
1. Joanne: "Jesse and Orlando installed a new toilet and also fixed another one. They were very professional, courteous and did it all this afternoon! They even wore shoe covers!" (first four sentences; 2 weeks ago, 5★)
2. Byron: "They were very friendly, skilled and fast. The price was definitely on the low end of what had been predicted by my insurance company. I'd call them again for sure." (full review; edited 6 months ago, 5★)
3. Jenna: "We cannot thank Jesse and his team enough for coming out and helping us install our water filtration system! From the very beginning, they were so genuine, friendly, and professional." (first two sentences; a month ago, 5★)
No quote contains "$". (The lead's Brett quote was skipped for the typo "along the was"; James Ferstl's has a dollar amount.)

## Photos
None. Original inline SVG: copper pipe run with valve, water drops and a water heater on a navy blueprint grid. No stock photos, no people.

## Left out on purpose
- **YP hours "Open 24 Hours" and "Emergency Hours: Open 24 Hours"** (claimed YP listing) disagree with Google. Google's hours used, labeled "call to confirm"; no 24/7 or emergency claims.
- **"13 Years in Business"** (YP badge) and the YP slogan "ADVICE IS ALWAYS FREE": not used (directory-only, no second source).
- YP description "No job to small. We offer affordable rates..." and the business name's "low cost": no price promises on the page. Google chip "affordability" (17) not used.
- "Online estimates" (Google attribute) and "text updates" chip (4): not used.
- "Handyman Services" (YP category) and "drain & sewer cleaning" (lead file): no review or listing support for sewer cleaning found; not listed.
- MapQuest has an older "Low Cost Plumbing Services" record at 5869 E Brown Ave, Fresno (page blocked by Cloudflare today). Not used; Google's Sunnyside Ave address is on the page.
- **Negative signals:** histogram has 13 one-star and 6 two-star reviews; a Google review-summary line reads "Quality work, but deducting the rest for the price gouging exorbitant rip-off!" No 1–2★ review is among the 8 reviews logged-out Maps shows (no sort available), so recent low reviews may exist.

## Design idea
"Copper on blueprint": navy blueprint-grid hero with a copper pipe illustration and a white water heater, copper call buttons, a copper rule under the header and hero. Sora headings, Source Sans 3 body. Service cards topped with copper; form asks for address/cross streets and the plumbing problem instead of a vehicle. Second hero button and phone call-bar button go to the existing Housecall Pro "Book online" page.

## QA
Playwright 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1, 2026-12-19: no console errors, no horizontal scroll (scrollWidth = clientWidth at 390), 6 tel: links all `tel:+15599815008`, no "$" anywhere in the HTML, `noindex, nofollow` present, og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/low-cost-plumbing-services/og.jpg), form submit shows "This is a preview. Call us at (559) 981-5008..." and the URL does not change, call bar shows on phones only. Contrast scan: all text ≥ 4.5:1 (fixed: copper button darkened from 4.43:1). Quotes checked verbatim against today's Google review text. og.jpg = 1200x630 (1440x756 hero screenshot scaled).


---

# Audit: low-cost-plumbing-services

Independent audit, 2026-12-19. Sources checked directly (Google Maps place page mobile + desktop, YellowPages mip page, curl + headless Chromium on every listed/guessed site, dns.google MX), not the builder's notes.

- **Verdict:** PASS
- **Google today:** 4.9 stars, 838 reviews (mobile iPhone place page ?hl=en, 2026-12-19; unchanged). Histogram 793/22/4/6/13.
- **Business:** Open (regular hours shown, holiday hours for Dec 24/25). Google: Low Cost Plumbing Services, 2793 N Sunnyside Ave Ste 104, Fresno, CA 93727, +1 559-981-5008. Independent local plumber.
- **Website check:** Google: no website ("Add website"); only a Housecall Pro "Book online" booking link (same URL the page uses), not a website. YP lists www.lowcostplumbingservices.com -> redirects to forsale.godaddy.com (for-sale page). lowcostplumbing559.com -> Netlify "Site not found" 404. lowcostplumbingservice.com does not resolve. MapQuest search returned no listing.
- **Verified email and source:** lowcostplumber559@gmail.com - YellowPages mip https://www.yellowpages.com/nationwide/mip/low-cost-plumbing-service-480808261 ("Email Business" mailto; listing is CLAIMED; same phone (559) 981-5008). gmail.com MX OK.
- **Email strength:** strong (claimed YP listing, handle matches name + area code)
- **Final email hook line:** but no website on Google, and the site on your YellowPages listing, lowcostplumbingservices.com, now just shows a for-sale page.
- **Greeting name:** none (Jesse is named in reviews as the tech who did the work; no source says owner).
- **Recent 1-2 star reviews:** Unknown recency (logged-out Google only shows 8 reviews; all 5 stars). 13 one-star and 6 two-star in total. Google's review summary shows a negative snippet: "Quality work, but deducting the rest for the price gouging exorbitant rip-off!"

## Claims check
All checked: services (water heaters/old heater removal, main water line = Google topics; toilets = Joanne; faucets, shower drain/valves = katie p; filtration = Jenna); topics polite staff 38, clear explanations 15; Book online link = Google's Housecall Pro link; cash/check/major cards = YP; hours Mon-Thu 7-5 + Friday call to confirm + Christmas closure = Google. 3 quotes (Joanne, Byron, Jenna) match Google word for word (sentence trims).

## Page rules
Page rules (Playwright, 390x844 iPhone 13 profile): noindex,nofollow present; og:image absolute https://ryleyreed5-ctrl.github.io/avyo-previews/low-cost-plumbing-services/og.jpg (1200x630); no "$" in HTML; all 6 tel: links = Google phone tel:+15599815008; form has no action, preventDefault, shows the "This is a preview. Call us at ..." message without navigating; scrollWidth 390 = clientWidth (no horizontal scroll); no console errors or failed requests.

## Edits made
None.
