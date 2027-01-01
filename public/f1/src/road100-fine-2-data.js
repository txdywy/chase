// Pony cars of the 100% series, redrawn on the garage's hand-drawn bodies (road100-fine-2.js): their dimensions and tyres, and their
// stripes, flames and numbers laid out on those bodies. From photographs of the castings; every flame and letter is drawn here.
import {at,along,flames,lid} from './road100-ink-data.js?v=1';

const W='#f1f0ea',K='#141518',SILVER='#cfd3d6';
const S69=at(.866,2.745),S68=at(.790,2.746),S67=at(.790,2.743),S70=at(.940,2.743),SC=at(.860,2.819);
// Two stripes over the car, their middles x either side of the centre: from and to in distances from the nose.
const pair=(a,S,c,x,w,...runs)=>a.top(()=>{for(const [u,v] of runs)for(const s of [-1,1])a.fill(c,[S(u),s*x-w/2],[S(v),s*x-w/2],[S(v),s*x+w/2],[S(u),s*x+w/2]);});
const bar=(a,S,c,d0,d1,y0,y1)=>a.fill(c,[S(d0),y0],[S(d1),y0],[S(d1),y1],[S(d0),y1]);

// ---- 1969: white squares that crowd together towards the nose ----
const squares=a=>{const q=.078,mix=(a,b,t)=>a+(b-a)*t,to=(d,v)=>{let i=0;while(i<v.length-2&&d>v[i+1][0])i++;const [[a0,b0],[a1,b1]]=[v[i],v[i+1]];return mix(b0,b1,Math.min(1,Math.max(0,(d-a0)/(a1-a0))));};
 const low=[[0,.18],[1.6,.20],[2.3,.27],[3.0,.50],[3.6,.70],[4.7,.800]],high=[[0,.80],[1.1,.83],[1.6,.80],[2.6,.74],[3.2,.80],[4.0,.860],[4.7,.845]];
 a.both(()=>{bar(a,S69,W,-.05,.86,.05,.80);for(let i=11;i<61;i++)for(let j=0;j<10;j++){const d=i*q,y=.17+j*q,l=to(d,low),h=to(d,high);if(y+q*.5<l||y+q*.5>h)continue;const full=d<1.42,hole=(i%4===1&&j%2===0)||(i%4===3&&j%2===1&&d>1.0);
  if(full?hole:(i+j)%2)continue;const k=full?1.02:mix(1.02,.80,Math.min(1,(d-1.42)/3)),s=q*k/2;bar(a,S69,W,d+q/2-s,d+q/2+s,y+q/2-s,y+q/2+s);}});
 a.top(()=>{bar(a,S69,W,-.05,.20,-.70,.70);for(let i=2;i<18;i++)for(let j=0;j<16;j++){const d=i*q+.044,x=-.624+j*q,full=d<.62;if(full?(i%3===0&&j%4===(i%2?1:3)):(i+j)%2)continue;const s=q*(full?1.02:.96)/2;bar(a,S69,W,d+q/2-s,d+q/2+s,x+q/2-s,x+q/2+s);}});};
