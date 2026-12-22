# Setup guide: guest photos and messages

This guide connects the two services the website saves guest content to:

| What guests send | Where it is saved | Who can see it |
| --- | --- | --- |
| Photos from the day | **Cloudinary** (cloud `dgebthjfj`) | Everyone, on the photo wall |
| Wishes ("Say something about us") | **Google Sheet**, tab *Wishes* | Everyone, on the wishes wall |
| Prayers ("Leave a prayer for us") | **Google Sheet**, tab *Prayers* | Everyone, on the prayer wall |
| Attendance ("Acknowledge this") | **Google Sheet**, tab *Attendance* | Only you |
| A log of each photo shared | **Google Sheet**, tab *Photos* | Only you |

The whole setup takes about 20 minutes. When you finish, send the developer one thing: **the web app URL from step B7**. It ends in `/exec`.

> **Test mode and live mode.** The website has one switch, `isProduction` in `src/invitation.js`.
> - `false` (now, while testing): every day-only feature is visible, and posts are saved with **Env = test**.
> - `true` (live): uploads open only from the event day until 7 days after, and posts are saved with **Env = live**. The site never shows test posts in live mode, and live posts never appear in test mode.

---

## Part A: Cloudinary (photos)

### A1. Create the upload preset
1. Sign in at <https://console.cloudinary.com>.
2. Click the **gear icon (Settings)**, then **Upload**, then **Upload presets**, then **Add upload preset**.
3. Fill in these values exactly:

   | Field | Value |
   | --- | --- |
   | Upload preset name | `nikkah_guests` |
   | Signing mode | **Unsigned** |
   | Asset folder | `nikkah-2027` |
   | Allowed formats | `jpg,png,webp,heic` |
   | Max file size (bytes, under *Upload control* or *Advanced*) | `10485760` |
   | Overwrite | Off |
   | Use filename / Unique filename | Off / On (the defaults) |

4. Click **Save**.

### A2. Let the website list the photos
1. Go to **Settings**, then **Security**.
2. Find **Restricted media types**.
3. **Untick "Resource list"**, then click **Save**.

   Without this, the photo wall can't load the list of shared photos, and you'll see a 401 error in the browser console.

### A3. Regenerate the API secret
The API secret was shared in chat, so treat it as exposed.
1. Go to **Settings**, then **API Keys**.
2. On the key named `wedding`, click **⋮**, then **Regenerate secret**.

The website never uses the secret, so nothing else needs to change.

### A4. Test it
1. Open the site in test mode and go to **Share your photos**.
2. Upload one picture. It should appear on the wall within about 30 seconds.
3. In Cloudinary, open **Media Library**, then the folder `nikkah-2027`. Test photos carry the tag `nikkah-2027-test`.

---

## Part B: Google Sheet (wishes, prayers, attendance)

### B1. Create the Sheet
1. Go to <https://sheets.new>. Use the Google account that should own the guest data.
2. Name the spreadsheet **Shukrat & Ahmad — Guests**.

### B2. Open Apps Script
In the Sheet's menu, click **Extensions**, then **Apps Script**. A new tab opens with a file called `Code.gs`.

### B3. Paste the script
1. In `Code.gs`, select everything and delete it.
2. Copy the **whole** block below (it is the same as `setup/apps-script.gs` in the repo) and paste it in.
3. Rename the project (top left, "Untitled project") to **Nikkah guests**.
4. Click **Save** (the 💾 icon or Ctrl+S).

