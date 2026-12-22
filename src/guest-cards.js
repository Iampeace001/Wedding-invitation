// Each card points to an in-page section (same tab) or an external URL (new tab).
// With no href, the card is a visual tile rather than a non-working link.
export const guestCards = [
  { id:'words', label:{en:'Say something about us',yo:'Sọ ohun kan nípa wa'}, image:'/art/guest-words.webp', href:'#guest-messages' },
  { id:'memories', label:{en:'Share memories',yo:'Pín àwọn ìrántí'}, image:'/art/guest-memories.webp', href:'#memories' },
  { id:'explore', label:{en:'Explore',yo:'Ṣàwárí'}, image:'/art/guest-explore.webp', href:'#celebration' },
  { id:'prayers', label:{en:'Leave a prayer for us',yo:'Fi àdúrà sílẹ̀ fún wa'}, image:'/art/guest-prayers.webp', href:'#prayers' },
];
