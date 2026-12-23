// The pick-ups of the 2024 Red Line Club releases, in the form of road26.js: a 1969 half-tonner on air
// springs, which stands up off its wheels as its bonnet opens. From the maker's photographs and published
// dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// The half-tonner's shut lines: the bonnet's rear edge; the crease along the flank, where the broad side
// panel ends and the narrower upper body stands on it.
const LID=1.100,FOLD=.742;

export const SHAPES24E={
 c10:{
  front:.717,length:4.736,fairing:.12,crisp:.010,clearance:.034,ownDoors:true,
  shoulder:[.070,.045],sill:.125,flare:[0,.5,.6],sidewall:[0,0],well:.620,
  arches:[[.470,-.226,.10,.90],[.470,-.226,.10,.90]],
  body:[[0,.800,.800,.918],[.04,.846,.822,.922],[.10,.878,.838,.926],[.25,.898,.850,.930],[.60,.918,.866,.930],[1.0,.936,.886,.924],[1.16,.946,.900,.918],[1.30,.962,.918,.912],[1.42,.975,.940,.908],[1.65,.982,.958,.904],[2.50,.984,.970,.898],[2.62,.980,.976,.892],[3.6,.980,.980,.886],[4.62,.980,.980,.884],[4.736,.976,.976,.880]],
  nose:[[.150,.080],[.220,.050],[.340,.030],[.372,.004],[.420,0],[.560,0],[.700,0],[.724,.001],[.740,.004],[.755,.012],[.772,.026],[.790,.044]],
  tail:[[.190,.080],[.260,.040],[.340,.010],[.380,0],[.560,0],[.700,0],[.716,.0005],[.732,.001],[.744,.002],[.757,.004],[.772,.007],[.788,.011],[.804,.016],[.850,.022],[.900,.024],[.960,.026]],
  sweep:[.030,.022],
  roof:[[1.46,1.110],[1.55,1.232],[1.64,1.345],[1.70,1.398],[1.78,1.432],[1.92,1.448],[2.10,0],[2.30,1.452],[2.40,1.436],[2.455,1.388],[2.495,1.270],[2.53,1.110]],pull:.040,
  cabin:{a:1.375,b:1.745,c:2.430,d:2.565,base:.815,roof:.690,door:2.330,quarter:2.375,crown:.030,round:.060,blend:.22,margin:[.925,.860],trim:.030,drop:.060,header:.075,pillarless:true,frit:.900,pull:[.090,.050,-.008,-.010]},
  seat:2.10,trimming:['#17181b','#2a2c31'],cuts:FINE,fold:true,
  // (rows kept level along the crease, over the wheels too)
  ledge:y=>[.804,.788,.772,.757,.744,.732,.716].map((h,k)=>Math.min(h,y-.0030*(k+1))),
  bonnet(d,x,{yc,yh,t,f}){
   if(d>2.60)return yh-.012*(1-smooth((x-.795)/.014));
   // a broad lid with a spine down the middle, a groove between it and the round top of each wing
   const on=1-smooth((d-1.22)/.20),lid=yc-.030*(x/.80)**2+.010*bump(x,.035)*smooth((d-.02)/.10),wing=smooth((x-.782)/.040);
   return mix(yc+(yh-yc)*f*f,mix(lid,yh,wing)-.010*bump(x-.812,.016)+.008*bump(x-.868,.030),on);
  },
  sideWidth(d,y,{w}){
   // a flat side panel, a crease, and the upper body stepping in above it: rounded over the front wheel, upright round the bed
   const W=.985-.020*(1-smooth(d/.10))-.014*(1-smooth((4.736-d)/.08))-.022*smooth((.30-y)/.17)-.004*smooth((y-.60)/.14);
   const bed=smooth((d-.9)/1.7),h=(y-FOLD)/mix(.094,.050,bed),k=mix(unit(h)**1.7,smooth(h),bed);
   return mix(W,w+.020*(1-unit((y-.79)/.18))*bed,k);
  },
  hem:(d,open)=>Math.max(open,d<.30?mix(.150,.130,d/.30):0,mix(.125,.190,smooth((d-4.05)/.50))),floor:d=>mix(.145,.205,smooth((d-4.0)/.5)),
 },
};

export const WHEELS24E={
 // five tapering spokes on a deep polished lip
 c10:{count:5,width:.0215,lip:.040,twist:0,caliper:'#33363a',dish:.034,polished:true,hub:true,taper:[1.55,.95,.82,1.35]},
};

