// What a crash looks like (ported from #21; view.js draws it, crash.js decides what happened):
//  - damage uniforms for the car shader: lost wing halves and wheels, crumpled nose, tail and
//    sides, a bent front wing, bent corners;
//  - how a car sits on a broken corner;
//  - pieces that came off (a wing half, a wheel), flying, bouncing and rolling along the track
//    between the barriers, drawn with the car mesh itself showing only that piece;
//  - sparks where cars hit each other or the wall, and smoke: tyre smoke from a spinning car,
//    dark smoke from a badly damaged one.
// All of it is visual only (Math.random is fine here) and runs on what the view shows, so a quiet
// race costs nothing. Heights follow the road (pose().y): the circuits have real elevation.
import {pose,faces,clamp} from './sim.js?v=10';
import {PART,WHEELS} from './crash.js?v=2';
import {DIM} from './car.js?v=6';

const BITS=[PART.FL,PART.FR,PART.RL,PART.RR];
// Damage for the car shader: [lost, front dent, rear dent, keep | left dent, right dent, wing L
// bend, wing R bend | four corners bent]. `keep` draws only those parts (a piece of debris).
export function dmgUniforms(o,keep=0,out=new Float32Array(12)){
 out.fill(0);out[3]=keep;
 if(!o||o.lost===undefined||!o.dent)return out;
 out[0]=o.lost;out[1]=o.dent[0];out[2]=o.dent[1];out[4]=o.dent[2];out[5]=o.dent[3];
 out[6]=clamp((o.wl-.12)/.73,0,1);out[7]=clamp((o.wr-.12)/.73,0,1);
 for(let i=0;i<4;i++)out[8+i]=o.lost&BITS[i]?0:o.susp[i];
 return out;
}
// How the car sits: a missing or broken corner drops it onto that side and end.
const SAG0={roll:0,pitch:0,drop:0},SAG={roll:0,pitch:0,drop:0};
export function sag(o){
 if(!o||!o.susp||!(o.lost||o.susp[0]+o.susp[1]+o.susp[2]+o.susp[3]))return SAG0;
 const S=o.susp,fl=o.lost&PART.FL?1:S[0]*.35,fr=o.lost&PART.FR?1:S[1]*.35,rl=o.lost&PART.RL?1:S[2]*.35,rr=o.lost&PART.RR?1:S[3]*.35;
 // (carMatrix: roll + lifts the right side, pitch + lifts the nose)
 SAG.roll=((fl+rl)-(fr+rr))*.075;SAG.pitch=((rl+rr)-(fl+fr))*.04;SAG.drop=Math.max(fl,fr,rl,rr)*.07;
 return SAG;
}

// Local pivots (car frame: +x right, -z forward) of the parts that can come off.
function pivot(part){
 const {front,rear,radius}=DIM;
 switch(part){
  case PART.WL:return [-.46,.13,-2.7];case PART.WR:return [.46,.13,-2.7];
  case PART.FL:return [-.785,radius,front];case PART.FR:return [.785,radius,front];
  case PART.RL:return [-.74,radius,rear];default:return [.74,radius,rear];
 }
}
// Model matrix of a piece: position, yaw (from the track tangent), pitch and roll, then the part
// moved so its pivot sits at the origin.
function pieceMatrix(o,q,y,yaw,pitch,roll,pv){
 const c=Math.cos(yaw),s=Math.sin(yaw),hx=q.tx*c-q.tz*s,hz=q.tz*c+q.tx*s;
 const cp=Math.cos(pitch),sp=Math.sin(pitch),cr=Math.cos(roll),sr=Math.sin(roll);
 const X0=-hz,X2=hx,Z0=-hx,Z2=-hz;
 const a0=X0*cr+Z0*sp*sr,a1=cp*sr,a2=X2*cr+Z2*sp*sr;
 const b0=-X0*sr+Z0*sp*cr,b1=cp*cr,b2=-X2*sr+Z2*sp*cr;
 const d0=Z0*cp,d1=-sp,d2=Z2*cp;
 o[0]=a0;o[1]=a1;o[2]=a2;o[3]=0;o[4]=b0;o[5]=b1;o[6]=b2;o[7]=0;o[8]=d0;o[9]=d1;o[10]=d2;o[11]=0;
 o[12]=q.x-(a0*pv[0]+b0*pv[1]+d0*pv[2]);o[13]=y-(a1*pv[0]+b1*pv[1]+d1*pv[2]);o[14]=q.z-(a2*pv[0]+b2*pv[1]+d2*pv[2]);o[15]=1;
 return o;
}
const wrapPi=a=>a-Math.PI*Math.round(a/Math.PI);