// ---- an orange wave in a silver edge, from the front wing to the tail, a lettered flame on the door ----
const wave=a=>a.both(()=>{const x=S69,O='#ea6a23',L=(d,y)=>[x(d),y*.965];
 const stripe=k=>[L(.40+k*.06,.700+k*.06),L(.46+k*.05,.835-k*.022),[x(1.10),.820*.965+.012-k*.02,x(1.95),.872*.965-k*.02,x(2.94),.850*.965-k*.02],[x(3.46),.885*.965-k*.02,x(4.08),.915*.965-k*.02,x(4.52-k*.06),.880*.965],[x(4.08),.840*.965+k*.012,x(3.60),.795*.965+k*.015,x(3.36),.735*.965+k*.018],[x(3.14),.690*.965+k*.018,x(2.94),.725*.965+k*.018,x(2.59),.765*.965+k*.018],[x(2.03),.790*.965+k*.016,x(1.35),.780*.965+k*.016,x(.62),.690*.965+k*.018]];
 a.fill('#c9d0d6',...stripe(0));a.fill(O,...stripe(1));
 const f=[[1.79,.52],[1.91,.64,2.27,.68,2.70,.665],[2.96,.655,3.02,.71,3.22,.70],[3.10,.64,3.08,.59,3.20,.56],[3.00,.53,2.96,.48,2.85,.455],[2.72,.39,2.37,.37,2.11,.405],[1.86,.435,1.79,.465,1.79,.52]];
 a.line('#c9d0d6',.016,...along(x,f));a.word('HOT WHEELS',x(2.47),.530,.150,O,{slant:true,squash:.83});
 for(const [t,y,h] of [['Firestone',.655,.060],['MSD',.560,.060],['Holley',.475,.060]])a.word(t,x(1.55),y,h,W,{slant:true,squash:.86});a.word('Camaro',x(.72),.740,.050,W,{slant:true});});

// ---- 1968: a flame that begins behind the front wheel and trails to the tail, small panels below it ----
const trail=a=>{const Z=d=>S68(d+.06),Y='#f4df3c',O='#f08a24',R='#dd3a22',B='#23307a',Q=(...p)=>p.map((v,i)=>i%2?v*.93+.045:Z(v));
 a.both(()=>{
  const outer=[Q(.95,.40),Q(1.12,.48,1.38,.51,1.61,.55),Q(1.82,.66,2.06,.71,2.34,.69),Q(2.64,.67,2.83,.75,3.09,.78),Q(3.27,.79,3.51,.84,3.87,.86),Q(3.57,.77,3.39,.76,3.10,.70),Q(3.02,.66,3.27,.65,3.48,.64),Q(3.15,.60,2.89,.55,2.79,.48),Q(2.98,.48,3.13,.49,3.38,.50),Q(3.10,.39,2.74,.36,2.55,.37),Q(2.69,.33,2.92,.33,3.06,.31),Q(2.47,.27,2.08,.30,1.85,.32),Q(1.52,.28,1.10,.31,.95,.40)];
  a.fill(B,...outer);a.line(B,.024,Q(3.60,.822),Q(3.90,.862,4.10,.862,4.42,.840));
  const ink=a.c.createLinearGradient(a.X(Z(.95)),0,a.X(Z(3.7)),0);for(const [t,c] of [[0,W],[.16,W],[.34,Y],[.52,O],[.70,R],[1,R]])ink.addColorStop(t,c);
  a.fill(ink,...outer.map(p=>p.map((v,i)=>i%2?.545+(v-.545)*.86:Z(2.32)+(v-Z(2.32))*.972)));
  for(const q of [[[1.30,.44],[1.66,.49,1.92,.58,2.22,.60],[1.92,.55,1.72,.47,1.30,.44]],[[1.62,.40],[2.02,.42,2.24,.50,2.66,.52],[2.24,.46,2.02,.38,1.62,.40]],[[2.30,.62],[2.66,.60,2.94,.69,3.30,.74],[2.96,.66,2.72,.56,2.30,.62]]])a.fill(B,...q.map(p=>Q(...p)));
  [W,Y,'#d8372a',W,K,'#d8372a','#2c58a8'].forEach((c,j)=>{const d=1.52+j*.185;bar(a,S68,K,d,d+.150,.292,.342);bar(a,S68,c,d+.010,d+.140,.300,.334);});
 });};

// ---- 1967: two broad stripes over everything, a band along the sill with the name let into it ----
const shelby=(c,body,x=.148,w=.240)=>a=>{pair(a,S67,c,x,w,[-.05,1.62],[1.90,3.30],[3.90,4.60]);a.tail(()=>{for(const s of [-1,1])a.fill(c,[s*x-w/2,.80],[s*x+w/2,.80],[s*x+w/2,.96],[s*x-w/2,.96]);});
 a.both(()=>{for(const y of [.312,.418])a.line(c,.011,[S67(1.36),y],[S67(3.10),y]);bar(a,S67,c,1.36,1.46,.328,.402);bar(a,S67,c,2.02,3.08,.328,.402);a.word('G.T.500',S67(1.74),.365,.092,c,{squash:.92});void body;});};
