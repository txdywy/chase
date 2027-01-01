// The hot rods of the 100% series redrawn on the garage's hand-drawn bodies (road100-fine-9.js): their dimensions and tyres, and their
// roofs, flames, squares, numbers and letters laid out on those bodies. From photographs of the castings; every flame and letter is drawn
// here, and the makers' and shops' emblems are left out or stand as plain words.
import {at,along,flames,lid} from './road100-ink-data.js?v=1';

const W='#f1f0ea',K='#141518',R='#d0312b',Y='#f2cf2a',O='#ef7a2a';
const S32=at(.300,2.692),S34=at(.400,2.845),SV=at(.367,2.692),LONG=.345,to=d=>d+LONG*Math.min(1,Math.max(0,(d-.62)/.86)),SL=at(.400,2.845+LONG);
const poly=(a,S,c,...p)=>a.fill(c,...along(S,p));
const roof=c=>a=>a.top(()=>{const p=[[1.53,.36],[1.56,.385],[2.44,.385],[2.47,.36]];a.fill(c,...p.map(([d,x])=>[S32(d),x]),...p.slice().reverse().map(([d,x])=>[S32(d),-x]));});
const squares=(a,S,[d0,d1,y0,y1],size,c,odd=0)=>{for(let i=0;d0+i*size<d1-.001;i++)for(let j=0;y0+j*size<y1-.001;j++)if((i+j)%2===odd){const d=d0+i*size,y=y0+j*size,e=Math.min(d+size,d1),f=Math.min(y+size,y1);a.fill(c,...along(S,[[d,y],[e,y],[e,f],[d,f]]));}};

// ---- 1932 ----
const cards=a=>{a.top(()=>{squares(a,S32,[1.54,2.46,-.42,.42],.12,W);squares(a,S32,[2.76,3.38,-.36,.36],.052,'#c9d3dc');});
 a.both(()=>{flames(a,S32,{from:1.94,lo:.500,hi:.900,root:[2.02,2.10,2.06],paint:[[0,O],[.4,'#e4502a'],[1,'#c9382a']],rows:[[.560,.040,2.46,.520],[.690,.042,2.80,.740],[.820,.040,2.72,.930]]});
  // four cards in a fan, a two on each
  [[2.12,.18,K],[2.02,.06,R],[1.92,-.08,K],[1.80,-.24,R]].forEach(([d,t,c])=>{const z=S32(d),y=.700,h=.130,w=.070,q=[[-w,-h],[w,-h],[w,h],[-w,h]].map(([u,v])=>[z+(u*Math.cos(t)+v*Math.sin(t)),y+(v*Math.cos(t)-u*Math.sin(t))]);a.fill(W,...q);a.line(K,.006,...q,q[0]);a.word('2',z+.02,y+.045,.100,c,{squash:1});});
  a.word('DEUCES',S32(1.92),.915,.120,W,{squash:.92});a.word('WILD',S32(1.96),.505,.115,W,{squash:.92});a.word('2',S32(1.36),.700,.085,W,{squash:1});a.word('A/G',S32(1.36),.615,.050,W,{squash:1});});};
const eyes=c=>a=>{roof(c)(a);a.both(()=>{for(const o of [-.030,.030]){a.disc(W,S32(1.36+o),.730,.034);a.disc(K,S32(1.36+o),.722,.018);}poly(a,S32,Y,[1.27,.600],[1.47,.600],[1.43,.640],[1.31,.640]);a.word('SPEED',S32(1.37),.620,.026,R,{slant:1,squash:.94});});};
const diner=a=>{roof(W)(a);a.both(()=>{squares(a,S32,[1.13,1.45,.42,1.03],.0533,W);a.line(W,.010,...along(S32,[[1.45,.40],[1.45,1.03]]));a.word('DRIVE-IN',S32(1.86),.760,.095,W,{slant:1,squash:.90});a.word('BURGERS · SHAKES',S32(1.86),.670,.040,W,{squash:.94});});};
const five5=a=>{a.both(()=>{
  // squares from the cowl, torn into points toward the tail, red along the points
  const edge=[[1.10,1.02],[2.72,1.010],[2.05,.950],[2.68,.880],[2.02,.830],[2.40,.780],[1.98,.720],[2.46,.655],[1.86,.600],[1.66,.480],[1.46,.400],[1.10,.400]];
  a.fill(R,...along(S32,edge.map(([d,y],i)=>i&&i<edge.length-1?[d+.06,y]:[d,y])));
  a.c.save();a.c.beginPath();along(S32,edge.map(([d,y],i)=>i&&i<edge.length-1?[Math.max(1.2,d-.16),y]:[d,y])).forEach((p,i)=>a.c[i?'lineTo':'moveTo'](a.X(p[0]),a.Y(p[1])));a.c.closePath();a.c.clip();a.fill(W,...along(S32,[[1.10,.38],[2.80,.38],[2.80,1.04],[1.10,1.04]]));squares(a,S32,[1.12,2.80,.40,1.04],.064,K);a.c.restore();
  a.line(K,.007,...along(S32,edge.slice(1,-1).map(([d,y])=>[d+.06,y])));
  const z=S32(2.12);a.disc(K,z,.690,.205);a.disc(W,z,.690,.196);a.word('5',z,.690,.300,K,{squash:1});
  a.word('B & M',S32(1.80),.460,.048,W,{squash:.96});a.word('A/SC',S32(2.44),.500,.060,K,{slant:1,squash:.94});a.disc(R,S32(2.56),.790,.038);a.word('BELL',S32(2.56),.790,.026,W,{squash:.96});});};
