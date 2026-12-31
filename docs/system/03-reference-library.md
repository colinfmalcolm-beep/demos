# Reference library and reference rules

A reference is a real, working site that was opened and looked at on the day it was recorded. It gives one or more principles to adapt. It is never a layout to copy wholesale.

## 1. Rules

1. Every new page gets at least 3 opened references: one for composition or layout, one for type or photography, one for the trade or customer situation (or the aesthetic). More is fine; 5 is the practical ceiling.
2. Open the reference yourself. Record the URL, the date opened, the viewport sizes viewed, and the HTTP result. Never cite a site you did not open. Never invent a site, a studio or a URL.
3. For each reference write: what is good (2 sentences, concrete: what the type does, how the photo sits, how the page moves), the one principle to adapt, and what NOT to take (logo, photos, copy, paid fonts).
4. Adapt principles, not skins. "Type overlaps the photo by one line height" is a principle. "Use cream and a serif" is a skin.
5. If a reference is only reachable through a gallery card, record the gallery listing URL and the live site URL separately. If the live site is gone, drop it from the working set.
6. Re-check a reference URL before building from it. Sites change or go offline.
7. Screenshots go in `docs/references/<slug>-<name>-<date>.jpg`, 1440 wide and 390 wide. Notes go in the design plan and in `docs/references-index.md`.
8. Trade refs: 1 to 2 real competitors from the same trade and region belong in every plan, next to the design refs. Competitors are for customer expectations, not for copying design.

## 2. Verification protocol

Do this in 3 minutes per reference:

1. Open the URL in a browser at 1440x900 and at 390x844. Confirm the page title and the business match your note.
2. Scroll the whole page once. Lazy images must load.
3. Write the note while the page is on screen, not from memory.
4. Record the date and the status. Bot walls (403 / 429) mean "could not check automatically", not "dead". Open it in a real browser before using it.

## 3. Gallery discovery sources (checked 31 December 2026)

Use these to find fresh references for a trade or a category. Status is from an automated request on 31 Dec 2026.

| Source | URL | Status 31 Dec 2026 | Use it for |
|---|---|---|---|
| Awwwards | https://www.awwwards.com/websites/ | 200 | Best-in-class layout, type, interaction, aesthetic |
| Awwwards barber | https://www.awwwards.com/websites/barber/ | 200 | Barber and grooming references |
| Awwwards gym | https://www.awwwards.com/websites/gym/ | 200 | Fitness and gym references |
| Awwwards coffee | https://www.awwwards.com/websites/coffee/ | 200 | Cafe and coffee references |
| Awwwards beauty | https://www.awwwards.com/websites/beauty/ | 200 | Salon, beauty and care references |
| One Page Love | https://onepagelove.com/ | 200 | One-page local business and portfolio references |
| One Page Love barber | https://onepagelove.com/tag/barber | 200 | Barber references |
| One Page Love cafe | https://onepagelove.com/tag/cafe | 200 | Cafe and food references |
| One Page Love gym | https://onepagelove.com/tag/gym | 200 | Gym and fitness references |
| One Page Love hair | https://onepagelove.com/tag/hair | 200 | Hair and salon references |
| One Page Love tattoo | https://onepagelove.com/tag/tattoo | 200 | Tattoo and studio references |
| One Page Love landscaping | https://onepagelove.com/tag/landscaping | 200 | Landscaping references |
| One Page Love electrician | https://onepagelove.com/tag/electrician | 200 | Electrical trade references |
| Refero | https://refero.design/ | 200 | Real product and web UI patterns |
| Godly (now Recent) | https://godly.website/ -> https://recent.design/ | 200 | Modern portfolio and studio sites |
| SiteInspire | https://www.siteinspire.com/ | 429 bot check | Curated web design; open in a browser |
| Land-book | https://land-book.com/ | 403 bot check | Landing page and one-page references; open in a browser |
| Behance | https://www.behance.net/ | 403 bot check | Case studies and brand identity; open in a browser |

