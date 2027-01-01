// Muscle cars of the 100% series, redrawn on the garage's hand-drawn bodies (road100-fine-3.js): their dimensions and tyres, and their
// stripes, flames and numbers laid out on those bodies. From photographs of the castings; every flame and letter is drawn here.
import {at,along,flames,lid} from './road100-ink-data.js?v=1';

const W='#f1f0ea',K='#141518',SILVER='#cfd3d6',R='#d0312b',Y='#efc62c';
const SG=at(.835,2.946),SD=at(1.010,2.921),SC=at(.900,2.794),ST=at(.920,2.972),SP=at(1.000,3.023),SA=at(.940,2.464),SB=at(1.390,2.946);
const bar=(a,S,c,d0,d1,y0,y1)=>a.fill(c,[S(d0),y0],[S(d1),y0],[S(d1),y1],[S(d0),y1]);
const pair=(a,S,c,x,w,...runs)=>a.top(()=>{for(const [u,v] of runs)for(const s of [-1,1])a.fill(c,[S(u),s*x-w/2],[S(v),s*x-w/2],[S(v),s*x+w/2],[S(u),s*x+w/2]);});
const panel=(a,S,c,d0,x0,d1,x1)=>a.top(()=>a.fill(c,[S(d0),-x0],[S(d1),-x1],[S(d1),x1],[S(d0),x0]));

// ---- 1969 with the big engine: a silver line that runs along the sill and over both wheels, a red one beneath it, three letters behind the door ----
const rim69=(y,r)=>{const A=.835,Z=3.781,c=.318,k=Math.asin((y-c)/r),arc=a=>Array.from({length:15},(_,i)=>{const t=Math.PI-k-(Math.PI-2*k)*i/14;return [a+r*Math.cos(t),c+r*Math.sin(t)];});return [arc(A),arc(Z)];};
const gtx=({script=SILVER,hemi,vents=K}={})=>a=>{a.both(()=>{for(const [p,q,u,v] of [[-.05,.440,.452,.452],[1.230,3.400,.452,.452],[4.165,5.10,.452,.462]])a.line(SILVER,.020,...along(SG,[[p,u],[q,v]]));
  a.word('GTX',SG(3.12),.508,.080,script,{slant:1,squash:1.25});if(hemi)a.word('HEMI',SG(1.58),.514,.078,K,{squash:1.05});});
 if(vents)a.top(()=>{for(const s of [-1,1])a.fill(vents,[SG(.68),s*.330],[SG(1.15),s*.330],[SG(1.15),s*.392],[SG(.68),s*.392]);});};

// ---- 1971: a black belt that starts at the cowl, dips under the window and runs out over the hip ----
const belt=c=>a=>a.both(()=>{const up=[[1.42,.900],[1.62,.880],[1.90,.866],[2.20,.862],[2.60,.874],[3.00,.908],[3.40,.950],[3.80,.966],[4.10,.952],[4.50,.910],[4.85,.868],[5.12,.838]];
 a.fill(c,...along(SD,[...up,...[...up].reverse().map(([d,y])=>[d,y-.068])]));});
const badges=(a,c)=>a.both(()=>{const f=a.flipped?.();a.word('Charger',SD(f?1.575:1.370),.742,.054,c,{slant:1,squash:.94});a.word('R/T',SD(f?1.360:1.590),.742,.056,'#ee6a2a',{slant:1});});
const magnum=a=>a.top(()=>{a.fill(K,...along(SD,[[.340,-.150],[.500,-.250],[1.30,-.290],[1.38,-.240],[1.38,.240],[1.30,.290],[.500,.250],[.340,.150]]));for(const s of [-1,1]){const t=s>0?Math.PI:0,e=s>0?1:-1;a.word('440',SD(.95+e*.20),s*.315,.078,W,{turn:t,squash:1});a.word('MAGNUM',SD(.95-e*.10),s*.315,.056,'#e4452c',{turn:t,squash:.90});}});

