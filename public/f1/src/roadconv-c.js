// Convention cars, set three: artwork and trim, from photographs of each car.
import {studio,redline,branded,glazed,several} from './roadconv-kit.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {STRIDE,lin} from './mesh.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];

// Broad square capitals, as on the boards of a race meeting: strokes on a unit square (x to the right, y down).
const WIDE={A:['0 1 0 .2 .15 0 .85 0 1 .2 1 1','0 .62 1 .62'],B:['0 0 .9 0 1 .1 1 .4 .9 .5 1 .6 1 .9 .9 1 0 1 0 0','0 .5 .9 .5'],C:['1 .28 1 .12 .88 0 .12 0 0 .12 0 .88 .12 1 .88 1 1 .88 1 .72'],D:['0 0 .85 0 1 .15 1 .85 .85 1 0 1 0 0'],E:['1 0 0 0 0 1 1 1','0 .5 .9 .5'],G:['1 .28 1 .12 .88 0 .12 0 0 .12 0 .88 .12 1 .88 1 1 .88 1 .52 .5 .52'],I:['.5 0 .5 1'],L:['0 0 0 1 1 1'],N:['0 1 0 0 1 1 1 0'],O:['.12 0 .88 0 1 .12 1 .88 .88 1 .12 1 0 .88 0 .12 .12 0'],R:['0 1 0 0 .88 0 1 .12 1 .46 .88 .58 0 .58','.62 .58 1 1'],S:['1 .26 1 .12 .88 0 .12 0 0 .12 0 .38 .12 .5 .88 .5 1 .62 1 .88 .88 1 .12 1 0 .88 0 .74'],T:['0 0 1 0','.5 0 .5 1'],U:['0 0 0 .88 .12 1 .88 1 1 .88 1 0'],V:['0 0 .5 1 1 0'],
 0:['.12 0 .88 0 1 .12 1 .88 .88 1 .12 1 0 .88 0 .12 .12 0'],1:['.05 0 .55 0 .55 1','.10 1 1 1'],2:['0 .26 0 .12 .12 0 .88 0 1 .12 1 .4 .88 .5 .12 .5 0 .62 0 1 1 1'],3:['0 .28 0 .12 .12 0 .88 0 1 .12 1 .40 .9 .5 1 .6 1 .88 .88 1 .12 1 0 .88 0 .72','.34 .5 .9 .5'],4:['.78 1 .78 0 .62 0 0 .56 0 .72 1 .72'],5:['1 0 0 0 0 .42 .88 .42 1 .54 1 .88 .88 1 .12 1 0 .88 0 .76'],7:['0 0 1 0 1 .16 .45 1'],8:['.12 0 .88 0 1 .12 1 .4 .88 .5 1 .6 1 .88 .88 1 .12 1 0 .88 0 .6 .12 .5 0 .4 0 .12 .12 0','.12 .5 .88 .5'],9:['1 .56 .12 .56 0 .46 0 .12 .12 0 .88 0 1 .12 1 .88 .88 1 0 1'],'-':['.1 .5 .9 .5']};
// (h: height, w: width of the whole word, pen: thickness, all in metres; slant: how far the top leans to the right)
const wide=({c,X,Y,M,flipped,scaleY},text,x,y,h,w,ink,{pen=.18,slant=0,gap=.24,turn=0,edge,ew=.01}={})=>{
 const n=text.length,u=w/(n+(n-1)*gap),p=pen*h;c.save();c.translate(X(x),Y(y));c.scale(1,scaleY());if(flipped())c.scale(-1,1);if(turn)c.rotate(turn);c.transform(1,0,-slant,1,0,0);c.scale(M,M);c.lineCap='butt';c.lineJoin='miter';c.miterLimit=3;
 const draw=(s,lw)=>{c.strokeStyle=s;c.lineWidth=lw;[...text].forEach((ch,i)=>{const l=-w/2+i*u*(1+gap)+p/2,W=u-p,H=h-p;for(const s of WIDE[ch]||[]){const q=s.split(' ').map(Number);c.beginPath();for(let k=0;k<q.length;k+=2)c[k?'lineTo':'moveTo'](l+q[k]*W+(!k&&(q[2]!==q[0])&&q[3]===q[1]&&(q[0]===0||q[0]===1)?(q[0]?p/2:-p/2):0),-H/2+q[k+1]*H);c.stroke();}});};
 if(edge)draw(edge,p+2*ew);draw(ink,p);c.restore();
};
// Everything of the donor's own goes: the car draws its fascias itself.
const bare=()=>true;
// Glass of another colour; k: how dark (.25 as made, .95 closed).
const smoke=(col,k)=>(ctx,{GLASS})=>{const {g}=ctx,c=lin(col);for(let i=0;i<g.v.length;i+=STRIDE)if(g.v[i+9]===GLASS[0]&&g.v[i+11]===GLASS[2]){for(let j=0;j<3;j++)g.v[i+6+j]=c[j];g.v[i+11]=k;}};
// Two words in white round the wall of each tyre.
const walls=(a,b,{h=.030,arc=[.26,.34],out=.5,turn=0}={})=>(ctx,kit,{branded})=>{if(!ctx.close)return;const {G,spec}=ctx;for(const k of [0,1]){const rim=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,r=rim+((k?G.rR:G.rF)-.016-rim)*out;branded(ctx,k,a,r,h,arc[0],turn);branded(ctx,k,b,r,h,arc[1],turn+Math.PI);}};

