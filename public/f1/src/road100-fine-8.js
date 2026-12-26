// Fourteen Volkswagens of the 100% series on the hand-drawn bodies that the garage has for the same vehicles: the buses with windows all
// round, the closed vans, the pick-up, the Beetles, the desert Beetle, the coupe. From photographs of the castings; no scans, no
// third-party meshes; a plain ring stands where the maker's sign is.
import {pack as samba} from './road08g.js?v=1';
import {pack as surf} from './road11l.js?v=1';
import {pack as beetle} from './road24i.js?v=2';
import {pack as baja} from './road03d.js?v=1';
import {pack as ghia} from './road08l.js?v=1';
import {lin} from './mesh.js?v=5';
import {alike,recoat,sift,slotted} from './road100-fine.js?v=1';
import {donorPack} from './road100-donor.js?v=1';
import {raised} from './road100-shift.js?v=1';
import {mix,smooth,seats,redLine,five,eight} from './road100-trim.js?v=1';

const all=(...f)=>(...a)=>{for(const g of f)g(...a);},any=(...f)=>(...a)=>f.some(g=>g(...a));
const hue=(...list)=>(p,c)=>list.some(q=>alike(c.slice(0,3),q)),every=f=>p=>p.every(f);
const pale=seats('#ece8dd','#d8d3c6'),dark=seats('#1c1d1f','#2b2c2f'),red=seats('#a01f28','#73161d');
// (round openings of radius R: a soft swell on the flank follows them)
const swell=(S,R)=>(d,y,q)=>{const o=q.axles.reduce((m,[a,r],k)=>Math.max(m,.014*smooth((.075-(Math.hypot(d-a,Math.max(0,y-r))-R[k]))/.060)*smooth((q.top-.10-y)/.10)),0);return S.sideWidth(d,y,{...q,axles:[[99,.3],[99,.3]]})+o;};

const FEW=[[0,.05,.12,.20,.30,.41,.52,.63,.74,.86,1],[0,.10,.24,.42,.62,.82,1]];
// ---- the bus: lower over its wheels, without its bumpers and its cloth roof; the plate above its belt in paint ----
const DROP=-.100,BELT=1.068,low=raised(samba,'samba',DROP),PLATE=[.62,.63,.64],CREAM=[.80,.78,.71],CLOTH=[.74,.72,.65];
const bus=(R,white)=>({arches:R.map(r=>[r,.006,0,1]),sideWidth:swell(low.shapes.samba,R),cabin:{paint:white,plated:false,low:.120}});
const vanShape=(R,white)=>{const b=bus(R,white);return {...b,cuts:FEW,columns:10,fan:16,cabin:{...b.cabin,closed:true}};};
const bumpers=(p,c)=>alike(c.slice(0,3),CREAM)&&p.every(([,y,d])=>y<.46&&(d<.35||d>3.75));
const repaint=(white,face,roof,glass)=>(ctx,kit)=>{
 if(glass){recoat(ctx,0,(p,c,m)=>m[0]===kit.GLASS[0],lin(glass),[kit.GLASS[0],kit.GLASS[1],.95,...kit.GLASS.slice(3)]);recoat(ctx,0,([,y],q)=>y>1.55&&alike(q,[.012,.020,.028]),lin('#082c69'),kit.C(.10,.1,.9));}
 const gloss=kit.C(.17,.03,.88),c=lin(white),top=lin(roof||white);
 recoat(ctx,0,([,y,d],q)=>alike(q,PLATE)&&y<BELT+.004&&d<.5,lin(face||white),gloss);recoat(ctx,0,(p,q)=>alike(q,PLATE),c,gloss);
 recoat(ctx,0,([,y],q)=>alike(q,CLOTH)&&y>1.5,top,roof?kit.C(.62,.03,.12):gloss);
};
// ---- the closed van: sheet in place of the glass behind the cab, a smooth roof ----
const closed=any(redLine,bumpers,hue(CLOTH),every(([x,y,d])=>y>1.075&&d>1.250&&d<3.75),(p,c)=>alike(c.slice(0,3),PLATE)&&p.every(([,y,d])=>y>1.075&&d>1.18),every(([x,y])=>y>1.64&&x<.70));
const sheet=(ctx,{range,grid,steel,CHROME})=>{
 const {g,paint,PAINT,pane,rail,twin,hero,close,hi,far}=ctx,n=hero?26:close?16:hi?8:3,m=close?7:hi?4:2,P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.002));return [q[0]+l,q[1],q[2]];};
 twin(()=>{
  grid(g,range(n,t=>{const d=mix(1.215,3.700,t);return range(m,u=>P(d,mix(BELT-.004,rail(d)[1]-.002,u),.007));}),paint,PAINT,false);
  if(far){ctx.line(ctx.side,[[.30,.990],[2.0,.990],[3.80,.990]],.008,steel,CHROME,.006);return;}
  // the edge of the roof stands proud all round, as a gutter does
  g.tube(range(hero?30:close?18:8,t=>{const d=mix(.42,3.74,t),q=rail(d);return [q[0]+.010,q[1]-.006,q[2]];}),.017,.012,{sides:close?6:4,c:ctx.van?lin(ctx.van):lin('#f3f3ee'),m:kitGloss,up:[0,1,0]});
  if(hi)for(const [a,b] of [[1.240,1.240],[2.450,2.450]])ctx.line((d,y,l)=>P(d,y,.007+l),[[a,BELT],[b,rail(b)[1]-.030]],.0050,paint.map(v=>v*.15),[...PAINT],.003);
 });
};
let kitGloss=[2,.17,.03,.88];
const van=(...more)=>(ctx,kit)=>{kitGloss=kit.C(.17,.03,.88);sheet(ctx,kit);for(const f of more)f(ctx,kit);};

