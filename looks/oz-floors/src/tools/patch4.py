import pathlib, sys

ROOT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/site/looks/oz-floors")
p = ROOT / "look-4" / "index.html"
s = p.read_text()

# 1. Owner photo: storefront out, rack close-up in (same crop and grade).
old = '    <img src="../assets/img/storefront.jpg" width="1800" height="1227" alt="The OZ FLOORS storefront at 2575 Dundas St W, Unit 21, Mississauga." loading="lazy">'
new = '    <img src="../assets/img/racks-close.jpg" width="1400" height="1625" alt="Rows of hardwood, laminate and luxury vinyl plank sample boards on the rack wall at OZ FLOORS." loading="lazy">'
if old in s:
    s = s.replace(old, new)
elif new not in s:
    raise SystemExit("owner img not found")

# 2. Phone layout: hero on the same left margin as the rest of the page.
old2 = """@media (max-width:560px){
  body{font-size:17px}
  .hero{padding-top:26px}
  .hero .actions .btn,.visit .actions .btn{flex:1 1 100%}
  .shot img{height:360px}
}"""
new2 = """@media (max-width:560px){
  body{font-size:17px}
  .hero{padding-top:26px;text-align:left}
  .hero h1{margin-left:0;margin-right:0;max-width:none}
  .hero .lead{margin-left:0;margin-right:0;max-width:none}
  .hero .actions{justify-content:flex-start}
  .hero .actions .btn,.visit .actions .btn{flex:1 1 100%}
  .shot img{height:360px}
  .owner-grid img{aspect-ratio:6/5;object-position:center 46%}
}"""
if old2 in s:
    s = s.replace(old2, new2)
elif "text-align:left}" not in s:
    raise SystemExit("phone media block not found")

# 3. Reviews heading no longer repeats the eyebrow above it.
old3 = '<h2 id="rev-h">From Google reviews.</h2>'
new3 = '<h2 id="rev-h">What customers say.</h2>'
if old3 in s:
    s = s.replace(old3, new3)
elif new3 not in s:
    raise SystemExit("reviews h2 not found")

p.write_text(s)
print("patched4", p)
