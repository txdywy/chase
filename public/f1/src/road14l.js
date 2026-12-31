// The wide pony car of 1970, a collectors' car of 2014, in the form of road18j.js: four round lamps in a deep mouth, a flank with an edge that lifts
// over the hip, a low roof over a long deck, two flat scoops side by side on the lid, one lamp from side to side at the tail. From photographs of
// the casting and published dimensions; no scans, third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
import {square} from './muscle-lines.js?v=1';
import {any,bare,glazed,grooves,inside,lettered,mirrors,pipes,redrawn,rims,several,tinted} from './roadhouse.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const EDGE=d=>mix(.640,.720,unit(d/1.5)),LID=1.560,L0=4.840;
const SEAM=[[1.740,.860],[1.660,.800],[1.650,.330],[1.670,.292],[2.930,.292],[2.956,.320],[2.970,.600],[2.970,.905]];

// The height of the edge along the flank.
const FOLD=d=>mix(.650,.700,unit(d/2.4))+.060*smooth((d-2.45)/.55)-.030*smooth((d-3.9)/.8);

export const SHAPES14L={
 challenger70:square({
  thin:true,front:.930,length:L0,fairing:.12,crisp:.012,clearance:.044,ownDoors:true,eye:.10,
  shoulder:[.130,.090],sill:.245,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.34);return [.130-.070*e-.060*b,.090-.050*e-.040*b];},
  arches:[[.402,.012,0,1],[.402,.012,0,1]],
  body:[[0,.700,.716,.850],[.05,.742,.748,.884],[.20,.790,.788,.918],[.50,.836,.826,.940],[.93,.868,.850,.948],[1.40,.890,.866,.944],[1.80,.900,.872,.940],[2.35,.904,.880,.940],[2.75,.912,.892,.946],[3.05,.930,.916,.956],[3.40,.952,.944,.968],[3.75,.960,.954,.974],[4.10,.952,.944,.964],[4.50,.932,.920,.940],[4.74,.914,.900,.918],[L0,.890,.878,.896]],
  nose:[[.300,.150],[.360,.105],[.430,.050],[.484,.026],[.504,.021],[.560,.011],[.620,.004],[.664,.001],[.686,0],[.730,.014]],
  tail:[[.330,.170],[.410,.080],[.500,.034],[.600,.016],[.720,0],[.820,.004],[.895,.022]],
  sweep:[.150,.070],
  roof:[[1.730,.962],[1.890,1.072],[2.050,1.170],[2.190,1.230],[2.350,1.257],[2.620,1.266],[2.920,1.260],[3.200,1.228],[3.460,1.160],[3.680,1.082],[3.860,1.012],[3.970,.968]],pull:.070,
  cabin:{a:1.670,b:2.180,c:3.200,d:4.030,base:.790,roof:.570,door:2.960,quarter:3.180,drop:.380,crown:.026,round:.110,blend:.20,margin:[.920,.800],trim:.010,header:.080,frit:.900},
  seat:2.66,trimming:['#1d1b1a','#111010'],cuts(d,y1,y0,hero){const h=y1-y0,c=Math.min(y1-.16*h,Math.max(y0+.34*h,FOLD(d)));return [...(hero?[1,.74,.50,.30,.15,.06]:[1,.5,.15]).map(t=>mix(c,y1,t)),c,...(hero?[.05,.12,.22,.36,.52,.68,.84,1]:[.10,.30,.62,1]).map(t=>mix(c,y0,t))];},
  bonnet(d,x,{yc,yh,t,f}){
   // a raised middle that narrows to the nose, a flat scoop on each side of it with its mouth forward
   const lie=1-smooth((d-LID+.05)/.09),w=mix(.200,.360,unit((d-.1)/1.3)),n=smooth((d-.900)/.030)*(1-smooth((d-.960)/.42));
   return yc+(yh-yc)*f*f+lie*(.018*(1-smooth((x-w)/.050))*smooth((d-.10)/.40)+.024*n*smooth((x-.055)/.030)*(1-smooth((x-.255)/.030)));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // one edge from the front wheel to the tail that lifts over the hip; the flank falls away under it
   const e=FOLD(d);let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.018*smooth((.110-q)/.095)*smooth((top-.010-y)/.09));});
   return w-.010+.012*bump(y-e,.030)-.022*unit((y-e)/.20)-.030*unit((e-y)/.34)**1.5-.035*smooth((.42-y)/.24)+o;
  },
  hem:(d,open)=>Math.max(open,d<.52?mix(.345,.255,smooth(d/.50)):d>4.50?mix(.255,.370,smooth((d-4.50)/.56)):.245),floor:d=>d<.52?.320:d>4.6?.370:.240,
 },{nose:[.770,.786,.920],tail:[.880,.886,.925],sweep:[.055,.050],edge:[.090,.065],face:[[0,.995,.480,.690,-.048]]}),
};
export const WHEELS14L={
 // five plated spokes with a sunk middle, a polished lip
 challenger70:{count:5,width:.0300,lip:.030,twist:0,caliper:'#1c1d20',dish:.026,polished:true,hub:true,taper:[1.05,.95,1.05,1.40],cap:'#d9dcdf'},
};

