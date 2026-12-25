# python cycles/compose.py <old turning-row photos> <new cut-outs from cutouts.py> <out folder>
# The turning-row pictures put together from cut-outs (act, sv-1 to sv-4, story-4): finds where each old cut-out sits and puts the new one there.
# Run it before the new cut-outs are copied into the site: it needs the old ones to find their place.
import os,sys,glob,cv2,numpy as np
O,N,OUT=[os.path.join(a,'') for a in sys.argv[1:4]];os.makedirs(OUT,exist_ok=True)
rd=lambda f:cv2.imdecode(np.fromfile(f,np.uint8),-1)
def flat(a,bg):al=a[...,3:]/255.;return cv2.cvtColor((a[...,:3]*al+np.array(bg)*(1-al)).astype(np.uint8),cv2.COLOR_BGR2GRAY)
sift=cv2.SIFT_create(6000,contrastThreshold=.01);bf=cv2.BFMatcher()
def find(part,mask,big,bm=None):
    a=sift.detectAndCompute(part,mask);b=sift.detectAndCompute(big,bm)
    if a[1] is None or b[1] is None:return 0,None
    m=[p for p,q in bf.knnMatch(a[1],b[1],k=2) if p.distance<.75*q.distance]
    if len(m)<8:return len(m),None
    M,i=cv2.estimateAffinePartial2D(np.float32([a[0][p.queryIdx].pt for p in m]),np.float32([b[0][p.trainIdx].pt for p in m]),ransacReprojThreshold=2,maxIters=8000,confidence=.999);return int(i.sum()) if i is not None else 0,M
def frame(f,k):a=rd(f);h,w=a.shape[0]//3,a.shape[1]//12;return a[(k//12)*h:(k//12+1)*h,(k%12)*w:(k%12+1)*w]
def lay(M,new,w,h):
    s=np.hypot(M[0,0],M[1,0]);n=new.astype(np.float32);n[...,:3]*=n[...,3:]/255.
    if s<.8:n=cv2.GaussianBlur(n,(0,0),.32/s)
    n=cv2.warpAffine(n,M,(w,h),flags=cv2.INTER_CUBIC if s>.8 else cv2.INTER_LINEAR);a=np.clip(n[...,3:],0,255);return np.clip(n[...,:3],0,255),a
def out(k,q):ok,b=cv2.imencode('.webp',q,[cv2.IMWRITE_WEBP_QUALITY,84]);b.tofile(f'{OUT}{k}.webp')
keep=lambda k:rd(O+k+'.webp')
looks=[(f'look-{i}',k) for i in range(1,12) for k in range(36)]
def best(big,bg,cand,mask=None):
    R=[]
    for n,k in cand:
        a=frame(O+n+'.webp',k) if k is not None else rd(O+n+'.webp');c,M=find(flat(a,bg),(a[...,3]>200).astype(np.uint8)*255,big,mask)
        if M is not None:R.append((c,n,k,M))
    return sorted(R,key=lambda r:-r[0])
for k in('sv-1','sv-2','sv-3','sv-4','act'):
    o=keep(k);h,w=o.shape[:2];cand=[(os.path.basename(f)[:-5],None) for f in glob.glob(O+'*.webp') if 'look' not in f and 'story' not in f] if k!='act' else [('look-6',i) for i in range(36)]
    c,n,i,M=best(flat(o,(120,)*3),(120,)*3,cand)[0];new=rd(N+n+'.webp') if i is None else frame(N+n+'.webp',i);q,a=lay(M,new,w,h);print(k,n,i,c,np.round(M,3).tolist());out(k,np.dstack((np.clip(q/np.maximum(a/255.,.01),0,255),a)).astype(np.uint8))
o=keep('story-4')[...,:3];h,w=o.shape[:2];G=cv2.cvtColor(o,cv2.COLOR_BGR2GRAY);q=o.astype(np.float32)
for n in('look-4','look-7','look-8','look-11'):
    r=best(G,(30,20,120),[(n,i) for i in range(0,36)])
    if not r:print('story-4',n,'not found');continue
    c,n,i,M=r[0];x,a=lay(M,frame(N+n+'.webp',i),w,h);old,oa=lay(M,frame(O+n+'.webp',i),w,h);print('story-4',n,i,c,np.round(M,3).tolist(),'old agrees',round(float(np.abs(old/np.maximum(oa/255.,.01)-o)[(oa[...,0]>250)].mean()),1));t=a/255.;q=q*(1-t)+x
out('story-4',np.clip(q+.5,0,255).astype(np.uint8))