// The flat four, its middle at distance e and height y.
const four=(ctx,kit,api,e,y,pipes=true)=>{
 const {C,CHROME,METAL,steel,black,rubber,range,grid,pair}=kit,{g,dz}=ctx,{form,drum,pipe}=api.tools(ctx),iron=C(.36,.75,.1),gloss=C(.16,.05,.89),alloy=[.42,.43,.45],ink=[.012,.013,.015];
 // the four: case, cylinders in black tin, the upright fan with its belt, two carburettors, pipes
 form(0,[[e-.44,.22,y-.14,y+.08],[e-.34,.30,y-.16,y+.14],[e+.20,.28,y-.14,y+.16],[e+.26,.22,y-.10,y+.12]],alloy,iron,{e:3.6,seg:18});
 pair(g,()=>{form(.300,[[e-.24,.22,y-.06,y+.08],[e-.21,.26,y-.07,y+.10],[e+.21,.26,y-.07,y+.10],[e+.24,.22,y-.06,y+.08]],ink,gloss,{e:5,seg:14});
  drum([.250,y+.10,e],'y',[[.030,0],[.030,.09],[.062,.10],[.066,.15],[.050,.165],[.0005,.170]],steel,CHROME,22);
  if(pipes)for(const d of [e-.12,e+.12])pipe([[.42,y-.02,d],[.47,y-.10,d+.03],[.44,y-.16,e+.28],[.24,y-.16,e+.46]],.019,steel,CHROME,8);if(pipes)drum([.22,y-.16,e+.52],'z',[[.030,-.10],[.034,.10],[.026,.10],[.024,.02]],steel,CHROME,14);});
 {const o=[0,y+.21,e-.02],arc=range(18,t=>{const a=Math.PI*(1.12-1.24*t);return [Math.cos(a),Math.sin(a)];});
  grid(g,arc.map(([c,q])=>[[0,.06],[.94,.055],[1,.040],[1,-.050]].map(([r,z])=>[o[0]+.185*r*c,Math.max(y+.10,o[1]+.185*r*q),dz(o[2]+z)])),ink,gloss,true);}
 for(const [h,r] of [[y+.21,.050],[y+.02,.070]])drum([0,h,e+.20],'z',[[.0005,-.012],[r,-.012],[r*.8,0],[r,.012],[.016,.013],[.0005,.024]],steel,CHROME,20);
 grid(g,[[.052,y+.21],[.068,y+.02]].map(([x,h])=>[-.008,.008].map(w=>[x,h,dz(e+.20+w)])),black,rubber,true);grid(g,[[.052,y+.21],[.068,y+.02]].map(([x,h])=>[-.008,.008].map(w=>[-x,h,dz(e+.20+w)])),black,rubber,false);
};
// ---- what is under a van when its body goes up: a ladder of tubes, a pan with two seats, the flat four in the tail ----
const under=(ctx,kit,api)=>{
 const {C,METAL,steel,pair}=kit,{g,G,S}=ctx,{box,rod}=api.tools(ctx),iron=C(.36,.75,.1),satin=C(.42,.1,.35),gloss=C(.16,.05,.89),ink=[.012,.013,.015],A=S.front,Z=A+G.WB,f=.215;
 pair(g,()=>{
  rod([[.42,f,.24],[.42,f,2.70],[.42,f+.13,3.00],[.42,f+.13,3.90]],.030,ink,gloss,8);
  for(const d of [.40,1.30,1.95,2.60])rod([[0,f,d],[.62,f,d]],.018,ink,gloss,6);
  box(.36,f+.030,1.55,.60,.014,2.10,[.24,.25,.27],satin);
  rod([[0,G.rF+.02,A-.09],[.52,G.rF+.02,A-.09],[.56,G.rF,A]],.028,ink,iron,8);rod([[.10,G.rR,Z],[.58,G.rR,Z]],.030,ink,iron,8);
  for(const d of [S.seat-.40,S.seat-.04])rod([[.16,f+.04,d],[.16,.84,d],[.52,.84,d],[.52,f+.04,d]],.014,[.24,.25,.27],METAL,6);
 });
 rod([[-.36,.90,S.seat-.61],[-.36,.40,.52]],.013,steel,METAL,8);
 four(ctx,kit,api,3.42,.42);
};
const LINER=[.050,.052,.056];
// (the upper half turns up about the tail; the whole body tips forward on its nose)
const hat=(kit,api)=>({samba(ctx,parts){const hinge=[7,0,1.075,4.030],back=r=>api.lacquer(r)?[.014,lin('#e6a7c5'),kit.C(.43,.04,.50)]:null,cut=[[0,-1,0,-1.071]];
 api.carve(ctx,[{pick:(p,t)=>t<parts.cabin,cut,hinge,back},{pick:(p,t)=>t>=parts.cabin&&t<parts.interior,hinge},{pick:(p,t)=>t>=parts.features,cut,hinge}],kit);under(ctx,kit,api);}});
