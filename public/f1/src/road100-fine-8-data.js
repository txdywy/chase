// The Volkswagens of the 100% series, redrawn on the garage's hand-drawn bodies (road100-fine-8.js): their dimensions and tyres, and their
// two-tone paint, checks, flames and signs laid out on those bodies. From photographs of the castings; every flame and letter is drawn
// here, and the maker's sign and those of the sponsors are left out.
import {at,along,flames,lid} from './road100-ink-data.js?v=1';

const SB=at(.920,2.4),SP=at(.880,2.4),SV=at(.567,2.4),SD=at(.518,2.4),SG=at(.700,2.4);
const W='#f3f3ee',K='#17181b',Y='#f3d02a',R='#d6352a',O='#ee7a22',PINK='#ef2b95',SILVER='#c9cdd0';
const mix=(a,b,t)=>a+(b-a)*t,poly=(a,S,c,...p)=>a.fill(c,...along(S,p));

// ---- buses ----
const belt=c=>a=>a.both(()=>poly(a,SB,c,[-.05,.985],[4.20,.985],[4.20,1.075],[-.05,1.075]));
const tour=a=>{belt('#a8dcc6')(a);a.both(()=>{const z=SB(2.12),y=.600,C='#33b6cf';
  const ribbon=(s,t)=>{const p=(d,h)=>[z+s*d,h],n=[p(.20,.560),p(1.12,.660),p(1.06,.745),p(1.16,.840),p(.20,.720)];a.fill(K,...n.map(([q,h],i)=>[q+s*(i===0||i===4?0:.016),h+(i>2?.016:-.016)]));a.fill('#e0357d',...n);a.fill('#f0b428',p(.20,.584),p(1.085,.684),p(1.055,.745),p(1.115,.815),p(.20,.698));a.word(t,z+s*.66,.700,.070,K,{squash:.74});};
  ribbon(-1,'CALIFORNIA');ribbon(1,'DREAMING');
  a.disc('#f2e04a',z-.02,.835,.105);for(const [o,h] of [[-.10,.885],[.02,.905],[.12,.870]]){a.line(K,.012,[z+o,.780],[z+o+.012,h]);for(const q of [-.055,-.030,.030,.055])a.line(K,.013,[z+o+.012,h],[z+o+.012+q,h+.018-Math.abs(q)*.7]);}
  const oval=(c,k,h)=>a.fill(c,...Array.from({length:32},(_,i)=>[z+k*Math.cos(i*Math.PI/16),y+.050+h*Math.sin(i*Math.PI/16)]));oval(K,.345,.190);oval(C,.322,.172);
  a.fill('#cfe04a',...Array.from({length:17},(_,i)=>[z+.322*Math.cos(Math.PI+i*Math.PI/16),y+.030+.150*Math.sin(Math.PI+i*Math.PI/16)]));
  a.word('TOUR',z,y+.095,.135,W,{squash:.94});a.word('BUS',z,y-.045,.090,'#1f93b4',{squash:1});for(const s of [-1,1])for(let j=0;j<3;j++)a.line(K,.009,[z+s*(.155+j*.012),y-.015-j*.026],[z+s*(.265-j*.030),y-.015-j*.026]);
  a.word('SURFING, SHOPPING & CRUISING',z+.05,.385,.056,K,{squash:.82});});};
// (thin tongues in one colour with an edge in another, from the front wheel back)
const licks=(c,e)=>a=>a.both(()=>{for(const [d,y,tip,h] of [[.74,.900,2.70,.915],[1.02,.800,3.15,.820],[1.22,.705,2.60,.720],[1.36,.610,3.35,.625],[1.42,.510,2.50,.515],[1.44,.410,2.95,.405]]){
   const p=[[SB(d-.16),y-.020],[SB(d),y-.010,SB(d+.10),y+.020],[SB(mix(d,tip,.35)),y+.034,SB(mix(d,tip,.62)),h+.010],[SB(tip),h],[SB(mix(d,tip,.62)),h-.022,SB(mix(d,tip,.30)),y-.012],[SB(d+.04),y-.042,SB(d-.06),y-.066],[SB(d-.20),y-.076]];a.fill(c,...p);a.line(e,.008,...p);}
  a.line(e,.010,...along(SB,[[.40,.955],[.86,.900],[1.28,.740],[1.44,.380],[1.46,.240]]));a.word('VOLKSWAGEN',SB(3.60),.500,.040,W,{squash:.80});});
