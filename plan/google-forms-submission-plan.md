# Plan: Accept guest submissions with Google Forms (no custom backend)

**Status:** Plan only. Nothing is implemented yet. The Acknowledge form still has Submit disabled.
**Goal:** Let guests submit from the invitation website. Save responses to Google Forms / Google Sheets without building or hosting our own backend.

---

## 1. What needs to accept input

| Site feature | Where it lives today | Fields needed |
|---|---|---|
| **Acknowledge this** (attendance) | `src/AttendanceForm.jsx`: real in-site form, Submit disabled | Full name, attendance (Coming / Not sure / Not coming) |
| **Say something about us** (wishes) | Guest card in `src/guest-cards.js` (`href: null`); shown in `GuestMessages.jsx` | Name, message |
| **Leave a prayer for us** | Guest card (`href: null`); shown in `PrayerWall.jsx` | Name (optional), prayer text |
| **Share memories** (photos) | Guest card (`href: null`); shown in `MemoriesGallery.jsx` | Name, photo file(s), caption |
| **Explore** | Guest card (`href: null`) | Not a form. It is for the couple's story/photos. |

Two separate problems:
1. **Writing:** getting a guest's answer into Google.
2. **Reading:** showing approved wishes, prayers or photos back on the website. Google Forms cannot do this by itself (see Section 5).

---

## 2. Approaches (writing data)

### Approach A: Post directly to the Google Form from our own form ⭐ recommended for attendance, wishes and prayers
Keep our styled form. When the guest presses Submit, the browser sends the answers straight to the Google Form's public `formResponse` URL. Google stores them in the Form and its linked Sheet.

How it works:
- Every Google Form question has a hidden field name such as `entry.123456789`.
- Get the names from **Form ⋮ → Get pre-filled link**: fill in dummy answers, copy the link, and read the `entry.NNN` keys.
- Submit with `fetch(FORM_URL, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({...}) })`, or post a hidden `<form>` into a hidden `<iframe>`.

| Pros | Cons |
|---|---|
| Zero backend, free, nothing to host | Google does not officially document or support this, so it could change |
| Keeps the ivory/green/gold design and EN/YO wording | `no-cors` means **we cannot read Google's reply**. We know the request was *sent*, not that it was *saved* |
| Responses land in a Google Sheet automatically | **No file uploads**: Google's file-upload question needs the guest signed in to Google and cannot be posted this way |
| Very small code change | The Form must be open to everyone (no sign-in, no email collection) |

Best for: attendance, wishes and prayers.

### Approach B: Google Apps Script web app writing to a Google Sheet
Create a Google Sheet, then add a short Apps Script (`doPost`) deployed as a **Web app (Anyone)**. Our form POSTs to that script URL. The script appends a row and returns JSON `{ ok: true }`.

| Pros | Cons |
|---|---|
| Still no server to host: Google runs it for free | It is code we own (about 30 lines of Apps Script), a "mini backend" hosted by Google |
| **Real success/error reply**, so "Thank you for sharing with us" can be shown honestly | Quotas: ~20k script runs/day on free accounts (far above wedding needs) |
| Can validate, trim, de-duplicate and add a `Status` column for approval | Needs `Content-Type: text/plain` to avoid CORS preflight. The response arrives after a Google redirect |
| Can accept **photo uploads** (send as base64, save to a Drive folder) | Each new deploy changes the URL unless "Manage deployments → Edit" is used |
| The same script can **serve approved entries back** (`doGet`); see Section 5 | |

Best for: anything that needs confirmation, photos, or displaying entries on the site later.

### Approach C: Embed the Google Form in the site (iframe)
Put Google's form inside our modal with `<iframe src="…/viewform?embedded=true">`.

| Pros | Cons |
|---|---|
| Easiest, fully supported, file uploads work | Looks like Google, not like the invitation (breaks the palette and typography) |
| Google shows its own confirmation | English/Yorùbá switching must be handled with two Forms |
| | Heavy on mobile and awkward inside a small modal |

Best for: a quick fallback.

### Approach D: Link out to the Google Form (guest cards open the Form)
Set each guest card's `href` in `src/guest-cards.js` to its Google Form URL. The guest leaves the site, fills in the Form and comes back.

| Pros | Cons |
|---|---|
| Zero code: only the four `href` values change | Leaves the website, so the experience feels less polished |
| File upload works (guest signs in to Google) | Photo uploads require a Google account |
| Fully supported by Google | |

Best for: **Share memories** (photos) if we don't use Approach B.

### Approach E: Non-Google form services (for comparison)
Formspree, Getform, Web3Forms, Basin, Netlify Forms (if hosted on Netlify).
- Pros: real success/error replies, spam filtering, email notifications.
- Cons: a third-party account, free tiers limit submissions or features, and data lives outside Google.

### Not viable: Google Sheets API straight from the browser
Writing to Sheets needs OAuth or a service-account key. Putting that in front-end code would expose it publicly. Don't do this.

---

## 3. Recommendation

