# Dada Perfume | Antigravity implementation brief v2

**Private AXTREVA demo • Surat, Gujarat • 20 December 2026**

## Start here

Open the existing Dada-Perfume workspace. Read this entire brief and inspect the actual components and data before editing. Implement the changes in the current app, run the checks, and report the results. Treat the findings as a baseline and recheck anything that may have changed. If reading the ZIP, extract its folder as reference material. The archive contains the brief and images only. Work in the original project and resolve code paths from its root.

**Goal** — A Gujarati-speaking shopper can choose AD Special and Dubai Night on a phone, adjust amounts, add a delivery PIN, and review one accurate WhatsApp message. The shop confirms sizes, price, stock and courier charges. A visitor can also find either Surat branch without having to place an order.

- **First milestone** — Complete sections 1–6, protect existing data and run the relevant checks in section 9. This is the client presentation.
- **Second milestone** — Complete sections 7–9 for reliable admin operations. Keep production deployment, paid services, real WhatsApp sends, live payments and public indexing outside this work.
- Preserve React 19, Vite, TypeScript, Tailwind, Zustand persistence, React Query, i18next, Express, Zod, local demo JSON and the MongoDB production path. Keep current routes and API compatibility. Avoid a rewrite.
- Work on source files. Preserve the earlier static site and backup. Never reset the user's catalogue, orders, accounts or enquiries. Use a separate disposable store for all writes during testing. Keep credentials out of commits and screenshots.

## Catalogue update from the seller’s Instagram comment

**This revision takes priority over the original three-product audit.** The user supplied a screenshot of a comment by @ashish_dhola_ marked Author. Use these listed prices for the private preview, subject to confirmation before live orders. The posting date and current stock are unknown. The included [catalogue data](Dada-Perfume-Catalogue.json) is a reference fixture, not a database replacement.

| Seller listing | 60 ml | 100 ml | Suggested wording based on the Gujarati comment |
|---|---:|---:|---|
| AD Special | ₹699 | ₹999 | Cool and sweet, described as Ashish Dhola’s signature scent. |
| Dubai Night | ₹799 | ₹1199 | For people on the move throughout the day. |
| Arabic | ₹799 | ₹1199 | A cool scent for parties and functions. |
| Cool Mind | ₹799 | ₹1199 | A cool scent suggested for office wear. |
| Dada Musk Rizali | ₹999 | ₹1499 | A light fragrance suggested for warm, active days. |
| Imezinaton | ₹999 | Unlisted | The seller describes a changing scent. Confirm the exact product name. |

### Implementation rules for the updated demo

1. Keep six source entries and eleven price points in the fixture. The final name reads **Imezinaton**. It may refer to the existing Imagination, but the screenshot does not establish that. Keep the sixth entry in a private review state until the owner confirms the label. Do not merge it, attach its price to Imagination, publish a duplicate or invent a 100 ml price. Retain the existing Imagination record with price on request. If confirmed as the same item, preserve the existing slug and add the single 60 ml variant. Otherwise request a separate approved name and image.
2. Match the first two perfumes by their existing slugs. Prepare Arabic, Cool Mind and Dada Musk Rizali for the private demo. Use restrained, text-only cards where photos are missing. Keep the existing three concept photos tied to their original products. No other bottle is a substitute.
3. Show “From ₹699” on the AD Special card, then an explicit 60 ml or 100 ml selector in Quick View and product details. Require size selection before adding or drafting a specific order. Update the visible price, bag, wishlist transfer and WhatsApp message together. Use stable variant IDs and integer paise. Never turn a historical placeholder into a selected size automatically. Preserve historical orders. Keep unknown stock separate from sold out and hide unverified quantity counts.
4. Show the merchandise subtotal and say “Courier charge to be confirmed”. For example, one 60 ml AD Special at ₹699 and two 100 ml Dubai Night at ₹1,199 each give **₹3,097** before delivery. Check all 11 values against the table. Handle the pending identity in fixture tests without exposing it publicly.
5. The comment lists **+91 97379 13964** for parcels and the main branch as **96, Bhakti Nandan Sector 4, opposite ABC 2, Mota Varachha, Surat**. Existing copy mentions ABC Circle. Keep the common address and ask the owner which landmark and map pin to use. Do not change Katargam based on this comment.
6. Treat 44% oil, 48 hours on clothing, six changing scents, the ₹54,000 comparison and sweat-related claims as seller statements requiring confirmation. Do not present them as guaranteed performance, a discount, an MRP or a medical benefit. Do not infer fragrance notes from bottle colour.
7. Re-run the quiz after entering the new data. Use owner-approved occasions and scent descriptors only. A budget match alone is insufficient. Check each eligible size against the shopper’s budget, including the second size. Keep the consultation option when evidence is incomplete.
8. Keep the screenshot private. The owner should confirm spellings, price validity, packaging, availability, dispatch terms and rights to photos before public launch.