Note: One Page Love listing pages rate-limited automated checks (429) after the first 14 requests on 31 Dec 2026. Their saved screenshots and notes in `docs/references/` and `docs/references-index.md` are the working record for those entries.

## 4. Shelf 1: bank2, 29 live sites (re-checked 31 December 2026)

All 29 URLs in `references/bank2.json` were requested on 31 Dec 2026. 27 answered 200 with matching titles. `https://lkbny.com/` redirects to `https://licariconstruction.com/` (fixed in bank2). Two answered 403 to automated requests behind a Cloudflare check: Interiors by Design and Warren & Mahoney. Visual notes below come from the full-page browser check on 30 Dec 2026 recorded in `references/bank2.md`.

Tags: IND = industry, LAY = layout, TYP = typography, PHO = photography, NAV = navigation, INT = interaction, AES = aesthetic.

### Shape 1: full-bleed photo with type on it (11)

| Site | URL | IND / LAY / PHO | What is good | Principle to adapt |
|---|---|---|---|---|
| Studio Hagen Hall | https://studiohagenhall.com/ | interiors / full-bleed / one photo | One screen, one full-bleed studio photo, light serif name top-left, 16px body, warm greige field #EEECE3, no buttons | A single photo and one line can carry a page when the photo is excellent; try a one-action version for a quiet trade |
| Duny Architecture | https://aurelienduny.com/ | architecture / full-bleed + index / tall photo | Giant serif name over a tall stair photo on cream, project index below with name left and thumbnail right, chapter captions | Split the proof: one hero photo, then a two-column job index with small photos and plain scope lines |
| Storey Architecture | https://storeyarchitecture.co.uk/ | architecture / chapters / photo bands | Full-bleed exterior with small text link bottom-left; chapters open with a big two-digit numeral and one-line promise; photos as narrow bands between type fields | Numerals as chapter markers; narrow photo bands between text sections to control rhythm |
| Kononenko Architectural Bureau | https://kononenkogroup.com/ | architecture / type rail / black and white | Black-and-white full-bleed building with the bureau name as a vertical rail; long white chapters with bold statements, 14px captions | A vertical name rail on desktop; monochrome only when the photos are strong enough to unify |
| Thirdway | https://thirdway.com/ | design and build / full-bleed + bands / reportage | Street photo with 120px display serif bottom-left; chapter bands of staff portraits on warm cream; 120px display against 18px body | Extreme display-to-body scale contrast; real people at work as a chapter |
| Harper Ave | https://harper-ave.com/ | furniture / full-bleed / product | Full-bleed sofa photo with the wordmark wrapping the bottom edge of the image, then cream chapters with one centred outline button per screen | Let the wordmark interact with the photo edge; one action per chapter (outline only if contrast is lifted) |
| KBM Design & Build | https://kbmproperty.co.uk/ | construction / hero + photo grid / aerial | Dark aerial hero with a short promise; white field with a two-column grid of framed photos described by street and scope, thin rules, muted teal accent | Caption grid by place and scope, not by pretty labels; one muted accent across a long page |
| TRH New York | https://trhnyc.com/ | renovation / dark field / interior | Black field, full-bleed dark interior, 88px light heading bottom-left; staggered framed photos on black with wide gaps and a 12px caption row | Staggered photo frames on a dark field with generous gaps; keep type white only |
| Clayworks | https://www.clay-works.com/ | plaster / full-bleed + swatches / material | Full-width plaster wall, full-bleed project chapters titled bottom-left, colour swatch grid as the product section, neutral field | Turn a material range into full-width flat swatch bands between photo chapters |
| CMG Finishes | https://www.cmgfinishes.com/ | plaster / full-bleed / craft | Hand-trowelling lime under a 230px serif headline; finish colours as full-width flat bands; 0.5 MB total | Huge headline over a craft photo; lightweight page; finish colours as bands |
| Bunsa Studio | https://bunsa.studio/ | interior design / full-bleed / project | Full-bleed interior first with tiny wordmark corners, then full-width project photos one per screen with the name in white over the left edge | Tiny brand marks at corners; one project per screen with the name set directly on the photo |

