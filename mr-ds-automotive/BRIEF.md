# Mr D's Automotive (Santa Ana, CA): preview brief

Slug: `mr-ds-automotive` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/mr-ds-automotive/

Checked 2026-12-19 (every fact re-checked today, not copied from the lead file).

**Email hook:** "I saw Mr D's Automotive has 100 Google reviews at 4.4 stars, but there's no website on your Google listing, and the website linked from your YellowPages listing only opens a placeholder page with nothing about your shop." (revised by audit 2026-12-19; was: "I saw Mr D's Automotive has 100 Google reviews at 4.4 stars, but the website on your YellowPages listing, mrkoolsautomotive.com, only shows a web host's default page.")

## Contact for the pitch
- **Email:** mrdautorepair@yahoo.com
- **Where listed:** YellowPages https://www.yellowpages.com/santa-ana-ca/mip/mr-ds-automotive-15549576 ("Email Business" mailto, re-read today). YP listing is **unclaimed** ("Claim This Business" shown). The Google profile is also unclaimed ("Claim this business").
- **Ties to the shop:** YP has the same address (3802 Westminster Ave) and same main phone (714) 554-6711 as Google, plus an extra phone (714) 554-9920; AKA "Mister D's Automotive". The handle "mrdautorepair" matches the business name. yahoo.com has MX. Only source is an unclaimed directory.
- **Owner:** not confirmed. Reviews name **Michael** ("Michael and team", Matt Gill; "Michael, the main person operating the company", David Kennedy). No non-review source names an owner. "Hi Michael" is plausible; "Hi there" is safest.

## Website status
- **Broken / placeholder.** Google Maps place page today: no website field ("Add website"). YP's website field is **mrkoolsautomotive.com**: in Chromium today it returns HTTP 403 with "Softaculous Webuzo | Default Website Page" ("you have not uploaded the site content yet"); one curl attempt today got Cloudflare error 522. mrdsautomotive.com is an unrelated used-car blog.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 3802 Westminster Ave, Santa Ana, CA 92703, +1 714-554-6711 | Google Maps place page (desktop, logged out, ?hl=en), today; YP same address/phone |
| Google rating **4.4**, **100** reviews | Google Maps mobile (iPhone 13 profile, ?hl=en) and desktop, today |
| Hours Mon–Fri 8 AM–6 PM, Sat 8 AM–5 PM, Sun closed | Google hours table today; YP agrees exactly |
| Smog checks (incl. a box truck) | Google topic chip "smog check, mentioned in 5 reviews"; Va Zub review |
| Oil changes | Google About tab "Offerings: Oil change" |
| Routine maintenance; engine repair/replacement | Peter Nguyen review ("routine maintenance or more complex jobs—like replacing an engine"); chip "engine, mentioned in 2 reviews"; Adrienne ("keep my 20 year old car going") |
| Transmission work, tune-ups | J acosta review ("from a rebuilt transmission to a tune up", 7 years ago) |
| "Smog check" 5, "Honesty" 5 topics | Google topic chips today |
| Regulars 20+ and 13 years | K B review ("over 20 yrs"), David Kennedy ("13 years") |
| Payment: Visa, Mastercard, Amex, Discover, Diners Club, debit, cash, check | YP (unclaimed) |

## Review quotes used (verbatim, Google Maps, first names only)
1. Matt (Matt Gill, 5★, 8 months ago): full review.
2. David (David Kennedy, 5★, 2 years ago): first three sentences (the rest talks about prices).
3. Va (Va Zub, 5★, a year ago): first two sentences.
All checked against today's Google text. No "$", no "…" cuts. Lead's K B (initials only) and Adrienne ("overcharge") quotes not used.

## Photos
None used. Original inline SVG: a red marquee sign with bulb lights reading "MR D'S / AUTO REPAIR / SMOG · SANTA ANA". No stock photos, no people.

## Left out on purpose
- **Towing** (lead list): no source offers it; K B only says the shop is worth "the drive or tow". Not on the page.
- **Years in business:** YP says "28 Years in Business"; no second source. Not used.
- "Same-day repairs", "rechecks at no extra charge", "transparent invoices" (Peter Nguyen) and Google's AI "Know before you go" notes: not used (one review / promise-type claims).
- YP extra phone (714) 554-9920 and the mrkoolsautomotive.com name: not on the page.
- **Recent 1–2★ reviews:** none among the 8 visible (all 5★).

## Design idea
"Westminster Ave marquee": a navy night-sky hero with a faint bulb-dot grid and a red roadside marquee sign with amber bulbs; Bungee (sign lettering) headings with a red drop shadow, Work Sans body, cards with a navy border and an amber offset shadow, red-topped why-us tiles. "Open Saturdays" badge beside the rating, because reviewers like the Saturday and till-6 hours.

