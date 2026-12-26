// A visionary painter's six metre limousine, the car of the makers' dinner of 2002: one low wedge from a flat nose to a tall tail, no rear wheels
// to be seen, ribbed blocks of plate for lamps at all four corners. The panel over the rear seats tips up, as the painter drew it; the casting's
// is solid. From photographs of six issues of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const L0=6.000,HATCH=[2.980,4.130,.520],HINGE=[1.045,4.130];
const FRONT=[[1.440,.660],[1.400,.560],[1.330,.440],[1.350,.200],[1.380,.190],[2.560,.190],[2.600,.300],[2.700,.480],[2.740,.700]],REAR=[[2.800,.700],[2.770,.480],[2.670,.300],[2.640,.190],[3.760,.190],[3.840,.300],[4.060,.470],[4.150,.800]];

export const SHAPES02J={
 sentinel:{
  thin:true,front:.920,length:L0,fairing:.12,crisp:.008,clearance:.030,ownDoors:true,eye:.16,
  shoulder:[.060,.050],sill:.160,flare:[0,.5,.6],sidewall:[.004,.004],
  arches:[[.338,.004,0,1],[.200,-.350,.34,.66]],
  body:[[0,.480,.470,.880],[.10,.512,.520,.920],[.40,.560,.650,.952],[.70,.592,.722,.962],[.92,.614,.738,.966],[1.15,.634,.724,.968],[1.40,.652,.690,.970],[1.80,.672,.672,.972],[2.40,.700,.680,.978],[3.00,.740,.715,.982],[3.60,.800,.765,.984],[4.10,.872,.822,.982],[4.40,.918,.856,.980],[4.80,.950,.888,.974],[5.20,.958,.906,.966],[5.70,.936,.900,.950],[L0,.905,.880,.930]],
  nose:[[.180,.060],[.240,.020],[.320,0],[.400,.020],[.460,.060]],
  tail:[[.200,.120],[.300,.050],[.420,.010],[.560,0],[.880,.050]],
  sweep:[.060,.030],
  roof:[[1.400,.690],[1.700,.780],[2.000,.868],[2.250,.930],[2.420,.966],[2.700,1.004],[3.000,1.030],[3.400,1.050],[3.800,1.056],[4.200,1.046],[4.500,1.026],[4.800,.998],[5.100,.962],[5.180,.945]],pull:.060,
  cabin:{a:1.320,b:2.300,c:4.360,d:5.160,base:.830,roof:.610,door:2.740,quarter:4.150,drop:.10,slant:true,crown:.020,round:.060,blend:.26,margin:[.920,.900],trim:.010,header:.070,pillarless:true,frit:.900},
  columns:14,seat:2.560,trimming:['#8a7a96','#c8c4cc'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // flat between two folds; a long shallow scoop sinks to the nose in the middle
   const on=smooth((d-.02)/.16)*(1-smooth((d-1.05)/.20));
   return yc+(yh-yc)*f*f-on*.030*(1-smooth((x-.300)/.060))*(1-d*.5);
  },
  sideWidth(d,y,{w,t,top,axles}){
   const [a,r]=axles[0],q=Math.hypot(d-a,Math.max(0,y-r))-r,o=.012*smooth((.060-q)/.045)*smooth((top-.010-y)/.07);
   // one fold runs up along the flank from the front wheel to the tail lamps; the sheet leans in from it both ways, and a ledge closes it below
   const F=mix(.440,.560,unit((d-1.3)/4.4)),on=smooth((d-1.28)/.12);
   return w-.006-on*.050*unit((y-F)/(top-F))-on*.050*unit((F-y)/(F-.230))-.034*smooth((.255-y)/.030)*on+o;
  },
  hem:(d,open)=>Math.max(open,d<.4?.165:d>4.6?mix(.165,.300,smooth((d-4.6)/1.3)):.165),floor:d=>d>4.6?mix(.165,.300,smooth((d-4.6)/1.3)):.160,
 },
};
export const WHEELS02J={
 // five broad plated spokes
 sentinel:{polished:true,count:5,width:.0420,lip:.020,twist:0,dish:.016,taper:[1.10,1.0,1.0,1.20],caliper:'#1c1d20',cap:'#c8ccd0'},
};

