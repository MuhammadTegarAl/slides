# Built by Tegar — Slides

Two editable HTML presentations, served with GitHub Pages from `main` at `/`.

- `/pm-share/` — presentation hub
- `/pm-share/what-pm-actualy-do/` — original nine-slide PM introduction (including notes)
- `/pm-share/MMDP/` — twelve-slide MMDP deck without notes or presenter view

Source MMDP: https://docs.google.com/presentation/d/115xiyYVKWwe_RHcYSVMFfyqFw_x38VIdy_6zh3sh-pY/edit (read 5 December 2026; last modified 26 November). Adapted to editable HTML from native text, shapes, tables and original artwork. Proposal status and 2027 scope preserved. Direct request to omit notes supersedes attached handoff's notes instruction.

Preview: `python3 -m http.server 4174 --bind 127.0.0.1`, then open http://127.0.0.1:4174/pm-share/.

Custom domain: `slides.builtbytegar.com`. Cloudflare DNS requires CNAME `slides` to `muhammadtegaral.github.io` (DNS only during certificate provisioning). No source documents, private work files or QA caches are published.

Validation (5 December 2026): all twelve MMDP desktop renders visually inspected; comparison table repaired after QA. All twelve mobile layouts checked for page overflow. Both deck routes and hub return HTTP 200 locally. Navigation, first/last controls, live counter and reduced-motion behavior passed Chromium checks with no JavaScript errors. Source speaker notes were excluded from the MMDP HTML.

## Updated presentation design

MMDP now uses responsive semantic layouts with the same typography, scale, palette, controls and reveal motion as the PM introduction. The PM closing slide includes **Continue to MMDP**, opening MMDP slide 1. The twelve-slide content and proposal status are preserved; no MMDP notes or presenter view. See `VALIDATION.md` for the redesign checks.

Favicon: original 200×200 Built by Tegar PNG, copied from the live brand site's declared icon at https://cdn.builtbytegar.com/images/27068fde189845bc011372c0cb60608c136d47c6-200x200.png. Served locally from `/assets/favicon.png` on the hub, both presentations and the root redirect.