### Shape 2: split screen (5)

| Site | URL | IND / LAY / PHO | What is good | Principle to adapt |
|---|---|---|---|---|
| After Co. | https://aftercollaborative.com/ | design and build / split + dark bands / interior | Warm cream left holding index and captions, photo right bleeding to the edge; dark chapter bands with a framed photo centred; no accent | Split first screen where the left column is a real index, not filler; dark band to change pace |
| Vetta Design & Build | https://vettabuild.ca/ | construction / split + dark bands / interior | Cream left with a 72px headline and text link, interior photo right; later dark bands with framed photo and ruled service rows; 1.2 MB | Ruled service rows on a dark band; a 1.2 MB full page is achievable |
| ALBO Design Build | https://alboreno.com/ | renovation / split / kitchen | White left with a 49px promise and one filled orange call button, kitchen photo right; ruled service rows with a tall condensed label column and photo grid | One filled accent button against a white page; tall label column beside ruled service rows |
| Dezign Studio | https://dezignstudio.co.uk/ | interiors / alternating splits / room photos | Alternating split rows on off-white, photo one side and copy the other; black band breaks the page for services | Alternating split rows are a clean way to carry 3 to 4 services; break once with a dark band |
| Interiors by Design | https://www.interiorsbydesignuk.com/ | interiors / split / room photos | White field with alternating split rows, room photo beside a 52px serif heading; deep green band for the workshop; 1.1 MB | One deep colour band as the workshop or process section (site answers 403 to automated checks; open in a browser) |

### Shape 3: framed photo on a field with chapter bands (5)

| Site | URL | IND / LAY / PHO | What is good | Principle to adapt |
|---|---|---|---|---|
| Zezula Renovation | https://zezula-renovation.com/ | renovation / framed + bands / kitchen | Cream field, full-bleed kitchen photo at top with a 79px serif headline bottom-left; small framed photos per address; black chapter bands; ruled stat row; 0.5 MB | A ruled row of real numbers or facts (only real ones) as a chapter break |
| NG Bespoke | https://ngbespoke.co.uk/ | bespoke joinery / filmstrip / rooms | Dark field opening with a filmstrip of framed photos, then a white field of framed rooms and a six-step ruled list; black and white alternation | Filmstrip of framed photos as the first screen; a numbered ruled list for the real process |
| Woodvalley Projects | https://woodvalleyprojects.ca/ | builder / hero + bands / project | Full-bleed hero with headline top-left and two buttons; dark green bands for the estimate and "What we build"; grid of small project photos | A dedicated estimate or quote band before the contact block; two buttons only when both are real actions |
| Licari Construction | https://licariconstruction.com/ | construction / framed photo / interiors | Cream field, black band at top holding the mark, one framed photo with a white mat floating in a large cream field, ruled spec rows, black chapter bands | A matted photo floating in a big field; ruled rows instead of cards for facts (old URL https://lkbny.com/ redirects here) |
| Iceni Interiors | https://www.iceniinteriors.com/ | fit-out and drywall / framed pairs / rooms | Deep navy field with an 84px serif headline and paired framed photos; white fields with ruled service rows (partitioning, ceilings, joinery) and one ochre accent; 0.9 MB | Paired photos on a dark field; ruled service rows that name the trades; one small accent |

### Shape 4: type-led flat colour (5)

