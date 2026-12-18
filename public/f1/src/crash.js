// FORMULA 26 contact physics: car against car and car against the barrier.
// Every car is a rigid box (length, width, mass, yaw inertia) in the track's own frame:
// s along the road, x across it (+ = right). Contacts are found with the separating-axis test,
// answered with an impulse at the contact point (restitution, friction, spin from an off-centre
// hit) and the boxes are pushed apart, so no car ends up inside another or inside a wall. The
// physics runs at 120 Hz, so even 90 m/s against a parked car moves less than a metre per step
// and cannot tunnel through a 5.4 m car.
// A hit that is too hard for the tyres to hold (a spin rate or a sideways slide past their grip)
// leaves the car "loose": it slides and spins on its own until it scrubs off the energy, and the
// driver then gathers it up. The hit also damages what it struck: a front wing half that breaks
// off, a bent suspension arm or a wheel torn off, dented bodywork. Damage slows the car, makes it
// pull, and is repaired at a pit stop. Self-contained: sim.js passes in what it needs.

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const wrap=a=>a-Math.PI*2*Math.floor((a+Math.PI)/(Math.PI*2));
export const F1_BODY={L:5.36,W:1.9,m:800,off:.17};
// Restitution and friction of carbon against carbon or concrete: crumple zones keep the bounce low.
const E_CAR=.2,MU_CAR=.45,E_WALL=.28,MU_WALL=.4;
// What the tyres can hold after a hit: a yaw kick above W_LOOSE (rad/s) or a sideways slide above
// SLIP (m/s) and the car is gone.
export const W_LOOSE=2.6,SLIP=7;
// Part ids (bits in dmg.lost): front wing halves, then the four wheels.
export const PART={WL:1,WR:2,FL:4,FR:8,RL:16,RR:32};
const WHEEL=[PART.FL,PART.FR,PART.RL,PART.RR];
// Wheel centres in the car's own frame (forward from the origin, right of the centre line).
const AXLE_F=1.72,AXLE_R=-1.68,TRACK=.8;

// Size and mass by car: F1 cars by the rules, road cars (garage) by their own figures.
export function body(c){
 if(c.body)return c.body;
 const r=c.team&&c.team.road,d=r&&r.dims;
 const L=d&&d.length||F1_BODY.L,W=d&&d.width||F1_BODY.W;
 const m=(r&&r.phys&&r.phys.M)||(r&&r.kg?r.kg+75:0)||F1_BODY.m;
 // Yaw inertia: a box would be m(L²+W²)/12; mass bunched near the middle makes it a bit less.
 c.body={L,W,m,I:m*(L*L+W*W)/12*.62,off:d?0:F1_BODY.off,road:!!r};
 return c.body;
}
export function damage(c){
 const d=c.dmg||(c.dmg={wing:0,body:0});
 if(d.lost===undefined){d.wl=d.wl||0;d.wr=d.wr||0;d.lost=0;d.dent=[0,0,0,0];d.susp=[0,0,0,0];d.hot=0;}
 return d;
}
const isPlayer=c=>!!c.players;
export function heading(c){return c.loose?c.loose.psi:isPlayer(c)?c.yaw*.56:(c.psi||0);}
// Velocity in the track frame (along, across) of a car that is being driven normally.
function driven(c,out){
 if(c.loose){out[0]=c.loose.vs;out[1]=c.loose.vx;out[2]=c.loose.w;return out;}
 if(isPlayer(c)){out[0]=c.v*Math.max(.64,Math.cos(c.yaw*.6));out[1]=Math.sin(c.yaw)*c.v*.55+(c.kick||0);}
 else{out[0]=c.v;out[1]=(c.vx||0)+(c.kick||0);}
 out[2]=c.yawRate||0;return out;
}

// Events for the renderer and the sound: hits (sparks, shards), parts breaking off.
function fx(g,e){const q=g.fx||(g.fx=[]);q.push(e);if(q.length>48)q.splice(0,q.length-48);}