// ---- 1971: a stripe that glows from orange to red between two black lines ----
const laser=(from,to)=>a=>{a.both(()=>{const x=a.c.createLinearGradient(a.X(ST(.20)),0,a.X(ST(4.95)),0);x.addColorStop(0,from);x.addColorStop(.45,'#ef6b23');x.addColorStop(1,to);
  const up=[[.200,.660],[1.10,.700,2.20,.690,3.05,.704],[3.60,.714,4.20,.740,4.95,.742]],lo=[[4.95,.716],[4.20,.694,3.60,.640,3.05,.622],[2.20,.606,1.10,.618,.200,.640]];
  a.fill(x,...along(ST,[...up,...lo]));a.line(K,.014,...along(ST,up));a.line(K,.014,...along(ST,lo));a.line(K,.009,...along(ST,[[3.20,.770],[3.70,.786,4.30,.796,4.92,.788]]));
  bar(a,ST,'#1c1d20',1.36,3.46,.205,.300);for(let j=0;j<4;j++)a.line('#5c6064',.006,[ST(1.36),.220+j*.022],[ST(3.46),.220+j*.022]);bar(a,ST,'#1c1d20',2.96,3.22,.205,.300);a.word('GT',ST(3.09),.252,.066,'#e6e7e4',{squash:1.1});
  bar(a,ST,K,.225,.365,.510,.590);});
 a.top(()=>{const p=k=>[[ST(.10+k),-.560+k],[ST(1.62-k),-.640+k],[ST(1.62-k),.640-k],[ST(.10+k),.560-k]];a.fill(K,...p(0));a.line(from,.012,...p(.030),p(.030)[0]);});};

// ---- 1970 ----
// (the line lies on the edge of the flank and hops up with it behind the door)
const slice=c=>a=>a.both(()=>{const l=[[.100,.742,.010],[.90,.742,.015],[1.80,.742,.019],[2.75,.742,.022],[2.95,.746,.024],[3.10,.766,.026],[3.25,.798,.027],[3.42,.826,.028],[3.62,.830,.028],[4.05,.806,.028],[4.40,.784,.028],[4.62,.774,.028]];
 a.fill(c,...along(SC,[...l.map(([d,y,h])=>[d,y+h]),[4.66,.800],...[...l].reverse().map(([d,y,h])=>[d,y-h])]));const f=a.flipped?.();a.word('Challenger',SC(1.44),.800,.044,SILVER,{slant:1,squash:.94});for(const [t,d] of [['R',f?1.53:1.35],['T',f?1.35:1.53]])a.word(t,SC(d),.738,.070,K,{squash:1.1});for(const [t,d] of [['R',f?1.53:1.35],['T',f?1.35:1.53]])a.word(t,SC(d),.738,.060,'#ee6a3a',{squash:1.1});});
const road27=a=>{
 a.both(()=>{const f=a.flipped?.();
  // white from the sill up over the hind wheel to the tail
  a.fill(W,...along(SC,[[1.40,.22],[1.40,.318],[2.05,.334],[2.40,.420,2.70,.560,2.92,.700],[3.02,.780,3.12,.850,3.24,.900],[3.50,.905],[4.10,.880],[4.80,.810],[4.80,.22]]));
  a.word('27',SC(1.900),.565,.420,W,{squash:.94});a.word('27',SC(1.900),.565,.372,R,{squash:.94});
  // a plain red wedge that comes down from the hip, cut into three bars behind, two words along it
  a.fill(R,...along(SC,[[2.230,.360],[3.080,.560],[3.180,.700],[3.060,.690],[3.150,.800],[3.030,.790],[3.110,.880],[2.520,.700]]));
  for(const [d,y] of [[3.220,.585],[3.200,.715],[3.190,.825]])a.fill(R,...along(SC,[[d,y],[d+.20,y+.055],[d+.27,y+.115],[d+.07,y+.060]]));
  a.word('HOT WHEELS',SC(2.76),.616,.086,Y,{slant:1,squash:.84,turn:f?.27:-.27});
  a.word('DODGE',SC(4.33),.735,.090,K,{slant:1,squash:.94});
  for(const [d,y,c,t] of [[1.385,.690,W,R],[1.385,.610,W,R],[1.385,.535,R,W],[1.385,.445,K,W]]){bar(a,SC,c,d-.090,d+.090,y-.026,y+.026);bar(a,SC,t,d-.062,d+.062,y-.010,y+.010);}
  });
 pair(a,SC,W,.150,.190,[-.05,.60],[1.17,1.50],[1.60,3.12],[3.90,4.90]);a.top(()=>{for(const s of [-1,1])a.word('27',SC(.80),s*.470,.170,W,{turn:s>0?Math.PI:0});for(const s of [-1,1])a.word('27',SC(.80),s*.470,.148,R,{turn:s>0?Math.PI:0});});
};
const ta=a=>{panel(a,SC,K,-.05,.740,1.62,.700);
 a.both(()=>{a.fill(K,...along(SC,[[1.060,.752],[1.80,.774,2.50,.764,3.02,.778],[3.30,.790],[3.42,.882],[3.60,.900],[3.52,.800],[3.90,.812,4.30,.818,4.70,.806],[4.70,.782],[4.30,.786,3.90,.776,3.46,.744],[3.30,.690,3.16,.662,3.00,.660],[2.40,.656,1.80,.668,1.320,.690],[1.060,.752]]));
  a.word('T/A',SC(1.42),.720,.056,Y,{slant:1});a.word('340 SIX PAK',SC(1.44),.610,.046,K,{slant:1,squash:.86});});};

