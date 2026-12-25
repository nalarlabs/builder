# python cycles/cutouts.py <renders folder> <site photos folder> <out folder> [only names that match this pattern]
# The garments and turning outfits of the turning-row site: see-through pictures straight from render.py, so there is no crop to find.
import os,sys,re,glob,cv2,numpy as np
from concurrent.futures import ThreadPoolExecutor
from develop import *
RND,OLD,OUT,*ONLY=sys.argv[1:];cv2.setNumThreads(1);os.makedirs(OUT,exist_ok=True)
def cell(f):
    a=np.load(f).astype(np.float32);al=np.clip(a[...,3],0,1);return np.maximum(a[...,2::-1],0)/np.maximum(al,1e-3)[...,None],al
def save(n,q):ok,b=cv2.imencode('.webp',q,[cv2.IMWRITE_WEBP_QUALITY,84]);b.tofile(os.path.join(OUT,n+'.webp'))
def one(n):
    old=read(os.path.join(OLD,n+'.webp'),cv2.IMREAD_UNCHANGED);o=dec(old[...,:3].astype(np.float32)/255);frames=sorted(glob.glob(os.path.join(RND,f'cut-turning-row-{n}-f??.npy')))
    if frames:   # 36 views, 12 in a row
        C=[cell(f) for f in frames];c=np.vstack([np.hstack([x[0] for x in C[i:i+12]]) for i in(0,12,24)]);al=np.vstack([np.hstack([x[1] for x in C[i:i+12]]) for i in(0,12,24)])
    else:c,al=cell(os.path.join(RND,f'cut-turning-row-{n}.npy'))
    if c.shape!=o.shape:return n,'other size',c.shape,o.shape
    A,B=[cv2.boundingRect((x>.5).astype(np.uint8)) for x in(al,old[...,3]/255)]
    if not frames and max(abs(p-q) for p,q in zip(A,B))>4:   # this photo was framed closer or wider: move ours to the same place
        k=(B[2]/A[2]+B[3]/A[3])/2;M=np.float32([[k,0,B[0]+B[2]/2-k*(A[0]+A[2]/2)],[0,k,B[1]+B[3]/2-k*(A[1]+A[3]/2)]]);p=np.dstack((c*al[...,None],al));p=cv2.warpAffine(cv2.GaussianBlur(p,(0,0),.35/k) if k<1 else p,M,(al.shape[1],al.shape[0]),flags=cv2.INTER_LINEAR);al=p[...,3];c=p[...,:3]/np.maximum(al,1e-3)[...,None]
    m=(al>.9)&(old[...,3]>230);same=(al>.5).sum(),((al>.5)&(old[...,3]>128)).sum();q=np.dstack((to8(c,meter(c,o,m)),np.round(al*255).astype(np.uint8)));save(n,q)
    if frames:save(n+'-s',cv2.resize(q,(q.shape[1]//4,q.shape[0]//4),interpolation=cv2.INTER_AREA))
    return n,'ok',round(float(same[1]/same[0]),3)
N=sorted({re.sub(r'(-f\d\d)?\.npy$','',os.path.basename(f))[16:] for f in glob.glob(os.path.join(RND,'cut-turning-row-*.npy'))} if not ONLY else {n for n in {re.sub(r'(-f\d\d)?\.npy$','',os.path.basename(f))[16:] for f in glob.glob(os.path.join(RND,'cut-turning-row-*.npy'))} if re.match(ONLY[0],n)})
for n in N:print(*one(n),flush=True)   # one at a time: a turning outfit alone needs a few GB
