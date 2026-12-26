// A one-off fastback with a boat tail, one of the 2012 Red Line Club releases: a low sharp nose over a full-width grille, high
// round haunches, and a black roof that narrows and runs on down to the tail. From photographs of the casting; no scans,
// third-party meshes or badges. (The casting copies no real car: its size and figures are estimates.)
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.18,.26,.35,.44,.53,.62,.71,.81,.90,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.640,.715,unit((d-.3)/1.1)),LID=1.500,L0=4.790,BASE=.735;
// How much the cabin is drawn in towards the tail; half the width of the black spine that carries on from it.
const PLAN=d=>.255*smooth((d-3.05)/1.35),SPINE=d=>BASE+.032-PLAN(d)-.090*smooth((d-4.10)/.66);
const SEAM=[[1.810,.850],[1.792,.790],[1.800,.300],[1.822,.250],[2.900,.250],[2.930,.290],[2.962,.560],[2.950,.866]];

export const SHAPES12B={
 otto:square({
  thin:true,front:.930,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.110,.075],sill:.200,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.30);return [.110-.060*e-.030*b,.075-.045*e-.020*b];},
  arches:[[.388,.012,0,1],[.400,.012,0,1]],
  body:[[0,.694,.676,.800],[.06,.716,.696,.822],[.18,.752,.728,.846],[.40,.804,.776,.874],[.70,.858,.822,.904],[1.00,.892,.848,.922],[1.40,.914,.860,.922],[1.80,.920,.862,.912],[2.30,.914,.866,.908],[2.80,.910,.886,.920],[3.20,.916,.920,.948],[3.60,.922,.944,.970],[4.00,.918,.938,.962],[4.40,.900,.908,.926],[4.66,.880,.878,.884],[L0,.866,.862,.856]],
  nose:[[.300,.150],[.360,.110],[.440,.074],[.520,.052],[.600,.026],[.650,.006],[.676,0]],
  tail:[[.320,.150],[.400,.100],[.480,.066],[.560,.046],[.660,.034],[.760,.014],[.820,0],[.866,.006]],
  sweep:[.110,.050],
  roof:[[1.700,.985],[1.860,1.090],[2.020,1.186],[2.160,1.246],[2.320,1.278],[2.600,1.296],[2.900,1.292],[3.200,1.262],[3.500,1.206],[3.800,1.134],[4.040,1.066],[4.160,1.030]],pull:.080,
  cabin:{a:1.640,b:2.120,c:3.300,d:4.240,base:BASE,roof:.560,door:2.930,quarter:3.420,taper:.420,crown:.020,round:.090,blend:.24,heel:1.004,margin:[.930,.700],trim:.010,header:.060,frit:.920,paint:'#0c0d10',cap:'#0c0d10',plan:PLAN},
  seat:2.62,trimming:['#17181b','#24262b'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   return yc+(yh-yc)*f*f+.012*smooth((d-4.60)/.14);
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,(k?.016:.012)*smooth((.090-q)/.070)*smooth((top-.010-y)/.09));});
   // a soft crease from the nose that rises over the rear wheel, a hollow in the door below it, the sill tucked under
   const c=y-mix(.600,.700,smooth((d-1.2)/2.2)),k=smooth((d-.12)/.4)*(1-smooth((d-4.45)/.3));
   return w-.004-.022*unit((y-.74)/.16)**2-.050*smooth((.40-y)/.22)+k*(c>0?.010*Math.exp(-c/.07):.010*bump(c,.05))-.014*bump(d-2.45,.62)*bump(y-.50,.13)+o;
  },
  hem:(d,open)=>Math.max(open,d<.52?mix(.300,.220,smooth(d/.50)):d>4.10?mix(.220,.350,smooth((d-4.10)/.66)):.200),floor:d=>d<.52?.290:d>4.2?.350:.195,
 },{nose:[.752,.760,.890],sweep:[.070,.045],face:[[0,.95,.460,.650,-.036]]}),
};
export const WHEELS12B={
 // five bright wedges, broad at the lip, over a dark well
 otto:{count:5,width:.0400,lip:.028,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.45,.80,1.45,2.30],cap:'#d9dcdf'},
};

