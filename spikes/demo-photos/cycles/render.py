# blender -b --factory-startup -P cycles/render.py -- <out folder> <samples> <scale %> <scene> [scene ...]
# ALPHA=1: also writes the outline (<scene>-a.png), for scenes whose things float in front of nothing. OPEN=1: only tells how much of a picture is open background.
# Renders scenes written by export.mjs in Cycles: studio light, camera and meshes here, surfaces in materials.py.
import bpy,sys,os,json,math,time,numpy as np
from mathutils import Matrix,Vector
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
import materials,organic,settle
OUT,SAMPLES,SCALE,*NAMES=sys.argv[sys.argv.index('--')+1:];SAMPLES=int(SAMPLES);SCALE=int(SCALE)
UP=Matrix(((1,0,0,0),(0,0,-1,0),(0,1,0,0),(0,0,0,1)))  # three.js has y up, Blender has z up
mtx=lambda e:Matrix([[e[c*4+r] for c in range(4)] for r in range(4)])
vec=lambda p:(UP@Vector((*p,1))).to_3d()

def gpu():
    p=bpy.context.preferences.addons['cycles'].preferences
    for kind in('OPTIX','HIP','METAL','ONEAPI','CUDA'):
        try:p.compute_device_type=kind
        except TypeError:continue
        p.get_devices();on=[d for d in p.devices if d.type==kind]
        if on:
            for d in p.devices:d.use=d.type==kind
            return kind
    return None

def setup(W,H):
    s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles;c.device='GPU' if gpu() else 'CPU'
    c.samples=SAMPLES;c.use_adaptive_sampling=True;c.adaptive_threshold=.012;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.denoising_input_passes='RGB_ALBEDO_NORMAL';c.denoising_prefilter='ACCURATE'
    try:c.denoising_use_gpu=True
    except AttributeError:pass
    c.max_bounces=14;c.diffuse_bounces=6;c.glossy_bounces=6;c.transmission_bounces=14;c.volume_bounces=1;c.transparent_max_bounces=24;c.sample_clamp_indirect=8;c.blur_glossy=.4;c.caustics_reflective=False;c.caustics_refractive=False
    r=s.render;r.resolution_x,r.resolution_y,r.resolution_percentage=W,H,SCALE;r.image_settings.file_format='OPEN_EXR';r.image_settings.color_depth='16';r.film_transparent=False;r.use_persistent_data=False
    return s

