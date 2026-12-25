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
 mk(1,'JHG80','R33','日产 Skyline GT-R R33','GT-R R33','Nissan',1995,'#36373e','#17171b','#f2eee7',D(4.70,1.80,1.36,2.72,1.55,1.55),T('245/45 R17','245/45 R17',17,17),['2.6 L 双涡轮直六','前置四驱','5 速手动','AWD',5,.21,280,368,1540,5.3,250,4400,6800,7300,1.02,1.05,30,.54]),
 mk(2,'JGL65','CER','Cupra e-Racer','e-Racer','Cupra',2018,'#23366b','#17191d','#9d7446',D(4.55,2.048,1.42,2.64,1.64,1.64),T('265/35 R18','275/35 R18',18,18),['四电机纯电 680 PS（仿真）','电动后驱','固定减速比（扭矩曲线近似）','RWD',1,.02,680,1370,1700,3.4,272,1800,6000,6800,1.20,1.26,180,.47]),
 mk(3,'HXN10','C70','道奇 Charger R/T','Charger R/T 70','Dodge',1970,'#c8cacc','#155c9e','#51565d',D(5.27,1.95,1.36,2.97,1.58,1.58),T('245/45 R17','295/40 R17',17,17),['机械增压 V8（游戏估计）','前置后驱','4 速手动','RWD',4,.23,470,680,1720,5.7,245,3000,5800,6500,.93,.95,0,.57])
];
// First = actual release. Remaining alternate finishes labelled simulation, not NFT releases.
CARS.find(c=>c.id===950).sources.push(['实物照片','https://www.hwcgarage.com/en/vehicle/nissan-skyline-gt-r-2025-noir-jhg80']);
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
    // Hand-drawn anime bust in the itasha motif, no downloaded prints.
    both(()=>{
     fill('#223957',[-1.01,.179],[1.2,.207],[1.24,.802],[-.797,.783]);
     line('#e590bb',.016,[-1.922,.421],[-1.816,.509],[-1.712,.529]);
     line('#eca2c7',.022,[-.938,.347],[-.643,.374],[.506,.286],[1.062,.393]);
     line('#a9daee',.016,[-.847,.756],[.357,.814],[1.115,.796]);
     for(let k=0;k<5;k++)fill(k%2?'#d989b4':'#f2bbd7',[.08,.70-k*.045],[.48,.78-k*.045,.85,.73-k*.045,1.21,.79-k*.045],[1.02,.57-k*.045,.67,.55-k*.045,.43,.63-k*.045],[.21,.56-k*.045]);
     for(let i=0;i<3;i++){
      const h=.65-i*.066;
      line(i===1?'#763755':'#ffdeea',.019,[.238,h],[.523,h+.064,.788,h-.153,1.093,h+.073]);
     }
     // Flowing pink hair and shaded, outlined manga-style face.
     fill('#422b41',[-.52,.28],[-.55,.60,-.37,.85,-.06,.85],[.28,.85,.48,.65,.39,.34],[.29,.24],[.15,.32],[-.24,.22]);
     fill('#e2a1c1',[-.47,.30],[-.50,.60,-.30,.82,-.04,.826],[.22,.825,.41,.64,.34,.36],[.25,.25],[.11,.34],[-.26,.27]);
     for(let i=0;i<5;i++)line(i%2?'#f6cfe3':'#b66a95',.013,[-.42+i*.025,.31],[-.50+i*.06,.52,-.37+i*.06,.75,-.10+i*.075,.80]);
     fill('#352536',[-.31,.48],[-.34,.66,-.23,.80,-.035,.762],[.16,.76,.30,.64,.28,.48],[.23,.40,.10,.36,.01,.35],[-.12,.39,-.24,.42,-.31,.48]);
     fill(PALE,[-.286,.48],[-.30,.64,-.21,.753,-.036,.747],[.15,.745,.282,.62,.259,.48],[.218,.414,.101,.376,.012,.369],[-.096,.407,-.222,.426,-.286,.48]);
     fill('#e0a2bc',[-.29,.63],[-.33,.77,-.22,.816,-.037,.813],[.10,.82,.27,.71,.30,.62],[.25,.65],[.20,.62],[.166,.69],[.115,.60],[.065,.71],[.015,.59],[-.035,.70],[-.09,.60],[-.14,.71],[-.21,.64],[-.25,.68]);
     for(const x of [-.145,.137]){
      fill('#342236',[x-.083,.564],[x-.03,.601,x+.055,.600,x+.084,.552],[x+.036,.497,x-.04,.501,x-.065,.522],[x-.083,.564]);
      fill(W,[x-.071,.557],[x-.025,.579,x+.047,.582,x+.067,.55],[x+.034,.513,x-.037,.514,x-.060,.532]);
      disc('#8a597f',x,.55,.033);disc(K,x,.551,.021);disc(W,x-.011,.564,.010);disc(W,x+.008,.534,.006);
      line('#3c2a3b',.009,[x-.065,.614],[x+.026,.628],[x+.061,.615]);
     }
     fill('#d48f92',[-.021,.486],[.007,.452],[.024,.471]);line('#bc737e',.009,[-.050,.424],[-.008,.414,.04,.416,.063,.429]);
     fill('#1a2039',[-.24,.29],[-.10,.39],[.11,.39],[.30,.28],[.35,.18],[-.38,.18]);
     fill(W,[-.09,.38],[.02,.28],[.14,.39],[.10,.29],[.04,.22],[-.03,.27]);
     line(W,.018,[.36,.74],[.67,.68],[1.09,.59]);fill(W,[-1.02,.42],[-.73,.42],[-.73,.64],[-1.02,.64]);word('27',-.875,.53,.105,K,{slant:1});word('HWVG',-.875,.69,.03,W,{slant:1});word('HWRT',-.512,.467,.064,W,{slant:1,squash:.9});word('ホットホイール',-.43,.58,.032,'#83c5ed',{slant:1});
     for(let j=0;j<9;j++){const x=-.916+j*.228,y=.265+(j%2)*.047,r=.039;for(let k=0;k<5;k++){const a=k*Math.PI*2/5;disc(W,x+r*Math.cos(a),y+r*Math.sin(a),r*.5);}disc('#d98eb6',x,y,.02);}
    });
    top(()=>{
     for(const k of [-1,1]){
      line('#dd93b4',.016,[-2.086,.287*k],[-1.654,.408*k],[-.936,.488*k]);
      line('#9cb3d4',.009,[-2.004,.325*k],[-1.556,.446*k],[-1.04,.506*k]);
     }
     word('HWRT',-1.633,0,.144,W,{turn:Math.PI/2,slant:1,squash:1.3});
     word('27',-1.279,0,.158,'#f6b6d1',{turn:Math.PI/2,slant:1});
    });
    tail(()=>{fill(W,[-.18,.34],[.18,.34],[.18,.47],[-.18,.47]);word('SEE YA',0,.405,.05,K);line(K,.011,[.11,.37],[.11,.42],[.13,.44]);});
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
