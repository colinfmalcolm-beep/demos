import pathlib, sys

ROOT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/site/looks/oz-floors")

def patch(look, subs, appends=None):
    p = ROOT / look / "index.html"
    s = p.read_text()
    for a, b in subs:
        if a not in s:
            print("MISS", look, a[:70])
        s = s.replace(a, b)
    if appends:
        s = s.replace("</style>", appends + "\n</style>", 1)
    p.write_text(s)

tap = """
.brand{display:inline-flex;align-items:center;min-height:44px}
.nav a{display:inline-flex;align-items:center;min-height:44px}
main a[href^="tel"]:not(.btn),header a[href^="tel"]:not(.btn){display:inline-flex;align-items:center;min-height:44px}
"""
tapextra = "\nmain a[target=\"_blank\"]:not(.btn), footer a, .more{min-height:44px;display:inline-flex;align-items:center}\n"

patch("look-1", [
 (".top{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 0;border-bottom:1.5px solid var(--line)}",
  ".top{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px var(--pad);border-bottom:1.5px solid var(--line)}"),
 (".eyebrow{font-size:13px;letter-spacing:.14em;", ".eyebrow{font-size:16px;letter-spacing:.1em;"),
 (".col .tag{display:block;font-size:13px;font-weight:700;letter-spacing:.14em;", ".col .tag{display:block;font-size:16px;font-weight:700;letter-spacing:.1em;"),
 (".visit h3{font-family:\"Karla\",Arial,sans-serif;font-size:13px;font-weight:700;letter-spacing:.14em;", ".visit h3{font-family:\"Karla\",Arial,sans-serif;font-size:16px;font-weight:700;letter-spacing:.1em;"),
 (".quote footer{margin-top:18px;font-size:15px;letter-spacing:.04em;color:#D8CBB4}", ".quote footer{margin-top:18px;font-size:16px;letter-spacing:.02em;color:#D8CBB4}"),
 ("footer.foot{border-top:1.5px solid var(--line);padding:26px 0 40px;font-size:15px;", "footer.foot{border-top:1.5px solid var(--line);padding:26px var(--pad) 40px;font-size:16px;"),
], tap + tapextra)

patch("look-2", [
 (".eyebrow{font-size:13px;font-weight:600;letter-spacing:.18em;", ".eyebrow{font-size:16px;font-weight:600;letter-spacing:.12em;"),
 (".facts li{font-size:15px;letter-spacing:.02em;color:var(--muted)}", ".facts li{font-size:16px;letter-spacing:.02em;color:var(--muted)}"),
 (".visit h3{font-size:13px;font-weight:600;letter-spacing:.18em;", ".visit h3{font-size:16px;font-weight:600;letter-spacing:.12em;"),
 (".quote footer{margin-top:18px;font-size:15px;color:#5A4E40}", ".quote footer{margin-top:18px;font-size:16px;color:#5A4E40}"),
 ("footer.foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding:26px 0 40px;font-size:15px;", "footer.foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding:26px var(--pad) 40px;font-size:16px;"),
 ("background:linear-gradient(180deg,rgba(23,18,15,.78) 0%,rgba(23,18,15,.28) 34%,rgba(23,18,15,.86) 86%)", "background:linear-gradient(180deg,rgba(23,18,15,.82) 0%,rgba(23,18,15,.34) 30%,rgba(23,18,15,.92) 76%)"),
 (".visit .note{font-size:16px}", ".visit .note{font-size:16px}\n.visit-grid > div:first-child .btn{flex:1 1 auto}"),
], tap + tapextra)

