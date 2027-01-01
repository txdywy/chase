// The Corvettes of the 100% series, redrawn on the garage's hand-drawn bodies (road100-fine-5.js): their dimensions and tyres, and their
// stripes, flames and letters laid out on those bodies. From photographs of the castings; every flame and letter is drawn here.
import {at,along,flames,lid} from './road100-ink-data.js?v=1';

const W='#f1f0ea',K='#141518',SILVER='#cfd3d6',R='#d0312b',Y='#f2cf2a';
const S67=at(.800,2.500),S58=at(.660,2.591),S82=at(1.010,2.489);
const bar=(a,S,c,d0,d1,y0,y1)=>a.fill(c,[S(d0),y0],[S(d1),y0],[S(d1),y1],[S(d0),y1]);

// ---- 1967: a stripe that begins in a point on the nose, broad on the wedge, 427 beside it ----
const sting=(c,edge)=>a=>{a.top(()=>{const s=o=>[[S67(.070-o),0],[S67(.30),.050+o],[S67(.60),.082+o],[S67(.862),.118+o],[S67(.868),.182+o],[S67(1.66),.196+o],[S67(1.66),-.196-o],[S67(.868),-.182-o],[S67(.862),-.118-o],[S67(.60),-.082-o],[S67(.30),-.050-o]];if(edge)a.fill(edge,...s(.014));if(edge)a.fill(a.paint||c,...s(.008));a.fill(c,...s(0));
 for(const q of [-1,1])a.word('427',S67(1.30),q*.268,.070,SILVER,{turn:q>0?Math.PI:0,slant:1});});};
const blackLid=a=>a.top(()=>{a.fill(K,[S67(.205),-.470],[S67(.80),-.545],[S67(1.60),-.600],[S67(1.60),.600],[S67(.80),.545],[S67(.205),.470]);for(const q of [-1,1])a.word('427',S67(1.12),q*.365,.150,'#e5502b',{turn:q>0?Math.PI:0});});

// ---- the racers ----
const coast=a=>{const P='#7d2f86';
 a.both(()=>{a.fill(Y,...along(S67,[[2.02,.700],[2.60,.760,3.00,.880,3.40,1.00],[4.60,1.00],[4.60,.30],[1.60,.30],[1.90,.440,1.20,.520,1.02,.560],[1.40,.640,1.80,.660,2.02,.700]]));
  a.fill(P,...along(S67,[[-.05,.560],[.60,.620,1.40,.640,2.10,.700],[2.60,.740,2.86,.820,3.06,.900],[2.78,.780,2.50,.700,2.05,.660],[1.60,.610,1.20,.560,1.00,.520],[.60,.470,.30,.450,-.05,.450]]));
  a.fill(P,...along(S67,[[1.24,.300],[1.60,.360,2.40,.400,3.00,.390],[3.60,.420,4.10,.460,4.60,.470],[4.60,.30],[1.24,.30]]));
  a.word('Coast Corvette',S67(2.06),.520,.180,R,{slant:1,squash:.86});a.word('GOODYEAR',S67(3.42),.780,.050,K,{squash:.92});a.word('American Racing',S67(.62),.700,.040,K,{slant:1,squash:.92});
  for(const [d,c] of [[1.36,R],[1.48,'#2c58a8'],[1.60,K]])bar(a,S67,c,d-.045,d+.045,.395,.420);});
 a.top(()=>{a.fill(Y,[S67(4.60),-.80],[S67(3.96),-.80],[S67(3.60),-.60],[S67(3.96),-.16],[S67(3.96),.16],[S67(3.60),.60],[S67(3.96),.80],[S67(4.60),.80]);a.fill(P,[S67(3.70),0],[S67(4.46),-.300],[S67(4.46),.300]);
  a.word('Coast',S67(.40),0,.150,R,{slant:1,turn:Math.PI/2*3});});};
const knocks=a=>{const p=[[0,Y],[.42,'#f2b52c'],[.62,'#e87a24'],[1,'#d8431f']],e='#8fb4e8';
 a.both(()=>{flames(a,S67,{from:-.05,lo:.30,hi:.900,root:[1.20,1.30,1.16,1.02],edge:e,w:.010,paint:p,rows:[[.385,.050,2.06,.350],[.510,.054,2.50,.520],[.640,.052,2.16,.690],[.780,.054,1.76,.830]]});
  for(const [t,y] of [['HARD',.720],['KNOCKS',.585]]){for(const o of [-.012,.012])a.word(t,S67(2.40+o),y-.006,.130,'#7a1f22',{slant:1,squash:.92});a.word(t,S67(2.40),y,.130,W,{slant:1,squash:.92});}
  a.word('GOODYEAR',S67(2.60),.405,.040,W,{squash:.92});for(const d of [1.36,1.50])bar(a,S67,K,d-.040,d+.040,.440,.462);});
 lid(a,S67,{from:-.05,lo:0,hi:.92,root:[.52,.58,.50,.62],edge:e,w:.010,paint:p,rows:[[.090,.072,.80,.090],[.280,.064,1.30,.310],[.460,.064,1.12,.490],[.650,.066,1.42,.670]]});};

