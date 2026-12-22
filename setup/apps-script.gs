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
