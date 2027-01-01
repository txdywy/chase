// Cars of the 100% series, redrawn on the garage's hand-drawn bodies (road100-fine-4.js): their dimensions and tyres, and their
// stripes, flames and letters laid out on those bodies. From photographs of the castings; every flame and letter is drawn here.
import {at,along,flames,lid} from './road100-ink-data.js?v=1';

const W='#f1f0ea',K='#141518',SILVER='#cfd3d6',R='#d0312b',GOLD='#c9a548';
const SC=at(.970,2.845),SO=at(.985,2.845),S7=at(.775,2.845),SG=at(.790,2.921),SN=at(.850,2.819),SM=at(.905,2.946),SB=at(.900,2.743),SH=at(.960,2.746);
const bar=(a,S,c,d0,d1,y0,y1)=>a.fill(c,[S(d0),y0],[S(d1),y0],[S(d1),y1],[S(d0),y1]);
const pair=(a,S,c,x,w,...runs)=>a.top(()=>{for(const [u,v] of runs)for(const s of [-1,1])a.fill(c,[S(u),s*x-w/2],[S(v),s*x-w/2],[S(v),s*x+w/2],[S(u),s*x+w/2]);});
const mid=(a,S,c,x,...runs)=>a.top(()=>{for(const [u,v] of runs)a.fill(c,[S(u),-x],[S(v),-x],[S(v),x],[S(u),x]);});
const box=(a,S,c,w,x,d0,d1)=>a.top(()=>a.line(c,w,[S(d0),-x],[S(d1),-x],[S(d1),x],[S(d0),x],[S(d0),-x]));

// ---- Chevelles: two broad stripes over the lid and the boot, on some with a fine line on each side ----
const ss=({c=W,S=SC,edge,name='SS 396',ink=W,below,roof,x=.205,w=.215,h=0}={})=>a=>{
 if(S===S7){const runs=[[-.05,1.44],...(roof?[[2.02,3.18]]:[]),[4.02,4.80]];pair(a,S,c,x,w,...runs);if(edge)for(const o of [-1,1])pair(a,S,edge,x+o*(w/2+.022),.010,...runs);
  a.both(()=>{if(below){a.word(name,S(1.345),.735+h,.085,ink,{slant:1});a.word(below,S(1.345),.655+h,.050,ink,{slant:1});}else a.word(name,S(1.345),.715+h,.075,ink,{slant:1,squash:.9});});return;}
 const runs=[[-.05,S===SC?1.58:1.59],...(roof?[[2.26,3.36]]:[]),[S===SC?4.24:4.30,5.20]];pair(a,S,c,x,w,...runs);if(edge)for(const o of [-1,1])pair(a,S,edge,x+o*(w/2+.022),.010,...runs);
 a.both(()=>{const f=S===SC?1.52:1.55;if(below){a.word(name,S(f),.690,.085,ink,{slant:1});a.word(below,S(f),.600,.052,ink,{slant:1});}else a.word(name,S(f),.665,.070,ink,{slant:1,squash:.9});});};
const sill=(S,c,y0,y1)=>a=>a.both(()=>bar(a,S,c,-.05,5.25,y0,y1));

// ---- the special of 1969: a broad band on roof and boot, a line along the belt, a band along the sill ----
// (it runs back under the window and climbs round its tip)
const belt=[[.330,.600],[.345,.780],[.350,.836,.420,.852,.520,.860],[1.20,.886,2.00,.890,2.80,.890],[3.18,.900,3.46,1.02,3.485,1.120]];
const special=({c,line,sills,word})=>a=>{
 a.both(()=>{a.line(line,.016,...along(SO,belt));bar(a,SO,sills,-.05,5.25,.220,.342);a.line(line,.011,[SO(-.05),.356],[SO(5.25),.356]);});
 mid(a,SO,c,.330,[2.20,3.30],[4.26,4.96]);if(line!==c)for(const [u,v] of [[2.20,3.30],[4.26,4.96]])box(a,SO,line,.014,.340,u-.05,v+.05);
 a.top(()=>{a.fill(c,[SO(.360),-.026],[SO(1.60),-.026],[SO(1.60),.026],[SO(.360),.026]);});
 // (the name on the outer face of each scoop reads from the side)
 a.top(()=>{for(const s of [-1,1])a.word('H/O 455',SO(.80),s*.392,.062,word,{turn:s>0?Math.PI:0,squash:.94});});};
