# python cycles/crops.py <crops.json> <renders folder> <out folder> [site ...]
# Cuts the new renders exactly like the photos they replace: same crop, size, mirroring and cut-out edge, and the same grading: old and new line up
# pixel for pixel, so how the site brightened or tinted a photo (a grey studio ground made white, say) can be measured and done again. match.py finds the crops.
# SHEETS=<folder> also writes old | new side by side.
# The crops of the rebuilt sites are kept in crops-rebuilt-sites.json. LIBS=<folders with the shared pictures, "lib:..."> (between them ; on Windows, : elsewhere)
# By hand in that file, after looking at the sheets:  not: wrong scene, the old photo stays (or follows a sister in another colour)   keep: the old photo stays, always
#   by:"eye": looked at and good, skip the checks   fresh: new subject, only make its ground white   raw: do not touch the colours at all   plain: 0.04  colours may shift by 4 % at most
#   paint: bring the product's colour to that of the old photo   lone: other products of the scene show, keep the old empty ground   solid: pale product on white, "photos/<the black one>"
#   top: 0.09  the crop reaches past the wall, keep the top 9 % of the old photo   rim: 5  how many edge pixels of a cut-out to renew
import os,sys,json,cv2,numpy as np,organic
from concurrent.futures import ThreadPoolExecutor
from functools import lru_cache
cv2.setNumThreads(1)
SOFT=float(os.environ.get('SOFT','.45'));HUE,FORM=float(os.environ.get('HUE','9')),float(os.environ.get('FORM','.6'));J,RND,OUT,*ONLY=sys.argv[1:];ST=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../reference/rebuilt-templates');SHEETS=os.environ.get('SHEETS')
OLD=os.environ.get('OLD') or os.path.join(ST,'sites')   # the photos before Cycles, when the ones in sites/ were already replaced (see the /render-photos skill)
read=lambda f,m=cv2.IMREAD_COLOR:cv2.imdecode(np.fromfile(f,np.uint8),m)
LIBS=os.environ.get('LIBS','').split(os.pathsep)   # where the new shared pictures (lib:...) are
@lru_cache(14)
def raw(n):
    for d in(LIBS if n.startswith('lib:') else [RND]):
        for x in('.png','.jpg'):
            f=os.path.join(d,n.replace('lib:','')+x)
            if os.path.exists(f):return read(f)
