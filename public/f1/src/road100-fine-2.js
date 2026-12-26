// Twenty-six pony cars of the 100% series on the hand-drawn bodies that the garage has for the same cars: the Camaros of 1969 (one racer,
// four for the strip) and of 1968, the Mustangs of 1967 and 1970, the Cougar of 1968. Each in the trim of the casting: its stance, wheels
// and lamps, its scoops and what stands on its bonnet. From photographs of the castings; no scans, no third-party meshes, no makers' marks.
import {pack as coupe69} from './road24b.js?v=1';
import {pack as pony67} from './road22.js?v=1';
import {pack as fast67} from './road20.js?v=1';
import {pack as cat68} from './road10l.js?v=3';
import {lin} from './mesh.js?v=5';
import {alike,recoat} from './road100-fine.js?v=1';
import {donorPack,inside} from './road100-donor.js?v=1';

const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),bump=(v,w)=>Math.exp(-((v/w)**2));
const seats=(a,b=a)=>({trimming:[a,b,true]}),INK=lin('#151719'),DEEP=[.004,.005,.007];
const five={count:5,width:.036,lip:.027,twist:0,dish:.026,polished:true,bright:true,hub:true,taper:[1.30,.90,.86,1.16],tone:'#c9cccd',cap:'#dcdedd'};
const slots={count:5,width:.046,lip:.036,twist:0,dish:.022,polished:true,bright:true,hub:true,taper:[.70,.86,1.04,1.34],tone:'#d6d8d7',cap:'#c9cac8'};
const redLine=(p,c)=>alike(c.slice(0,3),[.66,.020,.016])||alike(c.slice(0,3),[.72,.016,.020]);

