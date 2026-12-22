// Transcribed from the invitation supplied by the couple.
export const invitation = {
  bride: { firstName: 'Shukrat', lastName: 'Abisola' },
  groom: { firstName: 'Ahmad', lastName: 'Ayoola' },
  start: '2027-01-09T11:00:00+01:00',
  timeZone: 'Africa/Lagos',
  ceremony: { name: 'Ahmadiyya Muslim Jama’at Central Mosque', address: 'Ede' },
  reception: { name: 'Ede Town Hall', address: 'Oja Timi', timing: 'Immediately after the Nikkah' },
  contacts: [
    { name: 'Abdulmuiz', display: '09032923700', telephone: '+2349032923700' },
    { name: 'Saheed', display: '08102658833', telephone: '+2348102658833' },
  ],
  gift: { accountName: 'Abdulsalam A.', cardholderName: 'Abdulsalam Ahmad', accountNumber: '8164671994', bank: 'OPay' },
  bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  verse: 'وَخَلَقْنَاكُمْ أَزْوَاجًا',
  translation: 'And We created you in pairs',
  verseReference: 'Qur’an 78:8',
  // false = testing: day-only features (photo upload, "today" banner) show now, sample walls show, and a Test mode badge appears.
  // true = live: set this before sending the link. Uploads open only on the event day (Lagos time) and samples are hidden.
  isProduction: false,
  // Guest photos go to Cloudinary through an unsigned upload preset; no secret is ever needed in the browser.
  photos: { cloudName: 'dgebthjfj', uploadPreset: 'nikkah_guests', tag: 'nikkah-2027', maxFileMB: 10, maxPerGuest: 20, openDaysAfter: 7 },
  // Wishes, prayers, attendance and a photo log are saved in a Google Sheet through an Apps Script web app.
  // Paste the web app URL (ends in /exec) here; see SETUP-GUIDE.md. Empty = forms show a "not connected yet" preview.
  // Posts show as sent instantly and save in the background (test and live alike).
  sheet: { url: 'https://script.google.com/macros/s/AKfycbzXOgRUzh_Upj5Y4sNUyje9sY1od9JNEVpi9bEy3LSo4qDr96akYvsnE7rXYPBC6ttI0w/exec' },
};
export const showSampleContent = !invitation.isProduction;

export const coupleName = `${invitation.bride.firstName} & ${invitation.groom.firstName}`;
export const fullCoupleName = `${invitation.bride.firstName} ${invitation.bride.lastName} & ${invitation.groom.firstName} ${invitation.groom.lastName}`;
export function venueAddress(venue) {
  const city = venue.address === 'Ede' ? '' : ', Ede';
  return `${venue.name}, ${venue.address}${city}, Nigeria`;
}
export function venueMapUrl(venue) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venueAddress(venue))}`;
}

export function calendarContent() {
  const escape = value => value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  const start = new Date(invitation.start).toISOString().replace(/[-:]/g, '').replace('.000', '');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Shukrat and Ahmad//Nikkah//EN',
    'BEGIN:VEVENT', 'UID:shukrat-ahmad-20270109@nikkah.example', 'DTSTAMP:20261126T000000Z',
    `DTSTART:${start}`, `SUMMARY:${escape(`${fullCoupleName} — Nikkah Ceremony`)}`,
    `LOCATION:${escape(`${invitation.ceremony.name}, ${invitation.ceremony.address}`)}`,
    `DESCRIPTION:${escape('Nikkah at 11:00 AM Nigeria time (WAT). The reception follows immediately at Ede Town Hall, Oja Timi.')}`,
    'END:VEVENT', 'END:VCALENDAR'];
  // Fold long property lines so calendar imports work across clients.
  return lines.flatMap(line => {
    const folded = []; let current = '';
    for (const character of line) {
      if (new TextEncoder().encode(current + character).length > 73) { folded.push(current); current = ' '; }
      current += character;
    }
    folded.push(current); return folded;
  }).join('\r\n') + '\r\n';
}