def cut(R,c,fl,w,h):
    H,W=R.shape[:2];x,y,cw,ch=c;x*=W;y*=H;k=cw*W/w;P=cv2.copyMakeBorder(R,32,32,32,32,cv2.BORDER_REPLICATE);x+=32;y+=32
    # shrink with averaging, enlarge with a sharp filter; the edge pixel repeats where a crop reaches past the picture
    if k>1:s=1/k;Q=cv2.resize(P,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);o=cv2.warpAffine(Q,np.float32([[1,0,x*s],[0,1,y*s]]),(w,h),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
    else:o=cv2.warpAffine(P,np.float32([[k,0,x],[0,k,y]]),(w,h),flags=cv2.INTER_LANCZOS4|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
    return o[:,::-1] if fl else o
def grade(new,old,m,cap=None):
    """brightness per colour and one contrast, such that new comes closest to old; one simple curve for the whole picture, so the new light stays"""
    n=96;f=lambda i:cv2.GaussianBlur(cv2.resize(i,(n,n),interpolation=cv2.INTER_AREA),(0,0),1.5).astype(np.float32)/255;k=np.ones((n,n),bool) if m is None else cv2.resize(m,(n,n),interpolation=cv2.INTER_AREA)>200
    if k.sum()<80:return new
    a=np.maximum(f(new)[k],.004);b=f(old)[k];white=b>.985;w=np.where(white,2.,1.);best=(9,);G=np.linspace(.6,1.7,56)[:,None]
    for y in np.linspace(.7,1.35,14):
        p=a**y;e=0;g=[]
        if 1:   # first all colours together
            q=np.minimum(p[:,None]*G[None],1.);L=(np.minimum(np.abs(q-b[:,None]),.25)*w[:,None]).mean((0,2))*3;i=int(L.argmin());g0=float(G[i,0])
        for c in range(3):   # then each colour by itself, but close to the others; closer still when the scene itself has changed since
            H=g0*(np.linspace(.8,1.25,25) if cap is None else np.linspace(1-cap,1+cap,17))[:,None];q=np.minimum(p[:,c]*H,1.);d=np.minimum(np.abs(q-b[:,c]),.25);L=(d*w[:,c]).mean(1);i=int(L.argmin());e+=L[i];g.append(float(H[i,0]))
        e+=.02*abs(np.log(y))
        if e<best[0]:best=(e,y,g)
    _,y,g=best;v=np.arange(256)/255.;lut=np.stack([np.clip((v**y)*z*255+.5,0,255) for z in g],1).astype(np.uint8)[None];return cv2.LUT(new,lut)
def job(a):
    site,f,e=a;w,h=e['size'];old=read(os.path.join(OLD,site,f),cv2.IMREAD_UNCHANGED);old=cv2.cvtColor(old,cv2.COLOR_GRAY2BGR) if old.ndim==2 else old;al=old[...,3] if old.shape[2]==4 and old[...,3].min()<250 else None;o=old[...,:3];ra=None
    if 'pieces' in e:   # several things on one plain colour: the ground stays, each thing is laid over it inside its own outline
        E=np.concatenate((o[:4].reshape(-1,3),o[-4:].reshape(-1,3),o[:,:4].reshape(-1,3),o[:,-4:].reshape(-1,3)));d=np.abs(o.astype(np.float32)-np.median(E,0)).max(2);q=o.astype(np.float32)
        for z in e['pieces']:
            R=raw(z['scene'])
            if R is None:return site,f,None
            x,y,cw,ch=z['box'];s=cv2.morphologyEx((d[y:y+ch,x:x+cw]>z.get('far',26)).astype(np.uint8)*255,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8));c=grade(cut(R,z['crop'],z['flip'],cw,ch),o[y:y+ch,x:x+cw],s).astype(np.float32);s=np.minimum(cv2.GaussianBlur(s,(0,0),.8),s)[...,None]/255.;q[y:y+ch,x:x+cw]=c*s+q[y:y+ch,x:x+cw]*(1-s)
        q=np.clip(q+.5,0,255).astype(np.uint8)
    elif 'scene' in e:
        R=raw(e['scene'])
        if R is None:return site,f,None
        RA=raw(e['scene']+'-a') if al is not None else None;c=e['crop'] if e.get('fresh') or e.get('solid') else refine(R,e['crop'],e['flip'],o,al,RA);q=cut(R,c,e['flip'],w,h)
        if RA is not None:ra=cut(RA,c,e['flip'],w,h)[...,0].copy()
        if e.get('fresh'):   # a new subject: only bring its ground to a clean white, never the colours of the old one
            g=np.median(np.concatenate((q[:6].reshape(-1,3),q[-6:].reshape(-1,3),q[:,:6].reshape(-1,3),q[:,-6:].reshape(-1,3))),0);q=np.clip(q*(247/max(1,g.mean()))+.5,0,255).astype(np.uint8)
        else:
            q=body(q,o,read(os.path.join(OLD,site,e['solid']))) if e.get('solid') else q if e.get('raw') else grade(q,o,al if ra is None else np.minimum(al,ra),e['plain'] if 'plain' in e else .08 if organic.changed(e['scene']) or al is None and e.get('agree',1)<.9 else None)
            if e.get('by')!='eye' and same(o,q[:,::-1],al)[1]>same(o,q,al)[1]+.03:q=q[:,::-1].copy()   # a round thing found in the mirror: turn the words the right way
    else:return site,f,None
    if al is None and 'scene' in e and not e.get('solid'):q=alone(o,q)
    if e.get('paint'):q=paint(q,o)
    if e.get('lone'):q=lone(o,q)
    if e.get('top'):q=top(o,q,e['top'])
    if al is None and np.percentile(o.max(2).astype(np.int16)-o.min(2),99.7)<12:q=cv2.cvtColor(cv2.cvtColor(q,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR)   # a black-and-white photo stays one
    hue,form=same(o,q,al);gap=float(np.abs(cv2.resize(q,(24,24),interpolation=cv2.INTER_AREA).astype(np.float32)-cv2.resize(o,(24,24),interpolation=cv2.INTER_AREA)).mean());new=organic.changed(e.get('scene','')) or e.get('by')=='eye'
    if not new and 'scene' in e and e['crop'][2]*R.shape[1]/w<.8 and crisp(q)<SOFT*crisp(o):return site,f,None,None,(hue,form)   # blown up and much softer than the old photo
    if not new and (hue>HUE or form<FORM):return site,f,None,None,(hue,form)
    if ra is not None:q,al=outline(q,ra,o,al)
    elif al is not None:q=rim(q,al,e.get('rim',2))
    p=os.path.join(OUT,site,f);os.makedirs(os.path.dirname(p),exist_ok=True);x=os.path.splitext(f)[1];ok,b=cv2.imencode(x,q if al is None else np.dstack((q,al)),[cv2.IMWRITE_WEBP_QUALITY,84] if x=='.webp' else [cv2.IMWRITE_JPEG_QUALITY,86] if x!='.png' else []);b.tofile(p)
    return site,f,gap,sheet(o,q,al,f"{os.path.basename(f)[:-5]} {hue:.0f} {form:.2f}"),(hue,form)
def same(o,q,al):
    """is this really the same thing? hue: how far the colours of the things are off; form: do the fine shapes (words, seams, edges) line up, tried a hair to all sides"""
    n=160;f=lambda i:cv2.resize(i,(n,n),interpolation=cv2.INTER_AREA);a,b=f(o),f(q)
    if al is None:e=np.concatenate((a[:3].reshape(-1,3),a[-3:].reshape(-1,3),a[:,:3].reshape(-1,3),a[:,-3:].reshape(-1,3))).astype(np.int16);bg=np.median(e,0);m=np.abs(a.astype(np.int16)-bg).max(2)>20;m=np.ones((n,n),bool) if (np.abs(e-bg).max(1)<12).mean()<.6 or m.mean()<.01 else m
    else:m=f(al)>220
    A,B=[cv2.GaussianBlur(cv2.cvtColor(i,cv2.COLOR_BGR2LAB),(0,0),2).astype(np.float32) for i in(a,b)];hue=float(np.hypot(A[...,1]-B[...,1],A[...,2]-B[...,2])[m].mean());lum=A[...,0]-B[...,0];hue+=max(0.,float(np.abs(lum[m]).mean())-22)   # a black lamp is not a white lamp
    x,y=shape(o,al,n),shape(q,al,n);c=y[6:-6,6:-6];form=max(float((x[6+i:n-6+i,6+j:n-6+j]*c).sum()/np.sqrt((x[6+i:n-6+i,6+j:n-6+j]**2).sum()*(c*c).sum()+1e-6)) for i in range(-2,3) for j in range(-2,3));return hue,form
def crisp(i):g=cv2.cvtColor(i,cv2.COLOR_BGR2GRAY).astype(np.float32);d=np.abs(g-cv2.GaussianBlur(g,(0,0),1.2));return float(np.percentile(d,97))
def body(q,o,dark):
    """a product on pure white whose own colour is nearly white: only the product is taken, in the old colour; the white around it and its shadow stay.
    dark: the same photo of the black one, which shows the outline clearly"""
    m=cv2.morphologyEx((dark.min(2)<205).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((9,9),np.uint8));n,L,S,_=cv2.connectedComponentsWithStats(m);m=np.isin(L,[i for i in range(1,n) if S[i,4]>m.size*.002]).astype(np.uint8);k=cv2.erode(m,np.ones((9,9),np.uint8))>0
    if k.sum()<400:return q
    a,b=np.median(q[k],0),np.median(o[k],0);y=q.astype(np.float32)/255*(b/np.maximum(a,1));y=np.where(y>.9,.9+.1*np.tanh((y-.9)/.1),y)*255;f=cv2.GaussianBlur(m.astype(np.float32),(0,0),.8)[...,None];return np.clip(y*f+o*(1-f)+.5,0,255).astype(np.uint8)
def paint(q,o):
    """one coloured product: its colour (not its light) is brought to that of the old photo; grey, white and glass parts stay"""
    A,B=[cv2.cvtColor(i.astype(np.float32)/255,cv2.COLOR_BGR2LAB) for i in(q,o)];C=[np.hypot(i[...,1],i[...,2]) for i in(A,B)];t=max(6.,.45*float(np.percentile(np.minimum(*C),99)));m=(C[0]>t)&(C[1]>t)
    if m.sum()<200:return q
    f=np.clip(C[0]/t-.4,0,1)[...,None]
    d=np.median(B[m],0)-np.median(A[m],0);d[0]*=.7;return np.clip(cv2.cvtColor((A+d*f).astype(np.float32),cv2.COLOR_LAB2BGR)*255+.5,0,255).astype(np.uint8)
def lone(o,q):
    """one product on a plain ground, cut from a row of several: far from the product the old, empty ground stays"""
    e=np.concatenate((o[:4].reshape(-1,3),o[:,:4].reshape(-1,3),o[:,-4:].reshape(-1,3)));d=np.abs(o.astype(np.float32)-np.median(e,0)).max(2);n=max(o.shape[:2]);k,L,S,_=cv2.connectedComponentsWithStats((d>40).astype(np.uint8));m=(L==1+S[1:,4].argmax()).astype(np.uint8)
    m=cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*(n//22)+1,)*2));f=cv2.GaussianBlur(m.astype(np.float32),(0,0),n/90)[...,None];return np.clip(q*f+o*(1-f)+.5,0,255).astype(np.uint8)
def top(o,q,t):
    """the crop reaches past the wall of the scene: that strip keeps the old wall, in the new light"""
    h=round(o.shape[0]*t);b=slice(h,h+max(8,h//2));y=np.clip(o[:h+h//2].astype(np.float32)*(q[b].mean((0,1))/o[b].mean((0,1))),0,255);f=np.clip((np.arange(len(y))-h)/(h/2.),0,1)[:,None,None];q=q.copy();q[:len(y)]=(y*(1-f)+q[:len(y)]*f+.5).astype(np.uint8);return q
def refine(R,c,fl,o,al,RA=None):
    """match.py works on small pictures; here the crop is shifted and scaled by hairs until edges and seams lie exactly on the old ones"""
    n=224;h,w=o.shape[:2];z=min(1,n*1.4/(c[2]*R.shape[1]));S=cv2.resize(R,None,fx=z,fy=z,interpolation=cv2.INTER_AREA);t=max(8,round(n*h/w));a=shape(o,al,n)[4:-4,4:-4];na=np.sqrt((a*a).sum())+1e-6
    if RA is not None:   # the render knows its own outline: lay that on the old one
        A=cv2.resize(RA[...,0],None,fx=z,fy=z,interpolation=cv2.INTER_AREA);A=cv2.cvtColor(A,cv2.COLOR_GRAY2BGR);B=cv2.resize((al>238).astype(np.uint8)*255,(n,t),interpolation=cv2.INTER_AREA).astype(np.float32)
    def score(c):
        if RA is not None:b=cut(A,c,fl,n,t)[...,0].astype(np.float32);return float(np.minimum(b,B).sum()/(np.maximum(b,B).sum()+1))
        b=shape(cut(S,c,fl,n,t),None if al is None else cv2.resize(al,(n,t),interpolation=cv2.INTER_AREA),n)[4:-4,4:-4];return float((a*b).sum()/(na*np.sqrt((b*b).sum())+1e-6))
    first=best=score(c)
    for d in(.02,.01,.005,.0025,.001):
        for _ in range(6):
            x,y,cw,ch=c;u,v,g=d*cw,d*ch,1+d;T=[[x+u,y,cw,ch],[x-u,y,cw,ch],[x,y+v,cw,ch],[x,y-v,cw,ch]]+[[x+cw*(1-k)/2,y+ch*(1-k)/2,cw*k,ch*k] for k in(g,1/g)];V=[score(q) for q in T];i=int(np.argmax(V))
            if V[i]<=best+1e-4:break
            best,c=V[i],T[i]
    return c
def outline(q,ra,o,al):
    """a cut-out with the outline of the new render; the soft shadow under it is the old one"""
    near=cv2.dilate((al>238).astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*(max(al.shape)//50)+1,)*2));ra=ra*near;n,L=cv2.connectedComponents((ra>8).astype(np.uint8));N=np.bincount(L.ravel(),minlength=n);I=np.bincount(L[al>238],minlength=n);ra[~(I>.5*N)[L]&(L>0)]=0   # not the neighbour in the scene
    q=rim(q,ra,1);k=np.ones((7,7),np.uint8);was=cv2.dilate((al>238).astype(np.uint8),k);sh=al.copy();sh[was>0]=0
    if (sh>12).mean()>.004:hole=(was>0).astype(np.uint8);z=cv2.inpaint(cv2.resize(sh,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),cv2.resize(hole,None,fx=.25,fy=.25,interpolation=cv2.INTER_NEAREST),4,cv2.INPAINT_TELEA);z=cv2.resize(z,(al.shape[1],al.shape[0]));sh=np.where(was>0,z,sh)
    S=(al>12)&(was==0);d=np.median(o[S],0) if S.sum()>50 else np.zeros(3);a=ra/255.;s=sh/255.*(1-a);t=a+s;c=(q*a[...,None]+d*s[...,None])/np.maximum(t,1e-3)[...,None];return np.clip(c+.5,0,255).astype(np.uint8),np.clip(t*255+.5,0,255).astype(np.uint8)
def alone(o,q):
    """one product on pure white, cut from a sheet of many: what the old photo left white (the products beside it) stays white"""
    if (np.concatenate((o[0],o[-1],o[:,0],o[:,-1])).min(1)>=250).mean()<.9:return q
    n=max(o.shape[:2]);m=cv2.dilate((o.min(2)<246).astype(np.uint8),np.ones((3,3),np.uint8),iterations=max(4,n//40));m=cv2.GaussianBlur(m.astype(np.float32),(0,0),n/160)[...,None];return np.clip(q*m+o*(1-m)+.5,0,255).astype(np.uint8)
def rim(q,al,deep=2):
    """a cut-out must not carry the old ground in its edge: the last pixels take the colour of the nearest one further in"""
    m=(cv2.erode((al>250).astype(np.uint8),np.ones((3,3),np.uint8),iterations=deep)==0).astype(np.uint8)
    if (m==0).sum()<200:return q
    _,L=cv2.distanceTransformWithLabels(m,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);T=np.zeros((L.max()+1,3),np.uint8);T[L[m==0]]=q[m==0];o=T[L];near=cv2.dilate((m==0).astype(np.uint8),np.ones((3,3),np.uint8),iterations=deep+4)>0;return np.where(near[...,None],o,q)
def flat(f):
    i=read(f,cv2.IMREAD_UNCHANGED);i=cv2.cvtColor(i,cv2.COLOR_GRAY2BGR) if i.ndim==2 else i;return i[...,:3],(i[...,3] if i.shape[2]==4 and i[...,3].min()<250 else None)
def shape(i,al,n=128):
    """what the picture looks like without its colours, to find the same photo in another colour"""
    g=cv2.cvtColor(i,cv2.COLOR_BGR2GRAY).astype(np.float32);g=g if al is None else g*(al/255.)+128*(1-al/255.);g=cv2.resize(g,(n,n),interpolation=cv2.INTER_AREA);g-=cv2.GaussianBlur(g,(0,0),6);return g/(np.abs(g)+4)
def follow(site,f,done):
    """a photo that is another one recoloured, or another one inside a frame, takes over the new light of that one: old copy x (new original / old original)"""
    S=os.path.join(OLD,site);o,al=flat(os.path.join(S,f));h,w=o.shape[:2];a=shape(o,al);best=(0,)
    for g in done:
        b,bl=flat(os.path.join(S,g))
        if b.shape!=o.shape or (al is None)!=(bl is None) or al is not None and np.minimum(al,bl).sum()<.97*np.maximum(al,bl).sum():continue
        c=shape(b,bl);v=float((a*c).sum()/np.sqrt((a*a).sum()*(c*c).sum()+1e-6))
        if v>best[0]:best=(v,g,[0,0,w,h])
    k=f.replace('-frame.','.')
    if k!=f and k in done:   # the picture hangs in a frame: find where
        b,_=flat(os.path.join(S,k));z=480/w;small=cv2.resize(o,None,fx=z,fy=z,interpolation=cv2.INTER_AREA)
        for t in range(80,440):
            u=round(t*b.shape[0]/b.shape[1])
            if u>=small.shape[0]:break
            m=cv2.matchTemplate(small,cv2.resize(b,(t,u),interpolation=cv2.INTER_AREA),cv2.TM_CCOEFF_NORMED);_,v,_,(x,y)=cv2.minMaxLoc(m)
            if v>best[0]:best=(v,k,[round(x/z),round(y/z),round(t/z),round(u/z)])
    if best[0]<.62:return site,f,None
    v,g,(x,y,cw,ch)=best;b,_=flat(os.path.join(S,g));n,_=flat(os.path.join(OUT,site,g));F=lambda i:cv2.GaussianBlur(cv2.cvtColor(cv2.resize(i,(cw,ch),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY).astype(np.float32),(0,0),.7)+6
    q=o.astype(np.float32);R=np.clip(F(n)/F(b),.45,1.9)[...,None];p=q[y:y+ch,x:x+cw]
    if (cw,ch)!=(w,h):p[:]=cv2.resize(n,(cw,ch),interpolation=cv2.INTER_AREA)[:p.shape[0],:p.shape[1]]
    else:p[:]=p*R[:p.shape[0],:p.shape[1]]
    q=np.clip(q+.5,0,255).astype(np.uint8);out=os.path.join(OUT,site,f);x=os.path.splitext(f)[1];cv2.imencode(x,q if al is None else np.dstack((q,al)),[cv2.IMWRITE_WEBP_QUALITY,84] if x=='.webp' else [cv2.IMWRITE_JPEG_QUALITY,86] if x!='.png' else [])[1].tofile(out);gap=float(np.abs(q.astype(np.float32)-o).mean());return site,f,gap,sheet(o,q,al,f'{os.path.basename(f)[:-5]} < {os.path.basename(g)[:-5]} {v:.2f}')
def sheet(o,q,al,text):
    h,w=o.shape[:2];z=min(150/w,150/h);sz=(max(1,round(w*z)),max(1,round(h*z)));t=np.full((172,304,3),40,np.uint8);A=1 if al is None else cv2.resize(al,sz)[...,None]/255.
    for i,v in enumerate((o,q)):t[:sz[1],152*i:152*i+sz[0]]=cv2.resize(v,sz,interpolation=cv2.INTER_AREA)*A+90*(1-A)
    cv2.putText(t,text,(2,166),0,.42,(255,255,255),1,cv2.LINE_AA);return t
if __name__=='__main__':
    D=json.load(open(J));jobs=sorted(((s,f,e) for s,v in D.items() if not ONLY or s in ONLY for f,e in v.items()),key=lambda a:a[2].get('scene',''))
    with ThreadPoolExecutor(6) as ex:res=list(ex.map(job,jobs));done={}
    for q in res:
        if q[2] is not None and len(q)>4 and q[4][0]<7 and q[4][1]>.75:done.setdefault(q[0],[]).append(q[1])
    with ThreadPoolExecutor(6) as ex:more={q[:2]:q for q in ex.map(lambda q:follow(q[0],q[1],done.get(q[0],[])) if len(q)>4 or not {'scene','pieces','keep'}&set(D[q[0]][q[1]]) else q,[q for q in res if q[2] is None])}
    first={q[:2]:q[4] for q in res if len(q)>4};res=[more.get(q[:2],q) for q in res]
    gf=os.path.join(OUT,'gaps.json');G=json.load(open(gf)) if os.path.exists(gf) else {};G.update({f'{r[0]}/{r[1]}':r[2] for r in res});json.dump(G,open(gf,'w'),indent=1)
    json.dump([[*k,*v] for k,v in first.items()],open(os.path.join(OUT,'checks.json'),'w'))
    print(sum(r[2] is not None for r in res),'cut; not cut:',' '.join(f'{r[0]}/{r[1][7:]}' for r in res if r[2] is None) or 'none','; far off:',' '.join(f'{r[0]}/{r[1][7:]}:{r[2]:.0f}' for r in res if r[2] and r[2]>16) or 'none')
    if SHEETS:
        os.makedirs(SHEETS,exist_ok=True)
        for s in {r[0] for r in res}:
            T=[r[3] for r in sorted(res,key=lambda r:r[1]) if r[0]==s and len(r)>3 and r[3] is not None]
            for i in range(0,len(T),36):q=T[i:i+36];q+=[np.zeros_like(q[0])]*(-len(q)%6);cv2.imwrite(os.path.join(SHEETS,f'{s}-{i//36}.jpg'),np.vstack([np.hstack(q[j:j+6]) for j in range(0,len(q),6)]))
