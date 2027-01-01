// The car-based and other pick-ups of the 100% series, redrawn on the garage's hand-drawn bodies (road100-fine-6.js): their dimensions and
// tyres, and their two-tone paint, stripes, flames and letters laid out on those bodies. From photographs of the castings; every flame
// and letter is drawn here, and the makers' and shops' emblems are left out or stand as plain words.
import {at,along,flames,lid} from './road100-ink-data.js?v=1';

const W='#f1f0ea',K='#141518',SILVER='#cfd3d6',R='#d0312b',Y='#f2cf2a';
const S59=at(.666,3.023),S70=at(.880,2.946),SA=at(.780,2.896),S56=at(.800,2.794),SP=at(.860,2.794);
const bar=(a,S,c,d0,d1,y0,y1)=>a.fill(c,[S(d0),y0],[S(d1),y0],[S(d1),y1],[S(d0),y1]);

// ---- 1959: the roof and the rails of the bed in a second colour, a spear along the flank ----
const SPEAR=[[.20,.716],[.66,.723],[1.10,.720],[2.00,.706],[2.70,.704],[3.40,.706],[4.20,.722],[4.90,.738],[4.20,.754],[3.40,.748],[2.70,.746],[2.00,.748],[1.10,.748],[.66,.738]];
const upper=c=>a=>a.top(()=>{a.fill(c,[S59(1.56),-.70],[S59(3.06),-.70],[S59(3.06),.70],[S59(1.56),.70]);a.fill(c,[S59(2.98),-1.10],[S59(5.10),-1.10],[S59(5.10),1.10],[S59(2.98),1.10]);});
// (the same colour on the outer edge of the rails, down to the bright line, and in the V over the gate)
const rails=(a,c)=>{a.both(()=>a.fill(c,...along(S59,[[3.00,.872],[4.10,.846],[5.10,.846],[5.10,1.10],[3.00,1.10]])));a.both(()=>a.fill(SILVER,...along(S59,[[1.34,.940],[3.10,.940],[3.10,1.40],[1.34,1.40]])));a.tail?.(()=>a.fill(c,[-1.05,.978],[-.62,.930],[-.50,.898],[-.35,.815],[-.15,.728],[0,.700],[.15,.728],[.35,.815],[.50,.898],[.62,.930],[1.05,.978],[1.05,1.12],[-1.05,1.12]));};
const el59=(top,spear)=>a=>{upper(top)(a);rails(a,top);if(spear)a.both(()=>a.fill(spear,...along(S59,SPEAR)));};
const moon=a=>{const c='#cf3527';a.top(()=>{a.fill(c,[S59(-.10),-1.10],[S59(5.10),-1.10],[S59(5.10),1.10],[S59(-.10),1.10]);a.fill('#a9acae',[S59(1.56),-.70],[S59(3.06),-.70],[S59(3.06),.70],[S59(1.56),.70]);});
 a.both(()=>{a.fill(c,...along(S59,[[-.10,.735],[5.10,.775],[5.10,1.10],[-.10,1.10]]));a.line(K,.010,...along(S59,[[-.10,.735],[5.10,.775]]));a.word('MOONEYES RACING TEAM',S59(2.62),.560,.100,K,{squash:.76});
  for(const o of [-.085,.085]){const z=S59(1.66+o);a.disc(K,z,.560,.108);a.disc(W,z,.560,.096);a.disc(K,z-.022,.540,.052);}});rails(a,c);};
const plume={rows:[[.330,.048,2.20,.310],[.450,.052,2.92,.450],[.570,.052,2.62,.600],[.690,.052,2.94,.735]],root:[1.40,1.56,1.50,1.36],from:.90,lo:.270,hi:.760};
const clay59=a=>{upper(a.paint||'#8f8a35')(a);
 a.both(()=>{flames(a,S59,{...plume,paint:'#c93328',edge:K,w:.014});a.word('Clay Smith Cams',S59(4.46),.655,.078,'#c93328',{slant:1,squash:.76});});
 lid(a,S59,{from:-.05,lo:0,hi:.62,root:[.34,.40,.36,.32],edge:K,w:.012,paint:'#c93328',rows:[[.080,.060,1.02,.080],[.230,.056,.92,.250],[.370,.056,1.04,.400],[.520,.056,.80,.560]]});};