const socal=a=>{const RED='#c8262c';
 // red from the nose back, with a white tongue that comes forward along the flank
 const flank=[[-.1,.30],[2.42,.30],[2.30,.455],[1.90,.470],[1.50,.520],[1.18,.600],[.98,.700],[.90,.800],[.98,.900],[1.20,.965],[1.60,1.000],[2.40,1.040],[1.00,1.052],[.70,1.075],[.52,1.11],[.44,1.2],[-.1,1.2]];
 a.both(()=>{poly(a,SV,RED,...flank);a.word('SO-CAL',SV(1.90),.795,.160,RED,{slant:1,squash:.86});a.word('SPEED SHOP TEAM',SV(1.90),.655,.052,RED,{squash:.96});a.word('32',SV(2.92),.985,.150,'#ee7a24',{squash:.96});a.word('A/GS',SV(2.64),.965,.075,K,{squash:.94});});
 a.top(()=>{a.fill(RED,[SV(-.1),-.5],[SV(.44),-.5],[SV(.62),-.26],[SV(.52),0],[SV(.62),.26],[SV(.44),.5],[SV(-.1),.5]);const p=[[1.62,.40],[3.10,.42]];a.fill('#1a1b1e',...p.map(([d,x])=>[SV(d),x]),...p.slice().reverse().map(([d,x])=>[SV(d),-x]));});};

// ---- 1934, five windows ----
const LINE34=[[-.05,1.000],[.36,.985],[1.15,1.000],[2.10,1.020],[2.60,1.030],[2.95,1.010],[3.20,.930],[3.52,.780]];
const fire34=a=>{a.both(()=>{const p=along(S32,LINE34);a.fill(K,...p,...along(S32,[[3.6,1.8],[-.05,1.8]]));
  const f=[[-.05,.900],[.60,.880],[1.30,.835],[1.95,.790,1.75,.830,1.60,.880],[1.55,.905,1.62,.935,1.80,.905],[2.35,.800,2.35,.800,2.62,.800],[2.40,.840,2.20,.895,2.14,.930],[2.20,.965,2.40,.930,2.60,.885],[2.80,.870,2.90,.880,3.04,.890],[2.90,.905,2.76,.935,2.72,.965],[2.82,.975,2.98,.955,3.12,.950]];
  const g=a.c.createLinearGradient(0,a.Y(1.02),0,a.Y(.80));g.addColorStop(0,'#f1df2b');g.addColorStop(1,'#f0a02a');a.fill(g,...along(S32,f),...p.slice().reverse().slice(2));a.line(K,.010,...along(S32,f));a.line('#7ccb3e',.016,...p);a.line(K,.006,...p.map(([z,y])=>[z,y-.012]));});
 a.top(()=>{a.fill(K,[S32(.36),-.9],[S32(3.30),-.9],[S32(3.30),.9],[S32(.36),.9]);});};
const purple34=a=>{const paint=[[0,Y],[.35,'#f4a92a'],[1,'#e0562a']];
 a.both(()=>flames(a,S32,{from:1.10,lo:.42,hi:1.00,root:[1.44,1.56,1.50],paint,edge:'#d9b02a',w:.008,rows:[[.500,.050,2.42,.520],[.660,.056,3.02,.700],[.830,.052,2.56,.880],[.950,.030,2.10,.980]]}));
 lid(a,S32,{from:.34,lo:0,hi:.48,root:[.62,.72,.64],paint,edge:'#d9b02a',w:.008,rows:[[.060,.040,1.08,.070],[.180,.040,1.12,.210],[.310,.040,1.08,.350]]});};

