// Twenty-three pick-ups and vans of the 100% series on the hand-drawn bodies that the garage has for the same vehicles or their nearest relations:
// the car-based pick-ups of 1959 and 1970, the half-tons of 1958 and 1956, the panel van of 1956. From photographs of the castings; no scans,
// no third-party meshes, no marks.
import {pack as wagon59} from './road25f.js?v=1';
import {apache} from './road02.js?v=1';
import {camino70,BED as BEDC} from './roadelcamino.js?v=1';
import {pack as step56} from './road14j.js?v=1';
import {pack as panel56} from './road03b.js?v=1';
import {lin} from './mesh.js?v=5';
import {coupeBay} from './road13.js?v=4';
import {alike,recoat,slotted} from './road100-fine.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {mix,smooth,unit,seats,redLine,five,eight,iron,onLid} from './road100-trim.js?v=1';

const dark=seats('#1c1d1f','#2b2c2f'),pale=seats('#e9e6dd','#d6d2c8'),red=seats('#8f1f26','#6d161c'),SATIN=[.42,.1,.35];
const all=(...f)=>(...a)=>{for(const g of f)g(...a);},any=(...f)=>(...a)=>f.some(g=>g(...a));
const within=(x0,x1,y0,y1,d0,d1)=>p=>p.every(([x,y,d])=>x>=x0&&x<=x1&&y>=y0&&y<=y1&&d>=d0&&d<=d1);
const bright=(p,c,kit)=>c[3]===kit.CHROME[0]&&alike(c.slice(0,3),kit.steel);

const FEW=[[0,.03,.08,.15,.24,.35,.48,.62,.76,.88,1],[0,.08,.18,.32,.50,.68,.85,1]];
// An open bed: ribs along its floor, a round box over each wheel. ink: its colour, or the car's own; wood: a floor of pale boards.
const bed=([b0,b1,bw,low],{ink,wood,R=.400,k=.42,inner=.600}={})=>(ctx,{range,grid,C})=>{
 const {g,G,S,paint,PAINT,bonnet,dz,twin,hero,close,hi,far}=ctx,Z=S.front+G.WB,bf=far?Math.max(low,G.rR+.3935):low,c=ink?lin(ink):paint,mat=ink?C(.30,.05,.70):PAINT,wall=[c,mat],floor=wood?[lin(wood),C(...SATIN)]:wall;
 const edge=d=>bonnet(d,bw)[2]-dz(0),d0=edge(b0)+.004,d1=edge(b1)-.004,rim=d=>bonnet(d,bw)[1]-.001;
 twin(()=>{
  const m=far||!hi?1:close?(hero?9:7):5;
  if(m<2)grid(g,[d0,Z,d1].map(d=>[[0,bf,dz(d)],[bw-.004,bf,dz(d)]]),...floor);
  else{const xs=[];for(let j=0;j<m;j++){const a=j/m*(bw-.004),w=(bw-.004)/m;xs.push([a,j%2?.014:0],[a+w*.72,j%2?.014:0]);}xs.push([bw-.004,0]);grid(g,[d0,Z,d1].map(d=>xs.map(([x,h])=>[x,bf+h,dz(d)])),...floor);}
  grid(g,range(far?1:hi?8:2,t=>{const d=mix(d0,d1,t);return [[bw-.018,bf,dz(d)],[bw-.014,rim(d)-.030,dz(d)],[bw+.004,rim(d),dz(d)]];}),...wall);
  grid(g,[0,bw].map(x=>[[x,bf,dz(d0)],[x,rim(b0),dz(d0)]]),...wall);
  if(far)return;
  const N=hero?18:close?11:8,arch=(r,x)=>range(N,t=>{const a=Math.PI*t;return [x,bf+.002+Math.sin(a)**.6*r*k,dz(Z-Math.cos(a)*r)];}),rows=[arch(R,bw),arch(R,inner),arch(R-.012,inner-.022),arch(R-.040,inner-.030)];
  grid(g,rows,...wall,true);grid(g,[rows[3],rows[3].map(([x,,z])=>[x-.002,bf+.002,z])],...wall);
 });
 grid(g,range(3,u=>[bf-.02,rim(b1)].map(y=>[mix(-bw,bw,u),y,dz(d1)])),...wall);
};

