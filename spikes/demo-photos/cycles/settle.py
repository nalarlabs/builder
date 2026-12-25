# Things may touch, not sink into each other. The sets put things down by eye; this moves them just far enough to touch.
# render.py uses it for the picture and collide.py for the check, so what is checked is what is rendered.
# A thing is named by its number in the scene (collide.py prints it: #3). Steps run in order:
#   up a b         lift a until it stands on b            apart a b [x z]  slide a along the floor, away from b (or along x z), until they touch
#   layer a b      soft a gives way over the bumps of b   wrap a b         cloth a goes round b
#   bits a         every loose piece of a (confetti) is pushed out of what it cuts into
#   pack box a b c ..  round things in a box push each other aside
#   shift a x y z  by hand                                "+c+d" at the end: c and d go along (what stands on a)
import re,numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
OPS=[(re.compile(a),[s.split() for s in b.split(';')]) for a,b in [
 (r'^bake-list$','apart 5 3'),(r'^bake-list-2$','up 3 1'),
 (r'^big-deal$','bits 7'),(r'^big-deal-[123]$','bits 3'),(r'^big-deal-4$','bits 2'),
 (r'^calm-home-living$','up 3 4;apart 6 4;up 7 1;up 6 7'),(r'^calm-home-living-2$','up 3 4'),(r'^calm-home-living-4$','up 3 1'),
 (r'^clean-minimal-fashion$','layer 1 0;layer 2 1;layer 3 2;layer 4 3'),(r'^sunday-market$','layer 5 4;layer 6 5'),
 (r'^concrete$','apart 38 37'),(r'^corner-shop$','apart 4 3 1 0;up 4 6'),
 (r'^front-row-2$','up 3 2;apart 0 2 0 -1'),(r'^front-row-3$','wrap 2 3'),
 (r'^garden-corner$','apart 7 6'),(r'^jelly-[12]$','apart 6 3'),(r'^jelly-3$','apart 5 3;apart 6 3'),(r'^jelly-4$','apart 5 3'),(r'^jelly-wide$','apart 3 6 1 0 +4'),
 (r'^jewel-box$','apart 74 78 0 -1;apart 74 77 0 -1'),(r'^modest-elegant$','apart 6 5 -1 0'),(r'^modest-elegant-3$','apart 3 0 0 1;up 1 2'),
 (r'^pasir-2$','apart 1 0 0 1'),(r'^play-class-4$','apart 10 5 0 1;apart 11 10 0 1'),(r'^sweet-counter$','up 7 3;up 7 4;up 7 5;up 7 6'),(r'^phone-charm$','apart 1 0 0 -1'),
 (r'^power-up$','apart 8 6 1 0;apart 5 6 0 -1'),(r'^primary-room$','apart 2 0 1 0 +3'),
 (r'^soft-glow-beauty$','apart 5 3 1 0;apart 6 7'),(r'^tidy-shelf-2$','up 1 2'),(r'^tidy-shelf-3$','apart 2 1 0 1'),
 (r'^warm-kitchen-food-4$','up 5 3'),(r'^food$','apart 2 1 1 0'),
 # the rebuilt sites
 (r'^ref-amber-shelf-pair','apart 11 9 -1 0'),(r'^ref-gallery-floor-dining','apart 4 3 0 -1;apart 5 3 0 -1;apart 10 3 0 1;apart 11 3 0 1'),(r'^ref-kiln-and-thread-wheel','up 15 4;up 15 5;up 16 3'),
 (r'^ref-knitted-december-1$','pack 0 1 2 3 4 5 6 7'),(r'^ref-misty-studio-reel','apart 3 1 -1 0'),(r'^ref-morning-spoon-hero','apart 4 2 -1 0'),(r'^ref-ochre-saddle-3','apart 3 1 0 1;apart 3 2 0 1'),
 (r'^ref-papaya-pyjamas-hero','apart 16 14 1 0;apart 17 14 -1 0'),(r'^ref-quiet-dusk-quiet','apart 15 14'),(r'^ref-quiet-navy-hero$','apart 2 1 0 -1'),(r'^ref-quiet-navy-hero-wide','apart 4 2 1 0'),(r'^ref-quiet-navy-shop','layer 2 1'),
 (r'^ref-quiet-timber-room','apart 169 146 1 0 +170'),(r'^ref-tilted-can-teal','apart 15 14'),
]]
GAP=.002;DIRS=[Vector(v).normalized() for v in((.31,.94,.12),(-.72,.21,.66),(.18,-.55,-.81))]
class Body:
    """the triangles of one thing, world space, y up"""
    def __init__(s,parts):
        n=0;P=[];I=[]
        for p,t in parts:P.append(p);I.append(t+n);n+=len(p)
        s.p=np.concatenate(P);s.t=np.concatenate(I);s.lo=s.p.min(0);s.hi=s.p.max(0);s.tree=None
    def bvh(s):
        if s.tree is None:s.tree=BVHTree.FromPolygons(s.p.tolist(),s.t.tolist())
        return s.tree