// Damage where the hit landed. along/side: contact point from the car's origin, in metres
// (forward, right). sev: the car's change of speed in the hit, in tens of m/s.
export function hurt(g,c,along,side,sev,vel){
 if(sev<.04)return;
 const d=damage(c),road=body(c).road;
 d.hot=Math.max(d.hot,Math.min(1,sev));
 const lr=side<0?0:1;
 if(!road&&along>1.95){
  // Front wing: the half that took it, both when the nose went in square.
  const both=Math.abs(side)<.45;
  for(const h of [0,1]){
   if(!both&&h!==lr)continue;
   const k=h?'wr':'wl',bit=h?PART.WR:PART.WL;
   if(d.lost&bit)continue;
   d[k]=Math.min(1,d[k]+sev*(both?1.1:1.35));
   if(d[k]>=.85){d[k]=1;d.lost|=bit;fx(g,{k:'part',car:c,part:bit,vs:vel[0],vx:vel[1]});}
  }
  d.wing=Math.max(d.wl,d.wr);
 }
 const front=along>.9,rear=along<-1.15;
 if(along>.9&&Math.abs(side)<.6)d.dent[0]=Math.min(1,d.dent[0]+sev*.8);
 if(rear)d.dent[1]=Math.min(1,d.dent[1]+sev*.9);
 if(Math.abs(side)>.5&&!(along>1.95&&Math.abs(side)<.9))d.dent[lr?3:2]=Math.min(1,d.dent[lr?3:2]+sev*.8);
 // A wheel within reach of the hit: the arms bend, and a big enough blow tears it off.
 const wz=front?AXLE_F:rear?AXLE_R:null;
 if(wz!==null&&Math.abs(side)>.45&&Math.abs(along-wz)<1.05){
  const i=(front?0:2)+lr,bit=WHEEL[i];
  if(!(d.lost&bit)){
   // Knocks add up to a badly bent corner; only one big blow tears the wheel off.
   d.susp[i]=Math.min(.95,d.susp[i]+sev*.75);
   if(sev>1.15){d.susp[i]=1;d.lost|=bit;fx(g,{k:'part',car:c,part:bit,vs:vel[0],vx:vel[1]});}
  }
 }
 d.body=Math.min(1,d.body+sev*.3);
}
// How much slower a damaged car is (rivals' pace; the player's top speed).
export function hobble(c){
 const d=c.dmg;if(!d||d.lost===undefined)return 1;
 if(d.lost&(PART.FL|PART.FR|PART.RL|PART.RR))return .32;
 return 1-.05*d.wing-.12*Math.max(...d.susp)-.03*d.body;
}
export const wheelOff=c=>!!(c.dmg&&c.dmg.lost&(PART.FL|PART.FR|PART.RL|PART.RR));
// Bad enough to come in now: half a wing gone or bent suspension.
export const needsFix=c=>{const d=c.dmg;return !!d&&d.lost!==undefined&&(d.wing>.55||Math.max(...d.susp)>.3||wheelOff(c));};
// Pit stop: the crew changes the nose and wing, and straightens or replaces a corner.
export function repair(c,wingTime){
 const d=c.dmg;if(!d)return null;
 const wing=d.wing>.15||(d.lost&(PART.WL|PART.WR)),susp=d.susp?Math.max(...d.susp)>.12||wheelOff(c):false;
 if(!wing&&!susp)return null;
 let time=0,note=[];
 if(wing){time+=wingTime;note.push('换前翼');d.wing=0;if(d.lost!==undefined){d.wl=0;d.wr=0;d.lost&=~(PART.WL|PART.WR);d.dent[0]=0;}}
 if(susp){time+=wheelOff(c)?9:6;note.push('修悬挂');d.susp=[0,0,0,0];d.lost&=~(PART.FL|PART.FR|PART.RL|PART.RR);}
 return {time,note:note.join(' · ')};
}

