// HWR97 1982 Custom Toyota Land Cruiser FJ45 Troopy Mod Shop.
// Original light blue long utility wagon, white roof, five-star Real Riders,
// optional rack, jack, recovery board, rear swing spare and real A-frame roof tent.
// Base, offroad, tent and expedition arrangements are one physical toy SKU.
import {tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import {fit}from'./road100-sport.js?v=1';
import {five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import {overlandKit}from'./roadelite-overland-kit.js?v=1';
import {clubTools}from'./roadclub.js?v=5';
import {lin}from'./mesh.js?v=5';
const key='elite-hwr97',L=4.78,F=.82,WB=2.95,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,sill:.43,arches:[[.453,.016,0,1],[.453,.016,0,1]],shoulder:[.061,.052],clearance:.027,fairing:.04,crisp:.01,well:.59,
 body:[[0,1.126,1.12,.72],[.05,1.151,1.145,.77],[.17,1.178,1.17,.814],[.44,1.202,1.195,.84],[.82,1.215,1.211,.87],[1.10,1.217,1.213,.869],[1.36,1.223,1.217,.854],[1.54,1.232,1.229,.84],[1.93,1.233,1.23,.843],[2.42,1.233,1.232,.848],[2.94,1.234,1.232,.85],[3.43,1.237,1.235,.86],[3.77,1.239,1.236,.877],[4.15,1.234,1.232,.869],[4.53,1.233,1.230,.866],[4.72,1.222,1.22,.849],[4.78,1.213,1.21,.839]],
 nose:[[.44,.034],[.55,.012],[.74,.008],[.97,.016],[1.1,.022]],tail:[[.44,.034],[.58,.014],[.77,.01],[1.05,.012],[1.2,.016]],sweep:[.050,.032],
 roof:[[1.36,1.23],[1.43,1.51],[1.49,1.79],[1.55,1.99],[1.67,2.04],[1.90,2.05],[2.45,2.05],[3.05,2.05],[3.90,2.05],[4.49,2.04],[4.65,2.00],[4.71,1.83],[4.77,1.23]],
 cabin:{a:1.36,b:1.62,c:4.64,d:4.78,base:.775,roof:.73,door:2.40,quarter:4.55,closed:false,flat:true,crown:.023,round:.047,blend:.10,margin:[.94,.88],trim:.014,header:.14,drop:.055,glassTint:'#343a3a',paint:'#ebe9df',low:.35},seat:1.96,trimming:['#27282c','#252628'],columns:14,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.015*smooth(d/.2)*smooth((1.30-d)/.15)*smooth((.58-x)/.14);},
 sideWidth(d,y,{w,t,top,axles}){return w-.022*t*t-.017*smooth((.65-y)/.20)+lipOver(axles,d,y,top,.017);},hem:(d,o)=>Math.max(.43,o),floor:()=>.43,eye:.12},[.416,.416])(WB);
