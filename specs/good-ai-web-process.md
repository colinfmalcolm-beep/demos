> Superseded 31 Dec 2026 by `docs/system/01-workflow.md` (workflow), `docs/system/02-design-directions.md` (one direction instead of five looks) and `docs/system/08-critic-rubric.md` (100-point critic rubric). Read `docs/system/README.md` first. This file is kept as history; where it conflicts with `docs/system/`, the new files win.

# How good AI-built websites are actually made (research 2026-12-26)

Colin: "figure out what people who make good ai websites do, then copy them exactly."

Sources read: melei.studio (studio site built with Claude, 2026-11), fable.syntac.org (25 AI-built sites orchestrated), atliq.com (studio-quality AI design), anticode.dev (professional AI site guide), bradhussey.ca (style guide prompt), glancehall.com (30 AI interfaces measured), lookjar.com (65 sites measured), anthropic frontend-design skill (via kenimoto.dev, promptplay.io), railcode.dev (vibe-coded site that looks designed), niallspace.com.

## What the good ones all do

1. Art direction is locked before any code. Mood board / Figma / named references first. Meleï: research and art direction in Figma before the first mockup. FlytBase: info architecture, mood board, style guide, then pages, one section at a time.
2. The human (or a research step) makes every default decision. Model defaults are the tell (GlanceHall): DM Sans, Inter, Instrument serif, Playfair, Fraunces, cream + terracotta, pill radius, generic headline. So the brief names: typeface, palette in hex, one accent with a use rule, shape language (square or one radius), and the headline written in the owner's voice.
3. One type family or a deliberately chosen pair, with a short fixed scale. One action colour. Tokens for colour, spacing, corners. No new values later.
4. Real references, deep specificity. Look at real sites in the same trade; one site you admire and what exactly you admire (type, spacing, photography). Build the page around one detail only this business has.
5. Several finished versions, compared in the real page, then one kept and the rest deleted. Not sketches.
6. An independent critic. Atliq: one agent builds, a second agent judges and only sees a screenshot, no code, no history. Score out of 10, list the biggest gaps against what a top studio would do.
7. Minimum three critique-and-improve passes. Screenshot everything, fix every console error, make at least five concrete design improvements per pass: composition, type hierarchy, spacing rhythm, colour tension, motion, detail density. "Always richer, more finished, more intentional, never simpler."
8. Real photography and real content. Measured AI sites had invented testimonials; real ones use real photos, real names, real details.
9. Restraint: one primary action, one accent colour, explicit whitespace rhythm, few sections done properly.

## The process we copy on every demo (mandatory, in order)

Step 1, research (no code yet). Find 5 to 8 real websites in the same trade, in Canada, the US, the UK or Australia. Open them and look. Pick ONE reference. Write: its URL, a screenshot, and 3 sentences on what is good (type, layout, photo use, colour). Never pick a site with the cream + serif + terracotta + hairline + bento look; it is the documented AI look.

Step 2, lock the art direction before code. Write a short style sheet file:
- The one idea in a sentence, taken from this business's own world (sign, goods, room, trade, the city it is in).
- 5 to 7 hex colours with names, taken from the photos or the sign: ground, surface, line, text, muted, one accent, and the accent rule.
- Type: display face and body face named (never Inter, Roboto, Arial, DM Sans, Playfair, Cormorant, Fraunces or Instrument by reflex; pick a face for a reason and say it), plus a scale of 5 sizes.
- Shape language: square corners or one radius, and the hairline/shadow rule.
- Section list: 4 to 6 sections, each with its job and weight.
- The headline written here, in the owner's voice, concrete (what they sell and where they are).

Step 3, build in passes. One section at a time, the reference open. Keep the structure and rhythm of the reference; swap in the business's real facts, photos and words.

Step 4, critic pass x3. After the first full build:
- Full-page screenshots at 1440 and 390.
- Look at them as a stranger who never saw the code. Score the page out of 10 against what a top studio would do with the same idea. List the 5 biggest gaps.
- Fix all 5. Re-shoot. Repeat, three times minimum, every pass richer and more finished.
- Final code check: phone first screen 390x664, no sideways scroll, 44px taps, 4.5:1 contrast, image sizes, banned list and banned words.

## The 9.5 rule (Colin, 2026-12-26)

- Three passes are the minimum, not the finish line. After pass 3, keep going while a pass still finds real gaps, up to 6 passes.
- The gate for a demo Colin sees as finished: a FRESH-EYES critic that never saw the code scores the 1440 and 390 screenshots 9.5 or higher out of 10. The builder's own score does not count for the gate.
- Stop early only when a pass gains under 0.3 and the fresh critic already scores 9.5 or more.
- If pass 6 still sits below 9.5, stop and tell Colin what is blocking it (photo quality, missing content, a layout trade) instead of polishing in circles.

Step 5, report. Reference URL and why, style sheet, the 3 critic scores, what changed each pass, strongest thing, weakest thing left.

