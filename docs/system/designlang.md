# designlang (design-extract): read a reference site's real design tokens

Installed on Colin's Mac on 1 January 2027 by the chat "Install design-extract (designlang) on the Mac": Node v24.24.0 in `~/.local/node`, designlang 13.4.1 in `~/.local/bin/designlang`, the agent skill `extract-design` in `~/.agents/skills/extract-design` (linked at `~/.claude/skills/extract-design`). Open a new terminal once so PATH finds it. Needs Chrome or its own Chromium (installed).

What it does: opens a live page in a real browser and extracts its actual colours, fonts, type scale, spacing and radius as tokens (DTCG, Tailwind, Figma). Test on seegarsfence.com gave primary #008752, secondary #bcd531, neutral #231f20, CoFo Gothic Variable, type scale 1.125 (body 18px, h3 24px, h2 48px, h1 84px).

When to use it in the build: step 4 (reference study). Once the one primary reference is chosen, run:

```
designlang https://the-reference-site.com/
```

and write the measured palette, face names, type scale and spacing into the design brief, beside the screenshot notes. Use the numbers for the page's own type scale and rhythm where they fit the shop's content. Never copy the reference's code, text or photos. Fonts still come from a free source we self-host (for example Fontsource or Google Fonts files) and must pass 05-typography-colour.md.

Cloud builder chats: `npx -y designlang <url>` needs Chromium system libraries that the cloud sandbox does not have, so it failed there on 1 Jan 2027. Use it on the Mac, or fall back to reading the page by hand.
