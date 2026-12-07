"""Sisipkan satu entri ke array galeri di gallery.html, urut nomor n.
Pakai: python tools/tambah_galeri.py '<baris JS {n:..., ...},>'
Menolak bila n sudah ada (cegah entri ganda)."""
import re
import sys

baris = sys.argv[1].strip().rstrip(",") + ","
n = int(re.match(r"\{n:(\d+),", baris).group(1))
p = "gallery.html"
L = open(p, encoding="utf-8").read().split("\n")
ada = [(k, int(m.group(1))) for k, l in enumerate(L) if (m := re.match(r"\s*\{n:(\d+),", l))]
assert all(x != n for _, x in ada), f"n:{n} sudah ada"
sebelum = max((k for k, x in ada if x < n), default=ada[0][0] - 1)
L.insert(sebelum + 1, "  " + baris)
open(p, "w", encoding="utf-8").write("\n".join(L))
print(f"n:{n} disisipkan di baris {sebelum + 2}")
