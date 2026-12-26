// The 1940s and early fifties of the 100% series on the hand-drawn bodies that the garage has for the same cars: the timbered Buick of
// 1950, the Ford coupe of 1940, the same Ford with a cloth top or none, the chopped coupe of 1941 with covered hind wheels, and the
// sedan of 1932 with flames. From photographs of the castings; no scans, no third-party meshes, no marks.
import {pack as buick} from './road06d.js?v=1';
import {pack as coupe,FORM04D} from './road04d.js?v=2';
import {pack as low} from './road12l.js?v=1';
import {pack as vicky} from './road11f.js?v=1';
import {lin} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
import {facing} from './road21forms.js?v=1';
import {alike,recoat,slotted} from './road100-fine.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {mix,smooth,unit,seats} from './road100-trim.js?v=1';
import {all,within,steelies,white,strip,dye,bonnet32,engineBay,wings32} from './road100-fine-9.js?v=1';

const {over,under,BELT,TOP,WIDE,POWER,lean}=FORM04D;
const shop=(ctx,kit)=>clubTools(kit).shop(ctx),black=[.010,.011,.013],HIDE=[.55,.03,.05],SATIN=[.42,.1,.35];

// ==== the timbered Buick ====
const PALE=lin('#dcc078'),OAK=lin('#8a4418'),BOARDS=['#e6c878','#d8b050'].map(c=>lin(c));
const planks=(p,c)=>BOARDS.some(b=>alike(c.slice(0,3),b))||alike(c.slice(0,3),OAK)&&within(0,.35,1.10,1.40,3.2,5.6)(p);
// The timber in the casting's own shade; one broad board with a keel through the open back; coloured glass.
const timber=({wood='#e2c68c',line='#b98a4a',board='#6b2a1c',stripe,glass,roof})=>(ctx,kit)=>{
 const {g,dz,hero,close,hi,far}=ctx,{C,GLASS,range,grid}=kit;
 // (its painted posts are timber too)
 dye(wood,(x,y,d)=>x>.40&&y>1.030&&y<1.395&&d>1.70&&d<4.66)(ctx);if(roof)dye(roof,(x,y,d)=>y>1.395)(ctx);
 recoat(ctx,0,(p,c,m)=>alike(c,PALE)&&Math.abs(m[1]-.40)<.01,lin(wood),C(.40,.02,.20));recoat(ctx,0,(p,c)=>alike(c,OAK),lin(line),C(...SATIN));
 if(glass)recoat(ctx,0,(p,c,m)=>m[0]===GLASS[0],lin(glass),GLASS);
 if(far)return;
 const L=hero?16:close?11:hi?7:4,n=close?12:7,W=t=>.225*Math.sin(Math.PI*unit(.05+t*.92))**.45,at=t=>[1.165+.070*t+.075*t*t,mix(3.250,5.280,t)],m=C(.16,.05,.89);
 grid(g,range(L,t=>{const [h,d]=at(t),w=W(t);return range(n,u=>{const a=u*2*Math.PI;return [w*Math.cos(a),h+.024*Math.sin(a),dz(d)];});}),lin(board),m,true);
 if(stripe&&hi)for(const [x,w,c] of stripe)grid(g,range(L,t=>{const [h,d]=at(.03+t*.94);return [-w,w].map(k=>[x+k,h+.0248*Math.sqrt(Math.max(0,1-((x+k)/W(.03+t*.94))**2))+.0008,dz(d)]);}),lin(c),m,true);
 if(close)for(const s of [0,1])grid(g,range(6,t=>{const [h,d]=at(mix(.86,.955,t));return [[(s?-1:1)*.006,h-.018,dz(d)],[0,h-.018-.085*Math.sin(Math.PI*(.08+.80*t))**.7,dz(d+.035*t)]];}),lin(board),m,!!s);
};
const cabs={cream:['#e9e6da','#d8d4c6'],amber:['#c8812f','#a8641f'],rose:['#c42a7a','#9a1c5e'],tan:['#c89a5a','#a8783c'],grey:['#5b5d60','#434548']},room=k=>({shape:seats(...cabs[k])});
const ribs={count:16,width:.0150,lip:.026,twist:0,dish:.016,polished:true,bright:true,hub:true,taper:[1.1,1,1,1.4],tone:'#d6d8d9',cap:'#dfe1e2',holes:undefined};