## 1. Visual direction and reference photos

### Proposed homepage

![Proposed full-width hero with live headline placement on the left and the amber Dada bottle on the right](docs/dada-hero-concept.png)

The mockup shows composition and typography. Render the heading, text and links as accessible, translatable HTML. Use the clean image below as the background. Never use the mockup with its baked-in text as a website asset.

![Clean amber Dada Perfume hero with dark space for the headline](client/public/assets/hero/hero-main.jpg)

**Suggested English copy**

- Eyebrow — DADA PERFUME · SURAT
- Heading — The scent *of Surat.*
- Copy — Explore our fragrances. Choose a size and check delivery on WhatsApp.
- Primary link — Explore collection → `/collection`
- Secondary link — Ask on WhatsApp → localised general enquiry
- Suggested Gujarati — **સુરતની સુગંધ.** • કલેક્શન જુઓ • WhatsApp પર પૂછો
- Suggested Hindi — **सूरत की खुशबू।** • कलेक्शन देखें • WhatsApp पर पूछें

Keep the current dark palette, warm amber light and restrained gold. Use the existing tokens in `client/src/styles/tokens.css`. Use ivory #F8F5EF on near-black #0B0B0B, charcoal #12100F for secondary sections, champagne #C6A66B for emphasis and dark text on gold buttons. Keep Cormorant Garamond for English headings, Manrope for body and Noto Sans Gujarati/Devanagari for regional text. Avoid forced uppercase and spaced letters in Indic scripts. Check contrast and wrapping with actual translations. Respect reduced motion in CSS and Motion components.

### Product photography

| AD Special | Dubai Night | Imagination |
|---|---|---|
| ![AD Special, smoky dark glass with a faceted metallic cap](client/public/assets/products/ad-special/main.jpg) | ![Dubai Night, black bottle with a cylindrical gold cap](client/public/assets/products/dubai-night/main.jpg) | ![Imagination, clear glass with a pale label and gold cap](client/public/assets/products/imagination/main.jpg) |
| `ad-special` | `dubai-night` | `imagination` |

These are existing concept photos. Keep the preview disclosure visible. Never imply that a generated bottle, its size or its packaging is final. Render from `/assets/products/<slug>/main.jpg` in the app. The Markdown paths above point to the source files. Preserve the 3:4 ratio, show the full label and use consistent framing. One correct photo per product is enough.

### Earlier design reference

![Earlier warm full-width Imagination hero, for layout inspiration only](client/public/assets/legacy/hero.webp)

Borrow the strong local headline and large bottle composition. Use the current clean hero and consistent bottle set in the live design. Keep the earlier identity separate.

## 2. Use the right demo and protect data

