// The big fuselage-sided coupe of 1971, one of the 2012 Red Line Club releases, in the form of road12e.js: a plated loop round
// the whole nose, hips that swell over the rear wheels, a black roof whose bright edge runs on round the side windows, a black
// dome on the bonnet. From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.660,.740,unit(d/1.5)),LID=1.640,L0=5.110,DOME=.335;
const SEAM=[[1.800,.880],[1.700,.820],[1.692,.330],[1.712,.292],[3.040,.292],[3.066,.320],[3.090,.600],[3.092,.900]];

export const SHAPES12I={
 gtx71:square({
  thin:true,front:1.000,length:L0,fairing:.12,crisp:.012,clearance:.044,ownDoors:true,eye:.10,
  shoulder:[.130,.090],sill:.245,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.34);return [.130-.070*e-.060*b,.090-.050*e-.040*b];},
  arches:[[.412,.010,0,1],[.420,.010,0,1]],
  body:[[0,.770,.740,.880],[.05,.800,.764,.900],[.20,.842,.804,.930],[.50,.876,.840,.956],[1.00,.902,.862,.976],[1.60,.930,.880,.976],[2.10,.934,.888,.972],[2.70,.934,.906,.976],[3.20,.942,.946,.990],[3.60,.960,.976,1.000],[4.00,.972,.978,.998],[4.40,.964,.956,.982],[4.80,.930,.910,.950],[5.02,.890,.864,.918],[L0,.862,.834,.894]],
  nose:[[.310,.150],[.380,.090],[.460,.046],[.560,.016],[.660,0],[.730,.010],[.780,.034]],
  tail:[[.330,.160],[.410,.090],[.500,.040],[.600,.010],[.700,0],[.800,.014],[.860,.036]],
  sweep:[.110,.090],
  roof:[[1.840,1.000],[2.020,1.122],[2.200,1.236],[2.340,1.302],[2.500,1.322],[2.780,1.334],[3.060,1.330],[3.320,1.308],[3.560,1.262],[3.800,1.180],[4.020,1.092],[4.180,1.024],[4.280,.976]],pull:.080,
  cabin:{a:1.780,b:2.340,c:3.420,d:4.360,base:.800,roof:.590,door:3.084,quarter:3.560,drop:.450,crown:.030,round:.130,blend:.24,margin:[.930,.780],trim:.010,header:.080,frit:.900,paint:'#141518',cap:'#141518'},
  seat:2.72,trimming:['#17181b','#24262b'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a broad dome down the lid with a flat top, ending in two mouths near the nose
   const on=smooth((d-.34)/.10)*(1-smooth((d-LID)/.07)),X=DOME;
   return yc+(yh-yc)*f*f+on*.034*(1-smooth((x-X+.035)/.090))+.008*bump(x-.880,.06)*smooth((d-.1)/.2)*(1-smooth((d-1.8)/.4));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.090-q)/.070)*smooth((top-.010-y)/.09));});
   // one round flank, drawn in at the foot; the waist in front of the hips
   return w-.004-.060*smooth((.50-y)/.26)-.020*unit((y-.70)/.22)**2-.012*bump(d-2.55,.55)*bump(y-.60,.22)+o;
  },
  hem:(d,open)=>Math.max(open,d<.52?mix(.330,.255,smooth(d/.50)):d>4.50?mix(.255,.370,smooth((d-4.50)/.56)):.245),floor:d=>d<.52?.320:d>4.6?.370:.240,
 },{nose:[.810,.800,.930],tail:[.880,.870,.930],sweep:[.070,.060],face:[[0,.93,.460,.710,-.040]]}),
};
export const WHEELS12I={
 // bright steel wheels with five slots in a deep dish
 gtx71:{polished:true,count:5,lip:.030,holes:[.092,.0150,1.4],dish:.026,caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features12i(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 gtx71(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: a dark mesh with four round lamps, a body-coloured rib in the middle, a deep plated loop round it all ----
   blob(prow,[[-.02,.500,.700],[.800,.500,.700],[.880,.512,.688]],coal,satin,.003,{n,across:5,r0:0,r1:.060});
   if(hi)for(let j=1;j<(hero?8:close?6:4);j++){const y=mix(.500,.700,j/(hero?8:close?6:4));line(prow,[[.030,y],[.260,y],[.480,y]],close?.0030:.005,[.34,.35,.37],METAL,.010);}
   if(close)for(let j=0;j<(hero?11:9);j++){const x=.045+j*.445/(hero?11:9);line(prow,[[x,.506],[x,.694]],.0022,[.26,.27,.29],METAL,.009);}
   if(hi)blob(prow,[[-.02,.496,.704],[.016,.496,.704],[.026,.500,.700]],paint,PAINT,.026,{n:3,across:4,r0:0,r1:.004});
   for(const [x,r] of [[.580,.076],[.748,.076]])disc(prow,x,.600,.008,!hi?[[r,.0005,.006,clear,LENS]]:close?[[r+.010,r+.002,.004,...chrome],[r+.002,r-.008,.014,...chrome],[r-.008,r*.5,.006,clear,LENS],[r*.5,.0005,.014,clear,LENS]]:[[r+.006,r-.006,.010,...chrome],[r-.006,.0005,.010,clear,LENS]]);
   {const P=[[0,.728,.026],[.300,.730,.026],[.620,.730,.027],[.800,.722,.028],[.880,.690,.028],[.918,.625,.028],[.912,.550,.032],[.870,.492,.040],[.780,.462,.046],[.560,.452,.048],[.300,.448,.050],[0,.446,.050]];loop(prow,hi?dense(P,close?.09:.2).map(([x,y],i,a)=>{const k=i/(a.length-1);return [x,y,mix(.026,.050,smooth((k-.45)/.35))];}):P.filter((_,i)=>i%2===0||i===11),.046,true);}
   if(hi)blob(prow,[[.430,.352,.392],[.446,.348,.396],[.600,.350,.396],[.616,.356,.390]],amber,LENS,.008,{n:8,across:2,r0:.008,r1:.008,rim:[.005,...chrome,.010]});
   if(hi)blob(prow,[[-.02,.330,.384],[.340,.330,.384],[.370,.338,.376]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.010});
   // ---- tail: a plated bumper with three lamps let into it on each side ----
   blob(stern,[[-.02,.480,.660],[.800,.480,.660],[.862,.500,.640]],...chrome,.036,{n,across:hi?6:3,r0:0,r1:.050,rim:!hi?null:[.016,...chrome,.012]});
   for(const [a,b] of [[.330,.470],[.490,.630],[.650,.790]])blob(stern,[[a,.532,.610],[a+.014,.526,.616],[b-.014,.526,.616],[b,.532,.610]],ruby,LIGHT,.042,{n:close?8:4,across:close?4:2,r0:.010,r1:.010,rim:!hi?null:[.008,deep,satin,.046]});
   if(hi)line(stern,[[0,.790],[.420,.790],[.780,.786]],.0060,...chrome,.006);
   if(hi)blob(stern,[[-.02,.700,.756],[.700,.700,.756],[.760,.706,.750]],ink,satin,.003,{n:close?10:5,across:3,r0:0,r1:.012});
   // ---- the bright edge of the black roof: along the belt from the back window, up and over the side glass ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,B=.956;
    line(P,[[2.040,B-.010],[2.150,1.030],[2.300,T(2.300)-.018],[2.430,T(2.430)],...range(close?8:3,t=>{const d=mix(2.52,3.280,t);return [d,T(d)];}),[3.400,T(3.40)-.030],[3.470,1.180],[3.476,1.080],[3.440,1.000],[3.360,B+.006],[2.700,B-.004],[2.040,B-.010]],!hi?.022:.015,...chrome,.007);
    if(hi)line(P,[[3.100,B],[3.090,1.10],[3.084,T(3.084)]],.0080,...chrome,.006);
    line(P,[[3.400,B+.008],[3.700,.990],[4.000,1.000],[4.180,.996]],!hi?.016:.011,...chrome,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, the mouths of the dome, slots at the cowl, wipers ----
   line(bonnet,[...(hi?[[.110,0],[.110,.580]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.130,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.700],[LID+.004,0]],.0068,deep,seal,.004);
   if(hi)for(const s of [0,1])line(bonnet,[[.372+s*.020,.050],[.372+s*.020,.236]],.0100,deep,satin,.003);
   if(hi)for(const [d,x] of [[.300,.560],[.300,-.560]])if(x>0)drum([x,bonnet(d,x)[1]+.004,d],'y',[[.018,-.004],[.018,.004],[.008,.008],[.0005,.009]],...chrome,close?14:7);
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.690,x],[1.740,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.955,1.790],[.32,.985,1.870],[.06,1.020,1.950]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[4.440,0],[4.440,.680],[4.480,.730],[5.020,.700]],.14),.0044,shut,seal,.004);
   // ---- flank: door, the flush handle in its cup, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.890,.790,.846],[2.904,.782,.854],[3.020,.782,.854],[3.034,.790,.846]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});if(close)blob(side,[[2.912,.800,.826],[3.012,.800,.826]],deep,satin,.010,{n:5,across:2,r0:.006,r1:.006});
   for(const [a,b,c] of [[.300,.420,amber],[4.700,4.820,ruby]])if(hi)blob(side,[[a,.500,.530],[a+.010,.496,.534],[b-.010,.496,.534],[b,.500,.530]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   if(hi)line(side,[[1.470,.268],[2.4,.266],[3.440,.268]],.0100,...chrome,.004);
   if(hi){rod([[.820,.905,2.020],[.900,.915,2.005],[.970,.945,1.990]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.975+v),x:.985,w:.116*k,top:.962+.044*k,bot:.962-.044*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.300,4.960],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.240,2.560,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.420,stern(0,.420,.018)[2],1,'BIG 71',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers12i(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 gtx71:coupeBay(kit,api,{LID,EDGE,half:.660,high:.906,lip:9,D:.120,Y:-.045,start:.116,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12I,wheels:WHEELS12I,features:features12i,openers:openers12i};
