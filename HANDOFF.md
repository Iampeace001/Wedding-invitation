# Project Handoff State

**Last Updated:** 2026-12-22 WAT
**Current Phase:** Phase 3 Implementation — photo wall horizontal rail and four-photo paging built; viewport verification pending
**Dev Server:** `volta run --node 22 npm run dev` — http://127.0.0.1:5173/ (system Volta default is Node 14; Vite 7 needs Node 22)

## 1. Tech Stack & Key Files
- Stack / Styling / Motion: React 19 + Vite 7, hand-written CSS (minified one-line rules in `styles.css`, `nikkah.css`, `cover.css`), GSAP 3 + ScrollTrigger, native `<dialog>`.
- Fonts: Google Fonts (Amiri, Cormorant Garamond, Great Vibes, Jost) via one preconnected `<link>` in `index.html`.
- Key files:
  - `src/main.jsx` — envelope/gates opening, header, countdown, celebration, RSVP, closing, acknowledge popup.
  - `src/InvitationCover.jsx` + `src/cover.css` — curved first-page card and green sidebar.
  - `src/GuestCards.jsx`, `MemoriesGallery.jsx`, `PrayerWall.jsx`, `GuestMessages.jsx` (+ css/data files) — post-closing guest sections (all sample/design-only).
  - `src/AttendanceForm.jsx` — Acknowledge form (submit disabled preview).
  - `src/copy.js`, `src/invitation.js`, `src/event.js` — EN/YO copy and event data.
- Screenshots from WSL: Linux Chromium lacks system libs, so drive Windows Chrome with `playwright` copied to `%TEMP%\inv-shot` and run via `powershell.exe ... volta run --node 22 node <script>` against http://127.0.0.1:5173.
- Desktop verification: VS Code embedded browser cannot exceed ~360px width. Use headless Chrome (`C:/Program Files/Google/Chrome/Application/chrome.exe`) driven by a temporary `playwright-core` install outside the repo (e.g. `%TEMP%\inv-audit`; the one from this session was deleted).

