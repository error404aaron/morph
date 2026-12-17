# Compare sheet: per experiment, columns A/B/C, rows overview/macro/orbit. Usage: python3 v4-sheet.py <dir> <out.png> [exps]
import sys, os
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]
exps = sys.argv[3].split(',') if len(sys.argv) > 3 else ['crystal-garden','healing-bridge','fire-lattice','replicator-soup','avalanche','selection-pressure']
styles = [('metal','A metal'),('organic','B organic'),('nano','C nano')]
views = ['', '-macro', '-orbit']
W, H = 260, 563
sheet = Image.new('RGB', (W*3*len(views) + 20, (H+24)*len(exps) + 10), (12,14,18))
dr = ImageDraw.Draw(sheet)
for r, e in enumerate(exps):
    for si, (s, lab) in enumerate(styles):
        for vi, v in enumerate(views):
            p = os.path.join(d, f'{s}-{e}{v}.png')
            if not os.path.exists(p): continue
            im = Image.open(p).convert('RGB').resize((W, H), Image.LANCZOS)
            x = (vi*3 + si) * W + vi * 10
            y = r * (H + 24) + 22
            sheet.paste(im, (x, y))
            dr.text((x + 4, y - 16), f'{lab} {e}{v}', fill=(200,210,220))
sheet.save(out)
print(sheet.size)
