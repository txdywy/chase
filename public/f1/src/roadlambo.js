// The wedges of Sant'Agata: the Aventador of 2011, one line from the beak over the screen to the tail, folds in place of curves, a black blade that
// leans in the scoop behind the door, three arrows in every lamp. Drawn from the published dimensions and from photographs square on; no scans,
// no third-party meshes, no badges.
import {dress,rowsTo,shell,fit,hemOf,curve,mix,unit,smooth,bump,DARK,HOLE} from './roadmid.js?v=1';
import {lipOver} from './road100-tailor.js?v=1';
import {opened} from './road100-open.js?v=1';

export const AV={L:4.770,W:2.030,H:1.136,front:1.005,wb:2.780};
const L=AV.L,line2=p=>d=>{let i=1;while(i<p.length-1&&d>p[i][0])i++;const [a,b]=[p[i-1],p[i]];return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));};
// the fold of the flank; the scoop behind the door: where it begins and where its rear edge stands at each height
const fold=line2([[0,.420],[1.40,.655],[2.70,.788],[3.30,.735],[4.10,.735],[4.78,.660]]),seam=y=>2.525+(y-.34)*.33,gill=y=>2.850+(y-.34)*.66,lid=d=>.800-.19*(d-2.68);
let whole=0;
const duct=(d,y)=>whole?0:-.155*unit((d-seam(y))/(gill(y)-seam(y)))**1.2*(1-smooth((d-gill(y))/.030))*smooth((lid(d)-y)/.022)*smooth((y-.335)/.030);
const wall=(d,y,{w,t,top,axles})=>{const f=fold(d),door=smooth((d-1.40)/.25)*(1-smooth((d-3.00)/.45)),c=(y-f);
 // over the fold the flank leans in at one angle; under it the door is drawn in, and comes out again to the sill
 return w-.006-(c>0?c*(.30+.32*(1-smooth((d-1.30)/.40))*smooth(d/.4)+.22*smooth((d-3.0)/.5)):0)-door*(.052*smooth(-c/.30)*smooth((y-.200)/.16)-.012*(1-smooth((y-.250)/.03)))-.030*smooth((.30-y)/.14)*(1-door)+duct(d,y)+lipOver(axles,d,y,top,.014);};
export const aventadorShape=fit({...shell,front:AV.front,length:L,sill:.125,fairing:.055,crisp:.005,columns:18,fan:30,well:.56,clearance:.026,pull:.12,
 stations:hero=>Array.from({length:hero?16:7},(_,i)=>2.56+i*(hero?.040:.095)),
 shoulderAt(d){const e=smooth(d/.40),r=smooth((d-2.7)/.6),b=smooth((4.78-d)/.40);return [mix(.050,.075+.035*(1-smooth((d-1.3)/.4))+.060*r,e)*mix(.6,1,b),mix(.022,.040+.020*(1-smooth((d-1.3)/.4))+.040*r,e)*mix(.5,1,b)];},arches:[[.368,.012,0,1],[.392,.010,0,1]],
 body:[[0,.430,.430,.700],[.05,.452,.460,.785],[.15,.492,.512,.866],[.30,.545,.588,.930],[.50,.606,.676,.970],[.70,.662,.738,.990],[.90,.716,.777,1.000],[1.03,.748,.788,1.003],[1.20,.772,.782,.998],[1.40,.774,.756,.984],[1.60,.764,.738,.968],[1.90,.780,.760,.958],[2.30,.812,.794,.960],[2.68,.846,.826,.970],[3.00,.872,.851,.986],[3.30,.890,.870,1.002],[3.73,.900,.885,1.015],[4.00,.895,.884,1.013],[4.30,.876,.870,.996],[4.55,.854,.852,.962],[4.70,.838,.838,.925],[4.770,.828,.828,.890]],
 nose:[[.125,.060],[.150,.004],[.180,.006],[.205,.055],[.300,.085],[.375,.034],[.405,0],[.424,.006]],tail:[[.262,.190],[.330,.090],[.420,.016],[.470,0],[.495,.028],[.600,.062],[.720,.050],[.790,.016],[.822,.002]],sweep:[.330,.290],
 roof:[[1.28,.886],[1.54,.984],[1.815,1.074],[1.98,1.105],[2.28,1.124],[2.52,1.128],[2.78,1.118],[3.07,1.086],[3.40,1.036],[3.72,.974],[3.96,.926]],
 cabin:{a:1.005,b:1.835,c:3.000,d:4.140,base:.800,roof:.560,door:2.640,quarter:2.900,pillarless:true,closed:true,crown:.016,round:.06,pull:[.230,.070,0,0],blend:.16,margin:[.955,.60],trim:.012,header:.040,frit:.92,
  plan:d=>.030*smooth((1.35-d)/.25)+.030*smooth((d-2.9)/.5)+.050*smooth((d-3.4)/.7),
  outline:[[1.250,.772,.782],[1.360,.752,.830],[1.550,.744,.908],[1.800,.768,.990],[2.100,.798,1.044],[2.400,.826,1.058],[2.660,.850,1.046],[2.750,.858,1.030],[2.860,.868,.886]]},
 seat:2.240,dash:[.92,.16,.08],eye:.18,
 cuts:(d,y1,y0,hero)=>{const F=fold(d),up=hero?4:2,low=hero?8:5,on=y0<F-.10&&y1>F+.030,f=on?F:mix(y1,y0,.30);return [...Array.from({length:up},(_,i)=>mix(y1,f+.005,i/up)),f+.005,f-.010,...Array.from({length:low},(_,i)=>mix(f-.010,y0,(i+1)/low))];},
 bonnet(d,x,{yc,yh,w}){
  if(d<1.6){const k=smooth((1.6-d)/.45),e=mix(.300,.440,unit(d)),r=w-.09;return mix(yc,yh,unit((x-e)/(r-e))**1.15)+k*smooth((d-.12)/.3)*(-.010*(1-unit(Math.abs(x-e-.10)/.10))+.006*(1-unit(x/e)));}
  const r=smooth((d-3.0)/.5);return mix(mix(yc,yh,smooth((x-.790)/.130)),mix(yc,yh,smooth((x-.600)/.250))-.020*(1-smooth((x-.50)/.10))*(1-smooth((d-4.35)/.2)),r);},
 sideWidth:wall,hem:hemOf(L,.125,.128,.290),floor:d=>d<.45?.118:d>4.0?mix(.125,.270,smooth((d-4.0)/.45)):.125,
},[.340,.362])(AV.wb);
// an arrow of light: three strokes from a foot, as in every lamp of these cars
const arrow=(t,f,x,y,k,c,m,l,w=.0085)=>{const {line,twin}=t;twin(()=>{line(f,[[x+.120*k,y+.004],[x+.030*k,y],[x,y+.030*k],[x+.020*k,y+.064*k]],w,c,m,l,true);});};
const louvres=(t,rows,w0,w1,c,m)=>{const {g,grid,twin,range,pick,hi}=t,f=t.onBack();if(!hi)return;twin(()=>{for(const [v0,v1,h] of rows)grid(g,range(pick(6,4,2),u=>{const x=u*mix(w0,w1,(v0-rows[0][0])/(rows.at(-1)[1]-rows[0][0]));return [f(x,v0,.004),f(x,v0+.006,h),f(x,v1-.012,h+.006),f(x,v1,h-.006),f(x,v1-.004,.002)];}),c,m,true);});};

