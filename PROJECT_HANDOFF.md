# Current project checkpoint

Last reviewed: 27 November 2026. Start by reading `AGENTS.md`, this handoff, and `README.md`, then inspect `git status` and the current source. This document is the continuation record if the chat is cleared.

The user's real invitation replaces the original Diana/Richard/Istanbul sample. Source: `C:\Users\Abdulmuiz\Downloads\Nikkah invitation — Shukrat & Ahmad@3x.png`.

- Couple: Shukrat Abisola & Ahmad Ayoola.
- The user later explicitly removed the family introduction and both parent names from the website. Do not restore them from the original IV.
- Nikkah: Saturday, 9 January 2027 at 11:00 AM WAT, Ahmadiyya Muslim Jama’at Central Mosque, Ede.
- Reception: immediately afterward at Ede Town Hall, Oja Timi; no separate time was supplied.
- RSVP: Abdulmuiz 09032923700; Saheed 08102658833.
- Includes Bismillah, Arabic/English Qur’an 78:8 quote, the gracious-presence closing, and Jazakumullahu khairan.
- User explicitly selected ivory, green, and gold. The Nikkah uses a mosque illustration. The user later replaced the boat with a reception hall and guests gently walking into it (`src/WalimahHall.jsx`, `src/walimah-hall.css`). Guest arrival, leg/arm movement, and subtle lights animate only while the hall is near the viewport; reduced-motion preferences show a static arrangement. Floral gate opening, satin bow, replay, live countdown, and calendar download remain.
- The existing website URL and Site project identity are retained; its display title is being updated. Do not create another Site or change access without a user request.
- Commit every completed, verified change before starting the next change, as explicitly required by the user. Check status first and leave no completed work uncommitted. The repository's `AGENTS.md` records this rule for future sessions.

## Latest first-page design

The main invitation page after the envelope/gate sequence now follows the user's floral stationery reference: large script names, diagonal ivory rose corners, a curved gold border, and a deep-green side panel for date, time, RSVP, ceremony venue, and reception. The palette remains ivory/green/gold; do not adopt the purple from the reference. Components: `src/InvitationCover.jsx`, `src/cover.css`; image: `public/art/ivory-rose-corner.png`. Exact built-in imagegen prompt is in `COVER_ARTWORK.md`. Browser checks passed at desktop, 390px, and 320px widths, including the alternate-language layout; family names do not render. Existing opening, countdown, mosque, replay, and lower sections remain. The reception uses the animated celebration hall in place of the boat.

Run commands from this `invitation/` directory (`npm run dev`, `npm run build`). Main content: `src/invitation.js`, translations: `src/copy.js`, main app: `src/main.jsx`, theme: `src/nikkah.css`. Countdown and ICS derive from the same event start. Preserve the 11 AM WAT / 10 AM UTC conversion.

Map links are venue-name searches, not verified pins. No guest-data backend. Do not invent directions, venue photographs, end times, dress codes, or additional programme items.

## English/Yorùbá localisation and reception naming

The language control is now **EN / YO**. German was fully replaced with Yorùbá in `src/copy.js`, the invitation cover, attendance dialog, closing cards, memory gallery, prayer wall, guest-message samples, and their accessibility labels. The document language is set from the selected `yo` locale. Keep Yorùbá diacritics and tone marks when editing the translated copy; do not restore the former `de` locale.

All visitor-facing uses of **Walimah** now say **Reception**, while keeping the supplied venue and timing: immediately after Nikkah at Ede Town Hall, Oja Timi. `WalimahHall.jsx` and `walimah-hall.css` deliberately retain their internal filenames/classes to avoid an unnecessary component rename; their default accessible label and all rendered copy say Reception. Production build passed and a local browser check verified the YO switch, reception labels, translated gallery/prayer/message content, and no console errors.

## Four closing cards — latest completed feature

The bottom section after the closing invitation and before the footer is a two-by-two grid of photographic tiles:

1. **Say something about us** — gold rings on green velvet.
2. **Share memories** — a cream photo album.
3. **Explore** — a garden path; reserved for the couple's story and photos.
4. **Leave a prayer for us** — prayer beads on green silk; this was the suggested fourth card.

The user explicitly chose **design only for now** and will supply a destination/submission link for each card later. `src/guest-cards.js` contains the labels, images, and `href: null` values. The component renders articles when no URL is configured, and links only when a real destination is supplied. Do not add a guestbook, upload form, database, public submissions, mock confirmations, or invented personal content. The pictures are generated decorative still lifes, not photos of the couple or their actual venues.

The feature was committed as `9791bcb` before the handoff updates. Remaining feature input: the four destination links. No other user answer is needed to keep the current design.

## Source map

| File | Purpose |
| --- | --- |
| `src/main.jsx` | Page sequence, GSAP opening, language state, replay, countdown rendering |
| `src/invitation.js` | Actual event details, contacts, map queries, ICS generation |
| `src/event.js` | Event timestamp, timezone, countdown calculation |
| `src/copy.js` | English/Yorùbá interface text |
| `src/InvitationCover.jsx`, `src/cover.css` | First-page floral stationery and green detail panel |
| `src/WalimahHall.jsx`, `src/walimah-hall.css` | Hall, moving guests, offscreen pause, motion preferences |
| `src/NikkahArt.jsx` | Mosque and decorative SVG assets |
| `src/GuestCards.jsx`, `src/guest-cards.css`, `src/guest-cards.js` | Final grid and future destination configuration |
| `src/styles.css`, `src/nikkah.css` | Base and Nikkah theme styles |
| `public/art/` | All project-bound image assets |
| `ARTWORK.md`, `COVER_ARTWORK.md`, `GUEST_CARD_ARTWORK.md` | Generated artwork provenance and prompts |

## Validation checkpoint

- `npm run build` passed after the card addition.
- Browser inspection verified the two-column desktop grid, all four images, exact English labels, no active card links, and a 390×844 mobile layout with no horizontal overflow.
- Alternate-language card labels fit within the mobile tiles. Browser console had no errors.
- Prior checks covered the floral opening/replay, calendar download, RSVP `tel:` values, mosque/hall layout, guest motion and offscreen pause.
- One-off Node checks verified January 9 is Saturday, 11 AM WAT equals 10 AM UTC, countdown rollover/expiry, and folded ICS content. The scripts are in outer `.tmp/` and are not required to run the app.
- No new test framework was installed. Run checks appropriate to the next change rather than relying on this checkpoint indefinitely.

## Hosting and session continuation

- Site ID: `appgprj_6b08277f57b08191a0c11c6b46298549`; authoritative manifest: `.openai/hosting.json`.
- Display title: **Shukrat & Ahmad — Nikkah Invitation**.
- URL: https://diana-richard-garden-invitation.abdulsalamabdulmuiz.chatgpt.site
- Owner-private access was last verified; preserve the audience. The original sample URL slug remains intentionally unchanged.
- The four-card version is being prepared for publication in this session. A deployment returned as pending is not proof it is live; check current status if asked. Git log is the authority for the latest source checkpoint.
- Never save short-lived Sites credentials in source or handoff files.
- Local Vite dependency optimization previously hit sandbox filesystem restrictions. Production build plus `npm run preview` worked; an earlier user ENOENT error was simply running npm from the workspace root instead of `invitation/`.

Suggested next-session prompt: “Read AGENTS.md and PROJECT_HANDOFF.md, inspect Git status, then continue the Shukrat & Ahmad Nikkah website. Commit each completed change before starting another.”

## Favicon

The browser tab uses public/favicon.svg: an ivory SA monogram on deep green with an antique-gold border, linked from index.html.

## Attendance acknowledgement — current request

The text button in the closing invitation section is now **Acknowledge this**, opening an in-page native dialog (`src/AttendanceForm.jsx`, `src/attendance-form.css`). It contains a full-name field and exclusive radio choices: Coming, Not sure, Not coming. English and Yorùbá are supported. The floating circular replay icon is retained.

