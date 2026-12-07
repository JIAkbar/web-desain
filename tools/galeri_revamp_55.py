"""Arahkan entri galeri <slug> ke berkas -revamp yang sudah ada (pola 06/15/86)."""
import re, sys, os
g = open("gallery.html", encoding="utf-8").read()
for slug in sys.argv[1:]:
    d = f"templates/{slug}"
    rv = [f for f in os.listdir(d) if f.endswith("-revamp.html")]
    assert len(rv) == 1, (slug, rv)
    rvp = f"{d}/{rv[0]}"
    pat = re.compile(r'(\{n:\s*\d+,\s*slug:")' + re.escape(slug) + r'(",\s*title:")([^"]*)(",\s*cats:\[)([^\]]*)(\],\s*path:")[^"]*(")')
    m = pat.search(g)
    assert m, ("galeri", slug)
    cats = m.group(5) if '"shadcn"' in m.group(5) else '"shadcn",' + m.group(5)
    judul = m.group(3).split(" — ")[0] + " — revamp · shadcn/ui"
    g = g[:m.start()] + m.group(1) + slug + "-revamp" + m.group(2) + judul + m.group(4) + cats + m.group(6) + rvp + m.group(7) + g[m.end():]
    assert os.path.exists(f"thumbnails/{slug}-revamp.webp"), ("thumbnail", slug)
    print("ok", slug, rvp)
open("gallery.html", "w", encoding="utf-8", newline="").write(g)
