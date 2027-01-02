// Pilot physical edition, not a full Elite 64 catalog. Toyota's stock wheelbase and output are published;
// modified toy geometry and all drivetrain performance targets are estimated, not toy specs.
const sku='HGW10',key='elite-hgw10',name='1996 Toyota Chaser JZX100',paint='#f0efec';
export const ELITE_CARS=[{id:4000,key,code:'JZX',name:'丰田 Chaser JZX100 · Elite 64',short:name,make:'Toyota · Elite 64',year:1996,eliteReleaseYear:2022,physicalSku:sku,sku,physicalEdition:'elite-2022-HGW10',series:'Elite 64 限定',collection:'HOT WHEELS ELITE 64 / HGW10',
 engine:'2.5 L 1JZ-GTE 单涡轮直六（估算设置）',layout:'前置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.28,ps:280,kw:206,nm:378,kg:1480,zero100:6.0,vmax:242,rpm:{torque:[2400,2800],power:[6200,6200]},
 dims:{length:4.70,width:1.94,height:1.40,wheelbase:2.73,trackF:1.58,trackR:1.59},tyres:{front:'245/40 R18',rear:'245/40 R18',rimF:18,rimR:18},est:{lat:.97,brake:1.02,down:0,redline:7000,front:.55,lag:.52,boost:2300,spool:.32},estimated:true,paint,trim:'#14161a',wheel:'#264c98',
 sources:[['Mattel · HGW10 官方实物九视图及规格','https://creations.mattel.com/products/hwc-elite-64-series-1996-toyota-chaser-jzx100-hgw10'],['Toyota · 第六代 Chaser 原车轴距和输出资料','https://www.toyota-global.com/company/history_of_toyota/75years/vehicle_lineage/car/id60011062/index.html']],dimensionNote:'改装实体造型取自官方照片；尺寸、轮胎及驾驶参数为模拟估算；无实物可开件。'}];
export const ELITE_PAINT={[key]:{id:4000,number:'HGW10',finishes:[{name:'珍珠白 · 实体原版',paint,ink:paint,coat:[.22,.62,.14,0],art:1},{name:'Chaser 原色净漆（模拟）',paint,ink:paint,coat:[.22,.62,.14,0]},{name:'石墨灰（模拟）',paint:'#34383c',ink:'#34383c',coat:[.32,.30,.18,0]}]}};
// Placements inferred from the Mattel side photo. Plain text, no copied proprietary marks.
export const ELITE_ART={[key]:[({word,both})=>both(()=>{for(const [z,wordmark] of [[1.46,'YOKOHAMA'],[1.96,'ADVAN'],[2.43,'MOTUL'],[2.91,'GReddy']])word(wordmark,z-2.215,.185,.050,'#111318',{squash:.80,slant:.09});word('HOT WHEELS',4.23-2.215,.235,.044,'#111318',{squash:.92,slant:.12});})]};
const slkey='elite-hng51',slpaint='#53636a';
ELITE_CARS.push({id:4001,key:slkey,code:'417',name:'梅赛德斯 300 SL #417 · Elite 64',short:'300 SL #417',make:'Mercedes-Benz · Elite 64',year:1955,eliteReleaseYear:2023,physicalSku:'HNG51',sku:'HNG51',physicalEdition:'elite-2023-HNG51',series:'Elite 64 限定',collection:'HOT WHEELS ELITE 64 / HNG51',engine:'3.0 L 直列六缸',layout:'前置后驱',gearbox:'4 速手动',drive:'RWD',gears:4,shift:.36,ps:215,kw:158,nm:274,kg:1295,zero100:10,vmax:235,rpm:{torque:[4600,4600],power:[5800,5800]},ratios:{gears:[3.34,1.97,1.39,1],final:3.64},dims:{length:4.52,width:1.85,height:1.30,wheelbase:2.4,trackF:1.385,trackR:1.435},tyres:{front:'185/85 R15',rear:'185/85 R15',rimF:15,rimR:15},est:{lat:.80,brake:.82,down:0,redline:6600,front:.49},estimated:true,paint:slpaint,trim:'#17191b',wheel:'#46555b',open:{name:['开鸥翼门','关鸥翼门'],view:2,angle:1.32,shot:{a:-Math.PI/2+.38,R:7.6,h:1.70,y:.82,z:.10}},sources:[['Mattel · HNG51 官方实物十视图及开门证据','https://creations.mattel.com/products/hwc-elite-64-series-mercedes-benz-300-sl-hng51'],['Mercedes-Benz Public Archive · 300 SL 原车参数','https://mercedes-benz-publicarchive.com/marsClassic/en/instance/ko/300-SL--W-198-I-1954---1957.xhtml?oid=4699']],dimensionNote:'Elite 64 实体 graphite 灰 #417；双鸥翼门官方证实，尺寸与模拟驾驶按原车及实物照片近似。'});
ELITE_PAINT[slkey]={id:4001,number:'417',finishes:[{name:'石墨灰 417 · 实体原版',paint:slpaint,ink:'#f3f3f0',coat:[.18,.36,.12,0],art:1},{name:'300 SL 原色净漆（模拟）',paint:slpaint,ink:slpaint,coat:[.18,.36,.12,0]},{name:'银灰（模拟）',paint:'#aeb7ba',ink:'#aeb7ba',coat:[.33,.40,.13,0]}]};
ELITE_ART[slkey]=[({word,both,top})=>{const z0=-.84-1.20;both(()=>word('417',2.155+z0,.676,.315,'#faf9f4',{squash:1.13,slant:.08}));top(()=>{word('417',.55+z0,0,.292,'#f6f6f3',{turn:Math.PI/2});word('417',3.99+z0,0,.293,'#f6f6f3',{turn:-Math.PI/2});});}];

// Used by the gallery change detector to keep collection metadata isolated.
export const CARS=ELITE_CARS;

const mkey='elite-hgw13',mblue='#078de2';
ELITE_CARS.push({id:4002,studioLength:5.025,physicalPlainPaint:true,key:mkey,sku:'HGW13',physicalSku:'HGW13',physicalEdition:'elite-2023-HGW13',eliteReleaseYear:2023,series:'Elite 64 限定',name:'福特 1969 Mustang 改装版 · Elite 64',short:'69 Mustang Modified',make:'Ford · Elite 64',year:1969,code:'E69',collection:'HOT WHEELS ELITE 64 / HGW13',engine:'改装 V8（模拟估算）',layout:'前置后驱',drive:'RWD',gearbox:'6 速手动',gears:6,shift:.23,ps:450,kw:331,nm:530,kg:1480,zero100:4.4,vmax:275,rpm:{power:[6200,6500],torque:[3800,4600]},dims:{length:4.92,width:2.03,height:1.30,wheelbase:2.743,trackF:1.71,trackR:1.71},tyres:{front:'265/35 R18',rear:'295/35 R19',rimF:18,rimR:19},est:{lat:1.05,brake:1.02,down:.16,redline:7000,front:.53},paint:mblue,trim:'#26282d',wheel:'#c2c5c8',estimated:true,physicalAdjustment:'removable-front-clip',open:{name:['拆下前罩（展示）','装回前罩'],view:1,angle:2.50,shot:{a:.72,R:13.8,h:5.6,y:.99,z:-1.50}},sources:[['Mattel · HGW13 官方实物十三视图及可卸前罩','https://creations.mattel.com/products/hot-wheels-elite-modified-69-ford-mustang-hgw13']],dimensionNote:'独立实物改装型；蓝色金属漆、银色支撑柱和整片可卸前罩以官方照片为准。游戏参数估算。'});
ELITE_PAINT[mkey]={id:4002,number:'HGW13',finishes:[{name:'亮钴蓝 · HGW13 实体漆',ink:mblue,paint:mblue,coat:[.22,.55,.12,0]},{name:'亮钴蓝净漆（模拟）',ink:mblue,paint:mblue,coat:[.05,.28,.12,0]},{name:'Mustang 石墨（模拟）',ink:'#33383e',paint:'#33383e',coat:[.2,.2,.13,0]}]};
const skey='elite-hwr92',syellow='#ffd31c';
ELITE_CARS.push({id:4003,physicalPlainPaint:true,key:skey,sku:'HWR92',physicalSku:'HWR92',physicalEdition:'elite-2026-HWR92',eliteReleaseYear:2026,series:'Elite 64 限定',name:'日产 Stagea 260RS Mod Shop · Elite 64',short:'Nissan Stagea 260RS',make:'Nissan · Elite 64',year:1997,code:'STG',collection:'HOT WHEELS ELITE 64 MOD SHOP / HWR92',engine:'2.6L RB26DETT 双涡轮直六',layout:'前置四驱',drive:'AWD',gearbox:'5 速手动',gears:5,shift:.28,ps:280,kw:206,nm:368,kg:1720,zero100:5.8,vmax:235,rpm:{power:[6800,6800],torque:[4400,4400]},dims:{length:4.82,width:1.93,height:1.53,wheelbase:2.72,trackF:1.53,trackR:1.55},tyres:{front:'225/45 R17',rear:'225/45 R17',rimF:17,rimR:17},est:{lat:.91,brake:.93,down:0,redline:7600,front:.57,boost:3000,lag:.54,spool:.28},paint:syellow,trim:'#202124',wheel:'#d5d5d3',estimated:true,physicalAdjustment:'removable-front-clip',open:{name:['拆下前罩（展示）','装回前罩'],view:1,angle:2.50,shot:{a:.72,R:13.8,h:5.6,y:1.0,z:-1.50}},sources:[['Mattel · HWR92 官方十一视图、可换前端及轮组','https://creations.mattel.com/products/hot-wheels-elite-64-mod-shop-nissan-stagea-hwr92']],dimensionNote:'原厂 260RS 前端、银多辐轮组与黑色行李架为当前实体配置；R34 前端、黑轮与行李箱可在第四个实物配件配置中切换；均属于同一实物套件，不另计车辆数。游戏参数估算。'});
ELITE_PAINT[skey]={id:4003,number:'HWR92',finishes:[{name:'HWR92 实体曜黄',ink:syellow,paint:syellow,coat:[-1,.30,.18,0]},{name:'Stagea 黄净漆（模拟）',ink:syellow,paint:syellow,coat:[-1,.30,.18,0]},{name:'Stagea 深灰（模拟）',ink:'#303339',paint:'#303339',coat:[.28,.25,.14,0]},{name:'R34 前脸 · 黑轮 · 行李箱（实物换件）',ink:syellow,paint:syellow,coat:[-1,.30,.18,0],configuration:'r34'}]};

const gt2key='elite-hwr94',gt2black='#16171a',gt2red='#d21a25';
ELITE_CARS.push({id:4004,studioLength:4.20,key:gt2key,sku:'HWR94',physicalSku:'HWR94',physicalEdition:'elite-2025-HWR94',eliteReleaseYear:2025,series:'Elite 64 限定',name:'保时捷 911 GT2 EVO 993 ADVAN · Elite 64',short:'911 GT2 EVO 993',make:'Porsche · Elite 64',year:1997,code:'G2E',collection:'HOT WHEELS ELITE 64 / HWR94 / ADVAN 83',engine:'3.8 L 双涡轮水平对置六缸（Evo模拟估算）',layout:'后置后驱',drive:'RWD',gearbox:'6 速赛车序列式',gears:6,shift:.20,ps:600,kw:441,nm:720,kg:1130,zero100:3.5,vmax:320,rpm:{power:[6500,6800],torque:[4200,5000]},dims:{length:4.37,width:1.99,height:1.37,wheelbase:2.34,trackF:1.63,trackR:1.67},tyres:{front:'245/35 R18',rear:'295/35 R18',rimF:18,rimR:18},est:{lat:1.19,brake:1.13,down:.35,redline:7300,front:.40,boost:3200,lag:.62,spool:.22},paint:gt2black,trim:'#1a1a1e',wheel:'#b59b34',estimated:true,sources:[['Mattel · HWR94 官方实物多视图、白色防滚笼','https://creations.mattel.com/products/hot-wheels-elite64-porsche-911-gt2-evo-993-hwr94'],['Porsche · 993 GT2 基础车尺寸参数','https://newsroom.porsche.com/en/2024/scene-passion/porsche-911-993-gt2-coppa-florio-36266.html'],['Porsche · GT2 Evo 赛车开发范围','https://newsroom.porsche.com/en/press-kits/50-years-porsche-turbo/Porsche-and-turbo-technology-in-motorsport--from-pioneer-to-world-champion.html']],dimensionNote:'HWR94 官方原版黑红 ADVAN #83、金色多辐轮、黄色前灯、宽体和上翘翼端、白色防滚笼。展示外廓按实物照片轴距注册约4.20 m，真车规格4.37 m。无已证实开盖。模拟按真实车型范围估算，不是实物的动力数据。'});
ELITE_PAINT[gt2key]={id:4004,number:'83',finishes:[{name:'ADVAN 红黑 #83 · HWR94 实体原版',ink:gt2red,paint:gt2black,coat:[.04,.08,.14,0],art:1},{name:'GT2 黑净漆（模拟）',ink:gt2black,paint:gt2black,coat:[.10,.12,.15,0]},{name:'GT2 银灰（模拟）',ink:'#91999e',paint:'#91999e',coat:[.22,.20,.16,0]}]};
ELITE_ART[gt2key]=[a=>{
 const z=d=>d-2.04,white='#fffaf4',black=gt2black,red=gt2red;
 const rect=(c,d,e,l,h)=>a.fill(c,[z(d),l],[z(e),l],[z(e),h],[z(d),h]);
 // Rotate the entire scrutineering panel, including its border and header.
 const panel=(d,x,angle,k)=>{
  const point=(u,v)=>[z(d)+k*(Math.cos(angle)*u+Math.sin(angle)*v),x+k*(angle?Math.sin(angle)*u-Math.cos(angle)*v:v)];
  for(const [c,w,l,h] of [[white,.192,-.232,.232],[black,.179,-.219,.219],[white,.166,-.207,.096]])
   a.fill(c,point(-w,l),point(w,l),point(w,h),point(-w,h));
  a.word('83',...point(0,-.066),.218*k,black,{turn:angle,squash:.8});
  a.word('HOT WHEELS',...point(0,.156),.042*k,white,{turn:angle,squash:.77,slant:1});
 };
 a.both(()=>{
  rect(red,-.11,.53,.07,.466);
  a.fill(red,[z(2.43),.08],[z(2.88),1.16],[z(4.42),1.16],[z(4.42),.06]);
  for(const [d,w,c] of [[2.08,.052,red],[2.23,.092,red],[2.64,.075,black],[2.94,.065,black]])
   a.fill(c,[z(d),.11],[z(d+.46),1.16],[z(d+w+.46),1.16],[z(d+w),.11]);
  panel(1.71,.565,0,.83);
  a.word('YOKOHAMA',z(1.773),.263,.064,white,{squash:.88});
  a.fill(red,[z(1.354),.284],[z(1.42),.236],[z(1.354),.189],[z(1.444),.236]);
 });
 a.top(()=>{
  rect(red,-.15,.065,-1,1);
  // Register the four roof stripes to the original HWR94 backlight corners.
  // The roof centre stays black: the red chevrons terminate to either side
  // of the actual aerial and meet the C-pillar paint, not a generic V across it.
  a.fill(red,[z(2.59),-1],[z(2.67),-.70],[z(2.84),-.48],[z(2.86),0],[z(2.84),.48],[z(2.67),.70],[z(2.59),1],[z(4.45),1],[z(4.45),-1]);
  for(const side of [-1,1]){
   a.line(red,.048,[z(2.48),side*.48],[z(2.86),side*.13]);
   a.line(red,.065,[z(2.64),side*.63],[z(2.87),side*.36]);
   a.line(black,.047,[z(3.06),side*.98],[z(3.30),side*.49]);
   a.line(black,.047,[z(2.82),side*.94],[z(3.06),side*.49]);
  }
  for(const [d,w] of [[.846,.307],[.726,.224],[.606,.14]])
   a.line(red,.049,[z(.403),-w],[z(d),0],[z(.403),w]);
  const front=Math.PI/2;
  a.word('Get a step ahead',z(.356),0,.049,white,{turn:front,slant:1});
  a.word('ADVAN',z(.245),0,.108,white,{turn:front,squash:1.16,slant:1});
  panel(.978,-.281,front+.46,.86);
  // Curved upper windscreen band follows the recalibrated HWR94 screen.
  a.fill(red,[z(1.810),0],[z(1.832),-.32],[z(1.875),-.67],[z(2.018),-.67],[z(1.986),-.32],[z(1.957),0],[z(1.986),.32],[z(2.018),.67],[z(1.875),.67],[z(1.832),.32]);
  a.word('ADVAN',z(1.883),0,.085,white,{turn:front,slant:1});
  a.word('ADVAN',z(4.005),0,.140,white,{turn:-front,slant:1});
 });
 a.tail(()=>{a.fill(red,[-1,.09],[1,.09],[1,1.6],[-1,1.6]);a.word('ADVAN',0,.465,.086,white,{slant:1});a.word('911 GT',0,.633,.041,black,{slant:1});
  // Upper strip of the rear atlas is reserved for the forward-facing bumper.
  a.c.save();a.c.translate(2*a.X(0),0);a.c.scale(-1,1);
  a.word('YOKOHAMA',.039,.935,.069,white,{squash:.91});
  a.fill(white,[-.332,.974],[-.26,.935],[-.332,.896],[-.294,.935]);
  a.c.restore();});
}];
const m6='elite-hwg05',m6orange='#ff8509';
ELITE_CARS.push({id:4005,key:m6,sku:'HWG05',physicalSku:'HWG05',physicalEdition:'elite-2025-HWG05',eliteReleaseYear:2025,series:'Elite 64 限定',name:'迈凯伦 M6GT · Elite 64',short:'McLaren M6GT',make:'McLaren · Elite 64',year:1969,code:'M6G',collection:'HOT WHEELS ELITE 64 / HWG05',engine:'5.7 L V8（模拟估算）',layout:'中置后驱',drive:'RWD',gearbox:'5 速手动',gears:5,shift:.31,ps:375,kw:276,nm:460,kg:900,zero100:4.5,vmax:264,rpm:{power:[6000,6300],torque:[3600,4300]},dims:{length:4.27,width:1.85,height:1.06,wheelbase:2.42,trackF:1.53,trackR:1.56},tyres:{front:'225/55 R15',rear:'265/55 R15',rimF:15,rimR:15},est:{lat:.95,brake:.90,down:.04,redline:6800,front:.43},paint:m6orange,trim:'#1b1a1b',wheel:'#23262a',estimated:true,open:{name:['开后发动机罩','关后发动机罩'],view:2,angle:.95,shot:{a:1.38,R:8.1,h:2.65,y:.68,z:.22}},sources:[['Mattel · HWG05 原版全角度及真实可开启后发动机罩','https://creations.mattel.com/products/hot-wheels-elite-64-mclaren-m6gt-hwg05'],['Mattel Creations · 2025 年1月实体发售记录','https://community.creations.mattel.com/forums/topic/145014-elite-64-mclaren-m6gt-on-sale-jan-21-2025-all-purpose-topic/']],dimensionNote:'官方原版 McLaren Orange、深色实物轮、透明后车窗、银色长门槛排气及可打开完整后罩，露出银色发动机。比例按官方照片近似，动力均为模拟估算。'});
ELITE_PAINT[m6]={id:4005,number:'HWG05',finishes:[{name:'McLaren 橙 · HWG05 实体原版',ink:m6orange,paint:m6orange,coat:[-1,.21,.14,0],art:1},{name:'M6GT 橙净漆（模拟）',ink:m6orange,paint:m6orange,coat:[-1,.20,.14,0]},{name:'M6GT 石墨（模拟）',ink:'#34383c',paint:'#34383c',coat:[.16,.16,.14,0]}]};
ELITE_ART[m6]=[a=>a.both(()=>{
 const z=2.397-2.075;
 a.fill('#d2d0cb',[z-.055,.606],[z+.051,.606],[z+.055,.672],[z-.054,.672]);
 a.disc('#767573',z,.64,.017);
 a.disc('#e8e5dd',z,.64,.008);
})];

