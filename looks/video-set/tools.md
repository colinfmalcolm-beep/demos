# video-set trial: tool map (30 Dec 2026)

Two trial pages built with the tool set from Colin's short video, kept apart from the real looks:

- `looks/video-set/miran.html` (Miran Carpets & Flooring)
- `looks/video-set/patch.html` (The Patch)

No existing look file was changed. Facts and checks for each page are in the HTML comment at the top of each file and at the end of this file.

## Tool map

| Job | Tool | Link | Where it landed | Result |
| --- | --- | --- | --- | --- |
| Layout shapes | Unsection | https://www.unsection.com/section/mill-product-details-specifications-list-design | miran.html: "The shop" facts block as a label-and-list specification sheet | Used |
| Layout shapes | Unsection | https://www.unsection.com/section/standard-fleet-customer-list-design | patch.html: reviews as name-left, quote-right rows | Used |
| Layout shapes | details.so | https://details.so/inspo/dich-fashion-dcalre | patch.html: first screen, big name left, tall shop photo right | Used |
| Layout shapes | details.so | https://details.so/inspo/monument-99ad56 | miran.html: horizontal-scroll content idea, turned into the scroll-driven sample wheel | Used |
| Component / section | Spell UI | https://spell.sh/docs/marquee | patch.html: the "Buy Sell Trade Since 1991 Guelph" marquee band (CSS only, no React) | Used |
| Component / section | Supahero | https://supahero.io/hero/eddie | none | Browsed; it is a hero inspiration library with no code to copy, and Spell UI filled the slot |
| Component | 21st.dev | https://21st.dev/community/components | none | Skipped: component registry returns 403 authentication required |
| Component | Originkit | https://originkit.dev/ | none | Skipped: same React/Tailwind shape and a free copy limit; not needed |
| 3D and scroll | MotionSites | https://motionsites.ai/?prompt=freight-scroll-hero | miran.html: pinned sticky stage, scroll scrubs the eight floor samples round a CSS 3D wheel that turns as you scroll | Used |
| 3D and scroll | MotionSites | https://motionsites.ai/?prompt=vasari-vhs-hero | patch.html: one object turns in 3D on scroll to show its other face; here a hang tag that flips to "30% cash / 40% store credit" | Used |
| 3D and scroll | Scrolltide | https://scrolltide.co/free | none | Skipped: the free entries are prompts for AI builders; source code is on paid plans |
| 3D and scroll | GetLayers | https://getlayers.ai/ | none | Skipped: prompts and a Figma plugin; downloadable source is on the Full Stack plan |
| Text animation | Animation Dictionary | https://animation-dictionary.pages.dev/en/e/text-mask-reveal | miran.html: the headline fades in through a moving mask, code copied from the entry and recoloured | Used |
| Text animation | Kawaii Design, 100 Text Animations | https://kawai-text-animation.pages.dev/ | none | Checked; its Slide Up was not needed once Spell UI marquee and the mask reveal were in |
| Text animation | Kinetics | https://kinetics.colorion.co/ | none | Not verified as free or copyable, not used |
| Fonts | Fontshare | https://fontshare.com/ | miran.html: Zodiak (display) and Cabinet Grotesk (body); patch.html: Clash Display (display) and Satoshi (body). Zip kits from api.fontshare.com, woff2 self-hosted in `looks/video-set/assets/fonts/` | Used |
| Fonts | Fonts In Use | https://fontsinuse.com/uses/77222/sisinbiz | miran.html pairing: Zodiak with Cabinet Grotesk (SisInBiz entry) | Checked |
| Fonts | Fonts In Use | https://fontsinuse.com/typefaces/166084/clash-display and https://fontsinuse.com/typefaces/238110/satoshi | patch.html pairing: both faces have real-world entries (No-Win Situation poster; Akademia CUT HOUSE and nine more) and are a known Fontshare pair | Checked |
| Fonts | Fontesk | https://fontesk.com/license/ | none | Skipped: many fonts are personal use only; Fontshare licences cover commercial self-hosting |
| Palette | Coolors | https://coolors.co/14110d-efe6d4-cfa063-23332a-8a6a45 | miran.html palette: espresso, linen, oak, moss, walnut | Used |
| Palette | Coolors | https://coolors.co/1c1a17-f2eadb-c9472d-e3ae39-2a3a5c | patch.html palette: ink, paper, tomato, mustard, indigo | Used |
| Backgrounds | Gradient Lab (backgrounds.supply) | https://backgrounds.supply/gradient-lab | none on the pages | Exported a free still in the tool (PNG 1920x1080) but the free looks ship purple or neon palettes and the warm looks (Window Light, Curtains, Flow Mesh) need Pro; colour edits would not save in the headless browser. miran.html uses a hand-built CSS gradient drift instead |
| Backgrounds | backgrounds.supply library | https://backgrounds.supply/freebies | none | Skipped: downloads need email sign-in |
| Backgrounds | Super Visuals | https://www.figma.com/community/file/1626392436817658229/super-visuals-50-stunning-backgrounds-v1 | none | Skipped: a Figma Community file, needs Figma to export |
| Sounds | UI SFX | https://uisfx.com/ | none | Skipped by choice: a tap sound does not feel natural on a flooring or clothing shop page |
| Sounds | Bencho | https://bencho.dev/sounds | none | Skipped: WAV downloads and block source need Pro; and no sound was wanted |
| Inspiration | Awwwards, curated.design, Pinterest | https://www.awwwards.com/websites, https://curated.design/, https://www.pinterest.com/ | none | Not used; the two shape libraries above were enough |

## What the pages do not have that our normal build has

- No hand-picked gallery reference (onepagelove, godly, etc.); the shapes come from section libraries instead.
- No photo on miran.html: the listing came back in the limited view today and the 16 photos on it could not be opened.
- The scroll gesture sits in its own pinned section; with reduced motion or no JS it becomes a plain list or plain text.

## Live checks (added after the pages went live)

See the final message of the chat for the live numbers at 1440 and 390.
