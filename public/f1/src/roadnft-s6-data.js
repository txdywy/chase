// NFT Garage Series 6, actual 2024 redemption castings; performance is
// approximate game simulation of the full-size corresponding car, not toy specs.
const refs=[
'https://www.hwcgarage.com/en/vehicle/1988-jeep-wagoneer-2024-violet-hww85',
'https://warmwheels.com/hw/69-chevelle-ss-396/spectraflame-brown-2024-hot',
'https://warmwheels.com/hw/18-dodge-challenger-srt-demon/spectraflame-dark-blue-2024-hot',
'https://www.hwcgarage.com/en/vehicle/aston-martin-valhalla-concept-2024-vert-hww84',
'https://www.hwcgarage.com/en/vehicle/78-porsche-935-78-2024-rouge-hww86',
'https://www.hwcgarage.com/en/vehicle/porsche-917kh-2024-non-peint-zamac-hxn06'];
const ref2='https://catalog.hwcollectorsnews.com/SeriesDefinitions/Details/1751?aslist=true';
function car(i,sku,make,name,short,year,engine,layout,drive,gears,ps,nm,kg,zero100,vmax,torque,power,redline,D,T,paint,trim,wheel,extra={}){
 return {key:'nft-'+sku.toLowerCase(),id:926+i,code:'N'+(26+i),name,short,make:make+' · Hot Wheels NFT',year,series:'NFT 限定',collection:'NFT GARAGE S6 / '+sku+' (2024)',engine,layout,gearbox:gears+' 速传动',drive,gears,shift:.23,ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,rpm:{torque:[torque,torque],power:[power,power]},ratios:null,estimated:true,
 dims:Object.fromEntries(['length','width','height','wheelbase','trackF','trackR'].map((k,j)=>[k,D[j]])),tyres:{front:T[0],rear:T[1],rimF:T[2],rimR:T[3]},
 est:{lat:.94,brake:.96,down:0,redline,front:.51,...extra},paint,trim,wheel,sources:[['实物照片及款号 · '+sku,refs[i]],['NFT Series 6 · 收藏目录',ref2]]}
}
export const CARS=[
 car(0,'HWW85','Jeep','吉普 Wagoneer 1988 · NFT','88 Wagoneer',1988,'5.9 L V8 改装','前置四驱','AWD',4,228,420,2100,10.4,160,2500,4400,5300,[5.13,1.96,2.30,2.87,1.70,1.70],['305/45 R22','305/45 R22',22,22],'#79298c','#351f1b','#15151a',{lat:.69,brake:.79,front:.57,cda:1.4}),
 car(1,'HWW87','Chevrolet','雪佛兰 Chevelle SS 396 · NFT','69 Chevelle SS',1969,'6.5 L V8 396','前置后驱','RWD',4,380,565,1620,6.5,225,3400,5600,6300,[5.03,1.94,1.315,2.845,1.57,1.57],['235/60 R15','265/60 R15',15,15],'#bf5120','#15171a','#131518',{lat:.82,brake:.88,front:.56}),
 car(2,'HWW83','Dodge','道奇 Challenger SRT Demon 2018 · NFT','18 Demon',2018,'6.2 L 机械增压 V8','前置后驱','RWD',8,852,1044,1940,3.2,270,4500,6300,6700,[4.85,1.99,1.38,2.95,1.68,1.71],['315/40 R18','315/40 R18',18,18],'#294fac','#17191b','#0c0d12',{lat:.93,brake:1.02,front:.55,cda:.98}),
 car(3,'HWW84','Aston Martin','阿斯顿·马丁 Valhalla Concept · NFT','Valhalla Concept',2019,'3.0 L 双涡轮 V6 概念车混动','中置四驱','AWD',8,950,1000,1550,2.8,350,5000,7500,7750,[4.74,2.01,1.275,2.91,1.68,1.68],['265/35 R20','335/30 R21',20,21],'#138976','#121618','#9d9d97',{lat:1.26,brake:1.27,down:160,downAt:250,front:.45}),
 car(4,'HWW86','Porsche','保时捷 935/78 Moby Dick · NFT','935/78',1978,'3.2 L 双涡轮水平对置六缸','后置后驱','RWD',4,845,730,1030,3.5,360,6300,8200,8800,[4.89,2.02,1.20,2.271,1.69,1.71],['275/45 R16','355/40 R19',16,19],'#bc2233','#17171b','#b69753',{lat:1.25,brake:1.25,down:160,downAt:250,front:.42}),
 car(5,'HXN06','Porsche','保时捷 917KH ZAMAC · NFT','917KH',1970,'4.9 L 水平对置十二缸','中置后驱','RWD',5,600,580,800,3.2,340,6200,8300,8600,[4.29,1.98,.94,2.30,1.488,1.457],['255/50 R15','345/45 R15',15,15],'#afb3b5','#17191b','#121315',{lat:1.22,brake:1.24,down:55,downAt:250,front:.44})
];
const labels=['NFT 88 紫电越野','NFT 铜色黑纹 Chevelle','NFT 13 蓝焰 Demon','NFT 55 翠绿 Valhalla','NFT 78 赤红耐力','NFT 1 裸锌银 917KH'];
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'NFT'+c.id,finishes:[
 {name:labels[i],ink:c.paint,paint:c.paint,coat:i===0?[.177,.093,.17,.136]:i===5?[.132,.248,.305,.058]:[0,.14,.11,0],art:1},
 {name:labels[i]+' · 素面模拟',ink:c.paint,paint:c.paint,coat:[0,.13,.12,0]},
 {name:labels[i]+' · 钛灰模拟',ink:'#77797b',paint:'#77797b',coat:[0,.13,.16,0]},
 {name:labels[i]+' · 曜黑模拟',ink:'#242629',paint:'#242629',coat:[0,.13,.15,0],art:1}
]}]));
PAINT['nft-hww86'].atlas={half:2.73,y:1,side:.735};
const W='#f8f6ed',K='#13171a',O='#e87e26',R='#bd212a',B='#298bbb',T='#28b5b7',G='#b6cf47';
export const ART={
 'nft-hww85':[({fill,line,word,both,top,tail})=>{
 both(()=>{
  const wood='#683e29',edge='#edc791';
  const outline=[[-2.266,1.548],[2.51,1.548],[2.598,1.33],[2.041,1.33],[1.94,1.438],[.979,1.438],[.736,1.343],[.586,1.094],[-.785,1.094],[-1.031,1.341],[-2.26,1.341]];
  fill(wood,...outline);
  for(let j=0;j<10;j++){
   const y=1.129+j*.043;
   line(j%3?'#845234':'#a57049',.011,[y<1.36?-.768:-2.24,y],[-.637,y+.017],[-.147,y-.011],[.413,y+.008],[y<1.37?.585:y<1.46?.793:2.508,y]);
  }
  line(W,.031,...outline,outline[0]);line(edge,.014,...outline,outline[0]);
  fill(W,[-.784,1.108],[-.181,1.108],[-.349,1.532],[-.9,1.532]);
  for(const [x,c] of [[-.125,O],[-.039,T],[.047,K]])line(c,.057,[x,1.106],[x-.169,1.537]);
  word('88',-.515,1.263,.227,wood);word('Jeep',.429,1.31,.135,W);
  word('HWNFTG',2.259,1.171,.081,O,{slant:1});
 });
 top(()=>{
  fill(W,[-.184,-.77],[2.034,-.77],[2.034,.77],[-.184,.77]);
  for(const [col,x] of [[W,-.166],[O,-.067],[T,.027],[K,.12]])line(col,.081,[-2.312,x],[-.773,x]);
  for(let j=-3;j<=3;j++)line('#b8b5bc',.017,[-.12,.186*j],[1.879,.186*j]);
  for(const [col,z] of [[O,1.616],[T,1.709],[K,1.802]])line(col,.077,[z,-.764],[z,.764]);
 });
 tail(()=>{fill('#694329',[-.634,1.145],[.634,1.145],[.634,1.376],[-.634,1.376]);word('Jeep',0,1.26,.119,W);});
 }],
 'nft-hww87':[({fill,line,word,both,top,tail})=>{
 both(()=>{
  const graphite='#303236',copper='#cc612c';
  const edge=[[-2.54,.696],[-2.33,.549],[-2.196,.415],[-2.047,.422],[-1.845,.658],[-1.651,.733],[-1.376,.756],[-1.153,.704],[-.954,.563],[-.788,.527],[.749,.523],[.998,.627],[.743,.713],[1.118,.854],[1.57,.874],[2.03,.838],[2.321,.786],[2.439,.698],[2.588,.691]];
  fill(graphite,[-2.55,.152],[2.59,.152],...edge.slice().reverse());
  line(K,.046,...edge);line(W,.023,...edge);
  line(copper,.022,[-.895,.282],[-.522,.274],[.655,.271],[1.024,.302]);
  line(W,.012,[-.835,.495],[.741,.49],[1.077,.627],[.871,.709],[1.183,.79]);
  word('SS',-.955,.700,.062,W,{slant:1});word('396',-.950,.642,.030,W);
  word('HWNFTG',.848,.311,.044,W,{slant:1});
 });
 top(()=>{for(const x of [-.268,.268]){
  fill(K,[-2.48,x-.193],[-.851,x-.171],[-.851,x+.171],[-2.48,x+.193]);
  for(const j of [-1,1])line(W,.013,[-2.48,x+j*.217],[-.853,x+j*.194]);
 }});
 tail(()=>{word('Chevelle',0,.722,.044,W,{slant:1});word('SS 396',0,.606,.043,W);});
 }],
 'nft-hww83':[({fill,line,word,both,top,tail})=>{
 both(()=>{
  const scarlet='#ff493e',blue='#27448e',navy='#111a42';
  // Thin red outlines surround the blue numerals, preserving legibility on either side.
  for(const [text,x,y,h,w] of [['13',-.156,.532,.445,.95],['Dodge',1.202,.894,.144,1.04]]){
   for(let j=0;j<8;j++)word(text,x+.012*Math.cos(j*.7854),y+.012*Math.sin(j*.7854),h,scarlet,{slant:1,squash:w});
   word(text,x,y,h,text==='13'?blue:navy,{slant:1,squash:w});
  }
  word('HOT WHEELS',-.128,.846,.052,scarlet,{slant:1});
  word('SPEED DEMONS',-1.046,.828,.047,scarlet,{slant:1});
  word('HWNFTG',.543,.324,.041,scarlet);
  const flame=(x,y,w,h)=>{
   const pts=[[0,0],[.27,.12,.45,.24,.49,.58],[.57,.41,.58,.33,.56,.26],[.73,.41,.82,.73,.77,1],[1,.73,1,.21,.72,.09],[.84,.08,.92,.05,1,0],[.63,-.07,.45,-.03,0,0]];
   const path=pts.map(p=>p.map((v,i)=>i%2?y+h*v:x+w*v));
   fill(navy,...path);line(scarlet,.012,...path);
  };
  flame(-.486,.524,-.635,.256);flame(.248,.501,.71,.211);
  flame(2.275,.602,-.471,.32);flame(-1.916,.369,-.363,.222);
  for(const x of [-.76,.436])for(const y of [.386,.436])line(scarlet,.011,[x,y],[x+.176,y+.03]);
 });
 top(()=>{for(const x of [-.157,.157])line(R,.016,[-2.36,x],[-2.126,x]);});
 tail(()=>word('D O D G E',0,.93,.051,W));
 }],
 'nft-hww84':[({fill,line,word,both,top,tail})=>{
 both(()=>{
  const rim=[[-.872,.56],[-.67,.626,-.29,.677,.187,.661],[.53,.654,.789,.398,1.071,.289]];
  fill('#1d2426',[-.638,.131],[-.857,.383],...rim,[1.103,.141]);
  line('#bace49',.051,...rim);
  line('#768634',.009,[-.825,.539],[-.465,.652,-.028,.643,.172,.638],[.503,.634,.724,.399,1.033,.273]);
  word('55',-.275,.432,.182,'#ecf1ed',{slant:1,squash:1.52});
  line(K,.012,[-.538,.435],[-.032,.435]);
  word('HWNFTG',-.871,.253,.035,W,{slant:1});
 });
 top(()=>{
  line('#c2ce45',.025,[-1.227,-.268],[-1.43,-.367,-1.625,-.566,-1.89,-.565],[-2.129,-.56,-2.292,-.325,-2.292,0],[-2.292,.325,-2.129,.56,-1.89,.565],[-1.625,.566,-1.43,.367,-1.227,.268]);
 });
 }],
 'nft-hww86':[({fill,line,word,both,top})=>{
  both(()=>{
   // Sweep a continuous ribbon round the actual rear axle (z = 1.1355).
   fill(W,[.488,.405],[.575,.746,.792,.907,1.142,.908],[1.578,.915,1.788,.665,2.541,.686],
    [2.536,.635],[1.864,.614,1.524,.872,1.135,.865],[.891,.865,.717,.677,.652,.49],[.74,.49],[.724,.405]);
   fill(K,[.452,.295],[.735,.295],[.741,.392],[.493,.392]);
   fill(W,[1.56,.328],[1.614,.395],[2.414,.459],[2.089,.38,1.852,.35,1.56,.328]);
   word('Hot Wheels',1.86,.534,.061,W,{slant:1,squash:.87});
   fill(W,[-.177,.398],[.09,.398],[.14,.404,.153,.42,.153,.459],[.153,.657],[.15,.701,.14,.707,.102,.707],
    [-.169,.707],[-.197,.707,-.21,.685,-.21,.655],[-.21,.436],[-.21,.414,-.201,.398,-.177,.398]);
   word('78',-.026,.514,.179,K,{slant:1,squash:1.08});word('HWNFTG',-.027,.659,.046,K,{squash:1.25});
   word('zak',-.41,.651,.078,W,{slant:1,squash:1.31});word('HWRT',-.41,.551,.051,W,{slant:1});
   word('F·R',-.41,.46,.046,W,{slant:1});word('PORSCHE',-.026,.183,.084,K,{squash:1.66});
   fill('#e6a329',[-.778,.534],[-.692,.534],[-.692,.615],[-.778,.615]);word('A',-.735,.574,.06,K);
   word('7',-.735,.422,.087,W,{slant:1});
  });
  top(()=>{
   fill(W,[-1.609,-.21],[-1.609,.21],[-1.167,.21],[-1.167,-.21]);
   const label=(str,z,size,c,squash=1)=>word(str,z,0,size,c,{turn:Math.PI/2,squash});
   label('78',-1.438,.228,K);label('HWNFTG',-1.23,.058,K,1.24);
   label('HWRT',-1.857,.061,W,1.24);label('zak',-1.042,.085,W,1.27);label('PORSCHE',-2.001,.054,W,1.56);
   for(const s of [-1,1]){
    fill(W,[-1.671,s*.345],[-.995,s*.398],[-.995,s*.493],[-1.671,s*.38]);
    line(W,.082,[-.199,s*.428],[-.39,s*.428,-.42,s*.407,-.42,s*.294],[-.42,0]);
    line(W,.082,[-.199,s*.428],[.42,s*.428]);
    line(W,.046,[1.278,s*.627],[1.516,s*.876],[2.44,s*.912]);
    word('HWNFTG',1.905,s*.76,.059,W,{turn:Math.PI/2});
   }
   fill('#edb83b',[-.121,-.117],[-.121,.117],[.115,.117],[.115,-.117]);
   label('A',0,.157,K);label('HWKGFX',.269,.067,W,1.26);
   label('PORSCHE',2.207,.109,K,1.41);
  });
 }],
 'nft-hxn06':[({fill,line,word,disc,both,top,tail})=>{
 both(()=>{
  fill(K,[-2.14,.246],[1.986,.246],[1.986,.592],[.788,.593],[-.783,.544],[-2.14,.489]);
  fill('#1675b8',[-2.14,.273],[1.435,.273],[1.435,.426],[-.901,.414],[-2.14,.366]);
  line(O,.022,[-2.07,.392],[-.76,.46],[.897,.476],[1.971,.494]);
  for(let j=0;j<5;j++){
   const x=.137+j*.133;
   line('#20242c',.032,[x,.258],[x+.155,.557]);
   line('#69899a',.006,[x+.027,.258],[x+.182,.557]);
  }
  disc(W,-.237,.408,.189);word('1',-.237,.404,.26,K);
  word('HWNFTG',-1.797,.194,.035,K);word('PORSCHE',.780,.640,.042,K,{slant:1});
 });
 top(()=>{
  fill(K,[-2.136,-.322],[-1.091,-.401],[-1.091,.401],[-2.136,.322]);
  for(const x of [-.119,.119])line(B,.11,[-2.119,x],[-1.101,x]);
  line(O,.048,[-2.119,0],[-1.101,0]);
  disc(W,-1.52,0,.167);word('1',-1.52,0,.222,K,{turn:Math.PI/2});
 });
 tail(()=>word('PORSCHE',0,.700,.036,K));
 }]
};