## QA
Playwright, 2026-12-19, at 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1: no console errors, no horizontal scroll (layout viewport checked too, after fixing a header brand-name overflow found in QA), all 6 tel: links are `tel:+17145546711`, form shows "This is a preview. Call us at (714) 554-6711." without navigating, robots "noindex, nofollow", og:image is the absolute URL https://ryleyreed5-ctrl.github.io/avyo-previews/mr-ds-automotive/og.jpg, no "$" anywhere in the HTML, call bar on phones only. Contrast scan of all visible text: no failures. og.jpg is a 1440x756 hero screenshot scaled to 1200x630.


---

# Audit: mr-ds-automotive (2026-12-19)

Independent check against primary sources (Google Maps place page, mobile iPhone 13 profile and desktop, ?hl=en, logged out; YellowPages mip page; curl/Chromium on every listed and name-guess domain; MapQuest; web search). BRIEF.md was not trusted.

- **Verdict:** PASS-WITH-FIXES
- **Google rating today:** 4.4 stars, 100 reviews (unchanged; mobile iPhone place page ?hl=en and desktop). Name, phone and address on Google match the page. Business shows regular hours (not closed), independent, in California.
- **Verified email and source:** mrdautorepair@yahoo.com, on the YellowPages listing https://www.yellowpages.com/santa-ana-ca/mip/mr-ds-automotive-15549576 ("Email Business" mailto, re-read today). Listing is UNCLAIMED; same address and main phone as Google (plus extra phone 714-554-9920). yahoo.com MX OK. No other web source for the address (web search: no hits).
- **Email strength:** strong (with a caveat). The handle "mrdautorepair" is the shop's own name, not a personal name, and the listing matches Google's address and phone. Caveat: the only source is an unclaimed directory listing, and the same listing carries a website under a different name (mrkoolsautomotive.com), so the listing data is not fully clean. If it bounces, phone.
- **Final email hook line:** "I saw Mr D's Automotive has 100 Google reviews at 4.4 stars, but there's no website on your Google listing, and the website linked from your YellowPages listing only opens a placeholder page with nothing about your shop."
- **Greeting name:** none. Reviews name Michael ("Michael and team", Matt, 8 months ago; "Michael, the main person operating the company", David, 2 years ago) but none calls him the owner, and the iATN directory lists a different person (Qui Doan) as owner/technician. Use "Hi there".
- **Recent 1-2 star reviews:** no. All 8 reviews Google shows logged out are 5 stars (newest: 6 months ago). Note: logged-out Google Maps shows only a fixed set of 8 reviews; the Newest/Lowest sorts do not change it, so older-but-unseen negatives cannot be ruled out.

## Website check
Google: no website ("Add website"). YP website field: mrkoolsautomotive.com -> HTTP 403 "Softaculous Webuzo | Default Website Page" ("you have not uploaded the site content yet") in both curl and Chromium, http/https/www (it does not error; it shows the host placeholder). MapQuest also links mrkoolsautomotive.com. mrdsautomotive.com = unrelated used-car blog; mrdautomotive.com = Squarespace "Coming Soon / under construction" page, no shop content, owner unknown; mrdautorepair.com, misterdsautomotive.com do not resolve. No working site.

## Claims on the page
All visible claims traced: smog checks incl. box truck (topic chip "smog check" 5; Va review); oil change (Google About "Offerings: Oil change"); routine maintenance + engine replacement (Peter review, full text); transmission + tune-up (J acosta review); 20+ yrs and 13 yrs regulars (K B, David); "Honesty" chip 5; hours match Google table (M-F 8-6, Sat 8-5, Sun closed); payments match YP. Quotes from Matt, David (first 3 sentences), Va (first 2 sentences) match Google word for word.

## Page rules
Page rules (Playwright, 390x844 iPhone 13 + 1280x800, today): robots "noindex, nofollow"; og:image is the absolute https://ryleyreed5-ctrl.github.io/avyo-previews/mr-ds-automotive/og.jpg; no "$" anywhere in the HTML; all 6 tel: links = tel:+17145546711 (Google's phone); form has no action, does not navigate, shows the "This is a preview. Call us at ..." message; scrollWidth = viewport at 390 and 1280 (no horizontal scroll); no console errors, page errors or failed requests.

## Edits made
- Hero subline: "open till 6 on weekdays and on Saturdays" -> "open till 6 on weekdays and 8 to 5 on Saturdays". The old wording could be read as open till 6 on Saturdays (Google: Sat closes 5 PM).
- og.jpg re-made (1440x756 hero screenshot scaled to 1200x630) because the hero text changed.
- BRIEF.md email hook rewritten: dropped the jargon "web host's default page" and the odd domain name (mrkools...), which an owner may not recognize; now plain words and still literally true.
