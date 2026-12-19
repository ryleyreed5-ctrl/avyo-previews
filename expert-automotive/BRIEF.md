# Expert Automotive Inc. (Rosamond, CA): preview brief

Slug: `expert-automotive` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/expert-automotive/

Checked 2026-12-19 (batch 8b; every fact below re-checked today, not copied from the lead file).

## Contact for the pitch
- **Email:** c.sontag@expert-automotive.com
- **Source:** YellowPages https://www.yellowpages.com/rosamond-ca/mip/expert-automotive-8568807 ("Email Business" mailto, re-checked today). YP listing is **unclaimed**. Same address, same main phone (661) 256-0405; YP also lists a fax (661) 256-2060. expert-automotive.com has MX (hornetsecurity).
- **Plausibly the shop's:** yes. The address is on the shop's own domain, and the first-initial-plus-surname pattern suggests a staff member (C. Sontag). Who that is isn't confirmed.
- **Owner:** not confirmed. Reviews keep naming **John** ("John and his team", "John has decades of experience as a FORD diesel mechanic"), but none calls him the owner. Safer greeting: "Hi there" or "Hi John and team". Don't open with "Hi C."

## Website status
- **Broken / none.** Google Maps has no website field ("Add website"). The email domain expert-automotive.com returns **HTTP 503** (bare domain; www doesn't connect) today, so there's no page. expertautomotive.com is an unrelated former Anaheim shop. Web search finds only directories (Superpages, Birdeye, BBB category pages).
- Email hook: **"Your domain expert-automotive.com shows a server error instead of a website, and Google lists no website for the shop."**

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 2951 Diamond St, Rosamond, CA 93560, +1 661-256-0405 | Google Maps (Google Maps place page read 2026-12-19 on desktop (Playwright, logged out, ?hl=en) and on the mobile page (iPhone 13 profile, ?hl=en)); YP same |
| Google rating **4.6**, **111** reviews | Google Maps, desktop and mobile, 2026-12-19 |
| Hours: Tue–Fri 8 AM–5 PM, Sat 8 AM–4 PM, Sun–Mon closed | Google Maps hours table; YP agrees (Tue–Fri 8–5, Sat 8–4) |
| Ford diesel trucks | Google "Know before you go": "Reviewers say they specialize in Ford diesel truck repairs"; topic "diesel" (2); Spirit Zero review (7.3L Power Stroke, towed 78 miles, two hours out of the way) |
| Check engine light diagnosis; timing belts | Google review topics "check engine light diagnosis" (2), "timing belt change" (2); John S review |
| Engine, brake, alternator, steering repairs | Reviews: Mario Melendez (engine and brakes), Jim Roloff (alternator), Steven Sprinkle-Jones (steering column) |
| Oil changes & tune-ups | Google About "Oil change"; topic "oil change" (2); YP category "Automotive Tune Up Service" |
| Tow-in drop-off | Darren May-Power review |
| "Kind staff" 4, "honest crew" 2, "mom and pop business" 2 | Google review topic chips |
| Credit and debit cards | Google About > Payments |

## Review quotes used (verbatim, Google Maps, first names only, all 5 stars)
1. Darren: full review (Edited 2 months ago).
2. Mike: full review (2 years ago).
3. Mario: full review (4 years ago).

## Photos
None used (Google photos are mostly customer uploads). Original inline SVG: high-desert sunset with a Joshua tree, a pickup on the road and a mountain-ridge edge. No stock photos, no people.

## Left out on purpose
- **Smog / emissions inspections:** only a YP category ("Emissions Inspection Stations"). Not confirmed on Google or in reviews.
- **"Decades of experience"** (Spirit Zero about John), "Christian business" (Jim Roloff), "since 2000" as a shop fact: shown only inside quotes, never as claims.
- Spirit Zero and Jim Roloff quotes not used: one is a long handle-name review, the other talks about cost. Alejandro's mentions diagnostic pricing.
- Payment list from YP (Amex, Android Pay, PayPal…) skipped. Google says credit/debit only.
- The batch's service list included generic YP-style items ("Tires", "Electrical repair"). Tires came from one review recommending new tires, so it was dropped.

## Design idea
"High Desert Diesel": an Antelope Valley sunset gradient (sand to burnt orange) with a dark mountain-ridge cut at the bottom of the hero. Joshua tree and pickup SVG. Oswald uppercase headings with Source Sans 3 body text. Squared cards with an offset rust shadow, a dark-brown why-us band. Sticky dark call bar on phones.

## QA
Playwright at 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1 (2026-12-19): no console errors at either size; no horizontal scroll (scrollWidth 390 = clientWidth 390 at 390px); all 6 tel: links are `tel:+16612560405`; no "$" anywhere in the HTML; `<meta name="robots" content="noindex,nofollow">`; og:image `https://ryleyreed5-ctrl.github.io/avyo-previews/expert-automotive/og.jpg` (absolute); the form doesn't submit (URL unchanged) and shows "This is a preview. Call us at (661) 256-0405."; sticky call bar shows on phones only (display flex / none). Contrast scan of all visible text at 390px: no failures under 4.5:1 (3:1 for large text). og.jpg is a 1200x630 hero screenshot (1600x840 scaled down). No external assets except Google Fonts.

## Audit (independent, 2026-12-19)

Audited 2026-12-19 by an independent checker. BRIEF.md was not trusted; every item below was re-checked at the primary source.

## Verdict: FAIL (the email address does not belong to this shop)

## Google (mobile place page, iPhone 13 profile, ?hl=en, plus desktop)
- Name / address / phone: Expert Automotive Inc., 2951 Diamond St, Rosamond, CA 93560, +1 661-256-0405. Open (normal hours table), no website ("Add website").
- Rating today: **4.6 from 111 reviews** (matches page).
- Hours: Tue-Fri 8 AM-5 PM, Sat 8 AM-4 PM, Sun-Mon closed (matches page).

## Email
- Listed: c.sontag@expert-automotive.com on the **unclaimed** YP listing https://www.yellowpages.com/rosamond-ca/mip/expert-automotive-8568807 (mailto present today). MX: hornetsecurity (mx01-04.hornetsecurity.com).
- Why FAIL: nothing ties the domain expert-automotive.com to this Rosamond shop, and the domain's own records point to an unrelated German company:
  - Registrar InterNetX GmbH (Germany), DNS on ns14.net (InterNetX), the bare domain resolves to 62.116.130.8 = redirect.domain-robot.org (InterNetX parking/redirect), mail filtered by Hornetsecurity (German), DMARC via hornetdmarc.com.
  - Certificate Transparency (crt.sh): 2025 certificates for expert-automotive.com were issued **together with portal.fleetxweb.de** (a German fleet portal) as the main name.
  - "Sontag" is a German surname; no web result links any Sontag to the Rosamond shop. The shop has never been seen with a website on this domain (http returns 503 "upstream connect error", https/www don't connect).
  - YP directories often attach a wrong email by name match ("Expert Automotive"). The only tie is that unclaimed YP listing.
- Email strength: n/a (FAIL). Do not send to this address.

## Website check
- Google: no website. expert-automotive.com: no page (503 / no connect). expertautomotive.com, expertautomotiveinc.com: don't resolve. YP "website" is expertautomotiveca.localsearch.com (YP's auto-made directory page).

## Final email hook line
- None. The planned hook ("Your domain expert-automotive.com shows a server error") is **false**: that domain is very likely not the shop's. If a different, verified email is found later, a true hook would be: "Google lists no website for the shop."

## Greeting name: none
Reviews name John ("John and his team", "John truly does provide Expert Automotive repair"), but no source calls him the owner.

## Page checks (for if a valid email turns up)
- 3 quotes verified word for word against Google (Darren May-Power, Mike Lang, Mario Melendez; all 5 stars), first names only.
- Topic chips verified: kind staff 4, honest crew 2, mom and pop business 2, diesel 2, check engine light diagnosis 2, timing belt change 2, oil change 2. "Know before you go: Reviewers say they specialize in Ford diesel truck repairs" verified.
- noindex,nofollow OK; og:image absolute OK; no "$"; 6 tel: links all tel:+16612560405; form does not submit and shows the preview message; no horizontal scroll at 390px; no console errors.
- Edits made: none (page not cleared to send).