// ---- 1970: two broad stripes on the lid, each with a fine line round it ----
const stripes=(c,edge,badge)=>a=>{a.top(()=>{for(const s of [-1,1]){const p=o=>[[S70(.150-o),s*(.165-o)],[S70(.150-o),s*(.390+o)],[S70(.250-o),s*(.455+o)],[S70(1.470+o),s*(.520+o)],[S70(1.470+o),s*(.180-o)]];if(edge)a.line(edge,.010,...p(.024),p(.024)[0]);a.fill(c,...p(0));}});
 if(badge)a.both(()=>{a.word('El Camino',S70(1.30),.735,.044,badge,{slant:1,squash:.94});a.word('SS',S70(1.30),.665,.066,badge,{squash:1});a.word('454',S70(1.30),.610,.036,badge,{squash:1});});};

// (yellow at the nose, orange behind it, parted from the white by a blue line; violet tongues lie between and under the orange ones and run on to the tail)
const YO=[[0,'#e6ea1e'],[.24,'#eadf20'],[.36,'#f08a1c'],[1,'#ef7a1a']],BL='#2b3fae',VI='#c02fc0';
const pearl=a=>{
 a.both(()=>{
  flames(a,S70,{from:.40,lo:.20,hi:.98,root:[1.52,1.44,1.60,1.46,1.66],paint:VI,edge:BL,w:.011,rows:[[.285,.036,3.02,.330],[.385,.034,3.28,.470],[.500,.036,3.36,.560],[.625,.036,4.30,.745],[.745,.034,4.62,.850]]});
  flames(a,S70,{from:-.10,lo:.10,hi:1.10,root:[1.34,1.42,1.30,1.46,1.34,1.26],paint:YO,edge:BL,w:.012,rows:[[.250,.034,2.50,.275],[.345,.034,2.74,.390],[.460,.034,2.62,.520],[.570,.036,2.92,.610],[.690,.036,2.72,.735],[.810,.034,2.48,.870]]});
  a.fill('#f6f4ee',...along(S70,[[1.00,.850],[1.04,.900,1.14,.880,1.30,.880],[1.50,.885,1.62,.870,1.72,.866],[1.54,.840,1.40,.835,1.22,.815],[1.10,.800,1.04,.790,1.00,.850]]));
  a.fill('#c6d41e',...along(S70,[[2.95,.842],[3.50,.870,3.95,.905,4.58,.880],[4.20,.935,3.55,.905,2.95,.842]]));a.line('#2f9a52',.009,...along(S70,[[2.95,.842],[3.55,.905,4.20,.935,4.58,.880]]));
  a.fill('#c6d41e',...along(S70,[[4.05,.560],[4.25,.550,4.45,.590,4.72,.660],[4.45,.570,4.25,.520,4.05,.560]]));a.line('#2f9a52',.008,...along(S70,[[4.05,.560],[4.25,.520,4.45,.570,4.72,.660]]));});
 lid(a,S70,{from:.40,lo:0,hi:1.05,root:[.84,.72,.86,.74],paint:VI,edge:BL,w:.010,rows:[[.080,.045,1.34,.130],[.260,.045,1.30,.300],[.440,.045,1.38,.500],[.640,.045,1.24,.700]]});
 lid(a,S70,{from:-.10,lo:0,hi:1.05,root:[.62,.74,.60,.76],paint:[[0,'#e6ea1e'],[.34,'#eadf20'],[.52,'#f08a1c'],[1,'#ef7a1a']],edge:BL,w:.011,rows:[[.150,.050,1.26,.085],[.340,.046,1.16,.370],[.530,.048,1.28,.560],[.730,.050,1.10,.780]]});
 a.tail?.(()=>{});};

// ---- 1958 pick-up ----
const cover=(c,mid)=>a=>a.top(()=>{if(mid)a.fill(mid,[SA(2.63),-.88],[SA(4.57),-.88],[SA(4.57),.88],[SA(2.63),.88]);for(const s of [-1,1])a.fill(c,[SA(2.635),s*.200],[SA(4.560),s*.200],[SA(4.560),s*.870],[SA(2.635),s*.870]);});
const letters=(t,c)=>a=>a.tail?.(()=>a.word([...t].join(' '),0,.692,.104,c,{squash:.92}));
const garage=a=>{cover(W)(a);a.both(()=>{bar(a,SA,K,-.05,4.80,.10,.798);bar(a,SA,Y,-.05,4.80,.798,.822);
  const z=SA(1.90);a.disc(W,z,.545,.186);a.disc(R,z,.545,.176);a.disc(K,z,.545,.116);a.fill(W,[z-.145,.475],[z+.145,.475],[z+.145,.527],[z-.145,.527]);a.word('GARAGE',z,.500,.046,K,{squash:.96});a.word("ELWOOD'S",z,.577,.100,Y,{slant:1,squash:.86});});
 a.tail?.(()=>{a.fill(K,[-1.1,.10],[1.1,.10],[1.1,.798],[-1.1,.798]);a.fill(Y,[-1.1,.798],[1.1,.798],[1.1,.822],[-1.1,.822]);});letters('CHEVROLET',R)(a);};
