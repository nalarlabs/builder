// Makes stand-ins for a seller's ordinary phone photos (messy table, warm bulb, tilted, grainy).
// Computer-rendered by us: no real shop, brand or person. Usage: node phone-photos.cjs [scene...]
const path = require('path'), fs = require('fs')
const { chromium } = require('../editor/node_modules/playwright')
const OUT = path.join(__dirname, '../../prototype/public/demo-photos')
const NAMES = ['beauty', 'food', 'clothes', 'gadgets', 'home']
const want = process.argv.slice(2)
const FS = `#version 300 es
precision highp float; out vec4 o; uniform vec2 R; uniform int S; uniform int V; uniform float F; uniform sampler2D P;
float sd; float rnd(){ sd=fract(sin(sd*78.233+12.9898)*43758.5453); return sd; }
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); }
float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*n(p); p=p*2.03+7.; a*=.5; } return s; }
mat2 rt(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
float bx(vec3 p,vec3 b,float r){ vec3 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r; }
float cy(vec3 p,float r,float hh,float k){ vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,hh)+k; return min(max(d.x,d.y),0.)+length(max(d,0.))-k; }
float tor(vec3 p,float a,float b){ return length(vec2(length(p.xy)-a,p.z))-b; }
vec2 u(vec2 a,vec2 b){ return a.x<b.x?a:b; }
float smn(float a,float b,float k){ float x=max(k-abs(a-b),0.)/k; return min(a,b)-x*x*k*.25; }
float bottle(vec3 p,float r,float hh){ float b=cy(p-vec3(0,hh,0),r,hh,.06); return smn(b,cy(p-vec3(0,2.*hh+.1,0),r*.38,.14,.02),.12); }
vec2 clutter(vec3 p){ vec3 q=p-vec3(-1.75,.42,-1.5); q.xz*=rt(.4); vec2 d=vec2(bx(q,vec3(.6,.42,.45),.02),20.);
  q=p-vec3(1.95,.3,-1.35); q.xz*=rt(-.5); d=u(d,vec2(bx(q,vec3(.5,.3,.36),.02),21.));
  q=p-vec3(1.9,.72,-1.35); q.xz*=rt(.2); d=u(d,vec2(bx(q,vec3(.42,.1,.3),.03),22.));
  vec3 c=p-vec3(0,.025,1.05); float w=c.z-.16*sin(c.x*2.3)-.08*sin(c.x*5.1); if(p.x<-.55) d=u(d,vec2(length(vec2(w,c.y))-.022,23.)); return d; }
bool W(int k){ return V==0||V==k; } // V 0 = everything, 1-4 = one product on its own
vec3 AT(){ if(V==0) return vec3(0); if(S==0) return V==1?vec3(-.55,0,.05):V==2?vec3(.12,0,-.25):V==3?vec3(.72,0,.2):vec3(.02,0,.62); if(S==1) return V==1?vec3(-.62,0,0):V==2?vec3(.2,0,.28):V==3?vec3(.55,0,-.45):vec3(.95,0,.68); if(S==3) return V==1?vec3(-.45,0,.25):V==2?vec3(.38,0,.05):V==3?vec3(1.08,0,.72):vec3(-1.05,0,.95); if(S==4) return V==1?vec3(-.45,0,.1):V==2?vec3(.52,0,-.1):V==3?vec3(.52,.42,-.1):vec3(.25,0,.85); return V==4?vec3(.98,0,.5):vec3(0); }
float tee(vec3 p){ vec2 a=vec2(abs(p.x),p.z); vec2 b=abs(a-vec2(0,.12))-vec2(.44,.62); float f=length(max(b,0.))+min(max(b.x,b.y),0.); vec2 c=(a-vec2(.52,-.32))*rt(-.62); b=abs(c)-vec2(.27,.17); f=min(f,length(max(b,0.))+min(max(b.x,b.y),0.)); f=max(f,-(length(p.xz-vec2(0,-.53))-.17)); float h=.03+.018*fb(p.xz*3.)+.01*sin(p.x*7.+p.z*3.); vec2 e=vec2(f,abs(p.y-h*.5)-h*.5)+.012; return min(max(e.x,e.y),0.)+length(max(e,0.))-.012; }
vec2 map(vec3 p){ vec2 d=vec2(p.y,1.); d=u(d,vec2(p.z+2.7,2.)); d=u(d,clutter(p)); vec3 q; p+=AT();
  if(S==2&&V>0&&V<3){ q=p; q.xz*=rt(V==1?.12:-.16); return u(d,vec2(tee(q)*.7,V==1?10.:12.)); }
  if(S==0){ if(W(1)){ q=p-vec3(-.55,0,.05); d=u(d,vec2(bottle(q,.27,.5),3.)); d=u(d,vec2(cy(q-vec3(0,1.28,0),.14,.14,.02),6.)); }
    if(W(2)){ q=p-vec3(.12,0,-.25); d=u(d,vec2(bottle(q,.23,.68),4.)); d=u(d,vec2(cy(q-vec3(0,1.62,0),.12,.12,.02),6.)); }
    if(W(3)){ q=p-vec3(.72,.17,.2); d=u(d,vec2(cy(q,.31,.17,.05),5.)); d=u(d,vec2(cy(q-vec3(0,.25,0),.325,.085,.03),6.)); }
    if(W(4)){ q=p-vec3(.02,.09,.62); q.xz*=rt(.7); q=q.yxz; d=u(d,vec2(cy(q,.095,.36,.04),7.)); } }
  if(S==1){ if(W(1)){ q=p-vec3(-.62,.42,.0); d=u(d,vec2(cy(q,.36,.42,.07),3.)); d=u(d,vec2(cy(q-vec3(0,.5,0),.34,.09,.02),6.)); }
    if(W(2)){ q=p-vec3(.2,.36,.28); d=u(d,vec2(cy(q,.33,.36,.07),4.)); d=u(d,vec2(cy(q-vec3(0,.43,0),.31,.08,.02),6.)); }
    if(W(3)){ q=p-vec3(.55,.62,-.45); q.xz*=rt(-.25); q.yz*=rt(-.08); float t=.2*(1.-smoothstep(.2,.64,abs(q.y))); d=u(d,vec2((bx(q,vec3(.42,.62,.03+t),.02)-.012*n(q.xy*9.))*.7,5.)); }
    if(W(4)){ q=p-vec3(.95,.035,.68); d=u(d,vec2(cy(q,.42,.035,.03),8.)); for(int i=0;i<6;i++){ float a=float(i)*1.05; vec3 k=q-vec3(.2*cos(a),.1+.05*float(i%2),.2*sin(a)); k.xz*=rt(a); d=u(d,vec2(bx(k,vec3(.13,.05,.1),.045),9.)); } } }
  if(S==2){ if(V!=4) for(int i=0;i<5;i++){ if(V==3&&i>1) break; float f=float(i); q=p-vec3(-.28+.05*sin(f*2.3),.13+f*.235,-.05+.04*cos(f*3.)); q.xz*=rt(.16+.07*sin(f*4.)); float w=.02*fb(q.xz*4.+f*9.)+.012*sin(q.x*9.+f)*smoothstep(.2,.5,abs(q.z)); d=u(d,vec2((bx(q,vec3(.68,.115,.5),.1)-w)*.75,V==3?13.+f:10.+f)); }
    if(W(4)){ q=p-vec3(.98,.2,.5); q.xz*=rt(-.35); d=u(d,vec2((bx(q,vec3(.36,.18,.27),.16)-.05*fb(q.xz*6.))*.7,15.)); } }
  if(S==3){ if(W(1)){ q=p-vec3(-.45,.06,.25); q.xz*=rt(.35); d=u(d,vec2(bx(q,vec3(.33,.055,.66),.05),3.)); d=u(d,vec2(bx(q-vec3(-.16,.06,-.45),vec3(.11,.03,.15),.03),6.)); }
    if(W(2)){ q=p-vec3(.38,.06,.05); q.xz*=rt(-.2); d=u(d,vec2(bx(q,vec3(.33,.055,.66),.05),4.)); d=u(d,vec2(bx(q-vec3(-.16,.06,-.45),vec3(.11,.03,.15),.03),6.)); }
    if(W(3)){ q=p-vec3(1.08,.14,.72); d=u(d,vec2(bx(q,vec3(.24,.14,.2),.12),5.)); } if(V==0){ q=p-vec3(-.1,.5,-.72); q.xz*=rt(.12); d=u(d,vec2(bx(q,vec3(.42,.5,.14),.02),7.)); }
    if(W(4)){ q=p-vec3(-1.05,.05,.95); q=q.xzy; for(int i=0;i<3;i++) d=u(d,vec2(tor(q-vec3(0,0,float(i)*.045),.24+.015*float(i),.026),8.)); } }
  if(S==4){ if(W(1)){ q=p-vec3(-.45,.4,.1); float m=max(cy(q,.36,.4,.04),-cy(q-vec3(0,.12,0),.31,.4,.02)); m=min(m,max(tor(q-vec3(-.4,0,0),.2,.05),-(length(q.xz)-.32))); d=u(d,vec2(m,3.)); }
    if(W(2)){ q=p-vec3(.52,0,-.1); for(int i=0;i<4;i++) d=u(d,vec2(cy(q-vec3(.01*float(i),.04+.085*float(i),0),.5-.02*float(i),.035,.03),i%2==0?4.:5.)); } if(W(3)){ q=p-vec3(.52,.5,-.1); float b=max(length(q-vec3(0,.12,0))-.34,q.y-.12); b=max(b,-(length(q-vec3(0,.14,0))-.305)); d=u(d,vec2(b,4.)); }
    if(W(4)){ q=p-vec3(.25,.05,.85); q.xz*=rt(.25); d=u(d,vec2((bx(q,vec3(.62,.05,.24),.04)-.012*fb(q.xz*8.))*.8,9.)); } }
  return d; }
vec3 nr(vec3 p){ vec2 e=vec2(.0012,0); float d=map(p).x; return normalize(vec3(map(p+e.xyy).x,map(p+e.yxy).x,map(p+e.yyx).x)-d); }
vec3 pal(float m,vec3 p,vec3 N,out float g){ g=0.; if(m>2.5&&m<19.) p+=AT(); // g = gloss
  if(m<1.5&&V==2){ g=.06; return vec3(.74,.7,.62)*(.94+.1*n(p.xz*40.)); } if(m<1.5&&V==3){ vec2 k=abs(fract(p.xz*1.1)-.5); return vec3(.62,.66,.6)*mix(1.,.72,step(.485,max(k.x,k.y))); }
  if(m<1.5){ float s=fb(vec2(p.x*.7+floor(p.z*1.4)*7.,p.z*9.)); float l=smoothstep(.0,.03,abs(fract(p.z*1.4)-.5)*-1.+.5); g=.12; return mix(vec3(.33,.2,.11),vec3(.56,.37,.22),s)*mix(.35,1.,l); }
  if(m<2.5) return vec3(.72,.68,.58)*(.9+.12*fb(p.xy*2.));
  if(m>19.5&&m<20.5) return vec3(.55,.4,.25); if(m>20.5&&m<21.5) return vec3(.3,.42,.55); if(m>21.5&&m<22.5) return vec3(.75,.72,.66); if(m>22.5) return vec3(.85);
  if(S==0){ g=.35; bool lab=abs(N.y)<.3; if(m<3.5) return lab&&p.y>.3&&p.y<.78?vec3(.93,.9,.84):vec3(.78,.5,.42); if(m<4.5) return lab&&p.y>.4&&p.y<1.05?vec3(.95,.93,.88):vec3(.4,.52,.36); if(m<5.5) return vec3(.9,.8,.7); if(m<6.5) return vec3(.86,.83,.78); return vec3(.72,.2,.25); }
  if(S==1){ g=.3; bool lab=abs(N.y)<.3; if(m<3.5) return lab&&p.y>.28&&p.y<.62?vec3(.95,.92,.82):mix(vec3(.75,.32,.08),vec3(.9,.55,.15),n(p.xy*22.+p.z*22.)); if(m<4.5) return lab&&p.y>.22&&p.y<.52?vec3(.95,.92,.82):mix(vec3(.45,.2,.1),vec3(.68,.38,.18),n(p.xy*26.+p.z*20.)); if(m<5.5){ g=.45; return p.y>.35&&p.y<.85?vec3(.95,.88,.7):vec3(.12,.4,.28);} if(m<6.5) return vec3(.75,.12,.1); if(m<8.5) return vec3(.9,.9,.88); g=.05; return mix(vec3(.8,.55,.22),vec3(.6,.35,.12),n(p.xz*30.)); }
  if(S==2){ float w=.86+.14*n(vec2(p.x*90.,(p.y+p.z)*90.)); if(m<10.5) return vec3(.16,.2,.32)*w; if(m<11.5) return vec3(.8,.74,.64)*w; if(m<12.5) return mix(vec3(.6,.25,.2),vec3(.85,.8,.7),step(.5,fract(p.x*5.)))*w; if(m<13.5) return vec3(.42,.5,.4)*w; if(m<14.5) return vec3(.86,.78,.76)*w; return vec3(.75,.55,.2)*w; }
  if(S==3){ g=.3; if(m<3.5) return vec3(.55,.72,.78); if(m<4.5) return vec3(.88,.55,.5); if(m<5.5) return vec3(.93); if(m<6.5) return vec3(.05); if(m<7.5) return p.y>.3&&p.y<.75?vec3(.92,.9,.86):vec3(.85,.62,.2); return vec3(.93); }
  g=.35; if(m<3.5) return mix(vec3(.82,.78,.7),vec3(.3,.42,.45),smoothstep(.34,.37,p.y+.04*sin(p.x*8.))); if(m<4.5) return vec3(.84,.8,.72)*(.92+.1*n(p.xz*30.)); if(m<5.5) return vec3(.35,.45,.46); g=0.; return mix(vec3(.8,.76,.66),vec3(.6,.3,.22),step(.6,fract(p.x*4.))); }
bool hit(inout vec3 p,vec3 d,float mx,out float m){ float t=.004; for(int i=0;i<110;i++){ vec2 h=map(p+d*t); if(h.x<.0007*(1.+t)){ p+=d*t; m=h.y; return true; } t+=h.x*.9; if(t>mx) break; } return false; }
vec3 hemi(vec3 N){ float a=6.2832*rnd(),z=2.*rnd()-1.; return normalize(N+vec3(sqrt(1.-z*z)*vec2(cos(a),sin(a)),z)*.999); }
void main(){ vec2 px=gl_FragCoord.xy; sd=h(px*.013+F*.717)+F*.0137+h(px.yx*.017); rnd(); rnd();
  vec2 a=(px+vec2(rnd(),rnd())-.5*R)/R.y; a*=rt(.045); vec3 ro=vec3(.35,2.25,4.3),ta=vec3(.08,.5,0),f=normalize(ta-ro),r=normalize(cross(f,vec3(0,1,0))),up=cross(r,f);
  if(S==2){ ro=vec3(.5,2.1,3.7);} if(S==3){ ro=vec3(.25,3.1,3.); ta=vec3(.02,.2,.12); f=normalize(ta-ro); r=normalize(cross(f,vec3(0,1,0))); up=cross(r,f);} 
  if(V>0){ bool lay=(S==2&&V<4)||(S==3)||(S==4&&V>1)||(S==1&&V==4)||(S==0&&V==4); float h=S==0?(V==1?.7:V==2?.85:V==3?.2:.08):S==1?(V==1?.45:V==2?.38:V==3?.6:.06):S==2?.08:S==4&&V==1?.4:.08; float ds=S==0?(V<3?3.6:2.1):S==1?(V==3?3.5:2.7):S==2?(V<3?3.7:V==3?3.:2.2):S==3?(V<3?2.7:1.9):(V==4?2.7:V==2?2.6:2.4);
    ta=vec3(.04,h,0); ro=ta+normalize(lay?vec3(.12,1.15,.8):vec3(V==2?-.35:.3,.42,1.))*ds; f=normalize(ta-ro); r=normalize(cross(f,vec3(0,1,0))); up=cross(r,f); }
  vec3 d=normalize(f*1.42+r*a.x+up*a.y); vec3 L1=vec3(1.5,4.6,1.4),c1=vec3(1.,.74,.44)*26.,L2=vec3(-5.,3.2,2.2),c2=vec3(.55,.72,1.)*26.;
  vec3 col=vec3(0),th=vec3(1),p=ro; for(int b=0;b<3;b++){ float m; if(!hit(p,d,14.,m)){ col+=th*vec3(.2,.19,.17); break; } vec3 N=nr(p); float g; vec3 al=pal(m,p,N,g);
    for(int k=0;k<2;k++){ vec3 l=(k==0?L1:L2)+(vec3(rnd(),rnd(),rnd())-.5)*(k==0?.55:2.2); vec3 v=l-p; float q=length(v); v/=q; float nl=dot(N,v); if(nl>0.){ vec3 s=p+N*.004; float mm; vec3 e=s; bool sh=hit(e,v,q,mm)&&length(e-s)<q-.05; if(!sh){ vec3 c=(k==0?c1:c2)/(q*q); col+=th*al*c*nl*.32; if(g>0.&&b==0){ vec3 hv=normalize(v-d); col+=c*g*pow(max(dot(N,hv),0.),90.)*.9; } } } }
    float fr=g*(.12+.88*pow(1.-max(dot(N,-d),0.),5.)); if(rnd()<fr){ d=reflect(d,N); d=normalize(d+(vec3(rnd(),rnd(),rnd())-.5)*.1); th*=.9; } else { d=hemi(N); th*=al; } p+=N*.004; }
  col=min(col,vec3(6.)); vec4 pr=texelFetch(P,ivec2(px),0); o=vec4(pr.rgb+col,1.); }`