// ==== the coupe of 1940: what lies under its boot lid goes, for the lid stays shut ====
const boot=(ctx,kit)=>{const own=ctx.paint;strip((p,c)=>within(0,.52,.44,1.10,3.0,4.06)(p)&&!alike(c.slice(0,3),own)&&c[3]!==kit.GLASS[0]&&!(p.every(([,y,d])=>y>TOP(d)-.012))||alike(c.slice(0,3),[.74,.016,.020]))(ctx,kit);};
const hides=(c,edge)=>(ctx,kit)=>{recoat(ctx,0,(p,q)=>alike(q,[.30,.13,.045]),lin(c),kit.C(...HIDE));if(edge)recoat(ctx,0,(p,q)=>alike(q,[.030,.031,.035]),lin(edge),kit.C(...SATIN));};
// (ivory seats with red cloth let into them)
const benches=(ctx,kit)=>recoat(ctx,0,([x,y,d],q)=>alike(q,lin('#efeee4'))&&x>.10&&x<.47&&y>.45&&d>1.80&&d<2.40,lin('#cf2527'),kit.C(...HIDE));
// A bright line along the waist: on the bonnet, and from the door back to the tail.
const waist=(d0=.260,d1=3.060)=>(ctx,kit)=>{const {twin,hero,close,hi}=ctx,{CHROME,steel,range}=kit,{rod}=shop(ctx,kit);if(!hi)return;
 const line=(a,b,o,n)=>rod(range(n,t=>{const d=mix(a,b,t),y=BELT(d)+o,p=under(d,Math.min(y,BELT(d)));return [p[0]+.0030,y,lean(d,y)];}),.0115,steel,CHROME,close?(hero?7:5):4);
 twin(()=>{line(d0,1.346,.012,close?12:7);line(1.376,d1,-.004,close?20:10);});};