export function features24e(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),silver=[.56,.57,.58],frost=C(.34,.55,.45),deep=[.004,.005,.007],ink=[.010,.011,.013],amber=[.80,.24,.02],clear=[.76,.78,.80],chrome=[steel,CHROME];
 const disc=(ctx,f,x,y,r,l,rings)=>{const {g,close,hero,hi}=ctx,n=close?(hero?28:16):hi?10:5;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
 // Sections of a bumper [height, how far it stands off the skin] swept along the skin round a corner.
 const beam=(ctx,f,a,b,n,sec,c,m,k=()=>1)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t),q=k(u);return sec.map(([y,l])=>f(u,y,l>0?l*q:l));}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 // A length of moulding along the flank between two heights.
 const strip=(ctx,a,b,y0,y1,l,c,m)=>grid(ctx.g,range(Math.max(2,Math.ceil((b-a)/(ctx.hero?.10:ctx.close?.16:.5))),t=>{const d=mix(a,b,t);return [[y1,.001],[y1-.002,l],[y0+.002,l],[y0,.001]].map(([y,q])=>ctx.side(d,y,q));}),c,m,true);
 return {
 c10(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{rod,box}=shop(ctx);
  const shut=tint(paint,.15),n=hero?26:close?14:hi?8:5,A=S.front,Z=A+G.WB;
  twin(()=>{
   // Face: one silver frame from side to side, a squared pocket at each end with a round lamp in it, two dark
   // slots and a pale bar between them.
   blob(prow,[[-.02,.384,.754],[.60,.384,.754],[.930,.384,.752],[.985,.390,.742]],silver,frost,.004,{n:hero?28:close?15:7,across:5,r0:0,r1:.020,rim:[.008,silver,frost,.012]});
   blob(front,[[.636,.428,.704],[.914,.428,.704]],ink,satin,.013,{n:12,across:3,r0:.034,r1:.050});
   blob(front,[[.643,.435,.697],[.907,.435,.697]],silver,frost,.0155,{n:12,across:4,r0:.030,r1:.046});
   disc(ctx,front,.782,.562,.082,.017,far?[[.0005,1,0,clear,LENS]]:[[1.02,1.20,.002,silver,frost],[.90,1.04,.010,...chrome],[.0005,.92,.006,clear,LENS]]);
   for(const [y0,y1] of [[.632,.692],[.434,.492]]){
    blob(front,[[-.02,y0,y1],[.610,y0,y1],[.640,y0+.004,y1-.004]],deep,grille,.014,{n:close?12:6,across:3,r0:0,r1:.006});
    if(hi)for(const k of close?[.36,.66]:[.5])line(front,[[0,mix(y0,y1,k)],[.628,mix(y0,y1,k)]],.0045,[.10,.105,.11],satin,.016);}
   blob(front,[[-.02,.516,.594],[.630,.516,.594]],ink,satin,.014,{n:close?12:6,across:3,r0:0,r1:.018});
   blob(front,[[-.02,.523,.587],[.432,.523,.587]],[.72,.73,.74],enamel,.017,{n:close?10:5,across:2,r0:0,r1:.003});
   blob(front,[[.440,.523,.587],[.622,.523,.587]],[.50,.51,.52],LENS,.017,{n:close?8:4,across:3,r0:.003,r1:.014});
   // Bumpers: smooth silver bars wrapped round the corners.
   const pick=s=>s.filter((_,i)=>close||[0,2,4,6,8].includes(i));
   beam(ctx,prow,0,1.130,n,pick([[.374,-.012],[.373,.030],[.362,.050],[.340,.060],[.280,.066],[.215,.060],[.180,.044],[.162,.022],[.158,-.014]]),silver,frost,u=>mix(1,.40,smooth((u-.88)/.13))*(.40+.60*smooth((1.135-u)/.06)));
   beam(ctx,stern,0,1.090,n,pick([[.352,-.012],[.351,.034],[.341,.056],[.320,.066],[.262,.072],[.205,.066],[.176,.050],[.158,.024],[.154,-.014]]),silver,frost,u=>mix(1,.36,smooth((u-.88)/.13))*(.40+.60*smooth((1.095-u)/.06)));
   // Tail: a silver panel with a dark band across the tailgate, red lamps upright in the corner posts.
   blob(stern,[[-.02,.360,.784],[.60,.360,.784],[.852,.360,.784],[.885,.361,.772],[.920,.363,.752],[.968,.372,.734]],silver,frost,.004,{n:hero?26:close?14:7,across:5,r0:0,r1:.016,rim:[.006,silver,frost,.010]});
   blob(rear,[[-.02,.456,.536],[.814,.456,.536]],ink,satin,.010,{n:close?10:4,across:2,r0:0,r1:.003});
   if(hi)for(const [y,w] of [[.545,.0035],[.553,.0035],[.447,.0035],[.439,.0035],[.392,.012]])line(rear,[[0,y],[.814,y]],w,ink,satin,.010);
   blob(stern,[[.878,.392,.594],[.948,.392,.594]],lin('#c0121a'),LIGHT,.012,{n:7,across:4,r0:.006,r1:.006,rim:[.004,ink,seal,.011]});
   if(hi)blob(stern,[[.884,.636,.690],[.940,.636,.690]],clear,LENS,.011,{n:6,across:3,r0:.014,r1:.014,rim:[.005,...chrome,.012]});
   // The mouldings that frame the side panel: a bright line over a dark one, broken at the wheel openings.
   const top=.7365,low=.340,O=(y,a)=>Math.sqrt(Math.max(0,.486**2-(y-(G.rF-.226))**2));
   strip(ctx,.055,4.690,top-.010,top,.005,ink,satin);if(hi)strip(ctx,.055,4.690,top,top+.007,.007,...chrome);
   for(const [a,b] of [[.055,A-O(.315)],[A+O(.315),Z-O(.315)],[Z+O(.315),4.690]]){strip(ctx,a,b,low-.046,low,.005,ink,satin);if(hi)strip(ctx,a,b,low-.053,low-.046,.007,...chrome);}
   // Side markers, amber ahead and red behind, two bars in a dark frame.
   for(const [d,y] of [[.215,.566],[4.500,.584]]){blob(side,[[d-.066,y-.032,y+.032],[d+.066,y-.032,y+.032]],ink,satin,.005,{n:5,across:2,r0:.006,r1:.006});
    for(const k of hi?[-.0145,.0145]:[0])blob(side,[[d-.060,y+k-.0115,y+k+.0115],[d+.060,y+k-.0115,y+k+.0115]],amber,LENS,.008,{n:4,across:2,r0:.003,r1:.003});}
   if(far)return;
   // Panel lines: the lid, cowl, door and the gap between cab and bed.
   line(bonnet,[[.062,0],[.062,.700],[.075,.785],...range(hi?8:3,t=>[mix(.09,1.070,t),.806]),[LID,.790],[LID+.004,0]],.0062,shut,seal,.004);
   const door=[[1.452,.955],[1.434,.880],[1.434,.168],[1.450,.150],[2.400,.150],[2.420,.170],[2.423,.965]];
   if(hi)line(side,close?dense(door,.10):door,.0056,shut,seal,.004);
   line(side,close?dense([[2.545,.130],[2.545,.965]],.10):[[2.545,.130],[2.545,.965]],.0085,deep,seal,.004);line(bonnet,[[2.590,0],[2.590,.870]],.0085,deep,seal,.002);
   blob(side,[[2.165,.774,.812],[2.190,.768,.818],[2.360,.770,.816],[2.385,.776,.808]],...chrome,.022,{n:12,across:3,r0:.014,r1:.010});
   // A rail round the flat cover of the bed, the tailgate's edges.
   if(hi)line(bonnet,[[2.640,0],[2.640,.800],[4.640,.795],[4.690,.780],[4.700,0]],.0050,shut,seal,.003);
   line(stern,[[.826,.362],[.826,.965]],.0060,deep,seal,.012);if(hi)line(rear,[[0,.790],[.826,.790]],.0040,shut,seal,.004);
   // Wide bright surround of the windscreen.
   if(hi){const p=(t,u,l)=>{const q=screen(0,t,u);return [q[0],q[1]+l,q[2]-l*.6];},m=close?8:4,path=[...range(m,t=>[.018,t*.955]),...range(m,t=>[mix(.05,.955,t),.972]),...range(m,t=>[.985,(1-t)*.955])];
    const inner=path.map(([t,u],i)=>i<=m?[.075,Math.min(u,.905)]:i<=2*m+1?[mix(.075,.930,(i-m-1)/m),.905]:[.930,Math.min(u,.905)]);
    grid(g,[inner.map(([t,u])=>p(t,u,.005)),inner.map(([t,u],i)=>p(mix(t,path[i][0],.15),mix(u,path[i][1],.15),.012)),inner.map(([t,u],i)=>p(mix(t,path[i][0],.85),mix(u,path[i][1],.85),.012)),path.map(([t,u])=>p(t,u,.002))],silver,frost,true);}
   // Slots in the cowl, wipers' pivots, a round mirror on the door.
   if(hi)for(let j=0;j<(close?2:1);j++){const x=.170+j*.300;blob((x,d,l)=>bonnet(d,x,l),[[x-.085,1.205,1.232],[x+.085,1.205,1.232]],deep,seal,.004,{n:6,across:2,r0:.012,r1:.012});if(close)blob((x,d,l)=>bonnet(d,x,l),[[x-.085,1.262,1.289],[x+.085,1.262,1.289]],deep,seal,.004,{n:6,across:2,r0:.012,r1:.012});}
   rod([[.900,.900,1.590],[1.010,.985,1.600],[1.030,1.040,1.600]],.010,...chrome);
   g.loft([[-.030,.55],[-.016,.92],[.006,1],[.016,.95]].map(([v,k])=>({z:dz(1.600+v),x:1.040,w:.170*k,top:1.080+.062*k,bot:1.080-.062*k,e:2.6})),{seg:close?18:8,sub:close?2:1,...{c:steel,m:CHROME}});
  });
  if(far)return;
  if(hi){letters(g,(x,y,l)=>front(-x,y,l),'CHASER',0,.5335,.420,.043,ink,satin,{lift:.019,pen:.22,flip:true});
   letters(g,(x,y,l)=>rear(x,y,l),'CHASER',0,.473,.900,.046,silver,frost,{lift:.013,pen:.22});}
  tag(ctx,.252,rear(0,.252,.074)[2],1,'BLU 69',[.030,.110,.52],[.90,.76,.16],.260,.118);
  // Axles and springs that stay on the road when the body goes up.
  ctx.frame=g.i.length;if(!hero)return;
  for(const d of [A,Z]){rod([[-.70,G.rF,d],[.70,G.rF,d]],.040,...chrome,12);for(const s of [-1,1]){rod([[s*.46,G.rF-.02,d+.30],[s*.60,G.rF-.02,d]],.026,...chrome,8);
   g.lathe([s*.52,G.rF+.04,dz(d)],[[.0005,0],[.070,.004],[.080,.030],[.066,.050],[.080,.072],[.080,.100],[.062,.125],[.0005,.128]],{axis:'y',segs:18,c:ink,m:rubber});}}
 },
 };
}

