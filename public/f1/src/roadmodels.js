// Procedural models of the 名车车库 road cars, built to each car's published length, width,
// height, wheelbase, track and tyre sizes (garage-data.js). Shapes are our own approximations of
// each body's well-known lines; there are no badges, logos or scanned assets.
// Same vertex layout and local frame as car.js: x right, y up, -z forward, wheelbase centred on z = 0.
// Road paint uses the plain colour material (kind 7), so none of the F1 livery shading applies.
import {Geo,lin} from './mesh.js?v=4';
import {K} from './car.js?v=6';
import {wheelRadius} from './garage-data.js?v=2';

const C=(r,mt=0,cc=0)=>[K.COLOR,r,mt,cc];
const GLASS=[K.GLASS,.06,0,1],LIGHT=[K.LIGHT,.35,0,0],RUBBER=[K.RUBBER,.85,0,0],CARBON=[K.CARBON,.34,0,.8];
const CHROME=[K.METAL,.12,1,0],METAL=[K.METAL,.32,1,0];
const black=lin('#101114'),glass=lin('#0b0f15'),tyre=lin('#17181a'),lamp=lin('#eef2f6'),amber=lin('#e08a1a'),grey=lin('#3a3d42'),steel=lin('#a7adb5');

// Catmull-Rom through a table of [d, value] pairs (d in metres from the front bumper).
function curve(table){
 return d=>{
  const n=table.length;if(d<=table[0][0])return table[0][1];if(d>=table[n-1][0])return table[n-1][1];
  let i=0;while(table[i+1][0]<d)i++;
  const a=table[Math.max(0,i-1)][1],b=table[i][1],c=table[i+1][1],e=table[Math.min(n-1,i+2)][1],t=(d-table[i][0])/(table[i+1][0]-table[i][0]);
  return .5*(2*b+(-a+c)*t+(2*a-5*b+4*c-e)*t*t+(-a+3*b-3*c+e)*t*t*t);
 };
}

// Shapes per car: top line, half-width share, section squareness, underside height, cabin.
// Distances run from the front bumper (d = 0) to the tail (d = length).
const SHAPES={
 f40:{front:1.0,clear:.125,
  top:[[0,.5],[.2,.6],[.6,.7],[1.0,.8],[1.5,.85],[2.1,.9],[2.7,.93],[3.45,.99],[4.1,1.0],[4.43,.95]],
  width:[[0,.8],[.35,.93],[1.0,.99],[1.6,.96],[2.25,.93],[3.0,.99],[3.45,1],[4.2,.98],[4.43,.93]],
  e:[[0,3],[.6,4],[2,4.6],[4.43,5]],
  bot:[[0,.22],[.4,.15],[.8,.125],[4.0,.125],[4.43,.24]],
  cabin:{a:1.5,b:2.12,c:2.62,d:2.95,belt:.86,wBelt:1.36,wRoof:1.06,e:3.4}},
 quattro:{front:1.0,clear:.14,
  top:[[0,.66],[.1,.72],[.4,.78],[1.0,.82],[1.6,.86],[2.3,.89],[3.4,.92],[3.7,.95],[4.25,.96],[4.404,.9]],
  width:[[0,.93],[.25,.98],[1.0,1],[1.55,.97],[2.6,.97],[3.5,1],[4.25,.98],[4.404,.95]],
  e:[[0,6],[4.404,6]],
  bot:[[0,.26],[.3,.17],[.8,.14],[4.0,.14],[4.404,.27]],
  cabin:{a:1.62,b:2.3,c:3.2,d:3.62,belt:.88,wBelt:1.42,wRoof:1.2,e:5.5}},
 '22b':{front:.97,clear:.14,
  top:[[0,.56],[.12,.66],[.45,.75],[1.0,.8],[1.55,.86],[2.3,.89],[3.45,.93],[4.2,.95],[4.365,.88]],
  // The blistered arches are wider than the doors.
  width:[[0,.9],[.4,.96],[.97,1],[1.5,.95],[2.25,.92],[2.95,.95],[3.49,1],[4.1,.98],[4.365,.93]],
  e:[[0,4.5],[4.365,5.5]],
  bot:[[0,.22],[.35,.16],[.8,.14],[4.0,.14],[4.365,.24]],
  cabin:{a:1.55,b:2.22,c:3.05,d:3.55,belt:.88,wBelt:1.42,wRoof:1.16,e:4.6}},
 amg:{front:.95,clear:.1,
  top:[[0,.44],[.2,.58],[.6,.71],[.95,.78],[1.6,.83],[2.15,.86],[2.8,.9],[3.6,.97],[4.25,.94],[4.604,.86]],
  width:[[0,.82],[.3,.92],[.95,.98],[1.7,.94],[2.6,.9],[3.58,1],[4.25,.97],[4.604,.88]],
  e:[[0,3.4],[1.5,4],[4.604,4.4]],
  bot:[[0,.12],[.3,.1],[4.1,.1],[4.604,.2]],
  cabin:{a:2.12,b:2.66,c:3.06,d:4.3,belt:.86,wBelt:1.4,wRoof:1.08,e:3.6}},
};