// ---- 1934, three windows ----
const hatch=c=>a=>a.top(()=>{if(c)a.line(c,.012,[S34(1.96),-.30],[S34(2.58),-.30],[S34(2.58),.30],[S34(1.96),.30],[S34(1.96),-.30]);a.fill('#1a1b1e',[S34(1.97),-.29],[S34(2.57),-.29],[S34(2.57),.29],[S34(1.97),.29]);});
const streak=(paint,edge,sun)=>a=>{hatch(sun)(a);a.both(()=>flames(a,S34,{from:1.225,lo:.62,hi:1.045,root:[1.44,1.62,1.50],paint,edge,w:.009,rows:[[.700,.034,2.62,.800],[.800,.036,2.92,.930],[.905,.034,2.72,1.030],[.990,.026,2.36,1.080]]}));};
// (the body sits lower on open wheels: everything on its flanks goes with it)
const sunk=f=>a=>{let on=false;const m=q=>on?q.map((v,i)=>i%2?v-.09:v):q;f({...a,both:g=>a.both(()=>{on=true;g();on=false;}),fill:(c,...p)=>a.fill(c,...p.map(m)),line:(c,w,...p)=>a.line(c,w,...p.map(m)),disc:(c,x,y,r)=>a.disc(c,x,on?y-.09:y,r),word:(t,x,y,...r)=>a.word(t,x,on?y-.09:y,...r)});};
const twotone=a=>{const line=[[-.1,.985],[.40,.985],[1.10,1.030],[1.50,1.110],[2.00,1.166],[2.50,1.170],[2.85,1.110],[3.10,1.030],[3.40,.900],[3.70,.740],[4.0,.60]];
 a.both(()=>{a.fill(K,...along(S34,line),...along(S34,[[4.0,2],[-.1,2]]));a.line('#d8359a',.016,...along(S34,line.slice(1)));for(let j=0;j<9;j++)poly(a,S34,'#6b4a1c',[.80+j*.034,.870],[.816+j*.034,.870],[.836+j*.034,.930],[.820+j*.034,.930]);});
 a.top(()=>a.fill(K,[S34(.44),-.8],[S34(3.62),-.8],[S34(3.62),.8],[S34(.44),.8]));};
const luce=a=>{const paint=[[0,'#e8dc22'],[.30,'#e8d025'],[.55,'#ee9a26'],[1,'#e0461f']];
 a.both(()=>flames(a,S34,{from:-.1,lo:.30,hi:1.2,root:[.66,.80,.70,.62],paint,edge:'#2a0d40',w:.009,rows:[[.560,.055,1.94,.600],[.720,.055,2.40,.800],[.870,.052,3.30,1.010],[1.010,.040,2.02,1.080]]}));
 lid(a,S34,{from:-.1,lo:0,hi:.8,root:[.50,.60,.52],paint,edge:'#2a0d40',w:.009,rows:[[.050,.034,1.30,.060],[.140,.034,1.20,.170],[.230,.034,1.30,.290]]});};
// (yellow that breaks into red, red that breaks into black: two rows of short round-rooted tongues all round the car)
const cracked=a=>{const Y='#efd91c',R='#dc3a1c',teeth=(from,root,len,rows)=>({from,lo:.10,hi:1.8,root,w:.008,rows:rows.map((y,j)=>[y,.026,root[j%root.length]+len*(1-.28*(j%2)),y+.022])});
 const Q=[.330,.415,.500,.585,.670,.755,.840,.925,1.010,1.100,1.200,1.300];
 a.both(()=>{flames(a,S34,{...teeth(-.1,[1.42,1.50,1.38,1.46],.62,Q),paint:R});flames(a,S34,{...teeth(-.1,[.70,.78,.66,.74],.50,Q),paint:Y});a.fill(R,...along(S34,[[1.2,.99],[1.60,.99],[1.74,1.20],[1.92,1.34],[1.92,1.8],[1.2,1.8]]));for(const [d,y] of [[2.16,.760],[2.10,.560],[2.02,.930]])a.fill(R,...along(S34,[[d,y],[d+.05,y-.030,d+.12,y-.020,d+.20,y+.012],[d+.12,y+.030,d+.03,y+.030,d,y]]));});
 const X=[.050,.150,.250,.350,.450,.560,.680],top=(root,len,paint)=>lid(a,S34,{from:-.1,lo:0,hi:.95,root,w:.008,paint,rows:X.map((x,j)=>[x,.030,root[j%root.length]+len*(1-.25*(j%2)),x+.012])});
 top([1.86,1.94,1.82],.50,R);top([.66,.74,.62],.46,Y);};