const black=lin('#24272b'),silver=lin('#c6c9c8'),orange=lin('#e76220'),light=lin('#e3dfd2'),red=lin('#bf2228'),amber=lin('#d6a026'),grey=lin('#50565b');
const wheel={...five,count:5,width:.032,lip:.023,dish:.038,tone:'#a9acac',cap:'#c4c7c9',capRadius:.055,bright:true,polished:true,hub:true,caliper:'#202224',variantSteel:{...five,count:8,width:.025,lip:.020,dish:.031,tone:'#e0ddd3',cap:'#e0ddd3',capRadius:.065,bright:false,polished:false,unpolished:true,hub:true,holes:[.129,.027],caliper:'#202324'}};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],dark=[black,satin],kit=overlandKit(t),cfg=ctx.spec.physicalConfiguration||'overland',base=cfg==='base-steel',camp=cfg==='tent',offroad=cfg==='offroad',cm=C(.28,.66,.34);
 // FJ40-series upright white metal grille, two round headlamps, separate
 // orange signal stalks on top of the front fenders.
 blob(prow,[[-.62,.83,1.075],[.62,.83,1.075]],light,satin,.015,{n:hi?13:6,r0:.012,r1:.012,across:4});
 mouth(prow,[[-.01,.872,1.032],[.37,.872,1.032]],0,dark,.026);
 if(hi){for(let j=0;j<4;j++){const y=.89+j*.038;line(prow,[[-.33,y],[.33,y]],.008,silver,cm,.037);}const {letters}=clubTools(t.kit);letters(g,(x,y,l)=>prow(-x,y,l),'TOYOTA',0,1.016,.47,.060,light,satin,{lift:.043,pen:.19});}
 twin(()=>{
  disc(prow,.48,.948,.025,[[.104,.086,.005,silver,cm],[.086,.0005,.014,clear,LENS]]);
  box(.745,1.224,.18,.128,.08,.16,black,satin);box(.746,1.263,.18,.123,.06,.12,amber,LIGHT);
  // Physical wheel arch overfenders and genuine door seams.
  for(const a of [F,Z]){const r=G.rF+.035;grid(g,range(hi?18:7,u=>{const q=Math.PI*u;return[side(a-r*Math.cos(q),G.rF+r*Math.sin(q),.008),side(a-(r+.04)*Math.cos(q),G.rF+(r+.04)*Math.sin(q),.040)]}),black,satin,true);}
  if(hi){for(const [a,b] of [[1.48,2.35],[2.42,3.40]]){joint(side,[[a,1.215],[a,.68],[b,.68],[b,1.215]],.004,black,satin,.006);let p=side(b-.21,1.12,.013);box(p[0]+.009,1.12,b-.21,.024,.031,.14,black,satin);}
   const pane=ctx.pane;for(const [d,w]of [[2.40,.075],[3.40,.11],[4.47,.12]])grid(g,[[pane(d-w/2,1.235),pane(d-w/2,1.92)],[pane(d+w/2,1.235),pane(d+w/2,1.92)]].map(row=>row.map(p=>[p[0]+.009,p[1],p[2]])),paint,PAINT,true);
   rod([[.77,1.27,1.51],[.92,1.37,1.53]],.02,black,satin,8);box(.94,1.40,1.53,.105,.14,.15,black,satin);
  }
  rod([[.81,.54,1.46],[.87,.52,1.64],[.87,.52,3.49]],.031,black,satin,8);
  // Square rear red and amber stacked lamps, factory tailgate.
  const x=.785;box(x,.85,4.80,.16,.18,.045,black,satin);box(x,.88,4.827,.128,.060,.018,ruby,LIGHT);box(x,.80,4.827,.128,.056,.018,amber,LIGHT);
 });
 beam(prow,.82,[[.43,-.006],[.48,.055],[.61,.06],[.65,.004]],()=>[0,0,1],dark);
 beam(stern,.84,[[.44,-.005],[.49,.06],[.60,.055],[.64,.005]],()=>[0,0,1],dark);
 if(!base){rod([[-.55,.70,-.10],[.55,.70,-.10]],.045,black,satin,8);for(const s of [-1,1])rod([[s*.81,.48,.03],[s*.84,.60,-.07],[s*.54,.70,-.10]],.041,black,satin,8);if(hi)for(const s of [-1,1])box(s*.36,.51,-.12,.10,.08,.07,red,gloss);}
 // The physical Troopy uses two rear windows separated by an enamel pillar.
 if(hi){twin(()=>grid(g,range(hi?9:4,u=>range(2,v=>{const p=ctx.screen(2,mix(.045,.94,u),v*.037);return[p[0],p[1],p[2]+.007];})),paint,PAINT,true));}
 // Rear lower split doors, optional swing spare and ladder. Closed, no
 // unverified animation; physical accessories are changed by presets.
 if(hi){line(stern,[[0,.70],[0,1.205]],.005,black,satin,.009);box(-.18,1.11,4.81,.1,.035,.016,black,satin);}
 if(!base){kit.spare({x:.28,y:1.12,d:4.83,r:.343,w:.20,wheel:silver});kit.rack({a:1.83,b:4.61,y:2.112,w:.68,top:.11,lights:true,lamps:5,slats:8});}
 if(!offroad&&!base&&!camp){kit.caseBox({x:0,y:2.22,d:3.32,w:.92,h:.19,l:1.08,color:grey});kit.board({side:1,a:2.80,b:4.25,x:.75,y:2.27,w:.18,color:grey});kit.jerry({x:-.43,y:2.23,d:4.23,w:.22,h:.14,l:.23,color:orange});}
 if(offroad){kit.board({side:1,a:2.71,b:4.29,x:.74,y:2.25,w:.18,color:silver});kit.snorkel({x:.80,d:1.18,y:2.03,bottom:1.21,end:1.73});}
 if(camp){
  // Actual expanded A-frame rooftop tent with orange entrance rim,
  // dark fabric and rigid folded underside. The side ladder reaches down.
  const A=1.87,B=4.39,Y=2.24,H=3.27,W=.86;
  box(0,Y,(A+B)/2,1.78,.13,B-A,black,satin);
  const h=x=>Y+.10+(H-Y-.10)*Math.max(0,1-Math.abs(x)/W)**.64;
  for(const s of [-1,1]){
   grid(g,range(hi?14:4,u=>{const d=mix(A,B,u);return range(hi?9:4,v=>{const x=s*W*v;return[x,h(x),dz(d)];});}),grey,satin,s>0);
   rod([[s*W,Y+.10,A],[s*W*.78,h(W*.78),A],[s*W*.44,h(W*.44),A],[0,H,A]],.026,orange,gloss,8);
   rod([[s*W,Y+.10,B],[s*W*.78,h(W*.78),B],[s*W*.44,h(W*.44),B],[0,H,B]],.024,orange,gloss,8);
  }
  for(const d of [A+.018,B-.018])grid(g,range(hi?18:7,u=>{let x=mix(-W,W,u);return[[x,Y+.105,dz(d)],[x,h(x)-.026,dz(d)]];}),black,satin,d===A+.018);
  if(close)for(let j=0;j<7;j++){const d=A+.15+j*(B-A-.30)/6;rod(range(10,v=>{const x=mix(-.80,.80,v);return[x,h(x)+.034,d]}),.010,black,satin,6);}
  kit.ladder({x:.95,d:4.48,y:Y+.10,bottom:.05,tilt:.29});kit.jerry({x:-.40,y:2.18,d:4.27,h:.13,l:.26,w:.27,color:orange});
 }
 rod([[-.65,.44,F],[.65,.44,F]],.037,silver,t.kit.METAL,hi?8:5);rod([[-.65,.44,Z],[.65,.44,Z]],.037,silver,t.kit.METAL,hi?8:5);
}});
