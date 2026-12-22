// FORMULA 26 contact physics (ported from #21 onto the Frenet car model of sim.js): car against
// car and car against the barrier, and what a hit breaks.
// Every car is a rigid box (length, width, mass, yaw inertia) in the track's own frame: s along
// the road, x across it (+ right), heading c.yaw. Contacts are found with the separating-axis
// test, answered with an impulse at the contact point (restitution, friction, spin from an
// off-centre hit) and the boxes are pushed apart, so no car ends up inside another or inside a
// wall. The physics runs at 120 Hz: even 90 m/s against a parked car moves under a metre a step.
// A hit too hard for the tyres to hold (a spin rate or a sideways slide past their grip) leaves
// the car "loose": it slides and spins on its own (sim.js drive -> slide here) until it has
// scrubbed off the energy, and then the driver has it back (pointing whichever way it ended up:
// sim.js reverse gear and recovery take it from there). The hit also damages what it struck: a
// front wing half that breaks off, a bent suspension corner or a wheel torn off, dented bodywork.
// Damage slows the car, makes it pull, and is repaired at a pit stop.
// Deterministic (no random numbers) and allocation-free per step; sim.js passes in the geometry.
// Loose state on the car (declared in sim.js car()): loose, lvs/lvx (velocity along / across the
// track, m/s), lw (yaw rate, rad/s), lt (time loose). Damage: wl, wr (front wing halves 0..1), lost
// (PART bits), dent [front, rear, left, right], susp [FL, FR, RL, RR] (0..1 bent), hot (last blow,
// for the smoke); dmgWing / dmgBody stay the aggregates the car model and the HUD read.

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// (the same bit-exact hypot as sim.js: a race replays identically on every engine)
const hypot=(x,y)=>{x=Math.abs(x);y=Math.abs(y);if(x===Infinity||y===Infinity)return Infinity;if(x!==x||y!==y)return NaN;const m=x>y?x:y;if(m===0)return 0;const a=x/m,b=y/m;return Math.sqrt(a*a+b*b)*m;};
const max4=a=>Math.max(a[0],a[1],a[2],a[3]);
// The F1 box: nose of the front wing to the rear wing, its centre .17 m ahead of the car's origin.
export const F1_BODY={L:5.36,W:1.9,m:800,off:.17};
// Restitution and friction of carbon against carbon or concrete: crumple zones keep the bounce low.
const E_CAR=.2,MU_CAR=.45,E_WALL=.28,MU_WALL=.4;
// What the tyres can hold after a hit: a yaw kick above W_LOOSE (rad/s) or a sideways slide above
// SLIP (m/s) and the car is gone.
export const W_LOOSE=2.6,SLIP=7;
// (Against the concrete the tyres hold a little more: the hit is a shove along the car's side, and a
// glancing touch with a wheel at racing speed bounces the car off rather than round.)
const W_WALL=4.2;
// Part ids (bits in c.lost): front wing halves, then the four wheels.
export const PART={WL:1,WR:2,FL:4,FR:8,RL:16,RR:32};
export const WHEELS=PART.FL|PART.FR|PART.RL|PART.RR;
const WHEEL=[PART.FL,PART.FR,PART.RL,PART.RR];
// Axles in the car's own frame (forward from the origin).
const AXLE_F=1.72,AXLE_R=-1.68;

// Size and mass by car: F1 cars by the rules, road cars (garage) by their own figures. Cached.
export function body(c){
 if(c.body)return c.body;
 const r=c.team&&c.team.road,d=r&&r.dims;
 const L=d&&d.length||F1_BODY.L,W=d&&d.width||F1_BODY.W;
 const m=(r&&r.phys&&r.phys.mass)||(r&&r.kg?r.kg+75:0)||F1_BODY.m;
 // Yaw inertia: a box would be m(L²+W²)/12; mass bunched near the middle makes it a bit less.
 c.body={L,W,m,I:m*(L*L+W*W)/12*.62,off:d?0:F1_BODY.off,road:!!r};
 return c.body;
}
export const wheelOff=c=>!!(c.lost&WHEELS);
export const suspMax=c=>c.susp?max4(c.susp):0;
// Bad enough to come in now: half a wing gone, bent suspension, a wheel missing.
export const needsFix=c=>c.dmgWing>.55||suspMax(c)>.3||wheelOff(c);
// Share of the grip a damaged car keeps (bent corners; a wheel gone is far worse).
export const gripLeft=c=>wheelOff(c)?.55:1-.12*suspMax(c);

