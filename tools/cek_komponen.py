# Pakai: python tools/cek_komponen.py <landing.html>...
# Acuan = keluarga komponen kit shadcn yang dipakai 216 + 217 (66 komponen resmi). Keluar 1 bila ada yang kurang.
import re, sys

ACUAN = ['templates/216-suratwarga/template-suratwarga.html',
         'templates/217-lumbungperkakas/template-lumbungperkakas.html']
MODUL = r'(?:K|P|AI)'
AKAR = """Accordion Alert AlertDialog AspectRatio Attachment Avatar Badge Breadcrumb Bubble Button ButtonGroup Calendar Card
Carousel Chart Checkbox CodeBlock Collapsible Combobox Command ContextMenu DataTable DatePicker Dialog Direction Drawer
DropdownMenu Empty Field HoverCard Input InputGroup InputOTP Item Kbd Label Marker Menubar Message MessageScroller
NativeSelect NavigationMenu Pagination PasswordInput Popover Progress Questionnaire RadioGroup Resizable ScrollArea Select
Separator Sheet Sidebar Skeleton Slider Spinner Switch Table Tabs Textarea Toaster Toggle ToggleGroup Tooltip Trace
Typography""".split()


def dipakai(path):
    s = open(path, encoding='utf-8').read()
    nama = set(re.findall(r'\b%s\.([A-Za-z]\w*)' % MODUL, s))
    for isi in re.findall(r'(?:const|let)\s*\{([^}]*)\}\s*=\s*%s\b' % MODUL, s):
        # nama yang cuma dibongkar dari kit tapi tidak pernah dipakai tidak dihitung
        nama |= {n for n in (x.strip().split(':')[0] for x in isi.split(','))
                 if n and len(re.findall(r'\b%s\b' % n, s)) > 1}
    if 'toast' in nama:
        nama.add('Toaster')
    hasil = set()
    for n in nama:
        cocok = [a for a in AKAR if n.startswith(a)]
        if cocok:
            hasil.add(max(cocok, key=len))
    # bagian dalam yang dipakai lewat induknya
    for induk, isi in (('DatePicker', 'Calendar'), ('DataTable', 'Table'), ('ToggleGroup', 'Toggle')):
        if induk in hasil:
            hasil.add(isi)
    return hasil


acuan = dipakai(ACUAN[0]) | dipakai(ACUAN[1])
assert len(acuan) >= 60, 'acuan terbaca %d komponen' % len(acuan)
gagal = 0
for p in sys.argv[1:]:
    kurang = sorted(acuan - dipakai(p))
    gagal += bool(kurang)
    print(p, 'acuan', len(acuan), 'kurang', len(kurang), ' '.join(kurang))
print('gagal =', gagal)
sys.exit(1 if gagal else 0)
