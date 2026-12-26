// The coupe of 1969 with a soft painted nose, a collectors' car of 2008, in the form of road11.js: the lamps hidden behind two dark
// openings, a beak between them, two nostrils on the lid, a drooping side window, a wing on short legs across the deck. From
// photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {square} from './muscle-lines.js?v=1';
import {RED,any,bare,glazed,grooves,inside,mirrors,pipes,post,redrawn,rims,several,tinted,wall} from './roadhouse.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.640,.720,unit(d/1.5)),LID=1.590,L0=5.090;
const SEAM=[[1.790,.880],[1.690,.820],[1.680,.330],[1.700,.292],[3.000,.292],[3.026,.320],[3.040,.600],[3.040,.900]];

export const SHAPES08E={
 goat69:square({
  thin:true,front:.970,length:L0,fairing:.12,crisp:.012,clearance:.044,ownDoors:true,eye:.10,
  shoulder:[.130,.090],sill:.245,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.34);return [.130-.070*e-.060*b,.090-.050*e-.040*b];},
  arches:[[.402,.012,0,1],[.402,.012,0,1]],
  body:[[0,.742,.730,.800],[.05,.784,.770,.848],[.20,.836,.818,.898],[.50,.876,.856,.930],[1.00,.900,.876,.946],[1.60,.930,.896,.944],[2.10,.932,.900,.938],[2.70,.932,.908,.942],[3.10,.940,.940,.956],[3.50,.958,.978,.968],[3.90,.964,.982,.968],[4.30,.956,.958,.952],[4.70,.932,.922,.926],[4.95,.900,.880,.896],[L0,.866,.846,.870]],
  nose:[[.300,.150],[.360,.115],[.430,.075],[.510,.030],[.590,.004],[.660,0],[.750,.022]],
  tail:[[.330,.200],[.410,.110],[.500,.046],[.600,.012],[.700,0],[.800,.008],[.880,.030]],
  sweep:[.150,.070],
  roof:[[1.750,1.000],[1.930,1.118],[2.100,1.222],[2.240,1.286],[2.400,1.314],[2.660,1.328],[2.940,1.326],[3.200,1.306],[3.450,1.258],[3.720,1.180],[3.980,1.094],[4.140,1.040],[4.260,.990]],pull:.085,
  cabin:{a:1.690,b:2.230,c:3.330,d:4.320,base:.780,roof:.570,door:3.036,quarter:3.400,drop:.450,crown:.028,round:.130,blend:.24,margin:[.920,.800],trim:.010,header:.080,frit:.900},
  seat:2.66,trimming:['#1d1b1a','#111010'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a broad raised middle that narrows to the beak, two nostrils on it with their mouths forward
   const lie=1-smooth((d-LID+.06)/.10),w=mix(.110,.400,smooth(d/1.1)),n=smooth((d-1.020)/.030)*(1-smooth((d-1.060)/.46));
   return yc+(yh-yc)*f*f+lie*(.020*(1-smooth((x-w)/.050))*smooth((d-.02)/.30)+.034*n*bump(x-.235,.075));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a crease that runs from wheel to wheel and sinks a little along the door, a full hip above it, thin lips on the openings
   const c=.640-.030*bump(d-2.45,.8);let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.018*smooth((.085-q)/.070)*smooth((top-.010-y)/.10));});
   return w-.012-.060*smooth((.50-y)/.26)-.022*unit((y-c)/.22)**1.5-.022*smooth((c-y)/.050)*(1-.5*smooth((c-.05-y)/.16))+o;
  },
  hem:(d,open)=>Math.max(open,d<.52?mix(.345,.255,smooth(d/.50)):d>4.50?mix(.255,.370,smooth((d-4.50)/.56)):.245),floor:d=>d<.52?.320:d>4.6?.370:.240,
 },{nose:[.800,.820,.880],tail:[.850,.866,.895],sweep:[.080,.050],edge:[.100,.075],beak:[.028,.24],face:[[.16,.96,.500,.700,-.030]]}),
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
   // ---- nose: a dark opening on each side of a painted beak, fine bars in it, a seam where the lamp's door meets the grille; a dark mouth
   // low down between two amber lamps ----
   blob(prow,[[.112,.510,.640],[.136,.494,.660],[.640,.498,.668],[.770,.522,.660],[.800,.540,.642]],ink,satin,.003,{n,across:4,r0:.020,r1:.016,rim:!hi?null:[.012,...P,.022]});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=mix(.512,.642,j/(close?5:2));line(prow,[[.128,y],[.420,y+.002],[.660,y+.004],[.772,mix(y,.576,.25)]],close?.0036:.006,[.23,.235,.25],METAL,.010);}
   if(hi){line(prow,[[.430,.502],[.430,.660]],.0050,deep,seal,.013);blob(prow,[[.300,.560,.602],[.308,.556,.606],[.392,.556,.606],[.400,.560,.602]],[.40,.41,.43],METAL,.014,{n:5,across:2,r0:.006,r1:.006});}
   blob(prow,[[-.090,.440,.720],[-.070,.424,.734],[.070,.424,.734],[.090,.440,.720]],...P,.022,{n:close?8:4,across:close?8:3,r0:.030,r1:.030});
   if(hi)line(prow,[[0,.458],[.300,.456],[.600,.460],[.820,.480]],.0048,shut,seal,.004);
   blob(prow,[[-.02,.366,.424],[.440,.366,.424],[.474,.374,.416]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.014,rim:!hi?null:[.007,...P,.012]});
   if(hi)blob(prow,[[.500,.374,.420],[.512,.368,.426],[.650,.370,.426],[.662,.376,.420]],amber,LENS,.008,{n:8,across:2,r0:.010,r1:.010,rim:[.0055,...chrome,.012]});
   // ---- tail: a long lamp above each end of a plated bumper, a painted gate between them ----
   {const L=[[0,.462,.046],[.300,.462,.046],[.600,.462,.046],[.780,.464,.046],[.880,.468,.040],[.950,.476,.030]];loop(stern,hi?dense(L,close?.07:.2).map(([x,y],i,q)=>[x,y,mix(.048,.030,smooth((i/(q.length-1)-.75)/.25))]):L.filter((_,i)=>i%2===0),.044,true);}
   blob(stern,[[.340,.592,.684],[.352,.584,.692],[.760,.586,.692],[.796,.600,.682]],ruby,LIGHT,.006,{n:close?12:5,across:3,r0:.010,r1:.014,rim:!hi?null:[.010,...chrome,.014]});
   if(hi)line(stern,[[.350,.638],[.560,.638],[.786,.640]],.0055,...chrome,.012);
   if(hi)for(const x of [.480,.630])line(stern,[[x,.590],[x,.688]],.0045,...chrome,.012);
   if(hi)line(stern,[[0,.560],[.300,.560],[.300,.720],[.420,.736],[.780,.728]],.0050,shut,seal,.004);
   if(hi)blob(stern,[[-.150,.600,.690],[-.140,.596,.694],[.140,.596,.694],[.150,.600,.690]],ink,satin,.003,{n:close?8:4,across:3,r0:.004,r1:.004});
   if(hi)blob(stern,[[-.02,.360,.410],[.560,.360,.410],[.600,.368,.402]],deep,grille,.002,{n:close?8:4,across:2,r0:0,r1:.010});
   // ---- a bright line round the side window, which droops at its end, the post of the door ----
   {const W=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,B=.962;
    line(W,[[1.900,B-.010],[2.030,1.036],[2.190,T(2.190)-.014],[2.310,T(2.310)],...range(close?8:3,t=>{const d=mix(2.40,3.040,t);return [d,T(d)];}),[3.180,T(3.18)-.016],[3.300,1.180],[3.380,1.110],[3.415,1.046],[3.390,.996],[3.290,B+.010],[2.600,B],[1.900,B-.010]],!hi?.018:.010,...chrome,.007);
    if(hi)line(W,[[3.050,B],[3.040,1.10],[3.034,T(3.034)]],.0070,...chrome,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, a mouth at the front of each raised run, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.060,0],[.075,.300],[.130,.600]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.150,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.680],[LID+.004,0]],.0068,deep,seal,.004);
   if(hi)for(const s of [0,1])line(bonnet,[[1.034+s*.012,.180],[1.034+s*.012,.290]],.0110,deep,satin,.003);
   if(close)for(const s of [-1,1])line(bonnet,dense([[1.020,.235+s*.072],[1.200,.235+s*.076],[1.440,.235+s*.050]],.06),.0036,shut,seal,.003);
   if(hi)for(const x of [.560])drum([x,bonnet(.360,x)[1]+.004,.360],'y',[[.018,-.004],[.018,.004],[.008,.008],[.0005,.009]],...chrome,close?14:7);
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.625,x],[1.660,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.945,1.720],[.32,.975,1.800],[.06,1.010,1.880]],.0050,ink,satin,5);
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
 goat69:coupeBay(kit,api,{LID,EDGE,half:.640,high:.912,lip:9,D:.100,Y:-.055,start:.116,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const donor={shapes:SHAPES08E,wheels:WHEELS08E,features:features08e,openers:openers08e};
// The collectors' car of 2008 after its photographs: five-bladed wheels with the red line half way up the tyre, black glass, a broad plated rail under the doors, bright mouths on the lid.
export const pack=redrawn(donor,'goat69',{
 shape:{rake:-.012,arches:[[.402,.000,0,1],[.430,-.034,0,1]],cabin:{pillarless:true}},
 wheel:bare,drop:any(mirrors(1.78,2.02),pipes(4.4),post(3.00,3.08),tinted(RED),inside([.70,1.1,.245,.275,1.38,3.42]),(p,c)=>c[3]===4&&p.every(([x,y,d])=>x>.60&&y>.925&&y<.990&&d>1.86&&d<3.36)),
 after:several(rims('redline'),wall('#c02622',.735,.036),glazed('#0b0c0e',.95),grooves(.40),(ctx,{CHROME,steel,enamel})=>{
  const {bonnet,line,twin,hi,g,dz}=ctx;if(!hi)return;
  twin(()=>{g.box(.845,.236,dz(2.400),.075,.058,2.020,[.80,.81,.82],enamel);for(const e of [0,.012,.024])line(bonnet,[[1.022+e*1.2,.178],[1.022+e*1.2,.294]],.0120,steel,CHROME,.006+e*.35);});
 }),
});