// ---- 1963 ----
const missile=a=>a.both(()=>{const pt=[[1.050,.735],[.920,.800],[1.050,.862],[3.42,.872],[3.42,.722]];a.fill(K,...along(SP,pt));a.fill(W,...along(SP,[[1.085,.752],[.985,.800],[1.085,.846],[3.40,.855],[3.40,.740]]));
  a.word('MELROSE MISSILE III',SP(2.26),.797,.104,K,{slant:1,squash:.96});
  // (the exhaust: two sheets of tongues, yellow outside, red within)
  flames(a,SP,{from:3.42,lo:.735,hi:.862,root:[3.62,3.58,3.66],paint:[[0,'#f8dd3a'],[1,'#f0a427']],rows:[[.720,.030,4.62,.690],[.795,.040,4.95,.790],[.862,.030,4.70,.865]]});
  flames(a,SP,{from:3.42,lo:.755,hi:.842,root:[3.56,3.54,3.58],paint:[[0,'#ef7a24'],[1,'#d2281f']],rows:[[.735,.016,4.32,.712],[.797,.024,4.66,.795],[.852,.016,4.36,.856]]});
  a.word('1963 WINTERNATIONALS CHAMP',SP(2.30),.640,.044,K,{slant:1,squash:.90});a.word('S/S 611',SP(.62),.690,.100,K,{squash:.94});a.word('426',SP(1.40),.620,.046,R,{slant:1});
  a.word('Tom Grove',SP(3.22),.672,.034,K,{slant:1});for(const [d,c] of [[1.52,R],[1.62,Y],[1.72,'#2c58a8']])bar(a,SP,c,d,d+.075,.520,.560);});
const V='#5a3296',craft=a=>{
 a.both(()=>flames(a,SP,{from:-.05,lo:.24,hi:.905,root:[1.42,1.36,1.30,1.16],edge:'#e9e4f2',w:.010,paint:V,rows:[[.355,.062,3.30,.400],[.490,.058,4.62,.560],[.620,.060,3.60,.700],[.760,.060,4.20,.800]]}));
 lid(a,SP,{from:-.05,lo:0,hi:.92,root:[.50,.44,.52,.46],edge:'#e9e4f2',w:.010,paint:V,rows:[[.090,.080,.98,.090],[.300,.066,1.20,.330],[.470,.066,1.44,.500],[.640,.070,1.24,.660]]});};

// ---- two stripes from nose to tail ----
const twin=(c,n,edge)=>a=>{pair(a,SA,c,.115,.120,[-.05,1.46],[1.86,3.05],[3.62,4.45]);if(edge)pair(a,SA,edge,.190,.012,[-.05,1.46],[1.86,3.05],[3.62,4.45]);
 a.both(()=>{const d=4.200;a.word('390',SA(d),.812,.050,n,{slant:1,squash:.92});a.line(n,.009,[SA(d-.070),.778],[SA(d),.742],[SA(d+.070),.778]);});};

