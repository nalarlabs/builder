# python cycles/match.py <renders folder> <crops.json> <site folder> [site folder ...]
# The rebuilt sites kept their cropped photos but not how each was cut. This finds, for every photo, the scene it came from and the crop:
# it looks for the same details in photo and render (SIFT), or slides the photo over the render when there are too few, and only accepts a crop
# whose pixels agree with the photo. A photo made of several cut-outs on a plain ground is matched piece by piece.
# LIB=<folder> also tries pictures shared by several sites; ONLY=<regex> some photos; FILL=1 only those not found last time; SCALE=<size of the renders, 0.6 = 60 %>
import sys,os,json,glob,re,cv2,numpy as np
from concurrent.futures import ThreadPoolExecutor
cv2.setNumThreads(1)
def load(f):
    a=cv2.imdecode(np.fromfile(f,np.uint8),cv2.IMREAD_UNCHANGED)
    if a.ndim==2:a=cv2.cvtColor(a,cv2.COLOR_GRAY2BGR)
    alpha=a[...,3] if a.shape[2]==4 and a[...,3].min()<250 else None
    return a[...,:3],alpha
def feats(img,mask=None,top=900,most=2500):
    h,w=img.shape[:2];k=min(1,top/max(h,w));g=cv2.cvtColor(img,cv2.COLOR_BGR2GRAY);g=cv2.resize(g,None,fx=k,fy=k,interpolation=cv2.INTER_AREA);g=cv2.createCLAHE(3,(8,8)).apply(g)
    if mask is not None:mask=cv2.erode(cv2.resize(mask,(g.shape[1],g.shape[0]))//128*255,np.ones((5,5),np.uint8))
    p,d=cv2.SIFT_create(most,contrastThreshold=.02).detectAndCompute(g,mask)
    if d is None or len(p)<8:return None
    d=np.sqrt(d/np.maximum(d.sum(1,keepdims=True),1e-6));return np.array([q.pt for q in p],np.float32)/k,d.astype(np.float32)
def fit(a,b):
    """similarity transform photo -> render, with how many details agree"""
    if a is None or b is None:return 0,None
    m=cv2.BFMatcher().knnMatch(a[1],b[1],k=2);m=[x[0] for x in m if len(x)==2 and x[0].distance<.82*x[1].distance]
    if len(m)<8:return 0,None
    p=a[0][[x.queryIdx for x in m]];q=b[0][[x.trainIdx for x in m]];M,ok=cv2.estimateAffinePartial2D(p,q,ransacReprojThreshold=4,maxIters=4000,confidence=.999)
    if M is None or abs(M[1,0])>.02*abs(M[0,0]) or M[0,0]<=.05:return 0,None
    return int(ok.sum()),M
SCALE=float(os.environ.get('SCALE','.6'))
def slim(img,w):return cv2.resize(img,(w,max(1,round(img.shape[0]*w/img.shape[1]))),interpolation=cv2.INTER_AREA)
def compare(big,q,m,size):
    q=cv2.resize(q,size,interpolation=cv2.INTER_AREA)
    if m is None:return cv2.matchTemplate(big,q,cv2.TM_CCOEFF_NORMED)
    # a cut-out: only what lies inside its outline (and a hair around it) counts, so the shadow in the scene does no harm
    m=cv2.dilate((cv2.resize(m,size,interpolation=cv2.INTER_AREA)>127).astype(np.uint8),np.ones((3,3),np.uint8));r=cv2.matchTemplate(big,q,cv2.TM_CCOEFF_NORMED,mask=cv2.merge([m]*3));r[~np.isfinite(r)|(r>1.001)]=-1;return r
def cut(img,c,fl,size):
    H,W=img.shape[:2];x,y,w,h=c;o=cv2.warpAffine(img[...,:3],np.float32([[w*W/size[0],0,x*W],[0,h*H/size[1],y*H]]),size,flags=cv2.WARP_INVERSE_MAP|cv2.INTER_AREA,borderMode=cv2.BORDER_REPLICATE);return o[:,::-1] if fl else o
def agree(photo,al,img,c,fl):
    """how well the crop shows the same picture, colours included: 1 = the same, 0 = nothing alike"""
    x,y,w,h=c
    if w<=0 or h<=0 or x+w<.1 or y+h<.1 or x>.9 or y>.9:return -1
    n=72;a=cv2.resize(photo,(n,n),interpolation=cv2.INTER_AREA);k=max(1,int(w*img.shape[1]/n));b=cut(cv2.blur(img,(k,k)) if k>1 else img,c,fl,(n,n));m=np.ones((n,n),bool) if al is None else cv2.resize(al,(n,n),interpolation=cv2.INTER_AREA)>200
    if m.sum()<60:m[:]=True
    f=lambda i:cv2.GaussianBlur(i,(0,0),1).astype(np.float32)[m];a,b=f(a),f(b);p=(a-a.mean(0)).ravel();q=(b-b.mean(0)).ravel();s=float((p*q).sum()/np.sqrt((p*p).sum()*(q*q).sum()+1e-6))
    # the hue as a whole: a red and a green box can have the same pattern
    u=a.mean(0)-a.mean();v=b.mean(0)-b.mean();return s-max(0,float(np.abs(u-v).max())-25)/120
def slide(photo,al,PX):
    H=[];h,w=photo.shape[:2]
    for n,(img,small) in PX.items():
        sw=small.shape[1];low=max(.05,.3*SCALE*w/img.shape[1])   # never blow a speck up to a whole photo
        bg=np.median(np.concatenate((small[:3].reshape(-1,3),small[-3:].reshape(-1,3))),0);p=photo if al is None else (photo*(al[...,None]/255.)+bg*(1-al[...,None]/255.)).astype(np.uint8)
        for fl in(0,1):
            q=p[:,::-1] if fl else p;m=None if al is None else (al[:,::-1] if fl else al);f=1.0;hit=[]
            while f>low:
                t=round(f*sw);th=round(t*h/w)
                if th<=small.shape[0] and t>=12 and th>=12:
                    r=compare(small,q,m,(t,th));_,v,_,at=cv2.minMaxLoc(r)
                    if np.isfinite(v):hit.append((v,n,fl,f,at[0]/sw,at[1]/sw,p))
                f*=.94
            H+=sorted(hit,key=lambda x:-x[0])[:3]
    H.sort(key=lambda x:-x[0]);out=[]
    for v,n,fl,f,x,y,p in H[:12]:   # finer look at the best twelve
        img=PX[n][0];W0=1080;big=slim(img,W0);q=p[:,::-1] if fl else p;m=None if al is None else (al[:,::-1] if fl else al);best=(-1,)
        for d in np.linspace(-.05,.05,21):
            t=round(f*(1+d)*W0);th=round(t*h/w);x0=max(0,int(x*W0-14));y0=max(0,int(y*W0-14));roi=big[y0:y0+th+34,x0:x0+t+34]
            if roi.shape[0]<th or roi.shape[1]<t:continue
            r=compare(roi,q,m,(t,th));_,c,_,at=cv2.minMaxLoc(r)
            if c>best[0]:best=(float(c),n,fl,[(x0+at[0])/W0,(y0+at[1])/big.shape[0],t/W0,th/big.shape[0]])
        if best[0]>0:out.append(best[1:])
    return out
SHARED={};SPIX={};FILL={}
def find(img,al,R,PX,shared=True):
    """the best crop: {scene, flip, crop, agree}"""
    h,w=img.shape[:2];best=None
    def sift(R,pix,flips,**k):
        C=[]
        for flip in flips:
            a=feats(img[:,::-1] if flip else img,None if al is None else (al[:,::-1] if flip else al).copy(),**k)
            for n,(b,size) in R.items():
                c,M=fit(a,b)
                if c>=8:C.append((c,n,flip,M,size))
        C.sort(key=lambda x:-x[0]);return [(n,fl,[float(M[0,2])/W,float(M[1,2])/H,float(M[0,0])*w/W,float(M[0,0])*h/H]) for c,n,fl,M,(H,W) in C[:8]]
    def judge(C,pix):
        nonlocal best
        for n,fl,c in C:
            s=agree(img,al,pix(n),c,fl)
            if best is None or s>best['agree']:best={'scene':n,'flip':fl,'crop':[round(z,5) for z in c],'agree':round(s,3)}
    good=.88 if al is None else .7
    judge(sift(R,PX,(0,1)),lambda n:PX[n][0])
    if (best is None or best['agree']<good) and PX:judge(slide(img,al,PX),lambda n:PX[n][0])
    if shared and SHARED and (best is None or best['agree']<good):judge(sift(SHARED,SPIX,(0,),top=700,most=500),lambda n:SPIX[n])
    return best
PIECE=.8
def pieces(img,far=26):
    """a photo with things on one plain colour: where each thing is, and its outline"""
    e=np.concatenate((img[:4].reshape(-1,3),img[-4:].reshape(-1,3),img[:,:4].reshape(-1,3),img[:,-4:].reshape(-1,3))).astype(np.int16);bg=np.median(e,0)
    if (np.abs(e-bg).max(1)<7).mean()<.9:return []
    d=np.abs(img.astype(np.int16)-bg).max(2);m=(d>far).astype(np.uint8);k=(max(3,img.shape[1]//90)|1) if far<40 else 3;j=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((k,k),np.uint8));n,L,st,_=cv2.connectedComponentsWithStats(j);out=[]
    for i in range(1,n):
        x,y,w,h,a=st[i]
        if a<.006*img.shape[0]*img.shape[1]:continue
        out.append(([int(x),int(y),int(w),int(h)],((L[y:y+h,x:x+w]==i)&(m[y:y+h,x:x+w]>0)).astype(np.uint8)*255))
    return out if len(out)<=9 else []
def site_jobs(site,ex):
    name=os.path.basename(site.rstrip('/\\'));R={};PX={}
    F=sorted(glob.glob(os.path.join(RENDERS,f'ref-{name}*.png'))+glob.glob(os.path.join(RENDERS,name.replace('-','')+'-*.png')))
    def prep(f):img,_=load(f);return img,slim(img,320),feats(img,top=1400)
    for f,(img,small,a) in zip(F,ex.map(prep,F)):n=os.path.basename(f)[:-4];R[n]=(a,img.shape[:2]);PX[n]=(img,small)
    def photo(f):
        img,al=load(f);h,w=img.shape[:2];e={'size':[w,h],'cut':al is not None};b=find(img,al,R,PX);ok=.8 if al is None else .55
        if b and b['agree']>=ok:e.update(b)
        else:
            e['near']=b
            for far in(26,70,110) if al is None else ():   # 70 and more: shadows no longer join things
                P=pieces(img,far)
                if not P or 'pieces' in e:continue
                g=[(box,find(img[box[1]:box[1]+box[3],box[0]:box[0]+box[2]],m,R,PX)) for box,m in P]
                if all(z and z['agree']>=PIECE for _,z in g):e['pieces']=[{'box':box,'far':far,**z} for box,z in g]
                else:e['parts']=[z and z['agree'] for _,z in g]
        return os.path.relpath(f,site).replace('\\','/'),e
    return name,[ex.submit(photo,f) for f in sorted(x for e in('webp','jpg','png') for x in glob.glob(os.path.join(site,'**','*.'+e),recursive=True) if re.search(os.environ.get('ONLY','.'),x) and not(FILL and found(FILL.get(name,{}).get(os.path.relpath(x,site).replace('\\','/'),{}))))]
found=lambda e:'scene' in e or 'pieces' in e and min(z['agree'] for z in e['pieces'])>=PIECE
if __name__=='__main__':
    RENDERS,OUT,*SITES=sys.argv[1:]
    if os.environ.get('FILL'):FILL.update(json.load(open(OUT)))
    with ThreadPoolExecutor(int(os.environ.get('JOBS','8'))) as ex:
        L=os.environ.get('LIB')
        if L:
            F=sorted(glob.glob(os.path.join(L,'*.jpg')))
            for f,(i,a) in zip(F,ex.map(lambda f:(lambda i:(i,feats(i,top=900,most=700)))(load(f)[0]),F)):n='lib:'+os.path.basename(f)[:-4];SHARED[n]=(a,i.shape[:2]);SPIX[n]=i
        for site in SITES:   # one site at a time, so the pictures of the last one leave memory; saved as it goes
            n,J=site_jobs(site,ex);r=dict(j.result() for j in J);old=json.load(open(OUT)) if os.path.exists(OUT) else {};v=old[n]={**(old.get(n,{}) if FILL else {}),**r};json.dump(old,open(OUT,'w'),indent=1)
            print(n,sum(map(found,v.values())),'of',len(v),'| in pieces:',sum('pieces' in e for e in v.values()),'| not found:',' '.join(f"{f[7:]}({(e.get('near') or {}).get('agree')})" for f,e in v.items() if not found(e)),flush=True)
