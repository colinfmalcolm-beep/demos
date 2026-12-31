# Design ledger

One row per page, plus a row for every set still live in `looks/`. Add a row when the design strategy is locked, before building. Update it when the page ships.

The ledger has two jobs: stop two shops in the same trade and region from getting the same page, and make sure type, palette, composition and service presentation are not used by reflex. It does not force a choice. If a taken face is clearly the best fit, use it and write the reason in Notes.

## Columns

| Column | What goes in it |
|---|---|
| Business name | As the shop writes it |
| Industry | Trade and town |
| Display font | Family and weight |
| Body font | Family and weight (label face if any) |
| Palette | Ground, ink, accent hex values |
| Design archetype | A to H plus supporting mode, or the as-built family |
| Hero composition | Named pattern from `06-layout-composition.md` section 2 |
| Gallery arrangement | Pattern and proportions, or "no gallery" |
| Service presentation | Choice from `13-presentation-library.md` |
| Visual identity | The one thing a stranger would remember |
| Reference sites | The 3+ opened references for this page |
| Status / notes | Live, shipped, set with no pick, or superseded; do-not-repeat notes |

## Do-not-repeat check (run before locking a direction)

Answer these in the strategy block before building:

1. Last 10 rows: is this display + body pairing already on a shop in the same trade and region? If yes, change it or write the reason.
2. Last 10 rows: does this palette family or ground + accent pair repeat in the same trade? If yes, change it or write the reason.
3. Last 5 rows: has this archetype plus hero composition appeared twice? If yes, keep the archetype and change the composition, or pick the next best direction.
4. Last 10 rows: has this service presentation been used on a shop in the same trade? If yes, pick another from `13-presentation-library.md`.
5. Is the visual identity line a sentence that could describe the last shop? If yes, the direction is not yet this shop's.

## Active pages (31 December 2026)

Every row is a page or set that is live now. The "as built" direction is recorded from the page files, not from a new strategy. Rebuilds must run the new pre-build strategy and must go to a new version path.

