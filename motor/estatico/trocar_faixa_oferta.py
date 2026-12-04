import sys, numpy as np
from PIL import Image, ImageDraw, ImageFont
F='/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
def fix(src, dst):
    im=Image.open(src).convert('RGB'); a=np.asarray(im).astype(int); H,W,_=a.shape
    g=(abs(a[...,0]-33)<25)&(abs(a[...,1]-160)<30)&(abs(a[...,2]-102)<30)
    g[:int(H*0.55)]=False; g[:, :int(W*0.6)]=False
    cnt=g.sum(1); rows=np.nonzero(cnt>30)[0]
    if len(rows)==0: print('sem botão',src); im.save(dst,quality=93); return
    R=set(rows); gy1=rows[-1]; gy0=gy1
    while any((gy0-k) in R for k in range(1,25)): gy0=max(k for k in [gy0-j for j in range(1,25)] if k in R)
    sub=g[gy0:gy1+1]; xs=np.nonzero(sub.any(0))[0]; gx0,gx1=xs.min(),xs.max()
    cy=(gy0+gy1)//2
    row=a[cy]
    cream=(row[:,0]>235)&(row[:,1]>220)&(row[:,2]>210)
    cx=np.nonzero(cream[:int(W*0.33)])[0]
    lr=283 if H==1350 else (296 if gx0>=730 else 319)
    navy=tuple(int(v) for v in a[cy, gx0-6])
    # extensão vertical: anda na coluna entre texto e botão
    col=a[:, gx0-6]
    def same(p): return sum(abs(p-np.array(navy)))<40
    y0=cy
    while y0>cy-95 and same(col[y0-1]): y0-=1
    y1=cy
    while y1<min(cy+95,H-2) and same(col[y1+1]): y1+=1
    y0=max(y0, gy0-70); y1=min(y1, gy1+30)
    if y1-y0 < (gy1-gy0)+20: y0,y1=gy0-45,min(H-1,gy1+30)
    d=ImageDraw.Draw(im)
    d.rectangle([lr+12, y0+4, gx1+10, y1-4], fill=navy)
    s=(gy1-gy0)/88
    f=ImageFont.truetype(F, int(31*s)); f2=ImageFont.truetype(F, int(30*s))
    tx=lr+22; L1='Salva e segue pra mais'; L2='contas de preço'
    h=int(38*s); ty=cy-h
    d.text((tx,ty),L1,font=f,fill=(255,255,255)); d.text((tx,ty+h),L2,font=f,fill=(232,199,123))
    # botão
    bw=gx1-gx0; bx0=gx0; by0=gy0; by1=gy1-8
    d.rounded_rectangle([bx0,by0+8,gx1,gy1],radius=(by1-by0)//2,fill=(23,112,72))
    d.rounded_rectangle([bx0,by0,gx1,by1],radius=(by1-by0)//2,fill=(33,160,102))
    t='Segue o perfil'; w=d.textlength(t,font=f2)
    d.text((bx0+(bw-w)/2,(by0+by1)/2-int(19*s)),t,font=f2,fill=(255,255,255))
    im.save(dst,quality=93); print('ok',src,(lr,gx0,gx1,gy0,gy1,y0,y1))
for s in sys.argv[1:]: fix(s,'sem-oferta/'+s)
