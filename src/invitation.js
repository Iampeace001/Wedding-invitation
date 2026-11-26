// Transcribed from the invitation supplied by the couple.
export const invitation = {
  bride: { firstName: 'Shukrat', lastName: 'Abisola' },
  groom: { firstName: 'Ahmad', lastName: 'Ayoola' },
  families: ['Mr. Y. K. Ademola', 'Mr. M. O. Abdulsalam'],
  start: '2027-01-09T11:00:00+01:00',
  timeZone: 'Africa/Lagos',
  ceremony: { name: 'Ahmadiyya Muslim Jama’at Central Mosque', address: 'Ede' },
  reception: { name: 'Ede Town Hall', address: 'Oja Timi', timing: 'Immediately after the Nikkah' },
  contacts: [
    { name: 'Abdulmuiz', display: '09032923700', telephone: '+2349032923700' },
    { name: 'Saheed', display: '08102658833', telephone: '+2348102658833' },
  ],
  bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  verse: 'وَخَلَقْنَاكُمْ أَزْوَاجًا',
  translation: 'And We created you in pairs',
  verseReference: 'Qur’an 78:8',
};

export const coupleName = `${invitation.bride.firstName} & ${invitation.groom.firstName}`;
export const fullCoupleName = `${invitation.bride.firstName} ${invitation.bride.lastName} & ${invitation.groom.firstName} ${invitation.groom.lastName}`;
export function venueMapUrl(venue) {
  const city = venue.address === 'Ede' ? '' : ', Ede';
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${venue.name}, ${venue.address}${city}, Nigeria`)}`;
}

export function calendarContent() {
  const escape = value => value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  const start = new Date(invitation.start).toISOString().replace(/[-:]/g, '').replace('.000', '');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Shukrat and Ahmad//Nikkah//EN',
    'BEGIN:VEVENT', 'UID:shukrat-ahmad-20270109@nikkah.example', 'DTSTAMP:20261126T000000Z',
    `DTSTART:${start}`, `SUMMARY:${escape(`${fullCoupleName} — Nikkah Ceremony`)}`,
    `LOCATION:${escape(`${invitation.ceremony.name}, ${invitation.ceremony.address}`)}`,
    `DESCRIPTION:${escape('Nikkah at 11:00 AM Nigeria time (WAT). Walimah follows immediately at Ede Town Hall, Oja Timi.')}`,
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
