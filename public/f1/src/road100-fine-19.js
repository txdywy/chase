// More cars of the thirties for the 100% series, drawn from curves of their own (road100-prewar.js): the open-engined pick-up of 1932, Barris'
// kart of a pick-up, the two drag coupes with a duck's tail, and Foose's two dream cars. From photographs of the castings; no scans, no
// third-party meshes, no marks.
import {donorPack} from './road100-donor.js?v=3';
import {prewar,flow} from './road100-prewar.js?v=2';
import {five,six,eight,mix,unit} from './road100-trim.js?v=1';
import {steelies,white} from './road100-fine-9.js?v=3';

// A supercharger with a scoop, standing at d on an engine whose top is at y.
const blown=({ctx,form,rod,drum,bright,satin,pick},d,y,{k=1,h=.15}={})=>{const {hi,close}=ctx;if(ctx.far)return;
 form(0,[[d,.180*k,y,y+h*.86],[d+.016,.240*k,y-.015,y+h],[d+.370,.240*k,y-.015,y+h],[d+.386,.180*k,y,y+h*.86]],...bright,{e:4,seg:20});
 if(close)for(let j=0;j<7;j++)rod([[-.116*k,y+.02,d+.045+j*.047],[-.104*k,y+h-.002,d+.045+j*.047],[.104*k,y+h-.002,d+.045+j*.047],[.116*k,y+.02,d+.045+j*.047]],.0060,...bright,5);
 if(hi)drum([0,y+.05,d-.030],'z',[[.0005,-.050],[.076,-.046],[.080,-.020],[.080,.010],[.0005,.020]],...bright,pick(22,14,8,5));
 form(0,[[d-.060,.300*k,y+h+.050,y+h+.150],[d-.048,.316*k,y+h+.040,y+h+.160],[d+.120,.300*k,y+h,y+h+.130],[d+.300,.240*k,y+h-.02,y+h+.050],[d+.350,.170*k,y+h-.02,y+h+.010]],...bright,{e:5,seg:22});
 form(0,[[d-.064,.272*k,y+h+.062,y+h+.140],[d-.040,.264*k,y+h+.066,y+h+.136]],[.004,.005,.007],satin,{e:5,seg:16});};
const none={crest:[[0,.5],[4,.5]],mid:[[0,.6],[4,.6]],out:[[0,.7],[4,.7]],low:[.4,.4,.4],pieces:[],flat:[9,0]};

// ==== 1932, the pick-up of a garage: a bare engine between the cowl and a grille shell that stands alone, a black top, a black cover ====
const AT=.360,ZT=AT+2.620;
const truck=prewar('truck32',{
 hinged:false,
 axles:[AT,ZT],ends:[1.200,3.500],length:3.56,lean:{at:.40,over:.8,by:.010,p:1,run:.4},
 top:[[1.200,1.060],[1.300,1.095],[1.345,1.180],[1.390,1.420],[1.450,1.545],[1.560,1.592],[1.800,1.618],[2.080,1.610],[2.220,1.575],[2.290,1.440],[2.322,1.140],[2.350,1.030],[2.420,1.010],[3.440,1.005],[3.500,.990]],
 belt:[[1.200,.990],[1.400,1.040],[2.260,1.055],[2.330,.985],[2.380,.955],[3.500,.950]],
 wide:[[1.200,.470],[1.300,.540],[1.500,.590],[2.200,.610],[2.310,.600],[2.350,.590],[3.500,.590]],
 power:[[1.200,3.2],[1.350,3.6],[1.500,5.2],[2.200,5.4],[2.330,6],[2.400,8],[3.500,8]],foot:[[1.200,.400],[2.300,.400],[2.350,.560],[3.500,.560]],swell:.010,tuck:.010,
 wing:{...none,arch:[[AT,.33,.36],[ZT,.35,.40]]},screen:{foot:1.330,head:1.450,y:1.500,half:[1.0,.92]},
 hard:{kh:.50,screen:[1.330,1.480],hole:.620,side:[[1.400,2.260,1.530,2.050,.08,.36,.040]],back:[2.215,2.345,2.250,2.300,.34],bar:false},
 grille:{kind:'none'},lamps:{kind:'bowl',at:[.340,.740,.290],r:.080,bar:.600},motor:{d:.500,y:.830},
 door:[1.440,2.120],hinge:2.120,sill:.460,bead:false,seats:{d:2.040,h:1.200,y:.800,wheel:1.150,w:1.04,trim:['#8a3a30','#33363a','#1b1c1e']},floor:.440,
 tail:{at:[[.440,.760,3.510,.034,1]]},pipes:false,beam:[[.78,.78,.79],[4,.13,.92,.5]],
 more:t=>{const {ctx,form,rod,drum,bright,P,ink,satin,coal,pick,flank,flat,z}=t,{hi,close,far,twin}=ctx;
  // the shell of the grille, narrow at the foot, with its bars
  form(0,[[.180,.300,.460,1.020],[.200,.380,.430,1.070],[.300,.390,.430,1.080],[.318,.330,.450,1.050]],...(hi?bright:P),{e:3.4,seg:22});if(hi){form(0,[[.172,.280,.490,1.000],[.190,.300,.480,1.010]],[.02,.021,.024],satin,{e:3.4,seg:18});if(close)for(let j=-6;j<7;j++)rod([[j*.021,.500+.012*Math.abs(j)*.3,.166],[j*.021,1.000-.0022*j*j,.166]],.0050,...bright,5);}
  blown(t,.560,.985);if(far)return;
  // rails, a radius rod, headers swept back along the frame
  twin(()=>{rod([[.300,.480,.18],[.300,.480,1.10],[.320,.470,3.36]],.038,...P,pick(9,7,5,4));rod([[.360,.330,AT],[.330,.440,1.25]],.018,...bright,pick(8,6,4,4));rod([[.330,.520,.80],[.420,.440,1.10],[.480,.420,1.60]],.034,...bright,pick(12,8,5,4));
   // (a bright strip along the bed, turned down behind the cab)
   if(hi)rod([[2.460,.640],[2.462,.800],[2.480,.862],[2.540,.885],[3.490,.885]].map(([d,y])=>flat(flank(d,y,.006))),.0110,...bright,pick(7,5,4,4));if(close)for(let j=0;j<7;j++)drum([.588,.975,2.44+j*.165],'x',[[.014,-.002],[.014,.006],[.0005,.010]],...bright,8);});
  if(close)void coal;void z;void drum;}});

