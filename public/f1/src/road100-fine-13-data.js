// The cars of the thirties of the 100% series drawn from their own curves (road100-fine-13.js): their dimensions and tyres, and their
// flames, bands, numbers and letters laid out on those bodies. From photographs of the castings; every flame and letter is drawn here,
// and the makers' and shops' emblems are left out or stand as plain words.
import {at,along,flames} from './road100-ink-data.js?v=1';

const S34=at(.400,2.845);
const SD=at(.420,2.690),SP=at(.760,2.790),SV=at(.680,2.286),SX=at(.900,2.896),S37=at(.720,2.800),SC=at(.600,2.857),SW=at(.500,2.540),K='#121315',W='#f2f1ec',R='#d3222a',Y='#f3d512';
const poly=(a,S,c,...p)=>a.fill(c,...along(S,p)),rule=(a,S,c,w,...p)=>a.line(c,w,...along(S,p));

// ---- 1934: purple flames edged in yellow behind the louvres; a cream deck over a purple line ----
const licks=a=>a.both(()=>{const F={from:.52,lo:.620,hi:.900,root:[1.34,1.46,1.40],paint:[[0,'#5a2378'],[1,'#7a3392']],edge:'#f0b62c',w:.014,rows:[[.640,.034,2.30,.610],[.735,.040,2.92,.720],[.830,.038,2.46,.840],[.925,.036,3.02,.930]]};flames(a,S34,F);});
const cream=(top,line)=>a=>{const belt=[[.30,.880],[.60,.945],[1.10,1.020],[1.50,1.070],[2.00,1.086],[2.50,1.080],[2.85,1.030],[3.10,.950],[3.40,.820],[3.70,.660],[3.95,.500]].map(([d,y])=>[d,y-.035]);
 a.both(()=>{poly(a,S34,top,...belt,[3.98,1.40],[.20,1.40]);rule(a,S34,line,.030,...belt);});a.top(()=>a.fill(top,[S34(.10),.60],[S34(4.10),.60],[S34(4.10),-.60],[S34(.10),-.60]));};
// ---- 1937: a silver line along the waist of the Smoothster; orange over black with a band of flame between, on the Chevrolet ----
const pin=c=>a=>a.both(()=>rule(a,S37,c,.013,[1.70,.952],[2.60,.966],[3.00,.930],[3.40,.838],[3.80,.690],[4.02,.560]));
const beltC=[[.10,.905],[.50,.940],[1.40,1.014],[2.00,1.050],[2.70,1.034],[3.10,.975],[3.50,.862],[3.90,.672],[4.20,.440]];
const amber=a=>{const O='#f07f1c';a.top(()=>a.fill(O,[SC(.0),.62],[SC(4.3),.62],[SC(4.3),-.62],[SC(.0),-.62]));
 a.both(()=>{poly(a,SC,O,...beltC,[4.24,1.70],[.05,1.70]);
  // (the band: yellow above, black tongues that cut into it from the tail)
  const band=beltC.map(([d,y])=>[d,y]),low=[[3.60,.800],[3.10,.905],[2.70,.930],[2.00,.945],[1.55,.930],[1.30,.955],[.90,.950],[.40,.922]];
  poly(a,SC,'#c9d62a',...band.filter(([d])=>d<3.7),...low);
  poly(a,SC,O,[1.40,.985],[2.00,.985],[2.60,.965],[2.40,.935],[1.90,.930],[1.50,.930]);
  for(const [a0,a1,y,h] of [[1.56,2.02,1.000,.018],[1.62,2.20,.955,.017],[2.10,2.58,1.012,.017],[2.30,2.76,.965,.018],[2.66,3.06,.990,.018],[2.92,3.36,.930,.018]])a.fill(K,...along(SC,[[a0,y-h*.2],[a0+.05,y+h],[a0+.13,y+h*.8],[mix(a0,a1,.6),y+h*.1],[a1,y+h*.6],[mix(a0,a1,.55),y-h*.7],[a0+.12,y-h],[a0+.03,y-h*.9]]));
  rule(a,SC,'#7a1526',.012,...band);});};