def mesh(e,buf,many,solid,moved=None):
    f=lambda k,t=np.float32:np.frombuffer(buf,t,e[k][1],e[k][0])
    p=f('p').reshape(-1,3);n=f('n').reshape(-1,3) if 'n' in e else None
    tri=(f('i',np.uint32) if 'i' in e else np.arange(len(p),dtype=np.uint32)).reshape(-1,3).astype(np.int32)
    if moved is not None:p=moved
    slot=np.zeros(len(tri),np.int32)
    if many:
        for a,c,m in e['groups']:slot[a//3:(len(tri) if c<0 else (a+c)//3)]=m
    ok=(tri[:,0]!=tri[:,1])&(tri[:,1]!=tri[:,2])&(tri[:,0]!=tri[:,2]);fn=np.cross(p[tri[:,1]]-p[tri[:,0]],p[tri[:,2]]-p[tri[:,0]]);ok&=np.einsum('ij,ij->i',fn,fn)>1e-20;tri,slot,fn=tri[ok],slot[ok],fn[ok]
    if n is not None:
        l=np.linalg.norm(n,axis=1);bad=(l<1e-6)|~np.isfinite(l);n=n.copy();l[bad]=1;n/=l[:,None]
        if bad.any():
            q=np.zeros_like(p)
            for k in range(3):np.add.at(q,tri[:,k],fn)
            q/=np.maximum(np.linalg.norm(q,axis=1),1e-12)[:,None];n[bad]=q[bad]
        back=np.einsum('ij,ij->i',fn,n[tri].sum(1))<0
        # faces and normals must agree, or Cycles shades the face black. Glass keeps its faces, because they say what is inside.
        if solid:
            # and must look outwards, or the colour inside (jelly, amber glass) never starts
            if np.einsum('ij,ij->i',p[tri[:,0]],np.cross(p[tri[:,1]],p[tri[:,2]])).sum()<0:tri=tri[:,::-1];back=~back
            if back.mean()>.5:n=-n
        else:tri[back]=tri[back][:,::-1]
    m=bpy.data.meshes.new('m');m.vertices.add(len(p));m.vertices.foreach_set('co',p.ravel());m.loops.add(tri.size);m.loops.foreach_set('vertex_index',tri.ravel());m.polygons.add(len(tri));m.polygons.foreach_set('loop_start',np.arange(0,tri.size,3,dtype=np.int32));m.polygons.foreach_set('material_index',slot)
    if 'uv' in e:m.uv_layers.new(name='uv').data.foreach_set('uv',f('uv').reshape(-1,2)[tri.ravel()].ravel())
    if 'c' in e:
        c=f('c').reshape(-1,3);a=m.color_attributes.new('col','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.c_[c,np.ones(len(c),np.float32)].astype(np.float32).ravel())
    m.update(calc_edges=True)
    if n is not None:m.normals_split_custom_set_from_vertices(n)
    return m

def panel(name,m,w,h,color,k,spread=None):
    """A soft box: glows on its front only and is never seen by the camera."""
    me=bpy.data.meshes.new(name);me.from_pydata([(-w/2,-h/2,0),(w/2,-h/2,0),(w/2,h/2,0),(-w/2,h/2,0)],[],[(0,3,2,1)]);o=bpy.data.objects.new(name,me);o.matrix_world=m;o.visible_camera=False;o.visible_shadow=False;bpy.context.collection.objects.link(o)
    mt=bpy.data.materials.new(name);mt.use_nodes=True;t=mt.node_tree;t.nodes.clear();g=t.nodes.new('ShaderNodeNewGeometry');e=t.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=(*color,1)
    x=t.nodes.new('ShaderNodeMath');x.operation='MULTIPLY_ADD';x.inputs[1].default_value=-k;x.inputs[2].default_value=k;t.links.new(g.outputs['Backfacing'],x.inputs[0]);t.links.new(x.outputs[0],e.inputs[1]);b=t.nodes.new('ShaderNodeOutputMaterial');y=t.nodes.new('ShaderNodeBsdfTransparent');q=t.nodes.new('ShaderNodeMixShader');t.links.new(g.outputs['Backfacing'],q.inputs[0]);t.links.new(e.outputs[0],q.inputs[1]);t.links.new(y.outputs[0],q.inputs[2]);t.links.new(q.outputs[0],b.inputs[0]);me.materials.append(mt);return o

def aim(at,to):
    z=(at-to).normalized();q=z.to_track_quat('Z','Y').to_matrix().to_4x4();q.translation=at;return q

def light(d,s):
    # something small far out towards the sun is there to cast a shadow (leaves, a window): keep that shadow readable
    L=d['look'];S0=Vector(L['sun']).normalized();T0=Vector(L['target']);shade=any(materials.GOBO.search(d['mats'][x['m'][0]]['from']) or (2.6<(q:=Vector(x['w'][12:15])-T0).dot(S0)<14 and (q-S0*q.dot(S0)).length<2.2) for x in d['meshes'])
    C=L['cycles'] or {};sun=vec(L['sun']).normalized();to=vec(L['target']);cam=(UP@mtx(d['cam']['m'])).translation
    # key: a sun with a wide disc, so shadows are crisp where things touch and soften with distance
    if L['sunPower']>0:
        a=bpy.data.lights.new('key','SUN');a.energy=L['sunPower']*.0062*C.get('key',1.0);a.color=(1,.955,.89);a.angle=math.radians(C.get('soft') or (3.2 if L['leaves'] or C.get('gobo') or shade else 6.5));o=bpy.data.objects.new('key',a);o.rotation_euler=sun.to_track_quat('Z','Y').to_euler();bpy.context.collection.objects.link(o)
    # room light: a studio, not an even grey sky. Bright ceiling bank, big soft box on the key side, dark floor and dark far side.
    w=bpy.data.worlds.new('studio');s.world=w;w.use_nodes=True;t=w.node_tree;N=t.nodes;bg=N['Background'];co=N.new('ShaderNodeTexCoord')
    def dot(v):
        x=N.new('ShaderNodeVectorMath');x.operation='DOT_PRODUCT';t.links.new(co.outputs['Generated'],x.inputs[0]);x.inputs[1].default_value=v;return x.outputs['Value']
    def ramp(x,a,b,k0,k1):
        r=N.new('ShaderNodeMapRange');r.interpolation_type='SMOOTHSTEP';t.links.new(x,r.inputs[0]);r.inputs[1].default_value=a;r.inputs[2].default_value=b;r.inputs[3].default_value=k0;r.inputs[4].default_value=k1;return r.outputs[0]
    def add(a,b):
        x=N.new('ShaderNodeMath');t.links.new(a,x.inputs[0]);t.links.new(b,x.inputs[1]);return x.outputs[0]
    f=L['fill']*C.get('fill',.62);side=1 if sun.x<0 else -1
    k=add(ramp(dot((0,0,1)),-.35,.95,.16*f,1.05*f),ramp(dot(Vector((-side*.75,-.35,.45)).normalized()),.62,.9,0,2.3*f));k=add(k,ramp(dot(Vector((side*.9,-.25,.25)).normalized()),.90,.97,0,1.1*f))
    m=N.new('ShaderNodeCombineColor');
    for i,q in enumerate((.98,1,1.05)):
        x=N.new('ShaderNodeMath');x.operation='MULTIPLY';t.links.new(k,x.inputs[0]);x.inputs[1].default_value=q;t.links.new(x.outputs[0],m.inputs[i])
    t.links.new(m.outputs[0],bg.inputs[0])
    # the camera itself sees the plain background of the set where no wall stands (a sky): lit so that the tone curve gives back that very colour
    q=np.array(L['wall'],np.float32);lo,hi=.01,40.
    for _ in range(30):
        z=math.sqrt(lo*hi)
        if float(aces(q*z,L['exposure'])@LUM)<float(q@LUM):lo=z
        else:hi=z
    sky=N.new('ShaderNodeBackground');sky.inputs[0].default_value=(*(q*z).tolist(),1);lp=N.new('ShaderNodeLightPath');mx=N.new('ShaderNodeMixShader');wo=next(n for n in N if n.type=='OUTPUT_WORLD');t.links.new(lp.outputs['Is Camera Ray'],mx.inputs[0]);t.links.new(bg.outputs[0],mx.inputs[1]);t.links.new(sky.outputs[0],mx.inputs[2]);t.links.new(mx.outputs[0],wo.inputs[0])
    for i,l in enumerate(d['lights']):panel(f'box{i}',UP@mtx(l['m']),l['w'],l['h'],l['c'],l['k'])
    for i,l in enumerate(d.get('spots',[])):
        a=bpy.data.lights.new(f'spot{i}','SPOT');a.energy=l['k']*4*math.pi;a.color=l['c'];a.spot_size=2*l['angle'];a.spot_blend=l['soft'];a.shadow_soft_size=.4;o=bpy.data.objects.new(a.name,a);o.matrix_world=aim(vec(l['at']),vec(l['to']));bpy.context.collection.objects.link(o)
    return sun,to,cam,side,f,C

def rim(d,s,to,cam,side,f,C):
    """Rim light: a tall strip behind the product, opposite the key. It only shows at glancing angles, where Fresnel makes every surface reflect."""
    k=C.get('rim',1)
    if not k:return
    dg=bpy.context.evaluated_depsgraph_get();back=(to-cam);back.z=0;dist=back.length
    if dist<2:return   # camera straight above
    back.normalize();right=back.cross(Vector((0,0,1)));z=to.z+1.3
    # how much room is there behind the product before the wall?
    room=[];
    for h in(.6,1.6,2.6):
        for x in(-1.7,1.7):
            o=to+right*x;o.z=max(.3,to.z+h);hit,loc,*_=s.ray_cast(dg,o,back,distance=9);room.append((loc-o).length if hit else 9)
    deep=min(2.6,min(room)*.75);size=min(1.4,max(.5,dist*.1))
    for sd,w in((side,1),(-side,.45)):
        p=to+right*(sd*2.5)+back*max(deep,.05);p.z=max(z,1.6)
        # inside a shelf or a niche the strip would stand in a wall: leave it out there
        q=aim(p,to+Vector((0,0,.25)));edge=[q@Vector((x*size*.5,y*size*1.2,0)) for x in(-1,0,1) for y in(-1,0,1)];start=to-back*.9+Vector((0,0,.9))
        if sum(s.ray_cast(dg,start,(e-start).normalized(),distance=(e-start).length)[0] for e in edge)>2 or any(s.ray_cast(dg,q@Vector((0,0,0)),(e-p).normalized(),distance=(e-p).length)[0] for e in edge if (e-p).length>1e-3):continue
        panel('rim',aim(p,to+Vector((0,0,.25))),size,size*2.4,(1,.97,.93),(4.5+5*f)*k*w)

# Developing the picture. Blender hands over raw light (EXR); the tone curve is the one the sets were designed with (three.js ACES),
# so a template's yellow stays that yellow. Exposure is metered: as bright as the photo it replaces (REF folder), if there is one.
LUM=np.array((.2126,.7152,.0722),np.float32)
IN=np.array(((.59719,.35458,.04823),(.07600,.90834,.01566),(.02840,.13383,.83777)),np.float32);OUTM=np.array(((1.60475,-.53108,-.07367),(-.10208,1.10813,-.00605),(-.00327,-.07276,1.07602)),np.float32)
def aces(c,k):
    v=(c*(k/.6))@IN.T;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);return np.clip(v@OUTM.T,0,1)
def pixels(path,n=3):
    im=bpy.data.images.load(path,check_existing=False);im.colorspace_settings.name='Non-Color';w,h=im.size;a=np.empty(w*h*im.channels,np.float32);im.pixels.foreach_get(a);a=a.reshape(h,w,-1)[...,:n].copy();bpy.data.images.remove(im);return a
def keep(exr,n=3):   # raw light for crops.py and cutouts.py: top row first, half floats
    np.save(exr[:-4]+'.npy',np.clip(pixels(exr,n)[::-1],0,6e4).astype(np.float16));os.remove(exr)
bright=lambda c:float(np.log(c@LUM+.02).mean())
def develop(name,exr,base):
    if os.environ.get('ALPHA'):   # things that float in front of nothing: the colour goes into the picture, the outline into <name>-a.png, for crops.py
        raw=pixels(exr,4);al=np.clip(raw[...,3],0,1);raw=raw[...,:3]/np.maximum(al,.02)[...,None];h,w=al.shape;im=bpy.data.images.new('a',w,h);im.colorspace_settings.name='Non-Color';im.pixels.foreach_set(np.dstack((al,al,al,np.ones_like(al))).astype(np.float32).ravel());im.filepath_raw=os.path.join(OUT,name+'-a.png');im.file_format='PNG';im.save();bpy.data.images.remove(im)
    else:raw=pixels(exr)
    ref=next((f for e in('.jpg','.webp','.png') if os.path.exists(f:=os.path.join(REF,name+e))),None);k=base
    if ref:
        a=pixels(ref);want=bright(np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4));small=raw[::4,::4];lo,hi=base/3,base*3
        for _ in range(18):
            k=math.sqrt(lo*hi)
            if bright(aces(small,k))<want:lo=k
            else:hi=k
    k*=2**EV;c=aces(raw,k);c=np.where(c<=.0031308,c*12.92,1.055*np.maximum(c,1e-9)**(1/2.4)-.055);c+=np.random.default_rng(1).uniform(-.5,.5,c.shape)/255   # the noise hides steps in smooth walls
    h,w=c.shape[:2];im=bpy.data.images.new('out',w,h);im.colorspace_settings.name='sRGB';im.pixels.foreach_set(np.dstack((np.clip(c,0,1),np.ones((h,w)))).astype(np.float32).ravel());im.filepath_raw=os.path.join(OUT,name+'.png');im.file_format='PNG';im.save();bpy.data.images.remove(im);(keep if KEEP else os.remove)(exr);return math.log2(k/base)

