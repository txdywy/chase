// The finned hardtop of 1958, as a 2015 Red Line Club casting, in the form of road26.js: paired lamps under hooded wings,
// a wide mesh grille over a two-storey bumper, a red roof edged in bright metal and a spear that runs back into the fin.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Half the width of the bonnet, and its rear edge; the start of the fins.
const EDGE=d=>mix(.640,.730,unit(d/1.3)),LID=1.400,FIN=3.560;
const SEAM=[[1.440,.880],[1.392,.850],[1.385,.330],[1.405,.232],[2.620,.232],[2.644,.255],[2.650,.945]];
const L0=4.990;

export const SHAPES15={
 fury58:{
  thin:true,front:.735,length:L0,fairing:.10,crisp:.012,clearance:.036,ownDoors:true,eye:.10,
  shoulder:[.050,.045],sill:.215,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.22),b=smooth((d-FIN)/.60);return [.050-.022*e-.026*b,.045-.018*e-.022*b];},
  arches:[[.366,.010,0,1],[.366,.010,0,1]],
  body:[[0,.818,.800,.868],[.05,.858,.842,.890],[.20,.892,.874,.916],[.60,.926,.900,.940],[1.10,.956,.912,.954],[1.50,.962,.908,.958],[2.30,.940,.896,.958],[3.20,.930,.896,.956],[3.56,.926,.908,.954],[3.90,.918,.944,.950],[4.30,.902,.992,.944],[4.70,.880,1.034,.934],[4.92,.856,1.058,.922],[L0,.836,1.050,.908]],
  nose:[[.300,.150],[.400,.080],[.500,.040],[.600,.030],[.700,.030],[.790,.006],[.830,0]],
  tail:[[.300,.120],[.400,.060],[.500,.040],[.600,.034],[.700,.026],[.800,.014],[.900,.006],[1.060,0]],
  sweep:[.050,.020],
  roof:[[1.560,1.010],[1.680,1.136],[1.790,1.240],[1.890,1.312],[2.020,1.344],[2.350,1.362],[2.700,1.354],[2.950,1.326],[3.150,1.270],[3.350,1.184],[3.540,1.082],[3.720,.972]],pull:.050,
  cabin:{a:1.480,b:1.905,c:2.960,d:3.760,base:.800,roof:.655,door:2.640,quarter:3.330,taper:.360,slant:true,crown:.030,round:.075,blend:.20,margin:[.930,.800],trim:.012,header:.075,frit:.990,paint:'#a80f18'},
  seat:2.46,trimming:['#9c1420','#74101a'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   const back=smooth((d-FIN)/.55),on=smooth((d-.03)/.06)*(1-smooth((d-LID)/.060)),X=EDGE(d);
   // ahead: a lid that swells between two hooded wings; behind: a flat deck, a fin that stands up out of its edge
   return yc+(yh-yc)*f**mix(2,11,back)+on*(.010*(1-smooth((x-X+.10)/.12))-.010*bump(x-X,.020)+.008*bump(x,.030))+(1-back)*.020*bump(x-.830,.070)*(1-smooth((d-1.0)/.5));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.012*smooth((.070-q)/.050)*smooth((top-.010-y)/.09));});
   // full at the spear, hollow over it towards the fin, drawn in at the foot
   const back=smooth((d-3.3)/1.0),k=smooth((d-.2)/.4)*(1-smooth((d-4.8)/.18));
   return w-.006-k*.012*smooth((y-.680)/.16)-back*k*.018*bump(y-.850,.090)-.040*smooth((.46-y)/.24)+k*.006*bump(y-.610,.050)+o;
  },
  hem:(d,open)=>Math.max(open,d<.42?mix(.330,.250,smooth(d/.40)):d>4.1?mix(.240,.330,smooth((d-4.15)/.65)):.215),floor:d=>d<.45?.290:d>4.4?.330:.205,
 },
};
export const WHEELS15={
 // five bright wedges, broad at the lip, over a dark well
 fury58:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features15(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 fury58(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // Lip of the bonnet right across, and that of the boot between the fins.
  {const m=hero?30:close?18:hi?14:6;grid(g,range(m,t=>{const x=mix(-.800,.800,t),q=bonnet(.060,x,.002);return [q,[x,q[1]-.010,prow(x,.82,.022)[2]],[x,q[1]-.024,prow(x,.81,.030)[2]],[x,.790,prow(x,.790,.026)[2]],[x,.780,prow(x,.780,-.01)[2]]];}),paint,PAINT);}
  twin(()=>{
   // Under each wing two lamps in one bright oval, hooded by the wing.
   blob(prow,[[.500,.666,.778],[.540,.654,.790],[.800,.654,.790],[.846,.670,.774]],...chrome,.010,{n:hero?16:close?11:5,across:3,r0:.040,r1:.040});
   if(!far)for(const [x,r] of [[.596,.056],[.744,.056]])disc(prow,x,.722,.016,close?[[r+.010,r+.004,.012,...chrome],[r+.004,r,.014,...chrome],[r,r*.66,.010,[.80,.83,.86],LENS],[r*.66,r*.30,.020,[.80,.83,.86],LENS],[r*.30,.0005,.026,[.80,.83,.86],LENS]]:[[r,.0005,.012,[.80,.83,.86],LENS]]);
   // The grille: a wide dark mouth, fine bright mesh, a bar over it that dips to the middle, a small V.
   blob(prow,[[-.02,.490,.690],[.420,.490,.700],[.560,.490,.640],[.850,.500,.624]],coal,satin,.006,{n:hero?18:close?12:6,across:close?5:3,r0:0,r1:.020});
   if(hi){for(let j=0;j<(close?6:3);j++){const y=mix(.505,.622,j/(close?5:2));line(prow,[[0,y],[.420,y],[.840,y]],.0042,...chrome,.018);}
    for(let j=0;j<(close?22:10);j++){const x=.020+j*(close?.0375:.080);line(prow,[[x,.500],[x,x<.44?.680:.626]],.0036,...chrome,.021);}}
   beam(ctx,prow,0,.860,n,far?[[.720,.004],[.690,.034],[.660,.004]]:[[.722,.002],[.716,.026],[.698,.036],[.676,.030],[.664,.004]],...chrome,(u,[y,l])=>[y-.046*smooth((u-.42)/.14),l]);
   // Bumper, two storeys: a blade that rises to a point ahead of each wheel, a pan of bright slats, a bar low down.
   beam(ctx,prow,0,1.230,n,(far?[[.500,.010],[.450,.080],[.380,.020]]:[[.506,.004],[.500,.062],[.480,.086],[.440,.090],[.404,.076],[.384,.040],[.378,-.02]]),...chrome,(u,[y,l])=>{const k=smooth((u-.52)/.20),q=smooth((u-.90)/.30);return [mix(.440,y,1+.55*k*(1-q*.4))+.020*k,l>0?l*mix(1,.42,q)*(.25+.75*smooth((1.24-u)/.05)):l];});
   blob(prow,[[-.02,.262,.380],[.500,.262,.380],[.560,.280,.380]],coal,satin,.030,{n:10,across:3,r0:0,r1:.010});
   if(hi)for(let j=0;j<(close?9:4);j++){const x=.040+j*(close?.060:.130);line(prow,[[x,.275],[x,.378]],.010,...chrome,.046);}
   beam(ctx,prow,0,1.120,n,(far?[[.290,.02],[.255,.070],[.215,.01]]:[[.300,.00],[.294,.056],[.270,.072],[.240,.066],[.216,.040],[.206,-.01]]),...chrome,(u,[y,l])=>{const k=smooth((u-.80)/.32);return [y+.030*smooth((u-.5)/.2),l>0?l*mix(1,.42,k)*(.25+.75*smooth((1.13-u)/.05)):l];});
   if(!far)blob(prow,[[.640,.322,.372],[.790,.322,.372],[.812,.330,.364]],[.86,.84,.78],LENS,.036,{n:10,across:3,r0:.010,r1:.012,rim:[.006,...chrome,.042]});
   // Tail: a dark plain panel between two uprights of red lamp in the ends of the fins, a deep bumper with a box for the plate.
   blob(stern,[[.846,.640,1.020],[.872,.632,1.036],[.896,.640,1.026]],[.74,.030,.022],LIGHT,.012,{n:8,across:hero?10:close?6:3,r0:.010,r1:.008,rim:far?null:[.007,...chrome,.018]});
   if(hi)blob(stern,[[-.02,.690,.704],[.700,.690,.704],[.712,.692,.702]],...chrome,.010,{n:12,across:3,r0:0,r1:.004});
   beam(ctx,stern,0,1.230,n,(far?[[.600,.004],[.520,.070],[.350,-.02]]:[[.606,-.01],[.602,.044],[.580,.074],[.540,.082],[.490,.074],[.440,.050],[.380,.028],[.340,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.84)/.32);return [y+.030*k,l>0?l*mix(1,.42,k)*(.25+.75*smooth((1.24-u)/.05)):l];});
   if(!far){blob(stern,[[-.02,.420,.560],[.200,.420,.560],[.220,.430,.550]],deep,satin,.084,{n:8,across:3,r0:0,r1:.012,rim:[.008,...chrome,.088]});blob(stern,[[.500,.450,.530],[.640,.450,.530],[.664,.460,.520]],[.80,.83,.86],LENS,.076,{n:10,across:4,r0:.014,r1:.016,rim:[.006,...chrome,.080]});}
   // Bright frames: round the glass, and a broad one down the edge of the roof to the deck.
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.050,B=.915,w=far?.024:.018;
    line(P,[[1.620,B],[1.700,1.060],[1.780,T(1.780)-.008],[1.850,T(1.850)],...range(close?8:4,t=>{const d=mix(1.95,3.080,t);return [d,T(d)];}),[3.200,1.110],[3.330,B]],w,...chrome,.007);
    line(P,range(close?8:4,t=>[mix(1.610,3.340,t),B-.002]),w,...chrome,.007);
    line(P,[[2.640,B],[2.640,T(2.64)]],w*1.5,...chrome,.0085);line(P,[[1.840,B],[1.850,T(1.850)-.01]],w*.8,...chrome,.0085);
    line(P,range(close?16:7,t=>{const d=mix(1.80,3.700,t);return [d,rail(d)[1]-.022];}),w*1.25,...chrome,.006);
    if(hi)line(P,[[2.640,B],[2.640,T(2.64)]],.0035,[.12,.12,.12],seal,.011);}
   // The spear: two bright lines that run together at the front wing and part behind to climb the fin.
   {const w=far?.012:.0085;line(side,dense([[.090,.566],[1.6,.612],[3.0,.642],[4.560,.672]],close?.16:.3),w,...chrome,.005);line(side,dense([[4.560,.672],[4.800,1.010]],.08),w,...chrome,.005);line(side,dense([[.090,.552],[1.6,.566],[3.0,.572],[4.880,.572]],close?.16:.3),w,...chrome,.005);}
  if(far)return;
   // ---- bonnet: shut line, a scoop on each half with a bright-lipped mouth, cowl ----
   line(bonnet,[...range(close?12:hi?10:4,t=>{const d=mix(.050,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.700],[LID+.004,0]],.0075,deep,seal,.003);
   if(hi){line((d,x,l)=>bonnet(d,x,l),range(10,t=>[mix(.080,1.300,t),.0005]),.008,...chrome,.006);}
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.030+j*(close?.0560:.112);line(bonnet,[[1.430,x],[1.464,x+.003]],.0085,deep,seal,.003);}
   if(close)rod([[.24,.972,1.440],[.32,.996,1.530],[.05,1.030,1.590]],.0050,ink,satin,5);
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.970);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- flank: door, handle, boot lid, sill ----
   if(hi)line(side,dense(SEAM,close?.14:.18),.0050,shut,seal,.003);
   blob(side,[[2.405,.812,.832],[2.430,.808,.836],[2.565,.808,.836],[2.585,.814,.830]],...chrome,.016,{n:10,across:3,r0:.010,r1:.008});
   if(close)disc((x,y,l)=>side(x,y,l),2.560,.758,.004,[[.016,.012,.004,...chrome],[.012,.0005,.007,...chrome]]);
   if(hi)line(bonnet,dense([[3.880,0],[3.880,.640],[3.920,.690],[4.960,.680]],.14),.0050,shut,seal,.003);
   if(hi){rod([[.890,.895,1.760],[.965,.940,1.750]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.740+v),x:.985,w:.110*k,top:.958+.048*k,bot:.958-.048*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   line(side,range(close?16:8,t=>[mix(1.120,3.340,t),.232]),.0200,...chrome,.006);
   if(hi)drum([.480,.270,4.840],'z',[[.0005,-.30],[.034,-.30],[.034,.14],[.029,.144],[.026,.10],[.0005,.09]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.212,2.25,1.34,.030,1.86,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);if(hi)for(const x of [-.46,.46])rod([[x,.240,1.55],[x,.225,2.55],[x,.270,3.25]],.030,...chrome,8);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.330,prow(0,.330,.060)[2],-1,'FIN 1958',[.88,.66,.10],[.012,.012,.013],.270,.092);if(hero)tag(ctx,.490,stern(0,.490,.090)[2],1,'FIN 1958',[.88,.66,.10],[.012,.012,.013],.270,.092);
 },
 };
}

export function openers15(kit,{doors}){
 return {
 // Two long doors.
 fury58(ctx,parts){doors(ctx,parts,{seam:SEAM,post:1.780,hinge:[8,.920,.56,1.400],wide:[.420,.880],tub:{w:.78,y0:.240,d0:1.320,d1:3.250,cushion:.19,ty:.06,rug:[.050,.012,.016]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES15,wheels:WHEELS15,features:features15,openers:openers15};