patch("look-3", [
 (".top-in{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px 0}", ".top-in{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px var(--pad)}"),
 (".eyebrow{font-family:\"Figtree\",Arial,sans-serif;font-size:13px;font-weight:600;letter-spacing:.18em;", ".eyebrow{font-family:\"Figtree\",Arial,sans-serif;font-size:16px;font-weight:600;letter-spacing:.1em;"),
 (".strip span{display:block;font-size:15px;color:var(--muted);line-height:1.35}", ".strip span{display:block;font-size:16px;color:var(--muted);line-height:1.35}"),
 (".sell-cols .num{display:block;font-family:\"Hanken\",Arial,sans-serif;font-weight:500;font-size:15px;letter-spacing:.16em;", ".sell-cols .num{display:block;font-family:\"Hanken\",Arial,sans-serif;font-weight:500;font-size:16px;letter-spacing:.1em;"),
 (".quote footer{margin-top:18px;font-size:15px;color:rgba(246,237,228,.82)}", ".quote footer{margin-top:18px;font-size:16px;color:rgba(246,237,228,.82)}"),
 (".visit h3{font-family:\"Figtree\",Arial,sans-serif;font-size:13px;font-weight:600;letter-spacing:.18em;", ".visit h3{font-family:\"Figtree\",Arial,sans-serif;font-size:16px;font-weight:600;letter-spacing:.1em;"),
 (".foot-in{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;font-size:15px;", ".foot-in{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;font-size:16px;"),
 ("<section class=\"paper\" id=\"visit\" aria-labelledby=\"visit-h\">", "<section class=\"paper visit\" id=\"visit\" aria-labelledby=\"visit-h\">"),
 ("  .top-in{padding:14px 0}", "  .top-in{padding:12px var(--pad)}"),
], tap + tapextra)

patch("look-4", [
 (".hero{text-align:center;padding:clamp(40px,5.6vw,84px) 0 clamp(30px,3.6vw,48px)}", ".hero{text-align:center;padding:clamp(40px,5.6vw,84px) var(--pad) clamp(30px,3.6vw,48px)}"),
 (".eyebrow{font-size:13px;font-weight:600;letter-spacing:.16em;", ".eyebrow{font-size:16px;font-weight:600;letter-spacing:.1em;"),
 (".brand small{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}\n", ""),
 ("<b>OZ FLOORS</b><small>Mississauga, Ontario</small>", "<b>OZ FLOORS</b>"),
 ("  .brand small{display:none}\n", ""),
 (".quote footer{margin-top:16px;font-size:15px;color:var(--muted)}", ".quote footer{margin-top:16px;font-size:16px;color:var(--muted)}"),
 (".visit h3{font-size:13px;font-weight:600;letter-spacing:.16em;", ".visit h3{font-size:16px;font-weight:600;letter-spacing:.1em;"),
 (".foot-in{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;font-size:15px;", ".foot-in{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;font-size:16px;"),
], tap + tapextra)

patch("look-5", [
 (".top-in{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 0}", ".top-in{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px var(--pad)}"),
 (".eyebrow{font-size:13px;font-weight:600;letter-spacing:.2em;", ".eyebrow{font-size:16px;font-weight:600;letter-spacing:.12em;"),
 ("  .top-in{padding:14px 0}", "  .top-in{padding:12px var(--pad)}"),
 ("style=\"min-height:46px;padding:0 18px;font-size:15px\"", "style=\"min-height:46px;padding:0 16px;font-size:16px\""),
 (".quote footer{margin-top:16px;font-size:15px;color:#3F5A4E}", ".quote footer{margin-top:16px;font-size:16px;color:#3F5A4E}"),
 (".visit h3{font-size:13px;font-weight:600;letter-spacing:.2em;", ".visit h3{font-size:16px;font-weight:600;letter-spacing:.12em;"),
 (".foot-in{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;font-size:15px;", ".foot-in{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;font-size:16px;"),
 ("<h1 id=\"h1\"><span>Floors sold</span><span>and laid in</span><span>Mississauga.</span></h1>", "<h1 id=\"h1\"><span>Floors sold </span><span>and laid in </span><span>Mississauga.</span></h1>"),
], tap + tapextra)

print("patched", ROOT)
