// FORMULA 26 renderer: WebGL2, physically based shading (GGX, clearcoat paint, carbon,
// rubber, metal), sun shadow map, analytic sky reflections, fog, ACES tone mapping.
// Same interface as the original flat renderer: makeView(canvas, root) -> {size, setTrack, paint}.
import {clamp,pose,TEAMS} from './sim.js?v=6';
import {buildRoadCar,roadEye} from './roadmodels.js?v=1';
import {decals} from './liveries.js?v=1';
import {buildCar,livery} from './car.js?v=5';
import {buildCircuit} from './circuit.js?v=4';
import {lin} from './mesh.js?v=3';
import {surfaceVS,surfaceFS,depthFS,skyVS,skyFS,sparkVS,sparkFS,smokeVS,smokeFS} from './shaders.js?v=6';
import {heading} from './crash.js?v=1';
import {makeCrashFX,dmgUniforms,sag,SPARKS as FX_SPARKS,SMOKE} from './crashfx.js?v=1';

// ---- small matrix kit (column-major) ----
const M4=()=>new Float32Array(16);
function mul(o,a,b){const r=new Float32Array(16);for(let c=0;c<4;c++)for(let w=0;w<4;w++)r[c*4+w]=a[w]*b[c*4]+a[4+w]*b[c*4+1]+a[8+w]*b[c*4+2]+a[12+w]*b[c*4+3];o.set(r);return o;}
function persp(o,fov,asp,n,f){const t=1/Math.tan(fov/2);o.fill(0);o[0]=t/asp;o[5]=t;o[10]=(f+n)/(n-f);o[11]=-1;o[14]=2*f*n/(n-f);return o;}
function ortho(o,h,n,f){o.fill(0);o[0]=1/h;o[5]=1/h;o[10]=-2/(f-n);o[14]=-(f+n)/(f-n);o[15]=1;return o;}
function look(o,e,t,u){
 let zx=e[0]-t[0],zy=e[1]-t[1],zz=e[2]-t[2];let l=Math.hypot(zx,zy,zz)||1;zx/=l;zy/=l;zz/=l;
 let xx=u[1]*zz-u[2]*zy,xy=u[2]*zx-u[0]*zz,xz=u[0]*zy-u[1]*zx;l=Math.hypot(xx,xy,xz)||1;xx/=l;xy/=l;xz/=l;
 const yx=zy*xz-zz*xy,yy=zz*xx-zx*xz,yz=zx*xy-zy*xx;
 o.set([xx,yx,zx,0,xy,yy,zy,0,xz,yz,zz,0,-(xx*e[0]+xy*e[1]+xz*e[2]),-(yx*e[0]+yy*e[1]+yz*e[2]),-(zx*e[0]+zy*e[1]+zz*e[2]),1]);return o;
}
function invert(o,m){
 const a=m,b=new Float32Array(16);
 b[0]=a[5]*a[10]*a[15]-a[5]*a[11]*a[14]-a[9]*a[6]*a[15]+a[9]*a[7]*a[14]+a[13]*a[6]*a[11]-a[13]*a[7]*a[10];
 b[4]=-a[4]*a[10]*a[15]+a[4]*a[11]*a[14]+a[8]*a[6]*a[15]-a[8]*a[7]*a[14]-a[12]*a[6]*a[11]+a[12]*a[7]*a[10];
 b[8]=a[4]*a[9]*a[15]-a[4]*a[11]*a[13]-a[8]*a[5]*a[15]+a[8]*a[7]*a[13]+a[12]*a[5]*a[11]-a[12]*a[7]*a[9];
 b[12]=-a[4]*a[9]*a[14]+a[4]*a[10]*a[13]+a[8]*a[5]*a[14]-a[8]*a[6]*a[13]-a[12]*a[5]*a[10]+a[12]*a[6]*a[9];
 b[1]=-a[1]*a[10]*a[15]+a[1]*a[11]*a[14]+a[9]*a[2]*a[15]-a[9]*a[3]*a[14]-a[13]*a[2]*a[11]+a[13]*a[3]*a[10];
 b[5]=a[0]*a[10]*a[15]-a[0]*a[11]*a[14]-a[8]*a[2]*a[15]+a[8]*a[3]*a[14]+a[12]*a[2]*a[11]-a[12]*a[3]*a[10];
 b[9]=-a[0]*a[9]*a[15]+a[0]*a[11]*a[13]+a[8]*a[1]*a[15]-a[8]*a[3]*a[13]-a[12]*a[1]*a[11]+a[12]*a[3]*a[9];
 b[13]=a[0]*a[9]*a[14]-a[0]*a[10]*a[13]-a[8]*a[1]*a[14]+a[8]*a[2]*a[13]+a[12]*a[1]*a[10]-a[12]*a[2]*a[9];
 b[2]=a[1]*a[6]*a[15]-a[1]*a[7]*a[14]-a[5]*a[2]*a[15]+a[5]*a[3]*a[14]+a[13]*a[2]*a[7]-a[13]*a[3]*a[6];
 b[6]=-a[0]*a[6]*a[15]+a[0]*a[7]*a[14]+a[4]*a[2]*a[15]-a[4]*a[3]*a[14]-a[12]*a[2]*a[7]+a[12]*a[3]*a[6];
 b[10]=a[0]*a[5]*a[15]-a[0]*a[7]*a[13]-a[4]*a[1]*a[15]+a[4]*a[3]*a[13]+a[12]*a[1]*a[7]-a[12]*a[3]*a[5];
 b[14]=-a[0]*a[5]*a[14]+a[0]*a[6]*a[13]+a[4]*a[1]*a[14]-a[4]*a[2]*a[13]-a[12]*a[1]*a[6]+a[12]*a[2]*a[5];
 b[3]=-a[1]*a[6]*a[11]+a[1]*a[7]*a[10]+a[5]*a[2]*a[11]-a[5]*a[3]*a[10]-a[9]*a[2]*a[7]+a[9]*a[3]*a[6];
 b[7]=a[0]*a[6]*a[11]-a[0]*a[7]*a[10]-a[4]*a[2]*a[11]+a[4]*a[3]*a[10]+a[8]*a[2]*a[7]-a[8]*a[3]*a[6];
 b[11]=-a[0]*a[5]*a[11]+a[0]*a[7]*a[9]+a[4]*a[1]*a[11]-a[4]*a[3]*a[9]-a[8]*a[1]*a[7]+a[8]*a[3]*a[5];
 b[15]=a[0]*a[5]*a[10]-a[0]*a[6]*a[9]-a[4]*a[1]*a[10]+a[4]*a[2]*a[9]+a[8]*a[1]*a[6]-a[8]*a[2]*a[5];
 const det=a[0]*b[0]+a[1]*b[4]+a[2]*b[8]+a[3]*b[12];for(let i=0;i<16;i++)o[i]=b[i]/(det||1);return o;
}
// Car pose: heading (hx, hz) is local -z; then pitch about x and roll about z.
function carMatrix(o,x,y,z,hx,hz,pitch,roll){
 const cp=Math.cos(pitch),sp=Math.sin(pitch),cr=Math.cos(roll),sr=Math.sin(roll);
 const X=[-hz,0,hx],Y=[0,1,0],Z=[-hx,0,-hz];
 // R = Rx(pitch) * Rz(roll), columns in local space
 const c0=[cr,cp*sr,sp*sr],c1=[-sr,cp*cr,sp*cr],c2=[0,-sp,cp];
 const col=c=>[X[0]*c[0]+Y[0]*c[1]+Z[0]*c[2],X[1]*c[0]+Y[1]*c[1]+Z[1]*c[2],X[2]*c[0]+Y[2]*c[1]+Z[2]*c[2]];
 const a=col(c0),b=col(c1),c=col(c2);
 o.set([a[0],a[1],a[2],0,b[0],b[1],b[2],0,c[0],c[1],c[2],0,x,y,z,1]);return o;
}
const xf=(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]];
function planes(m){
 const r=k=>[m[k],m[4+k],m[8+k],m[12+k]],a=r(0),b=r(1),c=r(2),d=r(3),out=[];
 for(const [p,s] of [[a,1],[a,-1],[b,1],[b,-1],[c,1],[c,-1]]){const q=[d[0]+s*p[0],d[1]+s*p[1],d[2]+s*p[2],d[3]+s*p[3]],l=Math.hypot(q[0],q[1],q[2]);out.push(q.map(v=>v/l));}
 return out;
}
const visible=(P,x,y,z,r)=>P.every(p=>p[0]*x+p[1]*y+p[2]*z+p[3]>-r);