export function features02j(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022],milk=[.80,.78,.71],yolk=[.88,.62,.04];
 const hide=C(.50,.03,.12);
 return {
 sentinel(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  // A bar across nose or tail with one section [height, stand-off] all the way, its far end drawn in.
  const beam=(f,x0,x1,sec,c=chrome,bend=(u,y,l)=>[y,l])=>grid(g,range(n,t=>{const u=mix(x0,x1,t),e=.25+.75*smooth((x1-u)/.07+.02);return sec.map(([y,l])=>{const [a,b]=bend(u,y,l);return f(u,a,b>0?b*e:b);});}),...c,(sec[0][0]<sec.at(-1)[0])!==(f===rear||f===stern));
  const pill=(f,x0,x1,y0,y1,c,l,rim,q=.010)=>blob(f,[[x0,y0+q,y1-q],[x0+q,y0,y1],[x1-q,y0,y1],[x1,y0+q,y1-q]],...c,l,{n:close?8:4,across:close?3:2,r0:q,r1:q,rim:hi&&rim?rim:null});
  const seg=close?20:hi?10:6,form=(x,rows,c,m,e=6)=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg,sub:1,c,m});
  twin(()=>{
   // ---- nose: a ribbed block of plate at the corner, a tall plate between two dark slots ----
   form(.800,[[-.050,.270,.200,.440],[-.034,.330,.172,.470],[0,.352,.162,.480],[.300,.372,.160,.498],[.480,.376,.160,.508],[.500,.350,.172,.496]],...chrome,8);
   if(hi)for(const y of close?[.225,.275,.325,.375,.425]:[.25,.33,.41]){rod([[.660,y,-.052],[.900,y,-.052],[.955,y,-.034],[.978,y,0],[.990,y,.30],[.990,y,.44]],.0085,...chrome,close?6:4);rod([[.650,y+.025,-.046],[.905,y+.025,-.046],[.950,y+.025,-.030],[.974,y+.025,0],[.986,y+.025,.30],[.986,y+.025,.44]],.0060,ink,satin,close?5:4);}
   if(hi)form(.760,[[-.060,.150,.330,.402],[-.052,.170,.322,.410],[-.030,.170,.322,.410]],clear,LENS,5);
   blob(prow,[[-.02,.190,.440],[.560,.190,.440],[.620,.200,.430]],ink,grille,.004,{n:close?8:4,across:4,r0:0,r1:.010});
   blob(prow,[[-.02,.176,.452],[.110,.176,.452],[.124,.190,.438]],...chrome,.016,{n:close?6:3,across:3,r0:0,r1:.012});
   if(hi)for(const y of [.250,.316,.382])line(prow,[[.140,y],[.610,y]],.0050,...chrome,.012);
   // ---- tail: a tall block of plate at the corner holds the lamp ----
   form(.800,[[5.700,.300,.360,.880],[5.716,.330,.340,.900],[5.960,.310,.350,.890],[6.030,.290,.370,.868],[6.044,.240,.400,.840]],...chrome,8);
   if(hi){form(.800,[[6.030,.210,.560,.820],[6.052,.206,.564,.816],[6.058,.180,.580,.800]],ruby,LIGHT,7);form(.800,[[6.030,.210,.415,.530],[6.052,.206,.419,.526],[6.058,.180,.432,.514]],amber,LIGHT,7);
    for(const y of close?[.44,.50,.56,.62,.68,.74,.80]:[.5,.62,.74])rod([[.964,y,5.730],[.957,y,5.950]],.0070,ink,satin,5);}
   else form(.800,[[6.030,.210,.415,.820],[6.054,.206,.419,.816]],ruby,LIGHT,7);
   blob(stern,[[-.02,.400,.790],[.560,.400,.790],[.600,.420,.770]],ink,gloss,.004,{n:close?8:4,across:4,r0:0,r1:.014});
   if(hi)for(const y of close?[.440,.500,.560,.620,.680,.740]:[.48,.6,.72])line(stern,[[0,y],[.570,y]],.0070,...chrome,.012);
   
   if(far)return;
   // ---- flank: a plated strip along the foot, two doors, the fold in the hip, handles ----
   line(side,range(close?18:6,t=>[mix(1.340,4.640,t),.184]),.0130,...chrome,.006);
   if(hi){line(side,dense(FRONT,close?.10:.2),.0050,shut,seal,.004);line(side,dense(REAR,close?.10:.2),.0050,shut,seal,.004);
    line(side,dense([[1.420,mix(.44,.56,.03)],[3.0,.488],[4.4,.525],[5.660,.560]],.2),.0040,shut,seal,.004);}
   for(const d of [2.480,3.020])blob(side,[[d,.596,.614],[d+.010,.592,.618],[d+.130,.596,.622],[d+.140,.602,.616]],...chrome,.010,{n:6,across:3,r0:.008,r1:.008});
   // ---- a shut line round the lid, blades of the wipers, a mirror ----
   if(hi){line(bonnet,dense([[.080,0],[.090,.560],[.200,.640],[1.240,.780]],.12),.0050,shut,seal,.004);rod([[.52,bonnet(1.32,.52)[1]+.014,1.300],[.10,bonnet(1.34,.10)[1]+.016,1.330]],.0060,ink,satin,5);
    rod([[.860,.690,1.640],[.950,.730,1.630]],.012,...chrome,6);g.loft([[-.050,.30],[-.030,.82],[.016,1],[.034,.80]].map(([v,k])=>({z:dz(1.620+v),x:1.000,w:.150*k,top:.750+.040*k,bot:.750-.040*k,e:3})),{seg:close?16:8,sub:1,c:paint,m:PAINT});}
   // ---- a long back seat, and one that faces it ----
   if(hi){const cloth=[.24,.17,.30],pale=[.60,.57,.64];
    for(const x of [.225]){form(x,[[3.620,.40,.300,.440],[3.650,.44,.290,.470],[4.060,.44,.290,.455],[4.100,.42,.300,.440]],cloth,hide,5);
     g.loft([[.440,.40,3.990],[.480,.44,3.985],[.700,.44,4.060],[.760,.40,4.090]].map(([y,w,d])=>({x,z:dz(d+.03),w,bot:y,top:y+.16,e:5})),{seg,sub:1,c:cloth,m:hide});
     form(x,[[2.960,.40,.300,.440],[2.990,.44,.290,.460],[3.240,.44,.290,.450],[3.270,.42,.300,.440]],cloth,hide,5);form(x,[[2.880,.42,.440,.760],[2.900,.44,.430,.790],[2.970,.44,.430,.780],[2.990,.42,.440,.740]],cloth,hide,5);}
    form(0,[[3.900,.10,.440,.560],[4.060,.10,.440,.570]],pale,hide,5);box(.500,.440,3.430,.10,.30,1.10,pale,hide);
    form(.500,[[3.340,.090,.590,.610],[3.350,.100,.586,.618],[3.520,.100,.586,.618],[3.530,.090,.590,.610]],...chrome,5);}
  });
  if(!far)box(0,.180,3.000,1.40,.030,3.60,ink,satin);
  rod([[-.62,G.rF,A],[.62,G.rF,A]],.030,coal,gloss,close?10:6);
  const mark=g.i.length;
  twin(()=>{const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.020,b=d=>mix(.716,.790,unit((d-1.6)/2.5));
   if(!far){
    line(P,[[1.660,b(1.66)],...range(close?7:3,t=>{const d=mix(1.80,2.560,t);return [d,T(d)-.010];}),[2.660,T(2.66)-.016],[2.690,.900],[2.700,b(2.70)],[2.200,b(2.2)],[1.660,b(1.66)]],.0090,...chrome,.007);
    line(P,[[2.900,b(2.9)],[2.880,.900],[2.900,T(2.9)-.018],[3.000,T(3.0)-.006],...range(close?4:2,t=>{const d=mix(3.1,4.0,t);return [d,T(d)-.006];}),[4.060,T(4.06)-.020],[4.075,.950],[4.050,b(4.05)],[3.5,b(3.5)],[2.900,b(2.9)]],.0090,...chrome,.007);
   }});
  // the shut line of the panel over the back seats
  const roofY=(x,d)=>{let lo=0,up=1;for(let k=0;k<14;k++){const m=(lo+up)/2;if(screen(1,m,0)[2]-dz(0)<d)lo=m;else up=m;}return screen(1,lo,Math.min(.98,Math.abs(x)/Math.max(.01,screen(1,lo,1)[0])))[1];};
  if(hi)twin(()=>{const [a,b,w]=HATCH;rod([].concat(range(5,t=>[w*t,roofY(w*t,a)+.002,a]),range(10,t=>[w,roofY(w,mix(a,b,t))+.002,mix(a,b,t)]),range(5,t=>[w*(1-t),roofY(w*(1-t),b)+.002,b])),.0050,shut,seal,5);});
  ctx.frame=[mark,g.i.length];
  if(hero)tag(ctx,.350,stern(0,.350,.014)[2]+.02,1,'S 400',[.012,.012,.013],[.86,.86,.84],.260,.074);
 },
 };
}

export function openers02j(kit,{carve}){
 const {tint}=kit;
 return {
 // The panel over the back seats tips up about its rear edge.
 sentinel(ctx,parts){
  const [a,b,w]=HATCH,hinge=[7,0,...HINGE],box=[[1,0,0,w],[-1,0,0,w],[0,0,1,b],[0,0,-1,-a]];
  carve(ctx,[{pick:([x,y,d],t)=>t>=parts.cabin&&t<parts.interior&&y>.955&&d>a-.4&&d<b+.4,cut:box,hinge,back:r=>r[9]===kit.PAINTED&&r[12]>.84?[.014,[.50,.42,.58],kit.C(.50,.03,.12)]:null}],kit);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES02J,wheels:WHEELS02J,features:features02j,openers:openers02j};
