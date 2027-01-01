import {studio} from './roadconv-kit.js?v=2';
// Designer physical releases remain separate from RLC, NFT, Elite 64 and
// convention editions. Same-casting paint variants are unique physical SKU
// only when separately released. Sources are original manufacturer images.
const pg='designer-hph63',copper='#d87527';
export const DESIGNER_CARS=[{id:5000,key:pg,code:'PG3',name:'Paul George Circle Tracker #13 · Designer',short:'Circle Tracker PG-13',make:'Hot Wheels · Nike / Paul George',year:2022,designerReleaseYear:2022,physicalSku:'HPH63',sku:'HPH63',physicalEdition:'designer-2022-HPH63',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / PAUL GEORGE / HPH63',engine:'虚构 V8 场地赛车（模拟）',layout:'前置后驱',drive:'RWD',gearbox:'5 速序列式',gears:5,shift:.24,ps:520,kw:382,nm:570,kg:1520,zero100:4.2,vmax:290,rpm:{power:[6500,6900],torque:[4400,5200]},dims:{length:4.77,width:2.08,height:1.385,wheelbase:2.80,trackF:1.67,trackR:1.67},tyres:{front:'285/50 R18',rear:'315/45 R19',rimF:18,rimR:19},est:{lat:1.08,brake:1.08,down:.12,redline:7300,front:.53},paint:copper,trim:'#15151c',wheel:'#22232a',estimated:true,sources:[['Mattel · HPH63 官方六视图与规格','https://creations.mattel.com/products/paul-george-hot-wheels-circle-tracker-hph63'],['Mattel · Nike x Hot Wheels x Paul George','https://creations.mattel.com/pages/mc-drop-nike-hot-wheels-paul-george']],dimensionNote:'独立联名实体车型；外形、蓝铜漆、左右异图、前橙白后黑红轮及棋盘格来自官方图片。玩具没有公开车辆动力，模拟参数为设计估算。'}];
export const DESIGNER_PAINT={[pg]:{id:5000,number:'HPH63',finishes:[{name:'铜橙蓝火焰 · HPH63 实体原版',ink:copper,paint:copper,coat:[.28,.26,.15,0],art:1},{name:'PG 铜橙净漆（模拟）',ink:copper,paint:copper,coat:[.28,.26,.15,0]},{name:'PG 石墨（模拟）',ink:'#363942',paint:'#363942',coat:[.18,.27,.15,0]}]}};
const white='#f4f0e9',red='#e24730',blue='#08a7d8',navy='#132134',orange='#e96a28',yellow='#ffec56',black='#17151b';
function stripe(a,z,ink,d0,d1,y0,y1){a.fill(ink,[z(d0),y0],[z(d0+.24),y0+.015,z(d1-.35),y1+.025,z(d1),y1],[z(d1),y1-.13],[z(d1-.25),y1-.13,z(d0+.25),y0-.12,z(d0),y0-.14]);}
// Draw the stock asymmetric graphics from the verified two sides. Typeface
// and mark silhouettes are independently redrawn, not copied reference pixels.
const pgArt=a=>{const z=d=>d-2.24;
 a.both(()=>{
  const band=a.c.createLinearGradient(a.X(z(.74)),0,a.X(z(4.54)),0);band.addColorStop(0,'#02a5dc');band.addColorStop(.48,'#0ea2d2');band.addColorStop(1,'#c06b4d');
  a.fill(band,[z(.67),.55],[z(1.04),.69,z(1.94),.82,z(2.94),.85],[z(4.43),.74],[z(4.43),.41],[z(3.26),.44,z(1.71),.36,z(.66),.29]);
  a.fill(red,[z(1.25),.32],[z(2.17),.28,z(2.85),.46,z(3.23),.44],[z(4.37),.42],[z(4.42),.28],[z(3.37),.27],[z(2.74),.24,z(1.94),.20,z(1.25),.17]);
  a.fill(white,[z(.10),.19],[z(1.32),.19],[z(1.65),.19],[z(2.81),.21],[z(3.21),.25],[z(3.48),.28],[z(4.55),.23],[z(4.55),.11],[z(.10),.11]);
  // The large 13 and the yellow flame occupy opposite doors.
  if(!a.flipped()){
   a.fill(red,[z(1.32),.324],[z(1.45),.59,z(1.78),.59,z(1.92),.342],[z(1.54),.28]);
   for(const d of [1.53,1.63,1.73])a.disc(navy,z(d),.423,.019);
   for(const d of [2.54,2.77]){
    a.fill(navy,[z(d-.18),.48],[z(d+.25),.53,z(d+.04),.76,z(d+.46),.799],[z(d+.14),.58,z(d+.36),.5,z(d-.18),.48]);
    a.fill(yellow,[z(d-.08),.51],[z(d+.21),.57,z(d+.08),.69,z(d+.34),.748],[z(d+.10),.57,z(d+.31),.55,z(d-.08),.51]);
   }
   for(const [h,col] of [[.509,navy],[.473,'#b83232'],[.431,white]])a.word('13',z(2.285),.555,h,col,{slant:1,squash:.81});
  }else{
   // Nested cubic outlines preserve the curved heel and trailing tongues.
   for(const [k,col] of [[1,navy],[.87,red],[.72,yellow]]){
    const path=[[2.03,.736],[1.88,.385,2.052,.304,2.39,.406],[2.88,.56,3.13,.735,3.386,.786],[3.221,.805,3.171,.769,3.124,.756],[3.176,.806,3.209,.828,3.29,.839],[3.033,.845,3.05,.69,2.86,.704],[2.919,.722,2.966,.79,2.976,.813],[2.81,.729,2.758,.647,2.64,.663],[2.68,.68,2.721,.714,2.748,.76],[2.48,.654,2.175,.426,2.03,.736]];
    a.fill(col,...path.map(row=>row.map((v,i)=>i%2?.596+(v-.596)*k:z(2.49+(v-2.49)*k))));
   }
  }
  a.fill(black,[z(3.95),.56],[z(4.24),.79,z(4.45),.74,z(4.56),.61],[z(4.56),.43],[z(4.20),.40,z(4.01),.43,z(3.95),.56]);
  a.fill(red,[z(4.02),.54],[z(4.17),.50],[z(4.43),.65],[z(4.25),.48,z(4.19),.46,z(4.02),.54]);
  a.fill(black,[z(1.271),.159],[z(1.271),.298],[z(1.469),.159],[z(1.469),.298]);
  const d=a.flipped()?1.634:4.02;
  a.fill(red,[z(d-.35),.613],[z(d-.16),.54,z(d+.18),.674,z(d+.375),.705],[z(d+.106),.71,z(d-.021),.835,z(d-.35),.613]);
  a.word('HOT WHEELS',z(d),.655,.074,yellow,{squash:.85,slant:1});
 });
 a.top(()=>{
  const fade=a.c.createLinearGradient(a.X(z(.17)),0,a.X(z(1.43)),0);
  fade.addColorStop(0,'#10b8f3');fade.addColorStop(.76,'#44b8e1');fade.addColorStop(1,'#b57e62');
  a.fill(fade,[z(-.05),-.91],[z(1.45),-.91],[z(1.45),.91],[z(-.05),.91]);
  // Copper flames taper into the blue nose with hooked secondary tips.
  for(const sign of [-1,1])for(let j=0;j<3;j++){
   const x=sign*(.145+j*.285),tip=[.32,.53,.324][j];
   for(const [k,col] of [[1,navy],[.80,orange],[.60,'#c66b2c']]){
    const path=[[1.418,-.142],[1.24,-.135,1.16,.008,1.01,-.014],[.87,-.048,.812,-.136,.66,-.105],[.82,-.095,.83,.012,.761,.018],[.617,.046,tip+.09,-.099,tip,-.026],[tip+.15,-.04,.634,.152,.857,.089],[1.08,.031,1.044,.133,1.418,.142]];
    a.fill(col,...path.map(row=>row.map((v,i)=>i%2?x+sign*v*k:z(v+(1-k)*.12))));
   }
  }
  a.fill(black,[z(.205),-.15],[z(.344),-.15],[z(.205),.15],[z(.344),.15]);
  a.fill(black,[z(2.0),-.57],[z(2.88),-.57],[z(2.88),.57],[z(2.0),.57]);
  for(let i=0;i<5;i++)for(let j=0;j<6;j++)if((i+j)%2===0){const d=2.03+i*.166,x=-.54+j*.18;a.fill(white,[z(d),x],[z(d+.166),x],[z(d+.166),x+.18],[z(d),x+.18]);}
  a.fill(red,[z(2.30),-.553],[z(2.71),-.20,z(2.32),.18,z(2.55),.56],[z(2.11),.23,z(2.51),-.12,z(2.30),-.553]);
  a.word('HOT WHEELS',z(2.43),0,.123,yellow,{turn:Math.PI/2,slant:1,squash:.95});
 });
 a.tail(()=>{
  a.fill(black,[-.44,.574],[-.46,.438,-.36,.48,-.115,.573],[-.315,.531,-.408,.473,-.44,.574]);
  a.word('13',.182,.548,.217,navy,{slant:1});a.word('13',.182,.548,.191,white,{slant:1});
 });
};
export const DESIGNER_ART={[pg]:[pgArt]};
export const CARS=DESIGNER_CARS;

const love='designer-hny48',cream='#f1eee5';
DESIGNER_CARS.push({id:5001,key:love,code:'LOV',name:'Cey Adams LOVE 70’s Van · Designer',short:'LOVE 70’s Van',make:'Hot Wheels · Cey Adams',year:1974,designerReleaseYear:2022,physicalSku:'HNY48',sku:'HNY48',physicalEdition:'designer-2022-HNY48',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / CEY ADAMS / HNY48',engine:'复古 V8 厢式车（模拟）',layout:'前置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.34,ps:220,kw:162,nm:380,kg:1950,zero100:10.0,vmax:165,ratios:{gears:[3.5,2.05,1.4,1],final:4.5},rpm:{power:[4500,4800],torque:[2400,3000]},dims:{length:5.25,width:2.08,height:2.24,wheelbase:3.36,trackF:1.58,trackR:1.65},tyres:{front:'235/65 R18',rear:'285/60 R20',rimF:18,rimR:20},est:{lat:.72,brake:.82,down:0,redline:5600,front:.56},paint:cream,trim:'#303036',wheel:'#c3c5c2',estimated:true,sources:[['Mattel · Cey Adams LOVE Van 官方十视图','https://creations.mattel.com/products/hot-wheels-cey-adams-love-70s-van-hny48'],['Mattel · Hot Wheels x Cey Adams','https://creations.mattel.com/pages/mc-drop-hot-wheels-cey-adams']],dimensionNote:'独立联名实物，白珍珠漆、粉红放射纹、手绘 LOVE 元素、后门艺术署名和粉红轮圈；无已证实可开件。游戏驾驶参数为估算。'});
DESIGNER_PAINT[love]={id:5001,number:'LOVE',finishes:[{name:'LOVE 白粉蓝 · HNY48 实体原版',ink:cream,paint:cream,coat:[-1,.34,.17,0],art:1},{name:'LOVE 珍珠白净漆（模拟）',ink:cream,paint:cream,coat:[-1,.34,.17,0]},{name:'LOVE 石墨（模拟）',ink:'#3c3943',paint:'#3c3943',coat:[.15,.27,.13,0]}]};
DESIGNER_ART[love]=[a=>{
 const z=d=>d-2.56,P='#eb3471',pink='#f1a3c2',cyan='#71dbe5',blue='#1747a6',dark='#17266e',pale='#f4f1e6';
 a.both(()=>{
  // Radial panel background, from pink edge rays to the large cream/blue logo.
  const grad=a.c.createLinearGradient(0,a.Y(.37),0,a.Y(2.12));
  grad.addColorStop(0,'#c92361');grad.addColorStop(.46,'#ef8bb3');grad.addColorStop(.85,'#f9d7e4');grad.addColorStop(1,'#f7edf3');
  const ox=z(2.75),oy=.62;
  for(let i=-2;i<18;i++){
   const angle=i*Math.PI/16,q=angle+.129;
   a.fill(grad,[ox,oy],...[angle,q].map(t=>[ox+3.64*Math.cos(t),oy+3.8*Math.sin(t)]));
  }
  const X=d=>z(2.712+(a.flipped()?-1:1)*(d-2.79)*.907);
  // Bold red boundary of the central mural; distinct high central curl.
  a.fill(P,[X(1.66),.26],[X(1.57),.68,X(1.73),1.01,X(1.52),1.24],[X(1.93),1.41],[X(2.17),1.43,X(2.20),1.64,X(2.45),1.62],[X(2.35),1.87,X(2.54),2.07,X(2.84),2.09],[X(3.23),2.18,X(3.52),1.96,X(3.47),1.66],[X(3.62),1.58,X(3.81),1.60,X(3.92),1.35],[X(4.02),1.03],[X(4.07),.30]);
  a.fill(cyan,[X(1.79),.36],[X(1.75),.69,X(1.88),.97,X(1.70),1.20],[X(2.11),1.36],[X(2.40),1.45,X(2.50),1.58,X(2.61),1.53],[X(2.60),1.82,X(2.77),2.01,X(3.02),2.02],[X(3.32),2.02,X(3.39),1.75,X(3.28),1.56],[X(3.66),1.48],[X(3.94),.35]);
  // The cobalt fan at the bottom of the mural, with four navy trailing shadows.
  a.fill(blue,[X(1.83),.37],[X(2.20),.71,X(3.18),.98,X(3.84),.76],[X(3.95),.36]);
  for(const [d,u,y] of [[1.96,2.48,1.23],[2.30,2.75,1.47],[2.88,3.06,1.66],[3.35,3.32,1.38]])a.fill(dark,[X(d),y],[X(u),.33],[X(u+.11),.33],[X(d+.14),y-.02]);
  // Cream lettering curls into the cyan highlights and deep blue extrusions.
  a.fill(dark,[X(1.91),1.286],[X(2.28),1.33],[X(2.11),1.05,X(2.27),1.016,X(2.52),1.05],[X(2.34),.83],[X(1.91),.68]);
  a.fill(pale,[X(1.77),1.213],[X(2.07),1.22,X(1.901),.974,X(1.92),.742],[X(2.135),.937,X(2.39),.993,X(2.586),1.007],[X(2.49),1.139],[X(2.186),1.007,X(2.081),1.078,X(2.207),1.295],[X(1.77),1.291]);
  a.disc(dark,X(2.473),1.257,.344);a.disc(pale,X(2.49),1.285,.311);
  a.fill(cyan,[X(2.228),1.364],[X(2.4),1.612,X(2.751),1.485,X(2.701),1.269],[X(2.622),1.07,X(2.318),1.037,X(2.228),1.364]);
  a.fill(dark,[X(2.354),1.391],[X(2.32),1.226,X(2.598),1.185,X(2.604),1.364],[X(2.604),1.491,X(2.435),1.489,X(2.458),1.393],[X(2.428),1.341,X(2.388),1.343,X(2.354),1.391]);
  a.fill(dark,[X(2.68),1.434],[X(2.85),1.322],[X(2.695),1.95,X(3.344),2.055,X(3.36),1.683],[X(3.438),1.405,X(3.048),1.356,X(3.051),.819],[X(2.84),.94]);
  a.fill(pale,[X(2.68),1.361],[X(2.869),1.32,X(2.89),1.199,X(2.909),.988],[X(3.039),1.4,X(3.529),1.547,X(3.294),1.879],[X(3.121),2.097,X(2.738),1.938,X(2.785),1.692],[X(2.821),1.505,X(3.033),1.445,X(3.033),1.601],[X(3.008),1.682,X(2.941),1.61,X(2.903),1.579],[X(2.907),1.393,X(2.804),1.5,X(2.68),1.361]);
  a.fill(cyan,[X(2.819),1.78],[X(2.78),1.57,X(3.04),1.50,X(3.02),1.673],[X(3.208),1.536,X(2.794),1.371,X(2.925),1.093],[X(2.962),1.34,X(3.39),1.61,X(3.28),1.812],[X(3.262),1.59,X(2.966),1.436,X(2.819),1.78]);
  a.fill(dark,[X(2.798),1.674],[X(2.857),1.492,X(3.05),1.507,X(2.988),1.646],[X(3.057),1.73,X(3.147),1.585,X(3.077),1.518],[X(3.018),1.438,X(2.9),1.37,X(2.895),1.326],[X(2.92),1.518,X(2.816),1.497,X(2.798),1.674]);
  a.fill(dark,[X(3.421),1.514],[X(3.762),1.383],[X(3.716),1.187],[X(3.524),1.304],[X(3.525),1.136],[X(3.71),1.065],[X(3.618),.999],[X(3.348),1.065]);
  a.fill(pale,[X(3.437),1.49],[X(3.334),1.321,X(3.16),1.234,X(3.115),.978],[X(3.42),.972,X(3.713),.788,X(3.916),.587],[X(3.763),.87,X(3.602),.965,X(3.575),1.125],[X(3.746),1.038],[X(3.68),1.197],[X(3.533),1.244],[X(3.571),1.342],[X(3.76),1.262],[X(3.724),1.431]);
 });
 a.top(()=>{
  for(const dir of [-1,1]){
   a.line('#ec70a4',.014,[z(.22),dir*.76],[z(.28),dir*.51,z(.48),dir*.12,z(.323),dir*.114],[z(.18),dir*.104,z(.385),dir*.361,z(.518),dir*.399]);
   a.line('#1ac9de',.016,[z(.154),dir*.68],[z(.21),dir*.206,z(.458),dir*.356,z(.305),dir*.05],[z(.58),dir*.137]);
   const edge=a.c.createLinearGradient(a.X(z(1.51)),0,a.X(z(4.69)),0);
   edge.addColorStop(0,'#bdeaf7');edge.addColorStop(.65,'#d4d8ef');edge.addColorStop(1,P);
   a.line(edge,.074,[z(1.51),dir*.791],[z(4.69),dir*.791]);
  }
 });
 a.tail(()=>{
  const tag='#ce1655';
  a.line(tag,.045,[.014,1.626],[-.33,2.116,-.608,1.209,-.254,1.237],[-.167,1.243,-.092,1.341,-.042,1.401]);
  a.line(tag,.041,[-.195,1.38],[.035,1.198,.145,1.62,-.038,1.509],[-.246,1.381,.039,1.165,.154,1.492]);
  a.line(tag,.047,[.117,1.617],[.137,1.121,.451,1.505,.419,1.795],[.289,1.545,.144,.793,.414,.921],[.729,1.104,.065,1.26,-.241,1.056],[-.091,1.015,.25,.83,.413,.796]);
  for(const x of [-.56,-.492,.513,.585])a.line(tag,.032,[x,1.811],[x+.045,1.672]);
  a.word('HOT WHEELS',-.47,.62,.075,'#1b245e',{slant:1});a.word('MATTEL CREATIONS',.413,.61,.059,'#1b245e',{squash:.91});
 });
}];

const deora='designer-hjv83',ice='#bde7e8',coolBlue='#159dcf';
DESIGNER_CARS.push({id:5002,key:deora,code:'SW2',name:'Sean Wotherspoon × adidas Deora II · Designer',short:'Deora II Color Shifters',make:'Hot Wheels · Sean Wotherspoon / adidas',year:1999,designerReleaseYear:2022,physicalSku:'HJV83',sku:'HJV83',physicalEdition:'designer-2022-HJV83',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / SW × ADIDAS / HJV83',engine:'虚构中置 V8 概念车（模拟）',layout:'中置后驱',drive:'RWD',gearbox:'4 速自动',gears:4,shift:.28,ps:320,kw:235,nm:400,kg:1450,zero100:6.0,vmax:222,rpm:{power:[6000,6000],torque:[4400,4400]},dims:{length:4.46,width:1.96,height:1.50,wheelbase:2.84,trackF:1.56,trackR:1.56},tyres:{front:'245/62 R17',rear:'245/62 R17',rimF:17,rimR:17},est:{lat:.9,brake:.88,down:0,redline:6600,front:.46},paint:ice,trim:'#28123d',wheel:'#b6a631',estimated:true,sources:[['Mattel · Sean Wotherspoon x adidas Deora II 官方七视图','https://creations.mattel.com/products/sean-wotherspoon-adidas-hot-wheels-deora-ii-vehicle-hjv83'],['Mattel · 变色实体联名说明','https://creations.mattel.com/pages/mc-drop-sean-wotherspoon-adidas-hot-wheels']],dimensionNote:'Color Shifters 蓝白与全蓝两个真实变色状态，黄胎蓝圈、紫色玻璃与固定冲浪板。两个状态同一实物 SKU，不重复计数；未知温度阈值，不虚构数值。'});
DESIGNER_PAINT[deora]={id:5002,number:'SW',finishes:[{name:'SW 冰白蓝 · HJV83 实体变色状态',ink:ice,paint:ice,coat:[-1,.32,.18,0],art:1},{name:'SW 全蓝 · HJV83 实体变色状态',ink:coolBlue,paint:coolBlue,coat:[-1,.32,.18,0],art:2},{name:'SW 珍珠白净漆（模拟）',ink:'#edf3f1',paint:'#edf3f1',coat:[-1,.30,.18,0]}]};
const peace=(a,x,y,r,c,w=.018)=>{const pts=Array.from({length:31},(_,i)=>{const q=i*2*Math.PI/30;return [x+r*Math.cos(q),y+r*Math.sin(q)];});a.line(c,w,...pts);a.line(c,w,[x,y+r],[x,y-r]);a.line(c,w,[x,y],[x-.70*r,y-.70*r]);a.line(c,w,[x,y],[x+.70*r,y-.70*r]);};
const flower=(a,x,y,r,c)=>{for(let j=0;j<5;j++){const q=j*2*Math.PI/5;a.disc(c,x+Math.cos(q)*r*.60,y+Math.sin(q)*r*.60,r*.42);}a.disc('#f4eeca',x,y,r*.23);};
const deoraArt=allBlue=>a=>{
 const z=d=>d-2.35,cols=allBlue?['#d4e3f0','#60c4e9','#ffa7c4','#ffe19a','#cbddeb']:['#0763a5','#139ed4','#f596a5','#eac047','#93d4de'];
 const globe=(x,y,r,c)=>{
  const loop=k=>Array.from({length:41},(_,j)=>[x+r*k*Math.cos(j*Math.PI/20),y+r*Math.sin(j*Math.PI/20)]);
  for(const k of [1,.49])a.line(c,r*.105,...loop(k));
  for(const k of [-.48,0,.48]){const w=r*Math.sqrt(1-k*k);a.line(c,r*.086,[x-w,y+r*k],[x+w,y+r*k]);}
 };
 const stamp=(x,y,r,i,c=cols[i%5])=>{
  if(i===0)globe(x,y,r,c);
  else if(i===2)flower(a,x,y,r,c);
  else peace(a,x,y,r,c,Math.max(.014,r*.12));
 };
 const wash=(d0,d1)=>{
  const g=a.c.createLinearGradient(a.X(z(d0)),0,a.X(z(d1)),0);
  for(const [t,c] of (allBlue?[[0,'#0c8cbd'],[.54,'#077fb4'],[1,'#087cae']]:[[0,'#f1f4e6'],[.31,'#e0f1e8'],[.59,'#bce8ed'],[.85,'#4db9da'],[1,'#13a3cf']]))g.addColorStop(t,c);
  return g;
 };
 a.both(()=>{
  a.fill(wash(.12,4.32),[z(0),.12],[z(0),1.55],[z(4.46),1.55],[z(4.46),.12]);
  // Fixed photo landmarks on both flanks: globe above intake, flower next
  // to the front arch and an oversized fine peace wheel in the centre.
  for(const [d,y,r,i] of [[.08,.43,.155,4],[.26,.69,.178,2],[.28,.91,.148,0],[.64,.85,.106,2],[1.02,.91,.236,1],[1.35,.67,.169,2],[1.474,.392,.13,0],[1.68,.89,.171,4],[1.79,.24,.165,2],[2.81,.93,.275,0],[3.11,.415,.17,3],[3.327,.805,.205,2],[3.57,.959,.152,1],[3.94,.833,.138,4],[4.235,.558,.12,1],[4.37,.36,.146,2]])stamp(z(d),y,r,i);
  const c=allBlue?'#e3ede8':'#edf6ed';
  peace(a,z(2.335),.535,.37,c,.024);
  a.line(c,.018,[z(1.967),.49],[z(1.901),.16,z(2.37),.155,z(2.60),.274],[z(2.922),.51,z(2.53),.934,z(2.217),.907],[z(1.96),.873,z(1.866),.61,z(2.05),.362]);
  a.fill(cols[3],[z(2.81),.218],[z(2.88),.451,z(3.12),.549,z(3.22),.456],[z(3.17),.32,z(2.935),.257,z(2.81),.218]);
  a.fill(cols[1],[z(1.208),.21],[z(1.244),.393,z(1.418),.537,z(1.64),.517],[z(1.41),.455,z(1.35),.286,z(1.208),.21]);
 });
 a.top(()=>{
  a.fill(wash(.12,4.32),[z(0),-.99],[z(4.46),-.99],[z(4.46),.99],[z(0),.99]);
  for(const [d,x,r,i] of [[.86,.26,.236,4],[1.16,-.24,.208,2],[1.55,.22,.248,1],[1.89,-.23,.165,0],[2.09,.45,.188,2],[2.33,-.5,.179,3],[2.97,.47,.22,0],[3.246,-.47,.238,2],[3.6,.16,.213,1],[3.86,-.37,.185,4],[4.071,.39,.176,2]])stamp(z(d),x,r,i);
  peace(a,z(2.59),0,.489,'#e8f3ef',.034);
  a.word('adidas',z(4.061),0,.112,allBlue?'#e2eee8':'#19244a',{turn:-Math.PI/2});
 });
 // Two separate projections on the same atlas row keep the globe centred
 // above the nose grille without repeating it across the tail.
 a.tail(()=>{
  for(const s of [-1,1]){
   stamp(1.22+s*.62,.604,.183,1);stamp(1.22+s*.54,.364,.121,2);
   stamp(1.22+s*.30,.248,.102,3);stamp(-1.22+s*.572,.628,.225,1);
   stamp(-1.22+s*.31,.76,.16,2);
  }
  globe(1.22,.778,.291,cols[0]);
  peace(a,-1.22,.671,.195,cols[4],.023);
 });
};
DESIGNER_ART[deora]=[deoraArt(false),deoraArt(true)];

const rtj='designer-htt70',rtjBlack='#17151a';
DESIGNER_CARS.push({id:5003,key:rtj,code:'RTJ',name:'别克 Regal GNX · Run The Jewels × Volcom · Designer',short:'1987 Buick GNX RTJ',make:'Buick · Run The Jewels / Volcom',year:1987,designerReleaseYear:2023,physicalSku:'HTT70',sku:'HTT70',physicalEdition:'designer-2023-HTT70',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / RTJ × VOLCOM / HTT70',engine:'3.8 L 涡轮 V6（模拟估算）',layout:'前置后驱',drive:'RWD',gearbox:'4 速自动',gears:4,shift:.36,ps:280,kw:206,nm:488,kg:1630,zero100:5.5,vmax:216,ratios:{gears:[2.74,1.57,1,.67],final:4.10},rpm:{power:[4300,4650],torque:[2600,3250]},dims:{length:4.88,width:1.88,height:1.38,wheelbase:2.75,trackF:1.55,trackR:1.56},tyres:{front:'245/50 R17',rear:'255/50 R17',rimF:17,rimR:17},est:{lat:.86,brake:.92,down:0,redline:5600,front:.55},paint:rtjBlack,trim:'#1c1a1e',wheel:'#d39b91',estimated:true,open:{name:['打开发动机盖','合上发动机盖'],view:1,angle:.95,shot:{a:.67,R:8.3,h:3.6,y:.87,z:-.8}},sources:[['Mattel · HTT70 官方实体规格及15图','https://creations.mattel.com/products/hot-wheels-x-run-the-jewels-x-volcom-87-buick-regal-gnx-htt70'],['RTJ 官方联名信息','https://runthejewels.com/products/rtj-hotwheels'],['HWC Newsletter · 2023独立实体款号','https://catalog.hwcollectorsnews.com/Castings/Details/cec6d0af-08f1-4519-9837-f6698439c157']],dimensionNote:'2023 HTT70 黑漆（官方照片红灯环境不是红漆）、玫瑰金十辐轮、合作图标、自定前后车牌，官方明确可开机盖；照片未展示开盖角度，铰点与发动机内部为参考原车型的模拟。游戏尺寸与动力均为估算。'});
DESIGNER_PAINT[rtj]={id:5003,number:'RTJ',finishes:[{name:'RTJ × Volcom 黑漆玫瑰金 · HTT70 实体版',ink:rtjBlack,paint:rtjBlack,coat:[-1,.16,.20,0],art:1},{name:'GNX 黑净漆（模拟）',ink:rtjBlack,paint:rtjBlack,coat:[-1,.17,.19,0]},{name:'GNX 暗银（模拟）',ink:'#404045',paint:'#404045',coat:[.12,.24,.15,0]}]};
DESIGNER_ART[rtj]=[a=>{
 const z=d=>d-2.195,c='#d7c6c6',gold='#cda54d';
 const star=(x,y)=>{
  for(let j=0;j<17;j++){
   const q=(.08+j*.058)*Math.PI,r=.117+(j%4)*.036;
   a.fill(c,[x-.018,y+.04],[x+r*Math.cos(q),y+.038+.74*r*Math.sin(q)],[x+.016,y+.04]);
  }
  for(const [text,h,w] of [['RTJ',.021,.084],['HW',-.057,.068],['VLCM',-.125,.063]])
   a.word(text,x,y+h,w,c,{squash:.78,slant:1});
 };
 a.both(()=>{
  star(z(4.363),.682);
  a.word('GRAND',z(1.341),.742,.048,c,{slant:1});a.word('NATIONAL',z(1.341),.684,.044,c,{slant:1});
  a.disc(gold,z(1.191),.704,.039);a.disc('#29151a',z(1.191),.704,.021);
  a.line('#c62927',.017,[z(1.158),.726],[z(1.141),.761],[z(1.226),.764]);
  a.word('HOT WHEELS',z(.49),.708,.047,c,{slant:1,squash:.85});
 });
 // Silver stipple follows two distinct hand outlines across the roof.
 a.top(()=>{
  const p=([x,y])=>[z(2.633+y),-x];
  let seed=70;
  const noise=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const outline=pts=>{
   a.line('#685f69',.008,...pts.map(p));
   for(let j=1;j<pts.length;j++){
    const [x,y]=pts[j-1],[dx,dy]=[pts[j][0]-x,pts[j][1]-y],n=Math.ceil(Math.hypot(dx,dy)*130);
    for(let k=0;k<n;k++){
     const [u,v]=p([x+dx*k/n+(noise()-.5)*.039,y+dy*k/n+(noise()-.5)*.039]);
     a.disc(noise()>.6?'#948e99':'#4c454e',u,v,.004+noise()*.004);
    }
   }
  };
  outline([[-.566,-.074],[-.494,.042],[-.374,.066],[-.214,.243],[-.172,.231],[-.183,.178],[-.258,.064],[-.056,.062],[-.026,.029],[-.032,-.006],[-.168,-.017],[-.221,-.082],[-.298,-.118],[-.566,-.074]]);
  outline([[.01,-.025],[.088,.108],[.195,.085],[.353,.042],[.527,.03],[.564,-.073],[.424,-.107],[.277,-.1],[.158,-.13],[.041,-.091],[.01,-.025]]);
  outline([[.065,-.053],[.128,.021],[.194,-.083],[.258,-.06],[.337,-.089],[.39,-.048],[.497,-.075]]);
 });
 a.tail(()=>{a.word('GRAND',-.52,.73,.045,gold,{slant:1});a.word('NATIONAL',-.52,.68,.045,c,{slant:1});});
}];

const ds23='designer-jgl48',dsRed='#b72329';
DESIGNER_CARS.push({id:5004,key:ds23,code:'DS2',name:'雪铁龙 DS 23 Sedan · MoMA · Designer',short:'1973 Citroën DS 23',make:'Citroën · Museum of Modern Art',year:1973,designerReleaseYear:2025,physicalSku:'JGL48',sku:'JGL48',physicalEdition:'designer-2025-JGL48',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / MoMA / JGL48',engine:'2.35 L 直列四缸（模拟估算）',layout:'前置前驱',drive:'FWD',gearbox:'5 速手动',gears:5,shift:.35,ps:141,kw:104,nm:191,kg:1340,zero100:10.5,vmax:185,ratios:{gears:[3.17,1.86,1.30,.97,.78],final:4.38},rpm:{power:[5400,5600],torque:[3400,3800]},dims:{length:4.95,width:1.82,height:1.43,wheelbase:3.125,trackF:1.50,trackR:1.31},tyres:{front:'185/80 R15',rear:'165/80 R15',rimF:15,rimR:15},est:{lat:.78,brake:.86,down:0,redline:6200,front:.62},paint:dsRed,trim:'#303132',wheel:'#d6d7d4',estimated:true,physicalPlainPaint:true,open:{name:['打开发动机盖','合上发动机盖'],view:1,angle:.95,shot:{a:.65,R:8.2,h:3.65,y:.88,z:-.8}},sources:[['Mattel 官方 JGL48 Rouge Massena 可开盖实体，2025-11-10 首发','https://creations.mattel.com/products/hot-wheels-x-moma-citroen-ds-23-sedan-jgl48']],dimensionNote:'MoMA 博物馆临展 1973 DS 23 独立实体款，Rouge Massena 深红、流线车身、裙罩后轮、银色立柱、定制轮和独立可开前盖。官方明载2025年11月首发，不把后续商品页更新日期当首发。尺寸与性能为游戏参考估算。'});
DESIGNER_PAINT[ds23]={id:5004,number:'JGL48',finishes:[{name:'Rouge Massena 深红 · JGL48 实体原版',ink:dsRed,paint:dsRed,coat:[-1,.14,.18,0]},{name:'DS 深蓝（模拟）',ink:'#233b5b',paint:'#233b5b',coat:[-1,.16,.18,0]},{name:'DS 象牙白（模拟）',ink:'#ded9cd',paint:'#ded9cd',coat:[-1,.13,.18,0]}]};

const jage='designer-jgl49',jagBlue='#182e51';
DESIGNER_CARS.push({id:5005,key:jage,code:'E63',name:'捷豹 E-Type Roadster · MoMA · Designer',short:'1963 Jaguar E-Type Roadster',make:'Jaguar · Museum of Modern Art',year:1963,designerReleaseYear:2025,physicalSku:'JGL49',sku:'JGL49',physicalEdition:'designer-2025-JGL49',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / MoMA / JGL49',engine:'3.8 L 直列六缸（模拟估算）',layout:'前置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.30,ps:265,kw:195,nm:353,kg:1230,zero100:6.9,vmax:241,ratios:{gears:[2.98,1.74,1.31,1],final:3.31},rpm:{power:[5300,5500],torque:[3900,4100]},dims:{length:4.53,width:1.66,height:1.21,wheelbase:2.438,trackF:1.34,trackR:1.34},tyres:{front:'185/80 R15',rear:'185/80 R15',rimF:15,rimR:15},est:{lat:.88,brake:.96,down:0,redline:6400,front:.53},paint:jagBlue,trim:'#20232c',wheel:'#d1d3d3',estimated:true,physicalPlainPaint:true,open:{name:['前翻整块引擎盖','合上引擎盖'],view:2,angle:-.86,shot:{a:-1.18,R:10.2,h:4.1,y:.97,z:-.31}},sources:[['Mattel · JGL49 官方 1963 E-Type Roadster 及开盖照片','https://creations.mattel.com/products/hot-wheels-x-moma-jaguar-e-type-roadster-jgl49']],dimensionNote:'MoMA 2025首批独立实体，深蓝珠光、银色辐条轮、敞篷、实物照片可见浅色座椅、木色方向盘及真实前翻一体式前舱和直六。尺寸与性能为游戏参考估算，区别于已有轿跑及100%版本。'});
DESIGNER_PAINT[jage]={id:5005,number:'JGL49',finishes:[{name:'Opalescent 深蓝 · JGL49 实体原版',ink:jagBlue,paint:jagBlue,coat:[.23,.16,.20,0]},{name:'E-Type 深红（模拟）',ink:'#89202a',paint:'#89202a',coat:[-1,.15,.16,0]},{name:'E-Type 象牙（模拟）',ink:'#d9d3c5',paint:'#d9d3c5',coat:[-1,.15,.16,0]}]};

const beet='designer-jgv38',beetGreen='#94a388';
DESIGNER_CARS.push({id:5006,key:beet,code:'V59',name:'大众 Type 1 Sedan 甲壳虫 · MoMA · Designer',short:'1959 Volkswagen Type 1',make:'Volkswagen · Museum of Modern Art',year:1959,designerReleaseYear:2026,physicalSku:'JGV38',sku:'JGV38',physicalEdition:'designer-2026-JGV38',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / MoMA / JGV38',engine:'1.2 L 风冷水平对置四缸（模拟估算）',layout:'后置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.38,ps:36,kw:26,nm:77,kg:750,zero100:29,vmax:115,ratios:{gears:[3.8,2.06,1.32,.89],final:4.50},rpm:{power:[3400,3650],torque:[1900,2200]},dims:{length:4.14,width:1.66,height:1.51,wheelbase:2.40,trackF:1.28,trackR:1.26},tyres:{front:'155/80 R15',rear:'155/80 R15',rimF:15,rimR:15},est:{lat:.70,brake:.79,down:0,redline:4800,front:.39},paint:beetGreen,trim:'#9da989',wheel:'#a1af94',estimated:true,physicalPlainPaint:true,open:{name:['打开后发动机盖','合上后发动机盖'],view:3,angle:-1.0,shot:{a:2.68,R:6.9,h:2.6,y:.90,z:.85}},sources:[['Mattel · JGV38 1959 甲壳虫 Mignonette green、白边轮及开后盖','https://creations.mattel.com/products/hot-wheels-x-moma-vw-beetle-type-1-sedan-jgv38']],dimensionNote:'独立 MoMA 2026 实体、Mignonette 淡绿、银色保险杠、白边轮胎、定制金属杯轮、淡橄榄内饰；后置风冷水平对置四缸及可开后盖依据实物图。尺寸和性能为游戏参考估算。'});
DESIGNER_PAINT[beet]={id:5006,number:'JGV38',finishes:[{name:'Mignonette 淡绿 · JGV38 实体原版',ink:beetGreen,paint:beetGreen,coat:[-1,.20,.18,0]},{name:'Type 1 象牙（模拟）',ink:'#dedae0',paint:'#dedae0',coat:[-1,.21,.19,0]},{name:'Type 1 灰蓝（模拟）',ink:'#72899b',paint:'#72899b',coat:[-1,.21,.20,0]}]};

const moma911='designer-jmg42',champagne='#eadb79';
DESIGNER_CARS.push({id:5007,key:moma911,code:'911',name:'保时捷 911 Coupé · MoMA · Designer',short:'1965 Porsche 911 Coupé',make:'Porsche · Museum of Modern Art',year:1965,designerReleaseYear:2026,physicalSku:'JMG42',sku:'JMG42',physicalEdition:'designer-2026-JMG42',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / MoMA / JMG42',engine:'2.0 L 风冷水平对置六缸（模拟估算）',layout:'后置后驱',drive:'RWD',gearbox:'5 速手动',gears:5,shift:.32,ps:130,kw:96,nm:174,kg:1080,zero100:9.0,vmax:210,ratios:{gears:[3.09,1.89,1.32,.97,.79],final:4.43},rpm:{power:[6100,6200],torque:[4100,4400]},dims:{length:4.163,width:1.61,height:1.286,wheelbase:2.211,trackF:1.34,trackR:1.32},tyres:{front:'165/80 R15',rear:'165/80 R15',rimF:15,rimR:15},est:{lat:.83,brake:.88,down:0,redline:6800,front:.41},paint:champagne,trim:'#272921',wheel:'#c0c3c1',estimated:true,physicalPlainPaint:true,sources:[['Mattel · JMG42 官方 Champagne yellow 1965 Porsche 911 Coupé','https://creations.mattel.com/products/hot-wheels-x-moma-1965-porsche-911-coupe-jmg42']],dimensionNote:'MoMA 1965 911实体，Champagne yellow淡黄、短轴距、黑底、钢轮盖、淡蓝玻璃、黑内饰和棕色仪表台；官方图片和规格未确认开合件，固定车壳。不重复计入早期100%或RLC；尺寸与性能为模拟估算。'});
DESIGNER_PAINT[moma911]={id:5007,number:'JMG42',finishes:[{name:'Champagne 淡黄 · JMG42 实体原版',ink:champagne,paint:champagne,coat:[-1,.17,.18,0]},{name:'911 象牙（模拟）',ink:'#e6e0ce',paint:'#e6e0ce',coat:[-1,.18,.19,0]},{name:'911 深蓝（模拟）',ink:'#28405a',paint:'#28405a',coat:[-1,.18,.18,0]}]};

const north='designer-hhg50',northBlack='#202124';
DESIGNER_CARS.push({id:5008,key:north,code:'NSH',name:'Evan Mock 丰田 Pickup North Shore · Designer',short:'1987 Toyota Pickup North Shore',make:'Toyota · Evan Mock / Sorry In Advance',year:1987,designerReleaseYear:2021,physicalSku:'HHG50',sku:'HHG50',physicalEdition:'designer-2021-HHG50',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / EVAN MOCK / HHG50',engine:'2.4 L 直列四缸（模拟估算）',layout:'前置四驱',drive:'AWD',gearbox:'5 速手动',gears:5,shift:.39,ps:116,kw:85,nm:190,kg:1580,zero100:13.7,vmax:145,ratios:{gears:[3.93,2.33,1.45,1,.85],final:5.29},rpm:{power:[4700,5000],torque:[2800,3200]},dims:{length:4.58,width:1.86,height:1.88,wheelbase:2.63,trackF:1.55,trackR:1.55},tyres:{front:'318/72 R15',rear:'318/72 R15',rimF:15,rimR:15},est:{lat:.66,brake:.71,down:0,redline:5700,front:.55},paint:northBlack,tall:true,studioHeight:2.69,studioLength:5.27,trim:'#252629',wheel:'#242527',estimated:true,sources:[['Mattel · HHG50 Evan Mock North Shore Edition 官方实体图与配件说明','https://creations.mattel.com/es-mx/products/evan-mock-hot-wheels-toyota-pickup-north-shore-edition-hhg50'],['Mattel · 2021-12-03 官方发售日历','https://community.creations.mattel.com/events/event/35-sale-hot-wheels-x-evan-mock-87-toyota-pickup/']],dimensionNote:'北岸联名独立实体，黑色加高皮卡、粗壮银边黑轮（车身尺寸不含彩旗及伸出车尾的冲浪板；展示包围盒另计）、开货箱、驾驶灯、白色斜放冲浪板及 Kanaka Maoli-inspired 彩旗均为实体照片可见固定配件。非 Elite 64 Stadium Truck，真实车性能、旗帜与涂装细节为可见资料近似复刻，未虚构可开件。'});
DESIGNER_PAINT[north]={id:5008,number:'HHG50',finishes:[{name:'North Shore 黑 · HHG50 实体原版',ink:northBlack,paint:northBlack,coat:[.16,.23,.15,0],art:1},{name:'North Shore 深灰（模拟）',ink:'#47494a',paint:'#47494a',coat:[.18,.23,.15,0]},{name:'North Shore 军绿（模拟）',ink:'#525b47',paint:'#525b47',coat:[-1,.26,.16,0]}]};
DESIGNER_ART[north]=[a=>{
 const gold='#dcc890',silver='#dadad6';
 // The photographed signature is confined to the left rear bedside.
 const badge=(x,y,k)=>{
  a.line(gold,.009,[x-.31*k,y-.043*k],[x-.10*k,y-.088*k,x+.13*k,y+.094*k,x+.30*k,y+.045*k]);
  a.word('HOT WHEELS',x,y,.074*k,silver,{slant:1,squash:.77,turn:-.10});
 };
 a.both(()=>{if(!a.flipped())return;badge(1.912,1.185,.92);a.word('SORRY',1.83,1.086,.057,silver,{slant:1,turn:-.18});});
 a.tail(()=>badge(0,1.105,1.16));
}];

const nigo='designer-jgk31',nigoOlive='#747a52';
DESIGNER_CARS.push({id:5009,key:nigo,code:'NIG',name:'Mercedes-Benz Project G-Class Past II Future · NIGO × Moncler · Designer',short:'G-Class Past II Future',make:'Mercedes-Benz · NIGO × Moncler',year:1990,designerReleaseYear:2025,physicalSku:'JGK31',sku:'JGK31',physicalEdition:'designer-2025-JGK31',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / NIGO × MONCLER / JGK31',engine:'复古 G-Class 动力（模拟估算）',layout:'前置四驱',drive:'AWD',gearbox:'5 速自动',gears:5,shift:.36,ps:224,kw:165,nm:330,kg:2140,zero100:10.5,vmax:170,ratios:{gears:[3.59,2.19,1.41,1,.85],final:5.8},rpm:{power:[5100,5500],torque:[2800,3700]},dims:{length:4.65,width:1.95,height:2.06,wheelbase:2.40,trackF:1.60,trackR:1.60},tyres:{front:'285/70 R16',rear:'285/70 R16',rimF:16,rimR:16},est:{lat:.70,brake:.76,down:0,redline:6200,front:.53},paint:nigoOlive,tall:true,trim:'#302e28',wheel:'#232428',estimated:true,physicalAdjustment:'removable-quilted-hardtop',open:{name:['卸下绗缝硬顶（展示）','装回硬顶'],view:2,angle:2.50,shot:{a:1.27,R:14.2,h:6.25,y:.78,z:-.22,portrait:{a:1.38,R:8.30,h:4.05,y:.84,z:-.15}}},sources:[['Mattel · JGK31 官方33张实物图，卸下硬顶、金色笼架及音响','https://creations.mattel.com/products/hot-wheels-x-mercedes-benz-past-ii-future-jgk31'],['Mattel · 2025-04-18 发售说明','https://community.creations.mattel.com/forums/topic/143900-hot-wheels-x-moncler-x-nigo-mercedes-benz-project-g-class-past-ii-future-sale-date-april-18-9am-pt-all-purpose-topic/']],dimensionNote:'2025 独立实体两门 G-Class，橄榄与浅灰双色、黑色绗缝软包硬顶、金色后笼架、背置备胎、格子座椅及后置音响。按官方拆顶照片将完整硬顶作为真实可卸模块，笼架、玻璃与座舱固定。真实尺寸与动力未公布，游戏比例和性能为估算；尺寸含后置备胎及保险杠。'});
DESIGNER_PAINT[nigo]={id:5009,number:'JGK31',finishes:[{name:'NIGO 橄榄绿浅灰 · JGK31 实体原版',ink:nigoOlive,paint:nigoOlive,coat:[-1,.25,.18,0],art:1},{name:'Past II Future 橄榄纯色（模拟）',ink:nigoOlive,paint:nigoOlive,coat:[-1,.25,.18,0]},{name:'Past II Future 深灰（模拟）',ink:'#55595b',paint:'#55595b',coat:[-1,.24,.18,0]}]};
DESIGNER_ART[nigo]=[a=>{const z=d=>d-1.99,silver='#c4c7c0',black='#28292b';a.both(()=>{a.fill(silver,[z(1.35),.46],[z(1.35),1.29],[z(4.21),1.29],[z(4.21),.46]);a.fill(black,[z(1.36),.996],[z(1.36),1.05],[z(4.2),1.05],[z(4.2),.996]);});a.tail(()=>{a.fill(silver,[-.80,.60],[-.80,1.25],[.80,1.25],[.80,.60]);});}];

const futura='designer-jgp26',futuraSilver='#d3d8d2';
DESIGNER_CARS.push({id:5010,key:futura,code:'FL2',name:'Mitsubishi 3000GT VR-4 · Futura Laboratories · Designer',short:'Mitsubishi 3000GT VR-4',make:'Mitsubishi · Futura Laboratories',year:1991,designerReleaseYear:2025,physicalSku:'JGP26',sku:'JGP26',physicalEdition:'designer-2025-JGP26',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / FUTURA LABORATORIES / JGP26',engine:'3.0 L V6 双涡轮（模拟估算）',layout:'前置四驱',drive:'AWD',gearbox:'5 速手动',gears:5,shift:.30,ps:300,kw:221,nm:415,kg:1725,zero100:5.7,vmax:249,ratios:{gears:[3.08,1.74,1.10,.82,.66],final:4.4},rpm:{power:[5900,6200],torque:[2400,3650]},dims:{length:4.60,width:1.91,height:1.32,wheelbase:2.67,trackF:1.56,trackR:1.58},tyres:{front:'245/40 R18',rear:'245/40 R18',rimF:18,rimR:18},est:{lat:.91,brake:.95,down:0,redline:7000,front:.55},paint:futuraSilver,trim:'#29272d',wheel:'#c8c8c7',estimated:true,sources:[['Mattel · JGP26 官方 13 张实物图与材质','https://creations.mattel.com/products/hot-wheels-x-futura-mitsubishi-3000gt-vr-4-jgp26'],['Mattel · Futura Laboratories 联名设计资料','https://creations.mattel.com/pages/hot-wheels-x-futura-laboratories-collab-mitsubishi-3000gt-vr-4'],['Mattel 官方论坛 · 2025-09-26 发售','https://community.creations.mattel.com/forums/topic/148371-hot-wheels-x-futura-laboratories-mitsubishi-3000gt-vr-4-on-sale-september-26-2025-all-purpose-topic/']],dimensionNote:'2025 独立实体 JGP26：初代 VR-4 封闭翻灯及低缓车鼻、宽体侧翼、烟灰玻璃、银色花式 Real Riders、红白棋盘尾翼与红色玻璃轨道标志。采用自行绘制的银白、烟黑、深红、青色线条及两侧不同图案的近似实体涂装，不复制照片像素；尺寸和性能为模拟估算，未添加未经实物证实的开合件。'});
DESIGNER_PAINT[futura]={id:5010,number:'JGP26',finishes:[{name:'Futura 实体彩绘 · JGP26',ink:futuraSilver,paint:futuraSilver,coat:[.18,.35,.18,0],art:1},{name:'Futura 银白净漆（模拟）',ink:futuraSilver,paint:futuraSilver,coat:[.18,.35,.18,0]},{name:'Futura 深灰（模拟）',ink:'#33363d',paint:'#33363d',coat:[.18,.30,.18,0]}]};
DESIGNER_ART[futura]=[a=>{const z=d=>d-2.195,b='#161719',r='#b8393c',w='#e6e9e3',cyan='#6098a1',pale='#b5ba9d';
 // Reproducible spray mist and dry pigment around the panel transitions.
 let seed=260091;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const dust=(x,y,dx,dy,n,ink,size)=>{
  for(let i=0;i<n;i++){
   const spread=()=>rand()+rand()+rand()-1.5;
   a.disc(ink,z(x+dx*spread()),y+dy*spread(),size*(.09+rand()**3));
  }
 };
 const band=(lo,hi,y,width,ink)=>{
  for(const [scale,alpha] of [[4,.095],[2,.21],[1,.59]]){
   a.c.save();a.c.globalAlpha=alpha;
   a.line(ink,width*scale,[z(lo),y],[z(lo+.75),y+.017,z(hi-.40),y-.006,z(hi),y+.004]);
   a.c.restore();
  }
 };
 a.both(()=>{
  const flip=a.flipped(),gr=a.c.createLinearGradient(a.X(z(0)),0,a.X(z(4.55)),0);
  for(const[k,v]of (flip?[[0,'#b2c3be'],[.16,'#293842'],[.27,'#46535c'],[.39,'#ccd1ce'],[.53,'#e8e9e0'],[.665,'#dbe1db'],[.765,'#41606c'],[.88,'#1c2d3b'],[1,'#25303a']]:[[0,'#d4e1d1'],[.27,'#e2e5cb'],[.465,'#dedbd1'],[.54,'#c7aea3'],[.637,'#a62d40'],[.71,'#752738'],[.88,'#41313f'],[1,'#1b2730']]))gr.addColorStop(k,v);
  a.fill(gr,[z(-.02),.10],[z(4.64),.10],[z(4.64),1.09],[z(2.40),1.32],[z(-.02),.82]);
  const roof=a.c.createLinearGradient(a.X(z(1.2)),0,a.X(z(3.75)),0);
  roof.addColorStop(0,'#b7bbb4');roof.addColorStop(.42,'#ab283b');roof.addColorStop(.64,'#9d2b39');roof.addColorStop(1,'#242c37');
  a.fill(roof,[z(1.2),.834],[z(1.88),1.31],[z(2.85),1.42],[z(3.75),.86],[z(3.31),.85],[z(2.02),.85]);
  for(const [y,c,bw]of [[.214,pale,.021],[.33,'#9a514e',.008],[.49,'#bec7c3',.021],[.622,cyan,.022],[.738,'#53616e',.015]])band(.02,4.60,y,bw,c);
  dust(flip?3.23:2.82,.50,.34,.41,540,'rgba(25,25,34,.53)',.022);
  dust(flip?1.54:2.55,.45,.36,.38,290,'rgba(248,241,220,.52)',.014);
  dust(flip?3.54:2.68,.60,.41,.37,290,'rgba(29,41,51,.63)',.008);
  if(a.flipped()){
   for(let j=0;j<16;j++){let t=2*Math.PI*j/16;a.disc(r,z(2.39+.248*Math.cos(t)),.559+.246*Math.sin(t),.026+.004*Math.cos(j));}
   a.word('FL',z(1.86),.714,.157,b,{squash:.90});a.word('2000',z(1.86),.555,.096,b,{squash:.95});a.word('FUTURA',z(1.86),.443,.063,b,{squash:.95});a.word('LABORATORIES',z(1.86),.36,.039,b);
  }else{
   a.word('FVTVRA MMXXV',z(2.31),.764,.086,b,{squash:1.04});
   a.line(b,.026,[z(1.57),.63],[z(2.25),.64,z(2.60),.65,z(2.27),.57],[z(1.96),.45],[z(2.48),.42],[z(2.82),.58,z(2.89),.71,z(2.72),.54],[z(2.57),.40],[z(3.05),.45],[z(3.25),.57,z(3.10),.60,z(2.86),.44],[z(3.15),.42]);
   a.line(b,.011,[z(1.53),.39],[z(2.07),.38,z(2.83),.39,z(3.16),.41]);
  }
 });
 a.top(()=>{
  const g=a.c.createLinearGradient(a.X(z(0)),0,a.X(z(4.62)),0);for(const[k,v]of [[0,'#dfe5d8'],[.33,'#a6b1a9'],[.43,'#a53f42'],[.61,'#c44b49'],[.73,'#3b4143'],[1,'#203034']])g.addColorStop(k,v);a.fill(g,[z(0),-1],[z(4.63),-1],[z(4.63),1],[z(0),1]);
  const haze=a.c.createLinearGradient(0,a.Y(-.74),0,a.Y(.70));for(const [k,v] of [[0,'rgba(206,215,190,.12)'],[.35,'rgba(216,220,203,0)'],[.60,'rgba(83,103,105,.15)'],[.85,'rgba(35,49,55,.68)'],[1,'rgba(34,46,50,.84)']])haze.addColorStop(k,v);
  a.fill(haze,[z(.0),-.86],[z(1.45),-.86],[z(1.68),.81],[z(.0),.81]);
  for(const [x,c,bw] of [[-.68,pale,.016],[-.48,cyan,.013],[-.27,pale,.027],[-.149,cyan,.032],[.008,'#505b64',.041],[.244,'#d59b98',.014],[.463,cyan,.018],[.658,b,.032]])band(-.03,1.62,x,bw,c);
  dust(.68,.55,.57,.26,300,'rgba(22,36,46,.54)',.015);
  dust(.58,-.55,.49,.19,210,'rgba(54,61,62,.38)',.011);
  for(let i=0;i<5;i++)band(3.12,4.5,-.55+i*.25,.012,i%2?cyan:r);
  a.fill(b,[z(2.17),-.49],[z(2.70),-.49],[z(2.70),.49],[z(2.17),.49]);
  for(const [size,c] of [[.282,w],[.264,'#27292b']])a.word('FL',z(2.424),-.135,size,c,{turn:Math.PI/2});
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){
   const d=2.178+i*.103,x=.174+j*.103;
   a.fill((i+j)%2?r:w,[z(d),x],[z(d+.104),x],[z(d+.104),x+.104],[z(d),x+.104]);
  }
 });
 a.tail(()=>{const fade=a.c.createLinearGradient(a.X(-.91),0,a.X(.91),0);
 for(const [k,c] of [[0,'#23303a'],[.24,'#b1bcba'],[.48,'#889798'],[.7,'#212d38'],[1,'#41494e']])fade.addColorStop(k,c);
 a.fill(fade,[-.91,.21],[.91,.21],[.91,.70],[-.91,.70]);
 dust(1.59,.49,.255,.196,265,'rgba(18,21,31,.75)',.019);
 a.fill('#181c24',[-.394,.242],[.394,.242],[.41,.50],[-.41,.50]);a.line(cyan,.014,[-.88,.37],[.88,.37]);a.line(r,.021,[-.35,.21],[-.29,.70]);a.fill(w,[-.27,.33],[.27,.33],[.27,.46],[-.27,.46]);a.word('DOSMIL',0,.394,.073,b,{squash:.9});for(const A of [0,Math.PI/3,Math.PI*2/3]){const ps=Array.from({length:29},(_,i)=>{let t=i*2*Math.PI/28,x=.12*Math.cos(t),y=.045*Math.sin(t);return[.59+x*Math.cos(A)-y*Math.sin(A),.35+x*Math.sin(A)+y*Math.cos(A)]});a.line('#cbd1ce',.006,...ps);}});
}];

const bape='designer-hjp38',bapeGreen='#158b3a';
DESIGNER_CARS.push({id:5011,key:bape,code:'BAP',name:'1955 Mercedes-Benz 300 SL · BAPE · Designer',short:'300 SL BAPE',make:'Mercedes-Benz · A Bathing Ape',year:1955,designerReleaseYear:2022,physicalSku:'HJP38',sku:'HJP38',physicalEdition:'designer-2022-HJP38',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / BAPE / HJP38',engine:'3.0 L 直列六缸（原型游戏估算）',layout:'前置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.36,ps:215,kw:158,nm:274,kg:1295,zero100:10,vmax:235,rpm:{torque:[4600,4600],power:[5800,5800]},ratios:{gears:[3.34,1.97,1.39,1],final:3.64},dims:{length:4.52,width:1.85,height:1.30,wheelbase:2.4,trackF:1.385,trackR:1.435},tyres:{front:'185/85 R15',rear:'185/85 R15',rimF:15,rimR:15},est:{lat:.80,brake:.82,down:0,redline:6600,front:.49},paint:bapeGreen,trim:'#49362b',wheel:'#cfd0cb',estimated:true,physicalAdjustment:'opening-original-gullwing-doors',open:{name:['打开原版鸥翼门','关闭鸥翼门'],view:2,angle:1.32,shot:{a:-Math.PI/2+.38,R:7.6,h:2.02,y:.82,z:.10}},sources:[['Mattel · 2022-05-27 HJP38 官方五面实物、开鸥翼门、1st camo 与 RR Exotic','https://creations.mattel.com/pages/mc-drop-bape-hw'],['Mattel · HJP38 实体规格（棕内饰，浅烟色玻璃、镀锌底盘、银箔5辐轮）','https://creations.mattel.com/products/bape-hot-wheels-1955-mercedes-benz-300-sl-hjp38'],['BAPE · 联名 2009周年实车与 ABC Camo','https://eu.bape.com/de/blogs/news/bape-r-hot-wheels'],['Wheel Wonderland · 实体后部黑California BAPE 19/93牌','https://www.wheelwonderland.com/fr/hot-wheels-2022/55-mercedes-benz-300-sl-hjp38/']],dimensionNote:'2022 独立 HJP38 印尼产实体，绿色镜面 1st Camo / A Bathing Ape 标记、米绿褐深绿不规则迷彩图案，镀锌底盘、RR Exotic银色五辐轮、深褐座舱、浅烟色玻璃和真正两扇独立鸥翼门。实物图确认与原版300SL共用车壳比例，独立轮圈、内外配色、图案和加州1993号牌重新绘制。迷彩为矢量重建近似，不复制照片像素；不混入Elite或RLC其它SKU。'});
DESIGNER_PAINT[bape]={id:5011,number:'HJP38',finishes:[{name:'BAPE 原版迷彩 · HJP38',ink:bapeGreen,paint:bapeGreen,coat:[.01,.20,.13,0],art:1},{name:'BAPE 青绿净漆（模拟）',ink:bapeGreen,paint:bapeGreen,coat:[.03,.17,.13,0]},{name:'BAPE 石墨净漆（模拟）',ink:'#272c2d',paint:'#272c2d',coat:[.12,.22,.18,0]}]};
DESIGNER_ART[bape]=[a=>{
 const sand='#dcd6ac',leaf='#278531',olive='#3d7532',deep='#103e2c',brown='#422e26',black='#163f2a',white='#f2eee2';
 // The original FIRST CAMO has broad irregular overlapping olive/forest and brown
 // cells, with small ape silhouettes integrated into several patches. Curves are
 // reconstructed natively with a stable per-view layout, not pasted product pixels.
 const rand=(i,j,s)=>{let x=Math.sin(i*127.1+j*311.7+s*93.47)*43758.5453;return x-Math.floor(x);};
 const organic=(x,y,rx,ry,phase,c)=>{let pts=[];for(let i=0;i<64;i++){
   const q=i*Math.PI/32,k=1+.23*Math.sin(q*3+phase)+.143*Math.cos(q*5-phase*.7)+.064*Math.sin(q*7+phase*.35);
   const u=k*Math.cos(q),v=k*Math.sin(q);
   pts.push([x+rx*(u+.28*Math.sin(phase)*v),y+ry*(v+.30*Math.sin(phase+u*3))]);}a.fill(c,...pts);};
 const ape=(x,y,sx,sy,c,cut,turn=0)=>{const P=(u,v)=>[x+sx*(u*Math.cos(turn)-v*Math.sin(turn)),y+sy*(u*Math.sin(turn)+v*Math.cos(turn))];const Q=(...v)=>{let out=[];for(let i=0;i<v.length;i+=2)out.push(...P(v[i],v[i+1]));return out;};
  a.fill(c,Q(-.15,-1),Q(-.50,-1.04,-.77,-.79,-.79,-.54),Q(-.98,-.44,-.94,-.06,-.83,.12),Q(-.84,.51,-.68,.83,-.34,.93),Q(-.15,1.02,.41,1.00,.62,.72),Q(.81,.52,.82,.30,.74,.05),Q(.96,-.16,.85,-.43,.72,-.54),Q(.70,-.78,.47,-1.01,-.15,-1));
  a.fill(cut,Q(-.45,-.29),Q(-.21,-.55,.21,-.57,.46,-.31),Q(.43,-.14,.28,-.10,.13,-.16),Q(-.05,-.11,-.35,-.11,-.45,-.29));
  a.fill(cut,Q(-.41,.01),Q(-.28,-.10,-.14,-.04,.00,.05),Q(.15,-.06,.29,-.06,.43,.04),Q(.62,.44,.20,.71,-.08,.65),Q(-.44,.60,-.61,.31,-.41,.01));
  a.fill(c,Q(-.21,.12),Q(-.08,.05,.10,.08,.20,.14),Q(.12,.23,-.09,.25,-.21,.12));
  a.fill(c,Q(-.20,.38),Q(-.03,.33,.12,.33,.24,.39),Q(.03,.49,-.10,.47,-.20,.38));
 };
 const patchwork=(z0,z1,y0,y1,rows,cols,seed)=>{
  a.fill(sand,[z0,y0],[z1,y0],[z1,y1],[z0,y1]);const dx=(z1-z0)/cols,dy=(y1-y0)/rows;
  for(let iy=-1;iy<=rows;iy++)for(let iz=-1;iz<=cols;iz++){
   const i=iz+3,j=iy+3,x=z0+(iz+.48+.50*(rand(i,j,seed)-.5))*dx,y=y0+(iy+.50+.55*(rand(i,j,seed+1)-.5))*dy;
   const r=rand(i,j,seed+2),col=[leaf,deep,brown,olive,black][Math.floor(r*5)];
   organic(x,y,dx*(.39+.29*rand(i,j,seed+3)),dy*(.33+.33*rand(i,j,seed+4)),rand(i,j,seed+5)*Math.PI*2,col);
   if((i+2*j+seed)%9===0)ape(x,y,dx*.22,dy*.31,col,sand,rand(i,j,seed+6)*1.1-.55);
  }
  for(let j=0;j<10;j++){const x=z0+rand(j,1,seed+8)*(z1-z0),y=y0+rand(j,2,seed+8)*(y1-y0);organic(x,y,dx*.19,dy*.27,j*.76,j%2?deep:brown);}
 };
 a.both(()=>{patchwork(-2.4,2.4,.08,1.42,5,17,a.flipped()?18:11);const logoZ=-.018;ape(logoZ,.785,.074,.088,white,brown);a.word('A BATHING APE®',logoZ,.435,.074,white,{squash:.96});});
 a.top(()=>{patchwork(-2.40,2.4,-1,1,8,18,27);ape(-1.286,0,.201,.161,white,brown,Math.PI/2);a.word('A BATHING APE®',-1.572,0,.094,white,{turn:Math.PI/2});a.word('A BATHING APE®',1.65,0,.088,white,{turn:-Math.PI/2});});
 a.tail(()=>{patchwork(-.94,.94,.12,.92,4,6,39);});
}];

const gucci='designer-hhb82',gWhite='#f5f2ec';
DESIGNER_CARS.push({id:5012,key:gucci,code:'GUC',name:'1982 Cadillac Seville · Gucci · Designer',short:'Seville Gucci',make:'Cadillac · Gucci',year:1982,designerReleaseYear:2021,physicalSku:'HHB82',sku:'HHB82',physicalEdition:'designer-2021-HHB82-gucci-100',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / GUCCI 100 / HHB82',engine:'4.1 L V8（游戏估算）',layout:'前置前驱',drive:'FWD',gearbox:'4 速自动',gears:4,shift:.22,ps:137,kw:101,nm:271,kg:1820,zero100:13.2,vmax:170,rpm:{torque:[2400,2400],power:[4200,4200]},dims:{length:5.19,width:1.82,height:1.415,wheelbase:3.10,trackF:1.52,trackR:1.52},tyres:{front:'205/70 R15',rear:'205/70 R15',rimF:15,rimR:15},est:{lat:.72,brake:.77,down:0,redline:5200,front:.61,cda:1.01},paint:gWhite,trim:'#222527',wheel:'#e2e4e6',estimated:true,physicalAdjustment:'original-fixed-sunroof-and-vinyl-roof',sources:[['Mattel · Gucci 100 2021 官方四面实物正投影','https://creations.mattel.com/pages/hot-wheels-gucci-cadillac-seville'],['Gucci · 2021限量5,000件，82Seville实体合作公告','https://www.gucci.com/us/en/st/stories/inspirations-and-codes/article/hot-wheels-gucci'],['HWCGarage · 具体实物HHB82','https://www.hwcgarage.com/en/vehicle/the-cadillac-seville-designed-by-gucci-2021-blanc-hhb82']],dimensionNote:'2021 Gucci百周年HHB82 5000台实体。沿用同一1982 Seville物理铸件的长车头、四门、bustle-back后部，独立原版白漆、镀铬前栅和保险杠、Real Riders亮银线辐轮和真实白胎边金线、黑内饰金滚边、固定暗色天窗、车尾Gucci与Seville标识和米金GG图案后半包覆车顶；非NFT HPM56或普通主线。图案与徽标为原生矢量近似重绘，未贴入官方照片。'});
DESIGNER_PAINT[gucci]={id:5012,number:'HHB82',finishes:[{name:'Gucci 100 原版白 · HHB82',ink:gWhite,paint:gWhite,coat:[-1,.24,.12,0],art:1},{name:'HHB82 珍珠白净漆（模拟）',ink:gWhite,paint:gWhite,coat:[.08,.17,.15,0]},{name:'HHB82 石墨（模拟）',ink:'#39383b',paint:'#39383b',coat:[.10,.20,.17,0]}]};
DESIGNER_ART[gucci]=[a=>{
 const z=d=>d-2.42,beige='#c9b993',gold='#8f7752',dark='#6c5a3e',chrome='#9ea0a0',red='#a91e2b',green='#20563e',ivory='#f8f3e7';
 const g=(x,y,r,c)=>{for(const dir of[-1,1]){const pts=Array.from({length:17},(_,i)=>{const q=dir>0?(-.35+i*5.25/16):(Math.PI-.35+i*5.25/16);return[x+dir*r*.48+r*.53*Math.cos(q),y+r*.65*Math.sin(q)]});a.line(c,r*.15,...pts);a.line(c,r*.15,[x+dir*r*.45,y],[x+dir*r*.05,y],[x+dir*r*.05,y-r*.25]);}};
 // Staggered rows follow the fabric between the sunroof and rear glass.
 const textile=(lo,hi,y0,y1)=>{
  a.fill(beige,[z(lo(y0)),y0],[z(hi(y0)),y0],[z(hi(y1)),y1],[z(lo(y1)),y1]);
  const step=.086,pitch=.053;
  for(let j=0;y0+.028+j*pitch<y1-.012;j++){
   const y=y0+.028+j*pitch;
   for(let d=lo(y)+.037+(j%2)*step*.5;d<hi(y)-.028;d+=step){
    g(z(d),y,.029,dark);
    if(y+pitch<y1-.01)for(const s of [-1,1])a.line(gold,.005,[z(d+s*.013),y+.018],[z(d+s*.029),y+.035]);
   }
  }
 };
 a.top(()=>{
  textile(()=>3.125,()=>3.966,-.751,.751);
  for(const d of [3.119,3.98])a.line(chrome,.015,[z(d),-.742],[z(d),.742]);
  for(const x of[-.423,.423])a.line(chrome,.039,[z(4.17),x],[z(5.098),x*.974]);
  g(z(4.96),0,.068,'#a17928');a.word('GUCCI',z(4.91),-.61,.051,'#a17928',{turn:Math.PI/2});a.word('SEVILLE',z(4.91),.61,.049,'#a17928',{turn:Math.PI/2,slant:1});
 });
 a.both(()=>{
  textile(y=>3.742-.72*(y-.986),y=>4.13-1.14*(y-.986),.986,1.405);
  g(z(3.786),1.174,.045,'#aa8627');a.word('SEVILLE',z(.362),.695,.044,'#b49447',{slant:1});
  for(const [c,y,w]of[[green,.347,.013],[red,.367,.018]])a.line(c,w,[z(.12),y],[z(5.10),y]);
  a.line(chrome,.015,[z(1.28),.61],[z(3.57),.61]);
 });
 a.tail(()=>{a.word('GUCCI',-.57,.63,.063,'#a17928');a.word('SEVILLE',.56,.63,.053,'#a17928',{slant:1});g(0,.64,.058,'#a17928');});
}];

const ar930='designer-hpj30',arWhite='#f5f1e9';
DESIGNER_CARS.push({id:5013,key:ar930,code:'AR3',name:'1986 Porsche 930A · Daniel Arsham · Designer',short:'930A Arsham',make:'Porsche · Daniel Arsham',year:1986,designerReleaseYear:2024,physicalSku:'HPJ30',sku:'HPJ30',physicalEdition:'designer-2024-HPJ30-arsham-930a',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / ARSHAM LAP 3 / HPJ30',engine:'3.3 L 涡轮增压水平对置六缸（游戏估算）',layout:'后置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.25,ps:300,kw:221,nm:412,kg:1300,zero100:5.4,vmax:260,rpm:{torque:[3800,4200],power:[5300,5500]},dims:{length:4.291,width:1.80,height:1.255,wheelbase:2.272,trackF:1.49,trackR:1.51},tyres:{front:'205/50 R16',rear:'225/50 R16',rimF:16,rimR:16},est:{lat:.92,brake:.91,down:0,downAt:250,front:.39,redline:6600,cda:.63},paint:arWhite,trim:'#6f8684',wheel:'#d5d7d7',estimated:true,physicalAdjustment:'original-fixed-930a-racing-casting',sources:[['Mattel · HPJ30 官方实物五面与实体5辐轮和3020 Rallye徽标','https://creations.mattel.com/products/hot-wheels-x-daniel-arsham-livery-porsche-930a-hpj30'],['Mattel · Arsham Lap 3 2024官方发售','https://creations.mattel.com/pages/daniel-arsham-hot-wheels-drop-3']],dimensionNote:'2024第三轮HPJ30独立实体压铸车，1986 Arsham 930A实车重建，白净漆、薄荷绿/浅蓝/灰/深紫侧面波浪、空白赛车号码框、浅蓝透明玻璃、布与皮革内饰、银5辐Real Riders、薄荷轮胎字及930:A牌。固定尾翼和车体，不是假造Silkstone侵蚀或RLC宽体。所有标识以原生矢量近似重绘而非贴实物照片。'});
DESIGNER_PAINT[ar930]={id:5013,number:'HPJ30',finishes:[{name:'Arsham 930A 原版 · HPJ30',ink:arWhite,paint:arWhite,coat:[-1,.19,.12,0],art:1},{name:'HPJ30 珍珠白净漆（模拟）',ink:arWhite,paint:arWhite,coat:[.08,.17,.15,0]},{name:'HPJ30 石墨（模拟）',ink:'#39383b',paint:'#39383b',coat:[.10,.20,.17,0]}]};
DESIGNER_ART[ar930]=[a=>{
 const z=d=>d-2.071,m='#65c9b5',b='#badce2',gray='#9b9e9b',olive='#565c42',purple='#484254',k='#26272a',w='#f5f1e9';
 // Parallel sweeps over the front shoulder, door and rear haunch.
 const wave=[[.18,.635],[.54,.703,.85,.764,1.18,.705],[1.54,.636,1.72,.64,2.24,.639],[2.67,.633,2.75,.793,3.15,.797],[3.46,.807,3.75,.609,4.18,.586]];
 const colors=[[m,0,.038],[gray,-.039,.032],[w,-.07,.03],[b,-.108,.046],[olive,-.155,.044],[purple,-.202,.051]];
 const panel=(x,y,rx,ry)=>{
  for(const [c,inset] of [[k,0],[w,.013]]){
   const dx=rx-inset,dy=ry-inset;
   a.fill(c,[z(x-dx),y-dy],[z(x+dx),y-dy],[z(x+dx),y+dy],[z(x-dx),y+dy]);
  }
 };
 a.both(()=>{
  for(const [c,o,t]of colors)a.line(c,t,...wave.map(row=>row.map((v,i)=>i%2?v+o:z(v))));
  panel(1.959,.548,.268,.217);
  a.word('arsham studio',z(1.96),.297,.08,k,{squash:.9});
  a.word('ARSHAM STUDIO',z(1.96),.803,.052,k,{slant:1,squash:.88});
  a.word('Safari',z(1.191),.78,.057,k,{slant:1});a.word('STANDARD',z(1.47),.815,.036,k);a.word('ISSUE',z(1.47),.774,.036,k);
  a.word('ARSHAM',z(2.429),.81,.041,k);a.disc(k,z(2.717),.797,.055);a.disc(w,z(2.717),.797,.026);
  a.line(k,.013,[z(1.696),.772],[z(2.225),.772]);
 });
 a.top(()=>{
  for(const [c,o,t] of colors)a.line(c,t*.71,[z(.025),-.237+o*.73],[z(1.367),-.237+o*.73]);
  a.word('arsham',z(.493),.052,.091,k,{turn:Math.PI/2});
  a.word('studio',z(.591),.052,.089,k,{turn:Math.PI/2});
  panel(.852,.055,.178,.214);
  for(const x of [-.63,.63])a.word('SHAPETECTURE',z(.868),x,.046,k,{turn:x<0?0:Math.PI});
  a.word('STANDARD ISSUE',z(1.163),.05,.036,k,{turn:Math.PI/2});
  for(const [d,c]of [[2.12,m],[2.409,k]]){
   if(c===m)panel(d,0,.135,.402);
   for(let j=0;j<4;j++){
    const x=-.36+j*.18;
    const slope=j%2?-.061:.061;
    a.fill(c===m&&j%2?gray:c,[z(d-slope-.047),x],[z(d+slope-.047),x+.18],[z(d+slope+.047),x+.18],[z(d-slope+.047),x]);
   }
  }
  a.word('arsham studio',z(2.264),-.49,.064,k,{squash:.9});
  a.word('arsham studio',z(2.264),.49,.064,k,{turn:Math.PI,squash:.9});
 });
 a.tail(()=>{a.word('PORSCHE',0,.50,.064,k);});
}];

const bonsai='designer-hpj29',bonsaiZinc='#969a93';
DESIGNER_CARS.push({id:5014,key:bonsai,code:'ARB',name:'1956 Porsche 356 Speedster · Bonsai · Daniel Arsham',short:'356 Bonsai',make:'Porsche · Daniel Arsham',year:1956,designerReleaseYear:2023,physicalSku:'HPJ29',sku:'HPJ29',physicalEdition:'designer-2023-HPJ29-bonsai-356',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / ARSHAM LAP 2 / HPJ29',engine:'1.6 L 水平对置四缸（游戏估算）',layout:'后置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.36,ps:75,kw:55,nm:116,kg:795,zero100:11.5,vmax:165,rpm:{torque:[2800,3250],power:[4400,4800]},dims:{length:3.95,width:1.68,height:1.10,wheelbase:2.10,trackF:1.33,trackR:1.32},tyres:{front:'165/80 R15',rear:'175/75 R15',rimF:15,rimR:15},est:{lat:.78,brake:.78,down:0,redline:5200,front:.42},paint:bonsaiZinc,trim:'#233e65',wheel:'#b6b3a9',estimated:true,physicalVectorLivery:true,physicalAdjustment:'original-fixed-open-boro-interior',sources:[['Mattel · HPJ29 官方实物照片、手工焊缝、ZAMAC做旧、蓝染织物和BONSA1铭牌','https://creations.mattel.com/products/hot-wheels-x-daniel-arsham-porsche-356-bonsai-speedster-hpj29'],['Mattel · Hot Wheels x Daniel Arsham 八件档案系列第二轮','https://creations.mattel.com/products/hot-wheels-arsham-bundle-jkj11']],dimensionNote:'2023第二轮 HPJ29 真实限量实体 Porsche 356 Bonsai Speedster，非Silkstone侵蚀件。手工独立曲面、ZAMAC铸体金属做旧的稳定顶点色、真实焊缝、原版裸露开式座舱、独立透明低挡风、蓝染boro拼布与刺子绣几何、原版深碟钢圈、BONSA1牌、固定机盖和保险杠。游戏参数按真实原型估算。不用产品图贴图。'});
DESIGNER_PAINT[bonsai]={id:5014,number:'HPJ29',finishes:[{name:'Bonsai 裸锌做旧原版 · HPJ29',ink:bonsaiZinc,paint:bonsaiZinc,coat:[.04,.52,.27,0]},{name:'HPJ29 裸锌净漆（模拟）',ink:'#a4a69f',paint:'#a4a69f',coat:[.10,.32,.22,0]},{name:'HPJ29 深灰净漆（模拟）',ink:'#39383b',paint:'#39383b',coat:[.10,.20,.17,0]}]};

const eroded=[
 {key:'designer-hpj32',id:5015,sku:'HPJ32',code:'ATM',name:'1969 Twin Mill · Eroded · Daniel Arsham',short:'Eroded Twin Mill',make:'Hot Wheels · Daniel Arsham',year:1969,designerReleaseYear:2024,paint:'#e2d0cf',engine:'双机械增压V8（游戏估算）',ps:970,kw:713,nm:1100,kg:1570,zero100:3,vmax:310,gears:6,shift:.18,rpm:{torque:[4400,4600],power:[5900,6500]},dims:{length:4.86,width:2.03,height:1.04,wheelbase:3.1,trackF:1.6,trackR:1.65},tyres:{front:'260/40 R19',rear:'325/43 R20',rimF:19,rimR:20},est:{lat:.97,brake:.99,down:0,downAt:250,redline:6800,front:.48,cda:.79},url:'hot-wheels-x-daniel-arsham-eroded-twin-mill-hpj32',note:'第三轮 2024 HPJ32 原版淡粉 Silkstone 雕塑实体，前车头偏左不规则晶化凹槽、驾驶舱右侧边缘、后端晶洞、侧边凹蚀。原版不透明淡粉座舱和两台浅粉引擎、彩色浅粉胎面和银白轮，与NFT普通黄漆版本完全不同。'},
 {key:'designer-hpj28',id:5016,sku:'HPJ28',code:'ARD',name:'1974 Rodger Dodger · Eroded · Daniel Arsham',short:'Eroded Rodger Dodger',make:'Hot Wheels · Daniel Arsham',year:1974,designerReleaseYear:2023,paint:'#c7dde1',engine:'机械增压 V8（游戏估算）',ps:760,kw:559,nm:1000,kg:1540,zero100:3.5,vmax:265,gears:6,shift:.18,rpm:{torque:[4400,4600],power:[5900,6500]},dims:{length:4.84,width:1.99,height:1.45,wheelbase:2.99,trackF:1.57,trackR:1.57},tyres:{front:'245/45 R18',rear:'315/40 R19',rimF:18,rimR:19},est:{lat:.9,brake:.91,down:0,downAt:250,redline:6800,front:.54,cda:.96},url:'hot-wheels-x-daniel-arsham-eroded-rodger-dodger-hpj28',note:'第一轮 2023 HPJ28 原版浅白蓝 Silkstone 雕塑实体，前翼侧面、引擎后部小碎晶、屋顶后侧及右后备箱不规则凹蚀，晶体真实几何。固定不透明雕塑玻璃与浅色轮胎，无虚构开启件。'}
];
for(const a of eroded){const {url,note,...r}=a;DESIGNER_CARS.push({...r,physicalSku:r.sku,physicalEdition:'designer-'+r.designerReleaseYear+'-'+r.sku+'-silkstone-eroded',series:'Designer 联名',physicalPlainPaint:true,physicalAdjustment:'real-recessed-silkstone-crystal-sculpture-fixed',collection:'HOT WHEELS DESIGNER / ARSHAM ERODED / '+r.sku,layout:'中置后驱',drive:'RWD',gearbox:r.gears+' 速（游戏估算）',wheel:r.paint,trim:r.paint,estimated:true,sources:[['Mattel · '+r.sku+' 官方实物雕塑、多角度与Silkstone晶体','https://creations.mattel.com/products/'+url],['Mattel · Daniel Arsham 完整八件实体档案','https://creations.mattel.com/products/hot-wheels-arsham-bundle-jkj11']],dimensionNote:note+' 依据真实物理照片原生建立凹槽与晶体棱面，不是照片纹理，动力为游戏估算。'});DESIGNER_PAINT[r.key]={id:r.id,number:r.sku,finishes:[{name:r.sku+' 原版Silkstone侵蚀雕塑',ink:r.paint,paint:r.paint,coat:[-1,.58,.04,0]},{name:r.sku+' 浅色净漆（模拟）',ink:r.paint,paint:r.paint,coat:[.05,.43,.09,0]},{name:r.sku+' 石墨（模拟）',ink:'#39383b',paint:'#39383b',coat:[.10,.20,.17,0]}]};}

const rsa='designer-jgk64',rsaYellow='#efd51c';
DESIGNER_CARS.push({id:5017,key:rsa,code:'RSA',name:'1973 Porsche 911 RSA · Daniel Arsham · Designer',short:'911 RSA Arsham',make:'Porsche · Daniel Arsham',year:1973,designerReleaseYear:2025,physicalSku:'JGK64',sku:'JGK64',physicalEdition:'designer-2025-JGK64-arsham-rsa',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / ARSHAM VICTORY LAP / JGK64',engine:'2.7 L 水平对置六缸（游戏估算）',layout:'后置后驱',drive:'RWD',gearbox:'5 速手动',gears:5,shift:.29,ps:210,kw:154,nm:255,kg:1075,zero100:6.3,vmax:240,rpm:{torque:[4000,4500],power:[5700,6200]},dims:{length:4.25,width:1.78,height:1.28,wheelbase:2.272,trackF:1.49,trackR:1.51},tyres:{front:'185/70 R15',rear:'215/65 R15',rimF:15,rimR:15},est:{lat:.88,brake:.90,down:.01,redline:6500,front:.39},paint:rsaYellow,trim:'#b18a61',wheel:'#168ab7',estimated:true,physicalAdjustment:'fixed-integrated-rs-ducktail',sources:[['Mattel · JGK64 2025第九次 Arsham 联名、黄色实体、多面实物与双色棕色宽条绒内饰','https://creations.mattel.com/products/hot-wheels-x-daniel-arsham-1973-porsche-911-rsa-jgk64']],dimensionNote:'2025 JGK64 胜利圈实体黄色 1973 911 RSA，按官方实物校正窄前后翼、固定短宽鸭尾而非930鲸尾、分段后灯、金属银蓝5辐轮、蓝色Arsham侧字及细线、棕双色宽条绒座椅、蓝橙1973 RSA牌和透明玻璃。图案原生矢量重绘，动力为游戏估算。'});
DESIGNER_PAINT[rsa]={id:5017,number:'JGK64',finishes:[{name:'Arsham RSA 原版黄 · JGK64',ink:rsaYellow,paint:rsaYellow,coat:[-1,.20,.12,0],art:1},{name:'JGK64 黄色净漆（模拟）',ink:rsaYellow,paint:rsaYellow,coat:[.08,.17,.15,0]},{name:'JGK64 石墨（模拟）',ink:'#39383b',paint:'#39383b',coat:[.10,.20,.17,0]}]};
DESIGNER_ART[rsa]=[a=>{
 const z=d=>d-2.071,cyan='#159fc2';
 a.both(()=>{
  a.line(cyan,.016,[z(1.28),.309],[z(2.40),.31],[z(2.84),.334]);
  a.word('Arsham',z(2.054),.427,.162,cyan,{slant:1,squash:1.20});
 });
}];

// Remaining four Arsham sculptural releases, independently matched to exact physical SKUs.
DESIGNER_CARS.push({"engine":"3.3 L 涡轮增压水平对置六缸 · 模拟估算","layout":"后置后驱","drive":"RWD","gearbox":"4 速手动 · 模拟","ps":300,"kw":221,"nm":412,"kg":1300,"zero100":5.4,"vmax":260,"gears":4,"shift":0.25,"rpm":{"torque":[3800,4200],"power":[5300,5500]},"dims":{"length":4.291,"width":1.8,"height":1.255,"wheelbase":2.272,"trackF":1.49,"trackR":1.51},"tyres":{"front":"205/50 R16","rear":"225/50 R16","rimF":16,"rimR":16},"est":{"lat":0.92,"brake":0.91,"down":0,"downAt":250,"front":0.39,"redline":6600,"cda":0.63},"id":5018,"key":"designer-hpj27","code":"E93","name":"1986 Porsche 930 · Eroded · Daniel Arsham","short":"Eroded 930","make":"Porsche · Daniel Arsham","year":1986,"designerReleaseYear":2023,"physicalSku":"HPJ27","sku":"HPJ27","physicalEdition":"designer-2023-HPJ27-silkstone-eroded","series":"Designer 联名","physicalPlainPaint":true,"physicalAdjustment":"real-recessed-silkstone-crystal-sculpture-fixed","collection":"HOT WHEELS DESIGNER / ARSHAM ERODED / HPJ27","paint":"#e8e5dd","wheel":"#e8e5dd","trim":"#e8e5dd","estimated":true,"studioHeight":1.35,"sources":[["Mattel · HPJ27 官方实体实物、各面照片及材质","https://creations.mattel.com/products/hot-wheels-daniel-arsham-eroded-porsche-930-and-rally-case-hpj27"]],"dimensionNote":"官方HPJ27第一轮白色930与收纳盒套装，仅计实际车一辆。原版前盖、左右车侧和车顶的灰白矿物结晶，固定鲸尾、横向格栅与白色五孔轮；实体模型外形按约1.35m等比例展示高度估计，区别于实车1.255m。 凹蚀与晶体为实建几何、非照片；动力按同型车游戏估算。"});
DESIGNER_PAINT["designer-hpj27"]={"id":5018,"number":"HPJ27","finishes":[{"name":"HPJ27 原版侵蚀雕塑","ink":"#e8e5dd","paint":"#e8e5dd","coat":[-1,0.58,0.04,0]},{"name":"HPJ27 原色净漆（模拟）","ink":"#e8e5dd","paint":"#e8e5dd","coat":[0.05,0.43,0.09,0]},{"name":"HPJ27 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.1,0.2,0.17,0]}]};
DESIGNER_CARS.push({"engine":"3.3 L 涡轮增压水平对置六缸 · 模拟估算","layout":"后置后驱","drive":"RWD","gearbox":"4 速手动 · 模拟","ps":300,"kw":221,"nm":412,"kg":1390,"zero100":6.4,"vmax":223,"gears":4,"shift":0.25,"rpm":{"torque":[3800,4200],"power":[5300,5500]},"dims":{"length":4.291,"width":1.83,"height":1.53,"wheelbase":2.272,"trackF":1.5,"trackR":1.52},"tyres":{"front":"205/70 R15","rear":"215/70 R15","rimF":15,"rimR":15},"est":{"lat":0.85,"brake":0.86,"down":0,"downAt":250,"front":0.39,"redline":6600,"cda":0.85},"id":5019,"key":"designer-hpj31","code":"ESF","name":"1986 Porsche 911 Turbo Safari · Eroded · Daniel Arsham","short":"Eroded Safari","make":"Porsche · Daniel Arsham","year":1986,"designerReleaseYear":2024,"physicalSku":"HPJ31","sku":"HPJ31","physicalEdition":"designer-2024-HPJ31-silkstone-eroded","series":"Designer 联名","physicalPlainPaint":true,"physicalAdjustment":"real-recessed-silkstone-crystal-sculpture-fixed","collection":"HOT WHEELS DESIGNER / ARSHAM ERODED / HPJ31","paint":"#bfc1bf","wheel":"#bfc1bf","trim":"#bfc1bf","estimated":true,"sources":[["Mattel · HPJ31 官方实体实物、各面照片及材质","https://creations.mattel.com/products/eroded-porsche-safari-hot-wheels-daniel-arsham-hpj31"]],"dimensionNote":"官方HPJ31浅灰色Safari，抬升越野悬挂、五孔宽胎、四个附加圆形射灯、护杠、开放式四横杆行李架、挡泥板和底边护条；按对应实物位置雕蚀。 凹蚀与晶体为实建几何、非照片；动力按同型车游戏估算。"});
DESIGNER_PAINT["designer-hpj31"]={"id":5019,"number":"HPJ31","finishes":[{"name":"HPJ31 原版侵蚀雕塑","ink":"#bfc1bf","paint":"#bfc1bf","coat":[-1,0.58,0.04,0]},{"name":"HPJ31 原色净漆（模拟）","ink":"#bfc1bf","paint":"#bfc1bf","coat":[0.05,0.43,0.09,0]},{"name":"HPJ31 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.1,0.2,0.17,0]}]};
DESIGNER_CARS.push({"engine":"6.4 L V8 · 模拟估算","layout":"前置后驱","drive":"RWD","gearbox":"模拟4速","ps":320,"kw":235,"nm":579,"kg":1505,"zero100":6.8,"vmax":207,"gears":4,"shift":0.27,"rpm":{"torque":[2700,3200],"power":[4700,5200]},"dims":{"length":4.6,"width":1.87,"height":1.37,"wheelbase":2.743,"trackF":1.52,"trackR":1.54},"tyres":{"front":"215/65 R15","rear":"225/65 R15","rimF":15,"rimR":15},"est":{"lat":0.83,"brake":0.86,"down":0,"downAt":230,"redline":5700,"front":0.56,"cda":0.79},"id":5020,"key":"designer-hpj33","code":"EBU","name":"1968 Ford Mustang Fastback · Eroded · Daniel Arsham","short":"Eroded Mustang","make":"Ford · Daniel Arsham","year":1968,"designerReleaseYear":2024,"physicalSku":"HPJ33","sku":"HPJ33","physicalEdition":"designer-2024-HPJ33-silkstone-eroded","series":"Designer 联名","physicalPlainPaint":true,"physicalAdjustment":"real-recessed-silkstone-crystal-sculpture-fixed","collection":"HOT WHEELS DESIGNER / ARSHAM ERODED / HPJ33","paint":"#303335","wheel":"#303335","trim":"#303335","estimated":true,"studioLength":4.81,"studioHeight":1.44,"sources":[["Mattel · HPJ33 官方实体实物、各面照片及材质","https://creations.mattel.com/products/eroded-ford-mustang-hot-wheels-daniel-arsham-hpj33"]],"dimensionNote":"官方HPJ33 Bullitt深黑Silkstone快背，黑灰经典五辐、前盖、两侧、车顶和尾部独立矿物结晶，固定不透明挡风；实体快背比例按约4.81m展示长与1.44m展示高估计，区别于游戏实车参数。 凹蚀与晶体为实建几何、非照片；动力按同型车游戏估算。"});
DESIGNER_PAINT["designer-hpj33"]={"id":5020,"number":"HPJ33","finishes":[{"name":"HPJ33 原版侵蚀雕塑","ink":"#303335","paint":"#303335","coat":[-1,0.58,0.04,0]},{"name":"HPJ33 原色净漆（模拟）","ink":"#303335","paint":"#303335","coat":[0.05,0.43,0.09,0]},{"name":"HPJ33 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.1,0.2,0.17,0]}]};
DESIGNER_CARS.push({"engine":"虚构中置 V8 概念车（模拟）","layout":"中置后驱","drive":"RWD","gearbox":"4 速自动","ps":320,"kw":235,"nm":400,"kg":1450,"zero100":6,"vmax":222,"gears":4,"shift":0.28,"rpm":{"power":[6000,6000],"torque":[4400,4400]},"dims":{"length":4.46,"width":1.96,"height":1.5,"wheelbase":2.84,"trackF":1.56,"trackR":1.56},"tyres":{"front":"245/62 R17","rear":"245/62 R17","rimF":17,"rimR":17},"est":{"lat":0.9,"brake":0.88,"down":0,"redline":6600,"front":0.46},"id":5021,"key":"designer-hpj34","code":"EDE","name":"Deora II · Eroded Bronze · Daniel Arsham","short":"Eroded Deora II","make":"Hot Wheels · Daniel Arsham","year":1999,"designerReleaseYear":2023,"physicalSku":"HPJ34","sku":"HPJ34","physicalEdition":"designer-2023-HPJ34-silkstone-eroded","series":"Designer 联名","physicalPlainPaint":true,"physicalAdjustment":"real-recessed-silkstone-crystal-sculpture-fixed","collection":"HOT WHEELS DESIGNER / ARSHAM ERODED / HPJ34","paint":"#319d97","wheel":"#319d97","trim":"#319d97","estimated":true,"sources":[["Mattel · HPJ34 官方实体实物、各面照片及材质","https://creations.mattel.com/products/hot-wheels-x-daniel-arsham-eroded-deora-ii-hpj34"]],"dimensionNote":"官方HPJ34经铜绿氧化的青铜色Deora II，原版五辐轮与车身铜绿色，橘铜矿物碎晶凹穴与凸起晶面，固定冲浪板和不透明舱。 凹蚀与晶体为实建几何、非照片；动力按同型车游戏估算。"});
DESIGNER_PAINT["designer-hpj34"]={"id":5021,"number":"HPJ34","finishes":[{"name":"HPJ34 原版侵蚀雕塑","ink":"#319d97","paint":"#319d97","coat":[-1,0.58,0.04,0]},{"name":"HPJ34 原色净漆（模拟）","ink":"#319d97","paint":"#319d97","coat":[0.05,0.43,0.09,0]},{"name":"HPJ34 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.1,0.2,0.17,0]}]};

// Three physical off-road collaborations; each SKU is separate from RLC/NFT.
DESIGNER_CARS.push({"series":"Designer 联名","estimated":true,"physicalVectorLivery":true,"id":5022,"sku":"HYP66","code":"WBR","name":"1985 Ford Bronco · Wrangler · Designer","short":"Wrangler Bronco","make":"Ford × Wrangler","year":1985,"designerReleaseYear":2024,"paint":"#e5e5df","trim":"#27292b","wheel":"#26292b","engine":"5.8 L V8（游戏估算）","layout":"前置四驱","drive":"AWD","gearbox":"4 速自动（模拟）","gears":4,"shift":0.35,"ps":211,"kw":155,"nm":414,"kg":2100,"zero100":10.3,"vmax":167,"rpm":{"torque":[2400,2800],"power":[3800,4200]},"dims":{"length":4.80,"width":2.04,"height":1.95,"wheelbase":2.66,"trackF":1.68,"trackR":1.68},"tyres":{"front":"275/75 R16","rear":"275/75 R16","rimF":16,"rimR":16},"est":{"lat":0.7,"brake":0.74,"down":0,"redline":5100,"front":0.52,"cda":1.18},"physicalAdjustment":"fixed-rear-spare-and-blue-cap","dimensionNote":"2024 HYP66 实体联名，独立第三代85 Bronco 短轴两门，原版白珠光、蓝硬顶、蓝/橙/红/黄复古条纹及 Wrangler 字样矢量、镀锌护杠、原版黑十辐越野轮、固定后备胎，轻烟玻璃黑内饰，无虚构可动件。动力和含备胎尺寸为游戏估算。","key":"designer-hyp66","physicalSku":"HYP66","physicalEdition":"designer-2024-HYP66","collection":"HOT WHEELS DESIGNER / HYP66","sources":[["Mattel · original physical release SKU HYP66","https://creations.mattel.com/products/hot-wheels-wrangler-85-ford-bronco-hyp66"],["Orange Track Diecast · 2024-08-06 physical release and collector review","https://orangetrackdiecast.com/2024/08/05/hot-wheels-x-wrangler-85-ford-bronco-drops-on-mattel-creations-august-6th/"]]});
DESIGNER_PAINT["designer-hyp66"]={"id":5022,"number":"HYP66","finishes":[{"name":"HYP66 原版联名涂装","ink":"#e5e5df","paint":"#e5e5df","coat":[0.11,0.43,0.29,0]},{"name":"HYP66 原色展示（模拟）","ink":"#e5e5df","paint":"#e5e5df","coat":[0.08,0.2,0.22,0]},{"name":"HYP66 石墨展示（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.1,0.2,0.17,0]}]};
DESIGNER_CARS.push({"series":"Designer 联名","estimated":true,"physicalVectorLivery":true,"id":5023,"sku":"HWF10","code":"D75","name":"1987 Porsche 944 Dirtmeister · Mobil 1 · Designer","short":"944 Dirtmeister","make":"Porsche × Mobil 1","year":1987,"designerReleaseYear":2024,"paint":"#191d20","trim":"#1d2223","wheel":"#a56939","engine":"2.5 L 涡轮增压直四（游戏估算）","layout":"前置后驱","drive":"RWD","gearbox":"5 速手动（模拟）","gears":5,"shift":0.26,"ps":260,"kw":191,"nm":360,"kg":1400,"zero100":6.7,"vmax":205,"rpm":{"torque":[3200,3600],"power":[5500,5900]},"dims":{"length":4.49,"width":1.9,"height":1.67,"wheelbase":2.4,"trackF":1.57,"trackR":1.57},"tyres":{"front":"235/70 R16","rear":"245/70 R16","rimF":16,"rimR":16},"est":{"lat":0.83,"brake":0.84,"down":0.01,"redline":6600,"front":0.5,"cda":0.94},"physicalAdjustment":"fixed-safari-wagon-roof-rack-and-lights","dimensionNote":"2024实体 HWF10 黑色 Dirtmeister 944 拉力旅行版，Mobil 1、75、海沫绿色车身、黄黑斜线、古铜 Baja 越野孔轮、三只独立前部灯、银下护板、固定车顶架及双组顶灯、烟色玻璃黑内饰。官方商品页明确效果图是渲染；实物开箱交叉核实已交付。图案独立矢量近似，动力尺寸为游戏估算。","key":"designer-hwf10","physicalSku":"HWF10","physicalEdition":"designer-2024-HWF10","collection":"HOT WHEELS DESIGNER / HWF10","sources":[["Mattel · original physical release SKU HWF10","https://creations.mattel.com/products/hot-wheels-mobil-1-porsche-dirtmeister-944-hwf10"],["Wheel Wonderland · HWF10 physical 2024 edition details","https://www.wheelwonderland.com/en/specials/porsche-944-dirtmeister-hwf10/"],["Actual delivered physical diecast unboxing","https://www.youtube.com/watch?v=CHbZruRrcdw"]]});
DESIGNER_PAINT["designer-hwf10"]={"id":5023,"number":"HWF10","finishes":[{"name":"HWF10 原版联名涂装","ink":"#191d20","paint":"#191d20","coat":[-1,0.15,0.19,0]},{"name":"HWF10 原色展示（模拟）","ink":"#191d20","paint":"#191d20","coat":[0.08,0.2,0.22,0]},{"name":"HWF10 石墨展示（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.1,0.2,0.17,0]}]};
DESIGNER_CARS.push({"series":"Designer 联名","estimated":true,"physicalVectorLivery":true,"id":5024,"sku":"HYH22","code":"RRC","name":"1995 Nissan Skyline GT-R R33 · Rally Resilience · Designer","short":"Rally Resilience R33","make":"Nissan × Ultimate Challenge","year":1995,"designerReleaseYear":2024,"paint":"#ce252b","trim":"#252627","wheel":"#26282a","engine":"RB26DETT 2.6 L 双涡轮直六（游戏估算）","layout":"前置四驱","drive":"AWD","gearbox":"5 速手动（模拟）","gears":5,"shift":0.24,"ps":380,"kw":280,"nm":490,"kg":1600,"zero100":5.6,"vmax":227,"rpm":{"torque":[4200,4500],"power":[6500,6900]},"dims":{"length":4.78,"width":2.02,"height":1.53,"wheelbase":2.72,"trackF":1.64,"trackR":1.66},"tyres":{"front":"265/65 R17","rear":"265/65 R17","rimF":17,"rimR":17},"est":{"lat":0.86,"brake":0.9,"down":0.04,"redline":7900,"front":0.55,"cda":0.93},"physicalAdjustment":"fixed-molded-fifth-wheel-and-safari-wing","dimensionNote":"HYH22 2023大赛获胜车型，实体2024交付；荒漠抬高R33糖果红车体、独立外扩翼子板、固定倾斜第五轮、四圆前照灯与两边柱灯、原版黑色Turbomac越野轮、黑粉火焰与1号、UNLOCK YOUR COURAGE/UNSTOPPABLE字样、固定双柱尾翼。与NFT R33普通公路车型完全不同。尺寸动力为游戏估算，图案单独矢量近似。","key":"designer-hyh22","physicalSku":"HYH22","physicalEdition":"designer-2024-HYH22","collection":"HOT WHEELS DESIGNER / HYH22","sources":[["Mattel · original physical release SKU HYH22","https://creations.mattel.com/products/hot-wheels-ultimate-challenge-nissan-skyline-gt-r-r33-hyh22"],["FindMyHW · actual 2024 physical HYH22","https://findmyhw.com/en/diecast-hot-wheels/rally-resilience-nissan-skyline-r33-HYH22_1"],["Mattel · 2023 order and 2024 fulfillment","https://community.creations.mattel.com/forums/topic/136629-hot-wheels-ultimate-challenge-winner-%E2%80%93-the-nissan-skyline-gt-r-r33-made-to-order-sale-window-88-94-expected-to-ship-by-july-2024-all-purpose-topic/"]]});
DESIGNER_PAINT["designer-hyh22"]={"id":5024,"number":"HYH22","finishes":[{"name":"HYH22 原版联名涂装","ink":"#ce252b","paint":"#ce252b","coat":[0.08,0.83,0.63,0]},{"name":"HYH22 原色展示（模拟）","ink":"#ce252b","paint":"#ce252b","coat":[0.08,0.2,0.22,0]},{"name":"HYH22 石墨展示（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.1,0.2,0.17,0]}]};

DESIGNER_CARS.push({"id":5025,"key":"designer-hxd50","sku":"HXD50","physicalSku":"HXD50","physicalEdition":"designer-2025-HXD50-kenny-scharf","code":"KST","name":"1967 Custom T-Bird · Kenny Scharf · Designer","short":"Kenny Scharf T-Bird","make":"Ford × Kenny Scharf","year":1967,"designerReleaseYear":2025,"series":"Designer 联名","collection":"HOT WHEELS DESIGNER / KENNY SCHARF / HXD50","engine":"1967 Thunderbird 390 V8（游戏估算）","layout":"前置后驱","drive":"RWD","gearbox":"3 速自动","gears":3,"shift":0.36,"ps":315,"kw":232,"nm":579,"kg":1940,"zero100":8.8,"vmax":196,"rpm":{"torque":[2800,3400],"power":[4500,4900]},"dims":{"length":5.12,"width":1.9,"height":1.44,"wheelbase":2.913,"trackF":1.56,"trackR":1.6},"tyres":{"front":"215/51 R17","rear":"245/45 R17","rimF":17,"rimR":17},"atlas":{"half":2.72,"y":0.95,"side":0.62,"tail":4.85},"est":{"lat":0.73,"brake":0.78,"down":0,"redline":5500,"front":0.56},"paint":"#16b2cd","trim":"#f1f0e8","wheel":"#c4c9c9","estimated":true,"open":{"name":["打开原版机盖","关闭机盖"],"view":2,"angle":0.88,"shot":{"a":0.66,"R":7.6,"h":3.3,"y":0.76,"z":-1.15}},"sources":[["Mattel · HXD50 2025实体，开盖及涂装各角度官方实物照片","https://creations.mattel.com/products/hot-wheels-x-kenny-scharf-vehicle-hxd50"],["Die Carz · HXD50-9893 2025 physical release","https://diecarz.com/cars/hotwheels/custom-t-bird-064160"],["Mattel · JKN09 签名版本同款车，不重复收录签名展盒","https://creations.mattel.com/products/hot-wheels-x-kenny-scharf-vehicle-jkn09"]],"dimensionNote":"2025 HXD50 原版16的Custom T-Bird重制联名：青蓝金属漆、白内饰、清浅玻璃、原版真实开合发动机盖、Neo Classics镀铬五辐红线轮、银底与红边格栅。侧面红色Karbombz长尾生物、顶盖眼睛、白弹簧与星芒、引擎盖绿色脸、车尾两眼等按官方实物照片逐笔重画，不使用商品照片贴图；车身换成车库里同款铸模的精细版，机盖下有完整发动机舱。签名展盒 JKN09 为同一车身与涂装，不重复计数。动力与尺寸游戏估算。"});
DESIGNER_PAINT["designer-hxd50"]={"id":5025,"number":"HXD50","finishes":[{"name":"HXD50 Kenny Scharf 原版青蓝","ink":"#16b2cd","paint":"#16b2cd","coat":[0.1,0.61,0.49,0],"art":1},{"name":"HXD50 原色展示（模拟）","ink":"#16b2cd","paint":"#16b2cd","coat":[0.08,0.2,0.22,0]},{"name":"HXD50 石墨展示（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.1,0.2,0.17,0]}]};
// The creatures of HXD50, drawn for this game after the photographs: p(x, y) turns a point of the side view into a distance from the nose and a height.
DESIGNER_ART['designer-hxd50']=[t=>{const s=studio(t,{front:.921,wb:2.913}),{flank,plan,trace,curve,line,c,X,Y,M}=s;
 const K='#1a1216',R='#c5202b',D='#7d1119',P='#f4a79c',W='#f5f6ee',G='#c9d84a',O='#7f9a2c';
 const p=(x,y)=>[(1185-x)/270.5+.921,.075+1.12*(1645+(1185-x)*.0508-y)/270.5],run=(...q)=>q.map(([x,y])=>p(x,y));
 const shape=(pts,ink,edge=K,w=.018)=>{trace(curve(pts,true),{line:edge,w:w*2});trace(curve(pts,true),{fill:ink});},open=(pts,ink,w)=>trace(curve(pts),{line:ink,w});
 const ring=(x,y,a,b,turn=0,n=14)=>Array.from({length:n},(_,i)=>{const q=i*2*Math.PI/n,u=a*Math.cos(q),v=b*Math.sin(q);return [x+u*Math.cos(turn)-v*Math.sin(turn),y+u*Math.sin(turn)+v*Math.cos(turn)];});
 // (a ball lit from one side: dark rim, colour, glow)
 const ball=(x,y,a,b,turn=0,lit=[-.35,.35],inks=[D,R,'#ea4a42',P])=>{shape(ring(x,y,a,b,turn),inks[0]);shape(ring(x+lit[0]*a*.10,y+lit[1]*b*.10,a*.90,b*.88,turn),inks[1],inks[1],0);shape(ring(x+lit[0]*a*.45,y+lit[1]*b*.45,a*.48,b*.46,turn),inks[2],inks[2],0);shape(ring(x+lit[0]*a*.95,y+lit[1]*b*.95,a*.20,b*.17,turn),inks[3],inks[3],0);};
 // (an eye: lid, white with a shadow above, iris, pupil, glint)
 const eye=(x,y,a,b,turn,[u,v],lid,white,iris,rim,size=.58)=>{shape(ring(x,y,a,b,turn),lid);shape(ring(x,y,a*.76,b*.74,turn),white,K,.007);const r=b*size,q=[x+u*a*Math.cos(turn)-v*b*Math.sin(turn),y+u*a*Math.sin(turn)+v*b*Math.cos(turn)];
  shape(ring(...q,r,r),rim,K,.005);shape(ring(...q,r*.74,r*.74),iris,iris,0);shape(ring(...q,r*.36,r*.36),K,K,0);shape(ring(q[0]-r*.28,q[1]+r*.30,r*.15,r*.15),W,W,0);};
 const star=(x,y,r,ink,n=5,w=.013,f=1)=>{for(let i=0;i<n;i++){const a=i*Math.PI/n+.2,k=r*(i%2?.72:1);line(ink,w,[x-k*Math.cos(a),y-k*f*Math.sin(a)],[x+k*Math.cos(a),y+k*f*Math.sin(a)]);}};
 const coil=([x0,y0],[x1,y1],n,r,ink,w)=>{const l=Math.hypot(x1-x0,y1-y0),u=(x1-x0)/l,v=(y1-y0)/l,q=Array.from({length:n*8+1},(_,i)=>{const t=i/(n*8),a=i*Math.PI/4,g=r*(.75+.25*Math.sin(Math.PI*t)),e=g*.62*Math.sin(a),h=g*Math.cos(a);return [x0+u*(l*t+e)-v*h,y0+v*(l*t+e)+u*h];});open(q,ink,w);};
 flank(()=>{
  // ---- the long red creature: two tails, a nose, an eye, a mouth full of light ----
  const body=run([250,1488],[350,1473],[500,1463],[640,1455],[800,1449],[900,1451],[985,1460],[1030,1476],[1052,1502],[1050,1540],[1000,1572],[930,1582],[840,1590],[740,1588],[640,1580],[535,1566],[620,1556],[686,1546],[702,1530],[682,1513],[600,1502],[450,1493]);
  shape(body,R,K,.014);
  open(run([536,1566],[640,1573],[740,1579],[850,1579]),D,.030);open(run([690,1512],[716,1530],[700,1548]),D,.022);
  open(run([330,1479],[500,1470],[660,1463],[800,1459],[880,1461],[905,1474],[892,1492],[868,1504]),P,.024);open(run([420,1474],[560,1467],[700,1461],[800,1458]),W,.011);
  open(run([560,1562],[640,1560],[700,1554],[728,1534]),P,.014);
  const [mx,my]=p(790,1545);shape(ring(mx,my,.185,.105,.10),K,D,.016);shape(ring(mx+.045,my-.004,.075,.058),G,K,.006);open(run([772,1540],[780,1532],[790,1538]),O,.010);
  for(const q of [[[812,1524],[826,1522],[826,1536],[814,1536]],[[820,1552],[836,1548],[838,1562],[824,1566]],[[790,1522],[800,1521],[800,1532],[791,1532]]])t.fill(W,...run(...q));
  star(...p(836,1538),.125,W,5,.013);
  eye(...p(972,1500),.165,.110,-.18,[-.18,-.10],D,W,G,O,.62);
  ball(...p(1003,1546),.265,.135,.04,[.30,.45]);
  // ---- springs, stars, the small one behind the hind wheel ----
  coil(p(505,1482),p(310,1484),10,.050,K,.009);coil(p(1262,1477),p(1392,1479),9,.046,W,.011);star(...p(632,1530),.075,K,4,.011);
  shape(run([98,1524],[130,1546],[180,1560],[230,1552],[282,1532],[262,1522],[225,1530],[180,1526],[140,1514]),R,K,.011);open(run([126,1530],[180,1542],[240,1536]),P,.012);for(const x of [186,214])shape(ring(...p(x,1535),.030,.024),G,K,.005);
  star(...p(256,1566),.085,K,4,.011);open(run([108,1520],[116,1502],[126,1512],[120,1522]),K,.009);
  star(3.560,1.215,.130,W,5,.014);
 });
 plan(()=>{for(const k of [-1,1]){const m=([d,x])=>[d,x*k],q=(...a)=>a.map(m);
   // ---- bonnet: eyes at the corners of the lid, springs beside the bulge ----
   eye(.300,k*.475,.205,.185,0,[-.10,-k*.10],R,W,G,O,.56);open(ring(.300,k*.475,.178,.160).slice(5,11),P,.014);
   coil(m([.560,.520]),m([1.240,.545]),11,.062,W,.013);
   // ---- roof: ears that run back to the corners, an eye in each; an arm along each side of the screen, teeth between ----
   shape(q([2.860,.060],[3.000,.060],[3.170,.180],[3.330,.340],[3.480,.520],[3.700,.700],[3.480,.650],[3.250,.600],[3.040,.500],[2.900,.340],[2.820,.180]),R,K,.014);
   open(q([2.960,.110],[3.140,.230],[3.300,.380],[3.440,.530]),P,.016);
   eye(3.050,k*.335,.190,.088,k*.72,[-.30,0],D,W,G,O,.66);
   shape(q([2.700,.040],[2.720,.200],[2.620,.300],[2.500,.420],[2.440,.560],[2.260,.640],[2.060,.680],[2.060,.560],[2.220,.520],[2.330,.440],[2.420,.320],[2.520,.190],[2.560,.060]),R,K,.014);
   open(q([2.650,.220],[2.540,.350],[2.450,.480],[2.270,.580],[2.100,.620]),P,.015);
   for(const [d,x,w,l] of [[2.500,.105,.070,.300],[2.400,.320,.062,.240]])shape(q([d+.02,x-w],[d-.10,x-w*.78],[d-l,x+.01],[d-.10,x+w*.70],[d+.02,x+w]),'#dfe9b4',K,.008),open(q([d-.02,x+w*.3],[d-l*.6,x+w*.16]),'#86a85a',.014);
   star(2.620,k*.560,.085,K,5,.011);
   // ---- boot: two great eyes, lids of lime ----
   eye(4.560,k*.470,.280,.235,k*-.12,[.20,-k*.10],G,W,R,D,.50);open(ring(4.560,k*.470,.245,.205).slice(4,9),'#e9f08a',.016);
  }
  ball(.300,0,.165,.215,0,[-.30,.35]);ball(2.760,0,.165,.235,0,[.25,.40]);ball(4.640,0,.135,.190,0,[.30,.30],[O,G,'#dfe870','#f6f8c8']);
  // ---- the face on the bulge, its brow to the rear ----
  const face=[[1.250,.290],[1.170,0],[1.250,-.290],[1.000,-.235],[.720,-.280],[.790,0],[.720,.280],[1.000,.235]],concave=(l)=>{const g=face.map(([d,x])=>[1+(d-1)*l,x*l]);return (m,n,b)=>{m(...g[0]);for(let i=0;i<8;i+=2){const [a,z]=[g[i+1],g[(i+2)%8]],o=g[i];b(o[0]+(a[0]-o[0])*1.15,o[1]+(a[1]-o[1])*.75,z[0]+(a[0]-z[0])*1.15,z[1]+(a[1]-z[1])*.75,...z);}};};
  trace(concave(1.03),{line:K,w:.022});trace(concave(1),{fill:O});trace(concave(.90),{fill:G});
  for(const k of [-1,1]){eye(1.120,k*.125,.046,.082,k*.42,[0,-k*.18],K,W,R,D,.44);line(K,.016,[1.185,k*.200],[1.120,k*.045]);}
  ball(1.000,0,.072,.056,0,[.2,.2],[O,G,'#dfe870','#f0f5b0']);
  open([[.865,-.160],[.905,-.080],[.915,0],[.905,.080],[.865,.160]],K,.052);open([[.868,-.148],[.905,-.076],[.914,0],[.905,.076],[.868,.148]],W,.026);
  // ---- a spiral and a star ----
  open(Array.from({length:34},(_,i)=>{const a=i*.42,r=.006+.0036*i;return [3.290+r*Math.cos(a),r*1.15*Math.sin(a)];}),W,.011);star(4.170,0,.150,K,5,.014);
  line(R,.060,[.030,-.72],[.030,.72]);line(R,.060,[1.640,-.72],[1.625,0],[1.640,.72]);line(P,.011,[1.650,-.68],[1.636,0],[1.650,.68]);
 });
}];

DESIGNER_CARS.push({"id":5026,"key":"designer-jnn04","sku":"JNN04","physicalSku":"JNN04","physicalEdition":"designer-2026-JNN04-naruto-s15","code":"NAR","name":"1999 Nissan Silvia S15 · Naruto · Designer","short":"Naruto Silvia S15","make":"Nissan × NARUTO","year":1999,"designerReleaseYear":2026,"series":"Designer 联名","collection":"HOT WHEELS DESIGNER / NARUTO / JNN04","engine":"SR20DET 2.0 L 涡轮直四（游戏估算）","layout":"前置后驱","drive":"RWD","gearbox":"6 速手动","gears":6,"shift":0.25,"ps":250,"kw":184,"nm":275,"kg":1240,"zero100":6.4,"vmax":238,"rpm":{"torque":[4400,4800],"power":[6400,6400]},"dims":{"length":4.46,"width":1.84,"height":1.245,"wheelbase":2.525,"trackF":1.49,"trackR":1.5},"tyres":{"front":"215/45 R17","rear":"235/45 R17","rimF":17,"rimR":17},"est":{"lat":0.91,"brake":0.91,"down":0.02,"redline":7400,"front":0.54,"cda":0.66},"paint":"#d7a62c","trim":"#262932","wheel":"#a2774e","estimated":true,"physicalVectorLivery":true,"physicalAdjustment":"fixed-spoiler-two-independent-naruto-vector-poses","sources":[["Mattel · JNN04 2026 原版实物、Frosted Spectraflame Gold、左右不同动画姿势","https://creations.mattel.com/products/hot-wheels-x-naruto-nissan-silvia-s15-jnn04"],["Mattel · 2026-03-19 原版正式销售记录","https://community.creations.mattel.com/forums/topic/150259-mattel-creations-revealed-hot-wheels-naruto-deco-nissan-s15-silvia-on-sale-march-19-2026-all-purpose-topic/"]],"dimensionNote":"2026 JNN04 真实金色 Nissan Silvia S15 联名实体，低身三孔前保险杠、窄双投射头灯、深色固定尾翼、古铜现代五辐 Real Riders、浅蓝透明窗黑座舱、蓝白浪和橙色笔触、左右不同火影动作及白色黑描边机盖与车牌，均为手工原生矢量近似而非商品照片贴图。固定尾翼，无未经证实可动部件；动力和含车模宽体尺寸为驾驶模拟估算。"});
DESIGNER_PAINT["designer-jnn04"]={"id":5026,"number":"JNN04","finishes":[{"name":"JNN04 Naruto 原版冰霜金","ink":"#d7a62c","paint":"#d7a62c","coat":[0.20,0.25,0.19,0.12]},{"name":"JNN04 原色展示（模拟）","ink":"#d7a62c","paint":"#d7a62c","coat":[0.08,0.2,0.22,0]},{"name":"JNN04 石墨展示（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.1,0.2,0.17,0]}]};

DESIGNER_CARS.push({"id":5027,"key":"designer-jdk37-312p","sku":"JDK37","physicalSku":"JDK37","physicalEdition":"designer-2025-JDK37-312p-25","specComponent":"312 P #25","code":"H25","name":"1969 Ferrari 312 P #25 · Heritage Set · Designer","short":"312 P Heritage #25","make":"Ferrari × Hot Wheels","year":1969,"designerReleaseYear":2025,"series":"Designer 联名","collection":"HOT WHEELS DESIGNER / FERRARI HERITAGE SET / JDK37 · 312 P","engine":"3.0 L V12（原型车模拟）","layout":"中置后驱","drive":"RWD","gearbox":"5 速手动","gears":5,"shift":0.2,"ps":436,"kw":321,"nm":333,"kg":680,"zero100":3.4,"vmax":318,"rpm":{"torque":[7600,7600],"power":[9800,9800]},"dims":{"length":4.23,"width":1.98,"height":0.89,"wheelbase":2.37,"trackF":1.485,"trackR":1.5},"tyres":{"front":"240/48 R15","rear":"330/42 R15","rimF":15,"rimR":15},"est":{"lat":1.35,"brake":1.3,"down":0.5,"redline":10400,"front":0.42},"paint":"#c70d19","trim":"#8c1820","wheel":"#c4c7c7","estimated":true,"physicalVectorLivery":true,"physicalAdjustment":"real-hinged-heritage-312p-deck-part-with-moving-25","open":{"name":["打开后引擎盖","关闭后引擎盖"],"view":3,"angle":-0.95,"shot":{"a":2.3415926535897933,"R":6.6,"h":2.05,"y":0.74,"z":0.62}},"sources":[["Mattel · 2025 JDK37 Ferrari Heritage Set 312P #25 真实开启后罩与深红座舱","https://creations.mattel.com/products/hot-wheels-x-ferrari-heritage-set-jdk37"],["OTD · 2025-04-07实际公布的两车套装，312P 新模与真实活动后罩","https://orangetrackdiecast.com/2025/04/07/hot-wheels-x-ferrari-heritage-set-now-on-sale/"],["Muncle Mikes · JDK37 2025重制与1970原创不同，套装 SKU","https://munclemikes.com/pages/hot-wheels-casting-1969-ferrari-312-p"]],"dimensionNote":"2025 JDK37 Heritage 套装实体一号组件 Ferrari 312P #25，镀银鲜红Spectraflame、深红内饰、透明低挡风玻璃、深碟五辐Neo-Classics银色红线、镀铬底盘与真实可开启后罩；正面、侧面及可动尾罩独立白底黑25号原生矢量重绘。另一辆499P #24（原车库既有 id135）独立组件，同一套装 SKU，不重复增加；不同于2026 JPM48 RLC 312P 和1970原始红线。动力/尺寸游戏估算。"});
DESIGNER_PAINT["designer-jdk37-312p"]={"id":5027,"number":"JDK37-312P","finishes":[{"name":"JDK37 312P #25 原版镀银鲜红","ink":"#c70d19","paint":"#c70d19","coat":[0,0.22,0.13,0]},{"name":"JDK37 312P 深红展示（模拟）","ink":"#c70d19","paint":"#c70d19","coat":[0.08,0.2,0.22,0]},{"name":"JDK37 312P 石墨展示（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.1,0.2,0.17,0]}]};

DESIGNER_CARS.push({"sku":"HRG98","physicalSku":"HRG98","designerReleaseYear":2023,"series":"Designer 联名","estimated":true,"physicalPlainPaint":true,"id":5028,"key":"designer-hrg98-dmc12","physicalEdition":"designer-2023-HRG98-dmc12","specComponent":"1981 DMC-12","code":"D81","name":"1981 DeLorean DMC-12 · HRG98 · Designer","short":"DMC-12 Zinc","make":"DeLorean × Hot Wheels","year":1981,"collection":"HOT WHEELS DESIGNER / DELOREAN COLLECTOR SET / HRG98 · DMC-12","engine":"PRV 2.85 L V6 自然吸气","layout":"后置后驱","drive":"RWD","gearbox":"3 速自动","gears":3,"shift":0.4,"ps":132,"kw":97,"nm":207,"kg":1230,"zero100":9.6,"vmax":209,"rpm":{"torque":[2750,2750],"power":[5500,5500]},"dims":{"length":4.267,"width":1.988,"height":1.14,"wheelbase":2.408,"trackF":1.59,"trackR":1.588},"tyres":{"front":"195/60 R14","rear":"235/60 R15","rimF":14,"rimR":15},"est":{"lat":0.88,"brake":0.86,"down":0,"redline":6500,"front":0.38},"paint":"#aeb0b0","trim":"#1b1c1f","wheel":"#d5d5d4","physicalAdjustment":"fixed-zinc-casting-eight-spoke-vum-no-redlines","sources":[["Mattel · HRG98 zinc-plated DMC-12, silver VUM wheels, clear glazing","https://creations.mattel.com/products/hot-wheels-delorean-alpha5-and-dmc-12-hrg98"],["HWC Garage · 2023 HRG98 delivered diecast front, sides, rear","https://www.hwcgarage.com/en/vehicle/dmc-delorean-2023-non-peint-zamac-hrg98"],["Orange Track Diecast · 2023-11-01 collector set actually shipped","https://orangetrackdiecast.com/previous-sale-dates-2023/"]],"dimensionNote":"2023 HRG98 实际交付版：镀锌金属车身、银色八辐 VUM、无红线胎、透明窗、灰色座舱、原生 DMC 头尾标，固定门（未有实物开门依据）。与 2012 X0559 RLC 有鸥翼开门版独立实体，不重复。驾驶动力为原车估算。"});
DESIGNER_PAINT["designer-hrg98-dmc12"]={"id":5028,"number":"HRG98-DMC12","finishes":[{"name":"HRG98 DMC-12 原版镀锌银","ink":"#aeb0b0","paint":"#aeb0b0","coat":[0.24,0.13,0.28,0.13]},{"name":"HRG98 DMC-12 展示银（模拟）","ink":"#d2d3d3","paint":"#d2d3d3","coat":[0,0.2,0.14,0]},{"name":"HRG98 DMC-12 石墨（模拟）","ink":"#606469","paint":"#606469","coat":[0.04,0.2,0.2,0]}]};

DESIGNER_CARS.push({"sku":"HRG98","physicalSku":"HRG98","designerReleaseYear":2023,"series":"Designer 联名","estimated":true,"physicalPlainPaint":true,"id":5029,"key":"designer-hrg98-alpha5","physicalEdition":"designer-2023-HRG98-alpha5","specComponent":"2022 Alpha5 EV","code":"A5E","name":"2022 DeLorean Alpha5 EV · HRG98 · Designer","short":"Alpha5 Red","make":"DeLorean × Hot Wheels","year":2022,"collection":"HOT WHEELS DESIGNER / DELOREAN COLLECTOR SET / HRG98 · Alpha5","engine":"双电机纯电概念车（模拟估算）","layout":"纯电四驱","drive":"AWD","gearbox":"单速减速器（仿真）","gears":1,"shift":0.02,"ps":775,"kw":570,"nm":1150,"kg":2100,"zero100":3.2,"vmax":249,"rpm":{"torque":[3000,3200],"power":[7200,7200]},"dims":{"length":4.995,"width":2.044,"height":1.38,"wheelbase":2.97,"trackF":1.7,"trackR":1.72},"tyres":{"front":"265/40 R22","rear":"295/35 R22","rimF":22,"rimR":22},"est":{"lat":1.12,"brake":1.18,"down":0,"redline":9500,"front":0.49,"cda":0.55},"paint":"#b9181a","trim":"#191919","wheel":"#92969a","physicalAdjustment":"closed-concept-shell-three-stripe-rear-led-ten-grey-spokes","sources":[["Mattel · HRG98 2022 Alpha5 EV red, 10-spoke grey hubs, tinted glazing","https://creations.mattel.com/products/hot-wheels-delorean-alpha5-and-dmc-12-hrg98"],["HWC Garage · delivered HRG98 2023 actual car from all three angles","https://www.hwcgarage.com/en/vehicle/delorean-alpha5-2023-rouge-hrg98"],["DeLorean · Alpha5 concept 2022, target 2.99s 0-60 mph and 155 mph","https://delorean.com/deloreans-gullwing-doors-return-after-40-years/"],["Orange Track Diecast · 2023-11 shipping","https://orangetrackdiecast.com/previous-sale-dates-2023/"]],"dimensionNote":"2023 HRG98 实际交付 Alpha5 概念实体，红色金属漆、黑车顶、有色透明窗、10 辐灰色轮毂、细贯穿灯及三层尾灯和黑扩散器，固定门（未有实物开门依据）。车模轴距/轮胎为实物侧照比例，动力/质量/峰值为游戏推估；非正式量产性能申明。"});
DESIGNER_PAINT["designer-hrg98-alpha5"]={"id":5029,"number":"HRG98-ALPHA5","finishes":[{"name":"HRG98 Alpha5 原版金属红","ink":"#b9181a","paint":"#b9181a","coat":[0.52,0.25,0.20,0]},{"name":"HRG98 Alpha5 深红（模拟）","ink":"#922125","paint":"#922125","coat":[0.2,0.24,0.14,0]},{"name":"HRG98 Alpha5 银色（模拟）","ink":"#bfc0c3","paint":"#bfc0c3","coat":[0.25,0.2,0.15,0]}]};

DESIGNER_CARS.push({"id":5030,"key":"designer-jfl28","sku":"JFL28","physicalSku":"JFL28","physicalEdition":"designer-2024-JFL28-kith-batmobile","code":"K89","name":"1989 Batmobile · Kith Gold · Designer","short":"Kith 1989 Batmobile","make":"Batman × Kith × Hot Wheels","year":1989,"designerReleaseYear":2024,"series":"Designer 联名","collection":"HOT WHEELS DESIGNER / KITH × BATMAN / JFL28","engine":"电影虚构动力（游戏模拟）","layout":"虚构前置后驱","drive":"RWD","gearbox":"5 速模拟变速箱","gears":5,"shift":0.23,"ps":560,"kw":412,"nm":710,"kg":1960,"zero100":4.8,"vmax":275,"rpm":{"torque":[3000,3300],"power":[5600,5900]},"dims":{"length":5.75,"width":2.2,"height":1.695,"wheelbase":3.505,"trackF":1.8,"trackR":1.82},"tyres":{"front":"285/65 R21","rear":"360/70 R22","rimF":21,"rimR":22},"est":{"lat":0.9,"brake":1.0,"down":0.12,"downAt":250,"redline":6500,"front":0.48,"cda":1.02},"paint":"#202022","trim":"#151519","wheel":"#d8a532","estimated":true,"physicalVectorLivery":true,"physicalAdjustment":"fixed-fins-gold-outer-panel-amber-glass-black-ghost-kith-native-vectors","sources":[["Kith · 2024-11-18 official Batman Hot Wheels physical release","https://jp.kith.com/blogs/discover/monday-program-batman-kith"],["HWC Garage · physical JFL28 delivered diecast, Indonesia, RR5SP wheels","https://www.hwcgarage.com/en/vehicle/batmobile-2024-noir-jfl28"],["Hall’s Guide · actual 9-view Kith release photos","https://www.hallsguide.com/holy-collaboration-batman-hot-wheels-x-kith-drop-a-limited-edition-1989-batmobile/kith-batmobile-1/"]],"dimensionNote":"2024 JFL28 Kith 1989 Batmobile 独立实物，低声光黑车身、全车幽灵 KITH 原生字样，金色五辐 Real Riders 前小后大、暗黄色固定窗、金色外翼面、弯月尾翼及机盖金色蝙蝠标。仅重建玩具外壳，不新增任何可动或功能部件；车模尺寸/动力按侧照比例及游戏估算。"});
DESIGNER_PAINT["designer-jfl28"]={"id":5030,"number":"JFL28","finishes":[{"name":"JFL28 Kith 原版幽灵黑金","ink":"#2d2d30","paint":"#2d2d30","coat":[-1,0.055,0.43,0.35]},{"name":"JFL28 Kith 展示黑（模拟）","ink":"#171719","paint":"#171719","coat":[-1,0.04,0.14,0.02]},{"name":"JFL28 Kith 石墨（模拟）","ink":"#353538","paint":"#353538","coat":[-1,0.1,0.2,0.15]}]};