export const aventador=({mirror}={})=>dress(t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,blob,twin,joint,silver,ink,satin,gloss,bonnet,ruby,LIGHT,chrome,disc,clear,LENS,paint,PAINT,g,grid,range,pick,dz,rod,screen,black,CF,lay,board,bars,back,patch,kit,tint,box,shut,seal,pane}=t,white=[.92,.94,.97],net=[[.050,.052,.058],kit.grille],pit=[[.022,.023,.026],satin];void pane;
 // ---- the face: a beak over a low slot, a five-sided duct at each corner behind a painted arm that bends down to the lip ----
 twin(()=>{lay(front,[[0,.166],[.330,.166],[.350,.172]],[[0,.288],[.410,.296],[.430,.284]],HOLE,kit.grille,.004,{n:12,across:5,rim:[.006,...black]});
  lay(prow,[[.415,.262],[.480,.176],[.700,.196],[.920,.238]],[[.418,.272],[.505,.362],[.720,.412],[.900,.446]],HOLE,kit.grille,.005,{n:16,across:6,rim:[.0065,...black]});
  bars(prow,[[[.450,.236],[.680,.252],[.900,.290]],[[.440,.290],[.680,.310],[.890,.342]],[[.480,.332],[.690,.360],[.880,.392]]],.0055,net,.013);
  board(prow,0,1.16,[[.158,.002],[.150,.034],[.136,.048],[.122,.040],[.126,-.05]],CF,.10);
  if(hi)line(prow,[[.560,.176],[.660,.306],[.665,.392]],.0100,...CF,.020);});
 // ---- the eyes: a dark five-sided pane, a bent bright line in it ----
 twin(()=>{lay(nose,[[.560,.592],[.665,.520],[.796,.543]],[[.562,.600],[.652,.692],[.816,.716]],[.030,.032,.038],LENS,.005,{n:12,across:6,rim:[.0062,...black]});
  if(hi){line(nose,[[.592,.594],[.668,.542],[.722,.612],[.786,.688]],.0095,white,LENS,.013,true);line(nose,[[.668,.542],[.776,.560]],.0085,white,LENS,.013,true);disc(nose,.668,.644,.010,[[.027,.020,0,...chrome],[.020,.0005,.004,white,LENS]]);}
  if(hi)line(side,[[.395,.440],[.520,.452]],.0100,[.86,.36,.04],LENS,.006);});
 // ---- the lid, the vents by the screen ----
 if(!far){joint(bonnet,[[.225,0],[.245,.300],[.300,.560]],.0050);joint(bonnet,[[.500,.690],[.760,.700],[1.020,.755],[1.180,.800]],.0050);
  if(hi)twin(()=>lay(bonnet,[[1.045,.560],[1.110,.735]],[[1.120,.590],[1.170,.740]],...black,.005,{n:5,across:2}));}
 // ---- the door and its sunk handle; the blade in the scoop; the skirt with its lower edge drawn out ----
 joint(side,[[1.420,.700],[1.385,.640],[1.430,.480],[1.452,.262],[2.520,.312],[2.560,.360]],.0050);joint(side,[[2.545,.345],[2.620,.560],[2.705,.800]],.0050);
 if(hi)twin(()=>{lay(side,[[2.380,.708],[2.580,.726]],[[2.360,.734],[2.590,.758]],paint.map(v=>v*.30),PAINT,.004,{n:5,across:2});line(side,[[2.395,.722],[2.570,.742]],.0080,paint,PAINT,.010);});
 twin(()=>{// (the blade: a woven slab that leans with the scoop, its edge ahead thin)
  grid(g,range(pick(10,7,4,2),q=>{const y=mix(.338,.752-.030*1,q);return [[-.185,-.020],[-.172,.012],[-.030,.018],[.004,.006],[.010,-.002]].map(([o,l])=>{const d=gill(y)+o;whole=0;const p=side(Math.min(d,gill(y)-.032),y);whole=1;try{const r=side(d,y);return [mix(p[0],r[0],unit((o+.185)/.185))+l,y,r[2]];}finally{whole=0;}});}),...pit,false);
  lay(side,[[1.480,.215],[1.620,.160],[2.800,.160],[3.180,.165]],[[1.480,.224],[1.640,.178],[2.780,.178],[3.180,.180]],...black,.004,{n:10,across:2});
  board(side,1.415,3.330,[[.168,.002],[.160,.024],[.140,.030],[.124,.024],[.128,-.04]],CF,.05);
  // the small gill ahead of the rear wheel
  lay(side,[[3.180,.330],[3.265,.170],[3.325,.170]],[[3.190,.344],[3.300,.520],[3.330,.540]],paint.map(v=>v*.35),PAINT,.004,{n:6,across:4});if(hi)line(side,[[3.185,.336],[3.300,.525]],.0090,paint,PAINT,.012);
  if(hi)line(side,[[4.200,.668],[4.340,.704]],.0100,ruby,LENS,.006);});
 // ---- the glass; behind it the black scoop let into the pillar ----
 t.paneEdge(.0105,black);t.post(2.560,.850,2.530,.016);
 patch([[2.780,.862],[3.060,.892],[3.330,.916]],[[2.800,1.032],[2.980,1.000],[3.340,.924]],HOLE,kit.grille,.004,{n:9,across:4,rim:[.0065,...black]});
 if(hi)patch([[2.900,.900],[3.100,.915]],[[2.900,.992],[3.080,.950]],.0?[]:[.040,.042,.047],satin,.014,{n:4,across:3});
 if(hi){const w=.0050,q=(v,u)=>{const p=screen(1,v,u);return [p[0],p[1]+.004,p[2]];};twin(()=>g.tube(range(8,u=>q(.970-.05*u,u*.985)),w,w*.7,{sides:4,c:shut,m:seal}));}
 // ---- the cover of the engine: slats between two painted rails, narrowing to the tail ----
 back(.060,.900,v=>mix(.560,.440,smooth(v)),HOLE,kit.grille,.005,12);louvres(t,[[.075,.245,.022],[.250,.420,.022],[.425,.590,.020],[.595,.750,.018],[.755,.880,.014]],.550,.450,[.020,.021,.024],satin);
 if(hi){const f=t.onBack();twin(()=>g.tube([f(0,.052,.006),f(.34,.055,.006),f(.565,.110,.008),f(.520,.500,.008),f(.440,.905,.007),f(.200,.945,.005),f(0,.950,.005)],.0075,.006,{sides:4,c:DARK,m:satin}));}
 // ---- the tail: a lip, three arrows of light a side, a great net under each, the pipe in its own frame, a black foot with fins ----
 twin(()=>{lay(stern,[[.350,.728],[.470,.680],[.880,.690]],[[.352,.738],[.450,.770],[.880,.774]],[.020,.021,.024],gloss,.010,{n:14,across:7,rim:[.0062,...black]});
  for(const x of [.450,.585,.720])arrow(t,stern,x,.696,1,ruby,LIGHT,.021,close?.0110:.014);
  lay(stern,[[.360,.486],[.500,.452],[.880,.480]],[[.430,.640],[.500,.662],[.880,.660]],HOLE,kit.grille,.012,{n:16,across:10,rim:[.0068,...black]});
  bars(stern,[[[.400,.520],[.870,.526]],[[.412,.566],[.870,.570]],[[.430,.610],[.870,.614]]],.0050,net,.018);if(close)for(let j=0;j<7;j++)line(stern,[[.500+j*.054,.476],[.500+j*.054,.652]],.0040,...net,.018);
  lay(stern,[[0,.266],[.560,.268],[.880,.276]],[[0,.392],[.330,.396],[.540,.340],[.900,.350]],...pit,.010,{n:14,across:5,rim:[.0062,...black]});
  board(stern,.270,1.02,[[.296,.002],[.286,.026],[.266,.034],[.250,.026],[.254,-.06]],CF,.10);});
 if(!far){lay(stern,[[-.205,.312],[-.150,.268],[.150,.268],[.205,.312]],[[-.205,.318],[-.150,.364],[.150,.364],[.205,.318]],...silver,.012,{n:12,across:4,rim:[.009,...chrome]});lay(stern,[[-.180,.313],[-.138,.282],[.138,.282],[.180,.313]],[[-.180,.317],[-.138,.350],[.138,.350],[.180,.317]],HOLE,kit.grille,.017,{n:12,across:3});
  lay(stern,[[-.200,.520],[.200,.520]],[[-.210,.640],[.210,.640]],tint(paint,.45),PAINT,.004,{n:4,across:3,rim:[.0050,shut,PAINT]});joint(stern,[[0,.448],[.355,.448]],.0045);}
 // (the lip across the deck, highest in the middle)
 twin(()=>grid(g,range(pick(12,8,4,2),u=>{const x=.900*u,h=.024*(1-smooth((u-.80)/.20));return [[4.520,-.003],[4.600,h*.55],[4.730,h],[4.745,h-.008],[4.740,-.012]].map(([d,l])=>{const p=bonnet(d,x);return [p[0],p[1]+l,p[2]];});}),[.020,.021,.024],gloss,false));
 t.fins([.12,.36,.62],{d0:4.42,d1:L-.010,y0:.212,y1:.300,lean:.07});
 // ---- the mirrors: long pods on a bent foot ----
 if(mirror!==false)t.mirrorAt([1.600,.970,.895],[1.560,.800,.770],{w:.190,h:.056,r:.020,long:.140,e:3.4});
 if(far)return;t.cowl(.016);t.under([],4.1);t.wipe();void rod;void blob;void box;void dz;void clear;void ink;
});

