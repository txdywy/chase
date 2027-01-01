// More of the 2025 Red Line Club releases, in the form of road26.js: a round-shouldered grand tourer
// under a tall hoop of a wing, a small front-driven coupe with narrow lamps, and a square-cut coupe
// with twin nostrils and a lip like a tray, and a long-nosed coupe whose whole front tips forwards. From the maker's photographs and published dimensions; no scans,
// third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {curve,parts26} from './road26f.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];

export const SHAPES25B={
 // Every panel drawn full: a long bonnet falling between round wings, a glasshouse like a drop, haunches
 // wider than the doors, a high tail cut off square.
 supra:{
  front:.910,length:4.430,fairing:.13,crisp:.016,clearance:.028,ownDoors:true,
  shoulder:[.130,.105],sill:.200,flare:[0,.5,.6],sidewall:[.006,.006],
  shoulderAt(d){const f=smooth(d/.25)*smooth((1.7-d)/.5),b=smooth((d-2.6)/.6)*smooth((4.43-d)/.45);return [.080+.075*f+.095*b,.065+.055*f+.070*b];},
  body:[[0,.600,.560,.705],[.05,.628,.596,.760],[.13,.658,.640,.806],[.26,.694,.690,.838],[.45,.740,.742,.856],[.70,.792,.792,.866],[.91,.830,.815,.868],[1.20,.872,.832,.864],[1.55,.905,.850,.860],[2.2,.915,.866,.858],[2.7,.920,.890,.874],
   [3.1,.922,.912,.896],[3.46,.925,.914,.902],[3.80,.922,.902,.890],[4.10,.908,.880,.860],[4.30,.884,.856,.820],[4.43,.856,.832,.770]],
  nose:[[.140,.060],[.19,.022],[.28,.002],[.44,0],[.505,.006],[.545,.030],[.600,.058]],
  tail:[[.300,.080],[.36,.030],[.46,.004],[.60,0],[.765,.004],[.785,.020],[.860,.040]],
  sweep:[.235,.170],
  roof:[[1.62,.948],[1.78,1.042],[1.94,1.122],[2.10,1.182],[2.26,1.216],[2.48,1.232],[2.72,1.224],[2.96,1.192],[3.20,1.136],[3.45,1.062],[3.70,.986],[3.86,.938]],pull:.13,
  cabin:{a:1.500,b:2.150,c:2.900,d:3.820,base:.695,roof:.510,door:2.860,quarter:3.120,taper:.26,crown:.043,round:.110,blend:.28,margin:[.935,.865],trim:.020,frit:.900,oval:.30},
  seat:2.42,trimming:['#d8c48e','#c9b47c',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid swells in two soft folds that run out towards the lamps
   const y=mix(yc,yh,smooth((t-.30)/.70)),in_=smooth((d-.25)/.25)*(1-smooth((d-1.15)/.35));
   return y+.012*in_*bump(x-mix(.33,.50,unit((d-.25)/1.1)),.085)-.006*in_*bump(x,.20);
  },
  sideWidth(d,y,{w,t,axles}){
   const waist=smooth((d-1.15)/.5)*(1-smooth((d-2.45)/.65));
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.12,Math.max(0,y-r))-r-.030;o=Math.max(o,(k?.022:.018)*smooth((.24-q)/.24));o+=.006*bump(q-.012,.026);});
   const [f,b]=axles,skirt=(d>f[0]&&d<b[0])?.024*smooth((.262-y)/.05)*smooth((d-f[0]-f[1])/.08):0;
   return w-.004-waist*(.026*bump(y-.44,.17)+.006)-.046*t**2.8+o*smooth((y-.2)/.12)+skirt;
  },
  hem:(d,open)=>Math.max(open,mix(.170,0,smooth((d-.02)/.30)),mix(0,.330,smooth((d-3.85)/.45))),floor:d=>mix(.150,.330,smooth((d-3.75)/.5)),
 },
 // Low and narrow: a wedge of a bonnet between slim lamps, big panes, a roof that runs out into the glass
 // of the hatch, thin mouldings drawn along the flanks.
 itr:{
  front:.860,length:4.350,fairing:.12,crisp:.012,clearance:.026,ownDoors:true,rhd:true,
  shoulder:[.085,.065],sill:.090,flare:[0,.5,.6],sidewall:[.006,.006],
  shoulderAt(d){const e=1-smooth(d/.28),b=1-smooth((4.35-d)/.32);return [.088-.030*e-.018*b,.068-.030*e-.014*b];},
  body:[[0,.548,.574,.722],[.05,.566,.584,.768],[.13,.602,.606,.800],[.24,.652,.640,.820],[.38,.704,.682,.830],[.55,.754,.722,.836],[.86,.822,.768,.842],[1.10,.858,.798,.842],[1.24,.870,.812,.841],[1.50,.866,.822,.840],[1.9,.876,.848,.838],[2.4,.900,.878,.840],[2.9,.930,.904,.846],
   [3.43,.958,.924,.852],[3.75,.962,.928,.844],[4.00,.946,.920,.824],[4.20,.918,.896,.796],[4.35,.886,.866,.756]],
  nose:[[.085,.030],[.110,.006],[.160,0],[.350,0],[.405,.004],[.430,.016],[.470,.044],[.530,.090],[.575,.122]],
  tail:[[.205,.110],[.250,.056],[.33,.026],[.44,.004],[.520,0],[.552,.014],[.578,.082],[.66,.094],[.78,.084],[.84,.104],[.890,.136]],
  sweep:[.255,.150],
  roof:[[1.36,.920],[1.50,.984],[1.66,1.062],[1.82,1.140],[1.96,1.208],[2.10,1.246],[2.28,1.268],[2.48,1.274],[2.70,1.262],[2.90,1.232],[3.10,1.176],[3.30,1.112],[3.50,1.046],[3.68,.986]],pull:.075,
  cabin:{a:1.230,b:1.960,c:2.920,d:3.720,base:.700,roof:.520,door:2.625,quarter:3.290,crown:.030,round:.080,pull:[.150,.060,-.030,-.040],blend:.26,margin:[.930,.905],trim:.018,frit:.890,lean:-.03,
   outline:[[1.500,.826,.830],[1.560,.829,.872],[1.700,.834,.970],[1.860,.841,1.066],[2.000,.848,1.132],[2.140,.854,1.170],[2.340,.864,1.186],[2.560,.874,1.182],[2.760,.884,1.150],[2.940,.892,1.086],[3.080,.900,1.024],[3.200,.908,.968],[3.262,.914,.936],[3.288,.920,.924]]},
  seat:2.32,trimming:['#17181b','#24262b'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // two creases closing on the badge; between the lamps the lid dips to the slot
   const y=mix(yc,yh,smooth((t-.20)/.80)),on=smooth((d-.12)/.25)*(1-smooth((d-1.10)/.20));
   return y+.009*on*bump(x-mix(.26,.50,unit((d-.1)/1.05)),.10);
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.10,Math.max(0,y-r))-r-.026;o=Math.max(o,(k?.012:.016)*smooth((.20-q)/.20)*smooth((top+.01-y)/.12));o+=.006*bump(q-.010,.020)*smooth((y-.12)/.1);});
   const [f,b]=axles,mid=d>f[0]&&d<b[0]?1:0,skirt=mid*.014*smooth((.215-y)/.016);
   const m=y-.412,strip=.007*smooth((m+.012)/.008)*(1-smooth((m-.004)/.008))*smooth((d-.35)/.2)*smooth((3.9-d)/.2);
   return w+.006*Math.sin(Math.PI*Math.min(1,t*1.1))-.026*t**2.6+o+skirt+strip;
  },
  hem:(d,open)=>Math.max(open,mix(0,.205,smooth((d-3.80)/.46))),floor:d=>mix(.085,.215,smooth((d-3.7)/.45)),
 },
 // Three clean boxes: a flat bonnet over square lamps, tall panes under a level roof, a high short boot
 // with its edge turned up, black strips along the bumpers and doors.
 e36:{
  front:.660,length:4.340,fairing:.10,crisp:.010,clearance:.028,ownDoors:true,
  shoulder:[.085,.070],sill:.150,flare:[0,.5,.6],sidewall:[.006,.006],
  shoulderAt(d){const e=1-smooth(d/.26),b=1-smooth((4.34-d)/.30);return [.085-.030*e-.020*b,.070-.030*e-.020*b];},
  body:[[0,.652,.640,.762],[.05,.676,.662,.794],[.16,.708,.696,.814],[.35,.764,.748,.828],[.66,.824,.804,.838],[.97,.868,.838,.839],[1.23,.890,.858,.837],[1.9,.912,.882,.838],[2.6,.930,.902,.844],[3.1,.950,.922,.850],
   [3.42,.968,.940,.852],[3.75,.990,.954,.846],[4.05,1.006,.960,.828],[4.22,1.020,.956,.806],[4.34,1.012,.938,.780]],
  nose:[[.120,.040],[.150,.010],[.200,0],[.410,0],[.478,0],[.492,.034],[.560,.040],[.650,.052]],
  tail:[[.280,.080],[.320,.030],[.400,.008],[.520,0],[.622,0],[.640,.036],[.720,.050],[.900,.046],[.980,.018],[1.020,.024]],
  sweep:[.185,.105],
  roof:[[1.38,.990],[1.56,1.112],[1.74,1.212],[1.90,1.270],[2.04,1.292],[2.45,0],[2.92,1.290],[3.12,1.262],[3.32,1.190],[3.52,1.106],[3.66,1.046]],pull:.080,
  cabin:{a:1.250,b:1.930,c:3.120,d:3.745,base:.695,roof:.560,door:2.590,quarter:3.400,taper:.34,crown:.036,round:.060,blend:.24,margin:[.925,.900],trim:.020,frit:.920},
  seat:2.32,trimming:['#1a1b1e','#3a3d43'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   const y=yc+(yh-yc)*f*f,on=smooth((d-.12)/.2)*(1-smooth((d-1.05)/.2));
   // the raised middle of the lid, widening from the nostrils to the screen
   return y+.012*on*(1-smooth((x-mix(.24,.42,unit(d/1.2)))/.16));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.12,Math.max(0,y-r))-r-.028;o=Math.max(o,(k?.016:.018)*smooth((.22-q)/.22)*smooth((top+.01-y)/.12));o+=.006*bump(q-.010,.020)*smooth((y-.18)/.1);});
   const [f,b]=axles,mid=d>f[0]&&d<b[0]?1:0,skirt=mid*.030*smooth((.305-y)/.045);
   const c=y-mix(.800,.850,unit((d-1.2)/2.4)),line=c>0?.006*Math.exp(-c/.03):.006*bump(c,.030);
   return w+.004*Math.sin(Math.PI*Math.min(1,t*1.1))-.024*t**2.6+Math.max(o,skirt)+line;
  },
  hem:(d,open)=>Math.max(open,mix(0,.270,smooth((d-3.90)/.36))),floor:d=>mix(.140,.290,smooth((d-3.8)/.4)),
 },
 // A third of it bonnet: a round nose with an open mouth, wings like barrels, a small tall cabin set far
 // back whose roof falls in one line to a narrow tail.
 etype:{
  front:.860,length:4.400,fairing:.16,crisp:.018,clearance:.026,ownDoors:true,rhd:true,well:.50,
  shoulder:[.17,.16],sill:.255,columns:14,fan:30,flare:[0,.5,.6],sidewall:[.006,.006],
  arches:[null,[.352,-.040,0,1]],
  shoulderAt(d){const f=smooth(d/.60),b=smooth((4.400-d)/.70);return [.085+.125*Math.min(f,b),.080+.110*Math.min(f,b)];},
  body:[[0,.566,.548,.560],[.05,.604,.588,.608],[.14,.660,.648,.664],[.30,.728,.716,.728],[.55,.790,.774,.784],[.86,.838,.810,.812],[1.20,.872,.830,.826],[1.55,.892,.840,.828],[1.95,.900,.844,.822],[2.40,.900,.848,.814],
   [2.90,.900,.858,.818],[3.25,.898,.860,.820],[3.50,.888,.846,.808],[3.75,.866,.812,.778],[3.98,.822,.774,.728],[4.18,.772,.734,.664],[4.31,.732,.702,.604],[4.400,.702,.676,.545]],
  nose:[[.300,.200],[.345,.100],[.400,.032],[.460,.004],[.515,0],[.545,.012],[.580,.050]],
  tail:[[.400,.150],[.460,.068],[.520,.018],[.580,0],[.630,.003],[.680,.026],[.730,.070]],
  sweep:[.250,.260],
  roof:[[2.00,.978],[2.10,1.056],[2.22,1.118],[2.36,1.156],[2.52,1.176],[2.68,0],[2.88,1.166],[3.08,1.126],[3.30,1.058],[3.52,.976],[3.72,.898],[3.84,.858]],pull:.16,
  cabin:{a:1.900,b:2.220,c:3.060,d:3.850,base:.580,roof:.462,door:2.850,quarter:3.440,taper:.42,crown:.042,round:.120,blend:.30,margin:[.930,.800],trim:.016,frit:.90,oval:.34,chrome:true,own:true,pull:[.270,.090,-.050,-.130]},
  seat:2.62,dash:[.80,.13],trimming:['#b98a4c','#8a6230',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t}){
   // a bulge for the tall engine down the middle, a hollow to each side of it, the crests of the wings
   const on=smooth((d-.20)/.55)*(1-smooth((d-1.80)/.16)),y=mix(yc,yh,smooth((t-.22)/.78));
   return y+on*(.026*(1-smooth((x-.075)/.105))-.010*bump(x-.27,.10)+.006*bump(x-.52,.10));
  },
  sideWidth(d,y,{w,t,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r-(k?.004:.026);o=Math.max(o,.007*bump(q-.012,.026));});
   const [f,b]=axles,skirt=(d>f[0]&&d<b[0])?.020*smooth((.296-y)/.02):0;
   return w+.014*Math.sin(Math.PI*Math.min(1,t*1.25))-.105*t**2.2+o*smooth((y-.27)/.10)+skirt;
  },
  hem:(d,open)=>Math.max(open,mix(.345,.255,smooth(d/.45)),mix(0,.450,smooth((d-3.70)/.60))),floor:d=>mix(mix(.345,.235,smooth(d/.45)),.450,smooth((d-3.55)/.45)),
 },
};

