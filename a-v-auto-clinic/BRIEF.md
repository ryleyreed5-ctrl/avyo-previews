# A V Auto Clinic (Apple Valley, CA): preview brief

Slug: `a-v-auto-clinic` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/a-v-auto-clinic/

Checked 2026-12-19.

**Email hook:** I saw A V Auto Clinic has 103 Google reviews at 4.6 stars, but no website on Google, and the website on your MapQuest listing, avautoclinic.net, no longer loads. (revised by audit 2026-12-19; see AUDIT.md)

## Contact for the pitch
- **Email:** avautoclinicinc@yahoo.com
- **Where listed:** YellowPages https://www.yellowpages.com/apple-valley-ca/mip/av-auto-clinic-472232766 (mailto re-checked today). YP listing is **unclaimed**. yahoo.com has MX.
- **Ties to this shop:** local part is the shop name plus "inc"; YP has the same street address (no unit) and phone as Google. Google profile is unclaimed.
- **Owner:** not named. Reviews name **Leon** and **Tommy** as mechanics; no source says who owns it.

## Website status
- **None working.** Google shows "Add website". YP's website field is napaautocare.com (NAPA AutoCare program site, not a shop page); YP AKA "A V Auto Clinic Tire Pros". MapQuest's "Web" link is https://www.avautoclinic.net/ — NXDOMAIN today (Wayback snapshot from 2016). avautoclinic.com, avautoclinicinc.com: NXDOMAIN. Independent shop in affiliate networks, not a chain.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name, 13600 Quinnault Rd Unit 4, Apple Valley, CA 92308, (760) 247-1444 | Google Maps (today); YP same street and phone |
| Google rating **4.6**, **103** reviews | Google Maps mobile + desktop today (5★ 85, 4★ 8, 3★ 1, 2★ 1, 1★ 8) |
| Mon–Fri 8:30 AM–5 PM, Sun closed; **Saturday shown as "Call to confirm"** | Google weekday hours. Google lists Saturday as "9 PM–12 AM" (almost certainly an error); YP says Sat–Sun closed and Mon–Fri 8–5; MapQuest says Sat 8 AM–1 PM. Noted on the page |
| Appointment required | Google About tab ("Planning: Appointment required") |
| Auto A/C | YP categories (Automobile Air Conditioning Equipment-Service & Repair); Tyler's review ("ac cold as ice") |
| Overheating | Abigail's review |
| Electrical & mechanical | Martin's review; Google topic "electrical work" (2) |
| Tires | YP category "Tire Dealers"; AKA "Tire Pros" |
| Oil changes | Google offering; Maugeri's review |
| Noises & diagnosis | Sforza Mozena (front-end noise found quickly) |
| "Trustworthy mechanic" topic, 5 reviews | Google topic chips (today) |
| Leon & Tommy named | Martin M; Ignacia M (Leon) |
| Stayed late to finish | Abigail's review |
| Visa, Mastercard | YP |

## Review quotes used (verbatim, Google Maps, first names only)
1. Jessica: first four sentences (5 months ago).
2. Abigail: first four sentences (11 months ago).
3. Martin: full review (a year ago).
Skipped: Tyler ("honest quotes") and Maugeri ("honest pricing") to keep price promises off the page.

## Recent low ratings
None of the 8 visible Google reviews is below 4 stars; histogram shows 8 one-star. YP shows one old 1-star review (smog check price complaint, with dollar amounts).

## Photos
None used. Original SVG: High Desert sunset with Joshua trees and a heartbeat (EKG) line across the horizon, a nod to "Clinic".

## Left out on purpose
- Saturday hours (three sources disagree, Google's is implausible): shown as "Call to confirm".
- "Family owned ... 3 generations" (MapQuest snippet), "19 Years in Business" (YP): not used.
- Financing (one review), window tinting (Google topic, 2): not used.
- MapQuest says estimates on collision repair, dent removal and paint: not supported elsewhere, not used.

## Design idea
"High Desert clinic": deep desert-night hero, sunset orange buttons, Bitter headings over Archivo, "Rx" labels on service cards like a patient chart, EKG logo mark. Sticky purple/orange call bar on phones.

## QA
Playwright, 2026-12-19, at 390x844 (mobile, touch) and 1280x800, deviceScaleFactor 1: no horizontal scroll (scrollWidth 390 at 390), no console errors, all 7 tel: links are `tel:+17602471444`, the form shows "This is a preview. Call us at ..." and does not submit or navigate, robots `noindex,nofollow`, og:image is an absolute URL, no "$" anywhere in the HTML, call bar on phones only. Contrast scan of every visible text node: nothing below 4.5:1 (3:1 for large text). All three quotes re-matched word for word against today's Google review dump (only whitespace collapsed). og.jpg = 1440x756 hero screenshot scaled to 1200x630. Live GitHub Pages URL returns 404 until pushed.

---

# Audit: A V Auto Clinic (a-v-auto-clinic)

Audited 2026-12-19 by an independent check of primary sources (Google Maps, YellowPages, MapQuest, DNS/curl, browser loads). BRIEF.md was not trusted.

- **Verdict:** PASS
- **Google rating today:** 4.6 stars, 103 reviews (Google Maps place page (mobile iPhone profile + desktop, ?hl=en, checked 2026-12-19)); matches the page.
- **Verified email:** avautoclinicinc@yahoo.com
- **Source:** YellowPages https://www.yellowpages.com/apple-valley-ca/mip/av-auto-clinic-472232766 (mailto present today; listing Unclaimed). yahoo.com MX OK.
- **Email strength:** strong. Shop name + "inc" as the local part; YP listing has the same street and phone as Google.
- **Final email hook line:** I saw A V Auto Clinic has 103 Google reviews at 4.6 stars, but no website on Google, and the website on your MapQuest listing, avautoclinic.net, no longer loads.
- **Hook evidence:** MapQuest https://www.mapquest.com/us/california/a-v-auto-clinic-275693244 (A-V Auto Clinic, 13600 Quinnault Rd, same phone) links https://www.avautoclinic.net/. Today NXDOMAIN with and without www. Google shows "Add website". (YP's website field is napaautocare.com, a NAPA program site, not a shop site.)
- **Greeting name:** none. Reviews name Leon and Tommy as mechanics; no source names the owner.
- **Recent 1-2 star reviews:** no. None of the 8 reviews Google shows logged out is below 4★ (Sforza 4★: wished for same-day). Google Know-before-you-go: shop can get busy, plan ahead.

## Edits made
- None.

No hero text changed, so og.jpg was not re-made (checked: it shows the current name, rating and count).

## What was checked
- Name/phone/address match Google (Unit 4). Open. Saturday is shown as "Call to confirm" in the hours table and footer (Google lists Sat 9 PM-12 AM, clearly odd; YP says closed). NAPA/Tire Pros are NOT mentioned on the page. Weekday hours 8:30-5 match Google. Appointment required = Google About. Quotes Jessica, Abigail (first four sentences, full text verified), Martin verbatim. A/C = YP category + Tyler; tires = YP Tire Dealers; overheating/stayed late = Abigail; noises = Sforza; electrical = Martin; Leon & Tommy = Martin, Ignacia; trustworthy mechanic 5 = Google chip; Visa/Mastercard = YP.
- Page rules (Playwright, 390x844 mobile): robots noindex,nofollow; og:image = https://ryleyreed5-ctrl.github.io/avyo-previews/a-v-auto-clinic/og.jpg; no "$" in the HTML; every tel: link equals the Google phone; form does not navigate and shows "This is a preview. Call us at ..."; scrollWidth 390 (no horizontal scroll); no console errors.