// ==== the same Ford open: the coupe's roof comes off ====
const roof40=p=>p.every(([x,y,d])=>{if(d<1.355||d>2.942)return false;const w=WIDE(d),b=BELT(d),t=TOP(d);if(y<b-.003)return false;return (x/w)**POWER(d)+Math.max(0,(y-b)/(t-b))**POWER(d)>.70;});
const shell=(d,k,top,w=WIDE(d),e=POWER(d))=>{const a=k*Math.PI/2,p=2/e,b=BELT(d);return [w*Math.max(0,Math.cos(a))**p,b+(top-b)*Math.sin(a)**p,d];};
const chrome=({steel,CHROME})=>[steel,CHROME];
// The cowl, the upright screen in two panes, trimmed doors and the deck behind the seat; bumpers with two guards, black boards.
const open40=({trim='#b98d4e',boards='#16171a'}={})=>(ctx,kit)=>{
 strip(roof40)(ctx,kit);
 const {g,dz,paint,PAINT,twin,hero,close,hi,far}=ctx,{range,grid,C,glass,GLASS,tint}=kit,{rod}=shop(ctx,kit),face=facing(g,grid),P=[paint,PAINT],hide=C(...HIDE),z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
 const cowl=d=>TOP(1.355)+.10*(d-1.355),S=(u,v,o=0)=>[u*mix(.572,.500,v),mix(1.075,1.448,v)+.022*(1-u*u)*v,1.425+.165*v+.050*u*u-.012+o];
 twin(()=>{
  face(range(pick(6,4,2,1),t=>range(pick(14,9,5,3),k=>{const d=mix(1.355,1.470,t);return z(shell(d,k,cowl(d)));})),...P,[.2,1,0]);
  face([[1.470,0],[1.500,-.030],[1.505,-.10]].map(([d,o])=>range(pick(8,6,4,2),k=>{const p=shell(1.470,.12+.88*k,cowl(1.470));return z([p[0]*.97,p[1]+o,d]);})),lin(trim),hide,[0,.6,1]);
  // the edge of the doors rolls over into their lining
  const ds=range(pick(16,10,5,2),t=>mix(1.460,2.935,t)),edge=[[.000,-.002],[-.010,.006],[-.030,.004]],inner=[[-.030,.004],[-.040,-.030],[-.052,-.20],[-.060,-.42]],side=(d,l)=>l.map(([x,y])=>z([WIDE(d)+x,BELT(d)+y,d]));
  if(hi)face(ds.map(d=>side(d,edge)),...P,[0,1,0]);face(ds.map(d=>side(d,inner)),lin(trim),hide,[-1,.2,0]);
  // a carpet between the doors, up to the foot of the dash
  if(hi)face([[1.500,.560],[1.560,.400],[1.640,.345],[1.850,.340],[2.050,.340],[2.250,.340],[2.450,.340],[2.560,.345]].map(([d,y])=>[0,.10,.30,.50,.545].map(x=>z([x,y+(x<.05?.045:x<.2?.040:0),d]))),lin(trim),C(.80,.02,.05),[0,1,-.1]);
  // the shelf behind the seat, and the wall that closes the boot off
  face([2.560,2.750,2.925].map(d=>[0,.5,1].map(t=>z([(WIDE(d)-.040)*t,.985,d]))),lin(trim),hide,[0,1,0]);
  face([0,.5,1].map(v=>range(pick(10,7,4,2),k=>{const p=shell(2.928,k,TOP(2.928)-.006);return z([p[0]*.985,mix(.985,Math.max(.985,p[1]),v),2.926]);})),lin(trim),hide,[0,0,-1]);
  // the screen: painted posts that widen towards the doors, and its foot
  const V=range(pick(5,4,2,1),v=>v);
  face(V.map(v=>{const p=S(1,v);return [[-.022,-.006],[.004,-.012],[.014,.012],[.008,.080]].map(([x,d])=>z([p[0]+x,p[1],p[2]+d]));}),...P,[1,0,0]);
  if(hi)face(V.map(v=>{const p=S(1,v);return [[-.022,-.006],[-.016,.030],[.008,.080]].map(([x,d])=>z([p[0]+x,p[1],p[2]+d]));}),...P,[-1,0,.2]);
  if(hi)for(const v of [.03,1])rod(range(close?8:4,u=>{const p=S(u,v);return p;}),v===1?.0200:.0120,...P,pick(8,6,4,4));
  face(range(pick(5,4,2,1),v=>range(pick(8,5,3,2),u=>z(S(u*.97,mix(.02,.98,v),.004)))),glass,GLASS,[0,.3,-1]);
 });
 if(hi)rod(range(4,v=>S(0,v,-.002)),.0110,...P,pick(8,6,4,4));
 if(close)for(const s of [-1,1])rod([[s*.06,cowl(1.42)+.012,1.405],[s*.30,1.180,1.452]],.0050,...chrome(kit),5);
 dye(boards,(x,y,d)=>x>.655&&d>1.400&&d<2.760&&y<.330)(ctx);
 // bumpers
 if(hi)twin(()=>{const sec=close?[[-.040,.004],[-.034,.020],[-.012,.030],[.012,.030],[.034,.020],[.040,.004],[.034,-.004]]:[[-.040,0],[0,.030],[.040,0]];
  for(const [s,d0,y0,w] of [[-1,-.066,.415,.800],[1,4.396,.430,.780]]){
   const path=u=>[w*u,y0-.012*unit((u-.75)/.25),d0-s*(.030*u**2+.150*unit((u-.62)/.38)**2)];
   grid(g,range(pick(18,12,6,3),u=>{const [x,y,d]=path(u),k=1-.55*unit((u-.86)/.14)**2;return sec.map(([h,o])=>[x+.3*o*unit((u-.7)/.3),y+h*k,dz(d+s*o)]);}),...chrome(kit),s>0);
   for(const [x,h] of [[.215,.088],[.350,.060]]){const p=path(x/w);g.loft([[-.020,.70],[0,1],[.030,1],[.048,.72]].map(([o,k])=>({x,z:dz(p[2]+s*(o+.018)),w:.040*k,bot:y0-h*k,top:y0+h*k,e:2.6})),{seg:pick(14,9,6,4),sub:1,c:kit.steel,m:kit.CHROME});}
   rod([[.300,y0,d0-s*.004],[.330,y0-.02,d0-s*.24]],.016,black,C(...SATIN),pick(7,5,4,4));}});
 void tint;void far;
};
// The cloth top: a taut roof from the head of the screen, blind quarters, a small window behind.
const HEAD=1.545,FOOT2=3.085,peak=(()=>{const p=[[HEAD,1.475],[1.70,1.505],[2.00,1.545],[2.30,1.556],[2.55,1.530],[2.75,1.455],[2.90,1.335],[3.02,1.190],[FOOT2,1.105]];return d=>{let i=0;while(i<p.length-2&&p[i+1][0]<d)i++;const q=j=>p[Math.max(0,Math.min(p.length-1,j))],[a,b]=[p[i],p[i+1]],s=j=>(q(j+1)[1]-q(j-1)[1])/(q(j+1)[0]-q(j-1)[0]),h=b[0]-a[0],t=unit((d-a[0])/h);return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};})();
const cloth=(c,lining='#2a2622')=>(ctx,kit)=>{
 const {g,dz,twin,hero,close,hi}=ctx,{range,grid,C,glass,GLASS}=kit,{rod}=shop(ctx,kit),face=facing(g,grid),pick=(a,b,e,f)=>hero?a:close?b:hi?e:f,K=lin(c),m=C(.78,.02,.05);
 const E=3.3,W=d=>WIDE(d)+.006+.004*smooth((d-2.3)/.2)-.030*(1-smooth((d-HEAD)/.35)),at=(d,k,l=0)=>{const T=peak(d),p=shell(d,k,T,W(d),E),q=[p[0],p[1],d];return [q[0]-l*Math.cos(k*Math.PI/2),q[1]-l*Math.sin(k*Math.PI/2),dz(d)];};
 const foot=d=>mix(1.408,BELT(d)+.004,smooth((d-2.045)/.300)),low=d=>{const r=unit((foot(d)-BELT(d))/(peak(d)-BELT(d)));return Math.asin(r**(E/2))*2/Math.PI;};
 const ds=[...range(pick(7,5,3,1),t=>mix(HEAD,2.045,t)),...range(pick(10,7,4,2),t=>mix(2.045,2.345,t)).slice(1),...range(pick(14,9,5,3),t=>mix(2.345,FOOT2,t)).slice(1)],ks=range(pick(16,11,6,3),t=>t);
 twin(()=>{
  face(ds.map(d=>{const a=low(d);return ks.map(t=>at(d,mix(a,1,t)));}),K,m,[.4,1,.1]);
  if(hi)face(ds.map(d=>{const a=low(d);return ks.map(t=>at(d,mix(a,1,t),.016));}),lin(lining),m,[-.4,-1,-.1]);
  // its back closes down on the deck
  {const e=ks.map(t=>at(FOOT2,t));face([e,e.map(p=>[p[0]*.985,p[1]-.075,p[2]+.012])],K,m,[0,.3,1]);}
  // the hem: over the screen, round the window, along the waist
  if(hi){const u=p=>[p[0],p[1],p[2]-dz(0)];rod(ks.map(t=>u(at(HEAD,mix(low(HEAD),1,t),.006))),.0110,K,m,pick(7,5,4,4));rod(ds.map(d=>u(at(d,low(d),.006))),.0095,K,m,pick(7,5,4,4));}
  // the seams of the cloth
  if(close)for(const d of [1.98,2.36])rod(ks.map(t=>{const p=at(d,mix(low(d),1,t),-.0005);return [p[0],p[1],p[2]-dz(0)];}),.0040,K.map(v=>v*.86),m,4);
 });
 // the small window behind
 const kx=(x,d)=>Math.acos(unit(x/W(d))**(E/2))*2/Math.PI,back=(u,v,l)=>{const x=.215*u,d=mix(2.800,2.930,v),p=at(d,kx(Math.abs(x),d),0);return [x,p[1]+l*.75,p[2]+l*.65];};
 face(range(pick(6,4,2,1),v=>range(pick(10,8,4,2),u=>back(2*u-1,v,.004))),glass,GLASS,[0,1,1]);
 if(hi){const n=pick(8,6,3,2),r=[...range(n,t=>[2*t-1,0]),...range(3,t=>[1,t]).slice(1),...range(n,t=>[1-2*t,1]).slice(1),...range(3,t=>[-1,1-t]).slice(1)];rod(r.map(([u,v])=>{const p=back(u,v,.004);return [p[0],p[1],p[2]-dz(0)];}),.0072,K,m,pick(6,5,4,4));}
};
// With the top down: its folds lie in a roll at the head of the deck.
const folded=c=>(ctx,kit)=>{const {twin,hero,close,hi}=ctx,{range,C}=kit,{rod}=shop(ctx,kit);
 twin(()=>rod(range(hero?18:close?12:hi?7:4,t=>{const d=mix(2.560,2.930,smooth(t*3)),k=unit((t-.16)/.84),p=shell(d,k,TOP(2.93)+.004);return [p[0]*mix(.985,.965,k),p[1]+.004,d];}),.0290,lin(c),C(...HIDE),hero?10:close?7:hi?5:4));};

