// The compact hardtop of 1968 in drag-strip trim, one of the 2011 Red Line Club releases, in the form of road11.js: flat sides,
// a pale upright roof with a hollowed back window, single round lamps, a big scoop that widens towards the nose. From photographs
// of the casting and its card, and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.610,.680,unit(d/1.5)),LID=1.420,L0=4.940;
const SEAM=[[1.600,.870],[1.510,.820],[1.500,.330],[1.520,.292],[2.760,.292],[2.786,.320],[2.800,.600],[2.800,.900]];

export const SHAPES11B={
 dart68:square({
  thin:true,front:.870,length:L0,fairing:.09,crisp:.010,clearance:.044,ownDoors:true,eye:.10,
  shoulder:[.080,.060],sill:.245,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.30);return [.080-.034*e-.026*b,.060-.024*e-.018*b];},
  arches:[[.378,.010,0,1],[.392,.010,0,1]],
  body:[[0,.800,.782,.812],[.05,.816,.798,.832],[.20,.838,.822,.850],[.50,.862,.846,.866],[1.00,.888,.872,.876],[1.45,.914,.890,.878],[2.10,.918,.896,.878],[2.70,.920,.902,.880],[3.10,.924,.912,.882],[3.60,.932,.926,.882],[4.10,.936,.930,.874],[4.50,.930,.920,.858],[4.80,.914,.900,.838],[L0,.898,.882,.822]],
  nose:[[.300,.100],[.380,.060],[.460,.024],[.540,.006],[.640,0],[.740,.004],[.800,.022]],
  tail:[[.330,.150],[.410,.090],[.500,.050],[.600,.026],[.700,.010],[.800,0],[.900,.012]],
  sweep:[.050,.045],
  roof:[[1.560,.976],[1.720,1.090],[1.880,1.198],[2.010,1.270],[2.160,1.296],[2.420,1.308],[2.700,1.306],[2.920,1.288],[3.140,1.232],[3.380,1.142],[3.620,1.050],[3.800,.988],[3.880,.962]],pull:.045,
  cabin:{a:1.520,b:2.010,c:3.060,d:3.860,base:.735,roof:.560,door:2.796,quarter:3.260,drop:.620,crown:.024,round:.070,blend:.16,margin:[.900,.720],trim:.010,header:.070,frit:.900,paint:'#c9ccd0'},
  seat:2.46,trimming:['#17181b','#24262b'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a flat lid with a shallow middle panel; a straight edge along each wing
   return yc+(yh-yc)*f*f+.006*(1-smooth((x-.440)/.030))*smooth((d-.2)/.1)*(1-smooth((d-LID+.10)/.10))+.008*bump(x-.800,.05)*smooth((d-.1)/.2);
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a flat slab with one long crease under the belt, drawn in at the foot; a slim lip round each opening
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.010*smooth((.060-q)/.045)*smooth((top-.010-y)/.08));});
   return w-.004-.034*unit((y-.735)/.17)**1.4-.044*smooth((.48-y)/.24)-.008*bump(y-.60,.10)+o;
  },
  hem:(d,open)=>Math.max(open,d<.52?mix(.330,.255,smooth(d/.50)):d>4.50?mix(.255,.370,smooth((d-4.50)/.56)):.245),floor:d=>d<.52?.320:d>4.6?.370:.240,
 },{nose:[.842,.838,.862],tail:[.896,.892,.862],face:[[0,.96,.510,.760,-.028]],edge:[.060,.045]}),
};
export const WHEELS11B={
 // five broad spokes in a deep polished dish
 dart68:{polished:true,count:5,width:.0340,lip:.028,twist:0,dish:.030,taper:[1.0,1.05,1.2,1.4],caliper:'#1c1d20',cap:'#3a3c40'},
};

