# TREĆA SMENA — supplied-material adaptation

The homepage now uses the supplied Treća smena title, tagline, synopsis, film stills, and the two characters Sava (Sara Ljubić) and Majkl Džekson (Svetomir Simić). The final announcement reads “MAJKL DŽEKSON JE ŽIV” with the year 2027. The existing font is retained until the final film logotype is supplied.

Only supplied material has been adapted. The partners, production journal, crew information, demo trailer, remaining copy, and their interactions retain the existing content for now. The previous partner dragging and route-transition improvements are preserved. The calendar reminder button, status message, and download have been removed.

Film content lives in `src/lib/trecaSmena.js`; styles are scoped to `.treca-smena-home`. Responsive WebP stills are in `public/images/treca-smena/`. The four source PNGs were cropped by 180px at the top and bottom to remove their embedded black bars, then exported at 640, 1280, and 1920px wide, plus 2560px for the hero. Originals in `dodatak/` are preserved and ignored by Git. Existing `src/lib/content.js` assets remain unchanged so the production journal keeps its original imagery.

The original experience documentation below describes the retained sections and features.

## Original AFTER DARK experience

A complete cinematic website for a fictional psychological thriller, built with React and Vite. Black and olive charcoal, warm ivory, restrained red, oversized variable typography, and nocturnal photography establish the visual language.

## Run locally

```bash
npm install
npm run dev
```

Open the Local URL printed by Vite (usually http://localhost:5173).

```bash
npm run build
npm run preview
```

The production output is `dist/`. Deploy it to any static host at its root path.

## Experience

- Independently timed introduction with staggered lettering and an image zoom.
- Fullscreen hero with magnetic trailer control and parallax.
- Story chapter with masked image reveals, editorial copy, and a pull quote.
- Three interactive character portraits and a changing dossier. Supports hover, click, focus, and Left/Right/Home/End keys.
- “The People Behind the Dark”: a warm ivory editorial panel with bold and serif headlines, an original oversized red handwritten signature, and a full-width monochrome logo strip. Five fictional partner identities loop seamlessly at 24px per second independently of page scrolling. Hover or keyboard focus pauses the strip; a pause/play control, native touch scrolling, and reduced-motion support keep it accessible.
- `/partners`: a fullscreen animated title sequence, main sponsors, supporting partners, individual cards with complete descriptions, a thank-you message, fictional-brand disclosure, and return links.
- A photographic portal positioned from the existing gap between AFTER and DARK. Hover or keyboard focus reveals the moving photographic slit; activation expands it across the viewport before opening `/behind-the-scenes`. Touch screens have a visible entry below the title. The original title font, sizing, spacing, and background are preserved.
- “Behind the Dark”: a cinematic intro, alternating production stories, an on-set contact sheet, director’s notes, five expandable secrets, and a full-screen return to the film. Original gallery assets and captions remain in `src/lib/content.js`; all four photographs are reused as concept/location studies with a keyboard-accessible lightbox.
- React Router navigation with animated reveals, Back/Forward support, destination focus, and no repeated home loading intro. Returning to the film restores the previous homepage position and entry link, including after refreshing the partners page; direct entry without a saved position returns to the top. Shared scroll locks prevent dialogs and page transitions from leaving the document unscrollable.
- Responsive trailer dialog with video controls, Escape, focus trapping, restored focus, and an explicit network-error/retry state.
- Release chapter with the Treća smena announcement and year 2027.
- Animated mobile navigation, sharing, production information, social controls, and back to top.
- Reduced motion support, image failure fallbacks, lazy loading, and local typography.

## Animation dependencies

React Router, GSAP 3.12.7, and Lenis 1.1.20 are installed and bundled by Vite. Lenis loads separately; native scrolling remains available if its enhancement cannot initialize. The production journal’s existing ScrollTrigger pinning is limited to wide, sufficiently tall screens with a fine pointer and hover. The homepage partner marquee is driven by a constant GSAP timeline with no scroll-linked speed or position; it pauses offscreen or in a hidden tab and retains native touch scrolling. Reduced motion skips the opening expansion, pinning, parallax, and animated reveals.

Each page owns its GSAP context, media queries, Lenis instance, ticker subscription, image listeners, and observers. They are cleaned up on unmount. Portal and page-transition timelines are also disposed. The optional Lucide library retains the existing inline-path fallback.

## Static hosting

Deploy the complete `dist/` directory at the domain root. `public/_redirects` is copied to `dist/_redirects` and rewrites application routes to `/index.html` with status 200 on Cloudflare Pages and Netlify. Directly opening or refreshing `/behind-the-scenes` or `/partners` therefore loads the app correctly. On hosts that do not support `_redirects`, configure an equivalent SPA fallback. No deployment has been performed by this change.

## Structure

- `src/App.jsx` — preserved homepage composition and interactions
- `src/pages/BehindTheScenes.jsx` — production journal, set secrets, and photo lightbox
- `src/components/FilmRoutes.jsx`, `FilmLink.jsx`, `HeroPortal.jsx` — routing, doorway transition, and title-gap interaction
- `src/components/HorizontalShowcase.jsx` — existing production journal gallery
- `src/components/Partners.jsx`, `PartnerMarquee.jsx`, `SponsorCard.jsx` — editorial partner panel, independently animated logo strip, original donor identities
- `src/pages/PartnersPage.jsx`, `src/partners.css`, `src/hooks/usePartnerReveals.js` — dedicated partners page, responsive styles, scoped GSAP reveals
- `src/partners-panel.css` — homepage editorial partner panel and logo strip
- `src/components/` — media with fallback, modal, icons, magnetic buttons, chapter markers
- `src/hooks/useCinematicMotion.js` — GSAP/ScrollTrigger/Lenis lifecycle and native fallback
- `src/lib/content.js` — editable story, character, and image data
- `src/lib/icons.js` — explicit, tree-shakable Lucide icon imports
- `src/index.css`, `src/App.css` — original typography, atmosphere, layouts, responsive styling
- `src/cinematic.css` — portal, partners, production journal, and responsive additions
- `src/lib/scrollLock.js` — shared ownership of modal/transition scroll locks
- `scripts/verify.mjs` — route-rendering and preservation smoke checks (`npm run verify`)

## Media and licensing

Images load directly from the Unsplash image CDN with explicit dimensions, compression, lazy loading, descriptive alt text, and a CSS replacement on failure. No movie posters or promotional photographs are used. Portraits represent fictional characters and are not an actual cast.

The trailer uses **Tears of Steel**, © Blender Foundation, under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), as clearly credited placeholder footage. It is not an AFTER DARK trailer. Replace the `video` URL and attribution when using your own video.

