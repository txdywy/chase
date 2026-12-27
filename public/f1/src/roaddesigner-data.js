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
  // Curved orange/yellow tapered flame/sports graphic; left has #13,
  // opposite side has large single curved flame and small hot-rod wordmark.
  if(!a.flipped()){
   a.fill(orange,[z(1.42),.38],[z(1.65),.61,z(2.0),.73,z(2.29),.58],[z(2.45),.75,z(2.72),.72,z(2.83),.66],[z(2.95),.84,z(3.04),.90,z(3.07),.98],[z(3.12),.81,z(3.05),.77,z(3.18),.73],[z(3.38),.95,z(3.45),.89,z(3.45),.78],[z(3.37),.60,z(3.15),.49,z(2.91),.40],[z(1.42),.27]);
   a.fill(yellow,[z(2.78),.64],[z(2.89),.72,z(2.97),.84,z(3.04),.91],[z(3.07),.80,z(3.01),.72,z(2.94),.68]);a.fill(yellow,[z(3.18),.64],[z(3.30),.78,z(3.36),.87,z(3.42),.89],[z(3.35),.72,z(3.28),.65,z(3.18),.64]);
   a.word('13',z(2.19),.56,.405,'#9d2327',{slant:1,squash:.78});a.word('13',z(2.19),.56,.372,white,{slant:1,squash:.78});
  }else{
   a.fill(navy,[z(1.49),.56],[z(1.81),.64,z(2.30),.61,z(2.67),.57],[z(2.99),.72,z(3.08),.86,z(3.05),.92],[z(3.28),.80,z(3.41),.60,z(3.35),.49],[z(3.21),.29,z(2.96),.28,z(2.76),.38],[z(2.01),.50,z(1.66),.47,z(1.49),.56]);
   a.fill(yellow,[z(1.58),.56],[z(1.92),.55,z(2.42),.60,z(2.72),.51],[z(2.98),.58,z(3.12),.77,z(3.08),.84],[z(3.28),.66,z(3.28),.43,z(3.12),.37],[z(2.89),.36,z(2.59),.44,z(2.33),.46],[z(1.58),.56]);
  }
  a.fill(black,[z(3.95),.56],[z(4.24),.79,z(4.45),.74,z(4.56),.61],[z(4.56),.43],[z(4.20),.40,z(4.01),.43,z(3.95),.56]);
  a.fill(red,[z(4.02),.54],[z(4.17),.50],[z(4.43),.65],[z(4.25),.48,z(4.19),.46,z(4.02),.54]);
  a.word('PG',z(1.39),.245,.119,black,{squash:.92,slant:1});a.word('HOT WHEELS',z(a.flipped()?1.95:3.86),.77,.069,yellow,{squash:.96,slant:1});
 });
 a.top(()=>{
  a.fill(blue,[z(-.05),-.87],[z(1.32),-.87],[z(1.54),-.45],[z(1.54),.45],[z(1.32),.87],[z(-.05),.87]);
  for(let j=-3;j<=3;j++){const x=.205*j,end=1.18+(.15*(j%2));a.fill(navy,[z(.45),x-.098],[z(.60),x-.08,z(.80),x-.12,z(end),x],[z(.66),x+.09,z(.53),x+.09,z(.45),x+.075]);a.fill(orange,[z(.53),x-.054],[z(.68),x-.045,z(.80),x-.084,z(end-.08),x],[z(.65),x+.056,z(.55),x+.06,z(.53),x+.048]);}
  a.word('PG13',z(.26),0,.16,black,{turn:Math.PI/2,slant:1,squash:.92});
  a.fill(black,[z(2.0),-.57],[z(2.88),-.57],[z(2.88),.57],[z(2.0),.57]);
  for(let i=0;i<5;i++)for(let j=0;j<6;j++)if((i+j)%2===0){const d=2.03+i*.166,x=-.54+j*.18;a.fill(white,[z(d),x],[z(d+.166),x],[z(d+.166),x+.18],[z(d),x+.18]);}
  a.word('HOT WHEELS',z(2.43),0,.103,'#ec7731',{turn:Math.PI/2,slant:1,squash:.95});
 });
 a.tail(()=>a.word('PG 13',0,.57,.11,white,{slant:1}));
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
  const grad=a.c.createLinearGradient(a.X(z(.40)),a.Y(.2),a.X(z(4.95)),a.Y(2.1));
  grad.addColorStop(0,'#eb8bb1');grad.addColorStop(.45,'#f3dde7');grad.addColorStop(1,'#e64982');
  const ox=z(2.8),oy=.31;for(let i=0;i<18;i++){const angle=.08+i*Math.PI/18,q=angle+.082;const a1=[ox+3.6*Math.cos(angle),oy+3.8*Math.sin(angle)],a2=[ox+3.6*Math.cos(q),oy+3.8*Math.sin(q)];a.fill(grad,[ox,oy],a1,a2);}
  const X=d=>z(a.flipped()?5.42-d:d);
  // Bold red boundary of the central mural; distinct high central curl.
  a.fill(P,[X(1.66),.26],[X(1.57),.68,X(1.73),1.01,X(1.52),1.24],[X(1.93),1.41],[X(2.17),1.43,X(2.20),1.64,X(2.45),1.62],[X(2.35),1.87,X(2.54),2.07,X(2.84),2.09],[X(3.23),2.18,X(3.52),1.96,X(3.47),1.66],[X(3.62),1.58,X(3.81),1.60,X(3.92),1.35],[X(4.02),1.03],[X(4.07),.30]);
  a.fill(cyan,[X(1.79),.36],[X(1.75),.69,X(1.88),.97,X(1.70),1.20],[X(2.11),1.36],[X(2.40),1.45,X(2.50),1.58,X(2.61),1.53],[X(2.60),1.82,X(2.77),2.01,X(3.02),2.02],[X(3.32),2.02,X(3.39),1.75,X(3.28),1.56],[X(3.66),1.48],[X(3.94),.35]);
  // The cobalt fan at the bottom of the mural, with four navy trailing shadows.
  a.fill(blue,[X(1.83),.37],[X(2.20),.71,X(3.18),.98,X(3.84),.76],[X(3.95),.36]);
  for(const [d,u,y] of [[1.96,2.48,1.23],[2.30,2.75,1.47],[2.88,3.06,1.66],[3.35,3.32,1.38]])a.fill(dark,[X(d),y],[X(u),.33],[X(u+.11),.33],[X(d+.14),y-.02]);
  // Big independently redrawn LOVE typography with cream fill and blue shadow.
  a.fill(pale,[X(1.85),1.25],[X(2.12),1.35],[X(2.05),.81],[X(2.33),.88],[X(2.28),.67],[X(1.94),.62]);
  a.disc(pale,X(2.49),1.25,.275);a.disc(cyan,X(2.47),1.30,.147);a.disc(dark,X(2.47),1.35,.062);
  a.fill(pale,[X(2.71),1.49],[X(2.97),1.60],[X(3.04),1.18],[X(3.23),1.70],[X(3.49),1.64],[X(3.15),.83],[X(3.0),.79]);
  a.disc(pale,X(2.91),1.77,.256);a.disc(cyan,X(2.87),1.72,.123);a.disc(dark,X(2.94),1.63,.060);
  a.fill(pale,[X(3.46),1.52],[X(3.74),1.44],[X(3.77),1.30],[X(3.57),1.37],[X(3.63),1.10],[X(3.82),1.06],[X(3.84),.91],[X(3.66),.96],[X(3.74),.71],[X(3.50),.75]);
 });
 a.top(()=>{for(const dir of [-1,1]){a.line('#ed70a4',.018,[z(.19),dir*.58],[z(.52),dir*.34],[z(.63),dir*.15],[z(.44),dir*.14],[z(.33),dir*.39]);a.line('#1ac9de',.016,[z(.12),dir*.52],[z(.41),dir*.28],[z(.67),dir*.03]);}});
 a.tail(()=>{a.word('Cey',0,1.40,.44,'#d92f64',{slant:1,squash:.94});a.word('Adams',.10,1.03,.265,'#d92f64',{slant:1,squash:.86});a.word('HOT WHEELS',-.43,.52,.082,'#1b245e',{slant:1});a.word('MATTEL CREATIONS',.40,.52,.059,'#1b245e',{squash:.91});});
}];