## 2. Completed & Verified
- [x] Phase 1 audit at 390/360 (embedded browser) and 1440 (headless Chrome). Zero JS errors, zero horizontal overflow. Findings below.
- [x] Phase 2 plan approved by user: all items A1–C9.
- [x] A1 Acknowledge popup now lives only while `.closing` is ≥40% visible; dismiss/open retires it for the visit (`src/main.jsx`). Verified headless 390px: visible at closing, hidden at top/messages, never returns after dismiss.
- [x] A2 Legibility: countdown labels 12px (11px at ≤360), timezone 12px, cover sidebar facts 13.5–14.5px, eyebrows 12px, envelope date/skip 12px, footer 11–12px; Save the date restyled as ivory outline pill; EN/YO buttons and popup close 44×44. Verified 390/360 (EN+YO)/1440: no overflow, no mobile targets <44px.
- [x] A3 Desktop cover: top bouquet 43%→31% width; `.cover-facts` top padding now 88% of sidebar width (tracks bouquet scale), facts top-aligned with tighter rhythm; card min-height 1140 (1180 ≥1450px). Measured 820–1600px: first fact starts below bouquet, last fact inside card. Mobile unchanged.
- [x] A4 Removed per-section "may be displayed publicly" notices from Memories/Prayers/Messages (one consolidated notice remains in Be part of our story + attendance form); per-item Sample labels and one quiet preview line per section kept. Guest-card underline now only on `a.guest-card` (real links). Verified 390.
- [x] A5 `index.html`: OG + Twitter tags, `public/og-image.jpg` (1200×630, 45 KB, rendered from envelope), `viewport-fit=cover` so existing `env(safe-area-inset-*)` works; Google Fonts moved from two chained CSS `@import`s to one preconnected `<link>`. Verified all 4 fonts load, 9 OG tags present. README updated.
- [x] A6 Removed `src/Boat.jsx`, `public/art/bosphorus-garden.webp`, `public/art/ivory-rose-corner.png` (~2 MB) and dead `.boat/.building` CSS; cover bouquets use WebP directly; package renamed `shukrat-ahmad-invitation` (package.json + lock). Build OK, cover verified 390.
- [x] B7 Prayer wall: removed tilt/lift/overlap; even grid (3 col desktop, 2 col 601–1000px), equal-height cards with footer band pinned to bottom; hover lift only. Phone carousel kept. Guest messages: emoji removed from samples (EN+YO); ≤420px single staggered column at 88% width with ±1.5° tilt; `overflow-wrap:break-word` (no mid-word splits). Hearts/avatars kept (earlier user requirement). Verified 360/820/1440. README updated.
- [x] B8 Replay button gets `.is-tucked` (fade + visibility hidden, not focusable) while the cover's bottom is below 60% of the viewport and while scrolling down; reappears after 700 ms idle or on scroll-up (rAF-throttled passive listener in `src/main.jsx`). Verified 390: tucked at cover / scrolling down, shown after idle / scroll-up. README updated.
- [x] D1 Yorùbá glyphs: Jost (and Outfit, Figtree and others) lacks ẹ/ọ/ṣ. Coverage-tested candidates; added a `--sans` variable, Jost for EN and Mulish 300–500 under `:root:lang(yo)`. Hard-coded Jost in attendance-form/memories-gallery now uses `var(--sans)`. Verified 360 YO: Mulish loaded, no overflow; EN unchanged, Mulish not downloaded.
- [x] D2 Envelope: removed the S/A crest (the S&A wax seal is the single mark; crest kept on closing) and the pointing-hand `TapCueArt` + its CSS/keyframes. Seal ripples + 'Open the invitation' caption remain the tap cue; eyebrow spacing added. `og-image.jpg` re-rendered to match. Verified 360/390/1440/1440×640 + full opening.
- [x] D3 RSVP numbers now appear once (RSVP section, large tel: buttons). Cover sidebar RSVP fact keeps label + icon, links 'See contacts ↓' to `#rsvp` (new copy key `rsvpContacts`). Removed unused `.cover-rsvp strong` CSS. Desktop card min-height trimmed to 1080 (1120 ≥1450px) since the sidebar is shorter. Verified 360 YO/390/1440.
- [x] C9 Venue cards: `.event-actions` row with View location · Copy address (clipboard API + execCommand fallback, "Address copied" for 2.5 s + polite live region) and, on the Nikkah card, Add to calendar (reuses `.ics`). `venueAddress()` helper added to `invitation.js`. New EN/YO copy keys `copyAddress`, `addressCopied`, `addCalendar`. Verified 360/390/1440: copies the right text, downloads `shukrat-ahmad-nikkah.ics`, targets 44px tall, no overflow.

