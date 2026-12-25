# blender -b --factory-startup -P cycles/collide.py -- <out.json> [scene ...]
# Which things sink into each other, and which float? Works on the scenes export.mjs wrote, before any light or material.
# A thing = one object the set put down (the first step under the scene). Clothes and their hanger are compared as well, although they are one thing.
# sink: how deep points of one thing lie inside another (scene units; a product is about 2 to 3 units high). gap: empty space under a thing that stands on nothing.
import bpy,sys,os,re,json,numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
import organic,materials,settle
from settle import sink
OUT,*NAMES=sys.argv[sys.argv.index('--')+1:];ROOT=os.path.join(os.environ.get('STUDIO',os.path.join(HERE,'..')),'.cycles')
MIN=float(os.environ.get('MIN','.008'))
HANGER=re.compile(r'\bhanger\b|<hang<nightwear')
def load(name):
    src=os.path.join(ROOT,name);d=json.load(open(os.path.join(src,'scene.json'),encoding='utf8'));buf=open(os.path.join(src,'geo.bin'),'rb').read();T={};L=[]
    for x in d['meshes']:
        fr=d['mats'][x['m'][0]]['from']
        if not x.get('at') or organic.gone(name,fr,x['at'][0]) or organic.scan(name,fr,x['at'][0]) is not None or materials.GOBO.search(fr):continue
        e=d['geos'][x['g']];p=np.frombuffer(buf,np.float32,e['p'][1],e['p'][0]).reshape(-1,3);t=(np.frombuffer(buf,np.uint32,e['i'][1],e['i'][0]) if 'i' in e else np.arange(len(p),dtype=np.uint32)).reshape(-1,3)
        M=np.array(x['w'],np.float64).reshape(4,4);p=p@M[:3,:3]+M[3,:3];L.append((x['at'][0],p,t.astype(np.int64),fr))
    log=[];settle.apply(name,L,log)
    if log:print(name,'settled',*[f'\n   {q}' for q in log],flush=True)
    for k,p,t,fr in L:T.setdefault((k,'hanger' if HANGER.search(fr) else ''),[]).append((p,t,fr))
    return d,T
class Thing(settle.Body):
    def __init__(s,key,parts):super().__init__([(p,t) for p,t,_ in parts]);s.key=key;f=[x for _,_,x in parts];s.name=max(set(f),key=f.count)
def gap(a,all):
    """least empty space straight below the lowest part of a"""
    low=a.p[a.p[:,1]<a.lo[1]+max(.02,.04*(a.hi[1]-a.lo[1]))];low=low[np.random.default_rng(1).permutation(len(low))[:300]];g=9
    for b in all:
        if b is a or b.hi[0]<a.lo[0] or b.lo[0]>a.hi[0] or b.hi[2]<a.lo[2] or b.lo[2]>a.hi[2] or b.lo[1]>a.lo[1]+.05:continue
        for v in low:
            h=b.bvh().ray_cast(Vector(v)+Vector((0,.05,0)),Vector((0,-1,0)),9)
            if h[0] is not None:g=min(g,h[3]-.05-(v[1]-a.lo[1])*0)
    return g
if __name__=='__main__':
    res={}
    for name in NAMES or sorted(os.listdir(ROOT)):
        if not os.path.exists(os.path.join(ROOT,name,'scene.json')):continue
        try:d,T=load(name)
        except Exception as e:print('FAILED',name,e,flush=True);continue
        A=[Thing(k,v) for k,v in T.items()];out=[]
        for a in A:
            for b in A:
                if a is b or (a.key[0]==b.key[0] and (a.key[1]==b.key[1] or a.key[1])):continue   # a hanger belongs inside its shirt; the shirt does not belong inside the hanger
                s,n,at=sink(a,b,MIN)
                if s>=MIN:out.append(['sink',a.name,b.name,round(s,3),n,at,a.key,b.key])
            if len(a.p)>30 and not a.key[1] and max(a.hi-a.lo)<8 and (g:=gap(a,A))>.02 and g<9:out.append(['gap',a.name,'',round(g,3),0,[round(float(c),2) for c in(a.lo+a.hi)/2],a.key,None])
        out.sort(key=lambda r:-r[3]);res[name]=out;print(name,len(A),'things',*[f'\n   {r[0]} {r[3]:.3f} {r[1][:34]} {"in "+r[2][:34] if r[2] else ""} x{r[4]} {r[5]}' for r in out[:14]],flush=True)
    json.dump(res,open(OUT,'w'))
