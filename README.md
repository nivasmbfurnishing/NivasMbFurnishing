# NIVAS by MB Furnishing

A Next.js App Router site for the Bistupur showroom and The NIVAS Journal. Work is local to `temperory`. Publishing is a separate decision.

## Local development

Use the Node version supported by the installed Next.js release. The homepage was tested with Node 24.

```sh
npm ci
npm run dev
```

Visit [localhost](http://localhost:3000). Run `npm run lint`, `npx tsc --noEmit` and `npm run build` for release checks. `npm start` serves the production build locally.

## Changing the seasonal banner

1. Place a wide photo with a light background and the subject on the right under `public/images/`. Choose a new filename when replacing an image so browsers fetch the update.
2. Edit [campaign.ts](src/config/campaign.ts). Set `image` to the public path, for example `/images/christmas-ivory.webp`. Update `alt`, `eyebrow`, `title`, `accent` and `description`. The accent appears in burgundy italics.
3. Set `button` and `href` for the main action. The optional `whatsappLabel` opens the showroom chat. Use an empty string to hide that second action.
4. Set `enabled` to `false` between campaigns. The hero scroll link skips directly to Our Story when disabled.

The campaign has no automatic end date. Review the desktop and mobile layouts before publishing. The current in-store Christmas sale includes no specific dates, rates or discount claims.

## Navigation and interaction

The velvet curtain runs once from first paint for 2.33 seconds. The hero cycles through the living room, bedroom and dining room every 5.5 seconds with a 1.35-second crossfade. The timer resets after manual navigation and stops when the tab is hidden or the hero leaves view. Visitors can pause and resume the slideshow. Reduced motion skips the curtain and keeps manual navigation.

The header, mobile menu and footer share `navigation` in [site-config.ts](src/config/site-config.ts). Keep its entries in the same order as the sections in [page.tsx](src/app/page.tsx). Collections and rooms use native page scroll positions with sticky frames. Reduced motion and windows under 530 pixels tall use manual selection. The partner and reel strips wrap in both directions. Both strips pause for pointer interaction and keyboard focus. The reel strip also pauses while the viewer is open. System reduced motion disables automatic scrolling.

## Publishing in The NIVAS Journal

1. Add a typed story to [src/content/journal](src/content/journal) and register it in [stories](src/data/journal.ts). The first two entries feature on the homepage. The [Journal index](http://localhost:3000/journal) lists every entry.
2. Use a stable lowercase slug and accurate publication and modification dates. Set the SEO title, description, headline, subtitle and introduction. Photographs in each spread reference the named entries in [collections.ts](src/data/collections.ts). The optional collection link uses a matching collection ID.
3. Add a text-free cover at `public/images/<cover.id>.webp` and a 1200 × 630 social crop with the same name and a `.jpg` extension. Supply accurate alt text and update the illustration disclosure if the image source changes.
4. Build and inspect the new route. Static paths, canonical URLs, structured data, sitemap entries and estimated reading times come from the same record. Reading time uses 225 words per minute, rounded up.

The window guide uses [IKEA’s layering guidance](https://www.ikea.com/in/en/rooms/bedroom/how-to/bedroom-curtain-ideas-the-best-sleep-space-drapes-pxmdc589630610411edabe055cab0ff17b7/) and [track fullness example](https://www.ikea.com/in/en/p/matilda-sheer-curtains-1-pair-white-with-eyelets-90629322/). The bedding section draws on the [CottonWorks guide to weaves and fibre choices](https://cottonworks.com/wp-content/uploads/2021/03/Cotton-Sheets-Buying-Guide_Spreads.pdf). Room examples are editorial suggestions.

## Sound

The website plays the supplied [Clavier piano recording](public/audio/clavier-music-waltz-in-a-minor-chopin-268549.mp3). The file is in `public/audio`. Playback uses the existing quiet volume, fades and loop.

The [header player](src/components/layout/Ambience.tsx) requests playback on entry, then fetches the track at low priority once the browser allows sound. If [autoplay is restricted](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay), the first click, tap or key press can start it. The header button fades the music out or back in. An explicit pause persists across visits in `nivas-music`. Music continues across client-side navigation and pauses while the page is hidden or a reel is open.

## Content and evidence

- Contact details and metadata live in `src/config/site-config.ts`. The client-supplied [Instagram profile](https://www.instagram.com/nivas.mbfurnishing/) shows 199, Bistupur Market. Its [Maps link](https://maps.app.goo.gl/UpmrWy9kz4RqQUxj9?g_st=ic) points to the same business and includes a fixed route origin. The site's [directions link](https://www.google.com/maps/dir/?api=1&destination=NIVAS+by+M+B+Furnishing%2C+Bistupur%2C+Jamshedpur&destination_place_id=ChIJzX8AXLDj9TkRwvQj32KYEAc) keeps the place ID and omits the origin.
- The business uses +91 91100 63167 on the closing frames of the supplied reels “Finding us in Bistupur”, “In conversation” and “A closer look”. [Noritake’s store directory](https://noritake.in/find-a-store/) lists a different phone number. The site uses the number NIVAS publishes in its own footage. The same number was confirmed for [WhatsApp](https://wa.me/919110063167). The site does not list opening hours.
- The collection descriptions in `src/data/collections.ts` are styling suggestions. The categories are supported by the supplied material and [the opening report on page 5 of The Avenue Mail](https://avenuemail.in/wp-content/uploads/2024/11/THE-AVENUE-MAIL-NOV-7.pdf#page=5). The report transliterates the name as Niwas. The original NIVAS artwork determines the spelling on this site.
- The brand strip uses 12 distinct names from the supplied artwork. The client identified the additional monogram as H&H, so the full H&H wordmark appears once. The transparent PNGs in `public/partners/logos` preserve the aspect ratios of the marks. CSS darkens light lettering against the ivory background. The strip makes no claim about dealership status or current stock. Original screenshots remain in `public/partners`.
- The [photography notes](docs/photography.md) list the generated lifestyle images and prompts. The actual premises appear only in the supplied showroom photos and footage.
- `src/data/reels.ts` pairs each supplied MP4 with its title, duration and a WebP poster under `public/reels/posters/`. Keep all MP4 files together with the posters when packaging the branch. Only the open viewer requests video. Optimised copies retain the original filenames. The original MP4s are in the history at revision 3ef67af. Confirm web distribution rights for the original soundtracks before launch. Video schema is omitted because original upload dates and other required details are unavailable.

## Enquiries

The direct WhatsApp links use the number in [site-config.ts](src/config/site-config.ts). The form validates the name and message, then opens a [WhatsApp draft](https://faq.whatsapp.com/5913398998672934) with the chosen interest. Customers review the message and tap Send in WhatsApp. The site does not store or email enquiries. With JavaScript disabled, the contact section offers a direct chat link.

## Analytics and indexing

The root layout contains one GTM container, `GTM-KK5SPWGJ`, and its noscript fallback. `ContactLink` pushes `whatsapp_click`, `instagram_click`, `phone_click` and `maps_directions_click`. `contact_form_submit` records a valid handoff to the WhatsApp draft. It cannot confirm message delivery. No name or message is included in the data layer. Use `trackGtmEvent("booking_click")` from `src/lib/gtm.ts` for future booking actions. Configure matching custom event triggers and destination tags in GTM.

Vercel preview builds use `VERCEL_ENV=preview`. For other temporary hosts, build with `NIVAS_PREVIEW=1` to set noindex and disallow crawling. Omit the flag for launch. The canonical URL points to the production domain.
