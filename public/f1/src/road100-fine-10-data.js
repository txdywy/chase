// The 1940s and early fifties of the 100% series redrawn on the garage's hand-drawn bodies (road100-fine-10.js): their dimensions and
// tyres, and their flames, panels and letters laid out on those bodies. From photographs of the castings; every flame and letter is
// drawn here, and the makers' emblems are left out.
import {at,along,flames,lid} from './road100-ink-data.js?v=1';

const SB=at(.900,3.086),S4=at(.520,2.845),SV=at(.367,2.692),K='#141518',SILVER='#b4b8bb';
const poly=(a,S,c,...p)=>a.fill(c,...along(S,p));

// ---- the Buick ----
// The flank under the sweep.
const SWEEP=[[.42,.770],[.80,.758],[1.40,.732],[2.00,.698],[2.50,.655],[2.85,.600],[3.10,.535],[3.30,.450],[3.44,.355],[3.53,.270],[3.57,.200]];
const panel=a=>a.both(()=>poly(a,SB,SILVER,...SWEEP,[3.57,.05],[.30,.05],[.30,.770]));
const firewood=a=>{const paint=[[0,'#f2e02c'],[.22,'#f2d42c'],[.42,'#ee8a2a'],[.60,'#dd3f2c'],[1,'#c92f2c']],edge='#6fb4e6';
 a.both(()=>{
  poly(a,SB,'#f2e02c',[.36,.772],...SWEEP.slice(1,3),[1.52,.722],[1.52,.17],[1.20,.17],[1.20,.62],[.90,.705],[.58,.735]);
  flames(a,SB,{from:1.44,lo:.180,hi:.728,root:[1.66,1.78,1.72,1.66],paint,edge,w:.012,rows:[[.255,.036,2.70,.235],[.365,.038,3.10,.345],[.480,.038,2.86,.500],[.600,.040,2.56,.615]]});
  poly(a,SB,'#f2e02c',[3.02,.640],[3.20,.560],[3.36,.440],[3.46,.350],[3.60,.400],[3.70,.480],[3.70,.700],[3.40,.700]);
  flames(a,SB,{from:3.56,lo:.440,hi:.735,root:[3.80,3.92,3.84],paint,edge,w:.012,rows:[[.500,.034,4.50,.500],[.585,.036,5.10,.600],[.675,.036,4.86,.735]]});
  a.line(edge,.012,...along(SB,[[3.02,.650],[3.30,.725],[3.62,.750]]));
  a.word('"FIREWOOD"',SB(4.12),.860,.105,'#d8402f',{slant:1,squash:.90});});};
const drivein=a=>{a.both(()=>{a.word('ELWOODY',SB(4.16),.840,.090,'#643b73',{slant:1,squash:.92});});};

// ---- the Ford of 1940 ----
const violet=a=>{const paint='#6a2a86',edge='#3a164e';
 a.both(()=>flames(a,S4,{from:-.1,lo:.18,hi:1.3,root:[1.18,1.34,1.24,1.12],paint,edge,w:.010,rows:[[.450,.055,2.34,.420],[.600,.058,2.90,.600],[.750,.055,2.62,.790],[.900,.040,2.20,.930]]}));
 lid(a,S4,{from:-.1,lo:0,hi:.9,root:[.86,.98,.88],paint,edge,w:.010,rows:[[.050,.036,1.33,.055],[.170,.040,1.34,.200],[.300,.036,1.32,.350]]});};
const rock=a=>{const paint=[[0,'#f2d02c'],[.42,'#f2c82a'],[.60,'#ec7a26'],[1,'#d8482a']],edge='#d8482a';
 a.both(()=>flames(a,S4,{from:-.1,lo:.18,hi:1.3,root:[1.06,1.20,1.12,1.02],paint,edge,w:.011,rows:[[.440,.052,2.10,.410],[.590,.056,2.62,.590],[.740,.054,2.36,.780],[.890,.040,1.98,.930]]}));
 lid(a,S4,{from:-.1,lo:0,hi:.9,root:[.62,.74,.66],paint,edge,w:.011,rows:[[.050,.036,1.24,.055],[.170,.040,1.30,.200],[.300,.036,1.22,.340]]});};