// The bonnet of the 1940 Ford turns up at the cowl, over a flathead V8 with plated heads.
const HINGE=[7,0,TOP(1.355)-.016,1.352];
const flat=d=>{let q=d;return y=>{q=d;for(let i=0;i<5;i++)q=d-(lean(q,y)-q);return q;};};
const bonnet40=(kit,api)=>({coupe40(ctx){
 const {g,G,dz,paint,PAINT}=ctx,{C,CHROME,METAL,steel,black:ink,rubber,range,grid,pair,tint}=kit,{form,drum,pipe,rod,box}=api.tools(ctx),face=facing(g,grid),old=g.i.slice(),ext=[HINGE[1],HINGE[2],G.z0+HINGE[3],HINGE[0]+.5],at=new Map(),inner=[];
 const up=k=>{const o=k*17,x=Math.abs(g.v[o]),y=g.v[o+1],d=flat(g.v[o+2]-G.z0)(y);return d<1.3565&&y>=(d<.120?.768:BELT(d)-.0015)&&x<=WIDE(d)+.014;};
 g.i=[];const add=(k,f)=>{const o=k*17,row=g.v.slice(o,o+17);f?.(row);for(let j=0;j<4;j++)row[13+j]=ext[j];g.v.push(...row);return g.n++;};
 for(let t=0;t<old.length;t+=3){const ids=[old[t],old[t+1],old[t+2]];if(g.v[ids[0]*17+16]>.5||!ids.every(up)){g.i.push(...ids);continue;}
  g.i.push(...ids.map(k=>{let n=at.get(k);if(n===undefined)at.set(k,n=add(k));return n;}));if(g.v[ids[0]*17+9]===PAINT[0]&&alike(g.v.slice(ids[0]*17+6,ids[0]*17+9),paint))inner.push(ids);}
 // the lining of the lid
 const under2=new Map(),dull=tint(paint,.50),matt=C(.34,.06,.55);for(const ids of inner)g.i.push(...[ids[0],ids[2],ids[1]].map(k=>{let n=under2.get(k);if(n===undefined)under2.set(k,n=add(k,r=>{for(let j=0;j<3;j++){r[j]-=r[3+j]*.014;r[3+j]*=-1;r[6+j]=dull[j];}for(let j=0;j<4;j++)r[9+j]=matt[j];}));return n;}));
 // ribs under it, and the two arms that carry it
 api.moving(ctx,HINGE,()=>{const y=(d,k)=>shell(d,k,TOP(d)-.026,WIDE(d)-.022);pair(g,()=>{rod(range(14,t=>{const d=mix(.300,1.320,t);return y(d,.46);}),.0095,dull,matt,6);rod(range(14,t=>{const d=mix(.300,1.320,t);return y(d,.80);}),.0095,dull,matt,6);
  for(const d of [.420,.760,1.100])rod(range(6,k=>y(d,mix(.10,1,k))),.0085,dull,matt,6);rod([[.300,1.040,1.300],[.310,1.020,1.180],[.330,.985,1.080]],.010,steel,CHROME,6);});});
 // the bay: walls down from the waist, a firewall, a dark floor
 const body=tint(paint,.55),W=(d,l)=>l.map(([x,y])=>[Math.max(.06,WIDE(d)+x),y===null?.440:BELT(d)+y,dz(d)]);
 pair(g,()=>{face(range(14,t=>W(mix(.135,1.350,t),[[-.001,-.001],[-.014,.003],[-.032,-.012],[-.048,-.14],[-.060,null]])),body,matt,[-1,.3,0]);
  face([0,.5,1].map(v=>range(10,k=>{const p=shell(1.346,k,TOP(1.346)-.018);return [p[0]*.97,mix(.44,p[1],v),dz(1.346)];})),body,matt,[0,0,-1]);
  face([.135,.50,.90,1.350].map(d=>[0,1].map(s=>[s*(WIDE(d)-.050),.442,dz(d)])),ink,rubber,[0,1,0]);});
 const iron=C(.36,.75,.1),gloss=C(.16,.05,.89),plate=[steel,CHROME],dark=[.022,.023,.026],V8=lin('#8a9298');
 // radiator, fan and belt
 form(0,[[.300,.30,.480,.800],[.312,.330,.470,.812],[.352,.330,.470,.812],[.364,.30,.480,.800]],dark,gloss,{e:5,seg:18});form(0,[[.292,.27,.790,.850],[.304,.32,.784,.866],[.360,.32,.784,.866],[.372,.27,.790,.850]],...plate,{e:3.4,seg:18});drum([0,.866,.330],'y',[[.030,0],[.030,.016],[.022,.020],[.0005,.022]],...plate,16);
 for(let j=0;j<6;j++){const a=j*Math.PI/3,p=(r,b,e)=>[r*Math.cos(a+b),.660+r*Math.sin(a+b),dz(.412+e)];grid(g,[.030,.080,.125].map(r=>[p(r,-.20,.012),p(r,.20,-.012)]),lin('#c5342c'),gloss);}
 for(const [x,y,r] of [[0,.660,.040],[0,.520,.060],[-.120,.745,.036]])drum([x,y,.455],'z',[[.0005,-.022],[r*.8,-.020],[r,-.012],[r*.88,0],[r,.012]],...plate,18);
 pipe([[-.120,.782,.452],[.012,.700,.452],[.060,.520,.452],[-.050,.482,.452],[-.156,.735,.452],[-.120,.782,.452]],.0065,ink,rubber,24);
 // the block, its finned heads, intake, two carburettors under their cleaners
 form(0,[[.500,.20,.500,.700],[.520,.250,.470,.730],[1.060,.250,.470,.730],[1.080,.20,.500,.700]],V8,iron,{e:4,seg:18});
 pair(g,()=>{form(.142,[[.520,.120,.690,.755],[.534,.150,.680,.770],[1.056,.150,.680,.770],[1.070,.120,.690,.755]],...plate,{e:6,seg:16});
  for(let j=0;j<9;j++)box(.142,.774,.560+j*.058,.120,.012,.014,...plate);for(let j=0;j<4;j++){const d=.590+j*.135;drum([.150,.790,d],'y',[[.013,0],[.013,.020],[.008,.022],[.008,.040],[.0005,.042]],lin('#efe9dc'),gloss,8);pipe([[.150,.828,d],[.110,.862,d+.02],[.050,.842,mix(d,1.10,.7)],[.030,.800,1.130]],.0052,lin('#c5342c'),rubber,8);
   pipe([[.215,.640,d],[.260,.610,d+.02],[.268,.560,d+.08]],.022,V8,iron,6);}
  rod([[.268,.560,.600],[.272,.540,1.150],[.262,.500,1.310]],.026,V8,iron,8);
  pipe([[.110,.770,.520],[.130,.815,.440],[.110,.812,.372]],.019,ink,rubber,8);});
 form(0,[[.640,.10,.735,.790],[.660,.130,.730,.806],[.960,.130,.730,.806],[.980,.10,.735,.790]],lin('#a9adb0'),C(.30,.85,.15),{e:4,seg:16});
 for(const d of [.725,.895]){drum([0,.806,d],'y',[[.040,0],[.034,.020],[.034,.050],[.044,.056]],lin('#b8a36a'),METAL,16);drum([0,.862,d],'y',[[.030,-.002],[.076,.004],[.080,.012],[.080,.040],[.074,.050],[.020,.058],[.0005,.058]],...plate,24);}
 rod([[-.045,.840,.700],[-.052,.846,.910],[-.030,.900,1.330]],.0050,...plate,5);drum([0,.770,1.130],'y',[[.040,0],[.044,.050],[.030,.074],[.0005,.076]],ink,gloss,16);
 // battery, coil and horn on the firewall
 box(-.330,.800,1.250,.150,.130,.110,ink,C(...SATIN));for(const x of [-.375,-.285])drum([x,.866,1.250],'y',[[.013,0],[.013,.018],[.0005,.020]],...plate,8);drum([.300,.860,1.310],'z',[[.0005,-.090],[.026,-.088],[.026,.020]],ink,gloss,12);drum([.350,.800,1.270],'y',[[.040,-.080],[.044,.040],[.0005,.052]],lin('#b98d4e'),METAL,14);
}});
// The colour of the flames all over the nose and the crowns of the front wings, where the artwork can't lie.
const nose=c=>dye(c,(x,y,d)=>d<.50||x>.44&&d<1.02&&y>.40);
const ragtop={...coupe,openers:bonnet40};

