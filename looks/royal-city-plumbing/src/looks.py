# Looks for J&J Painting and Royal City Plumbing and Gas Works.
# Designs (all unused on mr-pro-plus and AM Building):
#   look 1  AXON (axon.md): dark index, brand top-left, counter top-right, card list left, text column with labelled blocks.
#   look 2  Facet Glass (facet-glass-hero.md): dark page, inset block: nav slab above a big panel, content printed on the panel.
#   look 3  Bookshop / Folio (folio-books-hero.md): black page, giant serif wordmark, a rising row of tiles, nav top, link row.
#   look 4  Honey Bee (honey-bee.md): soft crafted page, fixed-style nav, hero, numbered sections 01/02/03 with big media.
#   look 5  Laptop Dive (laptop-portfolio.md): off-white page, centred giant wordmark, a framed scene, a bar pinned under it.
# No scripts, no video, no 3D. Flat HTML and CSS only.

DATA = {
    "jj-painting": dict(
        name="J&amp;J Painting", name_txt="J&J Painting", full="J&amp;J Painting", trade="Painter", city="Waterloo, Ontario",
        phone="(226) 600-6462", tel="tel:+12266006462", rate="5.0", cnt="45",
        addr="52 Margaret Ave S, Waterloo, ON N2J 2C9",
        hours=[("Monday to Saturday", "9 a.m. to 5 p.m."), ("Sunday", "Closed")],
        hnote="Hours might differ on New Year&#39;s Eve and New Year&#39;s Day.",
        quote="What a phenomenal job J&amp;J painting did. The attention to detail was above and beyond. I will let the photos speak for themselves. Thank you so much Janice, John, Nathan and Glen. It was a pleasure doing business with you.",
        by="Sandi Davis, Google review",
        svcs=[("Interior painting", "Walls, ceilings and trim, in one colour or a full scheme."),
              ("Kitchen cabinet painting", "Cabinet doors and drawers repainted in the colour you choose."),
              ("Ceiling painting", "Flat ceilings painted, right up to the edges around each light."),
              ("Exterior painting", "Porch railings, siding and doors."),
              ("Accent walls", "One wall in a stronger colour to set off a room."),
              ("Garage door painting", "Garage doors repainted to match the house.")],
        title="J&amp;J Painting | Painter in Waterloo, Ontario",
        eyebrow="Painter, Waterloo, Ontario",
        h1a="Walls, ceilings, kitchen cabinets.", h1b="Rooms in a new colour.", h1c="J&amp;J Painting", h1d="Walls, cabinets and ceilings.",
        sub1="Interior and exterior painting for homes in Waterloo and the towns around it.",
        sub2="Interior painting, kitchen cabinet refinishing and exterior work for homes in Waterloo.",
        sub3="Interior and exterior painting, Waterloo, Ontario.",
        sub5="Interior and exterior painting in Waterloo, Ontario.",
    ),
    "royal-city-plumbing": dict(
        name="Royal City Plumbing and Gas Works", name_txt="Royal City Plumbing and Gas Works", full="Royal City Plumbing and Gas Works", trade="Plumber", city="Guelph, Ontario",
        phone="(519) 835-4721", tel="tel:+15198354721", rate="5.0", cnt="37",
        addr="4 Raspberry Ln, Guelph, ON N1E 7H6",
        hours=[("Monday to Friday", "8 a.m. to 4 p.m."), ("Saturday and Sunday", "Closed")],
        hnote="Hours might differ on New Year&#39;s Eve and New Year&#39;s Day.",
        quote="I would give Shaun six stars, if I could. He was knowledgeable, and did a thorough job, including cleaning up where he was working. He also resolved a problem I&#39;ve had other plumbers try to fix.",
        by="Dawn N, Google review",
        svcs=[("Plumbing", "Repairs, replacements and new installations."),
              ("Gas work", "Gas work taken on for the same job as the plumbing."),
              ("Sinks, toilets and vanities", "New sinks, cabinets and toilets fitted and connected."),
              ("Powder rooms and fixture moves", "A sink and toilet moved to a new spot, such as a new powder room."),
              ("Stubborn problems", "Problems that other plumbers have looked at, tracked down and fixed."),
              ("Clean-up", "The work area cleaned up when the job is done.")],
        title="Royal City Plumbing and Gas Works | Plumber in Guelph, Ontario",
        eyebrow="Plumber, Guelph, Ontario",
        h1a="Plumbing and gas work, from one plumber.", h1b="Plumbing and gas, one plumber.", h1c="Royal City Plumbing", h1d="Plumbing and gas work.",
        sub1="Repairs, new fixtures and gas work for homes in Guelph and around it.",
        sub2="Repairs, new fixtures and gas work in Guelph, Kitchener and the towns around them.",
        sub3="Plumbing and gas works, Guelph, Ontario.",
        sub5="Plumbing and gas works in Guelph, Ontario.",
    ),
}

IMG = {
    "jj-painting": dict(
        l1=[("j1-blue.jpg", 760, 570, "A blue accent wall above a wooden stair railing and white trim."), ("j1-pass.jpg", 540, 540, "A kitchen pass-through with bar stools and painted cabinets.")],
        l2=("j2-room.jpg", 1600, 900, "A bedroom with a teal painted wall, white trim and a dark bed."),
        l3=("j3-mural.jpg", 720, 900, "A painted mountain mural across a bedroom wall, ladder beside it."),
        l4=("j4-kitchen.jpg", 1400, 1050, "A kitchen with white painted cabinets, dark granite counters and a tiled floor."),
        l5=None,
    ),
    "royal-city-plumbing": dict(
        l1=[("r1-work.jpg", 760, 570, "A plumber working on pipework inside a vanity cabinet."), ("r1-van.jpg", 720, 540, "The Royal City Plumbing and Gas Works van parked on a street.")],
        l2=("r2-van.jpg", 1400, 788, "The Royal City Plumbing and Gas Works van, with a ladder on the roof rack."),
        l3=None, l4=None, l5=None,
    ),
}


