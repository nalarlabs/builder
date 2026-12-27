# Fruit, bread, leaves and flowers modelled in code look fake. So they are either left out of the picture, or replaced by a scan of the real thing
# (Poly Haven, CC0; node cycles/scans.mjs downloads them). Left: which scenes. Middle: which parts, by the functions that made them (see materials.py).
import re,os,math
GONE=[(re.compile(a),re.compile(b)) for a,b in [
 (r'^(chilli-jar|warm-kitchen-food|food)',r'^chilli\b|shallot|^spicyChips|^beans|<beans|peanuts|^shellNut|sambalDish'),
 (r'^corner-shop',r'^beans'),
 (r'^(soft-glow-beauty|beauty)',r'^petalMat|teaSprig|^leafMat|^lavender|^berry'),
 (r'^bake-list-[13]$',r'^(china<)?plate|boluSlice|nastarPile|^crumbs'),
 (r'^bake-list',r'^curvedLabel<bolu|^crumbs'),
 (r'^primary-room|^ref-(shape-shelf|gallery-floor)',r'^ballFlower'),
 (r'^garden-corner',r'lemongrass|^frond'),
 (r'^ref-amber-shelf-(pair|halves|hello)',r'^orange|^leafMat|^petalMat'),
 (r'^ref-navy-flask',r'^orange'),
 (r'^ref-tilted-can-fruit',r'^citrus<disc|^cherry'),(r'^ref-tilted-can-(table|teal)',r'disc\b|^cherry|<mint'),
 (r'^ref-tilted-can-table',r'^build'),(r'^ref-tin-parade-e',r'^chilli\b|^sauce|^build'),(r'^ref-tile-library-facade',r'^leafy|^#[68]$'),
 (r'^ref-quiet-dusk',r'^frond'),
 (r'^pastel-plan(-3)?$',r'^blooms'),
 (r'^ref-quiet-timber-room',r'^#(149|15\d|16[0-6])$'),
]]
SCAN=[(re.compile(a),re.compile(b),*c) for a,b,*c in [   # ..., scan, how many in a row, size, turn (degrees around the picture's x, then up axis)
 (r'^bake-list',r'^sector<bolu$|^sector<bolu<',('carrot_cake',),1,1.0,(0,0)),
 (r'^bake-list',r'^breadM<roti',('hamburger_buns_01','hamburger_buns_02','hamburger_buns_03'),4,1.2,(0,0),{'tint':(1.55,.86,.36),'lift':.35}),
 (r'^bake-list',r'^breadM<bun',('hamburger_buns_03',),1,1.0,(0,20),{'tint':(1.55,.86,.36)}),
 (r'^bake-list',r'^nbOut<nastar$|^nbOut<nastar<',('hamburger_buns_01','hamburger_buns_02','hamburger_buns_03'),0,1.0,(0,0),{'tint':(1.7,.86,.26),'gloss':.35}),   # 0: one for every separate piece
 (r'^ref-quiet-dusk-quiet',r'^pr\b',('food_pears_asian_01',),1,1.05,(0,0),{'lift':.55}),
 (r'^ref-tilted-can-fruit',r'^disc\b',('lemon','food_lime_01','lemon','food_pomegranate_01','lemon','food_lime_01'),0,1.02,(90,0)),
 (r'^ref-tilted-can-table',r'^citrus\b',('lemon','food_lime_01'),0,1.0,(90,40)),
 (r'^ref-tilted-can-teal',r'^citrus\b',('food_lime_01','lemon'),0,1.0,(90,40)),
 (r'^(garden-corner|ref-shape-shelf)',r'^moneyPlant',('calathea_orbifolia_01_a',),1,1.1,(0,0)),
 (r'^ref-tile-library-kitchen',r'^#(29|30|31|32)$',('lemon',),0,1.0,(90,40)),
 (r'^ref-tile-library-kitchen',r'^leafy',('anthurium_botany_01_a',),1,.8,(0,30)),
 (r'^ref-tile-library-hall',r'^leafy',('anthurium_botany_01_a',),1,.9,(0,30)),
 (r'^ref-one-good-shelf',r'^leafy',('anthurium_botany_01_a',),1,1.0,(0,0)),
 (r'^ref-low-light-terrace',r'^frond',('fern_02_a',),1,1.0,(0,0)),
 (r'^ref-amber-shelf-bits',r'^orange',('lemon',),1,.95,(90,35)),
 (r'^ref-amber-shelf-bits',r'cucumber',('food_avocado_01',),1,1.0,(90,-30)),
 (r'^ref-amber-shelf-bits',r'^coconut',('food_kiwi_01',),1,.8,(90,50)),
 (r'^ref-amber-shelf-bits',r'teaSprig',('food_ginger_01',),1,1.0,(90,-40)),
 (r'^ref-amber-shelf-bits',r'^petalMat',('food_pomegranate_01',),1,.95,(35,0)),
 (r'^ref-amber-shelf-bits',r'^oats',('food_lime_01',),1,.8,(90,-50)),
 (r'^ref-amber-shelf-bits',r'aloe',('food_pears_asian_01',),1,1.0,(0,0)),
]]
def changed(name):return any(a.search(name) for a,_ in GONE) or any(r[0].search(name) for r in SCAN)
def gone(name,fr,at=-1):return any(a.search(name) and (b.search(fr) or b.search(f'#{at}')) for a,b in GONE)
def scan(name,fr,at=-1):return next((i for i,r in enumerate(SCAN) if r[0].search(name) and (r[1].search(fr) or r[1].search(f'#{at}'))),None)
def islands(np,p,tri):
    """the separate pieces of one mesh, as boxes"""
    _,w=np.unique(np.round(p,4),axis=0,return_inverse=True);w=w.ravel();t=w[tri];l=np.arange(w.max()+1)
    while True:
        m=l[t].min(1);n=l.copy();[np.minimum.at(n,t[:,k],m) for k in range(3)];n=n[n]
        if (n==l).all():break
        l=n
    g=l[w];return [(p[g==k].min(0).tolist(),p[g==k].max(0).tolist()) for k in np.unique(g)]
