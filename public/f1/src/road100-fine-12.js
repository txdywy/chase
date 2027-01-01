// Gassers, timbered estates, endurance racers and show rods of the 100% series on the hand-drawn bodies that the garage has for the same
// cars: the Willys of 1941, the Ford estate, the short-tailed racer of 1970, the Red Baron, Twin Mill, the chopped Mercury with covered
// hind wheels and the turbocharged coupe of the seventies. From photographs of the castings; no scans, no third-party meshes, no marks.
import {pack as gasser} from './road22d.js?v=2';
import {pack as timbered,FORM03C} from './road03c.js?v=3';
import {pack as racer} from './road13d.js?v=2';
import {pack as baron} from './road09h.js?v=2';
import {pack as mill} from './road02e.js?v=2';
import {pack as sled} from './road08p.js?v=3';
import {pack as flatsix} from './road26b.js?v=3';
import {lin} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
import {facing} from './road21forms.js?v=1';
import {alike,recoat,sift} from './road100-fine.js?v=1';
import {donorPack,inside} from './road100-donor.js?v=3';
import {mix,INK,seats,five,redLine} from './road100-trim.js?v=1';
import {all,strip,white} from './road100-fine-9.js?v=3';

const shop=(ctx,kit)=>clubTools(kit).shop(ctx),SATIN=[.42,.1,.35],any=(...f)=>(p,c,kit)=>f.some(q=>q(p,c,kit));

// ==== the timbered estate: closed bonnet, no boards on the roof, the casting's own shades of timber, a bright gilled guard on the rear wing ====
const PALE=[.760,.440,.165],BROWN=[.340,.100,.026],CREAM=[.800,.660,.400],STRAP=[.270,.280,.300];
const boards=(p,c)=>alike(c,CREAM.concat(c.slice(3)))&&p.every(q=>q[1]>1.70)||[STRAP,STRAP.map(v=>v*.5)].some(s=>alike(c.slice(0,3),s))||p.every(([x,y,d])=>y>1.83&&x>.05&&x<.76&&d>2.1&&d<4.1)&&alike(c.slice(0,3),[.40,.20,.06])||p.every(([x,y])=>x>.69&&y>1.55&&y<1.90)&&alike(c.slice(0,3),[.42,.43,.45])||p.every(([x,y,d])=>y>1.905);
const {over,lean,HOLE,HALF,EAVE}=FORM03C;
const estate=({board,roof,room='#d8cfbe'})=>(ctx,kit)=>{
 const {g,G,dz,paint,PAINT,hero,close,hi,far,twin}=ctx,{C,range,grid}=kit,face=facing(g,grid),{rod}=shop(ctx,kit);
 // (the lid is flagged before anything is left out, for the donor counts its corners)
 if(hero)for(let i=ctx.frame[0];i<ctx.frame[1];i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=FORM03C.TOP(1.330)-.006;g.v[o+15]=G.z0+1.334;g.v[o+16]=7.5;}
 const own=c=>c[3]===PAINT[0]&&Math.abs(c[4]-PAINT[1])<.002&&(alike(c.slice(0,3),paint)||alike(c.slice(0,3),paint.map(v=>v*.45)));
 // (what stands up through the lid goes, and the dark walls of its hole)
 strip((p,c,k)=>boards(p,c)||p.every(([x,y,d])=>d>.30&&d<1.36&&x<.60&&y>over(Math.min(1.33,Math.max(.22,d)),1)[1]-.012&&y>1.10)&&!own(c)||p.every(([x,y,d])=>x<HALF+.04&&d>HOLE[0]-.03&&d<HOLE[1]+.03&&y>1.15)&&!own(c))(ctx,kit);
 {const e=.0015,ds=range(hero?10:close?7:hi?4:2,t=>mix(HOLE[0]-.012,HOLE[1]+.012,t)),v=g.n,n=hero?10:close?7:hi?4:2;
  const skin=(l,c,m,u)=>twin(()=>face(ds.map(d=>range(n,t=>{const x=(HALF+.012)*t,w=FORM03C.WIDE(d),q=FORM03C.POWER?.(d)||2.4;void q;let a=0,b=1;for(let i=0;i<22;i++){const k=(a+b)/2;if(over(d,k)[0]>x)a=k;else b=k;}const p=over(d,(a+b)/2);void w;return [x,p[1]+l,dz(lean(d,p[1]))];})),c,m,u));
  skin(e,paint,PAINT,[0,1,0]);if(hero)skin(-.016,paint.map(q=>q*.45),PAINT,[0,-1,0]);
  if(hero)for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=FORM03C.TOP(1.330)-.006;g.v[o+15]=G.z0+1.334;g.v[o+16]=7.5;}}
 // the frame of the screen is painted, the roof is black cloth
 const front=([x,y,d])=>d<1.78&&y>1.15&&!(x>.655&&d>1.52+.75*(y-1.262));
 recoat(ctx,0,(p,c)=>alike(c,PALE)&&front(p),paint,PAINT);recoat(ctx,0,(p,c,m)=>alike(c,paint)&&m[0]===PAINT[0]&&p[1]>EAVE-.09&&p[2]>1.62,lin(roof||'#17181a'),C(.62,.04,.12));
 recoat(ctx,0,(p,c)=>alike(c,PALE),lin('#c98420'),C(.30,.02,.60));recoat(ctx,0,(p,c)=>alike(c,BROWN),lin(board||'#7a2f2e'),C(.34,.02,.50));recoat(ctx,0,(p,c)=>alike(c,[.110,.062,.030]),lin(room),C(.55,.03,.05));
 if(far)return;
 twin(()=>{if(hi)for(let j=0;j<(close?8:4);j++){const y=.400+j*(close?.034:.068);rod([[.868,y,2.985-(y-.40)*.18],[.892,y,3.045-(y-.40)*.16]],.0125,kit.steel,kit.CHROME,close?6:4);}
  if(hi)rod(range(close?10:5,t=>{const d=mix(3.18,4.26,t);return [.905-.030*Math.abs(2*t-1)**3,.800-.020*t,d];}),.0110,kit.steel,kit.CHROME,close?6:4);});
};
const lifting={...timbered,openers:()=>({woody40(){}})};

