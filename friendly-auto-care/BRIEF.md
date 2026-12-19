# Friendly Auto Care (San Jose, CA): preview brief

Slug: `friendly-auto-care` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/friendly-auto-care/

Checked 2026-12-19.

**Email hook:** I saw Friendly Auto Care has 104 Google reviews at 4.6 stars, but no website on Google, and the website on your MapQuest listing, sjfriendlyautocare.com, no longer loads. (revised by audit 2026-12-19; see AUDIT.md)

## Contact for the pitch
- **Email:** friendlyautocare@yahoo.com
- **Where listed:** YellowPages https://www.yellowpages.com/san-jose-ca/mip/friendly-auto-care-9144990 (mailto re-checked today). YP listing is **unclaimed**. Also printed on the YP microsite https://friendlyautocare.localsearch.com. yahoo.com has MX.
- **Ties to this shop:** exact name, same address (350 Kiely Blvd). But YP/localsearch/Carfax show the **old phone (408) 241-8518**; Google shows (408) 930-4629 and a visitor update (5 months ago) says "they changed their phone numbers, they accept appointment by text". MapQuest also shows (408) 930-4629. The email may be old but the business is the same.
- **Owner:** **Austin** — "Austin, the owner" in two Google reviews (Audrey Cheng, 9 months ago; yvonne8 lin, 2 months ago); Yao Zhang calls it "Austin's shop". "Hi Austin" is safe. On the page his name appears only inside Audrey's quote.

## Website status
- **None working.** Google shows "Add website". YP "Visit Website" is the localsearch microsite. MapQuest's "Web" link is https://www.sjfriendlyautocare.com/ — NXDOMAIN today (with and without www); Wayback has a snapshot from 2025-03-18, so the site lapsed this year. friendlyautocare.com, friendlyautocaresj.com: NXDOMAIN.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 350 Kiely Blvd C, San Jose, CA 95129, (408) 930-4629 | Google Maps (today); MapQuest same phone |
| Google rating **4.6**, **104** reviews | Google Maps mobile + desktop today (5★ 90, 4★ 2, 3★ 3, 2★ 1, 1★ 8) |
| Hours Tue–Sat 8:30 AM–5 PM, Sun & Mon closed | Google; YP and MapQuest agree |
| Appointments recommended | Google About tab ("Planning") |
| Oil changes | Google offering; Yao's review |
| Brakes (noise checked, pads replaced) | Yelp reviews shown on MapQuest today: Mandy C. ("loud brake noise"), Sakiandjuan J. ("new brake pads") |
| Engine problems looked at and explained | Chihiro H. (Yelp on MapQuest: "son's car was having engine problems"); Mandy C. ("explained the issue clearly") |
| European & Japanese cars | yvonne8 lin Google review |
| Families for 10+ years | Audrey Cheng ("over ten years"), yvonne8 lin ("more than 10 years") |
| Calls to explain and confirm before larger repairs | Audrey Cheng |
| Visa, Amex, Discover, Mastercard | YP |

## Review quotes used (verbatim, Google Maps, first names only)
1. Ankur: full review (4 months ago).
2. Audrey: two full sentences from the middle of her review (9 months ago), "Austin, the owner, is incredibly kind ..." Mentions "pricing is very reasonable" (no amount).
3. Chloe: first two sentences (7 months ago).
Input quote by "yvonne8 lin" ("Scott think it's finally time ...") skipped: it's a short preface, and the writer is Scott, not Yvonne.

## Recent low ratings
**Yinna Zhou, 1★, 5 months ago:** complains about an oil-change bill that included an inspection (gives dollar amounts). Histogram: 8 one-star.