Ubuntu Sans is served locally under the Ubuntu Font Licence; the licence is included in `public/fonts/LICENSE.txt`. Lucide icons are ISC licensed; see `public/THIRD_PARTY_NOTICES.txt`. The fictional film, release, studio, and creative credits are concept content. No analytics, backend, sign-in, or email collection is included.

## Verification

`npm run build`, `npm run lint`, and `npm run verify` pass. The route-rendering smoke check verifies retained homepage sections, five looping partner identities and motion controls, the partners route and sponsor groups, fictional-brand disclosure, the portal link, the six making-of chapters, all four preserved photographs, accessible secret controls, return links, the missing-route page, and the static-host rewrite.

Additional temporary DOM interaction checks cover StrictMode, keyboard portal opening/closing, reduced-motion and GSAP route transitions, destination focus, restored scrolling, single-open secret panels, photo navigation and Escape, modal focus restoration, browser Back/Forward, and cleanup with no surviving ScrollTriggers. These checks use a simulated DOM, not a visual browser.

Partners browser QA uses headless Chromium: constant logo movement while the page is stationary, pause/play, keyboard focus, partner links, history, refresh, and reduced motion. Responsive checks cover 320, 390, 600, 820, 1024, 1440, and 1920px widths with no page overflow. Desktop, tablet, and mobile screenshots were visually reviewed. Earlier interaction checks also cover the preserved dedicated partners page and production journal. Photography is still hosted remotely and retains the existing CSS fallback if unavailable.
