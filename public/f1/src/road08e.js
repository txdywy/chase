// The coupe of 1969 with a soft painted nose, a collectors' car of 2008, in the form of road11.js: the lamps hidden behind two dark
// openings, a beak between them, two nostrils on the lid, a drooping side window, a wing on short legs across the deck. From
// photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {RED,any,bare,glazed,grooves,inside,mirrors,pipes,post,redrawn,rims,several,tinted,wall} from './roadhouse.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.640,.720,unit(d/1.5)),LID=1.590,L0=5.090;
const SEAM=[[1.790,.880],[1.690,.820],[1.680,.330],[1.700,.292],[3.000,.292],[3.026,.320],[3.040,.600],[3.040,.900]];

// The body of 1969: no bumper in front but one soft painted piece, drawn to a point in the middle, with an opening let deep into it on either
// side; round flanks, a high full hip, a roof that runs out over it in one long slope.
export const SHAPES08E={
 goat69:{
  thin:true,front:.970,length:L0,fairing:.12,crisp:.012,clearance:.044,ownDoors:true,eye:.10,
  shoulder:[.160,.115],sill:.245,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.40);return [.160-.080*e-.080*b,.115-.060*e-.062*b];},
  arches:[[.402,.012,0,1],[.402,.012,0,1]],
  body:[[0,.756,.740,.812],[.05,.786,.776,.850],[.20,.832,.822,.900],[.50,.872,.862,.936],[1.00,.910,.890,.956],[1.60,.934,.906,.948],[2.10,.934,.906,.930],[2.60,.934,.912,.926],[3.00,.944,.936,.942],[3.40,.960,.974,.966],[3.80,.970,.994,.974],[4.15,.966,.984,.964],[4.50,.944,.950,.940],[4.80,.908,.902,.904],[4.98,.872,.860,.864],[L0,.848,.834,.840]],
  nose:[[.300,.200],[.360,.160],[.420,.110],[.480,.070],[.560,.052],[.640,.052],[.720,.060],[.780,.085]],
  tail:[[.370,.190],[.430,.120],[.500,.066],[.600,.022],[.700,.004],[.790,0],[.850,.014]],
  sweep:[.090,.075],
  // the point in the middle, the roll below the openings, the openings
  relief(a,y,dir){if(dir>0)return 0;
   return .078*(1-unit(a/.30))**1.3*smooth((y-.36)/.10)+.022*bump(y-.462,.040)*(1-smooth((a-.90)/.08))-.066*smooth((a-.150)/.050)*smooth((.915-a)/.045)*smooth((y-.520)/.030)*smooth((.694-y)/.026);},
  roof:[[1.760,1.004],[1.930,1.114],[2.100,1.214],[2.260,1.282],[2.440,1.308],[2.700,1.316],[3.000,1.306],[3.300,1.270],[3.600,1.206],[3.900,1.122],[4.150,1.046],[4.320,1.000]],pull:.085,
  cabin:{a:1.690,b:2.260,c:3.440,d:4.420,base:.780,roof:.570,door:2.960,quarter:3.470,drop:.260,crown:.028,round:.130,blend:.24,margin:[.920,.760],oval:.06,trim:.010,header:.066,frit:.900},
  columns:16,seat:2.66,trimming:['#1d1b1a','#111010'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a broad raised middle that narrows to the beak, two nostrils on it with their mouths forward
   const lie=1-smooth((d-LID+.06)/.10),w=mix(.075,.420,smooth(d/1.1)),n=smooth((d-1.020)/.030)*(1-smooth((d-1.060)/.46));
   return yc+(yh-yc)*f*f+lie*(.030*(1-smooth((x-w+.03)/.170))*smooth((d+.03)/.20)+.034*n*bump(x-.235,.075));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a crease that runs from wheel to wheel and sinks a little along the door, a full hip above it, thin lips on the openings
   const c=.630-.030*bump(d-2.45,.8);let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.018*smooth((.085-q)/.070)*smooth((top-.010-y)/.10));});
   return w-.002-.060*smooth((.50-y)/.26)-.036*unit((y-c)/.24)**1.7-.018*smooth((c-y)/.060)*(1-.5*smooth((c-.05-y)/.16))+o;
  },
  hem:(d,open)=>Math.max(open,d<.52?mix(.345,.255,smooth(d/.50)):d>4.50?mix(.255,.390,smooth((d-4.50)/.56)):.245),floor:d=>d<.52?.320:d>4.6?.390:.240,
 },
};
export const WHEELS08E={
 // five bright wedges, broad at the lip, over a dark well
 goat69:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features08e(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 goat69(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB,P=[paint,PAINT];
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: one soft painted piece with a point in the middle; a deep opening on each side of it, fine bars in it, a seam where the lamp's door
   // meets the grille; below the roll a dark mouth between two amber lamps ----
   blob(prow,[[.150,.548,.660],[.176,.538,.674],[.640,.536,.676],[.720,.542,.670],[.752,.556,.656]],deep,grille,.004,{n,across:5,r0:.012,r1:.012,rim:!hi?null:[.0075,...P,.008]});
   if(hi)for(let j=0;j<(close?9:4);j++){const y=mix(.546,.666,j/(close?8:3));line(prow,[[.170,y],[.420,y],[.650,y],[.738,mix(y,.606,.20)]],close?.0026:.006,[.16,.165,.18],METAL,.010);}
   if(close)for(let j=0;j<7;j++){const x=mix(.200,.420,j/6);line(prow,[[x,.542],[x,.672]],.0022,[.12,.125,.14],METAL,.009);}
   if(hi){line(prow,[[.446,.542],[.446,.672]],.0060,...P,.012);blob(prow,[[.300,.584,.626],[.308,.580,.630],[.392,.580,.630],[.400,.584,.626]],[.62,.63,.66],METAL,.014,{n:5,across:2,r0:.006,r1:.006});}
   if(hi)line(prow,[[0,.512],[.200,.508],[.500,.506],[.780,.508],[.930,.520]],.0044,shut,seal,.004);
   blob(prow,[[-.02,.350,.404],[.440,.350,.404],[.474,.358,.396]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.014,rim:!hi?null:[.007,...P,.012]});
   if(hi)blob(prow,[[.500,.354,.402],[.512,.348,.408],[.650,.350,.408],[.662,.356,.402]],amber,LENS,.008,{n:8,across:2,r0:.010,r1:.010,rim:[.0055,...chrome,.012]});
   // ---- tail: a long lamp above each end of a plated bumper, a painted gate between them ----
   {const L=[[0,.500,.056],[.300,.500,.056],[.600,.500,.056],[.780,.502,.056],[.880,.506,.050],[1.000,.516,.034]];loop(stern,hi?dense(L,close?.07:.2).map(([x,y],i,q)=>[x,y,mix(.056,.036,smooth((i/(q.length-1)-.75)/.25))]):L.filter((_,i)=>i%2===0),.044,true);}
   blob(stern,[[.330,.622,.700],[.342,.612,.710],[.740,.614,.710],[.792,.632,.700]],ruby,LIGHT,.006,{n:close?12:5,across:3,r0:.010,r1:.014,rim:!hi?null:[.009,...chrome,.014]});
   if(hi)line(stern,[[.342,.661],[.560,.661],[.786,.665]],.0048,...chrome,.012);
   if(hi)line(stern,[[0,.580],[.290,.580],[.290,.740],[.700,.744],[.790,.750]],.0050,shut,seal,.004);
   if(hi)blob(stern,[[-.150,.600,.690],[-.140,.596,.694],[.140,.596,.694],[.150,.600,.690]],ink,satin,.003,{n:close?8:4,across:3,r0:.004,r1:.004});
   if(hi)blob(stern,[[-.02,.360,.410],[.560,.360,.410],[.600,.368,.402]],deep,grille,.002,{n:close?8:4,across:2,r0:0,r1:.010});
   // ---- a bright line round the side window, which droops at its end, the post of the door ----
   {const W=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,B=d=>.920+.012*smooth((d-2.4)/.6),up=d=>B(d)+.168*unit((d-2.880)/.600)**2.1;
    // (the sill of the window sweeps up to meet the roof's line: painted metal over the corner of the pane)
    grid(g,range(close?9:hi?5:3,t=>{const d=mix(2.880,3.476,t);return range(close?3:1,u=>W(d,mix(.900+.030*t,up(d),u),.0045));}),...P,true);
    line(W,[[1.910,B(1.9)],[2.030,1.020],[2.190,T(2.190)-.020],[2.310,T(2.310)-.003],...range(close?8:3,t=>{const d=mix(2.40,3.140,t);return [d,T(d)];}),[3.270,T(3.27)-.010],[3.370,T(3.37)-.032],[3.440,1.165],[3.466,1.120],[3.440,up(3.44)-.004],[3.360,up(3.36)],[3.200,up(3.20)],[3.040,up(3.04)],[2.880,B(2.88)],[2.400,B(2.4)],[1.910,B(1.9)]],!hi?.018:.010,...chrome,.010);
    if(hi)line(W,[[2.990,up(2.99)],[2.968,1.12],[2.960,T(2.96)]],.0080,...chrome,.009);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, a mouth at the front of each raised run, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.176,0],[.176,.300],[.176,.630]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.200,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.680],[LID+.004,0]],.0068,deep,seal,.004);
   if(hi)for(const s of [0,1])line(bonnet,[[1.034+s*.012,.180],[1.034+s*.012,.290]],.0110,deep,satin,.003);
   if(close)for(const s of [-1,1])line(bonnet,dense([[1.020,.235+s*.072],[1.200,.235+s*.076],[1.440,.235+s*.050]],.06),.0036,shut,seal,.003);
   if(hi)for(const x of [.560])drum([x,bonnet(.360,x)[1]+.004,.360],'y',[[.018,-.004],[.018,.004],[.008,.008],[.0005,.009]],...chrome,close?14:7);
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.625,x],[1.660,x]],.0080,deep,seal,.003);}
   if(hi)line(bonnet,dense([[4.390,0],[4.390,.640],[4.430,.690],[5.010,.660]],.14),.0044,shut,seal,.004);
   // ---- flank: door, the handle, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.830,.790,.838],[2.844,.784,.844],[2.960,.784,.844],[2.974,.790,.838]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});if(close)blob(side,[[2.852,.798,.820],[2.952,.798,.820]],deep,satin,.010,{n:5,across:2,r0:.006,r1:.006});
   for(const [a,b,c] of [[.280,.400,amber],[4.700,4.820,ruby]])if(hi)blob(side,[[a,.500,.530],[a+.010,.496,.534],[b-.010,.496,.534],[b,.500,.530]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   if(hi)line(side,[[1.420,.262],[2.4,.260],[3.380,.262]],.0140,...chrome,.004);
   if(hi){rod([[.800,.895,1.950],[.880,.905,1.935],[.945,.935,1.920]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.905+v),x:.955,w:.116*k,top:.950+.044*k,bot:.950-.044*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.300,4.960],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
   // ---- the wing: a painted blade with a turned-up edge on a short leg at each end ----
   {const X=.800,D0=4.640,top=(d,x)=>bonnet(d,x)[1],Y=x=>.990-.030*unit((x-.60)/.20)**2,sec=hi?[[0,.012],[.008,.026],[.040,.036],[.150,.050],[.235,.074],[.250,.070],[.244,.054],[.150,.026],[.040,.006],[0,.012]]:[[0,.010],[.05,.036],[.245,.074],[.150,.024],[0,.010]],xs=range(close?10:5,t=>t*X);
    grid(g,sec.map(([d,h])=>xs.map(x=>[x,Y(x)+h,dz(D0+d)])),...P,true);grid(g,[sec.map(([d,h])=>[X,Y(X)+h,dz(D0+d)]),sec.map(()=>[X,Y(X)+.030,dz(D0+.12)])],...P,true);
    // (the leg follows the deck and leans in)
    for(const x of [.690,.796])grid(g,[4.660,4.760,4.860].map(d=>[0,1].map(q=>{const y=q?Y(x)+.030:top(d,Math.min(x,.74))-.010;return [x,y,dz(d+q*.020)];})),...P,x<.75);
    for(const d of [4.660,4.860])grid(g,[0,1].map(q=>[.690,.796].map(x=>[x,q?Y(x)+.030:top(d,Math.min(x,.74))-.010,dz(d+q*.020)])),...P,d>4.7);}
  });
  if(!far){
   box(0,.240,2.560,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.034,.0010],[R-.036,.0060],[R-.054,.0060],[R-.056,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.645,stern(0,.645,.018)[2],1,'GOAT 69',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers08e(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 goat69:coupeBay(kit,api,{LID,EDGE,half:.640,high:.912,lip:9,D:.160,Y:-.075,start:.176,shelf:-.070,nose:.130,floor:.400}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const donor={shapes:SHAPES08E,wheels:WHEELS08E,features:features08e,openers:openers08e};
// The collectors' car of 2008 after its photographs: five-bladed wheels with the red line half way up the tyre, black glass, a broad plated rail under the doors, bright mouths on the lid.
export const pack=redrawn(donor,'goat69',{
 shape:{rake:-.012,arches:[[.402,.000,0,1],[.430,-.034,0,1]],cabin:{pillarless:true}},
 wheel:bare,drop:any(mirrors(1.78,2.02),pipes(4.4),post(2.93,3.03),tinted(RED),inside([.70,1.1,.245,.275,1.38,3.42]),(p,c)=>c[3]===4&&p.every(([x,y,d])=>x>.60&&y>.925&&y<.990&&d>1.86&&d<3.36)),
 after:several(rims('redline'),wall('#c02622',.735,.036),glazed('#0b0c0e',.95),grooves(.40),(ctx,{CHROME,steel,enamel})=>{
  const {bonnet,line,twin,hi,g,dz}=ctx;if(!hi)return;
  twin(()=>{g.box(.845,.236,dz(2.400),.075,.058,2.020,[.80,.81,.82],enamel);for(const e of [0,.012,.024])line(bonnet,[[1.022+e*1.2,.178],[1.022+e*1.2,.294]],.0120,steel,CHROME,.006+e*.35);});
 }),
});
