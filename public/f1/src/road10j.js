// The 1957 estate without middle posts, the members' choice of the 2010 Red Line Club: a long roof with ribs behind, a glass
// house that wraps at both ends, a waist that dips to an arrow and rises over the hip, two colours parted by a sweeping line.
// In the form of road11d.js, from photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.035,.08,.14,.23,.34,.46,.59,.73,.87,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.640,.710,unit(d/1.4)),LID=1.440,L0=5.240,A0=.850,Z0=A0+3.099;
// The line between the colours, the arrow over it, the doors: [distance from the nose, height].
export const SPEAR=[[.060,.780],[.600,.752],[1.200,.722],[1.800,.690],[2.400,.638],[2.900,.588],[3.250,.556],[3.450,.546],[3.540,.566],[3.640,.640],[3.760,.706],[3.920,.738],[4.100,.746],[4.500,.738],[5.120,.722]];
const ARROW=[[1.440,.858],[2.000,.852],[2.500,.830],[2.950,.786],[3.320,.728],[3.140,.800],[2.960,.866]];
const SEAM=[[1.560,.930],[1.545,.880],[1.545,.250],[1.565,.220],[2.560,.220],[2.580,.250],[2.590,.930]],REAR=[[2.590,.250],[2.610,.220],[3.360,.220],[3.460,.330],[3.560,.520],[3.560,.980]];

export const SHAPES10J={
 buick57:{
  thin:true,front:A0,length:L0,fairing:.12,crisp:.012,clearance:.034,ownDoors:true,eye:.06,
  shoulder:[.100,.080],sill:.170,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.34);return [.100-.050*e-.050*b,.080-.045*e-.040*b];},
  arches:[[.366,.010,0,1],[.366,.010,0,1]],
  body:[[0,.800,.846,.880],[.05,.826,.866,.900],[.20,.862,.892,.932],[.50,.900,.918,.972],[1.00,.934,.936,1.000],[1.45,.948,.948,1.012],[2.10,.954,.944,.990],[2.50,.954,.924,.970],[2.80,.954,.918,.966],[3.10,.956,.950,.985],[3.45,.960,.986,1.004],[3.90,.960,.996,1.008],[4.40,.952,.994,1.004],[4.80,.940,.992,.996],[5.05,.924,.990,.986],[L0,.900,.984,.966]],
  nose:[[.270,.110],[.320,.066],[.400,.030],[.500,.010],[.620,0],[.740,.004],[.850,.024]],
  tail:[[.250,.150],[.330,.080],[.420,.030],[.520,.004],[.640,0],[.800,.036],[.980,.090]],
  sweep:[.110,.040],
  roof:[[1.500,1.010],[1.650,1.110],[1.800,1.222],[1.930,1.318],[2.060,1.382],[2.250,1.420],[2.500,1.442],[2.800,1.454],[3.200,1.458],[3.600,1.452],[4.000,1.440],[4.300,1.426],[4.480,1.408],[4.600,1.366],[4.720,1.244],[4.850,1.080],[4.940,.950]],pull:.070,
  cabin:{a:1.450,b:2.000,c:4.540,d:4.940,base:.800,roof:.640,door:2.810,quarter:4.600,drop:.030,crown:.034,round:.110,blend:.20,margin:[.930,.880],trim:.012,header:.060,pillarless:true,frit:.780,pull:[.10,.070,-.008,-.012]},
  columns:10,seat:2.40,trimming:['#c6ccd0','#8a9298'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a broad raised middle between two wings, a rib on the crest of each wing
   const lie=1-smooth((d-1.45)/.12);
   return yc+(yh-yc)*f*f+lie*(.012*(1-smooth((x-.300)/.120))*smooth((d-.10)/.2))+.012*bump(x-.800,.060)*smooth((d-.05)/.2)*(1-smooth((d-1.5)/.5));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a full upper flank, hollow above the line between the colours, upright below; the openings cut plain
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.060-q)/.050)*smooth((top-.010-y)/.10));});
   return w-.010-.024*unit((y-(top-.120))/.13)**1.7-.010*bump(y-.800,.060)*smooth((d-.6)/.5)-.034*smooth((.44-y)/.24)+o;
  },
  hem:(d,open)=>Math.max(open,d<.46?mix(.300,.190,smooth(d/.44)):d>4.40?mix(.190,.280,smooth((d-4.40)/.60)):.180),floor:d=>d<.46?.290:d>4.5?.270:.185,
 },
};
export const WHEELS10J={
 // a plated wire basket under a small dark cap
 buick57:{polished:true,count:8,width:.0150,lip:.040,twist:.06,dish:.018,taper:[1.0,1.0,1.0,1.0],caliper:'#1c1d20',cap:'#2a2c30',capRadius:.034},
};

