# NIVAS Journal and homepage verification

## NIVAS signature music, 20 December 2026

The production build, TypeScript and ESLint passed. The new stereo MP3 decodes to 153.6 seconds at 32 kHz. FFmpeg measured −20.9 LUFS integrated and −10.1 dBTP. Playback gain of 0.24 brings the steady-state programme level to approximately −33.3 LUFS before device volume. The separate six-second signature stays outside the public folder.

Tests used local Chrome at desktop and emulated phone sizes under both autoplay policies. When blocked, the player waited to fetch music until a click, tap or key press allowed playback. Checks covered a single looping source through navigation, fade-in, rapid pause and restart, persisted silence across reloads, private storage errors, a cancelled download and a retry after a simulated missing MP3. Opening a reel or simulating a hidden tab suspended the context. Closing the reel or returning to the tab restored playback when enabled. These checks did not cover physical phones or Safari.

## Earlier Journal build, 20 December 2026

The local Next.js production server ran on port 3418. ESLint, TypeScript and the production build passed. The build emitted static HTML for the homepage, Journal index and both article slugs. All work stayed on `temperory`.

### Performance

Medians of three fresh Chrome contexts per page and viewport using the Web Vitals library bundled with Next.js. Tests ran on localhost without network or CPU throttling. The browser tests intercepted external HTTPS traffic. The homepage test switched hero and collection images, opened a reel and dismissed the player. Journal tests used the sound control.

| Page | Viewport | LCP | INP | CLS |
| --- | --- | ---: | ---: | ---: |
| Home | 1440 × 900 | 108 ms | 48 ms | 0 |
| Home | 390 × 844 | 160 ms | 72 ms | 0 |
| Journal | 1440 × 900 | 48 ms | 56 ms | 0 |
| Journal | 390 × 844 | 48 ms | 56 ms | 0 |
| Curtains | 1440 × 900 | 52 ms | 56 ms | 0 |
| Curtains | 390 × 844 | 52 ms | 56 ms | 0 |
| Furnishing | 1440 × 900 | 52 ms | 56 ms | 0 |
| Furnishing | 390 × 844 | 56 ms | 56 ms | 0 |

Chrome chose the velvet surface for the homepage’s largest paint. Median time from navigation until the entire curtain had cleared was 2.386 seconds on desktop and 2.389 seconds at phone width. The first mobile set included one INP of 200 ms. Five additional mobile runs measured 80, 80, 72, 72 and 56 ms, with a median LCP of 104 ms. The slowest interaction in those follow-up runs was the reel tap.

Short 1440 × 900 animation samples during scrolling and automatic movement recorded 95th-percentile frame intervals of 16.7–16.8 ms. None exceeded 34 ms in the sampled intervals. The brand and reel tracks advanced about 42 and 48 pixels per second respectively. These observations cover local Chrome at around 60 Hz. Physical mobile devices, 120 Hz panels, live tags, public network conditions and field performance remain unmeasured.

### Browser and content checks

- Reviewed the homepage, Journal and both articles at widths of 320, 390, 768, 1024 and 1440 pixels. The visual pass loaded all images and detected no horizontal page overflow.
- Checked the curtain at 13 points on each of four screen sizes using a contrasting test background. Each frame showed at most one opening. Reduced motion and direct anchor loads bypassed the reveal.
- Verified desktop and mobile navigation. Traversed all eight collections and four room states in both directions at 320, 390, 768 and 1440 pixels. Confirmed the tableware deep link under reduced motion and the return from an article to upholstery.
- Checked 12 unique approved names and inspected the PNGs on ivory. Verified horizontal drags, hover, arrows, reduced motion, and that a vertical touch gesture over the reels scrolled the page.
- The original 15 videos totalled 120,167,669 bytes. The optimised set totals 82,257,239 bytes. All played with one active 720 × 1280 player. The audio stream was copied when re-encoding. No video or music was requested on initial load.
- Verified the 90-second decoded music loop, on-demand playback, pause, client-side navigation, saved preference, reload without autoplay, simulated tab visibility changes, suspension during reel playback and resumption on close.
- Verified site links against the four routes and their anchor IDs. Checked unique titles, self-canonical URLs, index directives, 1200 × 630 social images, sitemap entries and parseable BlogPosting and BreadcrumbList data. Both stories display a six-minute reading estimate.
- Checked the phone, WhatsApp, Instagram and directions data layer events and the valid enquiry handoff. The test intercepted the WhatsApp draft. No enquiry was sent. The map, social destinations and analytics account were outside the local performance test.

