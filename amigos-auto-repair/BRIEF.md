# Amigos Auto Repair (Perris, CA): preview brief

Slug: `amigos-auto-repair` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/amigos-auto-repair/

Checked 2026-12-19.

**Email hook:** I saw Amigos Auto Repair has 108 Google reviews at 4.5 stars, but no website on Google, and the website on your MapQuest listing, amigosautorepair.com, now sends visitors to an unrelated site. (revised by audit 2026-12-19; see AUDIT.md)

## Contact for the pitch
- **Email:** amigosautorepair@verizon.net
- **Where listed:** YellowPages https://www.yellowpages.com/perris-ca/mip/amigos-auto-repair-14709612 ("Email Business" mailto, re-checked today). YP listing is **unclaimed**. Input says MX OK (verizon.net mail is hosted by Yahoo).
- **Ties to this shop:** local part is the exact shop name; YP has the same address and main phone as Google, plus an extra phone (951) 940-8317. Google profile is unclaimed. Note: a BBB search snippet places "Amigos Auto Repair" at 3515 N Perris Blvd Ste 3, and MapQuest lists other shops (Los Primos, Miguel's) at 3553 N Perris Blvd, so it may be a multi-tenant lot. Not verified further.
- **Owner:** not clearly named. Reviews mention **Jaime** (CJ, Jacqueline "Jamie") and "James and Jaime ... father son duo" (Dylan); Alexander mentions "the owner along with his son". Which one owns it is unclear; don't name in the email.

## Website status
- **None.** Google shows "Add website". YP "Visit Website" is its localsearch.com microsite. MapQuest's "Web" link is https://amigosautorepair.com/, which today redirects (301) to mulia288d.com, an Indonesian slot-gambling page. amigosautorepairperris.com: NXDOMAIN. Web search: directories only.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 3553 N Perris Blvd, Perris, CA 92571, (951) 657-5642 | Google Maps (today); YP same |
| Google rating **4.5**, **108** reviews | Google Maps mobile + desktop today (5★ 84, 4★ 10, 3★ 2, 2★ 4, 1★ 8) |
| Hours Mon–Fri 8:30 AM–6 PM, Sat 9 AM–3 PM, Sun closed — labeled "call to confirm" | Google. YP says Mon–Sat 8 AM–6 PM (disagrees) |
| Engines (installation, exchange, rebuilding) | YP categories "Auto Engines Installation & Exchange", "Engine Rebuilding & Exchange" |
| Transmissions | YP category "Auto Transmission" |
| Brakes | Eber's review (front brakes) |
| Oil changes, spark plugs | CJ's review; Google offering "Oil change"; topic "oil change" (2) |
| Leaks & work trucks | Alexander Cabral ("truck went in leaking everywhere came out clean ... my business trucks") |
| Father & son | Dylan ("James and Jaime are a great father son duo"); Alexander ("the owner along with his son") |
| Topics "polite staff" 6, "honest owner" 3 | Google topic chips today |
| Help near closing time | Google "Know before you go: Reviewers say they can help with last-minute issues near closing time"; Eber, Dylan |
| Free lot parking, wheelchair accessible | YP "Parking: Lot, Free; Wheelchair Accessible: Yes"; Google accessibility |
| Amex, Mastercard, Discover, Visa | YP |

## Review quotes used (verbatim, Google Maps, first names only)
1. CJ: full review (5 months ago).
2. Eber: first three sentences (a year ago).
3. Dylan: first two sentences (11 months ago), ending before "Thanks again guys for helping the Canadian 👍".
Skipped: Antonio (input quote ended in "…" with an emoji), Benjamin ("Good pricing"; fine but shorter).

## Recent low ratings
None of the 8 visible reviews is below 5 stars; histogram shows 8 one-star and 4 two-star reviews that logged-out Maps does not display.

## Photos
None used. Original SVG: a red-brick Victorian railroad depot with a "PERRIS" sign over rail ties (Perris's historic Santa Fe depot and railway-museum heritage).

## Left out on purpose
- Hours conflict (Google vs YP): Google's used and labeled "call to confirm".
- "21 Years in Business" (YP), BBB categories "mobile service, foreign car repair" (search snippet only): not used.
- amigosautorepair.com: not the shop's (spam redirect); used only in the hook.
- Price comments ("Good pricing", "prices are reasonable"): no price claims.

## Design idea
"Santa Fe depot": brick-red hero, cream paper, gold ticket-yellow buttons, Alfa Slab One headings over Work Sans, dashed "ticket stub" cards and a double rule under the header. Sticky brown/gold call bar on phones.

## QA
Playwright, 2026-12-19, at 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1: no horizontal scroll (scrollWidth 390 at 390), no console errors, all 7 tel: links are `tel:+19516575642`, the form shows "This is a preview. Call us at ..." and does not submit or navigate, robots `noindex,nofollow`, og:image is an absolute URL, no "$" anywhere in the HTML, call bar on phones only. Contrast scan of every visible text node: nothing below 4.5:1 (3:1 for large text). All three quotes re-matched word for word against today's Google review dump (only whitespace collapsed). og.jpg = 1440x756 hero screenshot scaled to 1200x630. Live GitHub Pages URL returns 404 until pushed.

---

# Audit: Amigos Auto Repair (amigos-auto-repair)

Audited 2026-12-19 by an independent check of primary sources (Google Maps, YellowPages, MapQuest, DNS/curl, browser loads). BRIEF.md was not trusted.

- **Verdict:** PASS
- **Google rating today:** 4.5 stars, 108 reviews (Google Maps place page (mobile iPhone profile + desktop, ?hl=en, checked 2026-12-19)); matches the page.
- **Verified email:** amigosautorepair@verizon.net
- **Source:** YellowPages https://www.yellowpages.com/perris-ca/mip/amigos-auto-repair-14709612 (mailto present today; listing Unclaimed). verizon.net MX OK (mx-aol.mail.gm0.yahoodns.net).
- **Email strength:** strong. Exact shop name as the local part; YP listing has the same address and main phone as Google.
- **Final email hook line:** I saw Amigos Auto Repair has 108 Google reviews at 4.5 stars, but no website on Google, and the website on your MapQuest listing, amigosautorepair.com, now sends visitors to an unrelated site.
- **Hook evidence:** MapQuest https://www.mapquest.com/us/california/amigos-auto-repair-275768539 (same name, address, phone) links https://amigosautorepair.com/. Today it 301-redirects to mulia288d.com (an unrelated online-slots site). Google shows "Add website". Wording kept neutral on purpose.
- **Greeting name:** none. Reviews name Jaime/Jamie and James ("father son duo") and "the owner along with his son", but none says which one owns it.
- **Recent 1-2 star reviews:** no. All 8 reviews Google shows logged out are 5★.

## Edits made
- None.

No hero text changed, so og.jpg was not re-made (checked: it shows the current name, rating and count).

## What was checked
- Name/phone/address match Google. Open. No website on Google; YP website = localsearch microsite; amigosautorepairperris.com NXDOMAIN. Hours Mon-Fri 8:30-6, Sat 9-3, Sun closed match Google, labeled call to confirm (YP differs). Quotes CJ, Eber, Dylan verbatim. Polite staff 6 / honest owner 3 = Google chips. Engines/transmissions = YP categories; brakes (Eber), oil/spark plugs (CJ), leaking work trucks (Alexander), father & son (Dylan, Alexander), help near closing (Eber, Dylan, Google Know-before-you-go), free lot + wheelchair = YP, cards = YP.
- Page rules (Playwright, 390x844 mobile): robots noindex,nofollow; og:image = https://ryleyreed5-ctrl.github.io/avyo-previews/amigos-auto-repair/og.jpg; no "$" in the HTML; every tel: link equals the Google phone; form does not navigate and shows "This is a preview. Call us at ..."; scrollWidth 390 (no horizontal scroll); no console errors.

---

# Multi-page version (2026-12-23)

Rebuilt as 12 pages in the same "Santa Fe depot" look Jaime saw: index, services, 7 service pages (engines, transmissions, brakes, oil-changes-tune-ups, ac-cooling, shocks-struts, trucks), gallery (lightbox), quote (photo quote form with photo picker), contact (hours, map, appointment form). Built by /mnt/project-files/avyo-free-examples/amigos-multipage/build.py.

- Photos: 11 real photos from the shop's Google listing (uploaded by Jaime Villasenor, 2016-2023). License plates blurred. Sources in amigos-multipage/photo-sources.txt.
- New service facts come from the services painted on the shop's own windows in its 2016 storefront and bay photos (rebuilt engines, transmission service, rebuilding transmissions & engines, oil changes/tune-ups, 30K/60K/90K service, brakes, turned rotors, shocks/struts, A/C service, radiators, water pumps). Added review: Benjamin (Google, first three sentences, "Good pricing" left out).
- Forms are preview-only (show "This is a preview. Call us at ...", no submit). No prices, robots noindex.
- QA: Playwright at 390x844 mobile and 1280x800 on all 12 pages: no horizontal scroll, all images load, every tel: is +19516575642, no dead internal links, no "$", menu, dropdown, lightbox, forms and photo picker work, call bar phones only.