// ==== the kart of a pick-up, 1929: an oval mouth in a round nose, four lamps on end, bobbed front wings, a rolled bed with rails ====
const AK=.560,ZK=AK+2.620;
const kart=prewar('kart29',{
 axles:[AK,ZK],ends:[.150,3.700],length:3.80,lean:{at:.44,over:.62,by:.060,p:1.6,run:.50},
 top:[[.150,1.020],[.190,1.080],[.320,1.140],[.700,1.180],[1.285,1.230],[1.480,1.255],[1.540,1.310],[1.600,1.500],[1.660,1.600],[1.780,1.652],[2.100,1.672],[2.360,1.655],[2.480,1.590],[2.545,1.420],[2.580,1.160],[2.620,1.040],[2.700,1.020],[3.640,1.015],[3.700,1.000]],
 belt:[[.150,.790],[.350,.930],[.800,.980],[1.285,1.030],[1.600,1.085],[2.500,1.110],[2.590,1.010],[2.650,.955],[3.700,.945]],
 wide:[[.150,.310],[.180,.355],[.260,.390],[.500,.410],[.900,.440],[1.285,.510],[1.600,.585],[2.000,.610],[2.500,.610],[2.600,.575],[2.680,.560],[3.700,.555]],
 power:[[.150,2.3],[.800,2.4],[1.350,2.7],[1.600,4.6],[2.450,4.8],[2.600,6],[3.700,6]],foot:[[.150,.460],[.300,.440],[.600,.520],[2.550,.560],[3.700,.520]],swell:.018,
 wing:{crest:[[.250,.700],[.290,.770],[.400,.830],[.560,.850],[.760,.820],[1.000,.680],[1.220,.500],[1.420,.405],[1.560,.385],[2.600,.385],[2.700,.470],[2.820,.660],[2.980,.830],[3.180,.895],[3.380,.880],[3.560,.810],[3.680,.710],[3.720,.640]],
  mid:[[.250,.640],[.500,.660],[1.000,.660],[1.500,.700],[2.600,.700],[3.200,.700],[3.720,.660]],out:[[.250,.700],[.300,.790],[.450,.855],[.800,.868],[1.200,.840],[2.600,.830],[2.850,.850],[3.180,.868],[3.500,.850],[3.660,.790],[3.720,.720]],
  arch:[[AK,.330,.385],[ZK,.340,.400]],low:[.640,.320,.560],art:true,pieces:[[.250,3.720]],flat:[1.400,2.560],ribs:'own',bulge:.70},
 screen:{foot:1.520,head:1.660,y:1.520,half:[1.04,.96]},
 hard:{kh:.50,screen:[1.520,1.690],hole:.640,side:[[1.610,2.460,1.690,2.170,.05,.38,.034]],back:[2.450,2.600,2.492,2.548,.32],bar:false,bead:false},
 grille:{kind:'none'},
 door:[1.660,2.180],hinge:1.660,sill:.600,seats:{d:2.200,h:1.180,y:.800,wheel:1.130,w:1.06,trim:['#e9e4d6','#d9d2c0','#8e8468']},floor:.420,pipes:false,
 tail:{at:[]},
 more:t=>{const {ctx,kit,rod,drum,bright,chrome,on,z,spin,turned,lin,face,satin,ink,pick,P,K,flat,flank}=t,{hi,close,far,twin,g}=ctx,gold=[lin('#a8803a'),kit.C(.30,.75,.40)],silver=[[.74,.75,.76],kit.C(.32,.30,.20)];
  // a dark oval mouth full of bright studs, wider at the shoulders than at the chin
  const egg=y=>.168*Math.sqrt(Math.max(0,1-((y-.790)/.232)**2))*mix(.80,1.06,unit((y-.56)/.40)),ys=K(pick(18,11,7,4),0,Math.PI).map(a=>.790-.231*Math.cos(a));
  twin(()=>{face(ys.map(y=>K(5,0,1).map(t=>on(egg(y)*t,y,.003))),[.008,.009,.010],satin,[0,0,-1]);if(hi)rod(ys.map(y=>flat(on(egg(y),y,.004))),.0110,...P,pick(7,5,4,4));});
  if(close)for(let i=0;i<9;i++)for(let j=-4;j<5;j++){const y=.600+i*.047,x=(j+(i%2?.5:0))*.036;if(Math.abs(x)<egg(y)-.014){const q=turned(on(Math.abs(x),y,.006).map((v,k)=>k?v:Math.sign(x)*v),[0,.05,-1]);spin(g,q,[[.0100,-.004],[.0080,.004],[.0005,.008]],7,...bright);}}
  // two lamps one above the other in each cheek of the nose, on a bright plate
  if(!far)twin(()=>{for(const y of [.735,.870]){const q=turned(on(.285,y,.004),[.22,.05,-1]),M=pick(18,12,8,5);spin(g,q,[[.066,-.02],[.066,.006],[.054,.015]],M,...chrome);spin(g,q,[[.054,.008],[.032,.018],[.0005,.022]],M,[.80,.82,.84],kit.LENS);}
   // an oval ring of plate each side in place of a bumper, the hind ones tilted round a pair of red lamps
   for(const [d,e,cy,tilt] of [[.030,-1,.455,0],[3.780,1,.560,-.34]]){const n=pick(28,18,10,6),p=(i,k=1)=>{const a=i/n*2*Math.PI,x=.155*k*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.6,y=.074*k*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.7,c=Math.cos(tilt),w=Math.sin(tilt);return [.300+x*c+y*w,cy-x*w+y*c,d];};
    rod(Array.from({length:n+1},(_,i)=>p(i%n)),.021,...bright,pick(8,6,5,4));rod([[.300,cy,d-e*.02],[.310,cy,d-e*.10],[.300,.470,d-e*.30]],.016,...bright,pick(8,6,4,4));
    if(hi)for(const x of [-.078,.078]){const o=[.300+x*Math.cos(tilt),cy-x*Math.sin(tilt),d];if(e<0)rod([[o[0],cy-.064,d],[o[0],cy+.064,d]],.012,...bright,6);else drum(o,'z',[[.0005,-.05],[.040,-.05],[.040,.004],[.0005,.014]],[.74,.030,.022],kit.LIGHT,pick(16,10,6,4));}}
   // rails over the bed, a corrugated pipe under the board, the silver curb above it with its ribs
   rod([[.490,1.010,2.700],[.490,1.110,2.720],[.490,1.130,2.790],[.490,1.130,3.520],[.490,1.110,3.590],[.490,1.010,3.610]],.017,...bright,pick(9,6,5,4));if(hi)rod([[.490,1.010,3.150],[.490,1.130,3.150]],.013,...bright,pick(8,6,4,4));
   rod([[.790,.310,1.400],[.812,.296,1.560],[.812,.296,2.480],[.790,.310,2.600]],.030,...bright,pick(12,8,5,4));if(close)for(let j=0;j<18;j++)drum([.812,.296,1.60+j*.044],'z',[[.030,-.012],[.036,0],[.030,.012]],...bright,8);
   // (the gold panel of the bed, on its flank behind the wing)
   face(K(pick(8,5,3,2),0,1).map(t=>[flank(mix(2.720,3.560,t),.600,.004),flank(mix(2.780,3.640,t),.915,.004)]),...gold,[1,0,0]);
   const cd=K(pick(14,8,4,2),1.340,2.640);face(cd.map(d=>[[.640,.400],[.600,.470],[.572,.575]].map(([x,y])=>z([x,y,d]))),...silver,[1,.4,0]);if(close)for(let j=0;j<24;j++)rod([[.628,.430,1.42+j*.050],[.590,.540,1.42+j*.050]],.0070,...silver,4);
   if(hi)face([1.52,2.52].map(d=>[.700,.800].map(x=>z([x,.392,d]))),ink,satin,[0,1,0]);
   if(hi)for(const x of [.060,.160])rod([[x,.420,3.40],[x,.405,3.80]],.024,...bright,pick(12,8,5,4));});
  // the tail: a gilt panel with raised ribs, a yellow plate
  if(hi){face([.690,.930].map(y=>[-.36,.36].map(x=>z([x,y,3.728]))),...gold,[0,0,1]);rod([[-.36,.690,3.730],[.36,.690,3.730],[.36,.930,3.730],[-.36,.930,3.730],[-.36,.690,3.730]],.010,...gold,6);if(close)for(let j=-3;j<4;j++)rod([[j*.112,.715,3.734],[j*.112,.905,3.734]],.012,lin('#d9b46a'),kit.C(.22,.80,.45),6);face([.580,.625].map(y=>[-.075,.075].map(x=>z([x,y,3.734]))),[.78,.60,.04],satin,[0,0,1]);}}});