export const WHEELS25B={
 // bright wires, laced both ways between the hub and the rim
 etype:{count:15,width:.0042,lip:.016,twist:0,dish:.016,polished:true,lace:2},
 // six straight spokes in white, lip and all
 itr:{matt:true,count:6,width:.0235,lip:.017,twist:0,caliper:'#33363a',dish:.026,cap:'#e6e8ea',taper:[1.02,.92,.86,1.06]},
 e36:{count:10,width:.0105,lip:.019,twist:0,caliper:'#33363a',dish:.030,hub:true,taper:[1.0,.90,.92,1.25]},
 // five flat spokes, bolted down round a black hub, polished lip
 supra:{count:5,width:.0290,lip:.026,twist:0,caliper:'#33363a',dish:.034,polished:true,cap:'#26282c',taper:[1.10,.92,.86,.98]},
};

// the height of the lid at a station, for what hangs under its edge
const lidAt=(ctx,d,x)=>ctx.bonnet(d,x)[1];
// The front edge of a lid, drawn on the skin as [station, x], as seen from above: it runs back with the nose.
const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);

export function features25b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {spin,turned,shop,stud}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),bright=[.62,.65,.68],deep=[.004,.005,.007],ink=[.010,.011,.013],indicator=[.80,.27,.012],clear=[.72,.74,.76],scarlet=[.42,.010,.012];
 // A wing that rises from the tail in one bow, painted with the car: stations from the foot to the middle,
 // [x, y, front edge, rear edge, thickness], rounded between them so that the hoop has no corners.
 const bow=(ctx,st)=>{
  const {g,dz,far,hero,close,hi,paint,PAINT}=ctx,full=[...st.map(([x,...q])=>[-x,...q]),...st.slice(0,-1).reverse()],n=far?6:hero?20:close?12:8,N=full.length-1;
  const at=!hi?full:range(N*(hero?3:close?2:1),t=>{const u=t*N,i=Math.min(N-1,Math.floor(u)),q=u-i,P=k=>full[Math.min(N,Math.max(0,k))],[a,b,c,e]=[P(i-1),P(i),P(i+1),P(i+2)];return b.map((v,k)=>.5*(2*v+(c[k]-a[k])*q+(2*a[k]-5*v+4*c[k]-e[k])*q*q+(3*v-a[k]-3*c[k]+e[k])*q**3));});
  grid(g,at.map(([x,y,d0,d1,th],i)=>{
   const a=at[Math.max(0,i-1)],b=at[Math.min(at.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;
   return range(n,t=>{const q=t*2*Math.PI,u=.5-.5*Math.cos(q),h=Math.sin(q)*th*.5*(1-.40*u);return [x+nx*h,y+ny*h+.018*u*ny,dz(mix(d0,d1,u))];});
  }),paint,PAINT);
 };
 return {
 supra(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,dz,band,line,twin,blob,nose,prow,stern}=ctx,{rod,drum,tip}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45);
  const disc=(f,x,y,r,l,rings)=>{const n=close?(hero?26:16):hi?10:5;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // the roof seen from above: (station, x) on whichever pane lies there
  const D=[S.cabin.a,S.cabin.b,S.cabin.c,S.cabin.d];
  twin(()=>{
   // One wide mouth with the cooler standing in it, a deep scoop under a white lamp each side.
   blob(front,[[-.02,.296,.408],[.36,.296,.408],[.430,.306,.404]],deep,grille,.003,{n:14,across:4,r0:0,r1:.020,rim:[.008,soft,PAINT,.006]});
   if(!far){blob(front,[[-.02,.304,.396],[.285,.304,.396],[.312,.316,.384]],[.100,.102,.106],satin,.008,{n:8,across:3,r0:0,r1:.008});
    if(hi)for(let j=0;j<(close?5:3);j++){const y=close?.314+j*.0165:.318+j*.028;band(front,0,.290,y,y+.007,[.24,.245,.25],METAL,.012,close?4:2);}
    if(hero)for(let j=0;j<12;j++)band(front,.012+j*.024,.015+j*.024,.306,.394,ink,satin,.0145,1);}
   blob(prow,[[.486,.300,.402],[.56,.274,.408],[.68,.276,.410],[.745,.300,.408]],soft,PAINT,.002,{n:14,across:4,r0:.014,r1:.030,rim:[.008,soft,PAINT,.006]});
   if(hi)blob(prow,[[.560,.330,.396],[.640,.318,.398],[.700,.330,.396]],deep,grille,.006,{n:8,across:3,r0:.02,r1:.03});
   blob(prow,[[.486,.416,.470],[.62,.416,.476],[.735,.420,.474]],clear,LENS,.007,{n:12,across:3,r0:.012,r1:.020,rim:[.005,shut,PAINT,.007]});
   // Lip under it all.
   grid(g,range(hero?24:close?14:hi?8:3,t=>{const u=1.02*t,k=smooth((1.05-u)/.12);return [[.228,.002],[.212,.012*k],[.176,.018*k],[.146,.012*k],[.142,-.03]].map(([v,l])=>prow(u,v,l));}),paint,PAINT);
   // Lamps: a clear almond, three round units in a row over silver, each smaller than the last.
   const lampAt=[[.318,.552,.600],[.40,.540,.660],[.52,.536,.684],[.62,.544,.690],[.690,.574,.682]];
   blob(nose,lampAt,[.34,.35,.37],LENS,.005,{n:22,across:7,r0:.030,r1:.040,rim:[.007,steel,satin,.007]});
   if(!far)for(const [x,y,r] of [[.420,.602,.047],[.535,.622,.043],[.633,.626,.027]])disc(nose,x,y,r,.008,close?[[.74,1,0,grey,satin],[.44,.78,.003,steel,CHROME],[.0005,.47,.006,[.95,.96,.98],LENS]]:[[.0005,1,0,[.80,.82,.85],LENS]]);
   blob(side,[[.340,.420,.462],[.470,.424,.466]],indicator,LENS,.006,{n:10,across:3,r0:.016,r1:.016,rim:[.004,shut,PAINT,.006]});
   if(far)return;
   // The bonnet's front edge steps up over each lamp; louvred cowl behind it.
   line(bonnet,[[.128,0],[.128,.270],[.150,.300],[.205,.335],[.232,.440],[.238,.600]],.0042,shut,seal,.003);
   line(bonnet,[[.238,.600],...range(hi?10:4,t=>{const d=mix(.30,1.480,t);return [d,mix(.640,.715,smooth((d-.25)/.9))];}),[1.505,.690],[1.512,.45],[1.512,0]],.0040,shut,seal,.003);
   if(hi)for(let j=0;j<(close?18:8);j++){const x=.012+j*(close?.036:.08);line(bonnet,[[1.528,x],[1.585,x+.010]],.0100,black,rubber,.006);}
   // Doors, and the scoop bitten out of the panel behind them.
   const door=curve([[1.612,.865],[1.580,.790],[1.555,.650],[1.570,.480],[1.622,.300],[1.690,.262],[2.100,.262],[2.560,.268],[2.690,.300],[2.810,.420],[2.878,.560],[2.905,.720],[2.880,.830],[2.848,.905]],close?46:16);
   if(hi)line(side,door,.0046,shut,seal,.004);
   if(hi){line(side,[[2.888,.560],[3.05,.562],[3.120,.570]],.0040,shut,seal,.003);line(side,[[1.640,.262],[1.632,.215]],.0036,shut,seal,.004);line(side,[[2.660,.286],[2.665,.215]],.0036,shut,seal,.004);}
   blob(side,[[2.838,.300,.330],[2.900,.302,.430],[2.955,.306,.492],[3.000,.318,.500],[3.024,.350,.470]],shut,PAINT,.003,{n:16,across:5,r0:.02,r1:.030,rim:[.009,paint,PAINT,.008]});
   blob(side,[[2.912,.330,.410],[2.965,.336,.470],[3.000,.350,.468]],deep,grille,.006,{n:10,across:4,r0:.02,r1:.02});
   blob(side,[[2.545,.738,.768],[2.640,.722,.782],[2.770,.722,.782],[2.808,.736,.770]],shut,PAINT,.002,{n:12,across:3,r0:.02,r1:.02});
   blob(side,[[2.575,.752,.772],[2.660,.744,.780],[2.790,.746,.776]],paint,PAINT,.016,{n:10,across:3,r0:.014,r1:.014});
   // Seams of the bumpers, side lamps.
   line(side,[[.10,.520],[.24,.516],[.32,.500]],.0032,shut,seal,.003);
   line(side,dense([[4.150,.330],[4.158,.560],[4.152,.760],[4.120,.812]],.08),.0050,shut,seal,.003);
   blob(side,[[3.955,.500,.546],[4.110,.500,.546]],[.60,.035,.030],LENS,.006,{n:10,across:3,r0:.016,r1:.016,rim:[.004,shut,PAINT,.006]});
   // Seams of the roof panel that lifts out, front and rear.
   for(const [k,t] of [[1,.055],[1,.930]]){const p=(u,v,l)=>{const q=screen(k,v,u);return [q[0],q[1]+l,q[2]];};
    grid(g,range(close?14:4,u=>[-.0065,.0065].map(e=>p(u*.985,t+e/(D[k+1]-D[k])*1.0,.0035))),shut,PAINT);}
  });
  // Fuel flap on the right only.
  if(hi)blob(side,[[3.760,.728,.866],[3.836,.724,.870],[3.912,.728,.866]],soft,PAINT,.003,{n:14,across:3,r0:.040,r1:.040,rim:[.008,paint,PAINT,.006]});
  twin(()=>{
   // Tail lamps: four rounds behind one clear cover, two red, one white, one amber.
   blob(stern,[[.215,.802,.846],[.270,.798,.872],[.45,.800,.886],[.62,.808,.888],[.735,.826,.872]],[.27,.27,.28],LENS,.006,{n:22,across:5,r0:.030,r1:.040,rim:[.007,ink,gloss,.008]});
   if(!far)for(const [x,c,m] of [[.292,[.82,.83,.84],LENS],[.402,red,LIGHT],[.512,red,LIGHT],[.622,indicator,LENS]])disc(stern,x,.843+.010*(x-.29),.041,.010,close?[[.88,1,0,ink,gloss],[.42,.90,.002,c,m],[.0005,.46,.005,c.map(v=>Math.min(1,v*1.5+.03)),m]]:[[.0005,1,0,c,m]]);
   if(far)return;
   line(stern,dense([[0,.782],[.80,.786],[1.02,.790]]),.0044,shut,seal,.003);
   blob(rear,[[-.02,.862,.878],[.190,.862,.878]],shut,PAINT,.002,{n:6,across:2,r0:0,r1:.006});
   // The recess round the plate, and a crease under it.
   blob(rear,[[-.02,.566,.752],[.300,.566,.752],[.395,.584,.744]],soft,PAINT,.0015,{n:14,across:4,r0:0,r1:.045,rim:[.010,paint,PAINT,.006]});
   if(hi)blob(rear,[[.180,.690,.744],[.350,.694,.742]],shut,PAINT,.003,{n:8,across:2,r0:.012,r1:.02});
   line(stern,dense([[0,.508],[.60,.510],[1.10,.514]]),.0060,shut,PAINT,.002);
   // High brake lamp, lying on the deck under the wing.
   if(hi)blob((x,d,l)=>bonnet(d,x,l),[[-.02,4.352,4.378],[.130,4.350,4.376]],scarlet,LIGHT,.008,{n:6,across:2,r0:0,r1:.008});
   if(hi)line(bonnet,[[3.90,.700],[4.12,.690],[4.30,.660]],.0036,shut,seal,.003);
  });
  if(!far){
   tag(ctx,.660,rear(0,.660,.008)[2],1,'JADE97',[.012,.012,.013],[.86,.62,.05],.262,.132);
   // Black tray and the one big pipe.
   grid(g,range(close?12:4,t=>{const x=mix(-.60,.60,t);return [[3.80,.170],[4.05,.215],[4.300,.290],[4.345,.345]].map(([d,y])=>[x,y+.02*(x/.6)**2,dz(d)]);}),[.030,.031,.034],satin,true);
   g.lathe([-.500,.300,dz(4.16)],[[.040,-.30],[.088,-.22],[.092,.02],[.052,.10]],{axis:'z',segs:close?20:8,c:steel,m:METAL});
  }
  tip(-.500,.300,4.445,.054);
  // The wing: two broad feet flowing out of the haunches, closed high above the tail by one deep blade.
  bow(ctx,[[.705,.878,3.800,4.300,.050],[.712,.925,3.860,4.318,.056],[.704,1.010,3.985,4.352,.060],[.682,1.090,4.080,4.378,.062],[.640,1.148,4.128,4.392,.058],[.560,1.186,4.148,4.400,.052],[.42,1.206,4.156,4.404,.050],[.21,1.216,4.158,4.406,.050],[0,1.219,4.158,4.406,.050]]);
  if(hero)twin(()=>{for(const [x,d] of [[.30,.150],[-.30,.150]])stud(g,(u,v,l)=>front(u,v,l),x,.200,.004,dark,satin,6);});
 },
 itr(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,line,twin,blob,nose,prow,stern}=ctx,{rod,tip}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45);
  twin(()=>{
   // The slot between the lamps, one bright bar low in it.
   blob(front,[[-.02,.432,.512],[.225,.432,.512],[.262,.446,.508]],deep,grille,.004,{n:12,across:3,r0:0,r1:.012,rim:[.007,soft,PAINT,.007]});
   // Bumper: a wide mouth split by a bar, slatted ends beyond two body-coloured posts.
   blob(prow,[[-.02,.168,.312],[.40,.168,.312],[.62,.170,.314],[.700,.186,.306]],deep,grille,.003,{n:18,across:4,r0:0,r1:.050,rim:[.010,paint,PAINT,.006]});
   if(!far){
    grid(g,range(close?10:5,t=>{const u=.458*t;return [[.236,.004],[.240,.018],[.250,.020],[.254,.004]].map(([v,l])=>prow(u,v,l));}),paint,PAINT);
    grid(g,range(4,t=>{const v=mix(.166,.314,t);return [[.462,.002],[.470,.016],[.515,.016],[.524,.002]].map(([u,l])=>prow(u,v,l));}),paint,PAINT,true);
    if(hi)for(let j=0;j<4;j++)grid(g,range(4,t=>{const u=mix(.545,.675,t);return [[.190+j*.029,.003],[.196+j*.029,.014],[.206+j*.029,.012],[.209+j*.029,.003]].map(([v,l])=>prow(u,v,l));}),dark,satin);
   }
   // The lip, turned out into a small foot ahead of each wheel.
   grid(g,range(hero?28:close?16:hi?8:3,t=>{const u=1.16*t,k=smooth((1.19-u)/.08),w=smooth((u-.62)/.25);return [[.152+.030*w,.002],[.138+.024*w,.012*k],[.110,(.018+.020*w)*k],[.088,(.016+.022*w)*k],[.084,-.03]].map(([v,l])=>prow(u,v,l));}),paint,PAINT);
   // Lamps: long, thin and clear, a projector at the outer end, an amber tip on the wing.
   blob(prow,[[.292,.444,.504],[.36,.440,.532],[.60,.440,.549],[.80,.443,.553],[.930,.454,.552],[1.030,.476,.545]],[.42,.44,.47],LENS,.006,{n:24,across:5,r0:.014,r1:.050,rim:[.006,ink,seal,.007]});
   if(!far){
    const ring=(x,y,r0,r1,l,c,m)=>grid(g,range(close?18:8,t=>[r0,r1].map(q=>prow(x+q*Math.cos(t*2*Math.PI),y+q*Math.sin(t*2*Math.PI),l))),c,m);
    ring(.735,.489,.026,.038,.010,steel,CHROME);ring(.735,.489,.0005,.028,.014,[.95,.96,.98],LENS);
    blob(prow,[[.350,.454,.510],[.655,.452,.520]],bright,LENS,.010,{n:10,across:3,r0:.012,r1:.012});
    if(hi)for(let j=0;j<7;j++)band(prow,.372+j*.042,.377+j*.042,.456,.514,[.88,.89,.90],LENS,.0125,1);
    blob(prow,[[.880,.460,.524],[.930,.464,.524],[.985,.474,.521]],indicator,LENS,.010,{n:8,across:3,r0:.010,r1:.02});
   }
   if(far)return;
   line(prow,dense([[0,.420],[.27,.420],[.31,.432],[1.10,.432]]),.0034,shut,seal,.003);
   // Bonnet: its edge steps up from the slot over each lamp.
   line(bonnet,dense([[.060,0],[.060,.62]],.06),.0040,shut,seal,.003);
   line(bonnet,[[.060,.62],...range(hi?10:4,t=>{const d=mix(.12,1.186,t);return [d,mix(.672,.735,smooth(d/.8))];}),[1.208,.715],[1.214,.45],[1.214,0]],.0038,shut,seal,.003);
   if(hi){line(bonnet,[[1.236,.02],[1.236,.66]],.0130,black,seal,.004);
    for(const [x0,x1] of [[.05,.56]])rod([[x0,bonnet(1.255,x0)[1]+.018,1.255],[x1,bonnet(1.255,x1)[1]+.020,1.262]],.0065,black,rubber);}
   // Doors, mouldings, handles, side lamp.
   const door=[[1.430,.808],[1.372,.750],[1.342,.660],[1.332,.540],[1.340,.360],[1.372,.170],[2.590,.170],[2.640,.340],[2.666,.520],[2.660,.700],[2.632,.810],[2.606,.870]];
   if(hi)line(side,close?dense(door,.12):door,.0042,shut,seal,.004);
   if(hi)line(side,[[1.215,.214],[2.0,.214],[3.050,.214]],.0032,shut,seal,.003);
   blob(side,[[2.385,.700,.748],[2.440,.690,.768],[2.530,.690,.768],[2.592,.704,.752]],shut,PAINT,.002,{n:12,across:3,r0:.03,r1:.03,rim:[.004,paint,PAINT,.004]});
   blob(side,[[2.420,.722,.744],[2.480,.718,.750],[2.575,.722,.744]],paint,PAINT,.014,{n:10,across:3,r0:.012,r1:.012});
   blob(side,[[1.172,.528,.572],[1.232,.528,.572]],[.86,.84,.78],LENS,.006,{n:6,across:3,r0:.010,r1:.010,rim:[.004,ink,seal,.006]});
   line(side,[[.12,.420],[.30,.424],[.470,.436]],.0034,shut,seal,.003);line(side,[[3.570,.545],[3.70,.552],[3.94,.560],[4.14,.572]],.0040,shut,seal,.003);
   // Mirrors, on the corner of each door's glass.
   {const m=[.872,.898,1.620];rod([[.720,.850,1.640],[m[0]-.06,m[1]-.028,m[2]+.03]],.024,paint,PAINT);
    g.loft([[-.085,.35,.40],[-.052,.84,.84],[-.005,1,1],[.036,1,1],[.043,.92,.90]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:.166*a,top:m[1]+.052*b,bot:m[1]-.050*b,e:3.0})),{seg:close?20:8,sub:close?2:1,c:paint,m:PAINT});
    if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]+q*.068,m[1]+k*.034,dz(m[2]+.0445)])),bright,CHROME);}
   // Tail lamps: one long unit a side, clear reversing lamp, red, then amber round the corner.
   blob(stern,[[.165,.708,.752],[.215,.694,.786],[.50,.690,.794],[.80,.692,.794],[.930,.704,.788]],[.105,.030,.028],LENS,.006,{n:24,across:4,r0:.034,r1:.030,rim:[.007,ink,seal,.008]});
   blob(stern,[[.232,.716,.768],[.352,.712,.770]],[.84,.85,.86],LENS,.012,{n:10,across:3,r0:.018,r1:.018});
   blob(stern,[[.392,.708,.776],[.690,.706,.778]],red,LIGHT,.012,{n:12,across:3,r0:.016,r1:.016});
   blob(stern,[[.722,.708,.778],[.900,.714,.776]],indicator,LENS,.012,{n:10,across:3,r0:.012,r1:.020});
   // The hatch closes in a step between the lamps; ribs and a recess for the plate below.
   line(stern,dense([[0,.708],[.060,.708],[.085,.724],[.140,.724],[.160,.672],[.200,.654],[1.0,.656]],.06),.0044,shut,seal,.003);
   if(hi)for(const y of [.560,.585])line(stern,dense([[0,y],[1.0,y]]),.0034,soft,PAINT,.004);
   blob(rear,[[-.02,.300,.446],[.215,.300,.446],[.262,.312,.440]],shut,PAINT,.002,{n:12,across:4,r0:0,r1:.030,rim:[.009,paint,PAINT,.006]});
   line(bonnet,[[3.770,.690],[4.00,.690],[4.25,.660]],.0036,shut,seal,.003);
  });
  // Fuel flap on the left.
  if(hi)blob((d,y,l)=>{const q=side(d,y,l);return [-q[0],q[1],q[2]];},[[3.560,.690,.810],[3.620,.688,.812],[3.680,.690,.810]],null,PAINT,.003,{n:10,across:2,r0:.012,r1:.012,rim:[.0055,shut,PAINT,.004]});
  if(!far){
   tag(ctx,.372,rear(0,.372,.012)[2],1,'AZUR95',[.82,.82,.78],[.02,.14,.10],.300,.110);
   // Red enamel lozenge where the badge would be.
   const oval=(f,x,y,w,h,l,c,m)=>grid(g,range(16,t=>{const a=t*2*Math.PI,s=Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.7,v=Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.7;return [[x,y,.002],[x+s*w,y+v*h,0]].map(([p,q,k])=>f(p,q,l+k));}),c,m);
   if(hi){oval((x,d,l)=>bonnet(d,x,l),0,.135,.040,.027,.004,steel,CHROME);oval((x,d,l)=>bonnet(d,x,l),0,.135,.033,.021,.007,scarlet,enamel);oval(rear,0,.800,.040,.032,.004,steel,CHROME);oval(rear,0,.800,.033,.026,.007,scarlet,enamel);}
   grid(g,range(close?10:4,t=>{const x=mix(-.56,.56,t);return [[3.78,.150],[3.95,.165],[4.10,.205],[4.20,.225]].map(([d,y])=>[x,y+.02*(x/.6)**2,dz(d)]);}),[.030,.031,.034],satin,true);
  }
  tip(.375,.190,4.330,.050);
  // The wing: a bow on two broad feet at the edge of the hatch.
  bow(ctx,[[.700,.930,3.760,4.170,.036],[.702,.980,3.830,4.200,.044],[.692,1.052,3.960,4.238,.052],[.660,1.110,4.040,4.258,.052],[.600,1.142,4.066,4.266,.046],[.46,1.158,4.072,4.272,.044],[.23,1.166,4.074,4.276,.044],[0,1.169,4.074,4.276,.044]]);
  if(hi)twin(()=>g.loft([[3.870,.06,.945,.900],[3.97,.075,1.030,.900],[4.110,.075,1.106,.880],[4.200,.06,1.112,.870]].map(([d,w,top,bot])=>({x:.615,z:dz(d),w,top,bot,e:4})),{seg:close?12:6,sub:1,c:paint,m:PAINT}));
 },
 e36(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,nose,prow,stern}=ctx,{rod,tip}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),plastic=[.022,.023,.026];
  // a strip of trim along the skin: rounded, `h` tall and `l` proud
  const strip=(f,a,b,y,h,l,n)=>grid(g,range(n,t=>{const u=mix(a,b,t);return [[-.5,.001],[-.42,l*.8],[0,l],[.42,l*.8],[.5,.001]].map(([k,q])=>f(u,y+k*h,q));}),plastic,satin);
  twin(()=>{
   // Black strips: round the front bumper, along the doors, round the tail.
   strip(prow,0,1.08,.444,.066,.012,far?3:hero?24:close?14:8);
   strip(side,1.075,2.480,.502,.066,.010,far?2:close?12:6);if(!far)strip(side,2.500,2.965,.507,.066,.010,close?6:3);
   strip(stern,0,1.20,.574,.086,.012,far?3:hero?24:close?14:8);
   // Two nostrils in bright frames, square lamps with a pair of rounds, amber round the corner.
   blob(front,[[.030,.508,.632],[.150,.508,.634],[.286,.512,.630]],deep,grille,.004,{n:14,across:4,r0:.022,r1:.026,rim:[.013,steel,CHROME,.010]});
   if(hi)for(let j=0;j<9;j++){const x=.052+j*.0255;band(front,x,x+.009,.516,.626,dark,satin,.012,3);}
   blob(front,[[.366,.516,.626],[.55,.516,.627],[.708,.518,.628]],[.30,.31,.33],LENS,.006,{n:12,across:5,r0:.006,r1:.006,rim:[.006,ink,seal,.008]});
   if(!far)for(const x of [.452,.618]){const ring=(r0,r1,l,c,m)=>grid(g,range(close?22:10,t=>[r0,r1].map(q=>front(x+q*Math.cos(t*2*Math.PI),.571+q*Math.sin(t*2*Math.PI),l))),c,m);ring(.036,.049,.009,steel,CHROME);ring(.017,.037,.012,[.62,.64,.67],LENS);ring(.0005,.019,.016,[.95,.96,.98],LENS);}
   blob(prow,[[.722,.520,.628],[.82,.522,.632],[.930,.530,.638],[.985,.545,.632]],indicator,LENS,.006,{n:14,across:4,r0:.006,r1:.018,rim:[.005,ink,seal,.007]});
   // Lower mouth with a honeycomb, a square duct and a fog lamp to each side.
   blob(front,[[-.02,.190,.344],[.250,.190,.344],[.352,.198,.322]],deep,grille,.003,{n:14,across:4,r0:0,r1:.012,rim:[.008,soft,PAINT,.006]});
   if(hi)for(let j=0;j<(close?5:3);j++)line(front,range(close?12:6,t=>[.325*t,mix(.206,.330,(j+.5)/(close?5:3))+.006*((Math.round(t*12)%2)*2-1)]),.0034,dark,satin,.008);
   blob(prow,[[.420,.236,.314],[.520,.236,.314]],deep,grille,.004,{n:8,across:3,r0:.010,r1:.010,rim:[.006,soft,PAINT,.006]});
   blob(prow,[[.570,.236,.316],[.735,.238,.316]],[.36,.37,.39],LENS,.006,{n:10,across:4,r0:.012,r1:.012,rim:[.008,ink,seal,.007]});
   if(hi)blob(prow,[[.600,.252,.302],[.705,.252,.302]],bright,LENS,.012,{n:8,across:3,r0:.016,r1:.016});
   // The tray of a lip standing well out under it.
   grid(g,range(hero?26:close?14:hi?8:3,t=>{const u=1.10*t,k=smooth((1.13-u)/.10);return [[.168,.002],[.150,.012*k],[.134,.052*k],[.122,.064*k],[.112,.056*k],[.116,-.03]].map(([v,l])=>prow(u,v,l));}),plastic,satin);
   if(far)return;
   line(prow,dense([[0,.492],[1.02,.500]]),.0030,shut,seal,.003);
   line(bonnet,dense([[.050,0],[.050,.690]],.06),.0038,shut,seal,.003);
   line(bonnet,[[.050,.690],...range(hi?8:4,t=>{const d=mix(.10,1.185,t);return [d,mix(.712,.742,smooth(d/.6))];}),[1.206,.720],[1.212,0]],.0038,shut,seal,.003);
   if(hi){line(bonnet,[[1.242,.02],[1.242,.67]],.0150,black,seal,.004);
    for(const [a,b] of [[.02,.30],[.33,.64]])rod([[a,bonnet(1.262,a)[1]+.018,1.262],[b,bonnet(1.262,b)[1]+.020,1.270]],.0065,black,rubber);}
   const door=[[1.345,.880],[1.300,.800],[1.292,.600],[1.292,.340],[1.312,.318],[2.440,.318],[2.476,.400],[2.500,.560],[2.532,.720],[2.546,.905]];
   if(hi)line(side,close?dense(door,.12):door,.0044,shut,seal,.004);
   patch(side,[[2.292,.782,.818],[2.312,.770,.830],[2.470,.770,.832],[2.488,.782,.820]],plastic,satin,.008,3,3);if(hi)patch(side,[[2.320,.786,.802],[2.450,.786,.802]],dark,rubber,.018,3,2);
   if(hi)blob(side,[[1.055,.572,.606],[1.165,.560,.594]],[.86,.56,.02],LENS,.006,{n:6,across:2,r0:.006,r1:.006});
   if(hi)line(side,[[3.72,.625],[4.0,.632],[4.26,.636]],.0030,shut,seal,.003);
   {const m=[.905,.955,1.600];rod([[.715,.905,1.660],[m[0]-.07,m[1]-.030,m[2]+.03]],.026,paint,PAINT);
    g.loft([[-.090,.30,.36],[-.058,.80,.80],[-.005,1,1],[.036,1,1],[.043,.92,.90]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:.180*a,top:m[1]+.056*b,bot:m[1]-.058*b,e:3.0})),{seg:close?20:8,sub:close?2:1,c:paint,m:PAINT});
    if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]+q*.074,m[1]+k*.040,dz(m[2]+.0445)])),bright,CHROME);}
   // Tail lamps in five blocks: clear and amber above, smoked and red below in three ribs.
   blob(stern,[[.455,.700,.850],[.480,.698,.894],[.70,.698,.892],[.905,.702,.886]],[.060,.016,.018],LENS,.005,{n:20,across:6,r0:.010,r1:.014,rim:[.006,ink,seal,.008]});
   if(hi)blob(stern,[[.492,.842,.886],[.622,.842,.886]],[.82,.83,.84],LENS,.011,{n:6,across:2,r0:.016,r1:.003});
   blob(stern,[[.632,.842,.886],[.895,.842,.880]],indicator,LENS,.011,{n:8,across:2,r0:.003,r1:.012});
   for(let j=0;j<3;j++){const y=.708+j*.043;blob(stern,[[.468,y,y+.038],[.602,y,y+.038]],[.17,.020,.034],LIGHT,.011,{n:6,across:2,r0:.003,r1:.003});blob(stern,[[.610,y,y+.038],[.898,y+.002,y+.038]],j===1?[.62,.04,.03]:red,LIGHT,.011,{n:8,across:2,r0:.003,r1:.008});}
   // Boot lid and the recess for the plate, a soft ledge over it.
   line(stern,dense([[0,.664],[.420,.664],[.440,.900],[.475,.955],[.50,.985]],.08),.0040,shut,seal,.003);
   if(hi)blob(rear,[[-.02,.716,.850],[.290,.716,.850],[.335,.724,.842]],soft,PAINT,.002,{n:12,across:4,r0:0,r1:.020,rim:[.008,paint,PAINT,.006]});
   if(hi)line(bonnet,dense([[3.800,.690],[4.28,.665]],.08),.0036,shut,seal,.003);
  });
  if(hi)blob(side,[[3.605,.700,.834],[3.700,.700,.834],[3.795,.700,.834]],null,PAINT,.003,{n:10,across:2,r0:.014,r1:.014,rim:[.0060,shut,PAINT,.004]});
  if(!far){
   tag(ctx,.436,front(0,.436,.030)[2],-1,'ORANGE-36',[.80,.80,.76],[.02,.02,.022],.480,.106);
   tag(ctx,.782,rear(0,.782,.016)[2],1,'ORANGE-36',[.80,.80,.76],[.02,.02,.022],.500,.108);
   grid(g,range(close?10:4,t=>{const x=mix(-.60,.60,t);return [[3.74,.170],[4.00,.220],[4.200,.290],[4.250,.320]].map(([d,y])=>[x,y+.02*(x/.6)**2,dz(d)]);}),[.030,.031,.034],satin,true);
  }
  for(const x of [-.640,-.515])tip(x,.268,4.350,.048);
  // The wing: a deep box of a blade between two straight cheeks.
  bow(ctx,[[.670,1.000,3.905,4.170,.034],[.672,1.060,3.920,4.196,.046],[.672,1.130,3.940,4.222,.052],[.664,1.190,3.958,4.240,.056],[.634,1.222,3.966,4.248,.060],[.560,1.232,3.968,4.252,.066],[.38,1.236,3.968,4.254,.068],[.19,1.238,3.968,4.254,.068],[0,1.239,3.968,4.254,.068]]);
 },
 etype(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,dz,band,line,twin,blob,nose,prow,stern}=ctx,{rod,tip}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),bright2=[steel,CHROME];
  // A bumper blade along the skin: from the middle outwards, thinning to its end.
  const blade=(f,a,b,y0,y1,n)=>grid(g,range(n,t=>{const u=mix(a,b,t),k=.35+.65*smooth((1-t)/.35),y=mix(y0,y1,t);return [[-.034,-.004],[-.032,.026],[-.014,.044],[.014,.044],[.032,.026],[.034,-.004]].map(([v,l])=>f(u,y+v*k,l*k));}),...bright2);
  // a point of the wing as seen from above, over its rounded shoulder too, lifted along the skin's normal
  const crown=(x,d)=>{const {w,yh}=ctx.B(d),[rx,ry]=S.shoulderAt(d),k=Math.min(.98,(x-w+rx)/rx),p=bonnet(d,x);return k<=0?p:[x,yh-ry*(1-Math.sqrt(1-k*k)),p[2]];};
  const wing=(x,d,l=0)=>{const p=crown(x,d),e=.008,a=crown(x+e,d),b=crown(x-e,d),u=crown(x,d+e),v=crown(x,Math.max(.002,d-e)),A=a.map((q,i)=>q-b[i]),U=u.map((q,i)=>q-v[i]);
   const n=[U[1]*A[2]-U[2]*A[1],U[2]*A[0]-U[0]*A[2],U[0]*A[1]-U[1]*A[0]],m=Math.hypot(...n)*(n[1]<0?-1:1)||1;return p.map((q,i)=>q+n[i]/m*l);};
  const guard=(f,x,y,h,l,dir)=>{const p=f(x,y,0);g.loft([[-.02,.75],[l*.55,1],[l*.9,.86],[l,.45]].map(([o,k])=>({x,z:p[2]+dir*o,w:.052*k,bot:y-h*k,top:y+h*k,e:2.6})).sort((p,q)=>p.z-q.z),{seg:close?16:7,sub:close?2:1,c:steel,m:CHROME});};
  twin(()=>{
   // The mouth, its one bright bar and a round red boss on it.
   blob(front,[[-.02,.392,.506],[.18,.396,.504],[.270,.410,.494],[.318,.432,.472]],deep,grille,.003,{n:18,across:4,r0:0,r1:.06,rim:[.007,steel,CHROME,.006]});
   if(!far)band(front,0,.300,.446,.460,...bright2,.018,close?8:3);
   blade(prow,.300,1.000,.446,.470,hero?26:close?14:hi?8:3);
   guard(front,.318,.452,.066,.072,-1);
   // Lamps under clear covers let into the wings, each in a bright ring.
   {const n=hero?36:close?22:hi?9:7,at=(q,t,l)=>{const a=t*2*Math.PI;return wing(.496+.094*q*Math.cos(a),.185+.150*q*Math.sin(a),l);};
    grid(g,range(n,t=>[1,.72,.36,.0005].map(q=>at(q,t,.004+.010*(1-q*q)))),[.30,.31,.33],LENS,true);
    if(hi)g.tube(range(n,t=>at(1.02,t,.004)),.0085,.0085,{sides:close?6:4,c:steel,m:CHROME,up:[0,1,0]});
    if(!far){const ring=(r0,r1,l,c,m)=>grid(g,range(n,t=>[r0,r1].map(q=>{const a=t*2*Math.PI;return wing(.496+.94*q*Math.cos(a),.165+1.25*q*Math.sin(a),l);})),c,m,true);
     ring(.052,.066,.017,...bright2);ring(.020,.053,.019,[.72,.74,.77],LENS);ring(.0005,.022,.022,[.95,.96,.98],LENS);}}
   blob(prow,[[.520,.500,.530],[.640,.502,.534]],clear,LENS,.011,{n:8,across:3,r0:.02,r1:.004});blob(prow,[[.642,.502,.534],[.740,.506,.538]],indicator,LENS,.011,{n:8,across:3,r0:.004,r1:.02});
   if(far)return;
   // The whole front is one lid: its edge runs over the car ahead of the screen and down to the sill.
   line(bonnet,dense([[1.780,0],[1.780,.655]],.06),.0050,shut,seal,.003);line(side,dense([[1.780,.700],[1.780,.262]],.06),.0050,shut,seal,.003);
   
   // Louvres either side of the bulge.
   blob((x,d,l)=>bonnet(d,x,l),[[.235,1.430,1.660],[.420,1.455,1.680]],soft,PAINT,.002,{n:8,across:3,r0:.016,r1:.016,rim:[.005,paint,PAINT,.004]});
   if(hi)for(let j=0;j<(close?9:5);j++){const d=1.462+j*(close?.0215:.043);line(bonnet,[[d,.250],[d+.006,.330],[d+.014,.406]],.0058,deep,seal,.004);if(close)line(bonnet,[[d+.009,.250],[d+.015,.330],[d+.023,.406]],.0048,paint,PAINT,.007);}
   // Doors hung well behind it, bright handle, step along the sill.
   const door=[[2.050,.845],[2.032,.700],[2.030,.480],[2.040,.350],[2.075,.318],[2.780,.318],[2.836,.350],[2.868,.480],[2.872,.700],[2.850,.850]];
   if(hi)line(side,close?dense(door,.12):door,.0044,shut,seal,.004);
   blob(side,[[2.690,.752,.770],[2.735,.744,.776],[2.810,.748,.774]],...bright2,.016,{n:10,across:3,r0:.010,r1:.012});
   if(hi)
   // Bullet mirrors far out on the wings.
   {const x=.600,d=1.130,y=bonnet(d,x)[1];rod([[x,y-.01,d],[x,y+.030,d+.006],[x+.004,y+.066,d+.016]],.013,...bright2);
    g.loft([[-.092,.14],[-.070,.52],[-.030,.90],[.014,1],[.030,1],[.034,.90]].map(([v,k])=>({z:dz(d+.020+v),x:x+.004,w:.108*k,top:y+.094+.054*k,bot:y+.094-.054*k,e:2})),{seg:close?18:8,sub:close?2:1,c:steel,m:CHROME});}
   // Tail lamps in a bright shell under the haunch: amber outside, a round red one towards the middle.
   blob(stern,[[.310,.624,.672],[.355,.610,.684],[.50,.614,.682],[.660,.626,.672]],...bright2,.006,{n:22,across:5,r0:.030,r1:.050,rim:[.005,shut,PAINT,.004]});
   blob(stern,[[.398,.626,.670],[.510,.626,.670],[.620,.632,.666]],[.78,.17,.02],LENS,.022,{n:22,across:4,r0:.006,r1:.030});
   {const n=close?20:8;grid(g,range(n,t=>[1,.6,.0005].map(q=>stern(.365+.031*q*Math.cos(t*2*Math.PI),.647+.031*q*Math.sin(t*2*Math.PI),.016+.014*(1-q*q)))),red,LIGHT,true);}
   blade(stern,.280,1.060,.550,.580,hero?26:close?14:hi?8:3);
   guard(rear,.280,.552,.076,.074,1);
   // The hatch: one long shut line round the glass, a crease across the tail.
   line(bonnet,dense([[3.52,.560],[3.80,.560],[4.00,.530],[4.12,.440],[4.16,.300],[4.165,0]],.06),.0044,shut,seal,.003);
   blob(rear,[[-.02,.500,.620],[.225,.500,.620]],soft,PAINT,.002,{n:8,across:3,r0:0,r1:.02});
  });
  if(hi){
   // Bright frames round the screen and the glass of the hatch.
   const M=S.cabin.margin,O=S.cabin.oval,wide=t=>1-O*(1-Math.sqrt(Math.max(0,1-(Math.max(0,Math.abs(2*t-1)-.45)/.55)**2)));
   const tube=(pts,r)=>g.tube(pts,r,r,{sides:hero?6:4,c:steel,m:CHROME,up:[0,1,0]}),up=p=>[p[0],p[1]+.005,p[2]];
   twin(()=>{const n=hero?18:8;
    tube([...range(n,u=>up(screen(0,.004,M[0]*u))),...range(n,t=>up(screen(0,mix(.03,.96,t),M[0]))),...range(n,u=>up(screen(0,.985,M[0]*(1-u))))],.0095);
    tube([...range(n,u=>up(screen(2,.012,M[1]*wide(.012)*u))),...range(n*2,t=>up(screen(2,mix(.03,.97,t),M[1]*wide(mix(.03,.97,t))))),...range(n,u=>up(screen(2,.985,M[1]*wide(.985)*(1-u))))],.0095);});
   {const p=front(0,.453,.020);g.lathe(p,[[.038,-.012],[.038,.004],[.031,.009],[.0005,.010]].map(([r,z])=>[r,-z]),{axis:'z',segs:close?24:10,c:steel,m:CHROME});g.lathe([p[0],p[1],p[2]-.011],[[.028,0],[.0005,-.003]],{axis:'z',segs:close?20:8,c:scarlet,m:enamel});}
   // Fuel flap on the left haunch.
   blob((d,y,l)=>{const q=side(d,y,l);return [-q[0],q[1],q[2]];},[[3.500,.668,.742],[3.590,.668,.742],[3.680,.668,.742]],null,PAINT,.003,{n:12,across:2,r0:.012,r1:.012,rim:[.0065,shut,PAINT,.004]});
  }
  if(!far){
   tag(ctx,.560,rear(0,.560,.018)[2],1,'VERDE64',[.012,.012,.013],[.86,.86,.84],.400,.096);
   grid(g,range(close?10:4,t=>{const x=mix(-.42,.42,t);return [[3.66,.240],[3.90,.300],[4.15,.400],[4.22,.450]].map(([d,y])=>[x,y+.02*(x/.42)**2,dz(d)]);}),[.030,.031,.034],satin,true);
   for(const x of [-.062,.062])tip(x,.375,4.385,.030);
  }
 },
 };
}