| Site | URL | IND / LAY / TYP | What is good | Principle to adapt |
|---|---|---|---|---|
| Present Future Architects | https://pfa.work/ | architecture / type-led / italic serif | Oversized italic serif headline across the cream top screen, photo strips as the only imagery, long scroll alternating a two-line statement with one image band | Alternate a two-line statement with a single image band; statement, not paragraph |
| Co Projects | https://co-projects.xyz/ | creative / type-only / cropped letters | One screen with giant letterforms cropped by the viewport on white and a small numbered caption; no photo above the fold | Type can be cropped by the viewport as a composition; keep one small real fact visible |
| Warren & Mahoney Architects | https://wam.studio/ | architecture / type-led / huge wordmark | Flat blue field with the wordmark in huge type, then white chapters with 92px black type and one photo band; 23.8 MB (site answers 403 to automated checks; open in a browser) | A flat colour field plus huge wordmark; use the weight lesson, not the 23.8 MB |
| Haven Constructions | https://havenconstructions.com.au/ | builder / type-only / light | White field, wordmark at 47px in a light grotesque, corner labels, no hero photo; photos lower as a grid; 2.2 MB | A builder can open with type only; corner labels for town and trade |
| Solis Estudio | https://solisestudio.com/ | architecture / dark type-led / orange accent | Dark field, small two-tone wordmark, thin rule, dark chapters of photo bands, one orange type accent against black | One type accent colour on dark; thin rule under the masthead |

### Shape 5: grid hero with visible rules (3)

| Site | URL | IND / LAY / TYP | What is good | Principle to adapt |
|---|---|---|---|---|
| Details Agencement | https://details-agencement.com/ | joinery / grid-rules / drawing | White field, wordmark centred between two thin vertical rules, mixed-size photo grid with captions and filters; hairline rules and 72px sans give a joinery-drawing feel | Rules as the grid, not decoration; mixed-size photo grid (remove filters unless they do a job) |
| Beem Interiors | https://www.beeminteriors.co.uk/ | fit-out / grid-rules / photo grid | White field with a 105px uppercase heading, grid of small framed photos with captions and hairline rules, grey caption type carries the page | Small framed photo grid with real project descriptions under each tile (scope, place), used with restraint |
| DOLL & Co. | https://dollandco.co/ | architecture / rules-whitespace / photo tiles | Cream field almost empty at the top, thin horizontal rules labelled like a drawing sheet, sparse framed photo tiles, tiny dots as index markers | Empty space framed by labelled rules; index dots only when they track real sections |

## 5. Shelf 2: saved One Page Love references (screenshots in `docs/references/`)

These were opened and captured on 30 Dec 2026; the notes and screenshots are in `docs/references-index.md` and `docs/references/`. The live site is reached from the listing page. One Page Love rate-limited bulk automated checking on 31 Dec 2026, so re-open the listing in a browser before using one.