// ---- parts that several castings share ----
// A lip across the tail in the car's own colour: it leaves the deck at d0 and stands h above it at d1.
const lip=(d0,d1,x1,h,far=0)=>(ctx,{range,grid})=>{
 const {g,paint,PAINT,bonnet,dz,twin,hero,close,hi}=ctx,n=hero?20:close?13:hi?7:3;
 twin(()=>{const at=x=>{const e=smooth((x-x1+.16)/.16),H=h*(1-.72*e),b=d=>bonnet(d,x)[1],m=mix(d0,d1,.5);return [[d0,b(d0)-.002],[m,b(m)+H*.30],[mix(d0,d1,.85),b(d1)+H*.82],[d1,b(d1)+H],[d1+.012,b(d1)+H-.006],[d1+.016+far,b(d1)+H*.45],[d1+far,b(d1)-.05]].map(([d,y])=>[x,y,dz(d)]);};
  grid(g,range(n,t=>at(mix(0,x1,t))),paint,PAINT);
  const p=at(x1),q=p.reduce((a,v)=>a.map((k,i)=>k+v[i]/p.length),[0,0,0]);grid(g,[[...p,p[0]],[...p,p[0]].map(()=>q)],paint,PAINT);});
};
// A post in the body's colour, or bright, that parts the side window.
const post=(d0,d1,lean,foot,c)=>(ctx,{range,grid,CHROME,steel})=>{
 const {g,paint,PAINT,pane,rail,twin,far,hi,close}=ctx,N=close?8:hi?5:3;if(far)return;
 const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030;
 twin(()=>grid(g,range(N,t=>[0,.12,.5,.88,1].map((u,j)=>{const d=mix(d0,d1,u)-lean*t;return P(d,mix(foot-.03,T(d),t),j%4?.013:.003);})),c||steel,c?PAINT:CHROME,false));void paint;
};
// A scoop let on to the flank or the rear pillar: it stands l proud at its mouth, which looks forward, and runs out behind.
const pod=(f,[d0,d1],[a0,a1],[b0,b1],l)=>(ctx,{range,grid,grille})=>{
 const {g,paint,PAINT,twin,hero,close,hi}=ctx;if(!hi)return;const n=close?(hero?12:8):4,m=close?8:4,F=f(ctx);
 const at=(u,v)=>{const d=mix(d0,d1,u),y0=mix(a0,a1,u),y1=mix(b0,b1,u),k=Math.min(1,Math.min(v,1-v)/.14);return F(d,mix(y0,y1,v),.002+l*smooth(k)*(1-unit((u-.10)/.90)**1.6));};
 twin(()=>{grid(g,range(n,u=>range(m,v=>at(u,v))),paint,PAINT);
  grid(g,[range(m,v=>at(0,v)),range(m,v=>F(d0+.004,mix(a0,b0,v),.001))],DEEP,grille);});
};
const flank=ctx=>ctx.side,pillar=ctx=>(d,y,l)=>{const p=ctx.pane(d,Math.min(y,ctx.rail(d)[1]-.01));return [p[0]+l,p[1],p[2]];};
// A round lamp: a bright ring, a clear lens.
const lamp=(x,y,r,l=.010)=>(ctx,{LENS,CHROME,steel,range,grid})=>{
 const {g,prow,twin,close,hero,hi,far}=ctx,n=close?(hero?26:16):hi?10:6,rings=far?[[.0005,1,0,[.78,.80,.82],LENS]]:[[.84,1.14,0,steel,CHROME],[.80,.90,.012,steel,CHROME],[.30,.84,.009,[.76,.78,.80],LENS],[.0005,.32,.014,[.90,.91,.92],LENS]];
 twin(()=>{for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>prow(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m);});
};
// A flat scoop in one piece on the bonnet: w half wide, open ahead.
const hump=(d0,d1,w,h,{x=0,c,m,k=1}={})=>(ctx,{C,range,grid,grille})=>{
 const {g,paint,PAINT,bonnet,dz,hero,close,hi,far}=ctx,ink=c||paint,mat=m?C(...m):PAINT,sec=[[-1.06,-.05],[-1,.62],[-.92,.92],[-.70,1],[0,1.04],[.70,1],[.92,.92],[1,.62],[1.06,-.05]],n=close?(hero?14:9):hi?5:2;
 const at=(u,[a,q],z=0)=>{const d=mix(d0,d1,u),X=x+a*w*mix(1,k,u),H=h*smooth(Math.min(1,u/.05+.80))*(1-smooth((u-.55)/.45)*.94);return [X,bonnet(d,Math.abs(X))[1]+H*q,dz(d+z)];};
 const all=()=>{grid(g,range(n,u=>sec.map(s=>at(u,s))),ink,mat,true);if(!far)grid(g,[sec.map(s=>at(0,s)),sec.map(([a,q])=>at(0,[a*.90,q*.72+.04],.002)),sec.map(([a,q])=>at(0,[a*.86,q*.5],.05))],DEEP,grille,true);};
 if(x)ctx.twin(all);else all();
};

