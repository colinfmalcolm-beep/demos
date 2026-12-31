# Reference library and method

A reference is a real, working site that was opened and looked at on the day it was recorded. It gives principles to adapt. It is never a layout to clone.

## 1. Method

1. **Open real sites, not screenshots.** Sources: Awwwards (site pages and category lists), Godly (now Recent), SiteInspire, Land-book, Behance, One Page Love, and the work pages of a handful of top studios. Follow the listing to the live site and open the live site itself.
2. **A live check is enough.** Open the URL at 1440 and 390 where a browser is available. If no browser is available, a live fetch that answers HTTP 200 with the matching title and readable HTML counts as opened; record that this was the check and do not describe what the check could not see. If a gallery blocks automated access, name it and use another real site.
3. **Record what you saw.** For each reference record: URL, industry or fit, layout and section order, typography, photography, colour, navigation, motion, and the principles taken. If a field could not be seen in the check, write "not seen in check", never a guess.
4. **Extract principles, never clone.** "Type overlaps the photo by one line height" is a principle. "Use cream and a serif" is a skin. Never copy layout, copy, photos, logo or a paid font.
5. **Never record a reference you did not open.** Never invent a site, a studio or a URL.
6. **At least 3 fresh references per page.** One for composition, one for type or photography, one for the trade or customer situation. Add 1 to 2 real local competitors. Every URL is opened again before the build; sites change or go offline.
7. **Save notes, not only links.** Screenshots go in `docs/references/<slug>-<name>-<date>.jpg` when a browser is available. The written note in the design plan is the working record.
8. **Trade refs are for expectations only.** Competitors show what customers expect; never copy their facts or photos.

### Gallery status (checked 31 December 2026)

| Source | URL | Result on 31 Dec 2026 | Use |
|---|---|---|---|
| Awwwards | https://www.awwwards.com/websites/ | 200 | Site pages and category lists; awards and dates shown on the listing |
| Godly | https://godly.website/ | 200, redirects to https://recent.design/ | Modern portfolio and studio sites |
| One Page Love | https://onepagelove.com/ | 200 (listing pages may rate-limit bulk checks) | One-page local and portfolio sites |
| SiteInspire | https://www.siteinspire.com/ | 429 bot check | Blocked to automated checks; open in a real browser only |
| Land-book | https://land-book.com/ | 403 bot check | Blocked to automated checks; open in a real browser only |
| Behance | https://www.behance.net/ | 403 bot check | Blocked to automated checks; open in a real browser only |

The bank below was opened on 31 December 2026 by live fetch (HTTP 200, title and HTML verified) and read from that HTML and CSS. The architecture shelf in `references/bank2.md` was opened in a browser on 30 December 2026 and re-checked live on 31 December 2026. Where a site is script-rendered and the fetch saw only a page shell, the note says so.

## 2. Shelf 1: beauty and personal care

