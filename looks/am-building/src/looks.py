# Five look pages for AM Building Solutions. Each copies the page shape of a different MotionSites example
# that Mr. PRO+ Contractor did not use: Look 1 Runway Lookbook (vell-lookbook.md), Look 2 Solar Fog
# (lumen-roof-hero.md), Look 3 Reelmark (reelmark-v2.md), Look 4 Shelf Hero (vasari-vhs-hero.md),
# Look 5 Freight Scroll Hero (freight-scroll-hero.md). No animation, no video, no 3D, no scripts.
NAME = "AM Building Solutions"
FULL = "AM Building Solutions &amp; Services LTD"
PHONE = "(226) 979-7721"
TEL = "tel:+12269797721"
RATE_NUM = "4.9"
RATE_TXT = "4.9 from 31 Google reviews"
ADDR = "20 Taggart St Unit 5, Guelph, ON N1L 1M5"
CITY = "Guelph, Ontario"
HOURS = [("Monday to Friday", "9 a.m. to 5 p.m."), ("Saturday and Sunday", "Closed")]
HNOTE = "Hours might differ on New Year&#39;s Eve and New Year&#39;s Day."
SVCS = [
    ("Kitchens", "Complete kitchen remodels, from the first cabinet run to the backsplash and counters."),
    ("Bathrooms", "Bathrooms rebuilt with new tile, vanities, tubs and glass showers."),
    ("Whole-home renovation", "Several rooms taken on as one job, with new flooring throughout."),
    ("Custom cabinets and built-ins", "Locker-style cabinet rooms, wardrobes and desks built to fit the wall."),
    ("Fireplace walls", "Feature walls built around a new fireplace."),
    ("Lofts and basements", "Unused rooms turned into living space, down to the last finish."),
]
QUOTE = "AM recently completed our full home renovation, and the results exceeded our expectations. The project included a complete kitchen remodel, three fully renovated bathrooms and new flooring throughout the entire home..."
BY = "Scott Hogewoning, Google review"
TITLE = "AM Building Solutions | General contractor in Guelph, Ontario"


def hours_html(tag="dl", cls="hours"):
    rows = "".join("<%s>%s</%s><dd>%s</dd>" % (tag[0] if False else ("dt" if tag == "dl" else "div"), a, ("dt" if tag == "dl" else "div"), b) for a, b in HOURS)
    return '<dl class="%s">%s</dl>' % (cls, rows)


def base_css(fonts, extra):
    faces = "".join('@font-face{font-family:"%s";src:url("assets/fonts/%s") format("woff2");font-weight:%s;font-style:normal;font-display:swap}\n' % f for f in fonts)
    return faces + """*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;font-family:var(--f);color:var(--ink);background:var(--bg);font-size:17px;line-height:1.55;-webkit-font-smoothing:antialiased}
img{display:block;max-width:100%;height:auto}
a{color:inherit;text-decoration:none}
:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
h1,h2,h3,p,figure,blockquote,ul,dl,dt,dd{margin:0;padding:0}
ul{list-style:none}
.w{width:min(100% - 2*var(--pad),1240px);margin-inline:auto}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 22px;border-radius:0;background:var(--btn);color:var(--btnink);font-family:var(--f);font-weight:700;font-size:17px;white-space:nowrap;flex:none;transition:background .2s ease}
.btn:hover{filter:brightness(1.18)}
.brand,.big.tel{display:inline-flex;align-items:center;min-height:48px}
.lbl{font-family:var(--mono,var(--f));font-size:16px;letter-spacing:.06em;text-transform:uppercase}
.rate b{font-weight:700}
.tel{white-space:nowrap}
footer{border-top:1px solid var(--line);margin-top:0}
footer .w{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;padding:22px 0 30px;font-size:16px;color:var(--soft)}
""" + extra