// ---- the small saloon: broad arches pressed in one with the wings, bumpers back on, no racing parts ----
const saloon=(ctx,kit)=>{
 const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,line,patch,band,twin,blob,prow,stern,screen,pane}=ctx,{C,LIGHT,LENS,CHROME,METAL,black,grey,steel,red,seal,grille,rubber,range,tint,grid}=kit,{stud}=clubTools(kit),{rod,drum,box,tip,lamp}=clubTools(kit).shop(ctx),{blade,dense}=forms26(kit);
 const shut=[.20,.20,.19],satin=C(.42,.1,.35),silver=[.62,.62,.63],dull=C(.36,.30,.35),orange=lin('#fb8a1c'),scarlet=lin('#e02a1c'),deep=[.006,.007,.009],lens=[.70,.66,.42];
 twin(()=>{
  // One bright panel from lamp to lamp, ribbed across; the lamps stand on it in two pairs.
  blob(front,[[-.02,.588,.742],[.660,.588,.744],[.700,.598,.736]],[.30,.30,.31],dull,.003,{n:14,across:4,r0:0,r1:.020,rim:[.005,[.05,.05,.055],satin,.004]});
  if(hi)for(let j=0;j<(close?6:3);j++){const y=close?.606+j*.0215:.615+j*.045;band(front,0,.345,y,y+.011,silver,dull,.010,close?8:3);}
  if(close)grid(g,range(6,t=>{const y=mix(.592,.740,t);return [front(.352,y,.004),front(.360,y,.020),front(.368,y,.004)];}),silver,dull);
  blob(front,[[.372,.592,.742],[.690,.594,.742]],silver,dull,.010,{n:10,across:4,r0:.024,r1:.030});
  for(const x of [.448,.606]){const p=front(x,.666,.010);lamp([x,.666,p[2]-dz(0)],[.02,.02,-1],.060,{ring:silver,ringM:dull,c:lens,out:.022,bucket:.03});}
  // Signals in the valance, a slim bumper, the bright chin under it.
  blob(front,[[.470,.500,.532],[.650,.500,.530]],orange,C(.26,.03,.8),.005,{n:8,across:2,r0:.010,r1:.012});
  if(hi)line(front,[[0,.560],[.700,.560]],.0040,tint(paint,.55),seal,.002);
  blade(ctx,prow,0,far?[[.352,0],[.394,.052],[.436,0]]:[[.350,-.02],[.354,.022],[.372,.044],[.396,.052],[.418,.044],[.432,.024],[.436,-.02]],silver,dull,{end:.875,tuck:.004});
  const lip=far?[[.338,.004],[.236,.034],[.230,-.03]]:[[.344,-.012],[.330,.014],[.300,.018],[.270,.026],[.250,.042],[.232,.046],[.224,.036],[.226,-.03]];
  grid(g,range(hero?24:close?14:hi?8:3,t=>{const u=.905*t,k=smooth((.935-u)/.09);return lip.map(([y,l])=>prow(u,y+.012*smooth((u-.62)/.3),l*k));}),silver,CHROME);
  if(close){for(const x of [.30,.62])grid(g,[-.008,.008].map(w=>[[.338,.012],[.300,.034],[.262,.040]].map(([y,l])=>prow(x+w,y,l+.006))),silver,CHROME);
   blob(prow,[[-.02,.278,.322],[.27,.278,.322]],deep,grille,.022,{n:8,across:2,r0:0,r1:.012});blob(prow,[[.34,.278,.322],[.58,.280,.322]],deep,grille,.023,{n:8,across:2,r0:.010,r1:.012});}
  // Tail: a lamp in a bright frame either side, the clear part inboard; one bumper; the plate between two lamps of its own.
  blob(stern,[[.318,.650,.782],[.690,.650,.784]],silver,dull,.010,{n:10,across:3,r0:.014,r1:.016});
  blob(stern,[[.340,.668,.764],[.398,.668,.765]],[.42,.42,.43],LENS,.016,{n:6,across:3,r0:.006,r1:.004});
  blob(stern,[[.404,.668,.765],[.668,.668,.766]],red,LIGHT,.017,{n:10,across:3,r0:.004,r1:.010});
  blade(ctx,stern,0,far?[[.322,0],[.370,.046],[.418,0]]:[[.320,-.02],[.324,.022],[.342,.040],[.370,.048],[.396,.040],[.412,.022],[.416,-.02]],silver,dull,{end:1.12,back:true,tuck:.006});
  blob(rear,[[.168,.560,.728],[.232,.560,.728]],silver,dull,.026,{n:10,across:4,r0:.026,r1:.026});
  if(far)return;
  // Seams: lid, cowl, door, boot.
  line(bonnet,[[.050,0],[.052,.60],[.085,.655],[.55,.672],[.940,.676],[.968,.650],[.974,0]],.0034,shut,seal,.002);
  line(bonnet,[[3.52,0],[3.52,.615],[3.56,.655],[3.93,.645],[4.090,.625]],.0032,shut,seal,.003);
  for(const [d,x] of [[.150,.505],[3.955,.520]]){stud(g,(u,v,l)=>bonnet(d+u,x+v,l),0,0,.030,black,satin,close?16:8);if(close)stud(g,(u,v,l)=>bonnet(d+u,x+v,l+.012),0,0,.012,[.24,.24,.25],METAL,10);}
  const door=[[1.205,.870],[1.198,.76],[1.196,.46],[1.202,.290],[1.222,.262],[2.195,.262],[2.222,.292],[2.232,.46],[2.236,.76],[2.238,.880]];
  if(hi)line(side,close?dense(door,.10):door,.0028,lin('#8a5a18'),seal,.003);
  patch(side,[[2.078,.806,.816],[2.092,.798,.826],[2.206,.800,.826],[2.222,.806,.818]],silver,CHROME,.012,3,3);
  // Fuel door, markers, the bright-framed vent in the root of the roof.
  if(hi)stud(g,(u,v,l)=>side(4.005+u,.612+v,l),0,0,.030,scarlet,C(.3,.03,.8),close?14:8);
  blob(side,[[.076,.690,.716],[.176,.690,.716]],scarlet,C(.3,.03,.8),.005,{n:8,across:2,r0:.012,r1:.012});
  const on=(d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];};
  const slot=(a,b,lo,up,k,c,m,l)=>grid(g,range(4,t=>[lo,up].map(y=>on(mix(a,b,t)+(y===up?-k:0),y,l))),c,m,true);
  slot(3.175,3.395,.938,.998,.030,silver,dull,.008);slot(3.202,3.372,.949,.988,.020,deep,rubber,.012);
  // The bright line round the glass, and the gutter over it; the black post of the door.
  if(hi){const r=.0115,tube=(p,q=r)=>g.tube(p,q,q*.8,{sides:hero?6:4,c:silver,m:dull});
   const w=(z,h)=>{const p=pane(z,h),e=ctx.rail(z);return [p[0]+.004,Math.min(h,e[1]-.012),p[2]];},lo=.938;
   tube([w(2.995,lo),w(2.60,lo),w(2.2,lo),w(1.7,lo),w(1.270,lo),...range(6,t=>{const z=mix(1.270,1.700,t);return w(z,mix(lo,1.350,t));}).slice(1),...range(5,t=>w(mix(1.78,2.70,t),1.360)),...range(5,t=>w(mix(2.79,3.020,t),mix(1.330,lo+.03,t))),w(2.995,lo)]);
   for(const k of [0,2]){const e=k?.905:.930;tube([...range(6,t=>{const p=screen(k,mix(.02,.97,t),e);return [p[0],p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(k,.975,e*(1-t));return [p[0],p[1]+.006,p[2]];}).slice(1)],r*.95);tube(range(8,t=>{const p=screen(k,.02,e*(1-t));return [p[0],p[1]+.006,p[2]];}),r*.95);}
   const post=range(4,t=>{const y=mix(.930,1.352,t);return [2.225,2.262,2.318,2.352].map((z,i)=>on(z,y,i===0||i===3?.002:.016));});grid(g,post,black,satin,true);}
 });
 // (the flap of the tank is on the right alone)
 if(hi)line(side,[[3.438,.742],[3.532,.742],[3.540,.752],[3.538,.826],[3.530,.834],[3.440,.834],[3.432,.826],[3.430,.752],[3.438,.742]],.0056,[.80,.50,.06],C(.34,.1,.6),.004);
 // Plate, pipe.
 {const z=rear(0,.644,.022)[2];box(0,.644,z-G.z0,.330,.130,.020,silver,dull);box(0,.644,z-G.z0+.011,.286,.092,.006,[.74,.74,.73],C(.3,.03,.8));if(close)clubTools(kit).letters(g,(x,y,l)=>[x,.644+y,z+.015+l],'CEU',0,0,.205,.062,orange,seal,{pen:.26,lift:.001});}
 tip(-.225,.248,4.185,.026,steel,CHROME);if(hi){rod([[-.225,.248,4.12],[-.25,.250,3.95],[-.30,.240,3.70]],.020,silver,METAL,6);drum([-.270,.250,4.050],'z',[[.0005,-.05],[.036,-.045],[.036,.035],[.0005,.04]],steel,CHROME,12);}
 // The bare plate of the floor.
 if(hi)box(0,.205,1.90,1.16,.020,2.30,silver,dull);
};
const SALOON={front:.606,wb:2.59,half:2.4,y:1};
const B510={length:4.12,
 front:.606,fairing:.12,crisp:.010,clearance:.044,ownDoors:true,shoulder:[.056,.044],sill:.212,sidewall:[0,0],
 body:[[0,.802,.792,.735],[.06,.832,.824,.754],[.20,.858,.850,.766],[.60,.882,.876,.777],[1.00,.900,.894,.780],[1.40,.916,.908,.781],[2.0,.922,.914,.782],[2.6,.922,.914,.782],[3.1,.916,.906,.781],[3.5,.902,.890,.776],[3.9,.878,.864,.764],[4.06,.862,.848,.752],[4.12,.846,.832,.742]],
 nose:[[.330,.075],[.360,.040],[.420,.030],[.560,.022],[.580,.012],[.700,.004],[.765,0],[.790,.010]],
 tail:[[.290,.070],[.330,.040],[.420,.026],[.600,.010],[.760,0],[.810,.006],[.836,.018]],
 sweep:[.075,.060],pull:.050,
 roof:[[1.27,1.055],[1.42,1.198],[1.55,1.312],[1.65,1.362],[1.84,1.380],[2.2,0],[2.72,1.378],[2.94,1.348],[3.08,1.272],[3.24,1.140],[3.36,1.030]],
 cabin:{a:1.130,b:1.660,c:2.930,d:3.470,base:.700,roof:.585,door:2.275,quarter:3.010,taper:.26,slant:true,crown:.034,round:.050,blend:.24,margin:[.925,.900],trim:.018,frit:undefined,pull:[.050,.034,-.030,-.045]},
 seat:2.18,trimming:['#17181b','#2a2b30'],
 bonnet:(d,x,{yc,yh,t,f})=>yc+(yh-yc)*f*f+.004*Math.sin(t*Math.PI),
 sideWidth(d,y,{w,t,axles}){
  const base=w-.004+.010*Math.sin(Math.PI*Math.min(1,t*1.2))-.024*t**3,c=.800,line=.007*bump(y-c,.030)-.004*bump(y-c+.070,.040);let o=0;
  for(const [a,r] of axles){const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.056*smooth((.250-q)/.190));}
  return base+Math.max(line,o);
 },
 hem:(d,open)=>Math.max(open,d<.34?.330:d>3.5?mix(.212,.290,smooth((d-3.5)/.25)):0),
 floor:d=>d<.30?.325:d>3.4?mix(.203,.288,smooth((d-3.4)/.2)):.203,
};
const cabin510=B510.cabin;