const shell=(kit,api)=>({samba(ctx,parts){const hinge=[7,0,.260,.050],back=r=>api.lacquer(r)?[.012,LINER,kit.C(.42,.1,.35)]:null;
 api.carve(ctx,[{pick:([x,y,d],t)=>t<parts.cabin&&x<.74&&x>-.74&&y<ctx.S.floor(d)+.020&&d>.10&&d<4.00},{pick:(p,t)=>t<parts.cabin,hinge,back},{pick:(p,t)=>t<parts.interior||t>=parts.features,hinge}],kit);under(ctx,kit,api);}});
// ---- the drag van's board: two riveted plates that rise from the roof, a sheet between them; a pipe under the sill ----
const board=(ctx,{range,grid,C,steel,METAL})=>{
 const {g,dz,twin,close,hi,far}=ctx,tin=[.60,.61,.63],M=C(.34,.72,.35),X=.640,roof=1.775;
 const lo=[[3.180,roof],[3.600,roof-.005],[3.860,roof-.080],[4.240,1.930]],hiP=[[3.180,roof+.012],[3.620,2.060],[3.900,2.130],[4.320,2.180]],n=close?10:hi?5:3,L=(P,t)=>{const i=Math.min(P.length-2,Math.floor(t*(P.length-1))),u=t*(P.length-1)-i;return [0,1].map(k=>mix(P[i][k],P[i+1][k],u));};
 twin(()=>{for(const [o,f] of [[0,true],[.014,false]])grid(g,range(n,t=>[L(lo,t),L(hiP,t)].map(([d,y])=>[X+o,y,dz(d)])),tin,M,!f);
  grid(g,range(n,t=>[0,.014].map(o=>{const [d,y]=L(hiP,t);return [X+o,y,dz(d)];})),steel,METAL,true);grid(g,[0,1].map(k=>[0,.014].map(o=>{const [d,y]=k?hiP[3]:lo[3];return [X+o,y,dz(d)];})),steel,METAL,true);
  if(close)for(let j=1;j<8;j++)for(const P of [lo,hiP]){const [d,y]=L(P,j/8),s=P===lo?.028:-.028;g.box(X+.015,y+s,dz(d),.006,.012,.012,[.78,.79,.80],METAL);}
 });
 const T=[[3.560,1.900],[3.900,1.985],[4.300,2.150]];
 for(const f of [true,false])grid(g,T.map(([d,y])=>[-X,-X/3,X/3,X].map(x=>[x,y+(f?.008:-.006),dz(d)])),tin,M,!f);
 grid(g,[.008,-.006].map(h=>[-X,X].map(x=>[x,2.150+h,dz(4.300)])),steel,METAL,false);grid(g,[.008,-.006].map(h=>[-X,X].map(x=>[x,1.900+h,dz(3.560)])),steel,METAL,true);
 if(close)for(let j=0;j<13;j++)for(const [d,y] of [[4.270,2.146],[3.590,1.916]])g.box(mix(-X+.05,X-.05,j/12),y,dz(d),.012,.006,.012,[.78,.79,.80],METAL);
 if(!far)twin(()=>{g.tube([[.700,.150,1.52],[.745,.140,1.62],[.752,.138,2.36],[.752,.138,2.44]].map(([x,y,d])=>[x,y,dz(d)]),.042,.030,{sides:close?10:6,c:[.40,.41,.43],m:METAL,up:[0,1,0]});});
};