const deora='designer-hjv83',ice='#bde7e8',coolBlue='#159dcf';
DESIGNER_CARS.push({id:5002,key:deora,code:'SW2',name:'Sean Wotherspoon × adidas Deora II · Designer',short:'Deora II Color Shifters',make:'Hot Wheels · Sean Wotherspoon / adidas',year:1999,designerReleaseYear:2022,physicalSku:'HJV83',sku:'HJV83',physicalEdition:'designer-2022-HJV83',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / SW × ADIDAS / HJV83',engine:'虚构中置 V8 概念车（模拟）',layout:'中置后驱',drive:'RWD',gearbox:'4 速自动',gears:4,shift:.28,ps:320,kw:235,nm:400,kg:1450,zero100:6.0,vmax:222,rpm:{power:[6000,6000],torque:[4400,4400]},dims:{length:4.46,width:1.96,height:1.50,wheelbase:2.84,trackF:1.56,trackR:1.56},tyres:{front:'245/62 R17',rear:'245/62 R17',rimF:17,rimR:17},est:{lat:.9,brake:.88,down:0,redline:6600,front:.46},paint:ice,trim:'#28123d',wheel:'#b6a631',estimated:true,sources:[['Mattel · Sean Wotherspoon x adidas Deora II 官方七视图','https://creations.mattel.com/products/sean-wotherspoon-adidas-hot-wheels-deora-ii-vehicle-hjv83'],['Mattel · 变色实体联名说明','https://creations.mattel.com/pages/mc-drop-sean-wotherspoon-adidas-hot-wheels']],dimensionNote:'Color Shifters 蓝白与全蓝两个真实变色状态，黄胎蓝圈、紫色玻璃与固定冲浪板。两个状态同一实物 SKU，不重复计数；未知温度阈值，不虚构数值。'});
DESIGNER_PAINT[deora]={id:5002,number:'SW',finishes:[{name:'SW 冰白蓝 · HJV83 实体变色状态',ink:ice,paint:ice,coat:[-1,.32,.18,0],art:1},{name:'SW 全蓝 · HJV83 实体变色状态',ink:coolBlue,paint:coolBlue,coat:[-1,.32,.18,0],art:2},{name:'SW 珍珠白净漆（模拟）',ink:'#edf3f1',paint:'#edf3f1',coat:[-1,.30,.18,0]}]};
const peace=(a,x,y,r,c,w=.018)=>{const pts=Array.from({length:31},(_,i)=>{const q=i*2*Math.PI/30;return [x+r*Math.cos(q),y+r*Math.sin(q)];});a.line(c,w,...pts);a.line(c,w,[x,y+r],[x,y-r]);a.line(c,w,[x,y],[x-.70*r,y-.70*r]);a.line(c,w,[x,y],[x+.70*r,y-.70*r]);};
const flower=(a,x,y,r,c)=>{for(let j=0;j<5;j++){const q=j*2*Math.PI/5;a.disc(c,x+Math.cos(q)*r*.60,y+Math.sin(q)*r*.60,r*.42);}a.disc('#f4eeca',x,y,r*.23);};
const deoraArt=allBlue=>a=>{
 const z=d=>d-2.35,cols=allBlue?['#def3e9','#8fe7e7','#ebb1ca','#f3e6a7','#bcdded']:['#086eac','#157cc2','#eeb5c3','#f2db87','#91d5e2'];
 let seed=83;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 const stamps=(points)=>{for(const [x,y,r,i] of points){const c=cols[Math.floor(rand()*cols.length)];if(i%4===0)flower(a,x,y,r,c);else peace(a,x,y,r,c,Math.max(.011,r*.09));}};
 a.both(()=>{
  if(!allBlue){const g=a.c.createLinearGradient(a.X(z(.18)),0,a.X(z(4.3)),0);g.addColorStop(0,'#cce9e5');g.addColorStop(.46,'#b9e3e8');g.addColorStop(.74,'#39aed0');g.addColorStop(1,'#087eaf');a.fill(g,[z(.03),.17],[z(.03),1.52],[z(4.45),1.52],[z(4.45),.17]);}
  peace(a,z(2.34),.63,.41,allBlue?'#e8e8df':'#9bd9df',.037);
  const pts=[];for(let i=0;i<36;i++)pts.push([z(.08+4.25*rand()),.23+1.14*rand(),.055+.10*rand(),i]);stamps(pts);
  for(let i=0;i<3;i++){const d=.42+i*1.27;a.fill(cols[(i+1)%cols.length],[z(d),.44],[z(d+.13),.51,z(d+.24),.64,z(d+.43),.60],[z(d+.62),.44],[z(d+.34),.37]);}
 });
 a.top(()=>{if(!allBlue){a.fill('#0f9bcb',[z(1.78),-.71],[z(4.45),-.83],[z(4.45),.83],[z(1.78),.71]);}
  let pts=[];for(let i=0;i<30;i++)pts.push([z(.06+4.26*rand()),-.72+1.44*rand(),.06+.09*rand(),i]);stamps(pts);
  for(const x of [-.31,.31])peace(a,z(2.60),x,.24,allBlue?'#e8f0eb':'#b4eced',.024);
 });
 a.tail(()=>{const pts=[];for(let i=0;i<12;i++)pts.push([-.72+1.44*rand(),.29+.63*rand(),.06+.065*rand(),i]);stamps(pts);});
};
DESIGNER_ART[deora]=[deoraArt(false),deoraArt(true)];