// ---- boxes ----
function box(c,s,o){
 const b=body(c),p=heading(c),u0=Math.cos(p),u1=Math.sin(p);
 o.cs=s+b.off*u0;o.cx=c.x+b.off*u1;o.u0=u0;o.u1=u1;o.hl=b.L/2;o.hw=b.W/2;o.psi=p;return o;
}
// Average of the corners furthest along (d0, d1): one corner, or the middle of an edge.
function support(o,d0,d1,out){
 let best=-1e9,n=0,a=0,b=0;
 for(let i=0;i<4;i++){
  const sl=i&1?1:-1,sw=i&2?1:-1;
  const p0=o.cs+o.u0*o.hl*sl-o.u1*o.hw*sw,p1=o.cx+o.u1*o.hl*sl+o.u0*o.hw*sw,pr=p0*d0+p1*d1;
  if(pr>best+.06){best=pr;n=1;a=p0;b=p1;}else if(pr>best-.06){n++;a+=p0;b+=p1;if(pr>best)best=pr;}
 }
 out[0]=a/n;out[1]=b/n;return out;
}
const A={},B={},SA=[0,0],SB=[0,0],VA=[0,0,0],VB=[0,0,0];
// Separating-axis test of two boxes. Returns the overlap depth along the normal (A to B) or 0.
function sat(a,b,n){
 let best=1e9;
 const ax=[a.u0,a.u1,-a.u1,a.u0,b.u0,b.u1,-b.u1,b.u0];
 for(let k=0;k<8;k+=2){
  const x=ax[k],y=ax[k+1];
  const ra=a.hl*Math.abs(a.u0*x+a.u1*y)+a.hw*Math.abs(-a.u1*x+a.u0*y);
  const rb=b.hl*Math.abs(b.u0*x+b.u1*y)+b.hw*Math.abs(-b.u1*x+b.u0*y);
  const d=(b.cs-a.cs)*x+(b.cx-a.cx)*y,o=ra+rb-Math.abs(d);
  if(o<=0)return 0;
  if(o<best){best=o;n[0]=d<0?-x:x;n[1]=d<0?-y:y;}
 }
 return best;
}
// How far two cars' boxes overlap right now (0 when apart): for tests and checks.
export function overlap(len,a,b){
 const gap=((b.s-a.s)%len+len*1.5)%len-len*.5;
 if(gap>8||gap<-8)return 0;
 box(a,0,A);box(b,gap,B);return sat(A,B,[0,0]);
}

// A rival keeps its record of motion for the next contact: lateral speed and heading.
export function track(a,dx,dt){
 a.vx=dt>0?dx/dt:0;
 const p=clamp(Math.atan2(a.vx+(a.kick||0),Math.max(a.v,10)),-.3,.3);a.psi=(a.psi||0)+(p-(a.psi||0))*Math.min(1,dt*8);
}
// Sideways shove left over from a hit: the tyres scrub it off in a few tenths of a second.
export function nudge(c,dt){
 if(!c.kick)return;
 c.x+=c.kick*dt;c.kick*=Math.exp(-dt*5.5);if(Math.abs(c.kick)<.05)c.kick=0;
}

// Hand the result of a hit back to a car: a driven car keeps going with less (or more) speed and a
// shove, unless the hit is beyond its tyres; then it slides on its own.
function settle(g,c,v0,v1,w,dvs,dvx,dw){
 if(c.loose){c.loose.vs=v0;c.loose.vx=v1;c.loose.w=w;return;}
 const p=heading(c),slip=Math.abs(-dvs*Math.sin(p)+dvx*Math.cos(p));
 if(Math.abs(dw)>W_LOOSE||slip>SLIP){loosen(c,v0,v1,w,p);return;}
 if(isPlayer(c)){c.v=Math.max(0,c.v+dvs);c.yaw+=dw*.12/.56;}
 else{c.v=Math.max(0,c.v+dvs);c.psi=(c.psi||0)+dw*.12;}
 c.kick=clamp((c.kick||0)+dvx,-14,14);
}
export function loosen(c,vs,vx,w,psi){
 c.loose={vs,vx,w,psi:psi===undefined?heading(c):psi,t:0};c.kick=0;
}