// ---- the turbocharged coupe: a closed roof, wings swollen over deep black wheels, a tail like a tray ----
const TURBO={front:.750,wb:2.41,half:2.4,y:1};
const B930={
 front:.750,length:4.070,targa:undefined,fairing:.085,crisp:.011,clearance:.030,valley:true,sill:.150,sidewall:[0,0],shoulder:[.090,.080],
 body:[[0,.560,.578,.800],[.05,.598,.640,.822],[.10,.626,.690,.834],[.17,.656,.752,.838],[.26,.690,.800,.834],[.38,.730,.834,.824],[.62,.796,.862,.812],[.94,.856,.880,.806],[1.22,.892,.888,.804],[1.50,.910,.896,.802],[2.10,.916,.900,.800],[2.65,.926,.906,.802],
  [2.95,.940,.914,.806],[3.22,.932,.906,.806],[3.42,.900,.876,.804],[3.58,.840,.826,.798],[3.74,.782,.780,.788],[3.88,.742,.744,.774],[3.98,.716,.720,.758],[4.07,.692,.698,.740]],
 nose:[[.145,.090],[.200,.050],[.300,.030],[.420,.018],[.520,.006],[.556,.010]],
 tail:[[.270,.130],[.330,.070],[.420,.030],[.560,.008],[.600,0],[.690,.004]],
 sweep:[.175,.110],pull:.100,
 // (both ends stand forward below the bumper line, one block from the beam down to the apron)
 relief:(a,y,dir)=>dir<0?.068*(1-smooth((y-.528)/.030)):.088*(1-smooth((y-.574)/.020)),
 roof:[[1.50,1.012],[1.64,1.116],[1.78,1.226],[1.90,1.284],[2.12,0],[2.45,1.308],[2.68,1.268],[2.88,1.206],[3.08,1.128],[3.24,1.058],[3.38,.996]],
 cabin:{a:1.350,b:1.840,c:2.680,d:3.500,base:.672,roof:.522,door:2.505,quarter:3.250,targa:undefined,pillarless:false,drop:undefined,taper:.52,crown:.040,round:.105,blend:.28,margin:[.930,.800],trim:.020,oval:.16,lean:.10,header:.040},
 seat:2.06,trimming:['#3a3c40','#2a2b2e',true],
 shoulderAt(d){const fore=smooth((d+.02)/.16)*smooth((1.44-d)/.5),aft=smooth((d-2.52)/.45)*smooth((3.95-d)/.35),end=1-smooth(d/.16);return [.080+.100*fore+.060*aft-.025*end,.072+.068*fore+.054*aft-.032*end-.020*smooth((d-3.84)/.2)];},
 sideWidth(d,y,{w,t,axles}){
  let o=0;axles.forEach(([a,r],k)=>{const u=d-a,q=Math.hypot(u/(k&&u<0?1.12:1.04),Math.max(0,y-r)*.96),R=r+(k?.330:.290);
   o=Math.max(o,(k?.098:.056)*smooth((R-q)/(k?.25:.22)));o+=.005*bump(Math.hypot(u,Math.max(0,y-r))-r-.026,.016)*smooth((y-.2)/.1);});
  // (a step along the sill, which carries the bright line)
  const step=d>.95&&d<2.95?.022*smooth((.330-y)/.016)*smooth((d-1.02)/.06)*smooth((2.90-d)/.06):0;
  return w+.012*Math.sin(Math.PI*t)-.024*t**3+Math.max(o,step);
 },
 hem:(d,open)=>Math.max(open,d>3.5?mix(.150,.270,smooth((d-3.5)/.20)):0),floor:d=>d>3.4?mix(.141,.268,smooth((d-3.4)/.16)):.141,
};
// (the lid cut from the donor turns about the scuttle, not about its nose)
const hang=(flag,y,d)=>ctx=>{const {g,G}=ctx;for(let i=0;i<g.n;i++){const o=i*STRIDE;if(Math.abs(g.v[o+16]-flag)<.01){g.v[o+14]=y;g.v[o+15]=G.z0+d;}}};
const turbo=(ctx,kit)=>{
 const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,line,patch,band,twin,blob,prow,stern,screen,pane}=ctx,{C,LIGHT,LENS,CHROME,METAL,black,steel,red,seal,grille,rubber,range,grid}=kit,{letters,turned,spin}=clubTools(kit),{rod,box,tip}=clubTools(kit).shop(ctx),{blade,dense}=forms26(kit);
 const shut=[.045,.046,.050],satin=C(.42,.1,.35),matt=C(.60,.04,.10),ink=[.010,.011,.013],deep=[.003,.004,.005],amber=lin('#f08a18'),yellow=lin('#e6d21c'),silver=[.62,.64,.68],lacquer=C(.18,.05,.95);
 twin(()=>{
  // Impact bumpers: a beam with two grooves, bellows at its ends; the apron below, its black lip.
  const beam=(f,o,lo,up,back,end)=>{const at=k=>mix(lo,up,k);
   blade(ctx,f,0,far?[[lo,0],[at(.5),o],[up,0]]:!close?[[lo-.004,-.02],[at(.10),o*.96],[at(.70),o],[at(.93),o+.006],[up+.006,-.02]]:!hero?[[lo-.004,-.02],[at(.10),o*.96],[at(.38),o],[at(.42),o-.010],[at(.46),o],[at(.93),o+.006],[up,o*.78],[up+.006,-.02]]:[[lo-.004,-.02],[lo,o*.72],[at(.10),o*.96],[at(.38),o],[at(.42),o-.010],[at(.46),o],[at(.66),o],[at(.70),o-.010],[at(.74),o+.004],[at(.93),o+.006],[up,o*.78],[up+.006,-.02]],paint,PAINT,{end,back});};
  beam(prow,.082,.372,.530,false,.94);beam(stern,.128,.412,.572,true,.945);
  blob(prow,[[.535,.406,.462],[.62,.406,.462],[.700,.406,.460]],amber,LENS,.1075,{n:12,across:4,r0:.006,r1:.010});
  for(const [a,b,lo,up] of [[.050,.215,.374,.536],[3.900,4.040,.414,.578]]){
   if(close)for(let j=0;j<4;j++){const d=mix(a,b,j/3);patch(side,[[d-.022,lo,up],[d,lo-.004,up+.004],[d+.022,lo,up]],ink,rubber,.022,3,3);}else band(side,a-.02,b+.02,lo,up,ink,rubber,.018,2);}
  blob(front,[[.380,.262,.336],[.560,.264,.336]],yellow,LENS,.024,{n:8,across:3,r0:.004,r1:.004,rim:[.005,ink,seal,.020]});
  const lip=[[.208,.002],[.196,.030],[.176,.050],[.120,.054],[.104,.044],[.108,-.03]];
  grid(g,range(hero?26:close?14:hi?8:3,t=>{const u=1.06*t,k=smooth((1.09-u)/.10);return lip.map(([y,l])=>prow(u,y,l*k));}),ink,matt);
  if(hi)line(prow,[[0,.350],[.72,.350]],.0040,shut,seal,.004);
  // Upright round lamps at the tips of the wings, painted a pale silver.
  const o=[.618,.690,dz(.145)],at=turned(o,[.07,.27,-1]),n=close?(hero?36:20):hi?8:6;
  spin(g,at,[[.123,-.15],[.119,-.03],[.114,.004]],n,paint,PAINT);
  spin(g,at,[[.114,.004],[.110,.016],[.101,.018]],n,[.46,.50,.55],C(.34,.35,.4));
  spin(g,at,[[.101,.018],[.080,.029],[.048,.038],[.0004,.042]],n,[.42,.48,.54],C(.34,.20,.45));
  if(hero)for(let j=-4;j<5;j++)grid(g,range(6,t=>[-1,1].map(k=>{const u=j*.021+k*.0016,v=mix(-1,1,t)*Math.sqrt(Math.max(0,.094**2-u*u)),r=Math.hypot(u,v);return at(r,.0435-.028*(r/.1)**2,Math.atan2(v,u));})),[.66,.72,.78],C(.34,.2,.45));
  // One strip across the tail: red, a white square, the amber corner.
  blob(stern,[[-.02,.596,.670],[.540,.596,.670]],red,LIGHT,.016,{n:18,across:3,r0:0,r1:.002,rim:[.004,ink,seal,.007]});
  blob(stern,[[.548,.596,.670],[.600,.596,.670]],[.80,.84,.88],LENS,.016,{n:6,across:3,r0:.002,r1:.002});
  blob(stern,[[.610,.596,.670],[.77,.596,.669],[.900,.604,.664]],amber,LENS,.011,{n:14,across:3,r0:.002,r1:.026});
  if(hi)for(const x of [.40,.47])line(stern,[[x,.598],[x,.668]],.0030,[.12,.004,.004],seal,.020);
  // The rubber blocks beside the plate, cast in one with the beam.
  const p=stern(.395,.49,.146);
  if(hi)g.loft([[-.10,.085,.075],[.010,.098,.084],[.044,.090,.076],[.054,.070,.060]].map(([v,w,h])=>({z:p[2]+v,x:.395,w,top:.486+h,bot:.482-h*1.1,e:3.4})),{seg:hero?18:close?12:8,sub:hero?2:1,c:paint,m:PAINT});
  if(far)return;
  line(bonnet,[[.190,0],[.194,.27],[.224,.350],[.34,.408],[.74,.478],[1.10,.505],[1.200,.490],[1.226,.40],[1.226,0]],.0034,shut,seal,.002);
  if(close)for(let j=0;j<3;j++)line(bonnet,[[1.262+j*.016,.02],[1.262+j*.016,.260]],.0048,black,seal,.003);
  const door=[[1.380,.815],[1.362,.74],[1.352,.54],[1.354,.370],[1.372,.338],[2.150,.338],[2.240,.372],[2.330,.470],[2.410,.620],[2.470,.760],[2.500,.850]];
  if(hi)line(side,close?dense(door,.10):door,.0038,shut,seal,.003);
  patch(side,[[2.255,.746,.758],[2.275,.738,.768],[2.405,.738,.768],[2.425,.746,.758]],paint,PAINT,.014,3,3);if(close)line(side,[[2.265,.732],[2.415,.732]],.005,[.12,.125,.13],seal,.008);
  // The bright line along the sill.
  if(hi)line(side,range(18,t=>[mix(1.215,2.700,t),.346]),.0095,silver,C(.30,.30,.45),close?.007:.012,true);
  // Mirror on the door.
  {const m=[.822,1.010,1.690],w=.158,h=.060;rod([[.700,.905,1.715],[m[0]-w*.40,m[1]-h*.6,m[2]+.01]],.022,paint,PAINT);
   g.loft([[-.080,.35,.42],[-.050,.82,.84],[-.005,.98,1],[.036,1,1],[.043,.93,.90]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:w*a,top:m[1]+h*b,bot:m[1]-h*b*.92,e:3.4})),{seg:hero?20:close?14:8,sub:hero?3:1,c:paint,m:PAINT});
   if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]+q*w*.42,m[1]+k*h*.74,dz(m[2]+.0445)])),steel,CHROME);}
  // The quarter light in the front window.
  if(hi){const q=(z,y)=>{const p=pane(z,y);return [p[0]+.005,p[1],p[2]];};g.tube(range(4,t=>q(mix(1.735,1.765,t),mix(.945,1.165,t))),.007,.007,{sides:4,c:ink,m:satin});}
 });
 // The engine lid carries the tray: a riser narrow at the foot, a thick lip all round, turned up at the corners.
 ctx.tail=[g.i.length];
 const W=.690,nx=far?4:hero?26:close?14:hi?8:5,xs=range(nx,t=>mix(-1,1,t)),cor=q=>1-Math.sqrt(Math.max(0,1-(Math.max(0,Math.abs(q)-.84)/.16)**2)),up=q=>.026*smooth((Math.abs(q)-.45)/.5);
 // (the outline of the tray from its root over the lip and back along the underside to the body)
 const row=q=>{const c=cor(q),e=d=>mix(3.46,d,1-.42*c),y0=bonnet(3.45,Math.min(.62,Math.abs(q)*.64))[1]+.012,u=up(q);
  return [[3.470,y0+.030],[3.520,.985+u*.3],[3.600,1.008+u*.5],[3.760,1.014+u*.8],[3.900,1.028+u],[3.990,1.062+u],[4.040,1.090+u],[4.074,1.092+u],[4.092,1.066+u],[4.080,1.034+u],[4.020,.990+u*.8],[3.930,.940+u*.4],[3.860,.900],[3.820,.862],[3.800,.780]].map(([d,y],i)=>{const under=i>10?(i-10)/4:0;return [q*mix(W*(i<2?.90+.05*i:1),.560,under**.8),y-(i>8&&i<12?.0:0),dz(i<2?d:e(d))];});};
 grid(g,xs.map(row),paint,lacquer,true);
 for(const s of [-1,1]){const r=row(s),n=r.length,a=r.slice(1,8),b=r.slice(8).reverse(),at=(e,t)=>{const i=Math.min(e.length-2,Math.floor(t*(e.length-1))),f=t*(e.length-1)-i;return e[i].map((v,k)=>mix(v,e[i+1][k],f));};void n;grid(g,range(far?3:10,t=>[at(a,t),at(b,t)]),paint,lacquer,s<0);}
 const tray=(d,x,l=0)=>{const r=row(x/W);let i=2;while(i<7&&r[i][2]<dz(d))i++;const a=r[i-1],b=r[i],k=unit((dz(d)-a[2])/(b[2]-a[2]||1));return [x,mix(a[1],b[1],k)+l,dz(d)];};
 if(!far){grid(g,range(3,t=>range(hi?10:4,u=>tray(mix(3.585,3.880,t),mix(-.46,.46,u),.005))),deep,grille);
  if(hi)for(let j=0;j<(close?8:5);j++){const d=3.600+j*(close?.034:.055);grid(g,[[d,.006],[d+.009,.017],[d+.022,.006]].map(([z,l])=>range(8,u=>tray(z,mix(-.45,.45,u),l))),[.03,.031,.034],satin);}}
 // (closed at the sides, from the edge of the tray down to the lid)
 for(const s of [-1,1]){const r=row(s).slice(0,6),low=row(s).slice(9).reverse();void low;grid(g,r.map(([x,y,z])=>{const d=z-G.z0,b=bonnet(Math.min(d,3.80),x*.93);return [[x,y,z],[x*.955,mix(y,b[1],.6),z],[x*.90,b[1]-.02,z]];}),ink,C(.55,.04,.12),s>0);}
 ctx.tail.push(g.i.length);
 if(hi){tip(-.46,.236,4.090,.040,[.05,.05,.055],satin);box(0,.140,1.95,1.10,.020,2.2,ink,satin);}
 void letters;
};
// A deep black barrel round a small bronze star: eight stems that fork, the arms meeting their neighbours' at the ring; a bright edge to
// the rim, the grey end of the axle.
const barrel=(share,depth,tone)=>(ctx,kit,{hoop,turning})=>{if(!ctx.hi)return;const {g,G,spec,hero,close}=ctx,{C,range,grid}=kit,ink=[.006,.0065,.0075],c=lin(tone),m=C(.34,.42,.35),mixed=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
 for(const k of [0,1]){const rr=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,R=rr*share[k],z=depth[k],X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2-z,y0=k?G.rR:G.rF,z0=k?G.zr:G.zf,n=hero?56:close?30:14;
  if(!close){hoop(ctx,k,[[rr-.020,-.004],[R+.010,-z-.030]],ink,C(.20,.05,.85),n);hoop(ctx,k,[[R+.006,-z-.052],[.02,-z-.052]],ink,C(.6,.05,.05),n);
   hoop(ctx,k,[[rr+.004,.004],[rr-.022,.002]],[.86,.87,.88],C(.24,.35,.55),n);hoop(ctx,k,[[R+.004,-z],[R-.014,-z]],c,m,n);hoop(ctx,k,[[.050,-z-.002],[.010,-z+.004]],c,m,8);}
  else{hoop(ctx,k,[[rr-.020,-.004],[rr-.024,-.014],[R+.012,-z-.004],[R+.004,-z-.050]],ink,C(.20,.05,.85),n);hoop(ctx,k,[[R+.006,-z-.052],[.02,-z-.052]],ink,C(.6,.05,.05),n);
  hoop(ctx,k,[[rr+.004,.001],[rr,.0065],[rr-.016,.0060],[rr-.022,-.004]],[.86,.87,.88],C(.24,.35,.55),n);
  // the ring of the star and its boss
  hoop(ctx,k,[[R+.006,-z-.010],[R+.004,-z],[R-.012,-z],[R-.016,-z-.012]],c,m,n);hoop(ctx,k,[[.052,-z-.030],[.050,-z-.002],[.044,-z+.004],[.034,-z+.004],[.032,-z-.004]],c,m,hero?28:14);}
  ctx.twin(()=>turning(ctx,k,1,()=>{
   const rib=(pts,w0,w1)=>{const at=t=>{const u=t*(pts.length-1),i=Math.min(pts.length-2,Math.floor(u));return mixed(pts[i],pts[i+1],u-i);},N=hero?7:close?3:2;
    grid(g,range(N,t=>{const p=at(t),a=at(Math.max(0,t-.02)),b=at(Math.min(1,t+.02)),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,w=mix(w0,w1,t);
     return (close?[[-1,-.016],[-.8,0],[.8,0],[1,-.016]]:[[-1,0],[1,0]]).map(([q,o])=>[X+o,y0+p[0]+nx*w*q,z0+p[1]+ny*w*q]);}),c,m,true);};
   const P=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
   for(let j=0;j<8;j++){const a=j*Math.PI/4+.2,f=Math.PI/8;
    for(const q of [-1,1])rib([P(.040,a+q*.10),P(R*.50,a+q*.055),P(R*.74,a+q*f*.42),P(R*.97,a+q*f*.90)],.0125,.0100);}
  }));
 }};

