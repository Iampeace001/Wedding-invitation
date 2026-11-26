# Project instructions

Read `PROJECT_HANDOFF.md` for the current invitation details and `README.md` for setup.

Read these documents and inspect current Git status at the start of every new session. Update the handoff when decisions or pending inputs change. Follow the user's current instructions over older references.

## Current constraints

- Keep the ivory, green, and gold palette; floral envelope/gates; curved first-page layout; and bottom-right replay icon. No audio control.
- The family introduction and parent names were removed. Do not restore them from the source IV.
- The event is January 9, 2027 at 11 AM WAT (10 AM UTC), using `src/invitation.js` and `src/event.js`.
- Walimah uses `WalimahHall.jsx`, showing guests gently arriving at a hall; the former boat is no longer displayed.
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
- Fields: full name, and one of Coming / Not sure / Not coming. English/German supported.
- The user explicitly requested **form design only for now** and will supply a submission endpoint later. Submit stays disabled with a clear preview notice; do not fake receipt, send responses, or store guest data.
- This request only changes the closing text button; the four guest cards remain design-only with null destinations.
- `public/favicon.svg` supplies the ivory/green/gold SA browser icon.
