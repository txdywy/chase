// NFT Garage Series 1 (physical 2022 redemptions). Mattel's official finish
// descriptions and photographs of actual loose cars informed the decals.
// Fantasy castings have explicitly estimated full-scale simulator properties.
const mattel='https://community.creations.mattel.com/news/hot-wheels/public-news-stories/all-the-physical-cars-from-hot-wheels-nft-garage-drops-r2101/';
const catalog='https://catalog.hwcollectorsnews.com/SeriesDefinitions/Details/1612';
const make=(id,sku,name,short,code,year,paint,wheel,dims,tyres,ps,nm,kg,vmax,zero100,engine,layout,ref,options={})=>({
 key:'nft-'+sku.toLowerCase(),id,code,name: name+' · NFT',short,make:options.make||'Hot Wheels · NFT',year,
 series:'NFT 限定',collection:'NFT GARAGE / SERIES 1 · '+sku+' (2022)',estimated:!options.real,
 engine,layout,gearbox:options.real?'6 速手动':'模拟 6 速序列式',drive:'RWD',gears:6,shift:.18,
 ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,rpm:{torque:[4400,4600],power:[5900,6500]},ratios:null,
 dims:{length:dims[0],width:dims[1],height:dims[2],wheelbase:dims[3],trackF:dims[4],trackR:dims[5]},
 tyres:{front:tyres[0],rear:tyres[1],rimF:tyres[2],rimR:tyres[3]},
 est:{lat:options.lat||.99,brake:options.brake||1.0,down:options.down||0,downAt:250,redline:6800,front:options.front||.48,cda:options.cda||.85},
 paint,trim:options.trim||'#15171a',wheel,sources:[['Mattel · NFT Garage 实物装饰与轮圈规格',mattel],['实物目录与款号',catalog],['实物照片 · '+sku,'https://www.hwcgarage.com/en/vehicle/'+ref],...(options.sources||[])]
});
export const CARS=[
 make(901,'HLP65','Bone Shaker','Bone Shaker','BSH',2006,'#b30d20','#131417',[4.07,1.90,1.46,3.00,1.48,1.46],['245/55 R18','345/50 R19',18,19],510,680,1110,225,4.0,'模拟机械增压 V8','前置后驱','bone-shaker-2022-marron-hlp65',{lat:.83,brake:.82,cda:1.0,front:.48}),
 make(902,'HLP64','雪佛兰 Camaro SS','Camaro SS','CMR',2018,'#ff6a0d','#c4c7cb',[4.784,1.897,1.349,2.811,1.601,1.592],['245/40 R20','275/35 R20',20,20],461,617,1671,290,4.3,'6.2 L LT1 自然吸气 V8','前置后驱','18-camaro-ss-2022-orange-hlp64',{real:true,make:'Chevrolet · Hot Wheels NFT',lat:1.01,brake:1.08,cda:.78,front:.53,sources:[['Chevrolet 2018 Camaro 规格（SS）','https://media.chevrolet.com/media/us/en/chevrolet/vehicles/camaro/2018.html']]}),
 make(903,'HLP61','Twin Mill','Twin Mill','TWM',1969,'#ccbf08','#c0c3c8',[4.86,2.03,1.04,3.10,1.60,1.65],['260/40 R19','325/43 R20',19,20],970,1100,1570,310,3.0,'模拟双机械增压 V8','前中置后驱','twin-mill-2022-jaune-hlp61',{lat:.97,brake:.99,cda:.79,trim:'#b9bbbf'}),
 make(904,'HLP63','Mach Speeder','Mach Speeder','MCH',2018,'#ed6519','#151821',[4.74,2.04,1.07,2.78,1.70,1.72],['265/30 R20','305/30 R21',20,21],650,740,1220,325,3.2,'模拟涡轮增压 V8','中置后驱','mach-speeder-2022-orange-hlp63',{lat:1.24,brake:1.18,down:210,cda:.72,front:.43,sources:[['HLP63 漆面与轮圈实物记录','https://warmwheels.com/hw/mach-speeder/spectraflame-orange-2022-rra']]}),
 make(905,'HLP62','Rodger Dodger','Rodger Dodger','RDG',1974,'#1546ad','#111318',[4.92,1.99,1.39,2.99,1.57,1.57],['245/45 R18','315/40 R19',18,19],760,1000,1540,265,3.5,'模拟机械增压 V8','前置后驱','rodger-dodger-2022-bleu-hlp62',{lat:.90,brake:.91,cda:.96,front:.54})
];
// The five photographed side profiles establish the relative casting proportions.
// Full-scale numbers on fantasy castings are reconstruction estimates, not Mattel dimensions.
for(const [i,slug] of ['bone-shaker','18-camaro-ss','twin-mill','mach-1-speeder','rodger-dodger'].entries())CARS[i].sources.push(['实物侧视轮廓 · Hall’s Guide','https://www.hallsguide.com/wp-content/uploads/2025/07/'+slug+'-1024x1024.jpg']);
const colors=['红宝石','橘焰','亮黄','烈橙','钴蓝'];
export const PAINT=Object.fromEntries(CARS.map((car,i)=>[car.key,{id:car.id,number:'S1'+String(i+1).padStart(2,'0'),finishes:[
 {name:'NFT S1 '+car.short+' '+colors[i],paint:car.paint,ink:car.paint,coat:[0,.14,.105,0],art:1},
 {name:car.short+' 素色',paint:car.paint,ink:car.paint,coat:[0,.14,.105,0]},
 {name:car.short+' 模拟银灰',paint:'#a0a3a9',ink:'#a0a3a9',coat:[0,.15,.12,0]},
 {name:car.short+' 模拟曜黑移印',paint:'#272831',ink:'#272831',coat:[0,.16,.12,0],art:1}
]}]));
const white='#fcf6e8',red='#d62928',yellow='#ffdc17',blue='#0a79b9',black='#16171a',gray='#47494d';
// Small flame-shaped brand plate and outlined letterforms, newly drawn in
// the procedural atlas (no downloaded raster).
function flame({fill,word},z,y,s=1){
 const p=(x,v)=>[z+s*x,y+s*v];
 fill(red,p(-.44,-.065),p(-.34,.055),p(-.54,.085),p(-.32,.08),p(-.41,.145),p(-.09,.10),p(.23,.145),p(.43,.08),p(.46,-.04),p(.29,-.10),p(-.12,-.115));
 word('HOT WHEELS',z,y,.071*s,yellow,{slant:1,squash:.88});
}
export const ART={
 'nft-hlp65':[a=>{const {both,tail,disc,fill,line,word}=a;
  both(()=>{const z=-.10,y=.64;disc(black,z,y,.174);disc(white,z,y+.025,.094);fill(white,[z-.057,y+.01],[z+.057,y+.01],[z+.04,y-.083],[z-.04,y-.083]);for(const k of [-1,1]){disc(black,z+.034*k,y+.038,.024);line(white,.026,[z-.112*k,y-.12],[z+.112*k,y+.115]);}disc(black,z,y-.011,.017);for(const k of [-1,0,1])line(black,.006,[z+k*.024,y-.08],[z+k*.024,y-.04]);word('BONE SHAKER',z,y+.19,.046,white,{slant:1});word('nfTH',z,y-.20,.047,white);word('H/W',z+.28,y-.13,.052,white);});tail(()=>{word('nfTH',0,.62,.06,white);flame(a,0,.46,.48);});}],
 'nft-hlp64':[a=>{const {both,top,tail,fill,disc,word}=a;
  top(()=>{for(const s of [-1,1]){fill(gray,[-2.19,s*.08],[-.79,s*.08],[-.79,s*.29],[-2.19,s*.27]);fill(gray,[1.47,s*.08],[2.28,s*.08],[2.28,s*.27],[1.47,s*.29]);}});
  both(()=>{disc('#b5bbc1',-.58,.57,.078);word('50',-.58,.57,.065,black,{slant:1});word('HOT WHEELS',-.58,.495,.025,white,{slant:1});word('CAMARO',-.75,.74,.035,black);});tail(()=>word('SS',.52,.62,.053,white));}],
 'nft-hlp61':[a=>{const {both,top,tail,line,word}=a;
  top(()=>{for(const s of [-1,1]){line(white,.052,[-2.27,s*.14],[-1.29,s*.14],[-.48,s*.14]);line(white,.045,[.01,s*.15],[1.99,s*.15]);}});
  both(()=>{line(white,.037,[-.65,.41],[-.28,.40],[.25,.47],[1.42,.53]);word('TWIN MILL',.25,.62,.078,white,{slant:1});});tail(()=>flame(a,0,.47,.52));}],
 'nft-hlp63':[a=>{const {both,top,fill,line,disc,word}=a;
  // The metallic-orange physical SKU has a turquoise/ivory nose stripe,
  // two white rear-haunch discs, and distinct graphic blocks below the intake.
  top(()=>{fill(white,[-2.23,-.26],[-1.12,-.28],[-.88,-.19],[-.88,.19],[-1.12,.28],[-2.23,.26]);fill(blue,[-2.22,-.17],[-1.12,-.18],[-.90,-.13],[-.90,.13],[-1.12,.18],[-2.22,.17]);for(const x of [-.48,.48])disc(white,.69,x,.16);fill(blue,[.09,-.13],[.68,-.13],[.80,-.04],[.80,.04],[.68,.13],[.09,.13]);});
  both(()=>{
   fill(blue,[.23,.50],[.98,.50],[.98,.73],[.67,.75],[.55,.61],[.29,.59]);
   fill(blue,[-1.08,.50],[-.50,.50],[-.34,.61],[-.79,.60],[-1.04,.73]);
   fill(white,[-1.05,.455],[-.50,.455],[-.41,.49],[.25,.49],[.35,.45],[.98,.45],[.98,.48],[-1.05,.50]);
   word('HWGRFX',.46,.344,.050,white,{slant:1,squash:1.07});
   word('DIMA',-.38,.337,.048,white,{slant:1});word('zak',-.70,.33,.055,white,{slant:1});
   flame(a,.73,.675,.32);disc(white,-.92,.613,.043);disc('#ed6519',-.92,.613,.032);word('hw',-.92,.613,.024,white,{slant:1});
  });}],
 'nft-hlp62':[a=>{const {both,top,tail,fill,line,word}=a;
  top(()=>{for(const [x,c] of [[-.19,red],[0,yellow],[.19,red]])line(c,.17,[-2.30,x],[-.93,x]);for(const [x,c] of [[-.19,red],[0,yellow],[.19,red]])line(c,.17,[.01,x],[2.40,x]);word('68',.31,0,.20,white,{slant:1});});
  both(()=>{fill(white,[-.85,.39],[.24,.60],[.07,.43],[1.48,.70],[.25,.32],[.43,.5],[-.85,.31]);flame(a,-.02,.58,1.55);word('RACING',.02,.42,.067,white,{slant:1});word('68',1.13,.69,.12,white,{slant:1});});tail(()=>{line(red,.09,[-.17,.45],[-.17,.81]);line(yellow,.09,[0,.45],[0,.81]);line(red,.09,[.17,.45],[.17,.81]);});}]
};