// ---- the pick-up: lower, on road wheels, its boards red ----
const SINK=-.165,truck=raised(surf,'surfpickup',SINK),TANG=[.86,.20,.012],AMBER=[.86,.46,.012],STRING=[.80,.76,.62];
const cargo=(ctx,{C,range,grid,steel,CHROME,enamel})=>{
 const {g,dz,paint,PAINT,twin,line,side,hero,close,hi}=ctx,W=.742,Y=1.168,gloss=C(.12,.04,.92),R=lin('#c4262c'),n=hero?30:close?18:hi?10:6;
 recoat(ctx,0,([,y,d],q)=>d>1.50&&d<1.76&&y>1.17&&alike(q,paint),lin('#17181b'),PAINT);
 // a flat cover over the bed, a rib along each edge of it
 grid(g,[1.708,2.60,3.828].map(d=>range(hi?4:2,t=>[mix(-W,W,t),Y,dz(d)])),paint,PAINT);
 if(hi)for(const d of [2.24,2.78,3.32])line((x,y,l)=>[x,Y+l,dz(d+y)],[[-W+.02,0],[0,0],[W-.02,0]],.0045,paint.map(v=>v*.4),PAINT,.003);
 // two boards that lie on it, a pale line down each, a fin at the tail
 for(const s of [-1,1]){const x=s*.340,L=[[1.800,.06],[1.850,.46],[2.050,.82],[2.500,1],[3.050,.94],[3.480,.66],[3.700,.34],[3.770,.05]],up=d=>.030*smooth((2.1-d)/.3)+.020*smooth((d-3.3)/.4);
  g.loft(L.map(([d,k])=>({x,z:dz(d),w:.390*k,bot:Y+.012+up(d),top:Y+.012+up(d)+.052*Math.sqrt(k),e:2.6})),{seg:hero?18:close?10:hi?8:5,sub:hero?2:1,c:R,m:gloss});
  if(hi)g.loft(L.slice(1,-1).map(([d,k])=>({x,z:dz(d),w:.018,bot:Y+.03+up(d),top:Y+.015+up(d)+.052*Math.sqrt(k),e:3})),{seg:5,sub:1,c:lin('#eadfd0'),m:enamel});
  if(hi)for(const o of [true,false])grid(g,range(4,t=>[0,1].map(u=>[x+(o?.007:-.007)*(1-t),Y+.055+.115*t,dz(3.50+.110*t**1.3+u*.150*(1-t)**.7)])),R,gloss,o);}
 // the bright foot of its flanks
 twin(()=>{line(side,range(n,t=>[mix(1.290,2.880,t),.250]),.010,steel,CHROME,.006);});
};

