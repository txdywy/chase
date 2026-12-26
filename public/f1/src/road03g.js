// A two-seat show coupe of 2003 in the form the Red Line Club and its makers' dinner had that year: a pointed nose with a small shield for a grille,
// high round haunches, flanks drawn in between the wheels and one long canopy under a painted roof. The canopy lifts in the game only.
// From photographs of five issues of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const L0=3.800,HINGE=[.880,3.080];
const SEAM=[[1.560,.800],[1.500,.700],[1.470,.520],[1.500,.250],[1.540,.225],[2.520,.225],[2.600,.330],[2.690,.560],[2.660,.820]];

export const SHAPES03G={
 goldenarrow:{
  thin:true,front:.710,length:L0,fairing:.12,crisp:.012,clearance:.020,ownDoors:true,eye:.05,
  shoulder:[.200,.150],sill:.160,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.60),b=smooth((d-2.5)/.6);return [.200-.060*e-.010*b,.150-.060*e+.030*b];},
  arches:[[.350,.006,0,1],[.390,.006,0,1]],
  body:[[0,.420,.390,.400],[.03,.462,.430,.500],[.12,.532,.500,.640],[.30,.612,.610,.780],[.50,.668,.690,.850],[.71,.708,.738,.882],[1.00,.756,.762,.886],[1.45,.802,.790,.866],[2.00,.826,.806,.846],[2.45,.850,.834,.852],[2.80,.884,.892,.886],[3.10,.908,.944,.916],[3.31,.898,.950,.920],[3.50,.850,.906,.900],[3.66,.776,.816,.862],[3.76,.706,.726,.812],[L0,.660,.670,.770]],
  nose:[[.150,.170],[.200,.090],[.250,.030],[.320,.002],[.370,0],[.420,.018]],
  tail:[[.200,.140],[.280,.060],[.400,.016],[.520,0],[.600,.006],[.670,.020]],
  sweep:[.330,.200],
  roof:[[1.450,.830],[1.600,.900],[1.780,.972],[1.950,1.030],[2.120,1.066],[2.300,1.080],[2.500,1.072],[2.700,1.044],[2.880,1.004],[3.020,.962],[3.130,.916]],pull:.180,
  cabin:{a:1.400,b:2.020,c:2.560,d:3.160,base:.720,roof:.540,door:2.600,quarter:2.860,drop:.050,crown:.050,round:.140,blend:.30,margin:[.900,.880],trim:.012,header:.080,pillarless:true,frit:.850,pull:[.200,.120,.010,.060]},
  columns:12,seat:2.150,trimming:['#1b1c1f','#8a8f96'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a low spine from the shield to the glass, the wings standing over the lid on each side of it
   const on=smooth((d-.10)/.35)*(1-smooth((d-1.35)/.20));
   return yc+(yh-yc)*f*f+on*(.016*(1-smooth((x-mix(.090,.330,unit(d/1.4)))/.090))-.010*bump(x-mix(.260,.520,unit(d/1.4)),.10));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.070-q)/.050)*smooth((top-.010-y)/.08));});
   // the flank falls in behind the front wing and comes out again into the haunch; a ledge at its foot
   const v=(y-.45)*.30,m=smooth((d-1.300-v)/.20)*(1-smooth((d-2.560+v*1.2)/.26)),c=.640;
   return w-.012-.030*(1-t)*0-.074*m*smooth((c-y)/.20)*(1-.72*smooth((.270-y)/.050))-.030*smooth((.32-y)/.16)*(1-m)+o;
  },
  hem:(d,open)=>Math.max(open,d<.36?mix(.190,.160,smooth(d/.36)):d>3.50?mix(.170,.230,smooth((d-3.50)/.28)):.160),floor:d=>d<.36?.190:d>3.5?.230:.150,
 },
};
export const WHEELS03G={
 // ten slim plated spokes
 goldenarrow:{polished:true,count:10,width:.0150,lip:.014,twist:0,dish:.014,taper:[1.20,1.0,.95,1.15],caliper:'#1c1d20',cap:'#c8ccd0'},
};