// Events for the renderer and the sound (crashfx.js, main.js): hits (sparks), parts breaking off.
function fx(g,k,c,s,x,p,vs,vx,part){
 const q=g.fx||(g.fx=[]);if(q.length>=48)q.shift();
 q.push({k,car:c,s,x,p,vs,vx,part,heard:false});
}
// The race control hook (racecontrol.js): a heavy hit (yellow), a car out of the race (safety car).
const told=(g,c,kind,dv)=>{if(g.ctl&&g.ctl.crash)g.ctl.crash(g,c,kind,dv);};

// Damage where the hit landed. along/side: contact point from the car's origin, in metres
// (forward, right). sev: the car's change of speed in the hit, in tens of m/s. vs, vx: the car's
// velocity (for pieces flying off).
export function hurt(g,c,along,side,sev,vs=0,vx=0){
 if(sev<.04)return;
 const road=body(c).road,lr=side<0?0:1;
 c.hot=Math.max(c.hot,Math.min(1,sev));
 if(!road&&along>1.95){
  // Front wing: the half that took it, both when the nose went in square.
  const both=Math.abs(side)<.45;
  for(let h=0;h<2;h++){
   if(!both&&h!==lr)continue;
   const bit=h?PART.WR:PART.WL;if(c.lost&bit)continue;
   const v=Math.min(1,(h?c.wr:c.wl)+sev*(both?1.1:1.35));
   if(v>=.85){c.lost|=bit;fx(g,'part',c,c.s,c.x,sev,vs,vx,bit);}
   if(h)c.wr=v>=.85?1:v;else c.wl=v>=.85?1:v;
  }
  c.dmgWing=Math.max(c.wl,c.wr);
 }
 const front=along>.9,rear=along<-1.15,D=c.dent;
 if(front&&Math.abs(side)<.6)D[0]=Math.min(1,D[0]+sev*.8);
 if(rear)D[1]=Math.min(1,D[1]+sev*.9);
 if(Math.abs(side)>.5&&!(along>1.95&&Math.abs(side)<.9))D[2+lr]=Math.min(1,D[2+lr]+sev*.8);
 // A wheel within reach of the hit: the arms bend, and one big enough blow tears it off.
 const wz=front?AXLE_F:rear?AXLE_R:null;
 if(wz!==null&&Math.abs(side)>.45&&Math.abs(along-wz)<1.05){
  const i=(front?0:2)+lr,bit=WHEEL[i];
  if(!(c.lost&bit)){
   c.susp[i]=Math.min(.95,c.susp[i]+sev*.75);
   if(sev>1.15){c.susp[i]=1;c.lost|=bit;fx(g,'part',c,c.s,c.x,sev,vs,vx,bit);}
  }
 }
 c.dmgBody=Math.min(1,c.dmgBody+sev*.3);
}
// Pit stop: the crew changes the nose and wing, and straightens or replaces a corner.
// Returns the extra time (0: nothing to fix) and the note in NOTE.text.
export const NOTE={text:''};
export function repair(c,wingTime){
 const wing=c.dmgWing>.15||!!(c.lost&(PART.WL|PART.WR)),susp=suspMax(c)>.12||wheelOff(c);
 NOTE.text='';if(!wing&&!susp)return 0;
 let time=0;
 if(wing){time+=wingTime;NOTE.text='换前翼';c.dmgWing=0;c.wl=0;c.wr=0;c.lost&=~(PART.WL|PART.WR);c.dent[0]=0;}
 if(susp){time+=wheelOff(c)?9:6;NOTE.text+=(NOTE.text?' · ':'')+'修悬挂';c.susp.fill(0);c.lost&=~WHEELS;}
 return time;
}
// Clean car (a new race, a restart).
export function mend(c){c.wl=c.wr=0;c.lost=0;c.dent.fill(0);c.susp.fill(0);c.hot=0;c.loose=false;c.dmgWing=c.dmgBody=0;}

