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
 car(0,'HWW85','Jeep','吉普 Wagoneer 1988 · NFT','88 Wagoneer',1988,'5.9 L V8 改装','前置四驱','AWD',4,228,420,2100,10.4,160,2500,4400,5300,[5.13,1.96,2.30,2.87,1.70,1.70],['305/45 R22','305/45 R22',22,22],'#652180','#351f1b','#15151a',{lat:.69,brake:.79,front:.57,cda:1.4}),
 car(1,'HWW87','Chevrolet','雪佛兰 Chevelle SS 396 · NFT','69 Chevelle SS',1969,'6.5 L V8 396','前置后驱','RWD',4,380,565,1620,6.5,225,3400,5600,6300,[5.02,1.92,1.37,2.845,1.58,1.58],['235/60 R15','265/60 R15',15,15],'#b95b24','#15171a','#909397',{lat:.82,brake:.88,front:.56}),
 car(2,'HWW83','Dodge','道奇 Challenger SRT Demon 2018 · NFT','18 Demon',2018,'6.2 L 机械增压 V8','前置后驱','RWD',8,852,1044,1940,3.2,270,4500,6300,6700,[4.85,1.99,1.38,2.95,1.68,1.71],['315/40 R18','315/40 R18',18,18],'#234ca8','#17191b','#17191f',{lat:.93,brake:1.02,front:.55,cda:.98}),
 car(3,'HWW84','Aston Martin','阿斯顿·马丁 Valhalla Concept · NFT','Valhalla Concept',2019,'3.0 L 双涡轮 V6 概念车混动','中置四驱','AWD',8,950,1000,1550,2.8,350,5000,7500,7750,[4.74,2.01,1.275,2.91,1.68,1.68],['265/35 R20','335/30 R21',20,21],'#218b79','#121618','#9d9d97',{lat:1.26,brake:1.27,down:160,downAt:250,front:.45}),
 car(4,'HWW86','Porsche','保时捷 935/78 Moby Dick · NFT','935/78',1978,'3.2 L 双涡轮水平对置六缸','后置后驱','RWD',4,845,730,1030,3.5,360,6300,8200,8800,[4.89,2.02,1.20,2.271,1.69,1.71],['275/45 R16','355/40 R19',16,19],'#ab1729','#17171b','#b69753',{lat:1.25,brake:1.25,down:160,downAt:250,front:.42}),
 car(5,'HXN06','Porsche','保时捷 917KH ZAMAC · NFT','917KH',1970,'4.9 L 水平对置十二缸','中置后驱','RWD',5,600,580,800,3.2,340,6200,8300,8600,[4.12,1.98,1.017,2.24,1.62,1.62],['275/45 R15','335/50 R15',15,15],'#c3c4c5','#17191b','#121315',{lat:1.22,brake:1.24,down:55,downAt:250,front:.44})
];
const labels=['NFT 88 紫电越野','NFT 铜色黑纹 Chevelle','NFT 13 蓝焰 Demon','NFT 55 翠绿 Valhalla','NFT 78 赤红耐力','NFT 1 裸锌银 917KH'];
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'NFT'+c.id,finishes:[
 {name:labels[i],ink:c.paint,paint:c.paint,coat:i===5?[0,.32,.31,0]:[0,.14,.11,0],art:1},
 {name:labels[i]+' · 素面模拟',ink:c.paint,paint:c.paint,coat:[0,.13,.12,0]},
 {name:labels[i]+' · 钛灰模拟',ink:'#77797b',paint:'#77797b',coat:[0,.13,.16,0]},
 {name:labels[i]+' · 曜黑模拟',ink:'#242629',paint:'#242629',coat:[0,.13,.15,0],art:1}
]}]));
const W='#f8f6ed',K='#13171a',O='#e87e26',R='#bd212a',B='#298bbb',T='#28b5b7',G='#b6cf47';
export const ART={
 'nft-hww85':[({fill,line,word,both,top,tail})=>{
 both(()=>{fill('#71513a',[-2.52,1.27],[2.52,1.27],[2.52,1.62],[-2.52,1.62]);for(const y of [1.25,1.64])line(W,.021,[-2.6,y],[2.6,y]);line('#dfab74',.024,[-2.5,1.44],[2.4,1.44]);for(let j=0;j<5;j++)line(j%2?'#a68150':'#795438',.008,[-2.45,1.31+j*.05],[-1.6,1.33+j*.05],[-.45,1.31+j*.05],[.8,1.33+j*.05],[2.45,1.31+j*.05]);fill(W,[-.92,1.27],[-.22,1.27],[-.35,1.67],[-1.03,1.67]);line(O,.042,[-.25,1.27],[-.39,1.67]);line(T,.042,[-.15,1.27],[-.29,1.67]);word('88',-.61,1.47,.21,'#77563e');word('Jeep',.20,1.47,.11,W);word('BAJA BLAZERS',1.33,1.46,.043,W,{slant:1});});
 top(()=>{fill(W,[-1.07,-.81],[1.58,-.81],[1.58,.81],[-1.07,.81]);for(const [col,x] of [[O,.22],[T,.31]])line(col,.075,[-2.45,x],[1.58,x]);word('88',.2,0,.30,'#795c42',{turn:Math.PI/2});});
 tail(()=>word('JEEP',0,1.53,.075,W));
 }],
 'nft-hww87':[({fill,line,word,both,top,tail})=>{
 both(()=>{fill(K,[-2.65,.18],[2.65,.18],[2.65,.52],[1.6,.56],[.9,.62],[-.9,.48],[-1.7,.72],[-2.65,.55]);line(W,.023,[-2.6,.57],[-1.7,.74],[-.92,.5],[.9,.64],[1.6,.58],[2.6,.54]);line(W,.025,[-2.6,.69],[-1.72,.84],[-.91,.63],[.73,.77],[2.58,.68]);word('SS',-.1,.42,.105,W,{slant:1});word('HWNFTG',.58,.35,.038,W);});
 top(()=>{for(const x of [-.26,.26]){fill(K,[-2.48,x-.19],[-.85,x-.19],[-.85,x+.19],[-2.48,x+.19]);line(W,.015,[-2.48,x-.205],[-.86,x-.205]);line(W,.015,[-2.48,x+.205],[-.86,x+.205]);}fill(K,[-.28,-.57],[.95,-.57],[.95,.57],[-.28,.57]);});
 tail(()=>word('Chevelle',0,.78,.048,W,{slant:1}));
 }],
 'nft-hww83':[({fill,line,word,both,top,tail})=>{
 both(()=>{for(let j=0;j<4;j++){let y=.28+j*.13;line('#324f9d',.035,[-2.34,y],[-1.55,y+.10],[-.72,y-.04],[-.92,y+.1],[.25,y+.03],[1.4,y+.17]);line('#cf4a4f',.010,[-2.34,y+.015],[-1.55,y+.11],[-.72,y-.03],[-.92,y+.11],[.25,y+.04],[1.4,y+.18]);}word('13',-.17,.56,.33,R,{slant:1});word('13',-.17,.56,.29,'#254da5',{slant:1});word('SPEED DEMONS',.84,.82,.075,R,{slant:1});word('HOT WHEELS',-1.22,.78,.054,R,{slant:1});word('HWNFTG',.35,.30,.034,R);});
 top(()=>{for(const x of [-.16,.16])line(R,.039,[-2.44,x],[-1.08,x]);word('SRT',-1.34,0,.075,R,{turn:Math.PI/2});});tail(()=>word('DODGE',0,.82,.069,R));
 }],
 'nft-hww84':[({fill,line,word,both,top,tail})=>{
 both(()=>{fill(K,[-.93,.16],[1.15,.16],[.87,.30],[.32,.60],[-.11,.64],[-.84,.52],[-1.12,.37]);line(G,.052,[-1.12,.38],[-.84,.54],[-.11,.65],[.30,.63],[.87,.31],[1.15,.18]);word('55',-.20,.425,.156,'#d9dcd9',{slant:1,squash:1.60});line(K,.013,[-.49,.431],[.097,.431]);word('HOT WHEELS',-.85,.275,.029,W,{slant:1});});
 top(()=>{for(const x of [-1,1])line(G,.033,[-2.24,.11*x],[-2.07,.51*x],[-1.53,.56*x],[-1.18,.25*x],[-1.0,.21*x]);});
 }],
 'nft-hww86':[({fill,line,word,both,top,tail})=>{
 both(()=>{line(W,.055,[-2.45,.53],[-1.5,.57],[-.4,.63],[.65,.78],[1.45,.87],[2.43,.82]);line(W,.13,[.72,.30],[.9,.54],[1.23,.82],[1.62,.85],[2.08,.53]);fill(W,[-.24,.36],[.24,.36],[.24,.71],[-.24,.71]);word('78',0,.535,.20,K,{slant:1});word('PORSCHE',-.80,.79,.06,W);word('HWNFTG',1.79,.55,.055,W);word('Zink',-.50,.6,.047,W);});
 top(()=>{fill(W,[-1.97,-.25],[-1.43,-.25],[-1.43,.25],[-1.97,.25]);word('78',-1.70,0,.27,K,{turn:Math.PI/2});for(const x of [-.40,.40])line(W,.035,[-2.50,x],[-1.14,x]);fill(K,[-.33,-.53],[.48,-.53],[.48,.53],[-.33,.53]);});
 tail(()=>word('PORSCHE',0,.65,.08,W));
 }],
 'nft-hxn06':[({fill,line,word,disc,both,top,tail})=>{
 both(()=>{fill(K,[-2.10,.31],[2.10,.31],[2.10,.59],[-2.10,.59]);fill(B,[-2.1,.34],[2.1,.34],[2.1,.52],[-2.1,.52]);for(let j=0;j<6;j++)line(O,.035,[.5+j*.17,.37],[.67+j*.17,.52]);line(O,.025,[-2.1,.55],[2.1,.55]);disc(W,-.16,.55,.17);word('1',-.16,.55,.21,K);word('HWNFTG',-1.13,.24,.038,K);});
 top(()=>{fill(K,[-2.25,-.36],[-.72,-.36],[-.72,.36],[-2.25,.36]);for(const [col,x] of [[B,-.12],[O,.02],[B,.16]])line(col,.08,[-2.24,x],[-.72,x]);disc(W,-1.2,0,.19);word('1',-1.2,0,.23,K,{turn:Math.PI/2});});
 tail(()=>word('PORSCHE',0,.65,.043,K));
 }]
};