export function roadGeometry(spec){
 const {length:L,width:W,height:H,wheelbase:WB,trackF,trackR}=spec.dims,S=SHAPES[spec.key];
 const rF=wheelRadius(spec.tyres.front,spec.tyres.rimF),rR=wheelRadius(spec.tyres.rear,spec.tyres.rimR);
 const wF=+spec.tyres.front.split('/')[0]/1000,wR=+spec.tyres.rear.split('/')[0]/1000;
 const z0=-(WB/2+S.front);
 return {L,W,H,WB,trackF,trackR,rF,rR,wF,wR,S,z0,zf:-WB/2,zr:WB/2};
}

// Bonnet camera for the 车头 view: centred, low, just ahead of the windscreen.
export function roadEye(spec){
 const G=roadGeometry(spec),c=G.S.cabin;
 return [0,c.belt+.16,G.z0+c.a-.12];
}
export function buildRoadCar(spec,detail=1){
 const g=new Geo(),hi=detail>0,far=detail<0,G=roadGeometry(spec),{L,W,H,z0,S}=G;
 const top=curve(S.top),half=curve(S.width),sq=curve(S.e),under=curve(S.bot);
 const paint=lin(spec.paint),trim=lin(spec.trim),wheelCol=lin(spec.wheel),PAINT=C(.26,0,1);
 const dz=d=>z0+d;
 // ---- lower body with wheel arches cut out of its underside ----
 const axles=[[S.front,G.rF],[S.front+G.WB,G.rR]],ds=new Set();
 const step=hi?.06:far?.3:.13,arc=hi?10:far?3:6;
 for(let d=0;d<L;d+=step)ds.add(+d.toFixed(4));ds.add(L);
 for(const [ad,r] of axles){
  const Ra=r+.05;
  for(const d of [...ds])if(Math.abs(d-ad)<Ra+.02)ds.delete(d);
  ds.add(+(ad-Ra-.003).toFixed(4));ds.add(+(ad+Ra+.003).toFixed(4));
  for(let k=0;k<=arc;k++)ds.add(+(ad-Math.cos(Math.PI*k/arc)*(Ra-.002)).toFixed(4));
 }
 const arch=d=>{let y=0;for(const [ad,r] of axles){const Ra=r+.05,u=d-ad;if(Math.abs(u)<Ra)y=Math.max(y,r+Math.sqrt(Ra*Ra-u*u));}return y;};
 const keys=[...ds].sort((a,b)=>a-b).map(d=>{
  const t=top(d),b=Math.min(t-.09,Math.max(under(d),arch(d)));
  return {z:dz(d),w:W*half(d),top:t,bot:b,e:sq(d)};
 });
 g.loft(keys,{seg:hi?22:far?10:14,sub:1,c:paint,m:PAINT});
 // Dark underside between the wheels.
 g.plateY([[-W*.42,dz(S.front+.3)],[W*.42,dz(S.front+.3)],[W*.42,dz(S.front+G.WB-.3)],[-W*.42,dz(S.front+G.WB-.3)]],S.clear-.005,S.clear+.01,black,C(.9));
 if(!far)for(const [ad,r] of axles){
  // Wheel wells, so the arch shows a dark cavity rather than the inside of the body.
  const tr=ad===S.front?G.trackF:G.trackR;
  for(const s of [-1,1])g.lathe([s*(tr/2-.05),r,dz(ad)],[[r+.045,-.18],[r+.045,.16]],{segs:hi?14:8,a0:-Math.PI/2,a1:Math.PI/2,closed:false,c:black,m:C(.95)});
 }

 // ---- cabin: glass house, roof panel and pillars ----
 const cb=S.cabin,belt=cb.belt;
 const ckeys=[];const n=hi?14:far?5:8;
 for(let k=0;k<=n;k++){
  const d=cb.a+(cb.d-cb.a)*k/n;let h,w;
  if(d<=cb.b){const u=(d-cb.a)/(cb.b-cb.a);h=belt+(H-belt)*Math.sqrt(u);w=cb.wBelt*.96+(cb.wRoof-cb.wBelt*.96)*u;}
  else if(d<=cb.c){h=H-(d-cb.b)/(cb.c-cb.b)*.015;w=cb.wRoof;}
  else{const u=(d-cb.c)/(cb.d-cb.c);h=H-.015-(H-.015-belt)*u**1.15;w=cb.wRoof+(cb.wBelt*.95-cb.wRoof)*u;}
  ckeys.push({z:dz(d),w:Math.max(.2,Math.min(w,W*half(d)*.94)),top:Math.max(h,top(d)+.01),bot:top(d)-.08,e:cb.e});
 }
 g.loft(ckeys,{seg:hi?18:far?8:12,sub:1,c:glass,m:GLASS});
 // Painted roof over the glass, and pillars down to the body.
 const rk=[];for(let k=0;k<=4;k++){const d=cb.b-.04+(cb.c-cb.b+.06)*k/4,i=ckeys.findIndex(q=>q.z>=dz(d)),q=ckeys[Math.max(0,i)];rk.push({z:dz(d),w:q.w*.97,top:q.top+.006,bot:q.top-.05,e:cb.e+.6});}
 g.loft(rk,{seg:hi?16:8,sub:1,c:spec.key==='amg'?black:paint,m:spec.key==='amg'?CARBON:PAINT});
 if(!far)for(const s of [-1,1]){
  const A=ckeys[0],B=ckeys.find(q=>q.z>=dz(cb.b))||ckeys.at(-1);
  g.tube([[s*A.w*.47,A.top-.01,A.z+.02],[s*B.w*.47,B.top-.01,B.z]],.03,.022,{sides:5,c:paint,m:PAINT});
  if(hi){
   // Door mirror on a short stalk.
   // (on a stalk from the door top: the body's half-width at the belt line, from its section)
   const md=cb.a+.22,mz=dz(md),t0=top(md),b0=Math.min(t0-.09,Math.max(under(md),arch(md))),ht=(t0-b0)/2,yy=Math.min(1,Math.abs(belt-.03-(t0+b0)/2)/ht);
   const mx=W*half(md)/2*Math.pow(Math.max(0,1-yy**sq(md)),1/sq(md))+.05;
   g.loft([{z:mz-.08,x:s*(mx+.04),w:.12,top:belt+.12,bot:belt+.02,e:3},{z:mz+.04,x:s*(mx+.04),w:.14,top:belt+.13,bot:belt+.01,e:3}],{seg:10,sub:1,c:paint,m:PAINT});
   g.box(s*(mx-.05),belt+.04,mz-.02,.14,.03,.05,black,C(.6));
  }
 }

 // ---- wheels: tyres from the real sizes, rims in the car's colour, turning spokes ----
 const wheel=(x,z,R,w,rim,flag,spokes)=>{
  const e=[x,R,z,flag],s=Math.sign(x),h=w/2,Rr=rim*.0254/2,segs=hi?28:far?10:16;
  const side=far?[[Rr,-h+.02],[R-.03,-h],[R,-h+.04],[R,h-.04],[R-.03,h],[Rr,h-.02]]
   :[[Rr+.004,-h+.015],[Rr+.03,-h],[R-.045,-h-.006],[R-.01,-h+.03],[R,0],[R-.01,h-.03],[R-.045,h+.006],[Rr+.03,h],[Rr+.004,h-.015]];
  g.lathe([x,R,z],side,{segs,c:tyre,m:RUBBER,e});
  const face=s*(h-.012);
  g.lathe([x,R,z],[[Rr+.006,face],[Rr-.012,s*(h-.03)],[Rr-.02,s*(h-.07)]],{segs:hi?24:far?8:12,c:wheelCol,m:C(.28,.7,.4),e});
  g.lathe([x,R,z],[[Rr-.02,s*(h-.08)],[0,s*(h-.09)]],{segs:far?8:12,c:far?wheelCol:black,m:C(.7),e});
  if(far)return;
  // Spokes (vertex sub-flag .1) give way to a motion-blurred disc (.2) as the wheel speeds up,
  // as on the F1 car (surfaceVS scales one in and the other out with the wheel speed).
  const hub=s*(h-.045),es=[x,R,z,flag+.1],eb=[x,R,z,flag+.2];
  for(let k=0;k<(hi?spokes:Math.min(spokes,5));k++){
   const a=k*2*Math.PI/spokes,ca=Math.cos(a),sa=Math.sin(a);
   g.tube([[x+hub,R+ca*.05,z+sa*.05],[x+hub,R+ca*(Rr-.025),z+sa*(Rr-.025)]],spokes>7?.016:.024,.02,{sides:4,up:[1,0,0],c:wheelCol,m:C(.28,.7,.4),e:es});
  }
  g.lathe([x,R,z],[[Rr-.022,hub],[.05,hub+s*.004]],{segs:hi?20:10,c:wheelCol.map(v=>v*.55),m:C(.4,.6,.3),e:eb});
  g.lathe([x,R,z],[[.06,s*(h-.06)],[.05,s*(h-.03)],[0,s*(h-.025)]],{segs:hi?10:6,c:spec.key==='f40'?steel:wheelCol,m:METAL,e});
 };
 const sp={f40:5,quattro:8,'22b':6,amg:10}[spec.key];
 for(const s of [-1,1]){
  wheel(s*G.trackF/2,G.zf,G.rF,G.wF,spec.tyres.rimF,2,sp);
  wheel(s*G.trackR/2,G.zr,G.rR,G.wR,spec.tyres.rimR,1,sp);
 }

 // ---- lights, grilles and the details that make each car recognisable ----
 const front=dz(0),tail=dz(L),fx=d=>W*half(d)/2;
 // Height of the body's upper surface at d, x (the loft's superellipse section), so lamps and
 // scoops sit in the panels instead of floating on or sinking into them.
 const sy=(d,x)=>{const t=top(d),b=Math.min(t-.09,Math.max(under(d),arch(d))),hw=W*half(d)/2,e=sq(d),u=Math.min(1,Math.abs(x)/hw);return (t+b)/2+(t-b)/2*Math.pow(Math.max(0,1-u**e),1/e);};
 FEATURES[spec.key](g,{hi,far,G,S,W,H,L,dz,top,fx,front,tail,paint,trim,PAINT,sy});
 return g.arrays();
}