// ---- 1959: the estate cut down to a short cab under a flat roof that overhangs its curved back glass, an open bed between the fins ----
const BED59=[3.180,4.540,.700,.560],LID59=1.146,EDGE59=d=>mix(.640,.700,unit((d-.05)/1.08));
const shape59={cuts:FEW,well:.650,
 tail:[[.330,.026],[.420,.022],[.520,.012],[.610,.004],[.690,.004],[.735,.030],[.780,.044],[.815,.022],[.835,0]],nose:[[.235,.050],[.300,.040],[.380,.036],[.400,.030],[.570,.030],[.600,.012],[.650,.002],[.690,0],[.730,.012],[.780,.030]],
 sill:.200,arches:[[.392,-.020,0,1],[.392,-.030,0,1]],hem:(d,open)=>Math.max(open,d<.40?mix(.250,.205,d/.4):d>3.9?mix(.215,.330,smooth((d-3.95)/.70)):.200),floor:d=>d>4.2?.330:.200,
 roof:[[1.270,.985],[1.340,1.080],[1.420,1.180],[1.500,1.262],[1.580,1.314],[1.680,1.338],[1.900,1.350],[2.40,1.354],[2.62,1.352],[2.74,1.338],[2.80,1.290],[2.90,1.150],[3.02,.985]],pull:.040,
 cabin:{a:1.170,b:1.590,c:2.740,d:3.060,base:.800,roof:.712,door:2.640,quarter:2.690,wrapBack:2.735,drop:.045,crown:.050,round:.075,blend:.16,margin:[.935,.930],wrap:1.740,trim:.012,header:.044,pillarless:true,frit:.935,pull:[.290,.150,-.030,-.050]},
 lid:{open:BED59[3]-.006,start:BED59[0],end:BED59[1],half:()=>BED59[2],c:'#000000',m:[.8,0,0]},seat:2.24,
};
const tail59=any((p,c,kit)=>p.every(([x,y,d])=>d>2.74&&y>.885&&d<4.735)&&!(p.every(([x])=>x>.90)),p=>p.every(([x,y,d])=>x>.60&&y>.88&&d>2.62&&d<4.75),
 // (the slanted edge of its screen: this one turns the corner)
 (p,c)=>alike(c.slice(0,3),[.60,.61,.62])&&p.every(([x,y,d])=>x>.60&&y>.89&&d<1.90)&&p.some(([,y])=>y<1.29),
 // (its low bumpers, the maker's name on its flank)
 (p,c)=>alike(c.slice(0,3),[.60,.61,.62])&&p.every(([,y])=>y<.45),(p,c,kit)=>bright(p,c,kit)&&(within(.98,1.10,.56,.74,4.20,5.0)(p)||within(.40,.56,.08,.18,2.9,4.9)(p)));
