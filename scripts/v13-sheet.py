# python3 -I scripts/v11-sheet.py <dir> <out.jpg> <columns> <scale> name-tick[:label] ...   (stops on a missing frame)
import sys, os
from PIL import Image, ImageDraw, ImageFont
d, out, cols, sc = sys.argv[1], sys.argv[2], int(sys.argv[3]), float(sys.argv[4])
W, H = 780, 1688
w, h, cap = round(W * sc), round((H * 0.80) * sc), 26
names = sys.argv[5:]
rows = -(-len(names) // cols)
sheet = Image.new('RGB', (cols * (w + 6), rows * (h + cap)), (18, 20, 26))
dr = ImageDraw.Draw(sheet)
try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14)
except OSError: font = ImageFont.load_default()
for k, n in enumerate(names):
    f, _, label = n.partition(':')
    p = os.path.join(d, f + '.rgba')
    if not os.path.exists(p): sys.exit('missing frame ' + p)
    im = Image.frombytes('RGBA', (W, H), open(p, 'rb').read()).convert('RGB').transpose(Image.FLIP_TOP_BOTTOM)
    im = im.crop((0, 0, W, int(H * 0.80))).resize((w, h), Image.LANCZOS)
    x, y = (k % cols) * (w + 6), (k // cols) * (h + cap)
    sheet.paste(im, (x, y + cap)); dr.text((x + 6, y + 5), label or f, fill=(225, 230, 240), font=font)
sheet.save(out, quality=88)
print(out, sheet.size)