// ---- 1969 for the strip: two carburettors under a bright scoop stand through the bonnet, a hoop behind the seats, a bar on small wheels ----
const HOLE={start:.760,end:1.210,half:()=>.176,open:.50};
const stack=(d,Y)=>(ctx,{CHROME,METAL,C,lin,range,grid,grille})=>{
 const {g,hero,close,hi,far,bonnet,dz}=ctx,steel=lin('#dededb'),y=bonnet(d,0)[1]+Y,box=(x,h,o,w,t,l,c=steel,m=CHROME)=>g.box(x,h,dz(d+o),w,t,l,c,m);
 if(hi){box(0,y-.150,0,.25,.13,.34,lin('#b9bbba'),METAL);for(const o of [-.095,.095]){box(0,y-.045,o,.20,.090,.150);if(close)for(const s of [-1,1])g.lathe([s*.112,y-.045,dz(d+o)],[[.030,-.02],[.030,.012],[.018,.018],[.0005,.018]],{axis:'x',segs:hero?12:8,c:steel,m:CHROME});}}
 // (the scoop: a wide mouth looking ahead, rounded off behind)
 g.loft([[-.225,.86,.010,.088],[-.215,1,.002,.100],[-.10,1.02,.002,.118],[.04,.96,.004,.116],[.14,.80,.008,.096],[.20,.52,.016,.066],[.222,.14,.026,.042]].map(([o,k,b,t])=>({z:dz(d+o),x:0,w:.340*k,bot:y+b,top:y+t,e:3.2})),{seg:far?8:hero?22:close?18:12,sub:1,c:steel,m:CHROME});
 if(hi)grid(g,[[-.150,.150]].flatMap(([a,b])=>[.022,.086].map(h=>range(4,t=>[mix(a,b,t),y+h,dz(d-.2275)]))),INK,C(.42,.1,.35),true);void grille;
};
const strip69=cage=>(ctx,{CHROME,METAL,steel,lin})=>{
 const {g,hi,close,hero,dz,far}=ctx,rod=(p,r,c=steel,m=CHROME)=>g.tube(p.map(([x,y,d])=>[x,y,dz(d)]),r,r,{sides:hero?10:close?7:4,c,m,up:[0,1,0]});
 if(hi){const c=lin(cage);rod([[-.56,.72,2.86],[-.50,1.02,2.84],[-.40,1.160,2.82],[0,1.185,2.82],[.40,1.160,2.82],[.50,1.02,2.84],[.56,.72,2.86]],.020,c,CHROME);rod([[-.47,.80,2.87],[.36,1.150,2.83]],.017,c,CHROME);for(const s of [-1,1])rod([[s*.40,1.150,2.83],[s*.42,1.02,3.16],[s*.44,.86,3.44]],.017,c,CHROME);}
 if(!far)for(const s of [-1,1]){rod([[s*.36,.330,3.30],[s*.30,.250,4.10],[s*.22,.120,4.93]],.017);if(hi)rod([[s*.33,.420,3.62],[s*.26,.185,4.52]],.012);
  g.lathe([s*.22,.075,dz(4.95)],[[.0005,-.022],[.050,-.020],[.056,-.010],[.056,.010],[.050,.020],[.0005,.022]],{axis:'x',segs:hero?18:close?12:8,c:[.030,.031,.034],m:METAL});}
};
// (the front of the racing model is bright from corner to corner: a fine lattice, no black blade under it)
const lattice=(ctx,{CHROME,steel})=>{
 const {line,twin,prow,close,hi,hero}=ctx;if(!hi)return;
 twin(()=>{for(let j=0;j<(close?6:3);j++){const y=.500+j*(close?.028:.056);line(prow,[[-.01,y],[.560,y]],.0070,steel,CHROME,.014);}for(let j=0;j<(hero?12:close?8:4);j++){const x=.022+j*(hero?.046:close?.069:.138);line(prow,[[x,.486],[x,.654]],.0060,steel,CHROME,.013);}});
};
const chin=(p,c)=>inside([0,.95,.150,.192,-.10,.60])(p)||inside([.30,.64,.240,.365,-.10,.25])(p),bars=(p,c)=>[.036,.050].some(k=>Math.abs(c[0]-k)<.0005)&&p.every(q=>q[2]<.2&&q[1]>.48&&q[1]<.66),vents=(p,c)=>p.every(([x,y,d])=>x>.140&&x<.270&&d>.965&&d<1.300&&y>.60);

// ---- 1968: round lamps in the ends of a black grille, plain tyres ----
const face68=(ctx,kit)=>{
 const {C,grille,steel,CHROME}=kit,{blob,line,twin,prow,hero,close,hi,far}=ctx;
 twin(()=>{blob(prow,[[-.02,.498,.706],[.670,.498,.706],[.722,.506,.698]],DEEP,grille,.024,{n:hero?20:close?12:6,across:3,r0:0,r1:.014,rim:far?null:[.006,steel,CHROME,.026]});
  if(hi)for(let j=0;j<(close?6:3);j++)line(prow,[[-.01,.524+j*(close?.031:.062)],[.540,.524+j*(close?.031:.062)]],.0050,[.050,.052,.058],C(.42,.1,.35),.030);
  if(hi)blob(prow,[[.330,.560,.590],[.440,.560,.590]],[.70,.71,.72],C(.30,.80,.20),.034,{n:6,across:2,r0:.006,r1:.006});});
 lamp(.628,.602,.074,.032)(ctx,kit);
};
const pyramids=(p,c)=>alike(c.slice(0,3),[.10,.104,.112])&&p.every(q=>q[1]>.48&&q[1]<.72&&q[2]<.4),ring68=(p,c)=>c[0]>.2&&p.every(([x,y,d])=>x<.070&&y>.640&&y<.785&&d>4.50);