| Feature | Recommended | Fallback |
|---|---|---|
| Acknowledge this (attendance) | **A** (direct `formResponse`) | B if a guaranteed "saved" confirmation is required |
| Say something about us | **A** with an in-site form, same style as attendance | D (link the card to the Form) |
| Leave a prayer for us | **A** with an in-site form | D |
| Share memories (photos) | **D** (card links to a Google Form with a file-upload question) | B (Apps Script → Drive) for in-site uploads without a Google sign-in |
| Show approved wishes/prayers/photos on the site | **B `doGet`** (read-only approved entries) | Keep the labelled samples until then |

Start with **Approach A for attendance only**, verify it end-to-end, then repeat it for wishes and prayers.

---

## 4. Implementation steps for Approach A (attendance first)

### 4.1 You (in Google Forms)
1. Create a Form, e.g. **"Shukrat & Ahmad — Attendance"**.
2. Add the questions:
   - *Full name*: Short answer, required.
   - *Attendance*: Multiple choice with exactly `Coming`, `Not sure`, `Not coming`.
   - *Language*: Short answer, optional (we send `en` or `yo`).
   - *Website* (anti-spam honeypot): Short answer, optional. Real guests never see it.
3. **Settings → Responses:** turn **off** "Collect email addresses", "Limit to 1 response" and anything that requires sign-in. Keep "Accepting responses" **on**.
4. **Responses → Link to Sheets** to create the response Sheet.
5. **⋮ → Get pre-filled link**: type dummy answers, click *Get link*, and send me:
   - the Form URL (`https://docs.google.com/forms/d/e/<FORM_ID>/viewform`)
   - the pre-filled link (it contains the `entry.NNN` IDs).

### 4.2 Me (in the code)
1. Add a small config file, e.g. `src/form-endpoints.js`:
   ```js
   export const attendanceForm = {
     action: 'https://docs.google.com/forms/d/e/<FORM_ID>/formResponse',
     fields: { name: 'entry.111', attendance: 'entry.222', lang: 'entry.333', honeypot: 'entry.444' },
   };
   ```
   This file holds no secrets. Form IDs are public by design.
2. In `AttendanceForm.jsx`:
   - Make the inputs controlled; enable Submit only when the name is filled in and an option is chosen.
   - Always send the **English option value** (`Coming` / `Not sure` / `Not coming`), even when the guest is in Yorùbá, so the Sheet stays consistent.
   - Submit states: *idle → sending… → sent* or *error*. Disable the button while sending.
   - On success, show **"Thank you for sharing with us."** (EN) and its Yorùbá version. Never mention approval or moderation.
   - On network failure, show a calm error with a retry button. Keep what the guest typed.
   - Remove the "Form preview — submissions are not connected" notice.
   - If the honeypot field has text, silently skip sending.
3. Optional: remember the submission in `localStorage` (just "already responded"). Show "You've already responded" with an option to send again.
4. Update `README.md` and `HANDOFF.md`.

### 4.3 Testing
1. Submit test entries in English and Yorùbá; confirm the rows appear in the Sheet.
2. Turn Wi-Fi off and submit: the error state should appear.
3. Test inside the **WhatsApp in-app browser** on Android and iPhone, since most guests will open the link there.
4. Delete the test rows before sharing the link.

### Honest limitation of Approach A
With `no-cors`, the browser only tells us whether the request *left the device*. If the Form is later closed or a question is renamed, Google rejects it silently and we would still show "Thank you". To reduce the risk:
- Don't edit the Form's questions after go-live. If you must, send me the new pre-filled link.
- Check the Sheet occasionally.
- If this risk isn't acceptable, use **Approach B**, which returns a real success/failure.

---

## 5. Showing submissions back on the website (reading)

Google Forms has no public "read" API. Options:

| Option | How | Privacy |
|---|---|---|
| **Apps Script `doGet`** ⭐ | Script reads the response Sheet and returns only rows where an `Approved` column is `TRUE`, without private fields | Safe: only approved rows, only chosen columns |
| Publish Sheet to web as CSV | *File → Share → Publish to web → CSV* and fetch it from the site | ❌ Publishes **every** row, including unapproved ones. Avoid |
| Manual copy | You copy approved wishes/prayers into `src/guest-messages.js` / `src/prayers.js` and we redeploy | Safe but manual |

Approval workflow (no admin page needed): add an **Approved** checkbox column to the response Sheet. Only ticked rows appear on the site. This matches the earlier decision that a protected admin page is a *future* idea, not part of this work.

---

## 6. Privacy, spam and wording checklist
- The site already says submissions **may be displayed publicly**. Keep that notice on every form.
- Collect only what's needed: name and answer. No email or phone.
- Spam: hidden honeypot field, Submit disabled while sending, and optionally a short cooldown.
- Success message: **"Thank you for sharing with us."** Show it only after the request completes. Don't promise publication.
- Yorùbá: success, error and sending messages need translations, ideally checked by a native speaker.
- Keep ivory/green/gold styling and ≥44px touch targets for any new inputs.

---

## 7. What I need from you to start
1. Which approach for each feature (or accept the recommendation in Section 3).
2. For each Google Form: the **Form URL** and a **pre-filled link** (Section 4.1, step 5).
3. Whether photos should use Approach **D** (link to a Google Form; guests need a Google account) or **B** (in-site upload via Apps Script to a Drive folder).
4. Whether you want submissions shown on the site now (Apps Script `doGet` + Approved column), or keep the labelled samples for now.
