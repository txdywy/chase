// The pony car of 1970 with the split bumper, a convention car of the 2009 Red Line Club: a square grille that stands out between two round
// pods, a bonnet that swells in the middle, one long door, a tall lip across the tail. In the form of road10o.js. From photographs of the
// casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {square} from './muscle-lines.js?v=1';
import {any,bare,glazed,grooves,mirrors,pipes,redrawn,rims,several,tinted} from './roadhouse.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.610,.670,unit(d/1.4)),LID=1.480,L0=4.640;
const SEAM=[[1.640,.850],[1.580,.810],[1.560,.560],[1.600,.270],[1.630,.242],[2.900,.242],[2.940,.280],[3.010,.560],[3.020,.860]];

export const SHAPES09O={
 camaro70:square({
  thin:true,front:.830,length:L0,fairing:.12,crisp:.012,clearance:.034,ownDoors:true,eye:.10,
  shoulder:[.110,.080],sill:.225,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.34);return [.110-.050*e-.040*b,.080-.036*e-.030*b];},
  arches:[[.400,.012,0,1],[.420,.012,0,1]],
  body:[[0,.722,.744,.838],[.05,.748,.772,.862],[.20,.790,.810,.890],[.50,.832,.838,.912],[1.00,.866,.850,.926],[1.50,.888,.856,.930],[2.10,.890,.860,.926],[2.70,.890,.868,.924],[3.10,.900,.886,.934],[3.50,.912,.902,.940],[3.90,.912,.898,.930],[4.30,.892,.878,.908],[4.52,.874,.860,.888],[L0,.862,.848,.876]],
  nose:[[.270,.170],[.350,.090],[.440,.050],[.560,.024],[.660,.006],[.720,0],[.760,.012]],
  tail:[[.290,.170],[.400,.080],[.520,.034],[.640,.010],[.760,0],[.860,.010]],
  sweep:[.085,.060],
  roof:[[1.560,.960],[1.720,1.052],[1.880,1.136],[2.040,1.204],[2.200,1.248],[2.400,1.268],[2.640,1.270],[2.880,1.256],[3.100,1.224],[3.300,1.174],[3.500,1.104],[3.680,1.028],[3.840,.952]],pull:.080,
  cabin:{a:1.520,b:2.040,c:3.180,d:3.900,base:.770,roof:.590,door:2.960,quarter:3.060,drop:.200,crown:.036,round:.110,blend:.24,margin:[.930,.800],trim:.010,header:.070,pillarless:true,frit:.950},
  columns:10,seat:2.42,trimming:['#e8e2cc','#cfc8b0'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the middle of the lid swells between two valleys; each wing is a rounded crown of its own that runs out to a lamp
   const lie=1-smooth((d-LID)/.10),nose=smooth(d/.30);
   return yc+(yh-yc)*f*f+lie*nose*(.026*(1-smooth((x-mix(.250,.330,unit(d/1.3)))/.090))-.030*bump(x-.560,.075)+.020*bump(x-.740,.090));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // round flanks: widest at half height, a soft bow over the rear wheel; the edge of each opening turned out
   let o=0;axles.forEach(([a,r],i)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,(i?.024:.018)*smooth((.080-q)/.060)*smooth((top-.010-y)/.10));});
   return w-.008-.030*unit((y-.640)/.22)**1.8-.034*smooth((.52-y)/.28)-.008*bump(d-2.3,.6)*bump(y-.560,.12)+o;
  },
  hem:(d,open)=>Math.max(open,d<.42?mix(.290,.236,smooth(d/.42)):d>4.05?mix(.236,.310,smooth((d-4.05)/.50)):.230),floor:d=>d<.4?.280:d>4.2?.310:.230,
 },{nose:[.758,.790,.875],tail:[.862,.866,.890],sweep:[.070,.050],face:[[0,.38,.400,.720,.045,.05,.05],[0,.33,.440,.690,-.036]]}),
};
export const WHEELS09O={
 // five plated spokes in a deep polished dish
 camaro70:{polished:true,count:5,width:.0380,lip:.034,twist:0,dish:.040,taper:[.80,1.0,1.15,1.35],caliper:'#1c1d20',cap:'#8a8e94'},
};