// ==== the drag coupes: full wings ahead, a chopped top, hind wings that swell round the slicks, a deck that rises to a duck's tail ====
const coupe=(name,c)=>{const [A,Z]=c.axles,E=c.ends[1],FT=flow(c.foot||[[0,.250],[E-.5,.330],[E,.440]]);void Z;return prewar(name,{
 lean:{at:.36,over:.62,by:.130,p:1.15,run:.80},smooth:true,handle:false,swell:.030,power:[[.10,2.4],[1.500,2.5],[1.900,3.0],[2.900,3.0],[3.300,3.4],[E,5]],
 foot:[[.10,.260],[1.60,.250],[2.90,.250],[E-.5,.330],[E,.440]],grille:{kind:'none'},pipes:false,tail:{at:[]},floor:.260,
 ...c,seats:{h:1.020,y:.560,wheel:.920,side:0,w:.50,trim:['#242627','#1b1c1e','#141517'],...c.seats},
 more:t=>{const {ctx,rod,drum,form,face,bright,z,ink,satin,coal,pick,hood,TOP,WIDE,P}=t,{hi,close,far,twin}=ctx;
  if(c.blow)blown(t,c.blow[0],c.blow[1],{k:1.1,h:.12});
  // the black deck between the blades of the tail, the blades (solid: a deck in one piece with the body, that ends in its own lip)
  if(c.solid){if(hi)twin(()=>{for(let j=0;j<4;j++)rod([[.560,.360,A+.62+j*.085],[.800,.255,A+.66+j*.085],[.900,.215,A+.70+j*.085]],.034,coal,satin,pick(12,8,5,4));});}else{
  const D=pick(9,6,4,2),ds=Array.from({length:D+1},(_,i)=>mix(c.deck[0],E-.02,i/D));
  if(hi)face(ds.map(d=>[-1,-.6,0,.6,1].map(s=>z([s*(WIDE(d)-.075),TOP(d)+.006,d]))),ink,satin,[0,1,0]);if(close)for(const s of [-1,1])for(let j=0;j<4;j++)rod([[s*(.30+j*.085),TOP(c.deck[0]+.10)+.012,c.deck[0]+.08],[s*(.30+j*.085),TOP(c.deck[0]+.50)+.012,c.deck[0]+.52]],.016,coal,satin,5);
  const b=[[c.deck[0]+.10,0],[c.deck[0]+.55,.035],[E-.30,c.fin*.7],[E+.02,c.fin],[E+.08,c.fin],[E-.02,-.10]];twin(()=>{for(const o of [0,.026])face([0,1].map(k=>b.map(([d,h])=>{const q=Math.min(d,E-.01);return z([WIDE(q)-.045+o,k?TOP(q)-.12:TOP(q)+h,d]);})),...P,[o?1:-1,0,0]);
   if(hi)rod(b.slice(0,-1).map(([d,h])=>{const q=Math.min(d,E-.01);return [WIDE(q)-.032,TOP(q)+h,d];}),.0130,...P,pick(7,5,4,4));
   // four short pipes behind the front wing
   if(hi)for(let j=0;j<4;j++)rod([[.560,.400,A+.62+j*.085],[.800,.300,A+.66+j*.085],[.880,.260,A+.72+j*.085]],.032,...bright,pick(12,8,5,4));});
  }
  if(!far&&!c.solid)rod([[0,TOP(E-.08)+c.fin*.55,E-.12]].flatMap(([,y,d])=>[[-WIDE(E-.1)+.05,y,d],[WIDE(E-.1)-.05,y,d]]),.016,ink,satin,pick(8,6,4,4));
  // the cage that a car of this class must have: a hoop behind the seat, a bar along each door
  {const q=c.seats.d+.14,y=TOP(q)-.075;if(!far)rod([[-.440,.42,q],[-.440,y-.12,q],[-.34,y,q],[.34,y,q],[.440,y-.12,q],[.440,.42,q]],.021,coal,t.plain,pick(10,7,5,4));if(hi)twin(()=>rod([[.440,y-.10,q],[.450,y-.16,q-.36],[.470,.60,q-.62]],.019,coal,t.plain,pick(8,6,4,4)));}
  // (what closes the body under the tail)
  {const shut=(a,b,n,c,m,q)=>face(Array.from({length:n+1},(_,i)=>mix(a,b,i/n)).map(d=>[-1,0,1].map(s=>z([s*(WIDE(d)-.012),FT(d)+.012,d]))),c,m,q);
   shut(Z+.42,c.solid?E-.350:E-.01,6,ink,satin,[0,-1,.4]);if(c.solid)shut(E-.350,E-.002,close?5:3,...P,[0,-.6,1]);}
  c.own?.(t);void drum;void hood;void form;}},{shape:{central:true}});};
