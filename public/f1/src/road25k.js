// The 1964 Mercedes-Benz 600 among the 2025 Red Line Club releases, in the form of road26.js: a slab-sided limousine
// let down over its wheels, silver along every edge, with four doors that all open forwards. From photographs of the
// casting and the car's published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
// The cut under the wheel arches: radius, height of its centre, share of the half circle at either end.
const ARCH=[.481,.039,.095,.905];
// Shut lines of the doors [station], their lower edge, the silver posts between the windows, the inside of the doors.
const DOOR=[1.424,2.400,3.352],FOOT=.224,POST=[[2.322,2.478],[3.196,3.366]],IN=.800;
const FLOOR=.200;

// The edge of the bonnet's ridge, from the corner of the grille to that of the screen; further back, the edge of the boot lid.
const edge=d=>d<2.4?mix(.335,.800,unit((d-.02)/1.36)):.735;

export const SHAPES25K={
 grosser:{
  front:.710,length:5.320,crown:-.005,thin:true,fairing:.09,crisp:.012,ownDoors:true,eye:.24,
  shoulder:[.082,.030],sill:.155,flare:[0,.5,.6],
  arches:[[ARCH[0],ARCH[1]-.353,ARCH[2],ARCH[3]],[ARCH[0],ARCH[1]-.353,ARCH[2],ARCH[3]]],
  body:[[0,.806,.756,.930],[.05,.830,.788,.950],[.14,.846,.808,.964],[.35,.860,.822,.972],[.71,.876,.840,.975],[1.10,.892,.856,.975],[1.45,.902,.868,.975],[2.40,.904,.874,.975],[3.40,.904,.878,.975],
   [3.95,.900,.880,.974],[4.40,.884,.866,.970],[4.85,.858,.842,.960],[5.15,.832,.816,.946],[5.28,.812,.798,.934],[5.32,.796,.784,.926]],
  nose:[[.200,.070],[.270,.030],[.360,.008],[.520,0],[.660,.004],[.760,.022]],
  tail:[[.220,.080],[.280,.030],[.400,.012],[.560,0],[.690,.002],[.760,.022],[.800,.040]],
  sweep:[.050,.046],
  roof:[[1.560,1.085],[1.690,1.255],[1.775,1.322],[1.890,1.348],[2.60,0],[3.400,1.344],[3.570,1.316],[3.725,1.238],[3.900,1.068]],pull:.070,
  cabin:{a:1.395,b:1.800,c:3.560,d:4.060,base:.868,roof:.672,door:2.400,quarter:3.900,crown:.032,round:.060,blend:.24,margin:[.925,.875],header:.062,trim:.040,chrome:true,taper:.40,slant:true,frit:.92,pull:[.180,.070,-.050,-.120],solo:true,low:.07},
  seat:2.300,trimming:['#b47c22','#17181b',true],cuts:[[0,.05,.12,.20,.29,.38,.48,.58,.68,.78,.87,.94,1],[0,.12,.28,.46,.64,.82,1]],columns:20,fan:18,crease:{half:edge,share:.64},
  bonnet(d,x,{yc,yh,w}){
   if(d>1.46){ // the lid of the boot, a hair above the wings
    const lid=smooth((d-4.02)/.06);
    return mix(yh,yc,lid?1-smooth((x-.735)/.075):1-smooth((x-.45)/.40));
   }
   // the bonnet: a broad ridge that leaves the grille and opens out to the screen, a hollow between it and each wing
   const half=edge(d),fade=smooth((d-.10)/1.26),ridge=1-smooth((x-half+.050)/.105),wing=smooth((x-w+.255)/.165);
   return mix(mix(yh-mix(.066,.003,fade),yh,wing),yc-.010*Math.min(1,x/half)**2*(1-fade),ridge);
  },
  sideWidth(d,y,{w,yh,axles}){
   // sheer below a crease that runs the length of the car, leaning in above it; rolled under at the sill
   const c=mix(.600,.628,unit(d/5.3)),over=Math.max(0,y-c)/(yh-.030-c);
   return w-.044*Math.min(1.1,over)**1.3-.006*bump(y-c+.10,.09)-.012*smooth((.300-y)/.12)-.018*smooth((.215-y)/.05);
  },
  hem:(d,open)=>Math.max(open,d<.30?.205:0,d>4.44?mix(.170,.225,smooth((d-4.44)/.10)):.155),floor:d=>mix(.146,.210,smooth((d-4.3)/.3)),
 },
};

