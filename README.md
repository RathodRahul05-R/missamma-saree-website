# Missamma Saree — website

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Three.js / React Three Fiber · GSAP (ScrollTrigger) · Motion · Lenis smooth scroll.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Sections (top → bottom) and where each comes from

| # | Section | Component | Reference |
|---|---------|-----------|-----------|
| 1 | Paisley silk intro → curtain lift | `Intro.tsx` | video 0:00–0:02 |
| 2 | Announcement bar + nav that morphs into a glass pill, hides on scroll down | `Navbar.tsx` | video 0:02, PROMPTS §1 |
| 3 | Showroom hero: Ken-Burns crossfade slides, rotating italic captions, split-line headline, trust badges | `Hero.tsx` | video 0:02–0:07 |
| 4 | Maroon ticker | `Ticker.tsx` | video 0:07, PROMPTS §1 |
| 5 | Six Moods in gold temple arches (lift + glow + shine on hover) | `SixMoods.tsx` | video 0:07–0:09, PROMPTS §2 |
| 6 | "Woven to Be Remembered" — 3D cylinder carousel, auto-spins, drag to spin, click to add | `Signatures.tsx`, `SignatureRing.tsx` (R3F) | video 0:09–0:13 |
| 7 | New Arrivals / Best Sellers auto-scrolling rails, hover = pause + lift + Quick Add | `ProductRails.tsx` | video 0:13–0:16 |
| 8 | Bridal: dark wavy band, feature image, curved arch carousel | `Bridal.tsx` | video 0:16–0:20, PROMPTS §9 |
| 9 | Trend of the Day / Seasonal Special rows (opposite directions) | `TrendRows.tsx` | video 0:21–0:24 |
| 10 | Try the Look / Change look: blurred-side carousel, details + "In this look" bundle, tilted Add-to-cart | `TryTheLook.tsx` | video 0:25–0:31, PROMPTS §3 |
| 11 | Pick a Silk: fanned tilt cards with glare | `PickASilk.tsx` | PROMPTS §4 |
| 12 | The Rack: chrome rail, filter chips, hover lift, click → detail with sizes & front/back | `TheRack.tsx` | PROMPTS §5–6 |
| 13 | Edits for every occasion + "Worth your attention" expanding B&W panels | `Edits.tsx` | video 0:31–0:34 |
| 14 | Muse Film: gold-framed film with opposite-scrolling photo columns | `MuseFilm.tsx` | PROMPTS §7 |
| 15 | Woven silks, in motion: pinned scroll-driven scenes + lifting thumbnails | `InMotion.tsx` | video 0:34–0:38 |
| 16 | LATEST TRENDS: shuffling photo deck, range list, sliced glitch on scroll | `LatestTrends.tsx` | video 0:38–0:41 |
| 17 | Footer: wordmark, columns, newsletter, photo band with flowing silk | `Footer.tsx` | video 0:41–0:42 |

All copy, products and prices live in `src/lib/data.ts`.

## Before going live

- **Images**: the photos in `public/images/` were cropped from the reference screenshots (no original product photos were supplied). Replace them with Missamma's own photography, keeping the same file names, or edit paths in `data.ts`.
- **Store details**: fill `site.phone`, `site.whatsapp`, `site.instagram` in `data.ts` and the real address in `Footer.tsx`.
- **Muse film**: drop a real brand video into `MuseFilm.tsx` (it currently plays a still slideshow).
- Cart and wishlist are front-end only; connect Shopify / Razorpay etc. for checkout.