1. Inspect `README.md`, `START-PROJECT.bat`, `Open-on-Desktop.cmd`, root package scripts and `client/vite.config.ts`. The current React app is in `client/` and the Express API in `server/`. Root `dist/` is the earlier static demo. The current build goes to `client/dist/`.
2. Make the primary Windows launcher start from its own directory, check dependencies, detect occupied ports and report failures clearly. Open the browser only when the intended API and storefront are ready. Clearly label the earlier export as legacy and preserve it. Keep one obvious entry point in the README.
3. Start locally with `npm run dev` from the project root. Verify [API health](http://localhost:5000/api/health) returns demo mode with payments disabled. Open the [storefront](http://localhost:5173) and [admin](http://localhost:5173/admin). For local development use the Vite proxy for `/api` and `/uploads`.
4. Before migrations, preserve a private backup of affected records outside the public web root. In `server/src/services/demoStore.ts` allow an isolated test directory. The existing tests insert an example enquiry. The demo seed resets saved data. Never run `npm run seed` on a working demo store to refresh photos.
5. Update `server/src/seeds/demoData.ts` for fresh installs and handle existing records separately. Apply only targeted, repeatable changes to known placeholder paths. Preserve custom uploads and unrelated edits. If stored JSON is malformed or a write fails, surface the failure and keep the previous data intact.

## 3. Storefront and responsive layout

**Edit** `client/src/pages/HomePage.tsx`, `CollectionPage.tsx`, `ProductDetailPage.tsx`, `StoryPage.tsx`, `VisitUsPage.tsx`, layout components and `client/src/index.css`.

| Area | Required change | Acceptance check |
|---|---|---|
| Header | Prioritise collection, consultation, stores, language and bag. Keep search and wishlist accessible. Collapse navigation before it gets crowded. | At 1024 px links no longer crowd the logo or switcher. Mobile language selection is easy to find. |
| Hero | Use the composition above. Use the banner’s locale-specific headline, subtitle and mobile source where supplied. Use a phone crop or compact image above copy. | At 360 × 640 the main button is fully visible. At tablet widths the fixed header does not cover the image or headline. |
| Collection | Show the featured trio early and link to the expanded collection. Use featured data intentionally. Shorten the search placeholder to “Search fragrances”. Use one price label and concise approved copy. | Card actions stay visible and aligned. No clipped copy or duplicated requests for the same price. |
| Product | Put name and price before the large gallery on mobile. Keep quantity, real variants, save, share and WhatsApp accessible. Reset gallery, variant and quantity on slug change. | Product identity visible without scrolling. Bottom action bar respects safe areas and clears the footer. |
| Consultation | A compact preference prompt follows the collection. Category links that open WhatsApp should say “Ask about Oud” etc. | No category promises filtered products when it opens a message. |
| Story and social | Keep a brief Surat story. Remove follower names, profile UI and reposted screenshots from story, gallery and store cards. Use approved media only. Hide empty sections. | No Instagram interface fragments. Real approved reels link to their specific posts. |
| Stores and FAQ | Show both branches, address, call, copy, map and WhatsApp. Keep a short FAQ on price, courier and confirmation. | Both branches remain usable without images. Each button targets the intended branch. |
| Footer | Use store data consistently. Keep the public footer small, remove the public Admin link and local setup instructions from customer pages. Retain the protected admin route. | AXTREVA credit follows the existing approval setting. No invented testimonials or business claims. |

**Photo defect** — Hovering over AD Special revealed a bottle labelled Dubai Night. All three galleries reference `/assets/legacy/catalog.webp`. In `components/products/ProductCard.tsx` use a secondary photo only if it belongs to the same fragrance. Remove that shared strip from individual galleries, including existing demo data. With one image, keep the photo stable and hide redundant thumbnails. Check cards, Quick View, detail, fullscreen, search, wishlist and bag.

**Stores** — Mota Varachha and Katargam currently reuse the same Instagram screenshot. Remove these references wherever displayed, including `/assets/instagram/store.webp` and unsuitable posts. Keep address-only cards until there are approved photos for each branch. Current Maps links are searches. Label them accordingly until exact pins are supplied. Keep phone numbers as configured. If WhatsApp is centralised, include the selected branch in the draft. Copy the displayed localised address and report success only after the clipboard write succeeds.

## 4. Repair the bag, wishlist and WhatsApp handoff

Start with `client/src/store/useBagStore.ts`, `components/cart/BagDrawer.tsx`, `WishlistDrawer.tsx`, `components/products/QuickViewModal.tsx`, `ProductCard.tsx`, `pages/ProductDetailPage.tsx` and `utils/whatsapp.ts`.

1. **Wishlist transfer.** Save AD Special, open Saved Fragrances, choose Move to Bag, then add AD Special from the card. The old flow leaves two dialogs open and sends two lines because the wishlist inserts variant ID `default`. Resolve the current catalogue variant first. Ask for a size if there are multiple valid choices. Merge by product ID and real variant ID, remove the saved item only on success and show only the bag. Keep different sizes separate. Subscribe the heart to the actual saved state and expose its pressed state. Migrate persisted placeholder entries safely.
2. **Quantity.** The product page accepted 11 when demo stock was 10. Pressing plus in the bag then reduced it to 10. Share one validation rule across first add, repeat add, quantity edits and enquiry creation. Enforce verified availability, treat zero as zero and disable unavailable variants. For unverified stock, show availability on request and use a consistent enquiry limit without claiming real stock. Revalidate saved items on load. Explain any adjustment.
3. **PIN.** The bag accepted “39”. An empty PIN is valid. Otherwise require exactly six digits, preserve it as a string, show a translated inline error and block invalid drafts. Apply the same rule to contact and server validation. Clear old delivery details when the selection is cleared.
4. **Message.** Use the configured WhatsApp number and encode the text once. Include the product, confirmed size where available, quantity, known prices, optional PIN and a request for the final total. Avoid “Size & Price on Request” as a literal bottle size. Omit unknown prices from totals. Use one tap to open a draft and leave sending to the customer. A WhatsApp click never creates a paid or confirmed order.
5. **Dialogs.** At 320 × 568 the close button was above the screen and actions were cut off. Use an internally scrollable panel bounded by the dynamic viewport, a reachable close button, focus management, Escape, scroll lock and focus restoration. Apply this to Quick View, search, bag, wishlist and fullscreen images. Prevent multiple active panels. Hide or move the desktop floating WhatsApp link when it covers card actions. Test keyboard and touch.

**Example Gujarati draft for the two-item check**

> જય કષ્ટભંજન દેવ 🙏  
> દાદા પરફ્યુમ, મને આ બે પરફ્યુમ વિશે માહિતી જોઈએ છે.  
> AD Special 60 ml × 1 — ₹699  
> Dubai Night 100 ml × 2 — ₹2,398  
> કુલ રકમ ₹3,097 (કુરિયર ચાર્જ સિવાય)  
> ડિલિવરી પિનકોડ 395006  
> કૃપા કરીને સ્ટોક અને કુરિયર ચાર્જ સહિતની અંતિમ રકમ જણાવશો. આભાર.

Use the existing greeting only where appropriate. Verify drafts in all three languages by decoding the URL in tests. Do not send a real message.

## 5. Consultation and language

**Baseline** — A browser run and evaluation of 6 × 7 × 4 × 3 × 5 = 2,520 answer combinations produced zero product matches. The original demo lacked usable family, occasion and price information. Intensity alone cannot meet the current minimum evidence threshold.

- Change the current quiz label to **Personal Fragrance Consultation**. Explain that the Surat team will review the answers. Keep the `/quiz` route. Use a compact progress indicator, back, restart and an editable answer summary. Primary action — **Send preferences on WhatsApp**.
- In `client/src/pages/QuizPage.tsx` keep stable option IDs separate from translated text. Translate answers, budgets, errors, summaries, message labels and category names. Send a consistent API payload in all languages. Update `server/src/validators/schemas.ts` and `services/recommendationService.ts` together if changing values. Keep compatibility with existing data.
- Do not lower the threshold merely to produce a recommendation. Score only verified attributes and eligible variants. Ignore unknowns, show short evidence-based reasons for genuine matches, and keep the consultation fallback. Use “shopping for” in the consultation message. Explain its effect if it later changes scoring.
- In `client/src/locales/{en,gu,hi}.json`, cover product sizes, buttons, forms, footer, store labels, search, accessibility labels and validation. Preserve working Gujarati and Hindi greetings. Inspect UTF-8 in the browser. Some PowerShell output displayed misleading question marks during the audit.
- Search should recognise product names and local aliases such as “દુબઈ” and “दुबई”. Search the localised descriptions too. Use the same matching rules in demo and production, treating typed text literally. Debounce searches and distinguish loading, no results and request failure.

## 6. Reliability, speed and discoverability

- **Failure states** — Simulating HTTP 503 produced an empty homepage collection and a misleading “Fragrance Not Found” page. Preserve HTTP status in `client/src/services/api.ts`. Only show missing product copy on 404. For failed requests offer retry and a relevant WhatsApp fallback. Preserve form and quiz answers. Show loading and empty states on home, stores, collection and search.
- **Contact** — Link labels to fields and validate plausible phone digits rather than punctuation alone. In demo mode confirm the enquiry was saved locally without implying delivery to the shop. Provide a prefilled WhatsApp option. Keep customer data out of public responses and screenshots.
- **Performance** — Hero and three JPEGs total about 2.13 MB. Generate responsive AVIF/WebP derivatives from the existing originals, keep JPEG fallbacks, set width and height, use appropriate sizes and prioritise only the first hero image. Lazy-load below-fold images. Retain route splitting. Compare network bytes and mobile rendering before and after under the same test settings.
- **SEO and sharing** — Keep noindex and the demo robots restrictions. Give routes meaningful titles, descriptions, canonical links and absolute share images for the approved domain. Ensure shared product URLs work on direct navigation and refresh. For launch, provide crawler-readable metadata, a sitemap and accurate business/product structured data. Omit unconfirmed prices, reviews, opening hours and offers. Keep settings and generated metadata consistent. No public indexing until approval.

## 7. Admin and inventory before real orders

Inspect `client/src/pages/AdminPage.tsx`, `server/src/routes/adminRoutes.ts`, `server/src/models/index.ts`, `server/src/services/demoStore.ts` and the validators. These are actual observations from an isolated demo copy. The production database was not tested.

| Reproduction | Observed behaviour | Required result |
|---|---|---|
| Confirm one unpriced AD Special (original fixture) | ₹0 order, stock 10 → 9 | Require the agreed price before confirmation. Save as an enquiry otherwise. |
| Cancel before dispatch | Stock stayed at 9 | Restore once. Repeating the cancellation must have no further effect. |
| Reopen Products after changes | UI still showed 10 | Refresh affected admin and storefront queries immediately. |
| Reject line two after a valid first line | First product stock in memory dropped 9 → 8 | Reject the entire operation and preserve stock, orders and history. |
| Submit a courier request with PIN and perfume | Both missing from the admin list | Display both, plus time, status, message and a user-initiated reply link. |

### Implementation requirements

- Support multiple order lines and actual variants, agreed unit prices, quantities, shipping details, courier charge, payment status, notes and a visible calculated total. Use integer paise for money. Recompute totals server-side. Require explicit confirmation and prevent duplicate submission.
- Validate the entire order and aggregate quantities per variant before changing anything. Reject missing, archived, unavailable or insufficient-stock items. Save a staged copy in demo mode, and ensure a failed write cannot produce a false success. In MongoDB use a transaction and conditional stock updates for the order, stock and inventory movements. Verify transaction support in the target setup.
- Record variant IDs and immutable item details on orders. Deduct once on confirmation. Define permitted status transitions and record history. Restore eligible cancelled stock once. For returns, require a deliberate restock decision. Prevent repeated or concurrent updates from double-counting. Refresh dashboard, orders, products, product details and search caches.
- Add product editing through the existing PATCH route. Support images, sizes, SKU, price, stock, availability, translations, family, occasion, intensity, confirmed notes and publication status. Replace the AD Special default for new products with a neutral placeholder or require an upload. Validate before publishing. Confirm archive operations and allow restoration.
- The Reviews tab currently reports a count. Add moderation controls for genuine, permission-cleared reviews using the existing API. Hide unapproved or empty reviews publicly. Keep the real client in control of footer credit and brand settings.
- Keep admin setup instructions in the README. Keep authentication on every admin operation. Confirm sign-in, session refresh and sign-out with a disposable account. Test deployment cookies, API origin, file uploads and direct links on the intended staging domains. Keep secrets on the server. Do not enable payments or deploy.

## 8. Client approval and photo checklist

| Request from Ashish Dhola | Temporary demo treatment |
|---|---|
| Approved wordmark, logo and packaging | Keep the typographic mark and label every concept clearly. |
| Front, side and boxed photo per fragrance, ideally 3:4 with consistent lighting | Keep one correct concept image per item. Avoid the shared trio as a second image. |
| Wide hero and a mobile portrait crop with space for live text | Use the supplied amber concept and responsive positioning. |
| Branch exterior and counter photo for Mota Varachha and Katargam, plus exact Maps pins, hours and contact routing | Use address cards, call links and labelled Maps searches. |
| Approved Instagram reel URLs and clean packaging or dispatch photos | Hide unavailable media. Avoid follower details and private screenshots. |
| Per-product sizes, INR prices, SKU, availability, scent notes, concentration, intensity and wear claims | Use the listed demo prices above. Show price on request for unknown entries. Never assign an unverified 200 ml size to a product. |
| Courier coverage, fees, delivery time, payment and return terms | Ask for a PIN and confirm with the shop. |
| Genuine reviews, publication permission, developer credit and launch approval | Keep unapproved reviews hidden and the site private. |

## 9. Verification and handoff

Run these commands from the project root with demo data isolated first. Do not run the existing API suite against the working shop data.

```sh
npm run lint
npm run test
npm run build
npm run dev
```

The original 7 API tests and 3 helper tests passed. The isolated Windows build needed Vite’s runner configuration loader after a permission error with the default loader. If it recurs, capture the exact failure and use the supported runner for the Vite build. Report any workaround separately. Preserve the TypeScript checks.

### Regression checklist

- [ ] Test at 320 × 568, 360 × 640, 390 × 844, 768 × 1024, 1024 × 768, 1366 × 768 and 1440 × 900. Check portrait, landscape, long translations and keyboard focus.
- [ ] Capture clean local before/after views of hero, collection, product, Quick View, bag, consultation and stores. Use fake data only. Check image labels on every hover and thumbnail.
- [ ] Add the same variant from wishlist and card. Expect one line, correct quantity, one panel and a reactive heart. Refresh to check persistence. Test two distinct sizes separately.
- [ ] Check unavailable, zero, one, maximum, above maximum and unknown stock. A plus action never reduces quantity. Check empty, partial and six-digit PINs.
- [ ] Decode English, Gujarati and Hindi WhatsApp drafts. Match receiver, names, quantities, prices when known and PIN. No duplicated lines or invented totals. No message sent.
- [ ] Exercise every quiz path programmatically with provisional data and verified fixtures. Test no-match and genuine match. Confirm local-language options and search aliases.
- [ ] Simulate API 404, 503 and offline states. Verify retry, correct messages and retained inputs.
- [ ] Submit a test courier enquiry and verify complete details in admin. Edit a product and verify updates without stale caches. Verify failed image upload and duplicate slug display actionable errors.
- [ ] Test unpriced confirmation, mixed-order failure, repeated cancellation, concurrent last-unit orders and failed persistence. Restart the isolated server and confirm consistent saved state.
- [ ] Verify original data remains intact, no credentials or private screenshots are included and indexing is still disabled. Update README, asset sources, test report, admin guide and launch notes to match actual behaviour.

### Client rehearsal

1. Start the React site, select Gujarati and introduce the Surat collection.
2. Add AD Special 60 ml and Dubai Night 100 ml. Change Dubai Night to two bottles and enter the example PIN 395006.
3. Open the message preview and verify both products appear once with a ₹3,097 subtotal. Stop before sending.
4. Show how the shop receives preferences for a consultation and how visitors find either branch.
5. Ask for the approved product data and photographs. Show admin ordering only after its checks pass.

### Required final response from Antigravity

Summarise the changes by milestone, list files changed, report test results and failed checks, include local preview instructions and clean screenshots, and identify remaining client approvals. Clearly separate locally verified behaviour from any untested production assumptions. Do not claim deployment or payment readiness without verification.