## Why our pages kept failing
- We gave one-line art directions and let the builder fill every other default. That is how cream + serif and dark + neon came back every time.
- No reference site was studied. No independent critic. One pass, then a self-report that said "pass".
- The only demos Colin called good came from designs made by someone else first (a real template with real photos).

## Added 2026-12-27: copy the look, not just the rhythm (Colin: "the model website looks good, and the one we made looks absolutely nothing like it")

The Patch learned this the hard way. It copied Public Butter's beat, then invented its own yellow and green. That is how a demo ends up looking nothing like a reference the owner would love.

- Step 1 changes: pick the reference for its LOOK, and say in 3 sentences what exactly makes it look good: its ground colour, its display type and how it is set, how big the photos run, how much empty space it keeps, how its buttons look. "Copy its process, not its content" is retired. Copy its look with this business's facts, photos and name.
- Step 3 changes: keep the reference screenshot open beside the build the whole time.
- Step 4 changes: every fresh critic pass gets the reference screenshot beside our 1440 and 390 screenshots, and answers one extra question first: "Does this look like the same family as the reference, and could a real studio have made it?" Then the score and the 5 gaps.

## Added 2026-12-27: making the photos better (Colin: "we need a way to make the photos better")

Photos are the biggest part of how a page looks. Rules already in force: the business's own photos only, never upscaled, never AI, no stock, each used once. Inside those rules:

1. Pick for what people pay for: the product, the work, the room, the people. Cut any photo that mostly shows clutter, a car park, a bin or a dark corner.
2. One grade per page, applied the same to every photo: lift the shadows slightly, gentle contrast, warm the whites toward the brand's ground colour, never a heavy filter. Phone photos from the same shop then read as one set.
3. Crop 20 to 30 percent to cut dead space and straighten horizons. Keep the subject clear of the crop edge.
4. Show every photo at or below its real pixel width (2x for retina at most). A shot that is too small for a full band becomes a smaller tile, or is cut.
5. One strong photo runs big (full-bleed band or a large block). Big beats many. One hero plus two or three supporting shots is plenty.
6. Treatment is allowed when it is one deliberate choice for the whole page: a single-colour duotone on the brand colours, or black and white, for phone photos with poor colour. Never mix treatments.
7. When photos are weak, go type-led: one or two photos at most, giant type on the brand colour. Fewer or none beats a weak one.
8. Tell Colin at the visit: ask the owner for daylight phone photos shot near the window, in landscape, of the product and the front of the shop. Owners can send sharper photos than any listing shows.

## Added 2026-12-27: the modern vibe (research, trends 2026)

What today's good sites share, from 2026 trend roundups and Awwwards winners:

- Bold, big display type carrying the headline, with a plain readable body face. Big type only works with a short, concrete headline.
- Short copy, a few clear blocks, plenty of empty space.
- Two-colour palettes with strong contrast: one very dark and one bright or warm accent. Plus a calm ground.
- Editorial layouts: big photos and type set like a magazine spread, not cards.
- Real photos, real names, real reviews in the design, near the top where people look.
- Small, purposeful motion only. Fast, light pages feel more modern than heavy ones.
- What to skip: odd navigation, heavy scroll effects, 3D scenes, glass panels, loud gradients, cluttered decoration. Bento grids stay banned as a default.

How to get the modern feel without copying another demo: a modern page is calm and confident. One strong headline, lots of space, a tight 2 or 3 colour palette with one accent on the action, one display face with tight spacing, big real photos, and nothing extra. "Modern" never means more effects. It means fewer things, done sharply.

## Added 2026-12-27: the aesthetics panel (Colin: "i also want a bunch of critics judging the aesthetics")

Every critic pass is now a panel of FIVE fresh-eyes critics, not one. Each one sees only screenshots: our 1440 and 390 shots, plus the reference screenshot. None sees the code or the builder's notes. Each scores out of 10 on aesthetics ALONE, and writes the strongest thing and the 5 biggest gaps. Builders score nothing.

