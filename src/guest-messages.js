// Display preview only: these words are examples, not actual guest submissions.
// Replace with approved records when the "Say something about us" feed exists.
// Record shape: { id, name, message, avatar? (image URL), isSample? }.
// name/message accept a string or { en, yo }. Keep IDs unique and stable.
export const sampleGuestMessages = [
  { id: 'friend', isSample: true,
    name: { en: 'A friend', yo: 'Ọ̀rẹ́ kan' },
    message: { en: 'You two make a beautiful team! Wishing you a lifetime of laughter. 💛',
      yo: 'Ẹ̀yin méjèèjì jẹ́ ẹgbẹ́ tó dára! Kí ẹ ní ìgbésí ayé tó kún fún ẹ̀rín. 💛' } },
  { id: 'loved-one', isSample: true,
    name: { en: 'A loved one', yo: 'Ẹni ọ̀wọ́n kan' },
    message: { en: 'Here’s to your next chapter together. So happy for you both! ✨',
      yo: 'Èyí ni ìbẹ̀rẹ̀ orí tuntun yín pọ̀. A yọ̀ fún yín gan-an! ✨' } },
  { id: 'family', isSample: true,
    name: { en: 'Family', yo: 'Ẹbí' },
    message: { en: 'May Allah bless your union with love and peace. Ameen. 🤍',
      yo: 'Kí Allāhu bù kún ìgbéyàwó yín pẹ̀lú ìfẹ́ àti àlàáfíà. Àmín. 🤍' } },
  { id: 'well-wisher', isSample: true,
    name: { en: 'A well-wisher', yo: 'Olùfẹ́ràn yín' },
    message: { en: 'A beautiful beginning for two lovely people. Congratulations! 🌿',
      yo: 'Ìbẹ̀rẹ̀ ẹlẹ́wà fún ènìyàn méjì tó dára. Ẹ kú oríire! 🌿' } },
  { id: 'cheers', isSample: true, name: { en: 'A guest', yo: 'Àlejò kan' },
    message: { en: 'So much love for you both! 💛💛', yo: 'Ìfẹ́ púpọ̀ fún ẹ̀yin méjèèjì! 💛💛' } },
  { id: 'smiles', isSample: true, name: { en: 'A friend', yo: 'Ọ̀rẹ́ kan' },
    message: { en: 'Keep making each other smile, today and always. ✨', yo: 'Ẹ máa mú kí ẹnì kejì yín rẹ́rìn-ín, lónìí àti nígbà gbogbo. ✨' } },
  { id: 'memories', isSample: true, name: { en: 'A loved one', yo: 'Ẹni ọ̀wọ́n kan' },
    message: { en: 'Can’t wait to celebrate and make more memories with you! 🥰', yo: 'A kò lè dúró láti ṣe ayẹyẹ àti láti dá àwọn ìrántí míì sílẹ̀ pẹ̀lú yín! 🥰' } },
  { id: 'forever', isSample: true, name: { en: 'Family', yo: 'Ẹbí' },
    message: { en: 'May your home be full of kindness, joy, and barakah. 🤲', yo: 'Kí ilé yín kún fún inú rere, ayọ̀ àti barakah. 🤲' } },
];