## Photos
None used. Original SVG: a blossoming orchard branch over faint circuit traces ("Valley of Heart's Delight", Santa Clara Valley's orchard name, meets Silicon Valley).

## Left out on purpose
- MapQuest description "Generated from the website" (tires, suspension, batteries, Teslas, alignment, brake inspections): from the lapsed site, not used.
- "Serving San Jose since 1998 / new management June 2011" (MapQuest search snippet): years not used.
- Mandarin spoken (gift-card site): unverified, not used.
- "Appointments by text" (visitor update only): not used.
- "free diagnosis" (Google review summary): no free-offer claims.
- YP phone (408) 241-8518: page uses Google's number.

## Design idea
"Valley of Heart's Delight": light mint hero, deep teal buttons, raspberry accents, DM Serif Display headings over DM Sans, soft rounded cards with gentle shadows, serif review quotes. Sticky dark-green call bar on phones.

## QA
Playwright, 2026-12-19, at 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1: no horizontal scroll (scrollWidth 390 at 390), no console errors, all 6 tel: links are `tel:+14089304629`, the form shows "This is a preview. Call us at ..." and does not submit or navigate, robots `noindex,nofollow`, og:image is an absolute URL, no "$" anywhere in the HTML, call bar on phones only. Contrast scan of every visible text node: nothing below 4.5:1 (3:1 for large text). All three quotes re-matched word for word against today's Google review dump (only whitespace collapsed). og.jpg = 1440x756 hero screenshot scaled to 1200x630. Live GitHub Pages URL returns 404 until pushed.

---

# Audit: Friendly Auto Care (friendly-auto-care)

Audited 2026-12-19 by an independent check of primary sources (Google Maps, YellowPages, MapQuest, DNS/curl, browser loads). BRIEF.md was not trusted.

- **Verdict:** PASS
- **Google rating today:** 4.6 stars, 104 reviews (Google Maps place page (mobile iPhone profile + desktop, ?hl=en, checked 2026-12-19)); matches the page.
- **Verified email:** friendlyautocare@yahoo.com
- **Source:** YellowPages https://www.yellowpages.com/san-jose-ca/mip/friendly-auto-care-9144990 (mailto present today; listing Unclaimed). yahoo.com MX OK.
- **Email strength:** strong. YP listing is this shop: same name, same street address (350 Kiely Blvd, San Jose 95129), same hours (Tue-Sat 8:30-5). Its phone (408) 241-8518 is the old number; Google shows (408) 930-4629 and a visitor update (5 months ago) says "they changed their phone numbers". So the listing is stale and the inbox may be checked less, but the address is the business name, not a personal handle. Use with that caveat.
- **Final email hook line:** I saw Friendly Auto Care has 104 Google reviews at 4.6 stars, but no website on Google, and the website on your MapQuest listing, sjfriendlyautocare.com, no longer loads.
- **Hook evidence:** MapQuest https://www.mapquest.com/us/california/friendly-auto-care-12037222 (same name, address, and the current phone (408) 930-4629) links https://www.sjfriendlyautocare.com/. Today NXDOMAIN with and without www. Google shows "Add website".
- **Greeting name:** Austin. Google reviews: yvonne8 lin (2 months ago) "Austin, the owner, is incredibly kind and friendly"; Audrey Cheng (9 months ago) "Austin, the owner, is incredibly kind and friendly"; Chloe Zeng and Yao Zhang also name Austin. Google topic "kind owner" (3).
- **Recent 1-2 star reviews:** yes. Yinna Zhou 1★ 5 months ago: oil-change bill included an inspection charge (owner replied).

## Edits made
- None.

No hero text changed, so og.jpg was not re-made (checked: it shows the current name, rating and count).

## What was checked
- Name/phone/address match Google (350 Kiely Blvd C). Open. No website on Google; YP website = localsearch microsite; friendlyautocare.com NXDOMAIN. Hours Tue-Sat 8:30-5, Sun & Mon closed match Google. Appointments recommended = Google About. Quotes Ankur, Audrey (two consecutive full sentences), Chloe verbatim. European & Japanese + 10+ years (yvonne8 lin, Audrey), calls before larger repairs (Audrey; also Google Know-before-you-go). Brakes and engine problems = Yelp reviews shown on the MapQuest page (Mandy C., Sakiandjuan J., Chihiro H.). Cards = YP.
- Page rules (Playwright, 390x844 mobile): robots noindex,nofollow; og:image = https://ryleyreed5-ctrl.github.io/avyo-previews/friendly-auto-care/og.jpg; no "$" in the HTML; every tel: link equals the Google phone; form does not navigate and shows "This is a preview. Call us at ..."; scrollWidth 390 (no horizontal scroll); no console errors.
