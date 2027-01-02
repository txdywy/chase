// Gassers, timbered estates, endurance racers and show rods of the 100% series redrawn on the garage's hand-drawn bodies
// (road100-fine-12.js): their dimensions and tyres, and their flames, numbers and letters laid out on those bodies. From photographs of
// the castings; everything is drawn here, and the makers' and sponsors' marks are left out.
import {at,along,flames,lid} from './road100-ink-data.js?v=1';

const SW=at(.577,2.642),SO=at(.620,2.845),SK=at(1.040,2.300),K='#131416',W='#f1f1ec';
const poly=(a,S,c,...p)=>a.fill(c,...along(S,p));

// ---- the gasser: a white line from the nose to the tail, the owners' names in green, the car's own name over the rear wheel ----
const owners=a=>a.both(()=>{const G='#a4bf2f',N='#dfe4e6';
 a.line(N,.016,...along(SW,[[.06,1.070],[.50,1.076],[1.31,1.086]]));a.line(N,.016,...along(SW,[[1.40,1.056],[2.60,1.062]]));a.line(N,.016,...along(SW,[[2.60,1.062],[3.00,1.050,3.30,1.000,3.52,.930]]));
 a.word('STONE',SW(1.98),.945,.120,G,{squash:1.0});a.word('WOODS',SW(2.02),.800,.120,G,{squash:1.0});a.word('"COOKIE"',SW(1.99),.665,.100,G,{squash:.96});
 a.word('Fred',SW(1.58),.955,.060,N,{slant:1});a.word('Leonard',SW(1.57),.800,.050,N,{slant:1});a.word('Doug',SW(1.58),.660,.060,N,{slant:1});
 a.word('A/GS',SW(2.46),.905,.075,G,{squash:1.1});a.word('SWINDLER A',SW(3.12),.880,.070,N,{slant:1});});

// ---- the other gasser: candy red, the owner's name in ivory on the door, the cam grinder's in script along the lid ----
const john=a=>a.both(()=>{const I='#efe6cf';a.word('BIG JOHN',SW(1.840),1.010,.128,I,{squash:.92});a.word('MAZMANIAN',SW(1.830),.885,.084,I,{squash:.96});
 a.word('B&M',SW(2.560),1.010,.070,I);a.word('HYDRO',SW(2.560),.945,.036,I);a.word('ISKENDERIAN',SW(.930),1.128,.056,I,{slant:1,squash:.90});a.word('ROLLER CAMS',SW(.520),1.130,.026,I,{slant:1});
 a.line('#e4e6e8',.018,...along(SW,[[.06,1.072],[.50,1.080],[1.31,1.092]]));a.line(I,.010,...along(SW,[[1.42,.450],[2.26,.450]]));});

// ---- the estate of 1948 with flames: white at the nose, then yellow, then red ----
const hot=a=>{const paint=[[0,W],[.22,W],[.38,'#f3e62c'],[.62,'#ee6a2a'],[1,'#d8242c']],edge='#7d1218';
 a.both(()=>flames(a,SO,{from:-.1,lo:.16,hi:1.4,root:[1.02,1.14,1.06,.96],paint,edge,w:.008,rows:[[.480,.050,1.44,.450],[.640,.055,1.46,.640],[.800,.050,1.40,.830],[1.020,.050,1.36,1.060]]}));
 lid(a,SO,{from:-.1,lo:0,hi:.9,root:[.72,.86,.78],paint,edge,w:.008,rows:[[.060,.045,1.30,.070],[.200,.050,1.34,.240],[.350,.045,1.20,.390]]});};
const strips=c=>a=>a.both(()=>{a.line(c,.022,...along(SO,[[.24,.800],[.80,.790],[1.16,.760]]));});