const plaque=(c,m)=>a=>{cover(c,m)(a);a.both(()=>{const z=SA(1.90),b='#2b6cc0';a.fill(b,[z-.300,.530],[z+.250,.530],[z+.300,.640],[z-.250,.640]);a.line(SILVER,.006,[z-.300,.530],[z+.250,.530],[z+.300,.640],[z-.250,.640],[z-.215,.545]);a.word('CHEVROLET',z,.587,.080,W,{squash:.78});a.word('SERVICE · SALES',z,.470,.044,R,{squash:.94});});};
const clayA=a=>{const c='#cf3a28';cover('#1b1c1f','#1b1c1f')(a);a.top(()=>a.fill(c,[SA(-.05),-1.2],[SA(1.10),-1.2],[SA(1.10),1.2],[SA(-.05),1.2]));
 a.both(()=>{flames(a,SA,{from:-.05,lo:.20,hi:1.02,root:[1.10,1.22,1.16,1.10],edge:K,w:.012,paint:[[0,c],[.55,'#e0502a'],[1,Y]],rows:[[.400,.054,1.86,.390],[.540,.056,2.24,.560],[.680,.054,1.98,.720],[.820,.054,1.70,.860]]});a.word('CLAY SMITH CAMS',SA(3.52),.780,.095,Y,{slant:1,squash:.84});});};

// ---- 1956: flames that begin behind the wheel, or stand up from the sill ----
const purple=a=>{const p=[[0,Y],[.50,Y],[.68,'#f2932a'],[1,'#e8672a']],e='#3c78c8',o={edge:e,w:.010};
 a.top(()=>{a.fill('#8a4a9c',[S56(2.60),-.655],[S56(4.53),-.655],[S56(4.53),.655],[S56(2.60),.655]);});
 a.both(()=>{bar(a,S56,Y,-.05,1.30,.10,.86);flames(a,S56,{...o,from:1.20,lo:.20,hi:.845,root:[1.52,1.56,1.50,1.54,1.50],paint:[[0,Y],[.30,'#f4a52a'],[1,'#e8672a']],rows:[[.270,.036,1.84,.262],[.390,.040,2.16,.420],[.510,.040,2.00,.560],[.640,.042,2.18,.700],[.770,.040,2.24,.850]]});});
 lid(a,S56,{...o,from:-.05,lo:0,hi:1.0,root:[.44,.52,.46,.60],paint:p,rows:[[.075,.055,1.02,.080],[.220,.052,1.16,.235],[.360,.052,.98,.385],[.500,.052,1.18,.530]]});};
// (tongues that rise from a red foot, round bays between them: [where the tip stands, how high, the middle of the bay behind it, half its width])
const mix=(a,b,t)=>a+(b-a)*t;
const rising=(a,S,foot,tips,c,edge)=>{const p=[[S(-.05),.05],[S(-.05),foot+.08],[S(tips[0][0]-.06),foot+.12,S(tips[0][0]-.015),tips[0][1]-.10,S(tips[0][0]),tips[0][1]]];
 tips.forEach(([d,h,m,w],j)=>{const n=tips[j+1];if(!n){p.push([S(d+.05),h-.12,S(d+.06),foot+.10,S(4.70),foot+.06]);return;}const [e,H]=n;
  p.push([S(d+.012),mix(foot,h,.62),S(m-w*1.05),foot+.17,S(m-w*.62),foot+.045]);p.push([S(m-w*.30),foot-.030,S(m+w*.30),foot-.030,S(m+w*.62),foot+.045]);p.push([S(m+w*1.05),foot+.17,S(e-.055),mix(foot,H,.55),S(e),H]);});
 p.push([S(4.70),.05]);a.fill(c,...p);a.line(edge,.009,...p.slice(1,-1));};
const grey=a=>{const c='#c8402c',e='#a8c23c';a.both(()=>rising(a,S56,.400,[[.12,.70,.22,.060],[.33,.78,.80,.40],[1.27,.74,1.35,.052],[1.45,.70,1.53,.055],[1.63,.90,1.71,.060],[1.80,.74,1.88,.058],[1.99,.92,2.07,.060],[2.16,.76,2.24,.058],[2.34,.90,2.43,.060],[2.56,.80,2.65,.056],[2.76,.88,2.86,.060],[2.98,.76,3.60,.44],[4.13,.74,4.22,.060],[4.34,.82,4.44,.055]],c,e));
 lid(a,S56,{from:-.05,lo:0,hi:1.05,root:[.14,.18,.15,.20,.16],edge:e,w:.009,paint:c,rows:[[.075,.045,.46,.070],[.200,.045,.54,.210],[.330,.045,.44,.345],[.460,.045,.56,.480],[.600,.050,.40,.630]]});
 a.tail?.(()=>a.fill(c,[-1.1,.05],[1.1,.05],[1.1,.420],[-1.1,.420]));};