const fast=a=>{a.top(()=>{for(const [u,v] of [[-.05,1.40],[1.90,3.25],[3.95,4.55]])a.fill(K,[S67(u),-.21],[S67(v),-.21],[S67(v),.21],[S67(u),.21]);});
 a.both(()=>{a.fill(K,...along(S67,[[.14,.742],[1.20,.790,2.10,.812,2.92,.806],[3.06,.800,3.02,.690,2.99,.600],[2.96,.450,2.90,.400,2.72,.392],[2.40,.380,2.20,.378,1.96,.376],[2.20,.396,2.44,.412,2.66,.426],[2.82,.436,2.88,.480,2.92,.600],[2.95,.700,2.98,.760,2.90,.764],[2.10,.776,1.20,.768,.14,.734]]));
  a.word('MUSTANG',S67(1.60),.560,.044,K);for(const [c,o] of [['#2f5fae',0],[W,.022],['#cf3230',.044]])bar(a,S67,c,1.815+o,1.837+o,.515,.605);});};

// ---- 1970 ----
const boss=(n,c)=>a=>a.both(()=>{a.word('BOSS',S70(1.570),.578,.062,c,{squash:1.10});a.word(n,S70(1.570),.512,.062,c,{squash:1.20});});
const slash=(a,c=K)=>a.both(()=>{a.fill(c,...along(S70,[[1.700,.560],[1.860,.560],[1.800,.300],[3.02,.300],[3.02,.262],[1.560,.262]]));a.line(c,.010,...along(S70,[[1.86,.335],[3.02,.335]]));for(const y of [.281])a.line(c,.038,...along(S70,[[4.12,y+.06],[4.70,y+.09]]));});
const hood=(a,x,c=K)=>a.top(()=>a.fill(c,[S70(-.05),-x*.94],[S70(1.47),-x],[S70(1.47),x],[S70(-.05),x*.94]));

const lift=(angle,R=7.6)=>({name:['开机盖','关机盖'],view:2,angle,shot:{a:.66,R,h:3.2,y:.76,z:-1.2}});
const strip={front:'205/70 R15',rear:'355/55 R15',rimF:15,rimR:15};
const camaro=key=>({key,dims:{length:5.04,width:1.93,height:1.33,wheelbase:2.745,trackF:1.56,trackR:1.50},tyres:strip,open:lift(-.98)});
const camaro68=key=>({key,dims:{length:4.73,width:1.88,height:1.36,wheelbase:2.746,trackF:1.55,trackR:1.54},tyres:{front:'225/60 R15',rear:'255/65 R15',rimF:15,rimR:15},open:lift(.86)});
const mustang67=key=>({key,dims:{length:4.60,width:1.87,height:1.37,wheelbase:2.743,trackF:1.52,trackR:1.54},tyres:{front:'215/65 R15',rear:'225/65 R15',rimF:15,rimR:15},open:lift(.80)});
const mustang70=(key,tyres)=>({key,dims:{length:4.78,width:1.83,height:1.30,wheelbase:2.743,trackF:1.56,trackR:1.55},tyres:tyres||{front:'225/60 R15',rear:'245/60 R15',rimF:15,rimR:15},open:lift(.96)});
const cougar=key=>({key,dims:{length:4.88,width:1.86,height:1.35,wheelbase:2.819,trackF:1.52,trackR:1.53},tyres:{front:'225/60 R15',rear:'235/60 R15',rimF:15,rimR:15},open:lift(.85)});