export function features11b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 dart68(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: one dark band from lamp to lamp behind bright bars, a plated frame, the lamps in square plates, a straight bumper ----
   blob(prow,[[-.02,.584,.740],[.520,.584,.740],[.532,.590,.734]],coal,satin,.003,{n,across:4,r0:0,r1:.008});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=mix(.600,.724,j/(close?5:2));line(prow,[[0,y],[.260,y],[.526,y]],close?.0042:.007,[.50,.51,.53],METAL,.012);}
   if(hi)for(const x of [.180,.360])line(prow,[[x,.588],[x,.736]],.0060,[.50,.51,.53],METAL,.014);
   if(hi)blob(prow,[[-.02,.640,.686],[.110,.640,.686],[.120,.646,.680]],...chrome,.018,{n:close?6:3,across:2,r0:0,r1:.006});
   blob(prow,[[.540,.580,.744],[.552,.572,.752],[.764,.576,.748],[.778,.586,.738]],[.46,.47,.49],METAL,.004,{n:close?10:5,across:3,r0:.010,r1:.012,rim:!hi?null:[.009,...chrome,.018]});
   disc(prow,.656,.662,.008,!hi?[[.082,.0005,.006,clear,LENS]]:close?[[.090,.082,.006,...chrome],[.082,.072,.018,...chrome],[.072,.038,.010,clear,LENS],[.038,.0005,.020,clear,LENS]]:[[.088,.074,.012,...chrome],[.074,.0005,.012,clear,LENS]]);
   if(hi)for(const y of [.572,.752])line(prow,[[0,y],[.300,y],[.560,y],[.770,y]],.0075,...chrome,.014);
   {const P=[[0,.496,.042],[.200,.496,.042],[.420,.495,.042],[.620,.494,.042],[.740,.496,.040],[.800,.504,.034],[.828,.520,.026]];loop(prow,hi?dense(P,close?.08:.2).map(([x,y],i,a)=>[x,y,mix(.042,.026,smooth((i/(a.length-1)-.8)/.2))]):P.filter((_,i)=>i%2===0),.046,false);}
   if(hi)blob(prow,[[.520,.386,.434],[.532,.380,.440],[.700,.382,.440],[.712,.388,.434]],amber,LENS,.008,{n:8,across:2,r0:.008,r1:.008,rim:[.005,...chrome,.010]});
   if(hi)blob(prow,[[-.02,.352,.420],[.420,.352,.420],[.440,.358,.414]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.008});
   // ---- tail: an oblong lamp a side in a dark band across the panel, a straight plated bumper ----
   blob(stern,[[-.02,.660,.800],[.750,.660,.800],[.768,.668,.790]],coal,satin,.003,{n,across:3,r0:0,r1:.010,rim:!hi?null:[.008,...chrome,.012]});
   blob(stern,[[.330,.680,.780],[.342,.674,.786],[.730,.674,.786],[.742,.680,.780]],ruby,LIGHT,.010,{n:close?12:6,across:close?4:2,r0:.008,r1:.008,rim:!hi?null:[.007,...chrome,.016]});
   if(hi)blob(stern,[[.490,.692,.768],[.498,.688,.772],[.572,.688,.772],[.580,.692,.768]],clear,LENS,.015,{n:4,across:2,r0:.005,r1:.005});
   {const P=[[0,.520,.046],[.300,.520,.046],[.600,.520,.046],[.760,.524,.044],[.818,.540,.030]];loop(stern,hi?dense(P,close?.08:.2).map(([x,y],i,a)=>[x,y,mix(.046,.030,smooth((i/(a.length-1)-.8)/.2))]):P,.046,true);}
   if(hi)line(stern,[[0,.850],[.420,.850],[.740,.846]],.0050,shut,seal,.004);
   // ---- bright lines: round the side window, along the belt to the tail, down the edge of the pale roof ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.028,B=.940;
    line(P,[[1.700,B-.006],[1.810,1.020],[1.960,T(1.960)-.014],[2.090,T(2.090)],...range(close?6:3,t=>{const d=mix(2.18,2.800,t);return [d,T(d)];}),[2.900,T(2.90)-.030],[3.080,1.080],[3.230,.990],[3.260,B+.006],[3.200,B-.002],[2.500,B-.004],[1.700,B-.006]],!hi?.018:.010,...chrome,.007);
    if(hi)line(P,[[2.830,B],[2.815,1.10],[2.806,T(2.806)]],.0070,...chrome,.006);
    if(!far)line(P,[[3.260,B-.004],[3.480,B-.002],[3.660,B]],.0075,...chrome,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.090,0],[.090,.540]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.110,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.640],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)drum([.500,bonnet(.200,.500)[1]+.004,.200],'y',[[.018,-.004],[.018,.004],[.008,.008],[.0005,.009]],...chrome,close?14:7);
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.455,x],[1.492,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.935,1.530],[.32,.965,1.610],[.06,1.000,1.690]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[3.960,0],[3.960,.600],[4.000,.660],[4.860,.630]],.14),.0044,shut,seal,.004);
   // ---- flank: door, the flush handle in its cup, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.580,.776,.806],[2.590,.772,.810],[2.720,.772,.810],[2.730,.776,.806]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});if(close)blob(side,[[2.600,.784,.798],[2.700,.784,.798]],deep,satin,.010,{n:5,across:2,r0:.006,r1:.006});
   for(const [a,b,c] of [[.180,.290,amber],[4.560,4.670,ruby]])if(hi)blob(side,[[a,.500,.530],[a+.010,.496,.534],[b-.010,.496,.534],[b,.500,.530]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   if(hi)line(side,[[1.300,.268],[2.2,.266],[3.250,.268]],.0100,...chrome,.004);
   if(hi){rod([[.760,.895,1.720],[.830,.905,1.705],[.890,.935,1.690]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.675+v),x:.900,w:.116*k,top:.950+.044*k,bot:.950-.044*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.300,4.780],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
   // ---- the scoop: narrow at the back, wide and tall at the front, a dark mouth in a thick edge ----
   {const D0=.560,D1=1.240,X=d=>mix(.390,.235,unit((d-D0)/(D1-D0))),H=d=>.088*(1-unit((d-D0-.05)/(D1-D0-.05)))**.8+.008,top=(d,x)=>bonnet(d,x)[1],ds=(close?[0,.02,.06,.15,.3,.45,.6,.75,.9,1]:hi?[0,.06,.3,.6,1]:[0,.5,1]).map(t=>mix(D0,D1,t));
    const sec=close?[[1.10,0],[1.02,.45],[.985,.80],[.95,.95],[.88,1],[.60,1.02],[.30,1.03],[0,1.03]]:[[1.10,0],[.96,.92],[.6,1.02],[0,1.03]];
    grid(g,ds.map(d=>sec.map(([k,h])=>[X(d)*k,top(d,X(d)*k)-.004+(H(d)+.004)*h,dz(d)])),paint,PAINT,true);
    const ring=(k,l)=>sec.map(([x,h])=>[X(D0)*x*(x>1?1:k),top(D0,X(D0)*x)-.004+(H(D0)+.004)*(h?h*k+.0:.12*(1-k)*8),dz(D0+l)]);
    grid(g,[ring(1,0),ring(.90,0),ring(.88,.030)],paint,PAINT,true);grid(g,[ring(.88,.030),sec.map(([x])=>[X(D0)*x*.8,top(D0,0)+.012,dz(D0+.03)])],deep,grille,true);
    if(hi)for(const x of [.080,.170])line((d,v,l)=>{const p=[v*X(d)/X(D0),0,0];return [p[0],top(d,p[0])+H(d)*1.02+l,dz(d)];},[[.62,x],[.90,x],[1.16,x]],.0050,shut,seal,.002);}
  });
  if(!far){
   box(0,.240,2.560,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.420,stern(0,.420,.018)[2],1,'SLAB 68',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers11b(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 dart68:coupeBay(kit,api,{LID,EDGE,half:.610,high:.884,lip:9,D:.060,Y:-.068,start:.096,shelf:-.050,also:(x,y,d,{bonnet})=>Math.abs(x)<.45&&d>.545&&d<1.255&&y>bonnet(d,Math.abs(x))[1]+.001}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES11B,wheels:WHEELS11B,features:features11b,openers:openers11b};