def base_css(fonts, extra):
    faces = "".join('@font-face{font-family:"%s";src:url("assets/fonts/%s.woff2") format("woff2");font-weight:%s;font-style:normal;font-display:swap}\n' % f for f in fonts)
    return faces + """*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;background:var(--bg)}
body{margin:0;font-family:var(--f);color:var(--ink);background:var(--bg);font-size:17px;line-height:1.55;-webkit-font-smoothing:antialiased}
img{display:block;max-width:100%;height:auto}
a{color:inherit;text-decoration:none}
:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
h1,h2,h3,p,figure,blockquote,ul,dl,dt,dd{margin:0;padding:0}
ul{list-style:none}
.w{width:min(100% - 2*var(--pad),1240px);margin-inline:auto}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 22px;border-radius:0;background:var(--btn);color:var(--btnink);font-family:var(--f);font-weight:700;font-size:17px;white-space:nowrap;flex:none}
.btn:hover{filter:brightness(1.15)}
.brand,.p,.big{display:inline-flex;align-items:center;min-height:48px}
.lbl{font-family:var(--mono,var(--f));font-size:16px;letter-spacing:.08em;text-transform:uppercase}
.tel{white-space:nowrap}
.rate b{font-weight:700}
footer{border-top:1px solid var(--line)}
footer .w{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;padding:22px 0 30px;font-size:16px;color:var(--soft)}
""" + extra


def hours_ul(T, dt="dt"):
    return "".join("<dt>%s</dt><dd>%s</dd>" % h for h in T["hours"])


