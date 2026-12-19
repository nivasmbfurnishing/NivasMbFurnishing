# NIVAS homepage verification

The development server and local production build were tested in headless Chrome with Playwright. The local production server used port 3418. Tests blocked the GTM request or returned an empty script to avoid sending test traffic. No changes were published.

## Performance

Medians of three fresh browser contexts per viewport, on localhost without CPU or network throttling. The test used the Web Vitals library shipped with Next.js. Interactions included changing the hero image, navigating to collections, changing the selected collection, opening a reel and dismissing it.

| Viewport | LCP | INP | CLS | Intro completely clear | Hero actions above 95% opacity |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1440 × 900 | 100 ms | 64 ms | 0 | 2.661 s | 2.667 s |
| 390 × 844 | 104 ms | 128 ms | 0 | 2.673 s | 2.675 s |

Chrome recorded the velvet curtain as the largest paint while the intro was visible. The last two columns capture the visible timing more directly. Reduced motion and direct section links skip the intro. These measurements exclude live tags, public network latency and physical phone hardware.

## Coverage

- Lint, TypeScript and the static production build passed.
- One logo reveal ran on a fresh visit, a cached reload and page loads with JavaScript delayed by 1.2 and 3.1 seconds. The measured animation took 2.58 to 2.60 seconds in those tests. The hero continued to work with reduced motion enabled.
- Checked the ivory Christmas banner, full logo above the closing invitation, all three hero images, transitions back to the first image, pause, resume and manual controls at 320, 390, 768 and 1440 pixels. The hero held the outgoing photograph in place during each crossfade.
- The desktop navigation, mobile menu and footer menu matched the order of the homepage sections. Checked the campaign layout at 320, 390, 768, 960, 1024, 1101, 1280, 1440 and 1920 pixels. No horizontal page overflow was detected. The hero scroll link opened the campaign and the campaign action opened the showroom.
- Tested scrolling through eight collections and four rooms in both directions at 320, 375, 390, 768, 1024, 1440 and 1920 pixels. Checked wheel input, touch swipes, keyboard focus, direct links, reduced motion, and the no-JavaScript hero and anchor fallback.
- Verified both carousel loops in both directions. The partner strip continued on hover and the reel held its position during preview. Checked arrows, Escape, modal scroll locking and focus restoration. All 15 MP4 files started playing at 720 × 1280, one active player at a time. No MP4 request occurred on initial load. The production interaction tests reported no browser errors.
- Confirmed that the lazy Google Map displayed the showroom pin on desktop and mobile. Checked direct WhatsApp destinations, blank and whitespace validation, and an encoded enquiry with punctuation and line breaks. The test intercepted the handoff and did not send a message.
- Verified a single GTM container request per page, the root layout fallback and individual data layer pushes for WhatsApp, Instagram, directions, phone clicks and valid form submissions. The test verified that the form event contained only the event name. Next.js emits a hidden framework marker before the first authored body element. The first authored element is the GTM noscript iframe. Live tag delivery and account configuration require a separate check.
- The earlier SEO check covered the canonical URL, social image, JSON-LD, sitemap and robots. The earlier preview build contained noindex, nofollow and a site-wide crawl block. The production build allowed indexing.

## Content review

The [project notes](../README.md) cover the contact number, brand names, media permissions and pre-launch checks. The approved brand mark is used unchanged. Editorial imagery and source prompts are listed in the [photography notes](photography.md).