export const SPARKS=96,SMOKE=150,DEBRIS=16;
export function makeCrashFX(){
 const sparks=new Float32Array(SPARKS*4),sparkVel=new Float32Array(SPARKS*3),sparkFloor=new Float32Array(SPARKS);
 const smoke=new Float32Array(SMOKE*6),smokeVel=new Float32Array(SMOKE*4);
 const smokeLife=new Float32Array(SMOKE),debris=[],seen=new WeakMap(),Q={},Q2={},F=[0,0,0,0];
 let sparkNext=0,smokeNext=0,sparkLive=0,smokeLive=0;

 // World position (x, ground height, z) and velocity of a track point (s, x) moving at (vs, vx).
 const W5=[0,0,0,0,0];
 function world(track,s,x,vs,vx){
  const q=pose(track,s,x,Q);W5[0]=q.x;W5[1]=q.y||0;W5[2]=q.z;W5[3]=q.tx*vs-q.tz*vx;W5[4]=q.tz*vs+q.tx*vx;return W5;
 }
 function spark(x,y,z,vx,vy,vz,floor){
  const i=sparkNext;sparkNext=(sparkNext+1)%SPARKS;
  sparks[i*4]=x;sparks[i*4+1]=y;sparks[i*4+2]=z;sparks[i*4+3]=1;sparkVel[i*3]=vx;sparkVel[i*3+1]=vy;sparkVel[i*3+2]=vz;sparkFloor[i]=floor;
 }
 // A puff: starts at `size` metres, grows by `grow` over its `life` seconds.
 function puff(x,y,z,vx,vy,vz,size,grow,shade,life){
  const i=smokeNext,o=i*6,v=i*4;smokeNext=(smokeNext+1)%SMOKE;
  smoke[o]=x;smoke[o+1]=y;smoke[o+2]=z;smoke[o+3]=1;smoke[o+4]=size;smoke[o+5]=shade;
  smokeVel[v]=vx;smokeVel[v+1]=vy;smokeVel[v+2]=vz;smokeVel[v+3]=grow;smokeLife[i]=1/life;
 }
 const R=Math.random;

 function hit(track,e){
  const p=clamp(e.p,0,2.5),W=world(track,e.s,e.x,e.vs,e.vx),y0=W[1];
  const n=Math.round(clamp(p*22,3,26));
  for(let k=0;k<n;k++)spark(W[0],y0+.15+R()*.35,W[2],W[3]*.55+(R()-.5)*9*(.5+p),1+R()*4*(.4+p),W[4]*.55+(R()-.5)*9*(.5+p),y0+.02);
  if(p>.22)for(let k=0;k<Math.round(clamp(p*6,2,8));k++)
   puff(W[0]+(R()-.5),y0+.3+R()*.4,W[2]+(R()-.5),W[3]*.3+(R()-.5)*3,.6+R()*1.2,W[4]*.3+(R()-.5)*3,1.1,3.2,.62,1.3+R());
 }
 function part(track,e){
  const c=e.car;if(!c||c.s===undefined||!c.team)return;
  const pv=pivot(e.part),psi=c.yaw||0,cs=Math.cos(psi),sn=Math.sin(psi),along=-pv[2],side=pv[0];
  const wheel=!!(e.part&WHEELS),dir=Math.sign(side)||1,sp=Math.hypot(e.vs,e.vx);
  const p={team:c.team,part:e.part,wheel,pv,
   s:c.s+along*cs-side*sn,x:c.x+along*sn+side*cs,y:pv[1]+.05,
   vs:e.vs*(wheel?.92:.75)+(R()-.5)*3,vx:e.vx*.8+dir*(2+R()*4+sp*.05),vy:2+R()*3+sp*.04,
   yaw:psi,pitch:0,roll:0,wy:(R()-.5)*(wheel?4:9),wp:wheel?0:(R()-.5)*14,wr:wheel?dir*R()*.25:(R()-.5)*12,
   spin:0,life:30,ground:false,model:new Float32Array(16),keep:new Float32Array(12)};
  dmgUniforms(null,e.part,p.keep);
  if(debris.length>=DEBRIS)debris.shift();
  debris.push(p);
  // A burst of carbon dust where it broke off.
  const W=world(track,p.s,p.x,p.vs,p.vx);
  for(let k=0;k<5;k++)puff(W[0],W[1]+p.y,W[2],W[3]*.4+(R()-.5)*2,.5+R(),W[4]*.4+(R()-.5)*2,.8,2.4,.4,1.1+R()*.6);
  stepDebris(track,0);
 }

 // y: height above the road under the piece (the road's own height is added for the matrix).
 function stepDebris(track,dt){
  for(let i=debris.length-1;i>=0;i--){
   const p=debris[i];p.life-=dt;if(p.life<=0){debris.splice(i,1);continue;}
   p.s+=p.vs*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy-=9.8*dt;
   const lying=Math.abs(Math.sin(p.roll)),rest=p.wheel?DIM.radius*(1-lying)+.19*lying:.07;
   const sp=Math.hypot(p.vs,p.vx);
   if(p.y<=rest){
    p.y=rest;
    if(p.vy<-2.5){p.vy=-p.vy*(p.wheel?.42:.28);p.wy*=.7;p.wp*=.6;p.wr*=.6;}else p.vy=0;
    p.ground=p.vy===0;
   }
   if(p.ground&&dt>0){
    // A wheel rolls on, then wobbles and falls flat; wing pieces scrape to a stop and lie flat.
    const f=Math.exp(-(p.wheel?(lying>.5?3:.45):2.6)*dt);p.vs*=f;p.vx*=f;
    p.wy*=Math.exp(-2*dt);p.wp*=Math.exp(-7*dt);
    if(p.wheel){
     if(sp<3.5||Math.abs(p.wr)>.3)p.wr+=(Math.sign(p.roll||p.wr||1)*3.2-p.wr*1.5)*dt;
     if(Math.abs(p.roll)>=Math.PI/2){p.roll=Math.sign(p.roll)*Math.PI/2;p.wr=0;}
    }else{p.wr*=Math.exp(-7*dt);p.pitch-=wrapPi(p.pitch)*Math.min(1,dt*6);p.roll-=wrapPi(p.roll)*Math.min(1,dt*6);}
   }
   p.yaw+=p.wy*dt;p.pitch+=p.wp*dt;p.roll+=p.wr*dt;
   if(p.wheel&&lying<.6)p.spin-=sp/DIM.radius*dt;
   // The barriers keep the pieces on the circuit.
   const f=faces(track,p.s,F),lo=f[0]+.35,hi=f[1]-.35;
   if(p.x<lo||p.x>hi){p.x=clamp(p.x,lo,hi);p.vx=-p.vx*.3;p.vs*=.75;p.wy+=(R()-.5)*3;}
   const q=pose(track,p.s,p.x,Q2);
   pieceMatrix(p.model,q,(q.y||0)+p.y,p.yaw,p.pitch,p.roll,p.pv);
  }
 }

 // Local points to world with a car's model matrix.
 const L=[0,0,0];
 const at=(m,x,y,z)=>{L[0]=m[0]*x+m[4]*y+m[8]*z+m[12];L[1]=m[1]*x+m[5]*y+m[9]*z+m[13];L[2]=m[2]*x+m[6]*y+m[10]*z+m[14];return L;};
 const CORNER=[[-.8,DIM.front],[.8,DIM.front],[-.76,DIM.rear],[.76,DIM.rear]];
 function emit(track,k,dt){
  const o=k.o;if(!o||o.lost===undefined)return;
  const m=k.model;let st=seen.get(o);if(!st){st={hot:0,smoke:0};seen.set(o,st);}
  // Car velocity in the world (puffs start moving with the car).
  const vs=o.loose?o.lvs:(o.rev?-1:1)*(o.v||0)*Math.cos(o.yaw||0),vx=o.loose?o.lvx:(o.rev?-1:1)*(o.v||0)*Math.sin(o.yaw||0);
  const W=world(track,o.s,o.x,vs,vx),wx=W[3],wz=W[4];
  if(o.loose){
   // Tyre smoke while it slides: how fast the tyres scrub sideways, plus the spin.
   const psi=o.yaw,slip=Math.abs(-vs*Math.sin(psi)+vx*Math.cos(psi))+Math.abs(o.lw)*1.6;
   const rate=clamp((slip-2)/10,0,1)*70*dt;
   for(let n=rate+R()|0;n>0;n--){
    const c=CORNER[R()*4|0],p=at(m,c[0],.1,c[1]);
    puff(p[0],p[1],p[2],wx*.25+(R()-.5)*1.5,.5+R()*.8,wz*.25+(R()-.5)*1.5,.9,3.6,.95,1.4+R()*.6);
   }
  }
  if(o.hot>st.hot+.05)st.smoke=Math.max(st.smoke,1.5+o.hot*3.5);st.hot=o.hot;
  st.smoke=Math.max(0,st.smoke-dt);
  const wrecked=o.dmgBody>.55||!!(o.lost&WHEELS);
  const rate=(st.smoke>0?14:0)+(wrecked?9:0);
  if(rate)for(let n=rate*dt+R()|0;n>0;n--){
   // From the engine cover, or from a corner that has lost its wheel.
   let p;
   if(o.lost&WHEELS&&R()<.5){const i=BITS.findIndex(b=>o.lost&b);p=at(m,CORNER[i][0],.25,CORNER[i][1]);}
   else p=at(m,(R()-.5)*.5,.85,1.1+R()*.6);
   puff(p[0],p[1],p[2],wx*.35+(R()-.5),.9+R()*.8,wz*.35+(R()-.5),.8,3,.32,1.8+R()*.8);
  }
 }

 return {
  debris,sparks,smoke,
  get sparkLive(){return sparkLive;},get smokeLive(){return smokeLive;},
  // Once per frame: take the sim's events (g.fx), move everything, emit from the cars in view
  // (cars: the view's draw entries {o, model}). on: effects shown at all (tier, reduced motion).
  frame(g,track,cars,dt,on){
   const q=g.fx;
   if(q&&q.length){if(on&&dt>0)for(const e of q)e.k==='hit'?hit(track,e):part(track,e);q.length=0;}
   if(!on||dt<=0)return;
   stepDebris(track,dt);
   for(const k of cars)emit(track,k,dt);
   sparkLive=0;
   for(let i=0;i<SPARKS;i++){
    if(sparks[i*4+3]<=0)continue;sparkLive++;
    sparks[i*4+3]-=dt*2.2;
    sparks[i*4]+=sparkVel[i*3]*dt;sparks[i*4+2]+=sparkVel[i*3+2]*dt;
    const y=sparks[i*4+1]+sparkVel[i*3+1]*dt;
    if(y<sparkFloor[i]){sparks[i*4+1]=sparkFloor[i];sparkVel[i*3+1]*=-.35;sparkVel[i*3]*=.6;sparkVel[i*3+2]*=.6;}else sparks[i*4+1]=y;
    sparkVel[i*3+1]-=9.8*dt;
   }
   smokeLive=0;
   for(let i=0;i<SMOKE;i++){
    const o=i*6;if(smoke[o+3]<=0)continue;smokeLive++;
    smoke[o+3]-=dt*smokeLife[i];
    const v=i*4,f=Math.exp(-1.6*dt);smokeVel[v]*=f;smokeVel[v+2]*=f;smokeVel[v+1]=smokeVel[v+1]*f+.5*dt;
    smoke[o]+=smokeVel[v]*dt;smoke[o+1]+=smokeVel[v+1]*dt;smoke[o+2]+=smokeVel[v+2]*dt;
    smoke[o+4]+=smokeVel[v+3]*smokeLife[i]*dt;
   }
  },
  clear(){debris.length=0;sparks.fill(0);smoke.fill(0);sparkLive=0;smokeLive=0;},
 };
}
