import pathlib, sys

ROOT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/site/looks/oz-floors")
p = ROOT / "look-4" / "index.html"
s = p.read_text()


def sub(old, new, label):
    global s
    if old in s:
        s = s.replace(old, new, 1)
    elif new not in s:
        raise SystemExit("MISS: " + label)


# 1. Owner photo: storefront out, rack close-up in (same crop and grade).
sub(
    '    <img src="../assets/img/storefront.jpg" width="1800" height="1227" alt="The OZ FLOORS storefront at 2575 Dundas St W, Unit 21, Mississauga." loading="lazy">',
    '    <img src="../assets/img/racks-close.jpg" width="1400" height="1625" alt="Rows of hardwood, laminate and luxury vinyl plank sample boards on the rack wall at OZ FLOORS." loading="lazy">',
    "owner img",
)

# 2. Phone layout: hero on the same left margin as the rest of the page.
sub(
    """@media (max-width:560px){
  body{font-size:17px}
  .hero{padding-top:26px}
  .hero .actions .btn,.visit .actions .btn{flex:1 1 100%}
  .shot img{height:360px}
}""",
    """@media (max-width:560px){
  body{font-size:17px}
  .hero{padding-top:26px;text-align:left}
  .hero h1{margin-left:0;margin-right:0;max-width:none}
  .hero .lead{margin-left:0;margin-right:0;max-width:none}
  .hero .actions{justify-content:flex-start}
  .hero .actions .btn,.visit .actions .btn{flex:1 1 100%}
  .shot img{height:360px}
}""",
    "phone media block",
)

# 3. Hero: unit number, plain hours, and the rating on the first phone screen.
sub(
    '<p class="lead">Hardwood, laminate and luxury vinyl plank at 2575 Dundas St W. Pick your floor in the showroom. Ozi and his crew lay it in your home.</p>',
    '<p class="lead">Hardwood, laminate and luxury vinyl plank at 2575 Dundas St W, Unit 21. Pick your floor in the showroom. Ozi and his crew lay it in your home.</p>',
    "hero lead",
)
sub(
    '<p class="hours-line" style="color:#4A5A52">Open Mon to Fri 9 to 6, Sat 10 to 5.</p>',
    '<p class="hours-line" style="color:#4A5A52">Open Mon to Fri 9 am to 6 pm, Sat 10 am to 5 pm. Closed Sunday.</p>\n  <p class="hero-rating"><span class="stars" aria-hidden="true">★★★★★</span> 4.9 from 132 Google reviews</p>',
    "hours and rating",
)

# 4. Facts strip: no duplicate stars, no duplicated count, clearer cells.
sub(
    """      <li><strong>4.9</strong><span class="stars" aria-hidden="true">★★★★★</span>132 Google reviews</li>
      <li><strong>3 floors</strong>Hardwood, laminate, vinyl plank</li>
      <li><strong>Unit 21</strong>2575 Dundas St W, Mississauga</li>
      <li><strong>Ozi</strong>Owner, in the showroom</li>""",
    """      <li><strong>3 floor types</strong>Hardwood, laminate, vinyl plank</li>
      <li><strong>Unit 21</strong>2575 Dundas St W, Mississauga</li>
      <li><strong>Stairs and trim</strong>Work named in reviews</li>
      <li><strong>Ozi</strong>Owner, in the store</li>""",
    "facts list",
)

# 5. One eyebrow fewer in the two middle sections, and headings that say something.
sub(
    '<p class="eyebrow">What we sell and fit</p>\n    <h2 id="range-h">Three kinds of floor, sold and installed.</h2>',
    '<h2 id="range-h">Sold and installed by the same crew.</h2>',
    "range heading",
)
sub(
    '<p class="eyebrow">Google reviews</p>\n    <h2 id="rev-h">From Google reviews.</h2>',
    '<h2 id="rev-h">They noticed the stairs.</h2>',
    "reviews heading",
)

# 6. Owner copy: drop the sentence the hero already makes, tie the photo to the text.
sub(
    "<p>Ozi owns OZ FLOORS and works the showroom floor. He helps you choose the board, then his crew installs it. Customers name him in reviews for the detail around stairs, trim and curved walls.</p>",
    "<p>Ozi owns OZ FLOORS and works the showroom floor. The boards on the rack wall are the ones he sells. Customers name him in reviews for the detail around stairs, trim and curved walls.</p>",
    "owner copy",
)

# 7. Stair photo: tighter band, crop on the stair, honest alt text.
sub(
    '<img src="../assets/img/stair.jpg" width="1800" height="2152" alt="Curved oak staircase and matching oak floor in a Mississauga home." fetchpriority="high">',
    '<img src="../assets/img/stair.jpg" width="1800" height="2152" alt="Curved oak staircase and matching oak floor from OZ FLOORS." fetchpriority="high">',
    "stair alt",
)

# 8. Small CSS fixes: visit heading scale, centred nav, star size, photo crops.
css = """
.visit h2{font-size:clamp(36px,4.6vw,66px);margin-top:12px}
.top-in{display:grid;grid-template-columns:1fr auto 1fr}
.brand{justify-self:start}
.nav{justify-self:center}
.top-phone{justify-self:end}
.reviews .rating .stars{font-size:20px}
.hero-rating{margin-top:10px;font-size:16px;color:var(--muted)}
.hero-rating .stars{color:var(--green);letter-spacing:2px;margin-right:6px}
.shot img{height:clamp(320px,52vh,640px);object-position:center 24%}
.owner-grid img{object-position:center 20%}
.quotes .quote{display:flex;flex-direction:column}
.facts li{flex-direction:column;align-items:flex-start;gap:4px}
.quote footer{margin-top:auto;padding-top:16px}
@media (max-width:960px){.top-in{grid-template-columns:1fr auto}}
@media (max-width:560px){.eb-sep{display:none}.eb-line{display:block}}
"""
sub("</style>", css + "</style>", "css append")


# 9. Pass 3: keep each time unbroken on the phone, stair proof under the reviews heading.
sub(
    'Open Mon to Fri 9 am to 6 pm, Sat 10 am to 5 pm. Closed Sunday.',
    'Open Mon to Fri 9&nbsp;am to 6&nbsp;pm, Sat 10&nbsp;am to 5&nbsp;pm. Closed Sunday.',
    "hours nbsp",
)
sub(
    '<p>“Ozi and his crew did an outstanding job.”</p>',
    '<p>“I especially liked the attention to detail in the areas around the stairs and curved walls.”</p>',
    "tom quote",
)
sub(
    '<p class="eyebrow">Flooring store and installer · Mississauga, Ontario</p>',
    '<p class="eyebrow"><span>Flooring store and installer</span><span class="eb-sep"> · </span><span class="eb-line">Mississauga, Ontario</span></p>',
    "hero eyebrow",
)
sub(
    '<section class="wrap shot" aria-label="Staircase and floor in a Mississauga home">',
    '<section class="wrap shot" aria-label="Curved oak staircase and matching oak floor from OZ FLOORS">',
    "shot aria-label",
)

# 10. Pass 4: facts cells stack the same way, plain sub-line.
sub(
    '<li><strong>Stairs and trim</strong>Work named in reviews</li>',
    '<li><strong>Stairs and trim</strong>Curved walls too</li>',
    "facts sub",
)

p.write_text(s)
print("patched4 v2", p)