export const WHEELS25K={
 // one-piece discs with a row of square vents under a broad lip
 grosser:{count:18,lip:.018,holes:[.219,.0235,.82],caliper:'#33363a',dish:.026,hub:true},
};

export function features25k(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,steel,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,letters,spin,turned}=clubTools(kit),{dense}=forms26(kit),{tag,hoop}=parts26(kit);
 // (the casting's trim is painted, a fine-grained silver rather than chrome)
 const silver=[[.80,.81,.825],C(.36,.66,.25)],satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.12),pile=C(.86);
 const deep=[.004,.005,.007],ink=[.010,.011,.013],tan=[.46,.205,.018],pale=[.56,.27,.035],clear=[.84,.85,.86],amber=[.80,.20,.012],ruby=[.52,.020,.022];
 return {
 grosser(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,pane,rail,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.15),[a,m,b]=DOOR,at=(x,y,d)=>[x,y,dz(d)],n=hero?44:close?13:hi?10:5,thin=(sec,keep)=>hero?sec:sec.filter((_,i)=>keep.includes(i));
  const oval=(f,x,y,r,l,rings)=>{for(const [r0,r1,q,c,k] of rings)grid(g,range(close?(hero?30:10):hi?9:6,t=>[r0,r1].map(v=>f(x+r*v*Math.cos(t*2*Math.PI),y+r*v*Math.sin(t*2*Math.PI),l+q))),c,k);};
  twin(()=>{
   // ---- silver round the wheels and along the sill, in one line from bumper to bumper ----
   ctx.axles.forEach(([ax],k)=>grid(g,range(hero?40:close?14:hi?10:6,t=>{
    const w=Math.PI*mix(ARCH[2]+(k?-.012:.030),ARCH[3]+(k?-.030:.012),t);
    return thin([[-.006,-.030],[-.004,.010],[.004,.019],[.030,.021],[.052,.017],[.060,.003],[.061,-.010]],[1,3,6]).map(([q,l])=>{
     const r=ARCH[0]+q,d=ax-Math.cos(w)*r,y=ARCH[1]+Math.sin(w)*r;return side(d,y,l);});
   }),...silver));
   const s0=ctx.axles[0][0]+ARCH[0]-.014,s1=ctx.axles[1][0]-ARCH[0]+.014;
   grid(g,(close?[0,.02,.04,...range(hero?14:3,t=>mix(.1,.9,t)),.96,.98,1]:[0,.04,.5,.96,1]).map(t=>thin([[.219,-.004],[.217,.012],[.206,.021],[.178,.022],[.160,.016],[.146,.002],[.140,-.050]],[0,2,4,6]).map(([y,l])=>side(mix(s0,s1,t),mix(.205,y,smooth(Math.min(t,1-t)*26)),l))),...silver);

   // ---- nose: an upright radiator between two stacked lamps ----
   const outer=[[0,.330],[.180,.330],[.318,.332],[.342,.350],[.356,.470],[.366,.600],[.368,.710],[.358,.780],[.330,.820],[.270,.842],[.140,.853],[0,.856]];
   const inner=[[0,.390],[.180,.390],[.280,.391],[.293,.400],[.302,.480],[.310,.590],[.312,.680],[.309,.716],[.300,.728],[.270,.732],[.140,.733],[0,.733]];
   const ring=(P,l,k=1)=>P.map(([x,y])=>front(x*k,y,l)),rows=[ring(outer,-.140),ring(outer,.050),ring(outer.map(([x,y],i)=>[x-(x>.02?.010:0),i<4?y+.008:y-.010]),.068),ring(inner,.070),ring(inner,.022)];
   grid(g,far?rows.slice(1,4):rows,...silver);
   grid(g,[ring(inner,.024),inner.map(()=>front(0,.56,.024))],deep,grille);
   for(const y of [.476,.561,.646])grid(g,(hero?[[-.015,.024],[-.013,.060],[0,.066],[.013,.060],[.015,.024]]:[[-.015,.050],[.015,.050]]).map(([v,l])=>[0,.315].map(x=>front(x,y+v,l))),...silver,true);
   if(!far)grid(g,[[-.011,.024],[0,.064],[.011,.024]].map(([x,l])=>[.386,.736].map(y=>front(Math.max(0,x),y,l))),...silver);
   // Lamps: one tall silver housing a side, wrapped a little round the corner; a ribbed lens, a band, an orange lamp at its foot.
   blob(prow,[[.660,.412,.690],[.690,.402,.752],[.760,.400,.790],[.850,.402,.786],[.915,.408,.752],[.950,.420,.690]],...silver,.024,{n:18,across:9,r0:.034,r1:.030});
   if(close)blob(prow,[[.654,.406,.694],[.688,.396,.760],[.760,.394,.798],[.850,.396,.794],[.919,.402,.758],[.956,.414,.694]],...silver,.006,{n:18,across:4,r0:.034,r1:.030,rim:[.012,...silver,.010]});
   oval(prow,.803,.662,.092,.026,far?[[.0005,1,0,clear,LENS]]:[[.90,1.06,.004,...silver],[.0005,.93,.008,clear,LENS]]);
   if(hero)for(let j=-4;j<5;j++){const u=j*.0175,h=Math.sqrt(.080**2-u*u);line(prow,[[.803+u,.662-h],[.803+u,.662+h]],.0016,[.52,.53,.54],LENS,.0355);}
   if(hero)line(prow,[[.725,.655],[.770,.660],[.803,.646],[.836,.660],[.881,.655]],.0022,[.44,.45,.46],LENS,.0358);
   if(!far)blob(prow,[[.722,.490,.550],[.884,.490,.550]],[.76,.77,.78],LENS,.029,{n:8,across:2,r0:.010,r1:.010});
   blob(prow,[[.722,.432,.474],[.884,.432,.474]],amber,LENS,.031,{n:8,across:2,r0:.008,r1:.008});
   blob(side,[[.212,.578,.622],[.234,.571,.629],[.256,.578,.622]],amber,LENS,.012,{n:8,across:3,r0:.018,r1:.018,rim:[.0045,[.80,.80,.78],enamel,.010]});

   // ---- bumpers: heavy rounded beams that turn the corner and run along the flank ----
   const wrap=(f,u1,sec,lo,up,out)=>grid(g,range(n,t=>{const u=u1*t,y0=lo(u),y1=up(u);return sec.map(([v,l])=>f(u,mix(y0,y1,v),l>0?l*out(u):l));}),...silver,f===stern);
   const beam=thin([[1,-.012],[.985,.040],[.92,.078],[.80,.094],[.64,.092],[.55,.080],[.44,.086],[.26,.092],[.10,.078],[.02,.046],[0,-.012]],[0,2,5,8,10]);
   wrap(prow,1.215,beam,()=>.202,u=>mix(.372,.396,smooth((u-.36)/.05)),u=>mix(1,.40,smooth((u-.86)/.30))*mix(.35,1,smooth((1.222-u)/.035)));
   if(!far)grid(g,range(hero?12:close?5:4,t=>{const y=mix(.176,.424,t),k=1-Math.abs(2*t-1)**5;return [[.302,.020],[.304,.066+.044*k],[.314,.078+.050*k],[.366,.078+.050*k],[.376,.066+.044*k],[.378,.020]].map(([x,l])=>front(x,y,l));}),...silver);
   const block=thin([[1,-.014],[.985,.050],[.90,.086],[.70,.100],[.40,.098],[.16,.080],[.04,.040],[0,-.014]],[0,2,4,7]);
   wrap(stern,1.708,block,u=>mix(.226,.206,smooth((u-1.05)/.6)),u=>mix(mix(.338,.438,smooth((u-.395)/.070)),.336,smooth((u-1.045)/.16)),u=>mix(1,.42,smooth((u-.88)/.30))*mix(.35,1,smooth((1.715-u)/.035)));

   // ---- tail: a boot lid that drops to a silver line, lamps under it wrapped round the corners ----
   grid(g,range(hero?28:close?14:hi?7:4,t=>[[.690,.002],[.692,.013],[.712,.013],[.714,.002]].map(([y,l])=>stern(.955*t,y,l))),...silver,true);
   for(const [p,q,c] of [[.548,.800,ruby],[.800,1.010,amber]])blob(stern,[[p,.572,.668],[q,.572,.668]],c,p<.6?LIGHT:LENS,.016,{n:12,across:4,r0:p<.6?.020:0,r1:q>.9?.026:0});
   if(!far)blob(stern,[[.655,.576,.604],[.795,.576,.604]],[.80,.79,.77],LENS,.0195,{n:8,across:2,r0:.004,r1:.004});
   if(close){blob(stern,[[.544,.566,.674],[1.014,.566,.674]],null,null,.016,{n:22,r0:.020,r1:.026,rim:[.0085,...silver,.014]});if(hero)for(const x of [.590,.632,.674,.716,.758])line(stern,[[x,.608],[x,.662]],.0014,[.34,.012,.014],LIGHT,.0175);}
   if(hi){
    // The ribs along both edges of the lid, over its end and down to the line; the lid's own gap inside them.
    const ribs=[...range(hero?9:5,t=>bonnet(mix(4.150,5.300,t),.790)),...range(4,t=>rear(.790,mix(.775,.715,t),.006))].map((p,i)=>[p[0],p[1]+(i<=(hero?9:5)?.004:0),p[2]+(i<=(hero?9:5)?0:.006)]);
    g.tube(ribs,.010,.010,{sides:hero?8:4,c:silver[0],m:silver[1],up:[1,0,0]});
    line(bonnet,dense([[4.100,0],[4.100,.690],[4.130,.728],[5.300,.764]],.12),.0040,shut,seal,.003);
    // Bonnet gap, and the gutter down its middle ridge's edge.
    line(bonnet,dense([[1.360,0],[1.345,.640],[1.300,.742],[.900,.640],[.450,.475],[.130,.392]],.1),.0040,shut,seal,.003);
   }

   // ---- doors: gaps, handles, the silver under the glass, broad posts between the panes ----
   if(hi){
    const top=d=>ctx.B(d).yh-.020,front1=[[1.560,top(1.56)],[1.480,.800],[1.430,.700],[a,.560],[a,.262],[1.442,FOOT+.002],[2.372,FOOT+.002],[m,.244],[m,top(m)]];
    line(side,close?dense(front1,.12):front1,.0046,shut,seal,.003);
    line(side,close?dense([[m,.244],[2.428,FOOT+.002],[3.352,FOOT+.002],[b,.262],[3.332,.560],[3.322,top(3.3)]],.12):[[m,.244],[3.352,FOOT+.002],[3.322,top(3.3)]],.0046,shut,seal,.003);
    // (a hairline of silver just inside each gap)
    if(hero)for(const L of [[[1.572,.836],[1.492,.782],[1.446,.690],[1.440,.560],[1.440,.272],[1.456,.244],[2.366,.244],[2.384,.262],[2.384,.836]],[[2.416,.836],[2.416,.262],[2.434,.244],[3.330,.244],[3.336,.272],[3.317,.560],[3.306,.836]]])line(side,dense(L,.12),.0021,...silver,.002);
    for(const d of [2.262,3.186]){
     const h=(u,l)=>side(d+u,.765,l);
     g.tube([h(-.084,.004),h(-.080,.022),h(-.066,.028),h(.066,.028),h(.080,.022),h(.084,.004)],.0085,.0085,{sides:hero?8:4,c:silver[0],m:silver[1],up:[0,1,0]});
     if(hero)blob(side,[[d-.060,.742,.788],[d+.060,.742,.788]],deep,satin,.003,{n:6,across:2,r0:.018,r1:.018});
    }
    drum([side(2.318,.700)[0]+.004,.700,2.318],'x',[[.013,-.010],[.012,.006],[.0005,.008]],...silver,hero?12:7);
   }
   // Under the panes, over them, down the posts: all in the plane of the glass.
   const glassy=(d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];},low=d=>bonnet(d,S.cabin.base)[1]-.030,high=d=>rail(d)[1];
   if(!far)for(const [p,q] of POST)grid(g,(close?[0,.12,.4,.7,1]:hi?[0,.12,1]:[0,1]).map(y=>thin([[0,.000],[.03,.012],[.16,.017],[.40,.017],[.47,.010],[.53,.010],[.60,.017],[.84,.017],[.97,.012],[1,.000]],[0,2,7,9]).map(([v,l])=>{const d=mix(p,q,v);return glassy(d,y<.2?mix(ctx.B(d).yh-.020,ctx.B(d).yh+.024,y/.12):mix(ctx.B(d).yh+.024,high(d)-.012,(y-.12)/.88),l);})),...silver);
   if(!far){
    // The foot of the glass, on the doors' upper edge and the wing behind them.
    for(const [p,q] of [[1.590,POST[0][0]],[POST[0][1],POST[1][0]],[POST[1][1],3.990]])grid(g,range(hero?12:close?6:2,t=>{const d=mix(p,q,t);const y=ctx.B(d).yh;return [[-.020,.004],[-.010,.022],[.010,.020],[.020,.002]].map(([v,l])=>glassy(d,y+v,l));}),...silver);
    // The gutter: one line of silver from the foot of the windscreen, over the doors and down the last pillar.
    grid(g,range(hero?44:close?11:hi?8:5,t=>{const d=mix(1.470,3.985,t);return thin([[-.026,.002],[-.022,.013],[-.004,.017],[.008,.011],[.013,-.004]],[0,2,4]).map(([v,l])=>glassy(d,high(d)+v,l));}),...silver);
    // The slanted edge of the last window.
    if(hi){const q=[[3.520,high(3.52)-.050],[3.890,low(3.89)+.010]];grid(g,range(close?6:2,t=>[-.016,-.010,.030+.075*Math.sin(Math.PI*Math.min(1,.15+t*.85)),.036+.075*Math.sin(Math.PI*Math.min(1,.15+t*.85))].map((o,i)=>glassy(mix(q[0][0],q[1][0],t)+o,mix(q[0][1],q[1][1],t),i%3?.012:.002))),...silver);}
    // A frame round both screens, broad down the pillars.
    const frame=(k,u0,u1,t0,t1)=>{
     const N=close?(hero?14:8):4,up=(p,l)=>[p[0]+l*.4,p[1]+l,p[2]+(k?l:-l)*.4];
     grid(g,range(N,t=>[[u0,.002],[mix(u0,u1,.2),.009],[mix(u0,u1,.8),.009],[u1,.001]].map(([u,l])=>up(screen(k,t,u),l))),...silver);
     grid(g,range(N,t=>[[t0,.002],[mix(t0,t1,.25),.010],[mix(t0,t1,.75),.010],[t1,.002]].map(([v,l])=>up(screen(k,v,u1*t),l))),...silver);
    };
    frame(0,.915,.985,.945,.998);frame(2,.840,.945,.002,.100);
   }
  });
  if(!far){
   // Plate, the square door of the filler beside it, a word on the lid.
   const z=rear(0,.622,0)[2];
   tag(ctx,.622,z+.010,1,'VIP 64',[.82,.82,.79],[.016,.017,.020],.340,.088);
   for(const s of [-1,1])box(s*.183,.622,5.329,.026,.088,.012,[.012,.075,.42],enamel);
   blob(rear,[[.300,.490,.630],[.430,.490,.630]],tint(paint,.55),PAINT,.003,{n:6,across:2,r0:.012,r1:.012,rim:[.0085,...silver,.008]});
   if(hi)blob(rear,[[.318,.508,.612],[.412,.508,.612]],paint,PAINT,.010,{n:6,across:3,r0:.016,r1:.016});
   if(hi)letters(g,(x,y,l)=>rear(x,y,l),'GRAND',-.640,.746,.170,.028,...silver,{lift:.010,pen:.20});
   if(hi)spin(g,turned(front(0,.792,.072),[0,.10,-1]),[[.020,-.004],[.018,.006],[.0005,.009]],hero?18:9,[.030,.150,.42],enamel);
  }
  // The middle of each wheel: a broad plain disc, dished to a dark hub.
  for(const k of [0,1]){
   hoop(ctx,k,[[.176,-.030],[.172,-.014],[.120,-.018],[.058,-.034]],...silver,hero?32:0);
   if(!close)continue;
   hoop(ctx,k,[[.060,-.036],[.056,-.026],[.038,-.026],[.0005,-.036]],[.035,.036,.040],satin,hero?16:10);
   hoop(ctx,k,[[.292,.001],[.286,.007],[.256,.004],[.246,-.022]],...silver,hero?36:0);
  }
  if(!hi)return;

  // ---- cockpit: tan hide over black, the same for the four of them ----
  const form=(x,rows,c,q,{seg=14,e=3.6,sub=2}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:hero?seg:8,sub:hero?sub:1,c,m:q});
  // Only what shows above the doors matters until they open.
  const foot=hero?FLOOR:.60,back=(x,d,w,top,c)=>g.loft([[-.090,.92],[-.060,1],...(hero?[]:[[-.005,1]]),[.050,1],[.085,.95]].map(([o,q])=>({x,z:dz(d+o),w:w*q,bot:foot+.10,top,e:6,dz:.06})),{seg:hero?18:8,sub:hero?2:1,c,m:hide});
  const D0=1.520,D1=3.930;
  if(hero){
   grid(g,range(8,t=>[-IN,-.13,0,.13,IN].map((x,i)=>at(x,FLOOR,mix(D0,D1,t)))),ink,pile);
   for(const d of [D0,D1])grid(g,[FLOOR,.86].map(y=>[-IN,0,IN].map(x=>at(x,y,d))),ink,pile,d===D0);
   form(0,[[1.54,.34,FLOOR-.05,.42],[1.95,.26,FLOOR-.05,.33],[3.60,.24,FLOOR-.05,.31]],ink,pile,{e:4});
  }
  twin(()=>{
   // Front chairs: tan shells with a quilted black middle, a folding table on their backs.
   back(.365,2.300,.560,1.130,tan);
   if(close){
    const f=(x,y,l)=>at(x,y,2.198+.12*(y-.50)-l);
    grid(g,range(4,t=>[.190,.250,.320,.410,.470,.540].map(x=>f(x,mix(.55,1.110,t),.012))),ink,hide,false);
    if(hero)for(let j=0;j<5;j++)for(const s of [-1,1])line((x,y,l)=>f(x,y,.012+l),[[.365+s*.170,.570+j*.092],[.365,.605+j*.092]],.0022,pale,hide,.004);
    form(.365,[[2.386,.36,.620,.700],[2.400,.40,.600,.720],[2.460,.40,.600,.720],[2.474,.36,.620,.700]],pale,hide,{e:5});
    rod([[.250,.735,2.440],[.250,.735,2.500],[.480,.735,2.500],[.480,.735,2.440]],.008,steel,CHROME,6);
   }
   // A deep bench behind.
   if(!hero)return;
   for(const [s,w,x] of [[2.300,.560,.365],[3.680,.790,.400]]){
    form(x,[[s-.600,w*.92,FLOOR+.03,.440],[s-.560,w,FLOOR+.03,.490],[s-.300,w,FLOOR+.03,.492],[s-.040,w*.98,FLOOR+.03,.460]],tan,hide,{seg:18,e:6});
    grid(g,range(5,t=>[-1,1].map(q=>at(x+q*w*.33,.500-.004*t,mix(s-.520,s-.130,t)))),s<3?ink:pale,hide,true);
    for(let j=0;j<4;j++)grid(g,[-1,1].map(q=>[-.004,.004].map(o=>at(x+q*w*.33,.505,s-.480+j*.100+o))),s<3?pale:tan,hide,false);
   }
   for(const x of [.200,.530])rod([[x,FLOOR+.016,1.720],[x,FLOOR+.016,2.420]],.010,steel,METAL,5);
   form(.620,[[3.480,.10,.40,.600],[3.500,.13,.40,.620],[3.690,.13,.40,.640]],pale,hide,{e:4});
  });
  back(0,3.680,1.580,1.070,tan);
  form(0,[[3.480,.17,.48,.600],[3.500,.20,.47,.630],[3.690,.20,.47,.660]],pale,hide,{e:4});
  // Shelf behind the bench and the padded scuttle, both in the tan that shows through the screens.
  grid(g,range(4,t=>range(8,u=>{const x=mix(-.80,.80,u),d=mix(3.76,4.00,t);return [x,.880,dz(d-.10*(x/.8)**2)];})),tan,hide,false);
  const Dd=1.700,face=(x,y,l=0)=>at(x,y,Dd+.10*(.900-y)+l);
  grid(g,range(close?12:6,t=>{const x=mix(-.80,.80,t),q=.10*(x/.8)**2;return [[.906,-.24+q],[.930,-.10+q*.5],[.930,-.02],[.916,.020],[.880,.026]].map(([y,l])=>face(x,y,l));}),tan,hide,true);
  grid(g,range(close?12:6,t=>{const x=mix(-.80,.80,t);return [[.882,.022],[.780,.014],[hero?.640:.760,-.02]].map(([y,l])=>face(x,y,l));}),ink,satin,true);
  if(close){
   form(-.365,[[1.62,.30,.88,.960],[1.68,.40,.88,.982],[1.755,.38,.87,.976]],ink,hide,{e:3.4,seg:16});
   const dial=(x,y,q)=>{const p=turned(face(x,y,.050),[0,.10,1]);spin(g,p,[[q*1.14,-.02],[q*1.08,.008],[q,.010]],hero?20:8,steel,CHROME);spin(g,p,[[q,.006],[.0005,.007]],hero?18:8,[.012,.013,.015],enamel);
    if(hero)for(let j=0;j<7;j++){const r=-.5+j*.69;grid(g,[.66,.90].map(k=>[-1,1].map(w=>p(q*k,.0085,r+w*.06))),[.80,.80,.76],enamel);}};
   for(const x of [-.445,-.285])dial(x,.930,.056);
   if(hero){for(const x of [-.105,0,.105])dial(x,.830,.030);grid(g,[.180,.720].map(x=>[.820,.850].map(y=>face(x,y,.026))),steel,CHROME);for(const x of [-.700,.700])drum([x,.845,Dd+.030],'z',[[.040,-.02],[.040,.008],[.030,.010],[.0005,.004]],steel,CHROME,14);}
  }
  // The wheel: large and thin, on a raked column.
  const v=g.n,wx=-.365,wy=.888,wd=1.905,p=turned([wx,wy,dz(wd)],[0,.36,1]);
  g.tube(range(hero?40:close?18:10,t=>p(.186,0,t*2*Math.PI)),.0125,.0125,{sides:hero?8:5,c:ink,m:gloss,up:[0,0,1]});
  for(const r of [0,Math.PI,-Math.PI/2])grid(g,[.028,.182].map(q=>[-.014,.014].map(w=>p(Math.hypot(q,w),.002,r+Math.atan2(w,q)))),ink,gloss);
  if(close){g.tube(range(hero?30:12,t=>p(.118,.004,t*2*Math.PI)),.0045,.0045,{sides:hero?6:4,c:steel,m:CHROME,up:[0,0,1]});spin(g,p,[[.050,-.010],[.048,.012],[.0005,.020]],14,ink,hide);}
  for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
  if(!close)return;
  rod([[wx,wy-.012,wd-.03],[wx,wy-.085,Dd+.02]],.022,ink,satin,8);
  form(0,[[1.835,.20,1.232,1.292],[1.862,.22,1.226,1.296]],ink,hide,{seg:12});
  if(hero)for(let j=0;j<2;j++){const px=-.42+j*.13;rod([[px,.62,1.60],[px,.36,1.66]],.008,steel,METAL,5);box(px,.350,1.668,.070,.080,.012,ink,satin);}
 },
 };
}

