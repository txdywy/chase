// Display accessories for original 1970 Hot Wheels Sky Show toy track set.
// A non-functional molded plastic track ramp and toy glider. Deora uses
// the permanent riveted HK ramp; Fleetside has the different removable
// US ramp, two physical slots and tabs. No simulated launching/flight.
import{lin,STRIDE}from'./mesh.js?v=5';
import{facing}from'./road21forms.js?v=1';
const orange=lin('#ef5822'),orangeDark=lin('#bd3916'),orangeLight=lin('#f76f34'),pin=lin('#c1c1ad'),blue=lin('#2f9fc9'),blueDark=lin('#2483b1'),ball=lin('#d5c9a3');
const mix=(a,b,t)=>a+(b-a)*t;
export function skyShowRamp(t,deora){
 const{g,G,ctx,dz,hero,hi,close,pick,range,grid,box,rod,drum,C}=t,M=t.kit.METAL,mat=C(.45,.025,.32),face=facing(g,grid),z=(x,y,d)=>[x,y,dz(d)];
 const end=deora?4.43:4.72,front=deora?-1.63:-1.47,low=deora?1.02:1.03,high=deora?2.99:2.47,W=deora?.59:.67,base0=deora?1.86:2.79,base1=end-.05;
 const y=d=>mix(high,low,(d-front)/(end-front)),at=(x,d,h=0)=>z(x,y(d)+h,d);
 // Actual low attachment deck inside the truck's cargo well. Deora's
 // rivets are metal and remain permanently in this shell; Fleetside's
 // separate plastic latch plate is modelled above two open slots.
 if(deora){
  box(0,.946,(base0+base1)/2,1.51,.085,base1-base0,orange,mat);
  for(const d of[2.48,4.14])drum([0,1.009,d],'y',[[.069,-.009],[.081,.006],[.068,.026],[.026,.030],[.024,.004]],pin,M,pick(20,14,9,5));
 }else{
  // Actual shallow red painted tray and two slots. Their walls are
  // molded in the cargo surface, not two black decals on solid paint.
  const bedY=.782,A=base0+.08,B=base1-.02,slots=[[3.03,3.18],[4.23,4.39]],section=(a,b,x0,x1)=>{if(b<=a)return;face(range(pick(16,10,6,3),u=>[z(x0,bedY,mix(a,b,u)),z(x1,bedY,mix(a,b,u))]),t.paint,t.PAINT,[0,1,0]);};
  section(A,slots[0][0],-.77,.77);section(slots[0][1],slots[1][0],-.77,.77);section(slots[1][1],B,-.77,.77);
  for(const[a,b]of slots){section(a,b,-.77,-.16);section(a,b,.16,.77);for(const x of[-.16,.16])face([z(x,.724,a),z(x,.724,b)].map(p=>[p,[p[0],bedY,p[2]]]),orangeDark,mat,[Math.sign(x),0,0]);}
  for(const s of[-1,1])box(s*.775,.858,(A+B)/2,.052,.16,B-A,t.paint,t.PAINT);
  box(0,.849,A,1.56,.16,.05,t.paint,t.PAINT);box(0,.849,B,1.56,.16,.05,t.paint,t.PAINT);
 }
 const begin=g.n;
 if(!deora){
  // This plate and the two inserted tabs detach with the entire ramp.
  box(0,.955,(base0+base1)/2,1.54,.088,base1-base0,orange,mat);
  for(const d of[3.10,4.31])box(0,.832,d,.28,.185,.122,orange,mat);
 }
 // Continuous open channel: the molded floor is thin and both flanged
 // rails rise along its edges. Original rounded nose lip and backside.
 face(range(pick(38,24,14,6),u=>{const d=mix(front,end,u);return[at(-W,d),at(W,d)];}),orange,mat,[0,1,0]);
 face(range(pick(38,24,14,6),u=>{const d=mix(front,end,u);return[at(-W,d,-.055),at(W,d,-.055)];}),orangeDark,mat,[0,-1,0]);
 for(const s of[-1,1]){
  face(range(pick(38,24,14,6),u=>{const d=mix(front,end,u);return[at(s*W,d,-.055),at(s*W,d,.10),at(s*(W-.035),d,.145),at(s*(W-.07),d,.11),at(s*(W-.07),d,0)];}),orangeLight,mat,[s,0,0]);
  // The characteristic side-hanging molded support with wide rounded
  // foot terminates outside the body side, exactly as shown in the set.
  const d=deora?2.49:3.26,yy=y(d);
  // The original molded attachment has a broad flanged head and a
  // narrow tongue with a rounded foot, not a solid polygonal upright.
  const x=s*(deora?.887:.952),rows=[
   [.61,-.018,.036],[.63,-.068,.082],[.67,-.104,.120],[.74,-.113,.142],
   [.86,-.085,.148],[yy-.23,-.074,.163],[yy-.15,-.20,.217],
   [yy-.09,-.25,.245],[yy-.035,-.25,.245],[yy+.02,-.195,.200]
  ];
  const supportAt=(r,u,q)=>{
   const dd=d+mix(r[1],r[2],u),v=Math.max(0,Math.min(1,(r[0]-(yy-.25))/.27)),blend=v*v*(3-2*v);
   const outside=Math.min(deora?.930:.982,Math.max(Math.abs(x)+.035,Math.abs(t.side(dd,Math.min(r[0],.84),.055)[0])));
   return z(s*mix(outside,W+.012,blend)+q*.038,r[0],dd);
  };
  for(const q of[-1,1])face(rows.map(r=>range(pick(10,7,4,3),u=>supportAt(r,u,q))),orange,mat,[q,0,0]);
  for(const u of[0,1])face(rows.map(r=>[supportAt(r,u,-1),supportAt(r,u,1)]),orange,mat,[0,0,u?1:-1]);
  for(const r of[rows[0],rows.at(-1)])face(range(pick(10,7,4,3),u=>[supportAt(r,u,-1),supportAt(r,u,1)]),orangeDark,mat,[0,r===rows[0]?-1:1,0]);
  // Broad triangular molded brace under the aft half of the ramp.
  const a=deora?2.16:2.95,b=end-.10,x0=s*.48;
  face(range(pick(20,14,8,4),u=>{const d=mix(a,b,u);return[z(x0,.988,d),z(x0,y(d)-.06,d)];}),orange,mat,[s,0,0]);
  face(range(pick(20,14,8,4),u=>{const d=mix(a,b,u);return[z(x0,.988,d),z(x0-s*.085,.988,d)];}),orangeDark,mat,[0,-1,0]);
 }
 for(const d of[front,end])face(range(pick(22,16,9,5),u=>{const x=mix(-W,W,u);return[at(x,d,-.055),at(x,d,.018)];}),orange,mat,[0,0,Math.sign(d)]);
 // Distinct small original tab mouldings and recessed notch.
 if(hi)for(const s of[-1,1])for(const d of[front+.19,end-.18])box(s*(W-.025),y(d)+.10,d,.13,.102,.19,orangeLight,mat);
 if(!deora&&hero)for(let j=begin;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=1.03;g.v[k+15]=dz(end);g.v[k+16]=45.5;}
 // The original Canadian Deora set has a blue foam/plastic play glider,
 // sitting loosely at the low end of the ramp. It is showroom display
 // decoration only, with no flight simulation.
 if(deora&&hi){const A=1.65,B=5.65,cy=d=>y(Math.min(d,end))+.10+(d>end?(d-end)*.09:0),nose=cy(A)+.03;
  g.loft([[A,.17,nose-.12,nose+.14],[A+.22,.28,cy(A+.22)-.09,cy(A+.22)+.18],[3.0,.34,cy(3)-.065,cy(3)+.155],[4.86,.16,cy(4.86)-.03,cy(4.86)+.10],[B,.04,cy(B),cy(B)+.05]].map(([d,w,b,h])=>({x:0,z:dz(d),w,bot:b,top:h,e:3})),{seg:pick(20,14,8,5),sub:1,c:blue,m:mat});
  // Rounded soft original nose tip.
  g.loft([[A-.14,.10,nose-.07,nose+.09],[A-.085,.27,nose-.12,nose+.16],[A+.045,.34,nose-.15,nose+.20],[A+.11,.25,nose-.11,nose+.15]].map(([d,w,b,h])=>({x:0,z:dz(d),w,bot:b,top:h,e:2.2})),{seg:pick(18,12,8,5),sub:2,c:ball,m:mat});
  for(const s of[-1,1]){const pts=[[.13,2.4],[1.32,4.82],[1.34,5.08],[.16,4.43],[.13,2.4]],center=[.35,4.0];
   for(const q of[-1,1])face(range(pick(14,9,5,3),u=>pts.map(([x,d])=>{const v=mix(center[1],d,u),a=s*mix(center[0],x,u);return z(a,cy(v)+.12+q*.024+.028*a*a,v);})),q>0?blue:blueDark,mat,[0,q,0]);
   face(pts.map(([x,d])=>[z(s*x,cy(d)+.12-.024+.028*x*x,d),z(s*x,cy(d)+.12+.024+.028*x*x,d)]),blue,mat,[s,0,0]);
   const tail=[[.09,4.48],[.58,5.27],[.59,5.60],[.09,5.44],[.09,4.48]],ct=[.25,5.22];
   for(const q of[-1,1])face(range(pick(10,7,4,3),u=>tail.map(([x,d])=>{const v=mix(ct[1],d,u);return z(s*mix(ct[0],x,u),cy(v)+.055+q*.024,v);})),q>0?blue:blueDark,mat,[0,q,0]);
   face(tail.map(([x,d])=>[z(s*x,cy(d)+.031,d),z(s*x,cy(d)+.079,d)]),blue,mat,[s,0,0]);
  }
  const fin=[[4.30,cy(4.30)],[4.99,cy(4.99)+.74],[5.19,cy(5.19)+.64],[5.53,cy(5.53)+.05],[4.30,cy(4.30)]],c=[4.96,cy(4.96)+.27];
  for(const s of[-1,1])face(range(pick(10,7,4,3),u=>fin.map(([d,y])=>z(s*.022,mix(c[1],y,u),mix(c[0],d,u)))),blue,mat,[s,0,0]);
 }
}
