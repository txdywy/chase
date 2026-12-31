// Actual 2020 Chase cards GJP00–07 and boxed GMK73/78, locked by exact physical SKU.
import {CARS as A} from './roadid-19a-data.js?v=2';
import {CARS as C} from './roadid-19c-data.js?v=2';
import {CARS as D} from './roadid-19d-data.js?v=2';
import {CARS as E} from './roadid-19e-data.js?v=2';
import {CARS as F} from './roadid-19f-data.js?v=2';
import {CARS as N} from './roadnft-s3-data.js?v=2';
import {idCoat} from './roadid-tools.js?v=1';
const roster=[[1300, "id-gjp00", "I1J", "GJP00", "Motosaurus", "Hot Wheels id: Chase Series (2020)", "https://www.hwcgarage.com/en/vehicle/motosaurus-2020-rose-gjp00", "https://idchecklist.com/motosaurus-2/", "https://idchecklist.com/wp-content/uploads/2020/02/2020-Motosaurus-Chase-1.jpg", "https://idchecklist.com/wp-content/uploads/2020/02/2020-Motosaurus-Chase-4.jpg"], [1301, "id-gjp01", "I1K", "GJP01", "Aston Martin One-77", "Hot Wheels id: Chase Series (2020)", "https://www.hwcgarage.com/en/vehicle/aston-martin-one-77-2020-rouge-gjp01", "https://idchecklist.com/aston-martin-one-77-2/", "https://idchecklist.com/wp-content/uploads/2020/05/2020-Aston-Martin-One-77-Chase-Blister-Card.jpg", "https://idchecklist.com/wp-content/uploads/2020/05/2020-Aston-Martin-One-77-Chase-2.jpg"], [1302, "id-gjp02", "I1L", "GJP02", "Time Attaxi", "Hot Wheels id: Chase Series (2020)", "https://www.hwcgarage.com/en/vehicle/time-attaxi-2020-orange-gjp02", "https://idchecklist.com/time-attaxi-2/", "https://idchecklist.com/wp-content/uploads/2020/02/2020-Time-Attaxi-Chase-7.jpg", "https://idchecklist.com/wp-content/uploads/2020/02/2020-Time-Attaxi-Chase-23.jpg"], [1303, "id-gjp03", "I1M", "GJP03", "TV Series Batmobile", "Hot Wheels id: Chase Series (2020)", "https://www.hwcgarage.com/en/vehicle/tv-series-batmobile-2020-noir-gjp03", "https://idchecklist.com/tv-series-batmobile-2/", "https://idchecklist.com/wp-content/uploads/2020/03/2020-TV-Series-Batmobile-Chase-International-Card.jpg", "https://idchecklist.com/wp-content/uploads/2020/03/2020-TV-Series-Batmobile-chase-1.jpg"], [1304, "id-gjp04", "I1N", "GJP04", "Night Shifter", "Hot Wheels id: Chase Series (2020)", "https://www.hwcgarage.com/en/vehicle/night-shifter-2020-noir-gjp04", "https://idchecklist.com/night-shifter-2/", "https://idchecklist.com/wp-content/uploads/2020/02/2020-Night-Shifter-Chase-7.jpg", "https://idchecklist.com/wp-content/uploads/2020/02/2020-Night-Shifter-Chase-1.jpg"], [1305, "id-gjp05", "I1O", "GJP05", "'70 Ford Escort RS1600", "Hot Wheels id: Chase Series (2020)", "https://www.hwcgarage.com/en/vehicle/70-ford-escort-rs1600-2020-orange-gjp05", "https://idchecklist.com/70-ford-escort-rs1600-2/", "https://idchecklist.com/wp-content/uploads/2020/02/2020-70-Ford-Escort-RS1600-Chase-8.jpg", "https://idchecklist.com/wp-content/uploads/2020/02/2020-70-Ford-Escort-RS1600-Chase-1.jpg"], [1306, "id-gjp06", "I1P", "GJP06", "Bone Shaker", "Hot Wheels id: Chase Series (2020)", "https://www.hwcgarage.com/en/vehicle/bone-shaker-2020-vert-gjp06", "https://idchecklist.com/bone-shaker-2/", "https://idchecklist.com/wp-content/uploads/2020/02/2020-Bone-Shaker-Chase-3.jpg", "https://idchecklist.com/wp-content/uploads/2020/02/2020-Bone-Shaker-Chase-1.jpg"], [1307, "id-gjp07", "I1Q", "GJP07", "'70 Dodge Charger R/T", "Hot Wheels id: Chase Series (2020)", "https://www.hwcgarage.com/en/vehicle/70-dodge-charger-rt-2020-bleu-gjp07", "https://idchecklist.com/70-dodge-charger-r-t-2/", "https://idchecklist.com/wp-content/uploads/2020/10/2021-70-Dodge-Charger-RT-Chase.jpg", "https://idchecklist.com/wp-content/uploads/2020/10/2021-70-Dodge-Charger-RT-Chase-7.jpg"], [1308, "id-gmk73", "I1R", "GMK73", "Tankful", "Hot Wheels id: Speed Rigs", "https://www.hwcgarage.com/en/vehicle/tankful-2020-rouge-gmk73", "https://idchecklist.com/tankful/", "https://idchecklist.com/wp-content/uploads/2020/04/2020-Tankful-5.jpg", "https://idchecklist.com/wp-content/uploads/2020/04/2020-Tankful-2.jpg"], [1309, "id-gmk78", "I1S", "GMK78", "'19 Acura NSX", "Hot Wheels id: HW Turbo", "https://www.hwcgarage.com/en/vehicle/19-acura-nsx-2020-orange-gmk78", "https://idchecklist.com/19-acura-nsx/", "https://idchecklist.com/wp-content/uploads/2020/04/2020-19-Acura-NSX-9.jpg", "https://idchecklist.com/wp-content/uploads/2020/04/19-Acura-NSX-1.jpg"]];
const old=[...A,...C,...D,...E,...F,...N];
const baseKeys=['id-fxb09','id-fxb07','id-fxb30','id-fxb25','id-fxb34','id-fxb41','id-fxb50','id-fxb03','id-fxb33','nft-hnv34'];
const colors=[
 ['#b83875','#e2bf31','粉红暴龙 · 蓝板金轮'],
 ['#8f1328','#dadddc','深红白纹 · Y形铬轮'],
 ['#b87523','#17191a','古铜出租 · 黑黄深碟'],
 ['#202c38','#d9dce0','午夜黑 · 红座双泡'],
 ['#24282e','#d3ac42','燃金暗夜 · 金铬引擎'],
 ['#c73810','#18191b','橙红拉力 · 53号'],
 ['#53a726','#1c2227','青绿骷髅 · 蓝胎'],
 ['#1c3d9c','#c8a14b','深蓝 HEMI · 白双纹'],
 ['#8d202b','#191a1d','红铬油罐 · Metro Fuel'],
 ['#b66a12','#191b1e','橙铜 NSX · 黑顶'],
];
export const CARS=roster.map(([id,key,code,physicalSku,name,group,cat,ref,p1,p2],i)=>{
 const base=old.find(c=>c.key===baseKeys[i]);
 const [paint,wheel]=colors[i];
 const dims=i===8?{length:5.80,width:2.18,height:2.37,wheelbase:3.58,trackF:1.82,trackR:1.82}:key==='id-gmk78'?{length:4.47,width:1.94,height:1.215,wheelbase:2.63,trackF:1.64,trackR:1.58}:base.dims;
 const sources=[['实体车型及完整照片',ref],['实体SKU目录',cat],['实体参考照片一',p1],['实体参考照片二',p2]];
 return {...base,id,key,code,sku:physicalSku,physicalSku,physicalEdition:physicalSku,idReleaseYear:2020,name:name+' · id',short:name,make:base.make.replace(/ · Hot Wheels NFT.*/, '')+(base.make.includes('Hot Wheels id')?'':' · Hot Wheels id'),series:'id 限定',collection:'Hot Wheels id 2020 / '+group+' · '+physicalSku,estimated:true,dims,ratios:base.ratios,paint,wheel,sources,
 ...(i===9?{year:2019,engine:'3.5 L 双涡轮增压 V6 混合动力 · 综合输出模拟'}:i===8?{year:2020}:{})};
});
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'ID'+c.id,finishes:[
 {name:c.physicalSku+' · '+colors[i][2],ink:c.paint,paint:c.paint,coat:idCoat('spectraflame'),art:1},
 {name:c.physicalSku+' · 模拟素色',ink:c.paint,paint:c.paint,coat:idCoat('spectraflame')},
 {name:c.physicalSku+' · 模拟钛银',ink:'#a0a4a6',paint:'#a0a4a6',coat:idCoat('metalflake')},
 {name:c.physicalSku+' · 模拟暗夜',ink:'#282c35',paint:'#282c35',coat:idCoat('spectraflame'),art:1}
]}]));
for(const f of PAINT['id-gjp00'].finishes.slice(0,2))f.coat=[0,.165,.096,0];
for(const f of PAINT['id-gjp01'].finishes.slice(0,2))f.coat=[0,.158,.091,0];
for(const f of PAINT['id-gjp02'].finishes.slice(0,2))f.coat=[0,.177,.105,0];
for(const f of PAINT['id-gjp03'].finishes.slice(0,2))f.coat=[0,.151,.091,0];
for(const f of PAINT['id-gjp04'].finishes.slice(0,2))f.coat=[0,.168,.091,0];
for(const f of PAINT['id-gjp05'].finishes.slice(0,2))f.coat=[0,.172,.096,0];
for(const f of PAINT['id-gjp06'].finishes.slice(0,2))f.coat=[0,.17,.094,0];
for(const f of PAINT['id-gjp07'].finishes.slice(0,2))f.coat=[0,.168,.096,0];
for(const f of PAINT['id-gmk73'].finishes.slice(0,2))f.coat=[0,.195,.104,0];
for(const f of PAINT['id-gmk78'].finishes.slice(0,2))f.coat=[0,.169,.091,0];
const W='#f1eee4',K='#15161a',B='#237bb9',Y='#e9c13b',G='#9cba44',R='#d63c23',Aq='#b3dcd2',O='#f29530';
const id=(a,z,y,c=W)=>{a.word('HW',z,y+.048,.052,c,{slant:1});a.word('id',z+.10,y,.075,c);};
const diamond=(a,z,y,c)=>a.fill(c,[z-.11,y],[z,y+.056],[z+.13,y],[z,y-.05]);
export const ART={
 'id-gjp00':[a=>{a.both(()=>{for(let i=0;i<6;i++){const z=-.9+i*.33;a.fill(B,[z-.16,.88],[z+.08,1.14],[z+.17,1.10],[z+.06,.77],[z-.02,.72]);a.disc(i%2?Y:G,z,.90+(i%3)*.045,.055);a.disc(B,z+.09,.67+(i%2)*.06,.079);a.disc(i%2?G:Y,z+.09,.67+(i%2)*.06,.062);}id(a,.37,.59,W);});}],
 'id-gjp01':[a=>{a.top(()=>{for(const x of [-.16,.16])a.line(W,.15,[-2.15,x],[-1.0,x],[-.10,x],[.3,x],[2.11,x]);for(const x of [-.264,.264])a.line(W,.009,[-2.15,x],[2.11,x]);a.line(K,.018,[-2.1,0],[2.11,0]);id(a,.94,.02,W);});}],
 'id-gjp02':[a=>{a.both(()=>{if(a.flipped())a.fill(K,[.05,.35],[.83,.36],[.99,.93],[.08,.93]);for(let j=0;j<7;j++)for(let k=0;k<2;k++)a.fill((j+k)%2?Y:K,[.38+j*.14,.67+k*.075],[.52+j*.14,.67+k*.075],[.52+j*.14,.745+k*.075],[.38+j*.14,.745+k*.075]);a.disc(K,-.23,.66,.181);a.disc(W,-.23,.66,.161);a.word('TUNED',-.23,.72,.048,K);a.word('TAXI',-.23,.66,.12,K,{slant:1});a.word('24/7',-.23,.57,.053,K);id(a,.95,.93,K);});a.top(()=>a.word('TAXI',.0,0,.11,Y));a.tail(()=>{a.fill(Y,[-.205,.576],[.205,.576],[.205,.709],[-.205,.709]);a.word('24/7',0,.645,.084,K)});}],
 'id-gjp03':[a=>{const bat=(x,y)=>a.fill(R,[x-.18,y+.06],[x-.105,y+.035],[x-.05,y+.08],[x-.03,y+.015],[x,y+.04],[x+.03,y+.015],[x+.05,y+.08],[x+.105,y+.035],[x+.18,y+.06],[x+.09,y-.045],[x,y-.025],[x-.09,y-.045]);a.both(()=>{a.line(R,.022,[-2.74,.48],[-1.55,.44],[-.35,.44],[1.55,.48],[2.75,.64]);a.disc(R,0,.642,.191);a.disc(K,0,.642,.173);bat(0,.64);});a.top(()=>{bat(-1.66,0);for(const x of [-.73,.73])a.line(R,.018,[-2.3,x],[2.2,x]);});}],
 'id-gjp04':[a=>{a.both(()=>{for(let k=0;k<5;k++)a.fill(k%2?'#2587bf':'#3d6178',[-1.73+k*.18,.70],[-1.48+k*.18,.83],[-1.10+k*.18,.50],[-1.27+k*.18,.44]);a.fill(R,[-.66,.68],[1.17,.74],[.70,.37],[-.39,.40]);a.line(Y,.012,[-.58,.691],[1.105,.747],[.714,.389]);a.word('HOT WHEELS',.126,.566,.138,Y,{slant:1});id(a,.79,.83,B);});a.top(()=>{a.fill(R,[-.42,-.56],[.6,-.56],[.6,.56],[-.42,.56]);a.word('HOT',.08,0,.22,Y,{slant:1});});}],
 'id-gjp05':[a=>{const at=(x,y)=>[x-1.785,y];a.both(()=>{
  // a bolt in black, mint and white: down from the end of the roof, across the quarter and forward along the foot of the door
  a.fill(K,at(2.86,1.34),at(3.06,1.10),at(2.94,.98),at(2.98,.90),at(2.50,.40),at(2.56,.24),at(1.60,.24),at(1.75,.30),at(2.38,.34),at(2.30,.58),at(2.64,.92),at(2.80,1.20),at(2.72,1.34));
  a.fill(Aq,at(2.60,1.34),at(2.74,1.34),at(2.82,1.16),at(2.72,1.10));a.fill(Aq,at(2.44,.90),at(2.64,.90),at(2.34,.57),at(2.44,.42),at(1.80,.32),at(1.66,.33),at(2.24,.48),at(2.20,.60));
  a.fill(W,at(2.26,.90),at(2.44,.90),at(2.20,.60),at(2.24,.48),at(1.66,.33),at(2.06,.50),at(2.04,.58));
  a.fill(K,at(1.20,.36),at(1.52,.36),at(1.52,.76),at(1.20,.76));a.fill(W,at(1.215,.375),at(1.505,.375),at(1.505,.745),at(1.215,.745));a.fill(K,at(1.245,.42),at(1.475,.42),at(1.475,.65),at(1.245,.65));
  a.word('RALLY',-.425,.697,.044,K);a.word('53',-.425,.535,.125,Y);a.word('BAJA BLAZERS',.06,.725,.040,W);a.word('FORD',-.835,.755,.036,W);id(a,1.72,.72,W);});
  a.top(()=>{a.line(W,.075,[-1.74,-.13],[-.70,-.06]);a.line(Aq,.055,[-1.74,-.205],[-.70,-.135]);a.word('53',-1.10,.27,.12,W);});}],
 'id-gjp06':[a=>{a.both(()=>{a.fill(K,[-.84,.39],[.83,.39],[.83,.88],[-.84,.87]);for(let j=0;j<8;j++)for(let k=0;k<3;k++)a.disc([R,Y,O][(j+k)%3],-.72+j*.18,.45+k*.10,.027);a.word('BONE',.037,.74,.151,W,{slant:1});a.disc(Y,.32,.50,.104);a.disc(R,.32,.50,.09);a.disc(K,.30,.526,.024);a.disc(K,.35,.526,.024);a.line(K,.017,[.31,.45],[.36,.45]);a.line(Y,.009,[-.7,.397],[.735,.397]);id(a,.58,.62,W);});a.top(()=>{for(let j=0;j<4;j++)a.fill(O,[-1.38+j*.16,-.15],[-1.14+j*.16,.12],[-1.39+j*.16,.21]);});}],
 'id-gjp07':[a=>{a.top(()=>{for(const x of [-.26,.26])a.line(W,.23,[-.55,x],[.59,x],[.97,x],[2.36,x]);});a.both(()=>{for(const [j,c] of [B,R,Y,W].entries())a.line(c,.034,[-2.47,.55+j*.038],[-.15,.55+j*.038],[.55,.56+j*.038]);a.fill(W,[1.18,.36],[1.91,.48],[2.38,.80],[1.22,.86]);a.disc(K,2.04,.70,.115);a.disc(Y,2.04,.70,.103);a.word('MOPAR',2.04,.70,.052,K);a.word('HEMI',-.19,.442,.088,W);a.word('426',.84,.45,.065,W);a.word('R/T',1.12,.57,.065,R);id(a,.242,.428,W);});}],
 'id-gmk73':[a=>{a.both(()=>{a.line(W,.045,[-2.72,.67],[-1.0,.67],[2.77,.67]);a.word('HW TRANSPORT',-2.06,.996,.067,W);id(a,-2.0,.827,W);});}],
 'id-gmk78':[a=>{a.both(()=>id(a,-.60,.560,'#dfd8ca'));a.tail(()=>a.word('NSX',.56,.640,.055,W,{slant:1}));}]
};