const mix=(a,b,t)=>a+(b-a)*t;
// ---- 1933 ----
const beltW=[[.17,.955],[.60,1.018],[1.28,1.088],[1.80,1.112],[2.50,1.098],[2.80,1.036],[3.10,.896],[3.40,.676],[3.62,.480]];
const bee=a=>{a.top(()=>a.fill(K,[SW(.0),.56],[SW(3.7),.56],[SW(3.7),-.56],[SW(.0),-.56]));a.both(()=>{poly(a,SW,K,...beltW,[3.66,1.80],[.05,1.80]);rule(a,SW,R,.020,...beltW);
 for(const [t,d,y] of [['KILLER',1.70,.990],['BEE',1.80,.590]]){a.word(t,SW(d)+.012,y-.012,.120,K,{squash:1.25});a.word(t,SW(d),y,.120,R,{squash:1.25});}
 a.word('201',SW(2.27),.800,.085,K,{squash:.95});a.word('BG/S',SW(2.25),.690,.058,K,{squash:.90});
 // (streaks of speed between the two words: the casting's own mascot is not copied)
 for(const [x0,x1,y] of [[1.48,2.06,.850],[1.42,2.12,.800],[1.52,2.02,.750],[1.46,2.08,.700]])rule(a,SW,K,.012,[x0,y],[x1,y+.012]);});};
const pittman=a=>{const G='#b98a2a';a.top(()=>a.fill(K,...[[1.62,.34],[1.66,.38],[2.24,.38],[2.28,.34]].map(([d,x])=>[SW(d),x]),...[[2.28,-.34],[2.24,-.38],[1.66,-.38],[1.62,-.34]].map(([d,x])=>[SW(d),x])));
 a.both(()=>{poly(a,SW,G,[.60,1.045],[1.28,1.125],[1.36,1.180],[1.44,1.440],[1.56,1.500],[2.20,1.510],[2.42,1.430],[2.54,1.230],[2.70,1.140],[2.95,1.010],[2.70,1.055],[2.50,1.080],[1.80,1.094],[1.28,1.070],[.60,1.000]);
  a.fill(K,...along(SW,[[1.46,1.020],[1.78,1.000],[2.10,1.020],[2.08,.860],[1.78,.885],[1.48,.860]]));a.word('K.S.PITTMAN',SW(1.78),.948,.098,Y,{squash:.74});
  a.word('S & S',SW(1.78),.750,.082,K,{squash:1.1});a.word('RACING TEAM',SW(1.78),.672,.046,K,{squash:.9});a.word('FALLS CHURCH, VIRGINIA',SW(1.78),.600,.034,K,{squash:.8});});};
const d34={length:4.24,width:1.80,height:1.48,wheelbase:2.845,trackF:1.44,trackR:1.46};
const d37={length:4.26,width:1.90,height:1.375,wheelbase:2.800,trackF:1.56,trackR:1.58},d33={length:3.62,width:1.79,height:1.80,wheelbase:2.540,trackF:1.30,trackR:1.44};
// (their bonnets are narrow: the artwork of the flanks reaches further in than on other cars)
const atlas={side:.20},tall={side:.20,half:3.3,y:.93};
const dD={length:3.63,width:1.76,height:1.395,wheelbase:2.690,trackF:1.40,trackR:1.42},dP={length:3.86,width:1.76,height:1.470,wheelbase:2.790,trackF:1.52,trackR:1.50},dV={length:3.52,width:1.50,height:1.658,wheelbase:2.286,trackF:1.24,trackR:1.24},dX={length:4.80,width:1.92,height:1.425,wheelbase:2.896,trackF:1.56,trackR:1.56};
export const CARS=[
 {key:'100-57345',atlas,dims:dD},{key:'100-53825-0032',atlas,dims:dD},{key:'100-b2255-magenta',atlas,dims:dP},{key:'100-b2255-white',atlas,dims:dP},{key:'100-56570',atlas:tall,dims:dV},{key:'100-85625',atlas:tall,dims:dV},
 {key:'100-ford-23399-lime',atlas,dims:dX},{key:'100-19033-f47',atlas,dims:dX},{key:'hundred-j2815',atlas,dims:d34},
 {key:'100-smoothster-15329',atlas,dims:d37},{key:'100-54530',atlas,dims:d37},{key:'100-29718-smoothster',atlas,dims:d37},{key:'100-54551',atlas,dims:{length:4.25,width:1.83,height:1.62,wheelbase:2.857,trackF:1.44,trackR:1.46}},{key:'hundred-54514',atlas,dims:d33},{key:'100-29719-willys',atlas,dims:d33},{key:'100-29784-coonrod',atlas,dims:d33},
 {key:'100-19033-f34',atlas,dims:d34},{key:'100-26787',atlas,dims:d34},{key:'100-56569-orange',atlas,dims:d34},{key:'100-56569-blue',atlas,dims:d34},
];
// ---- the smooth roadster: thin licks on the doors ----
const thin=(c1,c2)=>a=>a.both(()=>{for(const [d0,d1,y,h,c] of [[1.36,2.30,.800,.030,c1],[1.62,2.74,.725,.026,c1],[1.48,2.44,.650,.022,c1],[1.80,2.20,.780,.018,c2],[2.10,2.62,.700,.015,c2]]){const q=[[d0,y],[d0+.10,y+h],[mix(d0,d1,.35),y+h*.4],[mix(d0,d1,.62),y+h*1.5],[d1,y+h*.9],[mix(d0,d1,.66),y+h*.6],[mix(d0,d1,.38),y-h*.8],[d0+.12,y-h*.5]];a.fill(c,...along(SD,q));}});
// ---- the phaeton: yellow to red between two violet lines, and round the engine ----
const sunset=(line,rim)=>a=>a.both(()=>{const g=a.c.createLinearGradient(a.X(SP(.30)),0,a.X(SP(3.86)),0);for(const [t,c] of [[0,'#e6d21e'],[.40,'#e8b81f'],[.66,'#e87a28'],[1,'#d8322a']])g.addColorStop(t,c);
 const up=[[.42,.800],[.80,.880],[1.60,.955],[3.40,.972],[3.84,.945]],lo=[[3.84,.700],[3.56,.700],[3.26,.625],[3.10,.500],[2.90,.440],[1.60,.440],[1.24,.560],[.70,.540],[.50,.500],[.40,.560]];
 poly(a,SP,g,...up,...lo);rule(a,SP,line,.020,...up);rule(a,SP,rim,.007,...up.map(([d,y])=>[d,y+.016]));rule(a,SP,line,.016,[.50,.505],[1.24,.560],[1.70,.560],[3.10,.575]);});