// ---- 1967: the tail comes down to the height of the nose, the deck lies level; what hangs under the donor stays behind ----
const level67={
 body:[[0,.832,.776,.846],[.05,.850,.790,.862],[.18,.874,.806,.878],[.42,.905,.832,.888],[.80,.934,.862,.895],[1.20,.954,.886,.893],[1.55,.966,.904,.888],[2.10,.940,.910,.880],[2.60,.938,.920,.884],[2.80,.946,.934,.892],[2.95,.956,.950,.900],
  [3.10,.972,.966,.908],[3.30,.992,.976,.912],[3.54,1.004,.980,.914],[3.85,1.004,.976,.905],[4.10,.990,.966,.893],[4.30,.968,.950,.880],[4.44,.945,.934,.870],[4.520,.926,.918,.860]],
 tail:[[.270,.160],[.330,.080],[.410,.036],[.520,.028],[.620,.026],[.760,.016],[.860,.004],[.918,.012]],
 roof:[[1.66,1.052],[1.80,1.178],[1.92,1.262],[2.03,1.308],[2.30,1.328],[2.60,1.324],[2.88,1.296],[3.10,1.250],[3.30,1.196],[3.60,1.112],[3.88,1.030],[4.02,.990]],
 hem:(d,open)=>Math.max(open,mix(.050,0,smooth(d/.35)),.110*smooth((d-3.90)/.60)),floor:d=>mix(.260,.320,smooth((d-3.75)/.4)),
};
const under67=(p,c)=>redLine(p,c)||p.every(([x,y,d])=>y<.345&&x>.70&&d>1.33&&d<1.72)||p.every(([x,y,d])=>x<.62&&y<.60&&d>2.8&&d<4.3)||p.every(([x,y,d])=>y>.90&&x<.31&&d>.42&&d<1.10);
const face500=(ctx,kit)=>{ // the wide dark mouth of the big-engined car, two lamps side by side in its middle
 const {C,grille}=kit,{blob,line,twin,prow,hero,close,hi}=ctx;
 twin(()=>{blob(prow,[[-.02,.476,.668],[.560,.476,.664],[.612,.486,.650],[.630,.520,.620]],DEEP,grille,.036,{n:hero?22:close?13:6,across:4,r0:0,r1:.022,rim:[.010,ctx.paint,ctx.PAINT,.040]});
  if(hi)for(let j=0;j<(close?7:3);j++)line(prow,[[-.01,.500+j*(close?.024:.050)],[.570,.500+j*(close?.024:.050)]],.0045,[.040,.042,.047],C(.42,.1,.35),.041);});
 lamp(.094,.572,.066,.044)(ctx,kit);
};
const tail500=(ctx,kit)=>{ // one long lamp a side in a dark frame
 const {red,LIGHT,seal,tint,steel,CHROME}=kit,{blob,line,twin,stern,hero,close,hi,paint}=ctx;
 twin(()=>{blob(stern,[[.250,.660,.790],[.700,.660,.790],[.735,.668,.782]],red,LIGHT,.012,{n:hero?16:close?10:5,across:4,r0:.012,r1:.018,rim:[.010,steel,CHROME,.012]});if(hi)for(const x of [.405,.560])line(stern,[[x,.668],[x,.782]],.0060,tint(paint,.3),seal,.018);});
};
const threeLamps=(p,c,kit)=>alike(c.slice(0,3),kit.red)&&p.every(([x,y,d])=>x>.50&&y>.62&&y<.84&&d>4.3);
const mouth67=(p,c)=>p.every(([x,y,d])=>x<.145&&y>.50&&y<.63&&d<.05);
const louvres=(ctx,{range,CHROME,steel,tint,seal})=>{ // nine ribs in the rear pillar, two bright slots ahead of the wheel, a bright edge round each lamp
 const {line,twin,side,stern,close,hi,paint,PAINT,blob}=ctx;if(!hi)return;const f=pillar(ctx);
 twin(()=>{for(const x of [.548,.640,.732])line(stern,[[x-.028,.648],[x-.028,.806],[x+.028,.806],[x+.028,.648],[x-.028,.648]],.0075,steel,CHROME,.024);
  for(let j=0;j<(close?9:6);j++){const d=3.02+j*(close?.040:.064);line(f,range(3,t=>[d-.05*t,mix(1.035-.022*j*(close?1:2)*.3,1.150-.020*j*(close?1:2)*.75,t)]),.0100,paint,PAINT,.012);if(close)line(f,range(3,t=>[d+.013-.05*t,mix(1.035-.0066*j,1.150-.015*j,t)]),.0050,tint(paint,.25),seal,.006);}
  for(const y of [.660,.745])blob(side,[[2.810,y-.028,y+.028],[2.830,y-.034,y+.034],[2.930,y-.034,y+.034],[2.945,y-.028,y+.028]],[.60,.61,.62],CHROME,.012,{n:6,across:3,r0:.010,r1:.010,rim:[.005,steel,CHROME,.010]});});
};