// All contacts between cars for this step. Pit-lane cars and the hidden ones are left out;
// cars stopped by an incident (or retired) are fixed obstacles.
const CARS=[];
export function collide(g,dt){
 const t=g.track,len=t.length;CARS.length=0;
 if(!g.pit.phase&&!g.done)CARS.push(g);
 for(const a of g.players)if(!a.hidden&&!a.pit.phase)CARS.push(a);
 const n=CARS.length;if(n<2)return;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  const a=CARS[i],b=CARS[j];
  const gap=((b.s-a.s)%len+len*1.5)%len-len*.5;
  if(gap>7||gap<-7||Math.abs(b.x-a.x)>6)continue;
  contact(g,a,b,gap);
 }
}
const N=[0,0];
function contact(g,a,b,gap){
 box(a,0,A);box(b,gap,B);
 const depth=sat(A,B,N);if(!depth)return;
 const n0=N[0],n1=N[1];
 support(A,n0,n1,SA);support(B,-n0,-n1,SB);
 const p0=(SA[0]+SB[0])/2,p1=(SA[1]+SB[1])/2;
 const ra0=p0-A.cs,ra1=p1-A.cx,rb0=p0-B.cs,rb1=p1-B.cx;
 const fa=!!(a.out||a.inc),fb=!!(b.out||b.inc);
 const ba=body(a),bb=body(b);
 const ima=fa?0:1/ba.m,imb=fb?0:1/bb.m,iia=fa?0:1/ba.I,iib=fb?0:1/bb.I;
 if(ima+imb===0)return;
 // Push apart first, in proportion to how easily each one moves.
 const corr=Math.max(0,depth-.004)/(ima+imb);
 a.s-=n0*corr*ima;a.x-=n1*corr*ima;b.s+=n0*corr*imb;b.x+=n1*corr*imb;
 if(a.loose)a.loose.pushed=1;if(b.loose)b.loose.pushed=1;
 const va=fa?(VA.fill(0),VA):driven(a,VA),vb=fb?(VB.fill(0),VB):driven(b,VB);
 // Velocity of each car at the contact point (w × r = w·(-r_x, r_s)).
 const pa0=va[0]-va[2]*ra1,pa1=va[1]+va[2]*ra0,pb0=vb[0]-vb[2]*rb1,pb1=vb[1]+vb[2]*rb0;
 const r0=pb0-pa0,r1=pb1-pa1,vn=r0*n0+r1*n1;
 if(vn>=0)return;
 const cra=ra0*n1-ra1*n0,crb=rb0*n1-rb1*n0;
 const j=-(1+E_CAR)*vn/(ima+imb+cra*cra*iia+crb*crb*iib);
 const t0=-n1,t1=n0,vt=r0*t0+r1*t1;
 const cta=ra0*t1-ra1*t0,ctb=rb0*t1-rb1*t0;
 const jt=clamp(-vt/(ima+imb+cta*cta*iia+ctb*ctb*iib),-MU_CAR*j,MU_CAR*j);
 const J0=n0*j+t0*jt,J1=n1*j+t1*jt,Jm=Math.hypot(J0,J1);
 const ta=ra0*J1-ra1*J0,tb=rb0*J1-rb1*J0;
 if(!fa){
  const dvs=-J0*ima,dvx=-J1*ima,dw=-ta*iia;
  settle(g,a,va[0]+dvs,va[1]+dvx,va[2]+dw,dvs,dvx,dw);
  struck(g,a,p0,p1,A,Jm*ima);
 }
 if(!fb){
  const dvs=J0*imb,dvx=J1*imb,dw=tb*iib;
  settle(g,b,vb[0]+dvs,vb[1]+dvx,vb[2]+dw,dvs,dvx,dw);
  struck(g,b,p0,p1,B,Jm*imb);
 }
 const sev=Jm*Math.max(ima,imb)/10;
 if(sev>.03)fx(g,{k:'hit',car:a.players?a:b,s:a.s+p0,x:p1,p:sev,vs:(va[0]+vb[0])/2,vx:(va[1]+vb[1])/2});
 for(const c of [a,b]){
  if(!c.players||sev<.05)continue;
  c.hits++;c.hitPow=Math.max(c.hitPow||0,sev);c.cool=Math.max(c.cool,Math.min(.9,.3+sev*.6));
  // Driving into the back or side of a rival is the player's doing: a small time penalty.
  const o=c===a?A:B,along=(p0-o.cs)*o.u0+(p1-o.cx)*o.u1;
  if(along>1.2&&sev>.12)c.penalty+=.6;
 }
}
// Damage to car c from a blow at (p0, p1), in its box o, of dv m/s.
function struck(g,c,p0,p1,o,dv){
 const r0=p0-o.cs,r1=p1-o.cx,along=r0*o.u0+r1*o.u1+body(c).off,side=-r0*o.u1+r1*o.u0;
 hurt(g,c,along,side,dv/10,c.loose?[c.loose.vs,c.loose.vx]:[c.v,0]);
 if(dv>6&&g.onCrash)g.onCrash(c,{kind:'heavy',dv});
}