// ==== the Centenario as a roadster: the same tub with the roof gone, two hoops behind the seats that run down into the cover of the engine, a longer
// beak over a black sill full of blades, slats in the scoop, one thin line of light across the tail over a floor that sweeps up between fins ====
export const CT={L:4.924,W:2.062,H:1.143,front:1.075,wb:2.700};
const Lc=CT.L,s1=CT.front-AV.front,pack=(shape,parts)=>opened({shapes:{own:shape},wheels:{},features:kit=>({own:dress(parts)(kit)})},'own',shape.well0);
// (the hoops behind the seats: how high the deck stands over its edge there)
const hoops=(d,x)=>{const k=smooth((d-2.985)/.045)*(1-smooth((d-3.05)/1.05)),m=bump(x-.330,.150),e=1-smooth((x-.560)/.120);return k*e*(.186+.062*m*(1-smooth((d-3.10)/.60)));};
const centS=fit({...shell,front:CT.front,length:Lc,sill:.125,fairing:.055,crisp:.005,columns:18,fan:30,well:.56,clearance:.026,
 stations:hero=>Array.from({length:hero?16:7},(_,i)=>2.62+i*(hero?.040:.095)),
 shoulderAt(d){const e=smooth(d/.40),r=smooth((d-2.76)/.6),b=smooth((Lc-d)/.40),f=1-smooth((d-1.36)/.4);return [mix(.050,.075+.035*f+.060*r,e)*mix(.6,1,b),mix(.022,.040+.020*f+.040*r,e)*mix(.5,1,b)];},arches:[[.372,.012,0,1],[.396,.010,0,1]],
 body:[[0,.400,.400,.640],[.05,.424,.430,.745],[.15,.466,.484,.850],[.30,.520,.566,.930],[.50,.584,.660,.978],[.70,.642,.728,1.004],[.90,.696,.773,1.014],[1.075,.744,.790,1.016],[1.26,.772,.784,1.008],[1.46,.776,.758,.990],[1.66,.768,.740,.972],[1.96,.782,.762,.962],[2.36,.814,.796,.964],[2.74,.848,.828,.976],[3.06,.874,.853,.994],[3.36,.892,.874,1.012],[3.775,.902,.890,1.028],[4.10,.896,.888,1.026],[4.40,.880,.876,1.006],[4.65,.860,.860,.966],[4.84,.850,.850,.915],[4.924,.846,.846,.880]],
 nose:[[.112,.060],[.135,.006],[.160,.010],[.200,.075],[.290,.095],[.345,.040],[.374,0],[.394,.006]],tail:[[.300,.300],[.400,.210],[.520,.130],[.640,.080],[.740,.050],[.790,.014],[.838,0]],sweep:[.360,.290],
 cabin:{a:1.068,b:1.880,c:2.990,d:3.900,base:.800,roof:.560,door:2.700,quarter:2.960,crown:.016,round:.06,margin:[.955,.60],trim:.012},
 seat:2.440,eye:.18,
 cuts:(d,y1,y0,hero)=>{const F=fold(d-s1),up=hero?4:2,low=hero?8:5,on=y0<F-.10&&y1>F+.030,f=on?F:mix(y1,y0,.30);return [...Array.from({length:up},(_,i)=>mix(y1,f+.005,i/up)),f+.005,f-.010,...Array.from({length:low},(_,i)=>mix(f-.010,y0,(i+1)/low))];},
 bonnet(d,x,{yc,yh,w}){
  if(d<1.66){const k=smooth((1.66-d)/.45),e=mix(.260,.440,unit(d)),r=w-.09;return mix(yc,yh,unit((x-e)/(r-e))**1.15)+k*smooth((d-.12)/.3)*(-.016*(1-unit(Math.abs(x-e-.12)/.12))+.010*(1-smooth((x-e+.03)/.05)));}
  const r=smooth((d-3.06)/.5);return mix(mix(yc,yh,smooth((x-.790)/.130)),mix(yc,yh,smooth((x-.600)/.250))-.014*(1-smooth((x-.50)/.10))*(1-smooth((d-4.45)/.2)),r)+hoops(d,x);},
 sideWidth:(d,y,o)=>wall(d-s1,y,{...o,axles:o.axles.map(([a,r])=>[a-s1,r])}),hem:hemOf(Lc,.125,.118,.330),floor:d=>d<.45?.110:d>4.1?mix(.125,.300,smooth((d-4.1)/.5)):.125,
 well0:{foot:[1.068,.800],top:[1.880,.560,1.140],bow:.215,pit:[1.700,2.980],half:.690,floor:.300,seat:2.500,x:.360,trim:['#1a1b1e','#141518','#0f1012'],rim:'#17181b',shape:{cabin:{open:{foot:[1.068,.800],top:[1.880,.560,1.140],bow:.215,plain:true,bare:true}}}},
},[.350,.372])(CT.wb);
const centP=t=>{
 const {hi,close,far,prow,stern,nose,front,side,line,twin,joint,silver,satin,gloss,bonnet,ruby,LIGHT,chrome,disc,LENS,paint,PAINT,g,grid,range,pick,black,CF,lay,board,bars,kit,tint,shut,dz}=t,white=[.92,.94,.97],net=[[.050,.052,.058],kit.grille],pit=[[.022,.023,.026],satin];
 // ---- under the beak all is black: two shelves with upright blades between them ----
 twin(()=>{lay(prow,[[0,.150],[.420,.152],[.700,.172],[.900,.206]],[[0,.268],[.420,.276],[.700,.340],[.880,.402]],HOLE,kit.grille,.005,{n:18,across:6,rim:[.0065,...black]});
  bars(prow,[[[0,.212],[.420,.214],[.700,.244],[.880,.292]]],.0100,CF,.030);
  if(hi)for(const [x,a,b] of [[.170,.150,.268],[.360,.152,.274],[.550,.160,.300],[.730,.176,.350]])grid(g,range(4,u=>{const y=mix(a,b,u);return [[-.008,.004],[-.007,.060],[0,.070],[.007,.060],[.008,.004]].map(([o,l])=>prow(x+o,y,l));}),...CF,true);
  board(prow,0,1.24,[[.150,.002],[.140,.036],[.126,.052],[.110,.044],[.114,-.05]],CF,.10);
  // (the upright vent at the corner, ahead of the wheel)
  lay(side,[[.560,.300],[.680,.200]],[[.500,.520],[.660,.560]],HOLE,kit.grille,.004,{n:5,across:6,rim:[.0060,...black]});if(hi)line(side,[[.545,.420],[.680,.440]],.0080,white,LENS,.012);});
 // ---- the eyes: a long narrow wedge, light along its foot and up its end ----
 twin(()=>{lay(nose,[[.395,.485],[.600,.505],[.826,.590]],[[.400,.496],[.640,.610],[.844,.690]],[.030,.032,.038],LENS,.005,{n:14,across:6,rim:[.0062,...black]});
  if(hi){line(nose,[[.420,.494],[.610,.524],[.812,.602],[.826,.664]],.0095,white,LENS,.013,true);line(nose,[[.610,.524],[.690,.602]],.0085,white,LENS,.013,true);}});
 // ---- the lid: two folds and a dark slot in each ----
 if(!far){joint(bonnet,[[.330,0],[.345,.250],[.400,.480]],.0050);joint(bonnet,[[.500,.560],[.800,.640],[1.080,.760],[1.240,.810]],.0050);
  if(hi)twin(()=>lay(bonnet,[[.840,.250],[1.000,.330],[1.010,.440]],[[.800,.300],[.960,.450],[.985,.470]],...black,.005,{n:6,across:3}));}
 // ---- the door; slats across the scoop; the sill with its fin ----
 joint(side,[[1.480,.700],[1.445,.640],[1.490,.480],[1.512,.262],[2.580,.312],[2.620,.360]],.0050);joint(side,[[2.605,.345],[2.680,.560],[2.765,.800]],.0050);
 if(hi)twin(()=>{lay(side,[[2.440,.712],[2.600,.728]],[[2.430,.736],[2.610,.756]],paint.map(v=>v*.25),PAINT,.004,{n:5,across:2});});
 twin(()=>{
  const slab=(y,o,l)=>{const d=gill(y)+s1+o;whole=0;const p=side(Math.min(d,gill(y)+s1-.034),y);whole=1;try{const r=side(d,y);return [mix(p[0],r[0],unit((o+.215)/.215))+l,y,r[2]];}finally{whole=0;}};
  grid(g,range(pick(10,7,4,2),q=>[[-.215,-.020],[-.200,.012],[-.030,.018],[.004,.006],[.010,-.002]].map(([o,l])=>slab(mix(.340,.735,q),o,l))),...pit,false);
  if(close)for(let j=0;j<6;j++){const y=.380+j*.060;g.tube(range(4,u=>slab(y+.014*u,mix(-.190,-.040,u),mix(.013,.018,u))),.0062,.0050,{sides:4,c:[.075,.078,.086],m:satin});}
  lay(side,[[1.540,.215],[1.680,.150],[3.000,.150],[3.300,.158]],[[1.540,.226],[1.700,.205],[2.900,.210],[3.080,.250]],...CF,.006,{n:12,across:3});
  lay(side,[[2.900,.160],[3.250,.160]],[[3.040,.260],[3.260,.420]],...CF,.030,{n:5,across:4,rim:[.006,...black]});
  board(side,1.480,3.400,[[.176,.002],[.166,.034],[.142,.044],[.122,.036],[.126,-.04]],CF,.05);
  lay(side,[[3.260,.420],[3.350,.420]],[[3.230,.560],[3.330,.590]],HOLE,kit.grille,.004,{n:4,across:4});});
 // ---- the cover of the engine: dark hoops, a window between them, slats ----
 twin(()=>{lay(bonnet,[[3.010,.180],[3.420,.250]],[[3.010,.500],[3.420,.420]],[.030,.031,.035],satin,.006,{n:10,across:7});});
 if(!far)for(const [a,b,w] of [[3.480,3.560,.400],[3.610,3.690,.390],[3.740,3.820,.370],[3.870,3.940,.340]])lay(bonnet,[[a,-w],[a,w]].map(([d,x])=>[d+.05*0,x]),[[b,-w*.94],[b,w*.94]],...pit,.008,{n:8,across:3});
 joint(bonnet,[[3.060,.640],[3.500,.600],[4.050,.480],[4.300,.420],[4.310,0]],.0050);
 // ---- the tail: a line of light that forks at its ends, blades that sweep up from the floor, the pipes in one frame ----
 twin(()=>{lay(stern,[[0,.700],[.480,.700],[.700,.640],[.860,.700]],[[0,.752],[.480,.764],[.700,.774],[.868,.784]],[.018,.019,.022],gloss,.008,{n:18,across:5});
  line(stern,[[0,.744],[.480,.750],[.660,.744],[.840,.766]],hi?.0085:.012,ruby,LIGHT,.020,true);line(stern,[[.660,.744],[.760,.690],[.840,.696]],hi?.0085:.012,ruby,LIGHT,.020,true);
  lay(stern,[[0,.300],[.500,.302],[.860,.330]],[[0,.690],[.480,.690],[.700,.632],[.880,.660]],HOLE,kit.CARBON,.010,{n:16,across:9,rim:[.0062,...black]});
  if(hi)for(const x of [.250,.460,.660,.850])grid(g,range(close?8:4,u=>{const y=mix(.270,.672-.10*smooth((x-.5)/.4),u),o=mix(.150,.020,smooth(u));return [[-.012,.006],[-.010,o],[0,o+.010],[.010,o],[.012,.006]].map(([a,l])=>stern(x+a-.05*(1-u)*x,y,l));}),...CF,false);
  board(stern,0,1.00,[[.342,.002],[.330,.090],[.308,.110],[.290,.090],[.294,-.06]],CF,.10);});
 if(!far){lay(stern,[[-.180,.420],[-.130,.372],[.130,.372],[.180,.420]],[[-.180,.426],[-.140,.500],[.140,.500],[.180,.426]],...silver,.030,{n:12,across:4});lay(stern,[[-.160,.422],[-.120,.386],[.120,.386],[.160,.422]],[[-.160,.426],[-.126,.486],[.126,.486],[.160,.426]],HOLE,kit.grille,.035,{n:12,across:3});if(hi)for(const x of [-.075,0,.075])disc(stern,x,.436,.037,[[.032,.026,.004,...chrome],[.026,.0005,0,...black]]);
  lay(stern,[[-.200,.580],[.200,.580]],[[-.200,.670],[.200,.670]],tint(paint,.55),PAINT,.022,{n:4,across:2});}
 twin(()=>grid(g,range(pick(12,8,4,2),u=>{const x=.880*u,h=.026*(1-smooth((u-.86)/.14));return [[4.660,-.003],[4.760,h*.5],[4.890,h],[4.905,h-.008],[4.900,-.012]].map(([d,l])=>{const p=bonnet(d,x);return [p[0],p[1]+l,p[2]];});}),paint,PAINT,false));
 // ---- the frame of the screen, dark; mirrors on carbon arms ----
 t.edge([.020,.021,.024],satin,.0150);t.mirrorAt([1.660,.985,.900],[1.620,.810,.775],{w:.190,h:.054,r:.020,long:.140,e:3.4,foot:CF});
 if(far)return;t.under([],4.2);t.wipe();void front;void shut;void dz;
};
const cent=pack(centS,centP);
export const centenarioShape=o=>({...cent.shapes.own,...o,cabin:{...cent.shapes.own.cabin,...o?.cabin}}),centenario=kit=>cent.features(kit).own;