// ---- 1970: a slim flank and arches flush with it, the lamps, the wing and the scoop of the big-engined car ----
const slim70=(d,y,{w,t,top,axles})=>{
 let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.075-q)/.060)*smooth((top-.010-y)/.09));});
 const c=y-.640,hollow=.020*smooth((d-3.05)/.10)*(1-smooth((d-3.30)/.30))*bump(y-.735,.085);
 return w-.012+(c>0?.012*Math.exp(-c/.08):.012*bump(c,.12))-.046*t**2.4-hollow+o;
};
const shape70={arches:[[.372,.012,0,1],[.384,.012,0,1]],sideWidth:slim70,cabin:{chrome:true}};
const pins=(p)=>p.every(([x,y,d])=>x>.38&&x<.48&&d>.28&&d<.38&&y>.70),plaque=(p,c)=>alike(c.slice(0,3),[.86,.87,.88])&&p.every(([x,y,d])=>x<.23&&y>.575&&y<.715&&d>4.55);
const straps=(p,c)=>alike(c.slice(0,3),[.40,.41,.42])&&p.every(q=>q[1]>.90),clips=(p,c,kit)=>c[3]===kit.CHROME[0]&&p.every(([x,y,d])=>y>.92&&(d<2.25&&d>1.55||d>2.6));
const back70=(p,c,kit)=>pins(p)||plaque(p,c)||straps(p,c)||clips(p,c,kit);
const scoop70=hump(.700,1.270,.225,.066,{c:INK,m:[.42,.1,.35],k:.92}),scooped={after:(ctx,kit)=>{if(!ctx.hero)scoop70(ctx,kit);},bay:(ctx,kit,{moving})=>moving(ctx,[7,0,.905,1.468],()=>scoop70(ctx,kit))},trim70=post(3.010,3.040,.030,.905);