const slotted=a=>{special({c:R,line:SILVER,sills:R,word:W})(a);
 a.top(()=>{for(const s of [-1,1])a.fill(R,[SO(.49),s*.102],[SO(.49),s*.296],[SO(1.115),s*.296],[SO(1.340),0],[SO(.905),0],[SO(.905),s*.102]);
  for(const s of [-1,1])a.line(SILVER,.014,[SO(.905),0],[SO(.905),s*.106],[SO(.478),s*.106],[SO(.478),s*.300],[SO(1.115),s*.300],[SO(1.345),0]);});};

// ---- the Buick: a black band that falls along the flank and rises over the tail, a black lid ----
const gsx=(split,letters)=>a=>{
 const up=[[.300,.872],[1.10,.862,2.00,.812,2.80,.790],[3.50,.776,4.10,.830,4.62,.880]],lo=[[5.02,.900],[4.90,.832],[4.30,.790,3.60,.706,2.80,.722],[2.00,.742,1.10,.816,.300,.852]];
 a.both(()=>{a.fill(K,...along(SO,[...up,[5.02,.930],...lo]));a.line(split?'#e9e6de':R,.006,...along(SO,lo));
  const w=(t,d,c)=>{if(letters){for(const [x,y] of [[-.010,0],[.010,0],[0,-.009],[0,.009]])a.word(t,SO(d+x),.640+y,.125,letters,{slant:1});}a.word(t,SO(d),.640,.125,c,{slant:1});};
  if(letters){const f=a.flipped?.()?-1:1;w('GS',4.600-f*.035,K);w('X',4.600+f*.115,W);}else w('GSX',4.60,K);});
 a.top(()=>{const x=[.600,.650];if(split)for(const s of [-1,1])a.fill(K,[SO(.12),s*.060],[SO(1.58),s*.060],[SO(1.58),s*x[1]],[SO(.12),s*x[0]]);else a.fill(K,[SO(.12),-x[0]],[SO(1.58),-x[1]],[SO(1.58),x[1]],[SO(.12),x[0]]);});};

// ---- GTOs: a fine line along the belt ----
const goat=(line,name,badge)=>a=>a.both(()=>{a.line(line,.011,...along(SG,[[.120,.816],[1.20,.848,2.10,.846,2.80,.856],[3.50,.872,4.20,.850,4.92,.806]]));a.word('GTO',SG(4.62),.640,.078,name);if(badge){bar(a,SG,R,1.285,1.345,.470,.545);bar(a,SG,W,1.295,1.335,.500,.515);}});

// ---- lowriders ----
const band=(a,o)=>a.both(()=>flames(a,SM,o));
const LIME='#8fd23c',EDGE='#e2552b';
// (a sheet that begins on the flank: its front is a curl that turns forward over the wheel)
const curl=(a,c,edge,d,lo,hi,tip,y)=>{const p=[[d+.02,hi],[d-.10,hi+.02,d-.20,hi-.03,tip,y],[d-.24,y+.01,d-.16,(lo+hi)/2-.02,d-.10,(lo+hi)/2-.06],[d-.06,lo+.06,d-.02,lo,d+.02,lo]];a.fill(c,...along(SM,p));a.line(edge,.010,...along(SM,p));};
const redMonte=a=>{const p=[[0,'#a8c43a'],[.5,'#cfc23a'],[1,'#d99a2b']],e='#f0dc7a';a.both(()=>{
 flames(a,SM,{from:1.22,lo:.300,hi:.800,root:[1.62,1.50,1.58],edge:e,w:.010,paint:p,rows:[[.375,.066,2.46,.300],[.545,.068,3.02,.640],[.715,.062,2.66,.800]]});curl(a,'#a8c43a',e,1.22,.300,.800,.560,.735);
 flames(a,SM,{from:3.62,lo:.620,hi:.850,root:[4.06,3.96],edge:e,w:.010,paint:p,rows:[[.690,.050,4.72,.560],[.795,.046,5.06,.780]]});curl(a,'#a8c43a',e,3.62,.620,.850,3.02,.640);
 flames(a,SM,{from:4.20,lo:.380,hi:.520,root:[4.36],edge:e,w:.010,paint:'#c9c23a',rows:[[.450,.050,4.96,.500]]});});};
const greenMonte=a=>{const p=[[0,'#f4cf45'],[.35,'#ef9a2c'],[1,'#d8571f']];
 band(a,{from:-.05,lo:.24,hi:.86,root:[1.36,1.52,1.30],paint:p,rows:[[.345,.084,3.06,.300],[.555,.086,4.20,.660],[.765,.076,3.30,.830]]});};