The user explicitly answered: **form design for now; an endpoint will be provided later for submission**. No database, browser storage, network request, external application, or submission success message is implemented. Submit is disabled, and the form explicitly explains that responses are not sent or saved. Do not enable submission until a real endpoint is supplied and integrated with validation, pending/success/error states. Closing/reopening clears the draft.

Native dialog semantics provide modal interaction. Escape, the close button, and the backdrop dismiss it; focus returns to the trigger. Body scrolling is locked while open. Production build passed; browser checks verified name entry, mutually exclusive choices, disabled submission, Escape/close and focus restoration, mobile 390px layout without horizontal overflow, and alternate-language labels. The browser console reported no errors.

## Layered memory gallery — latest feature

The user supplied an overlapping/tilted card reference and requested shared memories/photos in that style, with sample pictures to preview it. `MemoriesGallery.jsx` now follows the four closing cards, before the footer, at `#memories`. It renders a Polaroid-style collage with ivory, deep-green, sage and pale-gold frames; cards gently lift on hover/focus. Desktop uses four columns with overlapping angled prints; mobile uses two staggered columns. Additional items wrap into more rows rather than being dropped.

`src/memories.js` currently supplies four clearly labelled decorative sample images, reusing the existing generated `guest-*.webp` still lifes. They are not real couple/guest photos. Each record has a stable id, src, alt, caption, optional contributor, and isSample. Text can be plain text or an English/Yorùbá object. `MemoriesGallery` also accepts a memories prop for a future approved guest-data feed and has an empty state. Do not describe sample cards as actual submissions or invent guest names/stories.

Every print opens an in-site photo viewer with an uncropped image, caption, next/previous buttons, arrow-key navigation, Escape/close/backdrop dismissal and focus restoration. No uploads, backend, local storage or submission endpoint were added. The four closing cards still have null destinations, and the attendance form remains design-only. Real sharing/submission links and a data feed are still pending user input.

Validation: production build passed; browser checks confirmed all four images load, photo enlargement/navigation/wraparound, Escape and focus restoration, 1280px desktop layout, 390px mobile collage/viewer, alternate-language text at 320px without horizontal overflow, and no browser console errors. Styles are in `src/memories-gallery.css`. Reduced-motion removes hover transition animation. Image provenance remains in `GUEST_CARD_ARTWORK.md`.

## Say something about us — message display

The user requested that words submitted through **Say something about us** appear in the style of their stacked testimonial-card reference. `src/GuestMessages.jsx` now renders a dedicated **What you say about us** section at `#guest-messages`, after the memory gallery and before the footer. Cards alternate soft green and ivory, tilt gently in opposite directions, and show a circular avatar/initials, guest name, message and gold decorative quotation mark. They do not imply star ratings or customer reviews.

`src/guest-messages.js` supplies four explicitly labelled sample wishes. These are examples, not actual submissions. The component accepts a messages prop. Records have id, name, message, optional avatar image URL, and isSample; name/message accept strings or English/Yorùbá objects. All records render, full message text is preserved including line breaks, and long words/names wrap. React renders text safely as text; do not inject submitted HTML. Without an avatar, initials are used; without entries, the section shows an empty state.

The original Say something about us card remains design-only with a null destination, as previously requested. No input form, submission endpoint, data storage, automatic live feed, or moderation workflow has been connected. The future source of approved guest messages still needs to be supplied/connected before actual guest words can automatically appear. This display request does not change attendance submission or the other cards.

Validation: production build passed. Browser checks verified four complete sample cards, 1280px desktop display, 390px mobile display, alternate-language text at 320px without horizontal overflow or clipped text, and no console errors. Presentation styles are in `src/guest-messages.css`.

## Prayer wall — latest display section

