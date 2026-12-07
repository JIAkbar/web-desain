"""Sanggahan pemeriksa 1: buang padding pembungkus Carousel (kit sudah memberi px-12)."""
import re, glob, sys
lewati = re.compile(r'templates/(0[1-8]|1(7[89]|8[0-9]|90))-[^/]+/template-[^/]*(?<!-revamp)\.html$')
lewati_agen = ('templates/04-', 'templates/185-', 'templates/187-', 'templates/188-', 'templates/189-', 'templates/190-')
ubah = 0; berkas = []
for p in sorted(glob.glob('templates/*/*.html')):
    p = p.replace('\\', '/')
    if lewati.search(p) or p.startswith(lewati_agen):
        continue
    L = open(p, encoding='utf-8').read().split('\n')
    n0 = ubah
    for i, l in enumerate(L):
        if '<${Carousel}' not in l:
            continue
        for j in range(max(0, i - 2), i + 1):
            s = L[j]
            m = re.search(r'<div className="([^"]*)"', s)
            if not m or (j == i and s.index('<div') > s.index('<${Carousel}')):
                continue
            cls = m.group(1).split()
            baru = [c for c in cls if not re.fullmatch(r'(sm:|md:)?px-1[0-4]', c)]
            if baru != cls:
                isi = ' '.join(baru)
                L[j] = s[:m.start()] + ('<div className="%s"' % isi if isi else '<div') + s[m.end():]
                ubah += 1
    if ubah != n0:
        open(p, 'w', encoding='utf-8', newline='').write('\n'.join(L)); berkas.append(p.split('/')[1])
print('diubah', ubah, 'baris di', len(berkas), 'berkas:', ' '.join(berkas))