// ==== the Huracan of 2014: one arc from the lip to the tail, a pointed window that runs on in black to the haunch, a black wedge cut into the sill
// ahead of the rear wheel, a six-sided net right across the tail between two forked lamps ====
export const HR={L:4.459,W:1.924,H:1.165,front:1.005,wb:2.620};
const Lh=HR.L,foldH=line2([[0,.430],[1.30,.610],[2.60,.735],[3.30,.760],[4.459,.700]]);
const wedge=curve([[2.45,.180],[2.62,.300],[2.80,.372],[3.02,.360],[3.25,.300]]);
const wallH=(d,y,{w,t,top,axles})=>{const f=foldH(d),c=y-f,door=smooth((d-1.35)/.25)*(1-smooth((d-2.80)/.55)),r=smooth((d-2.8)/.5);
 return w-.004-(c>0?c*(.42+.10*(1-smooth((d-1.3)/.4))+.16*r):0)-door*.046*smooth(-c/.34)*(1-.55*smooth((.30-y)/.14))-.030*smooth((.32-y)/.18)*(1-door)-.050*smooth((d-2.44)/.12)*(1-smooth((d-3.10)/.18))*smooth((wedge(d)-y)/.030)+lipOver(axles,d,y,top,.013);};
export const huracanShape=fit({...shell,front:HR.front,length:Lh,sill:.125,fairing:.075,crisp:.006,columns:17,fan:30,well:.54,clearance:.026,pull:.12,
 shoulderAt(d){const e=smooth(d/.40),r=smooth((d-2.7)/.6),b=smooth((Lh-d)/.40),f=1-smooth((d-1.3)/.4);return [mix(.050,.090+.040*f+.055*r,e)*mix(.6,1,b),mix(.022,.050+.022*f+.040*r,e)*mix(.5,1,b)];},arches:[[.364,.012,0,1],[.376,.010,0,1]],
 body:[[0,.440,.436,.690],[.05,.466,.464,.770],[.15,.516,.514,.840],[.25,.560,.560,.882],[.45,.640,.638,.922],[.67,.722,.704,.944],[.88,.784,.762,.950],[1.005,.806,.788,.950],[1.20,.802,.788,.944],[1.40,.796,.768,.932],[1.70,.804,.768,.918],[2.10,.842,.790,.912],[2.50,.872,.822,.916],[2.85,.896,.850,.930],[3.20,.908,.872,.950],[3.625,.914,.884,.962],[3.90,.908,.882,.956],[4.15,.892,.870,.930],[4.32,.876,.860,.890],[4.42,.862,.852,.850],[4.459,.852,.846,.820]],
 nose:[[.128,.070],[.150,.010],[.180,.006],[.205,.050],[.300,.070],[.385,.030],[.418,0],[.436,.004]],tail:[[.270,.200],[.330,.100],[.420,.030],[.500,0],[.560,.010],[.600,.050],[.740,.050],[.790,.014],[.845,0]],sweep:[.340,.300],
 roof:[[1.21,.900],[1.43,.990],[1.65,1.066],[1.87,1.108],[2.20,1.134],[2.52,1.134],[2.85,1.106],[3.18,1.066],[3.51,1.010],[3.80,.956]],
 cabin:{a:.985,b:1.730,c:2.860,d:3.960,base:.760,roof:.535,door:2.480,quarter:3.240,pillarless:true,closed:true,crown:.024,round:.08,pull:[.180,.070,0,0],blend:.16,margin:[.955,.60],trim:.012,header:.040,frit:.92,
  plan:d=>.030*smooth((1.30-d)/.25)+.030*smooth((d-2.8)/.5)+.090*smooth((d-3.25)/.65),
  outline:[[1.180,.822,.832],[1.350,.800,.892],[1.550,.794,.966],[1.750,.804,1.032],[2.100,.826,1.078],[2.520,.858,1.082],[2.830,.880,1.056],[3.030,.892,.994],[3.215,.902,.914]]},
 seat:2.140,dash:[.92,.16,.08],eye:.18,
 cuts:(d,y1,y0,hero)=>{const F=foldH(d),up=hero?4:2,low=hero?8:5,on=y0<F-.10&&y1>F+.026,f=on?F:mix(y1,y0,.30);return [...Array.from({length:up},(_,i)=>mix(y1,f+.005,i/up)),f+.005,f-.010,...Array.from({length:low},(_,i)=>mix(f-.010,y0,(i+1)/low))];},
 bonnet(d,x,{yc,yh,w}){
  if(d<1.6){const k=smooth((1.6-d)/.45),e=mix(.320,.440,unit(d)),r=w-.10;return mix(yc,yh,smooth((x-e)/(r-e))**.9)+k*smooth((d-.2)/.3)*.007*(1-unit(Math.abs(x-e+.10)/.06));}
  const r=smooth((d-3.0)/.5);return mix(mix(yc,yh,smooth((x-.740)/.140)),mix(yc,yh,smooth((x-.560)/.250)),r);},
 sideWidth:wallH,hem:hemOf(Lh,.125,.130,.270),floor:d=>d<.45?.120:d>3.8?mix(.125,.250,smooth((d-3.8)/.45)):.125,
},[.332,.346])(HR.wb);
export const huracan=dress(t=>{
 const {hi,close,far,prow,stern,nose,front,side,line,twin,joint,silver,satin,gloss,bonnet,ruby,LIGHT,chrome,disc,LENS,paint,PAINT,g,grid,range,pick,screen,black,CF,lay,board,bars,back,patch,kit,tint,shut,seal,drum}=t,white=[.92,.94,.97],net=[[.050,.052,.058],kit.grille],pit=[[.022,.023,.026],satin];
 // ---- under the lip a black opening right across; two painted blades that lean out in it ----
 twin(()=>{lay(prow,[[0,.170],[.400,.172],[.600,.186],[.820,.226]],[[0,.300],[.400,.316],[.620,.364],[.835,.414]],HOLE,kit.grille,.012,{n:22,across:9,rim:[.0065,...black]});
  bars(prow,[[[0,.214],[.400,.218],[.800,.268]],[[0,.258],[.400,.264],[.820,.326]]],.0055,net,.013);
  lay(prow,[[.330,.172],[.395,.172]],[[.560,.350],[.625,.366]],paint,PAINT,.020,{n:3,across:6});if(hi)line(prow,[[.720,.206],[.640,.290],[.700,.386]],.0085,...CF,.020);
  board(prow,0,1.10,[[.164,.002],[.156,.030],[.142,.042],[.126,.036],[.130,-.05]],CF,.10);});
 // ---- the eyes: a wedge that climbs the wing, two forks of light in it ----
 twin(()=>{lay(nose,[[.450,.512],[.575,.468],[.735,.516]],[[.455,.522],[.610,.620],[.790,.656]],[.030,.032,.038],LENS,.005,{n:12,across:6,rim:[.0060,...black]});
  if(hi){for(const [x,y] of [[.530,.505],[.655,.535]]){line(nose,[[x-.030,y+.040],[x,y-.014],[x+.092,y+.010]],.0085,white,LENS,.013,true);line(nose,[[x,y-.014],[x+.046,y+.066]],.0080,white,LENS,.013,true);}}
  if(hi)line(side,[[.390,.468],[.530,.484]],.0100,[.86,.36,.04],LENS,.006);});
 // ---- the lid with its three-sided end, two fine folds ----
 if(!far){joint(bonnet,[[.190,0],[.182,.100],[.215,.140],[.225,.440]],.0048);joint(bonnet,[[.225,.440],[.600,.600],[.980,.740],[1.110,.780]],.0050);if(hi)twin(()=>line(bonnet,[[.330,.330],[.900,.300]],.0040,tint(paint,.7),PAINT,.004));}
 // ---- the door, its flat handle; the wedge in the sill ----
 joint(side,[[1.390,.740],[1.370,.560],[1.380,.200],[2.440,.260],[2.580,.390],[2.730,.700],[2.740,.780],[2.650,.840]],.0050);
 if(hi)twin(()=>{const q=[[2.420,.672],[2.440,.650],[2.640,.690],[2.655,.712],[2.640,.726],[2.440,.692],[2.420,.672]];line(side,q,.0052,shut,seal,.004);});
 twin(()=>{lay(side,[[1.380,.140],[2.300,.140],[2.700,.142],[3.240,.146]],[[1.380,.176],[2.300,.206],[2.760,.340],[3.240,.268]],...pit,.011,{n:22,across:9});
  lay(side,[[2.560,.220],[2.800,.216],[3.060,.240]],[[2.640,.286],[2.800,.330],[3.070,.292]],HOLE,kit.grille,.016,{n:8,across:4,rim:[.0055,...black]});
  board(side,1.390,3.250,[[.168,.002],[.160,.022],[.142,.028],[.126,.022],[.130,-.04]],CF,.05);
  if(hi)line(side,[[4.000,.560],[4.140,.606]],.0100,ruby,LENS,.006);});
 // ---- glass: black behind the door to the point; the pane over the engine between two rails ----
 t.hips(3.240);t.paneEdge(.0105,black);t.post(2.500,.850,2.460,.022);
 patch([[2.740,.874],[2.980,.890],[3.200,.903]],[[2.800,1.056],[3.010,.996],[3.205,.914]],[.020,.021,.025],gloss,.004,{n:8,across:4});
 if(hi)twin(()=>g.tube(range(8,u=>{const p=screen(1,.965-.03*u,u*.985);return [p[0],p[1]+.004,p[2]];}),.0050,.0035,{sides:4,c:shut,m:seal}));
 back(.050,.900,v=>mix(.660,.560,smooth(v)),HOLE,kit.grille,.005,12);louvres(t,[[.075,.225,.018],[.250,.400,.018],[.425,.565,.017],[.590,.720,.015],[.745,.865,.012]],.640,.570,[.020,.021,.024],satin);
 if(hi){const f=t.onBack();twin(()=>g.tube([f(0,.045,.005),f(.655,.048,.007),f(.560,.905,.006),f(0,.915,.005)],.0070,.0055,{sides:4,c:DARK,m:satin}));}
 // ---- the tail: a lip, the net from side to side, forked lamps on its upper edge, the black foot with a pipe pair at each side ----
 twin(()=>{lay(stern,[[0,.606],[.420,.606],[.480,.560],[.740,.560],[.870,.640]],[[0,.716],[.420,.716],[.480,.742],[.740,.750],[.872,.728]],HOLE,kit.grille,.008,{n:20,across:7,rim:[.0065,...black]});
  bars(stern,[[[0,.634],[.850,.640]],[[0,.662],[.860,.672]],[[0,.690],[.860,.700]]],.0045,net,.014);if(close)for(let j=0;j<13;j++)line(stern,[[.030+j*.062,.590+.0*j],[.030+j*.062,.716]],.0035,...net,.014);
  lay(stern,[[.460,.712],[.700,.712],[.840,.640],[.872,.660]],[[.440,.744],[.720,.750],[.862,.730],[.876,.700]],[.020,.021,.024],gloss,.018,{n:14,across:7});
  line(stern,[[.470,.726],[.740,.730],[.838,.660]],hi?.0120:.014,ruby,LIGHT,.036,true);if(hi)line(stern,[[.740,.730],[.850,.722]],.0100,ruby,LIGHT,.036,true);
  lay(stern,[[0,.232],[.500,.236],[.860,.250]],[[0,.420],[.360,.420],[.460,.392],[.860,.396]],...pit,.007,{n:16,across:6,rim:[.0060,...black]});
  board(stern,0,.980,[[.282,.002],[.270,.030],[.250,.040],[.234,.030],[.238,-.05]],CF,.10);
  if(hi)for(const x of [.500,.640]){const p=stern(x,.336,0),d=p[2]-t.dz(0);drum([x,.336,d+.010],'z',[[.0005,-.10],[.054,-.10],[.054,.024],[.046,.030],[.044,-.05]],...silver,close?20:9);drum([x,.336,d-.020],'z',[[.045,-.01],[.0005,.002]],...black,close?16:8);}});
 if(!far){lay(stern,[[-.250,.462],[.250,.462]],[[-.250,.560],[.250,.560]],tint(paint,.50),PAINT,.004,{n:4,across:3,rim:[.0050,shut,PAINT]});joint(stern,[[0,.590],[.440,.590],[.480,.546],[.780,.546],[.880,.600]],.0045);}
 twin(()=>grid(g,range(pick(12,8,4,2),u=>{const x=.800*u,h=.020*(1-smooth((u-.80)/.20));return [[4.260,-.003],[4.340,h*.6],[4.430,h],[4.442,h-.008],[4.438,-.012]].map(([d,l])=>{const p=bonnet(d,x);return [p[0],p[1]+l,p[2]];});}),paint,PAINT,false));
 t.fins([.10,.30],{d0:4.12,d1:Lh-.020,y0:.190,y1:.290,lean:.06});
 t.mirrorAt([1.590,.930,.905],[1.560,.760,.800],{w:.185,h:.054,r:.020,long:.140,e:3.2});
 if(far)return;t.cowl(.016);t.under([],3.8);t.wipe();void front;void disc;void chrome;
});
