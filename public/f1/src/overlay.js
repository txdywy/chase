// Racing-line overlay (辅助线): a ribbon of chevrons on the asphalt along layout.line ahead of
// the car, coloured by what the car's current speed asks for there: green (keep accelerating),
// amber (lift / at the limit), red (brake). The colours come from a short forward prediction
// along the braking envelope (track.limit, scaled like the braking assist) and the ideal
// profile's limit zones (track.brakeZone). One dynamic buffer, one draw call, depth-tested just
// above the road and blended over it.
import {clamp,pose,lineAt,CAR} from './sim.js?v=10';

const VS=`#version 300 es
layout(location=0) in vec3 aP;layout(location=1) in vec2 aUV;layout(location=2) in vec4 aC;
uniform mat4 uVP;uniform vec3 uCam;out vec2 vUV;out vec4 vC;out float vD;
void main(){gl_Position=uVP*vec4(aP,1.);vUV=aUV;vC=aC;vD=distance(aP,uCam);}`;
const FS=`#version 300 es
precision highp float;in vec2 vUV;in vec4 vC;in float vD;uniform float uFog;out vec4 o;
void main(){
 // Chevrons pointing along the line (4 m period), soft edges across the ribbon, fog.
 float a=abs(vUV.x),c=fract((vUV.y-a*.9)/4.);
 float chev=smoothstep(0.,.08,c)*(1.-smoothstep(.54,.62,c));
 float al=vC.a*(1.-smoothstep(.6,1.,a))*(.42+.58*chev)*exp(-vD*uFog);
 o=vec4(vC.rgb*al,al);
}`;
const MAX=96,STRIDE=9;
const GREEN=[.18,.95,.42],AMBER=[1,.72,.1],RED=[1,.17,.16];
const mix3=(a,b,t,o)=>{o[0]=a[0]+(b[0]-a[0])*t;o[1]=a[1]+(b[1]-a[1])*t;o[2]=a[2]+(b[2]-a[2])*t;return o;};

export function makeOverlay(gl){
 const sh=(t,s)=>{const q=gl.createShader(t);gl.shaderSource(q,s);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw new Error('overlay: '+gl.getShaderInfoLog(q));return q;};
 const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('overlay link');
 const u={vp:gl.getUniformLocation(p,'uVP'),cam:gl.getUniformLocation(p,'uCam'),fog:gl.getUniformLocation(p,'uFog')};
 const data=new Float32Array(MAX*2*STRIDE),vao=gl.createVertexArray(),buf=gl.createBuffer();
 gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.DYNAMIC_DRAW);
 for(const [l,n,o] of [[0,3,0],[1,2,12],[2,4,20]]){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,STRIDE*4,o);}
 gl.bindVertexArray(null);
 const q={},ln={},col=[0,0,0];let smooth=null;

 // Speed the car can still carry at distance s: the braking envelope at the assist's margin.
 const limitAt=(t,s,k)=>{const f=(((s%t.length)+t.length)%t.length)/t.delta,i=Math.floor(f)%t.p.length,j=(i+1)%t.p.length,w=f-Math.floor(f);
  return {v:(t.limit[i]+(t.limit[j]-t.limit[i])*w)*k,zone:t.brakeZone[w<.5?i:j]};};
 // Rough acceleration on full throttle (power limited, minus drag), for the forward prediction.
 const accel=v=>clamp((CAR.ice+CAR.mguk*CAR.base)/(CAR.mass*Math.max(v,8))-.5*CAR.rho*CAR.cda*v*v/CAR.mass,0,11);

 // g: the player's car; alpha 0..1 (the menu toggle fades it); fog: the scene's fog density.
 function draw(t,g,vp,eye,alpha=1,fog=.002){
  if(!t||!t.limit||alpha<=.01)return;
  const L=t.layout;if(!L)return;
  const k=.975*Math.sqrt((g.perf?.grip||1)*(g.mu||1)),range=clamp(g.v*3.4,80,270),ds=range/(MAX-1);
  if(!smooth||smooth.length!==MAX)smooth=new Float32Array(MAX*3);
  let v=g.v,n=0;const s0=g.s+1.5,base=Math.floor(s0/4)*4;
  for(let j=0;j<MAX;j++){
   const d=j*ds,s=s0+d,lim=limitAt(t,s,k);
   // Prediction: accelerate until the envelope says brake, then follow the envelope down.
   let state=0;
   if(v>lim.v+.4){state=2;v=lim.v;}
   else if(v>lim.v*.94||lim.zone===1&&v>lim.v*.86)state=1;
   if(state<2)v=Math.min(Math.sqrt(v*v+2*accel(v)*ds),Math.max(lim.v,v));
   if(state===2)mix3(RED,RED,0,col);else if(state===1)mix3(AMBER,AMBER,0,col);else mix3(GREEN,GREEN,0,col);
   // Ease colour changes over a few metres so the ribbon reads as a gradient, not blocks.
   const o3=j*3;if(j===0){smooth[0]=col[0];smooth[1]=col[1];smooth[2]=col[2];}
   else{const b=.55;for(let c=0;c<3;c++)smooth[o3+c]=smooth[o3-3+c]+(col[c]-smooth[o3-3+c])*b;}
   const x=lineAt(t,s,ln).x;pose(t,s,x,q);
   // Fade in from just ahead of the nose, out towards the far end.
   const a=alpha*clamp((d-2)/10,0,1)*clamp((range-d)/(range*.3),0,1)*.85,w=.42;
   for(const side of [-1,1]){
    const o=n*STRIDE;
    data[o]=q.x-q.tz*side*w;data[o+1]=(q.y||0)+.05;data[o+2]=q.z+q.tx*side*w;
    data[o+3]=side;data[o+4]=s-base;
    data[o+5]=smooth[o3];data[o+6]=smooth[o3+1];data[o+7]=smooth[o3+2];data[o+8]=a;n++;
   }
  }
  gl.useProgram(p);gl.uniformMatrix4fv(u.vp,false,vp);gl.uniform3fv(u.cam,eye);gl.uniform1f(u.fog,fog*.9);
  gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferSubData(gl.ARRAY_BUFFER,0,data,0,n*STRIDE);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
  gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(-2,-4);
  gl.drawArrays(gl.TRIANGLE_STRIP,0,n);
  gl.disable(gl.POLYGON_OFFSET_FILL);gl.depthMask(true);gl.disable(gl.BLEND);gl.bindVertexArray(null);
 }
 return {draw};
}