def settled(name,d,buf):
    """meshes that settle.py moved: their new points, in their own space"""
    if not settle.ops(name):return {}
    L=[];I=[];W=[]
    for i,x in enumerate(d['meshes']):
        fr=d['mats'][x['m'][0]]['from']
        if organic.gone(name,fr,x['at'][0]) or organic.scan(name,fr,x['at'][0]) is not None or materials.GOBO.search(fr):continue
        e=d['geos'][x['g']];p=np.frombuffer(buf,np.float32,e['p'][1],e['p'][0]).reshape(-1,3);M=np.array(x['w'],np.float64).reshape(4,4);L.append((x['at'][0],p@M[:3,:3]+M[3,:3],(np.frombuffer(buf,np.uint32,e['i'][1],e['i'][0]) if 'i' in e else np.arange(len(p),dtype=np.uint32)).reshape(-1,3).astype(np.int64)));I.append(i);W.append(M)
    return {I[k]:((L[k][1]-W[k][3,:3])@np.linalg.inv(W[k][:3,:3])).astype(np.float32) for k in settle.apply(name,L)}

def scene(name):
    t0=time.time();bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.preferences.addon_enable(module='cycles');src=os.path.join(os.environ.get('STUDIO',os.path.join(HERE,'..')),'.cycles',name);d=json.load(open(os.path.join(src,'scene.json')));buf=open(os.path.join(src,'geo.bin'),'rb').read()
    s=setup(d['W'],d['H']);solid=[m.get('transmission',0)>.5 for m in d['mats']];made={};size={}
    # how big is everything that uses a material? Walls and table tops get broad, calm variation; small parts get fine detail.
    for x in d['meshes']:
        e=d['geos'][x['g']];p=np.frombuffer(buf,np.float32,e['p'][1],e['p'][0]).reshape(-1,3);M=np.array(mtx(x['w']))[:3,:3];r=float(np.linalg.norm((p.max(0)-p.min(0))@np.abs(M.T)))
        for m in x['m']:size[m]=max(size.get(m,0),r)
    px=d['H']/(2*math.tan(math.radians(d['cam']['fov']/2))*max(.01,d['cam']['focus']));u=px/280*(d['look']['cycles'] or {}).get('fine',1)   # detail follows the camera
    mats=[materials.make(i,m,size.get(i,1),src,name,u) for i,m in enumerate(d['mats'])]
    scans={};moved=settled(name,d,buf)
    for ix,x in enumerate(d['meshes']):
        fr=d['mats'][x['m'][0]]['from']
        at=(x.get('at') or [-1])[0]
        if organic.gone(name,fr,at):continue
        if (q:=organic.scan(name,fr,at)) is not None:
            e=d['geos'][x['g']];p=np.frombuffer(buf,np.float32,e['p'][1],e['p'][0]).reshape(-1,3);p=p@np.array((UP@mtx(x['w'])).to_3x3()).T+np.array((UP@mtx(x['w'])).translation);scans.setdefault(q,[]).extend(organic.islands(np,p,(np.frombuffer(buf,np.uint32,e['i'][1],e['i'][0]) if 'i' in e else np.arange(len(p))).reshape(-1,3)) if organic.SCAN[q][3]==0 else [(p.min(0).tolist(),p.max(0).tolist())]);continue
        sl=any(solid[m] for m in x['m']);key=(x['g'],sl,x['many'],ix if ix in moved else -1)
        if key not in made:
            made[key]=mesh(d['geos'][x['g']],buf,x['many'],sl,moved.get(ix))
            for _ in x['m']:made[key].materials.append(None)
        o=bpy.data.objects.new('o',made[key]);bpy.context.collection.objects.link(o);o.matrix_world=UP@mtx(x['w'])
        for i,m in enumerate(x['m']):o.material_slots[i].link='OBJECT';o.material_slots[i].material=mats[m]
        fr=d['mats'][x['m'][0]]['from']
        if materials.GOBO.search(fr):o.visible_camera=o.visible_glossy=o.visible_diffuse=o.visible_transmission=False
    for q,b in scans.items():organic.place(bpy,q,b,HERE)
    sun,to,cam,side,f,C=light(d,s);bpy.context.view_layer.update();rim(d,s,to,cam,side,f,C)
    c=bpy.data.cameras.new('cam');k=d['cam'];c.sensor_height=35/max(1,d['W']/d['H']);c.sensor_fit='VERTICAL';c.lens=.5*c.sensor_height/math.tan(math.radians(k['fov']/2));c.dof.use_dof=True;c.dof.focus_distance=k['focus'];c.dof.aperture_fstop=k['fStop'];c.dof.aperture_blades=0;c.clip_end=500;o=bpy.data.objects.new('cam',c);o.matrix_world=UP@mtx(k['m']);bpy.context.collection.objects.link(o);s.camera=o
    if C.get('film'):   # a cut-out: nothing behind it, soft edge kept in the EXR. Outfits turn a full circle.
        s.render.film_transparent=True;s.render.image_settings.color_mode='RGBA';t1=time.time();n=C.get('spin') or 0
        if n:
            e=bpy.data.objects.new('turn',None);bpy.context.collection.objects.link(e)
            for x in[x for x in bpy.data.objects if x.type=='MESH' and x.name.split('.')[0]=='o']:x.parent=e
            s.render.use_persistent_data=True
        for i in range(max(1,n)):
            if n:e.rotation_euler.z=i/n*2*math.pi
            s.render.filepath=os.path.join(OUT,f'{name}-f{i:02d}.exr' if n else name+'.exr');bpy.ops.render.render(write_still=True);keep(s.render.filepath,4)
        print(f'DONE {name}: {max(1,n)} pictures, {time.time()-t1:.0f}s',flush=True);return
    if os.environ.get('OPEN'):   # how much of the picture is open background?
        s.render.film_transparent=True;s.render.image_settings.color_mode='RGBA';s.cycles.samples=4;s.cycles.use_denoising=False;f=os.path.join(OUT,name+'-open.exr');s.render.filepath=f;bpy.ops.render.render(write_still=True);print(f'OPEN {name} {(pixels(f,4)[...,3]<.5).mean():.4f}',flush=True);os.remove(f);return
    if os.environ.get('ALPHA'):s.render.film_transparent=True;s.render.image_settings.color_mode='RGBA'
    t1=time.time();exr=os.path.join(OUT,name+'.exr');s.render.filepath=exr;bpy.ops.render.render(write_still=True);ev=develop(name,exr,d['look']['exposure']*2**C.get('ev',0));print(f'DONE {name}: ev {ev:+.2f}, scene {t1-t0:.0f}s, render {time.time()-t1:.0f}s',flush=True)
EV=float(os.environ.get('EV','0'));KEEP=os.environ.get('KEEP');REF=os.environ.get('REF',os.path.join(HERE,'../../../packages/templates/assets/demo'))
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True);OUT=os.path.abspath(OUT)
    if os.name=='nt':   # a long queue must not stop because Windows falls asleep; ends with this program
        import ctypes;ctypes.windll.kernel32.SetThreadExecutionState(0x80000001)
    for n in NAMES:
        try:scene(n)
        except Exception as e:
            import traceback;print('FAILED',n);traceback.print_exc()