const purpleMonte=a=>{const o={edge:EDGE,w:.016,paint:LIME};
 band(a,{from:-.05,lo:.24,hi:.86,root:[1.36,1.48,1.26],...o,rows:[[.345,.084,2.56,.320],[.555,.086,3.24,.640],[.765,.076,2.80,.820]]});
 lid(a,SM,{from:-.05,lo:0,hi:.90,root:[.50,.44,.52],...o,rows:[[.100,.080,1.30,.100],[.300,.066,1.58,.330],[.520,.070,1.36,.540]]});
 for(const [d,e] of [[2.28,3.30],[4.36,5.05]])lid(a,SM,{from:d,lo:0,hi:.52,root:[d+.22,d+.18],...o,rows:[[.110,.070,e,.110],[.330,.066,e-.14,.360]]});
 // (a barbed ornament on the rear wing)
 a.both(()=>{const s=pts=>a.fill(LIME,...along(SM,pts));
  s([[3.30,.700],[3.60,.800,3.95,.812,4.30,.760],[4.60,.716,4.80,.720,4.98,.790],[4.86,.690,4.60,.668,4.28,.716],[3.95,.764,3.62,.752,3.30,.700]]);
  s([[4.30,.600],[4.44,.690,4.66,.660,4.80,.600],[4.90,.560,5.00,.560,5.06,.610],[4.98,.510,4.84,.520,4.72,.566],[4.56,.620,4.42,.620,4.30,.600]]);
  s([[4.32,.470],[4.44,.560,4.62,.520,4.74,.450],[4.60,.480,4.46,.490,4.32,.470]]);});};
const yellowMonte=a=>{const p=[[0,'#e0572a'],[1,'#ef8f2c']];
 band(a,{from:-.05,lo:.24,hi:.86,root:[1.30,1.36,.98],paint:p,rows:[[.345,.080,2.02,.300],[.555,.086,2.90,.640],[.765,.076,2.36,.830]]});
 lid(a,SM,{from:-.05,lo:0,hi:.92,root:[.46,.40,.50,.42],edge:'#b8371c',w:.010,paint:p,rows:[[.090,.076,1.24,.090],[.290,.064,1.58,.320],[.470,.064,1.34,.500],[.650,.066,1.52,.660]]});};

// ---- the open one of 1968 with the high-output engine: two lines along the flank that part round the letters ----
const output=a=>a.both(()=>{for(const [y,w] of [[.662,.022],[.622,.010]]){a.line(W,w,[SB(.30),y],[SB(1.36),y]);a.line(W,w,[SB(1.66),y],[SB(4.62),y]);}a.word('H.O.',SB(1.51),.642,.082,W,{squash:.95});});

// ---- the Trans Am: one broad stripe between two fine lines ----
const ta=(c,name)=>a=>{const runs=[[-.05,1.64],[2.24,3.32],[4.02,5.05]];mid(a,SH,c,.255,...runs);pair(a,SH,c,.292,.014,...runs);
 a.both(()=>a.word('TRANS AM',SH(1.575),.520,.050,name,{slant:1,squash:.96}));a.tail?.(()=>{a.fill(c,[-.255,.846],[.255,.846],[.255,1.1],[-.255,1.1]);for(const s of [-1,1])a.fill(c,[s*.285,.846],[s*.299,.846],[s*.299,1.1],[s*.285,1.1]);a.word('TRANS AM',0,.800,.050,name,{squash:1});});};