// ---- the funny car: a crimson flank in a white line, letters two colours deep, fire over the bonnet ----
const arch=(d,y,r,t)=>Array.from({length:13},(_,i)=>{const u=Math.PI*(t+(1-2*t)*i/12);return [d+r*Math.cos(u),y+r*Math.sin(u)];});
const hustler=a=>{const L=(k)=>[[.06+k,.240+k],[.10+k,.700],[.60,.800-k,1.30,.812-k,2.00,.800-k],[2.90,.786-k,3.60,.862-k,4.20,.850-k],[4.60,.838-k,4.90,.800-k,5.10-k,.760-k],[5.10-k,.380+k],[4.50+k,.335+k],...arch(3.931,.345,.535+k,.03),...arch(1.010,.290,.425+k,.03),[.58-k,.300+k]],Q=k=>along(SD,L(k)),two=(t,d,y,h,c,e,q)=>{for(const [x,z] of [[-.012,0],[.012,0],[0,-.011],[0,.011],[.010,-.010]])a.word(t,SD(d+x),y+z,h,e,{slant:1,squash:q});a.word(t,SD(d),y,h,c,{slant:1,squash:q});};
 a.both(()=>{a.fill(W,...Q(0));a.fill('#b3202c',...Q(.016));const f=a.flipped?.();const c=f?3.02:1.86,h=f?1.92:2.96;
  two('CHI-TOWN',c,.560,.150,Y,'#5e0f16',.72);two('HUSTLER',h,.560,.150,'#3b86d8',W,.78);
  a.word('WEIMER',SD(.62),.735,.056,W,{squash:.94});a.word('FUEL INJECTION',SD(4.34),.770,.040,Y,{squash:.86});a.word('HOT ROD',SD(4.72),.640,.062,Y,{slant:1});
  for(const [d,y,k] of [[.52,.660,Y],[1.52,.700,W],[1.66,.400,W],[2.40,.380,Y],[2.62,.380,W],[4.72,.520,W]]){bar(a,SD,k,d-.060,d+.060,y-.020,y+.020);bar(a,SD,'#23252b',d-.040,d+.040,y-.006,y+.006);}
  // (a blue band over the rear pillar, lines of speed behind it)
  a.fill('#3b86d8',...along(SD,[[3.46,.880],[3.70,.880],[3.42,1.30],[3.18,1.30]]));for(const o of [.045,.090])a.line('#3b86d8',.010,...along(SD,[[3.72+o,.880],[3.44+o,1.30]]));});
 a.top(()=>{const g=a.c.createLinearGradient(a.X(SD(0)),0,a.X(SD(1.7)),0);for(const [t,c] of [[0,Y],[.22,'#f3a02a'],[.55,'#e4562a'],[1,'#c8302a']])g.addColorStop(t,c);
  const tongue=(x,w,d,c,k)=>a.fill(c,[SD(-.05),x-w],[SD(d*.30),x-w*1.1,SD(d*.45),x-w*.2,SD(d*.62),x-w*.55],[SD(d*.80),x-w*.75,SD(d*.88),x+k*.3,SD(d),x+k],[SD(d*.88),x+w*.15+k,SD(d*.76),x+w*.10,SD(d*.62),x+w*.45],[SD(d*.45),x+w*1.0,SD(d*.30),x+w*.5,SD(-.05),x+w]);
  for(const s of [-1,1])for(const [x,w,d,k] of [[.070,.105,1.46,.02],[.230,.105,1.66,-.03],[.390,.100,1.36,.03],[.545,.095,1.60,-.02],[.690,.085,1.30,.02]]){tongue(s*x,w,d,Y,s*k);tongue(s*x,w*.80,d*.955,g,s*k);}
  a.disc(Y,SD(.34),0,.200);a.word('Dodge',SD(.36),0,.130,K,{slant:1,turn:Math.PI/2*3});});};