const amgOne='elite-jjy48',amgSilver='#d2d6d8',amgTeal='#00a99e';
ELITE_CARS.push({id:4006,key:amgOne,sku:'JJY48',physicalSku:'JJY48',physicalEdition:'elite-2026-JJY48',eliteReleaseYear:2026,series:'Elite 64 限定',name:'梅赛德斯 AMG ONE · Elite 64',short:'Mercedes-AMG ONE',make:'Mercedes-AMG · Elite 64',year:2022,code:'ONE',collection:'HOT WHEELS ELITE 64 / JJY48',engine:'1.6 L V6 涡轮混合动力（模拟估算）',layout:'中置四驱',drive:'AWD',gearbox:'7 速自动序列',gears:7,shift:.18,ps:1063,kw:782,nm:920,kg:1695,zero100:2.9,vmax:352,ratios:{gears:[3.50,2.68,2.10,1.72,1.45,1.22,1],final:4.17635},rpm:{power:[9000,10500],torque:[4400,6500]},dims:{length:4.84,width:2.010,height:1.261,wheelbase:2.720,trackF:1.70,trackR:1.65},tyres:{front:'285/35 ZR19',rear:'335/30 ZR20',rimF:19,rimR:20},est:{lat:1.35,brake:1.23,down:.48,redline:11000,front:.44,cda:.84},paint:amgSilver,trim:'#1a1a1c',wheel:'#383b40',estimated:true,sources:[['Mattel · JJY48 官方实物、银色漆面、青色刹车卡钳及碳饰','https://creations.mattel.com/products/hot-wheels-elite-64-mercedes-amg-one-jjy48']],dimensionNote:'原版金属银、碳纤维图样及三叉星渐密点阵、青色门槛和青色卡钳、三排气及中央尾鳍。官方实物固定外壳，无虚构活动件。模型外廓长度含独立前后气动件，真车参数近似，游戏动力估算。'});
ELITE_PAINT[amgOne]={id:4006,number:'JJY48',finishes:[{name:'金属银 · JJY48 实体原版',ink:amgTeal,paint:amgSilver,coat:[.48,.12,.25,0],art:1},{name:'AMG 银净漆（模拟）',ink:amgSilver,paint:amgSilver,coat:[.22,.17,.16,0]},{name:'AMG 石墨（模拟）',ink:'#363a41',paint:'#363a41',coat:[.25,.14,.15,0]}]};
ELITE_ART[amgOne]=[a=>{const z=d=>d-2.35,K='#26292d',G='#6d7274',T='#00a99e',S='#d0d4d5';
 // The three-point motif reverses contrast over the smoked rear quarters.
 const star=(x,y,r,c,angle=-Math.PI/2)=>{
  for(let i=0;i<3;i++){
   const q=angle+i*2*Math.PI/3;
   const point=(u,v)=>[x+r*(u*Math.cos(q)-v*Math.sin(q)),y+r*(u*Math.sin(q)+v*Math.cos(q))];
   a.fill(c,point(-.11,0),point(.11,.125),point(1,0),point(.11,-.125));
  }
 };
 const fade=()=>{
  const g=a.c.createLinearGradient(a.X(z(3.02)),0,a.X(z(4.42)),0);
  g.addColorStop(0,'rgba(19,21,26,0)');g.addColorStop(.39,'rgba(25,28,33,.24)');
  g.addColorStop(.80,'rgba(15,17,22,.93)');g.addColorStop(1,'#101217');
  return g;
 };
 a.both(()=>{
  a.fill(fade(),[z(3),.1],[z(4.9),.1],[z(4.9),1.21],[z(3),1.21]);
  for(let i=0;i<23;i++){
   const d=2.03+i*.12;
   for(let j=0;j<6;j++){
    const y=.435+j*.105+(i%2)*.05;
    if(d<2.38&&y<.59)continue;
    star(z(d),y,Math.min(.056,.024+.015*(d-2)),d>3.7?S:d>2.47?K:G,Math.PI/2);
   }
  }
  a.fill(K,[z(1.31),.1],[z(3.37),.1],[z(3.28),.46],[z(2.64),.384],[z(1.37),.39]);
  a.fill(T,[z(1.45),.274],[z(2.86),.246],[z(2.99),.311],[z(1.51),.333]);
 });
 a.top(()=>{
  a.fill(fade(),[z(3),-1.14],[z(4.9),-1.14],[z(4.9),1.14],[z(3),1.14]);
  for(let i=0;i<16;i++)for(let j=0;j<19;j++){
   const d=2.96+i*.119,x=-1.01+j*.109+(i%2)*.048;
   if(Math.abs(x)>.34)star(z(d),x,.05,d>3.68?S:K,0);
  }
  a.disc(K,z(.26),0,.084);a.disc(S,z(.26),0,.071);star(z(.26),0,.073,K,0);
 });
 a.tail(()=>{a.fill('#101217',[-1,.09],[1,.09],[1,.85],[-1,.85]);a.word('AMG',0,.475,.066,S,{slant:1});});
}];
const p963='elite-jcp46',p963red='#df202d';
ELITE_CARS.push({id:4007,key:p963,sku:'JCP46',physicalSku:'JCP46',physicalEdition:'elite-2025-JCP46',eliteReleaseYear:2025,series:'Elite 64 限定',name:'保时捷 963 · Elite 64',short:'Porsche 963',make:'Porsche · Elite 64',year:2023,code:'963',collection:'HOT WHEELS ELITE 64 / JCP46',engine:'4.6 L V8 涡轮混合动力（模拟估算）',layout:'中置后驱',drive:'RWD',gearbox:'7 速序列',gears:7,shift:.14,ps:680,kw:500,nm:650,kg:1030,zero100:2.6,vmax:330,ratios:{gears:[3.45,2.56,2.04,1.68,1.40,1.18,1],final:3.36132},rpm:{power:[7800,8300],torque:[4800,6000]},dims:{length:5.21,width:2.00,height:1.09,wheelbase:3.148,trackF:1.68,trackR:1.68},tyres:{front:'290/35 R18',rear:'340/30 R18',rimF:18,rimR:18},est:{lat:1.55,brake:1.44,down:.75,redline:8900,front:.45,cda:.8},paint:p963red,trim:'#18191c',wheel:'#232427',estimated:true,sources:[['Mattel · JCP46 官方全角度实物，红白黑车漆与烟灰车窗','https://creations.mattel.com/products/hot-wheels-elite-64-porsche-963-jcp46']],dimensionNote:'官方实体原版红白黑赛车涂装，蓝色轮胎标识、黑色尾翼、红色车顶、黑色阶梯尾鳍、独立烟灰座舱玻璃。原版无证实活动件。按原版多角度照片重建，模型外廓含尾翼与扩散器，真车参数及游戏性能为估算。'});
ELITE_PAINT[p963]={id:4007,number:'963',finishes:[{name:'红白黑赛用 · JCP46 实体原版',ink:p963red,paint:p963red,coat:[-1,.16,.16,0],art:1},{name:'963 红净漆（模拟）',ink:p963red,paint:p963red,coat:[-1,.18,.16,0]},{name:'963 石墨（模拟）',ink:'#33363c',paint:'#33363c',coat:[.16,.12,.16,0]}]};
ELITE_ART[p963]=[a=>{const z=d=>d-2.484,W='#f3f2ed',R='#df202d',K='#17181a',G='#b41f2a',B='#1671cf';
 a.both(()=>{
  a.fill(W,[z(-.03),.13],[z(1.57),.13],[z(1.73),.54],[z(1.38),.91],[z(-.03),.86]);
  a.fill(K,[z(1.57),.12],[z(3.31),.12],[z(2.98),.20],[z(2.60),.47],[z(2.12),.55],[z(1.60),.51]);
  a.fill(K,[z(2.54),.59],[z(3.10),.54],[z(3.55),.39],[z(3.85),.30],[z(4.18),.37],[z(4.58),.51],[z(4.70),.51],[z(4.60),.45],[z(4.18),.32],[z(3.85),.25],[z(3.55),.34],[z(3.10),.48],[z(2.54),.54]);
  a.fill(K,[z(4.68),.12],[z(5.12),.12],[z(5.12),.61],[z(4.70),.48]);
  // Red sponsor panel below the independently smoked LED housing.
  a.fill(R,[z(.05),.17],[z(.43),.17],[z(.44),.33],[z(.07),.33]);
  a.fill(B,[z(.13),.184],[z(.37),.184],[z(.37),.224],[z(.13),.224]);a.word('MICHELIN',z(.25),.196,.026,W,{squash:.82});
  a.word('MOBIL 1',z(.25),.263,.041,W,{squash:.91});a.word('PENSKE',z(3.37),.60,.065,W,{squash:.92,slant:.09});
  a.word('ANSYS',z(4.77),.33,.043,W,{squash:.90});a.word('MICHELIN',z(4.79),.20,.035,W,{squash:.85});
 });
 a.top(()=>{
  a.fill(W,[z(-.02),-1],[z(1.55),-1],[z(1.74),-.66],[z(1.38),-.42],[z(1.38),.42],[z(1.74),.66],[z(1.55),1],[z(-.02),1]);
  // Mattel's red centre is wide towards windshield and narrow at nose.
  a.fill(R,[z(.17),-.19],[z(1.38),-.40],[z(1.62),-.34],[z(1.62),.34],[z(1.38),.40],[z(.17),.19]);
  for(let j=-3;j<=3;j++){const f=j/4;a.fill(W,[z(.18),f*.18-.004],[z(1.54),f*.37-.006],[z(1.54),f*.37+.006],[z(.18),f*.18+.004]);}
  for(const sg of [-1,1]){
   a.fill(K,[z(1.67),sg*.50],[z(2.14),sg*.61],[z(2.74),sg*.80],[z(3.29),sg*.96],[z(2.76),sg*.93],[z(2.11),sg*.70],[z(1.60),sg*.58]);
   a.fill(K,[z(2.21),sg*.31],[z(3.05),sg*.40],[z(3.65),sg*.69],[z(4.73),sg*.82],[z(4.73),sg*.77],[z(3.68),sg*.62],[z(3.08),sg*.35],[z(2.21),sg*.27]);
   a.fill(K,[z(2.13),sg*.17],[z(3.08),sg*.18],[z(4.78),sg*.45],[z(4.72),sg*.38],[z(3.10),sg*.14],[z(2.13),sg*.13]);
   a.word('PENSKE',z(.53),sg*.72,.078,K,{turn:-Math.PI/2,squash:.88});
   a.word('ANSYS',z(3.81),sg*.81,.074,W,{turn:Math.PI/2,squash:.92});
  }
  a.word('ANSYS',z(.92),0,.06,W,{turn:-Math.PI/2,squash:.92});
 });
 a.tail(()=>{a.fill(K,[-1,.12],[1,.12],[1,.38],[-1,.38]);});
}];
const val='elite-hwr91',teal='#087ca2';
ELITE_CARS.push({id:4008,key:val,sku:'HWR91',physicalSku:'HWR91',physicalEdition:'elite-2025-HWR91',eliteReleaseYear:2025,series:'Elite 64 限定',name:'阿斯顿·马丁 Valkyrie · Elite 64',short:'Aston Martin Valkyrie',make:'Aston Martin · Elite 64',year:2021,code:'VAK',collection:'HOT WHEELS ELITE 64 / HWR91',engine:'6.5 L V12 混合动力（模拟估算）',layout:'中置后驱',drive:'RWD',gearbox:'7 速序列',gears:7,shift:.15,ps:1139,kw:838,nm:870,kg:1270,zero100:2.6,vmax:350,rpm:{power:[9700,11000],torque:[5000,7000]},dims:{length:4.62,width:2.014,height:1.065,wheelbase:2.77,trackF:1.68,trackR:1.66},tyres:{front:'265/35 R20',rear:'325/30 R21',rimF:20,rimR:21},est:{lat:1.43,brake:1.37,down:.80,redline:11200,front:.45,cda:.91},ratios:{gears:[3.55,2.75,2.15,1.75,1.43,1.20,1],final:4.393605},paint:teal,trim:'#1a1b1c',wheel:'#232526',physicalPlainPaint:true,estimated:true,open:{name:['开鸥翼门','关鸥翼门'],view:1,angle:1.36,shot:{a:.40,R:8.8,h:3.10,y:.76,z:-.07}},sources:[['Mattel · HWR91 官方金属青、黑色底盘、真实开鸥翼门和细部实物','https://creations.mattel.com/products/hot-wheels-elite-64-aston-martin-valkyrie-hwr91']],dimensionNote:'尺寸为本模型含外露涂装套件、轮毂或保险杠的外轮廓估算，并非原厂裸车规格。官方原版金属青色，黑色底盘、定制 Real Riders、浅烟灰车窗，真车原型与物理鸥翼门结构依官方原版照片重建；动力/齿比为游戏估算。'});
ELITE_PAINT[val]={id:4008,number:'HWR91',finishes:[{name:'金属深青 · HWR91 实体原版',ink:teal,paint:teal,coat:[.45,.31,.14,0]},{name:'Valkyrie 深银（模拟）',ink:'#768185',paint:'#768185',coat:[.25,.20,.16,0]},{name:'Valkyrie 石墨（模拟）',ink:'#2e3639',paint:'#2e3639',coat:[.22,.18,.16,0]}]};
const lb='elite-hgw14',lbblue='#04b9f1';
ELITE_CARS.push({id:4009,key:lb,sku:'HGW14',physicalSku:'HGW14',physicalEdition:'elite-2023-HGW14',eliteReleaseYear:2023,series:'Elite 64 限定',name:'兰博基尼 LBWK Aventador LP700-4 · Elite 64',short:'LBWK Aventador',make:'Lamborghini · Elite 64',year:2011,code:'LBW',collection:'HOT WHEELS ELITE 64 / HGW14',engine:'6.5 L 改装 V12 双涡轮（模拟估算）',layout:'中置四驱',drive:'AWD',gearbox:'7 速 ISR',gears:7,shift:.19,ps:840,kw:618,nm:800,kg:1580,zero100:2.9,vmax:340,rpm:{power:[7400,8100],torque:[3600,5400]},dims:{length:4.87,width:2.26,height:1.15,wheelbase:2.92,trackF:1.80,trackR:1.81},tyres:{front:'255/35 R19',rear:'335/30 R20',rimF:19,rimR:20},est:{lat:1.17,brake:1.21,down:.08,redline:8500,front:.42,cda:.81},ratios:{gears:[3.45,2.55,2.04,1.68,1.4,1.18,1],final:3.34108},paint:lbblue,trim:'#181a1d',wheel:'#1f2428',estimated:true,open:{name:['卸下三件原版套件','装回原版套件'],view:3,angle:2.5,shot:{a:3.02,R:10.7,h:8.9,y:.44,z:.68}},sources:[['Mattel · HGW14 珍珠蓝原版，多视图与三件真实可卸组件','https://creations.mattel.com/products/elite-64-series-lbwk-lamborghini-aventador-lp-700-4-hgw14']],dimensionNote:'尺寸为本模型含外露涂装套件、轮毂或保险杠的外轮廓估算，并非原厂裸车规格。官方珍珠蓝原版，LBWK 加宽车身、哑黑轮毂和尾翼，三件真实拆卸套件（尾翼、后保险杠、发动机盖）以及露出的双涡轮 V12。动力、齿比与改装宽度为游戏估算。'});
ELITE_PAINT[lb]={id:4009,number:'HGW14',finishes:[{name:'珍珠蓝 · HGW14 实体原版',ink:lbblue,paint:lbblue,coat:[.24,.38,.145,0],art:1},{name:'LBWK 纯蓝（模拟）',ink:lbblue,paint:lbblue,coat:[.14,.25,.16,0]},{name:'LBWK 石墨（模拟）',ink:'#2b3138',paint:'#2b3138',coat:[.25,.17,.15,0]}]};
ELITE_ART[lb]=[a=>{
 const z=d=>d-2.43,K='#101921';
 a.both(()=>{
  a.fill('#f8f8f5',[z(1.624),.51],[z(1.695),.51],[z(1.695),.557],[z(1.624),.557]);
  a.disc('#c02336',z(1.66),.533,.015);
  a.word('Imagine all the people living life in peace',z(2.168),.536,.032,K,{squash:.89});
  a.word('LIBERTY WALK',z(3.005),.217,.055,K,{squash:.84});
  a.word('LB',z(3.22),.451,.049,K,{slant:1});
  a.word('PERFORMANCE',z(3.357),.413,.023,K,{squash:.90});
  for(const d of [.386,4.419])a.word('LBWK',z(d),.413,.056,K,{squash:.79,slant:1});
  a.fill(K,[z(3.01),.665],[z(3.26),.777],[z(3.57),.657],[z(3.55),.633],[z(3.25),.736]);
 });
}];
const rs7='elite-hgw11',rsGrey='#b6bbc0';
ELITE_CARS.push({id:4010,physicalPlainPaint:true,key:rs7,sku:'HGW11',physicalSku:'HGW11',physicalEdition:'elite-2023-HGW11',eliteReleaseYear:2023,series:'Elite 64 限定',name:'奥迪 RS 7 Sportback · Elite 64',short:'Audi RS 7 Sportback',make:'Audi · Elite 64',year:2021,code:'RS7',collection:'HOT WHEELS ELITE 64 / HGW11',engine:'4.0 L V8 双涡轮（模拟估算）',layout:'前置四驱',drive:'AWD',gearbox:'8 速 Tiptronic',gears:8,shift:.12,ps:600,kw:441,nm:800,kg:2140,zero100:3.6,vmax:305,ratios:{gears:[5,3.2,2.14,1.72,1.31,1,.84,.67],final:4.577615},rpm:{power:[6000,6250],torque:[2050,4500]},dims:{length:5.08,width:1.95,height:1.424,wheelbase:2.929,trackF:1.67,trackR:1.66},tyres:{front:'285/30 R22',rear:'285/30 R22',rimF:22,rimR:22},est:{lat:1.06,brake:1.13,down:.05,redline:6800,front:.55,boost:2200,lag:.26,spool:.2,cda:.74},paint:rsGrey,trim:'#171819',wheel:'#282a2c',estimated:true,sources:[['Mattel · HGW11 官方酷灰高光、黑色开放五辐轮、前后独立灯组','https://creations.mattel.com/products/elite-64-series-21-audi-rs-7-sportback-hgw11']],dimensionNote:'尺寸为本模型含外露涂装套件、轮毂或保险杠的外轮廓估算，并非原厂裸车规格。按原版侧面、前尾角度及同批照片重建 C8 Sportback 车顶曲线、酷灰高光、黑轮、独立镜子及灯组；官方无证实开启车门或引擎盖。游戏性能估算。'});
ELITE_PAINT[rs7]={id:4010,number:'HGW11',finishes:[{name:'酷灰高光 · HGW11 实体原版',ink:rsGrey,paint:rsGrey,coat:[-1,.19,.15,0]},{name:'RS 7 冰银（模拟）',ink:'#9ea3a7',paint:'#9ea3a7',coat:[.28,.26,.16,0]},{name:'RS 7 石墨（模拟）',ink:'#34373c',paint:'#34373c',coat:[.16,.22,.15,0]}]};
const d90='elite-hgw12',dGreen='#a2c4b5';
ELITE_CARS.push({id:4011,physicalPlainPaint:true,key:d90,sku:'HGW12',physicalSku:'HGW12',physicalEdition:'elite-2023-HGW12',eliteReleaseYear:2023,series:'Elite 64 限定',name:'路虎 Defender 90 Pickup · Elite 64',short:'Defender 90 Pickup',make:'Land Rover · Elite 64',year:1990,code:'D90',collection:'HOT WHEELS ELITE 64 / HGW12',engine:'2.5 L 涡轮柴油（改装模拟估算）',layout:'前置四驱',drive:'AWD',gearbox:'5 速手动',gears:5,shift:.35,ps:150,kw:110,nm:360,kg:1820,zero100:13.4,vmax:150,rpm:{power:[3500,3800],torque:[1800,2450]},dims:{length:4.33,width:2.0,height:2.18,wheelbase:2.36,trackF:1.50,trackR:1.51},tyres:{front:'285/75 R16',rear:'285/75 R16',rimF:16,rimR:16},est:{lat:.67,brake:.76,down:0,redline:4450,front:.55,boost:1650,lag:.50,spool:.25,cda:1.20},paint:dGreen,trim:'#1c211e',wheel:'#252728',estimated:true,sources:[['Mattel · HGW12 官方绿青色实物、越野 Real Riders 和独立细部','https://creations.mattel.com/products/elite-64-series-land-rover-defender-90-pickup-hgw12']],dimensionNote:'尺寸为本模型含外露涂装套件、轮毂或保险杠的外轮廓估算，并非原厂裸车规格。短轴距单排座、浅绿青原版、淡沙色车顶、四枚灯组、双红拉环、斜置越野备胎及管式架；不增加未证实的开启部件。改装模拟尺寸及动力估算。'});
ELITE_PAINT[d90]={id:4011,number:'HGW12',finishes:[{name:'浅绿青 · HGW12 实体原版',ink:dGreen,paint:dGreen,coat:[-1,.23,.16,0]},{name:'Defender 橄榄绿（模拟）',ink:'#75806b',paint:'#75806b',coat:[-1,.22,.16,0]},{name:'Defender 沙褐（模拟）',ink:'#b7aa8c',paint:'#b7aa8c',coat:[-1,.22,.16,0]}]};
const c30='elite-jjy51',c30Black='#1d1e23';
ELITE_CARS.push({id:4012,key:c30,sku:'JJY51',physicalSku:'JJY51',physicalEdition:'elite-2026-JJY51',eliteReleaseYear:2026,series:'Elite 64 限定',name:'雪佛兰 C30 Crew Cab Dually 4x4 · Elite 64',short:'1979 Chevy C30 Dually',make:'Chevrolet · Elite 64',year:1979,code:'C30',collection:'HOT WHEELS ELITE 64 / JJY51',engine:'Duramax 6.6 L V8 涡轮柴油（改装模拟估算）',layout:'前置四驱，后双胎',drive:'AWD',gearbox:'6 速自动',gears:6,shift:.27,ps:397,kw:292,nm:1037,kg:3200,zero100:8.5,vmax:167,rpm:{power:[3000,3200],torque:[1600,2200]},dims:{length:6.8,width:2.53,height:2.65,wheelbase:4.20,trackF:1.75,trackR:2.10},tyres:{front:'285/75 R18',rear:'285/75 R18',rimF:18,rimR:18},est:{lat:.66,brake:.74,down:0,redline:3500,front:.54,boost:1700,lag:.48,spool:.25,cda:1.50},paint:c30Black,trim:'#1b1c1d',wheel:'#544b3d',estimated:true,tall:true,open:{name:['开机盖','关机盖'],view:1,angle:1.02,shot:{a:.64,R:8.8,h:3.8,y:.94,z:-1.00}},sources:[['Mattel · JJY51 官方 1979 C30 四驱双胎、可开机盖、可卸导流罩与双层五车拖架','https://creations.mattel.com/products/hot-wheels-elite-64-1979-chevy-c30-crew-cab-dually-4x4-jjy51']],dimensionNote:'尺寸为本模型含外露涂装套件、轮毂或保险杠的外轮廓估算，并非原厂裸车规格。实物黑底黑纹、浅棕内饰、实体后双胎共六轮、可开机盖；可拆导流罩及三轴五车拖架为同一实物 SKU 的展台组件。拖架在展台可配置升降装车板，不列为独立赛车；驾驶仅 C30，性能参数估算。'});
ELITE_PAINT[c30]={id:4012,number:'JJY51',finishes:[{name:'JJY51 黑金属光 · 原版卡车',ink:c30Black,paint:c30Black,coat:[.13,.19,.208,0],art:1},{name:'卸下原版导流罩',shortName:'卸导流罩',ink:c30Black,paint:c30Black,coat:[.13,.19,.208,0],art:1,configuration:'bare'},{name:'连接实体双层拖架 · 展台',shortName:'接拖架',ink:c30Black,paint:c30Black,coat:[.13,.19,.208,0],art:1,configuration:'carrier'},{name:'拖架下放装车板 · 展台',shortName:'下放坡道',ink:c30Black,paint:c30Black,coat:[.13,.19,.208,0],art:1,configuration:'carrier-ramp'}]};
ELITE_ART[c30]=[a=>{let z=d=>d-3.17;const D='#25272a';a.both(()=>{a.word('HOT WHEELS',z(2.5),1.06,.155,D,{squash:.88,slant:1});a.fill(D,[z(1.65),.95],[z(2.4),1.10],[z(3.7),1.0],[z(3.05),.96]);});}];
// Official distinct physical SKUs of already independently sculpted Elite tooling;
// same frame/true moving parts, but different paint, cockpit, lights and graphics.
const gLB='elite-jnf04',olive='#56653b',gOrig=ELITE_CARS.find(c=>c.id===4009);
ELITE_CARS.push({...gOrig,id:4013,key:gLB,sku:'JNF04',physicalSku:'JNF04',physicalEdition:'elite-2026-JNF04',eliteReleaseYear:2026,name:'兰博基尼 LBWK Aventador 哑光绿 · Elite 64',short:'LBWK Aventador Matte Green',code:'LBG',collection:'HOT WHEELS ELITE 64 / JNF04',paint:olive,wheel:'#1d2022',sources:[['Mattel · JNF04 哑光绿色实物、碳纤维饰板、三可拆卸组件','https://creations.mattel.com/products/hot-wheels-elite-64-lbwk-lamborghini-aventador-lp-700-4-jnf04']],dimensionNote:'尺寸为本模型含外露涂装套件、轮毂或保险杠的外轮廓估算，并非原厂裸车规格。JNF04 哑光橄榄绿与碳纹引擎盖、黑轮及白色后肩装饰；独立新实体 SKU，沿用相同铸造工具的精确车身与尾部三件拆卸结构，不与 HGW14 合并或重复计数。'});
ELITE_PAINT[gLB]={id:4013,number:'JNF04',finishes:[{name:'哑光绿碳纹 · JNF04 实体原版',ink:olive,paint:olive,coat:[-1,.08,.52,.28],art:1},{name:'LBWK 橄榄绿净漆（模拟）',ink:olive,paint:olive,coat:[-1,.09,.50,.27]},{name:'LBWK 墨绿（模拟）',ink:'#374333',paint:'#374333',coat:[-1,.10,.48,.24]}]};
ELITE_ART[gLB]=[a=>{
 const z=d=>d-2.43,K='#101711',W='#f1f0e6',Y='#ebc654';
 a.both(()=>{
  // Paired ribbons bend around the intake and stop at the arch.
  for(const [offset,width] of [[0,.094],[.133,.042]]){
   const edges=[[3.29,.952],[3.377,.839],[3.396,.781],[3.39,.717],[3.364,.650],[3.31,.561],[3.245,.479],[3.18,.42]];
   const band=edges.map(([d,y])=>[z(d+offset),y]);
   a.fill(W,...band,...band.slice().reverse().map(([x,y])=>[x+width,y]));
  }
  a.fill('#b83322',[z(.304),.459],[z(.50),.455],[z(.422),.317]);
  a.word('LB',z(.41),.41,.044,W,{squash:.86});
  a.word('LIBERTY WALK',z(2.943),.203,.059,W,{slant:1});
  a.word('Imagine all the people living life in peace',z(2.115),.529,.029,K,{squash:.84});
  a.fill(W,[z(2.528),.507],[z(2.59),.507],[z(2.59),.553],[z(2.528),.553]);
  a.disc('#b62d26',z(2.558),.53,.014);
  for(const d of [3.145,4.213]){
   a.fill(Y,[z(d-.105),.711],[z(d),.681],[z(d+.105),.711],[z(d),.63]);
   a.disc(K,z(d),.679,.016);
  }
 });
 a.top(()=>{for(const sign of [-1,1])for(const [o,w] of [[0,.094],[.133,.042]])
  a.fill(W,[z(3.29+o),sign*1.08],[z(3.29+o+w),sign*1.08],[z(3.2+o+w),sign*.77],[z(3.20+o),sign*.77]);});
}];
const rawSL='elite-jnf05',raw='#c6cac6',slOrig=ELITE_CARS.find(c=>c.id===4001);
ELITE_CARS.push({...slOrig,id:4014,key:rawSL,sku:'JNF05',physicalSku:'JNF05',physicalEdition:'elite-2026-JNF05',eliteReleaseYear:2026,name:'梅赛德斯 300 SL #140 ZAMAC · Elite 64',short:'300 SL 140 Years',code:'140',collection:'HOT WHEELS ELITE 64 / JNF05',paint:raw,trim:'#ad2621',wheel:'#292a2b',sources:[['Mattel · JNF05 官方裸锌合金 140 周年车、红舱及鸥翼门','https://creations.mattel.com/products/hot-wheels-elite-64-mercedes-benz-300-sl-jnf05']],dimensionNote:'实物 140 周年裸 ZAMAC 表面、缎面清漆、红条和红色内饰，黑轮心，真实双鸥翼门同铸造工具重建；不同于 HNG51 417 号灰色原版。'});
ELITE_PAINT[rawSL]={id:4014,number:'140',finishes:[{name:'原锌合金 140 周年 · JNF05',ink:raw,paint:raw,coat:[.76,.17,.356,.28],art:1},{name:'缎银净漆（模拟）',ink:raw,paint:raw,coat:[.42,.11,.38,.30]},{name:'深锌灰（模拟）',ink:'#777d7a',paint:'#777d7a',coat:[.35,.09,.38,.29]}]};
ELITE_ART[rawSL]=[a=>{
 const z=d=>d-2.04,R='#ed3922',K='#191819',W='#ede8d9';
 a.top(()=>{
  for(const s of [-1,1])for(const [d,w] of [[.826,.214],[1.078,.045]])
   a.fill(R,[z(d),s*.397],[z(d+w),s*.397],[z(d+w+.061),s*.914],[z(d+.061),s*.914]);
  a.word('140 YEARS',z(3.78),0,.071,K,{turn:Math.PI/2,squash:.85});
  a.word('OF INNOVATION',z(3.884),0,.046,K,{turn:Math.PI/2,squash:.82});
 });
 a.both(()=>{
  a.disc(K,z(2.136),.612,.236);
  a.word('140',z(2.131),.612,.237,W,{squash:.82,slant:1});
  for(const [d,w] of [[.887,.214],[1.139,.045]])
   a.fill(R,[z(d),.97],[z(d+w),.97],[z(d+w+.029),.718],[z(d+.029),.718]);
  a.fill(R,[z(1.15),.198],[z(2.927),.198],[z(2.86),.361],[z(1.224),.361]);
  a.fill('#128249',[z(1.165),.55],[z(1.258),.55],[z(1.258),.687],[z(1.165),.687]);
  a.disc(W,z(1.212),.614,.035);
  a.disc('#248750',z(1.212),.614,.023);
 });
}];
const playGT='elite-jnf07',playBlack='#17171c',playOrig=ELITE_CARS.find(c=>c.id===4004);
ELITE_CARS.push({...playOrig,studioLength:4.20,id:4015,key:playGT,sku:'JNF07',physicalSku:'JNF07',physicalEdition:'elite-2026-JNF07',eliteReleaseYear:2026,name:'保时捷 911 GT2 EVO 993 PlayStation #97 · Elite 64',short:'911 GT2 EVO PlayStation',code:'P97',collection:'HOT WHEELS ELITE 64 / JNF07',paint:playBlack,wheel:'#b9a16a',sources:[['Mattel · JNF07 官方 PlayStation 97 号车黑色实物、金心银边轮','https://creations.mattel.com/products/hot-wheels-elite-64-porsche-911-gt2-evo-993-jnf07']],dimensionNote:'同一 GT2 EVO 993 铸造工具独立 2026 实物配色，黑色 PlayStation Motorsport #97 车身、清透灯、金色轮心银轮缘、白色防滚架。原版无开件。'});
ELITE_PAINT[playGT]={id:4015,number:'JNF07',finishes:[{name:'PlayStation 97 · JNF07 实体原版',ink:playBlack,paint:playBlack,coat:[-1,.18,.16,0],art:1},{name:'GT2 亮黑净漆（模拟）',ink:playBlack,paint:playBlack,coat:[-1,.14,.14,0]},{name:'GT2 石墨黑（模拟）',ink:'#33343a',paint:'#33343a',coat:[-1,.15,.16,0]}]};
// JNF07 physical side 06 and official front/rear 02/03; never reuse HWR94 paint.
ELITE_ART[playGT]=[a=>{
 const z=d=>d-2.04,R='#e53729',B='#167acc',G='#1fba83',Y='#f2c928',W='#f3f2ea',K='#11131a',cyan='#8ed6db',lime='#e4e988';
 const mark=(x,y,k=1)=>{a.fill(R,[x-.08*k,y-.16*k],[x-.08*k,y+.14*k],[x+.05*k,y+.14*k],[x+.12*k,y+.08*k],[x+.12*k,y-.015*k],[x+.05*k,y-.05*k],[x+.02*k,y+.02*k],[x+.02*k,y-.16*k]);a.fill(Y,[x-.19*k,y-.15*k],[x+.10*k,y-.08*k],[x+.16*k,y-.13*k],[x-.10*k,y-.20*k]);a.fill(G,[x-.10*k,y-.20*k],[x+.16*k,y-.13*k],[x+.21*k,y-.17*k],[x-.05*k,y-.24*k]);a.fill(B,[x-.04*k,y-.24*k],[x+.20*k,y-.18*k],[x+.24*k,y-.22*k],[x+.04*k,y-.29*k]);};
 const band=(c,d,e,l,h)=>a.fill(c,[z(d),l],[z(e),l],[z(e),h],[z(d),h]);
 const panel=(d,x,k=1,ang=0)=>{
  const pt=(u,v)=>[z(d)+k*(Math.cos(ang)*u+Math.sin(ang)*v),x+k*(-Math.sin(ang)*u+Math.cos(ang)*v)];
  for(const [c,w,h] of [[W,.195,.215],[K,.187,.206],[W,.177,.196]])a.fill(c,pt(-w,-h),pt(w,-h),pt(w,h),pt(-w,h));
  a.word('97',...pt(0,0),.27*k,K,{turn:ang,slant:1,squash:.88});
 };
 const gt=(x,y,k=1)=>{
  a.fill(B,[x-.19*k,y+.08*k],[x-.06*k,y+.14*k],[x+.12*k,y+.14*k],[x+.07*k,y+.08*k],[x-.05*k,y+.08*k],[x-.12*k,y+.02*k],[x-.10*k,y-.06*k],[x-.02*k,y-.06*k],[x-.05*k,y-.12*k],[x-.15*k,y-.10*k]);
  a.fill(R,[x+.03*k,y+.14*k],[x+.20*k,y+.14*k],[x+.17*k,y+.08*k],[x+.10*k,y+.08*k],[x+.04*k,y-.10*k],[x-.02*k,y-.10*k]);
  a.word('GRAN TURISMO',x,y-.15*k,.043*k,W,{slant:1,squash:.88});
 };
 const glyphs=(d,y,k)=>{for(let j=0;j<8;j++){let x=z(d+j*.102*k),r=.038*k;const sym=j%4;if(sym===0)a.line(W,.007*k,[x-r,y-r],[x,y+r],[x+r,y-r],[x-r,y-r]);else if(sym===1)a.line(W,.007*k,...Array.from({length:13},(_,n)=>[x+r*Math.cos(n*Math.PI/6),y+r*Math.sin(n*Math.PI/6)]));else if(sym===2){a.line(W,.007*k,[x-r,y-r],[x+r,y+r]);a.line(W,.007*k,[x+r,y-r],[x-r,y+r]);}else a.line(W,.007*k,[x-r,y-r],[x-r,y+r],[x+r,y+r],[x+r,y-r],[x-r,y-r]);}};
 a.both(()=>{
  // Axle-calibrated physical side: number on forward half of door, PlayStation
  // across aft half, light blue rear and pale lime front rocker sponsor strips.
  band(lime,1.30,2.08,.14,.27);band(cyan,2.08,2.78,.14,.27);
  a.word('MICHELIN',z(1.69),.203,.066,K,{squash:.90,slant:1});a.word('BILSTEIN',z(2.41),.203,.064,K,{squash:.90});
  panel(1.63,.592,.85,0);a.word('PlayStation',z(2.28),.59,.108,W,{squash:.88});
  gt(z(.91),.829,.76);gt(z(3.80),.465,.70);glyphs(2.76,.886,.84);
  mark(z(3.90),1.10,.86);
  // Small Porsche crest on the forward door shoulder, not a generic logo box.
  const x=z(1.89),y=.77;a.fill('#c9a05c',[x-.036,y+.044],[x+.036,y+.044],[x+.03,y-.018],[x,y-.049],[x-.03,y-.018]);a.line(K,.010,[x-.025,y+.018],[x+.025,y+.018]);a.line(R,.013,[x-.020,y-.007],[x+.020,y-.007]);
  band(B,3.60,4.28,.09,.25);band(R,-.10,.28,.14,.225);
 });
 a.top(()=>{
  // Red Porsche windscreen sunstrip and central PlayStation bonnet logo.
  a.fill(R,[z(1.81),0],[z(1.832),-.32],[z(1.875),-.67],[z(2.018),-.67],[z(1.986),-.32],[z(1.957),0],[z(1.986),.32],[z(2.018),.67],[z(1.875),.67],[z(1.832),.32]);
  a.word('PORSCHE',z(1.885),0,.079,W,{turn:Math.PI/2,squash:1.04});
  mark(z(.69),.035,1.65);a.word('PlayStation',z(.29),0,.107,W,{turn:Math.PI/2,squash:.96});
  panel(1.01,-.285,.66,Math.PI/2+.35);
  gt(z(.98),.55,.62);gt(z(.98),-.55,.62);
  // The physical rear wing has a pale cyan strip of controller glyphs.
  band(cyan,3.91,4.08,-.60,.60);for(let j=0;j<8;j++){const x=z(3.995),y=-.47+j*.134,r=.036;const n=j%4;if(n===0)a.line(W,.007,[x-r,y-r],[x+r,y],[x-r,y+r],[x-r,y-r]);else if(n===1)a.line(W,.007,...Array.from({length:13},(_,i)=>[x+r*Math.cos(i*Math.PI/6),y+r*Math.sin(i*Math.PI/6)]));else if(n===2){a.line(W,.007,[x-r,y-r],[x+r,y+r]);a.line(W,.007,[x+r,y-r],[x-r,y+r]);}else a.line(W,.007,[x-r,y-r],[x-r,y+r],[x+r,y+r],[x+r,y-r],[x-r,y-r]);}
 });
 a.tail(()=>{
  a.fill(B,[-.89,.12],[.89,.12],[.89,.255],[-.89,.255]);
  a.word('911 GT',0,.407,.105,W,{slant:1});a.word('MICHELIN',-.56,.395,.052,W,{slant:1});
  a.fill(B,[.44,.354],[.71,.354],[.71,.438],[.44,.438]);a.word('BILSTEIN',.575,.397,.042,W);
  gt(0,.62,.63);
  // Dedicated unused upper strip maps the front bumper: red chin, white tire sponsor.
  a.c.save();a.c.translate(2*a.X(0),0);a.c.scale(-1,1);
  a.word('MICHELIN',0,.935,.070,W,{squash:1.05});a.c.restore();
 });
}];
const p280='elite-hnj59',pWhite='#f2f1eb',pRed='elite-jnf06',pR='#d4101c';
const dp={series:'Elite 64 限定',make:'Datsun · Elite 64',year:1979,engine:'2.8 L L28 改装直六（模拟估算）',layout:'前置后驱',drive:'RWD',gearbox:'5 速手动',gears:5,shift:.26,ps:280,kw:206,nm:340,kg:1260,zero100:5.8,vmax:245,rpm:{power:[6400,6500],torque:[3600,4500]},dims:{length:4.52,width:1.92,height:1.27,wheelbase:2.32,trackF:1.55,trackR:1.59},tyres:{front:'245/40 R17',rear:'265/35 R18',rimF:17,rimR:18},est:{lat:1.02,brake:1.05,down:0,redline:7300,front:.53,boost:3000,lag:.40,spool:.25},estimated:true,trim:'#1c1e20',wheel:'#c19d53'};
ELITE_CARS.push({...dp,id:4016,key:p280,sku:'HNJ59',physicalSku:'HNJ59',dims:{...dp.dims,width:2.05},physicalEdition:'elite-2024-HNJ59',eliteReleaseYear:2024,name:'日产 Pandem Datsun 280ZX 白红蓝 · Elite 64',short:'Pandem 280ZX White',code:'PZ8',collection:'HOT WHEELS ELITE 64 / HNJ59',paint:pWhite,sources:[['Mattel · HNJ59 官方白红蓝实物、金轮白心、深色窗及多角度造型','https://creations.mattel.com/products/hot-wheels-elite-64-pandem-nissan-280zx-hnj59']],dimensionNote:'尺寸为本模型含外露涂装套件、轮毂或保险杠的外轮廓估算，并非原厂裸车规格。S130 双座宽体，黑色螺栓轮眉、白色车身、红色前盖和尾扰流、蓝色下缘，金色深唇轮。固定实物铸造件，无证实活动件，模拟性能估算。'});
ELITE_CARS.push({...dp,id:4017,key:pRed,sku:'JNF06',physicalSku:'JNF06',dims:{...dp.dims,width:2.05},physicalEdition:'elite-2026-JNF06',eliteReleaseYear:2026,name:'日产 Pandem Datsun 280ZX Works 红 · Elite 64',short:'Pandem 280ZX Works Red',code:'PZR',collection:'HOT WHEELS ELITE 64 / JNF06',paint:pR,wheel:'#c5a050',sources:[['Mattel · JNF06 官方红色实物、负外倾金色深唇轮与竞赛贴花','https://creations.mattel.com/products/hot-wheels-elite-64-pandem-datsun-280zx-jnf06']],dimensionNote:'尺寸为本模型含外露涂装套件、轮毂或保险杠的外轮廓估算，并非原厂裸车规格。独立 2026 实体 SKU，亮红 Works 风格白印、黑色轮眉、金色深唇轮与实际负外倾，固定铸造件。与 HNJ59 为同一铸造工具不同实体涂装，不重复计数。'});
ELITE_PAINT[p280]={id:4016,number:'HNJ59',finishes:[{name:'白红蓝 · HNJ59 实体原版',ink:pWhite,paint:pWhite,coat:[-1,.12,.18,0],art:1},{name:'280ZX 白净漆（模拟）',ink:pWhite,paint:pWhite,coat:[-1,.10,.18,0]},{name:'280ZX 墨蓝（模拟）',ink:'#22374d',paint:'#22374d',coat:[-1,.10,.18,0]}]};
ELITE_PAINT[pRed]={id:4017,number:'JNF06',finishes:[{name:'Works 曜红 · JNF06 实体原版',ink:pR,paint:pR,coat:[-1,.15,.15,0],art:1},{name:'280ZX 曜红净漆（模拟）',ink:pR,paint:pR,coat:[-1,.12,.15,0]},{name:'280ZX 石墨（模拟）',ink:'#34373a',paint:'#34373a',coat:[-1,.14,.18,0]}]};
// S130 side graphics are registered to the axle centres at 1.02 and 3.34 m.
ELITE_ART[p280]=[a=>{
 const z=d=>d-2.18,R='#e31822',B='#142e62',K='#171921',W='#fffefa';
 a.top(()=>{
  a.fill(R,[z(.03),-.46],[z(.46),-.557],[z(1.69),-.672],[z(1.69),.672],[z(.46),.557],[z(.03),.46]);
  a.word('NISSAN',z(.22),0,.108,W,{turn:Math.PI/2});
  a.word('HOT WHEELS',z(.496),0,.131,W,{turn:Math.PI/2,squash:.83,slant:1});
  a.word('Rocket Bunny Racing',z(.801),0,.059,W,{turn:Math.PI/2,squash:.87,slant:1});
  for(const sign of [-1,1])a.line(W,.014,[z(.34),sign*.42],[z(.56),sign*.49],[z(.69),sign*.34],[z(.58),sign*.30]);
  a.fill(R,[z(3.998),-.745],[z(4.52),-.745],[z(4.52),.745],[z(3.998),.745]);
 });
 a.both(()=>{
  for(const [lo,hi] of [[.341,.52],[.547,.58]])a.fill(B,[z(1.08),lo],[z(4.431),lo],[z(4.431),hi],[z(1.08),hi]);
  a.fill(B,[z(3.71),.22],[z(4.44),.22],[z(4.44),.30],[z(3.71),.30]);
  // White keyline surrounds the sweeping red door graphic.
  const ribbon=[[z(1.334),.48],[z(1.62),.821,z(1.97),.795,z(2.34),.592],
   [z(2.59),.466,z(2.719),.508,z(2.845),.61],[z(2.795),.526],[z(3.114),.536],
   [z(2.79),.379,z(2.62),.547,z(2.724),.321],[z(2.607),.421,z(2.717),.307,z(2.94),.303],
   [z(2.507),.138,z(2.292),.309,z(2.08),.424],[z(1.832),.551,z(1.568),.541,z(1.334),.48]];
  a.line(W,.036,...ribbon);a.fill(R,...ribbon);
  const label='HOTWHEELS';
  for(let i=0;i<label.length;i++){
   const u=a.flipped()?1-i/8:i/8;
   a.word(label[i],z(1.576+u*.985),.602-.226*u+.021*Math.sin(2*Math.PI*u),.137+.039*Math.sin(Math.PI*u),W,{slant:1,squash:.605});
  }
  a.word('WORK',z(1.76),.409,.053,W,{slant:1});
  a.word('www.tra-kyoto.com',z(2.18),.208,.057,K,{squash:.94});
  a.word('TOYO TIRES',z(4.042),.445,.059,W,{slant:1});
  a.word('Rocket Bunny Racing',z(3.989),.67,.042,K,{squash:.9,slant:1});
 });
 a.tail(()=>{a.fill(B,[-.85,.22],[.85,.22],[.85,.31],[-.85,.31]);});
}];
ELITE_ART[pRed]=[a=>{
 const z=d=>d-2.18,W='#fff4e8',K='#261921';
 a.top(()=>a.word('NISSAN',z(.247),0,.119,W,{turn:Math.PI/2}));
 a.both(()=>{
  const P=(d,y)=>[z(d),y],line=(...pts)=>a.line(W,.012,...pts);
  line(P(1.38,.62),P(1.91,.62),[z(2.005),.721,z(2.163),.721,z(2.26),.62],P(2.91,.62),
   P(2.755,.346),P(2.25,.346),[z(2.168),.245,z(2.018),.245,z(1.918),.346],P(1.53,.346),P(1.38,.62));
  a.disc(W,z(2.085),.484,.106);a.disc(pR,z(2.085),.484,.094);
  line(P(2.022,.563),P(1.985,.629),P(2.049,.6),P(2.072,.656),P(2.1,.608),P(2.144,.634),P(2.13,.573));
  for(const [d,y,r] of [[1.98,.471,.034],[2.202,.491,.025],[2.05,.372,.022],[2.093,.37,.021]]){
   a.disc(W,z(d),y,r);a.disc(pR,z(d),y,r-.009);
  }
  a.disc(W,z(2.019),.515,.009);
  a.word('HOT WHEELS',z(2.51),.488,.057,W,{squash:.85,slant:1});
  a.word('Racing',z(1.646),.477,.056,W,{slant:1});
  a.word('Rocket Bunny Racing',z(1.49),.747,.046,W,{squash:.92});
  a.word('www.tra-kyoto.com',z(2.453),.145,.046,W);
  line(P(3.704,.665),P(4.167,.665),P(4.167,.508),P(3.987,.508),P(3.987,.441),P(3.857,.441),P(3.704,.665));
  a.word('J.C.C.S',z(3.956),.593,.077,W);
  a.fill(W,P(1.538,.096),P(1.742,.096),P(1.742,.289),P(1.538,.289));
  a.disc(K,z(1.64),.178,.037);a.line(K,.017,P(1.632,.199),P(1.602,.257),P(1.654,.206),P(1.672,.259));
 });
}];
const safari='elite-hnj58',sOrange='#f68a0e';
ELITE_CARS.push({id:4018,key:safari,sku:'HNJ58',physicalSku:'HNJ58',physicalEdition:'elite-2024-HNJ58',eliteReleaseYear:2024,series:'Elite 64 限定',name:'保时捷 928 Safari #28 · Elite 64',short:'Porsche 928 Safari',make:'Porsche · Elite 64',year:1978,code:'S28',collection:'HOT WHEELS ELITE 64 / HNJ58',engine:'4.5 L V8 改装（模拟估算）',layout:'前置后驱',drive:'RWD',gearbox:'5 速手动',gears:5,shift:.28,ps:270,kw:199,nm:360,kg:1550,zero100:6.9,vmax:220,rpm:{power:[5300,5500],torque:[3300,3800]},dims:{length:4.69,width:1.95,height:1.60,wheelbase:2.50,trackF:1.56,trackR:1.59},tyres:{front:'235/60 R17',rear:'235/60 R17',rimF:17,rimR:17},est:{lat:.83,brake:.89,down:0,redline:6300,front:.52,cda:.84},paint:sOrange,trim:'#1b1b1b',wheel:'#c59942',estimated:true,sources:[['Mattel · HNJ58 官方橙色 928 Safari #28、独立六灯及金色越野轮','https://creations.mattel.com/products/hot-wheels-elite-64-porsche-928-safari-hnj58']],dimensionNote:'尺寸为本模型含外露涂装套件、轮毂或保险杠的外轮廓估算，并非原厂裸车规格。按官方实物重建升高的 928、橙色车壳、白底黑 28 号、四枚上灯和两枚下灯、敞开式尾舱、横置备胎、金色越野五辐及胎块，固定铸件无证实开启机构。驾驶参数估算。'});
ELITE_PAINT[safari]={id:4018,number:'HNJ58',finishes:[{name:'Safari 橙 28 · HNJ58 实体原版',ink:sOrange,paint:sOrange,coat:[-1,.14,.17,0],art:1},{name:'928 橙净漆（模拟）',ink:sOrange,paint:sOrange,coat:[-1,.13,.18,0]},{name:'928 沙黄（模拟）',ink:'#b69c64',paint:'#b69c64',coat:[-1,.14,.18,0]}]};
ELITE_ART[safari]=[a=>{
 const z=d=>d-2.19,W='#faf9f2',K='#17171a',R='#c62e18',B='#1574ba';
 a.both(()=>{
  a.disc(K,z(2.286),.759,.254);a.disc(W,z(2.286),.759,.243);
  a.word('28',z(2.286),.754,.314,K,{squash:.69});
  a.word('PORSCHE',z(2.236),.435,.082,K,{squash:1.39});
  for(const [d,e] of [[1.28,1.61],[2.86,3.09]])a.fill(K,[z(d),.388],[z(e),.388],[z(e),.479],[z(d),.479]);
  a.word('MICHELIN',z(3.454),.912,.053,K,{slant:1});
  for(const [d,y,r] of [[3.806,.922,.038],[3.803,.96,.026],[3.765,.902,.033]]){
   a.disc(K,z(d),y,r);a.disc(W,z(d),y,r-.009);
  }
  a.fill(B,[z(1.295),.741],[z(1.574),.741],[z(1.574),.836],[z(1.295),.836]);
  a.word('BILSTEIN',z(1.403),.789,.039,W,{squash:.71});
  a.disc('#ffdb4a',z(1.535),.789,.036);a.line(K,.012,[z(1.524),.765],[z(1.546),.81]);
  a.fill(R,[z(.247),.706],[z(.237),.784],[z(.28),.847],[z(.364),.871],[z(.448),.847],[z(.491),.784],[z(.478),.706],[z(.419),.667],[z(.308),.667]);
  for(let i=-2;i<=2;i++)a.line('#ffd73d',.009,[z(.364+i*.014),.687],[z(.364+i*.049),.83-.018*i*i]);
  a.word('Shell',z(.364),.622,.061,R);
 });
 a.tail(()=>a.word('PORSCHE',0,.76,.078,K,{squash:1.22}));
}];
const bg='elite-hnj62',bBlue='#41c0e5';
ELITE_CARS.push({id:4019,key:bg,sku:'HNJ62',physicalSku:'HNJ62',physicalEdition:'elite-2024-HNJ62',eliteReleaseYear:2024,series:'Elite 64 限定',name:'布加迪 Type 59 · Elite 64',short:'Bugatti Type 59',make:'Bugatti · Elite 64',year:1934,code:'T59',collection:'HOT WHEELS ELITE 64 / HNJ62',engine:'3.3 L 增压直列八缸（模拟估算）',layout:'前置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.38,ps:250,kw:184,nm:340,kg:750,zero100:5.9,vmax:250,rpm:{power:[5100,5300],torque:[3400,4200]},dims:{length:3.73,width:1.45,height:1.05,wheelbase:2.60,trackF:1.26,trackR:1.27},tyres:{front:'175/85 R19',rear:'175/85 R19',rimF:19,rimR:19},ratios:{gears:[3.00,1.92,1.36,1],final:3.235},est:{lat:.72,brake:.78,down:0,redline:5500,front:.52,boost:1600,lag:.16,spool:.13,cda:.64},paint:bBlue,trim:'#955429',wheel:'#c9cdd1',physicalPlainPaint:true,estimated:true,open:{name:['卸下发动机罩','装回发动机罩'],view:1,angle:2.5,shot:{a:.39,R:9.65,h:5.6,y:.58,z:-.18}},sources:[['Mattel · HNJ62 官方 14 张实物图、真实可卸全长发动机罩及裸露直八','https://creations.mattel.com/products/hot-wheels-elite-64-bugatti-type-59-hnj62']],dimensionNote:'尺寸为本模型含外露涂装套件、轮毂或保险杠的外轮廓估算，并非原厂裸车规格。按 14 张实体照片重建天蓝细长车壳、马蹄散热器、裸露车轴与片弹簧、琴弦轮、棕色赛车座舱及可完整卸下的发动机罩。前置直八保持固定，驾驶性能模拟估算。'});
ELITE_PAINT[bg]={id:4019,number:'HNJ62',finishes:[{name:'天青 · HNJ62 实体原版',ink:bBlue,paint:bBlue,coat:[-1,.12,.19,0]},{name:'Type 59 法国蓝（模拟）',ink:'#2766a0',paint:'#2766a0',coat:[-1,.12,.19,0]},{name:'Type 59 银灰（模拟）',ink:'#9ba3a7',paint:'#9ba3a7',coat:[-1,.15,.20,0]}]};
const e30t='elite-hnj60',eWhite='#f0efec';
ELITE_CARS.push({id:4020,key:e30t,studioLength:4.32,studioHeight:1.51,sku:'HNJ60',physicalSku:'HNJ60',physicalEdition:'elite-2024-HNJ60',eliteReleaseYear:2024,series:'Elite 64 限定',name:'宝马 318i Touring E30 · Elite 64',short:'1990 BMW 318i Touring',make:'BMW · Elite 64',year:1990,code:'318',collection:'HOT WHEELS ELITE 64 / HNJ60',engine:'S54 3.2 L 直六移植（模拟估算）',layout:'前置后驱',drive:'RWD',gearbox:'6 速手动',gears:6,shift:.24,ps:343,kw:252,nm:365,kg:1300,zero100:5.2,vmax:257,rpm:{power:[7600,7900],torque:[4850,5000]},dims:{length:4.44,width:1.87,height:1.42,wheelbase:2.57,trackF:1.48,trackR:1.48},tyres:{front:'225/40 R17',rear:'225/40 R17',rimF:17,rimR:17},est:{lat:1.03,brake:1.04,down:0,redline:8000,front:.53},paint:eWhite,trim:'#1d1e20',wheel:'#c1c4c6',estimated:true,open:{name:['卸下发动机盖','装回发动机盖'],view:1,angle:2.5,shot:{a:.36,R:10.2,h:5.7,y:.68,z:-.33}},sources:[['Mattel · HNJ60 官方 1990 318i Touring、可卸机盖、S54 移植及氮气瓶','https://creations.mattel.com/products/hot-wheels-elite-64-bmw-318i-e21-hnj60']],dimensionNote:'尺寸为本模型含外露涂装套件、轮毂或保险杠的外轮廓估算，并非原厂裸车规格。原版 E30 五门旅行车，官方实物轴距注册的短车头与 4.32 m 展示外廓、三独立深色玻璃、8 辐低扁平银轮、固定翘起黑色天窗；M 三色仅后翼子板及机盖。整块机盖可卸，实际 S54 移植直六及蓝色 N2O 瓶。无其他开件，轮胎与动力模拟估算。'});
ELITE_PAINT[e30t]={id:4020,number:'HNJ60',finishes:[{name:'M 三色白 · HNJ60 实体原版',ink:eWhite,paint:eWhite,coat:[-1,.13,.18,0],art:1},{name:'318i 白净漆（模拟）',ink:eWhite,paint:eWhite,coat:[-1,.12,.17,0]},{name:'318i 石墨（模拟）',ink:'#35383c',paint:'#35383c',coat:[-1,.13,.18,0]}]};
// HNJ60 physical source 05 side strip and 01/02/07 hood/plate: the M
// stripes are not printed on the roof or glass; they stop at the rear arch.
ELITE_ART[e30t]=[a=>{
 const z=d=>d-2.020,cs=['#16a6e5','#233dba','#e21d25'];
 a.both(()=>{for(let i=0;i<3;i++){const d=3.285+i*.105;a.fill(cs[i],[z(d),.862],[z(d+.105),.862],[z(d+.105-.16),.52],[z(d-.16),.52]);}});
 a.top(()=>{
  // The three fan-shaped bands occupy the outer front corner of the real hood,
  // not a straight central racing stripe.
  for(let i=0;i<3;i++){const k=i*.10;a.fill(cs[i],[z(.14+k),.25],[z(.20+k),.33,z(.30+k),.52,z(.42+k),.675],[z(.53+k),.675],[z(.37+k),.50,z(.29+k),.33,z(.23+k),.25]);}
  a.disc('#17191c',z(.178),0,.037);a.disc('#eee',z(.178),0,.027);a.fill('#2388d3',[z(.154),0],[z(.178),-.025],[z(.178),0]);a.fill('#2388d3',[z(.178),0],[z(.202),0],[z(.178),.025]);
 });
 a.tail(()=>{
  const W='#faf8ed',B='#1357ad',R='#b93130';a.fill(W,[-.144,.512],[.144,.512],[.144,.611],[-.144,.611]);a.word('ON TOUR',0,.552,.054,B,{squash:.82});a.word('HOT WHEELS',0,.594,.021,R,{squash:.86});
  a.disc('#16171b',0,.716,.040);a.disc('#e9eaeb',0,.716,.031);a.fill('#247cbd',[-.028,.716],[0,.744],[0,.716]);a.fill('#247cbd',[0,.716],[.028,.716],[0,.688]);
 });
}];
const mt='elite-hwr93',mB='#2946ad';
ELITE_CARS.push({id:4021,key:mt,sku:'HWR93',physicalSku:'HWR93',physicalEdition:'elite-2025-HWR93',eliteReleaseYear:2025,series:'Elite 64 限定',name:'宝马 M3 Touring G81 · Elite 64',short:'BMW M3 Touring G81',make:'BMW · Elite 64',year:2023,code:'M3T',collection:'HOT WHEELS ELITE 64 / HWR93',engine:'3.0 L S58 双涡轮直六（模拟估算）',layout:'前置四驱',drive:'AWD',gearbox:'8 速自动',gears:8,shift:.12,ps:510,kw:375,nm:650,kg:1865,zero100:3.6,vmax:280,ratios:{gears:[5,3.2,2.14,1.72,1.31,1,.84,.67],final:4.912138},rpm:{power:[6150,6250],torque:[2750,5400]},dims:{length:4.87,width:2.07,height:1.446,wheelbase:2.857,trackF:1.63,trackR:1.61},tyres:{front:'275/35 R19',rear:'285/30 R20',rimF:19,rimR:20},est:{lat:1.12,brake:1.14,down:.03,redline:7200,front:.53,boost:2700,lag:.25,spool:.23,cda:.75},paint:mB,trim:'#202224',wheel:'#232426',physicalPlainPaint:true,estimated:true,sources:[['Mattel · HWR93 官方 Frozen Portimao Blue 缎面原版、黑轮、浅灰舱','https://creations.mattel.com/products/hot-wheels-elite64-bmw-m3-touring-hwr93']],dimensionNote:'尺寸为本模型含外露涂装套件、轮毂或保险杠的外轮廓估算，并非原厂裸车规格。G81 旅行车精确独立双肾格栅、LED、黑色车顶架、黑轮及四排气；原版 Frozen Portimao Blue 缎面蓝和浅灰座舱，未证实活动件，模拟性能估算。'});
ELITE_PAINT[mt]={id:4021,number:'HWR93',finishes:[{name:'Frozen Portimao 缎蓝 · HWR93',ink:mB,paint:mB,coat:[.18,.09,.38,.50]},{name:'M3 深蓝（模拟）',ink:'#27477d',paint:'#27477d',coat:[-1,.12,.34,.15]},{name:'M3 石墨灰（模拟）',ink:'#393d43',paint:'#393d43',coat:[-1,.12,.34,.15]}]};
const ae='elite-jcv06',aeW='#f0efeb';
ELITE_CARS.push({id:4022,key:ae,sku:'JCV06',physicalSku:'JCV06',physicalEdition:'elite-2025-JCV06',eliteReleaseYear:2025,series:'Elite 64 限定',name:'丰田 Corolla Levin AE86 Turn14 · Elite 64',short:'AE86 Levin Custom Turn14',make:'Toyota · Elite 64',year:1985,code:'AE8',collection:'HOT WHEELS ELITE 64 / JCV06',engine:'4A-GE 1.6 L 改装（模拟估算）',layout:'前置后驱',drive:'RWD',gearbox:'5 速手动',gears:5,shift:.25,ps:230,kw:169,nm:230,kg:1020,zero100:5.6,vmax:220,rpm:{power:[7400,7600],torque:[5200,5800]},dims:{length:4.34,width:1.89,height:1.29,wheelbase:2.40,trackF:1.48,trackR:1.53},tyres:{front:'235/40 R17',rear:'245/40 R17',rimF:17,rimR:17},est:{lat:1.03,brake:1.02,down:.10,redline:8500,front:.52},paint:aeW,trim:'#225a60',wheel:'#ac8744',estimated:true,sources:[['Mattel · JCV06 官方 Turn14 白色原版、负外倾及浅蓝色内饰','https://creations.mattel.com/products/hot-wheels-elite64-toyota-corolla-levin-ae86-custom-jcv06']],dimensionNote:'尺寸为本模型含外露涂装套件、轮毂或保险杠的外轮廓估算，并非原厂裸车规格。Levin 固定矩形大灯区分 Trueno，白色 Turn14 青黑条带、金色深唇轮、真实负外倾及大型固定尾翼、青色座舱浅蓝座椅。原版无证实开启组件，驾驶参数估算。'});
ELITE_PAINT[ae]={id:4022,number:'JCV06',finishes:[{name:'Turn14 白青 · JCV06 实体原版',ink:aeW,paint:aeW,coat:[-1,.12,.17,0],art:1},{name:'Levin 白净漆（模拟）',ink:aeW,paint:aeW,coat:[-1,.11,.18,0]},{name:'Levin 深青（模拟）',ink:'#245d67',paint:'#245d67',coat:[-1,.11,.18,0]}]};
ELITE_ART[ae]=[a=>{
 const z=d=>d-2.04,T='#04c2db',K='#101117',W='#f4f4f4',R='#dc2333';
 // The wordmark reads left to right on either door. Only the bands follow the car.
 const logo=(x,y,w,h,c)=>{
  const sign=a.flipped()?-1:1;
  const patch=(color,...pts)=>a.fill(color,...pts.map(([u,v])=>[x+sign*w*((u+.36*v)/6.54-.5),y+h*(v-.5)]));
  patch(c,[0,1],[1.12,1],[1.12,.77],[0,.77]);
  patch(c,[.43,.81],[.71,.81],[.71,0],[.43,0]);
  patch(c,[1.15,1],[1.41,1],[1.41,.32],[1.5,.23],[1.97,.23],[2.04,.32],[2.04,1],[2.30,1],[2.30,.23],[2.07,0],[1.35,0],[1.15,.22]);
  patch(c,[2.39,1],[3.36,1],[3.55,.82],[3.55,.55],[3.34,.38],[3.61,0],[3.28,0],[3.02,.36],[2.63,.36],[2.63,0],[2.39,0],[2.39,.57],[3.21,.57],[3.29,.65],[3.29,.73],[3.22,.79],[2.39,.79]);
  patch(c,[3.65,0],[3.65,1],[3.92,1],[4.57,.35],[4.57,1],[4.83,1],[4.83,0],[4.57,0],[3.91,.65],[3.91,0]);
  patch(T,[4.9,.77],[5.08,1],[5.29,1],[5.29,0],[5.03,0],[5.03,.77]);
  patch(T,[5.36,.38],[5.92,1],[6.18,1],[5.64,.39],[5.92,.39],[5.92,.56],[6.15,.56],[6.15,.39],[6.24,.39],[6.24,.19],[6.15,.19],[6.15,0],[5.91,0],[5.91,.19],[5.36,.19]);
  a.word('DISTRIBUTION',x+sign*w*.10,y-h*.85,h*.255,c,{squash:1.31,slant:1});
 };
 a.both(()=>{
  a.fill(T,[z(.19),.80],[z(.82),.846],[z(1.03),.708],[z(.53),.728],[z(.21),.63]);
  for(const [d,c] of [[1.082,K],[1.18,T],[3.06,T],[3.18,K]])
   a.fill(c,[z(d),.864],[z(d+.129),.864],[z(d+.24),.659],[z(d+.12),.659]);
  a.fill(T,[z(3.56),.91],[z(4.3),.91],[z(4.3),.665],[z(3.86),.684]);
  for(const [d,e]of [[-.12,.519],[3.66,4.4]]){
   a.fill(K,[z(d),.08],[z(e),.08],[z(e),.433],[z(d),.433]);
   a.line(R,.021,[z(d),.396],[z(e),.396]);
  }
  logo(z(2.117),.554,1.205,.167,K);
  for(const [d,m]of [[1.664,'ENKEI'],[1.96,'HKS'],[2.24,'GReddy'],[2.57,'YOKOHAMA']])a.word(m,z(d),.247,.038,K,{slant:1,squash:.94});
  a.word('KW',z(.275),.23,.068,'#cc4690',{slant:1});
  a.word('SUSPENSIONS',z(.279),.174,.022,W);
 });
 a.top(()=>{
  for(const s of [-1,1]){
   a.fill(T,[z(.165),s*.615],[z(.38),s*.562],[z(.84),s*.589],[z(1.04),s*.9],[z(.18),s*.91]);
   for(const [d,c] of [[1.082,K],[1.18,T]])a.fill(c,[z(d),s*.66],[z(d+.125),s*.66],[z(d+.216),s*.9],[z(d+.085),s*.9]);
  }
  a.fill(T,[z(3.665),-.86],[z(4.32),-.86],[z(4.32),.86],[z(3.665),.86]);
  a.word('BRIDE',z(.126),.491,.049,K,{turn:Math.PI/2,slant:1});
 });
 a.tail(()=>{
  a.fill(K,[-.98,.05],[.98,.05],[.98,.408],[-.98,.408]);
  a.line(R,.021,[-.95,.38],[.95,.38]);
  a.fill(K,[-.776,.474],[.776,.474],[.776,.687],[-.776,.687]);
  logo(0,.593,.53,.078,W);
 });
}];
const ferr='elite-jcp47',fRed='#df2228';
ELITE_CARS.push({id:4023,key:ferr,sku:'JCP47',physicalSku:'JCP47',physicalEdition:'elite-2025-JCP47',eliteReleaseYear:2025,series:'Elite 64 限定',name:'法拉利 330 P4 #3 · Elite 64',short:'Ferrari 330 P4 #3',make:'Ferrari · Elite 64',year:1967,code:'P43',collection:'HOT WHEELS ELITE 64 / JCP47',engine:'4.0 L V12 原型耐力赛车（模拟估算）',layout:'中置后驱',drive:'RWD',gearbox:'5 速手动',gears:5,shift:.24,ps:450,kw:331,nm:410,kg:790,zero100:4.1,vmax:320,rpm:{power:[7900,8000],torque:[6000,6500]},dims:{length:4.165,width:1.81,height:1.00,wheelbase:2.40,trackF:1.50,trackR:1.47},tyres:{front:'225/60 R15',rear:'265/55 R15',rimF:15,rimR:15},est:{lat:1.15,brake:1.13,down:.10,redline:8400,front:.43},paint:fRed,trim:'#1d1b1b',wheel:'#ba8b32',estimated:true,open:{name:['打开后发动机罩','关闭后发动机罩'],view:3,angle:1.12,shot:{a:2.36,R:8.7,h:4.1,y:.95,z:.47}},sources:[['Mattel · JCP47 官方 Ferrari 原版 16 图、真实后罩向前翻、V12 及备用轮','https://creations.mattel.com/products/hot-wheels-elite-64-1967-ferrari-330-p4-jcp47']],dimensionNote:'Elite 64 原版 Rosso Corsa 3 号，金色五辐及无红线黑胎、透明灯罩、红底盘、黑红内饰，真实后罩前缘铰链，备用轮和 V12 在下方保持固定。动力/尺寸估算。'});
ELITE_PAINT[ferr]={id:4023,number:'JCP47',finishes:[{name:'Rosso Corsa #3 · JCP47 实体原版',ink:fRed,paint:fRed,coat:[-1,.13,.16,0],art:1},{name:'P4 红净漆（模拟）',ink:fRed,paint:fRed,coat:[-1,.11,.17,0]},{name:'P4 深红（模拟）',ink:'#ab222a',paint:'#ab222a',coat:[-1,.13,.19,0]}]};
ELITE_ART[ferr]=[a=>{
 const z=d=>d-2.105,W='#fffdf7',K='#141319';
 // Angular upper bar and a hooked circular bowl, as on the JCP47 roundels.
 const three=(x,y,r,turn=0)=>{
  a.disc(W,x,y,r);
  const p=(u,v)=>[x+r*(turn?v*turn:u*(a.flipped()?-1:1)),y+r*(turn?u*turn:v)];
  const curve=(...pts)=>pts.flatMap(q=>p(...q));
  a.fill(K,p(-.41,.726),p(.446,.726),p(.446,.57),p(.06,.193),
   curve([.55,.184],[.64,-.48],[.269,-.716]),
   curve([-.07,-.912],[-.49,-.755],[-.508,-.383]),p(-.272,-.374),
   curve([-.202,-.77],[.331,-.624],[.246,-.222]),
   curve([.211,-.04],[.062,.013],[-.17,-.017]),p(-.17,.17),p(.166,.507),p(-.41,.507));
 };
 a.both(()=>{
  three(z(1.914),.397,.292);
  a.disc(W,z(2.658),.51,.09);a.word('P',z(2.658),.505,.132,K,{squash:.83});
 });
 a.top(()=>{
  three(z(.389),0,.273,1);
  three(z(3.784),-.522,.269,-1);
  a.fill('#ffcc18',[z(.233),-.032],[z(.284),-.032],[z(.284),.032],[z(.233),.032]);
  for(const x of [-.472,.472])a.fill('#229cc5',[z(2.523),x-.025],[z(2.623),x],[z(2.523),x+.025]);
 });
}];
const csl='elite-jcp42',cW='#f3f0e9';
ELITE_CARS.push({id:4024,key:csl,studioLength:4.55,sku:'JCP42',physicalSku:'JCP42',physicalEdition:'elite-2025-JCP42',eliteReleaseYear:2025,series:'Elite 64 限定',name:'宝马 3.0 CSL Race #25 · Elite 64',short:'BMW 3.0 CSL Race 1975',make:'BMW · Elite 64',year:1975,code:'CSL',collection:'HOT WHEELS ELITE 64 / JCP42',engine:'3.5 L 直六赛车（模拟估算）',layout:'前置后驱',drive:'RWD',gearbox:'5 速手动',gears:5,shift:.25,ps:440,kw:324,nm:400,kg:1080,zero100:4.8,vmax:275,rpm:{power:[7900,8100],torque:[6000,6500]},dims:{length:4.85,width:2.03,height:1.42,wheelbase:2.625,trackF:1.63,trackR:1.67},tyres:{front:'265/50 R16',rear:'295/45 R16',rimF:16,rimR:16},est:{lat:1.14,brake:1.15,down:.16,redline:8500,front:.52},paint:cW,trim:'#222225',wheel:'#ba8d42',estimated:true,sources:[['Mattel · JCP42 官方 1975 3.0 CSL 25 号白三色实体赛车','https://creations.mattel.com/products/hot-wheels-elite-64-1975-bmw-30-csl-race-jcp42']],dimensionNote:'尺寸为本模型含外露涂装套件、轮毂或保险杠的外轮廓估算，并非原厂裸车规格。E9 Batmobile 宽体竞赛车，按实体轴距归一后的展示长约 4.55 m，四圆灯、M 三色环绕、25 号、金色网格轮、车顶小翼与低位尾翼均固定。原版无证实可开启部件，性能模拟估算。'});
ELITE_PAINT[csl]={id:4024,number:'JCP42',finishes:[{name:'M 赛车三色 #25 · JCP42',ink:cW,paint:cW,coat:[-1,.13,.17,0],art:1},{name:'CSL 白净漆（模拟）',ink:cW,paint:cW,coat:[-1,.11,.16,0]},{name:'CSL 墨灰（模拟）',ink:'#383c41',paint:'#383c41',coat:[-1,.12,.18,0]}]};
ELITE_ART[csl]=[a=>{
 const z=d=>d-2.1675,cs=['#08acdf','#223381','#d51e2d'],K='#14141a';
 // Condensed square-ended numerals on the two doors and the bonnet.
 const number=(d,y,h,hood=false)=>{
  const sign=a.flipped()?-1:1;
  const map=([u,v])=>hood?[z(d+v*h),y+u*h]:[z(d+sign*u*h),y+v*h];
  for(const path of [
   [[-.491,.253],[-.491,.437],[-.436,.49],[-.114,.49],[-.056,.432],[-.056,.099],[-.359,-.249],[-.359,-.36],[-.049,-.36],[-.049,-.49],[-.494,-.49],[-.494,-.206],[-.188,.144],[-.188,.36],[-.36,.36],[-.36,.253]],
   [[.062,.49],[.49,.49],[.49,.36],[.193,.36],[.193,.098],[.436,.098],[.49,.037],[.49,-.433],[.432,-.49],[.111,-.49],[.054,-.433],[.054,-.265],[.185,-.265],[.185,-.36],[.358,-.36],[.358,-.032],[.062,-.032]]
  ])a.fill(K,...path.map(map));
 };
 a.both(()=>{
  for(let i=0;i<3;i++){
   const h=.303-i*.051;
   a.line(cs[i],.053,[z(1.16),h],[z(2.62),h],[z(3.19),h+.016]);
   const k=i*.048;
   a.line(cs[i],.039,[z(.077+k),.513],[z(.159+k),.712],[z(.24+k),.76-i*.027],[z(.98),.828-i*.031],[z(1.46),.852-i*.031],[z(2.59),.852-i*.031],[z(3.80),.829-i*.031],[z(4.185-k),.794-i*.029],[z(4.229-k),.713],[z(4.056-k),.255]);
  }
  a.line(cs[0],.053,[z(1.477),.864],[z(1.98),1.305],[z(2.808),1.308],[z(3.278),.863]);
  number(2.032,.552,.298);
 });
 a.top(()=>{
  for(const sign of [-1,1])for(let i=0;i<3;i++){
   const x=sign*(.607-i*.055),d=.087+i*.076;
   a.line(cs[i],.061,[z(d),0],[z(d),x*.67],[z(d+.076),x*.87],[z(.43),x],[z(1.568),x]);
   a.line(cs[i],.048,[z(1.59),sign*(.655-i*.043)],[z(2.175),sign*(.571-i*.043)],[z(2.933),sign*(.578-i*.043)]);
  }
  number(.838,0,.327,true);
 });
 a.tail(()=>{
  for(const side of [-1,1])for(let i=0;i<3;i++){
   const x=side*(.538-i*.067);
   a.line(cs[i],.068,[x,.133],[x,.592],[x*.91,.68-i*.036],[0,.68-i*.036]);
   // Upper unused part of this atlas panel maps to the front air dam.
   a.line(cs[i],.071,[side*(.851-i*.074),.757],[side*(.756-i*.074),1.031-i*.03],[0,1.031-i*.03]);
  }
 });
}];

const cas='elite-hnj63',sc='elite-hwr95',casInk='#1c1d20',scInk='#f0f0ed';
ELITE_CARS.push({id:4025,key:cas,sku:'HNJ63',physicalSku:'HNJ63',physicalEdition:'elite-2024-HNJ63',eliteReleaseYear:2024,series:'Elite 64 限定',name:'福莱纳 Freightliner Cascadia · Elite 64',short:'Freightliner Cascadia',make:'Freightliner · Elite 64',year:2018,code:'FLC',collection:'HOT WHEELS ELITE 64 / HNJ63',engine:'DD15 14.8 L 涡轮柴油直六（游戏估算）',layout:'前置 6×4，三轴',drive:'RWD',gearbox:'12 速自动',gears:12,shift:.35,ps:512,kw:376,nm:2500,kg:8500,zero100:25,vmax:140,rpm:{power:[1750,1900],torque:[1000,1250]},dims:{length:7.16,width:2.48,height:3.74,wheelbase:4.70,trackF:1.91,trackR:1.89},tyres:{front:'295/75 R22',rear:'295/75 R22',rimF:22,rimR:22},est:{lat:.45,brake:.55,down:0,redline:2200,front:.42,boost:1200,lag:.58,spool:.20,cda:2.38},physicalVectorLivery:true,paint:casInk,trim:'#161719',wheel:'#494745',estimated:true,tall:true,sources:[['Mattel · HNJ63 黑色 Freightliner Cascadia 三轴牵引车及银黑双层两轴运输架实物','https://creations.mattel.com/products/hot-wheels-elite-64-freightliner-cascadia-hnj63']],dimensionNote:'根据实体黑色金属光卧铺牵引车、独立三轴、黑色 Hot Wheels 暗纹、银色两轴拖架与可放装车板重建；尺寸和动力为模型估算，仅牵引车参赛。拖架是同一实物 SKU 的展台配件。'});
ELITE_PAINT[cas]={id:4025,number:'HNJ63',finishes:[{name:'HNJ63 黑金属光 · 原版牵引车',ink:casInk,paint:casInk,coat:[-1,.12,.29,.22],art:0},{name:'HNJ63 连接实体双层拖架 · 展台',shortName:'接拖架',ink:casInk,paint:casInk,coat:[-1,.12,.29,.22],art:0,configuration:'carrier'},{name:'HNJ63 拖架下放装车板 · 展台',shortName:'下放坡道',ink:casInk,paint:casInk,coat:[-1,.12,.29,.22],art:0,configuration:'carrier-ramp'}]};
ELITE_CARS.push({id:4026,key:sc,sku:'HWR95',physicalSku:'HWR95',physicalEdition:'elite-2025-HWR95',eliteReleaseYear:2025,series:'Elite 64 限定',name:'斯堪尼亚 Scania 770 S · Elite 64',short:'Scania 770 S',make:'Scania · Elite 64',year:2021,code:'S77',collection:'HOT WHEELS ELITE 64 / HWR95',engine:'16.4 L V8 涡轮柴油（游戏估算）',layout:'前置 6×4，三轴',drive:'RWD',gearbox:'12 速自动',gears:12,shift:.33,ps:770,kw:566,nm:3700,kg:9200,zero100:21,vmax:155,rpm:{power:[1750,1900],torque:[1000,1350]},dims:{length:6.61,width:2.48,height:3.84,wheelbase:3.89,trackF:1.93,trackR:1.90},tyres:{front:'295/75 R22',rear:'295/75 R22',rimF:22,rimR:22},est:{lat:.48,brake:.58,down:0,redline:2200,front:.44,boost:1200,lag:.55,spool:.20,cda:2.44},physicalVectorLivery:true,paint:scInk,trim:'#222326',wheel:'#4a4d50',estimated:true,tall:true,open:{name:['前翻驾驶室','关闭驾驶室'],view:3,angle:1.05,shot:{a:2.15,R:8.7,h:4.75,y:1.45,z:-.20}},sources:[['Mattel · HWR95 白底红黑 770 S 短鼻牵引车，真实前翻驾驶室及红色两轴载车架','https://creations.mattel.com/products/hot-wheels-elite64-scania-770-s-tractor-trailer-hwr95']],dimensionNote:'独立白色平头 770 S 三轴牵引车，真实实物红黑侧带与 770 字样、可前翻驾驶室及 V8 发动机、红色双层两轴架、银色坡道；尺寸和动力为模型估算，牵引车驾驶、拖架仅展台。'});
ELITE_PAINT[sc]={id:4026,number:'HWR95',finishes:[{name:'HWR95 白红 770 · 原版牵引车',ink:scInk,paint:scInk,coat:[-1,.13,.18,0],art:0},{name:'HWR95 连接实体红色拖架 · 展台',shortName:'接拖架',ink:scInk,paint:scInk,coat:[-1,.13,.18,0],art:0,configuration:'carrier'},{name:'HWR95 红色拖架下放装车板 · 展台',shortName:'下放坡道',ink:scInk,paint:scInk,coat:[-1,.13,.18,0],art:0,configuration:'carrier-ramp'}]};

// Printed side liveries, scaled by each physical truck cabin rather than raised geometry.
ELITE_ART[cas]=[a=>{const z=d=>d-3.49,K='#37393a';a.both(()=>{a.word('HOT WHEELS',z(3.40),1.61,.29,K,{slant:.18,squash:.74});a.line('#27292b',.013,[z(2.0),.96],[z(4.38),.96]);});}];
ELITE_ART[sc]=[a=>{const z=d=>d-3.115,R='#c82128',K='#181b20';a.both(()=>{a.fill(R,[z(.31),2.08],[z(.69),1.86],[z(1.37),1.58],[z(2.65),1.58],[z(2.97),1.78],[z(2.97),1.89],[z(2.65),1.70],[z(1.37),1.70],[z(.69),1.97],[z(.31),2.18]);a.fill(K,[z(.35),2.21],[z(.69),2.00],[z(1.37),1.73],[z(2.65),1.73],[z(2.96),1.93],[z(2.96),1.98],[z(2.65),1.78],[z(1.37),1.78],[z(.69),2.05],[z(.35),2.26]);a.word('770',z(1.88),1.29,.34,K,{slant:.24,squash:.91});});}];

const rad='elite-jcp44',rx7='elite-jcp43',radBlack='#1c1f1f',rxWhite='#f4f3ee';
ELITE_CARS.push({id:4027,key:rad,studioLength:4.42,studioHeight:1.13,sku:'JCP44',physicalSku:'JCP44',physicalEdition:'elite-2025-JCP44',eliteReleaseYear:2025,series:'Elite 64 限定',name:'Radford Type 62-2 Pikes Peak · Elite 64',short:'Radford Type 62-2',make:'Radford · Elite 64',year:2023,code:'R62',collection:'HOT WHEELS ELITE 64 / JCP44',engine:'3.5 L V6 增压 Pikes Peak（模拟估算）',layout:'中置后驱',drive:'RWD',gearbox:'6 速序列',gears:6,shift:.14,ps:710,kw:522,nm:660,kg:900,zero100:2.9,vmax:290,rpm:{power:[7950,8050],torque:[5600,6200]},dims:{length:4.88,width:2.29,height:1.25,wheelbase:2.38,trackF:1.70,trackR:1.72},tyres:{front:'265/35 R19',rear:'305/30 R20',rimF:19,rimR:20},est:{lat:1.48,brake:1.40,down:.91,redline:8500,front:.45,cda:1.22},paint:radBlack,trim:'#202122',wheel:'#a48e57',estimated:true,sources:[['Mattel · JCP44 原版黑金 Pikes Peak 竞赛车及大尾翼、实物多角度','https://creations.mattel.com/products/hot-wheels-elite64-radford-type-62-2-pikes-peak-jcp44']],dimensionNote:'Pikes Peak 2023 实体黑金涂装、固定高翼及顶进气口、金色轮唇，真实车体比例重建，动力与模型外轮廓估算；无虚构开合。'});
ELITE_PAINT[rad]={id:4027,number:'JCP44',finishes:[{name:'Pikes Peak 黑金 · JCP44 实体原版',ink:radBlack,paint:radBlack,coat:[-1,.12,.22,.14],art:1},{name:'Radford 黑净漆（模拟）',ink:radBlack,paint:radBlack,coat:[-1,.12,.22,.14]},{name:'Radford 石墨金（模拟）',ink:'#3e403d',paint:'#3e403d',coat:[-1,.12,.22,.14]}]};
ELITE_ART[rad]=[a=>{
 const z=d=>d-2.16,G='#d2b374',W='#f1ede6';
 a.both(()=>{
  for(const y of [.327,.508])a.line(G,.012,[z(1.51),y],[z(2.49),y]);
  a.word('Pikes Peak Special',z(1.99),.421,.106,G,{squash:.79});
  a.word('62',z(1.58),.57,.09,G);
  a.word('RADFORD',z(1.985),.572,.047,W);
  a.word('stratasys',z(2.055),.247,.068,G);
  a.line(G,.012,[z(1.34),.641],[z(2.51),.67],[z(2.88),.72]);
 });
 a.top(()=>{
  for(const q of [-1,1]){
   a.line(G,.014,[z(.168),0],[z(.172),q*.56],[z(.22),q*.776],[z(.57),q*.808],[z(.85),q*.639],[z(1.12),q*.63],[z(1.34),q*.81]);
   a.line(G,.012,[z(2.92),q*.84],[z(3.25),q*.625],[z(3.56),q*.645],[z(3.91),q*.76],[z(4.063),q*.57],[z(4.073),0]);
  }
  a.word('RADFORD',z(3.98),0,.075,G,{turn:-Math.PI/2});
  a.word('62',z(.414),0,.071,G,{turn:Math.PI/2});
 });
}];
ELITE_CARS.push({id:4028,key:rx7,studioLength:4.59,studioHeight:1.16,sku:'JCP43',physicalSku:'JCP43',physicalEdition:'elite-2026-JCP43',eliteReleaseYear:2026,series:'Elite 64 限定',name:'马自达 RX-7 Liberty Walk · Elite 64',short:'Mazda RX-7 LBWK',make:'Mazda · Elite 64',year:1993,code:'RX7',collection:'HOT WHEELS ELITE 64 / JCP43',engine:'13B 1.3 L 双涡轮转子（改装游戏估算）',layout:'前置后驱',drive:'RWD',gearbox:'5 速手动',gears:5,shift:.23,ps:380,kw:279,nm:400,kg:1240,zero100:4.8,vmax:260,rpm:{power:[7350,7500],torque:[4700,5300]},dims:{length:4.62,width:2.12,height:1.31,wheelbase:2.425,trackF:1.71,trackR:1.73},tyres:{front:'255/35 R19',rear:'285/30 R20',rimF:19,rimR:20},est:{lat:1.14,brake:1.10,down:.15,redline:8000,front:.50,boost:3500,lag:.36,spool:.23,cda:.78},paint:rxWhite,trim:'#323437',wheel:'#2c2e31',estimated:true,sources:[['Mattel · JCP43 白色 ADVAN 风格实物、负外倾、黄防滚架及亮红座椅','https://creations.mattel.com/products/hot-wheels-elite-64-mazda-rx-7-liberty-walk-jcp43']],dimensionNote:'实体白红 ADVAN 风格竞赛印花、超宽 LBWK 轮眉和车身套件、真实负外倾、黄色防滚架与鲜红座椅，模型外轮廓及动力估算，无虚构开合。'});
ELITE_PAINT[rx7]={id:4028,number:'JCP43',finishes:[{name:'LBWK 白红 ADVAN · JCP43 实体原版',ink:rxWhite,paint:rxWhite,coat:[-1,.13,.16,0],art:1},{name:'RX-7 白净漆（模拟）',ink:rxWhite,paint:rxWhite,coat:[-1,.12,.16,0]},{name:'RX-7 石墨（模拟）',ink:'#37393d',paint:'#37393d',coat:[-1,.14,.22,0]}]};
ELITE_ART[rx7]=[a=>{
 const z=d=>d-2.1825,R='#e0281c',O='#fc4716',K='#121219',W='#f4f3ee';
 a.both(()=>{
  a.line(R,.024,[z(1.16),.705],[z(1.84),.725],[z(2.74),.747],[z(3.45),.791]);
  a.word('41',z(2.535),.569,.222,K,{turn:.42,squash:.88});
  a.word('libertywalk',z(1.984),.621,.068,K,{squash:.87});
  a.word('Slammed',z(1.987),.322,.101,K,{slant:.2,squash:.85});
  a.word('LB ★ PERFORMANCE',z(2.123),.183,.069,K,{squash:.81});
  a.word('LB',z(1.449),.32,.151,K,{squash:.77});
  a.fill(R,[z(1.284),.551],[z(1.592),.551],[z(1.592),.66],[z(1.284),.66]);
  a.word('MOTUL',z(1.438),.605,.062,W,{squash:.87});
  a.fill(O,[z(1.31),.499],[z(1.433),.517],[z(1.576),.478],[z(1.418),.459]);
  a.word('ADVAN',z(4.079),.353,.064,K);
  a.word('brembo',z(4.047),.198,.05,K);
 });
 a.top(()=>{
  for(const q of [-1,1]){
   const edge=[[z(.144),0],[z(.142),q*.59],[z(.199),q*.759],[z(.348),q*.855],[z(.683),q*.865],[z(1.252),q*.78],[z(1.61),q*.732],[z(2.61),q*.739],[z(3.51),q*.692]];
   a.line(O,.094,...edge);
   a.line(R,.061,...edge.map(([d,x])=>[d+.012,x*.991]));
   a.line(K,.029,...edge.map(([d,x])=>[d+.04,x*.964]));
   a.word('FD3S-RX7',z(3.354),q*.883,.071,K,{turn:q>0?Math.PI:0});
  }
  a.word('41',z(.844),0,.394,K,{turn:Math.PI/2+.34,squash:1.04});
 });
 a.tail(()=>a.word('ADVAN',0,.426,.077,K));
}];

const hiLux='elite-hwr90',hiWhite='#f4f0e8';
ELITE_CARS.push({id:4029,key:hiLux,sku:'HWR90',physicalSku:'HWR90',physicalEdition:'elite-2024-HWR90',eliteReleaseYear:2024,series:'Elite 64 限定',name:'丰田 1989 HiLux Stadium Truck #89 · Elite 64',short:'1989 Toyota HiLux Stadium',make:'Toyota · Elite 64',year:1989,code:'H89',collection:'HOT WHEELS ELITE 64 / HWR90',engine:'竞技改装皮卡（游戏估算）',layout:'前置后驱',drive:'RWD',gearbox:'5 速手动',gears:5,shift:.27,ps:305,kw:224,nm:420,kg:1420,zero100:6.1,vmax:205,rpm:{power:[5800,6000],torque:[3400,3900]},dims:{length:5.10,width:2.07,height:1.53,wheelbase:2.72,trackF:1.67,trackR:1.70},tyres:{front:'265/60 R16',rear:'285/55 R16',rimF:16,rimR:16},est:{lat:.85,brake:.85,down:.02,redline:6400,front:.51,cda:1.21},paint:hiWhite,trim:'#252528',wheel:'#525555',estimated:true,sources:[['Mattel · HWR90 1989 HiLux #89 白黄红实体赛车，红座椅、真实前轮负外倾','https://creations.mattel.com/products/hot-wheels-e64-79-toyota-hilux-hwr90']],dimensionNote:'真实白黄红 89 号越野竞技实体、黑色货斗盖、红色侧窗安全网及红座椅、仅前轮展示负外倾；性能与模型外轮廓估算，无虚构可开件。'});
ELITE_PAINT[hiLux]={id:4029,number:'HWR90',finishes:[{name:'Stadium #89 白黄红 · HWR90 实体原版',ink:hiWhite,paint:hiWhite,coat:[-1,.12,.16,0],art:1},{name:'HiLux 白净漆（模拟）',ink:hiWhite,paint:hiWhite,coat:[-1,.12,.18,0]},{name:'HiLux 石墨（模拟）',ink:'#393a38',paint:'#393a38',coat:[-1,.13,.20,0]}]};
ELITE_ART[hiLux]=[a=>{
 const z=d=>d-2.195,R='#e32122',Y='#ffce14',A='#ffac13',K='#161619',W='#fffdf5';
 // Shape the flame outline in local coordinates so the two imprints
 // exchange foreground and background across the rear wheel arch.
 const flame=(d,y,w,h,col,ink)=>{
  const pt=(u,v)=>[z(d+w*u),y+h*v];
  a.fill(col,...[[-.51,.46],[-.34,.15],[-.39,.38],[-.17,.18],[-.22,.36],[.02,.30],[.31,.46],[.53,.44],[.475,.29],[.42,.25],[.44,.14],[.35,.16],[.41,.03],[.29,.07],[.36,-.08],[.27,-.095],[.29,-.22],[.15,-.17],[-.07,-.31],[-.27,-.46],[-.417,-.37],[-.494,-.12],[-.39,-.20]].map(([u,v])=>pt(u,v)));
  a.word('HOT WHEELS',z(d),y,h*.393,ink,{squash:w/(h*4.4),slant:.18,turn:-.107});
 };
 a.both(()=>{
  a.fill(R,[z(1.215),.23],[z(4.76),.23],[z(4.76),.884],[z(3.31),.884],[z(2.865),.365],[z(1.215),.365]);
  for(const [d,w,c] of [[2.15,.225,Y],[2.411,.222,Y],[2.669,.19,A]])
   a.fill(c,[z(d),.37],[z(d+w),.37],[z(d+w+.342),.922],[z(d+.342),.922]);
  flame(1.844,.728,.776,.323,K,W);
  a.word('BORLA',z(1.695),.543,.069,K,{slant:.18});
  a.fill('#2081b8',[z(1.514),.394],[z(1.864),.394],[z(1.864),.487],[z(1.514),.487]);
  a.word('BILSTEIN',z(1.69),.442,.048,W);
  a.word('sparco',z(2.107),.448,.083,K,{slant:.15});
  a.word('RIGID',z(2.656),.464,.102,K,{slant:.13});
  a.word('BFGoodrich',z(.799),.842,.072,K,{slant:.13,squash:1.13});
  flame(4.052,.766,1.295,.347,W,R);
 });
 a.top(()=>{
  for(const [d,b,col]of [[.368,.592,Y],[.633,.849,A],[.889,1.328,R],[1.981,2.57,R]])
   a.fill(col,[z(d),-.604],[z(b),-.604],[z(b),.604],[z(d),.604]);
  a.word('RIGID',z(.206),0,.133,K,{turn:Math.PI/2,slant:.12});
  for(const q of [-1,1])a.word('BFGoodrich',z(.81),q*.773,.068,K,{turn:q>0?Math.PI:0,slant:.13});
  a.word('HOT WHEELS',z(2.265),0,.118,W,{turn:Math.PI/2,slant:.18,squash:.945});
 });
}];

const gSix='elite-jcp45',gBlack='#191a1c';
ELITE_CARS.push({id:4030,key:gSix,sku:'JCP45',physicalSku:'JCP45',physicalEdition:'elite-2026-JCP45',eliteReleaseYear:2026,series:'Elite 64 限定',name:'奔驰 G 63 AMG 6×6 · Elite 64',short:'Mercedes G 63 AMG 6×6',make:'Mercedes-Benz · Elite 64',year:2013,code:'G6X',collection:'HOT WHEELS ELITE 64 / JCP45',engine:'5.5 L V8 双涡轮（模拟估算）',layout:'前置 6×6 三轴',drive:'AWD',gearbox:'7 速自动',gears:7,shift:.25,ps:544,kw:400,nm:760,kg:3775,zero100:7.9,vmax:160,rpm:{power:[5300,5500],torque:[2200,4200]},dims:{length:5.98,width:2.18,height:2.20,wheelbase:3.66,trackF:1.79,trackR:1.80},tyres:{front:'315/70 R18',rear:'315/70 R18',rimF:18,rimR:18},est:{lat:.62,brake:.74,down:0,redline:6100,front:.50,boost:2300,lag:.35,spool:.22,cda:2.03},paint:gBlack,trim:'#242427',wheel:'#24272a',estimated:true,tall:true,physicalPlainPaint:true,sources:[['Mattel · JCP45 官方哑光黑 G 63 6×6 三轴，红轮唇及黑红座椅','https://creations.mattel.com/products/hot-wheels-elite-64-mercedes-benz-g-63-amg-6x6-jcp45']],dimensionNote:'官方实体 6×6 三轴，六个独立 Real Rider 车轮、红色轮唇、黑红座椅、真实木纹货斗和黑色防滚架。外轮廓及游戏参数估算，无虚构可动件。'});
ELITE_PAINT[gSix]={id:4030,number:'JCP45',finishes:[{name:'G 63 6×6 哑黑 · JCP45 实体原版',ink:gBlack,paint:gBlack,coat:[-1,.08,.59,.25]},{name:'G 63 6×6 墨灰（模拟）',ink:'#393b3d',paint:'#393b3d',coat:[-1,.09,.51,.24]},{name:'G 63 6×6 沙灰（模拟）',ink:'#77705e',paint:'#77705e',coat:[-1,.09,.43,.18]}]};

const disc94='elite-hnj65',discY='#ffc31b';
ELITE_CARS.push({id:4031,key:disc94,sku:'HNJ65',physicalSku:'HNJ65',physicalEdition:'elite-2024-HNJ65',eliteReleaseYear:2024,series:'Elite 64 限定',name:'1994 路虎 Discovery Mod Shop · Elite 64',short:'1994 Land Rover Discovery',make:'Land Rover · Elite 64',year:1994,code:'D94',collection:'HOT WHEELS ELITE 64 / HNJ65',engine:'3.9 L V8（游戏估算）',layout:'前置四驱',drive:'AWD',gearbox:'4 速自动',gears:4,shift:.32,ps:182,kw:134,nm:312,kg:2050,zero100:12.6,vmax:166,rpm:{power:[4600,4800],torque:[2600,3400]},dims:{length:4.94,width:1.85,height:2.49,wheelbase:2.54,trackF:1.54,trackR:1.55},tyres:{front:'245/70 R16',rear:'245/70 R16',rimF:16,rimR:16},est:{lat:.69,brake:.74,down:0,redline:5200,front:.52,cda:1.25},paint:discY,trim:'#232426',wheel:'#f4b512',estimated:true,tall:true,physicalPlainPaint:true,sources:[['Mattel · HNJ65 官方黄色 Discovery Mod Shop，浅棕座舱与两组 Real Rider 轮','https://creations.mattel.com/products/hot-wheels-elite64-94-land-rover-discovery-hnj65']],dimensionNote:'实体黄色 Discovery 一代、黑色引擎盖饰板、浅棕座舱；同一实体 SKU 可换装车顶架、探险箱、牵引板、后备胎、梯、轮组，默认探险组合，另有比赛组合及基础装法。外轮廓与动力参数游戏估算。'});
ELITE_PAINT[disc94]={id:4031,number:'HNJ65',finishes:[{name:'HNJ65 黄色探险组 · 实体原版',ink:discY,paint:discY,coat:[-1,.13,.18,0],configuration:'overland'},{name:'HNJ65 基础原厂 · 黄色轮组',shortName:'基础黄轮',ink:discY,paint:discY,coat:[-1,.13,.18,0],configuration:'base'},{name:'HNJ65 比赛精简组',shortName:'比赛组',ink:discY,paint:discY,coat:[-1,.13,.18,0],configuration:'competition'},{name:'HNJ65 基础 · 银色替换轮组',shortName:'换银轮',ink:discY,paint:discY,coat:[-1,.13,.18,0],configuration:'base-steel'}]};

const taco='elite-hnj64',tacoWhite='#f3f3eb';
ELITE_CARS.push({id:4032,key:taco,sku:'HNJ64',physicalSku:'HNJ64',physicalEdition:'elite-2024-HNJ64',eliteReleaseYear:2024,series:'Elite 64 限定',name:'2017 丰田 Tacoma Mod Shop #58 · Elite 64',short:'2017 Toyota Tacoma Mod Shop',make:'Toyota · Elite 64',year:2017,code:'T58',collection:'HOT WHEELS ELITE 64 / HNJ64',engine:'3.5 L V6（游戏估算）',layout:'前置四驱',drive:'AWD',gearbox:'6 速自动',gears:6,shift:.29,ps:282,kw:207,nm:360,kg:2300,zero100:8.7,vmax:185,rpm:{power:[5900,6100],torque:[4400,4800]},dims:{length:5.76,width:2.04,height:2.36,wheelbase:3.23,trackF:1.67,trackR:1.69},tyres:{front:'285/70 R17',rear:'285/70 R17',rimF:17,rimR:17},est:{lat:.73,brake:.81,down:0,redline:6500,front:.54,cda:1.44},paint:tacoWhite,trim:'#222427',wheel:'#222427',estimated:true,tall:true,sources:[['Mattel · HNJ64 2017 Tacoma 58 号实体白色探险车与真实可换件','https://creations.mattel.com/products/elite-64-mod-shop-17-toyota-tacoma-hnj64']],dimensionNote:'官方 HNJ64 实体 Kevin Geraldez 个人车 58 号白黑红，黑色 10 辐 Real Riders。默认探险架、灰色侧盒、备胎和红油桶、涉水管，替换基础样式、货斗盖和帐篷皆为同一物理 SKU。外轮廓和性能为游戏估算。'});
ELITE_PAINT[taco]={id:4032,number:'HNJ64',finishes:[{name:'HNJ64 58 白红探险 · 实体原版',ink:tacoWhite,paint:tacoWhite,coat:[-1,.13,.18,0],art:1,configuration:'overland'},{name:'HNJ64 基础货斗',shortName:'基础货斗',ink:tacoWhite,paint:tacoWhite,coat:[-1,.13,.18,0],art:1,configuration:'base'},{name:'HNJ64 替换货斗盖',shortName:'货斗盖',ink:tacoWhite,paint:tacoWhite,coat:[-1,.13,.18,0],art:1,configuration:'cap'},{name:'HNJ64 露营帐篷组合',shortName:'露营帐篷',ink:tacoWhite,paint:tacoWhite,coat:[-1,.13,.18,0],art:1,configuration:'tent'}]};
ELITE_ART[taco]=[a=>{
 const z=d=>d-2.555,K='#15151b',R='#dc161e',W='#fffefb';
 a.both(()=>{
  const panel=(color,...pts)=>a.fill(color,...pts.map(([d,y])=>[z(d),y]));
  panel(K,[2.36,.51],[3.26,.867],[3.13,.869],[3.789,1.285],[4.601,1.343],[5.33,1.33],[5.33,.475],[2.36,.475]);
  panel(W,[2.37,.516],[3.518,.937],[3.372,.935],[4.205,1.314],[4.833,1.314],[4.26,1.12],[4.658,1.155],[3.59,.895]);
  panel(R,[2.4,.523],[3.772,1.017],[3.607,.991],[4.338,1.305],[4.713,1.305],[4.032,1.079],[4.468,1.131],[3.568,.932]);
  panel(W,[2.506,.558],[3.401,.90],[3.365,.911],[3.748,1.037],[3.463,.893]);
  a.line(K,.012,[z(3.53),.552],[z(3.53),1.313]);
  a.word('58',z(2.043),.945,.348,K,{slant:.17,squash:.984});
  panel(W,[1.697,.896],[1.96,.896],[1.96,.978],[1.697,.978]);
  a.word('TEAM',z(1.832),.936,.054,K,{slant:.17,squash:.92});
  a.word('HOT WHEELS',z(2.041),.723,.061,R,{slant:.18,squash:.846,turn:-.117});
  a.line(R,.011,[z(1.834),.673],[z(2.028),.666],[z(2.273),.743]);
 });
 a.tail(()=>a.word('TACOMA',0,.843,.081,K,{squash:1.39}));
}];

const fj45='elite-hwr97',fjBlue='#64b6de';
ELITE_CARS.push({id:4033,key:fj45,sku:'HWR97',physicalSku:'HWR97',physicalEdition:'elite-2025-HWR97',eliteReleaseYear:2025,series:'Elite 64 限定',name:'1982 丰田 Land Cruiser FJ45 Troopy Mod Shop · Elite 64',short:'1982 Toyota FJ45 Troopy',make:'Toyota · Elite 64',year:1982,code:'F45',collection:'HOT WHEELS ELITE 64 / HWR97',engine:'4.2 L 直六（游戏估算）',layout:'前置四驱',drive:'AWD',gearbox:'4 速手动',gears:4,shift:.36,ps:137,kw:101,nm:285,kg:2110,zero100:15.0,vmax:142,rpm:{power:[3500,3650],torque:[1900,2500]},dims:{length:5.12,width:1.84,height:2.50,wheelbase:2.95,trackF:1.48,trackR:1.49},tyres:{front:'265/70 R17',rear:'265/70 R17',rimF:17,rimR:17},est:{lat:.61,brake:.69,down:0,redline:4000,front:.52,cda:1.45},paint:fjBlue,trim:'#24272a',wheel:'#b0b2b1',estimated:true,tall:true,physicalPlainPaint:true,sources:[['Mattel · HWR97 官方蓝色长轴 FJ45 Troopy，真实车顶探险装备、展开帐篷及替换钢圈','https://creations.mattel.com/products/hot-wheels-elite-64-mod-shop-1982-custom-toyota-land-cruiser-hwr97']],dimensionNote:'实体轻蓝白顶长轴 Troopy，五辐轮和替换钢轮、基础/越野/探险及实际展开橙边车顶帐篷组合，备胎与梯为真实可换件；模型外轮廓按默认组合、动力为游戏估算。'});
ELITE_PAINT[fj45]={id:4033,number:'HWR97',finishes:[{name:'HWR97 蓝白探险组 · 实体原版',ink:fjBlue,paint:fjBlue,coat:[-1,.13,.17,0],configuration:'overland'},{name:'HWR97 基础白顶钢轮',shortName:'基础钢轮',ink:fjBlue,paint:fjBlue,coat:[-1,.13,.17,0],configuration:'base-steel'},{name:'HWR97 越野换件',shortName:'越野组',ink:fjBlue,paint:fjBlue,coat:[-1,.13,.17,0],configuration:'offroad'},{name:'HWR97 真实展开车顶帐篷',shortName:'展开帐篷',ink:fjBlue,paint:fjBlue,coat:[-1,.13,.17,0],configuration:'tent'}]};

const glad='elite-hwr96',gladGray='#666569';
ELITE_CARS.push({id:4034,key:glad,studioHeight:2.252,sku:'HWR96',physicalSku:'HWR96',physicalEdition:'elite-2026-HWR96',eliteReleaseYear:2026,series:'Elite 64 限定',name:'2024 Jeep Gladiator Mod Shop · Elite 64',short:'2024 Jeep Gladiator Mod Shop',make:'Jeep · Elite 64',year:2024,code:'J24',collection:'HOT WHEELS ELITE 64 / HWR96',engine:'3.6 L V6（游戏估算）',layout:'前置四驱',drive:'AWD',gearbox:'8 速自动',gears:8,shift:.25,ps:289,kw:213,nm:353,kg:2350,zero100:8.8,vmax:180,rpm:{power:[6300,6450],torque:[4200,4800]},dims:{length:5.96,width:2.10,height:2.40,wheelbase:3.48,trackF:1.71,trackR:1.72},tyres:{front:'285/70 R17',rear:'285/70 R17',rimF:17,rimR:17},est:{lat:.71,brake:.80,down:0,redline:6800,front:.53,cda:1.58},paint:gladGray,trim:'#242729',wheel:'#b89437',estimated:true,tall:true,physicalPlainPaint:true,sources:[['Mattel · HWR96 官方灰色 Gladiator Mod Shop 真正双轮组、露营箱和配件','https://creations.mattel.com/products/hot-wheels-elite64-mod-shop-24-jeep-gladiator-hwr96']],dimensionNote:'实体灰色 Gladiator、金色五辐轮，黑色探险货斗盖；红白侧置油桶、绿色脱困板、蓝色供水装置、独立备胎、工具及帐篷为同一实体 SKU 的可换组合，保留基础银轮/越野/露营组选项。外轮廓及动力为模型估算。'});
ELITE_PAINT[glad]={id:4034,number:'HWR96',finishes:[{name:'HWR96 灰金探险组 · 实体原版',ink:gladGray,paint:gladGray,stripe:'#202225',coat:[-1,.13,.24,.08],configuration:'overland'},{name:'HWR96 基础货斗 · 银轮',shortName:'基础银轮',ink:gladGray,paint:gladGray,coat:[-1,.13,.24,.08],configuration:'base-steel'},{name:'HWR96 越野开放货斗',shortName:'越野组',ink:gladGray,paint:gladGray,coat:[-1,.13,.24,.08],configuration:'offroad'},{name:'HWR96 露营帐篷及遮阳篷',shortName:'露营组',ink:gladGray,paint:gladGray,stripe:'#202225',coat:[-1,.13,.24,.08],configuration:'tent'}]};
