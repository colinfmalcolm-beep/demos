# Demos

One-page demo sites for local businesses in the Guelph area.

Each business gets one folder at `exports/<business-name>/index.html`. Each folder is fully self-contained: its own CSS, JS, fonts and images, with relative links only (`./assets/...`), so it works under the `/demos/` subpath.

Each demo is served at `https://colinfmalcolm-beep.github.io/demos/exports/<business-name>/`.

Only demo site files belong in this repo. Do not add leads, specs, call sheets or internal notes.

`robots.txt` blocks search engines from indexing the demo pages.

`skills/motionsites/` is the MotionSites web-builder skill, downloaded from https://github.com/Motionsites-AI/claude-skill (MIT licence for the instructions and prompts, see `skills/motionsites/LICENSE`; the example prompts and media stay under the MotionSites terms in that file). It is reference material for page shapes, not a demo site.
