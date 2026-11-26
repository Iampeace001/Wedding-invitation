// Display preview only: these words are examples, not actual guest submissions.
// Replace with approved records when the "Say something about us" feed exists.
// Record shape: { id, name, message, avatar? (image URL), isSample? }.
// name/message accept a string or { en, de }. Keep IDs unique and stable.
export const sampleGuestMessages = [
  { id: 'friend', isSample: true,
    name: { en: 'A friend', de: 'Ein Freund' },
    message: { en: 'You two make a beautiful team! Wishing you a lifetime of laughter. 💛',
      de: 'Ihr seid ein wunderbares Team! Auf ein Leben voller Lachen. 💛' } },
  { id: 'loved-one', isSample: true,
    name: { en: 'A loved one', de: 'Ein lieber Mensch' },
    message: { en: 'Here’s to your next chapter together. So happy for you both! ✨',
      de: 'Auf euer nächstes gemeinsames Kapitel. Wir freuen uns für euch! ✨' } },
  { id: 'family', isSample: true,
    name: { en: 'Family', de: 'Familie' },
    message: { en: 'May Allah bless your union with love and peace. Ameen. 🤍',
      de: 'Möge Allah eure Ehe mit Liebe und Frieden segnen. Amin. 🤍' } },
  { id: 'well-wisher', isSample: true,
    name: { en: 'A well-wisher', de: 'Ein Gratulant' },
    message: { en: 'A beautiful beginning for two lovely people. Congratulations! 🌿',
      de: 'Ein schöner Anfang für zwei liebe Menschen. Herzlichen Glückwunsch! 🌿' } },
  { id: 'cheers', isSample: true, name: { en: 'A guest', de: 'Ein Gast' },
    message: { en: 'So much love for you both! 💛💛', de: 'Ganz viel Liebe für euch beide! 💛💛' } },
  { id: 'smiles', isSample: true, name: { en: 'A friend', de: 'Ein Freund' },
    message: { en: 'Keep making each other smile, today and always. ✨', de: 'Bringt einander immer zum Lächeln, heute und für immer. ✨' } },
  { id: 'memories', isSample: true, name: { en: 'A loved one', de: 'Ein lieber Mensch' },
    message: { en: 'Can’t wait to celebrate and make more memories with you! 🥰', de: 'Wir freuen uns darauf, mit euch zu feiern und neue Erinnerungen zu sammeln! 🥰' } },
  { id: 'forever', isSample: true, name: { en: 'Family', de: 'Familie' },
    message: { en: 'May your home be full of kindness, joy, and barakah. 🤲', de: 'Möge euer Zuhause voller Güte, Freude und Barakah sein. 🤲' } },
];
