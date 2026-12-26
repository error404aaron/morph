"""One row per scene, one column per ladder step, every frame scaled to the same size as the phone shows it.
Usage: python3 scripts/v10-ladder-sheet.py <dir> <out.png> [exp,exp,..] [cell width]. Fails when a frame is missing."""
import sys, os, re, math
import numpy as np
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]
fs = [f for f in os.listdir(d) if f.endswith('.rgba')]
exps = sys.argv[3].split(',') if len(sys.argv) > 3 else sorted({f.split('-default-')[0] for f in fs})
W = int(sys.argv[4]) if len(sys.argv) > 4 else 300
names = sorted({f.split('-default-')[1][:-5] for f in fs})
H = round(W * 844 / 390)
S = Image.new('RGB', (W * len(names), (H + 18) * len(exps)), (20, 20, 20)); D = ImageDraw.Draw(S)
for j, e in enumerate(exps):
    base = None
    for i, n in enumerate(names):
        b = np.fromfile(f'{d}/{e}-default-{n}.rgba', np.uint8)
        k = math.sqrt(b.size / 4 / (390 * 844)); w = round(390 * k); h = b.size // 4 // w
        im = Image.fromarray(b.reshape(h, w, 4)[::-1, :, :3].copy()).resize((390, 844), Image.BICUBIC)
        a = np.asarray(im).astype(float)
        if base is None: base = a
        S.paste(im.resize((W, H), Image.LANCZOS), (i * W, j * (H + 18) + 18))
        D.text((i * W + 4, j * (H + 18) + 3), f'{e} {n}  diff {np.abs(a - base).mean():.1f}', fill=(255, 255, 255))
S.save(out)
