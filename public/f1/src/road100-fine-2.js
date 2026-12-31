// Twenty-six pony cars of the 100% series on the hand-drawn bodies that the garage has for the same cars: the Camaros of 1969 (one racer,
// four for the strip) and of 1968, the Mustangs of 1967 and 1970, the Cougar of 1968. Each in the trim of the casting: its stance, wheels
// and lamps, its scoops and what stands on its bonnet. From photographs of the castings; no scans, no third-party meshes, no makers' marks.
import {pack as coupe69} from './road24b.js?v=2';
import {pack as pony67} from './road22.js?v=1';
import {pack as fast67} from './road20.js?v=1';
import {pack as cat68} from './road10l.js?v=4';
import {lin} from './mesh.js?v=5';
import {alike,recoat} from './road100-fine.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {donorPack,inside} from './road100-donor.js?v=2';
import {mix,smooth,bump,INK,DEEP,seats,redLine,iron,lip,post,pod,flank,pillar,lamp,hump} from './road100-trim.js?v=1';

const five={count:5,width:.036,lip:.027,twist:0,dish:.026,polished:true,bright:true,hub:true,taper:[1.30,.90,.86,1.16],tone:'#c9cccd',cap:'#dcdedd'};
const slots={count:5,width:.046,lip:.036,twist:0,dish:.022,polished:true,bright:true,hub:true,taper:[.70,.86,1.04,1.34],tone:'#d6d8d7',cap:'#c9cac8'};

// ---- 1969 for the strip: a ribbed blower under a bright scoop stands through the bonnet, a hoop behind the seats, a bar on small wheels ----
const HOLE={start:.760,end:1.210,half:()=>.176,open:.50};
const blower=(ctx,kit)=>{
 const {CHROME,METAL,lin,grille}=kit,{g,dz,close,hi}=ctx,{rod,drum}=clubTools(kit).shop(ctx),chrome=lin('#dededb'),black=lin('#151719'),y=ctx.bonnet(.99,.17)[1],n=close?15:hi?9:6;
 const form=(rows,c=chrome,m=CHROME,e=4)=>g.loft(rows.map(([d,w,b,t])=>({x:0,z:dz(d),w,bot:y+b,top:y+t,e})),{seg:n,sub:1,c,m});
 form([[.835,.20,-.110,.030],[.850,.235,-.110,.044],[1.130,.235,-.110,.044],[1.145,.20,-.110,.030]],chrome,METAL,3);
 if(hi)for(let j=0;j<(close?7:4);j++){const d=.865+j*(close?.0415:.083);rod([[-.112,y+.004,d],[-.085,y+.047,d],[.085,y+.047,d],[.112,y+.004,d]],.0060,chrome,CHROME,close?5:4);}
 if(close)drum([0,y-.030,.815],'z',[[.0005,-.012],[.058,-.010],[.064,0],[.064,.020]],black,METAL,14);
 form([[.880,.19,.040,.066],[1.110,.19,.040,.066]],chrome,METAL,6);
 // (the scoop: low at the back, its mouth raked, three holes in it)
 form([[.862,.292,.062,.156],[.905,.298,.060,.164],[1.040,.275,.060,.146],[1.110,.220,.062,.110],[1.135,.160,.064,.088]],chrome,CHROME,3.0);
 form([[.8590,.250,.076,.142],[.8610,.250,.076,.142]],black,grille,3.0);
 if(hi)for(const x of [-.074,0,.074])drum([x,y+.109,.856],'z',[[.018,0],[.030,-.004],[.034,.001]],chrome,CHROME,close?12:7);
};
const strip69=cage=>(ctx,{CHROME,METAL,steel,lin})=>{
 const {g,hi,close,hero,dz,far}=ctx,rod=(p,r,c=steel,m=CHROME)=>g.tube(p.map(([x,y,d])=>[x,y,dz(d)]),r,r,{sides:hero?10:close?7:4,c,m,up:[0,1,0]});
 if(hi){const c=lin(cage);rod([[-.56,.72,2.86],[-.50,1.02,2.84],[-.40,1.160,2.82],[0,1.185,2.82],[.40,1.160,2.82],[.50,1.02,2.84],[.56,.72,2.86]],.020,c,CHROME);rod([[-.47,.80,2.87],[.36,1.150,2.83]],.017,c,CHROME);for(const s of [-1,1])rod([[s*.40,1.150,2.83],[s*.42,1.02,3.16],[s*.44,.86,3.44]],.017,c,CHROME);}
 if(!far)for(const s of [-1,1]){rod([[s*.36,.330,3.30],[s*.30,.250,4.10],[s*.22,.120,4.93]],.017);if(hi)rod([[s*.33,.420,3.62],[s*.26,.185,4.52]],.012);
  g.lathe([s*.22,.075,dz(4.95)],[[.0005,-.022],[.050,-.020],[.056,-.010],[.056,.010],[.050,.020],[.0005,.022]],{axis:'x',segs:hero?18:close?12:8,c:[.030,.031,.034],m:METAL});}
};
// (the front, bright from corner to corner: ribbed covers over the lamps, between them a lattice of bright bars or, on the green car, black ones)
const covers=(bars=true)=>(ctx,{CHROME,steel,grille,LIGHT})=>{
 const {line,twin,prow,side,blob,close,hi,far,hero}=ctx;
 twin(()=>{blob(prow,[[-.01,.484,.638],[.566,.484,.638]],DEEP,grille,.0115,{n:hi?14:4,across:hi?5:3,r0:0,r1:.001,rim:null});blob(prow,[[.572,.494,.622],[.690,.492,.624],[.812,.502,.614]],DEEP,grille,.014,{n:hi?10:5,across:3,r0:.012,r1:.020,rim:far?null:[.010,steel,CHROME,.024]});if(!hi)return;
  for(const y of [.524,.558,.592])line(prow,[[.584,y],[.690,y],[.798,y]],.0085,steel,CHROME,.021);
  line(prow,[[-.01,.484],[.560,.484]],.0100,steel,CHROME,.016);line(prow,[[-.01,.640],[.560,.640]],.0100,steel,CHROME,.020);
  if(bars){for(let j=0;j<(close?5:3);j++){const y=.512+j*(close?.027:.054);line(prow,[[-.01,y],[.555,y]],.0070,steel,CHROME,.018);}for(let j=0;j<(hero?10:close?8:4);j++){const x=.028+j*(hero?.056:close?.070:.140);line(prow,[[x,.486],[x,.638]],.0060,steel,CHROME,.017);}}
  blob(side,[[.220,.548,.590],[.330,.548,.590]],[.84,.34,.03],LIGHT,.006,{n:6,across:2,r0:.006,r1:.006});});
};
const old69=inside([.560,.785,.470,.672,-.1,.24]),round69=(p,c)=>old69(p)||p.every(([x,y,d])=>x>.45&&y>.45&&y<.68&&d<.24)&&alike(c.slice(0,3),[.004,.005,.007]);
const chin=(p,c)=>inside([0,.95,.150,.192,-.10,.60])(p)||inside([.30,.64,.240,.365,-.10,.25])(p),bars=(p,c)=>[.036,.050].some(k=>Math.abs(c[0]-k)<.0005)&&p.every(q=>q[2]<.2&&q[1]>.48&&q[1]<.66),vents=(p,c)=>p.every(([x,y,d])=>x>.140&&x<.270&&d>.965&&d<1.300&&y>.60);