const square=(a,z,y,h,t,c)=>a.fill(c,...[0,1,2,3].map(i=>{const q=t+i*Math.PI/2;return [z+h*Math.cos(q)*1.2,y+h*Math.sin(q)*1.2];}));
const panel=a=>{a.both(()=>{poly(a,SB,W,[2.42,.05],[4.25,.05],[4.25,1.80],[2.30,1.80]);poly(a,SB,W,[-.05,.985],[2.5,.985],[2.5,1.075],[-.05,1.075]);
   for(let k=0;k<13;k++)for(let j=0;j<11;j++){const d=1.72+j*.215+Math.sin(k*2.3+j*.8)*.060,y=.150+k*.122+Math.sin(j*1.3+k*.9)*.040;if(y>.97&&y<1.09||d>3.95||(d<2.05&&(k+j)%3)||(d>3.45&&(k+j)%3===1))continue;
    square(a,SB(d),y,.046-.014*Math.max(0,(d-2.4)/1.6),Math.sin(j*3+k*1.8)*.5,(j+k*2)%3===0?O:d<2.36?(k%2?W:'#f79ac9'):PINK);}});
 a.tail?.(()=>a.fill(W,[-1,.05],[1,.05],[1,1.80],[-1,1.80]));};
const drag=(c,s)=>a=>a.both(()=>{
  // white above the belt but for a patch of the body's colour behind the cab
  poly(a,SB,W,[-.05,.985],[4.25,.985],[4.25,1.085],[-.05,1.085]);poly(a,SB,W,[1.20,1.070],[4.25,1.070],[4.25,1.80],[1.20,1.80]);poly(a,SB,c,[1.310,1.105],[3.02,1.105],[2.40,1.545],[1.310,1.545]);
  for(const [d,y,l] of [[1.66,1.460,1.95],[1.86,1.385,2.02],[2.08,1.310,1.70],[1.92,1.235,1.20]]){const p=along(SB,[[d,y-.020],[d-.030,y,d,y+.016],[d+l*.5,y+.026],[d+l,y+.040],[d+l*.5,y-.004]]);a.fill('#cfc3c8',...p);a.line(s,.009,...p,p[0]);}});

// ---- pick-up: black above, silver below, ragged red pins between ----
const pins=a=>{a.both(()=>{poly(a,SP,K,[-.05,.800],[4.05,.800],[4.05,2.00],[-.05,2.00]);
   const p=[[-.05,.700]];for(let j=0;j<9;j++){const d=.60+j*.34;p.push([d,.735+(j%2)*.020],[d+.50,.775],[d+.12,.800]);}p.push([4.05,.810],[4.05,.840],[-.05,.840]);poly(a,SP,K,...p);
   for(const [d,y,l] of [[.95,.905,1.90],[1.15,.840,2.30],[1.02,.775,1.55],[1.30,.715,1.90],[1.55,.660,1.20]]){const q=along(SP,[[d,y-.012],[d-.03,y,d,y+.012],[d+l*.45,y+.020],[d+l,y+.026],[d+l*.45,y-.006]]);a.fill('#c8323a',...q);a.line('#e9b9b4',.006,...q,q[0]);}});
 a.top(()=>a.fill(K,[SP(-.1),-1],[SP(4.1),-1],[SP(4.1),1],[SP(-.1),1]));};

