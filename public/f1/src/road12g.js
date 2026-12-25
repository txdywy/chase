// The chopped open custom of 1949, one of the 2012 Red Line Club releases, in the form of road12.js and with the open cockpit of
// road24h.js: round wings that run back into the doors, a bonnet that narrows to the nose, skirts over the hind wheels, a low
// split screen, cream benches and a plated pipe along each sill. From photographs of the casting and published dimensions;
// no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const EDGE=d=>mix(.255,.620,smooth((d+.05)/1.35)),LID=1.380,L0=4.800;
// The well for the seats: its two ends and half its width. Shut lines of the doors.
const PIT=[1.600,3.880],IN=.665,DOOR=[1.560,2.850],FOOT=.255;

export const SHAPES12G={
 merc:{
  front:.780,length:L0,fairing:.12,crisp:.020,clearance:.040,ownDoors:true,
  shoulder:[.200,.150],sill:.190,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.50),b=smooth((d-3.5)/.9);return [.200-.050*e+.020*b,.150-.020*e+.030*b];},
  arches:[[.390,.004,0,1],[.385,-.410,.17,.83]],
  body:[[0,.830,.750,.740],[.04,.876,.794,.800],[.12,.920,.838,.856],[.30,.962,.880,.900],[.60,1.000,.912,.930],[1.00,1.036,.944,.944],[1.40,1.066,.980,.950],[1.70,1.076,.998,.950],[2.60,1.080,1.004,.950],[3.40,1.078,1.000,.950],[3.80,1.060,.980,.950],[4.10,1.004,.922,.944],[4.36,.920,.848,.922],[4.56,.830,.766,.886],[4.70,.744,.692,.836],[4.77,.682,.642,.794],[L0,.640,.606,.762]],
  nose:[[.250,.150],[.330,.080],[.430,.030],[.540,.006],[.630,0],[.720,.010],[.790,.028]],
  tail:[[.250,.160],[.330,.080],[.420,.026],[.500,.002],[.560,0],[.620,.012]],
  sweep:[.150,.140],
  cabin:{open:{foot:[1.480,.700],top:[1.770,.610,1.345],bow:.130,plain:true},a:1.500,b:1.780,c:3.860,d:3.870,base:.700,roof:.600,door:2.850,quarter:3.700,frit:.5},
  lid:{open:.250,start:PIT[0],end:PIT[1],half:()=>IN,c:'#000000',m:[.8,0,0]},
  seat:2.62,trimming:['#e2d3a6','#17181b',true],cuts:[[0,.04,.09,.16,.24,.33,.43,.53,.62,.71,.81,.90,1],[0,.08,.17,.30,.46,.62,.78,.90,1]],columns:20,fan:28,
  bonnet(d,x,{yc,yh,f}){
   // a lid that stands proud between two hollows and draws in towards the nose
   const on=smooth((d-.06)/.24)*(1-smooth((d-LID)/.10)),e=x-EDGE(d);
   return yc+(yh-yc)*f*f+on*(.012*(1-smooth((e+.110)/.130))-.012*bump(e-.030,.095));
  },
  sideWidth(d,y,{w,t,top,axles}){
   const [f]=axles,q=Math.hypot(d-f[0],Math.max(0,y-f[1]))-f[1],o=.012*smooth((.070-q)/.050)*smooth((top-.010-y)/.09);
   // the front wing's line falls across the door and dies away; a second swell begins behind it over the hind wheel
   const line=mix(.900,.660,smooth((d-.30)/2.50)),fall=.016*smooth((line+.060-y)/.150)*(1-smooth((d-2.10)/.90))*smooth((d-.12)/.30);
   const hip=.018*smooth((d-2.78-.25*Math.max(0,.80-y))/.34)*smooth((.930-y)/.180);
   return w-.016+fall+hip+.004*Math.sin(Math.PI*Math.min(1,t*1.15))-.060*t**3+o;
  },
  hem:(d,open)=>Math.max(open,d<.48?mix(.275,.200,smooth(d/.44)):d>4.30?mix(.205,.300,smooth((d-4.30)/.48)):.190),floor:d=>d<.48?.270:d>4.35?.290:.185,
 },
};
export const WHEELS12G={
 // bright wheels with a deep ring of slots and a small cap, a broad whitewall round them
 merc:{count:10,width:.0300,lip:.026,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.90,1.0,1.10,1.55],cap:'#d9dcdf',wall:[.008,.080]},
};

