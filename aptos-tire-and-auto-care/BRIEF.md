# Aptos Tire & Auto Care (Aptos, CA): preview brief

Slug: `aptos-tire-and-auto-care` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/aptos-tire-and-auto-care/

Checked 2026-12-19 (batch 9b; every fact below re-checked today, not copied from the lead file).

## Contact for the pitch
- **Email:** arthur.dover@gmail.com
- **Source:** YellowPages https://www.yellowpages.com/aptos-ca/mip/aptos-tire-auto-care-5481411 ("Email Business" mailto, re-checked today). YP listing is **claimed**; same address and phone. gmail.com has MX.
- **DOUBT (for the auditor):** the name on the address (Arthur Dover) does not match either owner named in public sources: Times Publishing Group (Aptos Times) profiles name **Tyler Buckett and Luiz Contiero** as owners (June 17, 2013: https://tpgonlinedaily.com/?p=4834) and **Luiz Contiero** as "the owner" (May 13, 2016: https://tpgonlinedaily.com/?p=26632). A web search ties "Arthur Dover" to nothing about the shop. Because the YP listing is *claimed*, the claimant probably entered it, so it may be a manager/bookkeeper or a newer owner. Treat as MEDIUM/WEAK.
- **Owner:** **Luiz** (Luiz Contiero) per the 2016 Aptos Times profile; Tyler Buckett was co-owner in 2013. Both are 10+ years old. Google review topic "locally owned" (2) today. "Hi Luiz" is plausible but dated; "Hi there" is safest given the email name.

## Website status
- **No working website.** Google Maps shows "Add website" today. The shop's old site **aptostire.com** (printed as "Website: www.aptostire.com" in the 2016 Aptos Times profile) now loads a parked page: it redirects to "/lander" and shows only "Related Search Topics" ads (checked with curl and Playwright today). aptostireandautocare.com, aptostireautocare.com: NXDOMAIN. YP links only its localsearch microsite.
- Email hook: **"aptostire.com, the site in your old Aptos Times profile, is now a parked ad page, and your Google profile shows no website."**

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 8028 Soquel Dr, Aptos, CA 95003, +1 831-708-2093 | Google Maps place page, read 2026-12-19 on desktop (Playwright, logged out, ?hl=en) and on the mobile page (iPhone 13 profile, ?hl=en); YP and both Aptos Times profiles same address and phone |
| Google rating **4.6**, **155** reviews | Google Maps, desktop and mobile (iPhone profile, ?hl=en), 2026-12-19 |
| Hours Mon–Fri 8 AM–5 PM, Sat 9 AM–1 PM, Sun closed | Google Maps hours table |
| Appointments recommended | Google About > Planning ("Appointments recommended"; it also shows "Appointment required") |
| Tire repair (11), tire rotation (7), flat tire repair (2), car inspection (2) | Google review topic chips; Patricia H (flat) and Scott Chelini (nail plugged on the spot) reviews |
| New tires: Michelin, Bridgestone, Goodyear, BFGoodrich, Toyo, Yokohama (and more) | YP "Brands" (claimed listing) |
| Brakes, wheel alignment | YP categories "Brake Repair", "Wheel Alignment-Frame & Axle Servicing-Automotive" (claimed listing) |
| Repairs (fuel pump and filter by next day) | Craig Savage review |
| Oil change | Google About "Offerings: Oil change" (not shown as its own card) |
| **Open since 2011** ("servicing the cars of Aptos and Santa Cruz County residents since 2011") | Aptos Times / TPG profiles of 2013-06-17 and 2016-05-13 (opened both in a browser today); no source disagrees |
| "Honest mechanic" 4, "courteous staff" 4, "locally owned" 2, "last minute appointment" 2 | Google review topic chips |
| Credit cards, debit cards, NFC mobile pay | Google About > Payments |

## Review quotes used (verbatim, Google Maps, first names only)
1. Patricia: "They remedied my flat tire when I was in a pinch. (I was lucky I even made it there with how bad my flat was.) They were awesome professional, and totally a godsend in my time of need!! I was in and out in no time." (full review; 5★, 9 months ago)
2. Scott: "We frequent the Aptos area but we’re from 3 hrs Up North and we’re down here for the weekend. I pulled up with the donut on because I caught a nail overnight. They fixed it plugged it on the spot and got me out of there in 10-15 mins." (full review; 5★, 10 months ago)
3. Craig: "They were able to replace the fuel pump and filter and had our car ready to go early the next day. It's great to find a quality repair shop like this when you are limited as to where you can take your vehicle. I would highly recommend them." (last three whole sentences of Craig Savage's review; 5★, a year ago)

## Photos
None used (Google has 19 photos, app only). Original SVG: a tire with a stitched tread in front of redwood silhouettes (Nisene Marks) above a band of Monterey Bay water.

## Left out on purpose
- **Lead quotes swapped:** Carl O'Neil ("charged very little", ends in a Google "…") and Henry Hewitt (contains "100$") replaced by Scott and Craig.
- **Saturday hours disagree:** Google 9 AM–1 PM vs YP and the 2016 profile 9 AM–2 PM. Page shows Google's hours, labelled "as listed on Google".
- **Diagnostics, engine repair, towing** (lead list): towing is not offered per any source (Craig had his car towed there); diagnostics/engine kept only as "repairs & inspections" with the fuel-pump example.
- **A/C repair, imports, hybrids, "open early and stay late"**: only in the 2013/2016 advertorial profiles; not used. "Family owned and operated": same source, not used (Google topic "locally owned" used instead).
- **Co-owner Tyler, WyoTech certification (Tyler, 2006)**: 2013 profile only, possibly outdated. Not used.
- **Negative reviews:** 2 of 8 visible reviews are 1★ (Jamie G: charged for a screw removal; Matthew Brooks: differential bolt repair, says the shop is fine for tires but not repairs). The page leads with tires.
- No prices, no warranties, no certifications.

## Design idea
"Redwoods to the bay": forest-green hero with a tire-tread strip along its bottom edge, an SVG tire framed by redwoods and bay water, warm sand-gold call button. Fraunces serif headings (coastal, old-Aptos village feel) with Figtree body; fog-grey page, cream cards, bark-brown accents on the why-us tiles; italic-free serif review quotes. Forest/gold sticky call bar on phones.

## QA
Playwright at 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1 (2026-12-19): no console errors, no horizontal scroll (scrollWidth 390/1280), all 6 tel: links are `tel:+18317082093`, form submit is blocked (URL unchanged) and shows "This is a preview. Call us at (831) 708-2093.", robots `noindex,nofollow`, og:image absolute (`https://ryleyreed5-ctrl.github.io/avyo-previews/aptos-tire-and-auto-care/og.jpg`), no "$" in the HTML, call bar shown on phones only. Contrast: the DOM scan passes everywhere outside the hero; hero text sits on a gradient, so it was re-checked pixel by pixel (text hidden, worst background pixel vs text colour) at both widths: all pass 4.5:1 (3:1 for large text). Fixed during QA: removed the section padding that doubled the hero's top space, raised the hero sub-line to 13.8px on phones. og.jpg is a 1200x630 hero screenshot (1680x882 viewport, scaled).

---

# AUDIT: Aptos Tire & Auto Care (audited 2026-12-19)

**Verdict:** PASS-WITH-FIXES (the email is weak, see below)

**Google today:** 4.6 stars, 155 reviews. Name, 8028 Soquel Dr, Aptos, CA 95003 and +1 831-708-2093 all match on the mobile (iPhone, ?hl=en) and desktop pages. The shop is open, with hours listed.

**Website check:** Google shows "Add website". **aptostire.com** loads a parked page: a JS redirect to /lander showing only "Related Search Topics" ad links (checked with curl and in a browser). Both 2013 and 2016 Times Publishing Group (tpgonlinedaily.com) business profiles print "Website: www.aptostire.com". aptostireandautocare.com and aptostireautocare.com are NXDOMAIN. YP links only its auto-made localsearch.com directory page. No working website.

**Verified email:** arthur.dover@gmail.com. It is the "Email Business" mailto on YP https://www.yellowpages.com/aptos-ca/mip/aptos-tire-auto-care-5481411 (listing is **claimed**; same address and phone). gmail.com has MX.
**Email strength:** WEAK. The listing is claimed, which is better than an unclaimed one, but the address is a personal name that matches neither owner named in public sources (Tyler Buckett and Luiz Contiero in 2013, Luiz Contiero in 2016). Nothing else ties "Arthur Dover" to the shop. It may belong to a newer owner, a manager or a marketing agent.

**Final email hook:** "but no website: aptostire.com, the site listed in your old local newspaper write-ups, now shows a page of ads instead of your shop, and your Google listing shows no website."

**Greeting name:** none. Luiz Contiero is named owner only in a 2016 profile (Tyler Buckett co-owner in 2013). No current source confirms him, and the email name does not match him.

## Checks
- "Since 2011" is sourced: both https://tpgonlinedaily.com/?p=4834 (June 17, 2013) and https://tpgonlinedaily.com/?p=26632 (May 13, 2016) say "servicing the cars of Aptos and Santa Cruz County residents since 2011". The 2013 piece also says "Within nine months of opening in 2011". No source disagrees.
- All 3 quotes match visible Google reviews word for word: Patricia (full), Scott (full), Craig (last three whole sentences). First names only.
- Topics match today: tire repair 11, tire rotation 7, flat tire repair 2, car inspection 2, honest mechanic 4, courteous staff 4, locally owned 2, last minute appointment 2. YP (claimed) lists brands Michelin, Bridgestone, Goodyear, BF Goodrich, Toyo, Yokohama, plus the categories Brake Repair and Wheel Alignment. Google About lists "Appointments recommended" and credit/debit/NFC payments.
- Page rules all pass (noindex, absolute og:image, no "$", 6 tel: links = +18317082093, form blocked with preview message, no horizontal scroll at 390, no console errors).

## Edits made (index.html)
1. Hero line "Tire repair is the top topic" changed to "Tire repair comes up in 11 of the shop's Google reviews". "Top" cannot be proven, because 6 topics are hidden when logged out.
2. Tire card "flat repairs in 2 more" changed to "and flat tire repair in 2". Why-us tile "courteous staff in 4 more" changed to "and ... in 4". Topic counts can overlap.
3. "since 2011, per the Aptos Times" changed to "per local newspaper business profiles (2013 and 2016)". The articles are on Times Publishing Group's site, and I could not confirm the paper was the Aptos Times itself.
4. Saturday hours disagree: Google says 9 AM to 1 PM, while YP (claimed) and the 2016 profile say 9 AM to 2 PM. The hours note now says "Other listings show Saturday until 2 PM, so please call to confirm". The footer Saturday hours now carry "(call to confirm)".
5. Re-made og.jpg because the hero line changed.
