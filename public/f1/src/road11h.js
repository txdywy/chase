// The muscle coupe of 1967 under a black roof, given to the guests of a dinner for the Red Line Club in 2011, in the form of
// road11.js: lamps set apart with the small ones between them, upright tail lamps, a deep-set back window, bulbs of gold along
// the sills and stars over the wheels. From photographs of the casting and published dimensions; no scans, third-party meshes
// or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.640,.710,unit(d/1.4)),LID=1.500,L0=5.030;
const SEAM=[[1.630,.880],[1.570,.820],[1.560,.380],[1.580,.342],[2.830,.342],[2.856,.370],[2.870,.600],[2.870,.930]];

export const SHAPES11H={
 olds67:square({
  thin:true,front:.880,length:L0,fairing:.12,crisp:.012,clearance:.044,ownDoors:true,eye:.10,
  shoulder:[.130,.090],sill:.290,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.34);return [.130-.070*e-.060*b,.090-.050*e-.040*b];},
  arches:[[.392,.012,0,1],[.412,.012,0,1]],
  body:[[0,.800,.786,.850],[.05,.830,.812,.878],[.20,.862,.842,.908],[.50,.886,.872,.930],[1.00,.906,.892,.942],[1.50,.920,.904,.942],[2.10,.920,.900,.936],[2.60,.922,.900,.932],[2.90,.938,.912,.938],[3.20,.968,.936,.950],[3.60,.978,.952,.956],[4.00,.976,.958,.954],[4.40,.966,.950,.940],[4.80,.950,.930,.916],[4.95,.936,.916,.900],[L0,.922,.902,.884]],
  nose:[[.330,.130],[.400,.080],[.480,.040],[.580,.014],[.690,0],[.760,.010],[.810,.030]],
  tail:[[.350,.150],[.430,.080],[.520,.030],[.640,.004],[.740,0],[.840,.010],[.930,.030]],
  sweep:[.090,.050],
  roof:[[1.630,.965],[1.800,1.070],[1.960,1.178],[2.090,1.254],[2.240,1.296],[2.480,1.318],[2.740,1.322],[2.980,1.306],[3.220,1.262],[3.480,1.192],[3.740,1.108],[3.960,1.030],[4.080,.984]],pull:.080,
  cabin:{a:1.580,b:2.110,c:3.050,d:4.130,base:.780,roof:.575,door:2.866,quarter:3.200,drop:.360,crown:.028,round:.100,blend:.22,margin:[.920,.780],trim:.010,header:.070,frit:.920},
  seat:2.50,trimming:['#17181b','#24262b'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a low dome between two flat runs, a crease along the top of each wing
   const on=smooth((d-.200)/.30)*(1-smooth((d-LID+.08)/.10));
   return yc+(yh-yc)*f*f+on*.016*(1-smooth((x-.340)/.070))+.008*bump(x-.850,.05)*smooth((d-.1)/.2)*(1-smooth((d-1.7)/.4));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // flat flanks under one line that runs the whole length, soft round lips over the wheels
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.026*smooth((.090-q)/.070)*smooth((top-.030-y)/.10));});
   return w-.012-.030*unit((y-(top-.075))/.075)**1.5-.044*smooth((.52-y)/.24)-.008*bump(y-.56,.14)+o;
  },
  hem:(d,open)=>Math.max(open,d<.50?mix(.360,.300,smooth(d/.48)):d>4.40?mix(.300,.390,smooth((d-4.40)/.55)):.290),floor:d=>d<.50?.350:d>4.5?.390:.280,
 },{nose:[.822,.822,.900],tail:[.900,.900,.905],sweep:[.050,.045],edge:[.085,.065],face:[[0,.96,.500,.730,-.030]]}),
};
export const WHEELS11H={
 // five plated spokes between round windows
 olds67:{polished:true,count:5,width:.0400,lip:.026,twist:0,dish:.024,taper:[.92,.80,.92,1.5],caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features11h(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022],milk=[.80,.78,.71];
 return {
 olds67(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: a dark grille of upright bars in two halves, on each side two lamps set apart with the small one between them ----
   blob(prow,[[-.02,.588,.728],[.360,.588,.728],[.376,.596,.720]],coal,satin,.003,{n,across:4,r0:0,r1:.012,rim:!hi?null:[.009,...chrome,.014]});
   if(hi)for(let j=0;j<(close?11:6);j++){const x=mix(.050,.352,j/(close?10:5));line(prow,[[x,.594],[x,.722]],close?.0040:.006,[.42,.43,.45],METAL,.011);}
   if(hi)blob(prow,[[-.02,.596,.720],[.022,.596,.720],[.030,.606,.710]],...chrome,.016,{n:close?6:3,across:2,r0:0,r1:.008});
   blob(prow,[[.386,.576,.734],[.400,.570,.742],[.820,.570,.734],[.844,.584,.718]],[.42,.43,.45],METAL,.004,{n:close?14:6,across:3,r0:.012,r1:.014,rim:!hi?null:[.009,...chrome,.014]});
   if(hi)blob(prow,[[.558,.592,.718],[.566,.588,.722],[.636,.588,.722],[.644,.592,.718]],amber,LENS,.012,{n:close?6:3,across:3,r0:.008,r1:.008,rim:[.006,...chrome,.018]});
   for(const [x,q] of [[.474,.068],[.732,.068]])disc(prow,x,.655,.008,!hi?[[q,.0005,.006,clear,LENS]]:close?[[q+.010,q+.002,.004,...chrome],[q+.002,q-.008,.014,...chrome],[q-.008,q*.5,.006,clear,LENS],[q*.5,.0005,.014,clear,LENS]]:[[q+.006,q-.006,.010,...chrome],[q-.006,.0005,.010,clear,LENS]]);
   {const P=[[0,.500,.044],[.200,.500,.044],[.420,.496,.046],[.620,.496,.048],[.780,.502,.046],[.850,.520,.040],[.890,.550,.032]];loop(prow,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.047,.030,smooth((i/(a.length-1)-.75)/.25))]):P.filter((_,i)=>i%2===0),.050,false);}
   if(hi)blob(prow,[[-.02,.384,.438],[.460,.384,.438],[.490,.392,.430]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.010});
   // ---- tail: an upright lamp in a plated case at each corner, a bumper under them, a panel of fine lines between ----
   blob(stern,[[.690,.640,.890],[.706,.630,.900],[.820,.630,.896],[.850,.644,.880]],...chrome,.016,{n:close?8:4,across:close?8:4,r0:.012,r1:.016,rim:!hi?null:[.008,...chrome,.006]});
   for(const [a,b] of [[.652,.762],[.776,.882]])blob(stern,[[.708,a,b],[.718,a-.004,b+.004],[.812,a-.004,b+.004],[.822,a,b]],ruby,LIGHT,.024,{n:close?6:3,across:close?5:3,r0:.008,r1:.008,rim:!hi?null:[.006,...chrome,.028]});
   {const P=[[0,.540,.050],[.300,.540,.050],[.600,.540,.052],[.760,.546,.052],[.850,.562,.044],[.900,.590,.034]];loop(stern,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.052,.034,smooth((i/(a.length-1)-.75)/.25))]):P.filter((_,i)=>i%2===0),.054,true);}
   if(hi)for(let j=0;j<(close?4:2);j++){const y=mix(.700,.840,j/(close?3:1));line(stern,[[0,y],[.340,y],[.670,y]],.0044,...chrome,.005);}
   if(hi)line(stern,[[0,.880],[.420,.880],[.674,.876]],.0050,shut,seal,.004);
   // ---- a bright line round the side window; the vent pane ahead of its slanted post ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.028,B=.944;
    line(P,[[1.800,B-.008],[1.900,1.010],[2.030,1.110],[2.130,T(2.13)-.010],[2.210,T(2.21)],...range(close?8:3,t=>{const d=mix(2.32,2.840,t);return [d,T(d)];}),[2.960,T(2.96)-.004],[3.060,T(3.06)-.030],[3.140,1.120],[3.195,1.040],[3.225,.985],[3.220,B+.020],[3.150,B+.012],[2.600,B-.002],[1.800,B-.008]],!hi?.018:.0090,...chrome,.007);
    if(hi)line(P,[[2.170,B-.004],[2.090,1.060],[2.030,1.110]].map(([d,y],i)=>i===2?[2.060,1.130]:[d,y]),.0085,...chrome,.008);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, two rows of louvres, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.110,0],[.110,.560]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.130,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.680],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)for(const x of [.115,.235])for(let j=0;j<(close?7:4);j++){const d=.900+j*(close?.050:.095);line(bonnet,[[d,x-.040],[d,x+.040]],.0095,deep,satin,.003);if(close)line(bonnet,[[d+.017,x-.040],[d+.017,x+.040]],.0070,paint,PAINT,.007);}
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.530,x],[1.565,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.935,1.620],[.32,.975,1.710],[.06,1.020,1.800]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[4.260,0],[4.260,.660],[4.300,.710],[4.970,.680]],.14),.0044,shut,seal,.004);
   // ---- flank: door, the flush handle in its cup, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.620,.800,.838],[2.634,.794,.844],[2.790,.794,.844],[2.804,.800,.838]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});if(close)blob(side,[[2.644,.806,.824],[2.780,.806,.824]],deep,satin,.010,{n:5,across:2,r0:.006,r1:.006});

   if(hi)line(side,[[1.310,.312],[2.4,.310],[3.340,.312]],.0100,...chrome,.004);
   if(hi){rod([[.800,.900,1.850],[.880,.910,1.835],[.940,.940,1.820]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.805+v),x:.950,w:.116*k,top:.950+.044*k,bot:.950-.044*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.330,4.850],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.290,2.460,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.034,.0060],[R-.036,.0010]],[.76,.050,.030],enamel);}
  if(hero)tag(ctx,.420,stern(0,.420,.018)[2],1,'GALA 67',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers11h(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 olds67:coupeBay(kit,api,{LID,EDGE,half:.640,high:.886,lip:9,D:.020,Y:-.064,start:.116,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES11H,wheels:WHEELS11H,features:features11h,openers:openers11h};