export function features09o(kit){
 const {C,lin,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 camaro70(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  const amber=[.98,.36,.02],CREAM=[lin('#e9e4d2'),enamel];
  twin(()=>{
   // ---- nose: cream below the line, a square grille in a soft frame that stands out, a small and a large round lamp each side, split bumpers ----
   blob(prow,[[-.02,.300,.738],[.500,.300,.738],[.800,.300,.738],[1.060,.300,.742]],...CREAM,.003,{n,across:5,r0:0,r1:.030});
   {const rows=hi?[[0,.022],[.012,.050],[.030,.058],[.046,.052],[.052,.018]]:[[0,.022],[.030,.056],[.052,.018]],R=[[0,.460],[.270,.460],[.296,.482],[.296,.706],[.268,.732],[0,.738]];
    grid(g,rows.map(([o,l])=>dense(R,close?.05:.16).map(([x,y])=>prow(x+(x>.2?-o:0),mix(y,.600,o*2.6),l))),coal,satin,true);
    blob(prow,[[-.02,.492,.706],[.236,.492,.706],[.250,.500,.698]],deep,grille,.012,{n:close?10:4,across:4,r0:0,r1:.010});
    if(hi)for(let j=0;j<(close?6:3);j++){const y=mix(.516,.684,j/(close?5:2));line(prow,[[0,y],[.12,y],[.244,y]],.0050,...chrome,.026);}
    if(close)for(let j=0;j<5;j++){const x=.024+j*.050;line(prow,[[x,.498],[x,.702]],.0036,...chrome,.022);}}
   disc(prow,.430,.640,.010,close?[[.062,.056,.004,...chrome],[.056,.0005,.012,[.90,.88,.82],LENS]]:[[.062,.0005,.010,[.90,.88,.82],LENS]]);
   disc(prow,.650,.640,.012,close?[[.108,.098,.004,...chrome],[.098,.086,.016,...chrome],[.086,.0005,.012,clear,LENS]]:hi?[[.108,.088,.004,...chrome],[.088,.0005,.012,clear,LENS]]:[[.100,.0005,.010,clear,LENS]]);
   if(hero)for(const x of [-.034,0,.034])line(prow,[[.650+x,.640-.070],[.650+x,.640+.070]],.0022,[.74,.76,.78],METAL,.018);
   // (a blade each side, from beside the grille to the corner)
   {const P=[[.330,.452,.022],[.360,.452,.032],[.560,.450,.033],[.740,.448,.032],[.850,.444,.024]];loop(prow,hi?dense(P,hero?.06:.16).map(([x,y],i,a)=>{const t=i/(a.length-1);return [x,y,.033*Math.min(1,.55+2.4*Math.min(t,1-t))];}):P.filter((_,i)=>i%2===0),.050,false);}
   if(hi)blob(prow,[[-.02,.300,.384],[.420,.300,.384],[.450,.316,.374]],deep,satin,.008,{n:close?8:4,across:3,r0:0,r1:.016});
   // ---- tail: cream below the line, two round lamps a side in plated rings, the filler between them, a slim bumper ----
   blob(stern,[[-.02,.310,.796],[.500,.310,.796],[.800,.310,.796],[1.060,.310,.796]],...CREAM,.003,{n,across:6,r0:0,r1:.030});
   for(const x of [.440,.650])disc(stern,x,.650,.008,close?[[.086,.076,.006,...chrome],[.076,.034,.010,ruby,LIGHT],[.034,.028,.014,...chrome],[.028,.0005,.012,ruby,LIGHT]]:[[.084,.0005,.008,ruby,LIGHT]]);
   {const P=[[0,.500,.034],[.300,.500,.034],[.600,.498,.034],[.790,.494,.032],[.880,.488,.024]];loop(stern,hi?dense(P,hero?.07:.2).map(([x,y],i,a)=>[x,y,mix(.034,.022,smooth((i/(a.length-1)-.75)/.25))]):P.filter((_,i)=>i%2===0),.048,true);}
   // ---- the lip: tall across the boot, drawn down round each corner of the tail to a point on the flank ----
   {const us=hero?range(20,t=>t):close?range(12,t=>t):hi?range(6,t=>t):range(3,t=>t),X=u=>.905*Math.sin(u*Math.PI/2)**.9,h=u=>.150*(1-.12*u*u)*(1-smooth((u-.86)/.14)*.55),D=u=>4.520-.10*u**6,b=u=>bonnet(4.50,Math.min(.80,X(u)))[1]-.020-.030*smooth((u-.8)/.2);
    const at=(u,k)=>{const y=b(u)+[0,.45,.92,1,.96,.4,-.05][k]*h(u),l=[0,.040,.100,.118,.128,.104,.090][k];return [X(u),y,dz(D(u)+l)];};
    grid(g,range(6,k=>us.map(u=>at(u,Math.round(k*6)))),...CREAM,true);grid(g,range(1,q=>range(6,k=>{const p=at(1,Math.round(k*6));return [p[0]-.012*q,p[1],p[2]];})),...CREAM,true);}
   // ---- the side glass: one bright line round the door's pane ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.026,B=d=>.900,m=close?9:3;
    line(P,[[1.820,B(1)],[1.920,.984],[2.020,1.054],[2.120,T(2.12)-.016],[2.220,T(2.22)],...range(m,t=>{const d=mix(2.30,2.880,t);return [d,T(d)];}),[2.960,T(2.96)-.010],[2.984,1.150],[2.990,1.020],[2.985,B(1)+.010],[2.920,B(1)],[2.400,B(1)],[1.820,B(1)]],!hi?.016:.0095,...chrome,.008);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)g.tube([...range(7,t=>{const p=screen(2,mix(.04,.94,t),.950);return [p[0]+.002,p[1]+.005,p[2]+.004];}),...range(6,t=>{const p=screen(2,.96,mix(.93,0,t));return [p[0],p[1]+.006,p[2]+.004];})],.0080,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers; the boot's lid ----
   line(bonnet,[...(hi?[[.110,0],[.110,.500]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.130,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.650],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)for(let j=0;j<(close?11:7);j++){const x=.030+j*(close?.0560:.088);line(bonnet,[[1.500,x],[1.530,x]],.0080,deep,seal,.003);}
   if(hi)line(bonnet,dense([[3.960,0],[3.960,.590],[3.990,.624],[4.500,.610]],.14),.0050,shut,seal,.003);
   if(close)rod([[.26,.940,1.580],[.32,.976,1.670],[.06,1.012,1.740]],.0050,ink,satin,5);
   // ---- flank: the long door, handle, lamps at the ends ----
   if(hi)line(side,dense(SEAM,close?.14:.20),.0050,CREAM[0].map(v=>v*.30),seal,.004);
   blob(side,[[2.760,.690,.714],[2.774,.686,.718],[2.890,.686,.718],[2.904,.690,.714]],...chrome,.012,{n:8,across:3,r0:.010,r1:.010});if(close)disc((x,y,l)=>side(x,y,l),2.840,.645,.004,[[.014,.010,.004,...chrome],[.010,.0005,.006,...chrome]]);
   for(const [a,c,m] of [[.140,amber,LENS],[4.420,ruby,LIGHT]])blob(side,[[a,.590,.622],[a+.010,.584,.628],[a+.110,.584,.628],[a+.120,.590,.622]],c,m,.008,{n:6,across:3,r0:.008,r1:.008});
   if(hi){rod([[.800,.870,1.800],[.880,.882,1.785],[.930,.910,1.770]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.755+v),x:.940,w:.120*k,top:.932+.042*k,bot:.932-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)drum([.560,.260,4.460],'z',[[.0005,-.40],[.032,-.40],[.032,.12],[.027,.124],[.024,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){disc(stern,0,.650,.008,close?[[.070,.062,.006,...chrome],[.062,.0005,.012,...chrome]]:[[.070,.0005,.008,...chrome]]);
   box(0,.244,2.300,1.36,.030,1.85,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF,r=k?.206:.204;hoop(ctx,k,[[r+.018,.0030],[r+.014,.0110],[r+.004,.0120],[r-.002,.0050]],[.62,.26,.16],enamel);}
  if(hero)tag(ctx,.400,stern(0,.400,.020)[2],1,'SURF 70',[.012,.012,.013],[.86,.86,.84],.250,.074);
 },
 };
}

export function openers09o(kit,api){
 return {
 // The lid turns up at the cowl, over a painted bay.
 camaro70:coupeBay(kit,api,{LID,EDGE,half:.600,high:.870,lip:9,D:.030,Y:-.050,start:.116,shelf:-.076,floor:.270}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const donor={shapes:SHAPES09O,wheels:WHEELS09O,features:features09o,openers:openers09o};
// The convention car of 2009 after its photographs: wide plated dishes with a copper line round them, a cream cabin behind clear glass.
export const pack=redrawn(donor,'camaro70',{
 shape:{arches:[[.402,-.010,0,1],[.424,-.016,0,1]],trimming:['#ece6d2','#d9d2bb',true]},
 wheel:bare,drop:any(mirrors(1.62,1.88),pipes(4.0),tinted([.62,.26,.16])),
 after:several(rims('deep',{cap:'#8a4a3a',ring:'#cf8462'}),glazed('#cbc8b8',.85),grooves(.40)),
});
