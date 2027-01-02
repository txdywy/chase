// The fastback of 1970 from the convention set of 2008, in the form of road08i.js: a long roof that runs to the tail under black slats, a
// mouth the width of the nose with four round lamps in it, a dark band that rises from the bumper and fades out along the door. From
// photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
import {square} from './muscle-lines.js?v=1';
import {any,bare,glazed,grooves,inside,mirrors,pipes,redrawn,rims,several,tinted,wall} from './roadhouse.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.660,.740,unit(d/1.6)),LID=1.700,L0=5.130;
const SEAM=[[1.750,.860],[1.700,.800],[1.670,.230],[1.692,.200],[2.920,.200],[2.950,.230],[2.962,.560],[2.956,.880]];

export const SHAPES08J={
 torino70:square({
  thin:true,front:.920,length:L0,fairing:.12,crisp:.012,clearance:.036,ownDoors:true,eye:.08,
  shoulder:[.120,.080],sill:.190,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.40);return [.120-.070*e-.060*b,.080-.044*e-.040*b];},
  arches:[[.376,-.020,0,1],[.376,-.052,0,1]],
  body:[[0,.712,.706,.850],[.05,.740,.734,.884],[.20,.772,.764,.922],[.50,.806,.792,.946],[1.00,.842,.816,.954],[1.60,.872,.838,.950],[2.10,.878,.848,.944],[2.70,.880,.860,.946],[3.10,.886,.884,.956],[3.50,.898,.916,.966],[3.90,.904,.922,.966],[4.30,.898,.904,.954],[4.70,.878,.874,.934],[4.95,.858,.852,.914],[L0,.836,.830,.892]],
  nose:[[.260,.110],[.330,.070],[.420,.036],[.520,.022],[.620,.012],[.700,0],[.740,.010]],
  tail:[[.300,.190],[.380,.130],[.460,.092],[.560,.062],[.680,.030],[.780,.006],[.830,0]],
  sweep:[.110,.070],
  roof:[[1.780,.960],[1.960,1.052],[2.140,1.148],[2.290,1.222],[2.440,1.262],[2.660,1.284],[2.920,1.288],[3.200,1.278],[3.500,1.246],[3.820,1.184],[4.140,1.100],[4.420,1.012],[4.620,.946],[4.740,.908]],pull:.080,
  cabin:{a:1.720,b:2.290,c:3.620,d:4.780,base:.780,roof:.570,door:2.950,quarter:3.480,drop:.420,crown:.028,round:.120,blend:.26,margin:[.920,.760],trim:.010,header:.080,frit:.905},
  seat:2.60,trimming:['#1b1b1e','#101012'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a broad flat rise along the middle that ends in a low blind mouth ahead of the glass
   const w=mix(.250,.330,unit(d/1.4)),on=smooth((d-.05)/.4)*(1-smooth((d-LID+.10)/.10));
   return yc+(yh-yc)*f*f+on*(.014*(1-smooth((Math.abs(x)-w)/.070))+.020*smooth((d-1.000)/.030)*(1-smooth((d-1.030)/.520))*(1-smooth((Math.abs(x)-.190)/.050)));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // tucked under below a soft crease that dips along the door, thin lips on the openings, a full hip
   const c=.610-.020*bump(d-2.4,.9);let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.070-q)/.060)*smooth((top-.010-y)/.10));});
   return w-.010-.060*smooth((.44-y)/.24)-.030*unit((y-c)/.24)**1.6-.012*smooth((c-y)/.060)+.012*bump(d-3.75,.50)*bump(y-.800,.11)+o;
  },
  hem:(d,open)=>Math.max(open,d<.50?mix(.270,.200,smooth(d/.48)):d>4.40?mix(.200,.330,smooth((d-4.40)/.66)):.190),floor:d=>d<.50?.255:d>4.5?.330:.190,
 },{nose:[.762,.772,.905],tail:[.838,.846,.900],sweep:[.070,.050],edge:[.090,.070],beak:[.040,.60],face:[[0,.96,.500,.690,-.034]]}),
};
export const WHEELS08J={
 // a dark well: the polished dome and the bright ring are turned on in the features
 torino70:{count:3,width:.0110,lip:.030,twist:0,caliper:'#1c1d20',dish:.010,polished:true,hub:true,cap:'#d9dcdf'},
};

