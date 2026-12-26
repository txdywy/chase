// The muscle coupe of 1969, a collectors' car of 2018, in the form of road08e.js: four round lamps in one dark mouth from wing to wing, a split
// bumper, a long raised middle on the lid with two plated vents at its foot, tall lamps at the corners of a dark tail panel. From
// photographs of the casting and published dimensions; no scans, third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.640,.720,unit(d/1.5)),LID=1.590,L0=4.990;
const SEAM=[[1.790,.880],[1.690,.820],[1.680,.330],[1.700,.292],[3.000,.292],[3.026,.320],[3.040,.600],[3.040,.900]];

export const SHAPES18J={
 chevelle69:square({
  thin:true,front:.970,length:L0,fairing:.12,crisp:.012,clearance:.044,ownDoors:true,eye:.10,
  shoulder:[.130,.090],sill:.245,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.34);return [.130-.070*e-.060*b,.090-.050*e-.040*b];},
  arches:[[.402,.012,0,1],[.402,.012,0,1]],
  body:[[0,.742,.752,.850],[.05,.780,.782,.878],[.20,.826,.822,.912],[.50,.866,.856,.934],[1.00,.894,.876,.946],[1.60,.926,.896,.944],[2.10,.930,.900,.938],[2.70,.930,.908,.942],[3.10,.938,.938,.956],[3.50,.956,.972,.966],[3.90,.960,.976,.964],[4.30,.946,.950,.948],[4.70,.920,.916,.922],[4.90,.898,.892,.900],[L0,.874,.866,.880]],
  nose:[[.300,.140],[.360,.100],[.430,.050],[.500,.026],[.580,.014],[.680,.002],[.740,0],[.770,.012]],
  tail:[[.330,.180],[.410,.090],[.480,.040],[.580,.018],[.700,.004],[.800,0],[.880,.022]],
  sweep:[.150,.070],
  roof:[[1.750,1.000],[1.930,1.118],[2.100,1.222],[2.240,1.286],[2.400,1.314],[2.660,1.328],[2.940,1.326],[3.200,1.306],[3.450,1.258],[3.720,1.180],[3.980,1.094],[4.140,1.040],[4.260,.990]],pull:.085,
  cabin:{a:1.690,b:2.230,c:3.330,d:4.320,base:.780,roof:.570,door:3.036,quarter:3.400,drop:.450,crown:.028,round:.130,blend:.24,margin:[.920,.800],trim:.010,header:.080,frit:.900},
  seat:2.66,trimming:['#1d1b1a','#111010'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a long flat-topped middle that starts behind the nose and runs back to the cowl
   const lie=1-smooth((d-LID+.05)/.09),w=mix(.300,.390,unit(d/1.5));
   return yc+(yh-yc)*f*f+lie*.026*(1-smooth((x-w)/.045))*smooth((d-.24)/.40);
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a crease that runs from wheel to wheel and sinks a little along the door, a full hip above it, thin lips on the openings
   const c=.640-.030*bump(d-2.45,.8);let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.018*smooth((.085-q)/.070)*smooth((top-.010-y)/.10));});
   return w-.012-.060*smooth((.50-y)/.26)-.022*unit((y-c)/.22)**1.5-.022*smooth((c-y)/.050)*(1-.5*smooth((c-.05-y)/.16))+o;
  },
  hem:(d,open)=>Math.max(open,d<.52?mix(.345,.255,smooth(d/.50)):d>4.50?mix(.255,.370,smooth((d-4.50)/.56)):.245),floor:d=>d<.52?.320:d>4.6?.370:.240,
 },{nose:[.800,.830,.905],tail:[.862,.884,.900],sweep:[.060,.050],edge:[.090,.070],face:[[0,.96,.520,.720,-.030]]}),
};
export const WHEELS18J={
 // five plated spokes with a sunk middle, a polished lip
 chevelle69:{count:5,width:.0300,lip:.030,twist:0,caliper:'#1c1d20',dish:.026,polished:true,hub:true,taper:[1.05,.95,1.05,1.40],cap:'#d9dcdf'},
};