// ---- the coupe of 1999: in one colour to the lid and the wing, no mirrors ----
// (the panel of the lock, which the open bay shows, lies lower under this flatter lid)
const slam=ctx=>{const {g,G}=ctx;for(let i=0;i<g.n;i++){const o=i*STRIDE,d=g.v[o+2]-G.z0,y=g.v[o+1];if(y>.70&&y<.800&&d>.04&&d<.275&&Math.abs(g.v[o])<.56&&g.v[o+16]<.5&&Math.max(Math.abs(g.v[o+6]-ctx.paint[0]),Math.abs(g.v[o+7]-ctx.paint[1]))>.02&&Math.abs(g.v[o+6]*ctx.paint[1]-g.v[o+7]*ctx.paint[0])>.0005)g.v[o+1]-=.060;}};
const drop34=p=>p.every(([x,y,d])=>x>.755&&y>.90&&d>1.55&&d<1.85)||p.every(([x,y,d])=>x<.30&&y>.70&&d>.385&&d<.73)||p.every(([x,y,d])=>x<.42&&y>.31&&y<.50&&d>4.45)||p.every(([x,y,d])=>x>.70&&y>.60&&y<.66&&d>1.27&&d<1.38)||p.every(([x,y,d])=>x>.70&&y>.715&&y<.785&&d>2.48&&d<2.72);
const coupe34=(ctx,kit,tools,first)=>{
 const {g,G,hi,close,hero,far,paint,PAINT,bonnet,side,rear,line,twin,blob}=ctx,{C,black,grille,seal,range,grid}=kit,{letters}=clubTools(kit),{box}=clubTools(kit).shop(ctx);
 for(let k=first*STRIDE;k<g.v.length;k+=STRIDE){const d=g.v[k+2]-G.z0;if(g.v[k+1]>1.0&&d>4.05){const h=unit((g.v[k+1]-1.0)/.225);if(Math.abs(g.v[k])<.48&&h<1)g.v[k+2]-=.170*(1-h);for(let j=0;j<3;j++)g.v[k+6+j]=paint[j];for(let j=0;j<4;j++)g.v[k+9+j]=PAINT[j];}}
 if(far)return;
 // Five slots across the lid.
 twin(()=>{for(let j=0;j<5;j++){const d=.385+j*.128,w=.300-.022*Math.abs(j-1);
  if(!close)grid(g,[d,d+.040].map(z=>[-.002,w].map(x=>bonnet(z,x,.005))),[.004,.005,.004],C(.90,.01,.02));
  else blob(bonnet,[[d,-.002,w-.010],[d+.018,-.002,w],[d+.040,-.002,w-.006]],[.004,.005,.004],grille,.0035,{n:hero?6:4,across:hero?4:2,r0:.004,r1:.004});
  if(close)grid(g,[[d-.006,.002],[d+.004,.012],[d+.026,.005]].map(([z,l])=>range(hero?8:3,u=>bonnet(z,mix(0,w-.012,u),l))),paint,PAINT);}
  if(hi){blob(side,[[1.290,.728,.752],[1.375,.732,.762]],[.80,.80,.76],kit.LENS,.007,{n:6,across:2,r0:.004,r1:.004});
   if(close)blob(side,[[2.560,.846,.878],[2.735,.846,.878]],paint.map(v=>v*.10),seal,.004,{n:8,across:2,r0:.010,r1:.010});if(close)blob(side,[[2.572,.858,.880],[2.722,.858,.880]],paint,PAINT,.012,{n:hero?8:4,across:2,r0:.008,r1:.008});}
  if(close)line(side,[[3.885,.800],[4.085,.800],[4.100,.815],[4.100,.915],[4.085,.930],[3.885,.930],[3.872,.915],[3.872,.815],[3.885,.800]],.0036,paint.map(v=>v*.16),seal,.004);});
 // The plate: white, a black band along its top.
 const z=rear(0,.400,.020)[2]-G.z0;box(0,.400,z,.300,.160,.014,[.80,.80,.79],C(.3,.03,.8));box(0,.458,z+.004,.290,.030,.012,black,seal);
 if(close)letters(g,(x,y,l)=>[x,.385+y,z+G.z0+.009+l],'E-39',0,0,.200,.078,[.02,.02,.022],seal,{pen:.22,lift:.001});
 void hero;void C;
};

