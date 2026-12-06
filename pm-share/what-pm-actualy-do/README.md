# What Does a PM Actually Do? (`pm-share/what-pm-actualy-do`)

## Overview

Nine-slide editable HTML presentation introducing Product Management foundations, served under `/pm-share/what-pm-actualy-do/`. It provides the shared base stylesheet (`styles.css`) and local font assets (`assets/fonts/`) reused across the hub and the MMDP deck, along with client-side slide navigation and a presenter speaker-notes drawer (`presentation.js`).

## Interface

- `[index.html:#deck]` — Main slide container holding 9 `<section class="slide">` elements (`#slide-1` to `#slide-9`), each with an embedded `<aside class="speaker-notes" hidden>`.
- `[index.html:#controls]` — Presentation controls footer containing `<a class="deck-label" href="../">`, `<button id="previous">`, `<span id="counter">`, `<button id="next">`, `<button id="notes-toggle">`, `<button id="fullscreen">`, and `<span id="progress-fill">`.
- `[index.html:a.deck-cta]` — Closing slide (`#slide-9`) link to `../MMDP/#slide-1`.
- `[index.html:#notes-panel]` — Presenter notes drawer with `#notes-heading`, `#notes-close`, and `#notes-content`.
- `[index.html:#announcement]` — Status live region (`role="status"`, `aria-live="polite"`) for fullscreen fallback announcements.
- `[index.html:<script src="presentation.js?v=20261205-r2" defer>]` — Deferred script entry point (no global JS exports; wrapped in an IIFE).
- `[presentation.js:goTo]` — Internal slide navigation function `goTo(index, updateHash = true)`.
- `[presentation.js:updateNotes]` — Internal function rendering the active slide's `.speaker-notes` into `#notes-content` and updating `#notes-heading`.
- `[presentation.js:setNotes]` — Internal function `setNotes(open, restoreFocus = false)` toggling `#notes-panel`.
- `[presentation.js:toggleFullscreen]` — Internal async function toggling fullscreen via the Fullscreen API.
- `[presentation.js:readHash]` — Internal function parsing `location.hash` (`/^#slide-(\d+)$/`) to navigate via `goTo(..., false)`.
- `[presentation.js:keydown]` — Keyboard interface: `ArrowRight`/`PageDown`/`Space` (next), `ArrowLeft`/`PageUp` (previous), `Home` (first), `End` (last), `n`/`N` (toggle notes), `f`/`F` (toggle fullscreen), `Escape` (close notes).
- `[presentation.js:touchstart]` / `[presentation.js:touchend]` — Horizontal single-touch swipe interface on `#deck` for next/previous slide.
- `[presentation.js:hashchange]` — URL hash deep-link interface (`#slide-<number>`).
- `assets/` — Static PNG illustrations (`cover.png`, `closing.png`) and bundled font files (`assets/fonts/`) (non-code asset directory).

## Invariants

- `[presentation.js:goTo]` — Active slide index `current` is clamped to `[0, slides.length - 1]` via `Math.max(0, Math.min(slides.length - 1, index))`.
- `[presentation.js:goTo]` — Exactly one `.slide` is unhidden and has class `is-active` at any time (`slide.hidden = i !== current`).
- `[presentation.js:goTo]` — `#previous` is disabled iff `current === 0`; `#next` is disabled iff `current === slides.length - 1`.
- `[presentation.js:goTo]` — Focus moves to the active slide's `h1`/`h2` only if `document.activeElement` was inside a slide prior to navigation (`focusWasInSlide`).
- `[presentation.js:updateNotes]` — Speaker notes text is preserved verbatim except tokens matching `/(https?:\/\/[^\s]+)/g`, which are converted to `<a target="_blank" rel="noopener noreferrer">`; assumes every `.slide` contains a `.speaker-notes` element.
- `[presentation.js:keydown]` — Shortcuts are ignored when `altKey`, `ctrlKey`, `metaKey`, or `isComposing` is `true`, when `event.target` is inside `input`/`textarea`/`select`/`[contenteditable="true"]`, or when `Space`/`Enter` is pressed on a button or anchor.
- `[presentation.js:touchstart]` / `[presentation.js:touchend]` — Swipe navigation triggers only for single-touch gestures (`event.touches.length === 1`) where `Math.abs(dx) > 65` and `Math.abs(dx) > Math.abs(dy) * 1.5`.
- `[presentation.js:readHash]` — Missing or non-matching `location.hash` defaults to slide index `0` without modifying browser history (`updateHash = false`).
- `[index.html:<noscript>]` — When JavaScript is disabled, `.slide[hidden]` is forced visible (`display:flex!important`), `#deck` scrolls vertically, and `.controls` is hidden.

## Side Effects

- `[presentation.js:readHash]` — Invoked immediately on script execution to initialize deck state from `location.hash`.
- `[presentation.js:goTo]` — Mutates `.slide` `hidden`/`is-active`/`scrollTop`, `#previous.disabled`, `#next.disabled`, `#counter` DOM children, `#progress-fill` `style.width`, and `document.title`; calls `history.replaceState(null, '', '#slide-' + (current + 1))` when `updateHash` is `true`; sets `heading.tabIndex = -1` and focuses it when `focusWasInSlide` is `true`.
- `[presentation.js:updateNotes]` — Mutates `#notes-heading.textContent`, replaces `#notes-content` children with text/`<a>` nodes, and resets `#notes-panel.scrollTop = 0`.
- `[presentation.js:setNotes]` — Mutates `#notes-panel.hidden`, `#notes-toggle` `aria-expanded` attribute, and moves focus to `#notes-close` (on open) or `#notes-toggle` (on close when `restoreFocus` is `true`).
- `[presentation.js:toggleFullscreen]` — Invokes `document.exitFullscreen()` or `document.documentElement.requestFullscreen()`; on error, writes fallback text to `#announcement.textContent`.
- `[presentation.js:fullscreenchange]` — Mutates `#fullscreen` `aria-pressed` attribute based on `!!document.fullscreenElement`.
- `[presentation.js:addEventListener]` — Registers `click` listeners on `#previous`, `#next`, `#notes-toggle`, `#notes-close`, `#fullscreen`; `touchstart`/`touchend` (`passive: true`) on `#deck`; `fullscreenchange` and `keydown` on `document`; `hashchange` on `window`.

## Verification

- Run: `<test-command>` (no automated test manifest is configured in this repository; preview locally from repository root with `python3 -m http.server 4174 --bind 127.0.0.1` and open `http://127.0.0.1:4174/pm-share/what-pm-actualy-do/`).

## Shared ambience

`index.html` loads `../ambience.css` and `../ambience.js`. The shared module inserts one `canvas.deck-ambience` into the active slide as a decorative, non-interactive background. It clears text, artwork and link bounds, follows slide changes and resizing, and stops for reduced motion or a hidden tab. Existing notes, fullscreen, handoff link and navigation remain unchanged.

Ambient animation is currently disabled at Tegar’s request (6 December 2026). Both deck entry points omit the shared ambience stylesheet and script; the implementation is retained for possible future revision.
