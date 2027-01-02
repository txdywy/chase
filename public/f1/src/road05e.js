// The fastback saloon of 1967, a convention car of 2005, in the form of road07.js: a mouth of fine upright bars from wing to wing with its lamps
// hidden in it, one red lamp across the whole tail, a roof that falls in a single line to the end of the car. From photographs of the casting
// and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
import {square} from './muscle-lines.js?v=1';
import {RED,any,bare,glazed,grooves,mirrors,pipes,redrawn,rims,several,tinted} from './roadhouse.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.700,.760,unit(d/1.5)),LID=1.540,L0=5.140;
const SEAM=[[1.640,.880],[1.606,.820],[1.590,.250],[1.612,.216],[2.850,.216],[2.880,.248],[2.896,.560],[2.892,.905]];
const shell=over=>({
 thin:true,front:.880,length:L0,fairing:.12,crisp:.012,clearance:.036,ownDoors:true,eye:.10,
 shoulder:[.100,.070],sill:.206,flare:[0,.5,.6],sidewall:[.004,.004],
 arches:[[.372,-.010,0,1],[.372,-.024,0,1]],
 tail:[[.310,.150],[.390,.090],[.460,.052],[.560,.030],[.680,.012],[.780,0],[.880,.010]],
 roof:[[1.640,.962],[1.790,1.060],[1.950,1.170],[2.090,1.256],[2.230,1.310],[2.430,1.340],[2.700,1.350],[3.000,1.340],[3.300,1.316],[3.620,1.274],[3.940,1.212],[4.260,1.130],[4.560,1.038],[4.780,.966],[4.900,.926]],pull:.070,
 cabin:{a:1.580,b:2.150,c:3.420,d:4.880,base:.790,roof:.600,door:2.890,quarter:3.560,drop:.300,crown:.030,round:.110,blend:.22,margin:[.920,.820],trim:.010,header:.080,frit:.930,low:0},
 seat:2.52,trimming:['#1b1b1e','#101012'],cuts:FINE,floor:d=>d<.50?.275:d>4.6?.320:.206,
 sideWidth(d,y,{w,t,top,axles}){
  // a long soft crease under the shoulder, the flank tucked in below it, a slight hip over the hind wheel
  const c=.690;let o=0;axles.forEach(([a,r])=>{const e=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.012*smooth((.070-e)/.060)*smooth((top-.010-y)/.10));});
  return w-.008-.056*smooth((.46-y)/.24)-.026*unit((y-c)/.20)**1.5-.014*smooth((c-y)/.060)+.012*bump(d-3.90,.50)*bump(y-.800,.12)+o;
 },...over});

export const SHAPES05E={
 charger67:square(shell({
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.40);return [.100-.050*e-.045*b,.070-.036*e-.030*b];},
  body:[[0,.806,.800,.886],[.05,.832,.822,.908],[.20,.858,.844,.932],[.50,.882,.862,.944],[1.00,.898,.872,.950],[1.60,.908,.882,.950],[2.30,.912,.890,.948],[3.00,.920,.904,.950],[3.60,.934,.928,.956],[4.10,.934,.940,.956],[4.50,.920,.924,.946],[4.85,.900,.902,.928],[5.05,.884,.886,.910],[L0,.870,.872,.898]],
  nose:[[.290,.110],[.350,.070],[.440,.034],[.540,.014],[.660,.004],[.760,0],[.820,.012]],sweep:[.070,.070],
  bonnet(d,x,{yc,yh,t,f}){
   // a broad flat middle that stands a little proud, a groove down each side of it
   const on=smooth((d-.08)/.30)*(1-smooth((d-LID+.12)/.10)),w=mix(.250,.330,unit(d/1.5));
   return yc+(yh-yc)*f*f+on*(.014*(1-smooth((Math.abs(x)-w)/.040))-.005*bump(Math.abs(x)-w-.045,.022));
  },
  hem:(d,open)=>Math.max(open,d<.50?mix(.290,.216,smooth(d/.48)):d>4.44?mix(.216,.330,smooth((d-4.44)/.62)):.206),
 }),{nose:[.834,.826,.920],face:[[0,.96,.540,.745,-.032]],sweep:[.050,.050]}),
};
export const WHEELS05E={
 // five broad bright spokes
 charger67:{polished:true,count:5,width:.0400,lip:.030,twist:0,dish:.024,taper:[.80,.95,1.15,1.45],caliper:'#1c1d20',cap:'#c9ccd0'},
};