export function features12g(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,steel,glass,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.10),pile=C(.86),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],ruby=[.74,.030,.022],cream=[.70,.58,.33],wool=[.16,.135,.085];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 merc(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum,lamp}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB,[a,b]=DOOR,at=(x,y,d)=>[x,y,dz(d)];
  twin(()=>{
   // ---- nose: a wide dark mouth with a painted rib down its middle and a plated bar floating low in it; lamps in the wings ----
   blob(prow,[[-.02,.450,.735],[.360,.452,.724],[.480,.462,.690],[.560,.500,.620]],coal,satin,.003,{n,across:4,r0:0,r1:.050,rim:[.011,...chrome,.014]});
   if(hi)for(const y of [.560,.615,.668])blob(prow,[[-.02,y-.007,y+.007],[.440,y-.007,y+.007],[.500,y-.004,y+.004]],...chrome,.012,{n,across:3,r0:0,r1:.006});
   blob(prow,[[-.02,.478,.522],[.440,.478,.522],[.505,.486,.514]],...chrome,.050,{n,across:hi?6:3,r0:0,r1:.018,rim:!hi?null:[.008,...chrome,.030]});
   if(hi)line(prow,[[0,.455],[0,.600],[0,.735]],.0300,paint,PAINT,.016);
   {const x=.655,y=.690,p=prow(x,y,0);lamp([x,y,p[2]-dz(0)-.004],[.16,.04,-1],.090,{ring:steel,c:[.80,.80,.78],out:.028,bucket:.05});}
   beam(ctx,prow,0,1.110,n,!hi?[[.384,.010],[.322,.084],[.262,.0]]:[[.388,.000],[.384,.046],[.366,.074],[.324,.086],[.288,.074],[.266,.046],[.262,.000]],...chrome,(u,[y,l])=>{const k=smooth((u-.72)/.36);return [y+.010*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.12-u)/.05)):l];});
   // ---- tail: slim upright lamps in the wings, a sunken panel under the lid, the bumper ----
   blob(stern,[[.640,.470,.600],[.655,.450,.622],[.700,.450,.618],[.714,.470,.596]],ruby,LIGHT,.020,{n:close?10:5,across:close?6:3,r0:.016,r1:.016,rim:!hi?null:[.010,...chrome,.022]});
   beam(ctx,stern,0,1.110,n,!hi?[[.400,.010],[.338,.084],[.276,.0]]:[[.404,.000],[.400,.046],[.382,.074],[.340,.086],[.304,.074],[.282,.046],[.278,.000]],...chrome,(u,[y,l])=>{const k=smooth((u-.72)/.36);return [y+.010*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.12-u)/.05)):l];});
   if(hi)for(const f of [prow,stern]){const o=f===stern?.016:0;blob(f,[[.300,.250+o,.450+o],[.314,.236+o,.464+o],[.346,.236+o,.464+o],[.360,.250+o,.450+o]],...chrome,.096,{n:8,across:6,r0:.016,r1:.016,rim:[.010,...chrome,.086]});}
   // ---- flank: doors, the plated pipe under the sill with its open end, the edge of the skirt ----
   for(const [d0,d1] of [[1.080,3.240]])grid(g,range(close?24:hi?10:4,t=>range(hi?8:4,u=>{const q=(u*.5+.0)*2*Math.PI-Math.PI/2,d=mix(d0,d1,t),p=side(d,.215,0);return [p[0]-.030+.036*Math.cos(q)*mix(.6,1,smooth(t/.04)),.200+.036*Math.sin(q),dz(d)];})),...chrome);
   if(far)return;
   {const p=side(3.240,.215,0)[0]-.030;drum([p,.200,3.240],'z',[[.036,-.01],[.040,.02],[.050,.075],[.048,.090],[.040,.088],[.030,.02],[.0005,-.02]],...chrome,close?18:8);}
   if(hi){line(side,dense([[a,.960],[a-.006,.900],[a-.004,FOOT+.050],[a+.030,FOOT],[b-.030,FOOT],[b,FOOT+.040],[b+.004,.900],[b,.960]],close?.10:.2),.0050,shut,seal,.004);
    const D=Z-A;line(side,dense([[3.350,.250],[3.390,.470],[3.450,.530],[4.080,.530],[4.150,.480],[4.210,.300]],close?.08:.2),.0048,shut,seal,.004);}
   // ---- lid: shut line, hollow lines beside it, the edge of the boot ----
   line(bonnet,[...(hi?[[.136,0],[.140,.120],[.160,.230]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.200,LID-.030,t);return [d,EDGE(d)+.012];}),[LID,.560],[LID+.004,0]],.0062,deep,seal,.006);
   if(hi)line(bonnet,dense([[3.990,0],[3.990,.500],[4.030,.570],[4.420,.500],[4.560,.420],[4.600,.360],[4.610,0]],.14),.0044,shut,seal,.004);
   if(hi)for(const d of [1.420,1.436,1.452])line(bonnet,[[d,.180],[d,.420]],.0045,deep,seal,.003);
   // ---- the screen: a bright post in the middle, sun visor edge ----
   if(close)rod([[.26,1.080,1.470],[.32,1.110,1.530],[.06,1.150,1.590]],.0050,ink,satin,5);
   if(hi){rod([[.800,1.000,1.800],[.930,1.020,1.785],[.985,1.050,1.770]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.760+v),x:.995,w:.104*k,top:1.066+.042*k,bot:1.066-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
  });
  if(!far){
   g.tube(range(6,t=>{const p=ctx.screen(0,t,0);return [0,p[1],p[2]-.002];}),.0110,.0110,{sides:close?6:4,c:steel,m:CHROME});
   box(0,.180,2.600,1.40,.030,2.00,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  // ---- the folded top under a dark cover behind the seats ----
  if(!far)grid(g,range(close?18:hi?8:4,t=>{const x=mix(-IN-.020,IN+.020,t),e=smooth((IN+.020-Math.abs(x))/.12),y=bonnet(PIT[1]-.10,Math.min(IN,Math.abs(x)))[1];return [[.80,3.540],[y-.030,3.535],[y+.022*e,3.560],[y+.046*e,3.640],[y+.040*e,3.760],[y+.014*e,3.860],[y-.026,3.905]].map(([v,d])=>at(x,v,d));}),coal,hide,true);
  if(hi)for(const x of [-.30,.30])box(x,bonnet(3.70,.3)[1]+.047,3.680,.040,.006,.20,ink,satin);
  if(hero)tag(ctx,.450,stern(0,.450,.020)[2],1,'LOW 49',[.012,.012,.013],[.86,.86,.84],.260,.080);
  if(!hi)return;
  // ---- cockpit ----
  const F=.235,H=1.050,form=(x,rows,c,q,{seg=14,e=3.6,sub=2}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:hero?seg:8,sub:hero?sub:1,c,m:q});
  grid(g,range(close?6:2,t=>[-IN+.004,0,IN-.004].map(x=>at(x,F,mix(PIT[0]+.01,PIT[1]-.01,t)))),wool,pile);
  const bench=(s,top,split,low)=>{
   form(0,[[s-.58,1.20,F,low],[s-.54,1.26,F,low+.060],[s-.10,1.26,F,low+.040],[s,1.22,F,low+.04]],cream,hide,{seg:20,e:7});
   twin(()=>{
    g.loft([[-.080,.98],[-.050,1.02],[.040,1.02],[.075,.98]].map(([o,q])=>({x:split?.322:.312,z:dz(s+.04+o),w:(split?.590:.626)*q,bot:low-.04,top,e:6,dz:.110})),{seg:hero?20:close?12:8,sub:hero?2:1,c:cream,m:hide});
    if(!close)return;
    // broad pleats down the back and along the seat
    const K=hero?8:4,x0=.060,x1=.585,mid=(low+top)/2,half=(top-low)/2,face=(x,y,l)=>at(x,y,s-.048+.104*(y-mid)/half-l),seat=(x,d,l)=>at(x,low+mix(.061,.045,unit((d-s+.54)/.46))+l,d);
    const ribs=range(K*4,t=>[mix(x0,x1,t),.012*Math.abs(Math.sin(t*K*Math.PI))]);
    grid(g,ribs.map(([x,l])=>[low+.100,mix(low,top,.45),mix(low,top,.70),top-.050].map(y=>face(x,y,.036+l))),cream,hide);
    grid(g,ribs.map(([x,l])=>[s-.525,s-.30,s-.110].map(d=>seat(x,d,.004+l))),cream,hide,true);
   });
  };
  bench(S.seat,1.120,true,.560);bench(3.420,1.130,false,.580);
  // Dash: a padded top over a painted face, one round of dials, a radio in the middle.
  const D=1.740,face=(x,y,l=0)=>at(x,y,D+.10*(H-y)+l);
  grid(g,range(close?10:4,t=>{const x=mix(-.655,.655,t);return [[H-.020,-.14],[H+.006,-.04],[H,.012],[H-.016,.022],[H-.200,.010],[H-.220,-.05]].map(([y,l])=>face(x,y,l));}),tint(paint,.55),PAINT,true);
  twin(()=>{
   // Inner doors in cream with a dark foot and a bright pull.
   const w=(d,y,l)=>at(IN-.010-l,y,d),panel=(p0,p1,y0,y1,c,q,l)=>grid(g,[p0,p1].map(d=>[y0,y1].map(y=>w(d,y,l))),c,q,true);
   panel(PIT[0]+.02,3.52,F,H-.045,coal,hide,0);panel(a+.12,b-.10,.480,H-.075,cream,hide,.007);panel(b+.06,3.46,.480,H-.075,cream,hide,.007);
   if(close){rod([[IN-.018,.860,2.10],[IN-.044,.860,2.12],[IN-.044,.860,2.28],[IN-.018,.860,2.30]],.0085,...chrome,6);panel(a+.12,b-.10,.700,.712,...chrome,.012);}
  });
  if(!close)return;
  const dial=(x,y,q)=>{const p=turned(face(x,y,.020),[0,.10,1]);spin(g,p,[[q*1.14,0],[q*1.10,.008],[q,.010]],hero?24:10,...chrome);spin(g,p,[[q,.006],[.0005,.007]],hero?20:8,[.60,.55,.42],enamel);
   if(hero)for(let j=0;j<9;j++){const r=-.5+j*.52;grid(g,[.70,.90].map(k=>[-1,1].map(v=>p(q*k,.0085,r+v*.05))),ink,enamel);}};
  dial(-.340,H-.110,.078);dial(-.190,H-.115,.036);dial(-.490,H-.115,.036);dial(.340,H-.110,.060);
  grid(g,[-.110,.110].map(x=>[H-.185,H-.035].map(y=>face(x,y,.022))),...chrome);
  if(hero)for(let j=0;j<7;j++)grid(g,[-.096,.096].map(x=>[H-.172+j*.019,H-.164+j*.019].map(y=>face(x,y,.026))),ink,satin);
  form(0,[[1.70,.24,F,.52],[2.02,.22,F,.340],[2.10,.18,F,.28]],wool,pile,{seg:12});
  // The wheel: a cream rim, three bright spokes and a horn ring.
  const v=g.n,wx=-.340,wy=.985,wd=1.985,p=turned([wx,wy,dz(wd)],[0,.42,1]);
  g.tube(range(hero?40:18,t=>p(.186,0,t*2*Math.PI)),.0125,.0125,{sides:hero?8:5,c:cream,m:gloss,up:[0,0,1]});
  g.tube(range(hero?30:14,t=>p(.105,.006,t*2*Math.PI)),.0050,.0050,{sides:5,c:steel,m:CHROME,up:[0,0,1]});
  for(const r of [-Math.PI/2,Math.PI/8,Math.PI*7/8])grid(g,[.028,.182].map(q=>[-.014,.014].map(w=>p(Math.hypot(q,w),.002,r+Math.atan2(w,q)))),steel,METAL);
  spin(g,p,[[.042,-.010],[.040,.012],[.0005,.018]],14,...chrome);
  for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
  rod([[wx,wy-.012,wd-.03],[wx,wy-.100,D+.02]],.018,ink,satin,8);
  rod([[.030,F,2.080],[.030,.560,2.060],[.010,.700,2.140]],.009,...chrome,7);drum([.010,.712,2.148],'y',[[.0005,-.022],[.020,-.012],[.024,.002],[.018,.018],[.0005,.024]],cream,gloss,14);
 },
 };
}

export function openers12g(kit,api){
 return {
 // The narrow lid turns up at the cowl.
 merc:coupeBay(kit,api,{LID,EDGE,half:.250,high:1.000,lip:9,D:.030,Y:.050,start:.140,shelf:-.070}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12G,wheels:WHEELS12G,features:features12g,openers:openers12g};
