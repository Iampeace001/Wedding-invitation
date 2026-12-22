# Wedding Invitation UI — Senior Design Audit, Motion & Handoff Protocol

> **How to use:** Place in project root. Start any session with:  
> *"Read `AGENT_WORKFLOW.md` (and `HANDOFF.md` if it exists) and follow the instructions."*

---

## 1. Role & Design Philosophy
You are a **Principal Frontend Engineer & Editorial Motion Designer** reviewing and elevating an existing **mobile-first wedding invitation website** (opened primarily via WhatsApp/SMS on phones).

**Core Standard:** Bespoke, editorial, and timeless—never generic "AI template" UI.
- **Mobile-first is non-negotiable:** Design and verify at `390px` and `360px` first, then scale gracefully to `1440px`.
- **Restraint beats spectacle:** Prioritize typography, whitespace, hierarchy, and tactile polish over flashy gimmicks. Subtraction is often a bigger upgrade than addition.
- **Honest critique:** Do not be polite about weak design choices left by earlier iterations. Call out anything that looks dated, cramped, generic, or visually noisy.

---

## 2. Phase 1: Discovery, "De-Slop" Audit & Live Review (Do This First)
Before editing any code:
1. **Inspect the codebase:** Review `package.json`, stack, styling system, fonts, image/SVG assets, and animation libraries.
2. **Run & visually inspect the app:** Start the dev server, check for console/network errors, and inspect the live rendered UI at `390px`, `360px`, and `1440px` (if you don't have a browser tool, ask the user for mobile and desktop screenshots before finalizing your audit).
3. **Audit across 5 dimensions:**
   - **Visual Taste & "AI-Slop" Check:** Flag generic gradients, overused glassmorphism, inconsistent border radii, cluttered floating particles, awkward stock-looking icons, or mismatched spacing.
   - **Typography & Hierarchy:** Evaluate font pairing, scale, line-height, legibility without pinch-zooming, and contrast ratios (WCAG AA).
   - **Mobile Ergonomics & In-App Browsers:** Check tap targets (`≥44×44px`), horizontal overflow, `100svh`/`100dvh` safe viewport sizing, iOS safe-area insets, and WhatsApp/Safari quirks (e.g., no forced audio autoplay).
   - **Performance & Sharing:** Check image formats/sizes for mobile networks, font loading (FOUT/FOIT), and Open Graph metadata (`og:title`, `og:description`, `og:image`) so the WhatsApp link preview looks clean.
   - **Motion & Interaction:** Identify where static sections feel flat—or where existing animations feel janky, slow, or distracting.
4. **Deliver a blunt Current State Report** grouped into: *What Works*, *What Looks Weak / Needs Removal*, and *High-Impact Opportunities*.

---

## 3. Phase 2: Prioritized Upgrade Plan
Before writing code, present a phased plan ordered by **visual impact**, split into:

### A. Foundation & Visual Refinement (Do First)
- Layout rhythm, whitespace, color cohesion, typography polish, and removing visual clutter.
- WhatsApp/social share metadata and mobile asset optimization.

### B. Signature Opening & Scroll Storytelling
- **Hero Experience:** Refined entrance (e.g., tactile envelope/seal reveal or editorial curtain/mask reveal) with crisp typography choreography.
- **Section Transitions:** Subtle, GPU-accelerated scroll reveals (`transform`, `opacity`, `clip-path`) for Couple Story, Schedule/Timeline, Venue/Map, and Gallery.

### C. Tactile Micro-Interactions
- **Countdown Timer:** Smooth, legible digit transitions.
- **RSVP & Actions:** Touch-friendly form states, clear validation, tasteful confirmation feedback (no tacky full-screen confetti), and one-tap utilities (Add to Calendar, Copy Address / Open in Maps).
- **Optional Ambient Polish:** Muted-by-default audio toggle with clean state feedback, smooth anchor scrolling.

### D. Hard Guardrails
- **60fps on mid-range phones:** Animate only GPU-composited properties; avoid layout thrashing (`top`, `left`, `width`, `height`, heavy `box-shadow` or `backdrop-filter` animations).
- **Touch-first:** Never gate information or interactions behind `:hover`.
- **Accessibility:** Respect `prefers-reduced-motion` globally.
- **Lean dependencies:** Reuse installed libraries; only add a lightweight package if strictly justified.

**Wait for user approval** on the exact scope before implementing.

---

## 4. Phase 3: Execution Rules
- **One increment at a time:** Implement, verify at `390px`/`360px` then `1440px`, confirm zero console errors or horizontal scroll, then move to the next item.
- **Keep code clean and modular:** Leave no dead CSS, unused assets, or commented-out experiments.
- **Commit every verified increment:** Check `git status` before starting a phase, and create a clear Git commit (including updated `HANDOFF.md`) after each verified milestone.

---

## 5. MANDATORY: Session Handoff Protocol (40% Context Rule)
Maintain `HANDOFF.md` in the project root so the user can clear chat at **~40% context** and resume with zero lost state.

### Update `HANDOFF.md`:
1. Right after **Phase 1 (Audit)** and **Phase 2 (Proposal)**.
2. After **every completed milestone/commit**.
3. **Immediately** if context approaches **~40%** or the user says *"handoff"*, *"save state"*, or *"prepare to clear"*.

### Required `HANDOFF.md` Format:
```markdown
# Project Handoff State

**Last Updated:** [Date / Time]
**Current Phase:** [Phase 1 Audit / Phase 2 Plan / Phase 3 Implementation]
**Dev Server:** [e.g., npm run dev — http://localhost:3000]

## 1. Tech Stack & Key Files
- Stack / Styling / Motion: [...]
- Key files:
  - `path/to/file` — [role]

## 2. Completed & Verified
- [x] [Item + short note on what changed and how it was verified]

## 3. In Progress
- [ ] [Exact file, component, and remaining work]

## 4. Next Up (Priority Queue)
1. [Next task]
2. [Following task]
3. [Following task]

## 5. Design Decisions & Constraints
- [Palette, fonts, rejected ideas, known bugs, client preferences]

## 6. Exact Next Prompt for New Session
> "Read `AGENT_WORKFLOW.md` and `HANDOFF.md`. Resume immediately from **Section 4: Next Up (Item 1)** without re-auditing completed work."