const lift=(angle,R=7.8)=>({name:['开机盖','关机盖'],view:2,angle,shot:{a:.66,R,h:3.2,y:.76,z:-1.2}});
const charger=key=>({key,dims:{length:5.21,width:2.009,height:1.33,wheelbase:2.921,trackF:1.56,trackR:1.56},tyres:{front:'235/60 R15',rear:'255/65 R15',rimF:15,rimR:15},open:lift(.95)});
const challenger=(key,big)=>({key,dims:{length:4.840,width:1.945,height:1.290,wheelbase:2.794,trackF:1.52,trackR:1.54},tyres:big?{front:'235/45 R17',rear:'255/40 R17',rimF:17,rimR:17}:{front:'225/60 R15',rear:'245/60 R15',rimF:15,rimR:15},open:lift(.95)});
const gtx69=key=>({key,dims:{length:5.150,width:1.940,height:1.346,wheelbase:2.946,trackF:1.545,trackR:1.545},tyres:{front:'225/60 R15',rear:'235/60 R15',rimF:15,rimR:15},open:lift(.95)});
const torino=key=>({key,dims:{length:5.195,width:1.948,height:1.30,wheelbase:2.972,trackF:1.56,trackR:1.56},tyres:{front:'225/60 R15',rear:'235/60 R15',rimF:15,rimR:15},open:lift(.95)});
const wedge=key=>({key,dims:{length:5.40,width:1.94,height:1.434,wheelbase:3.023,trackF:1.51,trackR:1.46},tyres:{front:'205/65 R15',rear:'235/70 R15',rimF:15,rimR:15},open:lift(.85)});
const amx=key=>({key,dims:{length:4.500,width:1.832,height:1.318,wheelbase:2.464,trackF:1.48,trackR:1.48},tyres:{front:'205/65 R15',rear:'225/65 R15',rimF:15,rimR:15},open:lift(.85,7.2)});
const shut=({open,...c})=>c;

export const CARS=[
 charger('100-29778-charger'),charger('hundred-54524'),
 {...shut(charger('100-29703-chi-town')),dims:{length:5.18,width:2.009,height:1.36,wheelbase:2.921,trackF:1.60,trackR:1.54},tyres:{front:'165/65 R15',rear:'345/60 R15',rimF:15,rimR:15}},
 challenger('100-54535'),challenger('100-57344'),{...challenger('hundred-m1683',true),open:{...lift(.95),view:1}},
 gtx69('100-22856-gtx'),gtx69('100-26798-gtx-black'),gtx69('100-26798-gtx-green'),gtx69('100-26798-gtx-orange'),shut(gtx69('100-m3686')),
 {key:'hundred-m1681',dims:{length:5.59,width:1.938,height:1.57,wheelbase:2.946,trackF:1.545,trackR:1.545},tyres:{front:'225/60 R15',rear:'235/60 R15',rimF:15,rimR:15}},
 torino('hundred-54516'),torino('100-29778-torino'),
 wedge('100-26804'),wedge('100-26266-wedge'),wedge('100-22330-wedge'),
 amx('100-26789'),amx('100-56580'),amx('100-22856-amx'),
];

export const ART={
 '100-29778-charger':[a=>{belt(K)(a);badges(a,K);a.top(()=>{a.fill(K,...along(SD,[[.340,-.150],[.500,-.270],[1.36,-.340],[1.44,-.270],[1.44,.270],[1.36,.340],[.500,.270],[.340,.150]]));a.word('R/T',SD(.590),0,.088,'#e4452c',{turn:Math.PI/2*3});});}],
 'hundred-54524':[a=>{belt(K)(a);badges(a,W);magnum(a);}],'100-29703-chi-town':[hustler],
 '100-54535':[slice(K)],'100-57344':[road27],'hundred-m1683':[ta],
 '100-22856-gtx':[gtx({vents:null})],'100-26798-gtx-black':[gtx({vents:'#2a2c20'})],'100-26798-gtx-green':[gtx()],
 '100-26798-gtx-orange':[gtx({hemi:true,vents:null})],
 '100-m3686':[a=>{a.both(()=>{a.fill(K,...along(SG,[[-.05,.14],[-.05,.400],[1.40,.392],[3.40,.392],[5.20,.420],[5.20,.14]]));for(const p of rim69(.372,.430))a.line(SILVER,.026,...along(SG,p));a.word('GTX',SG(3.12),.486,.070,SILVER,{slant:1,squash:1.25});});a.top(()=>{for(const s of [-1,1])a.fill(K,[SG(.66),s*.345],[SG(1.17),s*.345],[SG(1.17),s*.405],[SG(.66),s*.405]);});}],
 'hundred-m1681':[a=>a.both(()=>a.word('Plymouth',SB(4.99),.700,.110,'#c9cbd0',{slant:1,squash:.92}))],
 'hundred-54516':[laser('#f4c21f','#c8202a')],'100-29778-torino':[laser('#f6c93a','#7d1014')],
 '100-26804':[missile],'100-26266-wedge':[craft],'100-22330-wedge':[()=>{}],
 '100-26789':[twin(K,SILVER)],'100-56580':[twin('#b62529','#c92d23','#df7b21')],'100-22856-amx':[twin(K,K)],
};