export function features05e(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 const desk=ctx=>{
  const {g,hero,close,hi}=ctx,disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip,c=chrome)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...c,flip);};
  const slim=(L,a,b)=>hi?dense(L,close?.07:.2).map(([x,y],i,q)=>[x,y,mix(a,b,smooth((i/(q.length-1)-.75)/.25))]):L.filter((_,i)=>i%2===0);
  return {disc,loop,slim};
 };
 // Everything from the cowl back.
 const rear=(ctx,lamp)=>{
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,blob,stern}=ctx,{rod}=shop(ctx),{loop,slim}=desk(ctx),shut=tint(paint,.14);
  lamp();
  {const L=[[0,.452,.044],[.300,.452,.044],[.600,.452,.044],[.780,.454,.042],[.870,.460,.036],[.935,.470,.028]];loop(stern,slim(L,.044,.028),.050,true);}
  // ---- the side window: a bright line round it, the post of the door ----
  {const W=(d,y,l)=>{const p=pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];},T=d=>rail(d)[1]-.032,B=.930;
   line(W,[[1.850,B-.004],[1.980,1.030],[2.120,T(2.12)-.030],[2.230,T(2.23)],...range(close?10:4,t=>{const d=mix(2.32,3.180,t);return [d,T(d)];}),[3.330,T(3.33)-.018],[3.450,T(3.45)-.066],[3.520,1.110],[3.530,1.030],[3.490,.970],[3.400,B+.014],[3.000,B+.008],[2.500,B],[1.850,B-.004]],!hi?.018:.011,...chrome,.007);
   if(hi)line(W,[[2.900,B+.006],[2.890,1.08],[2.880,T(2.88)]],.0080,ink,satin,.006);}
  if(far)return;
  if(close)for(const [k,t0] of [[0,0],[2,1]])g.tube([...range(8,t=>{const p=screen(k,t0?mix(.98,.03,t):mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(k,t0?.015:.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
  if(hi)for(let j=0;j<(close?9:7);j++){const x=.030+j*(close?.0760:.096);line(bonnet,[[1.566,x],[1.590,x]],.0080,deep,seal,.003);}
  if(close)rod([[.26,.938,1.640],[.32,.985,1.750],[.06,1.030,1.830]],.0050,ink,satin,5);
  if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
  blob(side,[[2.750,.768,.796],[2.764,.762,.802],[2.866,.762,.802],[2.880,.768,.796]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});
  if(hi)blob(side,[[4.860,.560,.594],[4.870,.554,.600],[4.985,.554,.600],[4.995,.560,.594]],ruby,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
  if(hi)line(side,[[1.360,.212],[2.4,.210],[3.460,.212]],.0100,...chrome,.004);
  if(hi){rod([[.800,.862,1.830],[.880,.900,1.815],[.945,.930,1.800]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.785+v),x:.955,w:.110*k,top:.950+.043*k,bot:.950-.043*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
 };
 const under=ctx=>{
  const {G,S,hero,close,far}=ctx,{rod,box,drum}=shop(ctx),A=S.front,Z=A+G.WB;if(far)return;
  box(0,.194,A+1.68,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
  drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
  for(const s of [-1,1])for(const x of [.500,.590])drum([s*x,.268,S.length-.200],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,hero?14:close?12:8);
 };
 return {
 charger67(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,line,twin,blob,prow,stern}=ctx,{disc,loop,slim}=desk(ctx),shut=tint(paint,.14);
  twin(()=>{
   // ---- nose: one wide frame with upright bars across it, a round lamp's lid outlined at each end; a slim bumper, lamps under it ----
   blob(prow,[[-.02,.572,.756],[.780,.572,.756],[.838,.592,.742]],coal,satin,.003,{n:close?16:hi?12:8,across:close?6:hi?4:3,r0:0,r1:.030,rim:!hi?null:[.0125,...chrome,.024]});
   if(hi){const m=hero?34:close?20:15;for(let j=0;j<m;j++){const x=.012+j*.805/(m-1);line(prow,[[x,.584],[x,.744]],hero?.0050:.0064,[.46,.47,.49],METAL,.011);}}
   if(close)for(const x of [.480,.690])line(prow,range(18,t=>{const a=t*2*Math.PI;return [x+.078*Math.cos(a),.664+.076*Math.sin(a)];}),.0040,ink,satin,.015);
   {const L=[[0,.482,.046],[.300,.482,.046],[.600,.482,.046],[.800,.484,.044],[.890,.488,.036],[.945,.494,.028]];loop(prow,slim(L,.046,.028),.056,false);}
   blob(prow,[[-.02,.350,.402],[.420,.350,.402],[.450,.360,.392]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.014});
   if(hi)blob(prow,[[.560,.350,.394],[.574,.344,.400],[.720,.346,.400],[.734,.354,.392]],amber,LENS,.006,{n:8,across:3,r0:.012,r1:.012,rim:[.0055,...chrome,.010]});
   rear(ctx,()=>{
    // one lamp from side to side in a bright frame, parted by fine posts
    blob(stern,[[-.02,.632,.756],[.770,.632,.756],[.822,.648,.744]],ruby,LIGHT,.006,{n:close?16:hi?10:6,across:close?5:hi?4:3,r0:0,r1:.026,rim:!hi?null:[.0125,...chrome,.018]});
    if(hi)for(const x of [.135,.270,.405,.540,.675])line(stern,[[x,.640],[x,.748]],.0055,...chrome,.012);
   });
   if(far)return;
   line(bonnet,[...(hi?[[.092,0],[.094,.300],[.100,.610]]:[]),...range(close?12:hi?12:4,t=>{const d=mix(.120,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.715],[LID+.004,0]],.0064,deep,seal,.004);
   // a row of slots in each side of the raised middle
   if(hi)for(let j=0;j<(close?6:3);j++){const d=.560+j*(close?.070:.150);line(bonnet,[[d,.150],[d,.220]],.0090,deep,satin,.003);}
   if(hi)blob(side,[[.180,.546,.580],[.190,.540,.586],[.300,.540,.586],[.310,.546,.580]],amber,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
  });
  under(ctx);
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.028,.0010],[R-.030,.0060],[R-.040,.0060],[R-.042,.0010]],[.72,.016,.020],enamel);
   if(hi)hoop(ctx,k,[[.232,-.004],[.229,.010],[.214,.012],[.204,.002]],...chrome,hero?30:close?20:10);}
  if(hero)tag(ctx,.380,stern(0,.380,.012)[2],1,'LINE 67',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers05e(kit,api){
 return {
 // The lid turns up at the cowl, over a painted bay.
 charger67:coupeBay(kit,api,{LID,EDGE,half:.640,high:.900,lip:9,D:.050,Y:.010,start:.116,shelf:-.040}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const donor={shapes:SHAPES05E,wheels:WHEELS05E,features:features05e,openers:openers05e};
// The dinner car of 2005 after its photographs: wide plated dishes on thin tyres, one long black window without a post, no mirrors, pipes or red lines.
export const pack=redrawn(donor,'charger67',{
 shape:{columns:14,arches:[[.392,-.040,0,1],[.392,-.052,0,1]],trimming:['#101113','#0c0d0e',true],cabin:{pillarless:true}},
 wheel:bare,drop:any(mirrors(1.66,1.90),pipes(4.4),tinted(RED),(p,c)=>c[3]===7&&Math.abs(c[4]-.42)<.001&&p.every(([x,y,d])=>x>.45&&y>.90&&d>2.80&&d<2.98),(p,c)=>c[3]===4&&p.every(([x,y,d])=>x>.60&&y>.05&&y<.62&&(Math.abs(d-.88)<.25||Math.abs(d-3.85)<.25))),
 after:several(rims('deep',{cap:'#3c3e42'}),glazed('#0a0b0d',.95),grooves(.62)),
});
