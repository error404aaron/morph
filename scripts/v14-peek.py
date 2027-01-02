# python3 -I scripts/v14-peek.py <out.png> <json> ...
import sys, json, colorsys
from PIL import Image, ImageDraw
S=3; ims=[]
for fn in sys.argv[2:]:
    d=json.load(open(fn)); W,H=d['w'],d['h']; im=Image.new('RGB',(W*S,H*S),(26,32,48)); q=ImageDraw.Draw(im)
    top=max([1]+d['pot'])
    for i,t in enumerate(d['type']):
        x,y=i%W,i//W; c=None; l=d['liq'][i]
        if t==1 and d['frame'][i]: u=min(1,d['pot'][i]/top); s=min(1,d['str'][i]/512); c=(int(90+160*u),int(70+110*s),int(120-60*u))
        elif t==1: c=(95,98,104)
        elif t==2: c=(120,92,55)
        elif t==4: c=(80,200,180)
        elif t==3: c=(150,220,240)
        elif t==6: c=(255,120,40)
        elif t==5: g=d['gene'][i]; c=tuple(int(v*255) for v in colorsys.hsv_to_rgb((((g>>3)&3)*.25+(g&3)*.06)%1,.75,.6+.1*(g>>5)))
        elif l>.1: c=(40,100,180)
        if c: q.rectangle([x*S,y*S,x*S+S-1,y*S+S-1],fill=c)
        v=d['web'][i]
        if v>150: a=min(1,v/3500); q.rectangle([x*S,y*S,x*S+S-1,y*S+S-1],fill=(int(120+135*a),int(92+140*a),int(55+70*a)))
        b=d['brk'][i]
        if d['frame'][i] and b&1: q.line([x*S+S-1,y*S,x*S+S-1,y*S+S-1],fill=(0,0,0))
        if d['frame'][i] and b&2: q.line([x*S,y*S+S-1,x*S+S-1,y*S+S-1],fill=(0,0,0))
    for a,b,x,y,k,leaf in d['nodes']: q.line([a*S,b*S,x*S,y*S],fill=(210,195,165) if k==2 else (90,160,70),width=1+(leaf>2))
    ims.append(im)
cols=min(4,len(ims)); rows=-(-len(ims)//cols); s=Image.new('RGB',(cols*390,rows*534),(8,8,10))
for i,im in enumerate(ims): s.paste(im,((i%cols)*390,(i//cols)*534))
s.save(sys.argv[1])