// ---- 1958: the hollow in the flank in white under a bright line ----
const cove=extra=>a=>{a.both(()=>{const p=along(S58,[[1.165,.690],[1.20,.722,1.30,.718,1.46,.706],[1.90,.672,2.40,.622,2.64,.592],[2.74,.570,2.74,.505,2.64,.478],[2.20,.420,1.80,.365,1.44,.318],[1.34,.306,1.31,.322,1.300,.360],[1.270,.480,1.210,.590,1.165,.690]]);a.fill(W,...p);a.line(SILVER,.012,...p);
  a.fill(R,[S58(1.440),.560],[S58(1.485),.590],[S58(1.530),.560],[S58(1.485),.525]);a.fill(K,[S58(1.535),.560],[S58(1.580),.590],[S58(1.625),.560],[S58(1.580),.525]);});extra?.(a);};
const checks=a=>a.top(()=>{for(const [u,v] of [[.10,1.44],[2.98,4.36]]){const n=Math.round((v-u)/.046);for(let j=0;j<n;j++)for(let k=0;k<3;k++){const d=u+j*.046,x=-.069+k*.046;a.fill((j+k)%2?K:W,[S58(d),x],[S58(d+.047),x],[S58(d+.047),x+.047],[S58(d),x+.047]);}}});

// ---- 1982 ----
const cross=(c,name)=>a=>{a.both(()=>{bar(a,S82,K,1.20,3.32,.12,.290);a.word('cross fire injection',S82(1.570),.660,.042,c,{squash:.94});});a.top(()=>{a.disc(K,S82(.215),0,.040);a.fill(R,[S82(.200),-.034],[S82(.230),-.034],[S82(.230),-.004],[S82(.200),-.004]);});if(name)a.tail?.(()=>a.word('corvette',0,.700,.070,c,{squash:1}));};

const t18={front:'235/50 R18',rear:'255/50 R18',rimF:18,rimR:18},t15=(f,r)=>({front:f+' R15',rear:r+' R15',rimF:15,rimR:15});
const nose=(angle,R=7.6)=>({name:['开机盖','关机盖'],view:2,angle,shot:{a:-1.05,R,h:3.1,y:.72,z:-.9}});
const coupe=key=>({key,dims:{length:4.50,width:1.80,height:1.252,wheelbase:2.500,trackF:1.46,trackR:1.48},tyres:t18,open:nose(-.95)});
const racer=key=>({key,dims:{length:4.47,width:1.86,height:1.252,wheelbase:2.500,trackF:1.48,trackR:1.50},tyres:t15('185/55','315/55')});
const open58=key=>({key,dims:{length:4.40,width:1.80,height:1.215,wheelbase:2.591,trackF:1.46,trackR:1.46},tyres:t15('205/65','225/65')});
const glass=key=>({key,dims:{length:4.700,width:1.753,height:1.219,wheelbase:2.489,trackF:1.491,trackR:1.509},tyres:t15('255/60','255/60'),open:nose(-.95)});
export const CARS=[...['100-20440-c67','100-53543-stock','100-20284-black','100-20284-white','hundred-j2818'].map(coupe),...['hundred-54526','100-53543-prostreet'].map(racer),
 ...['100-56593-magenta','100-56593-yellow','100-85628','100-b2265-black','100-b2265-red'].map(open58),...['100-corvette-c3-23401-yellow','100-19028-c82','100-54547'].map(glass)];
export const ART={
 '100-20440-c67':[sting(W)],'100-53543-stock':[blackLid],'100-20284-black':[sting('#c4242c')],'100-20284-white':[sting(K)],'hundred-j2818':[sting(K)],
 'hundred-54526':[coast],'100-53543-prostreet':[knocks],
 '100-56593-magenta':[cove()],'100-56593-yellow':[cove()],'100-85628':[cove(checks)],'100-b2265-black':[cove()],'100-b2265-red':[cove()],
 '100-corvette-c3-23401-yellow':[cross('#77787a')],'100-19028-c82':[cross('#d9b9b5')],'100-54547':[cross(W,true)],
};
