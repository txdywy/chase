// The street racer on the coupe of 1970, a gift car of the 2011 Red Line Club, in the form of road11.js: a long fast roof, a thick
// silver frame round the side window and round each wheel, the throttle box of a blower standing through the bonnet. From
// photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const HAT=.930,EDGE=d=>mix(.640,.720,unit(d/1.5)),LID=1.560,L0=4.970;
const SEAM=[[1.750,.880],[1.650,.820],[1.640,.330],[1.660,.292],[2.880,.292],[2.906,.320],[2.920,.600],[2.920,.900]];

export const SHAPES11C={
 ssexpress:square({
  thin:true,front:.930,length:L0,fairing:.12,crisp:.012,clearance:.044,ownDoors:true,eye:.10,
  shoulder:[.130,.090],sill:.245,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.34);return [.130-.070*e-.060*b,.090-.050*e-.040*b];},
  arches:[[.398,.012,0,1],[.410,.012,0,1]],
  body:[[0,.770,.750,.846],[.05,.796,.774,.872],[.20,.828,.804,.900],[.50,.862,.840,.924],[1.00,.892,.868,.934],[1.56,.924,.884,.934],[2.10,.926,.890,.930],[2.70,.926,.900,.934],[3.10,.934,.930,.950],[3.50,.950,.958,.958],[3.90,.956,.962,.956],[4.30,.946,.940,.938],[4.70,.920,.904,.910],[4.90,.896,.876,.886],[L0,.874,.850,.864]],
  nose:[[.300,.120],[.380,.070],[.460,.030],[.540,.008],[.640,0],[.720,.008],[.770,.026]],
  tail:[[.330,.140],[.410,.070],[.500,.024],[.600,.004],[.700,0],[.800,.012],[.880,.030]],
  sweep:[.080,.070],
  roof:[[1.740,.985],[1.920,1.104],[2.100,1.214],[2.240,1.276],[2.400,1.302],[2.660,1.314],[2.920,1.308],[3.160,1.282],[3.420,1.226],[3.700,1.142],[3.960,1.058],[4.140,1.004],[4.240,.972]],pull:.085,
  cabin:{a:1.680,b:2.230,c:3.280,d:4.300,base:.780,roof:.575,door:2.916,quarter:3.190,drop:.100,crown:.028,round:.120,blend:.24,margin:[.920,.800],trim:.010,header:.080,frit:.900},
  seat:2.60,trimming:['#17181b','#24262b'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a domed panel down the middle of the lid
   const on=smooth((d-.260)/.20)*(1-smooth((d-LID+.10)/.10));
   return yc+(yh-yc)*f*f+on*.024*(1-smooth((x-.300)/.110))+.007*bump(x-.830,.06)*smooth((d-.1)/.2)*(1-smooth((d-1.8)/.4));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // round flanks with a soft swell over each wheel
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.016*smooth((.110-q)/.090)*smooth((top-.010-y)/.10));});
   return w-.010-.054*smooth((.46-y)/.24)-.024*unit((y-.70)/.22)**2-.006*bump(y-.60,.16)+o;
  },
  hem:(d,open)=>Math.max(open,d<.52?mix(.330,.255,smooth(d/.50)):d>4.50?mix(.255,.370,smooth((d-4.50)/.56)):.245),floor:d=>d<.52?.320:d>4.6?.370:.240,
 },{nose:[.832,.822,.900],tail:[.880,.872,.900],sweep:[.050,.050],edge:[.095,.072],face:[[0,.96,.520,.740,-.030]]}),
};
export const WHEELS11C={
 // six broad spokes in a polished dish
 ssexpress:{polished:true,count:6,width:.0300,lip:.024,twist:0,dish:.024,taper:[1.0,1.1,1.25,1.4],caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features11c(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022],silver=[.70,.71,.73],brushed=C(.34,.55,.35),brass=[.62,.30,.13],plated=C(.16,.90,.45);
 return {
 ssexpress(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: a wide dark grille split by one bright bar, paired lamps inside the same frame, a plated bumper ----
   blob(prow,[[-.02,.556,.722],[.800,.556,.718],[.832,.572,.700]],coal,satin,.003,{n,across:4,r0:0,r1:.016,rim:!hi?null:[.011,...chrome,.018]});
   if(hi)for(let j=0;j<(close?7:4);j++){const y=mix(.574,.704,j/(close?6:3));line(prow,[[0,y],[.240,y],[.490,y]],close?.0032:.005,[.34,.35,.37],METAL,.010);}
   if(close)for(let j=0;j<9;j++){const x=.030+j*.056;line(prow,[[x,.562],[x,.716]],.0022,[.26,.27,.29],METAL,.009);}
   if(hi)line(prow,[[0,.640],[.250,.640],[.494,.640]],.0110,...chrome,.018);
   if(hi)blob(prow,[[-.02,.616,.664],[.070,.616,.664],[.080,.622,.658]],ink,gloss,.022,{n:close?6:3,across:2,r0:0,r1:.008,rim:[.004,...chrome,.024]});
   for(const [x,r] of [[.586,.070],[.742,.070]])disc(prow,x,.638,.008,!hi?[[r,.0005,.006,clear,LENS]]:close?[[r+.010,r+.002,.004,...chrome],[r+.002,r-.008,.014,...chrome],[r-.008,r*.5,.006,clear,LENS],[r*.5,.0005,.014,clear,LENS]]:[[r+.006,r-.006,.010,...chrome],[r-.006,.0005,.010,clear,LENS]]);
   {const P=[[0,.482,.044],[.200,.482,.044],[.420,.480,.045],[.620,.480,.045],[.780,.484,.044],[.846,.500,.038],[.876,.524,.028]];loop(prow,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.045,.026,smooth((i/(a.length-1)-.8)/.2))]):P.filter((_,i)=>i%2===0),.046,false);}
   if(hi)blob(prow,[[.480,.466,.496],[.490,.462,.500],[.640,.462,.500],[.650,.466,.496]],amber,LENS,.050,{n:8,across:2,r0:.008,r1:.008,rim:[.005,...chrome,.052]});
   if(hi)blob(prow,[[-.02,.340,.410],[.400,.340,.410],[.430,.348,.402]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.010});
   // ---- tail: a deep plated bumper with an oblong lamp let into it on each side, a dark panel above ----
   blob(stern,[[-.02,.450,.630],[.780,.450,.630],[.840,.468,.612]],...chrome,.034,{n,across:hi?6:3,r0:0,r1:.040,rim:!hi?null:[.016,...chrome,.012]});
   blob(stern,[[.420,.512,.592],[.432,.506,.598],[.748,.506,.598],[.760,.512,.592]],ruby,LIGHT,.040,{n:close?10:5,across:close?5:3,r0:.012,r1:.012,rim:!hi?null:[.009,...chrome,.044]});
   if(hi)for(const x of [.530,.640])line(stern,[[x,.510],[x,.594]],.0050,...chrome,.046);
   if(hi)blob(stern,[[-.02,.690,.790],[.700,.690,.788],[.740,.700,.776]],ink,satin,.003,{n:close?10:5,across:3,r0:0,r1:.014,rim:[.005,...chrome,.006]});
   // ---- thick silver frames: round the side window and over each wheel ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.034,B=.956;
    line(P,[[1.930,B-.006],[2.050,1.026],[2.200,T(2.200)-.014],[2.330,T(2.330)],...range(close?8:3,t=>{const d=mix(2.42,3.000,t);return [d,T(d)];}),[3.110,T(3.11)-.014],[3.166,1.160],[3.180,1.080],[3.170,1.000],[3.110,B+.004],[2.600,B-.002],[1.930,B-.006]],!hi?.026:.0185,silver,brushed,.009);
    if(hi)line(P,[[2.930,B],[2.920,1.10],[2.914,T(2.914)]],.0080,ink,satin,.006);
    for(const [h,q] of [[A,.424],[Z,.436]])line(side,range(close?26:hi?14:7,t=>{const a=mix(-1.36,1.36,t);return [h+q*Math.sin(a),(h===A?G.rF:G.rR)+q*Math.cos(a)];}),!hi?.024:.0190,silver,brushed,.007);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, the dark hole the blower stands in, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.110,0],[.110,.560]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.130,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.680],[LID+.004,0]],.0068,deep,seal,.004);
   {const h=(d,x,l)=>{const [a,b,c]=bonnet(d,x);return [a,b+l,c];};grid(g,[1,.0001].map(k=>range(hi?12:5,t=>{const a=-Math.PI/2+t*Math.PI;return h(HAT+.170*k*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.5,.140*k*Math.max(0,Math.cos(a))**.5,.004);})),deep,satin,true);}
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.595,x],[1.635,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.945,1.690],[.32,.975,1.770],[.06,1.010,1.850]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[4.380,0],[4.380,.650],[4.420,.700],[4.890,.670]],.14),.0044,shut,seal,.004);
   // ---- flank: door, the flush handle in its cup, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.700,.790,.838],[2.714,.784,.844],[2.850,.784,.844],[2.864,.790,.838]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});if(close)blob(side,[[2.722,.798,.820],[2.842,.798,.820]],deep,satin,.010,{n:5,across:2,r0:.006,r1:.006});
   for(const [a,b,c] of [[.250,.370,amber],[4.700,4.820,ruby]])if(hi)blob(side,[[a,.500,.530],[a+.010,.496,.534],[b-.010,.496,.534],[b,.500,.530]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   if(hi)line(side,[[1.390,.268],[2.4,.266],[3.310,.268]],.0100,...chrome,.004);
   if(hi){rod([[.790,.895,1.900],[.870,.905,1.885],[.935,.935,1.870]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.855+v),x:.945,w:.116*k,top:.950+.044*k,bot:.950-.044*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.300,4.840],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
   // ---- the blower's throttle box, which stays with the engine: a copper-coloured case with three round mouths, a scoop's lip ----
   {const y0=.715,y1=1.122,w=.112,l=.140; // (the case is one tall panel: what lies close to the lid would rise with it)
    [[y0,.88],[y1-.002,.88],null,[y1-.082,.88],[y1-.076,1.06],[y1-.006,1.06],[y1,1.0]].reduce((a,q)=>(q?a.at(-1).push(q):a.push([]),a),[[]]).forEach(rows=>grid(g,rows.map(([y,k])=>range(hi?10:4,t=>{const a=-Math.PI/2+t*Math.PI;return [w*k*Math.max(0,Math.cos(a))**.35,y,dz(HAT+l*k*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.35)];})),brass,plated,true));
    grid(g,[0,1].map(q=>range(hi?10:4,t=>{const a=-Math.PI/2+t*Math.PI;return [w*(1-q)*Math.max(0,Math.cos(a))**.35,y1-.004*q,dz(HAT+l*(1-q)*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.35)];})),brass,plated,true);
    if(hi)for(const y of [y1-.096,y1-.112,y1-.128].slice(0,close?3:1))grid(g,[0,1].map(q=>range(10,t=>{const a=-Math.PI/2+t*Math.PI;return [w*.93*Math.max(0,Math.cos(a))**.35,y-q*.012,dz(HAT+l*.93*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.35)];})),...chrome,true);
    if(hi)for(const d of [-.080,0,.080])for(const [r,h,c,m] of [[.036,.012,...chrome],[.029,.014,deep,grille]])drum([.052,y1,HAT+d],'y',[[r,-.006],[r,h],[.0005,h+(c===deep?.001:0)]],c,m,close?16:8);}
  });
  if(!far){
   box(0,.240,2.560,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.420,stern(0,.420,.018)[2],1,'XPRS 70',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers11c(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 ssexpress:coupeBay(kit,api,{LID,EDGE,half:.640,high:.898,lip:9,D:.080,Y:-.055,start:.116,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES11C,wheels:WHEELS11C,features:features11c,openers:openers11c};
