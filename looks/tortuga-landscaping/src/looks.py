# Tortuga Landscaping looks. Designs:
#   look 1  AXON (axon.md)              dark index, card list left, labelled blocks right.
#   look 2  Bookshop / Folio (folio-books-hero.md)   black page, giant serif wordmark, rising row of tiles.
#   look 3  Moss Island (moss-island.md) dark green cinematic hero (type and cut-grass stripes, no photo), story layers, solution cards.
#   look 4  Reference: Islandscapes (onepagelove.com/islandscapes): quiet full-bleed photo hero, spaced caps wordmark, thin rule, text low over the calm image. See docs/references-index.md.
#   look 5  Reference: Big Lawn Shark (onepagelove.com/big-lawn-shark): bold colour blocks, poster caps, fun and loud. See docs/references-index.md.
# Flat HTML and CSS only. No scripts, no video, no 3D.

DATA = {
    "tortuga-landscaping": dict(
        name="Tortuga Landscaping", name_txt="Tortuga Landscaping", full="Tortuga Landscaping", trade="Landscaper", city="Guelph, Ontario",
        phone="(519) 731-4118", tel="tel:+15197314118", rate="5.0", cnt="23",
        addr="Woodlawn Rd E, Guelph, ON N1E 0K4",
        hours=[("Every day", "Open 24 hours")],
        hnote="Hours might differ on New Year&#39;s Eve and New Year&#39;s Day.",
        quote="Service was reliable, don&#39;t need to even contact them to come and clean after snowfall, they always come to clean. Very professional and highly recommend these guys. 10/10 service",
        by="Luca Pandolfi, Google review",
        svcs=[("Snow removal", "Driveways cleared after a snowfall, without a call."),
              ("Snow plowing", "A plow truck with a blade for driveways and lots."),
              ("Lawn mowing", "Grass cut with a ride-on mower, kept even around trees."),
              ("Striped lawns", "Alternating light and dark stripes cut into the grass.")],
        title="Tortuga Landscaping | Landscaper in Guelph, Ontario",
        eyebrow="Landscaper, Guelph, Ontario",
        h1a="Snow, grass, stripes.", h1b="A lawn that shows its stripes.", h1c="Tortuga Landscaping", h1d="Lawn care and snow removal.",
        sub1="Snow removal and lawn care for driveways and yards in Guelph and around it.",
        sub2="Lawn cutting and snow removal in Guelph, Ontario.",
        sub3="Landscaping, lawn care and snow removal, Guelph, Ontario.",
        sub5="Lawn care and snow removal in Guelph, Ontario.",
    ),
}

IMG = {
    "tortuga-landscaping": dict(
        l1=[("t1-mower.jpg", 760, 570, "A ride-on mower cutting a wide lawn beside a row of trees."), ("t5-logo.jpg", 560, 560, "The Tortuga Landscaping logo, white on a green square.")],
        l2=None,
        l3=("t2-lawn.jpg", 720, 900, "A striped front lawn edged by tall trees, under a blue sky."),
        l4=("t4-snow.jpg", 1600, 900, "A red plow truck clearing snow from a driveway at dusk."),
        l5=None,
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
        p[0], p[1], p[2], p[3], ' fetchpriority="high"' if i == 0 else ' loading="lazy"', c[0], c[1]) for i, (p, c) in enumerate(zip(P, [("Ride-on mower", "Guelph"), ("Logo", "Guelph")] if slug == "tortuga-landscaping" else [("On the job", "Guelph"), ("Service van", "Guelph")])))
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


def look2(slug):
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



