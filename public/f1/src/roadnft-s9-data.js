// Series 9 physical redemptions (2024 drop, 2025 redemption). References
// to the exact SKU include loose front, side and rear photography. Donor
// road-car and tuned-casting performance estimates are explicitly marked.
const catalog='https://catalog.hwcollectorsnews.com/SeriesDefinitions/Details/1898';
const make=(id,sku,name,short,code,year,paint,wheel,dims,tyres,p,ref,o={})=>({
 key:'nft-'+sku.toLowerCase(),id,code,name:name+' · NFT',short,make:o.make,year,series:'NFT 限定',
 collection:'NFT GARAGE / SERIES 9 · '+sku+' (2025)',estimated:true,engine:o.engine,layout:o.awd?'前置四驱':'前置后驱',
 gearbox:o.gearbox,drive:o.awd?'AWD':'RWD',gears:o.gears||5,shift:o.shift||.35,
 ps:p[0],kw:Math.round(p[0]*.7355),nm:p[1],kg:p[2],zero100:p[3],vmax:p[4],rpm:{torque:[o.torque||3800,o.torque||3800],power:[o.power||5700,o.power||5700]},ratios:null,
 dims:{length:dims[0],width:dims[1],height:dims[2],wheelbase:dims[3],trackF:dims[4],trackR:dims[5]},
 tyres:{front:tyres[0],rear:tyres[1],rimF:tyres[2],rimR:tyres[3]},est:{lat:o.lat,brake:o.brake,down:0,redline:o.redline||6500,front:o.front||.53,cda:o.cda},
 paint,trim:o.trim||'#1b1c20',wheel,sources:[['NFT Garage S9 实物款号与轮圈',catalog],['实物照片 · '+sku,'https://www.hwcgarage.com/en/vehicle/'+ref],...[['车型参考（游戏按小车风格估算）',o.source]]]
});
export const CARS=[
 make(944,'JDK57','福特 ’72 Ranchero','Ranchero','R72',1972,'#842490','#15151a',[5.34,2.01,1.39,2.997,1.61,1.61],['235/45 R18','265/45 R18',18,18],[250,510,1815,8.2,190],'72-ford-ranchero-2024-violet-jdk57',{make:'Ford · Hot Wheels NFT',engine:'7.0 L 429 V8',gearbox:'3 速自动',gears:3,shift:.26,torque:2800,power:4600,redline:5100,lat:.80,brake:.80,cda:1.0,source:'https://en.wikipedia.org/wiki/Ford_Ranchero'}),
 make(945,'JDK53','捷豹 Lightweight E-Type','Lightweight E-Type','ELW',1963,'#69701c','#c2c6c9',[4.420,1.700,1.225,2.438,1.420,1.430],['205/60 R15','225/60 R15',15,15],[305,380,1000,5.0,260],'jaguar-lightweight-e-type-2024-vert-jdk53',{make:'Jaguar · Hot Wheels NFT',engine:'3.8 L 直列六缸竞赛调校',gearbox:'4 速手动',gears:4,torque:4300,power:6200,redline:6800,lat:1.01,brake:1.00,front:.50,cda:.66,source:'https://en.wikipedia.org/wiki/Jaguar_E-Type'}),
 make(946,'JDK55','保时捷 ’89 944 Turbo','944 Turbo','P94',1989,'#30323b','#bd904f',[4.25,1.75,1.265,2.40,1.46,1.45],['225/45 R17','245/40 R17',17,17],[250,350,1350,5.9,260],'89-porsche-944-turbo-2024-noir-jdk55',{make:'Porsche · Hot Wheels NFT',engine:'2.5 L 涡轮增压直列四缸',gearbox:'5 速手动',torque:4000,power:6000,lat:1.00,brake:1.04,front:.50,source:'https://en.wikipedia.org/wiki/Porsche_944'}),
 make(947,'JDK56','日产 Skyline C210','Skyline C210','C21',1979,'#c52a2d','#c7c9ce',[4.720,1.780,1.355,2.615,1.500,1.500],['205/50 R15','225/45 R15',15,15],[155,215,1230,9.2,205],'nissan-skyline-c210-2024-rouge-jdk56',{make:'Nissan · Hot Wheels NFT',engine:'2.0 L L20 系直列六缸（模拟调校）',gearbox:'5 速手动',lat:.86,brake:.89,source:'https://en.wikipedia.org/wiki/Nissan_Skyline'}),
 make(948,'HXN09','路虎 Range Rover Classic','Range Rover Classic','RRC',1984,'#c2c2bf','#18191a',[4.55,1.93,2.06,2.54,1.52,1.52],['265/65 R16','265/65 R16',16,16],[170,298,1920,12.2,170],'range-rover-classic-2024-non-peint-zamac-hxn09',{make:'Land Rover · Hot Wheels NFT',engine:'3.5 L Rover V8',gearbox:'4 速自动',gears:4,awd:true,torque:2800,power:4600,redline:5200,lat:.71,brake:.78,cda:1.0,source:'https://en.wikipedia.org/wiki/Range_Rover_Classic'})
];
const names=['紫焰','橄榄赛绿','曜黑金线','赤银','ZAMAC 原锌'];
export const PAINT=Object.fromEntries(CARS.map((car,i)=>[car.key,{id:car.id,number:'NFT'+car.id,finishes:[
 {name:'NFT S9 '+car.short+' '+names[i],paint:car.paint,ink:car.paint,coat:i===0?[.193,.089,.18,.14]:i===4?[.052,.196,.204,.067]:[0,.15,.115,0],art:1},
 {name:'S9 '+car.short+' 素色',paint:car.paint,ink:car.paint,coat:[0,.15,.14,0]},
 {name:'S9 '+car.short+' 模拟银蓝',paint:'#7294a8',ink:'#7294a8',coat:[0,.15,.12,0]},
 {name:'S9 '+car.short+' 模拟暮黑移印',paint:'#2f3038',ink:'#2f3038',coat:[0,.16,.12,0],art:1}
]}]));
const white='#f5f1e9',black='#191a1c',silver='#d6dddc',gold='#d7b744',red='#c82a29';
export const ART={
 'nft-jdk57':[({both,top,tail,fill,line,word})=>{
  const pearl='#f4e3ff',orchid='#ad4d9f',coal='#100d15';
  both(()=>{
   const flame=(...p)=>{fill(coal,...p);line(pearl,.014,...p);};
   flame([-2.62,.877],[-2.18,.737,-2.051,.972,-1.779,.794],[-1.474,.573,-1.451,.922,-1.039,.792],[-1.334,.789,-1.225,.613,-.91,.691],[-.697,.75,-.614,.636,-.367,.706],[-.595,.552,-.799,.692,-.765,.577],[-.71,.423,-.32,.405,-.069,.49],[.182,.558,.147,.297,.431,.379],[.211,.211,-.012,.379,-.181,.342],[-.403,.29,-.652,.434,-.728,.355],[-.52,.331,-.499,.213,-.179,.244],[-.55,.14],[-2.63,.14]);
   flame([.505,.749],[.824,.911,1.048,.565,1.365,.756],[1.121,.509,.993,.807,.821,.714],[1.014,.704,1.201,.405,1.561,.655],[1.784,.817,1.822,.49,2.52,.692],[2.093,.482,1.933,.627,1.815,.494],[2.084,.528,2.201,.269,2.54,.409],[2.48,.167],[1.22,.16],[1.053,.505,.852,.628,.505,.749]);
   line(orchid,.022,[-2.374,.683],[-1.973,.998,-1.791,.545,-1.511,.673]);
   line(orchid,.026,[-.892,.467],[-.536,.457,-.53,.29,-.225,.303]);
   line(orchid,.024,[1.826,.434],[2.013,.518,2.178,.257,2.354,.345]);
   for(const [size,color] of [[.259,pearl],[.21,coal],[.155,orchid]])word('72',-.135,.642,size,color,{slant:1,squash:.85});
   word('V8',-.944,.558,.071,silver,{slant:1});
   word('El Ranchero',1.921,.821,.081,pearl,{slant:1,squash:.88});
  });
  top(()=>{
   fill(coal,[-2.75,-.91],[-1.23,-.86],[-.81,-.47],[-.77,0],[-.81,.47],[-1.23,.86],[-2.75,.91]);
   for(const s of [-1,1])line(orchid,.022,[-2.65,s*.645],[-2.25,s*.812,-1.78,s*.332,-1.238,s*.502],[-1.531,s*.542,-1.35,s*.708,-.921,s*.484]);
  });
 }],
 'nft-jdk53':[({both,top,tail,fill,line,disc,word})=>{
  const brass='#edc270',olive='#343615';
  both(()=>{
   fill(brass,[-.823,.351],[.953,.351],[1.004,.526],[-.823,.526]);
   for(let j=0;j<3;j++)for(let k=0;k<5;k++){
    const x=-.664+k*.097,y=.352+j*.058;
    if((k+j)%2===0)fill(olive,[x,y],[x+.097,y],[x+.097,y+.058],[x,y+.058]);
   }
   const roundel=(x,y,r,c)=>fill(c,...Array.from({length:39},(_,i)=>{
    const a=Math.PI*i/38;return [x+r*Math.cos(a),y+r*1.41*Math.sin(a)];
   }));
   roundel(.353,.352,.242,white);roundel(.353,.352,.224,olive);
   word('11',.353,.482,.206,white,{slant:1,squash:.855});
   word('Hot Wheels',-.413,.621,.041,white,{slant:1});
  });
  top(()=>{for(const side of [-1,1])for(const [a,b] of [[-2.066,-.229],[.151,.811],[1.263,2.292]])
   line(brass,.101,[a,.061*side],[b,.061*side]);});
  tail(()=>{for(const s of [-1,1])line(brass,.088,[s*.061,.701],[s*.061,.748]);});
 }],
 'nft-jdk55':[({both,top,tail,fill,line,word})=>{
  const bronze='#deb16c',pearl='#e2e7ef';
  both(()=>{
   fill('#484850',[-.812,.159],[.819,.159],[.824,.439],[-.836,.439]);
   fill(bronze,[-.791,.182],[.776,.182],[.776,.253],[-.791,.253]);
   fill(bronze,[-.877,.542],[-.568,.542],[-.568,.665],[-.877,.665]);
   word('944',-.723,.606,.052,white,{squash:1.75});
   word('PORSCHE',-.27,.61,.043,white,{squash:1.55});
   word('Hot Wheels',-.68,.467,.035,white,{slant:1});
   for(let i=0;i<3;i++){
    const x=-.914-.061*i;
    line(pearl,.023,[x,.648],[x-.086,.554]);
   }
   fill(pearl,[-1.396,.658],[-1.115,.671],[-1.115,.815],[-1.396,.815]);
   // Broken Gothic strokes follow the rear arch. Leave the wheel well open.
   const mark=(...pts)=>fill(pearl,...pts.map(([x,y])=>[(570-x)/300,(354-y)/300]));
   mark([388,165],[424,146],[449,146],[476,128],[443,163],[451,192],[461,206],[420,232],[417,239],[354,243],[306,218],[316,202],[307,173],[283,165],[367,126],[342,155],[346,193],[358,206],[334,218],[363,233],[416,201],[410,173]);
   mark([235,125],[289,145],[261,168],[236,161]);
   mark([165,107],[193,129],[231,144],[201,155],[161,172],[179,147]);
   mark([22,228],[85,144],[69,117],[107,139],[139,148],[97,157],[119,158],[95,184],[138,189],[99,207],[84,201],[62,228]);
  });
  top(()=>{
   for(const s of [-1,1])line(bronze,.167,[-2.024,.536*s],[-1.63,.539*s],[-.779,.474*s]);
   fill(pearl,[-1.396,-.823],[-1.115,-.832],[-1.115,.832],[-1.396,.823]);
   word('944',-1.255,0,.113,black,{turn:Math.PI/2,squash:1.39});
   word('PORSCHE',-1.676,0,.049,white,{turn:Math.PI/2,squash:1.63});
  });
  tail(()=>word('PORSCHE',0,.578,.042,silver,{squash:1.35}));
 }],
 'nft-jdk56':[({both,top,fill,line,word})=>{
  const vermilion='#c02128',aluminium='#e3e3e4';
  both(()=>{
   // A continuous scallop up and over the rear tyre, with a pinstripe inside it.
   const flank=[[-.862,.794],[.836,.839],[1.394,.824],[2.231,.735],[2.236,.489],[1.823,.46],
    [1.727,.732,1.497,.816,1.316,.819],[1.067,.817,.876,.643,.80,.484],
    [.734,.242],[-.726,.244],[-.767,.524],[-.862,.794]];
   fill(aluminium,...flank);line(vermilion,.016,...flank);
   line(vermilion,.019,[-.788,.536],[.801,.532],[.935,.762,1.131,.848,1.326,.846],[1.66,.835,1.784,.672,1.843,.486],[2.214,.512]);
   line(vermilion,.01,[-.746,.503],[.745,.503],[.707,.278],[-.68,.28],[-.746,.503]);
   const frame=(w,h)=>[[-.096-w,.486-h],[-.096+w,.486-h],[-.096+w,.486+h],[-.096-w,.486+h],[-.096-w,.486-h]];
   fill(aluminium,...frame(.305,.18));line(vermilion,.012,...frame(.305,.18));line(vermilion,.007,...frame(.286,.16));
   word('210',-.096,.484,.244,vermilion,{squash:.88});
   word('NISSAN',-.096,.714,.059,vermilion,{squash:1.43});
   word('Hot Wheels',-.566,.619,.041,vermilion,{slant:1,squash:.926});
   word('Skyline',2.016,.678,.048,black,{slant:1,squash:1.14});
   line(vermilion,.012,...Array.from({length:11},(_,i)=>{
    const a=i*Math.PI/5,r=i%2?.039:.088;return [1.136+r*Math.sin(a),.769+r*Math.cos(a)];
   }));
  });
  top(()=>{
   for(const k of [-1,1]){
    fill(silver,[-2.153,k*.001],[-2.153,k*.662],[-.789,k*.577],[-.789,0]);
    line(vermilion,.012,[-2.122,.488*k],[-.839,.49*k]);
   }
   fill(silver,[1.656,-.687],[2.282,-.68],[2.282,.68],[1.656,.687]);
  });
 }],
 'nft-hxn09':[({both,top,tail,fill,line,word,disc})=>{
  const fire='#ff5617',sky='#008fd2',coal='#14191f';
  both(()=>{
   fill(coal,[-.794,.58],[.739,.58],[.72,.817],[-.286,.81],[-.095,.955],[-.364,1.049],[-.69,1.022]);
   fill(coal,[-1.37,1.075],[-.761,1.051],[-.135,1.215],[-1.129,1.193]);
   fill(sky,[-.977,1.046],[-.363,1.031],[-.632,.83]);
   fill(fire,[-.441,.839],[-.131,1.01],[.292,.979],[.082,.887],[.277,.817]);
   fill(coal,[.025,1.001],[.254,1.228],[.719,1.25],[.598,.977]);
   fill(fire,[.731,1.31],[.962,1.101],[1.723,1.129],[1.863,1.32]);
   fill(coal,[1.593,1.283],[2.297,1.294],[2.294,1.177],[1.763,1.115]);
   fill(sky,[1.865,.91],[2.13,.671],[2.288,.667],[2.286,.914]);
   for(let j=0;j<5;j++){
    const z=.449+j*.077;
    line(coal,.027,[z,.686],[z+.19,1.018]);
    line(white,.018,[z-.327,1.228],[z-.172,1.051]);
    line(coal,.023,[1.71+j*.065,.993],[1.855+j*.065,1.139]);
   }
   for(const [z,y] of [[-.79,.972],[-.606,.93],[-.211,.895],[.102,.733],[.963,1.252],[1.31,1.178],[1.587,1.239]])disc(white,z,y,.018);
   word('R A N G E   R O V E R',-.05,.693,.078,white,{squash:.97});
   word('4x4',-1.495,1.111,.074,coal,{slant:1});
  });
  top(()=>{
   for(const sign of [-1,1]){
    line(coal,.035,[-2.058,.595*sign],[-.912,.595*sign]);
    fill(fire,[-1.815,.58*sign],[-1.572,.58*sign],[-1.39,.351*sign],[-1.605,.363*sign]);
    fill(sky,[-1.574,.581*sign],[-1.385,.581*sign],[-1.211,.36*sign],[-1.379,.36*sign]);
   }
  });
  tail(()=>{word('RANGE ROVER',0,1.215,.061,black);word('4x4',.532,.845,.051,black,{slant:1});});
 }]
};