- [x] S1 Gifts (`#gifts`, after RSVP): green bank card from `invitation.gift` (Abdulsalam A. · 8164671994 · OPay; full name shortened at user request), grouped number, **Copy account number** (shared `copyText` helper, live region, 12 ms haptic), scroll tilt + one gold sheen; nav link `giftNav`. EN+YO keys `giftNav/giftEyebrow/giftTitle/giftText/accountName/accountNumber/bank/copyAccount/accountCopied`. Verified 360 YO/390/820/1440.
- [x] S2 Ornaments and mosque/hall line art draw on (stroke-dashoffset) in `main.jsx`; lanterns/stars/guests excluded and fade in.
- [x] S3 Section `h2`s rise from a clip-path mask; Arabic verse wipes right to left.
- [x] S4 RSVP contacts: **Call** + **WhatsApp** (`wa.me`, prefilled `waGreeting` EN/YO), contacts stagger in. `.rsvp-contact` is now a `div` (hover background removed).
- [x] S5 Guest wishes: ≤760px shows 4 bubbles + read-more toggle (`GuestMessages.jsx`, `ScrollTrigger.refresh()` on toggle); bubbles slide in from their side.
- [x] S6 Mobile drawer scales in, links stagger (`--i`).
- [x] S7 Petal shower (14 CSS petals, z 21) starts at 2.9 s of the opening timeline, unmounted after 4.6 s; not shown on Skip/reduced motion.
- [ ] Gift card upgrade (2026-12-22): follows the user’s reference card layout. Favicon at top-left with `S&A` tagline; OPay at top-right; account number centered; expiry `01/27` with no label; `Abdulsalam Ahmad` with no cardholder label. The account number begins fading onto the POS screen at the same ScrollTrigger timeline position where the card starts entering the left POS’s right-edge slot. Reduced motion hides the POS. `npm.cmd run build` and `git diff --check` pass; viewport verification remains pending.
- [ ] Photo wall update (2026-12-22): all loaded photos are immediately available in snap-aligned horizontal pages of four. Each page restores the previous card styling, with four across on desktop and a 2×2 grid on phones. Horizontal swipe/scroll reaches every page without pressing the button. “Show more photos” stays below as a next-page shortcut and disables at the last page. Build/viewport verification for this navigation update is pending.
- [x] Next arrow (`NextSection` in `main.jsx`, `.next-section` in `styles.css`): icon-only double-chevron circle (gold double ring, pulsing halo, cascading chevrons; ripple + chevron dive on press) that glides with GSAP `ScrollToPlugin` (power3.inOut, 0.8–1.5 s; instant under reduced motion; temporarily clears html `scroll-behavior`) to the next child of `<main>`, then sweeps a gold line under the header (threshold = scroll-padding-top + 16); hidden on the last section and while the menu/attendance dialog is open; sits above the acknowledge popup on desktop and becomes a circle above Replay on phones. Clicked through all 10 sections at 360/390/1440, EN+YO.
- [x] Mobile drawer background is now fully opaque (`#fcf8ef`).
- [x] Acknowledge form: the name field no longer loses focus every second (the countdown re-render re-ran the dialog setup; `onClose` now lives in a ref). The closing-section "Acknowledge this" is now a green pill CTA (`.ack-cta` in `nikkah.css`: gold ring, glow pulse, sheen, twinkling stars; static under reduced motion).
- [x] Review P1 quick fixes (2026-12-21, `_bmad-output/review-2026-12-21.md`):
  - `public/art` re-encoded, 3.0 MB down to 1.1 MB; originals are in git history.
  - `floral-gates.webp` is preloaded, and `<meta name="robots" content="noindex,nofollow">` is in `index.html`.
  - Phone polaroids no longer cover each other's captions (gutter, smaller tilt).
  - Guest tiles link to `#guest-messages`, `#memories`, `#celebration` and `#prayers` in the same tab. External `href`s still open a new tab.
  - Sample content is now controlled by **`invitation.isProduction`** (see the next item).
  - Draw-on and wall tweens are guarded, so the console is clean with or without samples.
  - Gift card labels are 11px.
  - Verified at 360/390/1440 with no overflow and no console warnings.