// ---- the cat of 1968: a fabric roof, two small scoops, a lip that sweeps up from the deck, black pipes behind the front wheel ----
const scoop68=(p)=>p.every(([x,y,d])=>x<.36&&d>.60&&d<1.36&&y>.905),line68=(p,c,kit)=>c[3]===kit.CHROME[0]&&p.every(([x,y,d])=>x>.80&&d>.12&&d<4.62&&(y<.45||Math.abs(Math.hypot(d-.860,y-.318)-.392)<.035||Math.abs(Math.hypot(d-3.679,y-.318)-.396)<.035||d>1.34&&d<1.57&&y>.54&&y<.67));
const upright68=(p,c,kit)=>inside([.82,2,.88,1.06,1.65,1.90])(p)||c[3]===kit.CHROME[0]&&p.every(([x,y,d])=>x>.45&&y>.95&&y<1.262&&d>2.895&&d<2.955);
const stubs=(ctx,{C})=>{
 const {g,dz,twin,close,hi,hero}=ctx;if(!hi)return;const satin=C(.42,.1,.35);
 twin(()=>{for(let j=0;j<(close?4:3);j++){const d=1.330+j*(close?.080:.115);g.tube([[.740,.262,dz(d-.040)],[.830,.240,dz(d)],[.875,.216,dz(d+.050)]],.030,.030,{sides:hero?10:close?7:4,c:INK,m:satin,up:[0,1,0]});}});
};