// ---- the pony car on big and little tyres: the whole body stands higher, its nose down ----
const UP=.265;
const raise=ctx=>{const {g}=ctx;for(let i=0;i<g.n;i++){const o=i*STRIDE,f=g.v[o+16];if(f>.9&&f<2.5)continue;g.v[o+1]+=UP;if(f>=2.5)g.v[o+14]+=UP;}};
const blades67=(p,c,kit)=>c[3]===kit.CHROME[0]&&c[5]>.9&&(p.every(([x,y,d])=>y>.41&&y<.505&&d<.60)||p.every(([x,y,d])=>y>.49&&y<.595&&d>4.0))||p.every(([x,y,d])=>x>.78&&y>.55&&y<.61&&d>4.15&&d<4.34)||p.every(([x,y,d])=>x>.70&&y>.24&&y<.37&&d>1.2&&d<1.58)&&!(p.every(([x,y])=>y>.27&&y<.30&&x>.86));
const drag67=(ctx,kit,tools,first)=>{
 const {g,G,paint,PAINT,hero}=ctx,{C,CHROME}=kit;
 // Bumpers and pipes in the white of the body; the fine red line off the tyres; no bright drip rail.
 for(let k=first*STRIDE;k<g.v.length;k+=STRIDE){
  const x=Math.abs(g.v[k]),y=g.v[k+1],d=g.v[k+2]-G.z0,f=g.v[k+16];
  const set=(c,m)=>{for(let j=0;j<3;j++)g.v[k+6+j]=c[j];for(let j=0;j<4;j++)g.v[k+9+j]=m[j];};
  if(f>.9&&f<2.5){if(Math.abs(g.v[k+6]-.66)<.01)set([.022,.023,.025],C(.75,.02,.03));}
  else if(g.v[k+9]===CHROME[0]&&g.v[k+11]>.9&&d>1.1&&(y>.93||x>.70&&d<1.7&&y<.36))set(paint.map(v=>v*(y>.93?.012:.96)),C(.24,.04,.78));
 }
  // Slim bumpers that end at the corners.
 const w=paint.map(v=>v*.97),m=C(.24,.04,.78),{blade}=forms26(kit),{prow,stern,far,twin}=ctx;
 twin(()=>{blade(ctx,prow,0,far?[[.424,0],[.460,.052],[.496,0]]:[[.420,-.02],[.426,.025],[.444,.040],[.466,.045],[.484,.038],[.496,.028],[.500,-.02]],w,m,{end:.94,tuck:.010});
  // four fat pipes in white, let out through the sill
  if(!far){const {rod}=clubTools(kit).shop(ctx);for(let j=0;j<4;j++){const d=1.500+j*.098;rod([[.70,.262,d-.05],[.85,.236,d],[.925,.200,d+.028]],.041,w,m,hero?14:ctx.close?10:6);}}
  blade(ctx,stern,0,far?[[.500,0],[.545,.046],[.588,0]]:[[.498,-.02],[.504,.034],[.522,.040],[.548,.045],[.572,.038],[.584,.030],[.588,-.02]],w,m,{end:.95,back:true,tuck:.010});});
 if(!hero)raise(ctx);
};