- [x] Test/production switch, photo sharing and faster loading (2026-12-21):
  - **`invitation.isProduction`** in `src/invitation.js` (default `false`). While `false`, every day-only feature is visible for testing: the "Today is the day" banner (`#today`), the upload panel (`#share-photos`, inside Memories) with a "Test mode" pill, and the sample photos, prayers and messages. When `true`, samples are hidden, the today banner shows only on 9 Jan 2027, and uploads stay open from 9 Jan through 16 Jan 2027 (`photos.openDaysAfter: 7`; Africa/Lagos dates, `eventPhase()`/`dayFeaturesOn()`/`uploadsOpenOn()` in `src/event.js`). Before the day the panel says "come back on 9 January"; in the week after, its title reads "Share your photos from the day"; after 16 Jan it shows a thank-you.
  - Uploads: `src/photos.js` + `src/PhotoShare.jsx` + `src/photo-share.css`. Unsigned upload to Cloudinary `dgebthjfj`, preset `nikkah_guests`. Photos are compressed in the browser (max 2000px, JPEG 0.85; HEIC falls back to the original file), checked against 10 MB, and capped at 20 per device (confirmed by the user) (soft, localStorage). The optional name goes in Cloudinary `context` (`guest=`). Test uploads are tagged `nikkah-2027-test`; production uses `nikkah-2027`, so test photos never reach the live wall.
  - Live wall: `MemoriesGallery` reads `res.cloudinary.com/dgebthjfj/image/list/<tag>.json` when the section is near the screen, polls every 60 s while uploads are open, shows newest first in horizontal pages of four (four across on desktop, 2×2 on phones). All loaded pages are reachable by scrolling; the bottom “Show more photos” button advances to the next page. New photos drop in with `.is-new`.
  - Loading: inline "S & A" splash in `index.html` shows before the JS arrives; Google Fonts load without blocking; the cover rose corners and the blurred `guest-explore` background wait until the window `load` event (or the envelope opening). Throttled to 200 KB/s, first paint went from blank to 1.2 s, and the gates finish 1 s sooner.
  - Verified: mock upload at 390/1440, real Cloudinary returns the friendly "not switched on yet" message, `isProduction: true` hides the banner, test pill, samples and file input. 360/1440 no overflow; the only console line is Cloudinary's 401 until the resource list is un-restricted.