# ------------------------------------------------------------------ Look 3: Moss Island shape
def look3(slug):
    T = DATA[slug]
    fonts = [("Bricolage Grotesque", "bricolage-grotesque-700", "700"), ("Figtree", "figtree-400", "400"), ("Figtree", "figtree-600", "600"), ("IBM Plex Mono", "ibm-plex-mono-400", "400")]
    css = base_css(fonts, """:root{--f:"Figtree",sans-serif;--mono:"IBM Plex Mono",monospace;--bg:#07130E;--ink:#F2F5EF;--soft:#9DB3A6;--line:#1E352B;--btn:#9BE564;--btnink:#07130E;--pad:clamp(20px,4vw,56px);--head:"Bricolage Grotesque",sans-serif;--acc:#9BE564}
.mi-nav{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:74px}
.mi-nav .brand{font-family:var(--head);font-weight:700;font-size:20px;letter-spacing:-.01em;gap:10px}
.dot{width:12px;height:12px;border-radius:50%;background:var(--acc);flex:none}
.mi-nav .r{display:flex;align-items:center;gap:16px}
.mi-nav .r .p{font-weight:600;font-size:17px}
.mi-nav .r .btn{min-height:48px;padding:0 20px}
.mi-hero{position:relative;isolation:isolate;min-height:min(86vh,780px);display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;border-radius:0 0 28px 28px;background:#0E2A1D repeating-linear-gradient(100deg,rgba(155,229,100,.10) 0 34px,rgba(155,229,100,0) 34px 68px)}
.mi-hero::before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(120% 90% at 85% 8%,rgba(155,229,100,.22) 0%,rgba(14,42,29,0) 55%),linear-gradient(180deg,rgba(7,19,14,.55) 0%,rgba(7,19,14,0) 30%,rgba(7,19,14,.80) 100%)}
.mi-hero .w{padding-top:74px}
.mi-in{display:grid;gap:14px;justify-items:start;padding:0 0 clamp(30px,5vw,64px)}
.lbl{color:var(--acc);letter-spacing:.16em}
h1{font-family:var(--head);font-weight:700;font-size:clamp(40px,6.4vw,100px);line-height:.95;letter-spacing:-.035em;text-wrap:balance;max-width:12em}
.lede{font-size:19px;color:#DCE6DE;max-width:30em}
.row{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px}
.row .rate{font-size:18px}
.row .rate b{color:var(--acc)}
.row .btn{padding:0 26px}
.story{padding:clamp(44px,6vw,96px) 0}
.layers{display:grid;grid-template-columns:repeat(2,1fr);gap:0 clamp(24px,5vw,80px);margin-top:20px}
.layer{border-top:1px solid var(--line);padding:20px 0 26px;display:grid;grid-template-columns:clamp(48px,5vw,72px) 1fr;gap:4px 14px}
.layer .n{font-family:var(--mono);font-size:16px;color:var(--acc);padding-top:6px}
.layer h2{font-family:var(--head);font-weight:700;font-size:clamp(24px,2.6vw,36px);line-height:1.05;letter-spacing:-.025em;margin-bottom:6px}
.layer p{color:var(--soft);font-size:17px;max-width:24em}
.quote{padding:clamp(44px,6vw,100px) 0;border-top:1px solid var(--line);text-align:center}
.quote blockquote{font-family:var(--head);font-weight:700;font-size:clamp(26px,3.2vw,50px);line-height:1.1;letter-spacing:-.03em;max-width:24em;margin-inline:auto;text-wrap:pretty}
.quote blockquote::before{content:"\\201C"}.quote blockquote::after{content:"\\201D"}
.by{margin-top:16px;font-family:var(--mono);font-size:16px;color:var(--soft)}
.visit{padding:clamp(40px,5vw,88px) 0;border-top:1px solid var(--line)}
.visit .w{display:grid;grid-template-columns:1fr 1fr;gap:26px clamp(24px,6vw,88px)}
.visit h2{font-family:var(--head);font-weight:700;font-size:clamp(30px,3.6vw,54px);line-height:.98;letter-spacing:-.03em;margin-bottom:12px}
.ad2{font-weight:600;font-size:20px;line-height:1.3;margin-bottom:14px}
.hours{display:grid;grid-template-columns:auto 1fr;gap:6px 24px;max-width:26em}
.hours dt{color:var(--soft)}.hours dd{font-weight:600}
.hnote{margin-top:10px;font-size:16px;color:var(--soft);max-width:28em}
.side{display:grid;gap:12px;justify-items:start;align-content:start;background:#0C1E17;border-radius:18px;padding:clamp(20px,2.8vw,36px)}
.side .big{font-family:var(--head);font-weight:700;font-size:clamp(26px,3vw,44px);letter-spacing:-.03em;line-height:1.05}
.side p{font-size:16px;color:var(--soft)}
@media (max-width:820px){
.mi-nav .r .p{display:none}
.mi-nav .brand{font-size:17px}
.mi-hero{min-height:min(92vh,720px)}
h1{font-size:clamp(38px,10.6vw,56px)}
.layers{grid-template-columns:1fr}
.visit .w{grid-template-columns:1fr}
}""")
    layers = "".join('<div class="layer"><span class="n">%02d</span><div><h2>%s</h2><p>%s</p></div></div>' % (i + 1, a, b) for i, (a, b) in enumerate(T["svcs"]))
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="data:,">
<title>%s</title>
<!-- %s, LOOK 3. MotionSites shape: Moss Island (moss-island.md): dark green ground with cut-grass stripes, thin nav, big headline low in the frame, numbered story layers, centred quote. No photo: the listing photos repeat. Facts: Google Maps listing, 30 Dec 2026. -->
<style>
%s</style>
</head>
<body id="top">
<div class="w"><header class="mi-nav"><a class="brand" href="#top"><span class="dot"></span>%s</a>
<div class="r"><a class="p tel" href="%s">%s</a><a class="btn tel" href="%s">Call now</a></div></header></div>
<main>
<section class="mi-hero">
<div class="w mi-in">
<p class="lbl">%s</p>
<h1>%s</h1>
<p class="lede">%s</p>
<div class="row"><p class="rate"><b>%s</b> from %s Google reviews</p><a class="btn tel" href="%s">Call %s</a><a class="p tel" href="%s">%s</a></div>
</div>
</section>
<section class="story"><div class="w"><p class="lbl">What we do</p><div class="layers">%s</div></div></section>
<section class="quote"><div class="w"><blockquote>%s</blockquote><p class="by">%s</p></div></section>
<section class="visit"><div class="w">
<div><h2>Book a cut or a plow</h2><p class="ad2">%s</p><dl class="hours">%s</dl><p class="hnote">%s</p></div>
<div class="side"><p class="lbl">Phone</p><a class="big tel" href="%s">%s</a><p>%s<br>%s</p><p>%s</p><a class="btn tel" href="%s">Call %s</a></div>
</div></section>
</main>
<footer><div class="w"><span>%s &middot; %s</span><span>%s from %s Google reviews</span></div></footer>
</body>
</html>
""" % (T["title"], T["name_txt"].upper(), css, T["name"], T["tel"], T["phone"], T["tel"], T["eyebrow"], T["h1b"], T["sub2"], T["rate"], T["cnt"], T["tel"], T["phone"], T["tel"], T["phone"], layers, T["quote"], T["by"], T["addr"], hours_ul(T), T["hnote"], T["tel"], T["phone"], T["rate"] + " from " + T["cnt"] + " Google reviews", T["city"], T["hnote"], T["tel"], T["phone"], T["full"], T["addr"], T["rate"], T["cnt"])


# ------------------------------------------------------------------ Look 4: reference Islandscapes (onepagelove.com/islandscapes)
def look4(slug):
    T = DATA[slug]; p = IMG[slug]["l4"]
    fonts = [("Figtree", "figtree-400", "400"), ("Figtree", "figtree-600", "600"), ("Libre Franklin", "libre-franklin-600", "600"), ("IBM Plex Mono", "ibm-plex-mono-400", "400")]
    css = base_css(fonts, """:root{--f:"Figtree",sans-serif;--mono:"IBM Plex Mono",monospace;--bg:#F6F5F0;--ink:#14201B;--soft:#4E5E56;--line:#D2D8D0;--btn:#14201B;--btnink:#F6F5F0;--pad:clamp(20px,4.4vw,64px);--acc:#1F4B3A}
.is-hero{position:relative;isolation:isolate;min-height:min(94vh,860px);display:flex;flex-direction:column;color:#F6F5F0;overflow:hidden}
.is-hero .bg{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;object-position:50% 46%}
.is-hero .sc{position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(10,18,14,.60) 0%,rgba(10,18,14,.10) 30%,rgba(10,18,14,.50) 60%,rgba(10,18,14,.94) 100%)}
.is-top{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:78px;border-bottom:1px solid rgba(246,245,240,.42)}
.is-brand{font-family:"Libre Franklin",sans-serif;font-weight:600;font-size:16px;letter-spacing:.22em;text-transform:uppercase}
.is-top .p{font-weight:600;font-size:17px}
.is-in{margin-top:auto;padding:0 0 clamp(34px,6vw,80px);display:grid;gap:14px;justify-items:start}
.is-lbl{font-family:var(--mono);font-size:16px;letter-spacing:.2em;text-transform:uppercase;color:#DCE6DE}
h1{font-weight:600;font-size:clamp(38px,5.6vw,88px);line-height:1.0;letter-spacing:-.035em;text-wrap:balance;max-width:13em}
.is-sub{font-size:20px;color:#E4EAE3;max-width:28em}
.is-row{display:flex;flex-wrap:wrap;align-items:center;gap:12px 22px;margin-top:4px}
.is-row .rate{font-size:17px}
.is-row .rate b{font-weight:700}
.is-row .btn{background:#F6F5F0;color:#14201B;padding:0 26px}
.is-about{padding:clamp(44px,6vw,96px) 0;display:grid;grid-template-columns:220px 1fr;gap:16px clamp(24px,6vw,80px);align-items:start}
.is-about .is-lbl{color:var(--acc)}
.is-big{font-size:clamp(22px,2.6vw,34px);line-height:1.25;letter-spacing:-.02em;font-weight:400;max-width:26em;text-wrap:pretty}
.is-about .note{margin-top:16px;color:var(--soft);font-size:17px;max-width:34em}
.is-svc{padding:0 0 clamp(40px,5vw,84px)}
.is-svc h2,.is-visit h2{font-size:clamp(28px,3.2vw,48px);font-weight:600;letter-spacing:-.03em;line-height:1.02;margin-bottom:18px}
.is-svc ul{display:grid;grid-template-columns:1fr 1fr;gap:0 clamp(24px,5vw,72px)}
.is-svc li{border-top:1px solid var(--ink);padding:14px 0 18px;display:grid;grid-template-columns:1fr 1.2fr;gap:6px 20px}
.is-svc b{font-weight:600;font-size:20px;letter-spacing:-.01em;line-height:1.25}
.is-svc span{color:var(--soft);font-size:17px}
.is-q{padding:clamp(40px,5vw,88px) 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);text-align:center}
.is-q blockquote{font-size:clamp(24px,3vw,46px);line-height:1.18;letter-spacing:-.025em;font-weight:400;max-width:24em;margin-inline:auto;text-wrap:pretty}
.is-q blockquote::before{content:"\\201C"}.is-q blockquote::after{content:"\\201D"}
.is-q .by{margin-top:16px;font-family:var(--mono);font-size:16px;color:var(--soft)}
.is-visit{padding:clamp(44px,6vw,96px) 0;display:grid;grid-template-columns:1fr 1fr;gap:26px clamp(24px,6vw,88px)}
.ad2{font-weight:600;font-size:20px;line-height:1.3;margin-bottom:14px}
.hours{display:grid;grid-template-columns:auto 1fr;gap:6px 24px;max-width:26em}
.hours dt{color:var(--soft)}.hours dd{font-weight:600}
.hnote{margin-top:10px;font-size:16px;color:var(--soft);max-width:28em}
.side{display:grid;gap:12px;justify-items:start;align-content:start}
.side .big{font-weight:600;font-size:clamp(28px,3.2vw,46px);letter-spacing:-.03em;line-height:1.05}
.side p{font-size:16px;color:var(--soft)}
@media (max-width:820px){
.is-top .p{display:none}
.is-brand{font-size:16px;letter-spacing:.18em}
.is-hero{min-height:min(92vh,720px)}
h1{font-size:clamp(36px,10.4vw,54px)}
.is-about{grid-template-columns:1fr}
.is-svc ul{grid-template-columns:1fr}
.is-svc li{grid-template-columns:1fr;gap:2px}
.is-visit{grid-template-columns:1fr}
}""")
    svc = "".join("<li><b>%s</b><span>%s</span></li>" % s for s in T["svcs"])
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="data:,">
<title>%s</title>
<!-- %s, LOOK 4. Reference: Islandscapes (onepagelove.com/islandscapes), a quiet garden designer one-pager: full-bleed photo, spaced caps wordmark over a thin rule, headline low over the calm image, tiny colour. Facts: Google Maps listing, 30 Dec 2026. -->
<style>
%s</style>
</head>
<body id="top">
<section class="is-hero">
<img class="bg" src="assets/img/%s" width="%d" height="%d" alt="%s" fetchpriority="high"><div class="sc"></div>
<div class="w is-top"><a class="brand is-brand" href="#top">%s</a><a class="p tel" href="%s">%s</a></div>
<div class="w is-in">
<p class="is-lbl">%s</p>
<h1>Snow cleared, without a call.</h1>
<p class="is-sub">%s</p>
<div class="is-row"><p class="rate"><b>%s</b> from %s Google reviews</p><a class="btn tel" href="%s">Call %s</a></div>
</div>
</section>
<main>
<section class="w is-about">
<p class="is-lbl">About</p>
<div><p class="is-big">%s</p><p class="note">%s</p></div>
</section>
<section class="w is-svc"><h2>What we do</h2><ul>%s</ul></section>
<section class="is-q"><div class="w"><blockquote>%s</blockquote><p class="by">%s</p></div></section>
<section class="w is-visit">
<div><h2>Find us</h2><p class="ad2">%s</p><dl class="hours">%s</dl><p class="hnote">%s</p></div>
<div class="side"><p class="lbl">Phone</p><a class="big tel" href="%s">%s</a><p>%s<br>%s</p><p>%s</p><a class="btn tel" href="%s">Call %s</a></div>
</section>
</main>
<footer><div class="w"><span>%s &middot; %s</span><span>%s from %s Google reviews</span></div></footer>
</body>
</html>
""" % (T["title"], T["name_txt"].upper(), css, p[0], p[1], p[2], p[3], T["name_txt"].upper(), T["tel"], T["phone"], T["eyebrow"], T["sub1"], T["rate"], T["cnt"], T["tel"], T["phone"], T["sub3"], "A ride-on mower for the lawn, a plow truck for the snow. The same crew for both.", svc, T["quote"], T["by"], T["addr"], hours_ul(T), T["hnote"], T["tel"], T["phone"], T["rate"] + " from " + T["cnt"] + " Google reviews", T["city"], T["hnote"], T["tel"], T["phone"], T["full"], T["addr"], T["rate"], T["cnt"])


# ------------------------------------------------------------------ Look 5: reference Big Lawn Shark (onepagelove.com/big-lawn-shark)
def look5(slug):
    T = DATA[slug]
    fonts = [("Anton", "anton-400", "400"), ("Archivo", "archivo-400", "400"), ("Archivo", "archivo-700", "700"), ("IBM Plex Mono", "ibm-plex-mono-400", "400")]
    css = base_css(fonts, """:root{--f:"Archivo",sans-serif;--mono:"IBM Plex Mono",monospace;--bg:#FFFFFF;--ink:#0F2318;--soft:#3F5649;--line:#CFE0CC;--btn:#FFD23F;--btnink:#0F2318;--pad:clamp(14px,2vw,24px);--head:"Anton",sans-serif;--g:#1F9D4C;--y:#FFD23F;--card:#F1F6EC}
.sh-top{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:74px;padding:0 clamp(6px,1.4vw,14px)}
.sh-top .brand{gap:10px;font-weight:700;font-size:19px;letter-spacing:-.01em}
.sh-top .r{display:flex;align-items:center;gap:14px}
.sh-top .r .p{font-weight:700;font-size:17px}
.sh-top .r .btn{padding:0 20px}
.sh-hero{display:grid;grid-template-columns:1.2fr 1fr;gap:clamp(10px,1.4vw,18px);padding-top:6px}
.blk{border-radius:26px;padding:clamp(22px,3vw,44px);display:grid;gap:14px;align-content:start;justify-items:start}
.blk.g{background:var(--g);color:#FFFFFF}
.blk.y{background:var(--card);color:var(--ink);border:2px solid var(--ink)}
.sh-lbl{font-family:var(--mono);font-size:16px;letter-spacing:.16em;text-transform:uppercase;color:#EAF7EC}
h1{font-family:var(--head);font-weight:400;font-size:clamp(56px,9vw,150px);line-height:.88;letter-spacing:.005em;text-transform:uppercase}
.sh-sub{font-size:19px;color:#EAF7EC;max-width:24em}
.row{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px;margin-top:6px}
.row .rate{font-size:17px;color:#FFFFFF}
.row .rate b{font-weight:700}
.row .btn{min-height:54px;padding:0 26px}
h2{font-family:var(--head);font-weight:400;font-size:clamp(44px,5.4vw,92px);line-height:.9;letter-spacing:.005em;text-transform:uppercase}
.sh-sub2{font-size:19px;color:var(--soft);max-width:24em}
.sh-phone{font-family:var(--head);font-size:clamp(28px,3vw,44px);letter-spacing:.01em;color:var(--ink);line-height:1.1;display:inline-flex;align-items:center;min-height:48px}
.sh-svcs{padding:clamp(26px,4vw,56px) 0 0;display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(10px,1.4vw,18px)}
.sh-svcs li{border-radius:22px;padding:20px 20px 22px;display:grid;gap:4px;align-content:start;min-height:170px}
.sh-svcs li:nth-child(1){background:var(--card);border:2px solid var(--ink)}
.sh-svcs li:nth-child(2){background:var(--y)}
.sh-svcs li:nth-child(3){background:var(--card);border:2px solid var(--ink)}
.sh-svcs li:nth-child(4){background:var(--g);color:#FFFFFF}
.sh-svcs b{font-weight:700;font-size:21px;letter-spacing:-.01em;line-height:1.2}
.sh-svcs span{font-size:16px;line-height:1.45}
.sh-q{margin-top:clamp(26px,4vw,56px);background:var(--g);color:#FFFFFF;border-radius:26px;padding:clamp(26px,4vw,56px)}
.sh-q blockquote{font-family:var(--head);font-weight:400;font-size:clamp(30px,4vw,68px);line-height:.98;letter-spacing:.005em;text-transform:uppercase;max-width:20em;text-wrap:pretty}
.sh-q .by{margin-top:16px;font-family:var(--mono);font-size:16px;color:#DDF2E2}
.sh-visit{padding:clamp(28px,4vw,64px) 0 clamp(40px,5vw,80px);display:grid;grid-template-columns:1.1fr 1fr;gap:24px clamp(20px,4vw,64px);align-items:start}
.ad2{font-weight:700;font-size:20px;line-height:1.3;margin-bottom:14px}
.hours{display:grid;grid-template-columns:auto 1fr;gap:6px 22px;max-width:26em}
.hours dt{color:var(--soft)}.hours dd{font-weight:700}
.hnote{margin-top:10px;font-size:16px;color:var(--soft);max-width:28em}
.side{display:grid;gap:12px;justify-items:start;align-content:start;background:var(--card);border-radius:24px;padding:clamp(20px,2.6vw,34px)}
.side .big{font-family:var(--head);font-weight:400;font-size:clamp(30px,3.4vw,52px);letter-spacing:.01em;line-height:1}
.side p{font-size:16px;color:var(--soft)}
@media (max-width:900px){
.sh-hero{grid-template-columns:1fr}
.sh-svcs{grid-template-columns:1fr 1fr}
.sh-top .r .p{display:none}
.sh-top .brand{font-size:17px}
.sh-visit{grid-template-columns:1fr}
h1{font-size:clamp(56px,16vw,92px)}
}
@media (max-width:420px){
.sh-svcs{grid-template-columns:1fr}
}""")
    svc = "".join("<li><b>%s</b><span>%s</span></li>" % s for s in T["svcs"])
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="data:,">
<title>%s</title>
<!-- %s, LOOK 5. Reference: Big Lawn Shark (onepagelove.com/big-lawn-shark), a loud colourful landscaper one-pager: rounded colour blocks side by side, poster caps, one yellow button. Facts: Google Maps listing, 30 Dec 2026. -->
<style>
%s</style>
</head>
<body id="top">
<header class="sh-top"><a class="brand" href="#top">%s</a>
<div class="r"><a class="p tel" href="%s">%s</a><a class="btn tel" href="%s">Call now</a></div></header>
<main>
<section class="sh-hero">
<div class="blk g">
<p class="sh-lbl">%s</p>
<h1>Green<br>stripes.</h1>
<p class="sh-sub">Lawn mowing and striped cuts for yards in Guelph.</p>
<div class="row"><p class="rate"><b>%s</b> from %s Google reviews</p><a class="btn tel" href="%s">Call %s</a></div>
</div>
<div class="blk y">
<h2>White<br>driveways.</h2>
<p class="sh-sub2">Snow removal and plowing after every storm.</p>
<a class="sh-phone tel" href="%s">%s</a>
</div>
</section>
<section class="w"><ul class="sh-svcs">%s</ul></section>
<section class="w"><div class="sh-q"><blockquote>%s</blockquote><p class="by">%s</p></div></section>
<section class="w sh-visit">
<div><h2>Call or text</h2><p class="ad2">%s</p><dl class="hours">%s</dl><p class="hnote">%s</p></div>
<div class="side"><p class="lbl">Phone</p><a class="big tel" href="%s">%s</a><p>%s<br>%s</p><p>%s</p><a class="btn tel" href="%s">Call %s</a></div>
</section>
</main>
<footer><div class="w"><span>%s &middot; %s</span><span>%s from %s Google reviews</span></div></footer>
</body>
</html>
""" % (T["title"], T["name_txt"].upper(), css, T["name"], T["tel"], T["phone"], T["tel"], T["eyebrow"], T["rate"], T["cnt"], T["tel"], T["phone"], T["tel"], T["phone"], svc, T["quote"], T["by"], T["addr"], hours_ul(T), T["hnote"], T["tel"], T["phone"], T["rate"] + " from " + T["cnt"] + " Google reviews", T["city"], T["hnote"], T["tel"], T["phone"], T["full"], T["addr"], T["rate"], T["cnt"])