// ---- 1968: a plain black grille between painted ends, small round lamps, four square lamps on a painted panel at the back ----
const PEWTER=[.10,.104,.112];
const face68=lamps=>(ctx,kit,tools,first)=>{
 const {C,LIGHT,LENS,CHROME,steel,red,seal,range}=kit,{g,G,close,hi,far,paint,PAINT,twin,blob,line,side,prow,stern}=ctx,{shop,letters}=clubTools(kit),satin=C(.42,.1,.35);
 const white=[.90,.88,.80],plated=m=>m[0]===CHROME[0]&&m[1]===CHROME[1];
 recoat(ctx,first,([x,y,d],c,m)=>d<.30&&y>.505&&y<.78&&x>.70&&plated(m)||(d<.30||d>4.4)&&y>.30&&y<.51&&c.every((v,j)=>Math.abs(v-PEWTER[j])<.0015),paint,PAINT);
 if(hi)for(const y of [.548,.600,.652])for(const k of [-1,1])line(prow,[[.10*k,y],[.38*k,y],[.64*k,y]],.0050,[.045,.046,.050],satin,.006);
 if(hi)letters(g,(x,y,l)=>prow(-x,y,l),'SS',0,.602,.130,.066,steel,CHROME,{pen:.17,lift:.010,flip:true});
 twin(()=>{
  if(lamps&&!far)blob(prow,[[.500,.566,.640],[.538,.550,.656],[.576,.566,.640]],white,LENS,.014,{n:hi?10:6,across:3,r0:.034,r1:.034,rim:[.006,steel,CHROME,.012]});
  if(hi)blob(side,[[.300,.560,.600],[.400,.560,.600]],white,LIGHT,.006,{n:6,across:2,r0:.006,r1:.006,rim:[.004,steel,CHROME,.006]});
  for(const x of [.345,.555])blob((v,u,l)=>stern(x+u,v,l),[[.664,-.082,.082],[.752,-.082,.082]],red,LIGHT,.012,{n:hi?8:4,across:3,r0:.007,r1:.007,rim:[.007,steel,CHROME,.012]});});
 if(hi)for(const k of [-1,1])line(stern,[...range(9,t=>[k*.725*t,.782]),...range(3,t=>[k*(.725-.010*t),.782-.144*t]),...range(9,t=>[k*.715*(1-t),.638])],.0045,paint.map(v=>v*.14),seal,.003);
 if(!far){const p=stern(0,.708,.002);shop(ctx).drum([0,.708,p[2]-G.z0],'z',[[.044,-.01],[.044,.008],[.037,.012],[.034,.006],[.0005,.006]],paint,PAINT,hi?20:10);if(hi)letters(g,(x,y,l)=>stern(x,y,l),'SS',0,.708,.050,.030,steel,CHROME,{pen:.17,lift:.012,flip:true});}
};
// (what the donor carries there: its lamps and grille bars, the bright lip of its bonnet, the lamps and the ring at the back)
const plain68=(p,c,kit)=>redLine(p,c)||p.every(([x,y,d])=>d<.22&&y>.495&&y<.715&&x<.72)&&alike(PEWTER,c)||p.every(([x,y,d])=>d<.20&&y>.700&&y<.80&&x<.78)&&c[3]===kit.CHROME[0]&&c[4]===kit.CHROME[1]||p.every(([x,y,d])=>d>4.48&&y>.600&&y<.850);
const turned=lamps=>(ctx,kit,tools,first)=>{face68(lamps)(ctx,kit,tools,first);lip(4.10,4.60,.80,.075)(ctx,kit);};
const holes={count:5,width:.0560,lip:.027,twist:0,holes:[.098,.0185,1.4],dish:.024,polished:true,bright:true,hub:true,tone:'#dcdddb',cap:'#e4e4e2'};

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