const solo={cabin:{solo:true}};
const chev=coupe('chev37pm',{axles:[.860,3.640],ends:[.180,4.700],length:4.500,solid:true,bonnet:1.660,opens:'front',motor:{d:1.150,y:.860},
 lean:{at:.40,over:.62,by:.260,p:1.0,run:.90},
 power:[[.18,2.6],[1.500,2.7],[1.900,3.0],[2.900,3.0],[3.240,3.8],[3.500,6],[4.700,7]],foot:[[.18,.300],[1.60,.250],[2.90,.250],[3.800,.330],[4.100,.450],[4.380,.660],[4.560,.940],[4.700,1.200]],
 // (the lid falls a little to the prow; behind the low roof a deck as high as the windows climbs to a lip across the tail)
 top:[[.180,.985],[.320,1.020],[.700,1.062],[1.200,1.105],[1.620,1.150],[1.740,1.190],[1.860,1.330],[1.970,1.455],[2.080,1.525],[2.300,1.572],[2.600,1.585],[2.860,1.570],[3.040,1.510],[3.180,1.430],[3.300,1.392],[3.600,1.412],[3.900,1.448],[4.020,1.520],[4.140,1.575],[4.440,1.610],[4.700,1.585]],
 belt:[[.180,.820],[.800,.880],[1.600,.940],[2.400,.985],[3.000,1.020],[3.300,1.080],[3.700,1.180],[4.200,1.260],[4.700,1.300]],
 wide:[[.180,.085],[.215,.140],[.320,.205],[.600,.310],[1.000,.440],[1.500,.610],[1.800,.710],[2.300,.745],[3.000,.745],[3.400,.755],[4.000,.780],[4.700,.790]],
 wing:{crest:[[.170,.330],[.195,.420],[.250,.520],[.370,.640],[.580,.735],[.860,.765],[1.150,.725],[1.400,.620],[1.600,.450],[1.760,.310],[2.920,.310],[3.000,.500],[3.120,.760],[3.300,.980],[3.520,1.095],[3.720,1.120],[3.920,1.075],[4.080,.965],[4.210,.790],[4.290,.600]],
  mid:[[.170,.560],[.380,.630],[.860,.690],[1.600,.690],[2.920,.760],[3.400,.810],[4.050,.820],[4.290,.780]],out:[[.170,.740],[.200,.820],[.300,.885],[.600,.930],[1.200,.930],[1.700,.890],[2.920,.900],[3.100,.990],[3.500,1.045],[3.900,1.045],[4.150,.985],[4.290,.910]],
  arch:[[.860,.262,.345],[3.640,.380,.440]],low:[.170,.225,.450],art:true,pieces:[[.170,1.760],[2.920,4.290]],flat:[1.720,2.940],meet:true,fall:[.230,.120],ribs:'own'},
 screen:{foot:1.740,head:2.040,y:1.440,half:[1.0,.9]},hard:{kh:.54,screen:[1.730,2.050],hole:.600,side:[[1.880,2.735,2.010,2.630,.10,.45,.070],[2.735,3.070,2.815,3.010,.13,.40,.085]],back:[2.940,3.240,3.020,3.170,.34],bar:false},
 door:[1.840,2.700],sill:.300,seats:{d:2.300},
 // what comes off with the front: the lip that joins the two wings under the prow, the narrow ribbed grille let into it, the slot ahead of the scoop
 nose:({ctx,form,on,face,rod,z,P,K,pick,hood,ink,satin,bright,coal})=>{const {hi,close}=ctx;
  form(0,[[.170,1.44,.180,.236],[.190,1.64,.165,.256],[.260,1.67,.165,.290],[.420,1.50,.165,.280]],...P,{e:6,seg:22});
  const w=.064;face(K(pick(9,7,5,3),.300,.955).map(y=>[-1,0,1].map(s=>{const p=on(Math.abs(s)*w,y,.012);return [s*w,p[1],p[2]];})),...bright,[0,0,-1]);
  if(close)for(let j=-3;j<4;j++)rod([.310,.55,.80,.945].map(y=>{const p=on(Math.abs(j)*.017,y,.015);return [j*.017,p[1],p[2]-ctx.dz(0)];}),.0040,coal,satin,4);
  if(hi)face(K(pick(8,5,3,2),.900,1.300).map(d=>[-1,-.5,0,.5,1].map(s=>{const p=hood(d,1-Math.abs(s)*.42*Math.min(1,(d-.80)/.25),.004);return [Math.sign(s)*Math.abs(p[0]),p[1],p[2]];})),ink,satin,[0,1,0]);},
 own:({ctx,form,rod,bright,z,lin,satin,drum,pick,ink,coal,kit,FLOOR})=>{const {hi,close,far,twin}=ctx;void z;void FLOOR;void far;
  // the injector: a low wedge that lies on the bonnet with three round throats ahead
  form(0,[[1.140,.330,1.105,1.262],[1.156,.350,1.095,1.275],[1.300,.345,1.080,1.262],[1.560,.300,1.080,1.205],[1.700,.240,1.080,1.165]],...bright,{e:5,seg:22});
  if(hi)for(const x of [-.106,0,.106])drum([x,1.186,1.144],'z',[[.054,.02],[.054,-.022],[.046,-.026],[.040,-.004],[.0005,.004]],...bright,pick(18,12,7,5));if(close)for(const x of [-.106,0,.106])drum([x,1.186,1.144],'z',[[.040,-.012],[.0005,-.010]],ink,satin,pick(16,10,6,4));
  // the packs of its parachutes in the tail, the long black bar with a pair of small wheels
  for(const x of [-.150,.150])form(x,[[4.640,.240,1.080,1.300],[4.780,.250,1.070,1.310],[4.840,.200,1.100,1.280]],lin('#d8d8d6'),satin,{e:4,seg:hi?12:6});
  form(0,[[4.150,.230,.560,.720],[4.550,.200,.540,.690],[5.000,.160,.470,.590],[5.300,.120,.420,.510]],coal,kit.C(.30,.05,.45),{e:3,seg:14});rod([[-.085,.460,5.330],[.085,.460,5.330]],.084,coal,satin,pick(16,10,6,4));void twin;}});