// ---- Beetles ----
// a sheet of squares inside an outline
const checks=(a,S,n,box,size,c1,c2)=>{const [d0,d1,y0,y1]=box;a.fill(c1,...n);a.c.save();a.c.beginPath();n.forEach((p,i)=>a.c[i?'lineTo':'moveTo'](a.X(p[0]),a.Y(p[1])));a.c.closePath();a.c.clip();for(let i=0;d0+i*size<d1;i++)for(let j=0;y0+j*size<y1;j++)if((i+j)%2===0){const d=d0+i*size,y=y0+j*size;a.fill(c2,...along(S,[[d,y],[d+size,y],[d+size,y+size],[d,y+size]]));}a.c.restore();};
const racer=h=>a=>{const paint=[[0,Y],[.30,Y],[.42,O],[.62,R],[1,R]];
 a.both(()=>{checks(a,SV,along(SV,[[.98,.10],[2.62,.10],[2.30,.52+h],[1.02,.66+h]]),[.96,2.70,.10,.80],.082,W,K);
  poly(a,SV,Y,[-.10,.05],[1.00,.05],[1.06,.30],[.98,.70+h],[.72,.86+h],[-.10,.86+h]);
  flames(a,SV,{from:.60,lo:.08,hi:.70+h,root:[1.12,1.20,1.14],paint,edge:K,w:.010,rows:[[.190+h,.050,2.10,.200+h],[.330+h,.052,2.66,.360+h],[.480+h,.050,2.02,.540+h],[.610+h,.040,1.80,.680+h]]});});
 a.top(()=>{checks(a,SV,[[SV(.56),-.62],[SV(1.00),-.62],[SV(1.00),.62],[SV(.56),.62]],[.50,1.02,-.70,.70],.082,W,K);a.fill(Y,[SV(-.2),-1],[SV(.34),-1],[SV(.34),1],[SV(-.2),1]);});
 lid(a,SV,{from:-.05,lo:0,hi:.95,root:[.50,.56,.50],paint:[[0,Y],[.40,Y],[.52,O],[.72,R],[1,R]],edge:K,w:.010,rows:[[.060,.045,1.00,.070],[.190,.045,.90,.210],[.320,.045,1.02,.345],[.450,.045,.88,.480]]});};
const pearl=a=>{a.both(()=>{poly(a,SV,'#eeeef0',[1.115,.175],[2.40,.175],[2.42,.44],[2.50,.60],[2.66,.735],[2.10,.752],[1.02,.752],[1.05,.600],[1.10,.42]);});a.top(()=>a.sides?.(s=>a.fill('#eeeef0',[SV(.10),s*.030],[SV(1.02),s*.085],[SV(1.02),s*.330],[SV(.50),s*.200])));};
const skirt=(h,cols,e)=>a=>a.both(()=>{const y=.752+h;poly(a,SV,K,[1.115,.10],[2.42,.10],[2.42,.42+h],[2.52,.62+h],[2.72,y-.02],[2.10,y],[.98,y],[1.06,.60+h],[1.11,.42+h]);
  // a run of flames along the waist, tips down and back
  const tongue=(d,l,c)=>{const p=along(SV,[[d-.12,y+.004],[d+.02,y-.030],[d+.10,y-.094,d+l*.72,y-.100],[d+l,y-.140],[d+l*.80,y-.060,d+.28,y-.046],[d+.30,y+.004]]);a.fill(c,...p);a.line(e,.007,...p.slice(1,-1));};
  [1.08,1.36,1.64,1.92,2.18].forEach((d,j)=>tongue(d,.46,cols[j%cols.length]));poly(a,SV,cols[0],[.98,y],[2.62,y],[2.62,y+.014],[.98,y+.014]);});

// ---- the desert Beetle: a light front, a dark tail, two yellow bands between them, a number ----
const desert=(front,rear,words)=>a=>{
 const edge=[[.62,.40],[1.00,.70],[1.36,.86],[1.70,1.02],[1.98,1.30],[2.16,1.58],[2.24,1.95]],shift=o=>edge.map(([d,y])=>[d+o,y]);
 a.both(()=>{poly(a,SD,front,...edge,[-.3,1.95],[-.3,.40]);for(const o of [.055,.150])poly(a,SD,Y,...shift(o),...shift(o+.055).reverse());
  poly(a,SD,K,[.98,.52],[2.52,.52],[2.52,.645],[.98,.645]);a.word(words,SD(1.75),.585,.070,W,{slant:1,squash:.90});
  const z=SD(1.50);a.disc('#2d6fc0',z,.880,.205);a.disc(W,z,.880,.190);a.word('6',z,.880,.235,Y,{squash:1});a.line(K,.004,[z-.09,.755],[z+.09,.755]);
  poly(a,SD,Y,[2.16,1.92],[2.95,1.92],[2.95,2.40],[2.16,2.40]);});
 a.top(()=>{a.fill(front,[SD(-.3),-1],[SD(2.10),-1],[SD(2.10),1],[SD(-.3),1]);for(const o of [.06,.17])a.fill(Y,[SD(2.10+o),-1],[SD(2.155+o),-1],[SD(2.155+o),1],[SD(2.10+o),1]);a.disc('#2d6fc0',SD(.52),0,.185);a.disc(Y,SD(.52),0,.165);a.word('6',SD(.52),0,.215,'#2d6fc0',{turn:Math.PI});a.fill(Y,[SD(2.22),-.19],[SD(2.84),-.19],[SD(2.84),.19],[SD(2.22),.19]);});};