| Site (URL) | Fit | Layout and section order | Type and colour | Photography | Nav and motion | Principle to take |
|---|---|---|---|---|---|---|
| CRISP Barbershop (https://www.crispmtl.com/) | Barber, Montreal; Awwwards Honorable Mention | Long single page: statement, "7 years of CRISP", price list, what we do, collabs, academy, contact | All-caps display headings; face not in page shell | 34 images | GSAP and Webflow detected; full nav | A price list can be a designed section; collabs and academy give a barber a world beyond cuts. Do not copy the "best" wording |
| Townhouse (https://townhouse.co.uk/) | Nail salons, UK, multi-location | Book now and find a salon routes; services and inspiration | Script-rendered shell; not seen | Not seen in check | Booking-first header | For a multi-location salon, booking and location are the two first-screen routes |
| Nail Garden (https://nailgarden.com/) | Nail salon chain, LA, Austin, Dubai | Hero slogan, artist designs, seven salons, location list | Open Sans; green theme #476650 | 44 images, video | Full nav | Name every location and show real nail art; each location gets its own block |
| Bellacures (https://bellacures.com/) | Nail salon, LA | "The Cleanest Nail Salon in LA", services, locations, the five C's | White ground, sans; bright accent in photos | 11 images, video | Mindbody booking | Lead with one differentiator (cleanliness) and show it in a tidy salon photo. Do not copy "Elevate" wording |
| AKIKO Nails (https://www.akikonailsnyc.com/) | Japanese nail art studio, NYC | Hero illustration and studio statement, accessories, gift cards | Hand-drawn pastel shapes as the first screen | 41 images | AOS and Barba detected | When the craft is visual art, illustration or type can be the hero; the services page prices each set |
| Purely Nails Studio (https://purelynailsnyc.com/) | Nail studio, Brooklyn | Hero name, about, services, gallery, how we work, FAQ, policies, contact | Cormorant Garamond, Jost, Tenor Sans; warm #FFF0E0 | 28 images | Vagaro booking; full nav | FAQ and policies next to services remove doubt; caution: serif-on-cream is a default look, take the content order not the skin |
| Hawkins Barbershop (https://www.hawkinsbarbershop.com/) | Appointment-only barber, Nashville | Name, address, phone, hours as the first content | Raleway and Sanchez; black and white | 2 images | Simple nav | An appointment-only shop can lead with address, phone and hours; let the offer be a plain fact |
| Spoke & Weal (https://spokeandweal.com/) | Multi-city hair salon | "A full service hair salon.", technique, team, services, press, feed, book | Warm dark #1C1815 and white | 15 images, 4 videos | "Book your chair" action | A full-service salon states what it is, then says "book your chair"; press is proof, not decoration |
| Trevor Sorbie (https://trevorsorbie.com/) | Hair salon, London | "Your hair our expertise", services (cut, colour, smoothing, treatments), find your salon, news | Montserrat and Futura Bk | 23 images, video | Book now; services in nav | One promise and one book button on the first screen; services split by real service, not by price card |
| Heritage Barbershop (https://www.heritagebarbershop.com/) | Classic barbershop, Portland | "Southeast Portland's classic barbershop experience", services, the barbers | Raleway; warm traditional field | 20 images | AOS/Barba; booking link | "The barbers" as a section: people are proof; pair with a full services list |
| Park Slope Nails (https://parkslopenails.com/) | Neighbourhood nail salon, Brooklyn | Name, escape line, about, what we offer, virtual tour, pricing table, news | Montserrat | 10 images | Simple nav | A visible pricing table and a real virtual tour answer the two questions a nail customer has |
| House of NAF! (https://www.houseofnaf.com/) | Nail studio and education, UK | Appointment-led; services, artists, education | Manrope and Poppins; page shell mostly script | 12 images | Fresha booking | An appointment-led salon can let booking and education carry the page; keep the action visible |
| Larry King Hair (https://larrykinghair.com/) | Hair salon group, London | Book and find-a-salon routes; services, products | Warm off-white #F8F6F3 | 32 images, video | Booking in header | A salon group leads with book + find a salon, not a long brand story |
| VIOLA Salon (https://violasalonphilly.com/) | Hair salon, Philadelphia | "Beauty begins with belonging", stylist hello, technique, creativity, care, reviews | Cormorant-like serif; deep plum #3D295C | 29 images | Booking route; reviews | A stylist introduction plus real reviews gives a small salon a voice; do not copy the purple-plum field |
| New pages from the 30 Dec sets (https://onepagelove.com/lacquer, /nootsius, /peridot, /elena-voss) | Beauty look references used in set 20 | Recorded in `looks/sonas-beauty/styles.md`; previews in `docs/references/sn-*` | See the style sheet | See the style sheet | See the style sheet | Colour-led or quiet beauty layouts exist; the set reused one look family across five variations, so extract per-section principles, not skins |

## 3. Shelf 2: food and hospitality

| Site (URL) | Fit | Layout and section order | Type and colour | Photography | Nav and motion | Principle to take |
|---|---|---|---|---|---|---|
| Delta Cafes (https://deltacafes.com/en) | Coffee brand and cafes, Portugal; Awwwards Site of the Day Nov 2026 | Brand statement, coffee culture, origin chapters (Portugal, Lote Chavena, Roast, Colombia, Timor) | Trade Gothic; yellow #ffe000 as a full field against dark brown | 150 images, 4 videos | Full nav; scroll chapters | A brand colour can carry the whole page; origin and process become chapters, not an about paragraph |
| Amici (https://restaurant-amici.com/) | Restaurant, France (French) | Hero statement, reservation block, menu content | Script shell; WordPress presets | 38 images | Reservation block prominent | The reservation route sits high and is composed, not a floating button |
| Cafe Binocle (https://www.cafebinocle.com/) | Micro-roaster cafe, Montreal; Awwwards HM 2026 | Single playful statement, artist collaborations, shop, holiday notice | Custom display faces; yellow #ffe26e ground | 5 images; product grid | GSAP and Lottie detected | One characterful ground colour plus a custom display face gives a small shop a memorable identity |
| Bernice Bakery (https://bernicebakery.com/) | Bakery, Montreal | Hero, pickup day and time, delivery options, story, cakes, newsletter | Dark teal #112229 and pink #ffa7ee | 109 images | GSAP and Lenis detected | Put pickup and delivery facts directly under the hero; a two-colour identity can be warm, not pastel-generic |
| Caffe Milani (https://caffemilani.it/) | Coffee roaster, Italy, since 1937 | Brand, heritage, collection, professionals, news | Anybody and Helvetica; warm paper #f2ede9 | 52 images | Full nav | Heritage is proof when it is real: use dates, places and products as chapters |
| Flora Cafe (https://florawellnesscafe.com/) | Wellness cafe, downtown | "More than just your downtown cafe", Flora Fridays, Mat and Matcha, events | Custom mono and grotesque | 54 images | AOS/Barba; booking | Events and seasonal specials give a cafe a reason to return; name the day or the ritual |
| Maison Deuza (https://www.maison-deuza.com/fr/) | Coffee roaster, France | Brand statement, collection, house story, coffee content | Figtree; terracotta #9A4038 | 16 images | Simple nav | One material colour (terracotta) and a product collection read as a coherent house |

## 4. Shelf 3: home services and trades

| Site (URL) | Fit | Layout and section order | Type and colour | Photography | Nav and motion | Principle to take |
|---|---|---|---|---|---|---|
| Howrah Plumbing (https://howrahplumbing.com.au/) | Plumber, Hobart, 24/7 | "Local Hobart Plumbers", problem families, Tasmanian owned, built to last, people, five stars, "need a plumber now" | Dark ground; display face not in shell | 17 images, 2 videos | Phone links; full nav | Name the place and the trade in the first line; answer "need one now" at the end with the number |
| TJF Electric (https://tjfelectric.com/) | Electrician, Connecticut | Licensed electrician, services, promise, difference, reviews, service area, cost guides, FAQ, real work | Sans; clean white | 21 images | Phone; full nav | Cost and how-to guides answer urgent questions; "Trusted" needs proof beside it |
| Thorsen's-Norquist (https://thornorinc.com/) | Plumbing, HVAC, Turlock CA | Long service line, HVAC/plumbing services, area | Instrument Sans | 22 images | Splide carousel, AOS | Naming many services in the H1 is a warning: split services into plain families and lead with the customer's problem |
| Brian Wear Plumbing (https://brianwearplumbing.com/) | Plumber, Columbia MO | "Trusted Plumber in Columbia, MO, Jefferson City, MO and Mid-Missouri", problems, local company, need a plumber today, services, why choose | Sora, Patrick Hand, Heebo | 84 images | Swiper, Lottie, Barba | Name the towns served in plain words near the action; avoid the long why-choose block |
| Trent Electrical (https://trentelectricalservices.co.uk/) | Electrician, Derby | "Trusted electrician in Derby", services, standard, first call to certificate, finish, reviews, local, questions, price action | Dark #1b1b1f and white | 15 images | Phone links; full nav | "From first call to certificate" is a real process that reduces uncertainty; the finish photo proves care |
| Studio Hagen Hall (https://studiohagenhall.com/) | Interiors studio (bank2, opened 30 Dec) | One screen: one full-bleed studio photo, name top-left | Light serif; greige #EEECE3 | One decisive photo | No buttons | A single excellent photo and one line can carry a page |
| Thirdway (https://thirdway.com/) | Design and build (bank2) | Full-bleed street photo with 120px serif bottom-left; chapter bands of staff portraits on cream | Extreme display/body scale contrast | Reportage people at work | Chapters | Real people at work as a chapter; scale contrast carries the rhythm |
| KBM Design & Build (https://kbmproperty.co.uk/) | Construction (bank2) | Dark aerial hero, short promise; white field with two-column framed photo grid by street and scope; thin rules | Muted teal accent | Small framed photos | Grid | Caption the work by place and scope, not by pretty labels |
| TRH New York (https://trhnyc.com/) | Renovation (bank2) | Black field, full-bleed dark interior, 88px light heading bottom-left; staggered framed photos with wide gaps | White type only on black | Dark interiors | Staggered frames | Air between framed photos on a dark field makes a portfolio feel curated |
| Clayworks (https://www.clay-works.com/) | Plaster and materials (bank2) | Full-width plaster wall, full-bleed project chapters titled bottom-left, colour swatch grid as the product section | Neutral field | Material photos | Swatch grid | A material range can be full-width flat swatch bands between photo chapters |
| CMG Finishes (https://www.cmgfinishes.com/) | Plaster craft (bank2) | 230px serif headline over hand-trowelling lime; finish colours as flat full-width bands; 0.5 MB total | Huge serif | One craft photo | Flat bands | Huge headline over craft photo; keep it light |
| After Co. (https://aftercollaborative.com/) | Design and build (bank2) | Warm cream left index and captions, photo right bleeding to the edge; dark chapter bands with a framed photo | Warm cream, no accent | Interior photo | Split; dark band | A split first screen works when the left column is a real index, not filler |
| Vetta Design & Build (https://vettabuild.ca/) | Construction (bank2) | Cream left with 72px headline and text link, interior photo right; dark bands with framed photo and ruled service rows | Cream and dark; 1.2 MB | Interior photo | Ruled rows | Ruled service rows on a dark band scan faster than cards |
| ALBO Design Build (https://alboreno.com/) | Renovation (bank2) | White left with promise and one filled orange call button, kitchen photo right; ruled service rows with tall condensed label column; photo grid | One orange accent on white | Kitchen photo | Tall label column | One filled accent button against a white page; a tall label column organises services |
| Zezula Renovation (https://zezula-renovation.com/) | Renovation (bank2) | Cream field, full-bleed kitchen photo top with serif headline bottom-left; small framed photos per address; black chapter bands; ruled stat row; 0.5 MB | Cream, black bands | Kitchen and address photos | Stat row | A ruled row of real numbers or facts is a better chapter break than a slogan band |
| NG Bespoke (https://ngbespoke.co.uk/) | Bespoke joinery (bank2) | Dark field opening with a filmstrip of framed photos; white field of framed rooms and a six-step ruled list | Black and white alternation | Filmstrip | Numbered ruled list | Filmstrip first screen; numbered ruled list for a real process |
| Woodvalley Projects (https://woodvalleyprojects.ca/) | Builder (bank2) | Full-bleed hero with headline top-left and two buttons; dark green bands for the estimate and what we build; grid of small project photos | Dark green bands | Project grid | Estimate band | A dedicated estimate band before the contact block; two buttons only when both are real actions |
| Licari Construction (https://licariconstruction.com/) | Construction (bank2) | Cream field, black top band holding the mark, one framed photo with a white mat floating in a large cream field, ruled spec rows, black chapter bands | Cream and black, matted photo | One framed interior | Spec rows | A matted photo floating in a big field; ruled rows instead of cards for facts |
| Iceni Interiors (https://www.iceniinteriors.com/) | Fit-out and drywall (bank2) | Deep navy field with 84px serif headline and paired framed photos; white fields with ruled service rows; one ochre accent; 0.9 MB | Navy, white, ochre | Paired photos | Ruled service rows | Paired photos on a dark field; ruled rows that name the trades |
| Solis Estudio (https://solisestudio.com/) | Architecture (bank2) | Dark field, small two-tone wordmark, thin rule, dark chapters of photo bands | One orange type accent on black | Photo bands | Type-only first screen | One type accent colour on dark is enough |
| Beem Interiors (https://www.beeminteriors.co.uk/) | Fit-out (bank2) | White field with 105px uppercase heading, grid of small framed photos with real project descriptions, hairline rules, grey caption type | White and grey | Small framed work photos | Grid | Small framed photo grid with real scope captions, used with restraint |
| Details Agencement (https://details-agencement.com/) | Joinery (bank2) | White field, wordmark centred between two thin vertical rules, mixed-size photo grid with captions and filters | Hairline rules, 72px sans | Mixed-size grid | Filters | Rules as the grid, not decoration; a mixed-size photo grid |
| Haven Constructions (https://havenconstructions.com.au/) | Builder (bank2) | White field, wordmark at 47px in a light grotesque, corner labels, no hero photo; photos lower as a grid | Light grotesque, white | Photo grid lower | Corner labels | A builder can open with type only; corner labels for town and trade |

## 5. Shelf 4: local service

| Site (URL) | Fit | Layout and section order | Type and colour | Photography | Nav and motion | Principle to take |
|---|---|---|---|---|---|---|
| Austin Dental Company (https://www.austindentalco.com/) | Dental, Austin TX | "Accepting new patients", appointment action, free virtual consult, membership, meet the doctors, testimonials | Clean sans | 64 images, 6 videos | Webflow + Lottie; phone links | A new-patient offer and the doctors as proof; caution: heavy page and multiple H1s |
| Bayfront Dental (https://www.bayfrontdental.com/) | Dental, Miami | Hero dentist line, care, book visit, service, commitment, reviews, planning your first visit, FAQ | Deep navy #071a3d | 83 images | Full nav; phone links | "Planning your first visit" answers the new-patient questions next to the booking action |
| Denver Place Dentistry (https://downtowndenverdentist.com/) | Dental, Denver | "Dental office in Denver", smile with style, now open Fridays, professionals, help, reviews, apply now | Navy; Arial fallback (do not copy the font) | 40 images | Swiper/Barba; full nav | Highlight a concrete change (Friday hours) as a real fact, not a slogan |
| Sanborn's Auto Repair (https://sanbornsautorepair.com/) | Independent auto repair, Laconia NH | "Auto repair in Laconia, NH", meet the boys, in memoriam, what drivers say, car care tips, seasonal questions | Alfa Slab One and Libre Franklin | 21 images | Three, Splide, AOS; phone | "Meet the boys" makes a shop human; seasonal advice is useful local content. Caution: keep the tone plain |
| Magic Tune (https://magictune.com.au/) | Mechanic, Eltham, Australia | Hero with rating and book/call, who we are, services, how a visit works, feedback, why choose, FAQ | Clean sans; white | 44 images | Phone bar; bookings | "How a visit works" and FAQ reduce friction; do not copy "Best" or why-choose |
| Alpine Physical Therapy (https://www.alpinephysicaltherapy.com/) | Physio, Bend OR | Appointments box with hours, landscape, belief statement, meet our staff | Lato and Open Sans | 11 images | Phone | Put opening hours inside the appointment box on the first screen |
| Native Poppy (https://www.nativepoppy.com/) | Florist, San Diego | Seasonal menu, wedding flowers, daily flower menu, flower club, gift shop, mission, visit a shop | Script-style headings; warm | 23 images | Shop nav | A "daily flower menu" that changes with the season gives a florist a live page |
| Fleure (https://fleure.uk/) | Florist and cafe, Bradford | "Where blooms meet brews", shop by occasion, popular, consultation, weddings, reviews | Soft colour, friendly type | 26 images | Phone links; shop | A two-in-one business states both offers in the hero; shop by occasion, not by product code |

## 6. Shelf 5: studio sites

| Site (URL) | Fit | Layout and section order | Type and colour | Photography | Nav and motion | Principle to take |
|---|---|---|---|---|---|---|
| Pentagram (https://www.pentagram.com/) | Design consultancy | Discipline and sector navigation, latest project grids | Strong editorial type | 206 images, 29 videos | Swiper/Barba; index nav | Index the work by discipline and sector, so visitors can find their own problem |
| COLLINS (https://wearecollins.com/) | Brand studio | "Rewrite your worth.", programs, case studies, arts and culture | Warm off-white #f8f8f7 | 14 images | Simple nav | One point-of-view statement, then proof; case studies lead |
| Instrument (https://www.instrument.com/) | Design and tech studio | Recent work, client roster, services, recognition, purpose, news | Variable sans and serif roles | 10 images, 426 video sources | GSAP, three.js, Swiper, Lottie, Barba | A client roster is proof; use motion only where it carries the work |
| Studio Dumbar (https://studiodumbar.com/) | Motion and identity studio | Motion-led home; case content loaded by script | Not seen in HTML check | 46 video sources | GSAP and Lenis | Motion is the work, not decoration; our local pages must use the smaller toolkit |
| Build in Amsterdam (https://www.buildinamsterdam.com/) | Digital flagship studio | Single statement, about, video work | Strong statement type | 6 videos | Full-screen video | A strong single statement can carry a hero when the work below is real |
| Koto (https://koto.com/) | Brand studio | "We're Koto", channels, work, studio news | Bold graphic type | 55 images, 14 videos | Locomotive scroll | Studio news keeps a site fresh; identity can be playful and still clear |
| Locomotive (https://locomotive.ca/en) | Digital studio, Montreal | Agency statement, featured work, extras, articles, culture, store, social | Editorial type; black ground | 7 images, 5 videos | Locomotive scroll | A side index and featured work make a long portfolio feel like a publication |
| Bureau Borsche (https://bureauborsche.com/) | Design studio | Image and video portfolio | Not seen in HTML check | 12 images, 12 videos | Full nav | Treat the portfolio as the page; caution: script-rendered shell only in this check |

## 7. Shelf 6: architecture and interiors (bank2)

`references/bank2.md` and `references/bank2.json` hold 29 live sites opened in a browser on 30 December 2026 and re-checked live on 31 December 2026 (`https://lkbny.com/` now redirects to `https://licariconstruction.com/`; `interiorsbydesignuk.com` and `wam.studio` answer 403 to automated requests and are not dead). Read them for quiet editorial layouts, full-bleed photography, type-led fields and ruled rows. They are one shelf, not the whole bank: they are mostly architecture and interiors, which is why Shelves 1 to 5 exist.

## 8. Index by design characteristic

Use this to find a reference for a specific job.

| Characteristic | References |
|---|---|
| One decisive photo / full-bleed photo | Studio Hagen Hall, Thirdway, TRH, Clayworks, CMG, Zezula, Bunsa Studio |
| Split first screen with a shared edge | After Co., Vetta, ALBO, Iceni, Build in Amsterdam, details in Shelf 1 (Purely Nails, VIOLA) |
| Type-led flat field / poster | Solis Estudio, Haven Constructions, Present Future (bank2), Cafe Binocle, AKIKO Nails, Trevor Sorbie, COLLINS |
| Saturated colour field or brand ground | Delta Cafes, Cafe Binocle, Bernice Bakery, Maison Deuza, Iconic Furniture (onepagelove), Solis Estudio |
| Warm paper or natural material ground | Studio Hagen Hall, Caffe Milani, Larry King Hair, Licari, Zezula, Beem Interiors |
| Dark ground with one accent or photo | TRH, Iceni, Solis Estudio, Howrah Plumbing, Trent Electrical, Bernice Bakery |
| Drawing-sheet grid and rules | Details Agencement, Beem Interiors, Licari, Vetta, WT Cabinet Fittings (onepagelove) |
| Editorial serif with big scale contrast | Thirdway, Studio Hagen Hall, Licari, Zezula, CMG, Spoke & Weal, VIOLA Salon |
| Condensed, slab or trade display face | CRISP, Trent Electrical, Sanborn's, ALBO, Details Agencement |
| Ruled service menu or label column | ALBO, Vetta, Iceni, Licari, Construction Papers (onepagelove), CRISP price list |
| Portfolio grid, filmstrip or mixed-size tiles | Brumar-like tiles (see bank2), Details Agencement, Beem Interiors, KBM, Woodvalley, NG Bespoke, Pentagram |
| Process / steps that are a real sequence | NG Bespoke, Trent Electrical, Studio Dumbar, Magic Tune |
| Reviews inside the story or one pull quote | Spoke & Weal, VIOLA, Capricci (onepagelove), Zezula |
| Menu, pickup and opening facts high | Bernice Bakery, Nail Garden, Hawkins Barbershop, Alpine Physical Therapy, Cafe Binocle |
| Location or area named plainly | Howrah Plumbing, Brian Wear Plumbing, Bayfront Dental, Nail Garden, Trent Electrical |
| Book or call action always visible | Trevor Sorbie, Spoke & Weal, House of NAF, Hawkins, Townhouse, Magic Tune |
| Motion carried by the work | Studio Dumbar, Instrument, Locomotive, Koto, Delta Cafes (use the lesson, not the weight) |

## 9. Trade starting points

Every row gives a suggested direction, a first reference for composition, a reference for type or photo, and where to pull fresh trade references. Always add 1 to 2 real local competitors.

| Trade | Direction to try first | Composition reference | Type or photo reference | Pull fresh from |
|---|---|---|---|---|
| Barber | D experience-led or B portfolio-led | CRISP (price list + world), Hawkins (facts first) | Heritage Barbershop (the barbers), Studio Hagen Hall (one photo) | Awwwards barber, One Page Love barber, local shops |
| Salon, nails, beauty | D experience-led or A editorial | Spoke & Weal (book your chair), Purely Nails (FAQ + prices) | Trevor Sorbie (one promise), Nail Garden (artists and locations) | Awwwards beauty, One Page Love hair, local salons |
| Cafe, bakery, food | D experience-led or A editorial | Bernice Bakery (pickup facts), Cafe Binocle (one ground colour) | Delta Cafes (origin chapters), Flora Cafe (events) | Awwwards coffee/restaurant, One Page Love cafe |
| Renovation, builder | A editorial, B portfolio, F asymmetric | Licari (matted photo on field), Vetta (ruled rows), Zezula (chapter bands) | TRH (dark staggered frames), ALBO (label column) | bank2, Awwwards architecture, local builders |
| Painter, drywall, finishes | C service-led or A editorial | CMG Finishes (huge headline over craft), Construction Papers (two-column split) | Clayworks (swatch bands), Studio Dumbar caution | One Page Love, Awwwards, local painters |
| Plumber, electrician, HVAC | C service-led with E supporting | Trent Electrical (first call to certificate), Howrah (need one now) | TJF Electric (cost guides), Alpine Physical Therapy (hours in booking box) | One Page Love electrician, local trades |
| Flooring, tile | B portfolio-led or F asymmetric | Details Agencement (mixed-size grid), Beem Interiors (small framed grid) | Clayworks (material swatches), Concrete Calculator (tool) | bank2, One Page Love, local flooring shops |
| Landscaping, property maintenance | B portfolio-led or A editorial | KBM (scope captions), Woodvalley (estimate band) | Islandscapes (quiet photo), Rockmaster (colour block) | One Page Love landscaping, local crews |
| Dentist, physio, clinic | C service-led with A supporting | Bayfront Dental (planning your first visit), Alpine (hours in booking box) | Austin Dental (doctors as proof) | Local clinics, Awwwards, SiteInspire in a browser |
| Auto repair | C service-led | Sanborn's (meet the boys), Magic Tune (how a visit works) | Studio Hagen Hall (one strong workshop photo) | Local shops, Awwwards, One Page Love |
| Florist, local retail | A editorial or D experience-led | Fleure (two offers in hero), Native Poppy (daily menu) | Capricci Boutique (facts bar), Finery (warm cards) | One Page Love, Awwwards, local shops |

## 10. Reference note template

Write one block per reference in the design plan.

```markdown
#### Reference <n>: <name>

- URL:
- Opened: <date>, check type <browser at 1440 and 390 / live fetch>, HTTP <status>
- Industry or fit:
- Layout and section order:
- Typography:
- Photography:
- Colour:
- Navigation:
- Motion:
- Principle to adapt on our page: <one sentence, specific enough to check in the build>
- What NOT to take: <logo, photos, copy, paid font, colour scheme>
- Where it shows up: <section of our page>
```
