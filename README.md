# Built by Tegar — Slides

## System Overview

Two editable HTML presentations, served with GitHub Pages from `main` at `/` (with root `index.html` redirecting via `<meta http-equiv="refresh" content="0;url=pm-share/">` to `/pm-share/`).

- `/pm-share/` — presentation hub
- `/pm-share/what-pm-actualy-do/` — original nine-slide PM introduction (including notes)
- `/pm-share/MMDP/` — twelve-slide MMDP deck without notes or presenter view

Source MMDP: https://docs.google.com/presentation/d/115xiyYVKWwe_RHcYSVMFfyqFw_x38VIdy_6zh3sh-pY/edit (read 5 December 2026; last modified 26 November). Adapted to editable HTML from native text, shapes, tables and original artwork. Proposal status and 2027 scope preserved. Direct request to omit notes supersedes attached handoff's notes instruction.

Custom domain: `slides.builtbytegar.com` (`CNAME`). Cloudflare DNS requires CNAME `slides` to `muhammadtegaral.github.io` (DNS only during certificate provisioning). No source documents, private work files or QA caches are published (`.gitignore` excludes `.qa/`, `.source-tmp.json`, and `.DS_Store`; `.nojekyll` disables Jekyll processing).

Validation (5 December 2026): all twelve MMDP desktop renders visually inspected; comparison table repaired after QA. All twelve mobile layouts checked for page overflow. Both deck routes and hub return HTTP 200 locally. Navigation, first/last controls, live counter and reduced-motion behavior passed Chromium checks with no JavaScript errors. Source speaker notes were excluded from the MMDP HTML.

### Updated presentation design

MMDP now uses responsive semantic layouts with the same typography, scale, palette, controls and reveal motion as the PM introduction. The PM closing slide includes **Continue to MMDP**, opening MMDP slide 1. The twelve-slide content and proposal status are preserved; no MMDP notes or presenter view. See [VALIDATION.md](./VALIDATION.md) for the redesign checks.

Favicon: original 200×200 Built by Tegar PNG, copied from the live brand site's declared icon at https://cdn.builtbytegar.com/images/27068fde189845bc011372c0cb60608c136d47c6-200x200.png. Served locally from `/assets/favicon.png` on the hub, both presentations and the root redirect.

## Subdirectories & System Boundaries

- [PM Share](./pm-share/README.md) — Presentation hub (`/pm-share/index.html`) and container for both slide deck packages (`./pm-share/what-pm-actualy-do/README.md` and `./pm-share/MMDP/README.md`).
- `assets/` — Root static icon asset (`favicon.png`) referenced via `/assets/favicon.png?v=20261205` across all pages (non-code asset directory).

## Global Invariants

- Both `pm-share/index.html` and `pm-share/MMDP/index.html` depend on `pm-share/what-pm-actualy-do/styles.css` as the shared base stylesheet; breaking CSS variables or base slide/control classes in `what-pm-actualy-do/styles.css` affects the hub and both decks.
- Cross-deck navigation links couple the two decks by relative path and slide hash: `pm-share/what-pm-actualy-do/index.html` (`a.deck-cta`) links to `../MMDP/#slide-1`, and `pm-share/MMDP/index.html` (`a.back-link`) links to `../what-pm-actualy-do/#slide-9`.
- Both presentation scripts (`pm-share/MMDP/deck.js` and `pm-share/what-pm-actualy-do/presentation.js`) enforce single-active-slide visibility, index clamping to `[0, slides.length - 1]`, `#slide-<n>` URL hash deep-linking, and `<noscript>` fallback visibility when JavaScript is disabled.
- `pm-share/MMDP/index.html` omits speaker notes and presenter view; `pm-share/what-pm-actualy-do/index.html` embeds `<aside class="speaker-notes" hidden>` per slide.

## Global Side Effects

- Client-side navigation in both decks mutates `window.history` via `history.replaceState` (`#slide-<n>`), `document.title`, DOM visibility/focus attributes, and fullscreen state via the browser Fullscreen API.
- Root `index.html` immediately redirects browsers to `pm-share/` via `<meta http-equiv="refresh" content="0;url=pm-share/">`.
- GitHub Pages publishes the `main` branch directly to `slides.builtbytegar.com` (`CNAME`, `.nojekyll`).

## System Verification

- Preview: `python3 -m http.server 4174 --bind 127.0.0.1`, then open http://127.0.0.1:4174/pm-share/.
- Automated test command: `<test-command>` (no automated test manifest is configured in this repository; see [VALIDATION.md](./VALIDATION.md) for manual/Chromium layout and interaction checks).
