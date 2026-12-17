# v4 vs v5 sheet from artifacts/v5/compare. Usage: python3 scripts/v5-sheet.py <dir> <out.jpg>
import sys, os, json
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]
exps = ['crystal-garden','healing-bridge','fire-lattice','replicator-soup','avalanche','selection-pressure']
h4 = {r['id']: r['hash'] for r in json.load(open(os.path.join(d, 'v4.json')))}
h5 = {r['id']: r['hash'] for r in json.load(open(os.path.join(d, 'v5.json')))}
FW, FH, CW = 260, 563, 563
cols = [('v4', '', FW, FH), ('v5', '', FW, FH), ('v4', '-close', CW, CW), ('v5', '-close', CW, CW)]
W = sum(c[2] for c in cols) + 10 * 3 + 20
sheet = Image.new('RGB', (W, (FH + 28) * len(exps) + 10), (12, 14, 18))
dr = ImageDraw.Draw(sheet)
for r, e in enumerate(exps):
    x = 10; y = r * (FH + 28) + 24
    for lab, suf, w, h in cols:
        im = Image.open(os.path.join(d, f'{lab}-{e}{suf}.png')).convert('RGB').resize((w, h), Image.LANCZOS)
        sheet.paste(im, (x, y))
        dr.text((x + 4, y - 18), f'{lab} {e}{" 3x close" if suf else ""}  tick 600  hash {(h4 if lab=="v4" else h5)[e]}', fill=(200, 210, 220))
        x += w + 10
sheet.save(out, quality=88)
print(sheet.size, all(h4[e] == h5[e] for e in exps))