| Reference | URL | Screenshot | What is good | Principle to adapt | Category |
|---|---|---|---|---|---|
| The Black Truffle | https://onepagelove.com/the-black-truffle | docs/references/rv-black-truffle-onepagelove.jpg | Black left rail with wordmark, short menu and facts; big warm photo fills the rest; pale slab overlaps its lower edge with an italic line | A persistent side rail for name, phone and hours; let one slab overlap the photo edge | Editorial, navigation, restaurant |
| Tegra | https://onepagelove.com/tegra | docs/references/tegra-onepagelove.jpg | Disciplined white page, bold red geometric wordmark, big construction photo in a black rounded frame, small caps column, one red button | One bold brand block, one rounded photo frame, one accent button; colour from a brand mark | Portfolio, colour block, construction |
| Pearl Tiling | https://onepagelove.com/pearl-tiling | docs/references/pearl-tiling-onepagelove.jpg | Giant striped monogram fills the left half, small serif name to its right, hairline rules hold the rest | A drawn or CSS monogram as the main graphic; type as architecture | Typographic, identity, tile |
| Rockmaster | https://onepagelove.com/rockmaster | docs/references/rockmaster-onepagelove.jpg | Big red block with poster caps laid over a wide photo, small tags under it | A colour block overlapping the photo with the claim inside it; use a photo that proves the claim | Asymmetric, colour block, construction |
| Alt Studios | https://onepagelove.com/alt-studios | docs/references/alt-studios-onepagelove.jpg | White page, tiny label, big stacked bold statements with one accent colour beside a photo, thin rules | Stacked statements with one accent word beside a framed photo; not every heading needs a paragraph | Editorial, typography, interiors |
| Stromma Projekt | https://onepagelove.com/stromma-projekt | docs/references/stromma-projekt-onepagelove.jpg | Almost empty paper page: small mark, one centred sentence about the company, vertical side label, hairline rules | One sentence and a mark can hold a quiet first screen if the facts follow below | Minimal, traditional, property |
| Equal Parts | https://onepagelove.com/equal-parts | docs/references/equal-parts-onepagelove.jpg | Dark launch page, small mark, centred serif headline with two accent words, one short line, square buttons, one big photo fading into the dark | A dark photo fading into the ground; two accent words in a serif headline | Editorial, dark, food |
| WT Cabinet Fittings | https://onepagelove.com/wt-cabinet-fittings | docs/references/wt-cabinet-fittings-onepagelove.jpg | Warm beige page, thin brown rules drawing boxes: boxed headline top-left, boxed photo right, cells lined up like a cabinet drawing | Rules that draw the layout, not decorate it; a drawing-sheet grid for a trade that measures | Grid, traditional, joinery |
| Wood Shed Production | https://onepagelove.com/wood-shed-production | docs/references/wood-shed-production-onepagelove.jpg | Dark full-bleed photo with centred spaced-caps wordmark and small ornament, then one centred column | A centred masthead over a dark photo; keep the middle of the page calm | Editorial, dark, furniture |
| Home Societe | https://onepagelove.com/home-societe | docs/references/home-societe-onepagelove.jpg | Split page: tall photo left, white panel right with tiny label and giant display word cropped large | A giant display word in a side panel can carry identity without a photo on that side | Split, typographic, furniture |
| Capricci Boutique | https://onepagelove.com/capricci-boutique | docs/references/capricci-boutique-onepagelove.jpg | Full-screen boutique photo, name small and wide at top, quiet tracked-caps line low, dark facts bar at the foot with rating, hours and call button | A facts bar at the foot of the first screen: rating, hours, call in one dense strip | Experience, photo-led, retail |
| Esooko | https://onepagelove.com/esooko | docs/references/rv-esooko-onepagelove.jpg | One confident teal field, bold centred statement, two square buttons, row of tall cards in deep teal and white | One saturated field and plain words; cards only when they compare real items | Colour block, cards, fashion |
| Pursuit Yourself | https://onepagelove.com/pursuit-yourself | docs/references/rv-pursuit-yourself-onepagelove.jpg | Charcoal page, 2px dashed box framing a heavy grotesque headline, red square button and facts under it, red band with the big quote | A drawn frame around the hero type; quote band as a colour break; works with no photo | Typographic, no-photo, retail |
| Northlandscapes | https://onepagelove.com/northlandscapes | docs/references/wgf-northlandscapes-onepagelove.jpg | One big full-bleed photo, spaced-caps wordmark centred at top, short line, one outlined box button in the middle | Full-bleed photo with centred masthead; a single outlined button on a busy photo | Photo-led, landscaping |
| Focal Point Homes | https://onepagelove.com/focal-point-homes | docs/references/mr-focal-point-homes-onepagelove.jpg | One darkened photo, bold caps headline set over its foot, short line and solid call button | Headline at the foot of the photo with a short support line and one solid button | Photo-led, conversion, builder |
| Right of Way Contracting | https://onepagelove.com/right-of-way-contracting-corp | docs/references/mr-right-of-way-onepagelove.jpg | Deep ground, stamped slab-serif wordmark, framed photo and ruled service rows | Slab serif plus ruled service rows for a trades page that must feel solid | Traditional, service rows |
| Crafters | https://onepagelove.com/crafters | docs/references/mr-crafters-onepagelove.jpg | Split cover: tall photo panel left, pale paper panel right with a huge two-line display word, thin accent rule and small tracked text | Tall photo panel plus a big two-line word; editorial and sure | Split, editorial |
| Belgrade Architecture | https://onepagelove.com/belgrade-architecture | docs/references/kam-belgrade-architecture-onepagelove.jpg | Pale ground, giant three-line chunky display title in hot red, small label row, wide photo below | A three-line display title as the whole first screen; photo below as proof | Typographic, poster |
| Construction Papers | https://onepagelove.com/construction-papers | docs/references/kam-construction-papers-onepagelove.jpg | White editorial split: spaced caps heading in a left column, body copy in a right column, ruled rows under it | Two-column editorial split for service explanation; ruled rows for scanning | Editorial, service-led |
| Snowhouse Studio 2024 | https://onepagelove.com/jdr-snowhouse-studio-2024 | docs/references/jdr-snowhouse-studio-2024-onepagelove.jpg | Saturated ground with giant heavy grotesque type filling the width edge to edge | Type that fills the measure edge to edge when the name is short | Typographic, poster |
| Iconic Furniture | https://onepagelove.com/iconic-furniture | docs/references/ce-iconic-furniture-onepagelove.jpg | Solid warm-red ground, thin geometric caps title centred over two lines, short sub under it | Flat colour field with a thin geometric caps title; no photo needed | Colour block, minimal |
| Off The Wall | https://onepagelove.com/off-the-wall | docs/references/ce-off-the-wall-onepagelove.jpg | Pale ground, huge black initial letters stacked down a left rail, thin rule, loose editorial copy column beside them | Big initials as a left rail with copy alongside; type as architecture | Typographic, editorial |
| Arc for Windows | https://onepagelove.com/arc-for-windows | docs/references/wf-arc-for-windows-onepagelove.jpg | Flat saturated field with one giant fat rounded caps headline and almost nothing else | One blunt line of type on a flat field; use only when the shop has one clear promise | Typographic, minimal |
| The Workshop 2023 | https://onepagelove.com/the-workshop-2023 | docs/references/wgf-the-workshop-onepagelove.jpg | Pale quiet page: small wordmark and short paragraph top-left, one big centred photo in a lot of air | A small masthead and one large centred photo as a calm portfolio first screen | Minimal, photo-led |
| Concrete Calculator | https://onepagelove.com/concrete-calculator | docs/references/wgf-concrete-calculator-onepagelove.jpg | Speckled terrazzo ground with one white card on top, tab row, labelled rows, bright orange action | A practical tool or estimator as the hero when the trade sells a measurable product | Service tool, interaction |
| Islandscapes | https://onepagelove.com/islandscapes | docs/references/islandscapes-onepagelove.jpg | One quiet full-bleed garden photo, a small spaced-caps name over a thin rule, words kept low and short | Let one good outdoor photo sell the work; keep words short and low | Photo-led, landscaping |
| Big Lawn Shark | https://onepagelove.com/big-lawn-shark | docs/references/big-lawn-shark-onepagelove.jpg | Loud rounded colour blocks, poster caps and one bright button; looks like the crew enjoying their own work | Bright colour blocks and poster caps when the brand is friendly and loud | Colour block, landscaping |
| Antica Fenice Venezia | https://onepagelove.com/antica-fenice-venezia | docs/references/rv-antica-fenice-venezia-onepagelove.jpg | Pale grey page, small outlined monogram, spaced caps name, centred serif headline and paragraph, one centred photo band below | A centred traditional masthead with one photo band; calm and sure | Traditional, minimal, craft |
| Finery | https://onepagelove.com/finery | docs/references/rv-finery-onepagelove.jpg | Off-white page, friendly sans headline and grey paragraph left, two square buttons, warm rose panel right holding a photo card and colour cards | A warm colour panel holding a photo card and real fact cards beside a plain headline | Cards, experience, retail |
| XFit Workshop | https://onepagelove.com/xfit-workshop | docs/references/wgf-xfit-workshop-onepagelove.jpg | Dark ground, huge white condensed headline with a highlight strip behind key words, red block button and outlined ghost button | A highlight strip behind key words (one, not several); two button levels | Typographic, loud, fitness |

