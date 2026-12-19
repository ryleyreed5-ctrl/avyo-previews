# Mission Village Auto Care (San Diego, CA): preview brief

Slug: `mission-village-auto-care` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/mission-village-auto-care/

Checked 2026-12-19 (batch 11a). Every fact below was re-checked today, not copied from the lead file.

**Email hook:** "I saw Mission Village Auto Care has 119 Google reviews at 4.7 stars, **but the website linked on your Google listing, missionvillageautocare.com, doesn't load right now.**"

## Contact for the pitch
- **Email:** esmonton@yahoo.com
- **Where it is listed:** YellowPages https://www.yellowpages.com/san-diego-ca/mip/mission-village-auto-care-455003397 ("Email Business" mailto, re-read today with Playwright). The YP listing is **unclaimed** ("Claim This Business" shown). yahoo.com has MX.
- **Ties to the shop:** The YP listing has the same name, address (6008 Mission Gorge Rd) and main phone (619) 280-2354 as Google, plus fax (619) 280-8962 and an extra line (619) 202-5163. The address looks personal, but the surname matches: a NAICS-based directory lists **MONTON INC**, "Specialized Automotive Repair", at **6008 Mission Gorge Rd, San Diego, CA 92120** (S corporation, about 6 employees). I saw this only in search-result snippets for https://naicslist.com/company-profile/monton-inc-san-diego-ca-92120; the page itself returned a Cloudflare 403 to both the browser and the fetcher. Reviewers name **Eric** (Heather: "Eric, Marvin, and the entire team"; Hal: "Thanks, Eric!"), so "E. S. Monton" = Eric is plausible but **not confirmed**. Tie: moderate (surname + corporation at the same address, from a directory only). The auditor decides.
- **Owner:** not confirmed by any public source. Reviews mention "the owner" without a name. Use "Hi there" (or "Hi Eric" only if you accept the inference above).

## Website status
- **Broken today.** The Google Maps place page (desktop, logged out, ?hl=en, read today) has **no website field** ("Add website" shown), but it has a **"Services" link to https://www.missionvillageautocare.com/San%20Diego-auto-service-repair.html** and a **"Book online"** button (AutoOps scheduler). YP also lists http://www.missionvillageautocare.com.
- missionvillageautocare.com is registered (Verisign RDAP: created 2012-03-16, expires 2027-03-16, nameservers DNS.TRANSCENDS.NET / DNS2.TRANSCENDS.NET). Today both Google DNS and Cloudflare DNS return **SERVFAIL**: the nameserver 177.7.61.187 answers REFUSED (lame delegation). A browser request gets "connect unreachable". Re-checked at 17:56 UTC, still failing.
- The site **was working recently**: the Wayback availability API shows a status-200 capture on **2026-08-13**. So this may be a recent or temporary DNS failure. **Re-check right before sending**; if it loads again, the hook must change.
- The old domain missionvillageauto.com (linked from the RepairShopWebsites portfolio page) has **expired** and shows a parked "This domain has expired" lander.
- Booking page https://schedule.autoops.com/d8e9bc2bf2d04c6cbb1e9aa67d055c15 loads (shop name, "6008 Mission Gorge Road, # A", hours Mon–Fri 8–5). It is a booking widget, not a website.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 6008 Mission Gorge Rd Suite B, San Diego, CA 92120, +1 619-280-2354 | Google Maps place page (desktop, logged out, ?hl=en), 2026-12-19; YP same name, phone and street address |
| Google rating **4.7**, **119** reviews | Google Maps mobile (Playwright iPhone 13 profile, ?hl=en) and desktop, 2026-12-19 |
| Hours Mon–Fri 7:30 AM–5:30 PM, Sat–Sun closed | Google hours table today; YP "Mon - Fri 7:30 am - 5:30 pm" agrees. Google flags Dec 24/25 "Hours might differ", so the page says "Holiday hours may differ, please call to confirm" |
| "Since 1997" (hero badge and why-us card) | RepairShopWebsites portfolio page https://www.repairshopwebsites.com/mission-village-auto-care-serving-san-diego-since-1997/ ("has provided expert auto repair services to the San Diego, CA area since 1997"); YP "29 Years in Business" (2026 − 29 = 1997). Two sources agree |
| Asian, American, German and European makes | Same RepairShopWebsites page ("all makes and models of Asian, American, German, and European import vehicles"); SureCritic category "European Auto Repair" |
| SureCritic **4.9** average from **1,619** reviews | https://www.surecritic.com/reviews/mission-village-auto-care (read today) |
| Diagnostics | YP category "Automobile Diagnostic Service"; Google topic "diagnostics" (5); Melinda review ("were able to diagnose the issue"); "walk you through your options" from Heather's review |
| Oil changes & maintenance | YP "Auto Oil & Lube"; Google About "Offerings: Oil change"; Hal Writer review (oil change) |
| Vehicle inspections and thorough checks | Google topics "vehicle inspection" (6), "thorough checks" (2) |
| Suspension, ball joints, alignments | Review by "Eritrea" (6 months ago): "suspension work, ball joints, and an alignment" |
| Alternator repair, engine installation, engine rebuilding | YP categories "Alternators & Generators-Automotive Repairing", "Auto Engines Installation & Exchange", "Engine Rebuilding & Exchange" |
| Eric and Marvin named by reviewers | Heather Lampron and Hal Writer reviews; SureCritic shows "Marvin" in 115 reviews |
| Appointments recommended; book online | Google About tab ("Planning: Appointments recommended"); Google "Book online" button (AutoOps). The page links "Book online" to the AutoOps URL without Google's tracking token |
| Visa, Mastercard, Amex, Discover, debit, cash | YP payment methods (also check, Diners); Google About: credit cards, debit cards, NFC |

