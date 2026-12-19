# Woodside Automotive (Lakeside, CA): preview brief

Slug: `woodside-automotive` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/woodside-automotive/

Checked 2026-12-19.

**Email hook:** I saw Woodside Automotive has 172 Google reviews at 4.7 stars, but the website on your Google listing, woodsideautomotive.com, doesn't load right now. _(audited 2026-12-19, see AUDIT.md)_

## Contact for the pitch
- **Email:** woodsideautomotive@gmail.com
- **Where listed:** YellowPages https://www.yellowpages.com/lakeside-ca/mip/woodside-automotive-11273955 ("Email Business" mailto, re-checked today). YP listing is **unclaimed**. Same address and phone; YP website field is the same woodsideautomotive.com.
- **Tie to this shop:** handle = exact business name; gmail.com has MX. Only the unclaimed YP listing ties it to the shop.
- **Owner:** not identified. Reviews name **Pierre** (Anthony Wilson, Cassandra Borjon) and **Raad** ("I trust Raad and his team", laith ali); one review says "The owner is quick..." without a name, and a Google summary line says "own by a honest family". Neither name is clearly the owner. Greeting: "Hi Woodside Automotive team".

## Website status
- **Broken.** Google Maps (today) lists **woodsideautomotive.com** in the website field; YP lists www.woodsideautomotive.com. Today both http and https return **HTTP 500 with an empty body** (curl and headless Chromium show a blank page). DNS resolves (66.96.149.31). The last Wayback capture with status 200 is **2024-08-19**, so it has been down a long time (not a one-day blip), but **re-check right before sending**.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 9804 Maine Ave, Lakeside, CA 92040; +1 619-443-5600 | Google Maps, today |
| **4.7 stars, 172 reviews** | Google Maps mobile and desktop, today. Histogram 5★ 151, 4★ 9, 3★ 0, 2★ 2, 1★ 10 |
| Hours Mon–Fri 8 AM–5 PM, Sat–Sun closed | Google (call to confirm; YP shows Sat 9 am–3 pm) |
| Oil changes, fluids topped off | chip "oil change" (13); Ray Shakuri; Rebecca Wittmann ("makes sure all my fluids are topped off") |
| Brake repair | chip "brake repair" (3) |
| Electrical repair, catalytic converter install | Eve G ("electrical problems as well as installing a new catalytic converter") |
| Tune-ups | YP category "Automotive Tune Up Service" |
| Trucks | chip "truck repair" (2); Anthony Wilson |
| Why-us: "friendly staff" 51, "honest mechanic" 6, "family owned business" 4 | Google topic chips |
| Not cramped, easy drop-off and pick-up | Hannah Hart |
| Cash, check, debit, all major cards | YP (check, Amex, cash, debit, Diners Club, Discover, MasterCard, Visa) |

## Review quotes used (verbatim, Google Maps, first names only)
1. Hannah: "They are knowledgeable, honest, and have fair pricing. What more could you ask for from a mechanic? Absolutely recommend them for all your car needs." (first three sentences; 5 months ago, 5★)
2. Ray: "I had a great experience at Woodside Automotive. I came in for an oil change, and the service was quick, professional, and responsive from start to finish. The customer service is top-notch, and the staff is knowledgeable, friendly, and took the time to answer my questions." (first paragraph; 6 months ago, 5★)
3. Anthony: "I can't recommend Woodside Automotive enough. After taking my truck to multiple shops that charged me a lot of money without ever fixing the real problem, I was honestly frustrated and losing confidence. Then I brought it to Woodside Automotive and met Pierre." (first paragraph; 5 months ago, 5★)

## Photos
None. Original inline SVG: a white barn-style shop with a barn-red X door, East County hills, an oak and a small lake (a nod to Lakeside and Lindo Lake), "LAKESIDE" sign.