export const TRIM={
 // White over orange, the door left white for the number of the show; two stripes over the lids.
 'cv-fcm58':{shape:{...B510,cabin:cabin510},wheel:{count:8,width:.0310,lip:.026,twist:0,dish:.022,polished:true,hub:true,bright:true,tone:'#e2e4e5',cap:'#9a9c9d',capRadius:.040,caliper:undefined,taper:[.90,.86,1.04,1.62]},drop:bare,bay:hang(7.5,.880,1.150),
  after:several(saloon,smoke('#101012',.86),walls('CHASE','CONVENTION',{h:.044,arc:[.27,.50]})),art(t){
  const s=studio(t,SALOON),{flank,plan,rear,fill,line,trace,curve,frame,disc}=s,O='#fb8a1c',B='#2f78d2',K='#16171b',N='#3a4aa6',W='#f4f4f1';
  flank(()=>{
   // the orange field: from the front corner to the rear one, over both arches
   trace((m,l,b)=>{m(.034,.780);b(.06,.812,.18,.832,.35,.844);b(.60,.858,.90,.874,1.30,.886);l(1.6,.892);l(3.0,.890);b(3.50,.882,3.78,.854,3.94,.822);b(4.00,.808,4.030,.780,4.030,.740);l(4.036,.20);l(3.30,.20);l(3.0,.248);l(1.02,.248);l(.60,.20);l(.140,.20);l(.105,.42);l(.028,.72);},{fill:O});
   // the white of the door, the pair of stripes ahead of it
   fill(W,[1.374,.905],[2.020,.905],[2.172,.200],[1.500,.200]);
   fill(W,[1.283,.905],[1.322,.905],[1.442,.200],[1.402,.200]);
   wide(s,'COLLECTORS',1.690,.836,.044,.560,K,{pen:.27,slant:.22});wide(s,'CONVENTION',1.698,.778,.044,.560,K,{pen:.27,slant:.22});
   // the number, cut from broad square strokes
   // (it reads from the tail to the nose on one side, from the nose to the tail on the other)
   const at=x=>t.flipped()?x:3.560-x;
   wide(s,'3',at(1.955),.569,.284,.310,B,{pen:.268,slant:.16});wide(s,'1',at(1.645),.569,.284,.250,B,{pen:.268,slant:.16});
   wide(s,'ST',at(1.462),.662,.058,.092,B,{pen:.20,slant:.16,gap:.3});fill(B,[at(1.494),.622],[at(1.434),.622],[at(1.466),.600]);
   wide(s,'ANNUAL',1.832,.386,.054,.470,B,{pen:.28,slant:.22});
   wide(s,'510 SSS',3.800,.772,.060,.440,'#fdf4ea',{pen:.26});
   wide(s,'LA',3.822,.592,.046,.135,N,{pen:.245});wide(s,'OCT 4-8',3.826,.536,.048,.420,N,{pen:.245});wide(s,'2017',3.812,.478,.046,.260,N,{pen:.245});
   // three small stickers
   fill('#f2f2ee',...rect(2.592,.562,2.732,.700));fill('#d5281e',...rect(2.600,.664,2.724,.692));fill(K,...rect(2.600,.570,2.724,.592));s.cut('RACING',2.662,.628,.028,K,null,0);s.cut('EQUIPPED',2.662,.581,.013,'#f2f2ee',null,0);
   trace(curve([[2.714,.504],[2.686,.540],[2.622,.550],[2.556,.540],[2.528,.504],[2.556,.468],[2.622,.458],[2.686,.468]],true),{line:'#f2f2ee',w:.018});trace(curve([[2.714,.504],[2.686,.540],[2.622,.550],[2.556,.540],[2.528,.504],[2.556,.468],[2.622,.458],[2.686,.468]],true),{fill:'#f2f2ee',line:'#d5281e',w:.010});s.cut('SPEED',2.620,.504,.036,'#c9251c',null,0,{squash:.95});
   frame([[2.684,.392],[2.636,.430],[2.552,.430],[2.504,.392],[2.552,.354],[2.636,.354]],[{fill:'#f2f2ee',line:'#f2f2ee',w:.018},{line:'#3f5fc0',w:.009}]);s.cut('TYRES',2.594,.392,.030,'#3f5fc0',null,0,{squash:.95});
  });
  plan(()=>{
   for(const q of [-1,1]){
    fill(O,[.02,q*.112],[.972,q*.112],[.972,q*.345],[.02,q*.345]);fill(O,[.985,q*.100],[1.20,q*.100],[1.20,q*.330],[.985,q*.330]);
    fill(O,[3.40,q*.128],[3.512,q*.128],[3.512,q*.430],[3.40,q*.430]);fill(O,[3.522,q*.140],[4.20,q*.140],[4.20,q*.450],[3.522,q*.450]);
   }
  });
  rear(()=>{
   fill(W,...rect(-1,0,1,1.1));
   for(const q of [-1,1])fill(O,...rect(q*.140,.800,q*.450,1.0));
   fill(O,[-.716,.838],[.716,.838],[.728,.800],[.728,.632],[.300,.632],[.262,.668],[-.262,.668],[-.300,.632],[-.728,.632],[-.728,.800]);
   line('#f0b32a',.006,[-.716,.840],[.716,.840]);
  });
 }},
 // Black all over, bronze wheels; words in silver on the sill and the bumper.
 'cv-hnl05':{shape:B930,wheel:{count:0,width:.01,lip:.030,twist:0,dish:.074,polished:false,hub:false,matt:true,tone:'#17181a',caliper:undefined,
   front:{count:0,width:.01,lip:.030,twist:0,dish:.056,matt:true,tone:'#17181a'}},drop:bare,hinge:[7,0,.935,3.452],
  after:several(turbo,barrel([.80,.775],[.050,.066],'#a9662a'),smoke('#35312b',.70)),art(t){
  const s=studio(t,TURBO),{flank,plan,rear,fill,line,trace,curve,cut}=s,A='#c9cdd6';
  flank(()=>{
   wide(s,'TURBO 930',1.590,.214,.050,.600,A,{pen:.17,slant:0,gap:.30});
   // a tongue of fire of our own in the place of the maker's
   const F=[[2.690,.232],[2.655,.262],[2.600,.250],[2.545,.262],[2.480,.252],[2.420,.226],[2.386,.186],[2.440,.206],[2.500,.204],[2.560,.182],[2.620,.180],[2.668,.200]];
   trace(curve(F,true),{line:'#e9ebee',w:.012});trace(curve(F,true),{fill:s.blend(2.40,0,2.70,0,'#f7c93a','#ee8a24',[1,'#cf2a1c'])});
   trace(curve([[2.470,.226],[2.540,.236],[2.610,.222],[2.660,.232]]),{line:'#fbe27a',w:.012});
  });
  rear(()=>{
   cut('23RD COLLECTORS NATIONALS',0,.505,.031,'#f4f5f7',null,0,{squash:.74});cut('COLUMBUS, OH · APRIL 5-9, 2023',0,.454,.030,'#f4f5f7',null,0,{squash:.70});
   cut('Turbo',-.02,.735,.050,'#c9cdd6',null,0,{font:'italic 700',face:"'Brush Script MT','Segoe Script','Snell Roundhand',cursive,serif"});
  });
  plan(()=>{
   // the ring of a badge on the nose
   s.disc('#b98a3a',.275,0,.026);s.disc('#7a2018',.275,0,.018);s.disc('#d9b25a',.275,0,.007);
  });
  void line;void fill;
 }},
 // Olive green metallic, the roof and its rear pillars white; a yellow line drawn round every opening.
 'cv-jcp38':{shape:{length:4.600,front:.855,lid:{start:.075,end:1.315,half:d=>.590+.075*smooth(d/.55)-.020*smooth((d-.9)/.4),c:'#94a852',carbon:false,m:[.23,.045,1]},trimming:['#24262a','#6f8a30']},
  wheel:{count:5,width:.031,lip:.014,twist:0,caliper:undefined,dish:.030,enamel:true,unpolished:true,cap:'#3f4145',capRadius:.040,holes:[.104,.0235,1.62],tone:'#86888b'},drop:drop34,after:several(coupe34,smoke('#0c0d10',.80)),bay:slam,art(t){
  const s=studio(t,{front:.855,wb:2.76,half:2.576,y:1}),{flank,plan,rear,fill,line,trace,curve,cut,disc,c,X,Y,M}=s,W='#f1f2ec',Yl='#c3b718',K='#15171a',G='#1d6a41',SC="'Brush Script MT','Segoe Script','Snell Roundhand',cursive,serif";
  flank(()=>{
   // the white cap: down the rear pillar, forward along the gutter to the top of the screen
   trace((m,l,b)=>{m(1.90,1.60);l(1.985,1.262);l(2.06,1.236);l(2.90,1.236);b(3.06,1.20,3.16,1.12,3.24,1.02);l(3.27,.966);l(3.76,.980);l(3.78,1.60);},{fill:W});
   const y=(...p)=>trace(curve(p),{line:Yl,w:.020});
   // the line: from the lamp over the wing, under the glass, down behind the hind wheel and over its arch
   y([.330,.716],[.480,.752],[.700,.796],[.90,.826],[1.15,.858],[1.40,.882],[1.80,.898],[2.40,.910],[3.0,.922],[3.40,.932],[3.80,.940],[4.20,.940],[4.420,.930]);
   trace((m,l)=>{m(4.420,.930);l(4.452,.900);l(4.452,.480);l(4.425,.452);l(4.150,.452);},{line:Yl,w:.020});
   const arc=(a,R,cy,p,q)=>y(...Array.from({length:15},(_,i)=>{const w=mix(p,q,i/14);return [a-Math.cos(w)*R,cy+Math.sin(w)*R];}));
   arc(3.615,.470,.335,.16,Math.PI-.26);arc(.855,.455,.335,.30,Math.PI-.92);
   y([.420,.470],[.365,.560],[.330,.640],[.330,.716]);
   // the name in an arc, letter by letter
   const T='TRIASSIC-FIVE',n=T.length,R=1.02,cx=2.115,cy=.822-R,wd=[1,1.05,.62,1.08,1,1,.62,1.05,.66,.95,.62,1.08,.95],sum=wd.reduce((a,b)=>a+b,0),f=t.flipped();
   for(const pass of [0,1]){let at=0;for(let i=0;i<n;i++){const u=(at+wd[i]/2)/sum-.5;at+=wd[i];const a=u*.94,k=f?-1:1,tilt=[-.05,.04,-.03,.05,-.04,.03,.02,-.04,0,.05,-.03,.04,-.05][i];
    const x=cx+k*R*Math.sin(a),h=cy+R*Math.cos(a)+(i%2?.006:-.006);if(pass)cut(T[i],x,h,.112,W,null,0,{turn:a+tilt,squash:.82});else{cut(T[i],x-.004*k,h-.006,.112,K,K,.021,{turn:a+tilt,squash:.82});}}}
   // a reptile of our own under it, striding forward
   const down=q=>q.map(([x,y])=>[2.150+(x-2.150)*.86,.545+(y-.545)*.74]);
   const D=down([[1.985,.752],[1.945,.742],[1.940,.722],[1.975,.704],[2.030,.690],[2.060,.650],[2.110,.600],[2.140,.560],[2.150,.520],[2.120,.500],[2.180,.496],[2.215,.520],[2.235,.560],[2.290,.590],[2.360,.640],[2.420,.690],[2.340,.670],[2.270,.650],[2.215,.660],[2.150,.700],[2.090,.742],[2.040,.760]]);
   trace(curve(D,true),{line:K,w:.018});trace(curve(D,true),{fill:G});
   const foot=down([[2.215,.560],[2.300,.532],[2.400,.505],[2.460,.488],[2.400,.482],[2.280,.484],[2.190,.500],[2.170,.530]]);trace(curve(foot,true),{line:K,w:.016});trace(curve(foot,true),{fill:W});
   trace(curve(down([[2.330,.690],[2.300,.646],[2.268,.600],[2.236,.578],[2.250,.632],[2.290,.678]]),true),{fill:'#c9d3c4'});trace(curve(down([[2.170,.590],[2.150,.560],[2.172,.536],[2.196,.560]]),true),{fill:W});
   line(W,.007,...down([[1.958,.716],[2.000,.708]]));{const [e]=down([[1.990,.738]]);disc(W,...e,.008);disc(K,e[0]-.002,e[1],.004);}trace(curve(down([[2.068,.676],[2.040,.650],[2.020,.655]])),{line:G,w:.014});
   cut('Long Beach, Ca',2.130,.440,.052,'#e6e9da',null,0,{font:'italic 700',face:SC,squash:1.18});
   // small white names behind the door and on the wing
   const w='#e4e8d6';cut('HOT PARTS',3.090,.862,.046,w,null,0,{slant:1,squash:1.05});cut('MANIFOLDS',3.120,.782,.050,w,null,0,{squash:.88});line(w,.005,[2.960,.752],[3.280,.752]);
   cut('Altitude',3.000,.660,.054,w,null,0,{slant:1,squash:.90});cut('GEARBOX',3.000,.612,.020,w,null,0);cut('EXHAUSTS',3.000,.545,.040,w,null,0,{squash:.95});line(w,.006,[2.880,.512],[3.120,.512]);
   cut('RACE',1.330,.690,.030,w,null,0,{slant:1});cut('TUNED',1.330,.650,.036,w,null,0,{slant:1,squash:.9});
  });
    plan(()=>{
   fill(W,[1.980,-.585],[2.150,-.625],[3.0,-.640],[3.735,-.790],[3.760,-.60],[3.775,0],[3.760,.60],[3.735,.790],[3.0,.640],[2.150,.625],[1.980,.585]);
   // white words along the wing
   const T={turn:-Math.PI/2};cut('39TH ANNUAL COLLECTORS CONVENTION',4.300,0,.040,'#e4e8d6',null,0,{...T,squash:.94});cut('LOS ANGELES · OCTOBER 1-5, 2025',4.375,0,.034,'#e4e8d6',null,0,{...T,squash:.94});
  });
  void c;void X;void Y;void M;
 }},
 // White with a black roof and lid; three bands along the flank over a black sill, the show's name on it.
 'cv-29251':{shape:{crown:-UP,rake:-.050,eye:.40,
   body:[[0,.806,.800,.862],[.05,.834,.824,.880],[.18,.868,.856,.894],[.40,.898,.886,.908],[.79,.928,.912,.916],[1.20,.948,.918,.914],[1.62,.958,.910,.908],[2.20,.952,.902,.906],[2.74,.954,.910,.910],[3.00,.966,.938,.918],
    [3.25,.980,.962,.924],[3.54,.984,.970,.924],[3.90,.972,.960,.914],[4.30,.944,.932,.892],[4.52,.922,.910,.874],[4.620,.908,.896,.862]],
   nose:[[.250,.120],[.330,.050],[.390,.022],[.450,.012],[.560,.012],[.690,.004],[.750,.006],[.785,.012]],arches:[[.430,-.125,.028,.972],[.515,-.265,.0635,.9365]],sidewall:[0,0],
   cabin:{paint:undefined,matt:false,chrome:false,quarter:3.150},trimming:['#16171a','#2c2e34'],
   // (a flat lid with a low spine, no scoops)
   bonnet(d,x,{yc,yh,t,f}){const l=smooth((d-.125)/.03)*(1-smooth((d-1.500)/.04));return yc+(yh-yc)*f*f+.006*l*(1-smooth((x-.665)/.020))+.012*bump(x,.026)*l+.010*bump(x,.030)*smooth((d-3.95)/.05)*(1-smooth((d-4.50)/.06));},
   sideWidth(d,y,{w,t,top}){
    let o=0,k=.012;for(const [a,r,R] of [[.790,.232,.430],[3.590,.168,.515]]){const q=Math.hypot(d-a,Math.max(0,y-r))-R;o=Math.max(o,.014*smooth((.055-q)/.045)*smooth((top-.010-y)/.07));k=Math.max(k,.022*smooth((d-a-.05)/.28)*(1-smooth((d-a-.46)/.90)));}
    const c=y-mix(.700,.735,unit((d-1.6)/1.6));return w-.014+(c>0?k*Math.exp(-c/.080):k*bump(c,.130))-.044*t**2.4+o;}},
  wheel:{count:5,width:.0580,lip:.020,twist:0,caliper:undefined,dish:.012,polished:true,hub:true,tone:'#dfe2e5',cap:'#dfe2e5',capRadius:.050,taper:[.90,.78,.56,.62]},drop:blades67,after:several(drag67,smoke('#07080a',.93)),bay:raise,art(t){
  const s=studio(t,{front:.790,wb:2.80,rake:-.050,half:2.627,y:.93}),{flank,plan,rear,fill,line,trace,curve,cut,disc,frame,c,M}=s,K='#121316',Yl='#e6d516',O='#e0641c',R='#d2262a',W='#f2efe6',SC="'Brush Script MT','Segoe Script','Snell Roundhand',cursive,serif",SR="Georgia,'Times New Roman',serif";
  flank(()=>{
   // the black of the roof, back to its foot on the deck; the pillars of the screen stay white
   trace((m,l,b)=>{m(1.96,1.90);l(2.055,1.493);l(2.13,1.475);l(2.13,1.240);l(3.905,1.240);l(3.93,1.90);},{fill:K});
   // the bands, highest over the hind wheel
   const up=(a,b)=>{const p=[[4.80,a[0]],[4.52,a[1]],[4.20,a[2]],[3.86,a[3]],[3.55,a[4]],[3.36,a[5]],[b+.12,a[6]],[b,a[7]]];return p;};
   const band=(top,x0,low,x1,col)=>trace((m,l)=>{const A=up(top,x0),B=up(low,x1),go=q=>{for(const p of q)l(...p);};m(-1,top[7]);l(...A.at(-1));const c1=A.slice().reverse();
     // (smoothed by many short steps)
     const cat=q=>{const o=[];for(let i=0;i<q.length-1;i++){const P=k=>q[Math.max(0,Math.min(q.length-1,k))];for(let j=0;j<8;j++){const f=j/8;o.push([0,1].map(z=>.5*(2*P(i)[z]+(P(i+1)[z]-P(i-1)[z])*f+(2*P(i-1)[z]-5*P(i)[z]+4*P(i+1)[z]-P(i+2)[z])*f*f+(3*P(i)[z]-P(i-1)[z]-3*P(i+1)[z]+P(i+2)[z])*f**3)));}}o.push(q.at(-1));return o;};
     go(cat(c1));go(cat(B));l(-1,low[7]);},{fill:col});
   const E0=[.985,1.035,1.090,1.115,1.114,1.088,1.012,.986],E1=[.868,.920,.972,.994,.994,.966,.922,.904],E2=[.820,.856,.898,.912,.910,.886,.846,.828],E3=[.782,.782,.782,.782,.782,.782,.782,.782];
   band(E0,2.800,E1,2.970,Yl);band(E1.map(v=>v+.002),2.970,E2,3.10,O);band(E2.map(v=>v+.002),3.10,E3,3.0,R);fill(K,[-1,.784],[6,.784],[6,.0],[-1,.0]);
   const rim=(e,x)=>trace(curve([[-1,e[7]],[1.0,e[7]],[2.0,e[7]],[2.5,e[7]],[2.72,e[7]],[x-.10,e[7]],...up(e,x).reverse()]),{line:K,w:.012});rim(E1,2.970);rim(E2,3.10);
   c.save();c.translate(0,-.082*M*.93);
   // the name of the show
   {const f=t.flipped()?-1:1,px=s.X(2.330),py=s.Y(.640);c.save();c.translate(px,py);c.transform(1,0,-.12*f,1,0,0);c.translate(-px,-py);}
   cut('OFFICIAL CONVENTION CAR',2.330,.648,.094,'#fbf8f0',null,0,{slant:1,squash:.840,face:"Impact,'Arial Narrow',Arial,sans-serif"});c.restore();
   // small names under it
   const oval=(x,y,a,b,fillc,edge)=>{trace(curve(Array.from({length:12},(_,i)=>[x+a*Math.cos(i*Math.PI/6),y+b*Math.sin(i*Math.PI/6)]),true),{fill:fillc,line:edge,w:.008});};
   oval(2.850,.546,.170,.036,'#d6d3cb',R);oval(2.850,.546,.150,.026,R,R);cut('HARALD',2.850,.546,.036,W,null,0,{squash:.95});cut('engineering',2.850,.503,.024,'#a9aba9',null,0);
   fill(O,[2.425,.512],[2.690,.512],[2.690,.574],[2.425,.574]);cut('milner',2.558,.548,.050,W,K,.006,{squash:.92});cut('SPEED SHOP',2.558,.519,.015,W,null,0);
   {const f=t.flipped()?2.130:1.990,g=t.flipped()?1.880:2.190;fill(R,[2.060+.0*f,.506],[2.150,.576],[1.970,.576]);cut('P',2.060,.555,.036,W,null,0);void g;}
   cut('PORTER',t.flipped()?1.845:2.275,.556,.040,W,null,0,{slant:1,squash:.90,font:'700',face:SR});cut('STREET VALVES',t.flipped()?1.845:2.275,.519,.016,W,null,0);
   cut('MAG',t.flipped()?1.600:1.560,.546,.040,R,null,0,{slant:1,squash:.95});cut('WHEELS',t.flipped()?1.440:1.720,.538,.030,W,null,0,{slant:1,squash:.90});
   {const x=1.375,h=x+.060;trace(curve([[h+.030,.700],[h-.020,.690],[h-.062,.704],[h-.090,.670],[h-.050,.625],[h-.005,.602],[h+.045,.625],[h+.082,.668]],true),{fill:'#e8722a'});cut('BENTON',x-.030,.660,.036,W,K,.007,{squash:.86});cut('HEADERS',x-.050,.616,.020,'#b9bab6',null,0);}
   // the row above the bands
   const y0=1.028,row=[[1.800,q=>{cut('Stranz',q,y0+.017,.036,K,null,0,{font:'700',face:SR,squash:.90});cut('HEADERS',q,y0-.016,.028,K,null,0,{font:'700',face:SR,squash:.86});}],[1.525,q=>{const r=(a,b,c0)=>{trace((m,l,b_)=>{const e=b;m(q-a+e,y0-b);l(q+a-e,y0-b);b_(q+a+.012,y0-b,q+a+.012,y0+b,q+a-e,y0+b);l(q-a+e,y0+b);b_(q-a-.012,y0+b,q-a-.012,y0-b,q-a+e,y0-b);},{fill:c0});};r(.140,.036,K);r(.133,.030,W);r(.127,.025,K);cut('PHILLY',q,y0,.036,W,null,0,{slant:1,squash:1.0});}],[1.215,q=>cut('SUPERCHARGER',q,y0,.042,K,null,0,{squash:.66})],[.880,q=>{frame([[q-.130,y0-.034],[q-.122,y0+.036],[q+.130,y0+.036],[q+.122,y0-.034]],[{fill:'#f3d9cf'},{line:'#d8502c',w:.008}]);cut('JONAS',q,y0+.013,.032,K,null,0,{slant:1,squash:1.20});cut('RACE PRODUCTS',q,y0-.019,.018,K,null,0,{squash:.90});}]];
   for(const [x,f] of row)f(x);
   // behind the hind wheel
   oval(4.300,.646,.098,.034,'#d8d5cb','#7a3b30');cut('SOLO',4.300,.646,.040,K,null,0,{slant:1,squash:1.0});cut('MAGNETOS',4.290,.592,.022,'#c9c9c4',null,0,{squash:.95});c.restore();
  });
  rear(()=>{fill(K,...rect(-1,.0,1,.735));});
  plan(()=>{
   fill(K,[2.065,-.625],[2.30,-.660],[3.90,-.780],[3.90,.780],[2.30,.660],[2.065,.625]);
   // the lid, the slots of the cowl
   fill(K,[.075,-.660],[.30,-.690],[1.490,-.704],[1.490,.704],[.30,.690],[.075,.660]);for(const q of [-1,1])fill(K,[1.520,q*.100],[1.580,q*.100],[1.580,q*.640],[1.520,q*.660]);
   for(const q of [-1,1]){
    const T={turn:q>0?0:Math.PI};fill('#ecebe1',[.790,q*.115],[1.330,q*.115],[1.370,q*.400],[.830,q*.400]);
    wide(s,'2000',1.080,q*.270,.085,.380,K,{pen:.32,gap:.16,turn:T.turn});
    const o=x=>x,f=(a,b,w)=>{void o;cut(a,b,q*.590,.060,'#f0622a',null,0,{...T,slant:1,squash:w});};f('IRVINE',q>0?.520:1.260,1.20);f('RUNNER',q>0?1.210:.570,1.04);cut('Street',q>0?.835:.945,q*.592,.062,W,null,0,{...T,font:'italic 700',face:SC,squash:.95});
   }
   // the emblem on the roof: a big number leaning out of a panel, a tongue of fire, a red foot
   const T={turn:-Math.PI/2},e=[[2.755,.400],[2.755,-.400],[2.330,-.400],[2.330,.020],[2.290,.080],[2.290,.360],[2.480,.400]];
   frame(e,[{line:W,w:.030},{fill:'#23252a'}]);fill(R,[2.745,.392],[2.745,-.392],[2.695,-.392],[2.695,.392]);cut('OCTOBER 5TH-8TH',2.720,-.150,.036,W,null,0,{...T,squash:.90});
   cut('14',2.440,.215,.250,W,K,.014,{...T,slant:1,squash:1.05});fill('#c9ccd0',[2.345,.0],[2.345,-.385],[2.455,-.385],[2.455,.0]);cut('th ANNUAL',2.400,-.190,.052,K,null,0,{...T,slant:1,squash:.92});
   trace(curve([[2.505,.310],[2.480,.200],[2.500,.100],[2.480,.0],[2.500,-.120],[2.470,-.250],[2.500,-.370],[2.550,-.300],[2.560,-.180],[2.570,-.060],[2.560,.080],[2.575,.200],[2.540,.280]],true),{fill:'#e0483a',line:W,w:.010});cut('IRVINE',2.525,-.070,.050,'#ffe27a',null,0,{...T,slant:1,squash:1.1});
   cut("COLLECTORS CONVENTION",2.620,-.060,.040,W,null,0,{...T,squash:.92});cut('IRVINE, CALIFORNIA · 2000',2.668,-.080,.032,W,null,0,{...T,squash:.95});
   // the lid of the boot
   cut('IRVINE',4.330,.385,.110,'#f0702a',null,0,{...T,slant:1,squash:.84});cut('RUNNER',4.330,-.375,.110,'#f0702a',null,0,{...T,slant:1,squash:.76});cut('Street',4.318,.030,.078,K,null,0,{...T,font:'italic 700',face:SC,squash:.86});
   wide(s,'2000',4.170,.0,.085,.400,K,{pen:.32,gap:.16,turn:-Math.PI/2});
  });
  void line;void disc;
 }},
};
