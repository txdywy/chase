// The last cars of the 100% series on bodies of their own (road100-fine-20.js): dimensions and the artwork laid out on them. From
// photographs of the castings; every letter, stripe and patch of rust is drawn here, and the makers' names stand as plain words.
import {at,along,flames,lid} from './road100-ink-data.js?v=1';
const atlas={side:.20},tall={side:.20,half:3.0,y:.86},SG=at(.800,3.380),SB=at(1.080,3.270),ST=at(1.020,3.100),SN=at(.960,3.050),mix=(a,b,t)=>a+(b-a)*t;
const dB={length:5.66,width:1.99,height:1.205,wheelbase:3.270,trackF:1.58,trackR:1.56};
export const CARS=[{key:'100-54507',atlas,dims:{length:5.63,width:1.96,height:1.440,wheelbase:3.380,trackF:1.63,trackR:1.62}},{key:'100-54548',atlas,dims:dB},{key:'100-53540-bizarro',atlas,dims:dB},
 {key:'100-23787',atlas:tall,dims:{length:5.20,width:2.00,height:1.815,wheelbase:3.100,trackF:1.63,trackR:1.63}},{key:'hundred-j2820',dims:{length:5.06,width:1.97,height:1.47,wheelbase:3.050,trackF:1.52,trackR:1.49}}];
const poly=(a,S,c,...p)=>a.fill(c,...along(S,p)),rule=(a,S,c,w,...p)=>a.line(c,w,...along(S,p));
// ---- the wagon: a white roof, a silver panel in lines that widens to the tail, a thin line ahead of the wheel ----
const wagon=a=>{const W='#f6f6f3',S='#c9ced2',K='#4a4f55';a.top(()=>a.fill(W,[SG(2.98),.9],[SG(4.80),.9],[SG(4.80),-.9],[SG(2.98),-.9]));
 a.both(()=>{poly(a,SG,W,[2.90,1.215],[3.04,1.200],[4.70,1.200],[4.92,1.100],[5.06,1.000],[5.10,1.50],[2.80,1.50]);
  const up=[[4.560,.560],[4.640,.700],[4.780,.780],[4.980,.800],[5.560,.780]],lo=[[5.560,.480],[5.300,.500],[5.000,.545],[4.760,.560]];poly(a,SG,S,...up,...lo);
  for(let j=0;j<13;j++){const y=.500+j*.022,d0=y<.56?mix(5.30,4.60,(y-.50)/.06):4.60+Math.max(0,(y-.70)/.08)*.16;rule(a,SG,'#8d949a',.006,[d0,y],[5.54,y]);}rule(a,SG,K,.008,...up);rule(a,SG,K,.008,...lo);
  rule(a,SG,S,.018,[2.600,.560],[3.740,.572]);rule(a,SG,K,.006,[2.600,.548],[3.740,.560]);});};
// ---- the dream car left in a barn: brown rust that creeps up from the sills and blooms on the lids ----
const dice=n=>{let s=n*9973+17;return ()=>(s=(s*16807)%2147483647)/2147483647;};
const barn=a=>{const R='#8a5f4a',D='#5f4034',L='#a98a78',spot=(x,y,r,c,q)=>a.fill(c,[x-r,y],[x-r*.4,y+r*q],[x+r*.5,y+r*.8],[x+r,y-r*.1],[x+r*.3,y-r*.9],[x-r*.6,y-r*.7]);
 a.both(()=>{const r=dice(5),e=d=>.455+.050*Math.sin(d*2.1)**2+.020*Math.sin(d*13),ds=Array.from({length:70},(_,i)=>i*.082);poly(a,SB,D,...ds.map(d=>[d,e(d)+.012]),[5.70,.20],[-.1,.20]);poly(a,SB,R,...ds.map(d=>[d,e(d)]),[5.70,.20],[-.1,.20]);
  for(let j=0;j<420;j++){const d=5.6*r(),h=r()**2.6;spot(SB(d),e(d)+h*.26,.004+.013*r()*(1-h),r()<.5?R:r()<.6?D:L,.5+r());}});
 a.top(()=>{const r=dice(9);for(const [d0,d1,w] of [[.45,1.80,.46],[3.75,5.05,.42]]){const c=(d0+d1)/2,h=(d1-d0)/2,p=Array.from({length:40},(_,i)=>{const t=i/20*Math.PI,k=1+.06*Math.sin(t*5)+.05*Math.sin(t*11);return [SB(c)+h*k*Math.sign(Math.cos(t))*Math.abs(Math.cos(t))**.7,w*k*Math.sign(Math.sin(t))*Math.abs(Math.sin(t))**.7];});a.fill(R,...p);
   for(let j=0;j<330;j++){const t=r()*2*Math.PI,k=1+(r()-.45)*.55;spot(SB(c)+h*k*Math.cos(t),w*k*Math.sin(t),.005+.018*r(),r()<.6?R:r()<.5?D:L,.5+r());}for(let j=0;j<120;j++)spot(SB(c)+h*(r()*1.7-.85),w*(r()*1.7-.85),.006+.020*r(),r()<.5?L:D,.5+r());}});};