## Left out on purpose
- **Smog / emissions inspections** and "Automobile Inspection Stations" (YP categories only): not listed.
- **Tires** (lead file): Cassandra's review mentions a free check of "car, tires & the fluids", not tire service. Not listed.
- **YP Saturday hours** (9–3) vs Google closed: Google used, labeled call to confirm.
- "19 Years in Business" (YP, unclaimed): not used.
- "Showing old parts" (Google chip, 2, and AI note): not used. Free safety check (Cassandra) and her dollar quote: not used.
- **Negative signals:** 10 one-star and 2 two-star reviews; none among the 8 reviews logged-out Maps shows (all 5★, no sort).

## Design idea
"Lakeside ranch": barn-red hero with horizontal board seams (wood siding), Zilla Slab headings, Work Sans body, harvest-gold call buttons, a barn/oak/lake illustration, dark-brown why-us tiles with gold numbers and star bullets on the kickers, a nod to Lakeside's rodeo-town character. Sticky brown/gold call bar on phones.

## QA
Playwright 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1, 2026-12-19: no console errors, no horizontal scroll, 6 tel: links all `tel:+16194435600`, no "$" in the HTML, `noindex, nofollow`, og:image absolute (https://ryleyreed5-ctrl.github.io/avyo-previews/woodside-automotive/og.jpg), form shows "This is a preview. Call us at (619) 443-5600..." without navigating, call bar phones only, contrast scan clean. Quotes verified verbatim. og.jpg 1200x630.


---

# Audit: woodside-automotive

Independent audit, 2026-12-19. Sources checked directly (Google Maps place page mobile + desktop, YellowPages mip page, curl + headless Chromium on every listed/guessed site, dns.google MX), not the builder's notes.

- **Verdict:** PASS (hook rewritten)
- **Google today:** 4.7 stars, 172 reviews (unchanged). Histogram 151/9/0/2/10.
- **Business:** Open. Google: Woodside Automotive, 9804 Maine Ave, Lakeside, CA 92040, +1 619-443-5600.
- **Website check:** Google website field = woodsideautomotive.com (also YP). Re-checked 2026-12-19: curl http/https, apex and www all HTTP 500 with empty body; headless Chromium shows a blank page (status 500, no title, no text). Still broken. MapQuest search: no listing found.
- **Verified email and source:** woodsideautomotive@gmail.com - YP mip https://www.yellowpages.com/lakeside-ca/mip/woodside-automotive-11273955 (mailto; unclaimed; same phone/address/website). gmail MX OK.
- **Email strength:** strong (handle = exact business name)
- **Final email hook line:** but the website on your Google listing, woodsideautomotive.com, doesn't load right now.
- **Greeting name:** none (Pierre and Raad named; a reviewer says "the owner" without a name).
- **Recent 1-2 star reviews:** Unknown recency (8 visible all 5 stars). 10 one-star + 2 two-star in total.

## Claims check
Checked: oil change + fluids topped off (Rebecca, topic 13), brake repair (topic 3), electrical + catalytic converter (Eve), tune-ups (YP category Automotive Tune Up Service), trucks (topic truck repair 2, Anthony). Topics friendly staff 51, honest mechanic 6, family owned business 4; easy drop-off/not cramped (Hannah). Payment per YP. Hours Mon-Fri 8-5 (Google; YP shows Sat 9-3, page says so). Quotes Hannah, Ray, Anthony verbatim.

## Page rules
Page rules (Playwright, 390x844 iPhone 13 profile): noindex,nofollow present; og:image absolute https://ryleyreed5-ctrl.github.io/avyo-previews/woodside-automotive/og.jpg (1200x630); no "$" in HTML; all 6 tel: links = Google phone tel:+16194435600; form has no action, preventDefault, shows the "This is a preview. Call us at ..." message without navigating; scrollWidth 390 = clientWidth (no horizontal scroll); no console errors or failed requests.

## Edits made
index.html: none. BRIEF.md hook rewritten to plain words ("doesn't load right now"). Re-check the site right before sending.
