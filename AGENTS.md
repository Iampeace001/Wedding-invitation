# Project instructions

Read `PROJECT_HANDOFF.md` for the current invitation details and `README.md` for setup.

Read these documents and inspect current Git status at the start of every new session. Update the handoff when decisions or pending inputs change. Follow the user's current instructions over older references.

## Current constraints

- Keep the ivory, green, and gold palette; floral envelope/gates; curved first-page layout; and bottom-right replay icon. No audio control.
- The family introduction and parent names were removed. Do not restore them from the source IV.
- The event is January 9, 2027 at 11 AM WAT (10 AM UTC), using `src/invitation.js` and `src/event.js`.
- Reception uses `WalimahHall.jsx`, showing guests gently arriving at a hall; the former boat is no longer displayed.
- The four closing cards are design only. Future destinations go in `src/guest-cards.js`; all are currently null. Do not invent links or add a submission backend. Explore is for the couple's story and photos.
- Preserve Site identity and access; the existing URL still has its original sample slug.

## Commit workflow required by the user

- Inspect Git status before starting a new change.
- Commit outstanding authorized project changes before implementing another change; preserve unfamiliar user edits.
- Commit each completed, verified change with a descriptive message before starting the next one.
- Keep commits small enough to review or revert independently.
- Before handoff, verify all completed project changes are committed and the working tree is clean.
- Do not make empty commits when there is nothing to commit.

Run commands in this directory. Preserve the existing Site identity, approved invitation details, floral opening, and ivory/green/gold design.

## Attendance form and favicon

- The closing text replay button is now **Acknowledge this**, opening `AttendanceForm.jsx` inside the website. Keep the separate floating replay icon.
- Fields: full name, and one of Coming / Not sure / Not coming. English/Yorùbá supported.
- The user explicitly requested **form design only for now** and will supply a submission endpoint later. Submit stays disabled with a clear preview notice; do not fake receipt, send responses, or store guest data.
- This request only changes the closing text button; the four guest cards remain design-only with null destinations.
- `public/favicon.svg` supplies the ivory/green/gold SA browser icon.

## Memory gallery

- `MemoriesGallery.jsx` after the closing cards shows a layered, tilted photo collage inspired by the user's reference. Preserve the ivory/green/gold design and responsive two-column mobile layout.
- Four decorative sample photos in `memories.js` are labelled as samples. They reuse existing generated artwork; do not present them as actual guest uploads or couple photos.
- Cards open an in-site photo viewer with previous/next and keyboard/close controls. The component renders the full supplied list, wrapping more records to new rows.
- No upload service, data feed or storage has been connected. Await the user's sharing/submission destinations and approved photos. Existing attendance design-only and null guest-card-link constraints still apply.

## Guest messages

- `GuestMessages.jsx` after the memory gallery displays Say something about us entries in floating chat-style bubbles with avatars/initials and decorative hearts, matching the latest reference within the existing palette.
- `guest-messages.js` contains eight explicitly labelled sample wishes. Do not call these real guest submissions. Future messages can be supplied via the messages prop; display full text safely, with initials when no avatar is available.
- The user has not supplied the submission destination/data feed. Do not add a backend or fake automatic updates. The original Say something about us card is still design-only/null, and the attendance form remains a disabled preview.

## Prayer wall

- `PrayerWall.jsx` sits after MemoriesGallery and immediately before GuestMessages, following the user's requested placement after Explore and before What you say about us.
- Keep its layered angled ivory cards, gold/green footer bands, and desktop/tablet collage and horizontal phone carousel (up to 600px). Source data: prayers.js; styles: prayer-wall.css.
- Six labelled example duas preview the display; do not describe them as actual submissions or scripture quotes. Future approved records can be passed through the prayers prop.
- No prayer submission destination/feed/backend is connected. The original prayer card remains design-only/null, and other submission constraints are unchanged.

Latest design overrides: GuestMessages uses staggered speech bubbles over a blurred decorative garden/deep-green background, replacing the older testimonial cards. Hearts are decorative. Prayers use horizontal scrolling on phones, with a swipe hint and visible scrollbar; preserve desktop/tablet collages. All submission sources remain pending.

## Deferred moderation decisions

- Hide for already approved/public entries is a future consideration, not a feature to implement now.
- Future successful submission confirmations should thank the guest without mentioning pending approval/moderation or promising immediate publication. Suggested wording: Thank you for sharing with us. Show it only after a real successful save.
- Guest sign-in is not intended; a protected administrator-only login/page was discussed for future review. Managed storage/admin integration is not implemented. Do not treat this discussion as authorization to provision it.