- Final check: 360/390/1440 no overflow, no console errors; reduced motion leaves gift card, headings and line art fully visible.
- **Guest text storage: Google Sheet + Apps Script (built and connected 2026-12-21).** `sheet.url` is set. Real test in test mode passed: wish, prayer and attendance saved (~3 s round trip), and a fresh visitor saw the wish and prayer. Test rows named "Setup Check" are in the Sheet (Env=test).
  - Cloudinary: the unsigned preset works (a test upload landed as `nikkah_guests/…` with tag `nikkah-2027-test`), but **"Resource list" is still restricted** (`x-cld-error: Resources of type list are restricted`), so the photo wall can't load yet. The user must untick it.
  - Backend: `setup/apps-script.gs` (the user pastes it in; also embedded in `SETUP-GUIDE.md`). Tabs Wishes/Prayers (with a Hidden checkbox), Attendance, Photos. `doPost` validates input, uses a honeypot, rate-limits 8 per phone per kind per 10 min (photos 25), escapes formulas and locks around writes. `doGet?kind=wish|prayer&env=test|live` returns non-hidden rows, newest first, cached 30 s. Attendance and photos are never returned.
  - Client: `src/sheet.js` (`SHEET_READY`, env `test`/`live` from `isProduction`, device id). **All posts (test and live) go `no-cors` + `keepalive` and the form shows success immediately (the user's rule, 2026-12-21). The guest never sees save errors or the rate limit.**
  - Walls: `src/useLiveEntries.js` loads when near the screen, polls every 45 s while the wall is in view and the tab is visible, merges the guest's own posts instantly, and new cards get `.is-new`. `GuestNoteForm.jsx` + `guest-notes.css` provide the "Write your wishes" / "Leave a prayer" CTA and pop-up. `AttendanceForm.jsx` now submits for real (values stored in English). `PhotoShare.jsx` logs each Cloudinary upload to the Photos tab.
  - With `sheet.url: ''` the forms show the "not connected yet" notice and submit is disabled.
  - Verified with a mocked Apps Script at 360/390/1440: wish and prayer post, success panel, the card drops in at the top, error message for `slow-down`, the name is prefilled next time, attendance success, no overflow, clean console. Script logic was unit-tested in Node with mocks. Not yet tested against a real deployment.

### Audit findings (blunt)
_Status: weak items 1–8 and 10 and all performance/sharing items are resolved (Section 2), except the absolute OG URL. Item 9 was resolved later in D2/D3._
**Works:** envelope + floral gates opening; curved cover card with rose corner and green sidebar; Bismillah/Qur'an 78:8 blessing; countdown arches; line-art mosque/hall; palette discipline.

**Weak / needs removal:**
1. Acknowledge popup, once triggered, stays fixed on screen everywhere (even back over the cover), covering the venue, the guest-card notice and content. Nagging.
2. Desktop cover: rose bouquet covers "SATURDAY" in the sidebar.
3. Legibility: countdown labels 9px; sidebar date/time/RSVP/venue 10–12px; "Save the date" / "Discover our day" CTAs 11px and read as captions, not buttons. EN/YO toggle 38×34 (<44).
4. Desktop prayer wall: tilted cards overlap and clip each other's text.
5. Tilt fatigue: memories, prayers and messages are all rotated collages — three sections in a row with the same gimmick.
6. Guest messages: OS emoji (💛✨🥰🤲) cheapen the bubbles; at 360px two-column bubbles break words ("Congratulatio ns!"); avatar + heart badge clutter; large dead green space at bottom.
7. Repeated disclaimers: "may be displayed publicly" + "sample…" lines appear 4× each — visual noise.
8. Guest-card headings underlined like links but are inert (href null); card photos duplicate the memory-gallery samples.
9. Redundancy: RSVP numbers shown in sidebar AND full RSVP section; monogram drawn twice on envelope (S/A crest + S&A seal); stock pointing-hand cursor icon.
10. Floating replay button overlaps headings/venue text on mobile.

**Performance & sharing:**
- No Open Graph / Twitter meta — WhatsApp preview will be bare. No `og:image` asset.
- Fonts via chained render-blocking `@import`; no preconnect.
- Dead files: `src/Boat.jsx`, `public/art/ivory-rose-corner.png` (1.6 MB PNG fallback still referenced in `<picture>`), `public/art/bosphorus-garden.webp` (confirmed unreferenced). Package name still `diana-richard-invitation`.

## 3. In Progress / Open Notes
- [ ] Gift card / POS viewport verification is outstanding (see Section 2). Local Node 24.15.0 can build the project, but Volta is not on PATH or in the expected `%LOCALAPPDATA%\Volta\bin` location. Native Chrome accessibility capture failed on the local preview; if that remains unavailable, viewport review may need user screenshots.
- [ ] New Yorùbá strings for the today banner and photo panel (`src/copy.js`, `src/PhotoShare.jsx`) need a native-speaker check. The user will review all Yorùbá at the end.
- [x] Absolute OG URLs: `vite.config.js` makes `og:image`/`twitter:image` absolute and adds `og:url` from `SITE_URL` (or Vercel/Netlify production URL) at build. Still set `SITE_URL` once the domain is known if hosting elsewhere. (User supplied a WhatsApp *group invite* link when asked — not the site URL; not used anywhere.)
- [ ] Yorùbá strings added this session (`Ṣe ẹ̀dà àdírẹ́sì`, `A ti ṣe ẹ̀dà àdírẹ́sì`, `Fi sí kalẹ́ńdà`, `Wo àwọn olùbásọ̀rọ̀`) should be checked by a native speaker.


## 4. Next Up (Priority Queue)
Approved scope A1–C9 is complete. Remaining items are waiting on user input or new approval:
1. **Live site URL:** build with `SITE_URL=<domain>` (automatic on Vercel/Netlify); verify the WhatsApp preview after deploy.
2. **Sheet connected and tested.** Remaining: Cloudinary "Resource list" un-restrict (user), then re-test the photo wall. Google Forms (`plan/google-forms-submission-plan.md`, the user's file) is **superseded** by the Sheet decision. The WhatsApp group link the user pasted has **not** been wired anywhere.
3. **Remaining audit item (propose before doing):** desktop nav is tight at 761–900px.
4. Native-speaker check of new Yorùbá strings (Section 3), now also the gift, WhatsApp, read-more and `nextSection` (`Lọ sí apá tó kàn`, aria-label only) strings. An orthography pass (tone marks, `sí i` spacing) was done 2026-12-21; meaning still needs a native check.
5. Ideas not yet approved: optional bank logo/QR on the gift card.
6. Cloudinary console steps (SETUP-GUIDE Part A) are still pending from the user.
7. Complete 360/390/1440 viewport verification of the reference-layout card, OPay, expiry and POS account-number reveal, then mark it complete here.
8. Build and verify four-photo horizontal pages at 360/390/1440; confirm touch/keyboard scrolling reaches all pages and the bottom button advances one page.
## 4a. Discussion Phase — DO NOT IMPLEMENT until the user says "go ahead"
Status (2026-12-21): the user is reviewing everything first and will give one go-ahead. Track decisions here; implement nothing from this list until then.

**Decided**
- Photo uploads and display: **Cloudinary**. The user has created an API key named `wedding` (key `877751725819464`, created Dec 21 2026).
  - **The API secret must never be committed or shipped to the browser.** The static site should upload with an **unsigned upload preset**, restricted to a folder, image formats and a size cap, so no secret is needed client-side. If signed uploads or an admin/moderation tool are needed later, the secret goes only in host env vars (`CLOUDINARY_API_SECRET`) for a serverless function.
  - The user shared the secret in chat and a screenshot, so **recommend regenerating it** in Cloudinary before go-live.
  - **Implemented in test mode** (see §2). The user must do two things in the Cloudinary console before uploads work:
    1. Settings → Upload → Upload presets: add an **Unsigned** preset named **`nikkah_guests`** (asset folder `nikkah-2027`, allowed formats jpg, png, webp, heic, max file size 10 MB).
    2. Settings → Security: un-tick **"Resource list"** under restricted media types, so the wall can read `/image/list/<tag>.json`.
  - **Go-live checklist:** set `isProduction: true` in `src/invitation.js`; delete the test photos (tag `nikkah-2027-test`) in Cloudinary if wanted; regenerate the API secret; generate the venue QR pointing to `<domain>/#share-photos`.
  - Confirmed: 20 photos per phone; uploads close 7 days after the event. Still open: venue QR once the domain is known.
- Text submissions (attendance, wishes, prayers): **decided and built. Google Sheet + Apps Script** (see §2). Google Forms is not used.
- **Proposal (2026-12-21; accepted and built):** where the three guest tiles save and read from.
  - *Share memories* → **Cloudinary**, already built (§2).
  - *Say something about us* and *Leave a prayer for us* → one **Google Sheet with an Apps Script web app** (plan Approach B). `doPost` appends a row (tabs `Wishes`, `Prayers`, `Attendance`; columns time, name, message, lang, env=test/live, Hidden). `doGet` returns live, non-hidden wishes and prayers as JSON, newest first. Attendance is never returned.
  - Why B instead of plain Forms (A): no moderation means entries must show straight away, which needs a read-back. A Google Form cannot be read back without publishing the whole sheet, and `no-cors` cannot confirm a save. B gives a real "saved" reply, instant display, the couple owns the data in Google Drive, it is free, and there is no secret in the browser.
  - Site: each wall gets a "Write a wish" / "Leave a prayer" button opening a modal styled like Acknowledge. It shows the guest's entry immediately and polls every 60 s, like the photo wall. `isProduction: false` writes `env=test`, so tests never appear live.
  - Removing something: tick *Hidden* in the Sheet (or delete the row). Spam: honeypot field, length limits, per-device limit, a simple rate check in the script.
  - Needs from the user: create the Sheet, paste the script I provide, Deploy → Web app (Execute as me, Anyone), and send the `/exec` URL.

**Answers (2026-12-21)**
- Cloud name: `dgebthjfj`.
- Moderation: **none**. Photos and wishes appear immediately. (Keep the public-display note, plus a "remove my photo" contact.)
- Limits: **photos only**, max **10 MB per file** before browser compression. Per-guest cap is still to confirm; proposed 20 photos per upload session (there is no login, so a cap can only be soft, per device).
- Upload window: **9 Jan 2027 through 16 Jan 2027** (event day plus 7 days, WAT). Closed before the day. 20 photos per phone confirmed.
- Venue QR code: **yes**.
- Guest name: **optional** per photo.
- Go-ahead given for **review quick fixes (P1) only**. **P1 is done** (see §2). Couple content (programme, dress code, FAQ, landmarks, hotels, live stream, RSVP deadline, hashtag) comes next. Google Forms is a separate discussion.

**Open questions for the user (answer before go-ahead)**
Answered: 1, 4 (event day only; the after-day state is still open), 5 and 6. For 3, only the per-guest cap is open. Still open: 2 (only if moderation is added later) and 7 (couple content).
1. Moderation: should photos and wishes appear immediately, or only after approval? (Recommended: approval via a Cloudinary tag such as `approved`, or a moderation queue.)
2. Who approves, and from where (Cloudinary console vs a simple admin page)?
3. Upload limits: number of photos per guest, max size (recommend browser compression to about 1600 px, JPEG q80), and whether videos are allowed.
4. Upload window: before the day, on the day only, or until a week after?
5. QR code at the venue: yes/no, and what it opens (`/#memories` upload).
6. Guest name required with each photo?
7. Which review items to do: `_bmad-output/review-2026-12-21.md` (P1–P3 plus the before/on/after-the-day list). Needs content from the couple: programme, dress code/aso-ebi, FAQ answers, venue landmarks, hotels, live-stream link, RSVP deadline, hashtag.

**Proposed work order after go-ahead:** P1 fixes (images, captions, dead tiles, sample flag, noindex), then content sections, then date-driven before/today/after modes plus offline caching, then Cloudinary uploads and gallery, then Google Forms.

## 5. Design Decisions & Constraints
- Keep ivory/green/gold palette, floral envelope/gates, curved first page, bottom-right replay icon. No audio.
- Never restore family intro or parent names. Event: 9 Jan 2027 11:00 WAT; Nikkah at Ahmadiyya Muslim Jama'at Central Mosque, Ede; Reception at Ede Town Hall, Oja Timi.
- Forms save to the Google Sheet (disabled preview only while `sheet.url` is empty). Always fire-and-forget: success shows instantly. Wishes and prayers are open at all times (assumption); guest cards link to in-page sections; samples labelled; no moderation wording.
- `invitation.isProduction` is the single dev/prod key. Any new day-only feature must be gated with `dayFeaturesOn()` and any sample content with `showSampleContent`, so `false` shows everything for testing and `true` follows the real date. Photos go only to Cloudinary via the unsigned preset; never ship the API secret.
- EN + YO must both be updated for any copy change.
- Gift animation stays within the existing green/gold visual system and is disabled when reduced motion is requested; the copy-account control remains outside the animated scene.
- Gift card reference layout: favicon logo plus `S&A` tagline at top-left, OPay and contactless mark at top-right, account number centered, expiry `01/27`, `Abdulsalam Ahmad` at bottom-left. POS remains on the left with a right-edge reader slot; card moves left and is masked at the edge to read as insertion, and the account number starts appearing on the POS display at insertion start.
- Working tree at session start had user-made uncommitted changes: rewritten `AGENT_WORKFLOW.md`; deleted `AGENTS.md`, `ARTWORK.md`, `COVER_ARTWORK.md`, `GUEST_CARD_ARTWORK.md`, `HANDOFF.md`, `PROJECT_HANDOFF.md`. This file recreates `HANDOFF.md` fresh.

## 6. Exact Next Prompt for New Session
> "Read `AGENT_WORKFLOW.md` and `HANDOFF.md`. Finish build and viewport verification of the gift card gold chip and scroll-triggered POS transition (Section 2 item; code is in `src/main.jsx` and `src/nikkah.css`). Update this handoff when verified."