function noiseData(N=256){
 let seed=1337;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const value=(f)=>{const g=new Float32Array(f*f).map(rnd),o=new Float32Array(N*N),s=t=>t*t*(3-2*t);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   const fx=x*f/N,fy=y*f/N,ix=Math.floor(fx),iy=Math.floor(fy),u=s(fx-ix),v=s(fy-iy),X=(ix+1)%f,Y=(iy+1)%f;
   o[y*N+x]=(g[iy*f+ix]*(1-u)+g[iy*f+X]*u)*(1-v)+(g[Y*f+ix]*(1-u)+g[Y*f+X]*u)*v;
  }return o;};
 const mix=(parts)=>{const o=new Float32Array(N*N);for(const [w,a] of parts)for(let i=0;i<o.length;i++)o[i]+=w*a[i];let lo=1e9,hi=-1e9;for(const v of o){lo=Math.min(lo,v);hi=Math.max(hi,v);}for(let i=0;i<o.length;i++)o[i]=(o[i]-lo)/(hi-lo);return o;};
 const white=new Float32Array(N*N).map(rnd);
 const ch=[mix([[.45,value(128)],[.3,value(64)],[.25,white]]),mix([[.5,value(32)],[.3,value(16)],[.2,value(64)]]),mix([[.55,value(8)],[.3,value(4)],[.15,value(16)]]),white];
 const d=new Uint8Array(N*N*4);for(let i=0;i<N*N;i++)for(let c=0;c<4;c++)d[i*4+c]=Math.round(ch[c][i]*255);
 return d;
}