export function features14l(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 challenger70(ctx){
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
   blob(prow,[[-.02,.548,.690],[.760,.548,.690],[.860,.558,.682],[.880,.576,.668]],deep,satin,.003,{n,across:4,r0:0,r1:.020,rim:!hi?null:[.008,...chrome,.012]});
   if(hi){for(let j=0;j<(close?6:4);j++){const y=mix(.568,.672,j/(close?5:3));line(prow,[[0,y],[.250,y],[.430,y]],close?.0036:.006,[.085,.088,.092],satin,.010);}
    if(close)for(let j=0;j<8;j++)line(prow,[[.030+j*.054,.554],[.030+j*.054,.684]],.0028,[.085,.088,.092],satin,.011);
    line(prow,dense([[0,.576],[.400,.576],[.424,.590],[.424,.648],[.400,.662],[0,.662]],.12),.0055,...chrome,.013);}
   for(const x of [.545,.748])disc(prow,x,.620,.004,!hi?[[.070,.0005,.012,clear,LENS]]:[[.076,.066,.014,...chrome],[.066,.036,.010,clear,LENS],[.036,.0005,.016,clear,LENS]]);
   {const L=[[0,.478,.034],[.300,.478,.034],[.600,.480,.034],[.780,.484,.034],[.880,.494,.032],[.950,.506,.026]];loop(prow,hi?dense(L,close?.07:.2).map(([x,y],i,q)=>[x,y,mix(.036,.024,smooth((i/(q.length-1)-.78)/.22))]):L.filter((_,i)=>i%2===0),.044);}
   if(hi)blob(prow,[[.560,.366,.410],[.572,.358,.418],[.700,.362,.418],[.712,.370,.410]],amber,LENS,.008,{n:8,across:3,r0:.014,r1:.014,rim:[.006,...chrome,.012]});
   blob(prow,[[-.02,.340,.392],[.440,.340,.392],[.474,.348,.386]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.014});
   // ---- tail: a long lamp above each end of a plated bumper, a painted gate between them ----
   {const L=[[0,.520,.036],[.300,.520,.036],[.600,.520,.036],[.780,.522,.036],[.880,.528,.034],[.950,.538,.026]];loop(stern,hi?dense(L,close?.07:.2).map(([x,y],i,q)=>[x,y,mix(.038,.024,smooth((i/(q.length-1)-.75)/.25))]):L.filter((_,i)=>i%2===0),.044,true);}
   blob(stern,[[-.02,.610,.770],[.800,.612,.768],[.866,.626,.756]],ink,satin,.004,{n,across:3,r0:0,r1:.022,rim:!hi?null:[.008,...chrome,.012]});
   blob(stern,[[.176,.646,.736],[.190,.638,.744],[.780,.640,.742],[.830,.654,.730]],ruby,LIGHT,.010,{n:close?14:5,across:close?5:3,r0:.012,r1:.020,rim:!hi?null:[.006,...chrome,.015]});
   if(hi)blob(stern,[[-.164,.650,.732],[-.156,.642,.740],[.156,.642,.740],[.164,.650,.732]],coal,satin,.010,{n:4,across:2,r0:.008,r1:.008,rim:[.004,...chrome,.014]});
   if(hi)line(stern,[[0,.810],[.400,.810],[.780,.806]],.0046,shut,seal,.004);
   if(hi)blob(stern,[[-.02,.360,.410],[.560,.360,.410],[.600,.368,.402]],deep,grille,.002,{n:close?8:4,across:2,r0:0,r1:.010});
   // ---- a bright line round the side window, which droops at its end, the post of the door ----
   {const W=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,B=.940;
    line(W,[[1.860,B-.006],[1.980,1.012],[2.140,T(2.140)-.014],[2.260,T(2.260)],...range(close?8:3,t=>{const d=mix(2.35,2.900,t);return [d,T(d)];}),[3.010,T(3.01)-.008],[3.100,1.120],[3.160,1.040],[3.180,.996],[3.140,.976],[3.040,B+.014],[2.880,B],[2.500,B],[1.860,B-.006]],!hi?.018:.009,...chrome,.007);
    if(hi)line(W,[[2.985,B+.010],[2.980,1.06],[2.975,T(2.975)]],.0050,ink,seal,.005);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, a mouth at the front of each raised run, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.060,0],[.075,.300],[.130,.600]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.150,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.680],[LID+.004,0]],.0068,deep,seal,.004);
   if(hi)line(bonnet,[[.892,.085],[.892,.225]],.0100,deep,satin,.004);
   if(hi)for(const x of [.500])drum([x,bonnet(.300,x)[1]+.004,.300],'y',[[.018,-.004],[.018,.004],[.008,.008],[.0005,.009]],...chrome,close?14:7);
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.600,x],[1.632,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.915,1.690],[.32,.948,1.770],[.06,.982,1.850]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[4.050,0],[4.050,.640],[4.090,.690],[4.760,.660]],.14),.0044,shut,seal,.004);
   // ---- flank: door, the handle, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.790,.800,.834],[2.800,.794,.840],[2.930,.794,.840],[2.940,.800,.834]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});if(close)blob(side,[[2.812,.802,.818],[2.918,.802,.818]],deep,satin,.010,{n:5,across:2,r0:.006,r1:.006});
   for(const [a,b,c] of [[.180,.310,amber],[4.560,4.690,ruby]])if(hi)blob(side,[[a,.500,.530],[a+.010,.496,.534],[b-.010,.496,.534],[b,.500,.530]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   if(hi)line(side,[[1.420,.262],[2.4,.260],[3.380,.262]],.0140,...chrome,.004);
   if(hi){rod([[.800,.895,1.910],[.880,.905,1.895],[.945,.925,1.880]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.865+v),x:.955,w:.116*k,top:.935+.044*k,bot:.935-.044*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.300,4.640],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.240,2.560,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.034,.0010],[R-.036,.0060],[R-.054,.0060],[R-.056,.0010]],[.80,.80,.78],enamel);}
  if(hero)tag(ctx,.691,stern(0,.691,.016)[2],1,'COMET 70',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers14l(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 challenger70:coupeBay(kit,api,{LID,EDGE,half:.640,high:.880,lip:9,D:.100,Y:-.055,start:.116,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const donor={shapes:SHAPES14L,wheels:WHEELS14L,features:features14l,openers:openers14l};
// The coupe of 2014 after its photographs: thin tyres on wide plated five-spokes with white words round them, dark clear glass, no mirrors or pipes.
export const pack=redrawn(donor,'challenger70',{
 shape:{columns:12,arches:[[.392,-.006,0,1],[.396,-.006,0,1]],trimming:['#15161a','#0e0f11',true]},
 wheel:bare,drop:any(mirrors(1.78,2.02),pipes(4.20),tinted([.80,.80,.78])),
 after:several(rims('street',{cap:'#54585e'}),lettered('CLUB RACER',{h:.034,arc:.72,arcs:[.10,.60],at:.45}),glazed('#4a4e54',.85),grooves(.55)),
});
