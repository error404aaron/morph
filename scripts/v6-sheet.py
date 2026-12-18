# v5 vs v6 sheet: v5 frames from v5's qualification (artifacts/v5/compare, jpg) next to v6 frames (artifacts/v6/compare, jpg).
# Usage: python3 scripts/v6-sheet.py [out.jpg]
import sys, os, json
from PIL import Image, ImageDraw
d5, d6 = 'artifacts/v5/compare', 'artifacts/v6/compare'
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(d6, 'compare-v5-v6.jpg')
exps = ['crystal-garden','healing-bridge','fire-lattice','replicator-soup','avalanche','selection-pressure']
h5 = {r['id']: r['hash'] for r in json.load(open(os.path.join(d5, 'v5.json')))}
h6 = {r['id']: r['hash'] for r in json.load(open(os.path.join(d6, 'v6.json')))}
FW, FH, CW = 260, 563, 563
cols = [('v5', '', FW, FH), ('v6', '', FW, FH), ('v5', '-close', CW, CW), ('v6', '-close', CW, CW)]
W = sum(c[2] for c in cols) + 10 * 3 + 20
sheet = Image.new('RGB', (W, (FH + 28) * len(exps) + 10), (12, 14, 18))
dr = ImageDraw.Draw(sheet)
for r, e in enumerate(exps):
    x = 10; y = r * (FH + 28) + 24
    for lab, suf, w, h in cols:
        f = os.path.join(d5, f'v5-{e}{suf}.jpg') if lab == 'v5' else os.path.join(d6, f'v6-{e}{suf}.jpg')
        im = Image.open(f).convert('RGB').resize((w, h), Image.LANCZOS)
        sheet.paste(im, (x, y))
        dr.text((x + 4, y - 18), f'{lab} {e}{" 3x close" if suf else ""}  tick 600  hash {(h5 if lab=="v5" else h6)[e]}', fill=(200, 210, 220))
        x += w + 10
sheet.save(out, quality=88)
print(sheet.size, 'hashes equal:', all(h5[e] == h6[e] for e in exps))