const lift=(angle,view=1,R=7.8)=>({name:['开机盖','关机盖'],view,angle,shot:{a:.66,R,h:3.2,y:.76,z:-1.2}});
const t15=(f,r)=>({front:f+' R15',rear:r+' R15',rimF:15,rimR:15});
const chevelle=(key,tyres=t15('215/70','235/65'))=>({key,dims:{length:5.00,width:1.93,height:1.352,wheelbase:2.845,trackF:1.53,trackR:1.53},tyres,open:lift(.95)});
// (the shells of roadabody.js)
const shell=(key,tyres=t15('225/60','245/60'))=>({key,dims:{length:5.18,width:1.96,height:1.359,wheelbase:2.845,trackF:1.53,trackR:1.53},tyres,open:lift(.95)});
// (the shell of roadchevelle.js: '70 tall on its wheels, '71 low)
const tall70=(key,tyres=t15('225/65','245/60'))=>({key,dims:{length:4.86,width:1.96,height:1.542,wheelbase:2.845,trackF:1.56,trackR:1.56},tyres}),low71=key=>({...tall70(key),dims:{length:4.86,width:1.96,height:1.357,wheelbase:2.845,trackF:1.56,trackR:1.56},open:lift(.95)});
const gto=(key,tyres,open)=>({key,dims:{length:5.02,width:1.98,height:1.378,wheelbase:2.921,trackF:1.55,trackR:1.55},tyres,...(open?{open:lift(.95)}:{})});
const monte=key=>({key,dims:{length:5.18,width:1.95,height:1.35,wheelbase:2.946,trackF:1.60,trackR:1.58},tyres:{front:'175/70 R13',rear:'175/70 R13',rimF:13,rimR:13}});
const open68=key=>({key,dims:{length:4.80,width:1.86,height:1.34,wheelbase:2.743,trackF:1.499,trackR:1.524},tyres:t15('205/65','225/65'),open:lift(.95,1,7.4)});
const am=(key,tyres=t15('225/60','255/60'))=>({key,dims:{length:4.86,width:1.94,height:1.28,wheelbase:2.746,trackF:1.57,trackR:1.57},tyres,open:lift(.95)});
const shut=({open,...c})=>c;
const r17=(f,r)=>({front:f+' R17',rear:r+' R17',rimF:17,rimR:17}),r18=(f,r)=>({front:f+' R18',rear:r+' R18',rimF:18,rimR:18});

export const CARS=[
 chevelle('100-26797'),chevelle('100-54541'),chevelle('hundred-m1678',r17('225/55','235/55')),
 shell('100-24559'),shell('100-26266-olds'),shell('100-20795-442'),shell('100-54529'),shell('100-29778-gsx'),
 tall70('100-b2277-green'),tall70('100-b2277-red'),low71('100-57339'),low71('100-29778-chevelle'),
 gto('hundred-j2811',r18('225/45','255/45'),true),gto('100-b2276-aqua',t15('215/65','235/65')),gto('100-b2276-black',t15('215/65','235/65')),
 {key:'hundred-m1679',dims:{length:4.84,width:1.86,height:1.318,wheelbase:2.819,trackF:1.49,trackR:1.48},tyres:r17('215/55','235/55'),open:lift(.95,1,7.4)},
 monte('100-24053'),monte('100-20973-monte'),monte('100-26778-monte-purple'),monte('100-26778-monte-yellow'),
 open68('100-firebird-22055-green'),open68('100-56579-blue'),open68('100-56579-green'),
 am('100-29691-firebird'),am('100-29692-firebird'),am('hundred-j2819',r18('235/45','255/45')),
];

export const ART={
 '100-26797':[ss()],'100-54541':[a=>{sill(SC,K,.10,.372)(a);ss({c:K,edge:K,name:'SS',below:'427',ink:K})(a);}],'hundred-m1678':[ss()],
 '100-24559':[slotted],'100-26266-olds':[special({c:'#cdb768',line:'#c9b05c',sills:'#c9b05c',word:'#d8c67c'})],'100-20795-442':[special({c:GOLD,line:GOLD,sills:GOLD,word:'#a8842e'})],
 '100-54529':[gsx(true,W)],'100-29778-gsx':[gsx(false)],
 '100-b2277-green':[ss({S:S7,edge:W,name:'SS'})],'100-b2277-red':[ss({S:S7,edge:W,name:'SS'})],'100-57339':[ss({S:S7,h:-.185,c:K,edge:K,name:'SS',below:'454',ink:K})],'100-29778-chevelle':[ss({S:S7,h:-.185,edge:W,name:'SS',below:'454'})],
 'hundred-j2811':[goat(SILVER,SILVER)],'100-b2276-aqua':[goat(SILVER,K,true)],'100-b2276-black':[goat(SILVER,SILVER,true)],
 'hundred-m1679':[a=>a.both(()=>{a.line(SILVER,.022,[SN(.10),.672],[SN(4.62),.672]);a.line(K,.009,[SN(.10),.675],[SN(4.62),.675]);a.word('350',SN(.330),.590,.052,K,{slant:1});})],
 '100-24053':[redMonte],'100-20973-monte':[greenMonte],'100-26778-monte-purple':[purpleMonte],'100-26778-monte-yellow':[yellowMonte],
 '100-firebird-22055-green':[()=>{}],'100-56579-blue':[output],'100-56579-green':[output],
 '100-29691-firebird':[ta('#f1f0ea',W)],'100-29692-firebird':[ta(GOLD,GOLD)],'hundred-j2819':[ta('#2f74c4','#2f74c4')],
};
