# MMDP Presentation (`pm-share/MMDP`)

## Overview

Twelve-slide editable HTML presentation deck for the MMDP journey ownership proposal, served under `/pm-share/MMDP/`. It shares base typography, palette, and reveal styling with `../what-pm-actualy-do/styles.css` and adds deck-specific layout rules (`deck.css`) and client-side slide navigation (`deck.js`) without presenter notes or a presenter view.

## Interface

- `[index.html:script[src="deck.js?v=20261205-r2"]]` — Deferred script entrypoint loading the IIFE deck controller (no global JS symbols exported).
- `[index.html:link[rel="stylesheet"]]` — Loads `../what-pm-actualy-do/styles.css?v=20261205-r2` and `deck.css?v=20261205-r2`.
- `[index.html:a.skip-link]` — Skip link targeting `#controls`.
- `[index.html:#deck]` — Main presentation container holding 12 `section.slide` elements (`#slide-1` through `#slide-12`) with `aria-roledescription="slide"`.
- `[index.html:#controls]` — Footer controls bar containing `a.deck-label` (`href="../"`), `#previous` button, `#counter` (`aria-live="polite"`), `#next` button, `a.back-link` (`href="../what-pm-actualy-do/#slide-9"`), `#fullscreen` button (`aria-pressed="false"`), and `#progress-fill`.
- `[index.html:#announcement]` — Status live region (`role="status"`) for fullscreen error feedback.
- `[index.html:noscript]` — Inline style fallback that displays all `.slide[hidden]` elements and hides `.controls` when JavaScript is disabled.
- `[deck.js:readHash]` — URL hash interface matching `/^#slide-(\d+)$/` on `location.hash` via `window` `hashchange` and initial load.
- `[deck.js:keydown]` — Document keyboard interface: `ArrowRight`/`PageDown`/`Space` (next), `ArrowLeft`/`PageUp` (previous), `Home` (first slide), `End` (last slide), `f`/`F` (toggleFullscreen).
- `[deck.js:#deck]` — Touch swipe interface via passive `touchstart` and `touchend` listeners on `#deck`.
- `[deck.js:#previous]` — Click handler navigating to `current - 1` via `goTo`.
- `[deck.js:#next]` — Click handler navigating to `current + 1` via `goTo`.
- `[deck.js:#fullscreen]` — Click handler invoking `toggleFullscreen`.
- `assets/` — Static PNG artwork referenced by `index.html` (non-code asset directory).

## Invariants

- `[deck.js:goTo]` — Active slide index `current` is clamped to `[0, slides.length - 1]` via `Math.max(0, Math.min(slides.length - 1, index))`.
- `[deck.js:goTo]` — Exactly one `.slide` is visible/active at a time: `slide.hidden = i !== current` and `slide.classList.toggle('is-active', i === current)`.
- `[deck.js:goTo]` — `#previous.disabled` is `true` iff `current === 0`; `#next.disabled` is `true` iff `current === slides.length - 1`.
- `[deck.js:keydown]` — Keyboard shortcuts are ignored when `altKey`, `ctrlKey`, `metaKey`, or `isComposing` is `true`, when `event.target` is inside `input`/`textarea`/`select`/`[contenteditable="true"]`, or when key is `Space`/`Enter` and `event.target` is inside `button`/`a`.
- `[deck.js:touchstart]` — Touch tracking activates only for single-finger touches (`event.touches.length === 1`); multi-touch resets `touchStart` to `null`.
- `[deck.js:touchend]` — Swipe navigation triggers only when `Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5`.
- `[deck.js:readHash]` — Non-matching `location.hash` values default to slide index `0`; matching `#slide-<n>` hashes map to `Number(match[1]) - 1` without calling `history.replaceState` (`updateHash = false`).

## Side Effects

- `[deck.js:goTo]` — Mutates `.slide` elements (`hidden`, `is-active` class, and resets `scrollTop = 0` on the active slide).
- `[deck.js:goTo]` — Mutates `#previous.disabled`, `#next.disabled`, `#counter.textContent`, `#progress-fill.style.width`, and `document.title`.
- `[deck.js:goTo]` — Calls `history.replaceState(null, '', '#slide-' + (current + 1))` when `updateHash` is `true`.
- `[deck.js:goTo]` — When focus was inside any slide (`moveFocus`), sets `tabIndex = -1` on `slides[current].querySelector('h1, h2')` and calls `focus({ preventScroll: true })`.
- `[deck.js:toggleFullscreen]` — Calls `document.exitFullscreen()` or `document.documentElement.requestFullscreen()`; on rejection, writes fallback text to `#announcement.textContent`.
- `[deck.js:fullscreenchange]` — Mutates `#fullscreen` `aria-pressed` attribute to `String(!!document.fullscreenElement)`.
- `[deck.js:IIFE]` — Registers event listeners on `#previous` (`click`), `#next` (`click`), `#fullscreen` (`click`), `document` (`fullscreenchange`, `keydown`), `#deck` (`touchstart`, `touchend`), and `window` (`hashchange`), and invokes `readHash()` on script execution.

## Verification

- Run: `<test-command>` (no automated test manifest is configured in this repository; preview locally from repository root with `python3 -m http.server 4174 --bind 127.0.0.1` and open `http://127.0.0.1:4174/pm-share/MMDP/`).

## Shared ambience

`index.html` loads `../ambience.css` and `../ambience.js`. The shared module inserts one `canvas.deck-ambience` into the active slide as a decorative, non-interactive background. It clears text, table, artwork and link bounds, follows slide changes and resizing, and stops for reduced motion or a hidden tab. No presenter notes or game controls are introduced.

Ambient animation is currently disabled at Tegar’s request (6 December 2026). Both deck entry points omit the shared ambience stylesheet and script; the implementation is retained for possible future revision.