// (scallops: long points that run straight back from the nose)
const scallops=a=>{const R='#d02a22',L='#1c1d1f';
 a.both(()=>{const p=[[-.1,1.3],[1.05,1.3],[1.32,1.020],[1.52,.985],[3.05,.940],[1.62,.880],[1.28,.835],[1.62,.790],[2.62,.745],[1.62,.690],[1.24,.640],[1.62,.585],[2.78,.520],[1.62,.460],[1.30,.400],[1.30,.10],[-.1,.10]];poly(a,S4,R,...p);a.line(L,.006,...along(S4,p.slice(2,-2)));});
 a.top(()=>{const q=[[-.1,.95],[.98,.95],[.70,.34],[.80,.27],[1.33,.21],[.80,.145],[.64,.09],[.74,.045],[1.34,0]];a.fill(R,...q.map(([d,x])=>[S4(d),x]),...q.slice().reverse().map(([d,x])=>[S4(d),-x]));});};

// ---- Midnight Otto ----
const midnight=a=>{const Y='#ecd92e',edge='#4fb6e0',paint=[[0,Y],[.16,'#f0c02c'],[.30,'#ea7a2a'],[.46,'#d8382e'],[1,'#d2322e']];
 // two bars along the bonnet, each of which breaks into two tongues
 a.both(()=>{for(const [y,r] of [[.795,[[.745,.036,2.46,.690],[.825,.030,2.96,.835]]],[.935,[[.905,.030,3.26,.930],[.985,.034,2.70,1.060]]]]){poly(a,SV,Y,[.14,y-.032],[1.00,y-.032],[1.00,y+.032],[.14,y+.032]);
  flames(a,SV,{from:.96,lo:y-.032,hi:y+.032,root:[1.14,1.30,1.20],paint,edge,w:.009,rows:r});}});};

const t=(f,r,i=15,j=i)=>({front:`${f} R${i}`,rear:`${r} R${j}`,rimF:i,rimR:j});
const bk=(k,h=1.52)=>({key:k,dims:{length:5.45,width:2.00,height:h+.03,wheelbase:3.086,trackF:1.58,trackR:1.56},tyres:t('205/70','205/70')});
const f4=(k,open)=>({key:k,atlas:{side:.30},dims:{length:4.58,width:1.83,height:open?1.49:1.556,wheelbase:2.845,trackF:1.49,trackR:1.49},tyres:t('215/65','235/70')});
export const CARS=[
 ...['hundred-54509','100-elwoody-18076','100-20280-pink','100-20280-red','100-56574-black','100-56574-purple','100-21906-firewood','100-27009-buick'].map(k=>bk(k)),
 ...['100-b2252-aqua','100-b2252-orange'].map(k=>({...f4(k),dims:{length:4.34,width:1.82,height:1.56,wheelbase:2.845,trackF:1.49,trackR:1.49}})),
 ...['100-56571-magenta','100-56571-yellow','100-26799-ford-orange','100-26799-ford-blue','100-22330-ford40','100-29786-ford40-yellow'].map(k=>f4(k)),f4('hundred-54522',true),
 ...['100-b2254-green','100-b2254-red'].map(k=>({key:k,dims:{length:4.88,width:1.97,height:1.60,wheelbase:3.02,trackF:1.55,trackR:1.50},tyres:t('195/60','215/65')})),
 ...['100-b2253-blue','100-b2253-red'].map(k=>({key:k,atlas:{y:.84,side:.27},dims:{length:3.99,width:1.81,height:1.768,wheelbase:2.692,trackF:1.50,trackR:1.52},tyres:t('195/65','245/65')})),
];
const none=()=>{};
export const ART={
 'hundred-54509':[panel],'100-elwoody-18076':[none],'100-20280-pink':[none],'100-20280-red':[none],'100-56574-black':[panel],'100-56574-purple':[panel],'100-21906-firewood':[firewood],'100-27009-buick':[drivein],
 '100-b2252-aqua':[none],'100-b2252-orange':[none],'100-56571-magenta':[none],'100-56571-yellow':[none],'100-26799-ford-orange':[violet],'100-26799-ford-blue':[none],'100-22330-ford40':[none],'100-29786-ford40-yellow':[rock],'hundred-54522':[scallops],
 '100-b2254-green':[none],'100-b2254-red':[none],'100-b2253-blue':[midnight],'100-b2253-red':[midnight],
};
void K;
