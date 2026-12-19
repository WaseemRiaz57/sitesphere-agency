# SiteSphere — SEO / AEO / GEO audit and fix pack (1 Nov 2026)

Live site checked 1 Nov 2026, 00:15–00:19 PKT, read-only. No form submitted, no message sent.
Source inspected afterwards: GitHub repo WaseemRiaz57/sitesphere-agency, main, commit 71a2e24 (Vercel production). The local copy in `~/workspace/sitesphere-new/` is the OLD site and does NOT match the live site — do not deploy from it.

## What the live site is (verified)

- One single page: https://www.sitesphere.me/ (bare domain redirects to www). All nav/footer links are in-page anchors: #top, #about, #services, #ugc, #industries, #process, #faq, #contact.
- Title: "SiteSphere | Web design, SEO & UGC ads for local businesses"
- H1: "Be the first name people find nearby."
- H2s in order: The marketing department your business never had. / Everything it takes to get found, get chosen and get booked. / UGC ads that feel like a recommendation, not an advert. / Built around how your customers buy. / How a project runs, from first call to first booking. / Three ways to work with us. / Questions business owners ask us. / Book a free strategy call.
- UI: cream/off-white, dark navy headings, bright blue buttons, dark navy contact/footer. Logo wordmark "sitesphere." (logo-mark.png).
- Services (8 tabs, all verified in source and on page): Website design & development; Local SEO; Google Business Profile; UGC video ads; Paid ads & social media; Speed & technical SEO; Conversion & tracking; Care & growth.
- Industries (8 mock-ups, placeholder domains like yourrestaurant.com, generic "4.9 local reviews" — not testimonials): Restaurants & cafés; Clinics & healthcare; Law & professional services; Salons & spas; Home services & trades; Real estate; Gyms & studios; Retail & local shops.
- Process: 5 steps (Audit, Plan, Design & build, Launch, Grow).
- Engagements: Launch (one-off), Grow (ongoing monthly), Partner (ongoing, per location). No prices anywhere on the page.
- FAQ: 8 questions/answers, all verified. FAQPage schema in source matches the visible answers exactly.
- Contact: WhatsApp +92 315 5741347 (wa.me/923155741347), email hello@sitesphere.tech. No separate phone number, street address, or opening hours shown.
- Portfolio / case studies: NONE on the live site. No Saeed Dental Care, no CheckMyDomain, no client names or links. UGC items are labelled example concepts, not client work.
- Testimonials: NONE with real client attribution.

## What was already in place (source)

- Metadata: title, description, metadataBase, canonical "/", Open Graph (title, description, url, type, siteName). No Twitter card, no OG image.
- Schema: ProfessionalService (name, url, logo, email, description, knowsAbout) on the homepage; FAQPage schema matching the visible FAQs.
- No robots.txt, no sitemap.xml — both returned the site 404 page when checked live.
- Favicon: app/icon.png exists in source, so the favicon.ico 404 seen in the browser check is a Next.js routing detail, not a missing icon file. Verify after deploy.

## Fix pack implemented in this clone (NOT yet deployed)

Files changed in `~/workspace/sitesphere-agency-live/` (uncommitted, unpushed — git push credentials are not available in this VM):

1. `app/robots.ts` (new) — allow all, sitemap at https://www.sitesphere.me/sitemap.xml.
2. `app/sitemap.ts` (new) — single URL https://www.sitesphere.me/, weekly, priority 1.
3. `app/layout.tsx` — added keywords (only terms from the site copy), robots index/follow, Open Graph image (logo-mark.png), Twitter summary_large_image card with the same title/description/image.
4. `app/page.tsx` — ProfessionalService schema enriched with telephone +92-315-5741347 and a sales contactPoint (telephone + email, both from the live contact section), plus hasOfferCatalog listing all 8 services with their exact on-page summaries. No address, area, price, social profile, or review was invented.
5. `public/llms.txt` (new) — plain-language facts for AI search/answer engines, grounded only in the live copy: what SiteSphere does, how pricing works (scoped proposal after free audit, no fixed price published), ownership, contact, services, engagements, and the 8 FAQs in short form.

No visible copy, colour, layout, service, or price was changed.

## Keyword / answer map (for AEO + GEO)

- Primary (homepage): web design for local businesses; local SEO; Google Business Profile management; UGC video ads.
- Service answers: each of the 8 services answers "what does SiteSphere do for X?" with the exact summary in the schema above.
- FAQ answers: the 8 on-page FAQs are the answer set. Do not add FAQ schema for questions that are not answered visibly on the page.
- Do NOT target: PKR 15,000, Saeed Dental Care, or CheckMyDomain as SiteSphere offers until/unless the user puts them back on the site — none of them are on the live site.

## Decisions confirmed 1 Nov 2026 (applied to this fix pack)

- Portfolio: nothing for now. No portfolio section was added, and no client is presented as SiteSphere work.
- Target market: Pakistan only, initially. Applied: title/description/keywords now say "in Pakistan", ProfessionalService schema now has areaServed Pakistan, llms.txt states Pakistan. No city was specified, so no city/areaServed below country level and no location pages were added.
- Pricing: no price is fixed for mentioning on the website yet. No price was added anywhere.
- Instagram/Facebook: to be added, but exact profile URLs were NOT supplied and no matching SiteSphere (Pakistan) profiles were found in web search — only unrelated companies with similar names. Footer code and schema slots are ready in `app/lib/site.ts` (INSTAGRAM_URL / FACEBOOK_URL, currently empty so nothing is linked); once the exact URLs are given, fill those two constants and the footer links + schema sameAs appear automatically. Do not guess the handles.

## Still missing / needs a decision from Waseem (do not invent)

1. **Portfolio / proof:** no client work on the live site. Add Saeed Dental Care and/or CheckMyDomain only if he confirms they may be shown as SiteSphere work, with real links and real screenshots.
2. **Location / service area:** no city, address, or service area is stated on the site. The +92 number and Karachi / DHA / Gulberg examples suggest Pakistan, but no areaServed was added to schema because it is not stated. Confirm the city/area to target before adding LocalBusiness address/areaServed or location pages.
3. **Pricing:** no prices on the site. The FAQ says pricing is scoped per proposal. Confirm whether any starting price or range may be published.
4. **Social profiles:** no social links in the footer. Confirm any Instagram/Facebook/LinkedIn URLs before adding sameAs to schema.
5. **Google Business Profile / Search Console:** sitemap must be submitted in Search Console after deploy, and the business profile (if any) checked separately. No Search Console access was available in this check.
6. **Separate pages:** the site is one page. Service and industry pages (e.g. /services/local-seo, /industries/dental-clinics) would help ranking, but only build them if he wants the site to grow beyond one page.

## Deploy + verify (after his OK on the missing items, or to ship the safe fixes as-is)

1. Commit and push these changes from a machine with GitHub access to WaseemRiaz57/sitesphere-agency main (Vercel auto-deploys from main), OR deploy the same tree via Vercel file deploy — do NOT deploy from `~/workspace/sitesphere-new/` (old site).
2. Verify live: /robots.txt returns the robots rules, /sitemap.xml returns the one URL, /llms.txt returns the facts file, and the homepage head shows the Twitter/OG image tags.
3. Validate the schema at schema.org / Google Rich Results Test (ProfessionalService + FAQPage).
4. Submit https://www.sitesphere.me/sitemap.xml in Google Search Console and request indexing for https://www.sitesphere.me/.
5. Re-check in 2–4 weeks: indexing, impressions, and which queries bring traffic; then decide on location/service pages.
