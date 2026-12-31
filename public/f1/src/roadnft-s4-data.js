// Series 4 physical redemption castings. Appearance is based on the actual
// Mattel product photos/specs, not digital cards; performance refers to plausible
// full-size equivalents and all non-published simulator settings are estimated.
const mattel='https://community.creations.mattel.com/news/hot-wheels/public-news-stories/all-the-physical-cars-from-hot-wheels-nft-garage-drops-r2101/';
const refs=[
'https://www.hwcgarage.com/en/vehicle/mclaren-f1-gtr-2022-bleu-hpm58',
'https://warmwheels.com/hw/pagani-huayra/spectraflame-nero-oro-2022-rr10spm',
'https://warmwheels.com/hw/cadillac-seville/spectraflame-red-and-matte-black-2022-rr10sp',
'https://warmwheels.com/hw/69-copo-corvette/spectraflame-steel-blue-2022-rrprf',
'https://www.hwcgarage.com/vehicule/chevy-silverado-off-road-2022-bleu-hpm57'];
const model=(i,sku,make,name,short,year,engine,layout,drive,gears,ps,nm,kg,zero100,vmax,torque,power,redline,D,T,paint,trim,wheel,extra={})=>({
 key:'nft-'+sku.toLowerCase(),id:916+i,code:'N'+String(16+i),name,short,make:make+' · Hot Wheels NFT',year,series:'NFT 限定',collection:'NFT GARAGE S4 / '+sku+' (2022)',
 engine,layout,gearbox:gears+' 速'+(year<1990?'传动':'序列/手动'),drive,gears,shift:.22,ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,
 rpm:{torque:[torque,torque],power:[power,power]},ratios:null,estimated:true,
 dims:Object.fromEntries(['length','width','height','wheelbase','trackF','trackR'].map((k,j)=>[k,D[j]])),
 tyres:{front:T[0],rear:T[1],rimF:T[2],rimR:T[3]},
 est:{lat:.96,brake:.99,down:0,redline,front:.52,...extra},paint,trim,wheel,sources:[['Mattel · NFT Garage Series 4 实体车官方规格',mattel],['实物款号及照片 · '+sku,refs[i]]]
});
export const CARS=[
 model(0,'HPM58','McLaren','迈凯伦 F1 GTR · NFT','F1 GTR',1995,'6.1 L BMW V12','中置后驱','RWD',6,600,650,1050,3.5,330,5600,7500,7900,[4.3,1.94,1.15,2.88,1.625,1.61],['265/35 R18','305/35 R18',18,18],'#35445b','#5b6067','#11151b',{lat:1.27,brake:1.27,down:160,downAt:250,front:.43}),
 model(1,'HPM55','Pagani','帕加尼 Huayra · NFT','Huayra',2012,'6.0 L 双涡轮 V12','中置后驱','RWD',7,730,1000,1350,3.3,370,2600,5800,6200,[4.605,2.036,1.169,2.795,1.66,1.665],['255/35 R19','335/30 R20',19,20],'#292931','#17181b','#bebfc2',{lat:1.13,brake:1.18,down:80,downAt:250,front:.44}),
 model(2,'HPM56','Cadillac','凯迪拉克 Seville 1982 · NFT','82 Seville',1982,'4.1 L V8','前置前驱','FWD',4,137,271,1820,13.2,170,2400,4200,5200,[5.19,1.82,1.40,2.90,1.52,1.52],['205/70 R15','205/70 R15',15,15],'#c21831','#c9a47e','#ecc052',{lat:.72,brake:.77,front:.61,cda:1.01}),
 model(3,'HPM54','Chevrolet','雪佛兰 COPO Corvette 1969 · NFT','69 COPO Corvette',1969,'7.0 L 427 V8','前中置后驱','RWD',4,441,624,1450,5.6,248,4000,5800,6500,[4.635,1.80,1.22,2.95,1.51,1.50],['225/65 R15','255/60 R15',15,15],'#284987','#15161a','#c48832',{lat:.87,brake:.92,front:.50}),
 model(4,'HPM57','Chevrolet','雪佛兰 Silverado Off Road · NFT','Silverado Off Road',2007,'6.2 L V8 越野改装','前置四驱','AWD',6,410,565,2450,7.6,180,4000,5600,6400,[5.70,2.03,2.43,3.55,1.79,1.79],['315/70 R17','315/70 R17',17,17],'#02a9c7','#b8bcc0','#e0e3e7',{lat:.73,brake:.82,front:.56,cda:1.48})
];
const paint=(car,num,label)=>({id:car.id,number:'NFT'+car.id,finishes:[{name:label,ink:car.paint,paint:car.paint,coat:car.id===917?[.216,.078,.205,.135]:car.id===920?[.165,.098,.18,.105]:[0,.13,.12,0],art:1},{name:label+' · 素面模拟',ink:car.paint,paint:car.paint,coat:[0,.13,.12,0]},{name:label+' · 银色模拟',ink:'#b3b5b8',paint:'#b3b5b8',coat:[0,.16,.15,0]},{name:label+' · 曜黑模拟',ink:'#232329',paint:'#232329',coat:[0,.16,.14,0],art:1}]});
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,paint(c,['01','29','30','3','59'][i],['NFT 深钢蓝彩带','NFT 电镀黑三色线','NFT 电镀红黑侧裙','NFT 钢蓝 3 号','NFT 湖蓝泥地'][i])]));
const W='#fbf5e7',R='#d52e27',Y='#f8ca22',K='#14191b',G='#179b51';
function hw(word,x,y,s,c=Y){word('HOT WHEELS',x,y,s,c,{slant:1,squash:.9});}
export const ART={
 'nft-hpm58':[({fill,line,word,both,top,tail})=>{
 both(()=>{
  fill(W,[-1.94,.26],[-1.28,.541],[-.88,.578],[.14,.316],[.85,.168],[-1.13,.159]);
  fill(Y,[-1.922,.39],[-1.241,.662],[-.89,.631],[.35,.539],[.83,.718],[1.841,.721],[1.286,.63],[.491,.443],[-.881,.603]);
  fill(Y,[-.267,.184],[.851,.423],[1.025,.406],[1.02,.144],[.245,.149]);
  fill(K,[-.592,.582],[.649,.721],[.193,.405],[-.43,.432]);
  fill(R,[-.69,.202],[-.234,.328],[.291,.302],[.908,.481],[.821,.406],[-.202,.255]);
  line(K,.017,[-.806,.347],[.21,.459],[.665,.66]);
  for(let j=0;j<5;j++){
   const x=.296+j*.131;
   fill(K,[x,.549+j*.024],[x+.051,.561+j*.024],[x+.249,.411+j*.026],[x+.207,.398+j*.026]);
   line(W,.014,[x-.687,.217],[x-.567,.14]);
  }
  word('McLaren',-.052,.539,.094,W,{slant:1,squash:1.12});word('GTR',-.283,.264,.046,W,{slant:1});
  word('nfTH',.131,.376,.055,W,{slant:1});hw(word,.436,.421,.032);
 });
 top(()=>{
  for(const [c,x] of [[R,.298],[W,.024],[Y,-.217]]){
   fill(c,[-2.33,x-.151],[-1.421,x*1.54-.162],[-1.35,x*1.57+.144],[-2.33,x+.151]);
   fill(c,[-.265,x-.134],[.783,x-.134],[.783,x+.145],[-.265,x+.145]);
  }
  for(let j=0;j<4;j++)line(K,.021,[-2.12+j*.077,-.377],[-1.938+j*.077,-.126]);
  word('HWNFTG',1.205,0,.09,W,{turn:Math.PI/2});
 });
 tail(()=>word('McLaren',0,.62,.05,W,{slant:1}));
 }],
 'nft-hpm55':[({line,word,both,top,tail})=>{
  both(()=>{
   for(const [c,y] of [[G,.178],[W,.198],[R,.218]]){
    line(c,.019,[-1.124,y],[-.846,y+.055],[-.548,y+.112],[-.231,y+.17],[.097,y+.223],[.514,y+.272],[1.107,y+.309]);
    line(c,.019,[1.903,y+.333],[2.27,y+.326]);
   }
   word('Huayra',.53,.536,.047,W,{slant:1});
  });
  top(()=>{for(const [c,x] of [[G,-.023],[W,0],[R,.023]])line(c,.022,[-2.72,x],[-1.414,x]);});
  tail(()=>{word('P A G A N I',0,.421,.044,W);word('Huayra',.401,.456,.039,W,{slant:1});});
 }],
 'nft-hpm56':[({fill,line,word,both,tail})=>{
 both(()=>{const S=d=>d-2.39;
  // (dark below the bright line of the wing)
  const edge=[[-.20,.812],[.100,.822],[.940,.858],[1.700,.872],[2.700,.880],[3.600,.892],[4.050,.930],[4.400,.952],[4.560,.944],[4.660,.890],[4.800,.768],[4.930,.655],[5.200,.450]].map(([d,y])=>[S(d),y]);
  fill('#222328',[-3,.10],[3,.10],...edge.slice().reverse());
  word('Seville',-1.86,.740,.054,W,{slant:1});word('HWNFTG',-.95,.752,.044,W);
 });
 tail(()=>{word('CADILLAC',.35,.51,.039,W);word('Seville',-.37,.51,.042,W,{slant:1});});
 }],
 'nft-hpm54':[({fill,line,word,disc,both,top,tail})=>{
 both(()=>{
  for(const [dy,w,c] of [[0,.012,W],[.034,.043,R],[.069,.012,W]]){
   line(c,w,[-2.4,.31+dy],[-1.07,.29+dy],[.69,.317+dy],[1.34,.361+dy],[2.25,.413+dy]);
  }
  disc('#202333',-.19,.559,.203);disc('#434755',-.19,.559,.189);
  word('3',-.19,.555,.263,W,{slant:1});
  hw(word,-.864,.67,.05,R);
  word('427',-.56,.49,.058,W,{slant:1});word('HWNFTG',.193,.466,.049,W);
  word('CORVETTE',.637,.566,.057,W,{slant:1});
  for(let i=0;i<6;i++)line(i%2?W:R,.024,[.667+i*.055,.762+i*.011],[.626+i*.055,.825+i*.008]);
  word('CHEVROLET',1.95,.656,.044,W);
  line(W,.012,[1.748,.629],[1.815,.629],[1.815,.591],[2.044,.591],[2.044,.629],[2.143,.629],[2.164,.693],[2.044,.693],[2.044,.722],[1.815,.722],[1.815,.693],[1.77,.693],[1.748,.629]);
 });
 top(()=>{
  fill(K,[-2.43,-.25],[-1.98,-.37],[-.82,-.458],[-.82,.458],[-1.98,.37],[-2.43,.25]);
  fill(K,[-.48,-.54],[.71,-.54],[.71,.54],[-.48,.54]);
  word('3',-2.03,0,.257,W,{turn:Math.PI/2});word('3',.05,0,.32,W,{turn:Math.PI/2});
 });
 tail(()=>word('CORVETTE',0,.703,.05,W));
 }],
 'nft-hpm57':[({fill,line,word,disc,both,top,tail})=>{
 both(()=>{
  fill(K,[-1.13,.921],[1.077,.921],[1.096,1.416],[-.836,1.395]);
  fill(R,[-1.19,1.574],[1.058,1.59],[1.064,1.51],[-.88,1.494],[-.996,.972]);
  for(const [y,c,w] of [[1.508,W,.019],[1.392,R,.036],[1.264,W,.021],[1.144,'#67bfd4',.021],[1.011,W,.015]])
   line(c,w,[-.928,y-.056],[.02,y],[1.09,y+.028]);
  for(const e of [-2.09,2.39])for(let i=0;i<3;i++)line(i===1?R:W,.039,[e+i*.067,1.69],[e+i*.067+.068,1.817]);
  word('SILVERADO',-.584,1.552,.054,W,{slant:1});word('SS 572',-.736,1.694,.069,K,{slant:1});hw(word,-.322,1.76,.05,W);
  for(let j=0;j<196;j++){
   const a=Math.sin(j*53.71),b=Math.sin(j*39.91),x=a*1.044;
   disc(j%4?'#996444':'#ce986b',x,1.154+b*.225+.16*Math.abs(a),.006+.023*Math.abs(Math.sin(j*19)));
  }
 });
 top(()=>{
  fill('#293643',[-2.73,-.59],[-1.15,-.723],[-1.15,.723],[-2.73,.59]);
  for(const x of [-.53,.53])line(R,.04,[-2.75,x],[-1.22,x*1.22]);
  for(let j=0;j<80;j++)disc('#976543',-2+Math.sin(j*33.7)*.73,Math.sin(j*10.3)*.74,.009+.016*Math.abs(Math.sin(j*2.3)));
 });
 tail(()=>{word('HWNFTG',.481,1.727,.076,W);word('SILVERADO',-.457,1.31,.069,W);});
 }]
};