// ---- boxes ----
const A={cs:0,cx:0,u0:1,u1:0,hl:1,hw:1},B={cs:0,cx:0,u0:1,u1:0,hl:1,hw:1},W={cs:0,cx:0,u0:1,u1:0,hl:1,hw:1};
function box(c,s,o){
 const b=body(c),u0=Math.cos(c.yaw),u1=Math.sin(c.yaw);
 o.cs=s+b.off*u0;o.cx=c.x+b.off*u1;o.u0=u0;o.u1=u1;o.hl=b.L/2;o.hw=b.W/2;return o;
}
// Average of the corners furthest along (d0, d1): one corner, or the middle of an edge.
const SA=new Float64Array(2),SB=new Float64Array(2);
function support(o,d0,d1,out){
 let best=-1e9,n=0,a=0,b=0;
 for(let i=0;i<4;i++){
  const sl=i&1?1:-1,sw=i&2?1:-1;
  const p0=o.cs+o.u0*o.hl*sl-o.u1*o.hw*sw,p1=o.cx+o.u1*o.hl*sl+o.u0*o.hw*sw,pr=p0*d0+p1*d1;
  if(pr>best+.06){best=pr;n=1;a=p0;b=p1;}else if(pr>best-.06){n++;a+=p0;b+=p1;if(pr>best)best=pr;}
 }
 out[0]=a/n;out[1]=b/n;return out;
}
// Separating-axis test of two boxes: the overlap depth along the normal N (A to B), or 0.
const N=new Float64Array(2),AX=new Float64Array(8);
function sat(a,b){
 let best=1e9;
 AX[0]=a.u0;AX[1]=a.u1;AX[2]=-a.u1;AX[3]=a.u0;AX[4]=b.u0;AX[5]=b.u1;AX[6]=-b.u1;AX[7]=b.u0;
 for(let k=0;k<8;k+=2){
  const x=AX[k],y=AX[k+1];
  const ra=a.hl*Math.abs(a.u0*x+a.u1*y)+a.hw*Math.abs(-a.u1*x+a.u0*y);
  const rb=b.hl*Math.abs(b.u0*x+b.u1*y)+b.hw*Math.abs(-b.u1*x+b.u0*y);
  const d=(b.cs-a.cs)*x+(b.cx-a.cx)*y,o=ra+rb-Math.abs(d);
  if(o<=0)return 0;
  if(o<best){best=o;N[0]=d<0?-x:x;N[1]=d<0?-y:y;}
 }
 return best;
}
// How far two cars' boxes overlap right now (0 when apart): for tests and checks.
export function overlap(len,a,b){
 const gap=((b.s-a.s)%len+len*1.5)%len-len*.5;
 if(gap>8||gap<-8)return 0;
 box(a,0,A);box(b,gap,B);return sat(A,B);
}
// Across-the-road half extent of a car's box and its centre offset (for the barrier).
export function span(c){const b=body(c),u0=Math.cos(c.yaw),u1=Math.sin(c.yaw);SP[0]=b.off*u1;SP[1]=Math.abs(u1)*b.L/2+Math.abs(u0)*b.W/2;return SP;}
const SP=new Float64Array(2);

// Velocity of a car in the track frame (along, across, yaw rate).
const VA=new Float64Array(3),VB=new Float64Array(3);
function vel(c,out){
 if(c.loose){out[0]=c.lvs;out[1]=c.lvx;out[2]=c.lw;return out;}
 const v=c.rev?-c.v:c.v;out[0]=v*Math.cos(c.yaw);out[1]=v*Math.sin(c.yaw);out[2]=c.r;return out;
}
export function loosen(c,vs,vx,w){
 c.loose=true;c.lvs=vs;c.lvx=vx;c.lw=clamp(w,-8,8);c.lt=0;c.r=c.lw;c.v=hypot(vs,vx);
}
// Hand the result of a hit back to a car: a driven car keeps going with the new speed (turned a
// little towards where it now goes) unless the hit is beyond its tyres; then it slides on its own.
function settle(c,vs,vx,w,dw){
 if(c.loose){c.lvs=vs;c.lvx=vx;c.lw=clamp(w,-8,8);c.v=hypot(vs,vx);return;}
 const u0=Math.cos(c.yaw),u1=Math.sin(c.yaw),along=vs*u0+vx*u1,lat=-vs*u1+vx*u0;
 if(Math.abs(dw)>W_LOOSE||Math.abs(lat)>SLIP){loosen(c,vs,vx,w);return;}
 // (At speed the heading follows the new velocity a little; slow, a sideways shove is only the push apart.)
 if(along>8&&!c.rev&&u0>.25){c.yaw+=clamp(Math.atan2(lat,along),-.15,.15);c.v=hypot(along,lat);}
 else{c.rev=along<0;c.v=Math.abs(along);}
 c.yaw+=clamp(dw*.12,-.15,.15);c.r+=dw*.3;
}