const mustang=a=>{const paint=[[0,'#f0d62a'],[.18,'#f2cf2a'],[.36,'#ee7a24'],[.60,'#d3302a'],[1,'#a3203a']],S=d=>SL(d),edge='#8f93b8';
 a.both(()=>{flames(a,S,{from:-.1,lo:.30,hi:1.2,root:[1.30,1.42,1.36,1.28,1.20],paint,edge,w:.007,rows:[[.520,.040,2.52,.500],[.650,.042,2.86,.640],[.780,.042,2.96,.790],[.900,.040,2.80,.930],[1.020,.034,2.56,1.060]]});
  a.word('P-51',S(3.34),.985,.165,'#d6d9dc',{slant:1,squash:.86});a.word('Edelbrock',S(3.12),.800,.070,'#d6d9dc',{slant:1,squash:.84});a.disc(R,S(3.10),.680,.030);});
 lid(a,S,{from:-.1,lo:0,hi:.8,root:[.95,1.05,.98],paint,edge,w:.007,rows:[[.060,.036,1.56,.070],[.160,.036,1.66,.190],[.260,.036,1.50,.310]]});};
const claws=a=>{const c='#8b8f92',dk='#4a4d50';a.both(()=>{const p=[[4.40,.30],[1.96,.30],[2.10,.560],[1.30,.500],[2.24,.690],[1.10,.640],[2.36,.830],[1.00,.790],[2.52,.975],[1.10,1.000],[2.60,1.090],[2.95,1.110],[3.25,1.070],[3.55,.950],[3.85,.780],[4.40,.55]];a.fill(c,...along(SL,p));a.line(dk,.008,...along(SL,p.slice(1)));});};

const t=(f,r,i=16,j=i)=>({front:`${f} R${i}`,rear:`${r} R${j}`,rimF:i,rimR:j});
const c32=(key,tyres,more)=>({key,atlas:{side:.36},dims:{length:3.65,width:1.90,height:1.514,wheelbase:2.692,trackF:1.60,trackR:1.54,...more?.dims},tyres,...(more?.atlas?{atlas:more.atlas}:{})});
const c34=(key,tyres,dims,more)=>({key,atlas:{side:.24,y:.86},dims:{length:4.03,width:1.86,height:1.726,wheelbase:2.845,trackF:1.50,trackR:1.51,...dims},tyres,...more});
const plain=t('195/65','235/65',15),bareDims={length:3.86,height:1.636,width:1.80,trackF:1.54,trackR:1.50},luceDims={...bareDims,length:3.92,height:1.480};
export const CARS=[
 c32('hundred-54508',t('165/70','345/55',15,16)),c32('100-19025-ford',t('185/75','225/75',15),{dims:{width:1.80}}),...['100-20287-magenta','100-20287-teal','100-27009-ford'].map(k=>c32(k,t('185/75','225/75',15),{dims:{width:1.80}})),
 ...['100-56567-yellow','100-56567-orange'].map(k=>c32(k,t('235/55','315/50',15,16),{dims:{length:3.52}})),
 {key:'100-54517',atlas:{y:.84,side:.27},dims:{length:3.66,width:1.80,height:1.768,wheelbase:2.692,trackF:1.44,trackR:1.50},tyres:t('195/65','235/65',15)},
 ...['hundred-54512','100-53820-blown-ford'].map(k=>c32(k,t('165/60','335/50',16,18),{atlas:{side:.26},dims:{length:3.50}})),
 ...['100-56572-blue','100-56572-grey'].map(k=>c34(k,t('215/60','285/60',16,18))),
 c34('100-vern-luce-15798',t('195/60','305/55',15,16),luceDims),c34('100-29361-vern-luce',t('195/60','395/45',15,16),{...luceDims,width:1.94,trackR:1.54}),c34('100-54545',t('195/60','335/55',15,16),bareDims),c34('100-54652-vernluce',t('195/60','335/55',15,16),luceDims),
 ...['100-54523','100-57338'].map((k,i)=>c34(k,i?t('185/60','245/55',16,17):t('185/75','225/75',16),{length:4.22,width:1.75,height:1.436,wheelbase:3.19,trackF:1.54,trackR:1.50})),
];
void plain;
export const ART={
 '100-29361-vern-luce':[cracked],
 'hundred-54508':[cards],'100-19025-ford':[roof('#1b1c1f')],'100-20287-magenta':[eyes(W)],'100-20287-teal':[eyes(W)],'100-27009-ford':[diner],'100-56567-yellow':[five5],'100-56567-orange':[five5],
 '100-54517':[socal],'hundred-54512':[fire34],'100-53820-blown-ford':[purple34],
 '100-56572-blue':[streak([[0,'#c8583a'],[1,'#d8402f']],'#2f7fc9','#2f7fc9')],'100-56572-grey':[streak([[0,'#e8b02c'],[.25,'#e0702c'],[1,'#d8402f']],'#2f6ea8')],
 '100-vern-luce-15798':[()=>{}],'100-54545':[sunk(twotone)],'100-54652-vernluce':[sunk(luce)],'100-54523':[sunk(mustang)],'100-57338':[sunk(claws)],
};
void to;