// ---- the van: white under the waist with a band of flame; or a chequered band, a red panel, plain words ----
const flamed=a=>{a.tail(()=>a.fill('#ece9e0',[-.8,.20],[.8,.20],[.8,1.045],[-.8,1.045]));a.both(()=>{const wY='#ece9e0',up=[[.02,.985],[.50,.990],[1.10,1.020],[1.50,1.045],[3.50,1.045]];poly(a,SV,wY,...up,[3.54,.20],[.0,.20]);
 const g=a.c.createLinearGradient(a.X(SV(.6)),0,a.X(SV(3.4)),0);for(const [t,c] of [[0,'#c4252b'],[.36,'#d8402a'],[.62,'#ea8f34'],[1,'#efd23a']])g.addColorStop(t,c);
 poly(a,SV,g,...up.map(([d,y])=>[d,y]),[3.50,1.000],[3.10,.985],[2.70,.940],[2.35,.900],[2.05,.920],[1.80,.880],[1.55,.885],[1.35,.935],[1.10,.960],[.60,.960]);rule(a,SV,'#7c1f2c',.010,...up);
 for(const [d0,d1,y,c] of [[1.50,1.84,.940,'#8fc3e6'],[1.72,2.24,.985,'#8fc3e6'],[2.18,2.66,.950,'#8fc3e6'],[2.52,3.02,1.000,wY],[2.88,3.36,1.012,wY]])a.fill(c,...along(SV,[[d0,y],[d0+.05,y+.018],[mix(d0,d1,.5),y+.010],[d1,y+.014],[mix(d0,d1,.55),y-.008],[d0+.06,y-.016]]));
 a.word('SINCE 1968',SV(2.66),1.120,.075,'#cfd3da',{squash:1.5});
 flames(a,SV,{from:2.06,lo:1.235,hi:1.470,root:[2.36,2.44],paint:[[0,'#d3222a'],[1,'#d3222a']],edge:'#f2f1ec',w:.016,rows:[[1.290,.045,2.96,1.300],[1.400,.050,3.26,1.440]]});});};
const sweet=a=>a.both(()=>{const s=.036,X=SV;for(let i=0;1.02+i*s<3.42;i++)for(let j=0;j<2;j++){const d=1.02+i*s,y=1.030+j*s-.075*Math.max(0,(1.5-d))*.5;a.fill((i+j)%2?K:W,...along(X,[[d,y],[d+s,y],[d+s,y+s],[d,y+s]]));}
 poly(a,X,'#d3262b',[2.30,1.180],[2.34,1.160],[2.98,1.160],[3.02,1.180],[3.02,1.480],[2.98,1.500],[2.34,1.500],[2.30,1.480]);a.word('ROD &',X(2.66),1.405,.130,W,{squash:1.1});a.word('CUSTOM',X(2.66),1.255,.120,W,{squash:.95});
 a.word('2',X(2.16),.610,.105,W,{squash:1});a.word('A/G',X(2.16),.505,.070,W,{squash:.9});});
