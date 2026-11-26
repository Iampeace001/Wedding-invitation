// Display preview only: these words are examples, not actual guest submissions.
// Replace with approved records when the "Say something about us" feed exists.
// Record shape: { id, name, message, avatar? (image URL), isSample? }.
// name/message accept a string or { en, de }. Keep IDs unique and stable.
export const sampleGuestMessages = [
  { id: 'friend', isSample: true,
    name: { en: 'A friend', de: 'Ein Freund' },
    message: { en: 'May your home always be filled with laughter, kindness, and the little moments that make life beautiful together.',
      de: 'Möge euer Zuhause immer voller Lachen, Güte und kleiner Momente sein, die das gemeinsame Leben schön machen.' } },
  { id: 'loved-one', isSample: true,
    name: { en: 'A loved one', de: 'Ein lieber Mensch' },
    message: { en: 'Here’s to a lifetime of choosing each other, cheering each other on, and making wonderful memories along the way.',
      de: 'Auf ein Leben, in dem ihr euch immer wieder füreinander entscheidet, einander unterstützt und wunderbare Erinnerungen sammelt.' } },
  { id: 'family', isSample: true,
    name: { en: 'Family', de: 'Familie' },
    message: { en: 'May Allah bless your union with love, peace, and understanding. Wishing you both a beautiful beginning and a joyful forever.',
      de: 'Möge Allah eure Ehe mit Liebe, Frieden und Verständnis segnen. Wir wünschen euch einen schönen Anfang und eine glückliche gemeinsame Zukunft.' } },
  { id: 'well-wisher', isSample: true,
    name: { en: 'A well-wisher', de: 'Ein Gratulant' },
    message: { en: 'Wishing you a marriage full of friendship, patience, and countless reasons to smile. May the best chapters be the ones you write together.',
      de: 'Wir wünschen euch eine Ehe voller Freundschaft, Geduld und unzähliger Gründe zum Lächeln. Mögen die schönsten Kapitel die sein, die ihr gemeinsam schreibt.' } },
];