const ghiaPin=a=>a.both(()=>{const p=[[.32,.735],[.95,.700],[1.50,.655],[2.30,.650],[3.00,.700],[3.85,.735]];a.line(SILVER,.010,...along(SG,p));a.line(SILVER,.006,...along(SG,p.map(([d,y])=>[d,y-.032])));});

const tyre=(f,r,i=15)=>({front:`${f} R${i}`,rear:`${r} R${i}`,rimF:i,rimR:i});
const busDims={length:4.115,width:1.76,height:1.80,wheelbase:2.4,trackF:1.42,trackR:1.42};
const lift=(key,open)=>({key,dims:busDims,tyres:tyre('165/60','165/60'),...(open?{open}:{})});
const bug=(key,height,open)=>({key,dims:{length:4.11,width:1.54,height,wheelbase:2.4,trackF:1.29,trackR:1.25},tyres:tyre('185/55','195/55'),...(open?{open}:{})});
const engine={name:['打开后发动机盖','合上后发动机盖'],view:3,angle:-1.1,shot:{a:2.7216,R:5,h:1.85,y:.86,z:1.1,f:[.42,.76],w:3}};
const tilt={name:['掀起车身','放下车身'],view:2,angle:-.56,shot:{a:-1.9,R:12,h:3.4,y:1.45,z:.04,f:[.45,.78]}};
export const CARS=[lift('100-54544'),lift('100-b2257-green-bus'),lift('100-b2257-red-bus'),
 lift('hundred-54513',{name:['掀起上车壳','合上上车壳'],view:2,angle:1.30,shot:{a:-1.9,R:12.5,h:3.8,y:2.2,z:.55,f:[.6,.82]}}),
 ...['100-b2257-aqua-drag','100-b2257-orange-drag'].map(key=>({key,dims:{...busDims,length:4.32,height:1.80,trackF:1.40,trackR:1.36},tyres:tyre('165/60','265/60'),open:tilt})),
 {key:'hundred-m1677',dims:{length:4.25,width:1.80,height:1.665,wheelbase:2.4,trackF:1.45,trackR:1.44},tyres:tyre('195/65','215/65')},
 bug('hundred-54515',1.434,engine),bug('100-m1682',1.384,engine),bug('100-b2258-orange',1.474),bug('100-b2258-magenta',1.474),
 ...['100-b2256-silver-blue','100-b2256-white-red'].map(key=>({key,dims:{length:3.42,width:1.91,height:2.1,wheelbase:2.4,trackF:1.56,trackR:1.56},tyres:tyre('340/70','340/70')})),
 {key:'hundred-h2984',dims:{length:4.17,width:1.80,height:1.25,wheelbase:2.4,trackF:1.48,trackR:1.46},tyres:tyre('195/60','205/60'),open:{name:['开前盖','关前盖'],view:1,angle:.88,shot:{a:.66,R:6.9,h:2.9,y:.62,z:-1.1}}}];
export const ART={
 '100-54544':[tour],'100-b2257-green-bus':[licks('#e4553a',W)],'100-b2257-red-bus':[licks('#d92f2b','#9fc3e6')],'hundred-54513':[panel],
 '100-b2257-aqua-drag':[drag('#63cfcb','#7c2a40')],'100-b2257-orange-drag':[drag('#f16c26','#7c2a40')],'hundred-m1677':[pins],
 'hundred-54515':[racer(.05)],'100-m1682':[pearl],'100-b2258-orange':[skirt(.09,[Y,'#c9c23a'],'#5d7a2a')],'100-b2258-magenta':[skirt(.09,['#3d6fd0',Y],W)],
 '100-b2256-silver-blue':[desert('#d3d6d8','#1b4e9f','DESERT RACING')],'100-b2256-white-red':[desert('#f1efe8','#e43b2b','DESERT RACING')],'hundred-h2984':[ghiaPin],
};