// ==== the short-tailed racer ====
const ORANGE=[1,.19,.018],red=(ctx,kit)=>recoat(ctx,0,(p,c)=>alike(c,ORANGE)&&p[1]<.30,lin('#e8582a'),ctx.PAINT);

// ==== the lead sled: no whitewalls, a bright strip along the sill, a scallop of a guard ahead of the hind wheel ====
const fence=(ctx,kit)=>{const {side,line,twin,hi,close}=ctx;if(!hi)return;twin(()=>{line(side,kit.range(close?12:6,t=>[mix(1.200,3.150,t),.236]),.0170,kit.steel,kit.CHROME,.006);
 for(let j=0;j<(close?4:2);j++){const d=2.700+j*(close?.085:.17),y=.470-j*(close?.040:.08);line(side,[[d,y],[d+.060,y-.006],[d+.095,y-.060]],.0140,kit.steel,kit.CHROME,.006);}});};

// ==== the turbocharged coupe: the open car's hoop and its lift-out panel are gone ====
const hoops=(p,c)=>p.every(([x,y,d])=>y>.865&&d>1.36&&d<2.86&&x>.02)&&!(c[3]===5)&&c[0]<.03&&c[1]<.03||p.every(([y])=>false);

// ==== the gasser: one colour all over, plated wheels; a low ribbed blower that just clears the lid in place of the tall scoop ====
const snorkel=p=>p.every(([x,y,d])=>x<.40&&y>1.285&&d>.40&&d<1.330);
const lowBlower=(ctx,{CHROME,METAL,steel,C})=>{const {g,dz,hero,close,hi,far}=ctx,y=1.250;
 g.loft([[.830,.250,.080],[.842,.290,.094],[1.150,.290,.100],[1.166,.250,.084]].map(([d,w,h])=>({x:0,z:dz(d),w,bot:y-.10,top:y+h,e:5})),{seg:far?6:hero?22:close?14:6,sub:1,c:steel,m:CHROME});if(!hi)return;
 for(let j=0;j<(close?7:2);j++)g.box((j-(close?3:.5))*(close?.038:.12),y+.101,dz(.996),close?.016:.034,.018,.270,steel,CHROME);
 if(close)g.box(0,y+.045,dz(.826),.190,.050,.010,[.008,.009,.010],C(.42,.1,.35));void METAL;};