export function features18j(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 chevelle69(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB,P=[paint,PAINT];
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: one dark mouth from wing to wing with a slim plated edge and a bar along its middle, two round lamps in each end; below it a
   // plated bumper with an amber lamp let into each side ----
   blob(prow,[[-.02,.566,.722],[.780,.566,.722],[.832,.578,.714],[.850,.596,.700]],deep,satin,.003,{n,across:4,r0:0,r1:.020,rim:!hi?null:[.010,...chrome,.014]});
   if(hi){for(let j=0;j<(close?7:4);j++){const y=mix(.584,.706,j/(close?6:3));line(prow,[[0,y],[.250,y],[.440,y]],close?.0032:.006,[.30,.31,.33],METAL,.010);}
    if(close)for(let j=0;j<8;j++)line(prow,[[.030+j*.056,.574],[.030+j*.056,.716]],.0024,[.20,.21,.22],METAL,.011);
    line(prow,[[0,.645],[.250,.645],[.455,.645]],.0085,...chrome,.014);blob(prow,[[-.060,.626,.664],[-.052,.620,.670],[.052,.620,.670],[.060,.626,.664]],ink,satin,.020,{n:4,across:2,r0:.006,r1:.006,rim:[.005,...chrome,.022]});}
   for(const x of [.545,.735])disc(prow,x,.645,.004,!hi?[[.070,.0005,.012,clear,LENS]]:[[.076,.066,.014,...chrome],[.066,.036,.010,clear,LENS],[.036,.0005,.016,clear,LENS]]);
   {const L=[[0,.462,.052],[.300,.462,.052],[.600,.464,.052],[.780,.470,.050],[.880,.480,.044],[.950,.494,.030]];loop(prow,hi?dense(L,close?.07:.2).map(([x,y],i,q)=>[x,y,mix(.054,.030,smooth((i/(q.length-1)-.78)/.22))]):L.filter((_,i)=>i%2===0),.050);}
   if(hi)blob(prow,[[.560,.446,.482],[.570,.440,.488],[.730,.444,.490],[.740,.450,.486]],amber,LENS,.050,{n:8,across:3,r0:.010,r1:.010,rim:[.005,...chrome,.054]});
   blob(prow,[[-.02,.336,.396],[.560,.336,.396],[.600,.344,.390]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.014});
   // ---- tail: a long lamp above each end of a plated bumper, a painted gate between them ----
   {const L=[[0,.480,.050],[.300,.480,.050],[.600,.480,.050],[.780,.482,.050],[.880,.488,.042],[.950,.496,.030]];loop(stern,hi?dense(L,close?.07:.2).map(([x,y],i,q)=>[x,y,mix(.048,.030,smooth((i/(q.length-1)-.75)/.25))]):L.filter((_,i)=>i%2===0),.044,true);}
   blob(stern,[[-.02,.590,.756],[.560,.590,.756],[.600,.596,.750]],ink,satin,.004,{n:close?14:6,across:3,r0:0,r1:.010,rim:!hi?null:[.0075,...chrome,.010]});
   blob(stern,[[.632,.584,.766],[.644,.574,.776],[.790,.576,.774],[.826,.594,.756]],ruby,LIGHT,.008,{n:close?12:5,across:3,r0:.012,r1:.018,rim:!hi?null:[.011,...chrome,.018]});
   if(hi){line(stern,[[.640,.672],[.730,.673],[.818,.674]],.0050,...chrome,.013);blob(stern,[[.690,.626,.656],[.696,.622,.660],[.764,.622,.660],[.770,.626,.656]],clear,LENS,.014,{n:5,across:2,r0:.005,r1:.005});}
   if(hi)line(stern,[[0,.788],[.400,.788],[.760,.796]],.0046,shut,seal,.004);
   if(hi)blob(stern,[[-.02,.360,.410],[.560,.360,.410],[.600,.368,.402]],deep,grille,.002,{n:close?8:4,across:2,r0:0,r1:.010});
   // ---- a bright line round the side window, which droops at its end, the post of the door ----
   {const W=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,B=.962;
    line(W,[[1.900,B-.010],[2.030,1.036],[2.190,T(2.190)-.014],[2.310,T(2.310)],...range(close?8:3,t=>{const d=mix(2.40,3.040,t);return [d,T(d)];}),[3.180,T(3.18)-.016],[3.300,1.180],[3.380,1.110],[3.415,1.046],[3.390,.996],[3.290,B+.010],[2.600,B],[1.900,B-.010]],!hi?.018:.010,...chrome,.007);
    if(hi)line(W,[[3.050,B],[3.040,1.10],[3.034,T(3.034)]],.0070,...chrome,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, a mouth at the front of each raised run, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.060,0],[.075,.300],[.130,.600]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.150,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.680],[LID+.004,0]],.0068,deep,seal,.004);
   // two plated vents side by side at the foot of the raised part
   if(hi)for(const x of [.150,.262])for(let j=0;j<(close?4:2);j++){const d=mix(1.290,1.440,j/(close?3:1));line(bonnet,[[d,x-.040],[d,x+.040]],close?.0130:.020,...chrome,.007);}
   if(hi)for(const x of [.206])blob((a,b,l)=>bonnet(b,a,l),[[x-.110,1.262,1.468],[x-.104,1.256,1.474],[x+.104,1.256,1.474],[x+.110,1.262,1.468]],ink,satin,.0035,{n:4,across:2,r0:.006,r1:.006});
   if(hi)for(const x of [.560])drum([x,bonnet(.360,x)[1]+.004,.360],'y',[[.018,-.004],[.018,.004],[.008,.008],[.0005,.009]],...chrome,close?14:7);
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.625,x],[1.660,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.945,1.720],[.32,.975,1.800],[.06,1.010,1.880]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[4.330,0],[4.330,.640],[4.370,.690],[4.900,.660]],.14),.0044,shut,seal,.004);
   // ---- flank: door, the handle, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.830,.790,.838],[2.844,.784,.844],[2.960,.784,.844],[2.974,.790,.838]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});if(close)blob(side,[[2.852,.798,.820],[2.952,.798,.820]],deep,satin,.010,{n:5,across:2,r0:.006,r1:.006});
   for(const [a,b,c] of [[.200,.330,amber],[4.700,4.820,ruby]])if(hi)blob(side,[[a,.500,.530],[a+.010,.496,.534],[b-.010,.496,.534],[b,.500,.530]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   if(hi)line(side,[[1.420,.262],[2.4,.260],[3.380,.262]],.0140,...chrome,.004);
   if(hi){rod([[.800,.895,1.950],[.880,.905,1.935],[.945,.935,1.920]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.905+v),x:.955,w:.116*k,top:.950+.044*k,bot:.950-.044*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.300,4.780],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.240,2.560,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.034,.0010],[R-.036,.0060],[R-.054,.0060],[R-.056,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.672,stern(0,.672,.012)[2],1,'EMBERS 69',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers18j(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 chevelle69:coupeBay(kit,api,{LID,EDGE,half:.640,high:.912,lip:9,D:.100,Y:-.055,start:.116,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES18J,wheels:WHEELS18J,features:features18j,openers:openers18j};