// The barrier. lo, hi: the wall faces (x of the concrete), so the car's corners, not its centre,
// stop at the wall. Returns -1/1 for the side touched, 0 for none.
// A driven car keeps the old behaviour for a brush (it is turned along the wall and scrapes);
// a harder hit bounces it off with a spin from the corner that struck, and a big one leaves it loose.
const W={};
export function barrier(g,c,lo,hi,dt){
 box(c,0,W);
 let max=-1e9,min=1e9;
 for(let i=0;i<4;i++){
  const sl=i&1?1:-1,sw=i&2?1:-1,x=W.cx+W.u1*W.hl*sl+W.u0*W.hw*sw;
  if(x>max)max=x;if(x<min)min=x;
 }
 const side=max>hi?1:min<lo?-1:0;
 if(!side)return 0;
 c.x-=side>0?max-hi:min-lo;W.cx=c.x+body(c).off*W.u1;
 support(W,0,side,SA);
 const ra0=SA[0]-W.cs,ra1=SA[1]-W.cx,v=driven(c,VA);
 const vn=(v[1]+v[2]*ra0)*side;                    // speed into the wall at the corner
 if(vn<=0)return side;
 const b=body(c),im=1/b.m,ii=1/b.I;
 // Normal (0, -side): out of the wall.
 const n1=-side,cr=ra0*n1;
 const j=(1+E_WALL)*vn/(im+cr*cr*ii);
 const vt=v[0]-v[2]*ra1;
 const ct=ra1;                                       // r × t for t = (1, 0)
 const jt=clamp(-vt/(im+ct*ct*ii),-MU_WALL*j,MU_WALL*j);
 const J0=jt,J1=n1*j,dvs=J0*im,dvx=J1*im,dw=(ra0*J1-ra1*J0)*ii;
 const along=ra0*W.u0+ra1*W.u1+b.off,lat=-ra0*W.u1+ra1*W.u0;
 const fresh=!(c.contact>0);
 if(c.loose){
  c.loose.vs+=dvs;c.loose.vx+=dvx;c.loose.w+=dw;
  if(vn>2.5){hurt(g,c,along,lat,vn/14,[v[0],v[1]]);c.hitPow=Math.max(c.hitPow||0,vn/14);if(vn>4)fx(g,{k:'hit',car:c,s:c.s+SA[0],x:SA[1],p:vn/14,vs:v[0],vx:v[1]});}
  if(isPlayer(c)&&vn>4&&c.cool<=0){c.hits++;c.cool=.5;}
  return side;
 }
 if(vn>=15||Math.abs(dw)>2.6){
  // Too hard for the tyres: off it goes, spinning.
  loosen(c,v[0]+dvs,v[1]+dvx,v[2]+dw);c.contact=.6;
  hurt(g,c,along,lat,vn/14,[v[0],v[1]]);
  if(isPlayer(c)){c.hits++;c.cool=.9;c.hitPow=Math.max(c.hitPow||0,vn/14);}
  fx(g,{k:'hit',car:c,s:c.s+SA[0],x:SA[1],p:vn/14,vs:v[0],vx:v[1]});
  if(g.onCrash)g.onCrash(c,{kind:'heavy',dv:vn});
  return side;
 }
 if(isPlayer(c)){
  // The barrier turns the car along it. Arriving costs speed by the angle; staying on it is a
  // scrape, never a string of fresh crashes, so a car leaning on the wall can steer off it.
  const into=Math.max(0,Math.sin(c.yaw)*side);
  if(fresh&&c.cool<=0&&into>.1){
   c.v*=1-clamp(into*1.3,.08,.55);c.cool=Math.max(.5,Math.min(.9,vn/14));c.hits++;c.hitPow=Math.max(c.hitPow||0,vn/14);
   hurt(g,c,along,lat,Math.max(.1,vn/14),[v[0],v[1]]);
   if(vn>6)fx(g,{k:'hit',car:c,s:c.s+SA[0],x:SA[1],p:vn/14,vs:v[0],vx:v[1]});
   // A real bounce off the concrete for a medium hit.
   if(vn>7)c.kick=clamp((c.kick||0)+dvx*.8,-12,12);
  }
  if(into>0)c.yaw-=side*Math.asin(Math.min(1,into))*.85;
  c.v=Math.max(0,c.v-c.v*(.3+into*1.2)*dt);c.contact=.6;
 }else{
  c.v=Math.max(0,c.v+dvs);c.kick=clamp((c.kick||0)+dvx,-12,12);
  if(vn>3)hurt(g,c,along,lat,vn/14,[v[0],v[1]]);
 }
 return side;
}

