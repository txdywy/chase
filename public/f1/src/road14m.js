// The long coupe of 1970, a convention car of 2014, in the form of road14l.js: a dark mouth inside one plated loop, a narrow waist between two full
// hips, a roof whose posts run back along the deck, and the eight of road10b.js standing through its bonnet. From photographs of the casting and
// published dimensions; no scans, third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {tower10} from './road10b.js?v=2';
import {square} from './muscle-lines.js?v=1';
import {bare,any,glazed,grooves,inside,lettered,mirrors,pipes,raised,redrawn,rims,several,tinted} from './roadhouse.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const EDGE=d=>mix(.640,.720,unit(d/1.5)),LID=1.590,L0=5.240,HOLE=[.620,1.240],HALF=.300;
// The eight under its scoop, as tower10 takes it.
const MILL={hole:HOLE,half:HALF,K:1.04,up:.790,mid:.900,scoop:[.70,.05,.02],well:false};
const SEAM=[[1.760,.880],[1.700,.820],[1.690,.330],[1.710,.292],[3.010,.292],[3.036,.320],[3.050,.600],[3.050,.920]];

// The height of the edge along the flank.
const FOLD=d=>mix(.660,.700,unit(d/2.4))+.070*smooth((d-2.65)/.70)-.020*smooth((d-4.3)/.8);

export const SHAPES14M={
 charger70:square({
  thin:true,front:.970,length:L0,fairing:.12,crisp:.012,clearance:.044,ownDoors:true,eye:.10,
  shoulder:[.130,.090],sill:.245,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.34);return [.130-.070*e-.060*b,.090-.050*e-.040*b];},
  arches:[[.402,.012,0,1],[.402,.012,0,1]],
  body:[[0,.720,.720,.880],[.05,.752,.750,.908],[.20,.792,.788,.936],[.50,.836,.828,.956],[1.00,.878,.862,.966],[1.60,.906,.886,.952],[2.10,.920,.898,.936],[2.60,.928,.904,.932],[3.00,.936,.914,.940],[3.40,.956,.944,.962],[3.95,.974,.970,.976],[4.40,.970,.968,.966],[4.80,.956,.950,.946],[5.08,.940,.934,.926],[L0,.920,.914,.905]],
  nose:[[.300,.150],[.350,.100],[.420,.044],[.500,.016],[.600,.002],[.680,0],[.735,.012]],
  tail:[[.340,.190],[.420,.090],[.500,.044],[.600,.024],[.720,.008],[.850,0],[.920,.018]],
  sweep:[.150,.070],
  lid:{start:HOLE[0],end:HOLE[1],half:()=>HALF,open:.42},
  roof:[[1.740,.985],[1.890,1.090],[2.050,1.200],[2.190,1.272],[2.360,1.306],[2.640,1.322],[2.960,1.320],[3.260,1.296],[3.560,1.234],[3.860,1.146],[4.140,1.062],[4.300,1.012]],pull:.075,
  cabin:{a:1.670,b:2.190,c:3.440,d:4.360,base:.770,roof:.580,door:3.040,quarter:3.520,drop:.420,crown:.030,round:.110,blend:.24,margin:[.920,.780],trim:.010,header:.080,frit:.900},
  seat:2.68,trimming:['#1d1b1a','#111010'],cuts(d,y1,y0,hero){const h=y1-y0,c=Math.min(y1-.16*h,Math.max(y0+.34*h,FOLD(d)));return [...(hero?[1,.74,.50,.30,.15,.06]:[1,.5,.15]).map(t=>mix(c,y1,t)),c,...(hero?[.05,.12,.22,.36,.52,.68,.84,1]:[.10,.30,.62,1]).map(t=>mix(c,y0,t))];},
  bonnet(d,x,{yc,yh,t,f}){
   // a flat lid with a slight rise along its middle
   const lie=1-smooth((d-LID+.05)/.09);
   return yc+(yh-yc)*f*f+lie*.012*(1-smooth((x-.400)/.060))*smooth((d-.10)/.40);
  },
  sideWidth(d,y,{w,t,top,axles}){
   // one edge from the front wheel to the tail that lifts over the hip; the flank falls away under it
   const e=FOLD(d);let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.018*smooth((.110-q)/.095)*smooth((top-.010-y)/.09));});
   return w-.010+.012*bump(y-e,.030)-.022*unit((y-e)/.20)-.030*unit((e-y)/.34)**1.5-.035*smooth((.42-y)/.24)+o;
  },
  hem:(d,open)=>Math.max(open,d<.52?mix(.345,.255,smooth(d/.50)):d>4.50?mix(.255,.370,smooth((d-4.50)/.56)):.245),floor:d=>d<.52?.320:d>4.6?.370:.240,
 },{nose:[.790,.792,.940],tail:[.924,.926,.935],sweep:[.060,.050],edge:[.090,.065],face:[[0,.96,.480,.710,-.045]]}),
};
export const WHEELS14M={
 // a fan of fine plated spokes in a deep polished lip
 charger70:{count:15,width:.0125,lip:.042,twist:.06,caliper:'#1c1d20',dish:.044,polished:true,hub:true,taper:[1.3,1.0,.9,1.15],cap:'#b9bdc2'},
};