// Four doors on their front edges, each taking its glass along; the posts and the frames of the windows stay.
export function openers25k(kit,{carve,above,beside,tools,moving,lacquer}){
 const {C,black,rubber,steel,CHROME,METAL,enamel,range,grid,pair}=kit,satin=C(.42,.1,.35),hide=C(.50,.03,.12),pile=C(.86);
 const lining=[.022,.023,.026],tan=[.46,.205,.018],pale=[.56,.27,.035],silver=[[.80,.81,.825],C(.36,.66,.25)];
 return {
 grosser(ctx,parts){
  const {g,S,B,dz,bonnet,side,pane,rail}=ctx,{rod,box}=tools(ctx),[a,m,b]=DOOR,crest=d=>B(Math.max(0,d)).yh;
  const HX=.945,seam=[[[1.560,.93],[1.476,.800],[1.428,.700],[a,.560],[a,.262],[1.442,FOOT],[m,FOOT],[m,.93]],[[m,.93],[m,FOOT],[3.352,FOOT],[b,.262],[3.322,.93]]];
  // The panes: from the silver under them to a finger's breadth below the gutter, between the pillar and the posts.
  const top=d=>rail(d)[1]-.060,lean=[[1.655,.80],[1.655,.915],[1.925,top(1.925)]];
  const glass=[[...lean,...range(4,t=>{const d=mix(1.96,POST[0][0],t);return [d,top(d)];}),[POST[0][0],.80]],[[POST[0][1],.80],...range(5,t=>{const d=mix(POST[0][1],POST[1][0],t);return [d,top(d)];}),[POST[1][0],.80]]];
  let at={...parts};
  const jamb=([x,y,d])=>[Math.sign(x)*(IN+.004),y,d];
  [0,1].forEach(k=>{
   // (where the body, the cabin and the car's own parts begin moves as the list is cut: note it on the way)
   const next={},seen=t=>{for(const q of ['cabin','interior','features'])if(next[q]===undefined&&t>=at[q])next[q]=g.i.length;return false;};
   const hd=k?m+.012:a+.012,[p,q]=k?[m,b]:[a,m],rules=[{pick:(c,t)=>seen(t)}];
   for(const s of [-1,1]){
    const hinge=[8,s*HX,.60,hd],cabinet=t=>t<at.cabin||t>=at.features;
    // the glass, with the frame it stands in
    rules.push({pick:([x,y,d],t)=>t>=at.cabin&&x*s>.66&&y>crest(d)-.012&&y<rail(Math.max(1.6,Math.min(3.9,d)))[1]&&d>p-.1&&d<q+.3,cut:beside(glass[k]),hinge});
    // the panel
    rules.push({pick:([x,y,d],t)=>(cabinet(t)||t<at.interior)&&x*s>IN&&y>FOOT-.03&&y<crest(d)+.020&&!(t>=at.features&&y>.84&&x*s<.905&&POST.some(([u,v])=>d>u&&d<v))&&d>p-.30&&d<q+.30,cut:[...beside(seam[k]),[-s,0,0,-(IN+.002)]],hinge,
     back:(r,t)=>t<at.cabin&&lacquer(r)&&r[3]*Math.sign(r[0])>.6?[.040,lining,satin]:null,jamb});
   }
   // The sheet across the car at the height of the belt goes with the second cut.
   if(k)rules.push({pick:([x,y,d],t)=>t<at.cabin&&Math.abs(x)<IN+.04&&y>bonnet(Math.max(0,d),x)[1]-.05,cut:above([[IN+.004,1.500],[-IN-.004,1.500],[IN+.004,3.950],[-IN-.004,3.950]])});
   carve(ctx,rules,kit);
   at={cabin:next.cabin??at.cabin,interior:next.interior??at.interior,features:next.features??at.features};
  });
  // What the doors shut against: the sill and its bright plate, the side of the well fore and aft, the post in the middle.
  pair(g,()=>{
   for(const [p,q] of [[a,m],[m,b]]){
    grid(g,range(8,t=>{const d=mix(p,q,t);return [[side(d,FOOT)[0]-.004,FOOT-.002,dz(d)],[IN,FOOT+.002,dz(d)],[IN-.002,FLOOR-.01,dz(d)]];}),lining,rubber);
    grid(g,range(6,t=>{const d=mix(p+.07,q-.07,t);return [.930,.835].map(x=>[x,FOOT+.007,dz(d)]);}),steel,METAL,true);
   }
   for(const [p,q] of [[1.500,1.560],[3.300,3.930]])grid(g,range(4,t=>[FLOOR,.60,.90].map(y=>[IN,y,dz(mix(p,q,t))])),lining,hide);
   const post=(d,w,x0,x1)=>grid(g,[[x1,-w],[x0,-w],[x0,w],[x1,w]].map(([x,o])=>[FLOOR,.40,.62,.865].map(y=>[x,y,dz(d+o)])),lining,satin);
   post(2.400,.045,.900,IN-.03);
   for(const y of [.34,.68])for(const [d,o] of [[a,.012],[m,.050]])rod([[.880,y,d+o],[.925,y,d+o+.01]],.014,steel,METAL,6);
   for(const d of [2.362,3.300])box(.880,.560,d,.030,.060,.020,steel,CHROME);
  });
  // Inside each door: black above, a tan panel below, arm rest, handle, winder; a clear frame round its glass.
  pair(g,()=>[0,1].forEach(k=>moving(ctx,[8,HX,.60,k?m+.012:a+.012],()=>{
   const [p,q]=k?[m+.050,3.290]:[a+.110,m-.050],lie=y=>k?0:.10*smooth((y-.62)/.24),w=(d,y,l)=>[side(d,Math.min(y,.84))[0]-.044-l,y,dz(d)];
   const panel=(p0,p1,y0,y1,c,mt,l)=>grid(g,range(6,t=>[y0,mix(y0,y1,.5),y1].map(y=>w(mix(p0+lie(y),p1,t),y,l))),c,mt,true);
   panel(p-.02,q+.02,.262,.842,lining,hide,0);panel(p+.02,q-.02,.300,.560,tan,hide,.008);panel(p+.02,q-.02,.700,.826,tan,hide,.008);
   for(const y of [.565,.694])grid(g,range(6,t=>[-.004,.004].map(o=>w(mix(p+.02+lie(y),q-.02,t),y+o,.010))),steel,CHROME,true);
   const mid=mix(p,q,.52);box(w(mid,.60,0)[0]-.030,.612,mid,.060,.050,.420,pale,hide);
   const h=w(q-.170,.650,.012);rod([[h[0],.650,q-.170],[h[0]-.018,.650,q-.165],[h[0]-.020,.655,q-.060]],.007,steel,CHROME,6);
   const c=w(p+.260,.500,.012);g.lathe([c[0],c[1],c[2]],[[.022,.004],[.020,-.010],[.0005,-.012]],{axis:'x',segs:12,c:steel,m:CHROME});rod([[c[0]-.012,.500,p+.260],[c[0]-.020,.440,p+.292]],.006,steel,CHROME,6);
   const F=glass[k].filter(([,y])=>y>.82),low=[F[0][0],.872],end=[F.at(-1)[0],.872],edge=[low,...F,end,low].map(([d,y])=>{const v=pane(d,y);return [v[0]+.001,v[1],v[2]];});
   g.tube(edge,.0070,.0070,{sides:5,c:[.62,.63,.64],m:C(.16,.25,.6),up:[1,0,0]});
   if(!k){const v=[[2.000,.872],[1.985,top(1.985)]].map(([d,y])=>pane(d,y));g.tube(v,.0085,.0085,{sides:5,c:silver[0],m:silver[1],up:[1,0,0]});}
  })));
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES25K,wheels:WHEELS25K,features:features25k,openers:openers25k};