const sweepBar=(ctx,{range,grid,CHROME,steel},f,a,b,n,sec,k,flip)=>{const m=(sec[0][0]+sec.at(-1)[0])/2;grid(ctx.g,range(n,t=>{const u=mix(a,b,1-(1-t)**1.25),q=k(u),e=Math.sqrt(unit((b-u)/.15));return sec.map(([y,l])=>f(u,m+(y-m)*mix(.30,1,e),l>0?l*q*mix(.35,1,e):l));}),steel,CHROME,flip);}; // (its ends are rounded off)
const cab59=(top,spear,roofless)=>(ctx,kit)=>{
 const {CHROME,steel,range,grid}=kit,{g,paint,PAINT,twin,hero,close,hi,far,pane,rail,dz,side,line,prow,stern,bonnet,screen}=ctx,ink=top?lin(top):paint,n=hero?26:close?16:hi?9:4;
 // bumpers that follow the body, thick in the middle and drawn in at the wings
 twin(()=>{
  sweepBar(ctx,kit,prow,0,1.040,n,[[.372,-.01],[.366,.028],[.346,.050],[.310,.058],[.274,.050],[.254,.028],[.248,-.01]],u=>(.30+.70*smooth((1.045-u)/.10))*mix(1,.42,smooth((u-.84)/.18)),false);
  sweepBar(ctx,kit,stern,0,1.340,n,[[.464,-.02],[.458,.040],[.436,.066],[.396,.076],[.356,.066],[.334,.040],[.328,-.02]],u=>(.30+.70*smooth((1.345-u)/.12))*mix(1,.42,smooth((u-.84)/.18)),true);
  // the flat roof: a thin slab that runs on past the glass, bright round its edge
  const y0=1.352,X=.735,E=[[1.640,.660],[1.760,.722],[2.10,.735],[2.60,.742],[2.90,.735],[2.990,.700]],at=(d,x,h)=>[x,y0+h-.018*(x/X)**2-.030*smooth((d-2.60)/.42),dz(d)];
  const m=close?6:hi?4:1,top2=E.map(([d,x])=>range(m,u=>at(d,x*u,.012)));
  grid(g,top2,ink,PAINT);if(!far)grid(g,E.map(([d,x])=>range(2,u=>at(d,mix(.30,x,u),-.024))),ink,PAINT,true);
  if(!far)grid(g,[...E.map(([d,x])=>[at(d,x,.012),at(d,x+.010,.004),at(d,x+.010,-.016),at(d,x,-.024)]),...[.66,.33,0].map(k=>[at(2.985,.690*k,.012),at(2.993,.690*k,.004),at(2.993,.690*k,-.016),at(2.985,.690*k,-.024)])],steel,CHROME,true);
  if(spear&&!hi)line(side,[[.20,.727],[2.70,.725],[4.90,.738]],.011,steel,CHROME,.004);
  if(far)return;
  // the frames of the side glass, the slim post behind the door, the bright foot of the cab
  const P=(d,y,l=.007)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>Math.min(rail(d)[1]-.020,1.292);
  // (the bright post at the corner of the screen, upright and bowed; behind it the window with its small front light; a slim painted post that leans)
  const post=(p,w,c,m,l)=>grid(g,range(close?8:4,t=>{const y=mix(.890,rail(p(t))[1]-.010,t);return [-w,w].map(k=>P(p(t)+k,y,l));}),c,m,true),W=t=>1.752-.050*Math.sin(Math.PI*t*.55),B=t=>2.690-.085*t;
  post(W,.024,steel,CHROME,.009);post(B,.030,paint,PAINT,.007);
  line(P,[[W(0)+.036,.918],[W(.5)+.034,1.10],[W(1)+.040,T(1.80)-.030],[W(1)+.080,T(1.82)],...range(close?6:3,t=>{const d=mix(1.86,2.540,t);return [d,T(d)];}),[2.568,T(2.56)-.020],[2.612,1.100],[2.646,.930],[2.630,.914],[2.20,.914],[W(0)+.036,.918]],.0110,steel,CHROME,.008);
  if(hi)line(P,[[1.968,.916],[1.950,T(1.95)]],.0100,steel,CHROME,.008);
  line(P,[[2.724,.912],[2.760,.910],[2.900,.910],[2.985,.930]],.0090,steel,CHROME,.006);line(P,[[2.726,.912],[2.642,T(2.64)]],.0080,steel,CHROME,.008);
  if(hi){const e=range(close?16:8,t=>side(mix(3.00,4.06,t),mix(.868,.842,t),.003));g.tube(e,.0070,.0060,{sides:4,c:steel,m:CHROME});}
  if(hi)grid(g,range(close?8:4,t=>[-.012,.012].map(k=>{const p=screen(2,t*.96+.02,.935+k);return [p[0],p[1]+.004,p[2]+.006];})),steel,CHROME,true);
  if(spear&&hi)for(const L of [[[.20,.716],[.66,.738],[1.10,.748],[2.00,.748],[2.70,.746],[3.40,.748],[4.20,.754],[4.90,.740]],[[.20,.716],[.66,.723],[1.10,.720],[2.00,.706],[2.70,.704],[3.40,.706],[4.20,.722],[4.90,.738]]])line(side,L,.0055,steel,CHROME,.004);
  line(side,[[2.716,.846],[2.716,.880],[2.700,.905]],.0050,paint.map(v=>v*.15),kit.seal,.004);
 });
 void roofless;
};
const lid59=(kit,api)=>({brookwood:coupeBay(kit,api,{LID:LID59,EDGE:EDGE59,half:.620,high:.908,lip:9,D:-.120,Y:.010,start:.056,shelf:-.020,floor:.34})});
const estate={...wagon59,openers:lid59};

