# Current project checkpoint

The user's real invitation replaces the original Diana/Richard/Istanbul sample. Source: `C:\Users\Abdulmuiz\Downloads\Nikkah invitation — Shukrat & Ahmad@3x.png`.

- Couple: Shukrat Abisola & Ahmad Ayoola.
- The user later explicitly removed the family introduction and both parent names from the website. Do not restore them from the original IV.
- Nikkah: Saturday, 9 January 2027 at 11:00 AM WAT, Ahmadiyya Muslim Jama’at Central Mosque, Ede.
- Walimah: immediately afterward at Ede Town Hall, Oja Timi; no separate time was supplied.
- RSVP: Abdulmuiz 09032923700; Saheed 08102658833.
- Includes Bismillah, Arabic/English Qur’an 78:8 quote, the gracious-presence closing, and Jazakumullahu khairan.
- User explicitly selected ivory, green, and gold. The Nikkah uses a mosque illustration. The user later replaced the Walimah boat with a large hall and guests gently walking into it (`src/WalimahHall.jsx`, `src/walimah-hall.css`). Guest arrival, leg/arm movement, and subtle lights animate only while the hall is near the viewport; reduced-motion preferences show a static arrangement. Floral gate opening, satin bow, replay, live countdown, and calendar download remain.
- The existing website URL and Site project identity are retained; its display title is being updated. Do not create another Site or change access without a user request.
- Commit every completed, verified change before starting the next change, as explicitly required by the user. Check status first and leave no completed work uncommitted. The repository's `AGENTS.md` records this rule for future sessions.

## Latest first-page design

The main invitation page after the envelope/gate sequence now follows the user's floral stationery reference: large script names, diagonal ivory rose corners, a curved gold border, and a deep-green side panel for date, time, RSVP, ceremony venue, and Walimah. The palette remains ivory/green/gold; do not adopt the purple from the reference. Components: `src/InvitationCover.jsx`, `src/cover.css`; image: `public/art/ivory-rose-corner.png`. Exact built-in imagegen prompt is in `COVER_ARTWORK.md`. Browser checks passed at desktop, 390px, and 320px widths, including German text; family names do not render. Existing opening, countdown, mosque, replay, and lower sections remain. The Walimah now uses the animated celebration hall in place of the boat.

Run commands from this `invitation/` directory (`npm run dev`, `npm run build`). Main content: `src/invitation.js`, translations: `src/copy.js`, main app: `src/main.jsx`, theme: `src/nikkah.css`. Countdown and ICS derive from the same event start. Preserve the 11 AM WAT / 10 AM UTC conversion.

Map links are venue-name searches, not verified pins. No guest-data backend. Do not invent directions, venue photographs, end times, dress codes, or additional programme items.
