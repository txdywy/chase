// The bronze coupe of 1978 with dark panels in its roof, one of the 2008 Red Line Club releases: a beak over two slatted openings and four
// square lamps, a scoop that stands through the lid, deflectors ahead of the wheels, a slatted band of lamps across the tail. In the form
// of road09o.js. From photographs of the casting, the drawings on its card and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.610,.670,unit(d/1.55)),LID=1.650,L0=4.960;
const SEAM=[[1.800,.850],[1.750,.810],[1.740,.560],[1.760,.270],[1.790,.242],[3.060,.242],[3.100,.280],[3.170,.560],[3.180,.860]];

export const SHAPES08F={
 hotbird:square({
  thin:true,front:1.000,length:L0,fairing:.12,crisp:.012,clearance:.034,ownDoors:true,eye:.10,
  shoulder:[.110,.080],sill:.225,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.34);return [.110-.050*e-.040*b,.080-.036*e-.030*b];},
  arches:[[.400,.012,0,1],[.420,.012,0,1]],
  body:[[0,.640,.646,.770],[.06,.684,.690,.834],[.25,.742,.752,.886],[.60,.804,.812,.914],[1.10,.852,.850,.930],[1.67,.880,.862,.930],[2.27,.886,.864,.922],[2.87,.888,.872,.922],[3.27,.900,.894,.936],[3.67,.916,.912,.944],[4.07,.916,.908,.934],[4.47,.896,.886,.910],[4.80,.870,.860,.882],[L0,.850,.840,.862]],
  nose:[[.250,.230],[.330,.140],[.420,.070],[.500,.022],[.570,0],[.620,.006],[.680,.040]],
  tail:[[.290,.220],[.400,.120],[.520,.054],[.640,.014],[.740,0],[.860,.012]],
  sweep:[.110,.060],
  roof:[[1.730,.956],[1.900,1.052],[2.060,1.136],[2.210,1.196],[2.360,1.234],[2.560,1.250],[2.800,1.250],[3.020,1.236],[3.200,1.208],[3.420,1.150],[3.640,1.076],[3.840,1.004],[3.990,.948]],pull:.080,
  cabin:{a:1.690,b:2.230,c:3.300,d:4.060,base:.770,roof:.590,door:3.080,quarter:3.180,drop:.200,crown:.036,round:.110,blend:.24,margin:[.930,.800],trim:.010,header:.070,pillarless:true,frit:.950},
  columns:10,seat:2.58,trimming:['#1b1a19','#100f0e'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a crease on each side of the middle that runs into the beak; the wings stand a little proud of the lid
   const lie=1-smooth((d-LID)/.10),nose=smooth(d/.40);
   return yc+(yh-yc)*f*f+lie*(.024*(1-smooth((x-mix(.060,.250,unit(d/1.3)))/.130))*nose+nose*.014*bump(x-.790,.080));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // full flanks that roll under, a bow over each wheel, the edge of each opening turned out
   let o=0;axles.forEach(([a,r],i)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,(i?.030:.020)*smooth((.100-q)/.080)*smooth((top-.010-y)/.10));});
   return w-.010-.030*unit((y-.640)/.22)**1.8-.040*smooth((.52-y)/.28)-.010*bump(d-2.5,.7)*bump(y-.600,.12)+o;
  },
  hem:(d,open)=>Math.max(open,d<.42?mix(.290,.236,smooth(d/.42)):d>4.35?mix(.236,.330,smooth((d-4.35)/.50)):.230),floor:d=>d<.4?.280:d>4.5?.330:.230,
 },{nose:[.700,.712,.850],tail:[.850,.848,.890],sweep:[.080,.050],beak:[.018,.20]}),
};
export const WHEELS08F={
 // five bright wedges, broad at the lip, over a dark well
 hotbird:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features08f(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 hotbird(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  const amber=[.98,.36,.02],P=[paint,PAINT];
  twin(()=>{
   // ---- nose: a beak, on each side of it a deep slot with a pair of square lamps in it, a low slatted opening, an air dam ----
   blob(prow,[[.105,.560,.618],[.130,.536,.640],[.780,.520,.646],[.806,.534,.630]],ink,satin,.002,{n,across:4,r0:.018,r1:.012,rim:!hi?null:[.011,...P,.022]});
   if(hi)for(let j=0;j<(close?5:3);j++){const y=mix(.556,.622,j/(close?4:2));line(prow,[[.128,y],[.220,y],[.316,y]],.0036,[.30,.305,.32],METAL,.010);}
   for(const x of [.440,.660]){blob(prow,[[x-.100,.530,.638],[x-.092,.526,.642],[x+.092,.526,.642],[x+.100,.530,.638]],...chrome,.010,{n:close?8:4,across:3,r0:.006,r1:.006});blob(prow,[[x-.086,.540,.628],[x-.080,.536,.632],[x+.080,.536,.632],[x+.086,.540,.628]],clear,LENS,.018,{n:close?8:4,across:4,r0:.006,r1:.006});
    if(close){for(const u of [-.040,0,.040])line(prow,[[x+u,.542],[x+u,.626]],.0022,[.62,.64,.66],METAL,.022);line(prow,[[x-.078,.584],[x+.078,.584]],.0022,[.62,.64,.66],METAL,.022);}}
   blob(prow,[[.120,.376,.452],[.136,.364,.462],[.560,.360,.458],[.584,.370,.446]],deep,grille,.003,{n:close?12:5,across:3,r0:.012,r1:.012,rim:!hi?null:[.008,...P,.014]});
   if(hi)for(let j=0;j<(close?3:2);j++){const y=mix(.384,.440,j/(close?2:1));line(prow,[[.132,y],[.350,y],[.570,y]],.0034,[.30,.305,.32],METAL,.010);}
   if(hi)blob(prow,[[.640,.384,.440],[.652,.378,.446],[.770,.384,.446],[.780,.390,.440]],amber,LENS,.006,{n:6,across:3,r0:.008,r1:.008,rim:[.005,...chrome,.010]});
   if(hi)line(prow,[[0,.496],[.300,.494],[.600,.490],[.840,.486]],.0044,shut,seal,.004);
   // ---- tail: a dark band with slats of red from side to side, a painted bumper, the plate below ----
   blob(stern,[[-.02,.600,.728],[.760,.600,.728],[.800,.612,.716]],ink,satin,.003,{n,across:4,r0:0,r1:.012,rim:!hi?null:[.010,...P,.014]});
   blob(stern,[[.180,.612,.716],[.190,.608,.720],[.750,.608,.720],[.776,.618,.710]],ruby,LIGHT,.008,{n:close?12:5,across:3,r0:.006,r1:.010});
   if(hi)for(let j=0;j<(close?4:2);j++){const y=mix(.630,.700,j/(close?3:1));line(stern,[[.184,y],[.480,y],[.774,y]],.0050,ink,satin,.014);}
   if(hi)for(const x of [.330,.560])line(stern,[[x,.610],[x,.718]],.0050,ink,satin,.014);
   if(hi)line(stern,[[0,.560],[.400,.560],[.840,.556]],.0050,shut,seal,.004);
   if(hi)blob(stern,[[-.160,.420,.530],[-.150,.416,.534],[.150,.416,.534],[.160,.420,.530]],ink,satin,.003,{n:close?8:4,across:3,r0:.004,r1:.004});
   // ---- the lip: across the boot, drawn down round each corner of the tail; the middle piece parted from the ends ----
   {const us=hero?range(20,t=>t):close?range(12,t=>t):hi?range(6,t=>t):range(3,t=>t),X=u=>.892*Math.sin(u*Math.PI/2)**.9,h=u=>.112*(1-smooth((u-.84)/.16)*.70),D=u=>4.800-.10*u**6,b=u=>bonnet(4.78,Math.min(.80,X(u)))[1]-.020-.040*smooth((u-.8)/.2);
    const at=(u,k)=>{const y=b(u)+[0,.40,.90,1,.96,.4,-.05][k]*h(u),l=[0,.050,.112,.132,.140,.112,.094][k];return [X(u),y,dz(D(u)+l)];};
    grid(g,range(6,k=>us.map(u=>at(u,Math.round(k*6)))),...P,true);grid(g,range(1,q=>range(6,k=>{const p=at(1,Math.round(k*6));return [p[0]-.012*q,p[1],p[2]];})),...P,true);
    if(close)g.tube([0,1,2,3,4,5].map(k=>{const p=at(.52,k);return [p[0],p[1]+.001,p[2]];}),.0030,.0030,{sides:4,c:shut,m:satin});}
   // ---- the side glass: one bright line round the door's pane, its lower corner cut away ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.026,B=d=>.904,m=close?9:3;
    line(P,[[1.960,B(1)],[2.060,.974],[2.170,1.052],[2.280,T(2.28)-.016],[2.380,T(2.38)],...range(m,t=>{const d=mix(2.46,2.980,t);return [d,T(d)];}),[3.060,T(3.06)-.010],[3.092,1.140],[3.096,1.030],[3.060,.950],[2.990,B(1)+.004],[2.900,B(1)],[2.500,B(1)],[1.960,B(1)]],!hi?.016:.0095,...chrome,.008);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)g.tube([...range(7,t=>{const p=screen(2,mix(.04,.94,t),.950);return [p[0]+.002,p[1]+.005,p[2]+.004];}),...range(6,t=>{const p=screen(2,.96,mix(.93,0,t));return [p[0],p[1]+.006,p[2]+.004];})],.0080,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers; the boot's lid ----
   line(bonnet,[...(hi?[[.100,0],[.110,.300],[.150,.560]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.170,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.650],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)for(let j=0;j<(close?11:7);j++){const x=.030+j*(close?.0560:.088);line(bonnet,[[1.670,x],[1.700,x]],.0080,deep,seal,.003);}
   if(hi)line(bonnet,dense([[4.120,0],[4.120,.590],[4.150,.624],[4.780,.610]],.14),.0050,shut,seal,.003);
   if(close)rod([[.26,.934,1.750],[.32,.970,1.840],[.06,1.006,1.910]],.0050,ink,satin,5);
   // ---- flank: the long door, handle, lamps at the ends ----
   if(hi)line(side,dense(SEAM,close?.14:.20),.0050,shut,seal,.004);
   blob(side,[[2.900,.730,.754],[2.914,.726,.758],[3.030,.726,.758],[3.044,.730,.754]],...chrome,.012,{n:8,across:3,r0:.010,r1:.010});if(close)disc((x,y,l)=>side(x,y,l),2.980,.690,.004,[[.014,.010,.004,...chrome],[.010,.0005,.006,...chrome]]);
   for(const [a,c,m] of [[.300,amber,LENS],[4.560,ruby,LIGHT]])blob(side,[[a,.530,.572],[a+.010,.524,.578],[a+.110,.524,.578],[a+.120,.530,.572]],c,m,.008,{n:6,across:3,r0:.008,r1:.008});
   if(hi){rod([[.800,.866,1.970],[.880,.878,1.955],[.930,.906,1.940]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.925+v),x:.940,w:.120*k,top:.932+.042*k,bot:.932-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.480,.570])drum([x,.270,4.760],'z',[[.0005,-.40],[.032,-.40],[.032,.12],[.027,.124],[.024,.08],[.0005,.07]],...chrome,close?16:8);
   // ---- deflectors ahead of the wheels, a slatted vent behind the front one ----
   for(const [a,b] of [[.430,.560],[3.170,3.310]])if(hi)blob(side,[[a,.250,.330],[a+.05,.236,.384],[b-.02,.234,.430],[b,.240,.424]],...P,.022,{n:close?8:4,across:close?5:3,r0:.016,r1:.010});
   if(hi)blob(side,[[1.490,.560,.700],[1.506,.550,.708],[1.600,.580,.706],[1.690,.660,.700]],ink,satin,.004,{n:close?10:5,across:3,r0:.008,r1:.004,rim:[.006,...P,.010]});
   if(close)for(let j=0;j<3;j++)line(side,[[1.500,.584+j*.036],[1.580+j*.034,.610+j*.030]],.0050,...P,.012);
  });
  if(!far){box(0,.244,2.470,1.36,.030,1.85,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  // ---- the scoop that stands through the lid: low in front, open at the back, its rim a little proud ----
  if(!far){const f=(rows,c,m,e,seg)=>g.loft(rows.map(([d,w,h,y])=>({x:0,z:dz(d),w,bot:.80,top:y,e})),{seg:hero?seg:close?20:12,sub:1,c,m}),y=d=>bonnet(d,0)[1];
   f([[1.040,.17,0,y(1.04)+.006],[1.060,.25,0,y(1.06)+.030],[1.110,.31,0,y(1.11)+.062],[1.200,.35,0,y(1.20)+.082],[1.400,.38,0,y(1.40)+.090],[1.540,.39,0,y(1.54)+.088],[1.552,.38,0,y(1.55)+.080]],...P,4.5,30);
   if(hi){grid(g,[.006,.066].map(h=>[-.150,0,.150].map(x=>[x,y(1.55)+h,dz(1.5535)])),deep,satin,true);line(bonnet,dense([[1.020,0],[1.020,.080],[1.060,.150],[1.180,.196],[1.560,.216],[1.572,.200],[1.572,0]],.07),.0055,deep,seal,.003);line((d,x,l)=>bonnet(d,-x,l).map((v,i)=>i?v:-Math.abs(v)),dense([[1.020,0],[1.020,.080],[1.060,.150],[1.180,.196],[1.560,.216],[1.572,.200],[1.572,0]],.07),.0055,deep,seal,.003);}}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.034,.0010],[R-.036,.0060],[R-.054,.0060],[R-.056,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.475,stern(0,.475,.018)[2],1,'BIRD 78',[.012,.012,.013],[.86,.86,.84],.250,.074);
 },
 };
}

export function openers08f(kit,api){
 return {
 // The lid turns up at the cowl, over a painted bay.
 hotbird:coupeBay(kit,api,{LID,EDGE,half:.600,high:.870,lip:9,D:.140,Y:-.066,start:.106,shelf:-.100,floor:.270,also:(x,y,d,{bonnet})=>Math.abs(x)<.225&&d>1.01&&d<1.58&&y>bonnet(d,Math.abs(x))[1]-.0035||Math.abs(x)<.2&&d>1.03&&d<1.56&&y>.795}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES08F,wheels:WHEELS08F,features:features08f,openers:openers08f};
