# Presentation redesign — 5 December 2026

- Replaced the MMDP coordinate-based slide conversion with semantic HTML headers, grids, a table, flows, routing comparisons, a timeline and a closing layout. Uses the PM introduction's shared fonts, palette, controls and reveal styles.
- Preserved the twelve-slide narrative and source English copy. Compared all source-tagged text blocks to the original native source snapshot; no text mismatches. Original three journey names, four risks, four impact perspectives and proposed/unmeasured status retained. No presenter notes added.
- Added “Continue to MMDP” on the PM introduction's closing slide, linking to MMDP slide 1. Added a return link to the introduction in MMDP controls.
- Checked 60 MMDP layout combinations: twelve slides at 1440×960, 1280×800, 390×844, 360×740 and 844×390. No page horizontal overflow; both desktop sizes fit the slide content vertically. Narrow and short layouts permit scrolling.
- Visually inspected all twelve desktop slides and twelve full mobile renders. Repaired the cover logo strip, journey paragraph formatting and PM closing CTA's mobile overlap. Rechecked affected layouts.
- Passed: CTA navigation at three viewport sizes, arrow keys, Home/End, first/last button states, fullscreen entry/exit, reduced-motion suppression and zero browser JavaScript errors. Source text remains editable HTML. Checked in Chromium; other engines and physical devices not assessed.
- Temporary screenshots and diagnostics are excluded under `.qa/`.

## Ambient pixel animation — 6 December 2026

Adapted the live Built by Tegar hero's ambient pixel-arcade direction with no game controls. Both decks use a shared, decorative canvas behind content. Content and artwork rectangles plus margins are cleared from every frame; it never receives pointer or keyboard input. Reduced motion disables the canvas and stops animation, as does a hidden browser tab. One canvas follows the active slide; drawing is capped at 24 FPS and 1.5× pixel density. Original reference inspected from the live hero HTML, CSS and HeroArcade script on 6 December.

Checked all 21 slides at desktop 1440×960 and mobile 390×844: 42 combinations. Pixel-level checks find zero animation pixels under text, imagery, tables or links; no horizontal overflow and no desktop vertical overflow. Motion advances between frames, reduced-motion frames stop, and navigation, fullscreen, PM notes and the MMDP handoff still pass. Temporary evidence is under ignored `.qa/`.

## Ambience disabled — 6 December 2026

Removed the shared ambience CSS/JS imports from both decks at Tegar’s request. Confirmed neither HTML entry point loads ambience and retained the 9/12 slide counts and existing presentation scripts. Source files remain available but inactive.
