# Diana & Richard — wedding website

A responsive React + Vite website with a GSAP envelope and gate opening, scrolling event details, English/German translations, an event countdown, an ICS calendar download, location link, and a floating replay control.

## Run locally

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

The source video supplies the sample names and venue. The user changed the wedding date to December 27, 2026, in Nigeria time (WAT / Africa/Lagos); the existing 6 PM time was retained. The countdown target and its calculations are in `src/event.js`. The invitation wording and ICS calendar download use the matching date (17:00 UTC). Change displayed dates and ICS content in `src/main.jsx` together with the event configuration when personalizing. The location link opens Google Maps. No RSVP data is collected.

The bottom-right circular replay icon returns to the envelope so visitors can open the invitation again. It replaces the earlier sound control.

The generated background is `public/art/bosphorus-garden.webp`. Typography uses Google Fonts with local browser fallbacks. The artwork is an interpretation of the video, not recovered original artwork. The opening can be skipped or replayed and respects reduced-motion preferences.

The revised opening uses separate transparent flower-covered gate leaves, a stationary floral arbour behind them, and an ivory satin bow. It pauses on the floral entrance before opening, then moves into the matching floral invitation. See `ARTWORK.md` for the three additional generated assets and their exact prompts.

## Artwork provenance

Generated with the built-in imagegen tool. Final prompt:

> Use case: illustration-story. Asset type: full-bleed background illustration for a luxury wedding invitation website. Create portrait 1024x1536 intricate fine-art watercolor and engraved stationery illustration: symmetrical tall pale stone garden columns on far edges, dense ivory white roses and hydrangeas cascading across top corners, delicate foliage, elegant balustrades and broad steps at bottom leading to Istanbul Bosphorus waterfront with a small white yacht distant at bottom center. Soft pale blush pink and ivory sky occupies the ENTIRE large central 60% area, uncluttered for live HTML typography. Muted sage cypress trees on sides, delicate taupe architectural linework, romantic antique French wedding stationery, tactile paper, gentle watercolor washes, high detail flowers. Elegant restrained low contrast artwork with darker details at edges. No text, no lettering, no logos, no monogram, no gate blocking central space, no people, no borders. Artwork only, not a phone or website mockup.