// A loose car: no driver input but a little countersteer and the brake. The tyres scrub the
// sideways slide hard and the rolling speed gently; the spin dies away. When it has slowed and
// points roughly down the road again, the driver has it back; if it stops pointing the wrong way,
// the driver turns it round. faces: [wall lo, wall hi, road lo, road hi] at the car.
export function slide(g,c,dt,faces,input){
 const L=c.loose,s0=c.s;L.t+=dt;
 const off=c.x<faces[2]||c.x>faces[3];
 const ch=Math.cos(L.psi),sh=Math.sin(L.psi);
 let vl=L.vs*ch+L.vx*sh,vt=-L.vs*sh+L.vx*ch;
 const brake=input&&input.brake?1:0,steer=input?clamp(input.steer||0,-1,1):0;
 const aL=off?7:3.6+brake*6,aT=off?7.5:11.5;
 vl-=Math.sign(vl)*Math.min(Math.abs(vl),aL*dt);
 vt-=Math.sign(vt)*Math.min(Math.abs(vt),aT*dt);
 const speed=Math.hypot(vl,vt);
 // Spin: friction at the tyres slows it; countersteer helps only while the car is still moving.
 L.w-=Math.sign(L.w)*Math.min(Math.abs(L.w),(off?1.6:2.3)*dt);
 L.w+=steer*1.4*dt*clamp(speed/25,0,1);
 L.w=clamp(L.w,-8,8);L.psi=wrap(L.psi+L.w*dt);
 // Stopped facing the wrong way: the driver spins it round to face the traffic's way.
 if(speed<3&&Math.abs(L.w)<.6&&Math.abs(L.psi)>.9){L.psi-=Math.sign(L.psi)*Math.min(Math.abs(L.psi)-.4,1.9*dt);vl=Math.max(vl,1.2);}
 L.vs=vl*ch-vt*sh;L.vx=vl*sh+vt*ch;
 c.s+=L.vs*dt;c.x+=L.vx*dt;
 barrier(g,c,faces[0],faces[1],dt);
 c.v=Math.hypot(L.vs,L.vx);
 const back=Math.abs(L.w)<.7&&Math.abs(-L.vs*Math.sin(L.psi)+L.vx*Math.cos(L.psi))<2.6&&Math.abs(L.psi)<.9;
 if((back&&L.t>.25)||L.t>7){
  const fwd=Math.max(0,L.vs*Math.cos(L.psi)+L.vx*Math.sin(L.psi));
  if(isPlayer(c)){c.yaw=clamp(L.psi/.56,-1.5,1.5);c.steering=0;c.v=fwd;}
  else{c.v=fwd;c.psi=L.psi;}
  c.loose=null;
 }
 return c.s-s0;
}

