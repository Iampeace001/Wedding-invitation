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

The two RSVP links open the device's telephone handler; the website does not collect submissions. Each venue has a Google Maps search link using its supplied name/address, rather than an independently verified map pin. The mosque and reception hall are decorative illustrations, not drawings of the actual venues. The reception illustration shows a grand hall with guests gently approaching the entrance. It replaces the earlier boat, pauses its animations offscreen, and respects reduced-motion preferences.

The bottom-right circular replay icon returns to the envelope so visitors can open the invitation again. It replaces the earlier sound control.

The floral artwork is an interpretation of the original reference video. The old Bosphorus background is retained as an unused asset; the real invitation uses an ivory garden background with the floral arbour. Typography uses Google Fonts with local browser fallbacks. The opening can be skipped or replayed and respects reduced-motion preferences.

The revised opening uses separate transparent flower-covered gate leaves, a stationary floral arbour behind them, and an ivory satin bow. It pauses on the floral entrance before opening, then moves into the matching floral invitation. See `ARTWORK.md` for the three additional generated assets and their exact prompts.

The first invitation page uses ivory rose corners and a curved deep-green panel inspired by the user's later stationery reference. Its live text, calendar button, telephone links, and venue link are in `src/InvitationCover.jsx`; styles are in `src/cover.css`. See `COVER_ARTWORK.md` for the corner asset and its generation prompt.

## Closing cards and future links

The final two-by-two photo grid contains **Say something about us**, **Share memories**, **Explore**, and **Leave a prayer for us**. The user requested visual cards only at this stage. Add each supplied destination to its `href` in `src/guest-cards.js` when it is provided. With a null destination, the tile is intentionally noninteractive. Explore is intended for the couple's story and photos. There is no submission form, upload service, or guestbook backend.

The decorative images are saved as `public/art/guest-words.webp`, `guest-memories.webp`, `guest-explore.webp`, and `guest-prayers.webp`. They do not depict the actual couple or venues. Exact built-in imagegen prompts are in `GUEST_CARD_ARTWORK.md`.

## Continuing in a fresh session

Open `C:\Users\Abdulmuiz\Documents\ChatGPT\wedding` or its `invitation` app directory and ask Codex to read `AGENTS.md` and `PROJECT_HANDOFF.md`. The root workspace also has an `AGENTS.md` pointing into this app. Preserve the project folder; no chat history is required to locate the current source, design decisions, pending links, or run commands.

Commit every completed and verified change before starting the next one, as requested by the user. Check `git status` and `git log` when resuming. Run npm commands inside `invitation/`, not the outer workspace.

## Artwork provenance

Generated with the built-in imagegen tool. Final prompt:

> Use case: illustration-story. Asset type: full-bleed background illustration for a luxury wedding invitation website. Create portrait 1024x1536 intricate fine-art watercolor and engraved stationery illustration: symmetrical tall pale stone garden columns on far edges, dense ivory white roses and hydrangeas cascading across top corners, delicate foliage, elegant balustrades and broad steps at bottom leading to Istanbul Bosphorus waterfront with a small white yacht distant at bottom center. Soft pale blush pink and ivory sky occupies the ENTIRE large central 60% area, uncluttered for live HTML typography. Muted sage cypress trees on sides, delicate taupe architectural linework, romantic antique French wedding stationery, tactile paper, gentle watercolor washes, high detail flowers. Elegant restrained low contrast artwork with darker details at edges. No text, no lettering, no logos, no monogram, no gate blocking central space, no people, no borders. Artwork only, not a phone or website mockup.

## Attendance acknowledgement

The closing **Acknowledge this** button opens a form inside the website. Guests can enter a name and choose Coming, Not sure, or Not coming. As requested, this is a design preview: submission is disabled, responses are neither saved nor sent, and no external app opens. The user will provide an endpoint later. Implement the real request and pending/success/error handling in `src/AttendanceForm.jsx` before enabling submission. Drafts reset when the form closes. The floating replay icon still restarts the invitation.

The favicon is `public/favicon.svg`, an ivory SA monogram with gold details on deep green, declared in `index.html`.

## Memory gallery

A tilted, overlapping photo collage appears below the four closing cards. The four decorative sample photos are configured in `src/memories.js` and are explicitly labelled as samples. `src/MemoriesGallery.jsx` renders all supplied records and opens photos in an in-site viewer with previous/next controls. Pass a real `memories` array when the approved guest-photo source is available; record fields are documented in the data file. An empty array shows the empty state. The layout uses four columns on desktop and two on mobile.

This is the display preview only. Guest uploads and data storage are not connected. Replace samples with approved real photos when the submission/data workflow is supplied; retain meaningful alt text and stable IDs. Generated artwork provenance is in `GUEST_CARD_ARTWORK.md`.

## Guest words

The **What you say about us** section displays messages in alternating, gently tilted testimonial-style cards. Preview data is in `src/guest-messages.js`, rendering in `src/GuestMessages.jsx` with `guest-messages.css`. The four wishes are clearly labelled samples. Future records can be passed through the messages prop, using stable id, name, message, optional avatar URL, and isSample. Names/messages accept plain strings or English/Yorùbá objects. Message text is not truncated or rendered as HTML; missing photos use initials.

The Say something about us submission destination/data feed is still pending. No submitted guest messages are stored or automatically loaded yet; the original closing card remains design-only.

## Prayer wall

**Leave a prayer for us** appears after the memory gallery and directly before **What you say about us**, using a layered collage of ivory prayer cards with green/gold footer bands. Six labelled example duas are in `src/prayers.js`; these are not real submissions or quoted scripture. `PrayerWall.jsx` accepts an approved prayers array (id, message, optional name/title/theme/isSample; text can be plain or English/Yorùbá). All prayers render in wrapping rows with responsive desktop/tablet/mobile layouts. An empty list has an empty state.

Prayer submissions and their data source remain unconnected. The original closing card is still design-only until the user supplies the destination. Detailed design and checks are in PROJECT_HANDOFF.md.

## Latest mobile and message layouts

On phones up to 600px, prayers are a horizontally scrollable single row with snapping, a scrollbar and a swipe hint, reducing the vertical page length. Desktop/tablet keep the layered collage. The focusable list also supports native keyboard scrolling.

What you say about us now uses floating chat-style bubbles over a blurred decorative garden background with the forest-green overlay, small avatars/initials and decorative gold hearts. Eight labelled sample messages demonstrate it. Hearts do not submit reactions. Submission/data sources remain pending. These designs replace the earlier vertical phone prayer stack and testimonial-style message cards.

## Future submission feedback

Hide for removing already approved entries is deferred for later consideration. When real submissions are connected, successful guest feedback should be a neutral thank-you, without approval/moderation wording or a promise of immediate public display. Show success only after saving succeeds. A protected admin review page was discussed; it and managed storage are not implemented yet.
