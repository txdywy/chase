// Hot Wheels NFT Garage Series 7 physical 2024 fulfillment castings.
// Performance and full-size styling are estimated from references; no
// scanned geometry or downloaded model assets are shipped.
const list='https://www.hwcgarage.com/en/series/virtual-garage-series-7-main-series';
function car(id,sku,code,name,short,brand,year,spec,dims,tyres,paint,wheel,src){
 const [ps,nm,kg,zero100,vmax,redline,gears,engine,layout,gearbox,drive,front,cda,lat,brake,down]=spec;
 const [length,width,height,wheelbase,trackF,trackR]=dims;
 const [f,r,rimF,rimR]=tyres;
 return {key:'nft-'+sku.toLowerCase(),sku,id,code,name:name+' · NFT',short,make:brand+' · Hot Wheels NFT',year,series:'NFT 限定',collection:'NFT GARAGE / SERIES 7 • '+sku+' (2024)',engine,layout,gearbox,drive,gears,shift:gears>5?.12:.21,
 estimated:true,ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,rpm:{torque:[Math.round(redline*.65),Math.round(redline*.65)],power:[Math.round(redline*.91),Math.round(redline*.91)]},ratios:null,dims:{length,width,height,wheelbase,trackF,trackR},tyres:{front:f,rear:r,rimF,rimR},
 est:{lat,brake,down,downAt:250,redline,front,cda},paint,trim:'#141618',wheel,sources:[['NFT Garage Series 7 实物完整目录',list],['实物图、涂装、车轮及款号','https://warmwheels.com/hw/'+src]]};
}
export const CARS=[
 car(932,'HWW89','AVN','兰博基尼 Aventador LP700-4','Aventador','Lamborghini',2011,[700,690,1575,2.9,350,8500,7,'6.5 L 自然吸气 V12','中置四驱','7 速 ISR','AWD',.43,.62,1.17,1.22,125],[4.78,2.03,1.14,2.92,1.72,1.70],['255/35 R19','335/30 R20',19,20],'#173a83','#c6a15a','lamborghini-aventador-lp-700-4/spectraflame-blu-astraeus-2023-mcrr'),
 car(933,'HWW88','ZNR','帕加尼 Zonda R','Zonda R','Pagani',2009,[750,710,1070,2.8,350,8500,6,'6.0 L AMG 自然吸气 V12','中置后驱','6 速序列式','RWD',.44,.70,1.36,1.42,420],[4.88,2.09,1.14,2.785,1.75,1.76],['265/35 R19','325/35 R20',19,20],'#a00d25','#17181b','pagani-zonda-r/spectraflame-rosso-dubai-2024'),
 car(934,'HWW92','DWN','日产 Datsun 510 旅行车 招财猫','Datsun Wagon','Datsun',1971,[150,165,1050,8.8,183,7000,5,'1.8 L 改装直列四缸','前置后驱','5 速手动','RWD',.53,.72,.91,.90,0],[4.15,1.64,1.36,2.60,1.35,1.38],['185/50 R15','215/55 R15',15,15],'#1d9d43','#c6a15a','71-datsun-bluebird-510-wagon/spectraflame-green-2024-rre'),
 car(935,'HWW90','PWN','道奇 Power Wagon 70','70 Power Wagon','Dodge',1970,[300,570,2350,9.3,170,5700,4,'426 HEMI 改装 V8','前置四驱','4 速手动','AWD',.53,1.25,.73,.76,0],[4.91,2.0,2.22,3.55,1.62,1.63],['285/75 R16','305/70 R16',16,16],'#176645','#efeee5','70-dodge-power-wagon/spectraflame-forest-green-2024-orrrprf'),
 car(936,'HWW91','96N','保时捷 962 耐力赛车','Porsche 962','Porsche',1984,[680,700,850,3.0,350,8200,5,'2.6 L 涡轮增压水平对置六缸','中置后驱','5 速序列式','RWD',.44,.59,1.41,1.48,390],[4.77,2.05,1.07,2.77,1.65,1.65],['275/35 R17','325/35 R19',17,19],'#ba7c13','#c4a258','porsche-962/spectraflame-gold-2024-rra'),
 car(937,'HXN07','GCN','GMC 64 Panel 厢式车 ZAMAC','64 GMC Panel','GMC',1964,[270,415,1770,8.8,190,6200,4,'改装 5.7 L V8','前置后驱','4 速手动','RWD',.55,.99,.86,.88,0],[4.96,1.98,1.83,3.04,1.63,1.63],['225/45 R18','255/50 R18',18,18],'#a6a5a1','#191b20','64-gmc-panel/zamac-2024-brr5sp')
];
CARS[0].sources.push(['Lamborghini Aventador LP 700-4 原型','https://www.lamborghini.com/en-en/history/aventador']);
CARS[1].sources.push(['Pagani · Zonda R','https://www.pagani.com/zonda-r/']);
CARS[4].sources.push(['Porsche · 962 C','https://www.porsche.com/international/accessoriesandservice/classic/models/962-c/']);
CARS[4].sources.push(['HWW91 实物多视角','https://www.hwcgarage.com/en/vehicle/porsche-962-2024-dore-hww91']);
CARS.find(c=>c.id===935).rpm={torque:[3400,3400],power:[4800,4800]};
// Wheelbases are full-size equivalents of approximate packaged side-photo
// axle-centre ratios, rather than claiming the real road-car specification.
const names=['NFT 星蓝金线','NFT 迪拜深红','NFT 翠绿招财猫','NFT 森林绿白顶','NFT 赛道亮金','NFT 裸锌橙纹'];
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'S7-'+c.id,finishes:[
 {name:names[i],paint:c.paint,ink:c.paint,coat:i===5?[0,.27,.20,0]:[0,.13,.10,0],art:1},
 {name:names[i]+' · 移印关闭',paint:c.paint,ink:c.paint,coat:[0,.13,.10,0]},
 {name:names[i]+' · 模拟银色',paint:'#acadb2',ink:'#acadb2',coat:[0,.16,.12,0]},
 {name:names[i]+' · 模拟夜色',paint:'#252d3e',ink:'#252d3e',coat:[0,.13,.12,0],art:1}
]}]));
const W='#f3efe3',K='#14151a',G='#cba351',R='#c72a2a',B='#284da6',T='#17824d',F='#dc9caa',O='#ed792c';
const hw=(word,x,y,h=.05,c=W)=>word('Hot Wheels',x,y,h,c,{slant:1,squash:.84});
const badge=(fill,z,x)=>{fill(G,[z-.045,x-.035],[z+.055,x-.032],[z+.072,x],[z+.055,x+.032],[z-.045,x+.035]);fill(K,[z-.033,x-.025],[z+.045,x-.022],[z+.058,x],[z+.044,x+.022],[z-.033,x+.025]);};
function cat({fill,line,disc},x,y,s){
 // Original small maneki-neko vector interpretation: pink ears, raised paw,
 // cream face, orange bib, golden oval koban; hand-stamped silhouette.
 const p=(a,b)=>[x+a*s,y+b*s],D=(c,a,b,r)=>disc(c,x+a*s,y+b*s,r*s);
 const shape=(c,...pts)=>fill(c,...pts.map(([a,b])=>p(a,b)));
 D(K,0,0,.29);D(W,0,0,.275);D(K,0,.38,.29);D(W,0,.38,.274);
 shape(K,[-.27,.53],[-.24,.78],[-.045,.60],[.045,.60],[.235,.78],[.27,.53]);shape(W,[-.247,.54],[-.22,.73],[-.06,.60],[.06,.60],[.218,.73],[.246,.54]);shape(F,[-.205,.58],[-.198,.67],[-.105,.588]);shape(F,[.115,.586],[.195,.67],[.218,.58]);
 D(K,-.095,.41,.026);D(K,.095,.41,.026);D(F,0,.34,.024);line(K,.012*s,p(-.045,.29),p(0,.31),p(.045,.29));
 D(W,-.245,.18,.102);D(K,-.32,.46,.12);D(W,-.32,.46,.105);line(K,.011*s,p(-.32,.44),p(-.34,.49));
 shape(R,[-.18,.19],[.18,.19],[.13,.10],[-.13,.10]);D(G,0,.11,.045);
 shape(G,[.1,-.16],[.2,-.16],[.24,.09],[.18,.16],[.10,.12]);D(W,-.12,-.23,.085);D(W,.13,-.23,.085);
}
function blossom(disc,x,y,r){
 for(let n=0;n<5;n++){const a=n*2*Math.PI/5;disc(F,x+r*.52*Math.cos(a),y+r*.52*Math.sin(a),r*.44);}disc('#fbdfa4',x,y,r*.20);
}
export const ART={
 'nft-hww89':[({fill,line,word,both,top,tail,flipped})=>{
  both(()=>{
   line(G,.025,[-1.18,.31],[-.90,.32],[-.71,.42],[-.60,.61],[.35,.71],[.70,.64],[1.03,.43],[1.22,.31],[1.62,.35]);
   line(G,.012,[-.91,.25],[.33,.24],[.62,.39],[.92,.48],[1.10,.37]);
   for(const [i,c] of [T,W,R].entries())fill(c,[-.69+i*.20,.23],[-.49+i*.20,.23],[-.49+i*.20,.28],[-.69+i*.20,.28]);
   word('63',-.33,.48,.22,G,{slant:1,squash:1.2});hw(word,-.73,.52,.033,G);word('NFTH',.87,.43,.05,G,{slant:1});
  });
  top(()=>{for(const x of [-.30,.30])line(G,.025,[-2.00,x],[-1.39,x*1.1],[-.79,x*1.4]);badge(fill,-1.82,0);word('HWNFTG',.08,0,.105,G,{turn:Math.PI/2});});
  tail(()=>word('Lamborghini',0,.59,.050,G,{slant:1}));
 }],
 'nft-hww88':[({fill,line,word,both,top,tail,sides})=>{
  both(()=>{fill(K,[-1.03,.22],[-.56,.31],[.36,.38],[.84,.54],[1.19,.55],[1.53,.38],[1.61,.19],[-1.03,.17]);
   line(G,.018,[-1.03,.21],[-.24,.30],[.45,.35],[1.05,.48],[1.53,.39]);line(W,.018,[-1.03,.245],[-.24,.335],[.45,.385],[1.05,.515],[1.53,.425]);
   word('Zonda R',.56,.26,.083,W,{slant:1});word('HWNFTG',-.46,.47,.042,W,{slant:1});hw(word,-.72,.37,.036,G);word('Horacio Pagani',1.01,.59,.045,G,{slant:1});
  });
  top(()=>{fill(K,[-2.13,-.135],[-2.13,.135],[-.81,.24],[-.62,.18],[-.62,-.18],[-.81,-.24]);for(const x of [-.18,.18])line(G,.024,[-2.13,x],[-.76,x*1.25]);for(const x of [-.22,.22])line(W,.013,[-2.12,x],[-.76,x*1.22]);
   fill(K,[1.62,-.92],[1.62,.92],[1.99,.92],[1.99,-.92]);word('PAGANI',1.81,0,.12,W,{squash:.91});});
 }],
 'nft-hww92':[({fill,line,word,disc,both,top,tail})=>{
  both(()=>{fill(K,[-.94,.30],[-.29,.30],[.09,.44],[.87,.44],[1.51,.53],[1.74,.42],[1.74,.24],[-.94,.19]);
   line(G,.019,[-.97,.23],[-.09,.31],[.87,.43],[1.71,.45]);line(W,.013,[-.91,.19],[1.73,.19]);
   cat({fill,line,disc},.20,.48,.64);for(const [z,y,r] of [[-.72,.56,.095],[-.42,.75,.11],[.62,.68,.084],[.83,.50,.07],[1.03,.77,.071],[1.38,.51,.09],[-.22,.22,.08]])blossom(disc,z,y,r);
   word('DATSUN',-.71,.31,.07,W,{slant:1});word('HWNFTG',-.56,.39,.036,W);word('510',1.43,.72,.076,W,{slant:1});
  });
  top(()=>{cat({fill,line,disc},-.10,0,.68);cat({fill,line,disc},-1.40,0,.41);for(const [z,x,r] of [[-1.78,.35,.07],[-1.74,-.46,.08],[-.48,.36,.10],[.27,-.45,.08],[.68,.48,.08],[1.11,-.35,.07]])blossom(disc,z,x,r);});
  tail(()=>word('510',.42,.75,.04,W));
 }],
 'nft-hww90':[({fill,line,word,disc,both,top,tail})=>{
  both(()=>{fill(W,[-1.8,.82],[-1.60,.88],[-.81,.89],[-.45,1.34],[-.23,1.34],[-.62,.83],[.19,.83],[.84,1.34],[1.03,1.34],[.44,.84],[1.54,.84],[1.48,.77],[-1.8,.77]);
   line(W,.027,[-2.0,1.38],[1.76,1.38]);line(W,.012,[-2.0,1.31],[1.76,1.31]);
   disc(K,-.10,1.10,.21);disc(W,-.10,1.10,.175);word('70',-.10,1.10,.17,K,{slant:1});
   word('HEMI',-1.48,1.26,.073,W,{slant:1});word('Dodge',1.37,1.28,.08,W,{slant:1});word('HWNFTG',1.4,1.17,.042,W);hw(word,.89,.99,.052,W);
  });top(()=>{for(const x of [-.64,.64]){line(W,.04,[-2.01,x],[-1.21,x]);word('426',-1.32,x,.10,W,{slant:1,turn:Math.PI/2});}});
  tail(()=>{fill(K,[-.24,.88],[.24,.88],[.24,1.04],[-.24,1.04]);word('HWNFTG',0,.96,.044,W);});
 }],
 'nft-hww91':[({fill,line,word,both,top,tail})=>{
  both(()=>{
   fill(W,[-.77,.20],[-.33,.39],[.59,.62],[.91,.59],[1.78,.56],[1.88,.24],[1.42,.16],[-.77,.16]);
   fill(B,[.06,.25],[.48,.39],[1.29,.54],[1.43,.48],[.17,.19]);fill(R,[.02,.19],[.52,.35],[1.49,.51],[1.59,.44],[.13,.15]);
   word('68',-.87,.44,.265,K,{squash:1.04});word('PORSCHE',.73,.44,.075,K,{slant:1});
   word('HW Racing Project',.62,.28,.047,K,{slant:1});
   hw(word,1.45,.42,.043,K);
  });top(()=>{
   fill(K,[-.63,-.50],[-.63,.50],[1.67,.58],[1.70,-.58]);
   fill(R,[.15,-.49],[1.31,-.59],[1.60,-.48],[1.45,-.26],[.40,-.18]);
   fill(R,[.15,.49],[1.31,.59],[1.60,.48],[1.45,.26],[.40,.18]);
   for(const x of [-.58,.58]){line(B,.08,[.64,x],[1.26,x]);line(W,.038,[.58,x*.81],[1.36,x*.81]);}
   fill(W,[-1.95,-.29],[-1.46,-.29],[-1.46,.29],[-1.95,.29]);word('68',-1.73,0,.26,K,{turn:Math.PI/2});badge(fill,-2.10,0);word('HWNFTG',-.03,0,.075,W,{turn:Math.PI/2});
   fill(K,[1.67,-.99],[1.67,.99],[2.08,.99],[2.08,-.99]);word('PORSCHE',1.83,0,.11,W,{turn:Math.PI/2});word('HWRT',1.29,.72,.065,W);word('HWRT',1.29,-.72,.065,W);
  });
 }],
 'nft-hxn07':[({fill,line,word,both,top,tail})=>{
  both(()=>{
   fill(K,[-1.20,.34],[-.75,.47],[.11,.49],[.75,.46],[1.65,.40],[1.58,.23],[-1.04,.24]);
   fill(O,[-1.39,.39],[-1.11,.43],[-.94,.40],[-.82,.34],[-.34,.32],[-.81,.30],[-1.03,.35],[-1.36,.31]);line(B,.02,[-1.30,.26],[1.55,.27]);line(O,.018,[-1.36,.53],[1.78,.53]);
   fill(K,[-.16,1.23],[-.16,1.55],[1.66,1.68],[1.66,1.23]);line(O,.025,[-.16,1.56],[1.63,1.69]);line(B,.014,[-.16,1.26],[1.65,1.26]);fill(O,[.19,1.31],[.63,1.34],[.65,1.57],[.19,1.52]);
   word('2',.41,1.45,.19,W,{slant:1});word('HWNFTG',.99,1.43,.075,W,{slant:1});hw(word,-.49,.59,.056,W);
  });top(()=>{fill(K,[-2.34,-.86],[-2.34,.86],[-1.04,.86],[-1.04,-.86]);for(const x of [-.65,.65]){line(B,.023,[-2.3,x],[-1.03,x]);line(O,.017,[-2.23,x*.91],[-1.14,x*.91]);}word('GMC',-1.62,0,.10,W,{turn:Math.PI/2});});
  tail(()=>{fill(K,[-.23,.39],[.23,.39],[.23,.53],[-.23,.53]);word('HWNFTG',0,.46,.043,W);});
 }]
};