const van=a=>a.both(()=>{const z=SP(3.72),y=1.330;a.fill('#f0642c',...along(SP,[[1.60,1.018],[1.74,.992],[4.75,1.018],[4.75,1.056],[1.74,1.044]]));a.line('#e4e1e6',.012,...along(SP,[[1.60,1.018],[1.74,.992],[4.75,1.018]]));a.line('#e4e1e6',.012,...along(SP,[[1.60,1.018],[1.74,1.044],[4.75,1.056]]));
  const oval=(c,k,h)=>{const p=Array.from({length:28},(_,i)=>[z+k*Math.cos(i*Math.PI/14),y+h*Math.sin(i*Math.PI/14)]);a.fill(c,...p);};oval(SILVER,.330,.128);oval('#20262e',.318,.118);oval('#e8eaec',.308,.111);oval('#2458b8',.215,.056);a.word('SERVICE',z,y,.060,W,{slant:1,squash:.94});a.word('AUTHORIZED',z,y+.082,.032,K,{squash:.96});a.word('SALES · PARTS',z,y-.082,.032,K,{squash:.96});});

const t15=(f,r)=>({front:f+' R15',rear:r+' R15',rimF:15,rimR:15});
const lidShot={name:['开机盖','关机盖'],view:1,angle:1.02};
const c59=key=>({key,dims:{length:5.15,width:2.029,height:1.425,wheelbase:3.023,trackF:1.58,trackR:1.58},tyres:t15('215/65','215/65'),open:{...lidShot,shot:{a:.62,R:8.4,h:3.0,y:.80,z:-.70}}});
const c70=key=>({key,dims:{length:5.20,width:1.92,height:1.36,wheelbase:2.946,trackF:1.53,trackR:1.53},tyres:t15('225/60','235/60'),open:{...lidShot,shot:{a:.62,R:8.2,h:3.0,y:.80,z:-.70}}});
const cA=key=>({key,dims:{length:4.84,width:1.95,height:1.69,wheelbase:2.896,trackF:1.58,trackR:1.56},tyres:t15('225/70','235/70')});
const c56=key=>({key,dims:{length:4.74,width:1.97,height:1.67,wheelbase:2.794,trackF:1.56,trackR:1.56},tyres:t15('215/60','245/60')});
const cP=key=>({key,dims:{length:4.83,width:1.95,height:1.82,wheelbase:2.794,trackF:1.56,trackR:1.56},tyres:t15('225/70','235/70')});
export const CARS=[...['100-21694-el59','100-26791-black','100-26791-red','100-54542','100-56595-blue','100-56595-red','100-53805-el-camino','100-29783-el-camino'].map(c59),
 ...['100-21694-el70','100-56596-orange','100-56596-yellow','100-24791-el-blue','100-24791-el-gold','hundred-j2807','100-54664-elcamino'].map(c70),
 ...['100-26790','100-54540','100-56597-orange','100-56597-white','100-53805-apache'].map(cA),...['100-26788','100-54546'].map(c56),...['100-56598-blue','100-56598-red'].map(cP)];
export const ART={
 '100-54664-elcamino':[pearl],
 '100-21694-el59':[el59(K,K)],'100-26791-black':[el59(W,W)],'100-26791-red':[el59(K,K)],'100-54542':[el59(W,'#dfeef2')],'100-56595-blue':[el59(W)],'100-56595-red':[el59(W)],
 '100-53805-el-camino':[moon],'100-29783-el-camino':[clay59],
 '100-21694-el70':[stripes(W,null,SILVER)],'100-56596-orange':[stripes(K,K,SILVER)],'100-56596-yellow':[stripes(K,K,'#3a3b3d')],'100-24791-el-blue':[stripes(W,null,SILVER)],'100-24791-el-gold':[stripes(K,K,SILVER)],'hundred-j2807':[stripes('#e0303a','#e0303a','#a9acad')],
 '100-26790':[a=>{cover('#2f62b8','#2a59aa')(a);letters('CHEVROLET',K)(a);}],'100-54540':[garage],'100-56597-orange':[plaque('#cdc6ba','#b9b2a6')],'100-56597-white':[plaque('#b9aa98','#a89a88')],'100-53805-apache':[clayA],
 '100-26788':[purple],'100-54546':[grey],'100-56598-blue':[van],'100-56598-red':[van],
};
