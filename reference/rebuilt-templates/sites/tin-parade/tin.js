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
g.attachShader(P,sh(g.VERTEX_SHADER,`attribute vec3 p,n;attribute vec2 u;uniform mat3 M;uniform vec3 O;uniform vec2 Z;uniform float S,D;varying vec3 N,Q;varying vec2 U;void main(){vec3 q=M*p;N=M*n;Q=q;U=u;float w=1.-q.z*.16;vec2 c=(O.xy+vec2(q.x,-q.y)*S/w)/Z*2.-1.;gl_Position=vec4(c.x,-c.y,D-q.z*.02,1.);}`));
g.attachShader(P,sh(g.FRAGMENT_SHADER,`precision highp float;varying vec3 N,Q;varying vec2 U;uniform sampler2D T;
float env(vec3 r){float a=smoothstep(.15,.5,r.x*-1.+r.z*.35)*smoothstep(1.05,.55,-r.x);float b=smoothstep(.55,.8,r.x)*.5;float t=smoothstep(.2,.95,r.y);return .3+.75*a+b+.55*t-.18*smoothstep(-.2,-.9,r.y);}
void main(){vec3 n=normalize(N);if(n.z<0.&&U.x>=0.)discard;vec3 v=vec3(0.,0.,1.),r=reflect(-v,n);float l=max(0.,dot(n,normalize(vec3(-.45,.5,.75))));vec3 c;
if(U.x>=0.){vec3 t=texture2D(T,vec2(U.x,1.-U.y)).rgb;float edge=smoothstep(0.,.55,n.z);c=t*(.52+.56*l)*mix(.62,1.,edge);float s=smoothstep(.86,.99,dot(r,normalize(vec3(-.62,.12,.75))));c+=s*.2+smoothstep(.93,1.,dot(r,normalize(vec3(.8,.05,.6))))*.1;}
else{float e=env(r);c=vec3(.86,.875,.89)*e;c=mix(c,vec3(.98),smoothstep(.9,1.2,e));}
gl_FragColor=vec4(c,1.);}`));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return null;g.useProgram(P);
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
