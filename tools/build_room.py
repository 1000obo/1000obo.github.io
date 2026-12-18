"""
Rebuilds the room for the pixel-art CV.

  python tools/build_room.py        (needs: pip install pillow numpy scipy)

What it writes (into ../assets/room):
  background.png       the whole room with all furniture baked in
  highlights/<id>.png  the yellow hover outline for each clickable object
  layers/<name>.png    furniture redrawn in front of Ines when she walks behind it
  room.js              positions, colliders and interaction spots used by js/game.js

To move something: change its x / bottom-y in the LAYOUT section below,
update its collider box (cols) and interaction spot (spots), then run this again.
Sprites cut from your asset packs live in tools/sprites/c_<name>.png.
The globe, arcade, diplomas and trophies are drawn in code (see "custom sprites").
"""
import os
HERE=os.path.dirname(os.path.abspath(__file__))
ROOT=os.path.dirname(HERE)
from PIL import Image,ImageDraw
import numpy as np,json,base64,io
from scipy import ndimage
OUT='#000000'
def outline(im,col=OUT):
    a=np.array(im);m=a[:,:,3]>0
    pad=np.pad(a,((1,1),(1,1),(0,0)));mp=np.pad(m,1)
    d=ndimage.binary_dilation(mp,structure=np.array([[0,1,0],[1,1,1],[0,1,0]]))
    edge=d&~mp;c=tuple(int(col[i:i+2],16) for i in (1,3,5))
    pad[edge]=(*c,255);return Image.fromarray(pad)
def fromstr(rows,pal):
    w=max(len(r) for r in rows);im=Image.new('RGBA',(w,len(rows)))
    for y,r in enumerate(rows):
        for x,ch in enumerate(r):
            if ch!='.':im.putpixel((x,y),tuple(int(pal[ch][i:i+2],16) for i in (1,3,5))+(255,))
    return im