```javascript
/**
 * Shukrat & Ahmad — guest storage for the invitation website.
 * Paste this whole file into Extensions → Apps Script of your Google Sheet (see SETUP-GUIDE.md).
 *
 * Saves:  wishes, prayers, attendance, and a log of shared photos (the photos themselves live on Cloudinary).
 * Shows:  only wishes and prayers are ever sent back to the website. Attendance and the photo log stay private.
 * Remove: tick "Hidden" on a wish or prayer row (or delete the row). It disappears from the site within a minute.
 */

const TABS = {
  wish:       { name: 'Wishes',     headers: ['Time', 'Name', 'Message', 'Language', 'Env', 'Device', 'Hidden', 'Id'], hidden: 7 },
  prayer:     { name: 'Prayers',    headers: ['Time', 'Name', 'Message', 'Language', 'Env', 'Device', 'Hidden', 'Id'], hidden: 7 },
  attendance: { name: 'Attendance', headers: ['Time', 'Name', 'Attendance', 'Language', 'Env', 'Device', 'Id'] },
  photo:      { name: 'Photos',     headers: ['Time', 'Name', 'Photo link', 'Cloudinary ID', 'Env', 'Device', 'Id'] },
};
const PUBLIC = { wish: true, prayer: true };
const ATTENDANCE = ['Coming', 'Not sure', 'Not coming'];
const MAX = { name: 60, message: 600 };
const RATE = { posts: 8, seconds: 600 }; // per phone, per kind (photos: 25)
const LIST_CACHE_SECONDS = 30;
const LIST_LIMIT = 300;

/** Run this once from the editor (▶ Run) to create the tabs and approve access. */
function setup() {
  Object.keys(TABS).forEach(kind => tab(kind));
  const first = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Sheet1');
  if (first && first.getLastRow() === 0 && SpreadsheetApp.getActiveSpreadsheet().getSheets().length > 1) SpreadsheetApp.getActiveSpreadsheet().deleteSheet(first);
  return 'Tabs ready: ' + Object.keys(TABS).map(kind => TABS[kind].name).join(', ');
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const kind = String(body.kind || '');
    if (!TABS[kind]) return reply({ ok: false, error: 'kind' });
    if (body.website) return reply({ ok: true, id: 'ok' }); // spam trap: real guests never fill this in

    const env = body.env === 'live' ? 'live' : 'test';
    const device = clean(body.device, 40) || 'unknown';
    const lang = body.lang === 'yo' ? 'yo' : 'en';
    const name = clean(body.name, MAX.name);
    const cache = CacheService.getScriptCache();
    const rateKey = 'rate:' + kind + ':' + device;
    const sent = Number(cache.get(rateKey) || 0);
    if (sent >= (kind === 'photo' ? 25 : RATE.posts)) return reply({ ok: false, error: 'slow-down' });

    const id = Utilities.getUuid().slice(0, 8);
    const now = new Date();
    let row;
    if (kind === 'wish' || kind === 'prayer') {
      const message = clean(body.message, MAX.message);
      if (!message) return reply({ ok: false, error: 'empty' });
      row = [now, safe(name), safe(message), lang, env, device, false, id];
    } else if (kind === 'attendance') {
      if (!name || ATTENDANCE.indexOf(body.attendance) < 0) return reply({ ok: false, error: 'empty' });
      row = [now, safe(name), body.attendance, lang, env, device, id];
    } else {
      const link = String(body.url || '');
      if (!/^https:\/\/res\.cloudinary\.com\//.test(link)) return reply({ ok: false, error: 'empty' });
      row = [now, safe(name), link, clean(body.publicId, 200), env, device, id];
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = tab(kind);
      sheet.appendRow(row);
      if (TABS[kind].hidden) sheet.getRange(sheet.getLastRow(), TABS[kind].hidden).insertCheckboxes();
    } finally {
      lock.releaseLock();
    }
    cache.put(rateKey, String(sent + 1), RATE.seconds);
    if (PUBLIC[kind]) cache.remove(listKey(kind, env));
    return reply({ ok: true, id: id, time: now.toISOString() });
  } catch (err) {
    return reply({ ok: false, error: 'server' });
  }
}

function doGet(e) {
  const params = (e && e.parameter) || {};
  const kind = String(params.kind || '');
  if (!PUBLIC[kind]) return reply({ ok: true, service: 'Shukrat & Ahmad guest storage' });
  const env = params.env === 'live' ? 'live' : 'test';
  const cache = CacheService.getScriptCache();
  const key = listKey(kind, env);
  const cached = cache.get(key);
  if (cached) return ContentService.createTextOutput(cached).setMimeType(ContentService.MimeType.JSON);

  const sheet = tab(kind);
  const rows = sheet.getLastRow() > 1 ? sheet.getRange(2, 1, sheet.getLastRow() - 1, 8).getValues() : [];
  const entries = rows
    .filter(r => r[4] === env && r[2] !== '' && r[6] !== true && String(r[6]).toUpperCase() !== 'TRUE')
    .map(r => ({ id: String(r[7]), name: String(r[1]), message: String(r[2]), time: r[0] instanceof Date ? r[0].toISOString() : String(r[0]) }))
    .reverse()
    .slice(0, LIST_LIMIT);
  const out = JSON.stringify({ ok: true, entries: entries });
  try { cache.put(key, out, LIST_CACHE_SECONDS); } catch (err) { /* too large to cache: still served */ }
  return ContentService.createTextOutput(out).setMimeType(ContentService.MimeType.JSON);
}

function tab(kind) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const config = TABS[kind];
  let sheet = book.getSheetByName(config.name);
  if (!sheet) {
    sheet = book.insertSheet(config.name);
    sheet.appendRow(config.headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, config.headers.length).setFontWeight('bold');
  }
  return sheet;
}

const listKey = (kind, env) => 'list:' + kind + ':' + env;
const clean = (value, max) => String(value == null ? '' : value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
// Stops guest text starting with = + - @ being treated as a spreadsheet formula.
const safe = text => /^[=+\-@]/.test(text) ? "'" + text : text;
const reply = data => ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
```

### B4. Run `setup` once
1. In the toolbar function dropdown (next to **▶ Run** and **Debug**), choose **`setup`**.
2. Click **▶ Run**.
3. Google asks for permission:
   1. Click **Review permissions**, then choose your account.
   2. You'll see **"Google hasn't verified this app"**. That's expected, because it's your own script.
   3. Click **Advanced**, then **Go to Nikkah guests (unsafe)**, then **Allow**.