// ---- 1958, on the shell of road02.js ----
const wide=apache('wide');

// ---- 1956: the gear in the bed goes; a flat cover, or an empty bed on pale boards ----
const BED56=[2.590,4.540,.655,.560];
const gear=any(within(0,.668,.545,1.040,2.585,4.546),within(0,.12,1.09,1.29,.53,1.05),redLine);
const steps=(c)=>(ctx,kit)=>{const ink=c?lin(c):ctx.paint;recoat(ctx,0,([x,y,d],q)=>alike(q,[.022,.023,.026])&&x>.77&&y>.17&&y<.27&&d>1.35&&d<2.90,ink,ctx.PAINT);void kit;};
const lamps56=(ctx,{CHROME,steel,range,grid,C})=>{const {g,twin,prow,close,hi}=ctx;void prow;if(!hi)return;twin(()=>{for(let j=0;j<(close?6:3);j++){const y=.600+j*(close?.030:.060);grid(g,range(1,t=>[0,1].map(u=>ctx.side(mix(1.330,1.392,t),y+u*.014,.003))),ctx.paint.map(v=>v*.18),C(...SATIN),false);}});void steel;void CHROME;};

// ---- 1956 van: a finned plated box on the lid in place of the tall blower ----
const LIDV=1.340,EDGEV=d=>mix(.500,.735,unit(d/1.30)),HV=[7,0,.950,.190];
const blower=p=>p.every(([x,y,d])=>x<.42&&d>.30&&d<1.24&&y>1.06);
// (a wall behind the seats)
const wall56=({g,dz},{range,grid,C})=>grid(g,range(1,t=>[mix(-.70,.70,t)].flatMap(x=>[.80,1.66].map(y=>[x*(y>1?.90:1),y,dz(2.62)]))),[.012,.012,.014],C(...SATIN),false);
const box56=(ctx,kit)=>{const {CHROME,steel,range,grid}=kit,{g,dz,hero,close,hi,bonnet}=ctx,y=bonnet(.80,0)[1],s={seg:hero?20:close?14:hi?10:6,sub:1,c:steel,m:CHROME};void range;void grid;
 g.loft([[-.225,.90,-.03,.075],[-.215,1,-.03,.082],[.215,1,-.03,.082],[.225,.90,-.03,.075]].map(([o,k,a,b])=>({x:0,z:dz(.80+o),w:.360*k,bot:y+Math.max(a,-.010),top:y+b,e:5})),s);
 g.loft([[-.262,.86,.092,.168],[-.250,1,.086,.176],[.250,1,.086,.176],[.262,.86,.092,.168]].map(([o,k,a,b])=>({x:0,z:dz(.80+o),w:.440*k,bot:y+a,top:y+b,e:5})),s);
 if(hi)for(const q of [-1,1])for(let j=0;j<(close?11:6);j++)g.box(q*.222,y+.131,dz(.58+j*(close?.044:.088)),.008,.062,.016,steel,CHROME);
 if(hi)for(const q of [-1,1])for(let j=0;j<(close?9:5);j++)g.box(q*.182,y+.030,dz(.62+j*(close?.045:.09)),.008,.070,.016,steel,CHROME);};
