// Physical 2020 catalogue-year releases; dates disputed by sources retained in roster audit.
import {idCoat} from './roadid-tools.js?v=1';
import {CARS as C19c} from './roadid-19c-data.js?v=1';
import {CARS as C19d} from './roadid-19d-data.js?v=1';
import {CARS as C19e} from './roadid-19e-data.js?v=1';
import {CARS as C19f} from './roadid-19f-data.js?v=1';
const roster=[[1320,"id-gml25","I23","GML25","Hot Wheels id Nightburnerz 2020-2022 Series 2","Night Burner","https://www.hwcgarage.com/en/vehicle/night-burner-2020-noir-gml25","https://idchecklist.com/night-burner-2/","https://idchecklist.com/wp-content/uploads/2020/04/2020-Night-Burner-5.jpg"],[1321,"id-gml27","I24","GML27","Hot Wheels id: Speed Rigs","Volkswagen T1-GTR","https://www.hwcgarage.com/en/vehicle/volkswagen-t1-gtr-2020-noir-gml27","https://idchecklist.com/volkswagen-t1-gtr-2/","https://idchecklist.com/wp-content/uploads/2020/03/2020-Volkswagen-T1-GTR-5.jpg"],[1322,"id-gml39","I25","GML39","Hot Wheels id: Rod Squad","Rodger Dodger","https://www.hwcgarage.com/en/vehicle/rodger-dodger-2020-jaune-gml39","https://idchecklist.com/rodger-dodger-2/","https://idchecklist.com/wp-content/uploads/2020/03/2020-Rodger-Dodger-1.jpg"],[1323,"id-gvy30","I26","GVY30","Hot Wheels id Scooby-Doo 2020-2022 Series 2","The Mystery Machine","https://www.hwcgarage.com/en/vehicle/the-mystery-machine-2020-bleu-gvy30","https://idchecklist.com/the-mystery-machine-2/","https://idchecklist.com/wp-content/uploads/2020/10/2020-The-Mystery-Machine-1.jpg"],[1324,"id-gwt05","I27","GWT05","Hot Wheels id Hot Wheels Legends Tour 2020-2022 Series 2","Bone Shaker","https://www.hwcgarage.com/en/vehicle/bone-shaker-2020-rouge-gwt05","https://idchecklist.com/bone-shaker-3/","https://idchecklist.com/wp-content/uploads/2020/03/Bone-Shaker-Legends-Tour-12.jpg"],[1325,"id-hbf88","I28","HBF88","Hot Wheels id: HW Daredevils","RS200","https://www.hwcgarage.com/en/vehicle/ford-rs200-2020-non-peint-zamac-hbf88","https://idchecklist.com/ford-rs200/","https://idchecklist.com/wp-content/uploads/2021/02/Ford-RS200-1.jpg"],[1326,"id-hbf89","I29","HBF89","Hot Wheels id Nightburnerz 2020-2022 Series 2","Fairlady Z","https://www.hwcgarage.com/en/vehicle/nissan-fairlady-z-2020-jaune-hbf89","https://idchecklist.com/nissan-fairlady-z/","https://idchecklist.com/wp-content/uploads/2020/10/2020-Nissan-Fairlady-Z-1.jpg"],[1327,"id-hbf90","I2A","HBF90","Hot Wheels id Nightburnerz 2020-2022 Series 2","Track Manga","https://www.hwcgarage.com/en/vehicle/track-manga-2020-bleu-hbf90","https://idchecklist.com/track-manga/","https://idchecklist.com/wp-content/uploads/2021/07/Track-Manga-1.jpg"],[1328,"id-hbf91","I2B","HBF91","Hot Wheels id Nightburnerz 2020-2022 Series 2","Centenario Roadster","https://www.hwcgarage.com/en/vehicle/16-lamborghini-centenario-roadster-2020-rouge-hbf91","https://idchecklist.com/16-lamborghini-centenario-roadster/","https://idchecklist.com/wp-content/uploads/2021/07/16-Lamborghini-Centenario-Roadster-1.jpg"],[1329,"id-hbg09","I2C","HBG09","Hot Wheels id: Supercars","918 Spyder","https://www.hwcgarage.com/en/vehicle/porsche-918-spyder-2020-bleu-hbg09","https://idchecklist.com/porsche-918-spyder/","https://idchecklist.com/wp-content/uploads/2021/05/Porsche-918-Spyder-1.jpg"]];
const previous=[...C19c,...C19d,...C19e,...C19f];
const prior=['id-fxb47','id-fxb38','id-fxb21','id-fxb43','id-fxb50'];
const specs=[
 [2015,'Hot Wheels','#232327','#313233','#d4d7d6','黑底红银斜纹','spectraflame'],
 [2019,'Volkswagen','#171a20','#1d4f94','#c4c9cd','黑银焰 · 蓝车顶','spectraflame'],
 [1974,'Hot Wheels','#c5ad25','#212223','#d4d7d7','金黄火焰','spectraflame'],
 [1969,'Hot Wheels','#26a8c0','#e48332','#bda053','SCOOB! 冰蓝橙花','spectraflame'],
 [2006,'Hot Wheels','#b82327','#bfa441','#bfa441','Legends 赤金','spectraflame'],
 [1986,'Ford','#b0b4b4','#29292a','#c9cbd0','ZAMAC 13 号 Daredevils','zamac',[3.90,1.86,1.305,2.55,1.50,1.51],['225/45 R17','255/40 R17',17,17],['1.8L 涡轮 BDT（游戏估算）','中置四驱','5 速手动','AWD',420,505,1080,4.0,238,4000,7200,8000,1.11,.98,.9,.47],'https://historicdb.fia.com/range/rs'],
 [1971,'Nissan','#c5b031','#202126','#dfe1de','金色 23 号 Team 240','spectraflame',[4.15,1.90,1.285,2.305,1.46,1.44],['225/50 R15','255/50 R17',15,17],['2.4L 直六 改装估算','前置后驱','5 速手动','RWD',230,260,1070,6.3,224,4400,6700,7400,.99,.94,.70,.52],'https://www.nissan-global.com/EN/HERITAGE_COLLECTION/060_datsun_240z.html'],
 [2018,'Hot Wheels','#6fb8c9','#e02d27','#d9dbd7','冰蓝动漫 1 号','spectraflame',[4.46,1.87,1.19,2.61,1.54,1.56],['225/40 R17','255/40 R18',17,18],['幻想车型 · 涡轮增压直六','前置后驱','6 速序列式','RWD',420,525,1150,4.2,249,4400,6900,7600,1.10,1.05,.82,.53],null],
 [2016,'Lamborghini','#a91523','#16191b','#141416','赤红 Centenario','spectraflame',[4.924,2.062,1.143,2.70,1.70,1.68],['255/35 R20','335/30 R21',20,21],['6.5L V12 自然吸气','中置四驱','7 速 ISR','AWD',770,690,1570,2.9,350,5500,8500,8600,1.23,1.16,.65,.43],'https://www.lamborghini.com/en-en/masterpieces/centenario-roadster'],
 [2015,'Porsche','#2e2eaf','#171a1d','#181a1e','深蓝 918 Spyder','spectraflame',[4.643,1.944,1.167,2.73,1.63,1.60],['265/35 R20','325/30 R21',20,21],['4.6L V8 混合动力','中置四驱','7 速 PDK','AWD',887,1050,1674,2.6,345,4200,8500,9150,1.23,1.20,.68,.43],'https://newsroom.porsche.com/en/press-kits/Porsche-Museum/Porsche-918-Spyder.html']
];
export const CARS=roster.map(([id,key,code,sku,group,casting,ref,ref2,photo],i)=>{
 const [year,make,paint,trim,wheel,finish,kind,d,ty,p,oem]=specs[i];
 const old=previous.find(x=>x.key===prior[i]); let perf=old?{...old}:{};
 if(!old){const [length,width,height,wheelbase,trackF,trackR]=d,[front,rear,rimF,rimR]=ty,[engine,layout,gearbox,drive,ps,nm,kg,zero100,vmax,tr,pr,redline,lat,brake,cda,fr]=p,gears=i>=8?7:i===7?6:5;
 perf={engine,layout,gearbox,drive,ps,kw:Math.round(ps*.7355),kg,nm,zero100,vmax,gears,shift:.17,rpm:{torque:[tr,tr],power:[pr,pr]},ratios:null,dims:{length,width,height,wheelbase,trackF,trackR},tyres:{front,rear,rimF,rimR},est:{redline,lat,brake,cda,front:fr,down:i>=8?100:0,downAt:250}};
 }
 return {...perf,id,key,code,sku,physicalSku:sku,physicalEdition:sku,idReleaseYear:2020,idSeries:group,name:casting+' · id',short:casting,make:make+' · Hot Wheels id',year,series:'id 限定',collection:'HOT WHEELS id / 2020 / '+group+' · '+sku,estimated:true,paint,trim,wheel,...(i===3?{atlas:{y:.60}}:{}),sources:[['实体款号',ref],['实体照片资料',ref2],['原版实物照片',photo],...(oem?[['原型车型 / 尺寸按铸件估算',oem]]:[])]};
});
export const PAINT=Object.fromEntries(CARS.map((c,i)=>{const title=c.physicalSku+' · '+specs[i][5],coat=idCoat(specs[i][6]);return [c.key,{id:c.id,number:'ID'+c.id,finishes:[{name:title,ink:c.paint,paint:c.paint,coat,art:1},{name:title+' · 模拟无移印',ink:c.paint,paint:c.paint,coat},{name:title+' · 模拟钛银',ink:'#acacaf',paint:'#acacaf',coat:idCoat('metalflake')},{name:title+' · 模拟暗夜',ink:'#252a31',paint:'#252a31',coat:idCoat('spectraflame'),art:1}]}]}));
for(const f of PAINT['id-gml25'].finishes.slice(0,2))f.coat=[0,.15,.088,0];
for(const f of PAINT['id-gml27'].finishes.slice(0,2))f.coat=[0,.16,.091,0];
for(const f of PAINT['id-gml39'].finishes.slice(0,2))f.coat=[0,.17,.098,0];
for(const f of PAINT['id-gvy30'].finishes.slice(0,2))f.coat=[0,.21,.115,0];
for(const f of PAINT['id-gwt05'].finishes.slice(0,2))f.coat=[0,.14,.085,0];
for(const f of PAINT['id-hbf88'].finishes.slice(0,2))f.coat=[0,.18,.097,0];
for(const f of PAINT['id-hbf89'].finishes.slice(0,2))f.coat=[0,.155,.09,0];
for(const f of PAINT['id-hbf90'].finishes.slice(0,2))f.coat=[0,.17,.095,0];
for(const f of PAINT['id-hbf91'].finishes.slice(0,2))f.coat=[0,.142,.083,0];
for(const f of PAINT['id-hbg09'].finishes.slice(0,2))f.coat=[0,.148,.082,0];
const W='#ecebe3',K='#15171a',R='#d42d2c',O='#e57a27',Y='#e4c92e',S='#b8bfc3',B='#21418b';
const stripe=(a,c,w,z0,z1,y)=>a.line(c,w,[z0,y],[z1,y]);
export const ART={
 'id-gml25':[a=>a.both(()=>{a.fill(R,[-1.72,.33],[1.69,.42],[1.78,.70],[-1.51,.55]);for(let j=0;j<12;j++){const z=-1.52+j*.24;a.fill(j%2?W:'#8b8b90',[z,.28],[z+.20,.28],[z+.33,.48],[z+.13,.48]);a.line(K,.020,[z,.50],[z+.20,.68]);}a.line(K,.102,[-.924,.555],[.209,.555]);a.word('HAWKINS RACING',-.357,.555,.084,W,{slant:1});})],
 'id-gml27':[a=>{a.both(()=>{for(let j=0;j<4;j++){const y=.37+j*.16;a.line(j===3?W:S,j===3?.017:.011,[-1.80,y],[-1.06,y+.08,-.72,y+.29,-.32,y+.17],[.19,y+.07,.72,y+.27,1.40,y+.11],[1.72,y+.08]);}});a.top(()=>{for(const x of [-.48,.48])a.line(S,.016,[-1.80,x],[-.68,x*.90,.10,x*1.6,.55,x*.64],[1.22,x],[1.85,x]);});}],
 'id-gml39':[a=>{const flames=()=>{for(let j=0;j<3;j++){const y=.38+j*.16;a.fill(K,[-2.15,y-.13],[-1.1,y-.10,-.42,y+.19,.56,y+.16],[1.68,y+.08],[.67,y-.02,.30,y-.13,-.42,y-.04],[-1.58,y-.045,-1.85,y-.15,-2.15,y-.13]);}for(let j=0;j<3;j++){const y=.38+j*.16;a.line(R,.034,[-2.15,y-.12],[-1.06,y-.08,-.42,y+.19,.56,y+.14],[1.68,y+.08]);a.line(O,.013,[-2.15,y-.12],[-1.06,y-.08,-.42,y+.19,.56,y+.14]);}};a.both(flames);a.top(()=>{for(const x of [-.32,.32]){a.fill(K,[-2.35,x-.14],[-1.1,x-.06],[-.32,x],[-1.6,x+.10],[-2.35,x+.14]);a.line(O,.020,[-2.35,x-.14],[-1.1,x-.06],[-.32,x]);}});}],
 'id-gvy30':[a=>{const G='#91b945',F='#dc5023',N='#e3a13a';const flower=(z,y,r)=>{for(let k=0;k<5;k++){const t=k*Math.PI*2/5;a.disc(F,z+.53*r*Math.cos(t),y+.53*r*Math.sin(t),r*.43)}a.disc('#f5c54c',z,y,r*.31);a.disc(N,z,y,r*.23);};
 a.both(()=>{a.fill(G,[-1.79,.23],[-1.79,.90],[-1.41,.88,-1.40,.65,-1.05,.55],[-.77,.56,-.56,.33,-.21,.44],[.14,.56,.22,.61,.43,.49],[.74,.38,.96,.69,1.14,.76],[1.78,.80],[1.78,.23]);a.fill(G,[-.45,1.19],[1.46,1.19],[1.46,1.70],[-.45,1.70]);a.word('THE MYSTERY',.52,1.52,.128,F,{slant:1,squash:.87});a.word('MACHINE',.52,1.35,.146,F,{slant:1});flower(.61,.64,.15);flower(-1.28,.75,.095);flower(1.42,.71,.095);});a.tail(()=>flower(0,.88,.21));}], // exact SCOOB! edition: no 2019 id side mark
 'id-gwt05':[a=>a.both(()=>{a.word('BONE SHAKER',.035,.812,.093,W,{slant:1});a.disc(W,.04,.57,.15);a.disc(K,-.01,.60,.032);a.disc(K,.09,.60,.032);a.fill(K,[.025,.56],[.06,.56],[.04,.53]);for(let j=0;j<4;j++)a.line(K,.008,[-.02+j*.035,.49],[-.02+j*.035,.55]);a.word('HOT WHEELS',.07,.40,.066,W,{slant:1});a.word('H/W',.69,.65,.095,W);})],
 'id-hbf88':[a=>{const at=(x,y)=>[x-1.915,y],cv=(...p)=>p.map((v,i)=>i%2?v:v-1.915);a.both(()=>{
  // flames that burn back along the door and up the buttress, over a dark red band of lozenges with white stars
  const fire=(c,k)=>{a.fill(c,at(1.10,.44),at(1.10,.62-k),cv(1.40,.70-k,1.75,.72-k,2.02,.69-k),cv(1.90,.66,1.86,.63,1.84,.60),cv(2.14,.66,2.40,.67-k,2.86,.64),cv(2.62,.60,2.44,.56,2.30,.52),cv(2.50,.52,2.66,.54,2.82,.57),cv(2.62,.48,2.30,.45,2.02,.44));};
  fire(K,-.014);fire(R,0);fire(O,.034);a.fill(R,at(1.10,.44),at(1.10,.56),cv(1.40,.64,1.70,.66,1.90,.64),cv(1.80,.60,1.74,.56,1.72,.52),cv(2.00,.56,2.20,.57,2.44,.56),cv(2.20,.50,2.00,.46,1.80,.44));
  a.fill('#5c1216',at(.02,.315),at(3.86,.315),at(3.86,.405),at(.02,.405));for(let j=0;j<32;j++)a.line(j%2?R:K,.010,at(.02+j*.12,j%2?.318:.402),at(.14+j*.12,j%2?.402:.318));for(const y of [.308,.412])a.line(K,.010,at(.02,y),at(3.86,y));
  for(const [dx,dy] of [[-.014,0],[.014,0],[0,.014],[0,-.014]])a.word('DARE DEVILS',-.16+dx,.545+dy,.118,K,{slant:1,squash:.86});a.word('DARE DEVILS',-.16,.545,.118,W,{slant:1,squash:.86});a.word('13',-.985,.700,.095,K);
  for(let j=0;j<5;j++){const z=1.32+j*.31-1.915;a.fill(W,...Array.from({length:10},(_,k)=>{const t=k*Math.PI/5+Math.PI/2,r=k%2?.016:.038;return [z+r*Math.cos(t),.360+r*Math.sin(t)];}));}
  a.fill(R,cv(2.62,.90,2.70,1.02,2.68,1.10),cv(2.80,1.04,2.78,.98,2.94,.96),cv(2.84,.92,2.80,.90,2.96,.88),cv(2.80,.84,2.70,.86,2.62,.88));});
  a.top(()=>{for(const x of [-.30,.30]){a.line(K,.030,[-1.72,x],[-.86,x*1.2]);a.line(R,.050,[-1.72,x*.82],[-.86,x]);a.line(K,.030,[-.20,x],[.36,x]);a.line(R,.050,[-.20,x*.80],[.36,x*.80]);}a.word('13',-1.24,0,.20,K,{turn:1.57});});}],
 'id-hbf89':[a=>{const at=(x,y)=>[x-1.9525,y],S='#c4c6c2';
  // silver and black sashes over the front wing, the black panel with its number on the door, bars that step up the quarter, a line low along the sill
  a.both(()=>{a.fill(S,at(.86,.30),at(1.00,.30),at(1.06,1.0),at(.92,1.0));a.fill(K,at(1.03,.30),at(1.15,.30),at(1.21,1.0),at(1.09,1.0));
   a.fill(K,at(1.70,.40),at(1.78,.40),at(1.72,.86),at(1.64,.86));a.fill(K,at(1.84,.42),at(2.56,.42),at(2.56,.79),at(1.78,.79));for(const y of [.445,.768])a.line(Y,.010,at(1.86,y),at(2.54,y));
   a.fill(W,at(1.76,.80),at(2.52,.80),at(2.52,.885),at(1.74,.885));for(let j=0;j<3;j++)a.fill(K,at(2.62+j*.10,.60+j*.03),at(2.67+j*.10,.60+j*.03),at(2.65+j*.10,.86),at(2.60+j*.10,.86));
   a.fill(K,at(3.62,.74),at(3.92,.70),at(3.90,.84),at(3.66,.88));a.line(K,.030,at(1.50,.375),at(2.72,.375));
   a.word('23',.222,.605,.262,Y);a.word('PAREKH',.18,.842,.062,K,{slant:1});a.word('TEAM 240',.17,.330,.058,W,{slant:1});});
  a.top(()=>{a.fill(K,[-1.36,-.10],[-1.30,-.17],[-.42,-.20],[-.42,.20],[-1.30,.17],[-1.36,.10],[-1.40,0]);a.fill(K,[-1.86,-.66],[-1.62,-.66],[-1.62,-.34],[-1.86,-.34]);a.word('23',-1.74,-.50,.17,Y,{turn:1.57});
   a.fill(K,[.24,-.30],[.44,-.30],[.44,.30],[.24,.30]);for(let j=0;j<3;j++)a.fill(K,[.50+j*.10,-.28],[.55+j*.10,-.28],[.55+j*.10,.28],[.50+j*.10,.28]);});}],
 'id-hbf90':[a=>{a.both(()=>{a.fill(R,[-1.52,.28],[1.61,.28],[1.44,.47],[.17,.54],[-.64,.70],[-1.52,.55]);a.fill(W,[-1.30,.42],[-.55,.69],[.63,.65],[1.48,.49],[.55,.44]);a.disc('#f1c59b',.51,.65,.13);a.fill(K,[.39,.76],[.62,.80],[.70,.64],[.59,.67],[.51,.75],[.40,.64]);a.disc(K,.47,.66,.014);a.disc(K,.57,.66,.014);a.line(K,.009,[.48,.607],[.527,.594],[.55,.612]);a.line(K,.016,[.435,.699],[.49,.685]);a.line(K,.016,[.55,.687],[.598,.702]);a.fill(K,[-.87,.377],[.047,.377],[.122,.518],[-.798,.518]);a.word('TRACK MANGA',-.39,.45,.088,W,{slant:1});});a.top(()=>{a.disc(W,-1.35,0,.20);a.word('1',-1.35,0,.24,K,{turn:1.57});});}],
 'id-hbf91':[a=>{a.top(()=>{a.fill('#d6a83e',[-2.25,-.027],[-2.25,.027],[-2.16,.036],[-2.12,0],[-2.16,-.036]);});}],
 'id-hbg09':[a=>a.tail(()=>a.word('PORSCHE 918 SPYDER',0,.632,.046,W))]
};
