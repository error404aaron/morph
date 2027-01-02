# python3 -I scripts/v13-peek.py <out.png> <json> ...
import sys, json, math
from PIL import Image, ImageDraw
S=5; ims=[]
LEAFC=[(120,170,60),(60,140,70),(90,160,60),(70,130,50),(80,150,90),(60,150,80)]
for fn in sys.argv[2:]:
    d=json.load(open(fn)); W,H=d['w'],d['h']
    u=min(1,d.get('sun',200)/230); im=Image.new('RGB',(W*S,H*S),(int(18+70*u),int(20+95*u),int(36+125*u))); q=ImageDraw.Draw(im)
    for i,t in enumerate(d['type']):
        x,y=i%W,i//W; l=d['liq'][i]; z=d['ice'][i]
        c=None
        if t==2: c=(150-int(60*min(1,l*4)),115-int(40*min(1,l*4)),60)
        elif t==1: c=(120,120,130)
        elif t==6: c=(250,130,60)
        elif t==3: c=(150,220,240)
        elif t: c=(200,80,200)
        elif d.get('snow') and d['snow'][i]>.25: c=(235,240,250)
        elif z>.2: c=(200,225,240)
        elif l>.1: c=(40,90+int(40*(1-min(1,l))),170)
        if c: q.rectangle([x*S,y*S,x*S+S-1,y*S+S-1],fill=c)
    N=d['nodes']
    for n in N:
        x,y,p,k,g,leaf,a,ill,kin,ln,form=n
        b=(215,200,170) if k==2 else (120,90,50) if g>.5 else (90,140,60)
        if ill>60: b=(150,120,60)
        if p>=0: q.line([N[p][0]*S,N[p][1]*S,x*S,y*S],fill=b,width=max(1,round(g*2*S)))
    for n in N:
        x,y,p,k,g,leaf,a,ill,kin,ln,form=n
        if k==3:
            r=(1+2.2*ln/255)*S; q.ellipse([x*S-r,y*S-r,x*S+r,y*S+r],fill=(235,120,160))
        elif leaf>0 and k==1:
            t=a*math.pi/128; L=leaf*S; wd=L*(.08 if kin==0 else .22)
            dx,dy=math.cos(t),math.sin(t)
            pts=[(x*S,y*S),(x*S+dx*L*.4-dy*wd,y*S+dy*L*.4+dx*wd),(x*S+dx*L,y*S+dy*L),(x*S+dx*L*.4+dy*wd,y*S+dy*L*.4-dx*wd)]
            c=LEAFC[kin] if ill<60 else (190,160,60)
            q.polygon(pts,fill=c,outline=tuple(v*2//3 for v in c))
    for x,y,k in d.get('drops',[]): q.line([x*S,y*S,x*S,y*S+(2 if k else 9)],fill=(255,255,255) if k else (150,190,240),width=3 if k else 1)
    for x,y,k in d['seeds']: q.ellipse([x*S-4,y*S-4,x*S+4,y*S+4],fill=(255,240,120))
    ims.append(im.resize((W*3,H*3),Image.LANCZOS))
cols=min(4,len(ims)); rows=-(-len(ims)//cols)
s=Image.new('RGB',(cols*390,rows*534),(10,10,12))
for i,im in enumerate(ims): s.paste(im,((i%cols)*390,(i//cols)*534))
s.save(sys.argv[1])
