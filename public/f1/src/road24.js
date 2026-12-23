// A three-seat coupe of 1993 with its driver in the middle: a short nose with two mouths, a cabin like a visor, doors
// that take a slice of the roof with them and swing up and forward about a slanting line. The first of the 2024
// Red Line Club releases, in the form of road26.js. From the maker's photographs and published dimensions; no scans,
// third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {curve,parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.18,.25,.32,.39,.46,.53,.60,.67,.74,.81,.88,.94,1],[0,.10,.22,.38,.56,.77,1]];

export const SHAPES24={
 mcf1:{
  front:.985,length:4.270,fairing:.13,crisp:.012,clearance:.030,fan:30,well:.56,ownDoors:true,eye:.17,
  shoulder:[.15,.12],sill:.170,flare:[0,.5,.6],
  shoulderAt(d){
   const e=smooth(d/.40),m=smooth((d-1.20)/.35)*(1-smooth((d-2.85)/.45)),r=smooth((d-3.85)/.42);
   return [mix(.075,mix(.190,.085,m),e)*mix(1,.50,r),mix(.045,mix(.145,.050,m),e)*mix(1,.40,r)];
  },
  body:[[0,.372,.366,.700],[.05,.420,.418,.768],[.14,.478,.505,.826],[.28,.548,.612,.868],[.46,.628,.700,.894],[.66,.706,.752,.905],[.90,.760,.772,.908],[1.12,.758,.760,.902],[1.32,.744,.738,.892],[1.65,.734,.722,.882],
   [2.05,.736,.722,.880],[2.45,.752,.734,.884],[2.80,.782,.766,.894],[3.10,.812,.798,.904],[3.42,.830,.818,.909],[3.72,.830,.824,.908],[3.98,.822,.818,.898],[4.16,.812,.808,.882],[4.270,.804,.798,.862]],
  nose:[[.130,.140],[.180,.070],[.300,.050],[.325,.014],[.350,0],[.372,.006]],
  tail:[[.270,.110],[.330,.070],[.460,.040],[.480,.022],[.590,.012],[.610,.018],[.735,.012],[.752,0],[.798,.004]],
  sweep:[.255,.090],
  roof:[[.98,.848],[1.18,.930],[1.42,1.010],[1.66,1.072],[1.88,1.112],[2.12,1.128],[2.42,1.114],[2.68,1.068],[2.95,1.006],[3.22,.938],[3.46,.872]],pull:.130,
  cabin:{a:.820,b:1.820,c:2.440,d:3.640,base:.715,roof:.490,door:2.420,quarter:2.780,taper:.26,crown:.030,round:.120,blend:.24,margin:[.930,.40],trim:.014,header:.052,closed:true,frit:.86,pull:[.500,.120,-.020,-.050]},
  seat:1.96,central:.30,trimming:['#1b1c1f','#a8642c',true],cuts:FINE,
  bonnet(d,x,{yc,yh}){
   const a=mix(yc,yh,smooth((x-.260)/.300)),b=mix(yc,yh,smooth((x-.700)/.120));
   return mix(a,b,smooth((d-.85)/.45));
  },
  sideWidth(d,y,{w,t,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-(r+.030);o=Math.max(o,(k?.010:.014)*smooth((.10-q)/.10));});
   // the door drawn in as it runs back to its V, the flank behind it swelling out from under the seam
   const seam=2.13+.62*unit((y-.24)/.45),mid=smooth((d-1.30)/.30),pod=smooth((d-seam-.02)/.30)*(1-smooth((d-3.05)/.30));
   const door=mid*(1-smooth((d-seam+.62)/.64))*(.046*bump(y-.500,.150)*smooth((d-1.35)/.5)+.012*smooth((.32-y)/.10));
   return w+.010*Math.sin(Math.PI*Math.min(1,t*1.1))-.040*t**2.6-door+pod*(.016*bump(y-.620,.10)-.020*bump(y-.440,.10))+o;
  },
  hem:(d,open)=>Math.max(open,mix(.040,0,smooth(d/.30)),mix(0,.272,smooth((d-4.02)/.22))),floor:d=>mix(.130,.260,smooth((d-3.75)/.4)),
 },
};

export const WHEELS24={
 mcf1:{count:5,width:.030,lip:.016,twist:0,caliper:'#3a3c40',dish:.026,hub:true,taper:[.90,.85,1.10,1.50]},
};

