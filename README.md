# Shukrat & Ahmad — Nikkah website

A responsive React + Vite website with a GSAP envelope and gate opening, scrolling event details, English/Yorùbá translations, an event countdown, an ICS calendar download, location link, and a floating replay control.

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

The supplied Nikkah invitation is the source for the couple's names, venues, RSVP contacts, Arabic text, and closing wording. The family introduction and parent names were subsequently removed at the user's request. The event is Saturday, January 9, 2027 at 11:00 AM Nigeria time (WAT / Africa/Lagos), equivalent to 10:00 UTC. The reception follows immediately at Ede Town Hall, Oja Timi; no separate start time or end time was supplied.

`src/invitation.js` holds the invitation details and generates the calendar download. `src/event.js` derives the countdown from the same event timestamp. English/Yorùbá interface wording is in `src/copy.js`; names and Arabic source text remain unchanged in both languages. `src/nikkah.css` applies the approved ivory, green, and gold palette. The supplied source image is `C:\Users\Abdulmuiz\Downloads\Nikkah invitation — Shukrat & Ahmad@3x.png`.

Each RSVP contact has **Call** (`tel:`) and **WhatsApp** (`wa.me` with a prefilled EN/YO greeting); the website does not collect submissions. Each venue has a Google Maps search link using its supplied name/address, rather than an independently verified map pin. Each venue card also has **Copy address**, which copies the same name/address text and falls back to `execCommand` where in-app browsers block the clipboard API. The Nikkah card has **Add to calendar**, which downloads the same `.ics` as the cover's **Save the date**. The mosque and reception hall are decorative illustrations, not drawings of the actual venues. The reception illustration shows a grand hall with guests gently approaching the entrance. It replaces the earlier boat, pauses its animations offscreen, and respects reduced-motion preferences.

The **Gifts** section (`#gifts`, after RSVP) shows the account from `invitation.gift` in `src/invitation.js` on a green bank card; **Copy account number** copies the raw digits with the same clipboard fallback. Scroll motion lives in the GSAP context in `src/main.jsx`: section headings rise from a mask, the Qur'an verse wipes in right to left, ornaments and the mosque/hall line art draw themselves, and the gift card tilts up with one gold sheen. A short petal shower plays as the gates open. A floating gold-ringed double-arrow button (no label; `aria-label` "Go to the next section") glides to the following section with a GSAP ScrollTo ease, a press ripple and a gold line sweeping under the header on arrival; guests can still scroll freely, and it hides on the last section. On phones the guest wishes show four bubbles with a read-more toggle. All of it is skipped under `prefers-reduced-motion`.

The bottom-right circular replay icon returns to the envelope so visitors can open the invitation again. It replaces the earlier sound control. To avoid covering text, it is tucked away while the cover card fills most of the screen and while the visitor scrolls down. It returns 0.7 s after scrolling stops, or as soon as they scroll up.

The floral artwork is an interpretation of the original reference video. The invitation uses an ivory garden background with the floral arbour. Typography uses Google Fonts with local browser fallbacks. The opening can be skipped or replayed and respects reduced-motion preferences.

The revised opening uses separate transparent flower-covered gate leaves, a stationary floral arbour behind them, and an ivory satin bow. It pauses on the floral entrance before opening, then moves into the matching floral invitation. See `ARTWORK.md` in Git history (`git show 046ebd1:ARTWORK.md`) for the three additional generated assets and their exact prompts.

The first invitation page uses ivory rose corners and a curved deep-green panel inspired by the user's later stationery reference. Its live text, calendar button, venue link and RSVP link (jumps to the RSVP section, which holds the only copy of the telephone numbers) are in `src/InvitationCover.jsx`; styles are in `src/cover.css`. See `COVER_ARTWORK.md` in Git history (`git show 046ebd1:COVER_ARTWORK.md`) for the corner asset and its generation prompt.

## Closing cards and future links

The final two-by-two photo grid contains **Say something about us**, **Share memories**, **Explore**, and **Leave a prayer for us**. The user requested visual cards only at this stage. Add each supplied destination to its `href` in `src/guest-cards.js` when it is provided. With a null destination, the tile is intentionally noninteractive. Explore is intended for the couple's story and photos. There is no submission form, upload service, or guestbook backend.

The decorative images are saved as `public/art/guest-words.webp`, `guest-memories.webp`, `guest-explore.webp`, and `guest-prayers.webp`. They do not depict the actual couple or venues. The original image-generation prompts were in `GUEST_CARD_ARTWORK.md`, removed from the working tree but kept in Git history (e.g. `git show 046ebd1:GUEST_CARD_ARTWORK.md`).

## Continuing in a fresh session

To resume work in a new session, ask the agent to read `AGENT_WORKFLOW.md` and `HANDOFF.md` in this folder. They hold the current status, design decisions, pending inputs and run commands, so no chat history is needed.

Commit every completed and verified change before starting the next one, as requested by the user. Check `git status` and `git log` when resuming. Run npm commands from this folder with Node 22 (`volta run --node 22 npm run dev`); see `AGENTS.md`.

## Artwork provenance

Generated with the built-in imagegen tool. Final prompt:

