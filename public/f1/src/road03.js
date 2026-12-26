// The coke-bottle coupe of 1971, a club car of 2003, in the form of road12i.js: a plated loop on each side of a split nose, a slatted
// black panel in a raised bonnet, two slots pressed in each door, a roof whose rear posts run out over the deck, a turned-up tail.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.690,.750,unit(d/1.5)),LID=1.650,L0=5.150,DOME=.330;
const SEAM=[[1.800,.850],[1.752,.780],[1.745,.330],[1.765,.285],[3.020,.285],[3.046,.312],[3.062,.560],[3.066,.862]];

export const SHAPES03={
 charger71:square({
  thin:true,front:1.010,length:L0,fairing:.12,crisp:.012,clearance:.044,ownDoors:true,eye:.10,
  shoulder:[.130,.090],sill:.235,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.34);return [.130-.070*e-.060*b,.090-.050*e-.040*b];},
  arches:[[.408,.010,0,1],[.416,.010,0,1]],
  body:[[0,.742,.716,.890],[.05,.770,.738,.908],[.20,.808,.776,.934],[.50,.840,.808,.956],[1.00,.872,.832,.976],[1.60,.904,.846,.974],[2.10,.906,.850,.966],[2.70,.904,.856,.966],[3.10,.910,.874,.978],[3.50,.930,.914,1.000],[3.90,.946,.930,1.002],[4.30,.948,.922,.988],[4.70,.944,.906,.962],[4.96,.956,.902,.936],[5.08,.960,.894,.920],[L0,.940,.870,.900]],
  nose:[[.310,.150],[.380,.090],[.460,.046],[.560,.016],[.660,0],[.720,.010],[.770,.034]],
  tail:[[.330,.150],[.410,.084],[.500,.040],[.600,.016],[.700,.022],[.800,.014],[.880,0],[.940,.010]],
  sweep:[.110,.090],
  roof:[[1.800,.960],[1.960,1.072],[2.140,1.196],[2.280,1.272],[2.440,1.300],[2.740,1.318],[3.020,1.314],[3.300,1.290],[3.540,1.242],[3.780,1.164],[4.020,1.072],[4.200,1.000],[4.300,.958]],pull:.080,
  cabin:{a:1.740,b:2.290,c:3.480,d:4.300,base:.790,roof:.590,door:3.060,quarter:3.420,drop:.450,crown:.030,round:.130,blend:.24,margin:[.930,.740],trim:.010,header:.050,frit:.900},
  seat:2.68,trimming:['#17181b','#24262b'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a raised centre that narrows a little towards the nose, a crease over each wing
   const on=smooth((d-.12)/.30)*(1-smooth((d-LID)/.07)),X=mix(.270,DOME,unit(d/1.3));
   return yc+(yh-yc)*f*f+on*.030*(1-smooth((x-X+.035)/.080))+.010*bump(x-.880,.06)*smooth((d-.1)/.2)*(1-smooth((d-1.8)/.4));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.016*smooth((.090-q)/.070)*smooth((top-.010-y)/.09));});
   // a crease along the shoulder, the flank drawn in at the foot and before the hips; two slots pressed in the door
   const slot=[1.850,1.950].reduce((v,c)=>v+smooth((.040-Math.abs(d-c-.06*(.55-y)))/.020)*smooth((y-.400)/.03)*smooth((.700-y)/.03),0);
   return w-.004-.058*smooth((.50-y)/.26)-.018*unit((y-.70)/.18)**2-.016*bump(d-2.60,.55)*bump(y-.58,.22)-.014*slot+o;
  },
  hem:(d,open)=>Math.max(open,d<.52?mix(.330,.245,smooth(d/.50)):d>4.50?mix(.245,.370,smooth((d-4.50)/.60)):.235),floor:d=>d<.52?.320:d>4.6?.370:.240,
 },{nose:[.790,.780,.935],tail:[.915,.880,.930],sweep:[.070,.060],face:[[0,.93,.460,.690,-.042]]}),
};
export const WHEELS03={
 // five bright spokes that widen to the rim
 charger71:{polished:true,count:5,width:.044,lip:.030,twist:0,dish:.028,taper:[.8,.95,1.15,1.45],caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features03(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 charger71(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: a plated loop on either side of a painted rib, a mesh of fine bars in each with the lamps behind doors ----
   blob(prow,[[.050,.470,.668],[.820,.470,.668],[.880,.486,.652]],coal,satin,.003,{n,across:5,r0:.040,r1:.060});
   if(hi)for(let j=1;j<(hero?12:close?8:5);j++){const y=mix(.470,.668,j/(hero?12:close?8:5));line(prow,[[.075,y],[.300,y],[.560,y],[.850,y]],close?.0030:.005,[.34,.35,.37],METAL,.010);}
   if(hi)line(prow,[[.480,.482],[.480,.656]],.0060,...chrome,.012);
   if(close)blob(prow,[[.560,.556,.584],[.700,.556,.584]],...chrome,.014,{n:6,across:2,r0:.010,r1:.010});
   {const P=[[.052,.560],[.052,.640],[.066,.672],[.110,.684],[.460,.686],[.800,.680],[.876,.652],[.906,.590],[.896,.510],[.850,.468],[.760,.452],[.460,.446],[.110,.450],[.066,.464],[.052,.496],[.052,.560]];loop(prow,(hi?dense(P,close?.09:.2):P.filter((_,i)=>i%2===0||i===15)).map(([x,y])=>[x,y,mix(.024,.036,smooth((.60-y)/.13))]),.044,true);}
   if(hi)blob(prow,[[.480,.352,.390],[.496,.348,.394],[.650,.350,.394],[.666,.356,.388]],amber,LENS,.008,{n:8,across:2,r0:.008,r1:.008,rim:[.005,...chrome,.010]});
   if(hi)blob(prow,[[-.02,.326,.380],[.340,.326,.380],[.370,.334,.372]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.010});
   // ---- tail: three lamps a side in a dark panel under the turned-up edge, a plated bumper beneath ----
   blob(stern,[[-.02,.590,.760],[.760,.590,.760],[.830,.604,.748]],ink,satin,.003,{n,across:4,r0:0,r1:.040,rim:!hi?null:[.008,...chrome,.012]});
   for(const [a,b] of [[.150,.340],[.370,.560],[.590,.780]])blob(stern,[[a,.634,.716],[a+.018,.626,.724],[b-.018,.626,.724],[b,.634,.716]],ruby,LIGHT,.012,{n:close?8:4,across:close?4:2,r0:.012,r1:.012,rim:!hi?null:[.008,...chrome,.018]});
   blob(stern,[[-.02,.452,.556],[.780,.452,.556],[.872,.466,.548]],...chrome,.040,{n,across:hi?5:3,r0:0,r1:.030});
   if(hi)line(stern,[[0,.504],[.440,.504],[.840,.506]],.0040,deep,satin,.043);
   // ---- the bright edge of the side glass, whose last corner leans forward ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,B=.898;
    line(P,[[1.985,B-.012],[2.100,1.005],[2.250,T(2.250)-.018],[2.390,T(2.390)],...range(close?8:3,t=>{const d=mix(2.48,3.200,t);return [d,T(d)];}),[3.335,T(3.335)-.010],[3.330,T(3.33)-.050],[3.200,1.010],[3.110,B+.012],[3.050,B-.004],[2.500,B-.010],[1.985,B-.012]],!hi?.022:.012,...chrome,.007);
    // (the painted post behind that corner)
    grid(g,range(close?6:3,t=>{const y=mix(B-.034,T(3.335)-.006,t),a=mix(3.105,3.332,smooth(unit(t*1.02))*.35+t*.65);return range(3,u=>{const d=mix(a,3.500,u);return P(d,Math.min(y,T(d)+.012),.0035);});}),paint,PAINT);
    if(hi)line(P,[[3.040,B],[3.034,1.08],[3.028,T(3.028)]],.0080,...chrome,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, the mouths of the dome, slots at the cowl, wipers ----
   line(bonnet,[...(hi?[[.110,0],[.110,.600]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.130,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.700],[LID+.004,0]],.0068,deep,seal,.004);
   if(hi)for(let j=0;j<6;j++)line(bonnet,[[.700+j*.075,.030],[.700+j*.075,.200]],.0170,deep,satin,.003);
   if(close)for(let j=0;j<6;j++)line(bonnet,[[.722+j*.075,.024],[.722+j*.075,.206]],.0060,ink,satin,.012);
   if(hi)for(const [d,x] of [[.300,.560],[.300,-.560]])if(x>0)drum([x,bonnet(d,x)[1]+.004,d],'y',[[.018,-.004],[.018,.004],[.008,.008],[.0005,.009]],...chrome,close?14:7);
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.690,x],[1.740,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.925,1.740],[.32,.955,1.820],[.06,.990,1.900]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[4.400,0],[4.400,.660],[4.440,.710],[5.040,.690]],.14),.0044,shut,seal,.004);
   // ---- flank: door, the flush handle in its cup, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.860,.700,.752],[2.874,.692,.760],[2.990,.692,.760],[3.004,.700,.752]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});if(close)blob(side,[[2.882,.710,.734],[2.982,.710,.734]],deep,satin,.010,{n:5,across:2,r0:.006,r1:.006});
   for(const [a,b,c] of [[.330,.450,amber],[4.760,4.880,ruby]])if(hi)blob(side,[[a,.590,.622],[a+.010,.586,.626],[b-.010,.586,.626],[b,.590,.622]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   if(hi)for(const c of [1.850,1.950])line(side,[[c+.010,.420],[c,.550],[c-.008,.682]],.0100,deep,satin,.002);
   if(hi)line(side,[[1.470,.258],[2.4,.256],[3.460,.258]],.0100,...chrome,.004);
   if(hi){rod([[.810,.880,1.960],[.890,.890,1.945],[.960,.920,1.930]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.915+v),x:.975,w:.116*k,top:.937+.044*k,bot:.937-.044*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.300,4.980],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.240,2.560,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0030],[R-.018,.0030],[R-.020,.0010]],[.05,.05,.055],enamel);}
  if(hero)tag(ctx,.400,stern(0,.400,.018)[2],1,'SWOOP 71',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers03(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 charger71:coupeBay(kit,api,{LID,EDGE,half:.660,high:.880,lip:9,D:.120,Y:-.045,start:.116,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES03,wheels:WHEELS03,features:features03,openers:openers03};