## Earlier homepage checks

The following figures describe the preceding homepage revision, before the new curtain timing, carousel behaviour and Journal.

The development server and local production build were tested in headless Chrome with Playwright. The local production server used port 3418. Tests blocked the GTM request or returned an empty script to avoid sending test traffic. No changes were published.

### Performance

Medians of three fresh browser contexts per viewport, on localhost without CPU or network throttling. The test used the Web Vitals library shipped with Next.js. Interactions included changing the hero image, navigating to collections, changing the selected collection, opening a reel and dismissing it.

| Viewport | LCP | INP | CLS | Intro completely clear | Hero actions above 95% opacity |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1440 × 900 | 100 ms | 64 ms | 0 | 2.661 s | 2.667 s |
| 390 × 844 | 104 ms | 128 ms | 0 | 2.673 s | 2.675 s |

Chrome recorded the velvet curtain as the largest paint while the intro was visible. The last two columns capture the visible timing more directly. Reduced motion and direct section links skip the intro. These measurements exclude live tags, public network latency and physical phone hardware.

### Coverage

- Lint, TypeScript and the static production build passed.
- One logo reveal ran on a fresh visit, a cached reload and page loads with JavaScript delayed by 1.2 and 3.1 seconds. The measured animation took 2.58 to 2.60 seconds in those tests. The hero continued to work with reduced motion enabled.
- Checked the ivory Christmas banner, full logo above the closing invitation, all three hero images, transitions back to the first image, pause, resume and manual controls at 320, 390, 768 and 1440 pixels. The hero held the outgoing photograph in place during each crossfade.
- The desktop navigation, mobile menu and footer menu matched the order of the homepage sections. Checked the campaign layout at 320, 390, 768, 960, 1024, 1101, 1280, 1440 and 1920 pixels. No horizontal page overflow was detected. The hero scroll link opened the campaign and the campaign action opened the showroom.
- Tested scrolling through eight collections and four rooms in both directions at 320, 375, 390, 768, 1024, 1440 and 1920 pixels. Checked wheel input, touch swipes, keyboard focus, direct links, reduced motion, and the no-JavaScript hero and anchor fallback.
- Verified both carousel loops in both directions. The partner strip continued on hover and the reel held its position during preview. Checked arrows, Escape, modal scroll locking and focus restoration. All 15 MP4 files started playing at 720 × 1280, one active player at a time. No MP4 request occurred on initial load. The production interaction tests reported no browser errors.
- Confirmed that the lazy Google Map displayed the showroom pin on desktop and mobile. Checked direct WhatsApp destinations, blank and whitespace validation, and an encoded enquiry with punctuation and line breaks. The test intercepted the handoff and did not send a message.
- Verified a single GTM container request per page, the root layout fallback and individual data layer pushes for WhatsApp, Instagram, directions, phone clicks and valid form submissions. The test verified that the form event contained only the event name. Next.js emits a hidden framework marker before the first authored body element. The first authored element is the GTM noscript iframe. Live tag delivery and account configuration require a separate check.
- The earlier SEO check covered the canonical URL, social image, JSON-LD, sitemap and robots. The earlier preview build contained noindex, nofollow and a site-wide crawl block. The production build allowed indexing.

### Content review

The [project notes](../README.md) cover the contact number, brand names, media permissions and pre-launch checks. The approved brand mark is used unchanged. Editorial imagery and source prompts are listed in the [photography notes](photography.md).