// ---- the desert truck: black above a red line that climbs to the tail, grey and white in brush strokes below it ----
const desert=a=>{const K='#16171a',W='#f0f0ee',G='#7e8388',S='#b3b7ba',R='#c8202c',B='#1f5fb0',line=d=>d<1.6?mix(1.075,1.135,(d-.3)/1.3):d<3.4?mix(1.135,1.225,(d-1.6)/1.8):mix(1.225,1.400,(d-3.4)/1.75);
 a.both(()=>{const ds=Array.from({length:21},(_,i)=>.96+i*.2115),L=(o,b=ds)=>b.map(d=>[d,line(d)+o]);
  poly(a,ST,G,...L(0),[5.25,.60],[1.00,.60]);poly(a,ST,S,...L(-.150),[5.25,.60],[1.60,.60]);poly(a,ST,W,...L(-.235,ds.filter(d=>d>1.9)),[5.25,.60],[2.60,.60],[1.70,.700]);poly(a,ST,W,[3.10,1.200],...L(-.030,ds.filter(d=>d>3.4)),[5.25,.90],[3.10,.90]);
  for(let j=0;j<9;j++)for(const [c,o] of [[S,-.150],[W,-.235]]){const d=1.55+j*.19;poly(a,ST,c,[d,line(d)+o+.022],[d+.34,line(d)+o+.028],[d+.38,line(d)+o-.004],[d+.05,line(d)+o-.004]);}
  rule(a,ST,R,.040,...L(0));rule(a,ST,'#8a9095',.012,...L(-.030));
  a.word('TOYOTA',ST(2.340),.860,.190,R,{squash:.98});a.word('MCI WORLDCOM',ST(4.560),1.215,.110,B,{squash:.92});a.word('MCI WORLDCOM',ST(4.520),1.418,.050,W,{squash:.92});a.word('BFGoodrich',ST(1.360),1.165,.062,W,{squash:.92});a.word('BFGoodrich',ST(2.700),1.660,.056,W,{squash:.92});
  a.word('11',ST(3.560),1.420,.215,W,{squash:.92});a.word('IVAN STEWART',ST(3.500),1.585,.034,W,{squash:.9});
  a.word('SCORE',ST(3.420),1.040,.046,R);a.word('TUNDRA',ST(3.420),.955,.052,K);a.word('RACING V8',ST(3.440),.890,.040,R,{slant:1});
  for(const [j,[t,c,f]] of [['HELLA','#f0f0ee',K],['KC','#e8c81e',K],['MOMO','#f0f0ee',R],['UNOCAL','#2c62ad',W],['DURA','#e8c81e',K],['TRICK','#f0f0ee',K],['NGK','#f0f0ee',R],['PPG','#2c62ad',W]].entries()){const d=1.840+j*.188;poly(a,ST,c,[d-.082,.690],[d+.082,.690],[d+.082,.735],[d-.082,.735]);a.word(t,ST(d),.712,.030,f,{squash:.85});}});
 a.top(()=>{const q=(c,d0,d1,x0,x1)=>a.fill(c,[ST(d0),-x0],[ST(d1),-x1],[ST(d1),x1],[ST(d0),x0]),turn={turn:Math.PI/2};q(R,.44,1.700,.585,.560);q(W,.44,1.700,.550,.525);q(R,2.300,3.300,.590,.590);q(W,2.300,3.300,.560,.560);
  a.word('TOYOTA',ST(.740),0,.200,R,turn);a.word('TUNDRA RACING V8',ST(.560),0,.076,K,{...turn,squash:.9});a.word('MCI WORLDCOM',ST(1.260),0,.110,B,{...turn,squash:.92});a.word('OUR MINDS ARE ALWAYS RACING',ST(1.775),0,.050,W,{...turn,squash:.92});
  a.word('11',ST(2.800),0,.300,K,turn);a.word('TOYOTA',ST(2.520),0,.130,R,turn);a.word('BFGoodrich',ST(2.390),0,.070,K,turn);a.word('MCI WORLDCOM',ST(3.120),0,.090,B,{...turn,squash:.92});});
 a.tail(()=>a.fill(W,[-1,.60],[1,.60],[1,1.30],[-1,1.30]));};
// ---- the black Chevrolet: flames that start red at the nose and lick yellow over wings, doors and bonnet; a red roof ----
const hot=a=>{const F=[[0,'#c81f1c'],[.45,'#e0481e'],[.8,'#f08a26'],[1,'#f6c23a']],E='#f2b23a',R='#c4201f';
 a.top(()=>a.fill(R,[SN(2.02),.75],[SN(3.66),.75],[SN(3.66),-.75],[SN(2.02),-.75]));a.both(()=>{poly(a,SN,R,[1.98,1.150],[2.10,1.300],[3.60,1.270],[3.86,1.020],[3.98,1.02],[3.80,1.60],[1.80,1.60]);
  flames(a,SN,{from:-.06,lo:.330,hi:.800,root:[1.58,1.70,1.52,1.66],paint:F,edge:E,w:.010,rows:[[.385,.040,2.30,.420],[.500,.046,2.90,.560],[.620,.046,2.66,.700],[.740,.042,3.10,.810]]});
  flames(a,SN,{from:3.74,lo:.420,hi:.800,root:[4.46,4.40],paint:F,edge:E,w:.010,rows:[[.520,.044,4.86,.560],[.680,.044,4.98,.740]]});});
 lid(a,SN,{from:.10,lo:.040,hi:.640,root:[.86,.98,.90],paint:F,edge:E,w:.010,rows:[[.120,.048,1.56,.110],[.300,.050,1.80,.300],[.480,.050,1.66,.500]]});};
const plain=a=>a.both(()=>{});
export const ART={'100-54507':[wagon],'100-54548':[plain],'100-53540-bizarro':[barn],'100-23787':[desert],'hundred-j2820':[hot]};
