# PM Share (`pm-share`)

## Overview

Presentation hub directory served at `/pm-share/` (`index.html`). It renders a two-card landing page styled with `what-pm-actualy-do/styles.css` and links to the two standalone HTML presentation decks (`what-pm-actualy-do/` and `MMDP/`).

## Subdirectories & Boundaries

- [What Does a PM Actually Do?](./what-pm-actualy-do/README.md) — Nine-slide PM introduction deck with speaker notes drawer (`presentation.js`), shared stylesheet (`styles.css`), and closing CTA linking to `../MMDP/#slide-1`.
- [MMDP Presentation](./MMDP/README.md) — Twelve-slide MMDP journey ownership proposal deck (`deck.js`, `deck.css`) reusing `../what-pm-actualy-do/styles.css`, with a return link to `../what-pm-actualy-do/#slide-9` and no speaker notes.
