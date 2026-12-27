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

const rtj='designer-htt70',rtjBlack='#17151a';
DESIGNER_CARS.push({id:5003,key:rtj,code:'RTJ',name:'别克 Regal GNX · Run The Jewels × Volcom · Designer',short:'1987 Buick GNX RTJ',make:'Buick · Run The Jewels / Volcom',year:1987,designerReleaseYear:2023,physicalSku:'HTT70',sku:'HTT70',physicalEdition:'designer-2023-HTT70',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / RTJ × VOLCOM / HTT70',engine:'3.8 L 涡轮 V6（模拟估算）',layout:'前置后驱',drive:'RWD',gearbox:'4 速自动',gears:4,shift:.36,ps:280,kw:206,nm:488,kg:1630,zero100:5.5,vmax:216,ratios:{gears:[2.74,1.57,1,.67],final:4.10},rpm:{power:[4300,4650],torque:[2600,3250]},dims:{length:4.88,width:1.88,height:1.38,wheelbase:2.75,trackF:1.55,trackR:1.56},tyres:{front:'245/50 R17',rear:'255/50 R17',rimF:17,rimR:17},est:{lat:.86,brake:.92,down:0,redline:5600,front:.55},paint:rtjBlack,trim:'#1c1a1e',wheel:'#d39b91',estimated:true,open:{name:['打开发动机盖','合上发动机盖'],view:1,angle:.95,shot:{a:.67,R:8.3,h:3.6,y:.87,z:-.8}},sources:[['Mattel · HTT70 官方实体规格及15图','https://creations.mattel.com/products/hot-wheels-x-run-the-jewels-x-volcom-87-buick-regal-gnx-htt70'],['RTJ 官方联名信息','https://runthejewels.com/products/rtj-hotwheels'],['HWC Newsletter · 2023独立实体款号','https://catalog.hwcollectorsnews.com/Castings/Details/cec6d0af-08f1-4519-9837-f6698439c157']],dimensionNote:'2023 HTT70 黑漆（官方照片红灯环境不是红漆）、玫瑰金十辐轮、合作图标、自定前后车牌，官方明确可开机盖；照片未展示开盖角度，铰点与发动机内部为参考原车型的模拟。游戏尺寸与动力均为估算。'});
DESIGNER_PAINT[rtj]={id:5003,number:'RTJ',finishes:[{name:'RTJ × Volcom 黑漆玫瑰金 · HTT70 实体版',ink:rtjBlack,paint:rtjBlack,coat:[-1,.16,.20,0],art:1},{name:'GNX 黑净漆（模拟）',ink:rtjBlack,paint:rtjBlack,coat:[-1,.17,.19,0]},{name:'GNX 暗银（模拟）',ink:'#404045',paint:'#404045',coat:[.12,.24,.15,0]}]};
DESIGNER_ART[rtj]=[a=>{
 const z=d=>d-2.195,c='#d7c6c6',gold='#cda54d';
 const star=(x,y)=>{for(let j=0;j<13;j++){const q=j*2*Math.PI/13;let r=.135+(j%3)*.029;a.line(c,.012,[x+.12*Math.cos(q),y+.12*Math.sin(q)],[x+r*Math.cos(q),y+r*Math.sin(q)]);}a.word('RTJ',x,y+.05,.08,c,{slant:1});a.word('HW',x,y-.025,.055,c);a.word('VLCM',x,y-.092,.06,c);};
 a.both(()=>{star(z(4.32),.70);a.word('GRAND',z(1.34),.742,.048,c,{slant:1});a.word('NATIONAL',z(1.34),.684,.044,c,{slant:1});});
 // FTJ roof mark's characteristic two opposing hand silhouettes. Deliberate
 // compact independent line art; no reference-image pixels are used.
 a.top(()=>{const o=z(2.67);for(const s of [-1,1]){a.line('#a9a1a6',.016,[o-.35,s*.18],[o-.22,s*.25],[o-.05,s*.26],[o+.09,s*.24],[o+.21,s*.19],[o+.14,s*.15],[o+.02,s*.14],[o-.04,s*.09],[o-.04,s*.045],[o-.11,s*.07],[o-.23,s*.13],[o-.35,s*.18]);for(let j=0;j<3;j++)a.line('#81777e',.010,[o-.20+j*.073,s*.25],[o-.19+j*.073,s*.19]);}});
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
DESIGNER_ART[north]=[a=>{const z=d=>d-2.25,gold='#bbae7e',light='#d9d6c8';a.both(()=>{a.word('HOT WHEELS',z(4.16),1.136,.086,gold,{slant:1,squash:.85});a.word('SORRY',z(4.17),1.030,.077,light,{slant:1});});a.tail(()=>{a.word('HOT WHEELS',0,1.14,.105,gold,{slant:1,squash:.95});a.word('SORRY',.04,1.065,.090,light,{slant:1});});}];

const nigo='designer-jgk31',nigoOlive='#747a52';
DESIGNER_CARS.push({id:5009,key:nigo,code:'NIG',name:'Mercedes-Benz Project G-Class Past II Future · NIGO × Moncler · Designer',short:'G-Class Past II Future',make:'Mercedes-Benz · NIGO × Moncler',year:1990,designerReleaseYear:2025,physicalSku:'JGK31',sku:'JGK31',physicalEdition:'designer-2025-JGK31',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / NIGO × MONCLER / JGK31',engine:'复古 G-Class 动力（模拟估算）',layout:'前置四驱',drive:'AWD',gearbox:'5 速自动',gears:5,shift:.36,ps:224,kw:165,nm:330,kg:2140,zero100:10.5,vmax:170,ratios:{gears:[3.59,2.19,1.41,1,.85],final:5.8},rpm:{power:[5100,5500],torque:[2800,3700]},dims:{length:4.65,width:1.95,height:2.06,wheelbase:2.40,trackF:1.60,trackR:1.60},tyres:{front:'285/70 R16',rear:'285/70 R16',rimF:16,rimR:16},est:{lat:.70,brake:.76,down:0,redline:6200,front:.53},paint:nigoOlive,tall:true,trim:'#302e28',wheel:'#232428',estimated:true,physicalAdjustment:'removable-quilted-hardtop',open:{name:['卸下绗缝硬顶（展示）','装回硬顶'],view:2,angle:2.50,shot:{a:1.27,R:14.2,h:6.25,y:.78,z:-.22,portrait:{a:1.38,R:8.30,h:4.05,y:.84,z:-.15}}},sources:[['Mattel · JGK31 官方33张实物图，卸下硬顶、金色笼架及音响','https://creations.mattel.com/products/hot-wheels-x-mercedes-benz-past-ii-future-jgk31'],['Mattel · 2025-04-18 发售说明','https://community.creations.mattel.com/forums/topic/143900-hot-wheels-x-moncler-x-nigo-mercedes-benz-project-g-class-past-ii-future-sale-date-april-18-9am-pt-all-purpose-topic/']],dimensionNote:'2025 独立实体两门 G-Class，橄榄与浅灰双色、黑色绗缝软包硬顶、金色后笼架、背置备胎、格子座椅及后置音响。按官方拆顶照片将完整硬顶作为真实可卸模块，笼架、玻璃与座舱固定。真实尺寸与动力未公布，游戏比例和性能为估算；尺寸含后置备胎及保险杠。'});
DESIGNER_PAINT[nigo]={id:5009,number:'JGK31',finishes:[{name:'NIGO 橄榄绿浅灰 · JGK31 实体原版',ink:nigoOlive,paint:nigoOlive,coat:[-1,.25,.18,0],art:1},{name:'Past II Future 橄榄纯色（模拟）',ink:nigoOlive,paint:nigoOlive,coat:[-1,.25,.18,0]},{name:'Past II Future 深灰（模拟）',ink:'#55595b',paint:'#55595b',coat:[-1,.24,.18,0]}]};
DESIGNER_ART[nigo]=[a=>{const z=d=>d-1.99,silver='#c4c7c0',black='#28292b';a.both(()=>{a.fill(silver,[z(1.35),.46],[z(1.35),1.29],[z(4.21),1.29],[z(4.21),.46]);a.fill(black,[z(1.36),.88],[z(1.36),.94],[z(4.2),.94],[z(4.2),.88]);});a.tail(()=>{a.fill(silver,[-.80,.60],[-.80,1.25],[.80,1.25],[.80,.60]);});}];

const futura='designer-jgp26',futuraSilver='#d3d8d2';
DESIGNER_CARS.push({id:5010,key:futura,code:'FL2',name:'Mitsubishi 3000GT VR-4 · Futura Laboratories · Designer',short:'Mitsubishi 3000GT VR-4',make:'Mitsubishi · Futura Laboratories',year:1991,designerReleaseYear:2025,physicalSku:'JGP26',sku:'JGP26',physicalEdition:'designer-2025-JGP26',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / FUTURA LABORATORIES / JGP26',engine:'3.0 L V6 双涡轮（模拟估算）',layout:'前置四驱',drive:'AWD',gearbox:'5 速手动',gears:5,shift:.30,ps:300,kw:221,nm:415,kg:1725,zero100:5.7,vmax:249,ratios:{gears:[3.08,1.74,1.10,.82,.66],final:4.4},rpm:{power:[5900,6200],torque:[2400,3650]},dims:{length:4.60,width:1.91,height:1.32,wheelbase:2.67,trackF:1.56,trackR:1.58},tyres:{front:'245/40 R18',rear:'245/40 R18',rimF:18,rimR:18},est:{lat:.91,brake:.95,down:0,redline:7000,front:.55},paint:futuraSilver,trim:'#29272d',wheel:'#c8c8c7',estimated:true,sources:[['Mattel · JGP26 官方 13 张实物图与材质','https://creations.mattel.com/products/hot-wheels-x-futura-mitsubishi-3000gt-vr-4-jgp26'],['Mattel · Futura Laboratories 联名设计资料','https://creations.mattel.com/pages/hot-wheels-x-futura-laboratories-collab-mitsubishi-3000gt-vr-4'],['Mattel 官方论坛 · 2025-09-26 发售','https://community.creations.mattel.com/forums/topic/148371-hot-wheels-x-futura-laboratories-mitsubishi-3000gt-vr-4-on-sale-september-26-2025-all-purpose-topic/']],dimensionNote:'2025 独立实体 JGP26：初代 VR-4 封闭翻灯及低缓车鼻、宽体侧翼、烟灰玻璃、银色花式 Real Riders、红白棋盘尾翼与红色玻璃轨道标志。采用自行绘制的银白、烟黑、深红、青色线条及两侧不同图案的近似实体涂装，不复制照片像素；尺寸和性能为模拟估算，未添加未经实物证实的开合件。'});
DESIGNER_PAINT[futura]={id:5010,number:'JGP26',finishes:[{name:'Futura 实体彩绘 · JGP26',ink:futuraSilver,paint:futuraSilver,coat:[.18,.35,.18,0],art:1},{name:'Futura 银白净漆（模拟）',ink:futuraSilver,paint:futuraSilver,coat:[.18,.35,.18,0]},{name:'Futura 深灰（模拟）',ink:'#33363d',paint:'#33363d',coat:[.18,.30,.18,0]}]};
DESIGNER_ART[futura]=[a=>{const z=d=>d-2.195,b='#161719',r='#b8393c',w='#e6e9e3',cyan='#6098a1',pale='#b5ba9d';
 const strata=(lo,hi,y,width,colour)=>a.fill(colour,[z(lo),y-width],[z(lo+.75),y-width*.32,z(hi-.40),y-width*.63,z(hi),y-width*.36],[z(hi),y+width*.57],[z(hi-1.1),y+width*.41,z(lo+.8),y+width,z(lo),y+width]);
 a.both(()=>{
  const gr=a.c.createLinearGradient(a.X(z(0)),0,a.X(z(4.63)),0);for(const[k,v]of [[0,a.flipped()?'#bfc8c6':'#dbe1d3'],[.23,a.flipped()?'#34464b':'#c3cdb4'],[.45,'#d8dcce'],[.69,a.flipped()?'#c4c9c4':'#b2464a'],[.86,a.flipped()?'#344246':'#5d3037'],[1,'#19292e']])gr.addColorStop(k,v);
  a.fill(gr,[z(-.02),.10],[z(4.64),.10],[z(4.64),1.09],[z(2.40),1.32],[z(-.02),.77]);
  const roof=a.c.createLinearGradient(a.X(z(1.2)),0,a.X(z(3.75)),0);roof.addColorStop(0,'#b7bbb4');roof.addColorStop(.42,'#ad373b');roof.addColorStop(.73,'#b63f41');roof.addColorStop(1,'#2c3438');a.fill(roof,[z(1.2),.82],[z(1.88),1.31],[z(2.85),1.42],[z(3.75),.86],[z(3.31),.78],[z(2.02),.90]);
  for(const [y,c,bw]of [[.30,pale,.013],[.39,'#a2544c',.011],[.53,'#c4c7c3',.018],[.64,cyan,.015],[.73,'#777d78',.010]])strata(.02,4.60,y,bw,c);
  for(let i=0;i<360;i++){const x=2.30+.98*(.5+.5*Math.sin(i*24.71)),y=.20+.63*(.5+.5*Math.sin(i*13.41)),rad=.002+.008*(.5+.5*Math.sin(i*17.31));a.disc(i%3?'rgba(95,105,101,0.34)':'rgba(35,40,43,0.65)',z(x),y,rad);}
  if(a.flipped()){
   for(let j=0;j<16;j++){let t=2*Math.PI*j/16;a.disc(r,z(2.53+.29*Math.cos(t)),.54+.25*Math.sin(t),.022+.004*Math.cos(j));}
   a.word('FL',z(1.91),.70,.185,b,{squash:.90});a.word('2000',z(1.91),.53,.091,b,{squash:.95});a.word('FUTURA',z(1.91),.43,.065,b,{squash:.95});a.word('LABORATORIES',z(1.91),.35,.042,b);
  }else{
   a.word('FVTVRA MMXXV',z(2.26),.76,.116,b,{squash:1.04});
   a.line(b,.026,[z(1.57),.63],[z(2.25),.64,z(2.60),.65,z(2.27),.57],[z(1.96),.45],[z(2.48),.42],[z(2.82),.58,z(2.89),.71,z(2.72),.54],[z(2.57),.40],[z(3.05),.45],[z(3.25),.57,z(3.10),.60,z(2.86),.44],[z(3.15),.42]);
   a.line(b,.011,[z(1.53),.39],[z(2.07),.38,z(2.83),.39,z(3.16),.41]);
  }
 });
 a.top(()=>{
  const g=a.c.createLinearGradient(a.X(z(0)),0,a.X(z(4.62)),0);for(const[k,v]of [[0,'#dfe5d8'],[.33,'#a6b1a9'],[.43,'#a53f42'],[.61,'#c44b49'],[.73,'#3b4143'],[1,'#203034']])g.addColorStop(k,v);a.fill(g,[z(0),-1],[z(4.63),-1],[z(4.63),1],[z(0),1]);
  const haze=a.c.createLinearGradient(0,a.Y(-.74),0,a.Y(.70));for(const [k,v] of [[0,'rgba(206,215,190,.12)'],[.35,'rgba(216,220,203,0)'],[.60,'rgba(83,103,105,.15)'],[.85,'rgba(35,49,55,.68)'],[1,'rgba(34,46,50,.84)']])haze.addColorStop(k,v);
  a.fill(haze,[z(.0),-.86],[z(1.45),-.86],[z(1.68),.81],[z(.0),.81]);
  for(let i=-7;i<=7;i++){const x=i*.105,c=[cyan,pale,'#737b77',r,w][(i+10)%5];a.line(c,i%3===0?.022:.010,[z(-.03),x],[z(.75),x+.04*Math.sin(i),z(1.15),x-.033,z(1.71),x+.008]);}
  for(let i=0;i<5;i++)a.line(i%2?cyan:r,.010,[z(3.12),-.55+i*.25],[z(4.50),-.55+i*.25+.08]);
  a.fill(b,[z(2.02),-.42],[z(2.60),-.42],[z(2.60),.42],[z(2.02),.42]);a.word('FL',z(2.28),-.075,.31,w,{turn:Math.PI/2,slant:0});
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if((i+j)%2===0){const d=2.40+i*.065,x=.18+j*.065;a.fill('#ce3536',[z(d),x],[z(d+.065),x],[z(d+.065),x+.065],[z(d),x+.065]);}
 });
 a.tail(()=>{a.fill('#35434a',[-.91,.21],[.91,.21],[.91,.70],[-.91,.70]);a.line(cyan,.014,[-.88,.37],[.88,.37]);a.line(r,.021,[-.35,.21],[-.29,.70]);a.fill(w,[-.27,.33],[.27,.33],[.27,.46],[-.27,.46]);a.word('DOSMIL',0,.394,.073,b,{squash:.9});for(const A of [0,Math.PI/3,Math.PI*2/3]){const ps=Array.from({length:29},(_,i)=>{let t=i*2*Math.PI/28,x=.12*Math.cos(t),y=.045*Math.sin(t);return[.59+x*Math.cos(A)-y*Math.sin(A),.35+x*Math.sin(A)+y*Math.cos(A)]});a.line('#cbd1ce',.006,...ps);}});
}];

const bape='designer-hjp38',bapeGreen='#158b3a';
DESIGNER_CARS.push({id:5011,key:bape,code:'BAP',name:'1955 Mercedes-Benz 300 SL · BAPE · Designer',short:'300 SL BAPE',make:'Mercedes-Benz · A Bathing Ape',year:1955,designerReleaseYear:2022,physicalSku:'HJP38',sku:'HJP38',physicalEdition:'designer-2022-HJP38',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / BAPE / HJP38',engine:'3.0 L 直列六缸（原型游戏估算）',layout:'前置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.36,ps:215,kw:158,nm:274,kg:1295,zero100:10,vmax:235,rpm:{torque:[4600,4600],power:[5800,5800]},ratios:{gears:[3.34,1.97,1.39,1],final:3.64},dims:{length:4.52,width:1.85,height:1.30,wheelbase:2.4,trackF:1.385,trackR:1.435},tyres:{front:'185/85 R15',rear:'185/85 R15',rimF:15,rimR:15},est:{lat:.80,brake:.82,down:0,redline:6600,front:.49},paint:bapeGreen,trim:'#49362b',wheel:'#cfd0cb',estimated:true,physicalAdjustment:'opening-original-gullwing-doors',open:{name:['打开原版鸥翼门','关闭鸥翼门'],view:2,angle:1.32,shot:{a:-Math.PI/2+.38,R:7.6,h:2.02,y:.82,z:.10}},sources:[['Mattel · 2022-05-27 HJP38 官方五面实物、开鸥翼门、1st camo 与 RR Exotic','https://creations.mattel.com/pages/mc-drop-bape-hw'],['Mattel · HJP38 实体规格（棕内饰，浅烟色玻璃、镀锌底盘、银箔5辐轮）','https://creations.mattel.com/products/bape-hot-wheels-1955-mercedes-benz-300-sl-hjp38'],['BAPE · 联名 2009周年实车与 ABC Camo','https://eu.bape.com/de/blogs/news/bape-r-hot-wheels'],['Wheel Wonderland · 实体后部黑California BAPE 19/93牌','https://www.wheelwonderland.com/fr/hot-wheels-2022/55-mercedes-benz-300-sl-hjp38/']],dimensionNote:'2022 独立 HJP38 印尼产实体，绿色镜面 1st Camo / A Bathing Ape 标记、米绿褐深绿不规则迷彩图案，镀锌底盘、RR Exotic银色五辐轮、深褐座舱、浅烟色玻璃和真正两扇独立鸥翼门。实物图确认与原版300SL共用车壳比例，独立轮圈、内外配色、图案和加州1993号牌重新绘制。迷彩为矢量重建近似，不复制照片像素；不混入Elite或RLC其它SKU。'});
DESIGNER_PAINT[bape]={id:5011,number:'HJP38',finishes:[{name:'BAPE 原版迷彩 · HJP38',ink:bapeGreen,paint:bapeGreen,coat:[.01,.20,.13,0],art:1},{name:'BAPE 青绿净漆（模拟）',ink:bapeGreen,paint:bapeGreen,coat:[.03,.17,.13,0]},{name:'BAPE 石墨净漆（模拟）',ink:'#272c2d',paint:'#272c2d',coat:[.12,.22,.18,0]}]};
DESIGNER_ART[bape]=[a=>{
 const sand='#d6d0a7',leaf='#268b35',olive='#526f37',deep='#103c2a',brown='#4a3027',black='#243129',white='#f2eee2';
 // The original FIRST CAMO has broad irregular overlapping olive/forest and brown
 // cells, with small ape silhouettes integrated into several patches. Curves are
 // reconstructed natively with a stable per-view layout, not pasted product pixels.
 const rand=(i,j,s)=>{let x=Math.sin(i*127.1+j*311.7+s*93.47)*43758.5453;return x-Math.floor(x);};
 const organic=(x,y,rx,ry,phase,c)=>{let pts=[];for(let i=0;i<40;i++){const q=i*Math.PI*2/40,k=1+.16*Math.sin(q*3+phase)+.10*Math.cos(q*5-phase*.7)+.06*Math.sin(q*7+phase*.35);pts.push([x+rx*k*Math.cos(q),y+ry*k*Math.sin(q)]);}a.fill(c,...pts);};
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
   organic(x,y,dx*(.47+.34*rand(i,j,seed+3)),dy*(.43+.35*rand(i,j,seed+4)),rand(i,j,seed+5)*Math.PI*2,col);
   if((i+2*j+seed)%9===0)ape(x,y,dx*.22,dy*.31,col,sand,rand(i,j,seed+6)*1.1-.55);
  }
  for(let j=0;j<10;j++){const x=z0+rand(j,1,seed+8)*(z1-z0),y=y0+rand(j,2,seed+8)*(y1-y0);organic(x,y,dx*.19,dy*.27,j*.76,j%2?deep:brown);}
 };
 a.both(()=>{patchwork(-2.4,2.4,.08,1.42,5,14,a.flipped()?18:11);const logoZ=a.flipped()?-.08:.12;ape(logoZ,.78,.090,.105,white,brown);a.word('A BATHING APE®',logoZ,.40,.087,white,{squash:.96});});
 a.top(()=>{patchwork(-2.40,2.4,-1,1,7,16,27);ape(-1.36,0,.20,.15,white,brown,Math.PI/2);a.word('A BATHING APE®',-1.08,0,.09,white,{turn:Math.PI/2});a.word('A BATHING APE®',1.65,0,.088,white,{turn:-Math.PI/2});});
 a.tail(()=>{patchwork(-.94,.94,.12,.92,4,6,39);});
}];

const gucci='designer-hhb82',gWhite='#f5f2ec';
DESIGNER_CARS.push({id:5012,key:gucci,code:'GUC',name:'1982 Cadillac Seville · Gucci · Designer',short:'Seville Gucci',make:'Cadillac · Gucci',year:1982,designerReleaseYear:2021,physicalSku:'HHB82',sku:'HHB82',physicalEdition:'designer-2021-HHB82-gucci-100',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / GUCCI 100 / HHB82',engine:'4.1 L V8（游戏估算）',layout:'前置前驱',drive:'FWD',gearbox:'4 速自动',gears:4,shift:.22,ps:137,kw:101,nm:271,kg:1820,zero100:13.2,vmax:170,rpm:{torque:[2400,2400],power:[4200,4200]},dims:{length:5.19,width:1.82,height:1.415,wheelbase:3.10,trackF:1.52,trackR:1.52},tyres:{front:'205/70 R15',rear:'205/70 R15',rimF:15,rimR:15},est:{lat:.72,brake:.77,down:0,redline:5200,front:.61,cda:1.01},paint:gWhite,trim:'#222527',wheel:'#e2e4e6',estimated:true,physicalAdjustment:'original-fixed-sunroof-and-vinyl-roof',sources:[['Mattel · Gucci 100 2021 官方四面实物正投影','https://creations.mattel.com/pages/hot-wheels-gucci-cadillac-seville'],['Gucci · 2021限量5,000件，82Seville实体合作公告','https://www.gucci.com/us/en/st/stories/inspirations-and-codes/article/hot-wheels-gucci'],['HWCGarage · 具体实物HHB82','https://www.hwcgarage.com/en/vehicle/the-cadillac-seville-designed-by-gucci-2021-blanc-hhb82']],dimensionNote:'2021 Gucci百周年HHB82 5000台实体。沿用同一1982 Seville物理铸件的长车头、四门、bustle-back后部，独立原版白漆、镀铬前栅和保险杠、Real Riders亮银线辐轮和真实白胎边金线、黑内饰金滚边、固定暗色天窗、车尾Gucci与Seville标识和米金GG图案后半包覆车顶；非NFT HPM56或普通主线。图案与徽标为原生矢量近似重绘，未贴入官方照片。'});
DESIGNER_PAINT[gucci]={id:5012,number:'HHB82',finishes:[{name:'Gucci 100 原版白 · HHB82',ink:gWhite,paint:gWhite,coat:[-1,.24,.12,0],art:1},{name:'HHB82 珍珠白净漆（模拟）',ink:gWhite,paint:gWhite,coat:[.08,.17,.15,0]},{name:'HHB82 石墨（模拟）',ink:'#39383b',paint:'#39383b',coat:[.10,.20,.17,0]}]};
DESIGNER_ART[gucci]=[a=>{
 const z=d=>d-2.42,beige='#c9b993',gold='#8f7752',dark='#6c5a3e',chrome='#9ea0a0',red='#a91e2b',green='#20563e',ivory='#f8f3e7';
 const g=(x,y,r,c)=>{for(const dir of[-1,1]){const pts=Array.from({length:17},(_,i)=>{const q=dir>0?(-.35+i*5.25/16):(Math.PI-.35+i*5.25/16);return[x+dir*r*.48+r*.53*Math.cos(q),y+r*.65*Math.sin(q)]});a.line(c,r*.15,...pts);a.line(c,r*.15,[x+dir*r*.45,y],[x+dir*r*.05,y],[x+dir*r*.05,y-r*.25]);}};
 // Rear half wraps down the C-pillars; its printed fabric has a small repeating
 // diagonal interlocking GG pattern. Front roof remains body white.
 a.top(()=>{
  a.fill(beige,[z(2.82),-.73],[z(3.99),-.73],[z(3.99),.73],[z(2.82),.73]);
  for(let d=2.87;d<3.96;d+=.076)for(let i=-8;i<=8;i++){const x=i*.077+((Math.round(d*100)%2)?.024:0);if(Math.abs(x)<.70)g(z(d),x,.038,dark);}
  for(const x of[-.46,.46]){a.line(chrome,.061,[z(4.19),x],[z(5.08),x*.93]);}
  g(z(4.69),0,.073,'#a17928');a.word('GUCCI',z(4.79),-.47,.063,'#a17928',{turn:Math.PI/2});a.word('SEVILLE',z(4.79),.48,.063,'#a17928',{turn:Math.PI/2,slant:1});
 });
 a.both(()=>{
  a.fill(beige,[z(3.17),1.405],[z(3.48),1.405],[z(3.90),1.00],[z(3.42),1.00]);
  for(let j=0;j<6;j++){const y=1.04+j*.061,d0=3.41-(3.41-3.18)*j/5,d1=3.90-(3.90-3.49)*j/5;for(let d=d0+.035;d<d1-.025;d+=.074)g(z(d),y,.035,dark);}
  g(z(3.70),1.18,.053,'#aa8627');a.word('SEVILLE',z(.44),.799,.045,'#b49447',{slant:1});
  for(const [c,y,w]of[[green,.351,.015],[red,.376,.015]])a.line(c,w,[z(.12),y],[z(5.10),y]);
  a.line(chrome,.015,[z(.23),.61],[z(3.87),.61],[z(4.85),.55]);
 });
 a.tail(()=>{a.word('GUCCI',-.57,.63,.063,'#a17928');a.word('SEVILLE',.56,.63,.053,'#a17928',{slant:1});g(0,.64,.058,'#a17928');});
}];

const ar930='designer-hpj30',arWhite='#f5f1e9';
DESIGNER_CARS.push({id:5013,key:ar930,code:'AR3',name:'1986 Porsche 930A · Daniel Arsham · Designer',short:'930A Arsham',make:'Porsche · Daniel Arsham',year:1986,designerReleaseYear:2024,physicalSku:'HPJ30',sku:'HPJ30',physicalEdition:'designer-2024-HPJ30-arsham-930a',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / ARSHAM LAP 3 / HPJ30',engine:'3.3 L 涡轮增压水平对置六缸（游戏估算）',layout:'后置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.25,ps:300,kw:221,nm:412,kg:1300,zero100:5.4,vmax:260,rpm:{torque:[3800,4200],power:[5300,5500]},dims:{length:4.291,width:1.80,height:1.255,wheelbase:2.272,trackF:1.49,trackR:1.51},tyres:{front:'205/50 R16',rear:'225/50 R16',rimF:16,rimR:16},est:{lat:.92,brake:.91,down:0,downAt:250,front:.39,redline:6600,cda:.63},paint:arWhite,trim:'#6f8684',wheel:'#d5d7d7',estimated:true,physicalAdjustment:'original-fixed-930a-racing-casting',sources:[['Mattel · HPJ30 官方实物五面与实体5辐轮和3020 Rallye徽标','https://creations.mattel.com/products/hot-wheels-x-daniel-arsham-livery-porsche-930a-hpj30'],['Mattel · Arsham Lap 3 2024官方发售','https://creations.mattel.com/pages/daniel-arsham-hot-wheels-drop-3']],dimensionNote:'2024第三轮HPJ30独立实体压铸车，1986 Arsham 930A实车重建，白净漆、薄荷绿/浅蓝/灰/深紫侧面波浪、空白赛车号码框、浅蓝透明玻璃、布与皮革内饰、银5辐Real Riders、薄荷轮胎字及930:A牌。固定尾翼和车体，不是假造Silkstone侵蚀或RLC宽体。所有标识以原生矢量近似重绘而非贴实物照片。'});
DESIGNER_PAINT[ar930]={id:5013,number:'HPJ30',finishes:[{name:'Arsham 930A 原版 · HPJ30',ink:arWhite,paint:arWhite,coat:[-1,.19,.12,0],art:1},{name:'HPJ30 珍珠白净漆（模拟）',ink:arWhite,paint:arWhite,coat:[.08,.17,.15,0]},{name:'HPJ30 石墨（模拟）',ink:'#39383b',paint:'#39383b',coat:[.10,.20,.17,0]}]};
DESIGNER_ART[ar930]=[a=>{
 const z=d=>d-2.071,m='#65c9b5',b='#badce2',gray='#9b9e9b',olive='#565c42',purple='#484254',k='#26272a',w='#f5f1e9';
 const wave=[[.20,.64],[.45,.68],[.78,.63],[1.05,.58],[1.40,.55],[1.85,.54],[2.31,.55],[2.70,.62],[3.10,.69],[3.40,.63],[3.80,.51],[4.19,.47]];
 a.both(()=>{
  for(const [c,o,t]of [[m,0,.042],[gray,-.048,.036],[w,-.087,.031],[b,-.12,.048],[olive,-.172,.044],[purple,-.22,.042]])a.line(c,t,...wave.map(([d,y])=>[z(d),y+o]));
  // Physical sample's racing number squares intentionally have no number.
  a.fill(k,[z(1.66),.35],[z(2.19),.35],[z(2.19),.80],[z(1.66),.80]);
  a.fill(w,[z(1.678),.367],[z(2.172),.367],[z(2.172),.782],[z(1.678),.782]);
  a.word('ARSHAM STUDIO',z(1.94),.31,.070,k,{squash:.91});a.word('ARSHAM',z(1.94),.87,.084,k,{slant:1});
  a.word('SAFARI',z(1.05),.78,.054,k,{slant:1});a.word('STANDARD',z(1.45),.84,.043,k);a.word('ISSUE',z(1.45),.79,.043,k);
  a.word('ARSHAM',z(2.38),.83,.04,m);a.disc(k,z(2.66),.82,.054);a.disc(w,z(2.66),.82,.023);
 });
 a.top(()=>{
  for(const [c,x,t]of [[m,-.09,.033],[gray,-.055,.030],[b,-.018,.031]])a.line(c,t,[z(.14),x],[z(1.25),x]);
  a.word('ARSHAM',z(.55),0,.09,k,{turn:Math.PI/2});a.word('STUDIO',z(.77),0,.086,k,{turn:Math.PI/2});
  a.line(k,.009,[z(.88),-.29],[z(1.19),-.29],[z(1.19),.29],[z(.88),.29],[z(.88),-.29]);
  for(const [d,c]of [[2.02,m],[2.41,k]]){a.fill(c,[z(d-.13),-.40],[z(d+.12),-.40],[z(d+.12),-.25],[z(d-.03),-.12],[z(d+.12),.05],[z(d+.12),.24],[z(d-.13),.24],[z(d-.13),.11],[z(d-.01),-.03],[z(d-.13),-.2]);}
  a.word('ARSHAM STUDIO',z(2.21),-.52,.075,k,{turn:0});a.word('ARSHAM STUDIO',z(2.21),.52,.075,k,{turn:Math.PI});
  for(const [c,x,t]of [[m,-.12,.042],[gray,-.075,.034],[b,-.03,.035]])a.line(c,t,[z(3.43),x],[z(4.17),x]);
  a.word('ARSHAM',z(3.99),.30,.063,k,{turn:Math.PI/2});
 });
 a.tail(()=>{a.word('PORSCHE',0,.50,.064,k);});
}];

const bonsai='designer-hpj29',bonsaiZinc='#969a93';
DESIGNER_CARS.push({id:5014,key:bonsai,code:'ARB',name:'1956 Porsche 356 Speedster · Bonsai · Daniel Arsham',short:'356 Bonsai',make:'Porsche · Daniel Arsham',year:1956,designerReleaseYear:2023,physicalSku:'HPJ29',sku:'HPJ29',physicalEdition:'designer-2023-HPJ29-bonsai-356',series:'Designer 联名',collection:'HOT WHEELS DESIGNER / ARSHAM LAP 2 / HPJ29',engine:'1.6 L 水平对置四缸（游戏估算）',layout:'后置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.36,ps:75,kw:55,nm:116,kg:795,zero100:11.5,vmax:165,rpm:{torque:[2800,3250],power:[4400,4800]},dims:{length:3.95,width:1.68,height:1.10,wheelbase:2.10,trackF:1.33,trackR:1.32},tyres:{front:'165/80 R15',rear:'175/75 R15',rimF:15,rimR:15},est:{lat:.78,brake:.78,down:0,redline:5200,front:.42},paint:bonsaiZinc,trim:'#233e65',wheel:'#b6b3a9',estimated:true,physicalVectorLivery:true,physicalAdjustment:'original-fixed-open-boro-interior',sources:[['Mattel · HPJ29 官方实物照片、手工焊缝、ZAMAC做旧、蓝染织物和BONSA1铭牌','https://creations.mattel.com/products/hot-wheels-x-daniel-arsham-porsche-356-bonsai-speedster-hpj29'],['Mattel · Hot Wheels x Daniel Arsham 八件档案系列第二轮','https://creations.mattel.com/products/hot-wheels-arsham-bundle-jkj11']],dimensionNote:'2023第二轮 HPJ29 真实限量实体 Porsche 356 Bonsai Speedster，非Silkstone侵蚀件。手工独立曲面、ZAMAC铸体金属做旧的稳定顶点色、真实焊缝、原版裸露开式座舱、独立透明低挡风、蓝染boro拼布与刺子绣几何、原版深碟钢圈、BONSA1牌、固定机盖和保险杠。游戏参数按真实原型估算。不用产品图贴图。'});
DESIGNER_PAINT[bonsai]={id:5014,number:'HPJ29',finishes:[{name:'Bonsai 裸锌做旧原版 · HPJ29',ink:bonsaiZinc,paint:bonsaiZinc,coat:[.04,.52,.27,0]},{name:'HPJ29 裸锌净漆（模拟）',ink:'#a4a69f',paint:'#a4a69f',coat:[.10,.32,.22,0]},{name:'HPJ29 深灰净漆（模拟）',ink:'#39383b',paint:'#39383b',coat:[.10,.20,.17,0]}]};

const eroded=[
 {key:'designer-hpj32',id:5015,sku:'HPJ32',code:'ATM',name:'1969 Twin Mill · Eroded · Daniel Arsham',short:'Eroded Twin Mill',make:'Hot Wheels · Daniel Arsham',year:1969,designerReleaseYear:2024,paint:'#e2d0cf',engine:'双机械增压V8（游戏估算）',ps:970,kw:713,nm:1100,kg:1570,zero100:3,vmax:310,gears:6,shift:.18,rpm:{torque:[4400,4600],power:[5900,6500]},dims:{length:4.86,width:2.03,height:1.04,wheelbase:3.1,trackF:1.6,trackR:1.65},tyres:{front:'260/40 R19',rear:'325/43 R20',rimF:19,rimR:20},est:{lat:.97,brake:.99,down:0,downAt:250,redline:6800,front:.48,cda:.79},url:'hot-wheels-x-daniel-arsham-eroded-twin-mill-hpj32',note:'第三轮 2024 HPJ32 原版淡粉 Silkstone 雕塑实体，前车头偏左不规则晶化凹槽、驾驶舱右侧边缘、后端晶洞、侧边凹蚀。原版不透明淡粉座舱和两台浅粉引擎、彩色浅粉胎面和银白轮，与NFT普通黄漆版本完全不同。'},
 {key:'designer-hpj28',id:5016,sku:'HPJ28',code:'ARD',name:'1974 Rodger Dodger · Eroded · Daniel Arsham',short:'Eroded Rodger Dodger',make:'Hot Wheels · Daniel Arsham',year:1974,designerReleaseYear:2023,paint:'#c7dde1',engine:'机械增压 V8（游戏估算）',ps:760,kw:559,nm:1000,kg:1540,zero100:3.5,vmax:265,gears:6,shift:.18,rpm:{torque:[4400,4600],power:[5900,6500]},dims:{length:4.92,width:1.99,height:1.39,wheelbase:2.99,trackF:1.57,trackR:1.57},tyres:{front:'245/45 R18',rear:'315/40 R19',rimF:18,rimR:19},est:{lat:.9,brake:.91,down:0,downAt:250,redline:6800,front:.54,cda:.96},url:'hot-wheels-x-daniel-arsham-eroded-rodger-dodger-hpj28',note:'第一轮 2023 HPJ28 原版浅白蓝 Silkstone 雕塑实体，前翼侧面、引擎后部小碎晶、屋顶后侧及右后备箱不规则凹蚀，晶体真实几何。固定不透明雕塑玻璃与浅色轮胎，无虚构开启件。'}
];
for(const a of eroded){const {url,note,...r}=a;DESIGNER_CARS.push({...r,physicalSku:r.sku,physicalEdition:'designer-'+r.designerReleaseYear+'-'+r.sku+'-silkstone-eroded',series:'Designer 联名',physicalPlainPaint:true,physicalAdjustment:'real-recessed-silkstone-crystal-sculpture-fixed',collection:'HOT WHEELS DESIGNER / ARSHAM ERODED / '+r.sku,layout:'中置后驱',drive:'RWD',gearbox:r.gears+' 速（游戏估算）',wheel:r.paint,trim:r.paint,estimated:true,sources:[['Mattel · '+r.sku+' 官方实物雕塑、多角度与Silkstone晶体','https://creations.mattel.com/products/'+url],['Mattel · Daniel Arsham 完整八件实体档案','https://creations.mattel.com/products/hot-wheels-arsham-bundle-jkj11']],dimensionNote:note+' 依据真实物理照片原生建立凹槽与晶体棱面，不是照片纹理，动力为游戏估算。'});DESIGNER_PAINT[r.key]={id:r.id,number:r.sku,finishes:[{name:r.sku+' 原版Silkstone侵蚀雕塑',ink:r.paint,paint:r.paint,coat:[-1,.58,.04,0]},{name:r.sku+' 浅色净漆（模拟）',ink:r.paint,paint:r.paint,coat:[.05,.43,.09,0]},{name:r.sku+' 石墨（模拟）',ink:'#39383b',paint:'#39383b',coat:[.10,.20,.17,0]}]};}