export function openers25b(kit,{lid,tools,moving,each,carve,beside,hull,lacquer}){
 const {C,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,range,grid,pair,lin}=kit;
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.012,.013,.015],liner=[.040,.042,.047],scarlet=[.42,.012,.014];
 return {
 // The bonnet stands up on two painted arms over a straight six: one long red cover, bright pipework
 // crossing to the right, a red reservoir in the corner.
 supra(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.880,1.510];
  lid(ctx,parts,{outline:[[.270,.130],[.340,.206],[.600,.240],...range(7,t=>{const d=mix(.34,1.470,t);return [mix(.640,.712,smooth((d-.25)/.9)),d];}),[.690,1.504],[0,1.510]],hinge,floor:.34,narrow:.58,
   ribs:[[.020,[[.05,.28],[.44,.32],[.52,.50],[.62,1.10],[.56,1.40],[.05,1.42]]],[.016,[[.10,.90],[.50,1.36]]],[.016,[[.10,.90],[.44,.40]]]]});
  moving(ctx,hinge,()=>pair(g,()=>rod([[.585,.850,1.450],[.590,.760,1.340],[.590,.700,1.290]],.020,paint,PAINT,8)));
  // Inner wings with their towers.
  pair(g,()=>{form(.500,[[.66,.10,.38,.640],[.74,.21,.38,.705],[.94,.21,.38,.712],[1.03,.10,.38,.650]],ink,satin,{e:2.4,seg:18});
   drum([.490,.716,.845],'y',[[.062,0],[.062,.008],[.030,.012],[.018,.024],[.0005,.026]],steel,METAL,20);each(3,0,1,(t,j)=>{const a=j*2.094;drum([.490+.045*Math.cos(a),.722,.845+.045*Math.sin(a)],'y',[[.008,0],[.008,.010],[.0005,.011]],steel,CHROME,6);});});
  // Cooler and shroud across the front.
  box(0,.520,.300,.72,.270,.055,dark,grille);form(0,[[.272,.74,.640,.672],[.330,.74,.640,.672]],alloy,METAL,{e:5,seg:12,sub:1});box(0,.520,.345,.68,.270,.022,black,satin);
  for(const x of [-.17,.17]){drum([x,.520,.358],'z',[[.118,0],[.118,.020],[.108,.022]],ink,satin,20);drum([x,.520,.352],'z',[[.0005,.026],[.034,.026],[.036,.004]],ink,satin,14);}
  cap(.250,.680,.315,.022,steel,METAL);
  // The engine leans a little: block, twin cam covers in black, the long red cover between them.
  box(0,.520,.90,.30,.28,.80,dark,cast);
  form(-.020,[[.520,.16,.600,.690],[.55,.20,.590,.712],[1.28,.20,.590,.722],[1.31,.16,.600,.700]],ink,satin,{e:4,seg:16});
  form(-.020,[[.480,.080,.690,.722],[.505,.110,.680,.742],[.620,.112,.690,.748],[.660,.080,.700,.750],[1.24,.080,.710,.764],[1.275,.066,.710,.752]],scarlet,enamel,{e:4.2,seg:18});
  each(6,.70,1.21,d=>pair(g,()=>drum([-.020+.150,.722,d],'y',[[.009,0],[.008,.008],[.0005,.009]],steel,METAL,7)));
  drum([-.155,.722,.620],'y',[[.030,-.01],[.030,.014],[.024,.020],[.0005,.021]],steel,METAL,16);
  for(const [x,y,r] of [[-.110,.640,.056],[.070,.640,.056],[-.02,.470,.066],[.150,.500,.044]])drum([x,y,.470],'z',[[.0005,-.030],[r*.4,-.030],[r*.8,-.022],[r,-.020],[r,.014]],alloy,METAL,20);
  // Plenum and runners on the left.
  form(-.330,[[.60,.10,.600,.690],[.64,.13,.590,.706],[1.20,.13,.590,.710],[1.24,.10,.600,.694]],[.14,.145,.15],cast,{e:3,seg:16});each(6,.68,1.18,d=>pipe([[-.300,.640,d],[-.230,.620,d],[-.150,.600,d]],.021,alloy,METAL,8));
  pipe([[-.330,.660,.62],[-.340,.668,.52],[-.420,.610,.42],[-.470,.500,.36]],.036,steel,CHROME,14);
  // Two turbos low on the right under one bright pipe with clamps on it.
  for(const d of [.70,.98]){drum([.250,.540,d],'z',[[.0005,-.075],[.036,-.074],[.042,-.050],[.072,-.045],[.076,-.012],[.050,.002],[.030,.014],[.055,.022],[.062,.056],[.0005,.060]],alloy,METAL,22);pipe([[.130,.560,d+.03],[.190,.570,d+.03],[.250,.560,d+.03]],.026,[.30,.19,.12],cast,8);}
  pipe([[.215,.640,1.22],[.235,.686,1.10],[.250,.696,.90],[.262,.690,.70],[.330,.660,.56],[.420,.560,.46]],.036,steel,CHROME,14);
  for(const [x,y,d] of [[.246,.694,1.02],[.256,.694,.78]])drum([x,y,d],'z',[[.036,-.014],[.043,-.012],[.043,.012],[.036,.014]],steel,METAL,18);
  drum([.355,.690,.960],'y',[[.050,-.04],[.054,.010],[.044,.020],[.040,.012],[.0005,.010]],steel,CHROME,22);
  // Reservoir, air box, battery, brake servo, wiring.
  form(.450,[[.420,.10,.560,.664],[.440,.13,.550,.676],[.560,.13,.550,.690],[.580,.10,.560,.680]],scarlet,enamel,{e:3.4,seg:14});box(.450,.686,.500,.020,.012,.13,steel,METAL);box(.450,.688,.500,.135,.010,.020,steel,METAL);
  form(-.450,[[.380,.13,.52,.650],[.410,.16,.50,.668],[.580,.16,.50,.692],[.610,.13,.52,.680]],ink,satin,{e:4,seg:14});
  box(.440,.680,1.190,.17,.13,.13,liner,satin);for(const x of [.390,.490])cap(x,.752,1.190,.011,x<.44?red:grey,enamel);
  drum([-.400,.690,1.300],'z',[[.092,-.05],[.098,0],[.092,.03]],ink,enamel,24);drum([-.400,.690,1.240],'z',[[.030,-.10],[.030,.01]],alloy,METAL,12);
  drum([-.470,.690,1.120],'y',[[.044,-.12],[.044,.040],[.024,.052],[.0005,.054]],[.62,.62,.58],satin,16);
  each(5,.72,1.16,(d,j)=>pipe([[-.110,.722,d],[-.170,.738,d+.01],[-.240,.700,d+.03],[-.270,.690,1.26]],.006,ink,rubber,5));
  pipe([[-.05,.690,.50],[-.08,.700,.42],[-.14,.660,.36]],.024,ink,rubber,9);
 },
 // The small four lies across the bay: a pale blue cam cover with a bright spine, a heat shield ahead of
 // it, the plenum behind under a plated brace from tower to tower.
 itr(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.850,1.214],aqua=[.10,.50,.62],silver=C(.34,.85,.15);
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.060,0],[.060,.20],[.060,.40],[.060,.53],[.060,.62]]),...range(6,t=>{const d=mix(Math.max(.12,edgeOf(ctx,[[.060,.62]])[0][1]+.03),1.182,t);return [mix(.672,.735,smooth(d/.8)),d];}),[.715,1.208],[0,1.214]],hinge,floor:.26,narrow:.60,from:.150,
   ribs:[[.020,[[.05,.14],[.46,.16],[.58,.34],[.62,.90],[.56,1.13],[.05,1.15]]],[.016,[[.10,.72],[.50,1.10]]],[.016,[[.10,.72],[.46,.26]]]]});
  moving(ctx,hinge,()=>pair(g,()=>rod([[.600,.810,1.180],[.605,.720,1.130],[.605,.640,1.110]],.020,paint,PAINT,8)));
  pair(g,()=>{form(.500,[[.70,.10,.30,.600],[.77,.20,.30,.656],[.95,.20,.30,.664],[1.03,.10,.30,.610]],ink,satin,{e:2.4,seg:18});
   drum([.490,.668,.860],'y',[[.056,0],[.056,.008],[.028,.012],[.016,.022],[.0005,.024]],steel,METAL,20);});
  // Cooler and hoses across the nose.
  box(0,.420,.170,.70,.250,.050,dark,grille);form(0,[[.145,.72,.530,.556],[.200,.72,.530,.556]],ink,satin,{e:5,seg:12,sub:1});pipe([[.300,.520,.215],[.340,.545,.30],[.370,.540,.46],[.300,.545,.60]],.024,ink,rubber,10);
  // Engine: everything runs along x. Section drawn as [d, y], from end to end.
  const across=(x0,x1,sec,c,m)=>{const n=sec.length-1;grid(g,[x0,x1].map(x=>sec.map(([d,y])=>[x,y,dz(d)])),c,m,true);for(const [x,f] of [[x0,false],[x1,true]]){const k=Math.floor(n/2);grid(g,range(k,t=>{const i=Math.round(t*k);return [[x,sec[i][1],dz(sec[i][0])],[x,sec[n-i][1],dz(sec[n-i][0])]];}),c,m,f);}};
  box(.060,.420,.590,.46,.24,.30,dark,cast);
  across(-.170,.270,[[.460,.520],[.462,.596],[.476,.614],[.520,.626],[.640,.644],[.690,.640],[.706,.624],[.710,.520]],aqua,enamel);
  across(-.120,.225,[[.545,.625],[.552,.644],[.566,.652],[.612,.659],[.626,.654],[.634,.640]],alloy,silver);
  pair(g,()=>each(4,.03,.21,x=>drum([x,.628,.500],'y',[[.008,-.004],[.007,.006],[.0005,.007]],steel,METAL,6)));
  drum([-.110,.640,.672],'y',[[.026,-.01],[.026,.014],[.020,.020],[.0005,.021]],steel,METAL,16);
  for(const [d,r] of [[.530,.030],[.650,.030]])drum([-.172,.590,d],'x',[[r,.01],[r,-.045],[.0005,-.047]],steel,METAL,16);
  form(.060,[[.330,.26,.440,.540],[.350,.31,.430,.560],[.425,.31,.470,.588],[.445,.26,.500,.590]],alloy,silver,{e:4,seg:16});each(3,-.04,.16,x=>box(x,.583,.392,.050,.006,.040,[.30,.31,.33],silver));
  // Plenum, four runners, and the brace over them.
  form(.060,[[.830,.32,.560,.648],[.850,.38,.550,.664],[.920,.38,.550,.664],[.940,.32,.560,.648]],alloy,silver,{e:3,seg:16});each(4,-.08,.20,x=>pipe([[x,.600,.840],[x,.590,.780],[x,.560,.710]],.021,alloy,METAL,9));
  grid(g,range(14,t=>{const x=mix(-.560,.560,t),w=.030+.022*(1-smooth((Math.abs(x)-.20)/.06)),d=.985-.10*smooth((Math.abs(x)-.30)/.22);return [[-1,.678],[-1,.700],[1,.704],[1,.680]].map(([k,y])=>[x,y-.012*(Math.abs(x)/.56)**2,dz(d+k*w)]);}),[.52,.53,.55],silver,true);
  pair(g,()=>each(2,.480,.520,x=>drum([x,.690,.888],'y',[[.009,0],[.009,.010],[.0005,.011]],dark,satin,6)));
  // Intake pipe and box on one side, battery and reservoirs, all in black.
  pipe([[-.150,.610,.880],[-.240,.620,.860],[-.310,.610,.740],[-.360,.590,.560]],.044,ink,rubber,14);form(-.420,[[.300,.16,.40,.560],[.330,.20,.40,.580],[.520,.20,.40,.600],[.550,.16,.40,.590]],ink,satin,{e:4,seg:14});
  box(-.500,.600,.620,.10,.10,.13,liner,satin);form(.440,[[.300,.14,.40,.550],[.330,.18,.40,.570],[.480,.18,.40,.590],[.510,.14,.40,.580]],ink,satin,{e:4,seg:14});cap(.440,.590,.400,.026,grey);
  form(.330,[[1.080,.16,.52,.660],[1.110,.20,.50,.690],[1.150,.20,.50,.700],[1.170,.16,.52,.690]],ink,satin,{e:4,seg:12});drum([-.370,.650,1.120],'z',[[.088,-.05],[.094,0],[.088,.03]],ink,enamel,22);drum([-.370,.650,1.060],'z',[[.028,-.08],[.028,.01]],alloy,METAL,12);
  each(4,-.06,.18,(x,j)=>pipe([[x,.655,.590],[x+.03,.668,.700],[-.180,.640,.760],[-.260,.560,.800]],.006,ink,rubber,5));
 },
 // Six bright runners arch over a black cam cover; the towers and inner wings are in the car's colour,
 // a plated bar from one to the other.
 e36(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.872,1.212],cream=[.72,.64,.36];
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.050,0],[.050,.22],[.050,.44],[.050,.58],[.050,.69]]),...range(6,t=>{const d=mix(.10,1.185,t);return [mix(.712,.742,smooth(d/.6)),d];}),[.720,1.206],[0,1.212]],hinge,floor:.32,narrow:.62,from:.150,
   ribs:[[.020,[[.05,.10],[.54,.12],[.62,.30],[.64,.86],[.58,1.10],[.05,1.12]]],[.016,[[.10,.66],[.54,1.06]]],[.016,[[.10,.66],[.50,.20]]]]});
  moving(ctx,hinge,()=>pair(g,()=>rod([[.610,.850,1.150],[.616,.760,1.060],[.616,.700,1.030]],.022,paint,PAINT,8)));
  pair(g,()=>{
   grid(g,range(6,t=>{const d=mix(.10,1.16,t),y=Math.min(.70,lidAt(ctx,d,.62)-.055);return [[.632,y],[.600,y-.020],[.575,y-.110],[.560,.360]].map(([x,v])=>[x,v,dz(d)]);}),paint,PAINT,true);
   form(.500,[[.50,.11,.36,.630],[.57,.21,.36,.700],[.75,.21,.36,.708],[.84,.11,.36,.650]],paint,PAINT,{e:2.4,seg:20});
   drum([.495,.710,.665],'y',[[.060,0],[.060,.007],[.044,.010],[.040,.004],[.018,.012],[.0005,.016]],paint,PAINT,22);
   drum([.450,.722,.700],'y',[[.030,-.01],[.030,.010],[.0005,.012]],steel,METAL,14);
  });
  rod([[-.450,.738,.700],[-.400,.750,.700],[.400,.750,.700],[.450,.738,.700]],.013,steel,CHROME,12);
  box(0,.470,.205,.72,.260,.055,dark,grille);form(0,[[.180,.74,.585,.612],[.235,.74,.585,.612]],ink,satin,{e:5,seg:12,sub:1});
  drum([.05,.470,.262],'z',[[.130,0],[.130,.020],[.118,.022]],ink,satin,22);each(5,0,2*Math.PI*.8,a=>rod([[.05,.470,.270],[.05+.115*Math.cos(a),.470+.115*Math.sin(a),.272]],.012,ink,satin,5));
  // Block and cam cover, tipped a little to the right, coils under a second lid.
  box(.030,.480,.70,.30,.26,.76,dark,cast);
  form(.085,[[.325,.16,.560,.662],[.355,.21,.550,.690],[1.02,.21,.560,.716],[1.05,.16,.570,.700]],ink,satin,{e:4.5,seg:16});form(.085,[[.370,.11,.680,.700],[1.00,.11,.700,.726]],[.020,.021,.024],gloss,{e:5,seg:10,sub:1});
  drum([.125,.704,.430],'y',[[.028,-.01],[.028,.014],[.022,.020],[.0005,.021]],black,enamel,16);
  // The runners: six fat bright pipes in a row, bowed up and over to the plenum on the left.
  each(6,.395,.975,d=>{pipe([[-.020,.655,d],[-.085,.706,d],[-.165,.712,d+.004],[-.250,.660,d+.008],[-.275,.600,d+.010]],.034,[.56,.57,.59],METAL,14);drum([-.120,.708,d+.002],'x',[[.034,-.012],[.040,-.010],[.040,.010],[.034,.012]],steel,CHROME,14);});
  form(-.290,[[.350,.12,.470,.600],[.380,.16,.460,.620],[1.01,.16,.460,.630],[1.04,.12,.470,.610]],ink,satin,{e:3,seg:14});
  // Air box with its fins in the front corner, washer bottle, coolant tank and battery cover opposite.
  form(-.420,[[.155,.24,.42,.590],[.185,.28,.42,.610],[.400,.28,.42,.640],[.430,.24,.42,.630]],ink,satin,{e:4.5,seg:14});each(5,-.52,-.32,x=>box(x,.632,.290,.012,.014,.20,ink,satin));pipe([[-.330,.590,.430],[-.330,.610,.500],[-.300,.580,.540]],.040,ink,rubber,12);
  form(.440,[[.165,.15,.42,.595],[.190,.19,.41,.612],[.370,.19,.41,.634],[.395,.15,.42,.622]],cream,enamel,{e:4,seg:16});cap(.440,.632,.250,.030,black);
  form(.500,[[.905,.10,.50,.680],[.925,.13,.49,.700],[1.020,.13,.49,.708],[1.040,.10,.50,.690]],cream,enamel,{e:4,seg:14});cap(.500,.712,.972,.024,black);
  form(0,[[1.075,1.00,.50,.690],[1.090,1.04,.49,.704],[1.150,1.04,.49,.716],[1.165,1.00,.50,.706]],ink,satin,{e:6,seg:12,sub:1});
  drum([-.420,.670,1.030],'z',[[.088,-.05],[.094,0],[.088,.03]],ink,enamel,22);
  each(4,.45,.95,(d,j)=>pipe([[.180,.700,d],[.235,.690,d+.01],[.270,.600,d+.02]],.007,ink,rubber,5));
 },
 // Everything ahead of the bulkhead tips forwards about the nose, wings and all: a bright straight six in
 // a painted frame of square tubes, three carburettors along its right side.
 etype(ctx,parts){
  const {g,G,S,dz,paint,PAINT,bonnet,side}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),E=1.780,hinge=[7,0,.330,.130],ax=S.front,{rF}=G,brass=[.62,.40,.12],chrome=[steel,CHROME],silver=C(.30,.88,.20);
  const nose=beside(hull([[-.6,-.4],[E,-.4],[E,1.6],[-.6,1.6]]));
  carve(ctx,[
   // (the floor stays with neither half, nor do the scraps of the wheel wells behind the tyre)
   {pick:([x,y,d],t)=>t<parts.cabin&&(d<E&&Math.abs(x)<.49&&y<.345||d>1.22&&d<E+.10&&Math.abs(x)<.66&&y<.52)},
   {pick:([x,y,d],t)=>t<parts.cabin&&d<E+.12,cut:nose,hinge,back:r=>lacquer(r)?[.012,paint.map(v=>v*.55),PAINT]:null},
   {pick:([x,y,d],t)=>t>=parts.features&&d<E-.006,hinge},
  ],kit);
  // Bulkhead: the section of the body, a step inside the skin.
  const half=[...range(10,t=>{const p=side(E+.004,mix(.262,.690,t));return [p[0]-.012,p[1]];}),...range(10,t=>{const x=mix(.700,0,t);return [x,Math.min(bonnet(E+.004,x)[1]-.012,.700+.8*(.735-x)+.02)];})];
  grid(g,[...half,...half.slice(0,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[[x,y,dz(E+.006)],[x*.90,mix(y,.52,.12),dz(E+.010)],[x*.35,mix(y,.52,.62),dz(E+.010)]]),paint,PAINT,true);
  box(0,.500,E+.012,.90,.40,.014,paint,PAINT);
  
  // Square tubes from the bulkhead to the frame that carries the lid's hinges.
  const T=[paint,PAINT],F=[[.330,.600,.560],[.330,.300,.560]],B=[[.400,.690,E],[.420,.290,E]];
  pair(g,()=>{
   rod([B[0],[.345,.640,ax],F[0]],.017,...T,6);rod([B[1],[.350,.270,ax],F[1]],.017,...T,6);rod([F[0],F[1]],.017,...T,6);rod([[.345,.640,ax],[.350,.270,ax]],.015,...T,6);rod([[.350,.270,ax],[.372,.660,1.32],B[1]],.014,...T,6);
   rod([F[1],[.270,.290,.30],[.250,.330,.130]],.017,...T,6);rod([F[0],[.270,.330,.30]],.014,...T,6);
   // Wishbones, upright, damper, disc, long torsion bar.
   const hub=.530;for(const [y0,y1] of [[.300,rF-.11],[.560,rF+.15]])for(const d of [ax-.12,ax+.12])rod([[.345,y0,d],[hub,y1,ax]],.013,...chrome,8);rod([[hub,rF-.12,ax],[hub,rF+.16,ax]],.022,...[dark,cast],10);
   rod([[.450,rF-.08,ax+.05],[.385,.640,ax+.07]],.024,ink,satin,12);drum([.430,rF,ax],'x',[[.0005,-.012],[.120,-.010],[.120,.004],[.0005,.006]],...chrome,26);rod([[.350,.275,ax+.10],[.360,.262,E]],.011,...chrome,7);
  });
  rod([[-.330,.600,.560],[.330,.600,.560]],.017,...T,6);rod([[-.330,.300,.560],[.330,.300,.560]],.017,...T,6);
  box(0,.230,1.24,.62,.012,1.05,ink,satin);
  // Cooler with its fan, bright header tank.
  box(0,.440,.500,.58,.330,.055,dark,grille);form(0,[[.465,.52,.600,.655],[.485,.58,.596,.664],[.530,.58,.596,.664],[.550,.52,.600,.655]],alloy,silver,{e:4,seg:16});cap(.180,.664,.508,.026,...chrome);
  drum([0,.440,.560],'z',[[.130,0],[.130,.018],[.120,.020]],ink,satin,22);each(4,0,Math.PI*1.5,a=>rod([[0,.440,.570],[.112*Math.cos(a),.440+.112*Math.sin(a),.574]],.013,ink,satin,5));
  // Block, sump, and a polished cover over each camshaft with its row of domed nuts; plugs down the middle.
  box(0,.420,1.190,.27,.32,.82,[.50,.51,.53],cast);form(0,[[.790,.20,.24,.34],[1.580,.24,.22,.34]],alloy,silver,{e:4,seg:14,sub:1});
  form(0,[[.775,.29,.560,.672],[.790,.31,.550,.680],[1.590,.31,.550,.690],[1.605,.29,.560,.684]],alloy,silver,{e:6,seg:14,sub:1});
  pair(g,()=>{form(.098,[[.752,.070,.670,.716],[.772,.106,.664,.742],[.820,.112,.664,.752],[1.575,.112,.670,.764],[1.612,.100,.672,.754],[1.625,.070,.680,.735]],steel,CHROME,{e:3.2,seg:22});
   each(6,.835,1.560,d=>{for(const o of [-.043,.043])drum([.098+o,.7365+(d-.82)*.015,d],'y',[[.0085,-.004],[.0085,.006],[.005,.011],[.0005,.012]],...chrome,8);});});
  each(6,.860,1.530,d=>{drum([0,.694,d],'y',[[.013,-.01],[.013,.014],[.008,.020],[.008,.034],[.0005,.036]],brass,METAL,10);pipe([[0,.728,d],[.020,.752,d+.02],[0,.742,d+.06]],.0055,ink,rubber,5);});
  drum([.098,.752,.900],'y',[[.026,-.01],[.026,.014],[.020,.020],[.0005,.021]],...chrome,16);
  for(const [x,y,q] of [[0,.560,.060],[0,.340,.075],[-.150,.500,.045]])drum([x,y,.745],'z',[[.0005,-.026],[q*.8,-.024],[q,-.014],[q,.014]],alloy,METAL,20);
  // Right: three carburettors with tall dashpots on a log of a manifold, one long air box beside them.
  form(.200,[[.840,.07,.560,.640],[.860,.09,.550,.650],[1.530,.09,.550,.655],[1.550,.07,.560,.645]],alloy,silver,{e:3,seg:14});
  each(3,.950,1.440,d=>{form(.275,[[d-.045,.08,.560,.630],[d-.030,.10,.550,.640],[d+.030,.10,.550,.640],[d+.045,.08,.560,.630]],alloy,silver,{e:3,seg:12});drum([.272,.640,d],'y',[[.046,-.01],[.046,.012],[.036,.020],[.026,.028],[.026,.078],[.020,.086],[.0005,.088]],...chrome,18);drum([.272,.728,d],'y',[[.011,-.002],[.011,.010],[.0005,.012]],brass,METAL,8);drum([.270,.548,d+.055],'y',[[.026,-.04],[.026,.034],[.0005,.036]],alloy,silver,14);});
  form(.360,[[.860,.08,.530,.640],[.890,.10,.520,.655],[1.480,.10,.520,.660],[1.510,.08,.530,.650]],[.52,.53,.55],silver,{e:3.4,seg:14});drum([.350,.560,.700],'z',[[.060,-.08],[.066,-.06],[.066,.10],[.060,.12]],[.52,.53,.55],silver,20);
  // Left: two cast manifolds sweeping down, battery and bottle by the bulkhead.
  each(6,.850,1.540,(d,j)=>pipe([[-.140,.620,d],[-.205,.612,d],[-.245,.540,mix(d,j<3?1.05:1.40,.45)],[-.250,.420,j<3?1.12:1.46]],.022,[.60,.60,.58],enamel,9));
  for(const d of [1.12,1.46])pipe([[-.250,.430,d],[-.248,.330,d+.04],[-.200,.250,d+.18]],.028,[.40,.39,.38],cast,10);
  box(-.330,.610,1.690,.17,.15,.14,ink,satin);for(const x of [-.375,-.285])cap(x,.692,1.690,.011,x<-.33?red:grey,enamel);
  drum([.300,.640,1.700],'y',[[.050,-.10],[.050,.040],[.030,.050],[.030,.064],[.0005,.066]],...chrome,18);drum([.180,.690,1.735],'z',[[.0005,-.060],[.040,-.056],[.044,.03]],ink,enamel,16);
  pipe([[.060,.640,.775],[.080,.690,.690],[.120,.640,.560]],.024,ink,rubber,10);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES25B,wheels:WHEELS25B,features:features25b,openers:openers25b};
