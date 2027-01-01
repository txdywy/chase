// The drag shell of the finned hardtop of 1957 for the 100% series, a body of its own: a bonnet with two ribs between level wings that end in
// hoods over the lamps, a mouth in a moulded bumper, a screen that runs round the corners to upright posts, a flat roof that rounds off behind, a waist
// with the step in it behind the door, tall fins with a black panel between them that carries the air off the tail. The kit t is that of
// road100-tailor.js. From photographs of the castings and of the full-size hardtop; no scans, no marks.
import {blade,daylight,rounded} from './roadchevelle.js?v=2';
import {shell,lipOver} from './road100-tailor.js?v=2';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';
export const FL=5.300;
const INNER=d=>mix(.780,.735,smooth((d-3.6)/.9));
export const shape=BACK=>({...shell,fairing:.09,front:.970,length:FL,sill:.150,eye:.06,central:true,fan:16,columns:14,crease:{half:d=>INNER(d)-.060,share:.68},dish:true,cuts:[[0,.06,.16,.30,.50,.75,1],[0,.14,.36,.66,1]],sidewall:[.004,.004],arches:[[.330,-.010,0,1],[.430,-.006,0,1]],
 shoulder:[.080,.064],shoulderAt(d){const e=1-smooth(d/.24),b=smooth((d-3.3)/.8);return [.080-.030*e-.054*b,.064-.024*e-.040*b];},
 body:[[0,.792,.840,.850],[.05,.820,.866,.884],[.20,.850,.884,.914],[.50,.876,.898,.938],[1.00,.900,.912,.956],[1.60,.922,.928,.958],[2.10,.932,.936,.950],[2.60,.934,.936,.944],[3.05,.932,.934,.944],[3.28,.936,.950,.948],[3.48,.944,.974,.954],[3.80,.946,.994,.964],[4.10,.954,1.018,.970],[4.50,.996,1.052,.964],[4.90,1.040,1.084,.946],[5.15,1.066,1.102,.928],[FL,1.078,1.112,.914]],
 nose:[[.110,.150],[.190,.080],[.320,.044],[.480,.056],[.620,.060],[.730,.036],[.800,.006],[.840,-.010],[.866,.002]],
 tail:[[.310,.260],[.400,.190],[.540,.130],[.740,.076],[.940,.028],[1.070,.002],[1.112,-.004]],sweep:[.050,.030],
 roof:[[2.080,.990],[2.220,1.100],[2.360,1.206],[2.480,1.290],[2.600,1.342],[2.780,1.372],[3.040,1.388],[3.300,1.384],[3.500,1.362],[3.680,1.312],[3.850,1.228],[3.990,1.126],[4.080,1.040],[4.120,.990]],
 cabin:{a:2.000,b:2.500,c:3.480,d:4.150,base:.795,roof:.640,door:3.300,quarter:3.880,drop:.100,crown:.032,round:.110,blend:.20,margin:[.940,.880],trim:.012,header:.046,pillarless:true,solo:true,frit:.96,wrap:2.560},
 seat:3.020+BACK,trimming:['#22252a','#2c2f34'],
 bonnet(d,x,{yc,yh,f}){
  // two ribs on the lid with a shallow bay between them, level round wings; behind the cabin the fins stand up from a low deck
  const lie=1-smooth((d-1.96)/.12),k=smooth((d-3.30)/.6),q=INNER(d);
  return yc+(yh-yc)*mix(smooth((x-.480)/.300),smooth((x-q+.030)/.090),k)+lie*smooth((d-.03)/.15)*(.022*bump(x-.330,.060)+.006*(1-unit(x/.30))-.010*bump(x-.560,.070));
 },
 sideWidth(d,y,{w,t,top,axles}){
  const k=smooth((d-3.5)/1.0),c=mix(.740,.700,smooth((d-1.2)/1.6));
  return w-.012-.024*(1-k)*unit((y-c)/.20)**1.7+k*.030*smooth((y-.78)/.30)-.010*smooth((c-y)/.05)*(1-smooth((c-.16-y)/.16))*(1-k)-.030*smooth((.34-y)/.20)-.006*t+lipOver(axles,d,y,Math.min(top,.94),.014);
 },
 hem:(d,open)=>Math.max(open,d<.42?mix(.150,.120,smooth(d/.40)):d>4.50?mix(.180,.330,smooth((d-4.50)/.70)):.145),floor:d=>d<.42?.145:d>4.55?.330:.139});
