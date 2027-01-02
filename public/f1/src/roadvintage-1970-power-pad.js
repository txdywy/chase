// Original 1970 US Power Pad 6459, Ira Gilford / Howard Rees.
// Original red Spectraflame dune buggy, transverse four cylinder zinc block,
// exposed fuel tanks, clear windshield, removable molded white camper.
import{undress,facing,range}from'./road21forms.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{STRIDE,lin}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
const key='vintage-6459-us-red',L=4.05,F=.79,R=3.05,H=2.10;
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.max(0,Math.min(1,t)),smooth=t=>unit(t)**2*(3-2*unit(t));
const ink=lin('#272925'),dark=lin('#181a19'),zinc=lin('#c1c4bc'),chrome=lin('#dadbd2'),white=lin('#ede8d5'),clear=lin('#aec2b7'),shadow=lin('#a9a598');
const shape={thin:true,eliteCompactLOD:true,eliteSixLOD:true,front:F,length:L,fairing:.06,crisp:.012,ownDoors:true,fan:8,columns:3,eye:.40,shoulder:[.04,.03],sill:.24,flare:[0,.5,.6],sidewall:[0,0],arches:[[.05,.2,0,1],[.05,.2,0,1]],body:[[0,.80,.74,.94],[.60,.95,.85,.99],[1.5,.92,.71,.94],[2.6,.93,.70,.94],[L,.88,.71,.91]],nose:[[.40,.03],[.65,.01],[.85,.02]],tail:[[.4,.04],[.6,.01],[.85,.02]],sweep:[.025,.025],cabin:{a:1.55,b:1.75,c:2.05,d:2.45,base:.60,roof:.60,door:2.12,quarter:2.28,open:{foot:[1.30,.66],top:[1.65,.59,1.34],bare:true,bow:0},solo:true},seat:2.11,trimming:['#272925','#181a19',true],cuts:[[0,.5,1],[0,1]],hem:(d,o)=>Math.max(.24,o),floor:()=>.24};
const W={count:5,width:.039,lip:.026,twist:0,dish:.028,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d7d9d0',tone:'#c6c8bf',caliper:'#31332d'};
function features(kit){const{C,METAL,grid,pair}=kit,{shop}=clubTools(kit),mat=C(.53,.03,.23),glz=[K.GLASS,.08,.30,.75],plastic=C(.42,.02,.43);
 return{[key]:ctx=>{const{g,G,dz,hero,close,hi,paint,PAINT}=ctx,{box,rod,drum}=shop(ctx),face=facing(g,grid),pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,z=(x,y,d)=>[x,y,dz(d)];
 undress(g);
 // Cap-style redlines on four large original wheels.
 for(const[d,r,x,w,id]of[[F,G.rF,G.trackF/2,G.wF,2],[R,G.rR,G.trackR/2,G.wR,1]])pair(g,()=>g.lathe([x,r,dz(d)],(hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]]).map(([q,o])=>[q,w/2+o]),{segs:pick(44,24,14,10),c:[.72,.016,.020],m:kit.enamel,e:[x,r,dz(d),id+.1]}));
 // Narrow center tub with a wide front engine deck and open cargo bed.
 const rr=G.rR+.04,rf=G.rF+.04,arch=(d,c,r,h)=>Math.abs(d-c)<r?h+Math.sqrt(Math.max(0,r*r-(d-c)**2)):.30;
 const outer=d=>.87+.094*Math.exp(-(((d-F)/.51)**2))+.087*Math.exp(-(((d-R)/.52)**2)),deck=d=>.71+.17*Math.exp(-(((d-F)/.68)**2))+.15*Math.exp(-(((d-R)/.64)**2));
 const min=d=>Math.max(.32+.16*(1-smooth(d/.42)),arch(d,F,rf,G.rF),arch(d,R,rr,G.rR)),ds=[.03,.15,.29,...range(pick(28,18,10,5),u=>F-rf+2*rf*u),1.28,1.50,1.75,2.00,2.30,2.54,...range(pick(28,18,10,5),u=>R-rr+2*rr*u),3.82,L-.02].sort((a,b)=>a-b);
 // Original central engine nose projects ahead of the separately swept
 // front fender corners. Make all surfaces share the same corner stations.
 const shift=(d,x)=>.20*Math.pow(Math.abs(x)/outer(d),2)*(1-smooth((d-.03)/.46));
 const body=(x,y,d)=>z(x,y,d+shift(d,x));
 for(const s of[-1,1]){
  // Rounded original flared fenders over the two cap wheels, hollow
  // above each tire rather than a wheel cut into a flat cuboid.
  face(ds.map(d=>range(pick(8,6,4,2),u=>body(s*(outer(d)-.04*(1-u)**2),mix(min(d),deck(d),u),d))),paint,PAINT,[s,0,0]);
  face(ds.map(d=>range(pick(12,8,5,3),u=>body(s*mix(.54,outer(d),u),deck(d)+.060*Math.sin(u*Math.PI)-.035*(1-u),d))),paint,PAINT,[s*.15,1,0]);
  face(ds.map(d=>[body(s*(outer(d)-.04),min(d),d),body(s*(outer(d)-.11),min(d)-.015,d)]),paint,PAINT,[0,-1,0]);
  // Actual plated side-mounted fuel tanks, ribbed center and ends.
  g.loft([[1.29,.24,.33,.59],[1.34,.31,.31,.63],[2.32,.31,.31,.63],[2.40,.24,.33,.59]].map(([d,w,b,t])=>({x:s*.73,z:dz(d),w,bot:b,top:t,e:3.5})),{seg:pick(22,14,8,5),sub:1,c:zinc,m:METAL});
  if(hi)for(const d of[1.40,2.23])box(s*.73,.484,d,.325,.318,.075,chrome,METAL);
  // Short exposed black open cockpit frame below the camper.
  face(range(pick(24,16,9,5),u=>{const d=mix(1.33,2.49,u);return[z(s*.55,.45,d),z(s*.55,.73,d)];}),ink,mat,[s,0,0]);
 }
 // Open zinc underpan and molded rear bumper/hitch.
 g.loft([[.17,.55,.253,.350],[.27,.67,.250,.350],[.47,.96,.248,.350],[.74,1.24,.246,.350],[3.69,1.24,.246,.350],[3.91,1.15,.250,.350]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:5.7})),{seg:pick(20,14,8,5),sub:1,c:zinc,m:METAL});
 for(const[d,r]of[[F,G.rF],[R,G.rR]])rod([[-.73,r,d],[.73,r,d]],.033,zinc,METAL,pick(10,8,5,4));
 // Tapered front plate is a continuous casting around the real open
 // engine recess. The short central zinc projection is not a full-width bumper.
 face(range(pick(26,18,10,5),u=>{const a=mix(-1,1,u);return range(pick(8,6,4,2),h=>body(a*(outer(.03)-.04*(1-h)**2),mix(min(.03),deck(.03),h),.03));}),paint,PAINT,[0,0,-1]);
 face(range(pick(22,14,8,5),u=>{const x=mix(-.59,.59,u);return[body(x,.38,.035),body(x,.49,.035)];}),paint,PAINT,[0,0,-1]);
 g.loft([[.015,.48,.33,.47],[.046,.62,.32,.49],[.156,.64,.33,.49],[.19,.58,.35,.48]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:pick(20,14,8,5),sub:1,c:zinc,m:METAL});
 face(range(pick(22,14,8,5),u=>{const x=mix(-.82,.82,u);return[z(x,.42,L-.025),z(x,.66,L-.015),z(x,.715,L-.04)];}),paint,PAINT,[0,0,1]);
 box(0,.433,L-.105,1.40,.102,.15,zinc,METAL);box(0,.48,L+.012,.20,.142,.079,zinc,METAL);
 // Recessed transverse inline-four: original rectangular ribbed zinc
 // head, four little frontal ports and two separate round caps on the aft end.
 // Continuous raised painted rim frames the pocket instead of a generic blower.
 const well={a:.25,b:1.16,w:.57},wellY=.79;
 // The engine recess is surrounded by the original cast painted nose
 // and short cowl, not a detached floating outline.
 face(range(pick(14,10,6,4),u=>{const d=mix(.03,well.a,u);return range(pick(20,14,8,5),v=>{const x=mix(-.54,.54,v),y=mix(deck(.03),Math.max(wellY,deck(well.a)-.025),u)+.010*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);return body(x,y,d);});}),paint,PAINT,[0,1,0]);
 face(range(pick(10,6,4,3),u=>{const d=mix(well.b,1.23,u);return range(pick(18,12,7,4),v=>body(mix(-.54,.54,v),mix(Math.max(wellY,deck(well.b)-.025),.744,u),d));}),paint,PAINT,[0,1,0]);
 for(const sx of[-1,1])face(range(pick(22,14,8,5),u=>{const d=mix(well.a,well.b,u);return[body(sx*.54,deck(d)-.035,d),body(sx*well.w,Math.max(wellY,deck(d)-.02),d),body(sx*.61,deck(d)-.005,d)];}),paint,PAINT,[sx,1,0]);
 for(const d of[well.a,well.b])face(range(pick(20,12,8,5),u=>{const x=mix(-well.w,well.w,u);return[body(x,.72,d),body(x,Math.max(.79,deck(d)-.025),d)];}),paint,PAINT,[0,0,d===well.a?-1:1]);
 box(0,.64,.72,1.10,.27,.84,ink,mat);
 g.loft([[.34,.72,.69,.86],[.41,.96,.68,.91],[.91,.96,.68,.91],[1.01,.80,.69,.87]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:4.6})),{seg:pick(22,14,8,5),sub:1,c:zinc,m:METAL});
 box(0,.927,.595,.87,.105,.46,zinc,METAL);
 for(let k=0;k<6;k++)box(0,.987,.405+k*.071,.81,.024,.034,chrome,METAL);
 for(const x of[-.215,.215])drum([x,.935,.92],'y',[[.087,-.012],[.091,.021],[.073,.049],[.071,.066],[.020,.073],[.001,.071]],zinc,METAL,pick(22,14,8,5));
 for(let j=0;j<4;j++){const x=-.315+j*.21;drum([x,.827,.346],'z',[[.046,-.038],[.054,-.032],[.054,.018],[.041,.026],[.001,.028]],zinc,METAL,pick(18,12,7,5));rod([[x,.82,.97],[x,.73,1.07],[x,.57,1.14]],.027,zinc,METAL,pick(10,7,5,4));}
 // Rectangular open cargo pan with guide slot at the leading edge and
 // the little metal hitch at the back retaining the removable camper.
 box(0,.61,3.16,1.13,.064,1.61,paint,PAINT);
 for(const s of[-1,1]){box(s*.555,.72,3.17,.083,.24,1.61,paint,PAINT);if(hi)for(let j=0;j<8;j++)box(s*.42,.655,2.56+j*.16,.08,.028,.10,paint,PAINT);}
 box(0,.73,2.445,1.10,.20,.08,paint,PAINT);box(0,.62,2.465,.29,.038,.115,dark,mat);
 // Raked clear windshield and original two dark bucket seats.
 const wind=(u,v)=>z(mix(-.58,.58,v)*(1-.08*u),mix(.74,1.32,u)-.02*(2*v-1)**2,mix(1.23,1.66,u)+.03*(2*v-1)**2);
 face(range(pick(18,12,7,4),u=>range(pick(24,16,9,5),v=>wind(u,v))),clear,glz,[0,0,-1]);
 for(const v of[0,1])g.tube(range(pick(15,9,5,3),u=>wind(u,v)),.018,.018,{sides:hi?8:4,c:ink,m:mat});
 box(0,.46,1.95,1.08,.06,1.23,dark,mat);
 for(const x of[-.28,.28]){g.loft([[1.63,.29,.465,.60],[1.79,.43,.465,.65],[2.04,.41,.465,.61],[2.14,.33,.48,.64]].map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e:4})),{seg:pick(18,12,8,5),sub:1,c:ink,m:mat});g.loft([[2.02,.38,.57,.86],[2.13,.39,.57,.91],[2.22,.32,.60,.87]].map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e:4})),{seg:pick(18,12,8,5),sub:1,c:ink,m:mat});}
 if(hi){const x=-.29,y=.93,d=1.60,m=g.n;g.tube(range(pick(26,18,12,6),u=>z(x+.111*Math.cos(u*2*Math.PI),y+.084*Math.sin(u*2*Math.PI),d-.052*Math.sin(u*2*Math.PI))),.012,.012,{sides:hi?6:4,c:ink,m:mat});for(let j=m;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}rod([[x,.67,1.44],[x,y,d]],.021,ink,mat,8);}
 // Original white injection-molded removable camper: the true sloped
 // over-cab nose, separate recessed angular windows, thick lower snap lip,
 // and rear skirt behind (not through) the cap-redline rear wheel.
 const start=g.n,A=1.48,B=3.99,top=2.10;
 const profile=[[A,1.285],[A+.10,1.49],[A+.24,1.72],[A+.42,1.94],[A+.67,2.068],[2.39,2.10],[B-.10,2.10],[B,2.066]];
 const roofY=d=>{let j=0;while(j<profile.length-2&&profile[j+1][0]<d)j++;const [a,b]=[profile[j],profile[j+1]];return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));};
 const edgeY=d=>roofY(d)-.025,hem=d=>mix(Math.max(deck(d)+.055,mix(1.22,.93,smooth((d-2.23)/.36))),.76,smooth((d-3.52)/.27));
 const xAt=(d,y)=>mix(.922,.844,unit((y-1.24)/.84))-.115*(1-smooth((d-A)/.22));
 const at=(d,y,s,l=0)=>z(s*(xAt(d,y)-l),y,d);
 const roof=(d,t,l=0)=>z(xAt(d,edgeY(d))*t,roofY(d)-.025*Math.abs(t)**3-l,d);
 // The rectangular skylight is a real hole in the rising front roof,
 // with a distinct recessed transparent insert and inward white reveals.
 const sk0=2.00,sk1=2.20,skW=.68,sk=(d,x,l=0)=>roof(d,x,l);
 const dRows=(a,b,n)=>range(n,u=>mix(a,b,u));
 const roofPatch=(a,b,t0,t1)=>face(dRows(a,b,pick(22,14,8,5)).map(d=>dRows(t0,t1,pick(18,12,8,5)).map(t=>roof(d,t))),white,plastic,[0,1,0]);
 roofPatch(A,sk0,-1,1);roofPatch(sk1,B,-1,1);roofPatch(sk0,sk1,-1,-skW);roofPatch(sk0,sk1,skW,1);
 face(dRows(sk0,sk1,pick(12,8,4,3)).map(d=>dRows(-skW,skW,pick(20,12,7,4)).map(t=>sk(d,t,.018))),clear,glz,[0,1,0]);
 for(const t of[-skW,skW])face(dRows(sk0,sk1,pick(10,6,4,3)).map(d=>[sk(d,t),sk(d,t,.027)]),white,plastic,[t>0?-1:1,0,0]);
 for(const d of[sk0,sk1])face(dRows(-skW,skW,pick(14,8,5,3)).map(t=>[sk(d,t),sk(d,t,.027)]),white,plastic,[0,0,d===sk0?1:-1]);
 const wy0=1.43,wy1=1.89,wl=y=>mix(2.09,2.32,unit((y-wy0)/(wy1-wy0))),wr=y=>mix(3.67,3.62,unit((y-wy0)/(wy1-wy0)));
 const inverse=y=>{let a=A,b=2.39;for(let j=0;j<25;j++){const d=(a+b)*.5;if(edgeY(d)<y)a=d;else b=d;}return (a+b)*.5;};
 for(const sign of[-1,1]){
  const side=(d,y,l=0)=>at(d,y,sign,l),rows=dRows(A,B,pick(42,25,15,8)),ys=dRows(wy0,wy1,pick(18,12,7,4));
  face(rows.map(d=>[side(d,hem(d)),side(d,Math.max(hem(d),Math.min(wy0,edgeY(d))))]),white,plastic,[sign,0,0]);
  // Front window boundary angled like the original molded aperture;
  // the surrounding white walls are independently stitched to the roof.
  face(ys.map(y=>dRows(inverse(y),wl(y),pick(18,12,7,4)).map(d=>side(d,y))),white,plastic,[sign,0,0]);
  face(ys.map(y=>dRows(wr(y),B,pick(14,8,5,3)).map(d=>side(d,y))),white,plastic,[sign,0,0]);
  face(rows.map(d=>[side(d,Math.min(wy1,edgeY(d))),side(d,edgeY(d))]),white,plastic,[sign,0,0]);
  face(ys.map(y=>dRows(wl(y)-.005,wr(y)+.005,pick(24,16,9,5)).map(d=>side(d,y,.027))),clear,glz,[sign,0,0]);
  for(const fn of[wl,wr])face(ys.map(y=>[side(fn(y),y),side(fn(y),y,.032)]),white,plastic,[0,0,fn===wl?1:-1]);
  for(const y of[wy0,wy1])face(dRows(wl(y),wr(y),pick(20,12,7,4)).map(d=>[side(d,y),side(d,y,.032)]),white,plastic,[0,y===wy0?1:-1,0]);
  // The real stepped window bottom and molded raised horizontal lip.
  const notch=d=>wy0+.055*smooth((d-3.20)/.065);
  face(dRows(3.16,wr(wy0),pick(12,8,5,3)).map(d=>[side(d,wy0),side(d,notch(d))]),white,plastic,[sign,0,0]);
  face(rows.map(d=>[side(d,hem(d)),side(d,hem(d)+.025,-.024),side(d,hem(d)+.07,-.024),side(d,hem(d)+.09)]),white,plastic,[sign,0,0]);
  face(rows.map(d=>[side(d,hem(d)),side(d,hem(d),.065)]),white,plastic,[0,-1,0]);
  // Rear entry skirt is behind the rear wheel. Original guide rails.
  box(sign*.56,.735,3.17,.12,.13,1.56,white,plastic);
 }
 // Rounded, continuous nose face shares the same roof and side edges.
 face(dRows(-1,1,pick(24,16,9,5)).map(t=>[z(xAt(A,hem(A))*t,hem(A),A),roof(A,t)]),white,plastic,[0,0,-1]);
 const rear=(t,y,l=0)=>z(xAt(B,y)*t,y,B-l),rh0=1.47,rh1=1.91,rw=.81;
 face(dRows(-1,1,pick(24,16,9,5)).map(t=>[rear(t,hem(B)),rear(t,rh0)]),white,plastic,[0,0,1]);
 face(dRows(-1,1,pick(24,16,9,5)).map(t=>[rear(t,rh1),roof(B,t)]),white,plastic,[0,0,1]);
 for(const sign of[-1,1])face(dRows(0,1,pick(10,6,4,3)).map(u=>[rear(sign*mix(rw,1,u),rh0),rear(sign*mix(rw,1,u),rh1)]),white,plastic,[0,0,1]);
 face(dRows(-rw,rw,pick(24,16,9,5)).map(t=>[rear(t,rh0,.027),rear(t,rh1,.027)]),clear,glz,[0,0,1]);
 for(const t of[-rw,rw])face(dRows(rh0,rh1,pick(12,8,5,3)).map(y=>[rear(t,y),rear(t,y,.031)]),white,plastic,[t>0?-1:1,0,0]);
 for(const y of[rh0,rh1])face(dRows(-rw,rw,pick(20,12,7,4)).map(t=>[rear(t,y),rear(t,y,.031)]),white,plastic,[0,y===rh0?1:-1,0]);
 face(dRows(-1,1,pick(20,12,8,5)).map(t=>[rear(t,1.32),rear(t,1.345,-.023),rear(t,1.39,-.023),rear(t,1.414)]),white,plastic,[0,0,1]);
 box(0,.73,2.46,.24,.15,.16,white,plastic);box(0,.73,3.91,.24,.18,.13,white,plastic);
 if(hero)for(let j=start;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=1.10;g.v[k+15]=dz(3.88);g.v[k+16]=44.5;}
 }};
}
export const pack={shapes:{[key]:shape},wheels:{[key]:W},features,openers:()=>({[key]:()=>{}})};