// ---- 1947: a long wedge of white and yellow along the waist; a silver one on the violet car ----
const wedge=(c0,c1,c2)=>a=>a.both(()=>{poly(a,SX,c0,[1.10,.905],[2.00,.960],[3.90,.950],[3.30,.880],[3.16,.800],[2.96,.885],[2.00,.930]);poly(a,SX,c1,[1.90,.940],[3.72,.930],[3.46,.850],[3.30,.880],[2.60,.915]);rule(a,SX,c2,.007,[1.10,.905],[2.00,.944],[2.60,.915],[3.30,.880],[3.46,.850],[3.72,.930]);});
// ---- the other gasser of 1933: gold, a white panel on the roof, the owner's name in shaded letters on the door, small black words behind it ----
const portland=a=>{const G='#d9a021',D='#1d1a12',word=(t,d,y,h,q)=>{for(const [u,v] of [[-.010,-.010],[-.006,.006],[.006,-.008],[.008,.006]])a.word(t,SW(d)+u,y+v,h,D,{squash:q});a.word(t,SW(d),y,h,'#8d7c4a',{squash:q});};void G;
 a.both(()=>{word('JACK',1.680,.985,.110,.90);word('COONROD',1.690,.865,.118,.86);a.word('PORTLAND',SW(1.700),.745,.040,D);a.word('ORE.',SW(1.710),.695,.036,D);
  a.word('B&M',SW(2.255),1.030,.105,D,{squash:.95});a.word('automotive',SW(2.560),1.030,.052,D,{slant:1,squash:.84});a.word('CROWER CAMS',SW(2.400),.905,.062,D,{slant:1,squash:.90});a.word('RACE CARS BY',SW(2.400),.820,.036,D);a.word('CHUCK FINDERS',SW(2.390),.730,.052,D,{squash:.92});
  a.word('RACING ENGINES',SW(.810),1.050,.044,D,{squash:.88,slant:1});
  const c=(...p)=>a.line(D,.008,...along(SW,p));c([1.44,.720],[1.44,.660,1.50,.630,1.52,.610],[1.60,.660,1.70,.610,1.84,.610]);c([1.52,.610],[1.60,.560,1.72,.590,1.80,.560]);});
 a.top(()=>a.fill(W,[SW(1.60),-.370],[SW(1.62),-.390],[SW(2.23),-.390],[SW(2.25),-.370],[SW(2.25),.370],[SW(2.23),.390],[SW(1.62),.390],[SW(1.60),.370]));};
export const ART={
 '100-29784-coonrod':[portland],
 '100-57345':[thin('#a3161c','#ef8a2c')],'100-53825-0032':[thin('#26282c','#3a3d42')],'100-b2255-magenta':[sunset('#5b2a8c','#c6b8e0')],'100-b2255-white':[sunset('#3c3f96','#b9c2e6')],
 '100-56570':[flamed],'100-85625':[sweet],'100-ford-23399-lime':[wedge('#f0f2ea','#d6cf2a','#1f6a4a')],'100-19033-f47':[wedge('#b9b4cf','#8f86b8','#4d3a7c')],
 'hundred-j2815':[a=>a.both(()=>{const I='#dcc9a2';poly(a,S34,I,[.42,.800],[1.10,.975],[2.00,1.040],[2.90,.985],[3.40,.780],[3.10,.700],[2.70,.560],[2.20,.480],[1.60,.500],[1.10,.600],[.70,.700]);rule(a,S34,'#216b7c',.018,[.42,.812],[1.10,.988],[2.00,1.054],[2.90,.998],[3.40,.794]);})],
 '100-19033-f34':[licks],'100-26787':[a=>a.both(()=>rule(a,S34,'#a3141c',.006,[.40,.850],[1.10,.985],[2.00,1.050],[2.85,.995],[3.40,.785]))],
 '100-56569-orange':[cream('#f1ede0','#a8328f')],'100-56569-blue':[cream('#f1ede0','#a8328f')],
 '100-smoothster-15329':[pin('#c9cdd0')],'100-54530':[pin('#c9cdd0')],'100-29718-smoothster':[pin('#c9b9a6')],
 '100-54551':[amber],'hundred-54514':[bee],'100-29719-willys':[pittman],
};
void W;
// Metal flake under clear enamel, brighter than the coats of the first version.
export const COATS={'100-85625':{paint:'#8fce35',coat:[.5,.1,.13,.35]},'100-56569-orange':{paint:'#dc4a22',coat:[.5,.1,.13,.35]},'100-56569-blue':{paint:'#1a4fc1',coat:[.5,.1,.13,.35]},'100-54530':{paint:'#34b859',coat:[.5,.1,.13,.35]}};
