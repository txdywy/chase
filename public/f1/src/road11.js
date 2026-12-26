// The muscle coupe of 1971, one of the 2011 Red Line Club releases, in the form of road11.js: four round lamps and a split
// grille, eyebrows over the wheels, a side window drawn out to an oval point, a white spoiler across the deck, two mouths in the
// bonnet. From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {square} from './muscle-lines.js?v=1';
import {RED,any,bare,glazed,grooves,mirrors,pipes,post,redrawn,rims,several,tinted,wall} from './roadhouse.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.640,.720,unit(d/1.5)),LID=1.600,L0=5.120;
const SEAM=[[1.790,.880],[1.690,.820],[1.680,.330],[1.700,.292],[3.000,.292],[3.026,.320],[3.040,.600],[3.040,.900]];

export const SHAPES11={
 olds442:square({
  thin:true,front:.985,length:L0,fairing:.12,crisp:.012,clearance:.044,ownDoors:true,eye:.10,
  shoulder:[.130,.090],sill:.245,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.34);return [.130-.070*e-.060*b,.090-.050*e-.040*b];},
  arches:[[.402,.012,0,1],[.402,.012,0,1]],
  body:[[0,.770,.744,.830],[.05,.796,.766,.866],[.20,.826,.796,.904],[.50,.856,.828,.930],[1.00,.886,.858,.944],[1.60,.922,.880,.944],[2.10,.926,.888,.940],[2.70,.926,.900,.944],[3.10,.932,.926,.956],[3.50,.946,.956,.966],[3.90,.956,.962,.966],[4.30,.952,.944,.952],[4.70,.930,.914,.930],[5.00,.900,.876,.900],[L0,.872,.846,.874]],
  nose:[[.300,.130],[.380,.080],[.460,.040],[.560,.012],[.660,0],[.730,.010],[.780,.030]],
  tail:[[.330,.150],[.410,.080],[.500,.030],[.600,.006],[.700,0],[.800,.012],[.880,.034]],
  sweep:[.120,.080],
  roof:[[1.770,.990],[1.960,1.112],[2.140,1.222],[2.280,1.284],[2.440,1.310],[2.700,1.322],[2.960,1.318],[3.200,1.298],[3.450,1.250],[3.720,1.172],[3.980,1.088],[4.180,1.020],[4.300,.976]],pull:.085,
  cabin:{a:1.710,b:2.270,c:3.340,d:4.360,base:.780,roof:.570,door:3.036,quarter:3.400,drop:.450,crown:.028,round:.130,blend:.24,margin:[.920,.800],trim:.010,header:.080,frit:.900},
  seat:2.66,trimming:['#cfcabb','#b4ae9e'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // two raised runs down the lid, each with a mouth at its front end
   const on=smooth((d-.300)/.030)*(1-smooth((d-LID+.10)/.10));
   return yc+(yh-yc)*f*f+on*.030*smooth((x-.075)/.040)*(1-smooth((x-.410)/.050))+.007*bump(x-.840,.06)*smooth((d-.1)/.2)*(1-smooth((d-1.8)/.4));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // an eyebrow over each wheel that dies away along the flank
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.026*smooth((.150-q)/.120)*smooth((top-.010-y)/.10));});
   return w-.014-.050*smooth((.46-y)/.24)-.020*unit((y-.70)/.22)**2-.010*bump(y-.56,.16)+o;
  },
  hem:(d,open)=>Math.max(open,d<.52?mix(.330,.255,smooth(d/.50)):d>4.50?mix(.255,.370,smooth((d-4.50)/.56)):.245),floor:d=>d<.52?.320:d>4.6?.370:.240,
 },{nose:[.806,.820,.895],tail:[.862,.872,.900],sweep:[.060,.050],edge:[.095,.072],face:[[.14,.96,.500,.710,-.028]]}),
};
export const WHEELS11={
 // six broad spokes in a polished dish
 olds442:{polished:true,count:6,width:.0300,lip:.024,twist:0,dish:.024,taper:[1.0,1.1,1.25,1.4],caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features11(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022],milk=[.80,.78,.71];
 return {
 olds442(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: two dark grilles with bright bars, a body-coloured nose between them, paired lamps on bright plates, a bumper ----
   blob(prow,[[.070,.560,.716],[.090,.548,.726],[.470,.548,.722],[.486,.556,.712]],coal,satin,.003,{n,across:4,r0:.012,r1:.012,rim:!hi?null:[.011,...chrome,.018]});
   if(hi)for(let j=0;j<(hero?13:close?10:6);j++){const x=mix(.100,.462,j/(hero?12:close?9:5));line(prow,[[x,.556],[x,.716]],close?.0042:.006,[.50,.51,.53],METAL,.012);}
   if(hi)line(prow,[[.080,.636],[.280,.636],[.478,.634]],.0075,...chrome,.018);
   blob(prow,[[.494,.556,.716],[.510,.546,.724],[.800,.548,.716],[.826,.560,.700]],[.40,.41,.43],METAL,.004,{n:close?12:6,across:3,r0:.012,r1:.014,rim:!hi?null:[.010,...chrome,.016]});
   for(const [x,r] of [[.582,.072],[.738,.070]])disc(prow,x,.634,.008,!hi?[[r,.0005,.006,clear,LENS]]:close?[[r+.010,r+.002,.004,...chrome],[r+.002,r-.008,.014,...chrome],[r-.008,r*.5,.006,clear,LENS],[r*.5,.0005,.014,clear,LENS]]:[[r+.006,r-.006,.010,...chrome],[r-.006,.0005,.010,clear,LENS]]);
   {const P=[[0,.492,.036],[.200,.490,.036],[.420,.486,.038],[.620,.486,.040],[.780,.492,.040],[.850,.510,.036],[.880,.540,.028]];loop(prow,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.038,.026,smooth((i/(a.length-1)-.75)/.25))]):P.filter((_,i)=>i%2===0),.044,false);}
   if(hi)blob(prow,[[.500,.384,.430],[.516,.378,.436],[.690,.380,.436],[.706,.388,.430]],amber,LENS,.008,{n:8,across:2,r0:.008,r1:.008,rim:[.005,...chrome,.010]});
   if(hi)blob(prow,[[-.02,.350,.424],[.400,.350,.424],[.430,.358,.416]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.010});
   // ---- tail: four upright lamps a side standing in a plated bumper ----
   blob(stern,[[-.02,.440,.600],[.760,.440,.600],[.830,.456,.584]],...chrome,.034,{n,across:hi?6:3,r0:0,r1:.040,rim:!hi?null:[.016,...chrome,.012]});
   for(let j=0;j<4;j++){const a=.450+j*.086;blob(stern,[[a,.500,.716],[a+.010,.492,.724],[a+.044,.492,.724],[a+.054,.500,.716]],ruby,LIGHT,.040,{n:close?6:3,across:close?6:3,r0:.010,r1:.010,rim:!hi?null:[.009,...chrome,.044]});}
   if(hi)line(stern,[[0,.800],[.420,.800],[.780,.794]],.0050,shut,seal,.004);
   if(hi)blob(stern,[[-.150,.640,.740],[-.140,.636,.744],[.140,.636,.744],[.150,.640,.740]],ink,satin,.003,{n:close?8:4,across:3,r0:.004,r1:.004});
   // ---- a bright line round the oval side window, the post of the door ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,B=.952;
    line(P,[[1.960,B-.010],[2.080,1.026],[2.230,T(2.230)-.016],[2.360,T(2.360)],...range(close?8:3,t=>{const d=mix(2.45,3.060,t);return [d,T(d)];}),[3.200,T(3.20)-.020],[3.320,1.160],[3.390,1.090],[3.420,1.030],[3.390,.985],[3.300,B+.006],[2.600,B-.004],[1.960,B-.010]],!hi?.018:.010,...chrome,.007);
    if(hi)line(P,[[3.050,B],[3.040,1.10],[3.034,T(3.034)]],.0070,...chrome,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, a mouth at the front of each raised run, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.110,0],[.110,.560]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.130,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.680],[LID+.004,0]],.0068,deep,seal,.004);
   if(hi)for(const s of [0,1])line(bonnet,[[.306+s*.014,.110],[.306+s*.014,.390]],.0110,deep,satin,.003);
   if(hi)for(const x of [.560])drum([x,bonnet(.300,x)[1]+.004,.300],'y',[[.018,-.004],[.018,.004],[.008,.008],[.0005,.009]],...chrome,close?14:7);
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.640,x],[1.680,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.945,1.720],[.32,.975,1.800],[.06,1.010,1.880]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[4.430,0],[4.430,.660],[4.470,.710],[5.040,.680]],.14),.0044,shut,seal,.004);
   // ---- flank: door, the flush handle in its cup, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.830,.790,.838],[2.844,.784,.844],[2.960,.784,.844],[2.974,.790,.838]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});if(close)blob(side,[[2.852,.798,.820],[2.952,.798,.820]],deep,satin,.010,{n:5,across:2,r0:.006,r1:.006});
   for(const [a,b,c] of [[.280,.400,amber],[4.740,4.860,ruby]])if(hi)blob(side,[[a,.500,.530],[a+.010,.496,.534],[b-.010,.496,.534],[b,.500,.530]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   if(hi)line(side,[[1.440,.268],[2.4,.266],[3.380,.268]],.0100,...chrome,.004);
   if(hi){rod([[.800,.895,1.950],[.880,.905,1.935],[.945,.935,1.920]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.905+v),x:.955,w:.116*k,top:.950+.044*k,bot:.950-.044*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.300,4.960],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
   // ---- the white spoiler across the deck ----
   if(!S.plain){const X=.640,top=(d,x)=>bonnet(d,x)[1],sec=close?[[4.560,-.004],[4.566,.040],[4.590,.062],[4.700,.078],[4.790,.092],[4.806,.088],[4.808,.070],[4.800,-.004]]:[[4.560,0],[4.580,.058],[4.800,.092],[4.804,0]],xs=[0,.25,.5,.75,.94,1].map(k=>k*X);
    grid(g,sec.map(([d,h])=>xs.map(x=>[x,top(d,x)+h,dz(d)])),milk,enamel,true);grid(g,[sec.map(([d,h])=>[X,top(d,X)+h,dz(d)]),sec.map(([d])=>[X,top(d,X)-.004,dz(d)])],milk,enamel,true);}
  });
  if(!far){
   box(0,.240,2.560,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.420,stern(0,.420,.018)[2],1,'OVAL 71',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers11(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 olds442:coupeBay(kit,api,{LID,EDGE,half:.640,high:.898,lip:9,D:.100,Y:-.055,start:.116,shelf:-.050}),
 };
}

// The coupe as the castings of other series start from it.
export const donor={shapes:SHAPES11,wheels:WHEELS11,features:features11,openers:openers11};
// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted): the convention car of 2011 after its
// photographs, nose down on small and big tyres, five-bladed wheels, a pale cabin behind clear glass, no mirrors or pipes.
export const pack=redrawn(donor,'olds442',{
 shape:{columns:14,rake:-.016,arches:[[.402,.004,0,1],[.440,-.040,0,1]],trimming:['#e9e5d6','#d8d3c2',true],cabin:{pillarless:true}},
 wheel:bare,drop:any(mirrors(1.78,2.02),pipes(4.4),tinted(RED),post(3.00,3.08)),
 after:several(rims('redline',{c:'#f1f2f2'}),wall('#d3252b',.745,.040),glazed('#c9c5b4',.85),grooves(.36)),
});