export const parts=t=>{
 t.ctx.kit=t.kit;
 const {ctx,hero,hi,close,far,prow,stern,side,line,blob,twin,mouth,beam,disc,silver,chrome,ink,satin,bonnet,g,range,grid,dz,lin,C,ruby,LIGHT,LENS,drum,deep,grille,pane,rail,screen,paint,PAINT}=t;void silver;
 const S=[[.60,.61,.62],C(.30,.62,.40)],BLACK=lin('#141517'),M=C(.36,.05,.45);
 // ---- the nose: a mouth like a long lens with a bar across it, a pod at each end, the bumper below moulded in and sprayed silver ----
 twin(()=>{
  // (the silver mask round the lamps and the mouth)
  blob(prow,[[-.02,.420,.690],[.560,.420,.690],[.640,.424,.792],[.820,.440,.806],[.848,.470,.790]],...S,.004,{n:hero?14:7,across:hero?6:3,r0:0,r1:.030});
  blob(prow,[[-.02,.470,.636],[.440,.472,.634],[.580,.492,.616],[.640,.520,.590]],deep,grille,.010,{n:hero?14:7,across:4,r0:0,r1:.030,rim:!hi?null:[.0110,...S,.024]});
  if(hi){line(prow,[[0,.554],[.300,.554],[.630,.554]],.0190,...S,.030);for(let j=0;j<(hero?5:2);j++){const y=.494+j*(hero?.030:.09);line(prow,[[0,y],[.300,y],[.520,y]],.0030,[.24,.25,.26],satin,.014);}}
  if(hi)blob(prow,[[-.090,.540,.568],[-.060,.526,.582],[.060,.526,.582],[.090,.540,.568]],...S,.040,{n:6,across:3,r0:.010,r1:.010});
  // (lamps painted white, deep under the hoods of the wings, a small round inlet over each)
  disc(prow,.752,.716,.006,!hi?[[.074,.0005,.010,[.80,.80,.78],LENS]]:[[.092,.080,.004,...S],[.080,.066,.022,...S],[.066,.030,.012,[.82,.82,.80],LENS],[.030,.0005,.020,[.82,.82,.80],LENS]]);
  blade({...ctx,hi:close,close:hero},prow,[[-.02,.130,.420,.110],[.300,.130,.420,.110],[.460,.132,.424,.116],[.640,.134,.432,.120],[.800,.134,.436,.108],[.890,.134,.436,.078],[.960,.136,.430,.044],[1.100,.140,.420,.020],[1.300,.150,.410,.012],[1.420,.160,.400,-.002]],...S,[[0,-.2],[.05,.80],[.26,.92],[.33,.72],[.40,.64],[.58,.70],[.74,.86],[.90,.80],[1,-.1]]);
  const p=prow(.560,.430,0),q=p[2]-dz(0);drum([.560,.436,q],'z',[[.086,-.05],[.070,-.120],[.040,-.180],[.0005,-.205]],...S,hero?20:hi?8:6);
  // ---- the tail: moulded bumper with a stout round pod under each fin, a small red lamp in the fin above it ----
  blade({...ctx,hi:close,close:hero},stern,[[-.02,.420,.560,.070],[.400,.420,.560,.070],[.600,.424,.570,.080],[.760,.430,.580,.080],[.860,.436,.580,.056],[.930,.444,.574,.020],[.990,.456,.562,-.002]],...S);
  {const p2=stern(.800,.600,0),q2=p2[2]-dz(0);drum([.800,.600,q2],'z',[[.092,-.10],[.092,.04],[.070,.094],[.034,.118],[.0005,.124]],...S,hero?18:7);}
  blob(stern,[[.816,.800,.900],[.826,.780,.930],[.880,.780,.930],[.892,.800,.900]],...S,.006,{n:close?8:4,across:3,r0:.012,r1:.012});disc(stern,.854,.852,.014,[[.034,.0005,.010,ruby,LIGHT]]);
 });
 // ---- the black panel between the fins is the raised deck itself, painted; a side plate stands on each fin; a dark hollow closes the tail ----
 {const n=hero?12:hi?5:4,E=FL+.040,Y=d=>mix(1.026,1.118,unit((d-4.20)/1.14)),X=d=>mix(.900,.880,unit((d-4.20)/1.14));
  twin(()=>{const e=range(n,u=>{const d=mix(4.200,E,u);return [d,Y(d)-.075,Y(d)+mix(.002,.185,u**.85)];});for(const s of [-1,1])grid(g,e.map(([d,a,b])=>[a,mix(a,b,.5),b].map(y=>[X(d)+.012*s+.10*(y-a),y,dz(d+(y-a)*.30)])),BLACK,M,s<0);
   grid(g,e.map(([d,a,b])=>[-1,1].map(s=>[X(d)+.012*s+.10*(b-a),b,dz(d+(b-a)*.30)])),BLACK,M,false);
   grid(g,range(3,v=>[-1,1].map(s=>{const [d,a,b]=e.at(-1),y=mix(a,b,v/3);return [X(d)+.012*s+.10*(y-a),y,dz(d+(y-a)*.30)];})),BLACK,M,true);
   blob(stern,[[-.02,.680,1.030],[.640,.680,1.040],[.730,.720,1.050],[.750,.780,1.040]],BLACK,M,.004,{n:hero?8:4,across:3,r0:0,r1:.020});});}
 // ---- the scoop at the foot of the screen, its dark mouth; a dart on each rib ----
 {const y=.975,form=(rows,c,m,e=6)=>g.loft(rows.map(([d,w,b,T])=>({z:dz(d),w,bot:b,top:T,e})),{seg:hero?20:hi?8:6,sub:1,c,m});form([[1.730,.260,y-.06,y+.090],[1.745,.276,y-.06,y+.100],[1.930,.270,y-.06,y+.092],[2.060,.220,y-.06,y+.040]],...chrome);if(hi)for(const x of [-.066,.066])g.loft([[1.726,.110],[1.750,.110]].map(([d,w])=>({z:dz(d),x,w,bot:y+.010,top:y+.080,e:5})),{seg:hero?14:8,sub:1,c:deep,m:grille});
  if(hi)blob(bonnet,[[1.620,-.02,.190],[1.690,-.02,.215],[1.985,-.02,.215]],ink,satin,.004,{n:close?8:4,across:3,r0:.01,r1:.01});}
 if(hero)twin(()=>g.loft([[.130,.10],[.160,.8],[.220,1],[.320,.5],[.380,.08]].map(([d,k])=>({x:.330,z:dz(d),w:.056*k,top:bonnet(d,.330)[1]+.004+.040*k,bot:bonnet(d,.330)[1]-.010,e:2.2})),{seg:close?12:6,sub:1,c:S[0],m:S[1]}));
 // ---- the glass in broad sprayed frames: the screen ends at an upright post; the side window has a level head, falls in a curve behind, and its foot steps up ----
 twin(()=>{
  daylight({...ctx,close:hero},[[2.640,1.292,.03],[2.900,1.306],[3.260,1.302],[3.520,1.258,.14],[3.740,1.130,.12],[3.852,1.004,.03],[3.500,.992],[3.330,.976],[3.180,.950],[2.640,.950,.02]],{c:S[0],m:S[1],w:.0190,foot:2.640});
  if(far)return;
  const at=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},fr=(k,u,l)=>{const p=screen(0,k,u);return [p[0],p[1]+l*.9,p[2]-l*.5];},bk=(k,u,l)=>{const p=screen(2,k,u);return [p[0],p[1]+l*.9,p[2]+l*.5];};
  line(at,[[2.604,.946],[2.610,1.120],[2.600,1.310]],.0330,...S,.0110,true);line(at,[[3.330,.984],[3.322,1.120],[3.306,1.296]],.0130,...S,.0090,true);
  if(hi)line(at,[[2.080,.944],[2.300,.944],[2.600,.946]],.0150,...S,.0100);
  if(hi){line(fr,range(hero?8:4,q=>[.985,.985*q]),.0110,...S,.007);line(fr,range(close?8:4,q=>[.025,.985*q]),.0110,...S,.007);
   line(bk,rounded([[.050,0],[.050,.900,.05],[.960,.900,.05],[.960,0]],hero?3:1),.0120,...S,.007);}
  // (the hole for the pipes)
  blob(side,[[1.960,.160,.225],[1.990,.150,.240],[2.300,.150,.240],[2.330,.160,.225]],ink,satin,.004,{n:hero?8:4,across:3,r0:.02,r1:.02});
 });void paint;void PAINT;
};