## Review quotes used (verbatim, Google Maps, first names only)
1. Heather: "I have been a customer of Mission Village Auto Care for many years, and I can't say enough good things about Eric, Marvin, and the entire team. They are genuinely kind, caring, and respectful to every customer." (first two sentences; edited 2 weeks ago)
2. Melinda: "I’m very happy with the service I received. My car broke down 20 miles from home and I stumbled into this shop. The service was amazing, even though they were obviously very busy they quickly looked at my car and were able to diagnose the issue." (first three sentences; a month ago. The next sentence mentions an expensive repair, so the quote stops before it)
3. Craig: "Very honest and professional I've been going to Mission Village Auto Care for years. They have always been professional, honest, and do fantastic work. They're so good I referred my Mom to them." (first three sentences; 3 months ago)

## Photos
None used. Google shows 20 photos (customer and owner uploads). The page uses original inline SVG art: a Mission-style adobe bell tower and arcade with a "MISSION GORGE RD" frieze, and a scalloped arch edge under the hero. No stock photos, no people.

## Left out on purpose
- **Suite letter disagreement:** Google says Suite B; SureCritic and the AutoOps booking page say Suite A / # A. The page uses Google's "Suite B".
- **Hours disagreement:** AutoOps booking page shows Mon–Fri 8 AM–5 PM; Google and YP say 7:30–5:30. Page uses Google's, with "please call to confirm".
- **A/C repair:** the only review source is a 1-star review (Nicoletta Twardy), so not listed as a service.
- **Pricing topics** ("fair pricing" 7, "no upselling" 2) and Google's AI summary lines about pricing: left out (no price promises).
- **Recent negative reviews (visible today):** Missael Rodriguez, **1 star, 2 months ago** (RAV4 misfire not fixed, says owner and managers made fun of him, mechanics used the car for lunch); Nicoletta Twardy, **1 star, 5 months ago** (A/C repair disappointing, though she likes the owner and staff). The lead file flagged 2 of 8 sampled reviews as 1–2 stars; same today. Note: logged-out Maps shows only 8 reviews and no sort, so there may be other recent low reviews.
- MONTON INC / owner name: not on the page.
- Neighborhood "Grantville" (YP): not used.

## Design idea
"Mission arches": deep teal sky, adobe cream and terracotta, a bronze bell, an SVG Mission-style bell tower and arcade (a nod to the Mission Gorge / Mission San Diego setting). Service cards are arch-topped. Alegreya SC small caps for headings, Alegreya Sans for body. Scalloped arch border under the hero. Sticky teal/terracotta call bar on phones. Hero badges: Google 4.7 / 119 and "Since 1997".

## QA
Playwright 2026-12-19 at 390x844 (isMobile, touch, deviceScaleFactor 1) and 1280x800: no console errors, no horizontal scroll (scrollWidth 390 / 1280), all 6 tel: links are `tel:+16192802354`, no "$" in the HTML, robots "noindex, nofollow", og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/mission-village-auto-care/og.jpg), form submit shows "This is a preview. Call us at (619) 280-2354 ..." and the URL does not change, call bar shows on phones only. Contrast scan of all visible text: no failures (bronze stars darkened to pass). Fixed during QA: SVG frieze text overflowing the art; double-escaped "&amp;" in service titles. og.jpg is a 1200x630 hero screenshot (1440x756 viewport scaled).

---

# AUDIT: Mission Village Auto Care (San Diego)
Audited 2026-12-19 by an independent auditor. Checked against primary sources, not BRIEF.md.

**Verdict: PASS-WITH-FIXES** (one quote edit). Re-check the website right before sending: if missionvillageautocare.com loads again, do not send this pitch.

