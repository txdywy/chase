// Physical 2022 NFT Garage Series 2 set. Colour/graphics follow official
// Mattel specifications and actual photographed packaged castings.
// HMY56 follows the physical collector/warmwheels SKU (one older catalog
// calls it HMY55). Fictional vehicle and nonpublic tuning values are estimates.
const official='https://community.creations.mattel.com/news/hot-wheels/public-news-stories/all-the-physical-cars-from-hot-wheels-nft-garage-drops-r2101/';
const source=(slug)=>[['Mattel 实体兑换车 · NFT Garage Series 2 规格',official],['实物照片、款号及涂装','https://warmwheels.com/hw/'+slug]];
const mk=(id,sku,code,name,short,brand,year,setup,shape,tyres,paint,wheel,slug)=>{
 const [ps,nm,kg,zero100,vmax,redline,gears,engine,layout,gearbox,front,cda]=setup;
 const [length,width,height,wheelbase,trackF,trackR]=shape;
 const [f,r,rimF,rimR]=tyres;
 return {key:'nft-'+sku.toLowerCase(),sku,id,code,name:name+' · NFT',short,make:brand+' · Hot Wheels NFT',year,series:'NFT 限定',collection:'NFT GARAGE / SERIES 2 • '+sku+' (2022)',estimated:true,
 engine,layout,gearbox,drive:'RWD',gears,shift:gears>4?.17:.23,ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,
 rpm:{torque:[Math.round(redline*.58),Math.round(redline*.58)],power:[Math.round(redline*.88),Math.round(redline*.88)]},ratios:null,
 dims:{length,width,height,wheelbase,trackF,trackR},tyres:{front:f,rear:r,rimF,rimR},est:{lat:1.02,brake:1.02,down:0,redline,front,cda},
 paint,trim:'#17181b',wheel,sources:source(slug)};
};
export const CARS=[
 mk(906,'HMY56','G2N','雪佛兰 Bel Air Gasser 55','55 Gasser','Chevrolet',1955,[760,949,1450,3.2,222,6800,4,'7.8 L 机械增压 V8','前置后驱','4 速手动',.51,1.04],[4.97,1.88,1.617,2.921,1.52,1.47],['165/80 R15','275/60 R15',15,15],'#ce5725','#b7784a','55-chevy-bel-air-gasser/spectraflame-rust-2022-rrww5sp'),
 mk(907,'HMY54','ART','Aristo Rat 鼠式改装车','Aristo Rat','Hot Wheels',2017,[430,610,1030,4.6,230,6500,5,'幻想车型 · 后置 V8','中后置后驱','5 速序列式',.39,1.12],[4.34,2.02,1.33,2.72,1.64,1.62],['205/45 R18','325/50 R18',18,18],'#11b3a3','#1b9d92','aristo-rat/spectraflame-aqua-green-2022-orddrr'),
 mk(908,'HMY52','OTT','Custom Otto 经典肌肉车','Custom Otto','Hot Wheels',2008,[430,580,1480,5.5,245,6500,4,'幻想车型 · V8','前置后驱','4 速手动',.55,.91],[4.60,1.98,1.33,2.51,1.66,1.67],['235/45 R18','285/45 R18',18,18],'#292e3c','#c78c73','custom-otto/spectraflame-black-2022'),
 mk(909,'HMY53','H2N','本田 S2000 钢蓝','S2000','Honda',2001,[240,208,1260,6.2,240,9000,6,'2.0 L 自然吸气直列四缸','前中置后驱','6 速手动',.49,.70],[4.28,1.93,1.23,2.4,1.555,1.545],['225/30 R20','265/30 R20',20,20],'#396cc4','#f3eee4','honda-s2000/spectraflame-blue-2022-rr10spm'),
 mk(910,'HMY51','C8N','雪佛兰 Corvette C8.R','Corvette C8.R','Chevrolet',2020,[500,650,1250,3.1,285,7500,6,'5.5 L 自然吸气 V8','中置后驱','6 速序列式',.43,.82],[4.63,2.04,1.20,2.72,1.72,1.74],['285/35 R18','325/35 R18',18,18],'#e6b52a','#151719','corvette-c8-r/spectraflame-yellow-gold-2022')
];
CARS[0].sources.push(['同代 1955 Bel Air gasser 改装参考','https://www.motortopia.com/?p=25002']);
// HMY53 casting overhangs and body width estimated from the physical profile; original wheelbase retained.
CARS[3].rpm={torque:[7500,7500],power:[8300,8300]};
CARS[3].sources.push(['Honda S2000 原车规格','https://hondanews.com/en-US/releases/release-ac6c52b46473ca4f83631d004c34c7ed-2002-honda-s2000-specifications']);
CARS[4].sources.push(['Chevrolet Corvette Racing C8.R','https://www.chevrolet.com/motorsports/corvette-racing']);
CARS[4].est.down=190;CARS[4].est.downAt=250;CARS[4].est.lat=1.30;CARS[4].est.brake=1.28;
const finish=(c,name,alt)=>({id:c.id,number:'S2-'+c.id,finishes:[
 {name,ink:c.paint,paint:c.paint,coat:c.id===907?[.25,.078,.20,.17]:c.id===906?[.18,.087,.19,.12]:[0,.11,.10,0],art:1},
 {name:name+' · 移印关闭',ink:c.paint,paint:c.paint,coat:[0,.11,.10,0]},
 {name:name+' · 模拟 '+alt,ink:'#a5a6aa',paint:'#a5a6aa',coat:[0,.18,.12,0]},
 {name:name+' · 模拟夜色移印',ink:'#252d3e',paint:'#252d3e',coat:[0,.13,.115,0],art:1}
]});
CARS[0].sources.push(['HMY56 实物及包装','https://www.hwcgarage.com/en/vehicle/55-chevy-bel-air-gasser-2022-marron-hmy56']);
CARS.find(c=>c.id===910).sources.push(['实物照片','https://www.hwcgarage.com/en/vehicle/chevrolet-corvette-c8r-2022-jaune-hmy51']);
CARS.find(c=>c.id===909).sources.push(['实物照片','https://www.hwcgarage.com/en/vehicle/honda-s2000-2022-bleu-hmy53']);
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,finish(c,['NFT 锈铜白纹','NFT 碧水银斗','NFT 钢黑烈焰','NFT 深海蓝白轮','NFT 金黄赛道'][i],'银灰')]));
const W='#f0ede4',K='#101114',R='#ca3424',Y='#eaa52d',T='#5bdfd7';
const logo=(word,z,y,h,c=W)=>word('Hot Wheels',z,y,h,c,{slant:1,squash:.87});
export const ART={
 'nft-hmy56':[({fill,line,word,both,tail})=>{
  const stripe=(w,...pts)=>line(W,w,...pts);
  both(()=>{
   // Coordinates use the physical wheel centres, relative to the CG.
   for(const [z,y,r] of [[-1.46,.441,.471],[1.461,.356,.408]]){
    for(const [extra,width] of [[.014,.029],[.049,.011]]){
     const a=r+extra;
     stripe(width,...Array.from({length:43},(_,i)=>{
      const t=.025+(Math.PI-.05)*i/42;
      return [z-a*Math.cos(t),y+a*Math.sin(t)];
     }));
    }
   }
   stripe(.018,[-2.125,1.019],[-1.47,1.027],[-.74,1.019],[.577,.987],[1.481,.966],[2.495,.917]);
   stripe(.011,[-2.112,.988],[-1.43,.994],[-.63,.98],[.638,.953],[1.706,.931],[2.502,.884]);
   stripe(.024,[-.969,.463],[-.485,.45],[.42,.423],[1.04,.412]);
   stripe(.012,[-.956,.497],[-.425,.481],[.517,.459],[1.007,.444]);
   for(const s of [-1,1]){
    const arc=(w,...pts)=>stripe(w,...pts.map(([x,y])=>[.056+s*x,.712+y-.015*s*x]));
    arc(.022,[.986,.024],[.826,.097],[.635,.118],[.41,.088],[.19,-.014],[-.046,-.137],[-.239,-.17],[-.41,-.155]);
    arc(.016,[.961,.006],[.753,-.054],[.494,-.048],[.216,.047],[.024,.163],[-.195,.202],[-.378,.181]);
    arc(.016,[.799,.177],[.558,.198],[.363,.173],[.15,.074],[.018,-.003],[-.066,.001]);
    arc(.014,[.802,-.159],[.597,-.176],[.37,-.14],[.241,-.098]);
    fill(W,[.056+s*.15,.709],[.056+s*.39,.727],[.056+s*.797,.722],[.056+s*.404,.694]);
   }
   stripe(.017,[-.103,.714],[.055,.826],[.211,.714],[.055,.607],[-.103,.714]);
   stripe(.012,[-.11,.918],[.06,.767],[.228,.907]);
   stripe(.012,[-.094,.507],[.056,.643],[.211,.499]);
   logo(word,2.171,.748,.057);word('nfTH',2.207,.636,.052,W,{slant:1});
  });
  tail(()=>{for(const k of [-1,1])stripe(.011,[0,.87],[k*.237,.885],[k*.522,.917],[k*.758,.938]);});
 }],
 'nft-hmy54':[({fill,line,word,disc,both,top,flipped})=>{
  both(()=>{
   const z=-.013,y=.483;
   for(let i=0;i<4;i++){
    const h=.186+i*.051;
    line(W,.032,[-.85,h+.151],[-.4,h+.086],[.014,h+.017],[.677,h-.027]);
   }
   disc(W,z,y,.329);disc('#132225',z,y,.312);
   const turn=flipped()?-.184:.184;
   logo(word,z,y+.191,.056);
   word('Aristo',z,y+.038,.136,W,{slant:1,squash:.877,turn});
   word('Rat',z,y-.139,.126,W,{slant:1,turn});
   line(W,.009,[z-.284,y-.05+.052],[z+.28,y-.05-.052]);
  });
  top(()=>{
   for(const k of [-1,1])fill(W,[-.565,k*.407],[-.32,k*.506],[.586,k*.477],[.375,k*.236],[.053,k*.354]);
  });
 }],
 'nft-hmy52':[({fill,line,word,both,top,sides})=>{
  // Body photo: near-black steel blue with solid white front and flames
  // extending rearwards. Three nested lobed ribbons preserve each pointed lick.
  function flame(z,h,len,w){
   // A looping pinstripe with two nested warm colours, a curved lower
   // tongue and a small white inner fill, as on the 2022 physical Otto.
   for(const [c,scale] of [[R,1],[Y,.71],[W,.36]]){
    const t=w*scale;
    fill(c,[z,h-t],[z+.29*len,h-t,z+.42*len,h+t*.83,z+.68*len,h+t*.57],
      [z+.81*len,h+t*.18,z+.94*len,h+t*.12,z+len,h],
      [z+.77*len,h-t*.14,z+.61*len,h-t*.95,z+.47*len,h-t*.30],
      [z+.20*len,h+t*.27,z+.06*len,h+t*.81,z,h+t],
      [z-.11*len,h+.44*t,z-.11*len,h-.44*t,z,h-t]);
   }
  }
  both(()=>{
   fill(W,[-2.28,.20],[-2.28,.76],[-1.48,.86],[-1.15,.79],[-1.04,.32],[-1.06,.19]);
   line(R,.036,[-2.30,.77],[-1.20,.90],[-.57,.88],[.4,.87],[1.48,.93],[2.13,.81]);
   for(const [z,h,len,w] of [[-1.17,.37,1.25,.09],[-1.12,.54,1.54,.10],[-1.18,.72,1.62,.08],[-.48,.77,1.92,.05]]) flame(z,h,len,w);
   logo(word,.96,.30,.072,R);
  });top(()=>{
   fill(W,[-2.4,-.8],[-2.4,.8],[-1.83,.80],[-1.65,.44],[-1.65,-.44],[-1.83,-.8]);
   for(const x of [-.58,-.39,-.20,.20,.39,.58])flame(-1.9,x,1.28,.087);
  });
 }],
 'nft-hmy53':[({fill,line,word,both,top,tail})=>{
  both(()=>{
   fill('#65cce4',[-.823,.339],[.398,.409],[.554,.462],[.528,.393],[.335,.357],[-.823,.307]);
   line(W,.018,[-.823,.293],[.369,.335],[.536,.365]);
   line('#193969',.015,[-.821,.381],[.495,.461]);
   word('S2000',-.669,.608,.041,W,{slant:1});logo(word,.215,.268,.044,W);
   word('HONDA',-.51,.247,.034,W);
  });top(()=>{for(const x of [-.34,.34]){
   const k=Math.sign(x);
   line('#8ed6f2',.02,[-1.886,x*.74],[-1.51,x],[-.73,x*1.394]);
   line(W,.011,[-1.883,x*.74+.028*k],[-1.51,x+.028*k],[-.73,x*1.394+.029*k]);
  }
   word('H',-1.46,0,.06,W);});tail(()=>word('S2000',.42,.80,.040,W));
 }],
 'nft-hmy51':[({fill,line,word,both,top,tail,sides,flipped})=>{
  both(()=>{
   fill(K,[-.857,.267],[-.13,.505],[-.706,.615],[-.074,.565],[.151,.49],[-.84,.191]);
   fill(K,[-.152,.643],[.692,.716],[.545,.625],[.167,.61]);
   fill(R,[-.124,.591],[.339,.578],[.285,.458]);
   fill(K,[.103,.155],[.413,.31],[.98,.338],[.94,.146]);
   word('C8',.462+(flipped()?.178:0),.234,.095,W,{slant:1});word('.R',.462+(flipped()?0:.178),.234,.097,R,{slant:1});
   logo(word,.773,.38,.045,K);
  });top(()=>{
   fill(K,[-2.18,-.34],[-2.18,.34],[-1.05,.45],[-.74,.36],[-.74,-.36],[-1.05,-.45]);
   for(const x of [-.11,.11])line(W,.013,[-2.12,x],[-1.10,x],[-.76,x]);
   sides(s=>fill(R,[-1.86,s*.40],[-1.38,s*.65],[-1.24,s*.62],[-1.57,s*.34]));
   word('CORVETTE',-.60,0,.09,W,{turn:Math.PI/2,squash:.92});
   fill(K,[1.59,-.95],[1.59,.95],[1.82,.95],[1.82,-.95]);
  });tail(()=>{line(R,.035,[-.88,.57],[-.24,.57]);line(R,.035,[.24,.57],[.88,.57]);word('CORVETTE',0,.48,.064,W,{squash:.87});});
 }]
};
