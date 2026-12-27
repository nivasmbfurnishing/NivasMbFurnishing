# NIVAS Journal • Delivery and launch notes

27 December 2026 · main · local production build · no push or deployment

## Audit and editorial strategy

The Next.js App Router builds pages from a typed story registry. The journal index, homepage spread, sitemap and slug generator share that registry. Eight existing stories cover the showroom, curtain selection, styling, sofa textiles, sleep, window controls, flooring and bed linen. All eight URLs and the two homepage features remain in place. Five new guides focus on calculating quantities, understanding estimates and buying gifts. The collection pages retain the showroom and product discovery queries. Existing styling articles remain the starting point for choosing finishes.

The site has one store graph in the root layout, the existing GTM container and Vercel integrations. There is no separate GA4 installation in the code reviewed. The published contents of the GTM container were unavailable. Production robots allow the general crawler and the named search bots. Preview builds intentionally block crawling. The live non-www homepage redirected with HTTP 308 to the www homepage, which returned 200. This check covers the homepage only.

## Search evidence and limits

Local discovery results included [NEXGEN Interiors in Kasidih](https://www.justdial.com/Jamshedpur/NEXGEN-INTERIORS-Near-Durga-Puja-Maidan-Kasidih/0657PX657-X657-260226113625-C3C2_BZDET) and Mittal Furnishing in Bistupur. Directory entries help find shops. The [local curtain listings](https://dir.indiamart.com/jamshedpur/curtains.html) mix piece and metre prices. [Local blind listings](https://dir.indiamart.com/jamshedpur/blinds.html) show different square-foot offers across specifications. Manufacturer pages provide individual dimensions and handling guidance. The guides connect these details to whole-room purchases, billing minima, cutting losses, care and the actual number of settings.

Web search and indexed product listings were available. There was no verified location-specific Google rank capture, autocomplete or People Also Ask export, Search Console access, measured customer behaviour or paid keyword dataset. The mapping below reflects editorial search intent. No search volumes, difficulty, competitor traffic or ranking claims are inferred. Product examples can change. References are linked in each article.

## Article inventory

Counts include introductions, chapter headings, body paragraphs, tables and visible FAQ copy. Captions, navigation, tool labels and source lists are excluded. URLs below are production destinations after deployment. Each page also opens on the local preview.

## Wallpaper Price in Jamshedpur – Designs, Installation Cost and Buying Guide

[Local preview](http://localhost:3199/journal/wallpaper-price-installation-cost-jamshedpur) · [Production URL](https://www.nivasbymbfurnishing.com/journal/wallpaper-price-installation-cost-jamshedpur) · 1,539 words

- Primary query — Wallpaper price in Jamshedpur
- Supporting searches — roll coverage, wallpaper installation cost, wallpaper vs paint, bedroom designs, Sabyasachi
- SEO title — Wallpaper Price in Jamshedpur – Roll & Installation Costs
- Description — Estimate wallpaper rolls, check pattern repeats and compare fitting charges with paint. Plan a bedroom or living room wall before shopping in Bistupur.
- Tool — Counts full drops by wall, trim, straight repeat, reserve, roll yield and optional material price. Rejects rolls shorter than one cut. Offset matches and murals need a separate plan.
- Links — /#home, /journal, /collections/wallpapers, /journal/timeless-luxury-home-furnishing-ideas, /journal/how-to-choose-perfect-curtains-for-your-home, /#contact
- Linked from the journal index, matching collection and /journal/how-to-choose-perfect-curtains-for-your-home, /journal/timeless-luxury-home-furnishing-ideas, /journal/best-home-furnishing-shop-bedsheets-bistupur-jamshedpur
- Images under public — /images/collections/wall-room.webp, /images/collections/garden.webp, /images/collections/floral.webp, /images/collections/grass.webp, /images/collections/consultation.webp
- Sources — [Asian Paints · Nilaya Once Pure White, OW01FO59O75](https://www.asianpaints.com/wall-coverings/wallpaper-for-walls/off-white/nilaya-once-pure-white-OW01FO59O75.html), [Wallpaperdirect · Preparing and hanging a paste-the-wall covering](https://blog.wallpaperdirect.com/hanging-paste-the-wall-wallpaper/)

## Curtain Prices in Jamshedpur – Fabric, Stitching and Installation Costs

[Local preview](http://localhost:3199/journal/curtain-price-stitching-cost-jamshedpur) · [Production URL](https://www.nivasbymbfurnishing.com/journal/curtain-price-stitching-cost-jamshedpur) · 1,543 words

- Primary query — Curtain price in Jamshedpur
- Supporting searches — stitching charges, cloth per metre, six-foot track, blackout lining, 2 BHK and 3 BHK budgets
- SEO title — Curtain Prices in Jamshedpur – Fabric & Stitching Costs
- Description — Calculate curtain fabric for a six-foot window, compare lining, stitching and track charges and plan a practical budget for a 2 BHK or 3 BHK in Jamshedpur.
- Tool — Rounds widths per rail and multiplies by cut length. Adds the total stitching and installation amounts once. Plain vertical cuts only.
- Links — /#home, /journal, /curtains-jamshedpur, /journal/how-to-choose-perfect-curtains-for-your-home, /journal/motorised-blinds-and-window-styling-guide-indian-homes, /journal/window-blinds-price-jamshedpur, /#contact
- Linked from the journal index, matching collection and /journal/how-to-choose-perfect-curtains-for-your-home, /journal/motorised-blinds-and-window-styling-guide-indian-homes, /journal/window-blinds-price-jamshedpur
- Images under public — /images/curtains.webp, /images/windows.webp, /images/merlot-drapes.webp, /images/collections/window.webp, /images/embroidery.webp
- Sources — [IndiaMART · Curtain listings in Jamshedpur](https://dir.indiamart.com/jamshedpur/curtains.html), [IKEA India · Ready-made sheer curtain packs and dimensions](https://www.ikea.com/in/en/cat/net-sheer-curtains-700221/)

## Window Blinds Price in Jamshedpur – Roller, Zebra, Roman and Motorised Blinds

[Local preview](http://localhost:3199/journal/window-blinds-price-jamshedpur) · [Production URL](https://www.nivasbymbfurnishing.com/journal/window-blinds-price-jamshedpur) · 1,535 words

- Primary query — Window blinds price in Jamshedpur
- Supporting searches — roller vs zebra, Roman, motorised systems, office blinds, minimum billing area
- SEO title — Window Blinds Price in Jamshedpur – Types & Calculator
- Description — Work out billable area and compare roller, zebra, Roman and motorised blinds in Jamshedpur. Check minimum charges, privacy and fitting before ordering.
- Tool — Converts cm, inches or feet and applies the minimum per blind. The selected system needs its own entered rate. Extras are entered as one total.
- Links — /#home, /journal, /blinds-jamshedpur, /journal/motorised-blinds-and-window-styling-guide-indian-homes, /journal/how-to-choose-perfect-curtains-for-your-home, /journal/curtain-price-stitching-cost-jamshedpur, /#contact
- Linked from the journal index, matching collection and /journal/how-to-choose-perfect-curtains-for-your-home, /journal/motorised-blinds-and-window-styling-guide-indian-homes, /journal/curtain-price-stitching-cost-jamshedpur
- Images under public — /images/collections/blind-room.webp, /images/blinds.webp, /images/collections/venetian.webp, /images/collections/zebra.webp, /images/collections/window.webp
- Sources — [IndiaMART · Jamshedpur blinds listings and billing units](https://dir.indiamart.com/jamshedpur/blinds.html), [IKEA India · Roller blind sizes and block-out options](https://www.ikea.com/in/en/cat/roller-blinds-700223/)

## How Much Fabric Is Required for a Sofa? 3-Seater, 5-Seater and L-Shaped Sofa Guide

[Local preview](http://localhost:3199/journal/sofa-fabric-requirement-calculator) · [Production URL](https://www.nivasbymbfurnishing.com/journal/sofa-fabric-requirement-calculator) · 1,585 words

- Primary query — How much fabric is required for a sofa
- Supporting searches — three-seater, five-seat sets, L-shaped modules, upholstery width, repeat
- SEO title — Sofa Fabric Calculator – 3, 5 and L-Shaped Sofa Guide
- Description — Estimate sofa upholstery fabric in metres from panel dimensions, cushions, fabric width and pattern repeat. Compare a three-seater with a five-seat set.
- Tool — Plans frame rows and loose cushion surfaces with a stated 25% cutting reserve. This is a planning model, not a trade standard. Validate with an upholsterer.
- Links — /#home, /journal, /sofa-fabric-jamshedpur, /journal/best-sofa-fabric-indian-homes-upholstery-guide, /journal/timeless-luxury-home-furnishing-ideas, /#contact
- Linked from the journal index, matching collection and /journal/timeless-luxury-home-furnishing-ideas, /journal/best-sofa-fabric-indian-homes-upholstery-guide
- Images under public — /images/upholstery.webp, /images/collections/settee.webp, /images/velvet.webp, /images/journal-living.webp, /images/collections/consultation.webp
- Sources — [Modern Fabrics · Yardage chart for upholstery and slipcovers](https://www.modern-fabrics.com/fabric-yardage-chart), [Fabric & Supply · Upholstery yardage, fabric widths and allowances](https://fabricandsupply.com/pages/yardage-estimator)

## Premium Dinner Sets in Jamshedpur – Noritake, Luxury Crockery and Wedding Gifts

[Local preview](http://localhost:3199/journal/premium-dinner-sets-crockery-jamshedpur) · [Production URL](https://www.nivasbymbfurnishing.com/journal/premium-dinner-sets-crockery-jamshedpur) · 1,537 words

- Primary query — Premium crockery shop in Jamshedpur
- Supporting searches — Noritake dinner sets, porcelain, bone china, wedding and housewarming gifts
- SEO title — Premium Dinner Sets & Crockery in Jamshedpur | NIVAS
- Description — Compare Noritake porcelain, bone china and dinner sets for four, six or eight. Plan place settings and choose wedding or housewarming gifts in Bistupur.
- Tool — Uses household size, occasion, use, material, aesthetic and budget. Divides the spending limit per diner and suggests a piece list. It does not query stock or guarantee affordability.
- Links — /#home, /journal, /collections/crockery, /journal/nivas-home-furnishing-store-bistupur-jamshedpur, /journal/timeless-luxury-home-furnishing-ideas, /collections/home-decor, /#contact
- Linked from the journal index, matching collection and /journal/nivas-home-furnishing-store-bistupur-jamshedpur, /journal/timeless-luxury-home-furnishing-ideas
- Images under public — /images/tableware.webp, /images/showroom/porcelain.webp, /images/collections/china.webp, /images/dining.webp, /images/collections/glass.webp
- Sources — [Noritake India · Eternal Palace Platinum, pattern 1717](https://www.noritakeindia.com/eternal-palace.html), [Noritake India · Caring for porcelain dinnerware](https://www.noritakeindia.com/porcelain-dinnerware-tips.html), [Noritake · Product care and use by finish](https://noritakechina.com/product-care-and-use)

## Implementation and verification

- All five guides render on the server and include one H1, NIVAS attribution, date, reading time, contents anchors, a comparison table, five native FAQ disclosures, a linked collection, related reading, topic-specific WhatsApp text and a Maps destination. The article template uses the existing display and body fonts. The new CSS reuses the wine, ivory and linen palette.
- BlogPosting and WebPage reference the existing HomeGoodsStore by its canonical identifier. BreadcrumbList has its own identifier. The article graph includes publication and modification dates, author, publisher, reading time, count, citations and images. No commercial offer, rating, review or FAQ rich result markup was added.
- New articles use existing WebP images for social metadata to avoid missing JPEG URLs. Next Image reserves space and preloads the cover. Other article photos load lazily. Existing showroom photos are identified in captions. The editorial room studies are illustrative.
- Lint, TypeScript without emit, production build and five Node calculation tests passed. Re-run with `npm run lint`, `npx tsc --noEmit --incremental false`, `npm run build` and `node --test tests/journal-estimates.test.mjs` on Node 24. Node may warn about inferring the module type when loading TypeScript in the standalone test.
- Local production checks found 26 sitemap entries and 13 article routes. All returned HTTP 200. All journal routes appeared on the journal index, had rendered HTML, unique titles and descriptions, www canonicals, social image references and parseable JSON-LD. Checked 23 distinct local article link paths, guide fragments, image files and return links from the five collection pages. No duplicate article titles or descriptions were found. This does not establish site-wide content uniqueness across the web.
- Chromium checks covered 375 and 1440 px widths, labelled fields, FAQ interaction, valid and invalid calculations, one keyboard path from the contents to the first field and no horizontal page overflow. No hydration error was observed. A standard local server cannot serve the Vercel analytics and speed scripts. Those returned 404 locally. The repeat run isolated those scripts and external requests, and recorded no other console errors. No messages were sent.
- In that short unthrottled local run, initial LCP observations ranged from 32 to 48 ms and observed CLS was 0 before interaction. These are preliminary browser readings with integrations isolated, not field measurements. INP was not measured. Targets for deployed mobile and desktop traffic are LCP below 2.5 s, INP below 200 ms and CLS below 0.1. Full accessibility, external schema validators, production indexing and real-world performance remain unverified.

## Tracking

The existing data layer receives journal_view, journal_scroll_50, journal_scroll_90, calculator_used, calculator_completed, journal_whatsapp_click, journal_get_directions_click, journal_collection_click and journal_related_article_click with article_slug and article_category. Browser checks observed each once per tested flow. Scroll and tool milestones fire once per page mount. Existing generic contact events are retained. Do not count both the generic event and its article-specific counterpart as separate conversions. Calculator values and customer messages are excluded from these custom payloads.

## Owner review and launch

1. Confirm current availability, any retail rates, trade minima, installation and stitching terms. All price fields start blank. Approved defaults belong in `src/data/estimates.ts`. Keep the dated market examples separate. Confirm published business hours, image permissions and launch dates before release.
2. After approval and deployment, verify 200 responses, www redirects, canonicals, robots and absence of noindex on each live path. Check social image previews and validate the live article graphs in Rich Results Test and Schema Markup Validator.
3. In Search Console, submit [the sitemap](https://www.nivasbymbfurnishing.com/sitemap.xml). Inspect each new URL, run the live test, check rendered text and request indexing. Follow Page indexing for exclusions and Google-selected canonicals.
4. Test GTM Preview with consent settings, confirm the event mappings in GA4 DebugView and check custom dimensions. No GA4 property, GTM container or consent settings were changed remotely.
5. Compare impressions, clicks, CTR, query overlap and position by URL after four and eight weeks. Review mobile Core Web Vitals once field data is available. Compare planner completions with direction and WhatsApp clicks without assuming that a click equals a sale.

## File inventory

-  M src/app/journal.css
-  M src/app/journal/[slug]/page.tsx
-  M src/app/journal/page.tsx
-  M src/components/collections/LocalCollection.tsx
-  M src/content/journal/bistupur.ts
-  M src/content/journal/blinds.ts
-  M src/content/journal/curtains.ts
-  M src/content/journal/furnishing.ts
-  M src/content/journal/upholstery.ts
-  M src/content/local-pages.ts
-  M src/data/journal.ts
-  M src/lib/gtm.ts
- ?? src/components/journal/JournalEvents.tsx
- ?? src/components/journal/Planner.tsx
- ?? src/content/journal/blinds-guide.ts
- ?? src/content/journal/curtains-guide.ts
- ?? src/content/journal/tableware-guide.ts
- ?? src/content/journal/upholstery-guide.ts
- ?? src/content/journal/wallpapers-guide.ts
- ?? src/data/estimates.ts
- ?? tests/journal-estimates.test.mjs
- New delivery report in docs/journal-guides.md