def inside(tree,v,far):
    """most of three rays leave through an odd number of walls"""
    k=0
    for d in DIRS:
        o=v;n=0
        while n<60:
            h=tree.ray_cast(o,d,far)[0]
            if h is None:break
            n+=1;o=h+d*1e-5
        k+=n%2
    return k>=2
def sink(a,b,least=.008,off=(0,0,0),most=2500):
    """how deep the deepest point of a (moved by off) lies inside b; how many points do; where"""
    p=a.p+np.array(off);q=p[((p>b.lo+least)&(p<b.hi-least)).all(1)]
    if not len(q):return 0,0,None
    q=np.unique(np.round(q,3),axis=0)
    if len(q)>most:q=q[np.random.default_rng(1).choice(len(q),most,replace=False)]
    tree=b.bvh();far=float(np.linalg.norm(b.hi-b.lo))*2;best=0;n=0;at=None
    for v in q:
        v=Vector(v);r=tree.find_nearest(v)
        if r[0] is None or r[3]<least:continue
        if inside(tree,v,far):
            n+=1
            if r[3]>best:best=r[3];at=[round(c,2) for c in v]
    return best,n,at
def free(a,b,d):
    """the shortest way along d that takes a out of b"""
    d=np.array(d,float);d/=np.linalg.norm(d);hit=lambda s:sink(a,b,.004,d*s,1500)[1]>1 or sink(b,a,.004,-d*s,1500)[1]>1
    if not hit(0):return d*0
    s=.01
    while s<1.5 and hit(s):s*=1.5
    if s>=1.5:return None
    lo=s/1.5 if s>.01 else 0
    for _ in range(7):
        m=(lo+s)/2
        if hit(m):lo=m
        else:s=m
    return d*(s+GAP)
def pieces(p,t):
    _,w=np.unique(np.round(p,4),axis=0,return_inverse=True);w=w.ravel();e=w[t];l=np.arange(w.max()+1)
    while True:
        m=l[e].min(1);n=l.copy();[np.minimum.at(n,e[:,k],m) for k in range(3)];n=n[n]
        if (n==l).all():return l[w]
        l=n
def blur(g,n,f):
    for ax in(0,1):q=np.pad(g,n,mode='edge');g=f(np.stack([np.roll(q,k,ax)[n:-n,n:-n] for k in range(-n,n+1)]))
    return g
def layer(P,a,b):
    """a rests on b: where b is higher than the underside of a, that spot of a rises, less and less towards its top"""
    lo,hi=np.maximum(a.lo,b.lo),np.minimum(a.hi,b.hi);n=90;S=hi-lo;U=np.full((n,n),1e3);D=np.full((n,n),-1e3);far=3.;ta,tb=a.bvh(),b.bvh()
    for i in range(n):
        for j in range(n):
            x,z=lo[0]+S[0]*(i+.5)/n,lo[2]+S[2]*(j+.5)/n;u=ta.ray_cast(Vector((x,a.lo[1]-.05,z)),Vector((0,1,0)),far)[0];d=tb.ray_cast(Vector((x,b.hi[1]+.05,z)),Vector((0,-1,0)),far)[0]
            if u is not None:U[i,j]=u.y
            if d is not None:D[i,j]=d.y
    L=np.where((U<900)&(D>-900),np.clip(D-U+GAP,0,.2),0);base=float(np.median(L[L>0])) if (L>0).mean()>.5 else 0.;L=blur(blur(L,3,lambda g:g.max(0)),3,lambda g:g.mean(0));mid=float(L.mean())
    for p in P:
        x=np.clip((p[:,0]-lo[0])/S[0]*n-.5,0,n-1.001);z=np.clip((p[:,2]-lo[2])/S[2]*n-.5,0,n-1.001);i,j=x.astype(int),z.astype(int);f,g=x-i,z-j
        k=(L[i,j]*(1-f)+L[i+1,j]*f)*(1-g)+(L[i,j+1]*(1-f)+L[i+1,j+1]*f)*g;h=np.clip((p[:,1]-a.lo[1])/(a.hi[1]-a.lo[1]),0,1);p[:,1]+=k*(1-h)+max(base,mid*.6)*h
