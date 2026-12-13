# Pakai: python tools/cek_kembar.py <landing.html> <landing.html>... [--batas 40]
# Mencari deretan baris yang sama persis antar landing (bagian tengah hasil salin). Keluar 1 bila ada yang > batas.
import sys
from difflib import SequenceMatcher
from itertools import combinations


def baris(path):
    with open(path, encoding='utf-8') as f:
        return [t for t in (x.strip() for x in f) if t]


arg = sys.argv[1:]
batas = 40
if '--batas' in arg:
    i = arg.index('--batas')
    batas = int(arg[i + 1])
    del arg[i:i + 2]
assert len(arg) >= 2, 'butuh minimal 2 berkas'
isi = {p: baris(p) for p in arg}
gagal = 0
for a, b in combinations(arg, 2):
    m = SequenceMatcher(None, isi[a], isi[b], autojunk=False)
    blok = m.get_matching_blocks()
    panjang = max(x.size for x in blok)
    sama = sum(x.size for x in blok) / min(len(isi[a]), len(isi[b]))
    if panjang > batas:
        gagal += 1
    print('%-4s %s <> %s: deretan terpanjang %d baris, %d%% baris sama' % (
        'GAGAL' if panjang > batas else 'ok', a.split('/')[-2], b.split('/')[-2], panjang, round(sama * 100)))
print('gagal =', gagal)
sys.exit(1 if gagal else 0)