## 6. Category index

Use this to find a reference for a specific job. Each entry is on Shelf 1 or Shelf 2 above.

| Category | References |
|---|---|
| Industry: architecture and interiors | Studio Hagen Hall, Duny Architecture, Storey Architecture, Kononenko, Bunsa Studio, After Co., Vetta, Dezign Studio, Interiors by Design, NG Bespoke, Licari Construction, Iceni Interiors, DOLL & Co., Present Future, Warren & Mahoney, Solis Estudio, Details Agencement, Beem Interiors |
| Industry: construction, renovation, trades | Thirdway, KBM Design & Build, TRH New York, ALBO Design Build, Zezula Renovation, Woodvalley Projects, Haven Constructions, Iceni Interiors, Tegra, Rockmaster, Focal Point Homes, Right of Way Contracting, Construction Papers, Concrete Calculator, Northlandscapes, Islandscapes, Big Lawn Shark, XFit Workshop |
| Industry: materials and finishes | Clayworks, CMG Finishes, Pearl Tiling, Concrete Calculator |
| Industry: food, drink, retail, personal care | The Black Truffle, Equal Parts, Capricci Boutique, Esooko, Finery, Pursuit Yourself, Antica Fenice Venezia. For barber, cafe, gym, hair and tattoo, pull fresh references from the gallery tag pages in section 3 |
| Layout: full-bleed photo with type | Studio Hagen Hall, Duny, Storey, Thirdway, Harper Ave, KBM, TRH, Clayworks, CMG, Bunsa, Northlandscapes, Focal Point Homes, Capricci |
| Layout: split screen | After Co., Vetta, ALBO, Dezign Studio, Interiors by Design, Crafters, Home Societe, WT Cabinet Fittings |
| Layout: framed photo on a field | Zezula, NG Bespoke, Licari, Iceni, Woodvalley, The Workshop 2023 |
| Layout: type-led flat colour | Present Future, Co Projects, Warren & Mahoney, Haven Constructions, Solis Estudio, Belgrade Architecture, Snowhouse Studio, Iconic Furniture, Arc for Windows, Off The Wall, Pursuit Yourself |
| Layout: grid or rules | Details Agencement, Beem Interiors, DOLL & Co., WT Cabinet Fittings, Construction Papers, Pearl Tiling, Concrete Calculator |
| Typography: giant display type | Thirdway, CMG Finishes, Duny, Kononenko, White Wall-style wordmarks, Belgrade Architecture, Snowhouse Studio, Arc for Windows, Home Societe, Off The Wall |
| Typography: editorial serif | Studio Hagen Hall, Duny, TRH, After Co., Vetta, Dezign Studio, Interiors by Design, Zezula, Licari, Iceni, Present Future, Equal Parts, Capricci, Crafters |
| Typography: condensed or trade grotesque | ALBO, Beem Interiors, Details Agencement, Haven Constructions, Warren & Mahoney, Arc for Windows, XFit Workshop, Snowhouse Studio |
| Typography: ruled lists and drawing-sheet labels | Storey, Details Agencement, WT Cabinet Fittings, Construction Papers, Iceni, Licari, Zezula, Beem Interiors |
| Photography: one decisive photo | Studio Hagen Hall, Harper Ave, Northlandscapes, Focal Point Homes, CMG Finishes, The Workshop 2023, AM Building-style wide hero |
| Photography: project grid or filmstrip | KBM, Bunsa, NG Bespoke, Beem Interiors, Details Agencement, DOLL & Co., Woodvalley |
| Photography: people at work | Thirdway, Capricci, J&J-style mural hero |
| Photography: dark or dramatic | TRH, NG Bespoke, Solis Estudio, Wood Shed Production, XFit Workshop, Pursuit Yourself, Equal Parts |
| Photography: warm and natural | Studio Hagen Hall, After Co., Vetta, Zezula, Licari, Clayworks, CMG Finishes |
| Navigation: tiny corner marks and top strip | Bunsa Studio, Haven Constructions, Solis Estudio, Arc for Windows |
| Navigation: side rail | The Black Truffle, Kononenko |
| Navigation: single page anchors | Every Shelf 1 site (all are single-page or chaptered); keep nav to 3 to 5 anchors |
| Interaction: scroll-snap gallery | No Shelf 1 site relies on hidden swipe; Concrete Calculator and filters in Details Agencement are the only interactive patterns to study |
| Interaction: hover and focus restraint | Studio Hagen Hall, Harper Ave, TRH: hover changes are small; buttons do not move |
| Aesthetic: quiet, paper, calm | Studio Hagen Hall, Stromma Projekt, The Workshop 2023, Antica Fenice Venezia, Finery |
| Aesthetic: dark and confident | TRH, Wood Shed Production, Pursuit Yourself, Equal Parts, Solis Estudio, XFit Workshop |
| Aesthetic: saturated colour block | ALBO, CMG Finishes, Iconic Furniture, Esooko, Belgrade Architecture, Snowhouse Studio, Arc for Windows, Rockmaster |
| Aesthetic: drawing-sheet grid | Details Agencement, Beem Interiors, WT Cabinet Fittings, Construction Papers, DOLL & Co. |
| Aesthetic: warm heritage | Licari Construction, WT Cabinet Fittings, Right of Way Contracting, Crafters |

