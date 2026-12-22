---
title: Mobile polish, motion and gifts — backlog
date: 2026-12-21
status: done
---

# Mobile polish, motion and gifts — backlog

Source: request of 2026-12-21 ("prioritise mobile view, more animations, add bank details") and a
fresh audit at 390px (headless Chrome: no horizontal overflow, no console errors).

## Review — what to improve (mobile first)

**Works:** envelope + gates opening, curved cover card, countdown arches, line-art venues, palette discipline.

**Weak / opportunities:**
1. No way to send a gift. Guests from WhatsApp often ask for account details; there is nowhere to find them.
2. Section headings, ornaments and line art simply fade in. The hand-drawn art (mosque, hall, ornaments) begs to *draw itself*.
3. The Qur'an verse — the emotional centre — has the same fade as everything else.
4. RSVP contacts only offer `tel:`. On phones, guests reach for WhatsApp first.
5. Guest messages run ~1,600px of near-identical bubbles on a phone: long, repetitive scroll.
6. The mobile menu drawer appears instantly, with no motion.
7. The opening has no "moment of celebration" after the gates part.

Guardrails for every story (from `AGENT_WORKFLOW.md`): animate only `transform`/`opacity`/`clip-path`/`stroke-dashoffset`;
respect `prefers-reduced-motion`; no hover-only info; tap targets ≥44px; verify 390/360 then 1440; EN + YO copy together;
minified CSS style kept.

## Story 1 — Gifts section with bank details  `S1`
As a guest on my phone, I want the couple's account details with one-tap copy, so I can send a gift without asking.
- [x] T1.1 Add `gift` data to `src/invitation.js` (Abdulsalam A. · 8164671994 · OPay).
- [x] T1.2 EN + YO copy keys (`giftNav`, `giftEyebrow`, `giftTitle`, `giftText`, `copyAccount`, `accountCopied`, labels).
- [x] T1.3 `#gifts` section after RSVP: a gold-edged "bank card" with account name, number (grouped), bank; Copy button with clipboard fallback and polite live region.
- [x] T1.4 Nav link (desktop + mobile drawer).
- [x] T1.5 Motion: card tilts up into place on scroll, a gold sheen sweeps once; copy confirmation pops in.
- AC: number copies as `8164671994`; button ≥44px; no overflow at 360; reduced-motion shows static card.

## Story 2 — Line art and ornaments draw themselves  `S2`
- [x] T2.1 Ornament SVG strokes draw on (stroke-dashoffset) when scrolled into view.
- [x] T2.2 Mosque and hall line art draw on when their card enters the viewport.
- AC: art fully visible after animation and with reduced motion.

## Story 3 — Heading and verse reveals  `S3`
- [x] T3.1 Section `h2`s rise from a clip mask (editorial line reveal) instead of the generic fade.
- [x] T3.2 Arabic verse wipes in right-to-left (clip-path), then translation follows.

## Story 4 — WhatsApp RSVP  `S4`
- [x] T4.1 Each contact gets Call + WhatsApp (`wa.me`) actions, ≥44px, with a prefilled greeting; EN + YO labels.

## Story 5 — Shorter guest messages on phones  `S5`
- [x] T5.1 Show 4 bubbles on ≤760px with a "Read more wishes" toggle; bubbles slide in from their own side.

## Story 6 — Mobile menu motion  `S6`
- [x] T6.1 Drawer slides/fades down and links stagger in; reduced motion = instant.

## Story 7 — Celebration moment after opening  `S7`
- [x] T7.1 A light, short shower of gold petals (≤14 GPU-only elements, ~2.5s) as the gates part, then removed from the DOM.

## Story 8 — Handoff and docs  `S8`
- [x] T8.1 Update `HANDOFF.md` + README after the stories land.

## Deferred / needs your input
- Live site URL for absolute `og:image` (still pending).
- Native-speaker check of the new Yorùbá strings.