const bright69=(cage,bars)=>(ctx,kit)=>{covers(bars)(ctx,kit);strip69(cage)(ctx,kit);};
const camaro69={roof:.575,paint:undefined};
export const pack=donorPack([
 {pack:coupe69,car:'ss69',drop:(p,c)=>vents(p)||chin(p)||bars(p,c)||round69(p,c),bay:iron,cars:{
  '100-53800-camaro':{open:true,shape:{...seats('#212326','#2b2c30'),cabin:{paint:'#101113',matt:true}},wheel:{count:8,width:.0230,lip:.030,dish:.030,taper:[1.1,.94,1,1.2],tone:'#eec21f',cap:'#e8b91c',polished:false,bright:false},after:covers()}}},
 {pack:coupe69,car:'ss69',shape:{lid:HOLE,cabin:camaro69,arches:[[.372,.030,0,1],[.432,.000,0,1]]},drop:(p,c)=>vents(p)||chin(p)||round69(p,c),hinge:[7,0,.780,.112],after:(ctx,kit)=>{if(!ctx.hero)blower(ctx,kit);},bay:(ctx,kit)=>{iron(ctx,kit);blower(ctx,kit);},
  wheel:{count:5,width:.030,lip:.034,dish:.085,taper:[1.2,.95,.95,1.2],bright:true,tone:'#d3d5d4',cap:'#dddfde',front:{count:5,width:.030,lip:.030,twist:0,dish:.018,polished:true,bright:true,hub:true,taper:[1.6,.9,.7,1.5],tone:'#d3d5d4',cap:'#dddfde'}},cars:{
  '100-57351':{open:true,shape:seats('#1f2022','#2c2d30'),drop:bars,after:bright69('#d9dbda')},'100-53820-camaro':{open:true,shape:seats('#1f2022','#2c2d30'),drop:bars,after:bright69('#d9dbda')},'100-m3699':{open:true,shape:seats('#1f2022','#2c2d30'),after:bright69('#d9dbda',false)},'100-m3264-camaro':{open:true,shape:seats('#1f2022','#d2541c'),drop:bars,after:bright69('#c83123')}}},
 {pack:pony67,car:'camaro67',shape:{cabin:{paint:undefined,matt:false}},drop:plain68,wheel:holes,cars:{
  '100-24060':{open:true,shape:seats('#1c1d1f','#2a2b2d'),after:turned(true)},'100-56582-blue':{open:true,shape:seats('#1c1d1f','#2a2b2d'),wheel:{...five,holes:undefined},after:turned(true)},'100-56582-green':{open:true,shape:seats('#1c1d1f','#2a2b2d'),wheel:{...five,holes:undefined},after:turned(true)},
  '100-56592-lime':{open:true,shape:seats('#1c1d1f','#2a2b2d'),after:turned(false)},'100-56592-magenta':{open:true,shape:seats('#1c1d1f','#2a2b2d'),after:turned(false)}}},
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
