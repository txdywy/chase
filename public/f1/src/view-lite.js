import {boundedCache} from './roadcache.js?v=1';
import {buildRoadCar} from './roadmodels.js?v=63';
import {STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {ROAD_PAINT,finishOf} from './roadpaint.js?v=56';
import {LIVERIES} from './liveries.js?v=2';
import {clamp,pose,mod} from './sim.js?v=10';
const rgb=(s)=>[parseInt(s.slice(1,3),16)/255,parseInt(s.slice(3,5),16)/255,parseInt(s.slice(5,7),16)/255];
const shade=(a,v)=>a.map(x=>Math.min(1,x*v));
function mul(a,b,o){for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];}
function proj(out,fov,aspect){
 const f=1/Math.tan(fov/2),n=.22,d=870;out.fill(0);out[0]=f/aspect;out[5]=f;out[10]=(d+n)/(n-d);out[11]=-1;out[14]=2*d*n/(n-d);
}
function camera(out,x,y,z,ix,iy,iz){
 let bx=x-ix,by=y-iy,bz=z-iz;const q=1/Math.hypot(bx,by,bz);bx*=q;by*=q;bz*=q;
 const sr=1/Math.hypot(bz,bx),rx=bz*sr,rz=-bx*sr,ux=by*rz,uy=bz*rx-bx*rz,uz=-by*rx;
 out.set([rx,ux,bx,0,0,uy,by,0,rz,uz,bz,0,-rx*x-rz*z,-ux*x-uy*y-uz*z,-bx*x-by*y-bz*z,1]);
}
class Mesh {
 constructor(){this.a=[]}
 tri(a,b,c,color){this.a.push(...a,...color,...b,...color,...c,...color);}
 quad(a,b,c,d,col){this.tri(a,b,c,col);this.tri(a,c,d,col);}
 box(x,y,z,w,h,l,c){
  const a=[x-w/2,y,z-l/2],b=[x+w/2,y,z-l/2],d=[x-w/2,y,z+l/2],e=[x+w/2,y,z+l/2];
  const A=[a[0],y+h,a[2]],B=[b[0],y+h,b[2]],D=[d[0],y+h,d[2]],E=[e[0],y+h,e[2]];
  this.quad(A,B,E,D,shade(c,1.13));this.quad(a,b,B,A,shade(c,.73));this.quad(b,e,E,B,shade(c,.91));this.quad(e,d,D,E,c);this.quad(d,a,A,D,shade(c,.62));
 }
}
const C=rgb;
const road=C('#353d48'),line=C('#ecf0ea'),red=C('#e54c55'),white=C('#f1ebde'),black=C('#111926'),concrete=C('#929fa7'),barrier=C('#adb6b9');
function point(q,l,y){return [q.x-q.tz*l,y,q.z+q.tx*l];}
function strip(mesh,a,b,a0,a1,b0,b1,y,col){mesh.quad(point(a,a0,y),point(a,a1,y),point(b,b1,y),point(b,b0,y),col);}
function build(track,meta){
 const ground=new Mesh(), detail=new Mesh(), sections=[], p=track.p, grass=C(meta.palette[2]), runoff=C(meta.palette[3]);
 let mesh;let mnX=Infinity,mnZ=Infinity,mxX=-Infinity,mxZ=-Infinity;
 for(const q of p){mnX=Math.min(mnX,q.x);mxX=Math.max(mxX,q.x);mnZ=Math.min(mnZ,q.z);mxZ=Math.max(mxZ,q.z);}
 ground.quad([mnX-1200,-.19,mnZ-1200],[mxX+1200,-.19,mnZ-1200],[mxX+1200,-.19,mxZ+1200],[mnX-1200,-.19,mxZ+1200],grass);
 if(meta.mfg>=3)ground.quad([mnX-900,-.145,-18],[mxX+900,-.145,-18],[mxX+900,-.145,-1000],[mnX-900,-.145,-1000],C('#317796'));
 if(meta.mfg===2)ground.quad([-340,-.14,500],[340,-.14,500],[340,-.14,1320],[-340,-.14,1320],C('#356d79'));
 const paint=[road,shade(road,1.025),shade(road,.985)], trees=[C('#294c45'),C('#356356'),C('#42726a')], stump=C('#72564e'), bands=[C('#ef574b'),C('#f0b870'),C('#9dd7e9')];
 for(let i=0;i<p.length;i++){
  if(i%48===0){mesh=new Mesh();sections.push(mesh);}
  const a=p[i],b=p[(i+1)%p.length];
  strip(mesh,a,b,-a.l,a.r,-b.l,b.r,.018,paint[(i*13)%17<2?1:(i*13)%17>14?2:0]);
  const curve=Math.abs(a.k)>.013;
  if(meta.mfg){
   if(i%4<2)strip(mesh,a,b,-.07,.07,-.07,.07,.042,C('#ffbc38'));
   if(meta.mfg===3&&i/p.length>.302&&i/p.length<.345){
    strip(mesh,a,b,-12,12,-12,12,6.5,concrete);
    for(const side of [-1,1]){const v=point(a,side*10,0);mesh.box(v[0],0,v[2],.9,6.6,.9,concrete);}
   }
  }
  for(const side of [-1,1]){
   const j=side<0?'l':'r',ax=side*a[j],bx=side*b[j];
   strip(mesh,a,b,ax,ax+side*4,bx,bx+side*4,.012,curve?runoff:shade(grass,1.13));
   strip(mesh,a,b,ax-side*.14,ax,bx-side*.14,bx,.036,line);
   if(curve)strip(mesh,a,b,ax,ax+side*.7,bx,bx+side*.7,.031,i%2?red:white);
   const edge=side*(5.9+(curve?3:0));
   if(i%7<4 || curve){
    const lo=point(a,ax+edge,.05),up=point(a,ax+edge,.99),lo2=point(b,bx+edge,.05),up2=point(b,bx+edge,.99);
    mesh.quad(lo,lo2,up2,up,shade(barrier,i%7===0?.8:.95));
   }
   if(i%11===0){
    const offset=side*(a[j]+14+((i*37)%13)),v=point(a,offset,0),x=v[0],z=v[2];
    // Keep roadside silhouettes out of the opposite section of a close chicane.
    let adjacent=false;
    for(let n=0;n<p.length;n+=7){if(Math.hypot(p[n].x-x,p[n].z-z)<15){adjacent=true;break;}}
    if(!adjacent){
     if(i%33===0 && (meta.id==='Shanghai'||meta.mfg===5)){
      mesh.box(x,0,z,13,9+(i%5),10,shade(concrete,.70));mesh.box(x,8,z,13.2,.48,10.2,bands[(i/33)%3]);
     }else{
      mesh.box(x,0,z,.7,3,.7,stump);
      const size=2.6+i%3*.75,T=[x,8+i%5,z],A=[x-size,2,z-size],B=[x+size,2,z-size],U=[x+size,2,z+size],D=[x-size,2,z+size];
      mesh.tri(T,A,B,trees[0]);mesh.tri(T,B,U,trees[1]);mesh.tri(T,U,D,trees[2]);mesh.tri(T,D,A,trees[1]);
     }
    }
   }
  }
  if(!meta.mfg&&i<23&&i%4===2){
   const v=point(a,a.r+17,0);mesh.box(v[0],0,v[2],15,5.2,7,concrete);mesh.box(v[0],5.2,v[2],15.5,.65,7.3,red);
  }
  if(i%32===10){
   const v=point(a,-a.l-7,0);mesh.box(v[0],0,v[2],.25,2.8,.25,barrier);
   mesh.box(v[0],2.9,v[2],2.8,1.4,.7,bands[Math.floor(i/32)%3]);
  }
 }
 mesh=detail;
 const a=pose(track,0), b=pose(track,2);
 for(let side=-a.l;side<a.r-1;side+=1){
  strip(mesh,a,b,side,side+1,side,side+1,.052,Math.floor(side)%2?white:black);
 }
 for(const side of [-1,1]){
  const q=point(a,side*(Math.max(a.l,a.r)+2),0);mesh.box(q[0],0,q[2],.8,6.4,.8,black);
 }
 const finish=(s,x,y)=>point(pose(track,s),x,y);
 const ed=Math.max(a.l,a.r)+2;
 mesh.quad(finish(0,-ed,5.7),finish(0,ed,5.7),finish(0,ed,6.7),finish(0,-ed,6.7),black);
 mesh.quad(finish(1,-ed,6.7),finish(1,ed,6.7),finish(0,ed,6.7),finish(0,-ed,6.7),concrete);
 const chunks=sections.concat(detail).map(m=>{
  let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity;
  for(let i=0;i<m.a.length;i+=6){const x=m.a[i],z=m.a[i+2];x0=Math.min(x0,x);z0=Math.min(z0,z);x1=Math.max(x1,x);z1=Math.max(z1,z);}
  return {a:new Float32Array(m.a),x:(x0+x1)/2,z:(z0+z1)/2,r:Math.hypot(x1-x0,z1-z0)/2};
 });
 return {ground:new Float32Array(ground.a),chunks};
}
function wheels(mesh,cx,cz){
 const d=.32,w=.30,tire=C('#17181c'),side=C('#282c34'),hub=C('#aaaeb4');
 for(let i=0;i<10;i++){
  const a=2*Math.PI*i/10,b=2*Math.PI*(i+1)/10;
  const fn=(s,t,r)=>[cx+s*w/2,.34+Math.cos(t)*r,cz+Math.sin(t)*r];
  mesh.quad(fn(-1,a,d),fn(-1,b,d),fn(1,b,d),fn(1,a,d),shade(tire,1+Math.cos(a)*.27));
  for(const s of [-1,1]){
   mesh.tri([cx+s*w/2,.34,cz],fn(s,a,d),fn(s,b,d),side);
   mesh.tri([cx+s*(w/2+.005),.34,cz],fn(s,a,.134).map((v,j)=>j===0?v+s*.005:v),fn(s,b,.134).map((v,j)=>j===0?v+s*.005:v),hub);
  }
 }
}
// Road cars from the 名车车库: a body, the glass house and the wheels at the real dimensions.
// Bake the road model once into the WebGL1 renderer's position / sRGB buffer.
// It has no material or animation pass. Keep the spokes and omit their speed blur discs.
export function roadShape(r){
 const {v,i}=buildRoadCar(r,0),col=new Float32Array(v.length/STRIDE*3);
 for(let j=0;j<v.length/STRIDE;j++){
  const k=j*STRIDE,kind=v[k+9];
  const light=.63+.29*v[k+4]-.09*v[k+3]-.08*v[k+5];
  for(let a=0;a<3;a++){
   const value=v[k+6+a]**(1/2.2);
   col[3*j+a]=kind===K.LIGHT?(a===0?.8:.075):value*light+(kind===K.GLASS?.085:0);
  }
 }
 const out=new Float32Array(i.length*6);
 let n=0;
 for(const j of i){
  const k=j*STRIDE,flag=v[k+16];
  if(flag-Math.floor(flag)>.15)continue;
  for(let a=0;a<3;a++)out[n++]=v[k+a];
  for(let a=0;a<3;a++)out[n++]=col[3*j+a];
 }
 return out.subarray(0,n);
}
function carShape(team){
 if(team.road)return roadShape(team.road);
 const spec=LIVERIES[team.model];
 const m=new Mesh(),main=C(spec.main),trim=C(spec.secondary), floor=C('#21242e'),carbon=C('#11151e');
 const low=team.model==='SF-26', broad=team.id%3===0?.026:0;
 const rr=[[-2.25,.13,low?.145:.19],[-1.52,.19,low?.235:.28],[-.70,.40+broad,.53],[.10,.48+broad,.62],[.82,.39,.55],[1.8,.27,.38]];
 for(let i=1;i<rr.length;i++){
  const a=rr[i-1],b=rr[i],l=v=>[-v[1],v[2],v[0]],r=v=>[v[1],v[2],v[0]],dn=(v,s)=>[v[1]*s,.13,v[0]];
  const mid=v=>[0,v[2]+.007,v[0]];
  m.quad(l(a),mid(a),mid(b),l(b),shade(main,1.12));m.quad(mid(a),r(a),r(b),mid(b),shade(team.model==='MAC-26'?trim:main,1.27));
  m.quad(l(a),l(b),dn(b,-1),dn(a,-1),shade(main,.68));m.quad(r(a),dn(a,1),dn(b,1),r(b),shade(main,.86));
 }
 m.box(0,.10,.19,1.50,.09,2.7,floor);
 m.box(0,.19,-2.09,1.85,.11,.40,trim);m.box(0,.23,-1.94,1.60,.045,.20,main);
 for(const x of [-.88,.88]){m.box(x,.20,-2.06,.11,.23,.46,main);m.box(x,.48,1.83,.1,.43,.49,trim);}
 m.box(0,.68,1.87,1.82,.13,.37,main);m.box(0,.63,1.72,1.68,.09,.24,trim);
 m.box(0,.22,1.74,.24,.12,.15,C('#ff404f'));
 m.box(0,.51,.11,.43,.09,.59,carbon);
 m.box(0,.57,.16,.26,.24,.24,trim);
 m.box(0,.69,.31,.24,.19,.21,main);
 m.box(0,.16,1.41,.62,.038,.94,trim);
 m.box(0,.75,-.08,.48,.047,.07,carbon);
 for(const s of [-1,1]){
  m.box(.238*s,.66,.13,.06,.12,.49,carbon);
  m.box(.48*s,.28,-1.40,.79,.035,.13,floor);m.box(.50*s,.31,1.36,.76,.035,.14,floor);
  wheels(m,.80*s,-1.42);wheels(m,.80*s,1.37);
 }
 return new Float32Array(m.a);
}
function shader(gl,type,text){const q=gl.createShader(type);gl.shaderSource(q,text);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(q));return q;}
function glProgram(gl){
 const vert=shader(gl,gl.VERTEX_SHADER,'attribute vec3 a;attribute vec3 c;uniform mat4 vp;uniform vec4 world;varying vec3 col;varying float dep;void main(){vec3 p=vec3(a.x*world.z-a.z*world.w+world.x,a.y,a.x*world.w+a.z*world.z+world.y);gl_Position=vp*vec4(p,1.);dep=gl_Position.w;col=c;}');
 const frag=shader(gl,gl.FRAGMENT_SHADER,'precision mediump float;varying vec3 col;varying float dep;uniform vec3 fog;void main(){gl_FragColor=vec4(mix(col,fog,smoothstep(95.,680.,dep)*.94),1.);}');
 const p=gl.createProgram();gl.attachShader(p,vert);gl.attachShader(p,frag);gl.linkProgram(p);gl.deleteShader(vert);gl.deleteShader(frag);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));return p;
}
export function makeView(canvas,root,opts={}){
 // Used directly when WebGL2 is missing, or on the WebGL2 context the full renderer could not finish setting up.
 const gl=canvas.getContext('webgl',{alpha:true,antialias:false,powerPreference:'high-performance',depth:true})||canvas.getContext('webgl2');
 if(!gl)throw new Error('WebGL unavailable');
 const program=glProgram(gl);gl.useProgram(program);
 const A=gl.getAttribLocation(program,'a'),C_=gl.getAttribLocation(program,'c'),VP=gl.getUniformLocation(program,'vp'),WORLD=gl.getUniformLocation(program,'world'),FOG=gl.getUniformLocation(program,'fog');
 const matrix=new Float32Array(16),v=new Float32Array(16),p=new Float32Array(16);
 gl.enable(gl.DEPTH_TEST);gl.enableVertexAttribArray(A);gl.enableVertexAttribArray(C_);gl.clearColor(0,0,0,0);
 const cars=boundedCache(20,m=>gl.deleteBuffer(m.b));let world,track,quality=2,n=0,sum=0,slow=0,ratio=1;
 const viewPose={},lookPose={},carPose={},shadowShape=new Mesh();
 shadowShape.quad([-1.07,.061,-2.25],[1.07,.061,-2.25],[1.07,.061,2.25],[-1.07,.061,2.25],C('#202733'));
 function buf(a){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);return {b,n:a.length/6};}
 const shadow=buf(new Float32Array(shadowShape.a));
 function size(){
  const r=root.getBoundingClientRect();ratio=Math.min(devicePixelRatio||1,1.45)*[.69,.85,1][quality];canvas.width=Math.max(1,Math.round(r.width*ratio));canvas.height=Math.max(1,Math.round(r.height*ratio));gl.viewport(0,0,canvas.width,canvas.height);
 }
 function use(b,x=0,z=0,tx=0,tz=-1){
  gl.uniform4f(WORLD,x,z,-tz,tx);gl.bindBuffer(gl.ARRAY_BUFFER,b.b);
  gl.vertexAttribPointer(A,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(C_,3,gl.FLOAT,false,24,12);
  gl.drawArrays(gl.TRIANGLES,0,b.n);
 }
 function setTrack(t,m){
  if(world){gl.deleteBuffer(world.ground.b);for(const q of world.chunks)gl.deleteBuffer(q.b);}
  track=t;const m0=build(t,m);world={ground:buf(m0.ground),chunks:m0.chunks.map(q=>({...buf(q.a),x:q.x,z:q.z,r:q.r}))};gl.uniform3fv(FOG,rgb(m.palette[1]));
  root.style.setProperty('--horizon',m.palette[1]);root.style.setProperty('--sky',m.palette[0]);
 }
 function draw(team,where,steer=0,hasShadow=true){
  const rk=team.road?.key,configuration=rk&&ROAD_PAINT[rk]?.finishes[finishOf(rk,opts.roadPaint?.[rk])]?.configuration,key=configuration?rk+':'+configuration:team.id;
  let mesh=cars.get(key);if(!mesh)mesh=cars.set(key,buf(carShape(configuration?{...team,road:{...team.road,physicalConfiguration:configuration}}:team)));
  if(hasShadow)use(shadow,where.x,where.z,where.tx,where.tz);
  const c=Math.cos(steer),s=Math.sin(steer);use(mesh,where.x,where.z,where.tx*c-where.tz*s,where.tz*c+where.tx*s);
 }
 function paint(g,{cockpit=false,reduced=false,frame=0,preview=false}={}){
  if(!track||gl.isContextLost())return;
  if(frame>0&&frame<120&&quality>0){sum+=frame;n++;if(frame>39)slow++;if(n>=90){if(sum/n>26||slow>n*.20){quality--;size();}sum=0;n=0;slow=0;}}
  const small=canvas.width/canvas.height<.90;
  const previewH=preview&&small?Math.round(canvas.height*.49):canvas.height;
  gl.viewport(0,canvas.height-previewH,canvas.width,previewH);
  const s=g.s, side=g.x, drift=reduced?0:Math.sin(g.t*38)*.023*(g.off?4:1);
  const q=pose(track,s,side,viewPose), ahead=pose(track,s+(cockpit?30:33),side*.56,lookPose);
  const back=cockpit?-.52:preview?8.3:9.8, up=cockpit?1.04:preview?3.9:3.7;
  const sweep=preview?(small?3.5:6.2):0;
  const cx=q.x-q.tx*back-q.tz*sweep,cz=q.z-q.tz*back+q.tx*sweep;
  const aspect=canvas.width/previewH;
  // Aim mainly at the immediate tangent; at tight bends the horizon still forecasts the turn.
  const ax=q.x*.62+ahead.x*.38+q.tx*18,az=q.z*.62+ahead.z*.38+q.tz*18;
  const showcase=preview?(small?0:2.9):0;
  camera(v,cx,up+drift,cz,preview?q.x-q.tz*showcase:ax,preview?.55:cockpit?.87:-2.2,preview?q.z+q.tx*showcase:az);
  const fov=clamp((aspect<1?.96:.74)+(reduced?0:clamp(g.v/100,0,1)*.15),.74,1.19);
  proj(p,fov,aspect);mul(p,v,matrix);gl.uniformMatrix4fv(VP,false,matrix);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);use(world.ground);
  const fx=cx-(preview?q.x-q.tz*showcase:ax),fz=cz-(preview?q.z+q.tx*showcase:az),ir=1/(Math.hypot(fx,fz)||1);
  for(const b of world.chunks){const dx=b.x-cx,dz=b.z-cz,reach=840+b.r;if(dx*dx+dz*dz<reach*reach&&(dx*fx+dz*fz)*ir<b.r+10)use(b);}
  for(const a of g.players){if(a.hidden)continue;const gap=mod(a.s-s+track.length*.5,track.length)-track.length*.5;if(gap>-22&&gap<510)draw(a.team,pose(track,a.s,a.x,carPose),(a.yaw||0)+(a.slip||0));}
  if(!cockpit)draw(g.team,q,g.yaw+(g.slip||0),!preview);
 }
 size();return {size,setTrack,paint};
}