4. The log should say `Tabs ready: Wishes, Prayers, Attendance, Photos`.
5. Go back to the Sheet. You now have four tabs with headings.

### B5. Deploy as a web app
1. In Apps Script, click **Deploy** (top right), then **New deployment**.
2. Click the gear next to *Select type* and choose **Web app**.
3. Fill in:

   | Field | Value |
   | --- | --- |
   | Description | `Invitation v1` |
   | Execute as | **Me** (your email) |
   | Who has access | **Anyone** |

   It must be **Anyone**, not "Anyone with a Google account", or guests' posts will be blocked.
4. Click **Deploy**. If Google asks for access again, approve it as in B4.

### B6. Check that it works
Copy the **Web app URL** (it ends in `/exec`). Open it in a new browser tab with this added to the end:
```
?kind=wish&env=test
```
You should see:
```
{"ok":true,"entries":[]}
```

### B7. Connect the website
Send the `/exec` URL to the developer. Or, if you're editing it yourself, open `src/invitation.js` and paste the URL between the quotes:
```js
  sheet: { url: 'https://script.google.com/macros/s/PASTE-YOUR-ID-HERE/exec' },
```
The URL is not a secret, because it only accepts the four kinds of posts above. Even so, don't post it publicly.

---

## Part C: Test it (test mode)

| On the website | What you should see in the Sheet |
| --- | --- |
| **Write your wishes** → send | A new row in **Wishes** with Env = `test`. Your card drops in at the top of the wall. |
| **Leave a prayer** → send | A new row in **Prayers**. The card appears first in the prayer carousel. |
| **Acknowledge this** → choose an option → send | A new row in **Attendance**. Nothing about it is shown on the site. |
| **Share your photos** → upload | The photo is in Cloudinary, plus a row in **Photos** with a link. |

Notes:
- The forms show "sent" instantly and save in the background (1–3 seconds). If a row is missing in the Sheet, check the guest's signal or the rate limit (8 per phone per 10 minutes). In test mode the forms also show a small "Test mode" line.
- Other people's new posts appear on the walls within about a minute, without a refresh. They load when a guest scrolls to the wall, then refresh every 45 seconds while the wall is on screen, and again when the guest comes back to the tab.

---

## Part D: Managing posts

- **Hide a wish or prayer:** tick the **Hidden** box on its row. It disappears from everyone's screen within about a minute. Untick it to bring it back.
- **Delete permanently:** right-click the row number, then **Delete row**.
- **Count attendance:** in the **Attendance** tab, use **Data → Create a filter**, then filter **Env = live**. For counts, add a cell with `=COUNTIFS(C:C,"Coming",E:E,"live")`.
- **Photos:** the **Photos** tab lists who shared what, with a link. To remove a photo from the wall, delete it in Cloudinary's **Media Library**.
- **Built-in protections:** each phone can send at most 8 wishes, 8 prayers and 8 attendance replies, and 25 photo logs, every 10 minutes. Messages are capped at 600 characters and names at 60. Hidden spam-bot fields are ignored.

---

## Part E: Updating the script later (same URL)

If the developer gives you a new version of `apps-script.gs`:
1. Paste it over the old code in Apps Script and click **Save**.
2. Click **Deploy**, then **Manage deployments**.
3. Click the **pencil (Edit)** icon. Under **Version**, choose **New version**, then **Deploy**.

The URL stays the same, so the website needs no change. Don't use *New deployment* here, because that creates a different URL.

---

## Part F: Go-live checklist

1. In `src/invitation.js`, set `isProduction: true`.
2. Delete the test data:
   - In each Sheet tab, filter **Env = test** and delete those rows. Or leave them: the live site ignores them.
   - In Cloudinary, delete the photos tagged `nikkah-2027-test`.
3. Make sure the API secret was regenerated (A3).
4. Make a venue QR code that points to `https://<your-domain>/#share-photos`.
5. Rebuild and deploy the site, then send one real wish from your phone to confirm it lands with Env = `live`.

---

## Part G: Troubleshooting

| Problem | Fix |
| --- | --- |
| The form says "not connected yet" | `sheet.url` in `src/invitation.js` is empty or doesn't end in `/exec`. |
| The B6 check shows a Google sign-in page | *Who has access* isn't **Anyone**. Edit the deployment (Part E) and change it. |
| The B6 check says "Script function not found: doGet" | The script wasn't saved before deploying. Save, then deploy a new version (Part E). |
| Wishes save but don't show on the wall | Check that the row's **Env** matches the site's mode (`test` or `live`) and that **Hidden** is unticked. Wait up to a minute. |
| "You have sent a few already" | The rate limit worked. Wait 10 minutes. |
| The photo wall is empty, with a 401 in the console | Untick **Resource list** (A2). |
| A photo upload says "not switched on yet" | The `nikkah_guests` preset is missing or isn't **Unsigned** (A1). |
| You changed the script but nothing changed | You must deploy a **New version** (Part E). |