// One contact between cars a and b (b gap metres ahead of a along the track; both already within
// reach). Fixed cars (out of the race) do not move. room(c, side): metres between car c and the
// barrier on that side (sim.js), so a car pinned against the wall leaves the other to give way.
// Returns the relative speed into the contact (0: none, -1: touching but already separating).
export function contact(g,a,b,gap,room){
 box(a,0,A);box(b,gap,B);
 const depth=sat(A,B);if(!depth)return 0;
 const n0=N[0],n1=N[1],fa=!!a.out,fb=!!b.out;
 const ba=body(a),bb=body(b);
 const ima=fa?0:1/ba.m,imb=fb?0:1/bb.m,iia=fa?0:1/ba.I,iib=fb?0:1/bb.I;
 if(ima+imb===0)return 0;
 // Push apart, in proportion to how easily each one moves; sideways only as far as the barrier
 // allows (the other car takes the rest).
 const corr=Math.max(0,depth-.004)/(ima+imb);
 let xa=-n1*corr*ima,xb=n1*corr*imb;
 if(xa){const sg=xa>0?1:-1,r=room(a,sg);if(sg*xa>r){if(!fb)xb-=sg*(sg*xa-r);xa=sg*r;}}
 if(xb){const sg=xb>0?1:-1,r=room(b,sg);if(sg*xb>r){if(!fa)xa-=sg*(sg*xb-r);xb=sg*r;}}
 a.s-=n0*corr*ima;a.x+=xa;b.s+=n0*corr*imb;b.x+=xb;
 support(A,n0,n1,SA);support(B,-n0,-n1,SB);
 const p0=(SA[0]+SB[0])/2,p1=(SA[1]+SB[1])/2;
 const ra0=p0-A.cs,ra1=p1-A.cx,rb0=p0-B.cs,rb1=p1-B.cx;
 const va=fa&&!a.v?VA.fill(0):vel(a,VA),vb=fb&&!b.v?VB.fill(0):vel(b,VB);
 // Velocity of each car at the contact point (w × r = w·(-r_x, r_s)).
 const pa0=va[0]-va[2]*ra1,pa1=va[1]+va[2]*ra0,pb0=vb[0]-vb[2]*rb1,pb1=vb[1]+vb[2]*rb0;
 const r0=pb0-pa0,r1=pb1-pa1,vn=r0*n0+r1*n1;
 if(vn>=0)return -1;   // (touching, separating: pushed apart only)
 const cra=ra0*n1-ra1*n0,crb=rb0*n1-rb1*n0;
 const j=-(1+E_CAR)*vn/(ima+imb+cra*cra*iia+crb*crb*iib);
 const t0=-n1,t1=n0,vt=r0*t0+r1*t1;
 const cta=ra0*t1-ra1*t0,ctb=rb0*t1-rb1*t0;
 const jt=clamp(-vt/(ima+imb+cta*cta*iia+ctb*ctb*iib),-MU_CAR*j,MU_CAR*j);
 const J0=n0*j+t0*jt,J1=n1*j+t1*jt,Jm=hypot(J0,J1);
 const ta=ra0*J1-ra1*J0,tb=rb0*J1-rb1*J0;
 const sev=Jm*Math.max(ima,imb)/10;
 if(!fa){const dw=-ta*iia;settle(a,va[0]-J0*ima,va[1]-J1*ima,va[2]+dw,dw);struck(g,a,p0,p1,A,Jm*ima,va);}
 if(!fb){const dw=tb*iib;settle(b,vb[0]+J0*imb,vb[1]+J1*imb,vb[2]+dw,dw);struck(g,b,p0,p1,B,Jm*imb,vb);}
 if(sev>.03)fx(g,'hit',a===g||b===g?g:a,a.s+p0,p1,sev,(va[0]+vb[0])/2,(va[1]+vb[1])/2,0);
 return -vn;
}
// Damage to car c from a blow at (p0, p1), in its box o, of dv m/s.
function struck(g,c,p0,p1,o,dv,v){
 const r0=p0-o.cs,r1=p1-o.cx,along=r0*o.u0+r1*o.u1+body(c).off,side=-r0*o.u1+r1*o.u0;
 hurt(g,c,along,side,dv/10,v[0],v[1]);
 if(dv>9)c.stun=Math.max(c.stun,.4);
 if(dv>6)told(g,c,'heavy',dv);
}