The user requested **Leave a prayer for us** in a layered-card format based on their job-card collage reference, placed between Explore and What you say about us. The new `PrayerWall.jsx` is after the existing memory gallery and immediately before `GuestMessages` in main.jsx. The four original cards (including Explore) remain above both sections. Current lower-page order: GuestCards, MemoriesGallery, PrayerWall, GuestMessages, footer.

The prayer wall uses six angled ivory cards with rounded corners, gold outlines, soft green/gold footer bands, prayer titles/text and small theme/Ameen pills. Desktop forms three overlapping columns, tablet two columns, and phones a single angled stack for readable text. Every record is rendered; longer lists wrap to more rows. `src/prayers.js` contains six explicitly labelled sample duas, written as example wishes, not quotations from scripture or real guest submissions. No company names, job data or purple palette were copied from the reference.

Future approved records can be passed through PrayerWall's prayers prop. Fields: stable id, message, optional name/title/theme/isSample. Text fields accept plain strings or English/Yorùbá objects. The full prayer text is preserved and rendered safely as text, with an empty state for an empty list. Source styles: `src/prayer-wall.css`.

No submission link, input form, storage, automatic guest feed or backend was added. The original Leave a prayer for us card still has a null destination under the user's earlier design-only instruction; its eventual link/data source remains pending. Attendance and the other guest-card submission constraints remain unchanged.

Validation: production build passed. Browser checks confirmed six cards, correct section ordering, no horizontal overflow or clipped prayer text at desktop 1280px, tablet 820px, mobile 390px and alternate-language text at 320px. No browser console errors.

## Mobile prayer layout update

At the user's request, prayers at widths up to 600px now use a single horizontal swipe track instead of a vertical stack. All records remain in one row with scroll snapping, a visible scrollbar, a swipe hint, and keyboard-focusable list. No automatic scrolling. Desktop/tablet collage remains unchanged. Production build passed; browser at 390px confirmed all six cards share one row, the track scrolls horizontally, and the page itself has no horizontal overflow. This supersedes the earlier single-column phone layout description.

## Floating guest-message wall — latest design

The user replaced the earlier testimonial-card reference with a floating chat-message collage. GuestMessages.jsx/guest-messages.css now use staggered tilted speech bubbles, small external circular avatar/initials, gold decorative heart badges and an atmospheric blurred garden background under a deep-green overlay. The existing guest-explore.webp is reused decoratively; it is not an actual venue/couple photo. Hearts are static decoration, not working like/reaction controls. Names and full message text still render safely, including line breaks and wrapped words.

The sample list now has eight shorter English/Yorùbá messages with emojis, each explicitly labelled as a sample. No real guest data, submission links, storage or automatic feed was added. This supersedes the earlier alternating full-width testimonial-card layout; do not restore it. PrayerWall remains immediately before GuestMessages, with the newly committed horizontal carousel on phones up to 600px and the original desktop/tablet collage.

Validation: production build passed. Browser checks verified desktop 1280px and mobile 390px bubble layouts, alternate-language text at 320px without clipped text or page overflow, eight sample messages, prayer track overflow confined to its horizontal container, desktop prayer columns retained, and no console errors.

## Future moderation preferences — recorded, not implemented

The user discussed guest submissions without guest sign-in, with a separate protected administrator login/page for reviewing entries. Supabase was suggested as a managed service; no provider setup, admin account, database or moderation UI has been implemented or authorized by this discussion alone.

Latest explicit preferences:
- **Hide** (removing an already approved entry from public display) is to be considered later. Record it as a deferred feature; do not implement it now.
- Guest-facing submission feedback must NOT say that a submission is awaiting approval or mention moderation. After a submission is actually saved successfully, use a neutral acknowledgement such as **Thank you for sharing with us.** Do not imply that the entry is already publicly visible.
- Internal approval handling can still be separate from the public acknowledgement. Never show success before the real save succeeds; failed submissions must get truthful error feedback.

These are future requirements only. Existing sample displays, null destination links, and the disabled attendance preview remain unchanged. No live submission/approval system is connected.