// ==== the chopped coupe of 1941: a bright spear along the waist over a thin black line ====
const spear=(ctx,kit)=>{const {side,line,twin,hi,close}=ctx,{range,steel,CHROME,seal}=kit;if(!hi)return;
 const y=d=>mix(.985,1.048,smooth((d-1.50)/.22))-.030*smooth((d-3.2)/.45),n=close?22:12;
 twin(()=>{line(side,range(n,t=>{const d=mix(1.500,3.660,t);return [d,y(d)];}),.0135,steel,CHROME,.006);line(side,range(n,t=>{const d=mix(1.520,3.080,t);return [d,y(d)-.0200];}),.0055,black,seal,.004);
  line(side,[[2.960,y(2.96)-.018],[3.080,y(3.08)-.052],[3.200,y(3.2)-.018]],.0110,steel,CHROME,.005);});};

// ==== the sedan with flames ====
const wings11=(ctx,kit)=>{const {G,S,twin,hi,close}=ctx,Z=S.front+G.WB;
 strip((p,c)=>within(.60,.80,.70,.90,3.36,3.55)(p)||p.every(([x,y,d])=>{const a=Math.atan2(d-Z,y-G.rR),lead=smooth((-.75-a)/.87),X=.905-.215*lead**1.5-.030*smooth((a-.55)/.5),k=unit((x-.555)/(X-.555)),R=mix(.600,.470,k**2.2)+.050*lead;return x>.545&&x<X+.02&&Math.abs(Math.hypot(d-Z,y-G.rR-.030*lead)-R)<.030&&a>-1.75&&a<1.20;}))(ctx,kit);
 // the lamps go to the ends of the body
 const {drum}=shop(ctx,kit),n=close?16:7;twin(()=>{if(hi)drum([.440,.760,3.420],'z',[[.030,-.05],[.040,-.01],[.040,.004],[.033,.010]],kit.steel,kit.CHROME,n);drum([.440,.760,3.420],'z',hi?[[.033,.006],[.020,.016],[.0005,.020]]:[[.036,-.03],[.0005,.016]],[.62,.014,.012],kit.LIGHT,n);});};