// The barrier. lo, hi: the wall faces (x of the concrete) at the car; the car's corners, not its
// centre, stop there. The car has already been pushed back inside (sim.js wall). Answers the
// impact at the corner that struck: returns 0 when that corner is not moving into the wall, 1 when
// the hit has been fully handled here (a loose car, or one knocked loose), 2 when it was an ordinary
// impact the car model turns along the wall (sim.js), with the damage done here.
// vn: the corner's speed into the wall, in IMPACT.vn.
export const IMPACT={vn:0};
export function barrier(g,c,side){
 box(c,0,W);support(W,0,side,SA);
 const ra0=SA[0]-W.cs,ra1=SA[1]-W.cx,v=vel(c,VA);
 const vn=(v[1]+v[2]*ra0)*side;IMPACT.vn=vn;   // speed into the wall at the corner
 if(vn<=0)return 0;
 const b=body(c),im=1/b.m,ii=1/b.I,n1=-side,cr=ra0*n1;
 const j=(1+E_WALL)*vn/(im+cr*cr*ii);
 const vt=v[0]-v[2]*ra1,ct=ra1;
 const jt=clamp(-vt/(im+ct*ct*ii),-MU_WALL*j,MU_WALL*j);
 const J0=jt,J1=n1*j,dvs=J0*im,dvx=J1*im,dw=(ra0*J1-ra1*J0)*ii;
 const along=ra0*W.u0+ra1*W.u1+b.off,lat=-ra0*W.u1+ra1*W.u0,sev=Math.max(0,vn-3)/16;
 // (a scripted incident, racecontrol.js, slides the car its own way: the wall only stops it)
 if(c.inc&&!c.loose)return 2;
 if(c.loose||vn>=15||Math.abs(dw)>W_WALL){
  // Loose already, or too hard for the tyres: off it goes, spinning.
  if(c.loose){c.lvs+=dvs;c.lvx+=dvx;c.lw=clamp(c.lw+dw,-8,8);c.v=hypot(c.lvs,c.lvx);}
  else{loosen(c,v[0]+dvs,v[1]+dvx,v[2]+dw);told(g,c,'heavy',vn);}
  if(vn>2.5)hurt(g,c,along,lat,sev,v[0],v[1]);
  if(vn>4)fx(g,'hit',c,c.s+SA[0],SA[1],vn/14,v[0],v[1],0);
  return 1;
 }
 if(vn>2.5&&c.cool<=0)hurt(g,c,along,lat,sev,v[0],v[1]);
 if(vn>6)fx(g,'hit',c,c.s+SA[0],SA[1],vn/14,v[0],v[1],0);
 return 2;
}

// A loose car, one step (sim.js integrates the motion on the track): no driver input but the
// brake and a countersteer that helps while the car still moves; lifting off helps, throttle keeps
// it spinning. The tyres scrub the sideways slide hard and the rolling speed gently; the spin dies
// away. off: on grass or gravel; mu: the surface's grip. Returns true once the driver has it back.
export function slide(c,dt,off,mu,steer,thr,brk){
 c.lt+=dt;
 const ch=Math.cos(c.yaw),sh=Math.sin(c.yaw);
 let vl=c.lvs*ch+c.lvx*sh,vt=-c.lvs*sh+c.lvx*ch;
 const aL=off?7:(3.6+brk*6)*mu,aT=off?7.5:11.5*mu;
 vl-=Math.sign(vl)*Math.min(Math.abs(vl),aL*dt);
 vt-=Math.sign(vt)*Math.min(Math.abs(vt),aT*dt);
 const speed=hypot(vl,vt);
 c.lw-=Math.sign(c.lw)*Math.min(Math.abs(c.lw),(off?1.6:2.3)*(1-.45*thr)*dt);
 c.lw+=clamp(steer,-1,1)*1.4*dt*clamp(speed/25,0,1);
 c.lw=clamp(c.lw,-8,8);
 c.lvs=vl*ch-vt*sh;c.lvx=vl*sh+vt*ch;c.v=speed;c.r=c.lw;
 const back=Math.abs(c.lw)<.7&&Math.abs(vt)<2.6;
 if(back&&c.lt>.25||c.lt>7){c.loose=false;c.rev=vl<0;c.v=Math.abs(vl);c.slip=0;return true;}
 return false;
}

// A rival with a wheel torn off is out of the race: it stops where its slide ends and the marshals
// push it off the road (park); race control hears about it (yellow flag, safety car).
export function retire(g,a){
 if(a.out||!wheelOff(a)||a.loose)return false;
 a.out=true;a.done=true;a.time=Infinity;a.vcap=0;a.nopass=false;a.wreck=1e-6;a.v=0;a.rev=false;a.throttle=0;a.brake=0;
 told(g,a,'out',0);
 return true;
}
// edge: the road edge on the wreck's side (metres from the centre, signed), wall: the most it may go.
export function park(a,dt,edge,wall){
 a.wreck+=dt;if(a.wreck<2.5)return;
 const to=Math.sign(edge)*Math.min(Math.abs(edge)+3.4,Math.abs(wall));a.x+=clamp(to-a.x,-2.5*dt,2.5*dt);
}