## Google (today)
- 4.7 stars, 119 reviews. Mobile place page (iPhone 13 profile, ?hl=en) and desktop show the same numbers.
- Name, address and phone match the page: 6008 Mission Gorge Rd Suite B, San Diego, CA 92120; +1 619-280-2354. Open, with current hours (Mon–Fri 7:30–5:30, Sat–Sun closed). Independent shop, in California.
- Google has no "Website" field ("Add website"). It does have a **"Services" link to https://www.missionvillageautocare.com/San%20Diego-auto-service-repair.html** and a "Book online" button (AutoOps).

## Website check
- missionvillageautocare.com and www.: **does not load today.** Google DNS and Cloudflare DNS both return SERVFAIL (the domain's nameserver refuses to answer). Chromium: ERR_NAME_NOT_RESOLVED / tunnel connection failed. curl: no connection.
- Domain is still registered (Verisign RDAP: created 2012, expires 2027-03-16, nameservers DNS.TRANSCENDS.NET). The Wayback availability API shows a status-200 capture on 2026-08-13, so the site worked four months ago. This looks like a hosting/DNS outage that could be fixed at any time. That is why the re-check before sending matters.
- missionvillageauto.com: expired, parked "This domain has expired" page. Not a working site.
- SureCritic links only to missionvillageautocare.com. No other domain for this shop found (web search, SureCritic, AutoOps). The AutoOps booking page loads, but it is a booking form, not a website.

## Email
- **esmonton@yahoo.com**, found today on the YellowPages listing https://www.yellowpages.com/san-diego-ca/mip/mission-village-auto-care-455003397 ("Email Business" mailto). Same name, phone (619) 280-2354 and street address as Google. The listing is unclaimed. yahoo.com MX: OK.
- **Strength: strong (moderate).** Beyond the unclaimed listing, the surname matches **MONTON INC**, listed as "Specialized Automotive Repair" (NAICS 811114) at 6008 Mission Gorge Rd, San Diego 92120 (naicslist.com profile, seen in search results; the page itself blocks bots with a 403). So the email's surname matches the company name of an auto repair corporation at this exact address. No source shows the email anywhere else, and no source names the person.
- **Greeting: none** ("Hi there"). No public source names the current owner. Reviewers name Eric and Marvin, and owner replies are unsigned. "Eric = E. S. Monton" is a guess, not a fact.

## "Since 1997"
Sourced: RepairShopWebsites portfolio page https://www.repairshopwebsites.com/mission-village-auto-care-serving-san-diego-since-1997/ ("has provided expert auto repair services to the San Diego, CA area since 1997"), re-read today, plus YP "29 Years in Business" (2026 − 29 = 1997). OK.

## Claims on the page (all checked)
- Diagnostics: Google topic "diagnostics" (5), YP category "Automobile Diagnostic Service", Melinda and Heather reviews. OK.
- Oil changes: Google About "Oil change", YP "Auto Oil & Lube", Hal review. OK.
- Vehicle inspections / thorough checks: Google topics "vehicle inspection" (6) and "thorough checks" (2), seen today. OK.
- Suspension, ball joints, alignment: Eritrea review. OK.
- Alternators, engine installation, rebuilding: YP categories. OK.
- Asian, American, German, European: RepairShopWebsites page. OK.
- SureCritic 4.9 from 1,619 reviews: surecritic.com today. OK.
- Eric and Marvin named: Heather and Hal reviews. OK.
- Appointments recommended, book online: Google About "Appointments recommended" and the "Book online" button. The AutoOps link loads. OK.
- Payment (Visa, MC, Amex, Discover, debit, cash): YP. OK.
- Hours: Google. Holiday note OK (Google flags Dec 24/25).
- Quotes: Heather (first 2 sentences) and Melinda (first 3 sentences) match Google word for word.
- Page rules: noindex,nofollow; og:image absolute; no "$"; all 6 tel: links are +16192802354; form shows a preview message and does not navigate; no horizontal scroll at 390px (scrollWidth 390); no console errors.

## Edits made
1. Craig's quote: removed the leading "Very honest and professional". On Google that is a separate title line with no period, so joining it to the next sentence made a run-on that looked like a typo. The quote now starts at the sentence boundary: "I've been going to Mission Village Auto Care for years. They have always been professional, honest, and do fantastic work. They're so good I referred my Mom to them." Not in the hero, so og.jpg is unchanged.

## Recent 1–2★ reviews
**Yes.** Missael Rodriguez, 1★, 2 months ago (RAV4 misfire not fixed; says the owner and managers made fun of him; mechanics used his car to get lunch). Nicoletta Twardy, 1★, 5 months ago (A/C repair disappointing, though she likes the owner and staff). Logged-out Maps shows only 8 reviews, so there may be more.

## Final email hook
"I saw Mission Village Auto Care has 119 Google reviews at 4.7 stars, **but the website linked from your Google listing, missionvillageautocare.com, doesn't load right now.**"
(True today: Google's "Services" link points to that domain and it does not load. Re-check before sending.)