export function features24(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,glass,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],ice=[.78,.80,.83],amber=[.85,.34,.015];
 const disc=(ctx,f,x,y,r,l,rings)=>{const {g,close,hero,hi}=ctx,n=close?(hero?28:16):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
 return {
 mcf1(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,rear,bonnet,side,dz,line,twin,blob,prow,stern,screen,pane}=ctx,{rod,drum,box,tip}=shop(ctx);
  const shut=tint(paint,.14),soft=tint(paint,.45),deck=(x,d,l)=>bonnet(d,x,l),{a,b,c,d}=S.cabin;
  const back=(x,e,l=0)=>{if(e>d-.01)return bonnet(e,x,l);const k=e<b?0:e<c?1:2,D=[a,b,c,d],t=(e-D[k])/(D[k+1]-D[k]),w=Math.abs(screen(k,t,1)[0])||1,p=screen(k,t,Math.min(1,Math.abs(x)/w));return [x,p[1]+l,dz(e)];};
  const over=(x,y,l)=>back(x,y,l);
  twin(()=>{
   // ---- nose: a mouth each side, long and round-ended, with blades across it; a dark gap between the chins ----
   blob(prow,[[.265,.186,.262],[.460,.180,.284],[.660,.190,.288],[.735,.206,.270]],deep,grille,.004,{n:22,across:4,r0:.050,r1:.050,rim:[.009,soft,PAINT,.006]});
   if(hi)for(const y of close?[.214,.240,.264]:[.238])line(prow,dense([[.300,y],[.700,y+.004]],.08),.0052,tint(paint,.7),PAINT,.010);
   blob(prow,[[-.02,.128,.176],[.150,.128,.176],[.215,.128,.150]],deep,grille,.004,{n:10,across:2,r0:0,r1:.030});
   if(close)disc(ctx,prow,0,.238,.014,.004,[[.70,1.1,0,soft,PAINT],[.0005,.75,.001,ink,gloss]]);
   if(hi)line(prow,dense([[0,.322],[.40,.322],[.72,.318]],.08),.0040,shut,seal,.003);
   if(close)line(prow,dense([[.340,.158],[.620,.166]],.08),.0050,shut,seal,.003);
   // Side lamps: a slot with a white half and an amber half.
   if(!far){blob(prow,[[.345,.392,.424],[.590,.396,.432]],ink,gloss,.004,{n:14,across:2,r0:.012,r1:.012,rim:[.006,soft,PAINT,.006]});
    blob(prow,[[.356,.399,.418],[.455,.400,.421]],amber,LENS,.011,{n:8,across:2,r0:.007,r1:.002});blob(prow,[[.460,.400,.421],[.578,.403,.425]],ice,LENS,.011,{n:8,across:2,r0:.002,r1:.007});}
   // Lamps under a clear cover that lies on the wing, two round reflectors in each.
   blob(deck,[[.455,.195,.330],[.560,.190,.400],[.700,.205,.470],[.800,.250,.520],[.838,.300,.500]],[.05,.052,.058],gloss,.004,{n:22,across:5,r0:.030,r1:.030,rim:[.007,shut,PAINT,.006]});
   for(const [x,e,r] of [[.560,.285,.066],[.720,.345,.076]])disc(ctx,deck,x,e,r,.008,close?[[.86,1.03,0,steel,CHROME],[.45,.87,.003,ice,LENS],[.0005,.46,.007,[.93,.94,.96],LENS]]:[[.0005,1,0,ice,LENS]]);
   if(far)return;
   // The lid: a V-shaped panel with a dark scoop let into its top.
   if(hi)line(bonnet,dense([[.135,0],[.135,.205],[.480,.262],[.880,.330]],.08),.0058,shut,seal,.003);
   blob(deck,[[-.02,.375,.640],[.105,.380,.650],[.165,.520,.655]],deep,grille,.004,{n:12,across:4,r0:0,r1:.016,rim:[.008,soft,PAINT,.006]});
   // ---- flank ----
   const F=[[1.300,.722],[1.350,.665],[1.640,.500],[1.900,.350],[2.130,.236]],R=[[2.130,.236],[2.350,.392],[2.560,.545],[2.748,.690]];
   line(side,dense(F,.10),.0052,shut,seal,.004);line(side,dense(R,.10),.0052,shut,seal,.004);
   line(side,dense([[2.748,.690],[2.720,.745]],.05),.0070,shut,seal,.004);
   if(hi)line(side,dense([[1.360,.180],[1.352,.440],[1.335,.640]],.10),.0045,shut,seal,.003);
   if(hi)line(side,dense([[2.780,.700],[3.080,.712],[3.250,.660],[3.310,.580]],.08),.0050,soft,PAINT,.003);
   if(hi)line(side,dense([[2.620,.400],[2.860,.372],[3.180,.330]],.10),.0045,soft,PAINT,.003);
   if(hi)for(const [e,y] of [[1.345,.560],[2.835,.735]])disc(ctx,side,e,y,.022,.004,[[.0005,1,0,amber,LENS],[1,1.25,0,soft,PAINT]]);
   // The door's top edge and the slice of roof that goes with it.
   if(hi){const q=(e,y,l)=>{const p=pane(e,y);return [p[0]+l,p[1],p[2]];};line(q,range(5,t=>[mix(2.720,2.470,t),mix(.755,1.045,t)]),.0065,shut,seal,.004);}
   if(hi)line(over,dense([[.455,2.462],[.215,2.462],[.215,1.900],[.330,1.880]],.10),.0060,shut,seal,.004);
   // Mirrors: a pod on a short stalk at the foot of the pillar.
   {const m=[.930,.845,1.500];rod([[.780,.750,1.440],[.850,.800,1.460],[m[0]-.04,m[1]-.01,m[2]]],.016,paint,PAINT,close?8:5);
    g.loft([[-.080,.24,.30],[-.052,.78,.80],[-.006,1,1],[.026,1,1],[.034,.92,.90]].map(([v,p,q])=>({z:dz(m[2]+v),x:m[0],w:.150*p,top:m[1]+.046*q,bot:m[1]-.044*q,e:2.6})),{seg:close?18:hi?8:6,sub:close?2:1,c:paint,m:PAINT});
    if(hi)grid(g,range(4,q=>range(3,k=>[m[0]+(q-.5)*.120,m[1]+.001+(k-.5)*.066,dz(m[2]+.0355)])),[.62,.65,.68],CHROME);}
   // ---- behind the cabin ----
   // Two long panes over the engine, either side of a spine with three slots a side.
   const strip=(x0,x1,e0,e1,c,m,l,n=8)=>grid(g,range(hero?n:Math.max(2,n>>1),t=>{const e=mix(e0,e1,t);return range(close?4:2,u=>back(mix(x0(t),x1(t),u),e,l));}),c,m,true);
   strip(()=>.172,t=>mix(.385,.455,t),2.590,3.470,ink,gloss,.004,12);strip(()=>.192,t=>mix(.355,.425,t),2.640,3.420,glass,GLASS,.007,10);
   if(close)line(over,dense([[.182,2.600],[.182,3.460]],.10),.0060,soft,PAINT,.006);
   if(hi)for(const e of [2.780,3.000,3.220])strip(()=>.118,()=>.142,e,e+.120,ink,satin,.0045,4);
   if(hi)strip(()=>-.002,()=>.150,3.490,3.560,ink,satin,.0045,2);
   // Black slats in the deck, two slots beside them, the brake flap's edges.
   blob(deck,[[-.02,3.700,3.870],[.235,3.700,3.870],[.250,3.705,3.865]],ink,grille,.004,{n:8,across:3,r0:0,r1:.008,rim:[.006,shut,PAINT,.005]});
   if(hi)for(let j=0;j<(close?6:3);j++){const e=3.718+j*(close?.0265:.060);line(deck,[[0,e],[.236,e]],.0060,[.30,.31,.33],satin,.009);}
   blob(deck,[[.310,3.690,3.880],[.395,3.690,3.880]],deep,grille,.004,{n:6,across:3,r0:.012,r1:.012,rim:[.007,soft,PAINT,.005]});
   line(deck,dense([[0,3.930],[.470,3.930],[.470,4.130],[0,4.130]],.10),.0055,shut,seal,.003);
   // ---- tail ----
   // A black grille from side to side, a red and an amber lamp at each end of it.
   blob(stern,[[-.02,.614,.728],[.500,.614,.728],[.790,.618,.726]],ink,grille,.004,{n:20,across:4,r0:0,r1:.055,rim:[.008,soft,PAINT,.006]});
   if(hi)for(let j=0;j<(close?5:3);j++){const y=.630+j*(close?.0205:.041);line(stern,dense([[0,y],[.455,y]],.10),.0042,[.075,.077,.084],satin,.010);}
   for(const [x,q] of [[.548,red],[.708,amber]])disc(ctx,stern,x,.671,.049,.012,close?[[1,1.14,0,ink,gloss],[.50,1,.003,q,q===red?LIGHT:LENS],[.0005,.52,.008,q,q===red?LIGHT:LENS]]:[[.0005,1,0,q,q===red?LIGHT:LENS]]);
   // Rows of slots pressed in the panel below.
   for(const [p,q] of [[.050,.350],[.440,.760]])for(const y of [.558,.516])blob(stern,[[p,y-.011,y+.011],[q,y-.011,y+.011]],deep,grille,.003,{n:10,across:2,r0:.011,r1:.011,rim:[.0055,soft,PAINT,.004]});
   blob(stern,[[-.02,.282,.452],[.480,.282,.452],[.530,.282,.436]],ink,satin,.004,{n:14,across:4,r0:0,r1:.020,rim:[.008,shut,PAINT,.006]});
   blob(stern,[[-.02,.286,.318],[.500,.286,.318]],[.05,.052,.058],satin,.020,{n:6,across:2,r0:0,r1:.010});
   for(const x of [.130,.245])tip(x,.388,rear(x,.388,.048)[2]-dz(0),.030,[.62,.63,.65],METAL);
  });
  if(!far){
   // The intake over the middle seat: a flat-mouthed hump with a black throat.
   const hump=(e,k)=>{const h=mix(.034,.004,smooth((e-1.98)/.44)),w=mix(.165,.150,smooth((e-1.9)/.5));return range(close?14:6,u=>{const v=mix(-1,1,u),s=(1-Math.abs(v)**5)**.4;const p=back(w*v*k,e);return [p[0],p[1]+h*s-.003,p[2]];});};
   grid(g,range(close?9:3,t=>hump(mix(1.905,2.450,t),1)),paint,PAINT,true);
   grid(g,[hump(1.904,.86).map(([x,y,z])=>[x,y-.006,z]),range(close?14:6,u=>{const p=back(.140*mix(-1,1,u),1.904,.003);return p;})],deep,grille,true);grid(g,[hump(1.904,.86).map(([x,y,z])=>[x,y-.006,z]),range(close?14:6,u=>{const p=back(.140*mix(-1,1,u),1.904,.003);return p;})],deep,grille);
   if(close)g.tube(hump(1.905,1),.006,.006,{sides:hero?6:4,c:paint,m:PAINT,up:[0,0,1]});
   // One wide wiper with its box, parked across the foot of the screen.
   if(hi){const p=[[-.10,.030],[.30,.075],[.66,.170]].map(([u,t])=>{const q=screen(0,t,u);return [q[0],q[1]+.012,q[2]-.006];});g.tube(p,.0070,.0070,{sides:4,c:ink,m:satin,up:[0,1,0]});
    const q=screen(0,.070,.24);g.box(q[0],q[1]+.014,q[2]-.010,.170,.018,.040,ink,satin);}
  }
  if(close)tag(ctx,.665,rear(0,.665,.018)[2],1,'VELTRIX',[.030,.031,.034],[.70,.71,.72],.300,.062);
  ctx.frame=g.i.length;
  if(!far){box(0,.125,2.20,1.30,.018,1.90,ink,satin);if(hi)box(0,.265,3.95,.94,.020,.30,ink,satin);}
 },
 };
}

export function openers24(kit,{doors}){
 return {
 // Doors with a slice of roof on them, turning about a line from the header down to the foot of the pillar.
 mcf1(ctx,parts){
  doors(ctx,parts,{seam:[[1.300,.724],[1.350,.665],[2.130,.236],[2.748,.690],[2.720,.750]],
   post:1.420,rear:2.700,roof:[1.900,2.462,.215],hinge:[13,.560,.890,1.620],wide:[.420,.700],mirror:[.74,.76,1.36,1.62],shelf:.24,
   tub:{w:.66,y0:.190,d0:1.20,d1:2.66,cushion:.14,tunnel:.10,ty:.12,rug:[.020,.020,.023]}});
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES24,wheels:WHEELS24,features:features24,openers:openers24};