## 7. Trade starting points

Every row gives a suggested direction, a first layout reference, a type or photo reference, and a place to pull fresh trade references. Always add at least one competitor from the same region.

| Trade | Direction to try first | Start with these references | Pull fresh from |
|---|---|---|---|
| Barber | D experience-led or B portfolio-led | Capricci Boutique (facts bar under a photo), Focal Point Homes (headline at photo foot), XFit Workshop (loud type) | Awwwards barber, One Page Love barber |
| Salon, nails, beauty | D experience-led or A editorial | After Co. (split), Finery (warm cards), Capricci (facts bar) | Awwwards beauty, One Page Love hair |
| Tattoo | B portfolio-led or E type-led | NG Bespoke (filmstrip), TRH (staggered frames on dark), Pursuit Yourself (framed type) | One Page Love tattoo |
| Cafe, bakery | D experience-led or A editorial | Equal Parts (dark photo fade), The Black Truffle (photo plus rail), Iconic Furniture (flat colour poster) | Awwwards coffee, One Page Love cafe |
| Gym, fitness | E type-led or F asymmetric | XFit Workshop (highlight strip), Belgrade Architecture (stacked title), Arc for Windows (one blunt line) | Awwwards gym, One Page Love gym |
| Painter | A editorial or B portfolio-led | Crafters (split cover), Construction Papers (two-column split), KBM (photo grid with scope lines) | One Page Love and Awwwards, plus 3 local painters |
| Renovator, builder | A editorial, B portfolio, or F asymmetric | AM Building-style wide kitchen (audit), Licari (matted photo on field), Vetta (split plus ruled rows), Zezula (framed photo and chapter bands) | Bank2 shapes 2 and 3 |
| Plumber, electrician, HVAC | C service-led with E supporting | Right of Way Contracting (ruled rows), Construction Papers (editorial split), XFit Workshop (urgent type) | One Page Love electrician, plus 3 local trades |
| Landscaper | B portfolio-led or A editorial | Northlandscapes (full-bleed photo), Islandscapes (quiet photo and short words), Woodvalley (estimate band) | One Page Love landscaping |
| Flooring, tile | B portfolio-led or F asymmetric | Pearl Tiling (monogram), Details Agencement (grid rules), Clayworks (swatch bands), Concrete Calculator (tool) | Bank2 shapes 4 and 5 |

Where a trade has no saved Shelf 2 reference, open two fresh references from the gallery tag pages and one real local competitor, and record all three before designing. Do not reuse the same reference for two different trades in the same month.

## 8. Reference note template

Write one block per reference in the design plan.

```markdown
#### Reference <n>: <name>

- URL:
- Opened: <date>, 1440 and 390, HTTP <status>
- Gallery listing (if any):
- Categories: <industry / layout / typography / photography / navigation / interaction / aesthetic>
- What is good: <2 concrete sentences>
- Principle to adapt on our page: <one sentence, specific enough to check in the build>
- What NOT to take: <logo, photos, copy, paid font, colour scheme>
- Where it shows up: <section of our page>
```