export function features14m(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),tower=tower10(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 charger70(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB,P=[paint,PAINT];
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  if(!hero)tower(ctx,MILL); // (up close the opener stands it in the bay)
  twin(()=>{
   // ---- nose: one dark mouth from wing to wing with a slim plated edge and a bar along its middle, two round lamps in each end; below it a
   // plated bumper with an amber lamp let into each side ----
   // one slot from corner to corner, a post in its middle, flat doors over the lamps at its ends, the plated loop round all of it
   blob(prow,[[-.02,.510,.672],[.780,.510,.672],[.872,.524,.660],[.890,.544,.644]],deep,satin,.003,{n,across:4,r0:0,r1:.024});
   if(hi){for(let j=0;j<(close?8:4);j++){const y=mix(.526,.656,j/(close?7:3));line(prow,[[.030,y],[.300,y],[.520,y]],close?.0030:.006,[.16,.165,.175],METAL,.010);line(prow,[[.550,y],[.700,y],[.846,mix(y,.592,.2)]],close?.0036:.006,[.060,.062,.066],satin,.016);}
    line(prow,[[.535,.514],[.535,.668]],.0050,ink,seal,.016);blob(prow,[[-.03,.516,.666],[.018,.516,.666],[.026,.520,.662]],...chrome,.014,{n:4,across:close?4:2,r0:0,r1:.006});}
   loop(prow,[[0,.690,.020],...(hi?[[.300,.690,.020]]:[]),[.700,.688,.020],...(hi?[[.830,.680,.020],[.900,.662,.021],[.930,.630,.022],[.934,.590,.023],[.926,.540,.026],[.900,.505,.030],[.840,.484,.034]]:[[.926,.600,.022],[.880,.490,.032]]),[.700,.476,.036],...(hi?[[.300,.472,.036]]:[]),[0,.472,.036]],.034);
   if(hi)blob(prow,[[.520,.366,.402],[.532,.360,.408],[.730,.364,.410],[.742,.372,.404]],amber,LENS,.008,{n:8,across:3,r0:.014,r1:.014,rim:[.006,...chrome,.012]});
   blob(prow,[[-.02,.340,.392],[.440,.340,.392],[.474,.348,.386]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.014});
   // ---- tail: a long lamp above each end of a plated bumper, a painted gate between them ----
   {const L=[[0,.520,.036],[.300,.520,.036],[.600,.520,.036],[.780,.522,.036],[.880,.528,.034],[.950,.538,.026]];loop(stern,hi?dense(L,close?.07:.2).map(([x,y],i,q)=>[x,y,mix(.038,.024,smooth((i/(q.length-1)-.75)/.25))]):L.filter((_,i)=>i%2===0),.044,true);}
   blob(stern,[[-.02,.590,.756],[.790,.592,.754],[.862,.606,.742]],ink,satin,.004,{n,across:3,r0:0,r1:.022,rim:!hi?null:[.008,...chrome,.012]});
   blob(stern,[[.150,.640,.712],[.166,.632,.720],[.770,.634,.718],[.812,.646,.708]],ruby,LIGHT,.010,{n:close?14:5,across:close?5:3,r0:.012,r1:.020,rim:!hi?null:[.007,...chrome,.016]});
   if(hi)line(stern,[[0,.800],[.400,.800],[.800,.796]],.0046,shut,seal,.004);
   if(hi)blob(stern,[[-.02,.360,.410],[.560,.360,.410],[.600,.368,.402]],deep,grille,.002,{n:close?8:4,across:2,r0:0,r1:.010});
   // ---- a bright line round the side window, which droops at its end, the post of the door ----
   {const W=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,B=.962;
    line(W,[[1.860,B-.008],[1.990,1.030],[2.150,T(2.150)-.014],[2.280,T(2.280)],...range(close?8:3,t=>{const d=mix(2.38,3.060,t);return [d,T(d)];}),[3.200,T(3.20)-.020],[3.340,1.160],[3.460,1.080],[3.530,1.022],[3.500,.992],[3.360,B+.018],[3.000,B+.004],[2.500,B],[1.860,B-.008]],!hi?.018:.011,...chrome,.007);
    if(hi)line(W,[[3.050,B+.006],[3.050,1.10],[3.050,T(3.05)]],.0060,...chrome,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, a mouth at the front of each raised run, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.060,0],[.075,.300],[.130,.600]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.150,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.680],[LID+.004,0]],.0068,deep,seal,.004);
   // a plated edge round the hole the engine stands in
   if(hi){const [a,b]=HOLE,k=.040,edge=[[a,0],[a,HALF-k],[a+.012,HALF-.012],[a+k,HALF],[b-k,HALF],[b-.012,HALF-.012],[b,HALF-k],[b,0]];line(bonnet,dense(edge,.08).map(([d,x])=>[d+(d<.9?-.006:.006),x+(x>HALF-.05?.006:0)]),.0090,...chrome,.005);}
   if(hi)for(const x of [.500])drum([x,bonnet(.300,x)[1]+.004,.300],'y',[[.018,-.004],[.018,.004],[.008,.008],[.0005,.009]],...chrome,close?14:7);
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.630,x],[1.662,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.915,1.690],[.32,.948,1.770],[.06,.982,1.850]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[4.400,0],[4.400,.660],[4.440,.700],[5.150,.680]],.14),.0044,shut,seal,.004);
   // ---- flank: door, the handle, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.860,.806,.840],[2.870,.800,.846],[3.000,.800,.846],[3.010,.806,.840]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});if(close)blob(side,[[2.882,.808,.824],[2.988,.808,.824]],deep,satin,.010,{n:5,across:2,r0:.006,r1:.006});
   for(const [a,b,c] of [[.290,.420,amber],[4.960,5.090,ruby]])if(hi)blob(side,[[a,.500,.530],[a+.010,.496,.534],[b-.010,.496,.534],[b,.500,.530]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   if(hi)line(side,[[1.420,.262],[2.4,.260],[3.380,.262]],.0140,...chrome,.004);
   if(hi){rod([[.800,.895,1.910],[.880,.905,1.895],[.945,.925,1.880]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.865+v),x:.955,w:.116*k,top:.935+.044*k,bot:.935-.044*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.300,5.030],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.240,2.560,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.034,.0010],[R-.036,.0060],[R-.054,.0060],[R-.056,.0010]],[.80,.80,.78],enamel);}
  if(hero)tag(ctx,.676,stern(0,.676,.016)[2],1,'BOLT 70',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers14m(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 charger70:coupeBay(kit,api,{LID,EDGE,half:.640,high:.900,lip:9,D:.100,Y:-.055,start:.116,shelf:-.050,plant:ctx=>tower10(kit)({...ctx,twin:f=>kit.pair(ctx.g,f)},MILL)}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const donor={shapes:SHAPES14M,wheels:WHEELS14M,features:features14m,openers:openers14m};
// The convention car of 2014 after its photographs: a body lifted over tall race tyres with white words round them, fans of thin plated blades.
export const pack=redrawn(donor,'charger70',{
 shape:{columns:12,crown:-.170,arches:[[.408,-.160,0,1],[.450,-.170,0,1]],sill:.200,hem:(d,open)=>Math.max(open,d<.60?mix(.330,.205,smooth(d/.58)):d>4.40?mix(.205,.360,smooth((d-4.40)/.66)):.200),trimming:['#15161a','#0e0f11',true]},
 wheel:bare,drop:any(mirrors(1.78,2.02),pipes(4.58),(p,c)=>c[3]===4&&p.every(([x,y,d])=>x>.60&&y>.20&&y<.32&&d>1.40&&d<4.0),tinted([.80,.80,.78])),
 after:several(rims('fan',{light:true,cap:'#4c5056'}),lettered('RACER',{near:true,h:.052,arc:.56,arcs:[0,.5],at:.46}),glazed('#24272d',.85),grooves(.50),raised(.170).after),bay:raised(.170).bay,
});