// Rivals look ahead: a slower car (or a spinning one) in their lane is passed on the side with
// more room, and if there is no room they brake behind it. They never squeeze a car that is
// alongside. want: the line it would like; returns the lateral target and whether it is dodging.
const AV={x:0,dodge:false};
export function avoid(g,a,len,road,dt,want){
 let lo=road[0]+1.1,hi=road[1]-1.1,best=null,gap=25+a.v*a.v/36,vo=0;
 const look=o=>{
  if(o===a||o.hidden||o.pit.phase)return;
  const d=((o.s-a.s)%len+len*1.5)%len-len*.5,dx=o.x-a.x;
  if(Math.abs(d)<5.8&&Math.abs(dx)>.9){if(dx>0)hi=Math.min(hi,o.x-2.3);else lo=Math.max(lo,o.x+2.3);return;}
  if(d<=0||d>=gap||(Math.abs(dx)>2.4&&!o.loose))return;
  const v=o.loose?o.loose.vs:o.out?0:o.v*(o.players?Math.max(.64,Math.cos(o.yaw*.6)):1);
  if(a.v<v-.5&&d>6||d>8+(a.v-v)*(a.v-v)/30+(a.v-v)*.6)return;   // not closing in, or still far off
  best=o;gap=d;vo=v;
 };
 look(g);for(const o of g.players)look(o);
 let x=want,dodge=false;
 if(best){
  const left=best.x-2.7,right=best.x+2.7,canL=left>=lo&&left<=hi,canR=right<=hi&&right>=lo;
  let tx=null;
  if(canL&&canR)tx=Math.abs(a.x-left)<Math.abs(a.x-right)?left:right;else if(canL)tx=left;else if(canR)tx=right;
  if(tx!==null){x=tx;dodge=true;}
  const closing=a.v-vo,stop=5+Math.max(0,closing)*closing/(2*18);
  // Hard on the brakes for a wreck or a spinning car, a lift and a dab for a slow one.
  if(Math.abs(best.x-a.x)<2.2&&gap<stop+(tx===null?8:2))a.v=Math.max(Math.max(0,vo-1),a.v-(best.out||best.loose?42:28)*dt);
 }
 AV.x=lo<=hi?clamp(x,lo,hi):a.x;AV.dodge=dodge;return AV;
}

// A rival with a wheel torn off is out of the race: it stops where the slide ends and the marshals
// push it off the road. The race control hook (safety car) hears about it.
export function retire(g,a,len){
 if(a.out||!wheelOff(a)||a.loose)return;
 a.out=true;a.done=true;a.v=0;a.outLap=Math.floor(a.s/len);a.wreck={t:0,side:a.x>=0?1:-1};
 if(g.onCrash)g.onCrash(a,{kind:'out'});
}
export function park(a,dt,road){
 const W=a.wreck;W.t+=dt;if(W.t<2.5)return;
 const to=W.side>0?road[1]+3.4:road[0]-3.4;a.x+=clamp(to-a.x,-2.5*dt,2.5*dt);
}