const SUN_AZ={Monza:.6,Silverstone:2.4,Shanghai:3.9,Spa:5.2};

export function makeView(canvas,root){
 const query=new URLSearchParams(location.search).get('q');
 const coarse=matchMedia('(pointer: coarse)').matches;
 // A software renderer (no GPU) starts on the lowest tier; probed on a throwaway context
 // because multisampling has to be chosen when the real context is created.
 let soft=false;
 try{
  const t=document.createElement('canvas').getContext('webgl2'),info=t&&t.getExtension('WEBGL_debug_renderer_info');
  soft=!!t&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(t.getParameter(info?info.UNMASKED_RENDERER_WEBGL:t.RENDERER)));
  t?.getExtension('WEBGL_lose_context')?.loseContext();
 }catch{}
 let quality=query==='low'?0:query==='mid'?1:query==='high'?2:soft?0:coarse?1:2;
 const locked=!!query;
 const gl=canvas.getContext('webgl2',{antialias:quality>0,alpha:true,depth:true,stencil:false,powerPreference:'high-performance'});
 if(!gl)throw new Error('WebGL2 unavailable');

 function program(vs,fs,defs=''){
  const pre=s=>s.replace('#version 300 es','#version 300 es\n'+defs);
  const sh=(t,s)=>{const q=gl.createShader(t);gl.shaderSource(q,pre(s));gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw new Error('shader: '+gl.getShaderInfoLog(q));return q;};
  const p=gl.createProgram(),a=sh(gl.VERTEX_SHADER,vs),b=sh(gl.FRAGMENT_SHADER,fs);
  gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('link: '+gl.getProgramInfoLog(p));
  gl.deleteShader(a);gl.deleteShader(b);
  const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const info=gl.getActiveUniform(p,i);u[info.name.replace(/\[0\]$/,'')]=gl.getUniformLocation(p,info.name);}
  return {p,u};
 }
 let P;
 function programs(){
  const lite=quality===0?'#define LITE\n':'';
  if(P)for(const k in P)gl.deleteProgram(P[k].p);
  P={
   world:program(surfaceVS,surfaceFS,lite),
   cut:program(surfaceVS,surfaceFS,lite+'#define CUTOUT\n'),
   car:program(surfaceVS,surfaceFS,lite+'#define CAR\n'),
   depth:program(surfaceVS,depthFS,'#define CAR\n#define DEPTH\n'),
   sky:program(skyVS,skyFS),
   spark:program(sparkVS,sparkFS),
   smoke:program(smokeVS,smokeFS),
  };
  for(const k of ['world','cut','car','sky']){const p=P[k];gl.useProgram(p.p);if(p.u.uNoise)gl.uniform1i(p.u.uNoise,0);if(p.u.uShadowMap)gl.uniform1i(p.u.uShadowMap,1);if(p.u.uDecals)gl.uniform1i(p.u.uDecals,2);}
 }
 programs();
 // Triangles of see-through materials (debris fence) go last in the index buffer and are drawn
 // with their own shader, so the discard it needs never slows down the solid surfaces.
 // Foliage sits between them, so the low tier can leave distant trees out.
 function splitCutout(v,i){
  const solid=[],leaf=[],cut=[];
  for(let t=0;t<i.length;t+=3){const k=v[i[t]*17+9];(k===16?cut:k===17?leaf:solid).push(i[t],i[t+1],i[t+2]);}
  return {i:Uint32Array.from(solid.concat(leaf,cut)),solid:solid.length,leaf:solid.length+leaf.length};
 }
 function mesh({v,i}){
  const vao=gl.createVertexArray();gl.bindVertexArray(vao);
  const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);
  const S=68;[[0,3,0],[1,3,12],[2,3,24],[3,4,36],[4,4,52]].forEach(([l,n,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,S,o);});
  const small=v.length/17<65536,ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,small?new Uint16Array(i):i,gl.STATIC_DRAW);
  gl.bindVertexArray(null);
  return {vao,vb,ib,count:i.length,type:small?gl.UNSIGNED_SHORT:gl.UNSIGNED_INT};
 }
 const drop=m=>{gl.deleteVertexArray(m.vao);gl.deleteBuffer(m.vb);gl.deleteBuffer(m.ib);};
 const draw=m=>{gl.bindVertexArray(m.vao);gl.drawElements(gl.TRIANGLES,m.count,m.type,0);};

 const carHi=mesh(buildCar(1)),carLo=mesh(buildCar(0)),carFar=mesh(buildCar(-1)),F1={hi:carHi,lo:carLo,far:carFar};
 // 名车车库 road cars: built on first use, three levels of detail each like the F1 car.
 const roads=new Map();
 function meshes(team){
  if(!team.road)return F1;
  let m=roads.get(team.id);
  if(!m){m={hi:mesh(buildRoadCar(team.road,1)),lo:mesh(buildRoadCar(team.road,0)),far:mesh(buildRoadCar(team.road,-1))};roads.set(team.id,m);}
  return m;
 }
 // Noise texture: fine grain, medium blotches, large clouds, white noise.
 const noise=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,noise);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,noiseData());
 gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
 const aniso=gl.getExtension('EXT_texture_filter_anisotropic');
 if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
 // Shadow map (a 4 px placeholder on low quality keeps the shadow sampler valid).
 let shadow=null;
 function makeShadow(){
  if(shadow){gl.deleteTexture(shadow.tex);gl.deleteFramebuffer(shadow.fb);}
  const size=[4,1024,2048][quality],tex=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,size,size);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
  const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tex,0);
  gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  if(size>4){gl.clearDepth(1);}
  shadow={tex,fb,size};gl.activeTexture(gl.TEXTURE0);
 }
 makeShadow();
 // Sparks from the plank at high speed.
 const SPARKS=72,sparkData=new Float32Array(SPARKS*4),sparkVel=new Float32Array(SPARKS*3);
 const sparkVAO=gl.createVertexArray(),sparkBuf=gl.createBuffer();
 gl.bindVertexArray(sparkVAO);gl.bindBuffer(gl.ARRAY_BUFFER,sparkBuf);gl.bufferData(gl.ARRAY_BUFFER,sparkData.byteLength,gl.DYNAMIC_DRAW);
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,16,0);gl.bindVertexArray(null);
 let sparkNext=0;
 const empty=gl.createVertexArray();
 // Crash sparks, smoke and loose pieces (crashfx.js), in world space.
 const crash=makeCrashFX();let crashOf=null;
 const fxSparkVAO=gl.createVertexArray(),fxSparkBuf=gl.createBuffer();
 gl.bindVertexArray(fxSparkVAO);gl.bindBuffer(gl.ARRAY_BUFFER,fxSparkBuf);gl.bufferData(gl.ARRAY_BUFFER,FX_SPARKS*16,gl.DYNAMIC_DRAW);
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,16,0);
 const smokeVAO=gl.createVertexArray(),smokeBuf=gl.createBuffer();
 gl.bindVertexArray(smokeVAO);gl.bindBuffer(gl.ARRAY_BUFFER,smokeBuf);gl.bufferData(gl.ARRAY_BUFFER,SMOKE*24,gl.DYNAMIC_DRAW);
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,24,16);
 gl.bindVertexArray(null);
 const dmgSet=(p,D)=>{gl.uniform4fv(p.u.uDmgA,D.subarray(0,4));gl.uniform4fv(p.u.uDmgB,D.subarray(4,8));gl.uniform4fv(p.u.uSusp,D.subarray(8,12));};

 let track=null,world=null,meta=null,env=null,ratio=1,last=0,n=0,sum=0,slow=0,studio=false;
 const view=M4(),projM=M4(),vp=M4(),inv=M4(),lightV=M4(),lightP=M4(),lightVP=M4(),model=M4();
 const qa={},qb={},qc={};
 const cam={hx:0,hz:-1,init:false,acc:0,shake:0};
 const state=new WeakMap();
 const carsU=new Float32Array(32);
 const liveries=new Map();

 function size(){
  const r=root.getBoundingClientRect();
  ratio=studio?Math.min(devicePixelRatio||1,1.65):Math.min(devicePixelRatio||1,[1,1.5,2][quality])*[soft?.55:.8,.9,1][quality];
  document.documentElement.dataset.quality=['low','mid','high'][quality];
  canvas.width=Math.max(1,Math.round(r.width*ratio));canvas.height=Math.max(1,Math.round(r.height*ratio));
 }
 function setTrack(t,m){
  if(world){for(const c of world.chunks)drop(c);drop(world.ground);}
  track=t;meta=m;const built=buildCircuit(t,m);
  t.walls=built.walls;
  world={chunks:built.chunks.map(c=>{const sp=splitCutout(c.v,c.i),m=mesh({v:c.v,i:sp.i});return {...m,solid:sp.solid,leaf:sp.leaf,x:c.x,y:c.y,z:c.z,r:c.r};}),ground:mesh(built.ground)};
  const az=SUN_AZ[m.id]??1,el=.74;
  const sky0=lin(m.palette[0]),hor=lin(m.palette[1]),deep=lin('#3b74bd');
  env={
   sun:[Math.cos(el)*Math.sin(az),Math.sin(el),Math.cos(el)*Math.cos(az)],
   sunCol:[3.1,2.92,2.62],
   top:sky0.map((c,i)=>c*.45+deep[i]*.55),
   hor:hor.map((c,i)=>c*.75+sky0[i]*.25),
   ground:lin('#4b5148').map((c,i)=>c*.7+lin(m.palette[2])[i]*.3),
   hills:m.id==='Spa'?1.6:m.id==='Shanghai'?.45:1,
  };
  env.fog=env.hor.map(c=>c*.96);
  root.style.setProperty('--horizon',m.palette[1]);root.style.setProperty('--sky',m.palette[0]);
 }
 function common(p){
  const u=p.u;
  gl.uniform3fv(u.uCam,cam.eye);gl.uniform3fv(u.uSun,env.sun);gl.uniform3fv(u.uSunCol,env.sunCol);
  gl.uniform3fv(u.uSkyTop,env.top);gl.uniform3fv(u.uSkyHor,env.hor);gl.uniform3fv(u.uGround,env.ground);gl.uniform3fv(u.uFogCol,env.fog);
  if(u.uStudio)gl.uniform1f(u.uStudio,studio?1:0);
  gl.uniform1f(u.uFogDen,studio?0:.0023);gl.uniform1f(u.uExposure,1.22);
  if(u.uShadowVP){gl.uniformMatrix4fv(u.uShadowVP,false,lightVP);gl.uniform1f(u.uShadowOn,quality>0?1:0);gl.uniform2f(u.uTexel,1/shadow.size,1/shadow.size);}
  if(u.uVP)gl.uniformMatrix4fv(u.uVP,false,vp);
 }
 function carInfo(o){let s=state.get(o);if(!s){s={pitch:0,roll:0,v:o.v||0,acc:0,ers:o.ers??0,rain:0,dmg:new Float32Array(12)};state.set(o,s);}return s;}
 function teamPaint(team){
  let l=liveries.get(team.id);
  if(!l){
   l=livery(team);l.tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,l.tex);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,decals(l.spec));
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,3);
   gl.generateMipmap(gl.TEXTURE_2D);
   liveries.set(team.id,l);
  }
  return l;
 }

 // Place a car: returns its model matrix (in `model`) and the spin / steer for the wheels.
 function placeCar(o,q,hx,hz,dt,isPlayer,reduced){
  const s=carInfo(o);
  if(dt>0){
   const a=(o.v-s.v)/dt;s.acc+=(a-s.acc)*Math.min(1,dt*6);s.v=o.v;
   const lat=clamp(o.v*o.v*(q.k||0)*.00032,-.022,.022);
   s.pitch+=(clamp(s.acc*.00055,-.017,.009)-s.pitch)*Math.min(1,dt*7);
   s.roll+=(lat-s.roll)*Math.min(1,dt*5);
   const harvest=(o.ers!==undefined&&!o.team?.road?o.ers>s.ers+1e-5:s.acc<-4)&&o.v>12;s.ers=o.ers??0;
   s.rain=harvest?1:Math.max(0,s.rain-dt*3);
  }
  const t=performance.now()/1000;
  let heave=0;if(!reduced&&o.v>1){const f=Math.min(1,o.v/80);heave=(Math.sin(t*41+o.s)*.0018+Math.sin(t*67.3)*.0012)*f;
   if(isPlayer&&(o.off||Math.abs(o.x)>Math.min(q.l,q.r)-.9))heave+=Math.sin(t*95)*.006*f;}
  const b=sag(o);
  carMatrix(model,q.x,heave-b.drop,q.z,hx,hz,(reduced?0:s.pitch)+b.pitch,(reduced?0:s.roll)+b.roll);
  // Road cars show steady brake lamps; the F1 rain light flashes while the car harvests.
  const road=o.team?.road,blink=s.rain>0?(road?.8:Math.floor(t*8)%2?1:.12):0;
  return {spin:-(o.s||0)/(road?road.roll:.36),blink};
 }

 function paint(g,{cockpit=false,reduced=false,frame=0,preview=false,time=0,inspection=0}={}){
  if(!track||gl.isContextLost())return;
  if(studio!==Boolean(inspection)){studio=Boolean(inspection);size();}
  if(!locked&&frame>0&&frame<500&&quality>0){sum+=frame;n++;if(frame>39)slow++;if(n>=90||n>=20&&sum/n>120){if(sum/n>26||slow>n*.2){quality--;size();makeShadow();if(!quality)programs();}sum=0;n=0;slow=0;}}
  const now=performance.now(),dt=last?Math.min(.05,(now-last)/1000):0;last=now;
  const W=canvas.width,H=canvas.height,small=W/H<.9,ph=preview&&small&&!inspection?Math.round(H*.5):H,asp=W/ph;

  // ---- player car and camera ----
  const q=pose(track,g.s,g.x,qa),yaw=heading(g),c=Math.cos(yaw),s=Math.sin(yaw);
  const hx=q.tx*c-q.tz*s,hz=q.tz*c+q.tx*s;
  const me=placeCar(g,q,hx,hz,dt,true,reduced);const myModel=new Float32Array(model);
  let fov,near=.25,up=[0,1,0];
  if(inspection===3){
   // Look down onto the sloped flap, rather than along its almost 30° chord.
   // The tail-only framing stays clear of the dialog controls on portrait screens.
   const rear=4.85,lateral=.62,target=1.48;
   cam.eye=[q.x-q.tx*rear-q.tz*lateral,4.9,q.z-q.tz*rear+q.tx*lateral];
   cam.at=[q.x-q.tx*target,.76,q.z-q.tz*target];
   fov=small?2*Math.atan(.27/asp):.48;cam.init=false;
  }else if(inspection){
   const a=inspection===1?.53:-Math.PI/2,R=small?(inspection===2?10.1:7.5):8.6,h=inspection===2?2.65:3.85;
   const cx=q.x,cz=q.z,ox=Math.sin(a),oz=Math.cos(a);
   cam.eye=[cx+(q.tx*oz-q.tz*ox)*R,h,cz+(q.tz*oz+q.tx*ox)*R];
   cam.at=[cx,.45,cz];fov=small?Math.max(.86,2*Math.atan((inspection===2?.34:.32)/asp)):.55;cam.init=false;
  }else if(preview){
   const a=reduced?.8:.8+time*.2,R=small?8.6:8.4;
   const cx=q.x+q.tx*.1,cz=q.z+q.tz*.1,rx=-q.tz,rz=q.tx;
   const ox=Math.sin(a),oz=Math.cos(a);
   cam.eye=[cx+(q.tx*oz+rx*ox)*R,2.18,cz+(q.tz*oz+rz*ox)*R];
   const fx=cx-cam.eye[0],fz=cz-cam.eye[2],fl=Math.hypot(fx,fz),sx=-fz/fl,sz=fx/fl,shift=small?0:-2.1;
   cam.at=[cx+sx*shift,.45,cz+sz*shift];fov=(small?.86:.62);cam.init=false;
  }else if(cockpit){
   // F1: just above the driver's helmet. Road car: low on the bonnet, ahead of the windscreen.
   const eye=g.team.road?roadEye(g.team.road):[0,1.13,.2];
   cam.eye=xf(myModel,eye);cam.at=xf(myModel,[0,eye[1]-.21,-30]);
   up=[myModel[4],myModel[5],myModel[6]];near=.12;
   fov=(asp<1?1.22:.98)+(reduced?0:clamp(g.v/95,0,1)*.1);
  }else{
   // A spinning car is followed along its slide, so the screen does not spin with it.
   let fx=hx,fz=hz;
   if(g.loose){const L=g.loose,a=Math.atan2(L.vx,Math.max(4,L.vs)),ca=Math.cos(a),sa=Math.sin(a);fx=q.tx*ca-q.tz*sa;fz=q.tz*ca+q.tx*sa;}
   if(!cam.init||dt===0){cam.hx=fx;cam.hz=fz;cam.init=true;}
   const k=1-Math.exp(-dt*(4.5+g.v*.02));cam.hx+=(fx-cam.hx)*k;cam.hz+=(fz-cam.hz)*k;const l=Math.hypot(cam.hx,cam.hz)||1;cam.hx/=l;cam.hz/=l;
   const st=carInfo(g);cam.acc+=(clamp(st.acc,-30,15)-cam.acc)*Math.min(1,dt*3);
   const dist=(asp<1?7.4:6.3)+(reduced?0:clamp(cam.acc*.035,-.45,.5)),hgt=asp<1?2.45:1.95;
   const ahead=pose(track,g.s+34,g.x*.5,qb);
   let dx=ahead.x-q.x,dz=ahead.z-q.z;const dl=Math.hypot(dx,dz)||1;dx/=dl;dz/=dl;
   const ax=cam.hx*.7+dx*.3,az=cam.hz*.7+dz*.3;
   let shx=0,shy=0;
   if(!reduced){const t=now/1000,f=clamp((g.v-40)/55,0,1)*.014+(g.off?.03:0)+(g.cool>0?g.cool*.07:0);shx=(Math.sin(t*31)+Math.sin(t*53.7)*.6)*f;shy=(Math.sin(t*37.3)+Math.sin(t*61.1)*.5)*f;}
   cam.eye=[q.x-cam.hx*dist-cam.hz*shx,hgt+shy,q.z-cam.hz*dist+cam.hx*shx];
   cam.at=[q.x+ax*9,.95,q.z+az*9];
   fov=(asp<1?1.12:.84)+(reduced?0:clamp(g.v/95,0,1)*.16);
  }
  persp(projM,fov,asp,near,1400);look(view,cam.eye,cam.at,up);mul(vp,projM,view);
  const frustum=planes(vp);

  // ---- cars to draw ----
  const list=[];
  list.push({o:g,team:g.team,model:myModel,spin:me.spin,steer:-clamp(g.steering,-1,1)*.32,blink:me.blink,x:q.x,z:q.z,hx,hz,player:true});
  carsU.fill(0);for(let i=0;i<8;i++){carsU[i*4]=1e6;carsU[i*4+2]=1;}
  carsU.set([q.x,q.z,hx,hz],0);
  let slot=1;
  for(const a of g.players){
   const gap=((a.s-g.s)%track.length+track.length*1.5)%track.length-track.length*.5;
   if(gap<-30||gap>(quality?520:240))continue;
   const r=pose(track,a.s,a.x,qc);
   if(!visible(frustum,r.x,.6,r.z,3.2)&&Math.abs(gap)>25)continue;
   const psi=heading(a),pc=Math.cos(psi),ps=Math.sin(psi),ax=r.tx*pc-r.tz*ps,az=r.tz*pc+r.tx*ps;
   const info=placeCar(a,r,ax,az,dt,false,reduced);
   list.push({o:a,team:a.team,model:new Float32Array(model),spin:info.spin,steer:0,blink:info.blink,x:r.x,z:r.z,hx:ax,hz:az});
   if(slot<8){carsU.set([r.x,r.z,ax,az],slot*4);slot++;}
  }

  for(const k of list)k.dmg=dmgUniforms(k.o,0,carInfo(k.o).dmg);
  if(crashOf!==g){crash.clear();crashOf=g;}
  const fxOn=quality>0&&!reduced&&!preview&&!studio;
  crash.frame(g,track,list,dt,fxOn);

  // ---- sun shadow map around the player ----
  const half=quality===2?17:13;
  {
   const L=env.sun,cx=q.x+hx*6,cz=q.z+hz*6;
   look(lightV,[cx+L[0]*90,L[1]*90,cz+L[2]*90],[cx,0,cz],[0,1,0]);ortho(lightP,half,1,200);mul(lightVP,lightP,lightV);
   const o=xf(lightVP,[0,0,0]),tex=2/shadow.size;lightVP[12]+=Math.round(o[0]/tex)*tex-o[0];lightVP[13]+=Math.round(o[1]/tex)*tex-o[1];
  }
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.depthMask(true);
  if(quality>0){
   gl.bindFramebuffer(gl.FRAMEBUFFER,shadow.fb);gl.viewport(0,0,shadow.size,shadow.size);gl.clear(gl.DEPTH_BUFFER_BIT);
   gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2,4);
   const p=P.depth;gl.useProgram(p.p);gl.uniformMatrix4fv(p.u.uVP,false,lightVP);
   for(const k of list){if(Math.hypot(k.x-q.x,k.z-q.z)>half+8)continue;gl.uniformMatrix4fv(p.u.uModel,false,k.model);gl.uniform2f(p.u.uWheel,k.spin,k.steer);dmgSet(p,k.dmg);draw(meshes(k.team).far);}
   gl.disable(gl.POLYGON_OFFSET_FILL);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  }

  // ---- main pass ----
  gl.viewport(0,H-ph,W,ph);
  gl.clearColor(...(studio?[.13,.16,.21]:env.fog.map(c=>Math.min(1,c**(1/2.2)))),1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,noise);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,shadow.tex);
  // Front to back: cars, then the nearest track sections, so hidden pixels are rejected early.
  {
   const p=P.car;gl.useProgram(p.p);common(p);
   const lod=[18,36,60][quality];
   gl.activeTexture(gl.TEXTURE2);
   for(const k of list){
    const L=teamPaint(k.team.road?TEAMS[0]:k.team),M=meshes(k.team);
    gl.uniformMatrix4fv(p.u.uModel,false,k.model);gl.uniform2f(p.u.uWheel,k.spin,k.steer);dmgSet(p,k.dmg);
    gl.uniform3fv(p.u.uMain,L.main);gl.uniform3fv(p.u.uAccent,L.accent);gl.uniform3fv(p.u.uTrim,L.trim);gl.uniform3fv(p.u.uFront,L.front);gl.uniform3fv(p.u.uWing,L.wing);
    gl.uniform2fv(p.u.uFinish,L.finish);gl.uniform1i(p.u.uLivery,L.spec.id);gl.uniform1f(p.u.uRain,k.blink);
    gl.bindTexture(gl.TEXTURE_2D,L.tex);
    gl.uniform1f(p.u.uRearVisible,(cam.eye[0]-k.x)*k.hx+(cam.eye[2]-k.z)*k.hz<-.2?1:0);
    const dist=Math.hypot(k.x-cam.eye[0],k.z-cam.eye[2]);
    draw(k.player?(quality||studio?M.hi:M.lo):dist<lod?M.hi:dist<lod*3&&quality?M.lo:M.far);
   }
   // Pieces that came off, drawn with the car mesh showing only that piece.
   for(const d of crash.debris){
    const m=d.model,dist=Math.hypot(m[12]-cam.eye[0],m[14]-cam.eye[2]);
    if(dist>220||!visible(frustum,m[12],m[13],m[14],1.2))continue;
    const L=teamPaint(d.team.road?TEAMS[0]:d.team),M=meshes(d.team);
    gl.uniformMatrix4fv(p.u.uModel,false,m);gl.uniform2f(p.u.uWheel,d.spin,0);dmgSet(p,d.keep);
    gl.uniform3fv(p.u.uMain,L.main);gl.uniform3fv(p.u.uAccent,L.accent);gl.uniform3fv(p.u.uTrim,L.trim);gl.uniform3fv(p.u.uFront,L.front);gl.uniform3fv(p.u.uWing,L.wing);
    gl.uniform2fv(p.u.uFinish,L.finish);gl.uniform1i(p.u.uLivery,L.spec.id);gl.uniform1f(p.u.uRain,0);gl.uniform1f(p.u.uRearVisible,0);
    gl.bindTexture(gl.TEXTURE_2D,L.tex);
    draw(dist<lod?M.lo:M.far);
   }
  }
  const lights=g.count>0?clamp(Math.floor((3.5-g.count)/.62)+1,0,5):0,far=quality?1250:650,trees=quality?1e9:320,shown=[];
  if(!studio)for(const ch of world.chunks){const dx=ch.x-cam.eye[0],dz=ch.z-cam.eye[2],d2=dx*dx+dz*dz;if(d2<(far+ch.r)**2&&visible(frustum,ch.x,ch.y,ch.z,ch.r)){ch.d2=d2;shown.push(ch);}}
  shown.sort((a,b)=>a.d2-b.d2);
  {
   const p=P.world;gl.useProgram(p.p);common(p);gl.uniform4fv(p.u.uCars,carsU);gl.uniform1f(p.u.uStart,lights);
   for(const ch of shown){gl.bindVertexArray(ch.vao);gl.drawElements(gl.TRIANGLES,ch.d2<(trees+ch.r)**2?ch.leaf:ch.solid,ch.type,0);}
   draw(world.ground);
  }
  {
   const p=P.cut;gl.useProgram(p.p);common(p);gl.uniform4fv(p.u.uCars,carsU);gl.uniform1f(p.u.uStart,lights);
   for(const ch of shown)if(ch.count>ch.leaf){gl.bindVertexArray(ch.vao);gl.drawElements(gl.TRIANGLES,ch.count-ch.leaf,ch.type,ch.leaf*(ch.type===gl.UNSIGNED_SHORT?2:4));}
  }
  // Sparks
  if(quality>0&&!reduced&&!preview){
   const st=carInfo(g);
   if(dt>0&&!g.team.road&&g.v>64&&Math.abs(q.k||0)<.006&&Math.random()<dt*14*(g.v-60)/30){
    for(let j=0;j<5;j++){
     const i=sparkNext;sparkNext=(sparkNext+1)%SPARKS;
     const side=(Math.random()-.5)*.9,p=xf(myModel,[side,.03,.2+Math.random()*1.1]);
     sparkData.set([p[0],p[1],p[2],1],i*4);
     const back=g.v*(.12+Math.random()*.18);
     sparkVel.set([-hx*back+(Math.random()-.5)*3,.6+Math.random()*1.8,-hz*back+(Math.random()-.5)*3],i*3);
    }
   }
   void st;
   let live=0;
   for(let i=0;i<SPARKS;i++){
    if(sparkData[i*4+3]<=0)continue;live++;
    sparkData[i*4+3]-=dt*2.6;
    sparkData[i*4]+=(sparkVel[i*3]+hx*g.v)*dt;sparkData[i*4+1]=Math.max(.02,sparkData[i*4+1]+sparkVel[i*3+1]*dt);sparkData[i*4+2]+=(sparkVel[i*3+2]+hz*g.v)*dt;
    sparkVel[i*3+1]-=9.8*dt;
   }
   if(live){
    gl.bindBuffer(gl.ARRAY_BUFFER,sparkBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,sparkData);
    const p=P.spark;gl.useProgram(p.p);gl.uniformMatrix4fv(p.u.uVP,false,vp);gl.uniform1f(p.u.uScale,ph*.012);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);
    gl.bindVertexArray(sparkVAO);gl.drawArrays(gl.POINTS,0,SPARKS);
    gl.depthMask(true);gl.disable(gl.BLEND);
   }
  }
  // Sky last, only where nothing was drawn.
  if(!studio){
   const p=P.sky;gl.useProgram(p.p);common(p);invert(inv,vp);gl.uniformMatrix4fv(p.u.uInvVP,false,inv);
   gl.uniform1f(p.u.uTime,now/1000);gl.uniform1f(p.u.uHills,env.hills);
   gl.depthMask(false);gl.bindVertexArray(empty);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthMask(true);
  }
  // Crash sparks and smoke, over everything (the sky included) but behind nearer solid things.
  if(fxOn&&(crash.sparkLive||crash.smokeLive)){
   gl.enable(gl.BLEND);gl.depthMask(false);
   if(crash.smokeLive){
    gl.bindBuffer(gl.ARRAY_BUFFER,smokeBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,crash.smoke);
    const p=P.smoke;gl.useProgram(p.p);gl.uniformMatrix4fv(p.u.uVP,false,vp);gl.uniform1f(p.u.uScale,ph*.5/Math.tan(fov/2));
    gl.uniform3fv(p.u.uTint,studio?[.8,.8,.8]:env.fog.map(c=>.55+.4*Math.min(1,c**(1/2.2))));
    gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.bindVertexArray(smokeVAO);gl.drawArrays(gl.POINTS,0,SMOKE);
   }
   if(crash.sparkLive){
    gl.bindBuffer(gl.ARRAY_BUFFER,fxSparkBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,crash.sparks);
    const p=P.spark;gl.useProgram(p.p);gl.uniformMatrix4fv(p.u.uVP,false,vp);gl.uniform1f(p.u.uScale,ph*.012);
    gl.blendFunc(gl.ONE,gl.ONE);gl.bindVertexArray(fxSparkVAO);gl.drawArrays(gl.POINTS,0,FX_SPARKS);
   }
   gl.depthMask(true);gl.disable(gl.BLEND);
  }
  gl.bindVertexArray(null);
  if(preview&&small&&!inspection){gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,W,H-ph);gl.clearColor(.067,.086,.114,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.SCISSOR_TEST);}
 }
 size();
 return {size,setTrack,paint,get animated(){return quality>0;},get quality(){return quality;}};
}