export const CARS=[
 {...camaro('100-53800-camaro'),open:lift(.98),dims:{length:4.77,width:1.93,height:1.31,wheelbase:2.745,trackF:1.56,trackR:1.55},tyres:{front:'225/60 R15',rear:'245/60 R15',rimF:15,rimR:15}},
 camaro('100-57351'),camaro('100-53820-camaro'),camaro('100-m3699'),camaro('100-m3264-camaro'),
 camaro68('100-24060'),camaro68('100-56582-blue'),camaro68('100-56582-green'),camaro68('100-56592-lime'),camaro68('100-56592-magenta'),
 mustang67('100-54537'),mustang67('100-57352'),mustang67('100-29362-gt500'),mustang67('hundred-j2814'),mustang67('100-56590-red'),mustang67('100-56590-silver'),
 mustang70('100-24887'),mustang70('100-53800-mustang'),mustang70('100-29695-boss429'),mustang70('100-29696-boss302'),mustang70('hundred-h2988'),mustang70('100-m3689'),mustang70('100-m3264-boss'),
 cougar('100-56581-orange'),cougar('100-56581-red'),cougar('100-85627'),
];

export const ART={
 '100-53800-camaro':[a=>{const Y='#ecc93a';a.top(()=>a.word('6',S69(.72),-.16,.46,W,{turn:Math.PI*.94}));
  a.both(()=>{a.word('6',S69(2.32),.560,.360,W,{slant:1});a.word('SUNOCO CAMARO',S69(3.98),.800,.080,Y,{squash:.72});a.line(Y,.010,...along(S69,[[.30,.690],[2.0,.700],[3.30,.720]]));
   bar(a,S69,W,2.66,2.80,.560,.640);a.line('#c8302a',.016,[S69(2.66),.600],[S69(2.80),.600]);a.line('#c8302a',.016,[S69(2.73),.560],[S69(2.73),.640]);
   a.fill(W,...along(S69,[[1.96,.590],[2.04,.632],[2.12,.590],[2.04,.548]]));bar(a,S69,'#2ea04a',1.44,1.62,.575,.625);bar(a,S69,Y,1.46,1.60,.587,.613);});}],
 '100-57351':[a=>pair(a,S69,K,.190,.270,[-.05,1.38],[3.95,4.80])],'100-53820-camaro':[a=>pair(a,S69,W,.190,.270,[-.05,1.38],[3.95,4.80])],
 '100-m3699':[squares],'100-m3264-camaro':[wave],
 '100-24060':[a=>{const F=[[0,'#f7e02c'],[.34,'#f6d424'],[.52,'#f0882a'],[.70,'#dc2f28'],[1,'#d02424']],B='#3f78c4';
  a.both(()=>flames(a,S68,{from:-.05,lo:.24,hi:.905,root:[1.36,1.32,1.26,1.14],edge:B,w:.018,paint:F,rows:[[.385,.064,2.95,.420],[.505,.056,2.62,.535],[.620,.060,3.02,.665],[.752,.062,2.70,.790]]}));
  lid(a,S68,{from:-.05,lo:0,hi:.92,root:[.42,.50,.40,.50],edge:B,w:.018,paint:F,rows:[[.070,.070,1.34,.050],[.220,.066,1.12,.220],[.370,.066,1.36,.380],[.530,.074,1.10,.530]]});}],
 '100-56582-blue':[a=>pair(a,S68,W,.170,.190,[-.05,1.48],[3.95,4.66])],'100-56582-green':[a=>pair(a,S68,W,.170,.190,[-.05,1.48],[3.95,4.66])],
 '100-56592-lime':[trail],'100-56592-magenta':[trail],
 '100-54537':[shelby(W)],'100-57352':[shelby(W)],'100-29362-gt500':[shelby(W)],'hundred-j2814':[shelby('#1f3aa0')],
 '100-56590-red':[fast],'100-56590-silver':[fast],
 '100-24887':[boss('429','#dfe6ea')],'100-29695-boss429':[boss('429',W)],'100-m3689':[a=>{a.both(()=>{bar(a,S70,K,-.1,5,.05,.345);bar(a,S70,K,-.1,5,.366,.377);});boss('429','#d6d8da')(a);}],'100-m3264-boss':[boss('429','#2b2e33')],
 '100-29696-boss302':[a=>{hood(a,.655);slash(a);a.both(()=>{a.word('BOSS',S70(1.63),.665,.056,K,{squash:1.15});a.word('302',S70(1.63),.601,.056,K,{squash:1.20});});a.top(()=>a.fill(K,[S70(4.10),-.60],[S70(4.72),-.60],[S70(4.72),.60],[S70(4.10),.60]));}],
 'hundred-h2988':[a=>{a.top(()=>{const e=[[-.05,.566],[.30,.600],[.80,.628],[1.30,.655],[1.560,.665],[1.594,.640]];a.fill(K,...e.map(([d,x])=>[S70(d),-x]),...e.map(([d,x])=>[S70(d),x]).reverse());});a.both(()=>{bar(a,S70,'#3a3d3f',1.42,3.02,.205,.330);for(let j=0;j<5;j++)a.line('#9aa09b',.006,[S70(1.42),.222+j*.024],[S70(3.02),.222+j*.024]);bar(a,S70,K,1.44,1.78,.212,.322);a.word('mach 1',S70(1.61),.266,.078,'#d9dcda',{squash:.95});a.word('Mustang',S70(1.60),.395,.058,K,{slant:1});});}],
 '100-53800-mustang':[a=>{a.top(()=>{a.fill(K,[S70(-.05),-.105],[S70(1.47),-.105],[S70(1.47),.105],[S70(-.05),.105]);a.disc(K,S70(.70),-.39,.170);a.disc(W,S70(.70),-.39,.158);a.word('15',S70(.70),-.39,.200,K,{turn:Math.PI});});
  slash(a);a.both(()=>{a.disc(K,S70(2.42),.590,.205);a.disc(W,S70(2.42),.590,.192);a.word('15',S70(2.42),.590,.240,K);a.word('BOSS',S70(1.62),.655,.052,K,{squash:1.1});a.word('302',S70(1.62),.594,.052,K,{squash:1.1});
   for(const [d,y,w,c,k] of [[1.32,.705,.15,W,'#c8322a'],[1.50,.715,.13,'#e9c228',K],[1.66,.735,.14,W,'#c8322a'],[2.05,.780,.17,W,'#c8322a']]){bar(a,S70,k,d-w/2,d+w/2,y-.030,y+.030);bar(a,S70,c,d-w/2+.012,d+w/2-.012,y-.018,y+.018);}
   a.disc('#2e7d45',S70(.62),.560,.060);a.disc(W,S70(.62),.560,.030);a.disc(K,S70(1.20),.690,.030);});}],
 ...Object.fromEntries(['100-56581-orange','100-56581-red','100-85627'].map(k=>[k,[a=>a.both(()=>{a.word('Cougar',SC(4.33),.775,.068,k==='100-85627'?K:SILVER,{slant:1,squash:.9});a.disc(k==='100-85627'?K:'#c8322a',SC(3.56),1.060,.020);
   bar(a,SC,K,1.590,1.632,.560,.650);bar(a,SC,SILVER,1.598,1.624,.568,.605);
   if(k==='100-85627'){a.fill('#d23a2c',...along(SC,[[1.02,.790],[1.16,.825,1.30,.800,1.46,.815],[1.34,.785,1.22,.770,1.10,.760]]));}})]])),
};

// Metal flake under clear enamel, brighter than the candy coats: the colour and the coat of the casting's own finish.
export const COATS={
 '100-56590-silver':{paint:'#c4c7c9',coat:[.5,.1,.15,.35]},'hundred-h2988':{paint:'#a9c46c',coat:[.5,.1,.15,.35]},
 '100-56581-orange':{paint:'#e2621c',coat:[.5,.1,.13,.35]},'100-m3264-camaro':{paint:'#2f78dd',coat:[.5,.1,.13,.35]},'100-m3699':{paint:'#6fbf35',coat:[.5,.1,.13,.35]},
};
