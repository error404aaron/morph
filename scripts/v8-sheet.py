# Assemble v8 look frames into PNGs and a contact sheet. Usage: python3 -I scripts/v8-sheet.py <dir> <looks> <out.jpg> [crop]
import sys, json, os
from PIL import Image, ImageDraw
d, looks, out = sys.argv[1], [int(x) for x in sys.argv[2].split(',')], sys.argv[3]
meta = json.load(open(os.path.join(d, 'shots.json')))
names = {0: 'v7 (now)', 1: 'A', 2: 'B', 3: 'C'}
exps = []
for r in meta['rows']:
    if r['exp'] not in exps: exps.append(r['exp'])
cells = {}
for r in meta['rows']:
    if r['look'] not in looks: continue
    raw = open(os.path.join(d, f"{r['exp']}-L{r['look']}.rgba"), 'rb').read()
    im = Image.frombytes('RGBA', (r['w'], r['h']), raw).transpose(Image.FLIP_TOP_BOTTOM).convert('RGB')
    im.save(os.path.join(d, f"{r['exp']}-L{r['look']}.png"))
    cells[(r['exp'], r['look'])] = im
W = 300
ex0 = next(iter(cells.values()))
H = int(ex0.height * W / ex0.width)
# crop the middle band (the matter) for the sheet
top, bot = int(H * 0.18), int(H * 0.82)
ch = bot - top
sheet = Image.new('RGB', (W * len(looks) + 8 * (len(looks) - 1), (ch + 26) * len(exps)), (16, 16, 18))
dr = ImageDraw.Draw(sheet)
for j, e in enumerate(exps):
    for i, l in enumerate(looks):
        im = cells.get((e, l))
        if im is None: continue
        t = im.resize((W, H), Image.LANCZOS).crop((0, top, W, bot))
        x, y = i * (W + 8), j * (ch + 26) + 22
        sheet.paste(t, (x, y))
        dr.text((x + 4, y - 18), f"{e} · {names.get(l, l)}", fill=(220, 220, 220))
sheet.save(out, quality=88)
print(out, sheet.size)