| Business name | Industry | Display font | Body font | Palette (ground / ink / accent) | As-built archetype | Hero composition | Gallery arrangement | Service presentation | Visual identity | Reference sites (opened) | Status / notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Paradise Barbershop | Barber, Guelph | Sofia Sans Extra Condensed | Josefin Sans | #0E0C0A / #F6F0E4 / #B37763 | A photo-led template | Full-bleed photo, headline bottom-left | Swipe strip, counter only (4 cuts) | None (no services section) | Black barber field with warm headline | Not recorded for the template | Live template. Hero crop cuts the haircut; no services, booking link or footer. Do not repeat this hero for a barber |
| Sona's Beauty Services | Beauty salon, Guelph | Fredoka (set 20 L1) | Kumbh Sans | #FFFFFF / ink / plum #8E2A63 | E type-led (set 20 L1) | Header row, colour-phrase headline, call and hours; photo below | One tall bridal photo in hero | Ruled six-row menu | White studio with plum reviews band | onepagelove Nootsius and 4 others (set 20) | Export live (28 Dec); 30 Dec set of 5 looks, no single pick. Reviews are long; no full hours schedule |
| OZ FLOORS | Flooring, Mississauga | Bakbak One (set 18 L1) | Instrument Sans | #FFFFFF / ink / ultramarine #2B5CE6 | E type-led (set 18 L1) | Left hero statement, Call, hours | No gallery (type-led) | Ruled three-row menu | Ultramarine accent on white, "They noticed the stairs." | onepagelove Made by Pixelcraft and 4 others | Export live (29 Dec); set of 5 looks, no pick. No photos on L1; lower half is a calm stack |
| Complete Elite Flooring | Flooring, Guelph | Archivo Black + Bodoni Moda (set 14 export) | Karla / Figtree | #FFFFFF, #0B0B0A / #BDF2CE | A photo-led + editorial bands | Photo cover, headline low | Work band (photos lazy) | Long plain text list + dark bands | Bold black headlines, black chapter bands, mint visit block | Set 14: onepagelove Iconic Furniture, Off The Wall, Oak by Absolut, Luxhome, 8px.studio | Export live (29 Dec); 31 Dec redo set in `looks/complete-elite/` (agent pick Look 3, unconfirmed). Export repeats contact and hours in footer and uses a callback form |
| Heritage Tile | Tile, Hamilton | Schibsted Grotesk | Public Sans | White / ink / muted | A editorial | Full-bleed photo, serif-style headline | One photo only | Short service list | Single craft photo and even type | onepagelove MIrage, Composites.archi, and others | Export live (29 Dec). Colin picked Look 1. Only one photo; thin facts; meta description missing |
| JDR Home Finishes | Cabinet refinishing, Guelph | Red Hat Display 300 (set 12) | Public Sans | Warm paper / ink / none | A editorial | Hero wordmark, then photo | One or two work photos | Services grid | Paper, blue island, paint craft | onepagelove Heaven in Color, Dumbo Townhouses, Colourcode, 2nd Floor, Snowhouse Studio | Export live (29 Dec); 30 Dec set of 5 looks, no pick. Emoji and exclamation marks in export; no reduced motion |
| Renocontracting | Renovation, Guelph | Display serif (export) | Sans | Dark / warm / champagne | A editorial | Full-bleed photo + serif headline | Two work photos | Service list + stats | Dark editorial renovation with champagne accent | DLF Contracting, Telha Clarke, Studio Dado (README) | Export live (29 Dec); 30 Dec set of 5 looks. Description only 24 chars; no canonical/OG/JSON-LD |
| WALLFX | Cabinet refinishing, Kitchener | Bebas Neue (set 15 L1) | Public Sans | #0F2A1D forest / #E9D6B8 sand / burnt orange | E type-led | Huge stacked caps, orange call, photo below | Kitchen photo band | Process band + three cards | Big condensed caps and forest/sand bands | onepagelove Screen Studio, Everline, P. Studio, Archiechie, Arc for Windows | Export live (29 Dec); set 15, agent pick Look 3 unconfirmed. Repeated forest/sand bands; three review cards; meta description 223 chars |
| D&J Hardwood | Flooring, Brampton | Hanken Grotesk (set 11 L1) | Hanken Grotesk | White / ink / dark | E type-led | Headline + split text | One photo | Ruled list | Type-only, quiet | onepagelove Beechhouse, Kirk House, Interiors in Time, Builders Table, Hastings Architecture | Export live (28 Dec); 30 Dec set of 5. Export has no meta description, canonical, OG or JSON-LD; emoji in source |
| KAM Drywall Services | Drywall, Elmira | Unbounded (set 13 L1) | Public Sans | White / ink / grey | A editorial editorial split | Top rule strip, split hero, call | One photo + job photos | Ruled list | Rule-strip editorial, big rounded grotesque | onepagelove Belgrade Architecture, Block Living, Colordrop, Fusion Room, Construction Papers | Export live (30 Dec); set 13, Colin approved Looks 1, 3, 4 (no single pick). Export has no canonical/OG/JSON-LD |
| Mr. PRO+ Contractor | Renovation, Kitchener | Figtree | Figtree | #FFFFFF / #1D1D1D / black button | E/G hybrid | Huge word with photo window (RE MODEL) | One photo | Short list | The "RE [photo] MODEL" wordplay | Colin pick Look 2 (no reference URL recorded) | Export live (30 Dec). One photo; rating and phone repeated; "Professional, on time and detail-oriented" heading; no meta description |
| Rumours Vintage | Vintage retail, Guelph | Raleway (set) | Raleway | White / ink / dark | E type-led | Bold headline + shop info | Two photos | Racks list | Monogram and racks | onepagelove / studio references recorded in `references/rumours-vintage.md` | Export live (30 Dec); 30 Dec look set with no pick. No canonical/OG/JSON-LD |
| Sunrise Brothers | Renovation and tile, Guelph | Archivo / League Gothic (set) | Archivo | Pale / ink / green | A editorial | Split hero with "sun" mark | Work tiles | Cards/list | Warm "sun" mark | Set references in `looks/sunrise-brothers/styles.md` | Export live (30 Dec); 30 Dec set of 5 looks, Looks 2 and 4 accepted. No canonical/OG/JSON-LD in export |
| Waterloo Garage Floors | Garage floors, Kitchener | Gabarito | Figtree | Dark / white / red | A photo-led | Full-bleed garage floor photo | Before/after pairs | Facts + what we do | Dark floor photo, red accent | Complete Elite Flooring (owner favourite); Forge | Export live (28 Dec); 30 Dec set, Looks 2 and 4 accepted. No canonical/OG/JSON-LD; no blockquotes markup |
| Guelph Cellphones & Electronics | Phone repair, Guelph | Sans (local) | Sans | White / ink / blue | C service-led | Split hero, cracked screen line | Three photos | Four cards | Repair-shop practical | Not recorded in `references/` | Export live (28 Dec). No canonical/OG/JSON-LD; card group |
| Colin Malcolm Web Design | Web design, Guelph | Newsreader | Archivo | White / ink / accent | A editorial | Split hero | Work tiles (4) | Steps + price | Portfolio for local trades | Not a local shop reference | Export live (30 Dec), own business page; no canonical/OG/JSON-LD; no reduced motion |
| Brumar Flooring | Flooring, Brantford | Anton | Public Sans | Warm white / ink / dark | E type-led (set L1) | Big condensed headline | Two photos | Ruled list | Bold condensed type | freitag.ch, koto.studio and others (reference file) | 5-look set live, no pick. "best" in source text; 2 photos |
| The Flooring Store | Flooring, Brantford | Plus Jakarta Sans | Sora | White / ink / dark | E type-led (my pick L1) | Big statement | Three photos | Ruled list | Store-as-guide | fitosauna, casa momo, monument, VONDER, SANTAL | 5-look set live, no pick |
| J&J Painting | Painting, Waterloo | Libre Caslon Display | Work Sans | Cream #F7F1E9 / ink / purple | A editorial | Full-bleed mural photo, serif name bottom-left | Two photos | What we paint list | Cream and serif, mural | MotionSites examples (axon, facet-glass-hero, etc.) | 5-look set live. Cream/serif default; "painted with care" banned phrase; weak supporting photos |
| White Wall Renovation Group | Renovation, Guelph | Fraunces (L2) | Instrument Sans + DM Mono | Paper #F3F1EC / #14181C / green #176B5B | E type-led | Flat paper field, giant wordmark | One photo | Trades list | Giant wordmark + striped monogram | onepagelove Tegra, Pearl Tiling, Rockmaster, Alt Studios, WT Cabinet Fittings | 5-look set live, L2 strongest. Reviews too long at display size; one photo |
| AM Building Solutions | Renovation, Guelph | Archivo Black (L3) | Karla + IBM Plex Mono | #FFFFFF / #0C0D0C / #BDF2CE | A photo-led | Wide kitchen photo, type below on white | Kitchen + shopfront | None | Wide kitchen hero, mint accent | MotionSites examples (5) | 5-look set live, L3. Best first screen in the morning audit; 85 words, no services or hours |
| York Custom Renovators | Renovation, Kitchener | Bodoni Moda (L3) | Figtree + IBM Plex Mono | Dark #14110F / #F4EFE6 / gold #D9B36C | A editorial | Giant serif headline on dark, framed photo | One photo | Five-item list | Serif headline on dark, framed photo | MotionSites examples (5) | 5-look set live, L3. 800px photo shown at 800px; gold source unconfirmed; thin content |
| Royal City Plumbing | Plumbing, Guelph | Saira Condensed (L3) | Raleway + IBM Plex Mono | Dark #0C1013 / #F2F0EB / #FF5A2B | E type-led | Flat dark field, "Plumbing in Guelph." | No photo | None (poster) | Trade-and-town poster | MotionSites examples (5) | 5-look set live, L3. 68 words; no services, hours or area detail |
| STEPX Epoxy | Epoxy floors, region | Bodoni Moda | Archivo | White / ink / dark | E type-led | Type-led poster with photo | Three photos | List of four systems | Epoxy systems named | solidnature, impero, pentagram, teenage engineering, COLLINS | 5-look set live, no pick |
| The Patch | Vintage retail, Guelph | Fjalla One | Work Sans | White / ink / dark | E type-led | Sell/shop headline, three steps | No photo (L1) | Three steps + reviews | Resale poster | onepagelove / set references | 5-look set live, no pick. No photos in L1; three cards |
| Miran Carpets & Flooring | Flooring, Stoney Creek | Bungee | Rubik | White / ink / dark | E type-led | Type-led headline | No photos (none exist) | Ruled list | Typographic | onepagelove and set references | 5-look set live, Looks 1, 3, 5 accepted. No photos exist; 157 words; rating absent |
| Artisan Tile | Tile, Brantford | Hanken Grotesk | Hanken Grotesk | White / ink / neutral | A editorial | Photo + statement | Five photos | Ruled list | Craft tile editorial | marvellco, edifis, unionconstruction, composites.archi, goldkant | 5-look set live, no pick |
| Carriera Flooring | Flooring, region | Newsreader | Public Sans | White / ink / dark | E type-led (my pick L1) | Big serif statement | Three photos | Ruled list | Editorial serif floor studio | mutina, bureau borsche, zajno, kvadrat, studio freight | 5-look set live, no pick |
| Craig Dool Property Maintenance | Property maintenance, region | Archivo | Public Sans | White / ink / dark | E type-led | Statement + one photo | One photo | Ruled list | Plain practical | Studio Dumbar, Vestre, Active Theory, Herman Miller, Reform | 5-look set live, no pick |
| Renew Renovation | Renovation, region | Manrope | Karla | White / ink / dark | E type-led | Statement + one photo | One photo | Ruled list | Quiet renovation | Studio Dumbar, Vestre, Active Theory, Herman Miller, Reform | 5-look set live, no pick |
| Seona's African Braids | Braids, region | Archivo | Public Sans | White / ink / accent | E type-led | "Box. Boho. Beads." | One photo | Ruled list | Bold braid poster | Studio Dumbar, Vestre, Active Theory, Herman Miller, Reform | 5-look set live, no pick |
| Tortuga Landscaping | Landscaping, Guelph | Archivo | IBM Plex Mono | Dark / light / accent | E type-led | "Snow, grass, stripes." | Two photos | Poster only | Seasonal stripes | MotionSites examples | 5-look set live, no pick. 127 words, 2 sections |
| Willy's Flooring | Flooring, region | Urbanist | Lexend | White / ink / dark | E type-led | Lowercase headline | Two photos | Ruled list | Quiet type | Muuto, Dinesen, Order, Ferm Living, Bakken & Baeck | 5-look set live, no pick |
| Wolfs Flooring and Renovations | Flooring, Waterloo | Inter Tight (L1) | DM Sans + Instrument Serif | Bone #EFEAE0 / #141414 / cranberry #A02C3E | D/E hybrid | Centred caps hero, call bar | Two tall bathroom photos | Bullet list | Bone and cranberry, big caps | buildinamsterdam, teklafabrics, basement.studio, freitag.ch, dixonbaxi | 5-look set live, no pick. Uses 3 banned fonts; bullet service list; "Google review summary" is not a verbatim review; repeated rating/phone |