// The bonnet turns up at its rear edge while the whole body rises off the wheels.
export function openers24e(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,range,grid,pair,tint}=kit;
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.012,.013,.015],silver=C(.30,.88,.20),orange=[.62,.13,.02],chrome=[steel,CHROME];
 const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);
 // Everything that is not yet on a hinge, wheels and axles apart, goes straight up (shaders.js, part 14).
 const raise=(ctx,parts)=>{const {g}=ctx,stay=new Set(g.i.slice(ctx.stay[0],ctx.stay[1]));
  for(let i=0;i<g.n;i++){const o=i*17,f=g.v[o+16];if((f<.5||f===3)&&!stay.has(i)){g.v[o+13]=g.v[o+14]=g.v[o+15]=0;g.v[o+16]=14.5;}}};
 return {
 c10(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[15,0,.925,LID],P=[tint(paint,.85),PAINT];
  // (what stays on the road was drawn last: found again after the cutting by its place at the end of the old list)
  const kept=g.i.splice(ctx.frame);
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.062,0],[.062,.35],[.062,.700],[.075,.785]]),...range(6,t=>[.806,mix(.09,1.070,t)]),[.790,LID],[0,LID+.004]],hinge,floor:.36,narrow:.74,from:.110,
   ribs:[[.022,[[.05,.16],[.60,.18],[.72,.30],[.74,.94],[.62,1.02],[.05,1.03]]],[.018,[[.10,.24],[.62,.94]]],[.018,[[.10,.94],[.62,.24]]]]});
  moving(ctx,hinge,()=>pair(g,()=>rod([[.660,.900,1.060],[.665,.820,.960],[.655,.740,.930]],.024,paint,PAINT,8)));
  grid(g,range(4,u=>[.40,.880].map(y=>[mix(-.74,.74,u),y,dz(1.080)])),...P);
  pair(g,()=>form(.620,[[.150,.18,.42,.640],[.200,.24,.42,.700],[1.000,.24,.42,.740],[1.060,.18,.42,.690]],...P,{e:3.2,seg:20}));
  box(0,.580,.155,.94,.300,.050,ink,grille);form(0,[[.128,1.00,.716,.744],[.142,1.04,.712,.752],[.186,1.04,.712,.752],[.200,1.00,.716,.744]],ink,satin,{e:5,seg:16,sub:1});drum([.0,.752,.166],'y',[[.034,0],[.034,.010],[.0005,.013]],steel,METAL,16);
  // Big block in orange, broad bright covers, a round chrome filter over the carburettor.
  box(0,.500,.690,.42,.28,.62,orange,gloss);
  pair(g,()=>{form(.235,[[.390,.17,.610,.690],[.415,.21,.600,.716],[.955,.21,.600,.728],[.980,.17,.610,.700]],steel,CHROME,{e:3.2,seg:20});each(5,.46,.91,d=>drum([.312,.690,d],'y',[[.009,0],[.008,.010],[.0005,.011]],steel,METAL,7));
   each(4,.450,.920,d=>pipe([[.310,.560,d],[.385,.540,d+.01],[.405,.440,d+.03]],.027,grey,METAL,10));pipe([[.405,.450,.45],[.410,.420,.70],[.390,.380,1.02]],.036,grey,METAL,10);});
  form(0,[[.400,.17,.600,.690],[.430,.22,.590,.704],[.930,.22,.590,.712],[.960,.17,.600,.696]],orange,gloss,{e:4,seg:18});
  box(0,.722,.680,.140,.040,.170,alloy,cast);drum([0,.756,.680],'y',[[.0005,-.020],[.168,-.018],[.178,-.008],[.178,.036],[.166,.046],[.030,.054],[.026,.060],[.010,.062],[.008,.078],[.0005,.080]],...chrome,40);
  drum([0,.738,.945],'y',[[.052,-.03],[.052,.020],[.040,.040],[.0005,.044]],ink,satin,18);for(let j=0;j<8;j++){const a=j*Math.PI/4;drum([.034*Math.cos(a),.784,.945+.034*Math.sin(a)],'y',[[.007,-.006],[.007,.012],[.0005,.013]],ink,rubber,6);}
  pair(g,()=>each(4,.47,.90,(d,j)=>pipe([[.036,.795,.93],[.110,.800,mix(.93,d,.5)],[.200,.745,d],[.330,.640,d]],.0065,red,rubber,5)));
  // Fan, belts, alternator, hoses.
  drum([0,.600,.300],'z',[[.0005,-.030],[.045,-.028],[.050,.020],[.0005,.022]],steel,METAL,16);for(let j=0;j<6;j++){const q=j*Math.PI/3;grid(g,[.04,.175].map(r=>[-.17,.17].map(k=>[r*Math.cos(q+k),.600+r*Math.sin(q+k),dz(.290+k*.09)])),...chrome,true);}
  for(const [x,y,r] of [[0,.600,.062],[0,.440,.078],[.205,.690,.040],[-.190,.640,.050]])drum([x,y,.355],'z',[[.0005,-.024],[r*.8,-.022],[r,-.014],[r,.014]],steel,CHROME,20);
  drum([.205,.690,.420],'z',[[.0005,-.056],[.050,-.050],[.064,-.034],[.064,.034],[.050,.050],[.0005,.056]],alloy,silver,20);
  pipe([[.060,.720,.410],[.130,.770,.320],[.150,.735,.215]],.026,ink,rubber,12);pipe([[-.080,.500,.360],[-.220,.480,.290],[-.260,.470,.200]],.028,ink,rubber,12);
  // Battery, brake cylinder, washer jar.
  form(-.560,[[.250,.17,.690,.800],[.268,.20,.680,.814],[.420,.20,.680,.818],[.438,.17,.690,.804]],ink,satin,{e:5,seg:14});for(const d of [.300,.386])cap(-.560,.820,d,.012,d<.34?red:grey,enamel);
  drum([-.460,.780,1.010],'z',[[.088,-.04],[.096,0],[.088,.03]],...chrome,24);drum([-.460,.780,.930],'z',[[.030,-.08],[.030,.05]],alloy,METAL,12);form(.560,[[.270,.13,.690,.790],[.285,.16,.680,.806],[.400,.16,.680,.810],[.415,.13,.690,.792]],[.60,.60,.58],enamel,{e:4,seg:14});cap(.560,.812,.340,.024,ink);
  ctx.stay=[g.i.length,g.i.length+kept.length];g.i.push(...kept);
  raise(ctx,parts);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES24E,wheels:WHEELS24E,features:features24e,openers:openers24e};