const SHOW = `#version 300 es
precision highp float; out vec4 o; uniform sampler2D P; uniform float N; uniform vec2 R; float h(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
vec3 g(vec2 q){ return texture(P,q/R).rgb/N; }
void main(){ vec2 q=gl_FragCoord.xy; vec3 c=g(q)*.4+(g(q+vec2(1.3,0))+g(q-vec2(1.3,0))+g(q+vec2(0,1.3))+g(q-vec2(0,1.3)))*.15; vec2 v=q/R-.5; c*=1.12-.75*dot(v,v); c*=vec3(1.06,1.,.9); c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(max(c,0.),vec3(1./2.2)); c=mix(vec3(.5),c,.94)+.012; c+=(h(q)-.5)*.035; o=vec4(c,1.); }`
const run = ({ FS, SHOW, s, v, W, H, spp }) => new Promise((ok, no) => {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const gl = cv.getContext('webgl2', { preserveDrawingBuffer: true }); if (!gl || !gl.getExtension('EXT_color_buffer_float')) return no(new Error('no float webgl'))
  gl.getExtension('OES_texture_float_linear')
  const mk = (f) => { const p = gl.createProgram(); for (const [t, x] of [[gl.VERTEX_SHADER, '#version 300 es\nvoid main(){ vec2 p=vec2(gl_VertexID%2,gl_VertexID/2)*4.-1.; gl_Position=vec4(p,0,1); }'], [gl.FRAGMENT_SHADER, f]]) { const q = gl.createShader(t); gl.shaderSource(q, x); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(q)); gl.attachShader(p, q) } gl.linkProgram(p); return p }
  let a, b; try { a = mk(FS); b = mk(SHOW) } catch (e) { return no(e) }
  const T = [0, 1].map(() => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, W, H, 0, gl.RGBA, gl.FLOAT, null); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f } })
  gl.viewport(0, 0, W, H); const U = (p, n) => gl.getUniformLocation(p, n); let i = 0
  const step = () => { const t0 = performance.now(); gl.useProgram(a); gl.uniform2f(U(a, 'R'), W, H); gl.uniform1i(U(a, 'S'), s); gl.uniform1i(U(a, 'V'), v)
    while (i < spp && performance.now() - t0 < 60) { gl.bindTexture(gl.TEXTURE_2D, T[i % 2].t); gl.bindFramebuffer(gl.FRAMEBUFFER, T[(i + 1) % 2].f); gl.uniform1f(U(a, 'F'), i + 1); gl.enable(gl.SCISSOR_TEST); for (let y = 0; y < 8; y++) { gl.scissor(0, y * H / 8, W, H / 8); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.FLOAT, new Float32Array(4)) } gl.disable(gl.SCISSOR_TEST); i++ }
    if (i < spp) return setTimeout(step, 0)
    gl.useProgram(b); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindTexture(gl.TEXTURE_2D, T[i % 2].t); gl.uniform1f(U(b, 'N'), i); gl.uniform2f(U(b, 'R'), W, H); gl.drawArrays(gl.TRIANGLES, 0, 3); ok(cv.toDataURL('image/jpeg', 0.8)) }
  step() })
;(async () => {
  const b = await chromium.launch({ channel: 'chromium', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
  if (process.env.GPU) console.log(await (await b.newPage()).evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); const e = g && g.getExtension('WEBGL_debug_renderer_info'); return g ? g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER) : 'none' }))
  for (const [s, n] of NAMES.entries()) { for (const v of [0, 1, 2, 3, 4]) { const name = v ? n + '-' + v : n; if (want.length && !want.includes(name)) continue; const t = Date.now(), p = await b.newPage()
    const u = await p.evaluate(run, { FS, SHOW, s, v, W: v ? 660 : 900, H: v ? 880 : 1200, spp: +(process.env.SPP || 60) }); const buf = Buffer.from(u.split(',')[1], 'base64'); fs.writeFileSync(path.join(OUT, name + '.jpg'), buf); await p.close(); if (buf.length < 15000) throw new Error(name + ' came out black'); console.log(name, Math.round(buf.length / 1024) + ' KB', Date.now() - t + ' ms') } }
  await b.close() })().catch((e) => { console.error(e.message.slice(0, 600)); process.exit(1) })