export function features12b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],orange=[.92,.30,.05];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 otto(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB,cover=[.0037,.0040,.0052];
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?22:16):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // The spine: the black roof runs straight on over the deck, narrowing, and sinks into the lip of the tail.
  const TOP=d=>mix(1.036,bonnet(4.752,0)[1]+.004,unit((d-4.120)/.632)),ridge=(d,x,l=0)=>{const w=SPINE(d),k=unit(Math.abs(x)/w),y=TOP(d)-.012*k*k;return [x,mix(y,bonnet(d,x)[1]-.012,smooth((k-.90)/.10))+l,dz(d)];};
  twin(()=>{
   grid(g,range(close?14:hi?8:4,t=>{const d=mix(4.060,4.756,t);return [...range(close?5:3,u=>u*.88),.92,.95,.975,1].map(k=>ridge(d,k*SPINE(d)));}),cover,gloss);
   // ---- nose: a full-width mouth under the sharp edge, fine upright bars, a pair of lamps deep in each end ----
   blob(prow,[[-.02,.476,.622],[.560,.476,.622],[.760,.488,.622],[.812,.510,.616]],coal,satin,.003,{n,across:5,r0:0,r1:.018,rim:[.009,...chrome,.012]});
   if(hi){const N=hero?24:close?15:8;for(let j=0;j<N;j++){const x=(j+.5)*.505/N;line(prow,[[x,.482],[x,.616]],hero?.0036:close?.0050:.008,...chrome,.012);}}
   for(const x of [.590,.712])disc(prow,x,.552,.006,far?[[.050,.0005,.004,[.80,.83,.86],LENS]]:[[.056,.050,.008,...chrome],[.050,.026,.006,[.80,.83,.86],LENS],[.026,.0005,.012,[.80,.83,.86],LENS]]);
   // A thin blade below it, and the black valance with its slot.
   beam(ctx,prow,0,1.060,n,far?[[.468,.006],[.440,.044],[.414,-.01]]:[[.470,-.004],[.466,.030],[.452,.044],[.436,.044],[.420,.030],[.416,-.01]],...chrome,(u,[y,l])=>{const k=smooth((u-.66)/.36);return [y+.020*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.07-u)/.05)):l];});
   blob(prow,[[-.02,.312,.404],[.560,.316,.404],[.700,.336,.402]],ink,satin,.003,{n:close?12:5,across:3,r0:0,r1:.012,rim:null});
   if(hi)blob(prow,[[.420,.346,.386],[.440,.342,.390],[.560,.344,.390],[.580,.350,.386]],amber,LENS,.010,{n:8,across:2,r0:.008,r1:.008,rim:[.005,...chrome,.012]});
   // ---- tail: a wide lamp a side in a dark panel, a plated bumper drawn up at its ends ----
   blob(stern,[[-.02,.590,.746],[.660,.592,.746],[.740,.606,.740]],coal,satin,.003,{n,across:3,r0:0,r1:.016,rim:[.008,...chrome,.012]});
   blob(stern,[[.180,.616,.722],[.210,.612,.726],[.670,.614,.726],[.706,.624,.718]],[.74,.030,.022],LIGHT,.012,{n:hero?14:close?10:5,across:close?5:2,r0:.012,r1:.012,rim:far?null:[.006,...chrome,.016]});
   if(hi)for(const x of [.310,.440,.570])line(stern,[[x,.618],[x,.722]],.0050,...chrome,.019);
   beam(ctx,stern,0,1.080,n,far?[[.556,.004],[.500,.056],[.424,-.01]]:[[.560,-.006],[.556,.036],[.540,.054],[.500,.060],[.462,.050],[.436,.030],[.430,-.01]],...chrome,(u,[y,l])=>{const k=smooth((u-.60)/.40);return [y+.022*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.09-u)/.05)):l];});
   blob(stern,[[-.02,.352,.424],[.520,.354,.424],[.620,.366,.420]],ink,satin,.003,{n:close?10:4,across:3,r0:0,r1:.012});
   // ---- four short plated stacks under the door, straight out from the engine ----
   if(!hi)box(.880,.215,1.565,.120,.070,.330,...chrome);else for(let j=0;j<4;j++){const d=1.420+j*.094;rod([[.760,.300,d-.030],[.845,.226,d],[.905,.188,d+.012],[.945,.180,d+.018]],.031,...chrome,close?14:8);if(close)drum([.948,.180,d+.018],'x',[[.026,.002],[.020,-.03],[.0005,-.032]],deep,satin,12);}
   // A bright moulding along the foot of the side glass; the narrow post behind the door's.
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030;
    line(P,[[1.900,.905],[2.030,1.050],[2.150,T(2.150)-.010],[2.260,T(2.260)],...range(close?8:3,t=>{const d=mix(2.34,2.960,t);return [d,T(d)];}),[3.120,T(3.12)-.040],[3.300,1.020],[3.380,.935],[2.800,.898],[1.900,.898]],far?.018:.009,...chrome,.007);}
   if(far)return;
   // ---- bonnet: the groove across the nose, the lid, a black scoop with an open mouth, the grille of the cowl ----
   line(bonnet,[[.286,0],[.286,.300],[.284,.560],[.270,.790]],.0120,deep,seal,.0075);
   line(bonnet,[...range(close?10:hi?8:4,t=>{const d=mix(.320,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.680],[LID+.004,0]],.0070,deep,seal,.005);
   {const D=close?[.720,.732,.80,.92,1.06,1.20,1.34,1.42,1.455]:[.720,.95,1.34,1.455],W=d=>mix(.330,.290,unit((d-.72)/.73)),H=d=>mix(.056,.030,unit((d-.72)/.66))*(1-smooth((d-1.375)/.080));
    grid(g,D.map(d=>[[0,1],[.5,1],[.88,.98],[.96,.88],[1.01,.45],[1.04,-.05]].map(([k,h])=>bonnet(d,k*W(d),h*H(d)+.001))),cover,gloss);
    grid(g,[.94,.08].map(h=>[0,.5,.94].map(k=>bonnet(.7185,k*.330,h*.056))),deep,satin,true);if(close)for(const h of [.34,.64])line(bonnet,[[.7175,0],[.7175,.310]],.0030,...chrome,h*.056);}
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0470:.094);line(bonnet,[[1.548,x],[1.606,x]],.0085,deep,seal,.003);}
   if(close)rod([[.26,.940,1.650],[.32,.966,1.720],[.06,1.000,1.780]],.0050,ink,satin,5);
   // ---- tail: two pairs of slashes in the spine; the line round its last panel ----
   if(hi)for(const d of [4.300,4.350])line(ridge,[[d,.090],[d-.030,.300]],.0075,[.70,.71,.73],METAL,.004);
   if(hi)line(ridge,[[4.545,0],[4.545,.200],[4.545,.330]],.0040,shut,seal,.003);
   // ---- flank: door, handle, black foot with a line over it ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0052,shut,seal,.004);
   blob(side,[[2.700,.728,.748],[2.725,.724,.752],[2.840,.726,.752],[2.862,.732,.748]],...chrome,.016,{n:10,across:3,r0:.008,r1:.006});
   blob(side,[[1.350,.204,.318],[1.374,.200,.322],[3.240,.200,.322],[3.264,.206,.316]],ink,satin,.006,{n:close?22:8,across:4,r0:.006,r1:.006});
   if(hi)line(side,dense([[1.350,.344],[3.262,.344]],.16),.0050,ink,satin,.004);
   if(hi){rod([[.850,.860,1.900],[.930,.900,1.890]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.875+v),x:.945,w:.110*k,top:.916+.042*k,bot:.916-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
  });
  // A bright filler cap at the end of the spine.
  if(!far){const c=ridge(4.450,0);drum([0,c[1],4.450],'y',[[.066,-.03],[.066,.006],[.058,.012],[.046,.008],[.0005,.010]],...chrome,close?24:12);
   box(0,.196,2.360,1.30,.030,1.75,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.032,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.670,stern(0,.670,.014)[2],1,'OTTO',[.012,.012,.013],[.86,.86,.84],.250,.080);
 },
 };
}

export function openers12b(kit,api){
 return {
 // The lid turns up at the cowl, behind the sharp nose that stays where it is.
 otto:coupeBay(kit,api,{LID,EDGE,half:.640,high:.878,lip:9,D:.165,Y:-.070,start:.305,shelf:-.090}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12B,wheels:WHEELS12B,features:features12b,openers:openers12b};