const FEATURES={
 f40(g,{hi,far,dz,top,fx,front,tail,paint,PAINT,W,sy}){
  // Low nose: rectangular lamp units in the front panel and a wide dark intake below.
  for(const s of [-1,1])g.box(s*.58,sy(.3,.58)-.018,dz(.3),.3,.04,.22,lamp,C(.12,0,1));
  g.box(0,.3,front+.05,W*.62,.1,.08,black,C(.8));
  // Full-width rear wing on side plates that grow out of the rear fenders.
  const wz=dz(4.08),span=fx(4.08)*2*.96;
  if(!far)g.wing({x0:-span/2,x1:span/2,z:wz,y:1.085,chord:.34,aoa:-.08,th:.1,camber:-.03,steps:hi?6:3,c:paint,m:PAINT});
  else g.box(0,1.1,wz+.15,span,.04,.34,paint,PAINT);
  for(const s of [-1,1])g.plateX(s*span/2*.985,[[dz(3.75),top(3.75)-.02],[dz(4.4),top(4.4)-.02],[dz(4.42),1.124],[dz(4.05),1.124]],.05,paint,PAINT);
  // Round twin tail lamps each side, a black mesh panel and the centre exhausts.
  g.box(0,.72,tail-.02,W*.86,.24,.05,black,C(.85));
  for(const s of [-1,1])for(const x of [.58,.8])g.lathe([s*x,.77,tail+.005],[[.075,-.03],[.075,0],[0,.005]],{axis:'z',segs:hi?14:8,c:lin('#9a1010'),m:LIGHT});
  if(hi)for(const x of [-.09,0,.09])g.lathe([x,.42,tail-.03],[[.04,-.08],[.04,.03],[.03,.03]],{axis:'z',segs:10,c:steel,m:METAL});
  if(hi){
   // Slatted engine cover and the NACA ducts on doors and bonnet.
   for(let k=0;k<7;k++){const d=3.02+k*.13;g.box(0,top(d)+.004,dz(d),.9,.012,.05,black,C(.7));}
   for(const s of [-1,1]){
    g.plateX(s*(fx(2.3)+.002),[[dz(2.05),.62],[dz(2.5),.66],[dz(2.5),.72],[dz(2.05),.66]],.01,black,C(.8));
    g.plateY([[s*.18,dz(.55)],[s*.3,dz(.55)],[s*.27,dz(.95)],[s*.21,dz(.95)]],top(.75)-.01,top(.75)+.006,black,C(.8));
   }
  }
 },
 quattro(g,{hi,far,dz,front,tail,W,fx}){
  // Black bumpers front and rear, a dark grille with four separate rectangular headlamps.
  g.box(0,.36,front+.06,W*.98,.14,.16,black,C(.75));
  g.box(0,.36,tail-.06,W*.98,.14,.16,black,C(.75));
  g.box(0,.6,front+.02,W*.86,.15,.04,black,C(.7));
  for(const s of [-1,1])for(const x of [.42,.66]){g.box(s*x,.61,front-.002,.2,.11,.02,lamp,C(.1,0,1));if(hi)g.box(s*x,.555,front-.002,.2,.012,.021,steel,CHROME);}
  for(const s of [-1,1])g.box(s*.81,.5,front+.07,.07,.05,.05,amber,C(.3,0,1));
  // Full-width tail-lamp band and a small black lip spoiler on the boot.
  g.box(0,.8,tail-.012,W*.9,.11,.03,lin('#8a0b0b'),LIGHT);
  if(!far)g.box(0,.975,dz(4.27),W*.8,.035,.09,black,C(.6));
  if(hi){g.lathe([.55,.28,tail-.03],[[.035,-.06],[.035,.03],[.028,.03]],{axis:'z',segs:10,c:steel,m:METAL});
   for(const s of [-1,1])g.box(s*(fx(2.6)+.004),.42,dz(2.6),.012,.06,1.5,black,C(.7));}
 },
 '22b'(g,{hi,far,dz,top,front,tail,W,paint,PAINT,sy}){
  g.box(0,.4,front+.04,W*.6,.12,.06,black,C(.8));
  for(const s of [-1,1]){
   g.box(s*.6,sy(.16,.6)-.045,dz(.16),.34,.07,.2,lamp,C(.12,0,1));
   g.lathe([s*.62,.36,front+.03],[[.055,-.02],[.055,.01],[0,.015]],{axis:'z',segs:hi?12:6,c:lamp,m:C(.1,0,1)});
  }
  // Bonnet scoop with its dark mouth.
  g.loft([{z:dz(.62),w:.46,top:top(.62)+.02,bot:top(.62)-.04,e:4},{z:dz(.8),w:.56,top:top(.8)+.07,bot:top(.8)-.04,e:4},{z:dz(1.15),w:.5,top:top(1.15)+.03,bot:top(1.15)-.04,e:4}],{seg:hi?14:8,sub:hi?2:1,c:paint,m:PAINT});
  g.box(0,top(.8)+.035,dz(.705),.4,.05,.02,black,C(.8));
  // Tall rear wing on two stands, in body colour.
  const wz=dz(4.12),span=W*.78;
  for(const s of [-1,1])g.box(s*span*.38,top(4.12)+.08,wz+.05,.05,.16,.16,paint,PAINT);
  if(!far)g.wing({x0:-span/2,x1:span/2,z:wz-.05,y:top(4.12)+.17,chord:.3,aoa:-.1,th:.1,camber:-.04,steps:hi?5:3,c:paint,m:PAINT});
  else g.box(0,top(4.12)+.18,wz+.1,span,.04,.3,paint,PAINT);
  for(const s of [-1,1])g.box(s*.62,.8,tail-.01,.36,.12,.04,lin('#8e0c0c'),LIGHT);
  g.box(0,.32,tail-.01,W*.8,.12,.04,black,C(.75));   // (the dark lower rear bumper)
  if(hi)g.lathe([-.55,.3,tail-.03],[[.045,-.06],[.045,.03],[.036,.03]],{axis:'z',segs:10,c:steel,m:METAL});
 },
 amg(g,{hi,far,dz,top,front,tail,W,fx,sy}){
  // Carbon splitter, the tall grille with vertical bars, slim headlamps.
  g.plateY([[-W*.44,front-.02],[W*.44,front-.02],[W*.45,front+.4],[-W*.45,front+.4]],.07,.095,black,CARBON);
  g.box(0,.31,front+.08,.78,.24,.04,black,C(.75));
  if(hi)for(let k=-7;k<=7;k++)g.box(k*.05,.31,front+.055,.012,.22,.03,steel,CHROME);
  for(const s of [-1,1]){g.box(s*.6,sy(.42,.6)-.022,dz(.42),.34,.04,.3,lamp,C(.1,0,1));g.box(s*.6,.22,front+.12,.32,.1,.06,black,C(.8));}
  // Carbon bonnet centre with its outlet, and the two-tier carbon rear wing.
  g.loft([{z:dz(.45),w:.9,top:top(.45)+.012,bot:top(.45)-.03,e:4},{z:dz(1.2),w:1.05,top:top(1.2)+.012,bot:top(1.2)-.03,e:4},{z:dz(2.05),w:1.0,top:top(2.05)+.012,bot:top(2.05)-.03,e:4}],{seg:hi?14:8,sub:hi?2:1,c:black,m:CARBON});
  if(!far)g.box(0,top(.95)+.016,dz(.95),.5,.01,.3,black,C(.85));
  const wz=dz(4.3),span=W*.86;
  for(const s of [-1,1])g.plateX(s*span*.3,[[wz-.05,top(4.3)-.02],[wz+.16,top(4.3)-.02],[wz+.1,top(4.3)+.26],[wz-.1,top(4.3)+.26]],.025,black,CARBON);
  if(!far){
   g.wing({x0:-span/2,x1:span/2,z:wz-.12,y:top(4.3)+.2,chord:.32,aoa:-.06,th:.09,camber:-.04,steps:hi?6:3,c:black,m:CARBON});
   g.wing({x0:-span/2,x1:span/2,z:wz+.06,y:top(4.3)+.3,chord:.18,aoa:-.35,th:.09,camber:-.04,steps:hi?6:3,c:black,m:CARBON});
   for(const s of [-1,1])g.plateX(s*span/2,[[wz-.15,top(4.3)+.15],[wz+.24,top(4.3)+.2],[wz+.2,top(4.3)+.36],[wz-.12,top(4.3)+.28]],.012,black,CARBON);
  }else g.box(0,top(4.3)+.24,wz,span,.05,.4,black,CARBON);
  // Slim tail lamps, carbon diffuser and four exhaust tips.
  for(const s of [-1,1])g.box(s*.6,top(4.5)-.1,tail-.008,.5,.05,.04,lin('#900c0c'),LIGHT);
  g.box(0,.3,tail-.01,W*.84,.2,.04,black,C(.75));
  g.plateY([[-W*.4,tail-.45],[W*.4,tail-.45],[W*.4,tail+.02],[-W*.4,tail+.02]],.12,.16,black,CARBON);
  if(hi)for(const s of [-1,1])for(const x of [.42,.56])g.lathe([s*x,.26,tail-.03],[[.045,-.06],[.045,.03],[.036,.03]],{axis:'z',segs:10,c:grey,m:METAL});
  if(!far)for(const s of [-1,1])g.box(s*(fx(1.35)+.003),.36,dz(1.35),.012,.12,.24,black,C(.8));
 },
};