const willys=coupe('willys41pm',{axles:[.700,3.590],ends:[.060,4.780],length:4.86,blow:[1.050,.960],deck:[3.420],fin:.10,
 top:[[.060,.780],[.180,.850],[.600,.920],[1.200,.970],[1.660,1.000],[1.820,1.080],[1.980,1.170],[2.140,1.228],[2.360,1.256],[2.620,1.250],[2.900,1.200],[3.160,1.120],[3.360,1.050],[3.520,1.010],[4.000,1.000],[4.400,1.020],[4.780,1.060]],
 belt:[[.060,.640],[.700,.760],[1.600,.820],[2.400,.860],[3.300,.880],[4.000,.900],[4.780,.960]],
 wide:[[.060,.070],[.100,.130],[.220,.220],[.500,.350],[1.000,.540],[1.500,.760],[1.800,.840],[2.300,.865],[2.800,.860],[3.500,.830],[4.200,.780],[4.780,.720]],
 wing:{crest:[[0,.330],[.030,.460],[.100,.590],[.260,.720],[.500,.790],[.780,.800],[1.050,.770],[1.300,.720],[1.520,.660],[1.640,.600],[2.800,.500],[2.880,.600],[3.040,.720],[3.240,.800],[3.560,.830],[3.950,.815],[4.350,.760],[4.700,.680]],
  mid:[[0,.560],[.300,.640],[.780,.700],[1.300,.780],[1.640,.820],[2.800,.830],[3.500,.850],[4.300,.800],[4.700,.740]],out:[[0,.700],[.050,.800],[.200,.880],[.600,.920],[1.200,.920],[1.640,.885],[2.800,.875],[3.050,.930],[3.500,.975],[4.000,.955],[4.500,.860],[4.700,.780]],
  arch:[[.700,.270,.350],[3.590,.350,.440]],low:[.150,.170,.260],art:true,pieces:[[0,1.640],[2.800,4.700]],flat:[9,0],meet:true,fall:[.180,.090],ribs:false},
 screen:{foot:1.700,head:2.060,y:1.190,half:[1.0,.9]},hard:{kh:.54,screen:[1.690,2.070],hole:.600,side:[[1.900,2.700,2.080,2.600,.11,.46,.090]],back:[2.900,3.330,3.030,3.200,.36],bar:false},
 door:[1.860,2.660],sill:.230,floor:.190,foot:[[.06,.170],[1.60,.170],[2.90,.170],[4.2,.250],[4.500,.420],[4.780,.720]],seats:{d:2.420,h:.900,y:.440,wheel:.800},
 lamps:{kind:'pod',at:[.560,.600,.110],r:.064,long:1.2,own:true},tail:{at:[[.560,.880,4.790,.030]]},
 own:({ctx,face,on,z,ink,satin,K,pick,form,P})=>{// (the slot of a mouth low in the prow)
  form(0,[[.040,.90,.180,.400],[.070,1.20,.160,.470],[.300,1.30,.160,.500]],...P,{e:3.4,seg:22});
  if(ctx.hi)face([.250,.300].map(y=>K(pick(9,7,5,3),-1,1).map(s=>{const p=on(Math.abs(s)*.300,y,.006);return [s*.300,p[1],z([0,0,.050])[2]];})),ink,satin,[0,0,-1]);}});