const slot8={...eight,wall:undefined,caliper:'#33363a'},slot59={...slotted,wall:undefined},five59={...five,wall:undefined};
const c59=(top,{spear=true,trim=dark,wheel=slot59,ink=top}={})=>({open:true,shape:trim,wheel,after:all(bed(BED59,{ink,R:.425,k:.54,inner:.560}),cab59(top,spear))});
const c70=(wheel,trim=dark,ink)=>({open:true,shape:trim,wheel,after:bed(BEDC,{ink,R:.420,k:.62,inner:.520})});
const spearA=c=>(ctx,{CHROME,steel,range,C})=>{const {twin,hi,close,side,blob}=ctx;if(!hi)return;void range;twin(()=>blob(side,[[2.720,.752,.760],[2.900,.730,.774],[3.400,.722,.784],[4.560,.722,.784],[4.600,.728,.778]],c?lin(c):steel,c?C(.30,.05,.70):CHROME,.012,{n:close?16:8,across:close?5:3,r0:.004,r1:.020}));};
// (the bright strip along the sill of two of the cars of 1970)
const strip=(ctx,{CHROME,steel,range,grid})=>{const {twin,hi,close,side,g}=ctx;twin(()=>grid(g,range(close?14:hi?8:4,t=>[.214,.231,.248].map((y,j)=>side(mix(1.350,3.350,t),y,[.004,.010,.004][j]))),steel,CHROME));};
// (the cover of the blue one as a sheet of its own)
const tonneau=c=>(ctx,{range,grid})=>{const {g,bonnet,dz,twin,PAINT,hi}=ctx,ink=lin(c);twin(()=>grid(g,range(4,t=>range(hi?2:1,u=>{const d=mix(3.120,4.555,t),x=mix(.200,.870,u);return [x,bonnet(d,x)[1]+.003,dz(d)];})),ink,PAINT));};
export const pack=donorPack([
 {pack:estate,car:'brookwood',shape:shape59,drop:tail59,bay:iron,cars:{
  '100-21694-el59':c59('#202023',{trim:red,wheel:five59}),'100-26791-black':c59('#f1f0ea',{trim:red,wheel:five59}),'100-26791-red':c59('#202023',{trim:red,wheel:five59}),'100-54542':c59('#f1f0ea',{trim:pale,wheel:slot8}),
  '100-56595-blue':c59('#f1f0ea',{spear:false}),'100-56595-red':c59('#f1f0ea',{spear:false}),
  '100-53805-el-camino':c59('#a9acae',{spear:false,ink:'#202023',wheel:five59}),'100-29783-el-camino':c59(null,{spear:false,wheel:five59})}},
 {pack:camino70('camino'),car:'camino',bay:iron,cars:{
  '100-21694-el70':(c=>({...c,after:all(c.after,strip)}))(c70(five,pale)),'100-56596-orange':c70(slotted),'100-56596-yellow':c70(slotted),'100-24791-el-blue':c70(eight),'100-24791-el-gold':c70(five),'hundred-j2807':(c=>({...c,after:all(c.after,strip)}))(c70({...five,width:.044,taper:[1.1,.80,.78,1.10]},pale)),'100-54664-elcamino':c70(five59,dark,'#f1efe8')}},
 {pack:wide,car:'wide',bay:iron,cars:{
  '100-26790':{open:true,shape:dark,wheel:five,after:tonneau('#214b9e')},'100-54540':{open:true,shape:seats('#b8b4ab','#c63a26'),wheel:eight,after:spearA('#141518')},'100-56597-orange':{open:true,shape:pale,wheel:slotted,after:spearA('#cdd0d2')},'100-56597-white':{open:true,shape:dark,wheel:slotted,after:spearA('#cdd0d2')},'100-53805-apache':{open:true,shape:dark,wheel:five}}},
 {pack:step56,car:'truck56',drop:gear,bay:iron,wheel:{...five,matt:undefined},cars:{
  '100-26788':{open:true,shape:{...seats('#67457a','#4b2f5c'),lid:{...step56.shapes.truck56.lid,open:0,c:'#8a4a9c',m:[.40,.1,.45]}},after:all(steps(),lamps56)},
  '100-54546':{open:true,shape:{...seats('#b23a2c','#8d2a20')},after:all(steps('#c8402c'),lamps56,bed(BED56,{wood:'#c9b78a',R:.380,k:.50,inner:.500}))}}},
 {pack:{...panel56,openers:(kit,api)=>({panel56:coupeBay(kit,api,{LID:LIDV,EDGE:EDGEV,half:.520,high:1.334,lip:9,D:.050,Y:.160,start:.205,nose:.090,shelf:-.060,floor:.420})})},car:'panel56',shape:{lid:undefined,cuts:FEW,crease:{half:d=>EDGEV(d)+mix(.030,.070,unit(d/.4)),share:.62}},drop:any(redLine,blower),hinge:HV,...(m=>({after:all(m.after,wall56),bay:m.bay}))(onLid(box56,HV)),wheel:slotted,cars:{
  '100-56598-blue':{open:true,shape:dark},'100-56598-red':{open:true,shape:dark}}},
]);
