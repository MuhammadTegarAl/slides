# PM Share (`pm-share`)

## Overview

Presentation hub directory served at `/pm-share/` (`index.html`). It renders a two-card landing page styled with `what-pm-actualy-do/styles.css` and links to the two standalone HTML presentation decks (`what-pm-actualy-do/` and `MMDP/`).

## Subdirectories & Boundaries

- [What Does a PM Actually Do?](./what-pm-actualy-do/README.md) — Nine-slide PM introduction deck with speaker notes drawer (`presentation.js`), shared stylesheet (`styles.css`), and closing CTA linking to `../MMDP/#slide-1`.
- [MMDP Presentation](./MMDP/README.md) — Twelve-slide MMDP journey ownership proposal deck (`deck.js`, `deck.css`) reusing `../what-pm-actualy-do/styles.css`, with a return link to `../what-pm-actualy-do/#slide-9` and no speaker notes.

## Shared ambient animation

`ambience.js` and `ambience.css` supply the two decks with a decorative interpretation of the Built by Tegar hero's pixel arcade (snake, pong, tetris, invaders and Pac-Man). Each slide selects a quiet scene, confined to peripheral space. One canvas moves between active slides; there is no game UI, focus target, input handler, external request or stored state. Content boxes and their margins are cleared from the canvas on each rendered frame. The layer is behind slide content and ignores pointer events.

Rendering is capped at 24 frames per second and pixel density at 1.5. It stops for hidden tabs and reduced-motion preferences, and is excluded from print. Layout, fonts, slide copy, notes and existing presentation controls stay in their owning deck files.

Ambient animation is currently disabled at Tegar’s request (6 December 2026). Both deck entry points omit the shared ambience stylesheet and script; the implementation is retained for possible future revision.