def wrap(P,T,b,gap=.012):
    tree=b.bvh();far=float(np.linalg.norm(b.hi-b.lo))*2
    for p,t in zip(P,T):
        near=np.where(((p>b.lo-gap)&(p<b.hi+gap)).all(1))[0];d=np.zeros_like(p);on=np.zeros(len(p))
        for i in near:
            v=Vector(p[i]);c,n,_,l=tree.find_nearest(v)
            if c is None or l>.2:continue
            if inside(tree,v,far):d[i]=c+n*gap-v;on[i]=1
            elif l<gap:d[i]=(v-c)*(gap/max(l,1e-5)-1);on[i]=1
        if not on.any():continue
        e=np.r_[t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]
        for _ in range(6):   # the cloth beside it gives way as well
            s=np.zeros_like(d);k=np.zeros(len(p))
            for x in(0,1):np.add.at(s,e[:,x],d[e[:,1-x]]);np.add.at(k,e[:,x],1)
            s/=np.maximum(k,1)[:,None];d=np.where(on[:,None]>0,d,s)
        p+=d
def bits(P,T,others):
    al=np.concatenate(P);n=0;I=[]
    for p,t in zip(P,T):I.append(t+n);n+=len(p)
    g=pieces(al,np.concatenate(I))
    for k in np.unique(g):
        m=g==k
        for _ in range(12):
            q=al[m];best=0;push=None
            for b in others:
                if (q.max(0)<b.lo).any() or (q.min(0)>b.hi).any() or max(b.hi-b.lo)>12:continue
                tree=b.bvh()
                for v in q[::max(1,len(q)//60)]:
                    v=Vector(v);c,nn,_,l=tree.find_nearest(v)
                    if c is not None and l>best and inside(tree,v,40):best=l;push=c-v+nn*.004
            if push is None:break
            al[m]+=np.array(push)
    n=0
    for p in P:p[:]=al[n:n+len(p)];n+=len(p)
def pack(M,box,balls):
    """round things in an open box: they push each other aside and stay between its walls"""
    idx=lambda q:[i for i,m in enumerate(M) if m[0]==q];B=np.concatenate([M[i][1] for i in idx(box)]);lo,hi=B.min(0)+(.16,.05,.16),B.max(0)-(.16,.05,.16);P={q:np.concatenate([M[i][1] for i in idx(q)]) for q in balls}
    r={q:min((p.max(0)-p.min(0))[[0,2]])/2 for q,p in P.items()};at={q:(p.max(0)+p.min(0))/2 for q,p in P.items()};old={q:c.copy() for q,c in at.items()}
    for _ in range(400):
        for a in balls:
            for b in balls:
                if a<b:
                    d=at[a]-at[b];l=np.linalg.norm(d);w=r[a]+r[b]+GAP-l
                    if w>0:at[a]+=d/l*w*.5;at[b]-=d/l*w*.5
            for k in(0,2):at[a][k]=np.clip(at[a][k],lo[k]+r[a],hi[k]-r[a])
            at[a][1]=max(at[a][1]-.0004,lo[1]+r[a])
    for q in balls:
        for i in idx(q):M[i][1][:]+=at[q]-old[q]
def ops(name):return next((o for r,o in OPS if r.search(name)),[])
def apply(name,M,log=None):
    """M: list of (thing number, points in the world, triangles, ...); the points are changed in place. Gives the meshes that changed."""
    done=set()
    for s in ops(name):
        ride=[int(q) for q in s[-1].split('+')[1:]] if s[-1][0]=='+' else [];s=s[:-1] if ride else s;k=s[0];a=int(s[1]);I=[i for i,m in enumerate(M) if m[0]==a];J=[i for i,m in enumerate(M) if m[0] in ride]
        if not I:print(f'settle: {name} has no #{a}',flush=True);continue
        body=lambda q:Body([(m[1],m[2]) for m in M if m[0]==q]);A=body(a);done|=set(I+J)
        if k=='pack':pack(M,a,[int(x) for x in s[2:]]);done|={i for i,m in enumerate(M) if str(m[0]) in s[2:]}
        elif k=='shift':
            for i in I+J:M[i][1][:]+=np.array([float(x) for x in s[2:5]])
        elif k in('up','apart'):
            B=body(int(s[2]));d=(0,1,0) if k=='up' else (float(s[3]),0,float(s[4])) if len(s)>4 else tuple(((A.lo+A.hi)/2-(B.lo+B.hi)/2)*np.array((1,0,1)));v=free(A,B,d)
            if v is None:print(f'settle: {name} {" ".join(s)}: no way out',flush=True);continue
            if log is not None:log.append(f'{" ".join(s)}: {np.round(v,3).tolist()}')
            for i in I+J:M[i][1][:]+=v
        elif k=='layer':layer([M[i][1] for i in I],A,body(int(s[2])))
        elif k=='wrap':wrap([M[i][1] for i in I],[M[i][2] for i in I],body(int(s[2])))
        elif k=='bits':bits([M[i][1] for i in I],[M[i][2] for i in I],[body(q) for q in {m[0] for m in M}-{a}])
    return done
