"""#57 A: pulihkan landing lama dari 45a8098, hasil revamp jadi -revamp.html, galeri + thumbnail ikut."""
import subprocess, sys, re, os, shutil
BASE = "45a8098"
slugs = sys.argv[1:]
g = open("gallery.html", encoding="utf-8").read()
for slug in slugs:
    d = f"templates/{slug}"
    htmls = [f for f in os.listdir(d) if f.endswith(".html") and "-revamp" not in f]
    assert len(htmls) == 1, (slug, htmls)
    f = f"{d}/{htmls[0]}"
    rv = f[:-5] + "-revamp.html"
    assert not os.path.exists(rv), rv
    shutil.copyfile(f, rv)
    old = subprocess.run(["git", "show", f"{BASE}:{f}"], capture_output=True, check=True).stdout
    open(f, "wb").write(old)
    th, thr = f"thumbnails/{slug}.webp", f"thumbnails/{slug}-revamp.webp"
    if os.path.exists(th):
        shutil.copyfile(th, thr)
        oldt = subprocess.run(["git", "show", f"{BASE}:{th}"], capture_output=True)
        if oldt.returncode == 0:
            open(th, "wb").write(oldt.stdout)
    # galeri: entri slug lama jadi revamp
    pat = re.compile(r'(\{n:\d+, slug:")' + re.escape(slug) + r'(", title:"[^"]*", cats:\[)([^\]]*)(\], path:")' + re.escape(f) + '"')
    m = pat.search(g)
    assert m, ("galeri", slug)
    cats = m.group(3)
    if '"shadcn"' not in cats:
        cats = '"shadcn",' + cats
    g = g[:m.start()] + m.group(1) + slug + "-revamp" + m.group(2) + cats + m.group(4) + rv + '"' + g[m.end():]
    print("ok", slug, rv)
open("gallery.html", "w", encoding="utf-8", newline="").write(g)
