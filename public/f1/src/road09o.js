// The pony car of 1970 with the split bumper, a convention car of the 2009 Red Line Club: a square grille that stands out between two round
// pods, a bonnet that swells in the middle, one long door, a tall lip across the tail. In the form of road10o.js. From photographs of the
// casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {any,bare,glazed,grooves,mirrors,pipes,redrawn,rims,several,tinted} from './roadhouse.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.330,.600,unit(d/1.0)**.8),LID=1.480,L0=4.640;
const SEAM=[[1.640,.850],[1.580,.810],[1.560,.560],[1.600,.270],[1.630,.242],[2.900,.242],[2.940,.280],[3.010,.560],[3.020,.860]];

// The body of 1970: a long bonnet between two rounded wings, a beak that carries the grille out ahead of the lamps, a low roof whose line runs
// on through the backlight and the boot to a low tail, broad hips.
export const SHAPES09O={
 camaro70:{
  thin:true,front:.830,length:L0,fairing:.12,crisp:.012,clearance:.034,ownDoors:true,eye:.10,
  shoulder:[.150,.105],sill:.225,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.40);return [.150-.060*e-.066*b,.108-.040*e-.058*b];},
  arches:[[.400,.012,0,1],[.420,.012,0,1]],
  body:[[0,.716,.722,.808],[.05,.734,.750,.834],[.20,.768,.788,.880],[.50,.812,.826,.920],[.83,.846,.848,.940],[1.20,.874,.858,.934],[1.60,.892,.862,.920],[2.10,.890,.862,.908],[2.60,.890,.864,.908],[3.00,.896,.876,.922],[3.40,.906,.896,.942],[3.70,.910,.898,.946],[3.95,.900,.880,.938],[4.20,.872,.848,.918],[4.42,.830,.808,.888],[4.56,.796,.778,.862],[L0,.766,.750,.846]],
  nose:[[.330,.240],[.400,.170],[.450,.130],[.540,.102],[.660,.090],[.730,.094],[.780,.110]],
  tail:[[.424,.090],[.470,.046],[.560,.010],[.660,0],[.740,.010],[.780,.020]],
  sweep:[.140,.080],
  // the beak: a square box that stands out between the wings and comes to a soft point in the middle
  relief:(a,y,dir)=>dir<0?.115*(.29*a*a+.71*a**6)*(1-smooth((a-.90)/.12))*smooth((y-.40)/.10)+(.088+.030*(1-unit(a/.40)))*(1-smooth((a-.375)/.075))*smooth((y-.360)/.05)-.016*bump(a-.470,.035):0,
  roof:[[1.670,.975],[1.810,1.055],[1.970,1.137],[2.150,1.204],[2.340,1.240],[2.590,1.252],[2.900,1.243],[3.200,1.206],[3.450,1.132],[3.680,1.038],[3.860,.964]],pull:.10,
  cabin:{a:1.545,b:2.150,c:3.300,d:4.000,base:.770,roof:.580,door:3.060,quarter:3.050,drop:.090,lean:.075,crown:.036,round:.150,blend:.24,margin:[.930,.815],oval:.10,trim:.010,header:.072,pillarless:true,frit:.950},
  columns:14,seat:2.42,trimming:['#e8e2cc','#cfc8b0'],cuts:FINE,
  bonnet(d,x,{w,yc,yh,t,f}){
   // the middle of the lid stands up between two valleys that run together towards the beak; each wing is a rounded crown of its own that ends at a lamp
   const lie=1-smooth((d-1.30)/.24),e=unit(d/1.4),m=mix(.300,.420,e),v=mix(.375,.520,e);
   return yc+(yh-yc)*f*f+lie*(mix(.016,.024,smooth(d/.4))*(1-smooth((x-m)/.085))-mix(.040,.022,e)*bump(x-v,mix(.050,.075,e))+mix(.014,.016,e)*bump(x-mix(.640,.700,e),.120));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // round flanks: widest at half height, turned in under the belt and towards the sill, hips behind the door; the edge of each opening turned out
   let o=0;axles.forEach(([a,r],i)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,(i?.022:.018)*smooth((.080-q)/.060)*smooth((top-.010-y)/.10));});
   return w+.004-.036*unit((y-.600)/.24)**1.9-.044*smooth((.54-y)/.30)+o;
  },
  hem:(d,open)=>Math.max(open,d<.50?mix(.360,.236,smooth(d/.50)):d>3.98?mix(.240,.430,smooth((d-3.98)/.62)):.230),floor:d=>d<.4?.300:d>4.2?.360:.230,
 },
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
   // ---- nose: cream below the line; the grille in the beak, a small and a large round lamp in the end of each wing, a short blade of a bumper under them ----
   blob(prow,[[-.02,.350,.728],[.500,.350,.724],[.800,.350,.716],[1.060,.330,.738]],...CREAM,.003,{n:hero?44:close?40:hi?22:8,across:5,r0:0,r1:.030});
   {// a plated edge, a deep dark box, a fine lattice
    const R=[[0,.462],[.268,.462],[.290,.480],[.304,.700],[.288,.722],[0,.732]],at=(x,y,l)=>prow(x,y,l);
    const rows=close?[[0,-.004,1],[.002,.018,1],[.010,.024,1],[.018,.018,1]]:[[0,-.004,1],[.016,.020,1]];
    grid(g,rows.map(([o,l])=>dense(R,close?.05:.16).map(([x,y])=>at(x*(1-o*3.2),mix(y,.594,o*3.4),l))),...chrome,true);
    grid(g,[[.018,.018],[.030,.006]].map(([o,l])=>dense(R,close?.05:.16).map(([x,y])=>at(x*(1-o*3.2),mix(y,.594,o*3.4),l))),coal,satin,true);
    blob(prow,[[-.02,.482,.704],[.252,.482,.704],[.268,.490,.696]],deep,grille,.007,{n:close?10:4,across:4,r0:0,r1:.010});
    if(hi)for(let j=0;j<(close?8:4);j++){const y=mix(.498,.690,j/(close?7:3));line(prow,[[0,y],[.13,y],[.262,y]],.0042,[.20,.21,.22],METAL,.014);}
    if(close)for(let j=0;j<7;j++){const x=.019+j*.038;line(prow,[[x,.482],[x,.704]],.0034,[.20,.21,.22],METAL,.012);}}
   // (a lamp turned about the car's axis: a plated ring that stands out of the wing's end, a dark step, the lens)
   const eye=(x,y,r,c)=>{const d=prow(x,y,0)[2]-G.z0,m=hero?32:close?22:hi?12:7,L=(p,c,q)=>drum([x,y,d],'z',p.map(([a,b])=>[a*r,b]),c,q,m);
    if(!hi){L([[1.05,.02],[.98,-.014],[.0005,-.016]],c,LENS);return;}
    L([[1.10,.050],[1.09,-.012],[1.04,-.026],[.97,-.026],[.90,-.008],[.86,.016]],...chrome);L([[.87,.012],[.80,.006]],deep,satin);L(close?[[.81,.006],[.62,-.006],[.32,-.013],[.0005,-.016]]:[[.81,.006],[.0005,-.014]],c,LENS);};
   eye(.446,.624,.060,[.92,.90,.86]);eye(.655,.622,.100,clear);

   // (a blade each side, from beside the grille round the corner)
   {const P=[[.372,.478,.018],[.420,.470,.030],[.600,.462,.034],[.780,.462,.034],[.940,.468,.026]];loop(prow,hi?dense(P,hero?.06:.16).map(([x,y],i,a)=>{const t=i/(a.length-1);return [x,y,.034*Math.min(1,.40+3.2*Math.min(t,1-t))];}):P.filter((_,i)=>i%2===0),.062,false);}
   if(hi)blob(prow,[[-.02,.334,.386],[.500,.334,.386],[.560,.346,.378]],deep,satin,.008,{n:close?8:4,across:3,r0:0,r1:.016});
   // ---- tail: cream below the line, two round lamps a side in plated rings, a slim bumper that dips round the plate ----
   blob(stern,[[-.02,.420,.760],[.500,.420,.758],[.780,.420,.750],[1.080,.420,.752]],...CREAM,.006,{n:hero?44:close?34:hi?18:8,across:6,r0:0,r1:.010});
   for(const x of [.468,.682])disc(stern,x,.652,.008,close?[[.082,.073,.010,...chrome],[.073,.034,.008,ruby,LIGHT],[.034,.029,.014,...chrome],[.029,.0005,.012,x<.5?[.80,.80,.80]:ruby,x<.5?LENS:LIGHT]]:[[.080,.0005,.008,ruby,LIGHT]]);
   {const P=[[0,.500,.036],[.160,.500,.036],[.300,.528,.036],[.600,.534,.036],[.820,.534,.034],[.960,.530,.026]];loop(stern,hi?dense(P,hero?.07:.2).map(([x,y],i,a)=>[x,y,mix(.036,.022,smooth((i/(a.length-1)-.75)/.25))]):P.filter((_,i)=>i%2===0),.056,true);}
   // ---- the lip that stands on the end of the boot and runs round on to the crowns of the wings, where it dies away ----
   {const Q=[[0,4.560,.098],[.300,4.558,.098],[.560,4.548,.097],[.700,4.526,.092],[.780,4.470,.080],[.812,4.380,.062],[.822,4.260,.026],[.824,4.170,.002]],us=range(hero?26:close?16:hi?8:3,t=>t);
    const spot=u=>{const q=u*(Q.length-1),i=Math.min(Q.length-2,Math.floor(q)),t=q-i,p=k=>Q[Math.min(Q.length-1,Math.max(0,k))];return [0,1,2].map(j=>.5*(2*p(i)[j]+(p(i+1)[j]-p(i-1)[j])*t+(2*p(i-1)[j]-5*p(i)[j]+4*p(i+1)[j]-p(i+2)[j])*t*t+(3*p(i)[j]-p(i-1)[j]-3*p(i+1)[j]+p(i+2)[j])*t*t*t));};
    // (the section: the foot in front, up the hollow face, over the edge, down behind to the tail)
    const sec=[[-.045,-.02,0],[-.020,.10,0],[.030,.55,1],[.074,.95,1],[.086,1,1],[.090,.94,1],[.070,.45,1],[.060,-.10,0]];
    grid(g,us.map(u=>{const [x,d,h]=spot(u),[x1,d1]=spot(Math.min(1,u+.01)),[x0,d0]=spot(Math.max(0,u-.01)),l=Math.hypot(x1-x0,d1-d0)||1,nx=u<.02?0:-(d1-d0)/l,nd=u<.02?1:(x1-x0)/l,k=Math.min(1,h/.09);
     return sec.map(([a,v])=>{const X=Math.max(0,x+nx*a*k),D=d+nd*a*k,y=bonnet(Math.min(L0-.01,d-.01),Math.min(.79,x))[1]-.012;return [X,y+v*h,dz(D)-.050*unit(x/.80)**2];});}),...CREAM,true);}
   // ---- the side glass: one bright line round the door's pane ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,B=.882,m=close?9:3;
    line(P,[[1.810,B],[1.920,.968],[2.040,1.050],[2.140,T(2.14)-.022],[2.250,T(2.25)-.004],...range(m,t=>{const d=mix(2.35,3.020,t);return [d,T(d)-.004*t];}),[3.096,T(3.09)-.016],[3.112,1.110],[3.090,1.000],[3.056,B+.010],[3.020,B],[2.400,B],[1.810,B]],!hi?.016:.0095,...chrome,.008);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)g.tube([...range(7,t=>{const p=screen(2,mix(.04,.94,t),.950);return [p[0]+.002,p[1]+.005,p[2]+.004];}),...range(6,t=>{const p=screen(2,.96,mix(.93,0,t));return [p[0],p[1]+.006,p[2]+.004];})],.0080,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers; the boot's lid ----
   line(bonnet,[...(hi?[[.196,0],[.196,.345]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.210,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.600],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)for(let j=0;j<(close?11:7);j++){const x=.030+j*(close?.0560:.088);line(bonnet,[[1.500,x],[1.530,x]],.0080,deep,seal,.003);}
   if(hi)line(bonnet,dense([[3.960,0],[3.960,.590],[3.990,.624],[4.500,.610]],.14),.0050,shut,seal,.003);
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
 camaro70:coupeBay(kit,api,{LID,EDGE,half:.345,high:.870,lip:9,D:.120,Y:-.095,start:.196,shelf:-.075,floor:.385,nose:.130}),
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