export function features03g(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022],milk=[.80,.78,.71],yolk=[.88,.62,.04];
 return {
 goldenarrow(ctx){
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
  twin(()=>{
   // ---- nose: a small shield of plate, two round lamps a side let into the wing, a dark blade under the chin ----
   blob(prow,[[-.02,.226,.438],[.030,.246,.434],[.070,.312,.424],[.094,.380,.410]],...chrome,.008,{n:close?8:4,across:close?5:3,r0:0,r1:.018,rim:!hi?null:[.007,...chrome,.012]});
   blob(prow,[[-.02,.252,.420],[.024,.268,.416],[.056,.326,.406],[.072,.376,.396]],deep,grille,.012,{n:close?6:3,across:4,r0:0,r1:.010});
   if(hi)for(const y of [.300,.336,.372])line(prow,[[0,y],[.030+(y-.300)*.42,y]],.0045,...chrome,.018);
   for(const [x,y,r] of [[.230,.352,.040],[.352,.356,.054]])disc(prow,x,y,.004,!hi?[[r,.0005,.008,clear,LENS]]:[[r+.004,r-.008,.005,...chrome],[r-.008,r*.45,.004,clear,LENS],[r*.45,.0005,.014,clear,LENS]]);
   beam(prow,0,1.100,close?[[.120,-.02],[.126,.030],[.140,.044],[.168,.046],[.192,.030],[.204,.004]]:[[.122,-.02],[.145,.044],[.200,.004]],[ink,gloss]);
   // ---- tail: a lamp in a black bezel each side, a black bumper, two pipes ----
   blob(stern,[[.400,.480,.600],[.420,.468,.612],[.700,.480,.608],[.760,.496,.590]],ink,gloss,.004,{n,across:4,r0:.016,r1:.024});
   for(const x of [.480,.620])disc(stern,x,.540,.008,!hi?[[.046,.0005,.008,ruby,LIGHT]]:[[.052,.044,.004,...chrome],[.044,.020,.010,ruby,LIGHT],[.020,.0005,.018,x>.5?ruby:clear,x>.5?LIGHT:LENS]]);
   beam(stern,0,1.080,close?[[.200,-.02],[.208,.030],[.230,.044],[.290,.046],[.330,.036],[.346,.006]]:[[.202,-.02],[.240,.044],[.344,.006]],[ink,gloss]);
   if(hi)line(stern,dense([[0,.400],[.330,.400],[.360,.430],[.360,.640]],.1),.0050,shut,seal,.004);
   if(far)return;
   // ---- bonnet: two slots beside the spine, the lid's line ----
   line(bonnet,dense([[.180,0],[.200,.200],[.300,.430],[.700,.520],[1.200,.600],[1.400,.640]],.12),.0050,shut,seal,.004);
   if(hi)blob(bonnet,[[1.040,.070,.110],[1.050,.064,.118],[1.190,.082,.138],[1.200,.088,.132]],deep,grille,.004,{n:6,across:3,r0:.004,r1:.004,rim:!hi?null:[.005,shut,PAINT,.006]});
   // ---- flank: the door, the hooked vent behind the front wheel, its handle, a mirror ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   if(hi)line(side,dense([[1.260,.640],[1.330,.560],[1.360,.440],[1.350,.330]],.06),.0090,shut,seal,.004);
   if(hi)blob(side,[[2.440,.700,.722],[2.452,.696,.726],[2.560,.700,.732],[2.572,.706,.728]],...chrome,.012,{n:7,across:3,r0:.008,r1:.008});
   if(hi){rod([[.660,.820,1.700],[.780,.850,1.690]],.014,ink,satin);g.loft([[-.050,.30],[-.030,.82],[.016,1],[.034,.80]].map(([v,k])=>({z:dz(1.680+v),x:.850,w:.150*k,top:.885+.044*k,bot:.885-.044*k,e:2.4})),{seg:close?16:8,sub:close?2:1,c:paint,m:PAINT});}
   if(hi)for(const x of [.200,.280])drum([x,.215,3.700],'z',[[.0005,-.30],[.032,-.30],[.032,.12],[.026,.124],[.023,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){box(0,.170,2.000,1.30,.030,1.80,ink,satin);if(hi)for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.62,r,d],[.62,r,d]],.030,coal,gloss,close?10:6);}
  const mark=g.i.length;
  // ---- what is on the canopy: a bright line round the side glass, the bow over the seats ----
  twin(()=>{const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.018,b=.866;
   if(hi)line(P,[[1.720,b],[1.860,.930],[2.000,T(2.0)-.004],...range(close?6:3,t=>{const d=mix(2.10,2.600,t);return [d,T(d)];}),[2.720,T(2.72)-.010],[2.840,.900],[2.880,b],[2.300,b-.004],[1.720,b]],.0060,ink,satin,.005);});
  ctx.frame=[mark,g.i.length];
  if(hero)tag(ctx,.470,stern(0,.470,.014)[2],1,'ARROW 3',[.012,.012,.013],[.86,.86,.84],.260,.074);
 },
 };
}

export function openers03g(kit,{carve}){
 const {tint}=kit;
 return {
 // The whole canopy, roof and glass together, tips back about its tail.
 goldenarrow(ctx,parts){
  const hinge=[7,0,...HINGE];
  carve(ctx,[{pick:(c,t)=>t>=parts.cabin&&t<parts.interior||t>=ctx.frame[0]&&t<ctx.frame[1],hinge,back:r=>r[9]===kit.PAINTED&&r[12]>.84?[.010,tint(ctx.paint,.55),ctx.PAINT]:null}],kit);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES03G,wheels:WHEELS03G,features:features03g,openers:openers03g};