# ------------------------------------------------------------------ Look 1: AXON shape
def look1(slug):
    T = DATA[slug]; P = IMG[slug]["l1"]
    fonts = [("Archivo", "archivo-400", "400"), ("Archivo", "archivo-500", "500"), ("Archivo", "archivo-700", "700"), ("IBM Plex Mono", "ibm-plex-mono-400", "400"), ("IBM Plex Mono", "ibm-plex-mono-500", "500")]
    css = base_css(fonts, """:root{--f:"Archivo",sans-serif;--mono:"IBM Plex Mono",monospace;--bg:#0A0A0A;--ink:#F1F0EA;--soft:#9C9B94;--line:#2A2A27;--btn:#F1F0EA;--btnink:#0A0A0A;--pad:clamp(20px,3vw,44px);--acc:#CBEA5A}
.ax{min-height:100vh;display:flex;flex-direction:column;gap:clamp(20px,3vw,40px);padding:20px 0 28px}
.ax-top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}
.ax-top .brand{gap:14px}
.mark{width:44px;height:44px;border-radius:50%;border:1.5px solid var(--line);display:grid;place-items:center;flex:none}
.mark span{width:16px;height:16px;background:var(--ink);border-radius:50%;box-shadow:0 0 0 4px var(--bg),0 0 0 5.5px var(--acc)}
.bn{font-weight:500;font-size:19px;letter-spacing:-.01em;line-height:1.15;display:block}
.bs{font-family:var(--mono);font-size:16px;color:var(--soft);display:block}
.counter{display:flex;align-items:center;gap:12px;text-align:right}
.counter .ring{width:62px;height:62px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;font-size:17px;font-weight:700;flex:none}
.counter small{font-size:16px;color:var(--soft);line-height:1.25;display:block;max-width:7.5em}
.ax-main{flex:1;display:grid;grid-template-columns:340px 1fr;gap:clamp(24px,5vw,88px);align-items:start}
.cards{display:grid;gap:18px}
.cards li{border-top:1px solid var(--line);padding-top:14px}
.cards img{width:100%;border-radius:2px}
.cards .cap{display:flex;justify-content:space-between;gap:12px;margin-top:9px;font-size:16px;color:var(--soft)}
.cards .cap b{color:var(--ink);font-weight:500}
.text{display:grid;gap:26px;justify-items:start}
.eyebrow{font-family:var(--mono);font-size:16px;letter-spacing:.14em;text-transform:uppercase;color:var(--acc)}
h1{font-weight:500;font-size:clamp(40px,5.6vw,88px);line-height:.98;letter-spacing:-.04em;text-wrap:balance;max-width:14em}
.lede{font-size:19px;color:#C9C8C1;max-width:30em}
.act{display:flex;flex-wrap:wrap;align-items:center;gap:12px 22px}
.act .p{font-weight:500;font-size:20px}
.blocks{display:grid;grid-template-columns:1fr 1fr;gap:22px 40px;width:100%;border-top:1px solid var(--line);padding-top:22px}
.blk h2{font-family:var(--mono);font-weight:500;font-size:16px;letter-spacing:.22em;text-transform:uppercase;color:var(--acc);margin-bottom:8px}
.blk p,.blk dd,.blk dt{font-size:17px;color:#C9C8C1}
.blk dl{display:grid;grid-template-columns:auto 1fr;gap:4px 18px}
.blk dt{color:var(--soft)}
.blk .hnote{margin-top:8px;font-size:16px;color:var(--soft)}
.blk .wide{grid-column:1/-1}
.q{width:100%;border-top:1px solid var(--line);padding-top:22px}
.q blockquote{font-size:clamp(22px,2.4vw,32px);line-height:1.25;letter-spacing:-.02em;font-weight:400;max-width:26em;text-wrap:pretty}
.q blockquote::before{content:"\\201C"}.q blockquote::after{content:"\\201D"}
.q .by{margin-top:10px;font-family:var(--mono);font-size:16px;color:var(--soft)}
@media (max-width:900px){
.ax-main{display:flex;flex-direction:column;gap:28px}
.text{order:1}.cards{order:2;width:100%}
.cards{grid-template-columns:1fr 1fr;gap:14px}
.blocks{grid-template-columns:1fr}
.counter small{display:none}
h1{font-size:clamp(38px,10.6vw,56px)}
.bn{font-size:17px}
}""")
    cards = "".join('<li><img src="assets/img/%s" width="%d" height="%d" alt="%s"%s><p class="cap"><b>%s</b><span>%s</span></p></li>' % (
        p[0], p[1], p[2], p[3], ' fetchpriority="high"' if i == 0 else ' loading="lazy"', c[0], c[1]) for i, (p, c) in enumerate(zip(P, [("Blue accent wall", "Stairwell"), ("Cabinet pass-through", "Kitchen")] if slug == "jj-painting" else [("On the job", "Guelph"), ("Service van", "Guelph")])))
    svc = "".join("<li>%s</li>" % a for a, b in T["svcs"])
    blocks = """<div class="blocks">
<div class="blk"><h2>What we do</h2><ul>%s</ul></div>
<div class="blk"><h2>Hours</h2><dl>%s</dl><p class="hnote">%s</p></div>
<div class="blk wide"><h2>Find us</h2><p>%s<br>%s</p></div>
</div>""" % (svc, hours_ul(T), T["hnote"], T["addr"], T["city"])
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="data:,">
<title>%s</title>
<!-- %s, LOOK 1. MotionSites shape: AXON (axon.md): dark index, brand top-left, counter top-right, card list left, labelled text blocks right. Facts: Google Maps listing, 30 Dec 2026. -->
<style>
%s</style>
</head>
<body>
<div class="ax">
<header class="ax-top w">
<a class="brand" href="#top"><span class="mark"><span></span></span><span><span class="bn">%s</span><span class="bs">%s</span></span></a>
<div class="counter"><p class="rate"><span class="ring"><b>%s</b></span><small>from %s Google reviews</small></p></div>
</header>
<main id="top" class="ax-main w">
<ul class="cards">%s</ul>
<div class="text">
<p class="eyebrow">%s</p>
<h1>%s</h1>
<p class="lede">%s</p>
<div class="act"><a class="btn tel" href="%s">Call %s</a><a class="p tel" href="%s">%s</a></div>
%s
<div class="q"><blockquote>%s</blockquote><p class="by">%s</p></div>
</div>
</main>
</div>
<footer><div class="w"><span>%s &middot; %s</span><span>%s from %s Google reviews</span></div></footer>
</body>
</html>
""" % (T["title"], T["name_txt"].upper(), css, T["name"], T["trade"] + ", " + T["city"], T["rate"], T["cnt"], cards, T["eyebrow"], T["h1a"], T["sub1"], T["tel"], T["phone"], T["tel"], T["phone"], blocks, T["quote"], T["by"], T["full"], T["addr"], T["rate"], T["cnt"])


# ------------------------------------------------------------------ Look 2: Facet Glass shape
def look2(slug):
    T = DATA[slug]; p = IMG[slug]["l2"]
    fonts = [("Figtree", "figtree-400", "400"), ("Figtree", "figtree-600", "600"), ("Archivo", "archivo-500", "500"), ("IBM Plex Mono", "ibm-plex-mono-400", "400")]
    css = base_css(fonts, """:root{--f:"Figtree",sans-serif;--mono:"IBM Plex Mono",monospace;--bg:#060608;--ink:#F3F3F5;--soft:#A3A3AB;--line:#2B2B31;--btn:#F3F3F5;--btnink:#060608;--pad:clamp(12px,1.6vw,20px);--acc:#6FE39A;--head:"Archivo",sans-serif}
.fx{min-height:100vh;display:flex;flex-direction:column;gap:14px;padding:var(--pad) 0}
.slab{display:flex;align-items:center;justify-content:space-between;gap:16px;background:#111114;border-radius:14px;padding:8px clamp(14px,2vw,26px);min-height:68px}
.slab .brand{font-weight:600;font-size:18px;letter-spacing:-.01em;gap:12px}
.sdot{width:14px;height:14px;border-radius:4px;background:var(--acc);flex:none}
.slab-r{display:flex;align-items:center;gap:18px}
.slab-r .p{font-weight:600;font-size:17px}
.slab-r .btn{min-height:48px;border-radius:6px;padding:0 20px}
.panel{position:relative;isolation:isolate;flex:1;display:flex;flex-direction:column;justify-content:flex-end;border-radius:20px;overflow:hidden;background:#101013;min-height:calc(100vh - 140px);padding:clamp(20px,3vw,44px)}
.panel .ph{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover}
.panel .ph-m{display:none}
@media(max-width:760px){.panel .ph-d{display:none}.panel .ph-m{display:block}}
.panel .sc{position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(6,6,8,.58) 0%,rgba(6,6,8,.08) 22%,rgba(6,6,8,.74) 46%,rgba(6,6,8,.95) 72%,rgba(6,6,8,.98) 100%)}
.panel .rate{position:absolute;top:clamp(16px,2.4vw,30px);right:clamp(16px,2.4vw,30px);border:1px solid rgba(255,255,255,.35);border-radius:6px;padding:6px 12px;font-size:16px;background:rgba(6,6,8,.35);backdrop-filter:blur(8px)}
.panel .rate b{color:var(--acc)}
.in{display:grid;gap:14px;justify-items:start;max-width:56em}
.eyebrow{font-family:var(--mono);font-size:16px;letter-spacing:.2em;text-transform:uppercase;color:var(--acc);text-shadow:0 1px 12px rgba(0,0,0,.75)}
h1{font-family:var(--head);font-weight:500;font-size:clamp(38px,5.6vw,92px);line-height:.97;letter-spacing:-.045em;text-wrap:balance}
.sub{font-size:19px;color:#E2E2E7;max-width:32em;text-shadow:0 1px 14px rgba(0,0,0,.6)}
.act{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;margin-top:4px}
.act .btn{border-radius:6px;padding:0 24px}
.act .p{font-weight:600;font-size:19px}
.corners{display:flex;justify-content:space-between;gap:16px;margin-top:clamp(22px,3vw,40px);font-family:var(--mono);font-size:16px;color:rgba(255,255,255,.72)}
.after{background:#0C0C0F}
.sec{padding:clamp(40px,5vw,84px) 0;border-top:1px solid var(--line)}
.sec .w{display:grid;grid-template-columns:1fr 1.7fr;gap:20px clamp(24px,6vw,88px)}
.sec h2{font-family:var(--head);font-weight:500;font-size:clamp(30px,3.4vw,50px);line-height:1.02;letter-spacing:-.035em;max-width:12em}
.svc li{display:grid;grid-template-columns:1fr 1.3fr;gap:6px 24px;padding:14px 0 16px;border-top:1px solid var(--line)}
.svc b{font-weight:600;font-size:20px;letter-spacing:-.01em;line-height:1.25}
.svc span{color:var(--soft);font-size:17px}
.quote blockquote{font-family:var(--head);font-weight:500;font-size:clamp(24px,2.8vw,42px);line-height:1.1;letter-spacing:-.03em;max-width:22em;text-wrap:pretty}
.quote blockquote::before{content:"\\201C"}.quote blockquote::after{content:"\\201D"}
.by{margin-top:14px;font-family:var(--mono);font-size:16px;color:var(--soft)}
.visit .ad2{font-weight:600;font-size:21px;line-height:1.3;margin-bottom:14px}
.hours{display:grid;grid-template-columns:auto 1fr;gap:6px 24px;max-width:26em}
.hours dt{color:var(--soft)}.hours dd{font-weight:600}
.hnote{margin-top:10px;font-size:16px;color:var(--soft);max-width:28em}
.side{display:grid;gap:12px;justify-items:start;align-content:start;background:#111114;border-radius:14px;padding:clamp(20px,2.6vw,32px)}
.side .big{font-family:var(--head);font-weight:500;font-size:clamp(28px,3.2vw,44px);letter-spacing:-.035em;line-height:1.05}
.side p{font-size:16px;color:var(--soft)}
.side .btn{border-radius:6px}
@media (max-width:820px){
.slab-r .p{display:none}
.slab .brand{font-size:16px}
.panel{min-height:min(86vh,680px);border-radius:16px}
h1{font-size:clamp(36px,10.4vw,54px)}
.corners{flex-direction:column;gap:2px}
.sec .w{grid-template-columns:1fr}
.svc li{grid-template-columns:1fr;gap:2px}
}""")
    ph = '<img class="ph" src="assets/img/%s" width="%d" height="%d" alt="%s" fetchpriority="high"><div class="sc"></div>' % p if p else ""
    if slug == "royal-city-plumbing" and p:
        ph = '<img class="ph ph-d" src="assets/img/%s" width="%d" height="%d" alt="%s" fetchpriority="high"><img class="ph ph-m" src="assets/img/r2-van-m.jpg" width="759" height="1210" alt="The Royal City Plumbing and Gas Works van, with the full company name on the side." fetchpriority="high"><div class="sc"></div>' % p
    svc = "".join("<li><b>%s</b><span>%s</span></li>" % s for s in T["svcs"])
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="data:,">
<title>%s</title>
<!-- %s, LOOK 2. MotionSites shape: Facet Glass (facet-glass-hero.md): dark page, inset block made of a nav slab above a big panel, content printed on the panel, labels in the corners. Facts: Google Maps listing, 30 Dec 2026. -->
<style>
%s</style>
</head>
<body>
<div class="fx" id="top">
<header class="slab w">
<a class="brand" href="#top"><span class="sdot"></span>%s</a>
<div class="slab-r"><a class="p tel" href="%s">%s</a><a class="btn tel" href="%s">Call now</a></div>
</header>
<section class="panel w">
%s
<p class="rate"><b>%s</b> from %s Google reviews</p>
<div class="in">
<p class="eyebrow">%s</p>
<h1>%s</h1>
<p class="sub">%s</p>
<div class="act"><a class="btn tel" href="%s">Call %s</a><a class="p tel" href="%s">%s</a></div>
</div>
<div class="corners"><span>%s</span><span>%s</span></div>
</section>
</div>
<main class="after">
<section class="sec"><div class="w"><h2>What we do</h2><ul class="svc">%s</ul></div></section>
<section class="sec quote"><div class="w"><h2>In their words</h2><div><blockquote>%s</blockquote><p class="by">%s</p></div></div></section>
<section class="sec visit"><div class="w">
<div><h2>Get in touch</h2><p class="ad2">%s</p><dl class="hours">%s</dl><p class="hnote">%s</p></div>
<div class="side"><p class="lbl">Phone</p><a class="big tel" href="%s">%s</a><p>%s<br>%s</p><p>%s</p><a class="btn tel" href="%s">Call %s</a></div>
</div></section>
</main>
<footer><div class="w"><span>%s &middot; %s</span><span>%s from %s Google reviews</span></div></footer>
</body>
</html>
""" % (T["title"], T["name_txt"].upper(), css, T["name"], T["tel"], T["phone"], T["tel"], ph, T["rate"], T["cnt"], T["eyebrow"], T["h1b"], T["sub2"], T["tel"], T["phone"], T["tel"], T["phone"], T["full"], T["addr"], svc, T["quote"], T["by"], T["addr"], hours_ul(T), T["hnote"], T["tel"], T["phone"], T["rate"] + " from " + T["cnt"] + " Google reviews", T["city"], T["hnote"], T["tel"], T["phone"], T["full"], T["addr"], T["rate"], T["cnt"])


# ------------------------------------------------------------------ Look 3: Bookshop / Folio shape
def look3(slug):
    T = DATA[slug]; p = IMG[slug]["l3"]
    fonts = [("Bodoni Moda", "bodoni-moda-600", "600"), ("Bodoni Moda", "bodoni-moda-700", "700"), ("Libre Franklin", "libre-franklin-400", "400"), ("Libre Franklin", "libre-franklin-600", "600")]
    css = base_css(fonts, """:root{--f:"Libre Franklin",sans-serif;--bg:#0A0A09;--ink:#F3EFE4;--soft:#A39E90;--line:#272621;--btn:#D9A441;--btnink:#0A0A09;--pad:clamp(20px,4vw,56px);--serif:"Bodoni Moda",serif;--acc:#D9A441}
.fnav{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:72px;border-bottom:1px solid var(--line)}
.fnav .brand{font-weight:600;font-size:17px;letter-spacing:.02em;text-transform:uppercase}
.fnav .r{display:flex;align-items:center;gap:16px}
.fnav .r .p{font-weight:600;font-size:17px}
.fnav .r .btn{min-height:48px;padding:0 18px}
.hero{padding:clamp(24px,4vw,56px) 0 0;display:grid;gap:14px;justify-items:center;text-align:center}
h1.wordmark{font-family:var(--serif);font-weight:600;font-size:clamp(54px,15.4vw,196px);line-height:.86;letter-spacing:-.02em}
h1.wordmark span{display:block}
.line{font-size:19px;color:#CFC9BA;max-width:30em}
.hrow{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px 20px;margin-top:4px}
.hrow .rate{font-size:18px}
.hrow .rate b{font-family:var(--serif);font-weight:700;font-size:26px;line-height:1;margin-right:4px;vertical-align:-2px;color:var(--acc)}
.hrow .btn{min-height:54px;padding:0 26px}
.tiles{padding:clamp(30px,4.4vw,64px) 0 clamp(30px,4vw,56px)}
.tiles .w{display:flex;justify-content:center;align-items:flex-end}
.tile{background:#141412;border:1px solid var(--line);display:grid;align-content:end;gap:6px;padding:clamp(14px,1.8vw,24px);min-height:clamp(180px,26vw,360px)}
.tile.ph{padding:0;border:0;background:none;overflow:hidden;width:min(100%,400px)}
.tile.ph img{width:100%;height:100%;object-fit:cover;aspect-ratio:4/4.6}
.tile .k{font-family:var(--serif);font-weight:600;font-size:clamp(44px,5.4vw,84px);line-height:.9;letter-spacing:-.02em;color:var(--acc)}
.tile .t{font-family:var(--serif);font-weight:600;font-size:clamp(26px,3vw,44px);line-height:1.02;letter-spacing:-.01em}
.tile .s{font-size:16px;color:var(--soft)}
.tiles .w .tile:nth-child(1){margin-bottom:0}
.tiles .w .tile:nth-child(2){margin-bottom:clamp(12px,2vw,28px)}
.tiles .cap{display:flex;justify-content:space-between;gap:12px;padding:8px 2px 0;font-size:16px;color:var(--soft)}
.tiles .w figure.tile{display:grid;align-content:stretch;min-height:0}
.links{border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:18px 0}
.links ul{display:flex;flex-wrap:wrap;gap:8px 28px;font-family:var(--serif);font-weight:600;font-size:clamp(20px,2.2vw,30px);letter-spacing:-.01em}
.links li{white-space:nowrap}
.q{padding:clamp(44px,5.6vw,96px) 0;text-align:center}
.q blockquote{font-family:var(--serif);font-weight:600;font-size:clamp(24px,3vw,46px);line-height:1.16;letter-spacing:-.01em;max-width:24em;margin-inline:auto;text-wrap:pretty}
.q blockquote::before{content:"\\201C"}.q blockquote::after{content:"\\201D"}
.q .by{margin-top:16px;font-size:16px;color:var(--soft)}
.visit{padding:0 0 clamp(44px,5.6vw,92px)}
.visit .w{display:grid;grid-template-columns:1fr 1fr;gap:24px clamp(24px,6vw,88px);border-top:1px solid var(--line);padding-top:clamp(26px,3vw,44px)}
.visit h2{font-family:var(--serif);font-weight:600;font-size:clamp(34px,4.4vw,68px);line-height:.94;letter-spacing:-.01em;margin-bottom:14px}
.ad2{font-weight:600;font-size:20px;line-height:1.3;margin-bottom:14px}
.hours{display:grid;grid-template-columns:auto 1fr;gap:6px 24px;max-width:26em}
.hours dt{color:var(--soft)}.hours dd{font-weight:600}
.hnote{margin-top:10px;font-size:16px;color:var(--soft);max-width:28em}
.side{display:grid;gap:12px;justify-items:start;align-content:start}
.side .big{font-family:var(--serif);font-weight:600;font-size:clamp(34px,4vw,58px);line-height:1;letter-spacing:-.01em}
.side p{font-size:16px;color:var(--soft)}
@media (max-width:820px){
.fnav .r .p{display:none}
.tiles .w{grid-template-columns:1fr;gap:12px}
.tiles .w .tile:nth-child(1),.tiles .w .tile:nth-child(2){margin-bottom:0}
.tile{min-height:0;padding:20px}
.tile.ph img{aspect-ratio:16/10}
.visit .w{grid-template-columns:1fr}
.links ul{gap:6px 18px}
}""")
    if p:
        t1 = '<figure class="tile ph"><img src="assets/img/%s" width="%d" height="%d" alt="%s" fetchpriority="high"></figure>' % (p[0], p[1], p[2], p[3])
    else:
        t1 = '<div class="tile"><span class="k">5.0</span><span class="t">from %s Google reviews</span></div>' % T["cnt"]
    t2 = ""
    t3 = ""
    links = "".join("<li>%s</li>" % a for a, b in T["svcs"])
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="data:,">
<title>%s</title>
<!-- %s, LOOK 3. MotionSites shape: Bookshop (folio-books-hero.md): black page, giant serif wordmark, a rising row of three tiles, nav on top, a row of serif links. Facts: Google Maps listing, 30 Dec 2026. -->
<style>
%s</style>
</head>
<body id="top">
<header class="fnav w">
<a class="brand" href="#top">%s</a>
<div class="r"><a class="p tel" href="%s">%s</a><a class="btn tel" href="%s">Call now</a></div>
</header>
<main>
<section class="hero w">
<h1 class="wordmark">%s</h1>
<p class="line">%s</p>
<div class="hrow"><p class="rate"><b>%s</b> from %s Google reviews</p><a class="btn tel" href="%s">Call %s</a><a class="p tel" href="%s">%s</a></div>
</section>
<section class="tiles"><div class="w">%s%s%s</div></section>
<nav class="links" aria-label="Services"><div class="w"><ul>%s</ul></div></nav>
<section class="q"><div class="w"><blockquote>%s</blockquote><p class="by">%s</p></div></section>
<section class="visit"><div class="w">
<div><h2>Find us</h2><p class="ad2">%s</p><dl class="hours">%s</dl><p class="hnote">%s</p></div>
<div class="side"><p class="lbl">Phone</p><a class="big tel" href="%s">%s</a><p>%s<br>%s</p><p>%s</p><a class="btn tel" href="%s">Call %s</a></div>
</div></section>
</main>
<footer><div class="w"><span>%s &middot; %s</span><span>%s from %s Google reviews</span></div></footer>
</body>
</html>
""" % (T["title"], T["name_txt"].upper(), css, T["name"], T["tel"], T["phone"], T["tel"], (T["h1c"] if slug == "jj-painting" else T["h1c"].replace(" ", "<br>", 1)), T["sub3"], T["rate"], T["cnt"], T["tel"], T["phone"], T["tel"], T["phone"], t1, t2, t3, links, T["quote"], T["by"], T["addr"], hours_ul(T), T["hnote"], T["tel"], T["phone"], T["rate"] + " from " + T["cnt"] + " Google reviews", T["city"], T["hnote"], T["tel"], T["phone"], T["full"], T["addr"], T["rate"], T["cnt"])


# ------------------------------------------------------------------ Look 4: Honey Bee shape
def look4(slug):
    T = DATA[slug]; p = IMG[slug]["l4"]
    fonts = [("Bricolage Grotesque", "bricolage-grotesque-700", "700"), ("Bricolage Grotesque", "bricolage-grotesque-800", "800"), ("Work Sans", "work-sans-400", "400"), ("Work Sans", "work-sans-600", "600")]
    css = base_css(fonts, """:root{--f:"Work Sans",sans-serif;--bg:#E7EEE3;--ink:#11241A;--soft:#3C5144;--line:#BDCDB9;--btn:#11241A;--btnink:#F4F8F1;--pad:clamp(20px,4vw,56px);--head:"Bricolage Grotesque",sans-serif;--acc:#2E6B49;--card:#F5F9F2}
.hb{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:76px}
.hb .brand{gap:12px;font-family:var(--head);font-weight:700;font-size:20px;letter-spacing:-.01em}
.logo{width:44px;height:44px;border-radius:50%;background:var(--acc);color:#F4F8F1;display:grid;place-items:center;font-family:var(--head);font-weight:800;font-size:16px;flex:none}
.hb .r{display:flex;align-items:center;gap:16px}
.hb .r .p{font-weight:600;font-size:17px}
.hb .r .btn{min-height:48px;border-radius:6px;padding:0 18px}
.hero{padding:clamp(18px,3vw,44px) 0 clamp(26px,3.6vw,52px);display:grid;gap:16px;justify-items:start}
.eyebrow{font-family:var(--head);font-weight:700;font-size:16px;letter-spacing:.02em;color:var(--acc);text-transform:uppercase}
h1{font-family:var(--head);font-weight:800;font-size:clamp(40px,7.2vw,108px);line-height:.95;letter-spacing:-.035em;text-wrap:balance;max-width:12em}
.sub{font-size:19px;color:var(--soft);max-width:30em}
.row{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px}
.row .rate{font-size:18px}
.row .rate b{font-family:var(--head);font-weight:800;font-size:26px;line-height:1;margin-right:2px;vertical-align:-2px}
.row .btn{border-radius:6px;min-height:54px;padding:0 26px}
.rows li{display:grid;grid-template-columns:clamp(56px,7vw,96px) 1fr;gap:6px 18px;padding:18px 0 20px;border-top:2px solid var(--ink);align-items:start}
.rows .n{font-family:var(--head);font-weight:700;font-size:clamp(20px,2vw,26px);color:var(--acc);line-height:1.3}
.rows b{display:block;font-family:var(--head);font-weight:700;font-size:clamp(22px,2.4vw,32px);letter-spacing:-.02em;line-height:1.1;margin-bottom:4px}
.rows span.tx{color:var(--soft);font-size:17px;display:block;max-width:34em}
.band{padding:clamp(26px,3.6vw,52px) 0 0}
.band figure{display:grid;gap:10px}
.band img{width:100%;border-radius:22px}
.band figcaption{display:flex;justify-content:space-between;gap:12px;font-size:16px;color:var(--soft)}
.q{padding:clamp(30px,4vw,60px) 0}
.q .card{background:var(--card);border-radius:24px;padding:clamp(24px,3.4vw,52px);display:grid;gap:14px;justify-items:start}
.q blockquote{font-family:var(--head);font-weight:700;font-size:clamp(24px,2.8vw,42px);line-height:1.14;letter-spacing:-.02em;max-width:22em;text-wrap:pretty}
.q blockquote::before{content:"\\201C"}.q blockquote::after{content:"\\201D"}
.q .by{font-size:16px;color:var(--soft)}
.visit{padding:clamp(10px,2vw,24px) 0 clamp(44px,5vw,88px)}
.visit .w{display:grid;grid-template-columns:1.1fr 1fr;gap:26px clamp(24px,6vw,80px);align-items:start}
.visit h2{font-family:var(--head);font-weight:800;font-size:clamp(30px,3.6vw,56px);line-height:.98;letter-spacing:-.03em;margin-bottom:12px}
.ad2{font-weight:600;font-size:20px;line-height:1.3;margin-bottom:14px}
.hours{display:grid;grid-template-columns:auto 1fr;gap:6px 24px;max-width:26em}
.hours dt{color:var(--soft)}.hours dd{font-weight:600}
.hnote{margin-top:10px;font-size:16px;color:var(--soft);max-width:28em}
.side{display:grid;gap:12px;justify-items:start;align-content:start;background:var(--card);border-radius:22px;padding:clamp(20px,2.8vw,36px)}
.side .big{font-family:var(--head);font-weight:800;font-size:clamp(26px,3vw,42px);letter-spacing:-.02em;line-height:1.05}
.side p{font-size:16px;color:var(--soft)}
.side .btn{border-radius:6px}
@media (max-width:820px){
.hb .r .p{display:none}
.hb .brand{font-size:17px}
.visit .w{grid-template-columns:1fr}
h1{font-size:clamp(38px,10.4vw,56px)}
}""")
    rows = "".join('<li><span class="n">%02d</span><div><b>%s</b><span class="tx">%s</span></div></li>' % (i + 1, a, b) for i, (a, b) in enumerate(T["svcs"]))
    band = ""
    if p:
        band = '<div class="band w"><figure><img src="assets/img/%s" width="%d" height="%d" alt="%s" loading="lazy"><figcaption><span>%s</span><span>%s</span></figcaption></figure></div>' % (p[0], p[1], p[2], p[3], ("Kitchen cabinets, painted white", "Waterloo")[0] if slug == "jj-painting" else "", "Waterloo, Ontario" if slug == "jj-painting" else "")
        if slug != "jj-painting":
            band = ""
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="data:,">
<title>%s</title>
<!-- %s, LOOK 4. MotionSites shape: Honey Bee (honey-bee.md): soft crafted ground, round logo mark in the nav, big friendly headline, numbered sections 01 to 06, one big rounded photo, a card for the quote. Facts: Google Maps listing, 30 Dec 2026. -->
<style>
%s</style>
</head>
<body id="top">
<div class="w"><header class="hb">
<a class="brand" href="#top"><span class="logo">%s</span>%s</a>
<div class="r"><a class="p tel" href="%s">%s</a><a class="btn tel" href="%s">Call now</a></div>
</header></div>
<main>
<section class="hero w">
<p class="eyebrow">%s</p>
<h1>%s</h1>
<p class="sub">%s</p>
<div class="row"><p class="rate"><b>%s</b> from %s Google reviews</p><a class="btn tel" href="%s">Call %s</a><a class="p tel" href="%s">%s</a></div>
</section>
<section class="w"><ul class="rows">%s</ul></section>
%s
<section class="q"><div class="w"><div class="card"><blockquote>%s</blockquote><p class="by">%s</p></div></div></section>
<section class="visit"><div class="w">
<div><h2>%s</h2><p class="ad2">%s</p><dl class="hours">%s</dl><p class="hnote">%s</p></div>
<div class="side"><p class="lbl">Phone</p><a class="big tel" href="%s">%s</a><p>%s<br>%s</p><p>%s</p><a class="btn tel" href="%s">Call %s</a></div>
</div></section>
</main>
<footer><div class="w"><span>%s &middot; %s</span><span>%s from %s Google reviews</span></div></footer>
</body>
</html>
""" % (T["title"], T["name_txt"].upper(), css, ("J&amp;J" if slug == "jj-painting" else "RC"), T["name"], T["tel"], T["phone"], T["tel"], T["eyebrow"], T["h1d"], T["sub1"], T["rate"], T["cnt"], T["tel"], T["phone"], T["tel"], T["phone"], rows, band, T["quote"], T["by"], ("Let us look at your rooms" if slug == "jj-painting" else "Call the shop"), T["addr"], hours_ul(T), T["hnote"], T["tel"], T["phone"], T["rate"] + " from " + T["cnt"] + " Google reviews", T["city"], T["hnote"], T["tel"], T["phone"], T["full"], T["addr"], T["rate"], T["cnt"])


# ------------------------------------------------------------------ Look 5: Laptop Dive shape
def look5(slug):
    T = DATA[slug]; p = IMG[slug]["l5"]
    fonts = [("Unbounded", "unbounded-600", "600"), ("Unbounded", "unbounded-700", "700"), ("Libre Franklin", "libre-franklin-400", "400"), ("Libre Franklin", "libre-franklin-600", "600"), ("IBM Plex Mono", "ibm-plex-mono-400", "400")]
    css = base_css(fonts, """:root{--f:"Libre Franklin",sans-serif;--mono:"IBM Plex Mono",monospace;--bg:#F2F1EC;--ink:#131313;--soft:#5B5B56;--line:#D2D1CA;--btn:#131313;--btnink:#F5F4F0;--pad:clamp(20px,4vw,56px);--head:"Unbounded",sans-serif;--acc:#1E5A46}
.lpt{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:64px}
.lpt .brand{font-weight:600;font-size:17px}
.loc{font-family:var(--mono);font-size:16px;color:var(--soft);letter-spacing:.04em}
.hero{display:flex;flex-direction:column;align-items:center;text-align:center;gap:clamp(8px,1.2vw,14px);padding:clamp(4px,1vw,10px) 0 clamp(36px,4.4vw,72px)}
.hero .rate{font-size:17px;color:var(--soft)}
.hero .rate b{font-family:var(--head);font-weight:600;font-size:18px;color:var(--ink);margin-right:4px}
h1.wm{font-family:var(--head);font-weight:700;font-size:clamp(28px,6.2vw,84px);line-height:.96;letter-spacing:-.045em;max-width:14em}
h1.wm span{display:block}
.sub{font-size:19px;color:var(--soft);max-width:28em}
.frame{margin-top:clamp(14px,2vw,24px);width:min(100%,800px);background:#131313;border-radius:20px;padding:10px;box-shadow:0 18px 40px rgba(19,19,19,.16)}
.frame .in{border-radius:12px;overflow:hidden;background:#131313}
.frame img{width:100%;aspect-ratio:16/9;object-fit:cover}
.plate{border-radius:12px;background:var(--acc);color:#F2F1EC;padding:clamp(26px,5vw,64px) clamp(20px,4vw,56px);display:grid;gap:8px;justify-items:center;aspect-ratio:16/7}
.plate .pk{font-family:var(--head);font-weight:700;font-size:clamp(52px,9vw,120px);line-height:.9;letter-spacing:-.04em}
.plate .pt{font-weight:600;font-size:clamp(18px,2.2vw,26px)}
.plate .ps{font-family:var(--mono);font-size:16px;opacity:.85}
.bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 20px;width:min(100%,800px);margin-top:16px;padding:8px 8px 8px 22px;border:1px solid var(--line);border-radius:14px;background:#FBFAF6;text-align:left}
.bar .who{display:flex;align-items:center;gap:12px;font-size:16px;color:var(--soft)}
.bar .mono{font-family:var(--head);font-weight:600;font-size:16px;color:var(--ink)}
.bar .btn{border-radius:8px}
.cases{padding:clamp(30px,4vw,64px) 0 0}
.cases .w{display:grid;grid-template-columns:1fr 1.7fr;gap:20px clamp(24px,6vw,88px);border-top:1px solid var(--line);padding-top:clamp(24px,3vw,44px)}
.cases h2{font-family:var(--head);font-weight:600;font-size:clamp(26px,3vw,44px);line-height:1.05;letter-spacing:-.035em;max-width:10em}
.svc li{display:grid;grid-template-columns:1fr 1.3fr;gap:6px 24px;padding:14px 0 16px;border-top:1px solid var(--line)}
.svc li:first-child{border-top:0;padding-top:0}
.svc b{font-weight:600;font-size:20px;letter-spacing:-.01em;line-height:1.25}
.svc span{color:var(--soft);font-size:17px}
.q{padding:clamp(40px,5vw,84px) 0 0}
.q .w{display:grid;grid-template-columns:1fr 1.7fr;gap:20px clamp(24px,6vw,88px);border-top:1px solid var(--line);padding-top:clamp(24px,3vw,44px)}
.q h2{font-family:var(--head);font-weight:600;font-size:clamp(26px,3vw,44px);line-height:1.05;letter-spacing:-.035em}
.q blockquote{font-weight:600;font-size:clamp(24px,2.8vw,40px);line-height:1.2;letter-spacing:-.02em;max-width:24em;text-wrap:pretty}
.q blockquote::before{content:"\\201C"}.q blockquote::after{content:"\\201D"}
.q .by{margin-top:14px;font-family:var(--mono);font-size:16px;color:var(--soft)}
.visit{padding:clamp(40px,5vw,84px) 0}
.visit .w{display:grid;grid-template-columns:1fr 1.7fr;gap:20px clamp(24px,6vw,88px);border-top:1px solid var(--line);padding-top:clamp(24px,3vw,44px)}
.visit h2{font-family:var(--head);font-weight:600;font-size:clamp(26px,3vw,44px);line-height:1.05;letter-spacing:-.035em}
.visit .col{display:grid;gap:18px;align-content:start;justify-items:start}
.ad2{font-weight:600;font-size:21px;line-height:1.3}
.hours{display:grid;grid-template-columns:auto 1fr;gap:6px 24px;max-width:26em}
.hours dt{color:var(--soft)}.hours dd{font-weight:600}
.hnote{font-size:16px;color:var(--soft);max-width:28em}
.visit .big{font-family:var(--head);font-weight:600;font-size:clamp(26px,3vw,44px);letter-spacing:-.035em;line-height:1.05}
.visit .col p{font-size:16px;color:var(--soft)}
.visit .btn{border-radius:8px}
@media (max-width:820px){
.cases .w,.q .w,.visit .w{grid-template-columns:1fr}
.svc li{grid-template-columns:1fr;gap:2px}
.bar{padding:10px 10px 10px 16px}
.bar .who{width:100%}
.bar .btn{width:100%}
.loc{display:none}
.frame{padding:6px;border-radius:16px}
h1.wm{font-size:clamp(28px,9.6vw,44px)}
}""")
    if p:
        scene = '<div class="in"><img src="assets/img/%s" width="%d" height="%d" alt="%s" fetchpriority="high"></div>' % (p[0], p[1], p[2], p[3])
    else:
        scene = '<div class="plate"><span class="pk">%s</span><span class="pt">%s</span><span class="ps">%s</span></div>' % (T["rate"], T["h1d"], T["city"])
    svc = "".join("<li><b>%s</b><span>%s</span></li>" % s for s in T["svcs"])
    wm = "Royal City<span>Plumbing</span>" if slug == "royal-city-plumbing" else T["h1c"]
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="data:,">
<title>%s</title>
<!-- %s, LOOK 5. MotionSites shape: Laptop Dive (laptop-portfolio.md): off-white page, centred giant wordmark, a framed dark scene, a slim bar pinned under it, then the case sections. Facts: Google Maps listing, 30 Dec 2026. -->
<style>
%s</style>
</head>
<body id="top">
<div class="w"><header class="lpt"><a class="brand" href="#top">%s</a><span class="loc">%s</span></header></div>
<main>
<section class="hero w">
<p class="rate"><b>%s</b> from %s Google reviews</p>
<h1 class="wm">%s</h1>
<p class="sub">%s</p>
<div class="frame">%s</div>
<div class="bar"><span class="who">%s &middot; %s</span><a class="btn tel" href="%s">Call %s</a></div>
</section>
<section class="cases"><div class="w"><h2>What we do</h2><ul class="svc">%s</ul></div></section>
<section class="q"><div class="w"><h2>In their words</h2><div><blockquote>%s</blockquote><p class="by">%s</p></div></div></section>
<section class="visit"><div class="w"><h2>Find us</h2>
<div class="col"><p class="ad2">%s</p><dl class="hours">%s</dl><p class="hnote">%s</p><a class="big tel" href="%s">%s</a><a class="btn tel" href="%s">Call %s</a><p>%s<br>%s</p></div>
</div></section>
</main>
<footer><div class="w"><span>%s &middot; %s</span><span>%s from %s Google reviews</span></div></footer>
</body>
</html>
""" % (T["title"], T["name_txt"].upper(), css, T["name"], T["city"], T["rate"], T["cnt"], wm, T["sub5"], scene, T["rate"] + " from " + T["cnt"] + " Google reviews", T["city"], T["tel"], T["phone"], svc, T["quote"], T["by"], T["addr"], hours_ul(T), T["hnote"], T["tel"], T["phone"], T["tel"], T["phone"], T["addr"], T["city"], T["full"], T["addr"], T["rate"], T["cnt"])
