# A1 Tires & Mobile Service (San Bernardino, CA): preview brief

Slug: `a1-tires` · Live preview URL (once pushed): https://ryleyreed5-ctrl.github.io/avyo-previews/a1-tires/

Checked 2026-12-15.

## Contact for the pitch
- **Email:** shannondebenedictis@gmail.com
- **Email source:** YellowPages listing "A1-Tires" https://www.yellowpages.com/san-bernardino-ca/mip/a1-tires-538493464 ("Email Business" mailto link, re-checked today). Same phone (909) 462-8680 and address 148 E Base Line St. The listing is **not** claimed, and it is a personal-looking Gmail. It may belong to whoever set up the listing (possibly a web or marketing person) and not the shop. **Confirm by phone before you rely on it.**
- **Owner first name:** not verified. Use a neutral greeting.

## Website status
- Birdeye lists no website. The YP site a1tiresbaseline.com is NXDOMAIN (lead data). The Google Maps listing has no website.

## Facts used (each with source)
| Fact | Source |
|---|---|
| Name: Google "A1 TIRES & MOBILE SERVICE"; Birdeye "A1 Tires"; YP "A1-Tires" | Google Maps https://www.google.com/maps/place/A1+TIRES+%26+MOBILE+SERVICE/@34.1217778,-117.2843493,17z/data=!4m6!3m5!1s0x80c35369448e9535:0xd5cc041500a8e692 ; Birdeye https://reviews.birdeye.com/a1-tires-156071543605669 |
| 148 E Baseline St, San Bernardino, CA 92410; (909) 462-8680 | Google Maps; Birdeye; YP |
| Google rating **4.5 from 410 reviews** | Birdeye (Google 410); Google Maps shows 4.5 |
| Category: used tire shop | Google Maps |
| Mobile service | The Google business name "A1 Tires & Mobile Service". No details found, so the page says "call to ask if we can come to you" |
| Wide selection of used tires; tires for "your daily driver or your off-road vehicle"; "everyone should have access to safe and reliable tires... used tires to fit any budget" | YP "General Info" (business description) |
| Tire install | Dymon's review ("Came in today for a Lexus used tire, it was done professionally and very fast") |
| Open 7 days, open late; Monday 8 AM–11 PM | Google Maps shows Monday 8 AM–11 PM. Birdeye and YP both list all seven days with evening closing. Atly (https://www.atly.com/location/A1-TIRES-MOBILE-SERVICE) also says open late every day |
| Cash and Visa | YP "Payment method" |

## Review quotes used (Google reviews shown on Birdeye, verbatim, first names only)
Source: https://reviews.birdeye.com/a1-tires-156071543605669
1. Dymon: "Came in today for a Lexus used tire, it was done professionally and very fast! I appreciate your good business. I recommend to anyone in the area and it’s worth the drive!"
2. Jay (reviewer handle "JAYTHEKILLER JAY1"): "Service was wonderful they worked with you even after hour would recommend to anybody thank you"

## Photos
- photos/tires.jpg: the big red "TIRES" banner on the building with stacks of tires and chrome wheels (Google listing). No people or plates, not edited. URL in photos/SOURCES.txt.

## Left out on purpose
- **Exact hours other than Monday.** The sources clash: Google says Monday 8 AM–11 PM; Birdeye says 8 AM–9 PM daily (Friday to midnight); YP says Mon–Thu 9–7, Fri–Sun 9–9; Atly says until 11:30 PM every day. The page says "Open 7 days, open late", gives Monday's Google hours, and asks people to call for tonight's closing time. Confirm with the owner.
- **Raising prices after 6 PM and doubling them after 9 PM** (Atly's AI summary of reviews): a price fact, and unverified.
- Engine install/rebuild (only YP category names), new tires, the Raybestos brand (YP), wheels for sale (wheels show in the photo, but there is no source that they sell them), holidays, and the shop dog (Atly only).
- YP "8 Years in Business": the number is unclear and was not used.

## Design idea
"Baseline after dark": a midnight-navy hero with a starfield and a crescent moon, and a huge glowing neon-red "Tires" in DM Serif Display that echoes the red serif TIRES banner on their building. Manrope body text. A thin night strip with three facts (open 7 days, open late, mobile service), numbered service cards with red serif numerals, a night-sky "Here after hours" band, and red neon-glow call buttons. The form asks "Do we have your tire?" and offers Today / Tonight / Tomorrow / This weekend.

## QA
Playwright at 390x844 and 1280x800: no horizontal scroll, no console errors, all tel: links are +19094628680, form shows the preview message, no contrast failures from the automated check. On desktop the moon was moved so it no longer overlaps the photo. og.jpg is 1200x630 (hero). No prices on the page.

## Audit 2026-12-15
Result: FIXED (hours detail removed). **Email is weak.**
- **Removed:** "Mondays until 11 PM" (hero strip) and "Monday 8 AM – 11 PM" (hours card). Both came from Google only, which could not be opened, and they conflict with Birdeye (Mon 8–9 PM), YP (Mon 9–7) and Atly (11:30 PM). The strip now says "Call for tonight's closing time". "Open 7 days" and "open late" stay: every source lists seven days, and Birdeye, Atly and the reviews support late hours.
- **Re-checked and kept:** the name "A1 TIRES & MOBILE SERVICE" (Atly mirrors the Google name); address and phone (Birdeye, YP); 4.5 and 410 Google (Birdeye); the used tires, daily driver / off-road and "any budget" lines (the YP business description); cash and Visa (YP). The Dymon and Jay quotes match Birdeye word for word, and both are recent (1–2 weeks), so the shop is open. Mobile service is only in the business name, so the page only invites people to call and ask.
- **Photo:** passes. No people or plates; the tire labels are maker tread labels and the chalk marks are sizes, not prices.
- **Website:** none. a1tiresbaseline.com and other likely domains are NXDOMAIN.
- **Email:** shannondebenedictis@gmail.com, from the "Email Business" mailto on YP https://www.yellowpages.com/san-bernardino-ca/mip/a1-tires-538493464. The **listing is not claimed** ("Is this your business?"), the address is personal, and nothing else ties it to the shop. Phone first.
- **Technical:** noindex is present; all 5 tel: links are +19094628680; no prices; the banner is present; og:image is the absolute URL; og.jpg is 1200x630 (404 live until pushed) and still matches the page.

## Audit 2026-12-15 (counts)
- Google Maps mobile view (Playwright, iPhone 13), searched name + address on 2026-12-15: Google shows 4.5 stars from 382 reviews. Page said 410 (Birdeye tally). Updated every count in index.html (meta description, hero, why-us/reviews text) from 410 to 382; rating 4.5 unchanged. og.jpg re-rendered at 1200x630 with the new count. Note: the facts table above still records the earlier 410 figure; 382 is the current Google count.