// ---- the Beetle: no rack, no visor, no spare lamp; one wide pane in the back; higher over its wheels or not ----
const ALU=[.70,.71,.72],VISOR=[.012,.014,.018],FILM=[.010,.011,.013],PIT=[.018,.022,.028];
const load=(h,bare)=>any((p,c)=>p.every(([,y])=>y>1.385+h),(p,c)=>alike(c.slice(0,3),ALU)&&p.every(([,y])=>y>.95+h),
 (p,c)=>(alike(c.slice(0,3),VISOR)||alike(c.slice(0,3),FILM))&&p.every(([,y,d])=>y>1.0+h&&d<1.55),(p,c,kit)=>c[3]===kit.CHROME[0]&&p.every(([x,y,d])=>y>1.02+h&&d<1.50&&x<.52),
 (p,c)=>!alike(c.slice(0,3),ALU)&&p.every(([x,y,d])=>x>.19&&x<.38&&y>.08+h&&y<.30+h&&d<-.09),hue([.86,.52,.02]),
 (p,c)=>p.every(([x,y,d])=>x<.32&&y>1.020+h&&y<1.20+h&&d>2.60),bare?(p,c)=>{const q=c.slice(0,3),end=d=>d<.12||d>3.55;
  return p.every(([,y])=>y<.36+h)&&(p.some(([x,y,d])=>d<-.045||d>3.70&&!(x<.24&&y<.13+h))||alike(q,ALU)||p.every(([x,y,d])=>end(d)&&x>.26&&x<.37&&y>.13+h&&y<.21+h)||alike(q,lin('#1a1c20'))&&p.every(([x,y,d])=>end(d)&&x>.40&&y>.10+h&&y<.24+h));}:()=>false);
const window1=h=>(ctx,kit)=>{
 const {range,C}=kit,{g,paint,PAINT,screen,twin,hero,close,far}=ctx;if(far)return;const N=hero?26:close?16:8,cy=1.112+h,grid=kit.grid;
 const back=(x,y,l=0)=>{let t=0,u=0,p=[0,0,0];const find=u=>{let a=0,b=1;for(let k=0;k<18;k++){const m=(a+b)/2;if((screen(2,m,u)[1]-y)*(screen(2,b,u)[1]-y)>0)b=m;else a=m;}return (a+b)/2;};
  for(let k=0;k<8;k++){t=find(u);p=screen(2,t,1);u=x/p[0];}p=screen(2,t,u);const q=screen(2,Math.min(1,t+.02),u),r=screen(2,Math.max(0,t-.02),u),dy=q[1]-r[1],dd=q[2]-r[2],k=Math.hypot(dy,dd);return [x,p[1]+dd/k*l,p[2]-dy/k*l];};
 const q=range(N,t=>{const a=t*Math.PI-Math.PI/2,c=Math.cos(a),s=Math.sin(a);return [.330*Math.abs(c)**.55,cy+.084*Math.sign(s)*Math.abs(s)**.55];}),K=(k,l)=>q.map(([x,y])=>back(Math.max(0,x*k),cy+(y-cy)*k,l));
 twin(()=>{grid(g,[K(.02,.006),K(.55,.006),K(.97,.006)],PIT,C(.10,.05,.7),false);
  grid(g,[[1.12,0],[1.08,.010],[1.02,.011],[.96,.005]].map(([k,l])=>q.map(([x,y])=>back(x*(1+(k-1)*.45),cy+(y-cy)*(1+(k-1)*1.5),l))),paint,PAINT,true);});
};
const bug=(h,{bare,...o}={})=>{const p=raised(beetle,'kawabug',h);return {pack:p,car:'kawabug',shape:{crown:-.013},drop:load(h,bare),after:window1(h),...o};};
const steelies={...slotted,width:.0420,wall:undefined};

// ---- the desert Beetle: its wings in the colour of the body ----
const wings=(ctx,kit)=>recoat(ctx,0,([x,,d],q,m)=>alike(q,[.012,.013,.022])&&x>.30&&d<3.4,ctx.paint,ctx.PAINT);
// (small parts that nobody sees on the track are left out there)
const lighter=ctx=>{if(!ctx.close)sift(ctx,0,(p,c)=>alike(c.slice(0,3),[.360,.370,.390])&&p.every(([x,y,d])=>x<.20&&y>.58&&y<.80&&d>2.9)||alike(c.slice(0,3),[.010,.011,.013])&&p.every(([x,y,d])=>x<.40&&y>.55&&y<.84&&d<.95));};
const seats03=seats('#26282c','#3a3c41');