> Use case: illustration-story. Asset type: full-bleed background illustration for a luxury wedding invitation website. Create portrait 1024x1536 intricate fine-art watercolor and engraved stationery illustration: symmetrical tall pale stone garden columns on far edges, dense ivory white roses and hydrangeas cascading across top corners, delicate foliage, elegant balustrades and broad steps at bottom leading to Istanbul Bosphorus waterfront with a small white yacht distant at bottom center. Soft pale blush pink and ivory sky occupies the ENTIRE large central 60% area, uncluttered for live HTML typography. Muted sage cypress trees on sides, delicate taupe architectural linework, romantic antique French wedding stationery, tactile paper, gentle watercolor washes, high detail flowers. Elegant restrained low contrast artwork with darker details at edges. No text, no lettering, no logos, no monogram, no gate blocking central space, no people, no borders. Artwork only, not a phone or website mockup.

## Attendance acknowledgement

The closing **Acknowledge this** button opens a form inside the website. Guests can enter a name and choose Coming, Not sure, or Not coming. As requested, this is a design preview: submission is disabled, responses are neither saved nor sent, and no external app opens. The user will provide an endpoint later. Implement the real request and pending/success/error handling in `src/AttendanceForm.jsx` before enabling submission. Drafts reset when the form closes. The floating replay icon still restarts the invitation.

The favicon is `public/favicon.svg`, an ivory SA monogram with gold details on deep green, declared in `index.html`.

Link previews (WhatsApp, iMessage, social) use the Open Graph and Twitter tags in `index.html` with `public/og-image.jpg` (1200×630, rendered from the envelope screen). WhatsApp needs an absolute image URL, so `vite.config.js` rewrites `og:image` and `twitter:image` to absolute URLs and adds `og:url` at build time from `SITE_URL` (e.g. `SITE_URL=https://example.com npm run build`), or automatically from the Vercel/Netlify production URL. Without one, the paths stay relative. Google Fonts load from a single preconnected `<link>` in `index.html`, not from CSS `@import`. UI text uses the `--sans` variable. It is Jost in English, but switches to Mulish under `:lang(yo)`, because Jost has no glyphs for Yorùbá letters (ẹ, ọ, ṣ and their tone-marked forms). Cormorant Garamond and Great Vibes cover Yorùbá fully.

## Memory gallery

A tilted, overlapping photo collage appears below the four closing cards. The four decorative sample photos are configured in `src/memories.js` and are explicitly labelled as samples. `src/MemoriesGallery.jsx` renders all supplied records and opens photos in an in-site viewer with previous/next controls. Pass a real `memories` array when the approved guest-photo source is available; record fields are documented in the data file. An empty array shows the empty state. The layout uses four columns on desktop and two on mobile.

This is the display preview only. Guest uploads and data storage are not connected. Replace samples with approved real photos when the submission/data workflow is supplied; retain meaningful alt text and stable IDs. Generated artwork provenance is in `GUEST_CARD_ARTWORK.md` in Git history.

## Guest words

The **What you say about us** section displays messages in alternating, gently tilted testimonial-style cards. Preview data is in `src/guest-messages.js`, rendering in `src/GuestMessages.jsx` with `guest-messages.css`. The four wishes are clearly labelled samples. Future records can be passed through the messages prop, using stable id, name, message, optional avatar URL, and isSample. Names/messages accept plain strings or English/Yorùbá objects. Message text is not truncated or rendered as HTML; missing photos use initials.

The Say something about us submission destination/data feed is still pending. No submitted guest messages are stored or automatically loaded yet; the original closing card remains design-only.

## Prayer wall

**Leave a prayer for us** appears after the memory gallery and directly before **What you say about us**, using straight ivory prayer cards with green/gold footer bands in an even, non-overlapping grid (three columns on desktop, two on tablet). Six labelled example duas are in `src/prayers.js`; these are not real submissions or quoted scripture. `PrayerWall.jsx` accepts an approved prayers array (id, message, optional name/title/theme/isSample; text can be plain or English/Yorùbá). All prayers render in wrapping rows with responsive desktop/tablet/mobile layouts. An empty list has an empty state.

Prayer submissions and their data source remain unconnected. The original closing card is still design-only until the user supplies the destination. Current status is in HANDOFF.md.

## Latest mobile and message layouts

On phones up to 600px, prayers are a horizontally scrollable single row with snapping, a scrollbar and a swipe hint, reducing the vertical page length. Desktop/tablet use the straight card grid. The focusable list also supports native keyboard scrolling.

What you say about us now uses floating chat-style bubbles over a blurred decorative garden background with the forest-green overlay, small avatars/initials and decorative gold hearts. Eight labelled sample messages (plain text, no emoji) demonstrate it. On phones up to 420px the bubbles form a single staggered column so words never split mid-word. Hearts do not submit reactions. Submission/data sources remain pending. These designs replace the earlier vertical phone prayer stack and testimonial-style message cards.

## Future submission feedback

Hide for removing already approved entries is deferred for later consideration. When real submissions are connected, successful guest feedback should be a neutral thank-you, without approval/moderation wording or a promise of immediate public display. Show success only after saving succeeds. A protected admin review page was discussed; it and managed storage are not implemented yet.