const pipes32=(p,c,)=>within(.40,.60,.30,.46,.58,2.76)(p)&&c[4]>.5;
const otto=(ctx,kit)=>{const {twin,hero,close,hi,far,dz}=ctx,{C,range}=kit,{rod,drum}=shop(ctx,kit);
 recoat(ctx,0,(p,c)=>alike(c,lin('#c62a2c')),ctx.paint,ctx.PAINT);if(far)return;const silver=[lin('#b9bdc1'),C(.26,.90,.30)],n=hero?12:close?9:hi?6:4;
 twin(()=>{for(let j=0;j<4;j++){const d=.930+j*.150;rod([[.400,.560,d-.03],[.470,.520,d],[.535,.440,d+.055],[.560,.400,d+.115]],.040,...silver,n);if(close)drum([.5605,.399,d+.116],'z',[[.0005,-.02],[.030,-.018],[.036,.004]],black,kit.seal,n);}
  // the frame runs out ahead of the wheels and closes in a loop
  rod(range(close?10:6,t=>{const a=unit((t-.55)/.45)*Math.PI/2;return t<.55?[.330,.355,mix(.520,-.150,t/.55)]:[.330-.120+.120*Math.cos(a),.355,-.150-.120*Math.sin(a)];}),.030,ctx.paint,ctx.PAINT,n);
  rod([[.215,.355,-.270],[0,.355,-.270]],.030,ctx.paint,ctx.PAINT,n);if(hi)rod([[.330,.355,-.02],[.330,.470,.110]],.020,ctx.paint,ctx.PAINT,n);});
};

