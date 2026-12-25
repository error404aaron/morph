# usage: sheet.py dir exp view names out.jpg  (full frames side by side, scaled)
import sys, json, os
from PIL import Image, ImageDraw
d, exps, views, names, out = sys.argv[1], sys.argv[2].split(','), sys.argv[3].split(','), sys.argv[4].split(','), sys.argv[5]
meta = json.load(open(os.path.join(d,'shots.json')))
W = int(os.environ.get('W','260'))
rows = [(e,v) for e in exps for v in views]
cells = {}
for r in meta['rows']:
    if r['exp'] in exps and r['view'] in views and r['name'] in names:
        raw = open(os.path.join(d, f"{r['exp']}-{r['view']}-{r['name']}.rgba"),'rb').read()
        im = Image.frombytes('RGBA',(r['w'],r['h']),raw).transpose(Image.FLIP_TOP_BOTTOM).convert('RGB')
        cells[(r['exp'],r['view'],r['name'])] = im
# shots.json lists only the last run; frames from earlier runs into the same folder are read from their files, and a
# missing frame is an error rather than a silent blank cell
for e in exps:
    for v in views:
        for n in names:
            if (e,v,n) in cells: continue
            f = os.path.join(d, f"{e}-{v}-{n}.rgba")
            if not os.path.exists(f): sys.exit(f"missing frame {f}")
            cells[(e,v,n)] = Image.frombytes('RGBA',(780,1688),open(f,'rb').read()).transpose(Image.FLIP_TOP_BOTTOM).convert('RGB')
H = int(1688*W/780)
sheet = Image.new('RGB',(len(names)*(W+6), len(rows)*(H+22)),(20,20,22))
dr = ImageDraw.Draw(sheet)
for j,(e,v) in enumerate(rows):
    for i,n in enumerate(names):
        im = cells.get((e,v,n))
        if im is None: continue
        x,y = i*(W+6), j*(H+22)+20
        sheet.paste(im.resize((W,H), Image.LANCZOS),(x,y))
        dr.text((x+4,y-16), f"{n}  {e} {v}", fill=(230,230,230))
sheet.save(out, quality=88)