// ==== Foose's coupe with its engine behind: a nose like an arrow, bare front wheels, one long curve from it to the tail ====
const hemisfear=prewar('hemisfear',{
 axles:[.420,3.400],ends:[.040,4.500],lean:{at:.20,over:.55,by:.420,p:1.0,run:1.40},smooth:true,handle:false,swell:.050,tuck:.080,
 top:[[.040,.660],[.120,.700],[.500,.780],[1.000,.870],[1.500,.955],[1.750,1.000],[1.950,1.090],[2.200,1.180],[2.500,1.232],[2.800,1.235],[3.100,1.190],[3.400,1.100],[3.700,1.020],[4.000,.965],[4.300,.900],[4.500,.830]],
 belt:[[.040,.520],[.500,.640],[1.200,.760],[2.000,.850],[2.800,.900],[3.400,.920],[4.000,.860],[4.500,.700]],
 wide:[[.040,.105],[.080,.140],[.300,.200],[.800,.320],[1.300,.450],[1.800,.590],[2.300,.690],[2.800,.740],[3.200,.760],[3.700,.750],[4.150,.660],[4.400,.540],[4.500,.440]],
 power:[[.040,2.6],[1.500,2.4],[2.000,2.6],[2.800,2.7],[3.600,2.4],[4.500,2.4]],foot:[[.040,.220],[.700,.220],[2.800,.230],[3.100,.300],[3.900,.340],[4.500,.420]],
 wing:{crest:[[0,.5],[3.000,.560],[3.060,.700],[3.160,.820],[3.330,.905],[3.560,.930],[3.840,.910],[4.100,.850],[4.300,.760],[4.420,.660]],mid:[[0,.6],[3.000,.700],[3.500,.740],[4.100,.700],[4.420,.560]],out:[[0,.7],[3.000,.760],[3.160,.850],[3.400,.900],[3.800,.895],[4.150,.820],[4.420,.640]],
  arch:[[3.400,.385,.440],[3.400,.385,.440]],low:[.300,.300,.560],pieces:[[3.000,4.420]],flat:[9,0],bulge:.72},
 screen:{foot:1.740,head:2.200,y:1.120,half:[1.0,.9]},hard:{kh:.50,screen:[1.730,2.250],hole:.600,side:[[1.980,3.140,2.120,3.000,.10,.52,.160]],back:[2.860,3.420,3.000,3.300,.40],bar:false},
 grille:{kind:'bars',y:[.270,.700],half:y=>mix(.070,.128,unit((y-.27)/.34)),count:7,back:'#7f8286',thick:.0130},lamps:{kind:'pod',at:[.330,.560,.430],r:.070,long:.9,own:true},
 door:[1.500,2.700],hinge:2.700,sill:.330,bead:false,seats:{d:2.560,h:.960,y:.500,wheel:.870,w:1.10,trim:['#d9d2c2','#c4bcab','#6f6a5e']},floor:.260,
 tail:{at:[]},pipes:false,beam:[[.78,.78,.79],[4,.13,.92,.5]],
 more:({ctx,kit,rod,bright,P,pick,z,face,drum,K,flank,flat,ink,satin})=>{const {hi,close,far,twin,G}=ctx;if(far)return;twin(()=>{rod([[.200,.360,.62],[.560,G.rF-.04,.44]],.022,...P,pick(9,7,5,4));rod([[.220,.300,.20],[.560,G.rF-.08,.40]],.018,...P,pick(9,7,5,4));rod([[.220,.560,.42],[.330,.540,.45]],.018,...P,pick(9,7,5,4));
   // a slim lamp round each corner of the tail
   if(hi)rod(K(pick(9,6,4,3),0,1).map(t=>flat(flank(mix(4.300,4.480,t),.700,.012))),.020,[.74,.030,.022],kit.LIGHT,pick(7,5,4,4));if(hi)drum([.200,.300,4.460],'z',[[.0005,-.30],[.040,-.30],[.040,.030],[.032,.036],[.0005,-.02]],...bright,pick(16,10,6,4));
   if(close)rod([[1.500,.700],[2.300,.780],[2.900,.830],[3.300,.905],[4.300,.840]].map(([d,y])=>flat(flank(d,y,.001))),.0050,ink,satin,4);});void z;void face;}});

