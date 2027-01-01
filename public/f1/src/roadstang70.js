// The fastback of 1970: a long pointed bonnet, one wide mouth with a lamp in each end of it and two slots in the corner of the wing outside, a
// window that runs to a point behind a small quarter pane, a roof that falls in one sweep to the end of the boot, haunches that rise beside it,
// three upright lamps a side in a black panel, a black blade on two posts. Drawn with the tools of roadchevelle.js, measured off the photographs
// of the casting (side, front, rear) and the published dimensions of the full-size car. No badges.
import {coupeBay} from './road13.js?v=5';
import {base,blade,boxes,backlight,daylight,dense,draw,lamp,lips,mirror,seams,windscreen,EDGED} from './roadchevelle.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const DEEP=[.006,.007,.008],INK=[.012,.013,.015];
export const F70=.940,L70M=4.760,LID70M=F70+.650;
const L=L70M,F=F70,EDGE=d=>mix(.580,.655,unit(d/1.5));
// The mouth lies back under the edge of the lid, deepest beside the lamps.
const FACE=boxes([0,.770,.448,.668,-.062,.030,.016]);
export const shapeM70={
 ...base,front:F,length:L,fairing:.10,eye:.11,sidewall:[.010,.018],
 shoulder:[.120,.095],sill:.185,
 shoulderAt(d){const e=1-smooth(d/.40),b=1-smooth((L-d)/.40);return [.120-.056*e-.052*b,.095-.050*e-.044*b];},
 arches:[[.372,-.006,0,1],[.386,-.002,0,1]],
 body:[[0,.722,.690,.826],[.05,.752,.726,.856],[.18,.782,.766,.884],[.45,.816,.806,.906],[.94,.862,.852,.918],[1.42,.896,.872,.908],[1.78,.906,.880,.898],[2.20,.906,.888,.892],[2.60,.910,.902,.896],[2.95,.920,.928,.908],[3.30,.930,.954,.922],[3.68,.940,.968,.928],[4.00,.940,.962,.920],[4.36,.930,.944,.904],[4.62,.916,.926,.884],[L,.896,.902,.862]],
 nose:[[.250,.190],[.310,.120],[.370,.084],[.430,.066],[.520,.054],[.600,.036],[.660,.014],[.700,0],[.728,.010]],
 tail:[[.300,.200],[.370,.110],[.440,.064],[.520,.050],[.620,.050],[.720,.036],[.800,.014],[.860,0],[.900,.004]],sweep:[.150,.060],
 relief(a,y,dir){return dir<0?FACE(a,y):-.022*smooth((y-.540)/.016)*smooth((.762-y)/.016)*smooth((.93-a)/.03);},
 roof:[[.840,.980],[.960,1.058],[1.080,1.134],[1.190,1.196],[1.300,1.236],[1.440,1.258],[1.640,1.268],[1.860,1.268],[2.060,1.256],[2.240,1.232],[2.440,1.192],[2.640,1.144],[2.840,1.090],[3.040,1.034],[3.200,.990],[3.320,.958]].map(([x,y])=>[+(x+F).toFixed(3),y]),pull:.055,
 cabin:{a:F+.750,b:F+1.240,c:F+2.060,d:F+3.360,base:.750,roof:.580,door:F+2.020,quarter:F+2.460,drop:.080,crown:.028,round:.100,blend:.20,margin:[.930,.780],trim:.012,header:.052,pillarless:true,frit:.90},
 seat:F+1.560,trimming:['#1c1d1f','#2b2c2f'],
 bonnet(d,x,{yc,yh,f}){
  // the wings stand a little above a lid that rises to a spine in the middle, sharpest at its front edge
  const lie=1-smooth((d-LID70M+.05)/.05);return yc+(yh-yc)*f*f+lie*(.012*(1-smooth(x/mix(.10,.26,unit(d/1.2))))+.010*smooth((x-EDGE(d)+.03)/.03)*(1-smooth((x-.80)/.05))*smooth((d-.10)/.20));
 },
 sideWidth(d,y,{w,top,axles}){
  // a rounded shoulder, a line along the middle of the flank with the body tucked in under it, a haunch over the hind wheel
  const c=y-mix(.640,.690,smooth((d-2.2)/1.2)),k=.40+.60*smooth((d-1.30)/.3)*(1-smooth((d-3.10)/.3));
  return w-.010-.040*unit(c/.26)**1.7-k*.020*smooth(-c/.12)-.046*smooth((.44-y)/.24)+k*.006*bump(c,.022)+lips(axles,d,y,top-.03,.022,.100,.002,.012);
 },
 hem:(d,open)=>Math.max(open,d<.52?mix(.280,.215,smooth(d/.46)):d>4.10?mix(.220,.330,smooth((d-4.10)/.52)):.188),floor:d=>d<.52?.270:d>4.16?.315:.175,
};
const GLASS=[[1.020,.946],[1.330,1.176,.05],[1.560,1.204],[1.900,1.204],[2.060,1.188,.12],[2.440,1.030,.045],[2.420,.968,.05],[2.240,.940,.05],[1.500,.932]].map(([x,y,r])=>[x+F,y,r]);
// The black blade on its two posts: level across the middle, its ends bent down.
export const plank=(ctx,{C,range,grid},{y=1.075,x1=.800,d0=L-.400,chord=.280,c=INK,m}={})=>{
 const {g,dz,bonnet,close,hero,hi,far,twin}=ctx,mat=m||C(.42,.1,.35),N=hero?26:close?16:hi?9:4,sec=[[0,0],[.05,.55],[.40,1],[.90,1.10],[1,.80],[.96,.40],[.50,.10],[.10,-.20],[0,0]];
 grid(g,range(N,u=>{const x=mix(-x1,x1,u),e=smooth((Math.abs(x)-x1+.230)/.200),Y=y-.055*e;return sec.map(([k,h])=>[x,Y+h*.040+.014*k,dz(d0+.060*e+k*(chord-.060*e))]);}),c,mat,true);
 const end=X=>{const e=1,Y=y-.055*e;return sec.slice(0,-1).map(([k,h])=>[X,Y+h*.040+.014*k,dz(d0+.060+k*(chord-.060))]);};
 for(const s of [-1,1]){const p=end(s*x1),q=p.reduce((a,v)=>a.map((h,i)=>h+v[i]/p.length),[0,0,0]);grid(g,[[...p,p[0]],[...p,p[0]].map(()=>q)],c,mat,s>0);}
 if(!far)twin(()=>g.loft([[-.075,.80],[-.050,1],[.040,1],[.080,.70]].map(([v,k])=>({z:dz(d0+.110+v),x:.420,w:.085*k,top:y+.010,bot:bonnet(d0+.110+v,.42)[1]-.02,e:3.5})),{seg:hi?12:6,sub:1,c,m:mat}));
};
// The scoop on the lid: broad and low, open ahead, tapering a little towards the glass.
export const scoop70=(c,m)=>(ctx,{C,range,grid,grille})=>{
 const {g,paint,PAINT,bonnet,dz,hero,close,hi,far}=ctx,ink=c||paint,mat=m?C(...m):PAINT,a=.590,b=1.260,n=close?(hero?14:9):hi?5:2,sec=[[-1.10,-.10],[-1.04,.50],[-.96,.86],[-.84,1],[-.40,1.05],[0,1.06],[.40,1.05],[.84,1],[.96,.86],[1.04,.50],[1.10,-.10]];
 const at=(u,[s,q],z=0)=>{const d=mix(a,b,u),w=mix(.268,.222,u),x=s*w,h=.090*smooth(.45+u*2.2)*(1-smooth((u-.50)/.50)*.82);return [x,bonnet(d,Math.abs(x))[1]+h*q,dz(d+z)];};
 grid(g,range(n,u=>sec.map(s=>at(u,s))),ink,mat,false);if(far)return;
 grid(g,[sec.map(s=>at(0,s)),sec.map(([s,q])=>at(0,[s*.94,q*.84+.02],.003)),sec.map(([s,q])=>at(0,[s*.88,q*.5],.060))],DEEP,grille,true);
};
// o: face (colour and material of the bumpers), wing (false: none), black (the lip under the nose), handle
export const partsM70=(o={})=>draw((ctx,kit)=>{
 const {g,hero,close,hi,far,paint,PAINT,bonnet,side,pane,rail,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille,seal,tint,grid}=kit;
 const satin=C(.42,.1,.35),chrome=[steel,CHROME],ruby=[.74,.030,.022],amber=[.95,.30,.02],silver=[[.70,.70,.69],C(.30,.80,.20)],n=hero?22:close?15:6,shut=tint(paint,.15);
 twin(()=>{
  // ---- the mouth with its level bars, a bright line above it; the lamp in a deep bright ring that fills its end ----
  blob(prow,[[-.02,.464,.652],[.600,.464,.652],[.752,.468,.650],[.768,.480,.638]],DEEP,grille,.004,{n,across:4,r0:0,r1:.030});
  if(hi)for(let j=0;j<(close?8:4);j++){const y=mix(.480,.634,j/(close?7:3));line(prow,[[0,y],[.280,y],[.560,y]],close?.0052:.009,[.040,.042,.046],satin,.012);}
  if(hi){line(prow,[[0,.664],[.300,.664],[.580,.662]],.0085,...chrome,.010);line(prow,[[0,.452],[.300,.452],[.560,.452]],.0065,...chrome,.010);}
  lamp(ctx,prow,.666,.558,.092,.022,{ring:1.16});
  if(close)lamp(ctx,prow,.666,.558,.040,.046,{ring:1.10});
  // ---- two slots, one over the other, in the corner of the wing ----
  if(hi)for(const y of [.520,.594])blob(prow,[[.806,y-.010,y+.020],[.822,y-.014,y+.026],[.900,y-.010,y+.026],[.918,y-.004,y+.018]],DEEP,satin,.003,{n:close?9:5,across:3,r0:.008,r1:.008,rim:[.0048,...chrome,.006]});
  // ---- a slim bumper that follows the point of the nose and runs round to the wing; the body below it, a black lip ----
  blade(ctx,prow,[[-.02,.356,.432,.072],[.200,.358,.434,.070],[.460,.360,.436,.062],[.680,.364,.440,.054],[.820,.370,.444,.046],[.910,.378,.446,.034],[.985,.388,.440,.020],[1.070,.400,.430,.005]],...(o.face||chrome),EDGED);
  if(hi)blob(prow,[[.455,.296,.330],[.468,.290,.336],[.600,.294,.338],[.612,.300,.332]],amber,LENS,.006,{n:6,across:2,r0:.008,r1:.008,rim:[.0045,...chrome,.008]});
  if(hi){const at=(t,k)=>{const x=.760*t,p=prow(x,.286,0);return [x,mix(.286,.176,k)+.034*t**3,p[2]-mix(-.010,.066,k)+.040*t**3];};grid(g,range(close?14:7,t=>[0,.5,1].map(k=>at(t,k))),INK,satin,true);grid(g,range(close?14:7,t=>[at(t,1),[at(t,1)[0],at(t,1)[1]+.005,at(t,1)[2]+.080]]),INK,satin,true);}
  // ---- the tail: a black panel, three upright lamps a side in one bright frame, a bumper that rises round the corner ----
  blob(stern,[[-.02,.546,.752],[.420,.546,.752],[.440,.552,.746]],DEEP,satin,.003,{n:close?9:4,across:3,r0:0,r1:.010});
  blob(stern,[[.418,.540,.758],[.432,.534,.764],[.802,.538,.762],[.818,.546,.752]],...silver,.006,{n:close?12:5,across:3,r0:.012,r1:.014,rim:!hi?null:[.0080,...chrome,.012]});
  for(let k=0;k<3;k++){const x=.448+k*.120;blob(stern,[[x,.572,.728],[x+.010,.564,.736],[x+.070,.564,.736],[x+.080,.572,.728]],ruby,LIGHT,.013,{n:close?6:3,across:far?1:3,r0:.010,r1:.010,rim:!hi?null:[.0058,INK,satin,.015]});}
  blade(ctx,stern,[[-.02,.424,.516,.050],[.300,.424,.516,.050],[.600,.426,.518,.048],[.780,.432,.522,.042],[.870,.440,.530,.032],[.950,.452,.534,.016],[1.040,.464,.526,.004]],...(o.face||chrome),EDGED);
  if(hi)for(const [a,b,y0,y1,c] of [[.300,.360,.500,.590,amber],[4.420,4.560,.470,.520,ruby]])blob(side,[[a,y0+.008,y1-.008],[a+.008,y0,y1],[b-.008,y0,y1],[b,y0+.008,y1-.008]],c,LENS,.007,{n:6,across:2,r0:.005,r1:.005,rim:[.0045,...chrome,.008]});
  // ---- the window, with a post ahead of the small pane ----
  daylight(ctx,GLASS,{c:chrome[0],m:chrome[1],w:.0110,posts:[[F+2.105,F+2.115]]});
  if(far)return;
  line(bonnet,[...(hi?[[.062,0],[.074,.30],[.110,.560]]:[]),...range(close?12:4,t=>{const d=mix(.150,LID70M-.03,t);return [d,EDGE(d)+.010];}),[LID70M,.640],[LID70M+.004,0]],.0060,DEEP,seal,.004);
  if(hi)line(bonnet,dense([[F+3.400,0],[F+3.400,.560],[F+3.460,.580],[L-.050,.560],[L-.030,.530]],.14),.0044,shut,seal,.004);
  if(hi)seams(ctx,[[1.800,.880],[1.764,.760],[1.748,.560],[1.764,.264],[1.792,.234],[3.020,.234],[3.064,.268],[3.090,.480],[3.076,.700],[3.040,.900]],side);
  blob(side,[[2.840,.772,.800],[2.852,.766,.806],[2.990,.766,.806],[3.002,.772,.800]],...(o.handle||chrome),.012,{n:8,across:3,r0:.010,r1:.010});if(hi)blob(side,[[2.936,.696,.724],[2.946,.692,.728],[2.962,.692,.728],[2.972,.696,.724]],...chrome,.007,{n:close?6:3,across:2,r0:.008,r1:.008}); // (its lock)
  if(hi&&o.mirror!==false)mirror(ctx,F+1.070,.870,.970,.85);
  if(hi){g.tube([[.520,.262,dz(4.18)],[.520,.262,dz(4.690)]],.032,.032,{sides:close?10:6,c:steel,m:CHROME});g.lathe([.520,.262,dz(4.691)],[[.026,0],[.0005,0]],{axis:'z',segs:8,c:DEEP,m:satin});}
 });
 if(!far)g.lathe([0,.650,stern(0,.650)[2]+.002],[[.040,0],[.036,.014],[.018,.020],[.0005,.020]],{axis:'z',segs:close?18:8,c:steel,m:CHROME});
 windscreen(ctx,...chrome);backlight(ctx,{apron:8,t0:.10,t1:.78,u0:.76,u1:.72,r:.07,c:chrome[0],m:chrome[1],w:.0125});
 if(o.wing!==false)plank(ctx,kit);
 if(!far)g.box(0,.175,-.05,1.34,.04,2.0,INK,satin);
});
export const bayM70=(kit,api)=>coupeBay(kit,api,{LID:LID70M,EDGE,half:.560,high:.896,lip:9,D:.120,Y:-.110,start:.066,shelf:-.050,floor:.300});