export function features08j(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 torino70(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?18:close?14:hi?10:4,A=S.front,Z=A+G.WB,P=[paint,PAINT];
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: one wide mouth with a bright edge, fine bars across it, two lamps at each end, a slim plated bumper below ----
   blob(prow,[[-.02,.486,.668],[.700,.486,.668],[.806,.500,.660],[.836,.528,.644]],deep,grille,.003,{n:close?14:8,across:close?6:3,r0:0,r1:.030,rim:!hi?null:[.011,...chrome,.020]});
   if(close)for(let j=0;j<6;j++){const y=.510+j*.0270;line(prow,[[0,y],[.20,y],[.424,y]],.0036,[.24,.245,.26],METAL,.008);}
   if(close)for(const x of [.300])line(prow,[[x,.490],[x,.664]],.0036,[.24,.245,.26],METAL,.009);
   if(hi)line(prow,[[0,.490],[0,.664]],.0090,...chrome,.016);
   for(const [x,y] of [[.520,.577],[.706,.580]]){disc(prow,x,y,.008,!hi?[[.076,.0005,.012,clear,LENS]]:close?[[.082,.071,.016,...chrome],[.071,.038,.008,clear,LENS],[.038,.0005,.018,clear,LENS]]:[[.082,.070,.012,...chrome],[.070,.0005,.012,clear,LENS]]);if(hero)for(const q of [-.026,0,.026])line(prow,[[x+q,y-.054],[x+q,y+.054]],.0020,[.62,.64,.66],METAL,.022);}
   {const L=[[0,.418,.040],[.300,.418,.040],[.600,.418,.040],[.790,.420,.038],[.880,.426,.032],[.945,.434,.026]];loop(prow,hi?dense(L,close?.07:.2).map(([x,y],i,q)=>[x,y,mix(.040,.026,smooth((i/(q.length-1)-.75)/.25))]):L.filter((_,i)=>i%2===0),.050,false);}
   if(hi)blob(prow,[[.480,.316,.352],[.494,.310,.358],[.700,.310,.358],[.714,.316,.352]],amber,LENS,.006,{n:8,across:3,r0:.012,r1:.012,rim:[.0055,...chrome,.010]});
   blob(prow,[[-.02,.300,.352],[.400,.300,.352],[.430,.308,.344]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.014});
   // ---- tail: a dark hollow panel from side to side, a long lamp at each end of it cut by thin bars, the bumper tucked under ----
   blob(stern,[[-.02,.540,.716],[.780,.540,.716],[.836,.552,.706]],coal,satin,.003,{n:close?14:6,across:3,r0:0,r1:.024,rim:!hi?null:[.008,...chrome,.012]});
   blob(stern,[[.360,.566,.690],[.374,.558,.698],[.776,.560,.698],[.810,.574,.686]],ruby,LIGHT,.010,{n:close?12:5,across:3,r0:.012,r1:.022,rim:!hi?null:[.0070,...chrome,.018]});
   if(hi)line(stern,[[.366,.628],[.590,.628],[.804,.630]],.0055,...chrome,.018);
   if(close)for(let j=0;j<4;j++)line(stern,[[0,.570+j*.040],[.340,.570+j*.040]],.0030,[.24,.245,.26],METAL,.008);
   {const L=[[0,.436,.040],[.300,.436,.040],[.600,.436,.040],[.780,.438,.038],[.870,.444,.032],[.935,.452,.026]];loop(stern,hi?dense(L,close?.07:.2).map(([x,y],i,q)=>[x,y,mix(.040,.026,smooth((i/(q.length-1)-.75)/.25))]):L.filter((_,i)=>i%2===0),.040,true);}
   // ---- a bright line round the side window, which droops at its end, the post of the door ----
   {const W=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.032,B=.902;
    line(W,[[1.900,B-.008],[2.060,1.000],[2.230,T(2.230)-.014],[2.340,T(2.340)],...range(close?9:3,t=>{const d=mix(2.44,3.200,t);return [d,T(d)];}),[3.320,T(3.32)-.010],[3.420,1.130],[3.500,1.040],[3.500,1.010],[3.400,.960],[3.200,B+.018],[2.950,B+.002],[2.500,B-.004],[1.900,B-.008]],!hi?.018:.011,...chrome,.007);
    if(hi)line(W,[[2.970,B],[2.962,1.05],[2.960,T(2.96)]],.0100,ink,satin,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // (black slats that stand off the rear window, a rail down each side of them)
   {const on=(t,u,l)=>{const p=screen(2,t,u);return [p[0],p[1]+l*.94,p[2]+l*.34];},k=close?8:hi?7:4;
    for(let j=0;j<k;j++){const a=mix(.10,.90,j/k),b=a+.80/k*.86;grid(g,[[a,.018],[a,.034],[b,.022],[b,.012]].map(([t,l])=>range(close?5:3,u=>on(t,u*.86,l))),ink,satin,false);}
    if(hi)grid(g,range(6,t=>[[.84,.004],[.84,.040],[.90,.040],[.90,.004]].map(([u,l])=>on(mix(.07,.93,t),u,l))),ink,satin,true);}
   // ---- bonnet: the lid's shut line, a mouth at the front of each raised run, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.040,0],[.050,.300],[.085,.610]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.110,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.700],[LID+.004,0]],.0064,deep,seal,.004);
   if(hi)for(const s of [0,1])line(bonnet,[[1.006+s*.012,-.170],[1.006+s*.012,0],[1.006+s*.012,.170]],.0090,deep,satin,.003);
   if(hi)for(let j=0;j<(close?9:7);j++){const x=.030+j*(close?.0760:.096);line(bonnet,[[1.728,x],[1.758,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.908,1.780],[.32,.948,1.880],[.06,.985,1.950]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[4.800,0],[4.800,.700],[4.830,.730],[5.040,.730]],.14),.0044,shut,seal,.004);
   // ---- flank: door, the handle, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.760,.758,.786],[2.774,.752,.792],[2.876,.752,.792],[2.890,.758,.786]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});
   for(const [a,b,c] of [[.170,.320,amber],[4.840,4.960,ruby]])if(hi)blob(side,[[a,.530,.562],[a+.010,.526,.566],[b-.010,.526,.566],[b,.530,.562]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   if(hi)line(side,[[1.340,.206],[2.4,.204],[3.440,.206]],.0100,...chrome,.004);
   if(hi){rod([[.800,.850,1.970],[.880,.866,1.955],[.945,.894,1.940]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.925+v),x:.955,w:.110*k,top:.910+.043*k,bot:.910-.043*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.262,4.930],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,hero?14:close?12:8);
  });
  if(!far){
   box(0,.190,2.600,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  // a whitewall near the rim; a bright ring and a polished dome over the well
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.062,.0010],[R-.064,.0060],[R-.088,.0060],[R-.090,.0010]],[.86,.85,.81],enamel,hero?30:close?20:10);
   hoop(ctx,k,[[.232,-.004],[.229,.010],[.214,.012],[.204,.002],[.190,-.016],[.168,-.012],[.140,.006],[.100,.020],[.050,.028],[.0005,.030]],...chrome,hero?30:close?20:10);}
  if(hero)tag(ctx,.352,stern(0,.352,.012)[2],1,'TOR 70',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers08j(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 torino70:coupeBay(kit,api,{LID,EDGE,half:.650,high:.864,lip:9,D:.070,Y:-.070,start:.090,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const donor={shapes:SHAPES08J,wheels:WHEELS08J,features:features08j,openers:openers08j};
// The finale car of 2008 after its photographs: low over big plated wheels with a white line far out on the tyre, grey glass, no mirrors or pipes.
export const pack=redrawn(donor,'torino70',{
 shape:{columns:12,sill:.150,arches:[[.392,-.030,0,1],[.392,-.070,0,1]],hem:(d,open)=>Math.max(open,d<.50?mix(.250,.158,smooth(d/.48)):d>4.40?mix(.158,.310,smooth((d-4.40)/.66)):.150),floor:d=>d<.50?.240:d>4.5?.310:.150},
 wheel:bare,drop:any(mirrors(1.80,2.05),pipes(4.4),tinted([.86,.85,.81]),inside([.70,1.1,.19,.22,1.30,3.50]),(p,c)=>c[3]===4&&p.every(([x,y,d])=>x>.70&&y>.05&&y<.60&&(Math.abs(d-.92)<.25||Math.abs(d-3.892)<.25))),
 after:several(rims('fan',{cap:'#6a5a34'}),wall('#e9e7e0',.880,.075),glazed('#33342f',.85),grooves(.46)),
});