// ==== Foose's Manhattan: long pontoons that fade along the doors, a prow of thin blades, teardrop hind wings over covered wheels ====
const manhattan=prewar('manhattan',{
 axles:[.860,3.980],ends:[.080,5.330],length:5.40,lean:{at:.30,over:.60,by:.330,p:1.05,run:1.60},smooth:true,handle:false,swell:.030,
 top:[[.080,.860],[.200,.900],[.700,.950],[1.300,.990],[1.900,1.030],[2.050,1.080],[2.250,1.200],[2.450,1.300],[2.700,1.352],[3.000,1.360],[3.400,1.310],[3.800,1.210],[4.200,1.090],[4.600,.950],[5.000,.790],[5.330,.620]],
 belt:[[.080,.720],[.700,.810],[1.500,.880],[2.200,.930],[3.000,.960],[3.600,.940],[4.200,.860],[4.800,.720],[5.330,.500]],
 wide:[[.080,.070],[.120,.110],[.300,.180],[.700,.290],[1.200,.430],[1.800,.620],[2.200,.735],[2.700,.785],[3.300,.780],[3.900,.700],[4.500,.560],[5.000,.390],[5.330,.230]],
 power:[[.080,2.3],[1.800,2.4],[2.400,2.7],[3.200,2.6],[5.330,2.1]],foot:[[.080,.260],[1.000,.260],[3.000,.250],[4.500,.260],[5.330,.330]],
 wing:{crest:[[0,.440],[.040,.560],[.140,.690],[.350,.810],[.650,.880],[.950,.890],[1.300,.840],[1.700,.720],[2.100,.560],[2.500,.420],[2.800,.330],[2.960,.330],[3.010,.500],[3.090,.690],[3.260,.850],[3.600,.925],[4.050,.900],[4.500,.800],[4.900,.670],[5.200,.550],[5.400,.430]],
  mid:[[0,.600],[.400,.660],[1.000,.700],[1.800,.720],[2.960,.740],[3.500,.760],[4.200,.740],[4.900,.600],[5.400,.340]],out:[[0,.700],[.060,.790],[.250,.880],[.700,.945],[1.200,.950],[1.800,.900],[2.400,.840],[2.960,.850],[3.200,.930],[3.600,.985],[4.200,.980],[4.700,.870],[5.100,.690],[5.400,.420]],
  arch:[[.860,.290,.385],[3.980,-.060,.330]],low:[.330,.200,.250],art:true,pieces:[[0,5.400]],flat:[9,0],meet:true,fall:[.260,.150],bulge:.66,ribs:false,sweep:[[-1.1,1.3],[-.6,.6]]},
 screen:{foot:2.000,head:2.480,y:1.270,half:[1.1,1.0]},hard:{kh:.52,screen:[1.990,2.500],hole:.600,side:[[2.260,2.960,2.420,2.900,.08,.46,.100],[2.960,3.620,2.990,3.440,.08,.40,.120]],back:[3.360,4.060,3.520,3.900,.34],bar:true},
 grille:{kind:'bars',y:[.300,.850],half:y=>mix(.060,.112,unit((y-.30)/.42)),count:9,back:'#a5a8ab',thick:.0100},lamps:{kind:'pod',at:[.420,.700,.140],r:.090,long:1.5,own:true},
 door:[1.960,2.920],sill:.310,bead:false,bonnet:1.700,opens:'lid',pivot:[.990,1.680],motor:{d:.900,y:.680},seats:{d:2.860,h:1.050,y:.600,wheel:.960,w:1.20,trim:['#d9d2c2','#c4bcab','#6f6a5e']},floor:.270,
 tail:{on:[[5.300,.20,.030,1.5]]},pipes:false,
 more:({ctx,rod,bright,pick,flank,flat,K,BELT,hood})=>{if(!ctx.hi)return;ctx.twin(()=>{rod(K(pick(26,16,9,5),.320,3.020).map(d=>flat(flank(d,BELT(d)-.012,.006))),.0085,...bright,pick(7,5,4,4));});void hood;}});