## Checked and excluded

- `looks/video-set/` (Miran and The Patch trial pages) and `looks/wipe-test/` are test pages, not business pages. Not in the ledger.
- **Happy ST Nails** was in the brief list but has no folder, page or facts file in this repo (local or `origin/main` on 31 Dec 2026). Not scored. If it exists in another repo, it needs its own inventory row there.

## Planned directions (not built)

| Business | Industry | Planned archetype | Planned hero composition | Planned service presentation | Status |
|---|---|---|---|---|---|
| Paradise Barbershop (rebuild, new version path) | Barber, Guelph | D experience-led or B portfolio-led | Photo cover with a whole finished cut at 390 and 1440; facts bar at photo foot | Ruled service menu with prices only if sourced | Planned. Must show a full haircut and use the real Booksy link if confirmed |
| Sona's Beauty (rebuild) | Beauty salon, Guelph | E type-led with A supporting | Type-led hero with bridal photo as a tall inset, not full-bleed | Ruled service menu; shorter verbatim reviews | Planned. Add full hours schedule; no more than 2 reviews at 22 to 26px |
| OZ FLOORS (rebuild) | Flooring, Mississauga | C service-led with B supporting | Statement plus real showroom photo; no type-only page | Image-led service pairs (hardwood, laminate, vinyl) | Planned. Add real photos; break the white stack |
| Wolfs Flooring (rebuild) | Flooring, Waterloo | C service-led with A supporting | Whole bathroom photo with type below or beside, not centred caps | Ruled service menu (replace bullet list) | Planned. Remove banned fonts and the "Google review summary"; quote verbatim reviews only |
| Royal City Plumbing (rebuild) | Plumbing, Guelph | C service-led with E supporting | Trade and town, call, services, hours and area in first two phone screens | Ruled service menu | Planned. Add services, hours, area, process, FAQ from verified sources |
| AM Building (rebuild) | Renovation, Guelph | A editorial or G minimal | Keep the wide kitchen hero and paper visit band | Ruled service menu | Planned. Add services, hours and area before showing |