export function features10j(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022],pale=[[.56,.60,.63],C(.26,.55,.60)];
 return {
 buick57(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?20:hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.016;
  twin(()=>{
   // ---- nose: a wide low grille of fine upright teeth, a lamp under a brow at each corner, a heavy bumper with a bomb each side ----
   blob(prow,[[-.02,.500,.690],[.560,.500,.690],[.640,.512,.676],[.690,.535,.655]],deep,satin,.003,{n,across:4,r0:0,r1:.030,rim:!hi?null:[.013,...chrome,.022]});
   if(hi)for(let j=0;j<(hero?22:close?18:11);j++){const x=mix(.012,.655,j/(hero?21:close?17:10)),e=.020*smooth((x-.52)/.14);line(prow,[[x,.508+e],[x,.594],[x,.682-e]],hero?.0050:close?.0070:.011,...chrome,.016);}
   disc(prow,.780,.742,.008,!hi?[[.080,.0005,.010,clear,LENS]]:close?[[.106,.092,.004,...chrome],[.092,.076,.020,...chrome],[.076,.040,.010,clear,LENS],[.040,.0005,.018,clear,LENS]]:[[.102,.080,.014,...chrome],[.080,.0005,.014,clear,LENS]]);
   if(hi)blob(prow,[[.730,.570,.614],[.742,.564,.620],[.830,.564,.620],[.846,.572,.612]],[.98,.62,.20],LENS,.010,{n:close?8:4,across:3,r0:.010,r1:.010,rim:[.006,...chrome,.014]});
   {const Q=[[0,.392,.070],[.200,.392,.070],[.440,.392,.070],[.620,.394,.068],[.780,.400,.062],[.890,.408,.052],[.985,.416,.036]];loop(prow,hi?dense(Q,close?.10:.2).map(([x,y],i,a)=>[x,y,mix(.070,.036,smooth((i/(a.length-1)-.62)/.38))]):Q.filter((_,i)=>i%2===0),.040,false);}
   if(!far){const p=prow(.560,.424,.016);g.loft([[-.16,.55],[-.10,.92],[-.02,1],[.05,.80],[.085,.44],[.098,.10]].reverse().map(([v,k])=>({x:p[0],z:p[2]-v,w:.150*k,top:p[1]+.075*k,bot:p[1]-.075*k,e:2.05})),{seg:close?20:9,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)blob(prow,[[-.02,.372,.412],[.330,.372,.412],[.350,.378,.406]],deep,grille,.068,{n:close?8:4,across:2,r0:0,r1:.010});
   // ---- tail: a plated blade leans back down each corner with a lamp in it, the bumper swells to a pod under it ----
   blob(stern,[[.735,.460,.965],[.750,.452,.975],[.860,.452,.972],[.905,.470,.955]],...chrome,.018,{n:close?8:4,across:close?8:4,r0:.014,r1:.018});
   for(const [a,b] of [[.650,.800],[.814,.905]])blob(stern,[[.758,a,b],[.768,a-.004,b+.004],[.858,a-.004,b+.004],[.870,a,b]],ruby,LIGHT,.026,{n:close?6:3,across:close?5:3,r0:.010,r1:.010,rim:!hi?null:[.006,...chrome,.030]});
   if(hi)disc(stern,.812,.560,.026,[[.044,.030,.010,...chrome],[.030,.0005,.006,clear,LENS]]);
   {const Q=[[0,.390,.056],[.300,.390,.056],[.560,.390,.060],[.720,.392,.072],[.880,.394,.074],[.970,.398,.066],[1.035,.404,.046]];loop(stern,hi?dense(Q,close?.10:.2).map(([x,y],i,a)=>{const t=i/(a.length-1);return [x,y,.056+.020*smooth((t-.45)/.2)-.030*smooth((t-.85)/.15)];}):Q.filter((_,i)=>i%2===0),.036,true);}
   if(hi)blob(stern,[[.560,.374,.412],[.572,.368,.418],[.690,.368,.418],[.704,.374,.412]],deep,grille,.064,{n:close?6:3,across:2,r0:.010,r1:.010});
   if(hi)line(stern,dense([[.715,.960],[.700,.560],[.680,.500],[0,.500]],.1),.0050,shut,seal,.004);
   if(hi)line(stern,dense([[0,.720],[.690,.720]],.12),.0100,...chrome,.006);
   if(hi)blob(stern,[[-.170,.545,.655],[-.160,.541,.659],[.160,.541,.659],[.170,.545,.655]],...chrome,.003,{n:close?8:4,across:3,r0:.004,r1:.004});
   // ---- the side glass: the wrapped screen's post leans forward, a slim upright behind it, an arch that falls to the hip; then the load bay's pane ----
   {const B=d=>1.000+.010*smooth((d-3.2)/.5)-.026*bump(d-2.75,.42),w=!hi?.019:.0125,m=close?8:3;
    const arch=[...range(m,t=>{const d=mix(2.06,2.900,t);return [d,T(d)];}),[3.060,T(3.06)-.022],[3.200,1.350],[3.330,1.266],[3.440,1.162],[3.520,1.050],[3.545,B(3.54)]];
    line(P,[...arch,[3.300,B(3.3)],[2.900,B(2.9)],[2.600,B(2.6)],[2.250,B(2.25)],[1.700,B(1.7)+.004]],w,...pale,.007);
    // the slanted pillar behind the arch
    {const fore=t=>{const y=mix(B(3.5),T(3.3)-.012,t);return [mix(3.560,3.250,smooth(t)*.35+t*.65),y];};
     grid(g,range(hi?7:3,t=>{const [d,y]=fore(t);return range(hi?4:2,u=>P(d+mix(.0,.125,u),y,.005));}),paint,PAINT,true);
     const b=o=>range(hi?6:3,t=>{const [d,y]=fore(t);return [d+o,y];});
     line(P,[...b(.130),...range(m,t=>{const d=mix(3.44,4.420,t);return [d,T(d)];}),[4.500,T(4.5)-.030],[4.560,1.230],[4.640,1.100],[4.680,1.040],[4.640,B(4.6)],[4.200,B(4.2)],[3.690,B(3.6)]],w,...pale,.007);}
    // the two posts ahead of the driver
    line(P,[[2.180,B(2.2)],[2.180,1.2],[2.176,T(2.18)]],hi?.0110:.015,...pale,.007);
    if(hi)line(P,[[2.060,B(2.05)],[1.990,1.140],[1.930,1.260],[1.925,1.300]],.0135,...pale,.008);}
   // ---- the line between the colours in bright metal, the arrow over it ----
   if(!far){const thin=l=>close?dense(l,.2):l.filter((_,i)=>i%2===0||i===l.length-1);line(side,thin(SPEAR),hi?.0125:.016,...chrome,.008);
    if(hi)line(side,thin(ARROW),.0105,...chrome,.007);
    if(hi)line(side,[[3.10,.905],[3.36,.944],[3.70,.956],[4.5,.952],[5.10,.946]],.0085,...chrome,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0090,.0080,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers; ribs on the roof over the load bay ----
   line(bonnet,[...(hi?[[.090,0],[.090,.560]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.110,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.680],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)for(let j=0;j<(close?11:7);j++){const x=.030+j*(close?.0620:.096);line(bonnet,[[1.462,x],[1.488,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,1.020,1.500],[.32,1.050,1.590],[.06,1.085,1.660]],.0050,ink,satin,5);
   if(hi)for(let j=0;j<4;j++){const x=.060+j*.128,yr=d=>{const R=S.roof;let i=1;while(i<R.length-1&&R[i][0]<d)i++;return mix(R[i-1][1],R[i][1],unit((d-R[i-1][0])/(R[i][0]-R[i-1][0])));};
    rod(range(close?8:4,t=>{const d=mix(3.42,4.470,t);return [x,yr(d)-.034*(x/.6)**2-.001+(t===0||t===1?-.010:.002),d];}),.0100,paint,PAINT,close?6:4);}
   // ---- flank: two doors a side, push-button handles, four ports on the wing, the sill ----
   if(hi){line(side,dense(SEAM,close?.24:.24),.0048,shut,seal,.004);line(side,dense(REAR,close?.24:.24),.0048,shut,seal,.004);}
   for(const [d,y] of [[2.360,.880],[3.300,.866]])blob(side,[[d,y-.014,y+.014],[d+.014,y-.018,y+.018],[d+.150,y-.016,y+.016],[d+.164,y-.010,y+.010]],...chrome,.014,{n:close?8:4,across:3,r0:.010,r1:.010});
   for(let j=0;j<4;j++){const d=.700+j*.165;blob(side,[[d,.814,.834],[d+.012,.808,.840],[d+.098,.808,.840],[d+.112,.814,.834]],...chrome,.010,{n:close?8:3,across:3,r0:.014,r1:.014});if(close)blob(side,[[d+.024,.818,.830],[d+.088,.818,.830]],deep,satin,.016,{n:5,across:2,r0:.005,r1:.005});}
   if(hi)line(side,[[1.260,.206],[2.4,.204],[3.520,.206]],.0110,...chrome,.004);
   if(hi){rod([[.840,.985,1.740],[.920,.995,1.725],[.985,1.020,1.710]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.700+v),x:.995,w:.106*k,top:1.036+.044*k,bot:1.036-.044*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
  });
  if(!far){
   if(hi){line(bonnet,[[.170,0],[.300,0],[.470,0]],.016,...chrome,.016);}
   box(0,.196,2.400,1.50,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.74,r,d],[.74,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
   // whitewalls, wide ones
   for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,hi?[[R-.036,.0010],[R-.040,.0070],[R-.112,.0070],[R-.116,.0010]]:[[R-.038,.0060],[R-.114,.0060]],[.80,.80,.77],enamel);}}
  if(hero)tag(ctx,.600,stern(0,.600,.010)[2],1,'VOTE 57',[.012,.012,.013],[.86,.86,.84],.260,.080);
 },
 };
}

export function openers10j(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 buick57:coupeBay(kit,api,{LID,EDGE,half:.640,high:.915,lip:9,D:-.020,Y:-.030,start:.116,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10J,wheels:WHEELS10J,features:features10j,openers:openers10j};