const wire={...eight,count:12,width:.0110,lip:.026,dish:.022,taper:[1.3,1,1,1.3]};
export const pack=donorPack([
 {pack:truck,car:'truck32',wheel:{...steelies,tone:'#c22a22',cap:'#dfe1e2'},cars:{'100-57349':{}}},
 {pack:kart,car:'kart29',wheel:{...steelies,holes:undefined,capRadius:.115,cap:'#e4e6e7'},after:white(.060,.030),cars:{'100-17632-ala':{},'100-53825-ala-kart':{}}},
 {pack:chev,car:'chev37pm',shape:solo,wheel:{...six,front:{...six,dish:.014}},cars:{'hundred-54528':{},'100-29214-pro-mod':{open:true}}},
 {pack:willys,car:'willys41pm',shape:solo,wheel:{...eight,front:{...eight,dish:.014}},cars:{'100-56573-green':{},'100-56573-yellow':{}}},
 {pack:hemisfear,car:'hemisfear',wheel:five,cars:{'100-53695-hemisfear':{}}},
 {pack:manhattan,car:'manhattan',shape:{body:[[0,.800,.790,.700],[1.2,1.090,1.080,.850],[2.40,1.120,1.110,.860],[5.40,.560,.550,.600]]},wheel:wire,cars:{'100-53695-manhattan':{open:true}}},
]);