// ---- the endurance racers: a number in a white disc on the nose and the flanks ----
const badge=(a,n)=>{a.both(()=>{a.disc(W,SK(1.780),.460,.185);a.word(n,SK(1.780),.460,.250,K,{squash:1.05});});a.top(()=>{a.disc(W,SK(.34),-.02,.175);a.word(n,SK(.34),-.02,.235,K,{squash:1.05});});a.both(()=>{a.disc(W,SK(3.86),.560,.115);a.word(n,SK(3.86),.560,.155,K,{squash:1.05});});};
const gulf=a=>{a.top(()=>a.fill('#e8582a',[SK(-.1),-.120],[SK(4.4),-.120],[SK(4.4),.120],[SK(-.1),.120]));badge(a,'2');};
const swirl=a=>{const R='#e0405a',Y='#f3c23a';
 a.both(()=>{const s=(c,k)=>{poly(a,SK,c,[.05,.300],[.60,.62-k,.62,.60,.72,.62],[.95,.72,1.20,.72,1.44,.56],[1.62,.44,1.46,.30,1.34,.24],[1.60,.24,2.00,.17+k,2.60,.20],[2.76,.30,2.62,.44,2.40,.50],[2.78,.52-k,2.80,.60,3.02,.66],[3.40,.74,3.90,.70,4.30,.74],[4.30,.700],[3.90,.66,3.44,.70,3.06,.63],[2.86,.58,2.70,.55,2.52,.47],[2.72,.38,2.70,.24+k,2.40,.225],[2.00,.20,1.70,.27,1.50,.262],[1.66,.36,1.62,.50,1.40,.61],[1.20,.68,.90,.68,.70,.585],[.52,.52,.30,.42,.05,.330]);};s(Y,.012);s(R,0);});
 a.top(()=>a.sides(s=>{for(const [c,w] of [[Y,.030],[R,.020]])a.line(c,w*2,...[[.10,.30],[.36,.18,.60,.30,.86,.16],[1.00,.10,1.10,.06,1.24,.05]].map(p=>p.map((v,i)=>i%2?s*v:SK(v))),);a.fill(R,[SK(2.4),s*.10],[SK(2.9),s*.30,SK(3.3),s*.16,SK(4.2),s*.34],[SK(4.2),s*.24],[SK(3.3),s*.08,SK(2.9),s*.20,SK(2.4),s*.04]);}));
 // the fins: a red outline with a round front end on each; a red cap over the screen, a red band on the lip
 a.top(()=>{a.sides(s=>{const o=(c,w)=>a.line(c,w,[SK(4.16),s*.490],[SK(4.16),s*.870],[SK(3.30),s*.880],[SK(2.90),s*.860,SK(2.66),s*.800,SK(2.64),s*.690],[SK(2.64),s*.580,SK(2.86),s*.510,SK(3.20),s*.495],[SK(4.16),s*.490]);o(W,.036);o(R,.022);
   a.fill(R,[SK(2.12),s*.700],[SK(2.34),s*.600,SK(2.50),s*.640,SK(2.60),s*.560],[SK(2.56),s*.740,SK(2.40),s*.800,SK(2.12),s*.900]);a.fill(R,[SK(1.42),s*.500],[SK(1.10),s*.560,SK(.90),s*.560,SK(.70),s*.560],[SK(.72),s*.590],[SK(.95),s*.620,SK(1.20),s*.700,SK(1.42),s*.640]);});
  a.fill(R,[SK(1.735),-.300],[SK(1.90),-.220,SK(1.90),.220,SK(1.735),.300],[SK(1.660),.200,SK(1.660),-.200,SK(1.735),-.300]);a.fill(R,[SK(.02),-.420],[SK(.120),-.380],[SK(.120),.380],[SK(.02),.420]);});
 badge(a,'2');a.top(()=>{a.disc(W,SK(3.80),-.680,.150);a.word('2',SK(3.80),-.680,.200,K,{turn:Math.PI/2,squash:1.05});});};

const t=(f,r,i=15,j=i)=>({front:`${f} R${i}`,rear:`${r} R${j}`,rimF:i,rimR:j});
const w48=k=>({key:k,dims:{length:4.69,width:1.86,height:1.90,wheelbase:2.845,trackF:1.50,trackR:1.50},tyres:t('225/60','235/65')});
const e917=k=>({key:k,open:{name:['掀后车身','合后车身'],view:3,angle:.66,shot:{a:1.99,R:7.6,h:2.8,y:.8,z:.7}},dims:{length:4.29,width:1.98,height:.94,wheelbase:2.30,trackF:1.488,trackR:1.457},tyres:t('255/50','345/45')});
const sled=k=>({key:k,dims:{length:5.05,width:1.915,height:1.345,wheelbase:2.997,trackF:1.48,trackR:1.44},tyres:t('205/70','205/70')});
const turbo=k=>({key:k,open:{name:['掀开后机盖','合上后机盖'],view:3,angle:-.92,shot:{a:2.52,R:5.4,h:2.15,y:.8,z:1.42,f:[.42,.76],w:3.3}},dims:{length:4.291,width:1.80,height:1.255,wheelbase:2.272,trackF:1.49,trackR:1.51},tyres:t('205/50','225/50',16)});
export const CARS=[
 ...['100-54552','100-29784-mazmanian'].map(key=>({key,atlas:{side:.34},dims:{length:4.04,width:1.74,height:1.765,wheelbase:2.642,trackF:1.34,trackR:1.44},tyres:t('145/70','315/75'),open:{name:['掀起车头','合上车头'],view:2,angle:-1.18,shot:{a:.92,R:7.2,h:2.9,y:.86,z:-.75}}})),
 ...['hundred-54525','100-29687-woody-red','100-29687-woody-blue'].map(w48),...['100-19486-917','100-54539'].map(e917),
 {key:'100-53815-red-baron',dims:{length:3.10,width:1.75,height:1.705,wheelbase:2.30,trackF:1.50,trackR:1.48},tyres:t('205/50','255/55',15,16)},
 {key:'100-53815-twin-mill',dims:{length:4.02,width:1.90,height:1.05,wheelbase:2.80,trackF:1.50,trackR:1.58},tyres:t('205/45','275/50',16)},
 ...['100-b2275-magenta','100-b2275-orange'].map(sled),...['100-56575-silver','100-56575-yellow'].map(turbo),
];
const none=()=>{};
export const ART={
 '100-29784-mazmanian':[john],
 '100-54552':[owners],'hundred-54525':[hot],'100-29687-woody-red':[strips('#c9ccce')],'100-29687-woody-blue':[strips('#c9ccce')],'100-19486-917':[gulf],'100-54539':[swirl],
 '100-53815-red-baron':[none],'100-53815-twin-mill':[none],'100-b2275-magenta':[none],'100-b2275-orange':[none],'100-56575-silver':[none],'100-56575-yellow':[none],
};
