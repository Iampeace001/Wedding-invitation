import { invitation } from './invitation.js';

const URL_ = invitation.sheet.url.trim();
export const SHEET_READY = /^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/.test(URL_);
// Test posts are stored with env=test and never shown on the live site.
export const SHEET_ENV = invitation.isProduction ? 'live' : 'test';
// Shows the small "Test mode" line on the forms.
export const SHEET_TEST = !invitation.isProduction;

const DEVICE_KEY = 'guest-device';
function deviceId() {
  let id = localStorage.getItem(DEVICE_KEY);
  if (!id) { id = Math.random().toString(36).slice(2, 10) + Date.now().toString(36); localStorage.setItem(DEVICE_KEY, id); }
  return id;
}

// Posts are treated as sent immediately and saved in the background (the user's choice), so guests never wait on Google.
// text/plain + no-cors avoids a CORS preflight; keepalive lets the save finish even if the guest closes the page.
export async function sendToSheet(kind, data, lang) {
  const body = JSON.stringify({ ...data, kind, lang, env: SHEET_ENV, device: deviceId() });
  fetch(URL_, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body }).catch(() => {});
  return { ok: true, id: `local-${Date.now().toString(36)}` };
}

export async function fetchFromSheet(kind) {
  const res = await fetch(`${URL_}?kind=${kind}&env=${SHEET_ENV}&t=${Math.floor(Date.now() / 20000)}`);
  const reply = await res.json();
  if (!reply.ok) throw new Error(reply.error || 'server');
  return reply.entries || [];
}