L=lambda f:Image.open(os.path.join(HERE,'sprites',f'c_{f}.png'))
W,H=480,216
bg=Image.new('RGBA',(W,H))
d=ImageDraw.Draw(bg)
# floor + wall
d.rectangle([0,0,W,H],fill='#c46a2c')
for y in range(112,H,14):
    d.line([0,y,W,y],fill='#b25d24')
    off=(y//14)%2*24
    for x in range(off,W,48):d.line([x,y,x,y+13],fill='#b25d24')
d.rectangle([0,0,W,107],fill='#f2eae4')
for x in range(2,W,8):d.line([x+3,0,x+3,107],fill='#ffffff')
d.rectangle([0,108,W,108],fill='#ca9d42');d.rectangle([0,109,W,110],fill='#ba8e34');d.rectangle([0,111,W,111],fill='#8e640d')
# shadow below baseboard
d.rectangle([0,112,W,113],fill='#a9551f')
objs={};layers=[]
def put(name,im,x,y,obj=None,bake=True):
    if bake: bg.alpha_composite(im,(x,y))   # bake=False: drawn live by the game instead (animated toys)
    if obj:
        m=np.zeros((H,W),bool);a=np.array(im)[:,:,3]>0
        hh,ww=a.shape;m[y:y+hh,x:x+ww]|=a[:max(0,min(hh,H-y)),:max(0,min(ww,W-x))]
        objs.setdefault(obj,np.zeros((H,W),bool));objs[obj]|=m
def bottom(im,x,by,obj=None,name=''):put(name,im,x,by-im.height,obj)
# --- custom sprites ---
pal={'o':'#ec7a27','O':'#c85f17','t':'#4f9cb0','T':'#3a7d8f','y':'#e0b04a','Y':'#b8862a','w':'#f6efe2','W':'#d8cfc0','k':'#2b1d14','g':'#7cae4a','G':'#5c8f38','b':'#3f8fc4','B':'#2f6f9e','l':'#7fc0e6','r':'#8a5530','R':'#6a3d20','s':'#c8ccd4','S':'#9aa0ac','p':'#e85a6a','m':'#9fe3c8','v':'#7a5aa8','x':'#555a66'}
def diploma(seal):
    rows=["rrrrrrrrrrrrrrrr","rRRRRRRRRRRRRRRr","rRwwwwwwwwwwwwRr","rRwwwwwwwwwwwwRr","rRwwWWWWWWWWwwRr","rRwwwwwwwwwwwwRr","rRwwWWWWWWWWwwRr","rRwwwwwwwwwwwwRr","rRwwWWWWWWwwwwRr","rRwwwwwwwwwwwwRr","rRwwwwwwwwwwwwRr","rRwwwwwwwSSSwwRr","rRwwWWWwwS..SwRr","rRwwwwwwwSSSwwRr","rRwwwwwwwwwwwwRr","rRRRRRRRRRRRRRRr","rrrrrrrrrrrrrrrr"]
    rows=[r.replace('S',seal).replace('.',seal) for r in rows];return outline(fromstr(rows,pal))
def globe():
    im=Image.new('RGBA',(21,26));dd=ImageDraw.Draw(im)
    dd.ellipse([1,1,19,19],fill='#3f8fc4')
    for (x,y,w,h) in [(4,4,6,4),(6,8,3,5),(12,5,4,3),(13,9,4,6),(5,14,3,2)]:dd.rectangle([x,y,x+w,y+h],fill='#7cae4a')
    dd.rectangle([13,10,14,12],fill='#5c8f38');dd.rectangle([5,5,6,6],fill='#a6d06a')
    dd.point([(6,3),(5,4),(4,5)],fill='#9fd0ee')
    dd.arc([0,0,20,20],200,340,fill='#e0b04a')
    dd.rectangle([9,20,11,22],fill='#8a5530');dd.rectangle([5,23,15,25],fill='#8a5530');dd.rectangle([5,25,15,25],fill='#6a3d20')
    return outline(im)
def arcade():
    rows=[]
    rows+=["..oooooooooooooooooooooooo..",".oOOOOOOOOOOOOOOOOOOOOOOOOo.",".oOyyyyyyyyyyyyyyyyyyyyyyOo.",".oOywwkwwkwwwkkwkwwkwkwwyOo.",".oOyyyyyyyyyyyyyyyyyyyyyyOo.",".oOOOOOOOOOOOOOOOOOOOOOOOOo."]
    rows+=[".tTkkkkkkkkkkkkkkkkkkkkkkTt."]*1
    scr=[".tTkBBBBBBBBBBBBBBBBBBBBkTt."]*16
    rows+=scr
    B=".tT"+"t"*22+"Tt."
    rows+=[".tTkkkkkkkkkkkkkkkkkkkkkkTt.",".tTTTTTTTTTTTTTTTTTTTTTTTTt.","tRRrrrrrrrrrrrrrrrrrrrrrrRRt","tRRRRRRRRRRRRRRRRRRRRRRRRRRt"]
    rows+=[B]*16
    rows+=[".tTtttttttyyyyyytttttttttTt.",".tTtttttttyOkkOytttttttttTt.",".tTtttttttyyyyyytttttttttTt."]
    rows+=[B]*3
    rows+=[".kkkkkkkkkkkkkkkkkkkkkkkkkk."]
    im=fromstr(rows,pal);dd=ImageDraw.Draw(im)
    # screen pixels
    for (x,y,c) in [(6,10,'#ffe08a'),(10,14,'#ec7a27'),(16,11,'#9fe3c8'),(20,16,'#e85a6a'),(8,18,'#ffffff'),(14,19,'#ffe08a'),(19,9,'#ffffff')]:
        dd.rectangle([x,y,x+1,y+1],fill=c)
    dd.rectangle([5,21,22,21],fill='#9fe3c8')
    # controls on panel row (y ~26)
    dd.rectangle([7,23,8,26],fill='#555a66');dd.rectangle([6,22,9,23],fill='#e85a6a')
    dd.rectangle([15,25,16,26],fill='#e0b04a');dd.rectangle([19,25,20,26],fill='#9fe3c8');dd.rectangle([23,25,24,26],fill='#ec7a27')
    return outline(im)
def trophies():
    cup=["yyyyyyyyy","yYyyyyyyy","yyyyyyyyy",".yyyyyyy.","..yyyyy..","...YyY...","....y....","...YYY...",".rrrrrrr.",".RRRRRRR."]
    med=["..t...t..","..t...t..","...t.t...","....s....","...sss...","..sssSs..","..ssSss..","...sss...",".rrrrrrr.",".RRRRRRR."]
    scroll=[".wwwwwww.","wwWWWWWww","wwwwwwwww","wwWWWWwww","wwwwwwwww","wwWWWWWww","wwwwpwwww","...ppp...",".rrrrrrr.",".RRRRRRR."]
    ims=[outline(fromstr(x,pal)) for x in (cup,med,scroll)]
    return ims
# --- layout ---
groups={};cols=[];spots={}
def gput(grp,im,x,y,obj=None,bake=True):
    put('',im,x,y,obj,bake)
    if grp:
        groups.setdefault(grp,[]).append((im,x,y))
def gbottom(grp,im,x,by,obj=None,bake=True):gput(grp,im,x,by-im.height,obj,bake)
FLOOR=112
# wall items
gbottom(None,L('door'),12,111,'contact');spots['contact']=(30,122)
for i,(k,c) in enumerate([('bsc','y'),('msc','o'),('phd','t')]):
    put(k,diploma(c),104+i*21,30,k);spots[k]=(113+i*21,136)
put('wb',L('wb'),238,40,'teach');spots['teach']=(255,122)
put('cork',L('cork'),320,34,'board');spots['board']=(342,122)
# rug (floor decal)
rug=L('rug');rug=rug.resize((rug.width*2,rug.height),Image.NEAREST);put('rug',rug,178,148)
# floor furniture against the wall
gbottom('shelf',L('shelf'),56,126,'pubs');cols.append([58,FLOOR,44,126-FLOOR]);spots['pubs']=(78,134)
gbottom('desk',L('desk'),182,130,'skills');gbottom('desk',L('pc'),186,97,'skills');gbottom('desk',L('tower'),216,94,'skills')
cols.append([183,FLOOR,44,130-FLOOR])
gbottom('chair',L('chair'),187,146,'skills');cols.append([193,138,24,8]);spots['skills']=(205,154)
# printer on the floor left of the desk: a toy that 'prints' the CV (drawn live by the game)
gbottom('printer',L('printer'),152,130,'printer',bake=False);cols.append([153,FLOOR,24,130-FLOOR])
gbottom('globe',L('stool'),284,130,'research');gbottom('globe',globe(),284,104,'research');cols.append([285,FLOOR,18,130-FLOOR]);spots['research']=(294,138)
gbottom('side',L('sideboard'),372,130,'awards')
t=trophies();gbottom('side',t[0],376,101,'awards');gbottom('side',t[1],389,101,'awards');gbottom('side',t[2],402,101,'awards')
cols.append([373,FLOOR,40,130-FLOOR]);spots['awards']=(393,138)
gbottom('arcade',arcade(),428,136,'projects');cols.append([429,FLOOR,28,136-FLOOR]);spots['projects']=(443,144)
# corner decor on the floor: 'toys' — clickable just for fun (plant sways, lamp switches on/off),
# not baked into the background because the game animates them
TOYS={'plant','lamp','clock','art','art1','art2','art3','printer'}
# clock: hands painted out (the game draws the hands; a click makes the second hand tick)
_c=np.array(L('clock'));_lt=_c[4,6].copy();_wh=_c[13,9].copy()
for _y in range(18):
    for _x in range(18):
        if (_x-8.5)**2+(_y-8.5)**2<5.6**2: _c[_y,_x]=_wh if _x+_y>18 else _lt
gput('clock',Image.fromarray(_c),21,22,'clock',bake=False)
# paintings: one clickable object ('art', one outline), three frames that each swing a little
_f=L('frames')
for _i,(_a,_b) in enumerate([(0,18),(21,39),(42,60)]):
    gput(f'art{_i+1}',_f.crop((_a,0,_b,_f.height)),402+_a,20,'art',bake=False)
gbottom('plant',L('plant'),14,206,'plant',bake=False);cols.append([20,196,20,10])
gbottom('lamp',L('lamp'),440,206,'lamp',bake=False);cols.append([448,198,22,8])

# frame border like reference
d=ImageDraw.Draw(bg)
for i,c in enumerate(['#2b2b2b','#8a8a8a','#a8a8a8','#a8a8a8','#2b2b2b']):
    d.rectangle([i,i,W-1-i,H-1-i],outline=c)
# rug is drawn after objects; reposition: we want rug under everything -> redo ordering simply: rug before characters is fine (floor).

# ---------------- export ----------------
OUTD=os.path.join(ROOT,'assets','room')
os.makedirs(os.path.join(OUTD,'highlights'),exist_ok=True);os.makedirs(os.path.join(OUTD,'layers'),exist_ok=True)
bg.save(os.path.join(OUTD,'background.png'))
objects={};toys={}
for k,m in objs.items():
    m1=ndimage.binary_dilation(m,iterations=1);md=ndimage.binary_dilation(m,iterations=3)
    ring1=ndimage.binary_dilation(m,iterations=2)&~m1;ring2=md&~ndimage.binary_dilation(m,iterations=2)
    ys,xs=np.where(md);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    hl=np.zeros((y1-y0,x1-x0,4),np.uint8)
    hl[ring1[y0:y1,x0:x1]]=(255,225,77,255);hl[ring2[y0:y1,x0:x1]]=(43,29,20,255)
    Image.fromarray(hl).save(os.path.join(OUTD,'highlights',f'{k}.png'))
    if k in TOYS: toys[k]={'x':int(x0),'y':int(y0),'w':int(x1-x0),'h':int(y1-y0)}
    else: objects[k]={'x':int(x0),'y':int(y0),'w':int(x1-x0),'h':int(y1-y0),'sx':spots[k][0],'sy':spots[k][1]}
layers=[]
for gname,items in groups.items():
    x0=min(x for im,x,y in items);y0=min(y for im,x,y in items);x1=max(x+im.width for im,x,y in items);y1=max(y+im.height for im,x,y in items)
    layer=Image.new('RGBA',(x1-x0,y1-y0))
    for im,x,y in items:layer.alpha_composite(im,(x-x0,y-y0))
    name={'side':'sideboard'}.get(gname,gname)
    layer.save(os.path.join(OUTD,'layers',f'{name}.png'))
    layers.append({'src':f'assets/room/layers/{name}.png','x':x0,'y':y0,'base':y1,**({'toy':name} if name in TOYS else {})})
room={'width':W,'height':H,'background':'assets/room/background.png','objects':objects,'toys':toys,'colliders':cols,'layers':layers}
with open(os.path.join(OUTD,'room.js'),'w') as f:
    f.write('// Generated by tools/build_room.py. Positions are in room pixels (480 x 216).\n// objects: clickable area (x,y,w,h) and the floor spot (sx,sy) where Ines stands to interact.\n// colliders: [x,y,w,h] boxes the character cannot walk into.\n// layers: furniture redrawn in front of Ines when she walks behind it (toy: animated by the game).\n// toys: fun clickable extras (hover outline area), not part of the CV.\nwindow.ROOM = '+json.dumps(room,indent=1)+';\n')
print('Room rebuilt in',OUTD)
