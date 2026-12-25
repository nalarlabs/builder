// A small live tin: one lathe shape, one label drawn by labels.js, one light. No outside library.
// const t=Tins(canvas); t.size(w,h); t.draw([{key,x,y,s,rx,ry,rz}])  x,y = centre in CSS pixels, s = height in pixels, angles in radians
window.Tins=(cv)=>{const g=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});if(!g)return null;
const V=[],push=(r1,y1,r2,y2,nr1,ny1,nr2,ny2,lab)=>{const N=72;for(let i=0;i<N;i++){const a=i/N*Math.PI*2,b=(i+1)/N*Math.PI*2,p=(r,y,nr,ny,t,u)=>V.push(Math.sin(t)*r,y,Math.cos(t)*r,Math.sin(t)*nr,ny,Math.cos(t)*nr,lab?u:-1,lab?(y+.47)/.94:0);
 const A=[r1,y1,nr1,ny1],B=[r2,y2,nr2,ny2],U=i/N+.5,W=(i+1)/N+.5;p(...A,a,U);p(...A,b,W);p(...B,b,W);p(...A,a,U);p(...B,b,W);p(...B,a,U)}};
// height is 1, radius .335
const R=.335;push(R,-.47,R,.47,1,0,1,0,true);
const rim=(s)=>{const P=[[R,.465],[R+.012,.476],[R+.014,.49],[R+.004,.5],[R-.018,.497],[R-.026,.47],[R-.03,.455],[R-.075,.455],[R-.085,.464],[R-.1,.464],[R-.11,.455],[.12,.455],[.112,.46],[.1,.455],[0,.455]];for(let i=0;i<P.length-1;i++){const[a,b]=P[i],[c,d]=P[i+1];let nr=(d-b),ny=(a-c),l=Math.hypot(nr,ny)||1;nr/=l;ny/=l;push(a,b*s,c,d*s,nr,ny*s,nr,ny*s)}};rim(1);rim(-1);
// ring pull
for(let i=0;i<28;i++)for(let j=0;j<8;j++){const q=(i,j)=>{const a=i/28*Math.PI*2,b=j/8*Math.PI*2,r=.075+.013*Math.cos(b);V.push(Math.cos(a)*r*.8,.472+.01*Math.sin(b),.13+Math.sin(a)*r*1.3,Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b),-1,0)};q(i,j);q(i+1,j);q(i+1,j+1);q(i,j);q(i+1,j+1);q(i,j+1)}
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x},P=g.createProgram();
g.attachShader(P,sh(g.VERTEX_SHADER,`attribute vec3 p,n;attribute vec2 u;uniform mat3 M;uniform vec3 O;uniform vec2 Z;uniform float S,D;varying vec3 N,Q,O3,N3;varying vec2 U;void main(){vec3 q=M*p;N=M*n;Q=q;U=u;O3=p;N3=n;float w=1.-q.z*.16;vec2 c=(O.xy+vec2(q.x,-q.y)*S/w)/Z*2.-1.;gl_Position=vec4(c.x,-c.y,D-q.z*.02,1.);}`));
// The surface is never perfect: noise fixed to the tin gives it an uneven shine (roughness), shallow dents and paper grain (normal),
// dirt in the grooves (occlusion), and a soft shadow under the rim and inside the lid. Edges catch light (Fresnel).
g.attachShader(P,sh(g.FRAGMENT_SHADER,`precision highp float;varying vec3 N,Q,O3,N3;varying vec2 U;uniform sampler2D T;uniform mat3 M;
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ns(p)*.55+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.15;}
vec3 slope(vec3 p,float k){float e=.35/k,a=ns(p*k);return vec3(ns((p+vec3(e,0,0))*k)-a,ns((p+vec3(0,e,0))*k)-a,ns((p+vec3(0,0,e))*k)-a);}
float env(vec3 r,float q){float a=smoothstep(.15-q,.5+q,r.x*-1.+r.z*.35)*(1.-smoothstep(.55-q,1.05+q,-r.x));float b=smoothstep(.55-q,.8+q,r.x)*.5;float t=smoothstep(.2-q,.95+q,r.y);return .27+.78*a+b+.55*t-.18*(1.-smoothstep(-.9,-.2,r.y));}
void main(){bool lab=U.x>=0.;vec3 n=normalize(N);if(n.z<0.&&lab)discard;
vec3 o=normalize(N3),sl=lab?slope(O3,5.)*.075+slope(O3,95.)*.05:slope(O3,7.)*.05+slope(O3*vec3(1.,.25,1.),120.)*.06;n=normalize(n-M*(sl-o*dot(o,sl)));
float wear=fb(O3*6.),fine=fb(O3*vec3(38.,16.,38.)),rough=lab?mix(.05,.24,wear)+.07*fine:mix(.0,.2,wear)+.1*fine;
vec3 v=vec3(0.,0.,1.),r=reflect(-v,n),L=normalize(vec3(-.45,.5,.75)),Lo=L*M;float l=max(0.,dot(n,L)),F=pow(1.-max(0.,n.z),4.);vec3 c;
if(lab){vec3 t=texture2D(T,vec2(U.x,1.-U.y)).rgb;t*=.965+.07*fb(O3*9.+4.);
float y=abs(O3.y),ao=1.-.42*smoothstep(.425,.47,y),shade=1.-.34*(1.-smoothstep(0.,.10,(.468-O3.y)-.02))*smoothstep(0.,.35,dot(o,Lo))*step(0.,O3.y);
float edge=smoothstep(0.,.55,n.z);c=t*(.5*ao+.6*l*shade)*mix(.62,1.,edge)*mix(vec3(1.),vec3(1.03,1.,.97),l);
float g1=smoothstep(.93-rough*.9,1.0+rough*.12,dot(r,normalize(vec3(-.62,.12,.75))));c+=g1*mix(.27,.11,smoothstep(.05,.3,rough))*ao;c+=smoothstep(.95-rough*.5,1.,dot(r,normalize(vec3(.8,.05,.6))))*.1;
c+=F*vec3(.95,.98,1.)*.34*smoothstep(-.1,.7,n.x*sign(n.x))*ao;}
else{float rr=length(O3.xz),top=step(.44,abs(O3.y))*step(rr,.31),ao=1.-.45*top*smoothstep(.19,.305,rr);ao*=1.-.3*(1.-smoothstep(0.,.013,abs(rr-.232)))*top;
float q=length((O3.xz-vec2(0.,.13))/vec2(.8,1.3)-Lo.xz*vec2(-.03));if(O3.y>.44&&O3.y<.4625)ao*=1.-.38*(1.-smoothstep(.004,.024,abs(q-.075)));
float sha=1.-.45*top*smoothstep(-.02,.11,dot(O3.xz,normalize(Lo.xz+1e-4))-(sqrt(max(0.,.0906-pow(dot(O3.xz,normalize(vec2(-Lo.z,Lo.x)+1e-4)),2.)))-.09));
float e=env(r,rough);c=vec3(.86,.875,.89)*e*ao*mix(1.,sha,.75);c*=.94+.12*fine;c=mix(c,vec3(.98),smoothstep(.9,1.25,e)*ao*(1.-rough)*sha);c+=F*.3*ao;}
gl_FragColor=vec4(c+(h(vec3(gl_FragCoord.xy,1.))-.5)/255.,1.);}`));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return null;g.useProgram(P);
const B=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,B);g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);for(const[k,n,o]of[['p',3,0],['n',3,12],['u',2,24]]){const a=g.getAttribLocation(P,k);g.enableVertexAttribArray(a);g.vertexAttribPointer(a,n,g.FLOAT,false,32,o)}
const L=k=>g.getUniformLocation(P,k),u={M:L('M'),O:L('O'),Z:L('Z'),S:L('S'),D:L('D')},tex={};let W=1,H=1,opt={};
const texture=k=>{if(tex[k])return tex[k];const c=document.createElement('canvas');c.width=2048;c.height=1024;TIN.draw(c.getContext('2d'),2048,1024,k,opt);const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,c);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);const x=g.getExtension('EXT_texture_filter_anisotropic');if(x)g.texParameterf(g.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,8);return tex[k]=t};
g.enable(g.DEPTH_TEST);
return{relabel(o){opt=o;for(const k in tex){g.deleteTexture(tex[k]);delete tex[k]}},
 size(w,h){const d=Math.min(2,devicePixelRatio||1);W=w;H=h;const a=Math.round(w*d),b=Math.round(h*d);if(cv.width!==a||cv.height!==b){cv.width=a;cv.height=b}g.viewport(0,0,a,b)},
 draw(list){g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.uniform2f(u.Z,W,H);list.forEach((t,i)=>{g.bindTexture(g.TEXTURE_2D,texture(t.key));const[cx,sx,cy,sy,cz,sz]=[t.rx||0,t.ry||0,t.rz||0].flatMap(a=>[Math.cos(a),Math.sin(a)]);
  // turn on its own axis, lean back, then roll
  const a=[cy,0,-sy, sx*sy,cx,sx*cy, cx*sy,-sx,cx*cy];const m=[cz*a[0]-sz*a[1],sz*a[0]+cz*a[1],a[2],cz*a[3]-sz*a[4],sz*a[3]+cz*a[4],a[5],cz*a[6]-sz*a[7],sz*a[6]+cz*a[7],a[8]];
  g.uniformMatrix3fv(u.M,false,m);g.uniform3f(u.O,t.x,t.y,0);g.uniform1f(u.S,t.s);g.uniform1f(u.D,.9-(i/Math.max(1,list.length))*1.7);g.drawArrays(g.TRIANGLES,0,V.length/8)})}}};
