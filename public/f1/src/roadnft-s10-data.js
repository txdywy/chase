// Virtual Garage Series 10, physical redemption 2025. Figures/dimensions below
// are simulator targets approximating the full-size vehicle and styling; not toy dimensions.
const sourceBase='https://warmwheels.com/hw/';
const sources=[
 ['94 Audi Avant RS2','94-audi-avant-rs2/spectraflame-laser-red-2025-rr10spm'],
 ['Nissan Skyline GT-R (BCNR33)','nissan-skyline-gt-r-bcnr33/spectraflame-black-2025-rr5spm'],
 ['Cupra e-Racer','cupra-e-racer/spectraflame-dark-blue-2025-rr10spm'],
 ['70 Dodge Charger R/T','70-dodge-charger-r-t/zamac-2025-radial']
];
const D=(length,width,height,wheelbase,trackF,trackR)=>({length,width,height,wheelbase,trackF,trackR}),T=(front,rear,rimF,rimR)=>({front,rear,rimF,rimR});
const mk=(i,sku,code,name,short,make,year,paint,trim,wheel,dims,tyres,p)=>({key:'nft-'+sku.toLowerCase(),id:949+i,code,name:name+' · NFT',short,make:make+' · Hot Wheels NFT',year,series:'NFT 限定',collection:'VIRTUAL GARAGE / SERIES 10 · '+sku+' (2025)',estimated:true,ratios:null,paint,trim,wheel,dims,tyres,engine:p[0],layout:p[1],gearbox:p[2],drive:p[3],gears:p[4],shift:p[5],ps:p[6],kw:Math.round(p[6]*.7355),nm:p[7],kg:p[8],zero100:p[9],vmax:p[10],rpm:{torque:[p[11],p[11]],power:[p[12],p[12]]},est:{redline:p[13],lat:p[14],brake:p[15],down:p[16],downAt:250,front:p[17],...(i===2?{cda:.92}:{})},sources:[['实体 '+sources[i][0]+'（实物照片、SKU、漆面与轮圈）',sourceBase+sources[i][1]],['实物正反面照片','https://www.hwcgarage.com/en/vehicle/'+['hw-94-audi-avant-rs2-2025-rouge-jgl67','nissan-skyline-gt-r-2025-noir-jhg80','cupra-e-racer-2025-bleu-jgl65','70-dodge-charger-rt-2025-argent-hxn10'][i]],['实体兑换系列目录','https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2117']]});
export const CARS=[
 mk(0,'JGL67','RS2','奥迪 Avant RS2','Avant RS2','Audi',1994,'#c7192b','#18191d','#74777c',D(4.54,1.77,1.40,2.61,1.50,1.50),T('245/40 R17','245/40 R17',17,17),['2.2 L 涡轮增压直五','前置四驱','6 速手动','AWD',6,.21,315,410,1595,4.8,262,3000,6500,6800,.99,1.04,0,.59]),
 mk(1,'JHG80','R33','日产 Skyline GT-R R33','GT-R R33','Nissan',1995,'#24252b','#17171b','#f2eee7',D(4.70,1.80,1.36,2.72,1.55,1.55),T('245/45 R17','245/45 R17',17,17),['2.6 L 双涡轮直六','前置四驱','5 速手动','AWD',5,.21,280,368,1540,5.3,250,4400,6800,7300,1.02,1.05,30,.54]),
 mk(2,'JGL65','CER','Cupra e-Racer','e-Racer','Cupra',2018,'#23366b','#17191d','#9d7446',D(4.55,2.048,1.42,2.64,1.64,1.64),T('265/35 R18','275/35 R18',18,18),['四电机纯电 680 PS（仿真）','电动后驱','固定减速比（扭矩曲线近似）','RWD',1,.02,680,1370,1700,3.4,272,1800,6000,6800,1.20,1.26,180,.47]),
 mk(3,'HXN10','C70','道奇 Charger R/T','Charger R/T 70','Dodge',1970,'#c8cacc','#155c9e','#51565d',D(5.27,1.95,1.36,2.97,1.58,1.58),T('245/45 R17','295/40 R17',17,17),['机械增压 V8（游戏估计）','前置后驱','4 速手动','RWD',4,.23,470,680,1720,5.7,245,3000,5800,6500,.93,.95,0,.57])
];
CARS[1].sources.push(['JHG80 实物前后侧五视角','https://findmyhw.com/en/diecast-hot-wheels/nissan-skyline-gt-r-JHG80_1']);
// First = actual release. Remaining alternate finishes labelled simulation, not NFT releases.
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'S10-'+['01','14','26','38'][i],finishes:[
 {name:['NFT 激光红 RS2','NFT 黑曜痛车 R33','NFT 深蓝 e-Racer','NFT 裸锌银 Charger'][i],paint:c.paint,ink:c.paint,coat:i===3?[.2,.03,.20,0]:[0,.12,.12,0],art:1},
 {name:c.short+' 原色无移印模拟',paint:c.paint,ink:c.paint,coat:i===3?[.2,.03,.20,0]:[0,.14,.12,0]},
 {name:c.short+' 冰灰模拟',paint:'#8d99a2',ink:'#8d99a2',coat:[.2,.15,.15,0]},
 {name:c.short+' 夜色模拟',paint:'#343041',ink:'#343041',coat:[0,.12,.15,0],art:1}
]}]));
const pixel10=(fill,z,y,w,h,color)=>{const glyph=['01001110','11011011','01011011','01011011','11101110'];for(let j=0;j<5;j++)for(let k=0;k<8;k++)if(glyph[j][k]==='1'){const x=z+(k-4)*w/8,Y=y+(2-j)*h/5;fill(color,[x,Y],[x+w/8,Y],[x+w/8,Y+h/5],[x,Y+h/5]);}};
const W='#f4f2e9',K='#171c21',G='#b99d6c',S='#a1a8ad',O='#ed632c',BLUE='#145c9c',PINK='#d86caa',PALE='#f0c8bc';
export const ART={
 'nft-jgl67':[({fill,line,word,both,top,tail,disc})=>{
   both(()=>{
    fill(W,[-.05,.50],[.37,.50],[.65,.88],[.22,.88]);fill(S,[.30,.31],[.66,.31],[1.04,.88],[.68,.88]);
    pixel10(fill,-.48,.53,.26,.20,W);
    word('Audi quattro',.17,.31,.067,W,{slant:1});word('HOT WHEELS',-.43,.73,.03,W,{slant:1});
    for(let i=0;i<4;i++)disc(W,.19+i*.055,.59,.035);
   });
   top(()=>{
    for(const z of [-2.0,.65]){fill(W,[z,-.62],[z+.80,-.62],[z+.5,-.18]);fill(W,[z,.62],[z+.80,.62],[z+.5,.18]);for(let i=0;i<6;i++)for(let j=0;j<5;j++)disc(W,z+.10+i*.11,-.22+j*.11,.014);}
    pixel10((c,...pts)=>fill(c,...pts.map(([x,y])=>[-y+.15,x])),0,0,.35,.27,W);word('HWVG',-1.32,0,.062,W,{turn:Math.PI/2});
   });
   tail(()=>word('RS2',.42,.75,.06,W));
 }],
 'nft-jhg80':[({fill,line,word,both,top,tail,disc})=>{
  // Reconstructed vector livery from the exact JHG80 die-cast side photo.
  // Work in the measured side-photo coordinate frame; the printed artwork
  // follows the body atlas, with no photo of the background baked into it.
  const Z=x=>1.265-(x-245)/270,Y=y=>(345-y)/270;
  const pts=a=>a.map((v,i)=>i%2?Y(v):Z(v));
  const P=(c,...p)=>fill(c,...p.map(pts)),L=(c,w,...p)=>line(c,w/270,...p.map(pts));
  const D=(c,x,y,r)=>disc(c,Z(x),Y(y),r/270),T=(t,x,y,h,c,o={})=>word(t,Z(x),Y(y),h/270,c,o);
  const edge='#311b33',hair='#d980af',pink='#f5a9ce',hi='#ffd1e6',shade='#9f4976',skin='#efd0b1';
  both(()=>{
   // Blue magazine-like strip, fast cyan/white sweeps and narrow pink borders.
   P('#142836',[67,143],[149,127,221,129,285,137],[379,117],[793,120],[808,255],[383,297],[295,252],[82,190]);
   P('#19718d',[61,141],[119,134,187,149,245,142],[300,133,375,137,436,151],[405,160,351,166,295,158],[246,150,186,167,143,161],[93,158]);
   P('#a3dbee',[94,167],[153,160,199,155,260,172],[322,186,380,181,424,162],[380,190,333,194,277,184],[203,170,151,180,94,167]);
   L('#f3e9ed',4,[129,172],[203,163,267,175,337,190],[394,185]);
   P('#17202e',[561,116],[791,116],[799,221],[560,235]);
   L('#db84ab',4,[541,214],[797,219],[1100,207]);
   L('#308a9c',7,[521,263],[777,270],[859,251]);
   L('#e0afc6',3,[354,279],[794,284],[832,262]);
   P('#e7acc9',[344,282],[392,272,430,277,491,278],[541,290,579,264,614,262],[649,271,687,277,716,273],[769,264,796,272,821,275],[814,299],[348,305]);
   P('#f4d0dc',[375,285],[427,291,459,279,492,292],[537,303,568,272,613,281],[661,299,704,282,739,292],[785,278,805,286,810,300],[375,306]);
   // Swept pink hair: long overlapping curved strands behind a three-quarter
   // portrait, instead of the former oversized generic round-headed cartoon.
   P(edge,[244,108],[291,100,341,117,382,106],[419,101,447,105,471,112],[503,97,536,110,551,129],[570,146,564,177,551,194],[572,216,532,234,464,235],[416,221,365,229,335,207],[310,186,288,190,263,175],[291,169,306,166,336,177],[316,155,280,154,240,149],[282,143,269,126,237,126],[244,108]);
   P(hair,[249,112],[288,108,334,126,379,111],[404,106,447,106,469,119],[497,112,530,116,547,137],[564,157,549,185,540,199],[533,216,507,228,470,223],[433,213,391,222,351,201],[332,186,298,185,275,175],[294,175,321,169,344,179],[332,145,267,147,247,129],[282,136,281,119,249,112]);
   P('#f09fc9',[255,112],[301,111,343,126,385,114],[417,110,440,110,457,118],[421,135,402,146,380,148],[354,151,331,142,309,141],[285,132,267,128,255,112]);
   P(shade,[286,142],[330,152,370,160,399,142],[426,129,442,123,461,126],[441,153,413,171,379,174],[353,170,315,161,286,142]);
   P('#f3b0d0',[270,169],[306,158,337,174,365,187],[392,202,427,195,439,177],[441,199,426,209,395,214],[365,213,331,189,303,185],[289,183,281,176,270,169]);
   P('#c85c99',[313,180],[348,193,378,211,407,205],[433,202,448,189,452,171],[463,200,447,216,418,224],[380,226,349,207,313,180]);
   for(let k=0;k<7;k++)L(k%2?hi:'#6f315e',2.2,[256+k*5,112+k*4],[305+k*4,116+k*4,345+k*4,136+k*3,384+k*2,123+k*6],[420+k*2,112+k*4,439+k*2,126+k*3,462,132+k*4]);
   for(let k=0;k<5;k++)L(k%2?hi:'#763762',2.0,[281+k*5,174+k*2],[321,171+k*4,369,203+k*2,408,208+k*2],[435,207,444,194,454,177]);
   // Shoulder and white sailor-like collar over pink floral garment.
   P(edge,[345,298],[351,257,367,229,411,217],[443,210,471,205,504,219],[542,230,564,268,576,307],[348,306]);
   P('#eaa3bd',[349,299],[359,258,379,233,409,229],[434,221,457,220,481,234],[509,249,545,280,556,303],[350,306]);
   P('#f4ede5',[395,222],[426,211,447,205,475,217],[484,235,497,254,530,269],[517,282,493,276,463,255],[436,231,413,222,395,222]);
   P('#222431',[424,216],[442,208],[479,235],[530,269],[510,278],[471,251],[447,231]);
   P('#e9dcd4',[433,224],[447,220],[494,263],[507,266],[490,270],[457,240]);
   // Narrow face, offset chin and angular manga features. Individual eyes,
   // eyeliner and bangs are intentionally different and face the front.
   P(edge,[461,126],[479,110,520,108,542,135],[563,154,565,180,550,196],[539,210,517,218,497,208],[477,201,465,185,461,163],[454,148,454,137,461,126]);
   P(skin,[469,130],[485,116,520,115,539,138],[552,153,555,173,548,184],[545,188],[552,193],[541,198],[525,207,516,215,513,215],[504,210,495,204,492,201],[479,192,467,181,466,162],[462,149,464,138,469,130]);
   P('#d6a88d',[488,194],[506,201,526,205,541,197],[528,209,514,213,497,205]);
   // Hairline with asymmetrical pointed fringe and a long right-side lock.
   P(edge,[449,111],[471,102,514,105,538,120],[562,137,569,159,557,189],[542,206],[545,169],[539,150],[531,161],[526,143],[514,161],[510,144],[504,162],[496,145],[487,161],[482,145],[473,159],[469,143],[461,150],[455,184],[443,199],[439,162,442,125,449,111]);
   P(hair,[452,113],[476,106,512,109,535,123],[557,137,562,157,551,184],[545,193],[546,166],[539,143],[529,155],[525,137],[513,155],[508,138],[502,157],[496,139],[486,155],[481,139],[472,153],[468,138],[459,145],[452,177],[445,191],[443,151,446,125,452,113]);
   for(let k=0;k<5;k++)L(k%2?hi:shade,2,[458+k*12,115],[453+k*12,130,466+k*12,141,463+k*12,150]);
   L('#fff0ed',3,[474,128],[482,124],[490,129],[500,125],[508,129],[518,126]);
   // Left eye larger, right eye compressed by perspective; dark irises with
   // two highlights and tiny lower lashes, no identical button eyes.
   P('#26202a',[478,171],[484,165,495,164,503,168],[507,173,501,181,491,182],[482,181,479,176,478,171]);
   P('#fff4de',[482,172],[488,167,497,168,500,171],[502,176,498,179,490,179],[485,178,482,176,482,172]);
   D('#625847',493,173,4.0);D('#1d1820',493,173,2.8);D('#fff6e9',491,171,1.5);
   P('#29212b',[521,165],[528,159,538,160,543,165],[544,170,538,175,531,175],[524,173,522,170,521,165]);
   P('#fff4de',[525,166],[531,162,537,163,540,166],[540,170,534,172,531,172],[527,171,525,168,525,166]);
   D('#675947',533,167,3.3);D('#211a1c',533,167,2.1);D('#fff6e9',531,165,1.2);
   L(edge,2.2,[477,167],[489,163],[501,166]);L(edge,1.9,[521,162],[533,159],[541,163]);
   L('#a9776c',1.6,[518,180],[521,188],[525,187]);L('#a96372',1.8,[513,199],[520,201],[526,198]);
   P('#efc4bd',[477,190],[486,187],[490,193],[480,194]);
   // Exact black over-ear headset and small pale face trim at hairline.
   P('#141924',[416,116],[431,111,447,123,450,143],[456,164,451,184,443,194],[431,203,420,194,416,182],[412,154,414,135,416,116]);
   P('#384859',[423,131],[435,124,444,145,446,158],[447,175,441,188,432,187],[422,182,419,155,423,131]);
   L('#e8e7ed',4,[425,122],[437,135],[440,150],[436,173]);L('#10131b',3,[448,176],[460,189],[474,190]);
   // Cherry blossoms, warm pink accents and white petal motifs across skirt.
   const bloom=(x,y,r,c)=>{for(let k=0;k<5;k++){const t=k*Math.PI*2/5-.9;D(c,x+Math.cos(t)*r*.70,y+Math.sin(t)*r*.70,r*.47);}D('#d28da9',x,y,r*.20);};
   for(const [x,y,r,c] of [[337,217,13,'#f5bdd9'],[356,230,17,'#ee8fb8'],[378,218,14,'#f9d1df'],[373,257,10,'#f0b1cd'],[406,270,13,'#f8c2d8'],[430,291,13,'#ed8fbc'],[467,287,15,'#f5c6da'],[500,296,10,'#f8d4df'],[523,278,15,'#ed9ac7'],[456,244,9,'#fff0df'],[544,245,16,'#f5dce7'],[572,227,13,'#fbf5e9'],[612,256,24,'#f6e8eb'],[650,280,14,'#f6c0d6'],[672,242,12,'#efe3d9'],[722,258,18,'#f0bed7'],[759,248,11,'#f8f0e9'],[206,131,9,'#f7f1ea'],[151,140,6,'#f5efe9']])bloom(x,y,r,c);
   // The actual large wordmark and #27 are in the front part of the door.
   P('#f2f2ed',[720,159],[785,159],[785,207],[720,207]);T('27',752,184,39,'#11171d',{slant:0});T('HWVG',752,145,15,W);
   T('ホットホイール',639,161,15,'#cce4ef',{slant:1,squash:1.04});T('HWRT',637,190,25,'#e98ab9',{slant:1,squash:1.08});T('HWRT',638,187,22,W,{slant:1,squash:1.08});
   P(W,[572,130],[618,119,660,117,697,133],[711,143],[705,145],[690,134],[640,127,599,128,572,130]);
   P(W,[813,154],[851,151,874,155,891,164],[870,177,840,171,813,154]);T('HOT WHEELS',853,162,8,K,{slant:1});
   T('HWGRFX',842,201,11,'#dc80a8',{slant:1});
   T('drift',94,195,20,W,{slant:1});T('CHAMPION',99,214,10,W,{slant:1});
   L('#ca739c',4,[1090,212],[1160,212],[1181,237],[1090,238]);T('RT',1130,225,13,W,{slant:1});
  });
  top(()=>{
   // Visible hood graphics (no false large white racing number).
   for(const x of [-1,1]){line('#bc679a',.030,[-2.20,x*.43],[-1.82,x*.37],[-1.05,x*.20]);line('#6fa4b6',.018,[-2.16,x*.49],[-1.85,x*.43],[-1.38,x*.37]);}
   word('HWRT',-1.20,0,.13,'#e9b1cf',{turn:Math.PI/2,slant:1});word('HWVG',-1.65,0,.052,W,{turn:Math.PI/2});word('HOT WHEELS',-1.95,0,.045,W,{turn:Math.PI/2,slant:1});
   for(const x of [-1,1])line('#9a5981',.016,[.02,x*.26],[.52,x*.35],[.93,x*.38]);
  });
  // The molded black plate and small gold inscription are geometry.
 }],
 'nft-jgl65':[({fill,line,word,both,top,tail})=>{
  both(()=>{
   for(let i=0;i<10;i++){let x=-.18+i*.115;fill(i<5?G:W,[x-.42,.22],[x-.32,.22],[x+.16,.86],[x+.06,.86]);}
   fill(W,[-.78,.27],[-.49,.27],[-.49,.50],[-.78,.50]);word('2',-.635,.385,.15,G,{slant:1});
   word('e-RACER',.42,.42,.055,W,{slant:1});
   line(G,.018,[-.90,.70],[.68,.82],[1.12,.77]);
  });
  top(()=>{
   fill(W,[-1.79,-.18],[-1.40,-.18],[-1.40,.18],[-1.79,.18]);
   word('2',-1.58,0,.21,K,{turn:Math.PI/2});word('HWVG',-1.87,0,.075,G,{turn:Math.PI/2});word('HOT WHEELS',-1.20,0,.055,W,{turn:Math.PI/2});
   for(const s of [-1,1])line(G,.055,[-2.1,s*.64],[-1.37,s*.40],[-.85,s*.42]);
  });
  tail(()=>word('CUPRA',0,.74,.06,G));
 }],
 'nft-hxn10':[({fill,line,word,both,top,tail})=>{
  both(()=>{
   fill(BLUE,[-1.15,.28],[2.26,.31],[2.26,.68],[1.38,.57],[.46,.40],[-1.15,.39]);line(O,.06,[-1.15,.43],[.52,.54],[2.2,.69]);
   word('DODGE',.14,.71,.09,K,{slant:1});word('Charger',.22,.48,.245,BLUE,{slant:1});word('Charger',.22,.48,.225,O,{slant:1});word('SPEED DEMONS',.02,.27,.049,W,{slant:1});word('HWVG',1.75,.72,.065,BLUE);
  });
  top(()=>{for(const s of [-1,1]){fill(BLUE,[-2.7,s*.11],[2.55,s*.11],[2.55,s*.26],[-2.7,s*.26]);fill(O,[-2.7,s*.28],[2.55,s*.28],[2.55,s*.345],[-2.7,s*.345]);}});
  tail(()=>{fill(K,[-.19,.43],[.19,.43],[.19,.57],[-.19,.57]);word('HWVG68',0,.50,.05,W);});
 }]
};
