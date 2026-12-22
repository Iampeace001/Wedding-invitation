<!-- bmad:context -->
<!-- Verified 2026-12-21 against 9e24fb1. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## Shukrat & Ahmad — Nikkah invitation

Mobile-first wedding invitation website, opened mostly from WhatsApp links on phones. React 19 + Vite 7, GSAP, hand-written CSS, English and Yorùbá copy. The design and session protocol lives in `AGENT_WORKFLOW.md`. Current state, pending user inputs and binding design decisions are in `HANDOFF.md`. Plans are in `plan/`.

## Policy

- For any UI, copy or asset change, follow the phases, guardrails and handoff rules in `AGENT_WORKFLOW.md`, and the design decisions in `HANDOFF.md` Section 5.
- Run `git status` before starting. Leave uncommitted edits you did not make alone; never stage, revert or overwrite them.

## Running and verifying

- Run npm through Volta: `volta run --node 22 npm run <script>`. The Windows default Node is 14, and Vite 7 needs `^20.19.0 || >=22.12.0`.
- From WSL, plain `npm` fails because `node_modules` holds only Windows rollup binaries. Run `powershell.exe -NoProfile -Command "volta run --node 22 npm run build"` instead, and never `npm install` from WSL.
- There are no tests, linter or CI. Verification means a clean `npm run build` plus the viewport checks in `AGENT_WORKFLOW.md`.

## Conventions that differ from defaults

- CSS in `src/*.css` is written minified, with many rules per line. Match that style in place; never reformat or prettify a stylesheet.
- Set UI text with `var(--sans)`, never a hard-coded family. `:root:lang(yo)` swaps it to Mulish because Jost has no ẹ/ọ/ṣ glyphs.

<!-- /bmad:context -->