// (the cover of the donor's modern engine, and its lines, in cast metal)
const iron=(ctx,{C})=>{for(const [c,to] of [[[.30,.030,.40],[.34,.35,.36]],[[.52,.20,.62],[.62,.63,.64]]])recoat(ctx,0,(p,q)=>alike(q,c),to,C(.34,.80,.15));};
const camaro69={roof:.575,paint:undefined};
export const pack=donorPack([
 {pack:coupe69,car:'ss69',drop:(p,c)=>vents(p)||chin(p)||bars(p,c),bay:iron,cars:{
  '100-53800-camaro':{open:true,shape:{...seats('#212326','#2b2c30'),cabin:{paint:'#101113',matt:true}},wheel:{count:8,width:.0230,lip:.030,dish:.030,taper:[1.1,.94,1,1.2],tone:'#eec21f',cap:'#e8b91c',polished:false,bright:false},after:lattice}}},
 {pack:coupe69,car:'ss69',shape:{lid:HOLE,cabin:camaro69,arches:[[.372,.030,0,1],[.432,.000,0,1]]},drop:(p,c)=>vents(p)||chin(p),hinge:[7,0,.780,.112],after:(ctx,kit)=>{if(!ctx.hero)stack(.985,.060)(ctx,kit);},bay:(ctx,kit)=>{iron(ctx,kit);stack(.985,.060)(ctx,kit);},
  wheel:{count:5,width:.030,lip:.034,dish:.085,taper:[1.2,.95,.95,1.2],bright:true,tone:'#d3d5d4',cap:'#dddfde',front:{count:5,width:.030,lip:.030,twist:0,dish:.018,polished:true,bright:true,hub:true,taper:[1.6,.9,.7,1.5],tone:'#d3d5d4',cap:'#dddfde'}},cars:{
  '100-57351':{open:true,shape:seats('#1f2022','#2c2d30'),after:strip69('#d9dbda')},'100-53820-camaro':{open:true,shape:seats('#1f2022','#2c2d30'),after:strip69('#d9dbda')},'100-m3699':{open:true,shape:seats('#1f2022','#2c2d30'),after:strip69('#d9dbda')},'100-m3264-camaro':{open:true,shape:seats('#1f2022','#d2541c'),drop:bars,after:(ctx,kit)=>{lattice(ctx,kit);strip69('#c83123')(ctx,kit);}}}},
 {pack:pony67,car:'camaro67',shape:{cabin:{paint:undefined,matt:false}},drop:(p,c,kit)=>pyramids(p,c)||redLine(p,c)||ring68(p,c),after:face68,wheel:slots,cars:{
  '100-24060':{open:true,shape:seats('#1c1d1f','#2a2b2d'),after:lip(4.10,4.60,.80,.075)},'100-56582-blue':{open:true,shape:seats('#1c1d1f','#2a2b2d'),wheel:five},'100-56582-green':{open:true,shape:seats('#1c1d1f','#2a2b2d'),wheel:five},
  '100-56592-lime':{open:true,shape:seats('#1c1d1f','#2a2b2d'),after:lip(4.10,4.60,.80,.075)},'100-56592-magenta':{open:true,shape:seats('#1c1d1f','#2a2b2d'),after:lip(4.10,4.60,.80,.075)}}},
 {pack:fast67,car:'mustang67',shape:level67,drop:(p,c,kit)=>under67(p,c)||threeLamps(p,c,kit)||mouth67(p),wheel:{...five,front:undefined},
  after:(ctx,kit)=>{face500(ctx,kit);tail500(ctx,kit);lip(4.02,4.49,.80,.070)(ctx,kit);pod(flank,[2.730,2.965],[.500,.520],[.745,.800],.042)(ctx,kit);pod(pillar,[3.000,3.420],[1.020,1.010],[1.150,1.085],.045)(ctx,kit);},cars:{
  '100-54537':{open:true,shape:seats('#1c1d1f','#2b2c2f')},'100-57352':{open:true,shape:seats('#1c1d1f','#2b2c2f')},'100-29362-gt500':{open:true,shape:seats('#1c1d1f','#2b2c2f')},'hundred-j2814':{open:true,shape:seats('#1c1d1f','#2b2c2f')}}},
 {pack:fast67,car:'mustang67',shape:level67,drop:(p,c)=>under67(p,c),wheel:{...slots,front:undefined},after:louvres,cars:{
  '100-56590-red':{open:true,shape:seats('#1c1d1f','#2b2c2f')},'100-56590-silver':{open:true,shape:seats('#1c1d1f','#2b2c2f')}}},
 {pack:coupe69,car:'boss302',shape:shape70,drop:back70,wheel:{...five},after:(ctx,kit)=>{trim70(ctx,kit);ctx.twin(()=>ctx.blob(ctx.stern,[[-.02,.556,.734],[.250,.556,.734]],[.007,.0075,.009],kit.C(.42,.1,.35),.004,{n:4,across:3,r0:0,r1:0}));},cars:{
  '100-24887':{open:true,shape:seats('#e6e5dc','#d0cfc6'),wheel:{tone:'#d9ad4e',cap:'#e2bb62'},...scooped},
  '100-m3689':{open:true,shape:seats('#1c1d1f','#2b2c2f'),...scooped},
  '100-m3264-boss':{open:true,shape:seats('#1c1d1f','#2b2c2f'),...scooped},
  '100-29695-boss429':{open:true,shape:seats('#eceae1','#d6d5cc'),...scooped},
  '100-29696-boss302':{open:true,shape:seats('#1c1d1f','#2b2c2f'),...scooped},
  'hundred-h2988':{open:true,shape:seats('#232427','#3c3c3e'),...scooped},
  '100-53800-mustang':{open:true,shape:seats('#1c1d1f','#2b2c2f'),wheel:{count:8,width:.028,lip:.036,dish:.030,taper:[1.1,.94,1,1.2],tone:'#eceae2',cap:'#e6e4dc',polished:false,bright:false}}}},
 {pack:cat68,car:'cougar68',shape:{arches:[[.392,.012,0,1],[.398,.012,0,1]]},drop:(p,c,kit)=>scoop68(p)||upright68(p,c,kit)||line68(p,c,kit)||redLine(p,c),wheel:{...five,holes:undefined},
  after:(ctx,kit)=>{stubs(ctx,kit);lip(4.12,4.70,.80,.120)(ctx,kit);hump(.700,1.030,.070,.050,{x:.200})(ctx,kit);},cars:{
  '100-56581-orange':{open:true,shape:{...seats('#1c1d1f','#2a2b2d'),cabin:{paint:'#17181a',matt:true}}},'100-56581-red':{open:true,shape:{...seats('#1c1d1f','#2a2b2d'),cabin:{paint:'#17181a',matt:true}}},
  '100-85627':{open:true,shape:{...seats('#efebe2','#dcd7cc'),cabin:{paint:'#f0ede3',matt:true}}}}},
]);