# ---------------------------------------------------------------- Look 1: Runway Lookbook shape
def look1():
    fonts = [("Hanken Grotesk", "hanken-grotesk-300.woff2", "300"), ("Hanken Grotesk", "hanken-grotesk-400.woff2", "400"), ("Hanken Grotesk", "hanken-grotesk-600.woff2", "600"), ("Hanken Grotesk", "hanken-grotesk-700.woff2", "700"), ("IBM Plex Mono", "ibm-plex-mono-500.woff2", "500")]
    css = base_css(fonts, """:root{--f:"Hanken Grotesk",sans-serif;--mono:"IBM Plex Mono",monospace;--bg:#FFFFFF;--ink:#121312;--soft:#55585A;--line:#D9DAD5;--btn:#121312;--btnink:#FFFFFF;--pad:clamp(20px,4vw,56px);--accent:#2E4B3F}
.top{border-bottom:1px solid var(--line)}
.top .w{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:68px}
.brand{font-weight:700;font-size:19px;letter-spacing:-.01em}
.top .r{display:flex;align-items:center;gap:18px}
.top .r .lbl{color:var(--soft);display:none}
.top .r a.p{display:inline-flex;align-items:center;min-height:48px;font-weight:600;font-size:17px}
.hero{padding:clamp(26px,5vw,72px) 0 clamp(24px,4vw,56px)}
.hero .w{display:grid;grid-template-columns:1.5fr 1fr;gap:24px clamp(24px,5vw,72px);align-items:end}
h1{font-weight:300;font-size:clamp(44px,6.4vw,104px);line-height:1.0;letter-spacing:-.035em;text-wrap:balance}
h1 em{font-style:normal;font-weight:600}
.meta{border-top:2px solid var(--ink);padding-top:14px;display:grid;gap:10px;justify-items:start}
.meta .rate{font-size:18px}
.meta .rate b{color:var(--accent);font-weight:700}
.meta .ad{font-size:16px;color:var(--soft);max-width:22em}
.meta .btn{margin-top:6px}
.plate{padding:0 0 clamp(28px,5vw,64px)}
.plate figure{margin:0}
.plate img{width:100%;aspect-ratio:16/10;object-fit:cover}
.cap{display:flex;justify-content:space-between;gap:16px;padding:10px 0 0;font-size:16px;color:var(--soft)}
.work{padding:clamp(44px,6vw,88px) 0}
.work .w{display:grid;grid-template-columns:1fr 1.6fr;gap:24px clamp(24px,6vw,96px)}
.work h2{font-weight:300;font-size:clamp(32px,3.6vw,52px);line-height:1.05;letter-spacing:-.03em}
.work h2 b{font-weight:600}
.svc li{display:grid;grid-template-columns:1fr 1.4fr;gap:10px 24px;padding:16px 0 18px;border-top:1px solid var(--line)}
.svc b{font-weight:600;font-size:20px;letter-spacing:-.01em;line-height:1.25}
.svc span{font-size:17px;color:var(--soft)}
.quote{background:#F2F3EF;padding:clamp(44px,6vw,96px) 0}
.quote .w{display:grid;grid-template-columns:1fr 1.6fr;gap:24px clamp(24px,6vw,96px)}
.quote .n{font-weight:700;font-size:18px;color:var(--accent)}
blockquote{font-weight:300;font-size:clamp(24px,2.7vw,38px);line-height:1.28;letter-spacing:-.02em;text-wrap:pretty}
blockquote::before{content:"\\201C"}blockquote::after{content:"\\201D"}
.by{margin-top:14px;font-size:16px;color:var(--soft)}
.visit{padding:clamp(44px,6vw,96px) 0}
.visit .w{display:grid;grid-template-columns:1.1fr 1fr;gap:28px clamp(24px,6vw,96px)}
.visit h2{font-weight:300;font-size:clamp(32px,3.8vw,56px);letter-spacing:-.03em;line-height:1.02}
.visit h2 b{font-weight:600}
.ad2{margin-top:16px;font-weight:600;font-size:20px;line-height:1.3}
.hours{margin-top:16px;display:grid;grid-template-columns:auto 1fr;gap:6px 24px;font-size:17px;max-width:26em}
.hours dt{color:var(--soft)}.hours dd{font-weight:600}
.hnote{margin-top:10px;font-size:16px;color:var(--soft);max-width:28em}
.side{display:grid;gap:12px;justify-items:start;align-content:start}
.big{font-weight:600;font-size:clamp(30px,3.4vw,48px);letter-spacing:-.03em;line-height:1.05}
.side p{font-size:16px;color:var(--soft);max-width:24em}
.side .btn{margin-top:6px}
@media (max-width:820px){
.hero .w,.work .w,.quote .w,.visit .w{grid-template-columns:1fr}
.top .r .lbl{display:none}
.svc li{grid-template-columns:1fr;gap:2px}
.plate img{aspect-ratio:16/11}
.hero{padding-top:22px}
}""")
    svc = "".join('<li><b>%s</b><span>%s</span></li>' % s for s in SVCS)
    hours = "".join('<dt>%s</dt><dd>%s</dd>' % h for h in HOURS)
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="data:,">
<title>%s</title>
<!-- AM BUILDING SOLUTIONS, LOOK 1. MotionSites shape: Runway Lookbook (vell-lookbook.md): airy editorial, light display type, large calm photos, quiet numbered rows. Facts: Google Maps listing, 30 Dec 2026. -->
<style>
%s</style>
</head>
<body>
<header class="top"><div class="w">
<a class="brand" href="#top">%s</a>
<div class="r"><span class="lbl">%s</span><a class="p tel" href="%s">%s</a></div>
</div></header>
<main id="top">
<section class="hero"><div class="w">
<h1>Rooms finished to <em>the last detail.</em></h1>
<div class="meta">
<p class="rate"><b>%s</b> from 31 Google reviews</p>
<p class="ad">%s<br>%s</p>
<a class="btn tel" href="%s">Call %s</a>
</div>
</div></section>
<div class="plate w"><figure><img src="assets/img/l1-kitchen.jpg" width="1400" height="875" alt="A white kitchen with a marble-look backsplash, a stainless range and a wide island." fetchpriority="high"><figcaption class="cap"><span>Kitchen remodel, Guelph</span><span class="lbl">01</span></figcaption></figure></div>
<section class="work"><div class="w">
<h2>The work <b>we take on.</b></h2>
<ul class="svc">%s</ul>
</div></section>
<section class="quote"><div class="w">
<p class="n">From the reviews</p>
<div><blockquote>%s</blockquote><p class="by">%s</p></div>
</div></section>
<section class="visit"><div class="w">
<div><h2>Let&#39;s talk about <b>your rooms.</b></h2><p class="ad2">%s</p><dl class="hours">%s</dl><p class="hnote">%s</p></div>
<div class="side"><p class="lbl">Call us</p><a class="big tel" href="%s">%s</a><p>%s<br>%s</p><p>%s</p><a class="btn tel" href="%s">Call %s</a></div>
</div></section>
</main>
<footer><div class="w"><span>%s &middot; %s</span><span>%s</span></div></footer>
</body>
</html>
""" % (TITLE, css, NAME, CITY, TEL, PHONE, RATE_NUM, ADDR, CITY, TEL, PHONE, svc, QUOTE, BY, ADDR, hours, HNOTE, TEL, PHONE, RATE_TXT, CITY, HNOTE, TEL, PHONE, FULL, ADDR, RATE_TXT)


# ---------------------------------------------------------------- Look 2: Solar Fog shape
def look2():
    fonts = [("Bricolage Grotesque", "bricolage-grotesque-700.woff2", "700"), ("Bricolage Grotesque", "bricolage-grotesque-800.woff2", "800"), ("Work Sans", "work-sans-400.woff2", "400"), ("Work Sans", "work-sans-600.woff2", "600")]
    css = base_css(fonts, """:root{--f:"Work Sans",sans-serif;--bg:#E9EFEC;--ink:#0F201C;--soft:#3F5450;--line:#B9C9C4;--btn:#0E3B36;--btnink:#FFFFFF;--pad:clamp(20px,4vw,56px);--head:"Bricolage Grotesque",sans-serif}
.hero{position:relative;isolation:isolate;color:#FFFFFF;min-height:min(94vh,840px);display:flex;flex-direction:column;background:#0E1B18}
.hero>img{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;object-position:50% 55%}
.hero::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(8,18,16,.66) 0%,rgba(8,18,16,.12) 34%,rgba(8,18,16,.30) 58%,rgba(8,18,16,.90) 100%)}
.top .w{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:74px}
.brand{font-family:var(--head);font-weight:800;font-size:20px;letter-spacing:-.01em}
.top .r{display:flex;align-items:center;gap:14px}
.top .r a.p{display:inline-flex;align-items:center;min-height:48px;font-weight:600;font-size:17px}
.top .r .btn{background:#FFFFFF;color:#0E1B18;min-height:48px;padding:0 18px}
.hero .body{margin-top:auto;padding:40px 0 clamp(30px,5vw,64px)}
.hero .w{display:grid;gap:14px;justify-items:start}
.rate{font-size:18px;display:inline-flex;align-items:center;gap:8px;border-bottom:2px solid #F0B94A;padding-bottom:2px}
.rate b{color:#F0B94A}
h1{font-family:var(--head);font-weight:800;font-size:clamp(42px,6.2vw,96px);line-height:.98;letter-spacing:-.03em;max-width:13em;text-wrap:balance}
.hero .row{display:flex;flex-wrap:wrap;align-items:center;gap:12px 22px;margin-top:8px}
.hero .btn{background:#FFFFFF;color:#0E1B18}
.hero .call{font-weight:600;font-size:19px}
.svc{padding:clamp(48px,6vw,96px) 0}
.svc .w{display:grid;grid-template-columns:repeat(3,1fr);gap:0 clamp(24px,4vw,56px)}
.svc h2{grid-column:1/-1;font-family:var(--head);font-weight:700;font-size:clamp(30px,3.4vw,50px);line-height:1.05;letter-spacing:-.02em;margin-bottom:26px;max-width:16em}
.svc li{border-top:2px solid var(--ink);padding:16px 0 26px}
.svc li b{display:block;font-weight:600;font-size:21px;letter-spacing:-.01em;line-height:1.25;margin-bottom:6px}
.svc li span{color:var(--soft);font-size:17px}
.quote{padding:clamp(44px,6vw,88px) 0;background:var(--ink);color:#EAF1EE}
.quote blockquote{font-family:var(--head);font-weight:700;font-size:clamp(26px,3.3vw,46px);line-height:1.16;letter-spacing:-.02em;max-width:22em;text-wrap:pretty}
.quote blockquote::before{content:"\\201C"}.quote blockquote::after{content:"\\201D"}
.by{margin-top:16px;font-size:16px;color:#A9C2BB}
.visit{padding:clamp(48px,6vw,96px) 0}
.visit .w{display:grid;grid-template-columns:1.1fr 1fr;gap:28px clamp(24px,6vw,80px);align-items:start}
.visit h2{font-family:var(--head);font-weight:700;font-size:clamp(30px,3.4vw,50px);line-height:1.04;letter-spacing:-.02em}
.ad2{margin-top:14px;font-weight:600;font-size:21px;line-height:1.3}
.hours{margin-top:14px;display:grid;grid-template-columns:auto 1fr;gap:6px 24px;max-width:26em}
.hours dt{color:var(--soft)}.hours dd{font-weight:600}
.hnote{margin-top:10px;font-size:16px;color:var(--soft);max-width:28em}
.card{background:#FFFFFF;border-radius:6px;padding:clamp(22px,3vw,36px);display:grid;gap:10px;justify-items:start}
.card .big{font-family:var(--head);font-weight:700;font-size:clamp(28px,3vw,42px);letter-spacing:-.02em;line-height:1.05}
.card p{font-size:16px;color:var(--soft)}
@media (max-width:820px){
.hero{min-height:min(96vh,720px)}
.top .r .city{display:none}
.top .r .btn{display:none}
.svc .w{grid-template-columns:1fr}
.svc h2{margin-bottom:14px}
.svc li{padding:14px 0 18px}
.visit .w{grid-template-columns:1fr}
h1{font-size:clamp(38px,10.4vw,56px)}
}""")
    svc = "".join("<li><b>%s</b><span>%s</span></li>" % s for s in SVCS)
    hours = "".join("<dt>%s</dt><dd>%s</dd>" % h for h in HOURS)
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="data:,">
<title>%s</title>
<!-- AM BUILDING SOLUTIONS, LOOK 2. MotionSites shape: Solar Fog (lumen-roof-hero.md): one big photo, dark scrim, big soft headline at the foot of the image, clean columns below. Facts: Google Maps listing, 30 Dec 2026. -->
<style>
%s</style>
</head>
<body>
<header class="hero">
<img src="assets/img/l2-hero.jpg" width="1800" height="1125" alt="A black kitchen with a marble waterfall island, tall black cabinets and warm pendant lights." fetchpriority="high">
<div class="top w"><a class="brand" href="#top">%s</a><div class="r"><span class="city">%s</span><a class="p tel" href="%s">%s</a><a class="btn tel" href="%s">Call now</a></div></div>
<div class="body"><div class="w">
<p class="rate"><b>%s</b> from 31 Google reviews</p>
<h1>A full home, finished room by room.</h1>
<div class="row"><a class="btn tel" href="%s">Call %s</a><span class="call">General contractor, %s</span></div>
</div></div>
</header>
<main id="top">
<section class="svc"><div class="w"><h2>Six kinds of work, one crew.</h2><ul class="w" style="display:contents">%s</ul></div></section>
<section class="quote"><div class="w"><blockquote>%s</blockquote><p class="by">%s</p></div></section>
<section class="visit"><div class="w">
<div><h2>Tell us what you want built.</h2><p class="ad2">%s</p><dl class="hours">%s</dl><p class="hnote">%s</p></div>
<div class="card"><p class="tel" style="font-size:16px">Call</p><a class="big tel" href="%s">%s</a><p>%s<br>%s</p><a class="btn tel" href="%s">Call %s</a></div>
</div></section>
</main>
<footer><div class="w"><span>%s &middot; %s</span><span>%s</span></div></footer>
</body>
</html>
""" % (TITLE, css, NAME, CITY, TEL, PHONE, TEL, RATE_NUM, TEL, PHONE, CITY, svc, QUOTE, BY, ADDR, hours, HNOTE, TEL, PHONE, RATE_TXT, CITY, TEL, PHONE, FULL, ADDR, RATE_TXT)


# ---------------------------------------------------------------- Look 3: Reelmark shape
def look3():
    fonts = [("Archivo Black", "archivo-black-400.woff2", "400"), ("Karla", "karla-400.woff2", "400"), ("Karla", "karla-700.woff2", "700"), ("IBM Plex Mono", "ibm-plex-mono-500.woff2", "500")]
    css = base_css(fonts, """:root{--f:"Karla",sans-serif;--mono:"IBM Plex Mono",monospace;--bg:#FFFFFF;--ink:#0C0D0C;--soft:#4C4F4C;--line:#DADCD6;--btn:#0C0D0C;--btnink:#FFFFFF;--pad:clamp(20px,4vw,56px);--mint:#BDF2CE;--head:"Archivo Black",sans-serif}
.top .w{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:70px;border-bottom:2px solid var(--ink)}
.brand{font-family:var(--head);font-size:19px;letter-spacing:-.02em}
.top .r{display:flex;align-items:center;gap:16px}
.top .r .lbl{display:none}
.top .r a.p{display:inline-flex;align-items:center;min-height:48px;font-weight:700;font-size:17px}
.hero{padding:clamp(22px,3.6vw,52px) 0 clamp(26px,4vw,52px)}
.hero .w{display:grid;gap:18px}
h1{font-family:var(--head);font-weight:400;font-size:clamp(40px,7.6vw,118px);line-height:.93;letter-spacing:-.035em;text-transform:uppercase}
h1 span{display:block}
h1 .m{display:inline;background:linear-gradient(transparent 62%,var(--mint) 62%)}
.row{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px}
.row .rate{font-size:18px;display:inline-flex;align-items:center;gap:8px;border:2px solid var(--ink);padding:6px 12px;border-radius:4px}
.row .rate b{font-family:var(--head);font-weight:400}
.row .ad{font-size:16px;color:var(--soft)}
.arches{display:grid;grid-template-columns:1.25fr 1fr;gap:clamp(12px,2.2vw,28px);align-items:end;padding:0 0 clamp(30px,5vw,64px)}
.arches figure{display:grid;gap:8px}
.arches .a{border-radius:999px 999px 6px 6px;overflow:hidden;background:#EAECE6}
.arches img{width:100%;height:100%;object-fit:cover}
.arches .tall .a{aspect-ratio:4/4.7}
.arches .short .a{aspect-ratio:4/4.1}
.arches figcaption{display:flex;justify-content:space-between;gap:12px;font-size:16px;color:var(--soft)}
.svcs{padding:clamp(40px,5vw,80px) 0;border-top:2px solid var(--ink)}
.svcs h2,.quote h2,.visit h2{font-family:var(--head);font-weight:400;font-size:clamp(26px,3.2vw,46px);line-height:1;letter-spacing:-.03em;text-transform:uppercase;margin-bottom:20px}
.svcs ul{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.svcs li{border:2px solid var(--ink);border-radius:4px;padding:16px 18px 18px;display:grid;gap:4px;align-content:start}
.svcs li:nth-child(2){background:var(--mint)}
.svcs li b{font-size:20px;font-weight:700;letter-spacing:-.01em;line-height:1.2}
.svcs li span{font-size:16px;color:#262926}
.quote{background:var(--mint);padding:clamp(40px,5vw,80px) 0}
.quote blockquote{font-weight:700;font-size:clamp(24px,3vw,42px);line-height:1.18;letter-spacing:-.02em;max-width:24em;text-wrap:pretty}
.quote blockquote::before{content:"\\201C"}.quote blockquote::after{content:"\\201D"}
.by{margin-top:14px;font-size:16px}
.visit{padding:clamp(40px,5vw,80px) 0}
.visit .w{display:grid;grid-template-columns:1.1fr 1fr;gap:28px clamp(24px,6vw,80px)}
.ad2{margin-top:0;font-weight:700;font-size:21px;line-height:1.3;margin-bottom:14px}
.hours{display:grid;grid-template-columns:auto 1fr;gap:6px 24px;max-width:26em}
.hours dt{color:var(--soft)}.hours dd{font-weight:700}
.hnote{margin-top:10px;font-size:16px;color:var(--soft);max-width:28em}
.side{display:grid;gap:12px;justify-items:start;align-content:start}
.side .big{font-family:var(--head);font-size:clamp(28px,3.2vw,44px);letter-spacing:-.03em;line-height:1.05}
.side p{font-size:16px;color:var(--soft)}
@media (max-width:820px){
.svcs ul{grid-template-columns:1fr}
.visit .w{grid-template-columns:1fr}
.top .r .lbl{display:none}
.arches{grid-template-columns:1fr 1fr;align-items:start}
.arches .tall .a{aspect-ratio:4/5.2}
.arches .short .a{aspect-ratio:4/4.4}
.arches .short{margin-top:26px}
.brand{font-size:17px}
}""")
    svc = "".join("<li><b>%s</b><span>%s</span></li>" % s for s in SVCS)
    hours = "".join("<dt>%s</dt><dd>%s</dd>" % h for h in HOURS)
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="data:,">
<title>%s</title>
<!-- AM BUILDING SOLUTIONS, LOOK 3. MotionSites shape: Reelmark (reelmark-v2.md): heavy uppercase display, arched photo cards, mint block for the pull quote. Facts: Google Maps listing, 30 Dec 2026. -->
<style>
%s</style>
</head>
<body>
<header class="top"><div class="w">
<a class="brand" href="#top">%s</a>
<div class="r"><span class="lbl">%s</span><a class="p tel" href="%s">%s</a></div>
</div></header>
<main id="top">
<section class="hero"><div class="w">
<h1><span>Kitchens.</span><span><span class="m">Bathrooms.</span></span><span>Whole rooms.</span></h1>
<div class="row"><p class="rate"><b>%s</b> 31 Google reviews</p><a class="btn tel" href="%s">Call %s</a><span class="ad">%s</span></div>
</div></section>
<div class="w arches">
<figure class="tall"><div class="a"><img src="assets/img/l3-a.jpg" width="760" height="950" alt="A black kitchen with full-height cabinets, a dark island and two pendant lights." fetchpriority="high"></div><figcaption><span>Black kitchen, Guelph</span><span class="lbl">01</span></figcaption></figure>
<figure class="short"><div class="a"><img src="assets/img/l3-b.jpg" width="760" height="950" alt="A white bathroom with a freestanding tub, a glass shower and a large window." loading="lazy"></div><figcaption><span>Bathroom, Guelph</span><span class="lbl">02</span></figcaption></figure>
</div>
<section class="svcs"><div class="w"><h2>What we build</h2><ul>%s</ul></div></section>
<section class="quote"><div class="w"><blockquote>%s</blockquote><p class="by">%s</p></div></section>
<section class="visit"><div class="w">
<div><h2>Start a project</h2><p class="ad2">%s</p><dl class="hours">%s</dl><p class="hnote">%s</p></div>
<div class="side"><p class="lbl">Phone</p><a class="big tel" href="%s">%s</a><p>%s<br>%s</p><p>%s</p><a class="btn tel" href="%s">Call %s</a></div>
</div></section>
</main>
<footer><div class="w"><span>%s &middot; %s</span><span>%s</span></div></footer>
</body>
</html>
""" % (TITLE, css, NAME, CITY, TEL, PHONE, RATE_NUM, TEL, PHONE, CITY, svc, QUOTE, BY, ADDR, hours, HNOTE, TEL, PHONE, RATE_TXT, CITY, HNOTE, TEL, PHONE, FULL, ADDR, RATE_TXT)


# ---------------------------------------------------------------- Look 4: Shelf Hero shape
def look4():
    fonts = [("Big Shoulders Display", "big-shoulders-display-700.woff2", "700"), ("Big Shoulders Display", "big-shoulders-display-800.woff2", "800"), ("Work Sans", "work-sans-400.woff2", "400"), ("Work Sans", "work-sans-600.woff2", "600")]
    css = base_css(fonts, """:root{--f:"Work Sans",sans-serif;--bg:#EFE9DF;--ink:#16130F;--soft:#544C43;--line:#CFC5B5;--btn:#16130F;--btnink:#FFFFFF;--pad:clamp(20px,4vw,56px);--head:"Big Shoulders Display",sans-serif;--red:#B0362A}
.top .w{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:70px}
.brand{font-family:var(--head);font-weight:800;font-size:24px;letter-spacing:.01em;text-transform:uppercase}
.top .r{display:flex;align-items:center;gap:16px}
.top .r .lbl{display:none}
.top .r a.p{display:inline-flex;align-items:center;min-height:48px;font-weight:600;font-size:17px}
.hero{padding:clamp(10px,2vw,30px) 0 clamp(28px,4vw,56px)}
.hero .w{display:grid;gap:22px}
h1{font-family:var(--head);font-weight:800;font-size:clamp(54px,8.6vw,132px);line-height:.88;letter-spacing:-.01em;text-transform:uppercase;max-width:12em}
h1 span{color:var(--red)}
.shelf{display:grid;grid-template-columns:1fr 1fr 1fr;gap:clamp(10px,2vw,24px);border-bottom:2px solid var(--ink);padding-bottom:clamp(14px,2vw,24px)}
.shelf figure{display:grid;gap:8px;align-content:start}
.shelf .fr{border:6px solid var(--ink);border-bottom-width:10px;background:#D9D0C1;overflow:hidden}
.shelf img{width:100%;aspect-ratio:3/4;object-fit:cover}
.shelf .sq img{aspect-ratio:1/1}
.shelf figcaption{display:flex;justify-content:space-between;gap:8px;font-size:16px;line-height:1.3}
.shelf figcaption b{font-weight:600}
.row{display:flex;flex-wrap:wrap;align-items:center;gap:12px 22px}
.row .rate{font-size:18px}
.row .rate b{font-family:var(--head);font-weight:800;font-size:30px;line-height:1;margin-right:4px;vertical-align:-3px}
.row .ad{font-size:16px;color:var(--soft)}
.row .btn{min-height:54px;padding:0 26px}
.svcs{padding:clamp(40px,5vw,84px) 0;border-top:1px solid var(--line)}
.svcs .w{display:grid;grid-template-columns:1fr 1.7fr;gap:24px clamp(24px,6vw,96px)}
h2{font-family:var(--head);font-weight:800;font-size:clamp(40px,4.6vw,70px);line-height:.92;letter-spacing:-.005em;text-transform:uppercase}
.svcs li{display:grid;grid-template-columns:1fr 1.3fr;gap:8px 24px;padding:14px 0 16px;border-top:1px solid var(--line)}
.svcs li b{font-weight:600;font-size:20px;letter-spacing:-.01em;line-height:1.25}
.svcs li span{font-size:17px;color:var(--soft)}
.quote{background:var(--ink);color:#F1EBE0;padding:clamp(44px,6vw,92px) 0}
.quote .w{display:grid;grid-template-columns:1fr 1.7fr;gap:24px clamp(24px,6vw,96px)}
.quote .n{font-family:var(--head);font-weight:800;font-size:30px;text-transform:uppercase;color:#E3B04B;letter-spacing:.01em}
.quote blockquote{font-family:var(--head);font-weight:700;font-size:clamp(30px,3.6vw,54px);line-height:1.02;letter-spacing:0;text-wrap:pretty}
.by{margin-top:14px;font-size:16px;color:#B9AE9E}
.visit{padding:clamp(44px,6vw,92px) 0}
.visit .w{display:grid;grid-template-columns:1.2fr 1fr;gap:28px clamp(24px,6vw,80px)}
.ad2{margin-top:12px;font-weight:600;font-size:21px;line-height:1.3}
.hours{margin-top:14px;display:grid;grid-template-columns:auto 1fr;gap:6px 24px;max-width:26em}
.hours dt{color:var(--soft)}.hours dd{font-weight:600}
.hnote{margin-top:10px;font-size:16px;color:var(--soft);max-width:28em}
.side{display:grid;gap:12px;justify-items:start;align-content:start;border-left:2px solid var(--ink);padding-left:clamp(18px,2.4vw,32px)}
.side .big{font-family:var(--head);font-weight:800;font-size:clamp(40px,4.4vw,64px);line-height:1;letter-spacing:.005em}
.side p{font-size:16px;color:var(--soft)}
@media (max-width:820px){
.svcs .w,.quote .w,.visit .w{grid-template-columns:1fr}
.svcs li{grid-template-columns:1fr;gap:2px}
.side{border-left:0;padding-left:0;border-top:2px solid var(--ink);padding-top:18px}
.quote .n{font-size:24px}
.shelf .fr{border-width:4px;border-bottom-width:7px}
.shelf figcaption .lbl{display:none}
.brand{font-size:20px}
}""")
    svc = "".join("<li><b>%s</b><span>%s</span></li>" % s for s in SVCS)
    hours = "".join("<dt>%s</dt><dd>%s</dd>" % h for h in HOURS)
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="data:,">
<title>%s</title>
<!-- AM BUILDING SOLUTIONS, LOOK 4. MotionSites shape: Shelf Hero (vasari-vhs-hero.md): condensed display caps, three framed pieces hung on a shelf line, paper ground. Facts: Google Maps listing, 30 Dec 2026. -->
<style>
%s</style>
</head>
<body>
<header class="top"><div class="w">
<a class="brand" href="#top">%s</a>
<div class="r"><span class="lbl">%s</span><a class="p tel" href="%s">%s</a></div>
</div></header>
<main id="top">
<section class="hero"><div class="w">
<h1>Built in. <span>Built to fit.</span></h1>
<div class="shelf">
<figure><div class="fr"><img src="assets/img/l4-a.jpg" width="480" height="640" alt="A wall of oak wardrobes with flat doors and slim black handles." fetchpriority="high"></div><figcaption><b>Oak wardrobes</b><span class="lbl">01</span></figcaption></figure>
<figure><div class="fr sq"><img src="assets/img/l4-b.jpg" width="400" height="400" alt="A dark stone fireplace surround with a lit fire." loading="lazy"></div><figcaption><b>Fireplace wall</b><span class="lbl">02</span></figcaption></figure>
<figure><div class="fr"><img src="assets/img/l4-c.jpg" width="480" height="640" alt="A dining table with upholstered chairs on a herringbone wood floor." loading="lazy"></div><figcaption><b>Herringbone floor</b><span class="lbl">03</span></figcaption></figure>
</div>
<div class="row"><p class="rate"><b>%s</b> from 31 Google reviews</p><a class="btn tel" href="%s">Call %s</a><span class="ad">%s</span></div>
</div></section>
<section class="svcs"><div class="w">
<h2>The work</h2>
<ul>%s</ul>
</div></section>
<section class="quote"><div class="w">
<p class="n">Google review</p>
<div><blockquote>%s</blockquote><p class="by">%s</p></div>
</div></section>
<section class="visit"><div class="w">
<div><h2>Visit or call</h2><p class="ad2">%s</p><dl class="hours">%s</dl><p class="hnote">%s</p></div>
<div class="side"><p class="lbl">Phone</p><a class="big tel" href="%s">%s</a><p>%s<br>%s</p><p>%s</p><a class="btn tel" href="%s">Call %s</a></div>
</div></section>
</main>
<footer><div class="w"><span>%s &middot; %s</span><span>%s</span></div></footer>
</body>
</html>
""" % (TITLE, css, NAME, CITY, TEL, PHONE, RATE_NUM, TEL, PHONE, CITY, svc, QUOTE, BY, ADDR, hours, HNOTE, TEL, PHONE, RATE_TXT, CITY, HNOTE, TEL, PHONE, FULL, ADDR, RATE_TXT)


# ---------------------------------------------------------------- Look 5: Freight Scroll Hero shape
def look5():
    fonts = [("Anton", "anton-400.woff2", "400"), ("Hanken Grotesk", "hanken-grotesk-400.woff2", "400"), ("Hanken Grotesk", "hanken-grotesk-600.woff2", "600"), ("Hanken Grotesk", "hanken-grotesk-700.woff2", "700")]
    css = base_css(fonts, """:root{--f:"Hanken Grotesk",sans-serif;--bg:#FFFFFF;--ink:#111214;--soft:#54585C;--line:#D6D8D3;--btn:#F2C230;--btnink:#111214;--pad:clamp(20px,4vw,56px);--head:"Anton",sans-serif;--y:#F2C230}
.dark{background:#111214;color:#F3F3EF}
.top .w{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:76px}
.brand{font-family:var(--head);font-weight:400;font-size:23px;letter-spacing:.02em;text-transform:uppercase}
.top .r{display:flex;align-items:center;gap:14px}
.top .r .lbl{display:none}
.top .r a.p{display:inline-flex;align-items:center;min-height:48px;font-weight:600;font-size:17px;color:#F3F3EF}
.top .r .btn{min-height:48px;padding:0 18px}
.inner{width:100%;padding:0 0 clamp(24px,3.4vw,48px)}
.hero{padding-bottom:0}
.hero .w{display:grid;gap:16px;padding:clamp(14px,3vw,44px) 0 clamp(24px,3.4vw,48px)}
h1{font-family:var(--head);font-weight:400;font-size:clamp(62px,11.4vw,190px);line-height:.86;letter-spacing:.005em;text-transform:uppercase}
h1 span{display:block}
h1 .y{color:var(--y)}
.row{display:flex;flex-wrap:wrap;align-items:center;gap:12px 22px}
.row .rate{font-size:18px;display:inline-flex;align-items:center;gap:8px}
.row .rate b{font-family:var(--head);font-weight:400;font-size:28px;line-height:1;color:var(--y);letter-spacing:.02em}
.row .ad{font-size:16px;color:#B9BCB6}
.row .btn{min-height:54px;padding:0 26px}
.band{margin-top:clamp(20px,3vw,40px);background:#111214}
.band img{width:100%;height:clamp(220px,36vw,520px);object-fit:cover;object-position:50% 45%}
.facts{background:var(--y);color:#111214}
.facts .w{display:grid;grid-template-columns:repeat(3,1fr);gap:14px clamp(20px,4vw,56px);padding:22px 0 24px}
.facts b{display:block;font-family:var(--head);font-weight:400;font-size:24px;letter-spacing:.02em;text-transform:uppercase;line-height:1.05}
.facts span{font-size:16px;line-height:1.4;display:block;margin-top:4px}
.svcs{padding:clamp(44px,5vw,88px) 0}
.svcs h2,.visit h2{font-family:var(--head);font-weight:400;font-size:clamp(40px,5vw,84px);line-height:.9;letter-spacing:.01em;text-transform:uppercase;margin-bottom:22px}
.svcs ul{display:grid;grid-template-columns:1fr 1fr;gap:0 clamp(24px,5vw,72px)}
.svcs li{border-top:2px solid var(--ink);padding:14px 0 20px}
.svcs li b{display:block;font-weight:700;font-size:21px;letter-spacing:-.01em;line-height:1.25;margin-bottom:4px}
.svcs li span{color:var(--soft);font-size:17px}
.quote{padding:clamp(44px,5vw,88px) 0}
.quote blockquote{font-family:var(--head);font-weight:400;font-size:clamp(30px,4vw,68px);line-height:.98;letter-spacing:.005em;text-transform:uppercase;max-width:20em;text-wrap:pretty}
.by{margin-top:16px;font-size:16px;color:#B9BCB6}
.visit{padding:clamp(44px,5vw,88px) 0}
.visit .w{display:grid;grid-template-columns:1.1fr 1fr;gap:28px clamp(24px,6vw,80px)}
.ad2{font-weight:700;font-size:21px;line-height:1.3;margin-bottom:14px}
.hours{display:grid;grid-template-columns:auto 1fr;gap:6px 24px;max-width:26em}
.hours dt{color:var(--soft)}.hours dd{font-weight:700}
.hnote{margin-top:10px;font-size:16px;color:var(--soft);max-width:28em}
.side{display:grid;gap:12px;justify-items:start;align-content:start;background:#F4F4EF;padding:clamp(20px,3vw,36px)}
.side .big{font-family:var(--head);font-weight:400;font-size:clamp(38px,4vw,60px);line-height:1;letter-spacing:.01em}
.side p{font-size:16px;color:var(--soft)}
@media (max-width:820px){
.facts .w{grid-template-columns:1fr;gap:12px}
.svcs ul{grid-template-columns:1fr}
.visit .w{grid-template-columns:1fr}
.facts b{font-size:21px}
h1{font-size:clamp(56px,17vw,92px)}
}""")
    svc = "".join("<li><b>%s</b><span>%s</span></li>" % s for s in SVCS)
    hours = "".join("<dt>%s</dt><dd>%s</dd>" % h for h in HOURS)
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="data:,">
<title>%s</title>
<!-- AM BUILDING SOLUTIONS, LOOK 5. MotionSites shape: Freight Scroll Hero (freight-scroll-hero.md): dark ground, huge condensed caps, yellow safety strip of facts, photo band. Facts: Google Maps listing, 30 Dec 2026. -->
<style>
%s</style>
</head>
<body>
<header class="dark"><div class="w top">
<a class="brand" href="#top">%s</a>
<div class="r"><span class="lbl">%s</span><a class="p tel" href="%s">%s</a><a class="btn tel" href="%s">Call now</a></div>
</div></header>
<main id="top">
<section class="dark"><div class="w hero">
<div class="inner">
<h1><span>One contractor.</span><span class="y">Whole rooms.</span></h1>
<div class="row"><p class="rate"><b>%s</b> 31 Google reviews</p><a class="btn tel" href="%s">Call %s</a><span class="ad">%s</span></div>
</div>
</div>
<div class="band"><img src="assets/img/l5-front.jpg" width="1600" height="1000" alt="The AM Building Solutions shop front with a black fascia, glass door and large windows." fetchpriority="high"></div>
</section>
<section class="facts"><div class="w">
<div><b>Kitchens and bathrooms</b><span>Full remodels and rebuilds</span></div>
<div><b>Built-ins and fireplaces</b><span>Cabinet walls, wardrobes, feature walls</span></div>
<div><b>Lofts and basements</b><span>Unused rooms turned into living space</span></div>
</div></section>
<section class="svcs"><div class="w"><h2>What we build</h2><ul>%s</ul></div></section>
<section class="dark quote"><div class="w"><blockquote>%s</blockquote><p class="by">%s</p></div></section>
<section class="visit"><div class="w">
<div><h2>Call the shop</h2><p class="ad2">%s</p><dl class="hours">%s</dl><p class="hnote">%s</p></div>
<div class="side"><p class="lbl">Phone</p><a class="big tel" href="%s">%s</a><p>%s<br>%s</p><p>%s</p><a class="btn tel" href="%s">Call %s</a></div>
</div></section>
</main>
<footer><div class="w"><span>%s &middot; %s</span><span>%s</span></div></footer>
</body>
</html>
""" % (TITLE, css, NAME, CITY, TEL, PHONE, TEL, RATE_NUM, TEL, PHONE, CITY, svc, QUOTE, BY, ADDR, hours, HNOTE, TEL, PHONE, RATE_TXT, CITY, HNOTE, TEL, PHONE, FULL, ADDR, RATE_TXT)
