# Proshop Automotive Inc (Colton, CA): preview brief

Slug: `proshop-automotive` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/proshop-automotive/

Checked 2026-12-19 (batch 9b; every fact below re-checked today, not copied from the lead file).

## Contact for the pitch
- **Email:** proshopautomotive@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/colton-ca/mip/proshop-automotive-480753881 ("Email Business" mailto, re-checked today). YP listing is **claimed**, same address and phone; its owner-written description names Esteban. gmail.com has MX.
- **Plausibly the shop's:** yes (address = shop name, claimed listing). Not WEAK.
- **Owner:** **Esteban** (Esteban Gonzalez, "Proshop Automotive President", IE Community News, May 3, 2021: https://iecn.com/?p=36192; YP description: "Esteban opened Proshop..."). A Google review (Carmen Marion) also mentions "the owner". "Hi Esteban" is safe.

## Website status
- **Dead website link on Google.** Google Maps shows "Add website", but its **Services** link points to **proshopautomotive.net**, which today redirects to `https://www.hugedomains.com/domain_profile.cfm?d=proshopautomotive.net`, a domain-for-sale page (curl -L, final URL; HugeDomains answers bots with a 403 check page). The 2021 IECN article gave proshopautomotive.net as the shop's site, so the domain lapsed. proshopautomotive.com shows an "Expired Registration Recovery Policy" page. proshopauto.com is an unrelated web store.
- Email hook: **"The services link on your Google listing, proshopautomotive.net, now goes to a domain-for-sale page."**

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name "Proshop Automotive Inc", 1441 N La Cadena Dr, Colton, CA 92324, +1 909-777-9000 | Google Maps place page, read 2026-12-19 on desktop (Playwright, logged out, ?hl=en) and on the mobile page (iPhone 13 profile, ?hl=en); YP and IECN same address and phone |
| Google rating **4.6**, **132** reviews | Google Maps, desktop and mobile (iPhone profile, ?hl=en), 2026-12-19 |
| Hours Mon–Fri 8 AM–5 PM, Sat–Sun closed | Google Maps hours table (Thu Dec 24 shows "Closed, holiday hours"); YP Mon–Fri 8–5 agrees |
| Appointments recommended; wheelchair-accessible entrance, parking and restroom | Google About |
| Maintenance & oil changes | Google topic "oil change" (7); DjJoey Pina review (regular maintenance) |
| Brakes & rotors, inspection first | Yovanna Rubio review |
| Alternator in about 4 hours | Carmen Marion review |
| Trucks (incl. fuel supply issue) | Google topic "truck repair" (2); Jason Staggs, marco martinez reviews |
| Pictures and recommendations shared | marco martinez ("Their system keeps you up to date with pictures and recommendations"); Yovanna Rubio ("sent pictures to my phone") |
| "Thorough mechanic" 2, "attention to detail" 3, "courteous staff" 8, "clean waiting area" 2 | Google review topic chips |
| Cash, checks | YP payment (claimed listing) |
| Credit cards, debit cards, NFC mobile pay | Google About > Payments |

## Review quotes used (verbatim, Google Maps, first names only)
1. Christina: "Have brought my car here several times now and they are always professional,  communicate well and get my car out in a timely manner. They are up front with cost and reasonable. I trust them and will keep coming back!" (full review; 5★, a year ago)
2. Carmen: "The owner was very nice and informative..Fixed my car in 4hours and had me on my way..And the price was reasonable for an alternator..I would use them again" (full review, original punctuation, trailing emoji dropped; 5★, 9 months ago)
3. Yovanna: "They showed me the issues, sent pictures to my phone, and explained what they recommended I do. Very thankful to have found this place." (two whole sentences from Yovanna Rubio's review; 5★, 4 years ago)

## Photos
None used (36 Google photos, app only; YP gallery has 5). Original SVG: the Colton Crossing (two railroad lines crossing in a diamond) with a crossbuck and signal light, a nod to Colton's railroad history.

## Left out on purpose
- **Years:** YP description says Proshop opened July 11, 2013; IECN says the location has been "a local Colton automotive favorite since the early 1970s" (as Colton Auto Parts, bought by the family in 2005). They tell different stories, so no years on the page.
- **ASE-certified** (MapQuest-quoted self-description) and **"taking classes with industry professionals"** (YP): not verified by a certifying source. Not used.
- **AAA discount** (AAA listing) and AAA weekday hours 8–6: discount is a price; hours disagree with Google/YP. Not used.
- **Proshop Automotive app** (IECN 2021): may no longer exist; page only says reviewers got pictures and recommendations.
- **"Automobile Machine Shop", exhaust/muffler, electrical** (lead list / YP category): no review support found today. Not used.
- **DjJoey Pina quote** (lead): reviewer's first name unclear ("DjJoey"); swapped for Yovanna.
- **Pro Shop Collision** is a separate business listed at the same address with another phone; not mentioned.
- **Negative reviews:** 1 of 8 visible is 1★ (Alfred Mendoza, timing chain).
- No prices, warranties, certifications.

## Design idea
"Colton Crossing": navy hero over a rail-and-tie strip, an SVG diamond rail crossing with crossbuck and signal light, signal-red call button, Teko condensed headings (railroad-sign lettering) with Barlow body, navy-edged service cards and red-topped why-us tiles on a warm ballast-grey page.

## QA
Playwright at 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1 (2026-12-19): no console errors, no horizontal scroll (scrollWidth 390/1280), all 6 tel: links are `tel:+19097779000`, form submit is blocked (URL unchanged) and shows "This is a preview. Call us at (909) 777-9000.", robots `noindex,nofollow`, og:image absolute (`https://ryleyreed5-ctrl.github.io/avyo-previews/proshop-automotive/og.jpg`), no "$" in the HTML, call bar shown on phones only. Contrast: the DOM scan passes everywhere outside the hero; hero text sits on a gradient, so it was re-checked pixel by pixel (text hidden, worst background pixel vs text colour) at both widths: all pass 4.5:1 (3:1 for large text). Fixed during QA: removed the section padding that doubled the hero's top space, raised the hero sub-line to 13.8px on phones. og.jpg is a 1200x630 hero screenshot (1680x882 viewport, scaled).

---

# AUDIT: Proshop Automotive Inc (audited 2026-12-19)

**Verdict:** PASS-WITH-FIXES

**Google today:** 4.6 stars, 132 reviews. Name, 1441 N La Cadena Dr, Colton, CA 92324 and +1 909-777-9000 match on mobile and desktop. Hours Mon to Fri 8 to 5, weekends closed, and YP agrees.

**Website check:** Google shows "Add website". Its **"Services: proshopautomotive.net"** link is still on the listing today. `curl -I http://proshopautomotive.net` returns a 302 to https://www.hugedomains.com/domain_profile.cfm?d=proshopautomotive.net, a domain-for-sale page (HugeDomains shows bots a Cloudflare check). The 2021 IECN article gave proshopautomotive.net as the shop's site. proshopautomotive.com shows "Expired Registration Recovery Policy", proshopauto.com is an unrelated web store, and proshopautomotiveinc.com is NXDOMAIN. No working website.

**Verified email:** proshopautomotive@gmail.com. It is the "Email Business" mailto on YP https://www.yellowpages.com/colton-ca/mip/proshop-automotive-480753881 (**claimed**; same address and phone). gmail.com has MX.
**Email strength:** strong. The address is the business name, and the listing is claimed.

**Final email hook:** "but the link on your Google listing, proshopautomotive.net, now goes to a page selling that web address instead of your shop."

**Greeting name:** none. Esteban Gonzalez is named "Proshop Automotive President" in IECN (May 3, 2021), and the claimed YP description says "Esteban opened Proshop". The newest source is 5+ years old, so he is not proven to be the CURRENT owner. "Hi Esteban" is likely right but unconfirmed.

## Checks
- All 3 quotes match visible Google reviews word for word: Christina (full), Carmen (full, emoji dropped), Yovanna (two whole sentences). First names only.
- Topics match today: oil change 7, courteous staff 8, clean waiting area 2, thorough mechanic 2, attention to detail 3, truck repair 2. Google About lists Appointments recommended, wheelchair-accessible entrance, parking lot and restroom, and credit/debit/NFC. YP (claimed) lists cash and check.
- Pictures and recommendations: marco martinez and Yovanna Rubio reviews. Alternator in 4 hours: Carmen. Fuel supply issue: Jason Staggs.
- Page rules all pass.

## Edits made (index.html)
1. "Courteous staff: Google's most-mentioned staff topic" changed to "A topic in 8 of the shop's Google reviews". "Most" cannot be proven, because 6 topics are hidden.
2. Brakes card "got a full inspection first" changed to "A driver who thought her shaking car needed brakes and rotors got an inspection that found the real issue". The review does not say "full", and it does say the problem was not the brakes.
No hero change, so og.jpg was not re-made.