// ---- the coupe: no red spine, no board on its tail ----
// (and a silver line along its flank, a finer one under it)
const pin=(ctx,{C,range,steel,CHROME,seal})=>{ctx.twin(()=>ctx.line(ctx.side,[[1.120,.250],[1.90,.250],[2.660,.250]],.0090,steel,CHROME,.006));if(!ctx.hi)return;ctx.twin(()=>ctx.line(ctx.bonnet,[...DECK18,[DECK18.at(-1)[0]+.003,0]],.0055,ctx.paint.map(v=>v*.16),seal,.004));const P=[[.32,.735],[.95,.700],[1.50,.655],[2.30,.650],[3.00,.700],[3.85,.735]],m=C(.24,.80,.40),at=d=>{let i=1;while(i<P.length-1&&P[i][0]<d)i++;const [a,b]=[P[i-1],P[i]];return mix(a[1],b[1],smooth((d-a[0])/(b[0]-a[0])));};
 ctx.twin(()=>{for(const [o,w] of [[0,.0052],[-.030,.0032]])ctx.line(ctx.side,range(ctx.close?26:18,t=>{const d=mix(.32,3.85,t);return [d,at(d)+o];}),w,[.72,.74,.76],m,.0035);});};
const LID18=[[0,3.430],[.300,3.440],[.400,3.490],[.420,3.700],[.360,3.850],[.200,3.890],[0,3.900]],DECK18=LID18.map(([x,d])=>[d,x]);
const tail18=(kit,api)=>({ghia(ctx,parts){api.lid(ctx,parts,{outline:LID18,hinge:[7,0,.846,3.430],floor:.230,narrow:.395,back:.012,lining:[ctx.paint.map(v=>v*.7),ctx.PAINT]});four(ctx,kit,api,3.640,.300,false);}});
const spine=any(hue([.30,.010,.018]),(p,c)=>alike(c.slice(0,3),[.004,.005,.007])&&p.every(([x,y,d])=>d>2.9&&d<3.65&&x<.40&&y>.80));

export const pack=donorPack([
 {pack:{...low,openers:undefined},car:'samba',shape:{...bus([.345,.345],'#f3f3ee')},drop:any(redLine,bumpers),wheel:{...five,caliper:'#1c1d20',width:.036,taper:[.9,.8,.9,1.3]},cars:{
  '100-54544':{shape:dark,after:repaint('#f3f4ef','#a8dcc6',null,'#2d6fd0')},'100-b2257-green-bus':{shape:dark,after:repaint('#f3f3ee',null,'#1b1c1e')},'100-b2257-red-bus':{shape:dark,after:repaint('#f3f3ee',null,'#1b1c1e')}}},
 {pack:{...low,openers:hat},car:'samba',shape:vanShape([.345,.345],'#f6f6f2'),drop:closed,after:van(repaint('#ef2b95','#f6f6f2')),wheel:five,cars:{'hundred-54513':{open:true,shape:dark}}},
 {pack:{...low,openers:shell},car:'samba',shape:{...vanShape([.355,.395],'#f3f3ee'),crown:-.380},drop:closed,after:van(repaint('#f3f3ee'),board),wheel:{...five,width:.046,dish:.050,front:{...five,width:.030,dish:.016}},cars:{
  '100-b2257-aqua-drag':{open:true,shape:seats('#c4622a','#8c421a')},'100-b2257-orange-drag':{open:true,shape:seats('#c4622a','#8c421a')}}},
 {pack:{...truck,openers:undefined},car:'surfpickup',shape:{arches:[[.372,.006,0,1],[.372,-.268,0,1]],sideWidth:swell(truck.shapes.surfpickup,[.372,.01])},drop:any(hue([.86,.86,.84],TANG,AMBER,STRING),(p,c)=>p.every(([x,y,d])=>x<.70&&y>.86&&d>1.72&&d<4.2)),after:cargo,wheel:eight,cars:{'hundred-m1677':{shape:dark}}},
 {...bug(.050,{bare:true}),wheel:steelies,cars:{'hundred-54515':{open:true,shape:red}}},
 {...bug(0),wheel:{...five,width:.040},cars:{'100-m1682':{open:true,shape:pale}}},
 {...bug(.090),wheel:{...five,width:.040},cars:{'100-b2258-orange':{shape:seats('#8e735e','#6d5846')},'100-b2258-magenta':{shape:seats('#8e735e','#6d5846')}}},
 {pack:{...baja,openers:undefined},car:'bajabug',shape:{...seats03,cuts:[[0,.5,1],[0,.25,.60,1]],columns:12},after:all(wings,lighter),cars:{'100-b2256-silver-blue':{},'100-b2256-white-red':{}}},
 {pack:{...ghia,openers:tail18},car:'ghia',drop:spine,after:pin,wheel:{...five,front:undefined},cars:{'hundred-h2984':{open:true,shape:pale}}},
]);