def place(bpy,i,boxes,here):
    """puts the scan where the old parts were: same middle, same width, standing on the same ground"""
    from mathutils import Vector,Matrix
    _,_,ids,n,size,(tilt,turn),*o=SCAN[i];o=o[0] if o else {};kinds=[]
    for id in ids:
        file=max((f for f in os.listdir(os.path.join(here,'../.cycles/scans')) if id.startswith(f)),key=len);old=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=os.path.join(here,'../.cycles/scans',file,file+'.gltf'));new=[x for x in bpy.data.objects if x not in old]
        keep=[x for x in new if x.type=='MESH' and (file==id or x.name.split('.')[0]==id)];kinds.append([(x.data,x.matrix_world.copy()) for x in keep])
        for x in keep:
            for q in x.data.materials:
                t=q.node_tree;b=t.nodes.get('Principled BSDF')
                if not b:continue
                b.inputs['Subsurface Weight'].default_value=.12;b.inputs['Subsurface Radius'].default_value=(1,.5,.3);b.inputs['Subsurface Scale'].default_value=.02
                if 'tint' in o and b.inputs['Base Color'].links:
                    c=b.inputs['Base Color'].links[0].from_socket;g=t.nodes.new('ShaderNodeMix');g.data_type='RGBA';g.blend_type='MULTIPLY';g.inputs[0].default_value=1;t.links.new(c,g.inputs[6]);g.inputs[7].default_value=(*o['tint'],1);h=t.nodes.new('ShaderNodeGamma');h.inputs[1].default_value=1.0;t.links.new(g.outputs[2],h.inputs[0]);t.links.new(h.outputs[0],b.inputs['Base Color'])
                if 'gloss' in o:b.inputs['Coat Weight'].default_value=o['gloss'];b.inputs['Coat Roughness'].default_value=.3
        for x in new:bpy.data.objects.remove(x)
    def put(kind,lo,hi,w,turn):
        T=Matrix.Rotation(math.radians(turn),4,'Z')@Matrix.Rotation(math.radians(tilt),4,'X');P=[T@m@v.co for d,m in kind for v in d.vertices];a=Vector([min(p[k] for p in P) for k in range(3)]);b=Vector([max(p[k] for p in P) for k in range(3)]);s=w*size/max(b.x-a.x,b.y-a.y);at=(lo+hi)/2;at.z=lo.z+o.get('lift',0)*(b.z-a.z)*s
        S=Matrix.Translation(at)@Matrix.Scale(s,4)@Matrix.Translation(Vector((-(a.x+b.x)/2,-(a.y+b.y)/2,-a.z)))@T
        for d,m in kind:x=bpy.data.objects.new('scan',d);x.matrix_world=S@m;bpy.context.collection.objects.link(x)
    if n==0:
        big=max(max(b[1][k]-b[0][k] for k in range(3)) for b in boxes)
        done=[]
        for a,b in boxes:
            a,b=Vector(a),Vector(b);c=(a+b)/2;j=len(done)
            if max(b-a)>.5*big and all((c-q).length>.35*max(b-a) for q in done):done.append(c);put(kinds[j%len(kinds)],a,b,max(b.x-a.x,b.y-a.y),j*137)
        return
    lo=Vector([min(b[0][k] for b in boxes) for k in range(3)]);hi=Vector([max(b[1][k] for b in boxes) for k in range(3)]);ax=0 if hi.x-lo.x>=hi.y-lo.y else 1;w=(hi[ax]-lo[ax])/n if n>1 else max(hi.x-lo.x,hi.y-lo.y)
    for j in range(n):
        a,b=lo.copy(),hi.copy()
        if n>1:a[ax]=lo[ax]+w*j;b[ax]=a[ax]+w
        put(kinds[j%len(kinds)],a,b,w,turn+j*97*(n>1))