const chromed={tone:'#d3d5d6',cap:'#dfe1e2'},onecolour=(ctx,kit)=>{recoat(ctx,0,(p,c)=>alike(c,[.86,.85,.82]),ctx.paint,ctx.PAINT);
 // (fewer of the rails under the floor on the road)
 if(ctx.hi&&!ctx.close)strip(p=>p.every(([x,y,d])=>x<.42&&y<.42&&d>1.30&&d<2.90))(ctx,kit);};
// (a bright strip from the nose along the waist to the hind wing, white class letters and a number on the blind quarter of the roof)
const sided=(ctx,kit)=>{const {CHROME,steel,C}=kit,{g,hi,close,far,pane,twin,line,side}=ctx;if(far)return;const {letters}=clubTools(kit),white=lin('#f1ecdf'),m=C(.30,.04,.62);
 twin(()=>line(side,close?[[1.380,1.128],[1.90,1.122],[2.40,1.112],[2.90,1.090]]:[[1.380,1.128],[2.90,1.090]],.0150,steel,CHROME,.012));void hi;if(!close)return;
 for(const s of [-1,1]){const at=(x,y,l)=>{const p=pane(2.590-s*x,y);return [s*(p[0]+.020+l),p[1],p[2]];};letters(g,at,'36',.020,1.345,.200,.150,white,m,{pen:.17,lift:.002});if(close){letters(g,at,'AG',-.165,1.392,.070,.052,white,m,{pen:.16,lift:.002});letters(g,at,'S',-.165,1.310,.066,.040,white,m,{pen:.16,lift:.002});}}};
// (no words on its tyres)
const plainTyres=ctx=>{if(ctx.close)sift(ctx,0,(p,c)=>c[0]>.4&&c[1]>.4&&p.every(([x,y,d])=>{const r=Math.hypot(y-ctx.G.rR,d-ctx.S.front-ctx.G.WB);return Math.abs(x)>.55&&r>.27&&r<ctx.G.rR+.01;}));};
// (black walls where the donor's tyres have white or red ones)
const black=c=>(ctx,kit)=>recoat(ctx,0,(p,q)=>alike(q,c),[.030,.031,.033],kit.C(.72,.02,.04));
const cab=(a,b)=>seats(a,b);
export const pack=donorPack([
 {pack:gasser,car:'willys',drop:snorkel,after:lowBlower,cars:{'100-29784-mazmanian':{open:true,wheel:{holes:[.087,.014,1],dish:.031,front:{...gasser.wheels.willys.front,...chromed,holes:[.066,.012,1],dish:.011}},shape:{cabin:{paint:undefined}},after:all(onecolour,plainTyres,sided)},'100-54552':{open:true,wheel:{front:{...gasser.wheels.willys.front,...chromed}},shape:{cabin:{paint:undefined}},after:onecolour}}},
 {pack:lifting,car:'woody40',wheel:five,cars:{'hundred-54525':{open:true,after:all(estate({board:'#7a2f3a',room:'#a8341f'}),black([.93,.92,.88]))},'100-29687-woody-red':{open:true,after:all(estate({}),black([.93,.92,.88]))},'100-29687-woody-blue':{open:true,after:all(estate({}),black([.93,.92,.88]))}}},
 {pack:racer,car:'k917',wheel:{cap:'#c8cacb'},cars:{'100-19486-917':{open:true,after:red},}},
 {pack:{...racer,features:kit=>{const own=racer.features(kit);return {...own,k917:ctx=>own.k917(ctx,{band:false})};}},car:'k917',wheel:{cap:'#c8cacb'},cars:{'100-54539':{open:true}}},
 {pack:baron,car:'redbaron',cars:{'100-53815-red-baron':{after:black([.72,.016,.020])}}},
 {pack:mill,car:'twinmill',cars:{'100-53815-twin-mill':{}}},
 {pack:sled,car:'purple',wheel:{...five,wall:undefined},after:fence,cars:{'100-b2275-magenta':{shape:cab('#e6e3da','#cfcac0')},'100-b2275-orange':{shape:cab('#e6e3da','#cfcac0')}}},
 {pack:flatsix,car:'targa',shape:{...seats('#1b1c1e','#26272a'),cabin:{targa:undefined,quarter:2.800}},wheel:{matt:false,count:8,width:.024,bright:true,cap:'#8b8d90',tone:'#d6d8d9',taper:[1.1,1,1,1.3]},drop:hoops,cars:{'100-56575-silver':{open:true},'100-56575-yellow':{open:true}}},
]);
void any;void inside;void INK;void redLine;void white;