export const pack=donorPack([
 {pack:buick,car:'buick50',drop:planks,wheel:ribs,cars:{
  'hundred-54509':{...room('cream'),after:timber({wood:'#6b3d2a',line:'#4a281a',board:'#7a3a22',stripe:[[0,.030,'#e8792a']],roof:'#eeede6'})},
  '100-elwoody-18076':{...room('cream'),after:timber({wood:'#e6d5ab',line:'#c9a566',board:'#efece2',stripe:[[-.075,.016,'#c9302c'],[.075,.016,'#c9302c']],glass:'#3e6f5c'})},
  '100-20280-pink':{...room('cream'),open:true,after:timber({wood:'#e9d6aa',line:'#c79f5e',board:'#efe3c0',stripe:[[0,.020,'#d13a99']]})},
  '100-20280-red':{...room('tan'),open:true,after:timber({wood:'#e2c68c',line:'#b98a4a',board:'#efe3c0',stripe:[[0,.020,'#b7252d']]})},
  '100-56574-black':{...room('rose'),open:true,after:timber({wood:'#d9b27c',line:'#b07f45',board:'#17181b',stripe:[[0,.020,'#c42a7a']],glass:'#c0308a'})},
  '100-56574-purple':{...room('rose'),open:true,after:timber({wood:'#d9b27c',line:'#b07f45',board:'#5a1c7c',stripe:[[0,.020,'#d9b27c']],glass:'#c0308a'})},
  '100-21906-firewood':{...room('amber'),open:true,after:timber({wood:'#efdca2',line:'#d6b56c',board:'#6e2320'})},
  '100-27009-buick':{...room('cream'),open:true,after:timber({wood:'#efe2bd',line:'#cfae74',board:'#efe3c0',stripe:[[0,.020,'#643b73']]})}}},
 {pack:coupe,car:'coupe40',wheel:slotted,cars:{
  '100-b2252-aqua':{after:all(boot,hides('#a8322c'),waist(1.376,3.500))},'100-b2252-orange':{after:all(boot,hides('#26282b'),waist(1.376,3.500))}}},
 {pack:ragtop,car:'coupe40',wheel:steelies,after:boot,cars:{
  '100-56571-magenta':{open:true,after:all(hides('#b98d4e','#a57a40'),open40({}),cloth('#ead9a4'),waist())},
  '100-56571-yellow':{open:true,after:all(hides('#b98d4e','#a57a40'),open40({}),cloth('#ead9a4'),waist())},
  '100-26799-ford-orange':{open:true,after:all(hides('#b98d4e','#a57a40'),open40({}),cloth('#efe6cd'),waist(),nose('#6a2a86'))},
  '100-26799-ford-blue':{open:true,after:all(hides('#d8d4c8','#b9b5aa'),open40({trim:'#d8d4c8'}),cloth('#f0eee8'),waist())},
  '100-22330-ford40':{open:true,after:all(hides('#b98d4e','#a57a40'),open40({}),cloth('#f0eee8'),waist())},
  '100-29786-ford40-yellow':{open:true,after:all(hides('#b98d4e','#a57a40'),open40({}),cloth('#1c1d20'),waist(),nose('#f2d02c'))},
  'hundred-54522':{open:true,shape:{cabin:{solo:true}},after:all(hides('#efeee4','#efeee4'),benches,open40({trim:'#efeee4',boards:'#8b9694'}),folded('#cf2527'),waist(),nose('#d02a22'),white(.070,.026))}}},
 {pack:low,car:'dragger',wheel:{...slotted,holes:undefined},after:spear,cars:{'100-b2254-green':room('cream'),'100-b2254-red':room('cream')}},
 {pack:vicky,car:'vicky32',wheel:slotted,after:all(strip((p,c)=>engineBay(p)||wings32(p)||alike(c.slice(0,3),[.72,.016,.020])),wings11,bonnet32,strip(pipes32),otto,dye('#141518',(x,y,d,n)=>d<1.045?y>1.000||n>.6&&y>.97:y>1.118)),cars:{'100-b2253-blue':{},'100-b2253-red':{}}},
]);
void over;