1. The art director. Taste and composition: type hierarchy, spacing rhythm, colour balance, does the page have one clear idea and does it look like a studio made it.
2. The shop owner. A Guelph store owner who knows nothing about design, on their phone. Does it look like a place worth real money, does it feel like their shop, would they show it to a friend.
3. The trend watcher. Is it modern in 2026? Does it look current against the sites in the 2026 modern-vibe research, or dated.
4. The photo and copy critic. The photos (sharp, right size, one grade, fitting the mood) and the words (concrete, owner's voice, no AI tell, no banned words).
5. The stranger. First glance on a phone for 5 seconds. Can they tell what the shop sells, where it is, and what to do next. Does anything look cheap.

The pass score is the LOWEST of the five. The gate stays 9.5: the lowest of the five must reach 9.5. The builder fixes the gaps every critic named before the next pass. Each pass report lists all five scores side by side, so Colin sees the spread.

### Art director emphasis (Colin, 2026-12-27: "emphasis on the art director")

The art director is the lead judge. On every pass:
- The art director's verdict is the first thing in the pass report and the main one the builder answers to. Their 5 gaps are fixed first and in full.
- The art director must be a fresh agent every pass, and must be given the best possible input: the reference screenshot, our full 1440 and 390 shots, and the explicit question "would this be picked as a Site of the Day on Awwwards, and if not, why not?" They judge composition, type, colour, spacing, photography and confidence as a whole.
- Their score counts twice in the pass score: the pass score is the LOWEST of the five judges, and the art director also holds a veto. A pass cannot clear the 9.5 gate unless the art director alone scores 9.5 or more, even if the other four score higher.
- If the art director and the others disagree (art director low, others high), the art director is right for the gate. Note the gap in the report.
- The builder may not argue with the art director's taste. It fixes or reports the gap as blocking.

## Added 2026-12-30: review fixes (Colin: "do all of that")

These cover the leaks found in the 2026-12-30 review of this process. They apply to every demo from now on.

1. Critics run on a different model from the builder. The builder is DeepSeek V4.1 Flash in most demo chats. Critic passes run on Freebuff's strongest available model, or Claude Code on Colin's MacBook Air when it is on. Same model for builder and critic shares the same blind spots and pushes scores up (Mr. PRO+ cleared 9.5 on pass one). When only the builder's model is available, say so in the pass report and treat the score as soft.

2. Blind side-by-side test on every pass. Each critic gets two full-page screenshots, unlabelled and at the same width: the reference (A) and ours (B), order swapped between critics. First question: "Which one was made by a studio, and why?" Only after the verdict is the page named. A pass cannot clear the gate if the critic picks the reference as the studio page and calls ours the weaker one, whatever the score out of 10 says.

3. Real Safari check and automatic code checks. Screenshot in Playwright WebKit beside Chromium at 1440 and 390. On every push to the demos repo, GitHub Actions runs: Lighthouse on each export (performance and best practices), axe accessibility, broken links, console errors, sideways scroll at 390. Free. A red check blocks the export being called live.

4. Shared starter kit. One folder starters/ in the demos repo: colour tokens, type scale, header, phone call bar, footer, and one photo grade script. Every page still gets its own art direction and reference. The shared parts get built once and stop drifting between demos.

5. Reference archive. references/<trade>/<slug>/ holds the reference screenshot, its URL and the style sheet. docs/references-index.md lists all of them. A new chat checks the archive before doing research, and reuses a reference only when it fits the trade. New sources to pull from: docs/design-sources.md.

6. Analytics. Cloudflare Web Analytics on demo pages, free and no cookies. It shows visits and which demos get looked at. Needs Colin's account before it can go on the pages.

## Added 2026-12-30: what the skill does not cover yet (Colin: "add all that stuff")

1. Owner log. leads/owner-log.md: one line per demo shown. Date, business, who showed it, the demo link, which look the owner pointed at, what they said, next step. Every call or visit gets a line the same day. Owner reactions outrank critic scores. Read the log before starting a new set for a trade; a look that landed once is a look to reuse first.

2. The close. Every call and visit ends with a short text in Colin's voice and one small leave-behind (draft in leads/follow-up-2026-12-30.md). One follow-up only, then stop. The leave-behind says the price, the timeline and what Colin needs from the owner. Never promise what the page does not say.

3. Motion. Every page gets one small move at most: a photo reveal, a number tick, a hover on the call button. Motion is fast and light, works without it, and never delays the first screen. No cinematic scroll, no video hero for trades.

4. Photo script. One tool in the repo that takes a listing photo and checks real pixel size, crops 20 to 30 percent, and applies the page grade the same way every time, then writes the web sizes. No page ships a photo that did not go through it.

5. Design library keeps growing. The 16 MotionSites designs are the base, not the whole shelf. Before each new set, check docs/references-index.md, then pull new reference looks from the sources in docs/design-sources.md. A look used on three demos in the same city is retired.

6. Builders open the skill files. Every look brief names the MotionSites design and tells the builder to read craft.md and review.md before building, and to run the review blocking list before the first critic pass.

## Added 2026-12-30: two design sources per set (Colin: "we use those designs as well")

- From now on each five-look set draws from both shelves: MotionSites designs (skills/motionsites, 16 designs) and real sites from the galleries in docs/design-sources.md (One Page Love, Godly, Awwwards, Refero, Siteinspire, Land-book, and the top companies in the same trade).
- Aim for at least two of the five looks to come from a gallery reference, with its URL, screenshot and one line on what makes it good saved in docs/references-index.md.
- Every look still names its one design or reference, and no design repeats within a set, on mr-pro-plus or on am-building.

## Added 2026-12-30: the early check (Colin: catch a weak look in ten minutes, not at 4am)

Before a full page is built, each of the five looks is built to its first screen only at 390 and 1440. Two cheap fresh-eyes critics look at those five first screens:

1. The art director: would a studio ship this first screen? Cut any look that fails.
2. The shop owner: "I own this shop. Would I love seeing this? Does it look like a real company and my own work? Would I show it to a friend?" Cut any look that gets a no.

Only looks that pass both get the full page built. The owner critic at this stage is still a model guessing. The real answer is the owner log. The full five-critic panel and 9.5 gate at the end do not change.
