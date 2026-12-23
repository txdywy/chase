// NFT Garage feature drop: 2023 Lamborghini set completion reward, delivered in 2024.
// The visual subject is the physical HXV27 casting, NOT the holographic digital card.
// Real-car dimensions and performance are references for the simulator, not measured
// dimensions or properties of the toy. No downloaded models or image textures.
export const VENENO={
 key:'veneno-nft',id:900,code:'VEN',name:'兰博基尼 Veneno · NFT',short:'Veneno',make:'Lamborghini · Hot Wheels NFT',year:2013,series:'NFT 限定',collection:'NFT GARAGE / LAMBORGHINI · HXV27 (2024)',
 engine:'6.5 L 自然吸气 V12',layout:'中置四驱',gearbox:'7 速 ISR 序列式',drive:'AWD',gears:7,shift:.08,
 ps:750,kw:552,nm:690,kg:1450,zero100:2.8,vmax:355,rpm:{torque:[5500,5500],power:[8400,8400]},ratios:null,
 // Diecast silhouette dimensions normalised to the real wheelbase, not claimed factory dimensions.
 dims:{length:5.020,width:2.16,height:1.22,wheelbase:2.700,trackF:1.720,trackR:1.700},
 tyres:{front:'255/30 ZR20',rear:'355/25 ZR21',rimF:20,rimR:21},
 est:{lat:1.20,brake:1.25,down:150,downAt:250,redline:8500,front:.43},
 paint:'#4e157b',trim:'#0b0b0e',wheel:'#111114',
 sources:[
  ['LamboCars · Veneno（动力、干重、尺寸、轮距、轮胎、极速）','https://www.lambocars.com/veneno-specs-performance/'],
  ['HWC Garage · HXV27 实物五角度（侧面比例/轮圈/尾翼/移印）','https://www.hwcgarage.com/en/vehicle/lamborghini-veneno-2023-violet-hxv27'],
  ['Hot Wheels 实物 HXV27：Spectraflame 紫、编号 1、Real Riders 十辐','https://warmwheels.com/hw/lamborghini-veneno/spectraflame-purple-2023-rr10sp'],
  ['实物背面：紫色尾翼、中央鲨鱼鳍及黑色扩散器','https://www.ebay.com/itm/186498652714'],
  ['Mattel · NFT Lamborghini 系列主题图','https://creations.mattel.com/collections/catalog-series-4'],
 ],
};

// Reserve a separate ID range for NFT models. It does not change any existing
// RLC team ID, paint recipe ID or stored selection when more RLC cars are added.
export const NFT_PAINT={id:900,number:'01',finishes:[
 {name:'NFT 电镀紫',ink:'#4e157b',paint:'#4e157b',coat:[0,.085,.092,0],art:1},
 {name:'紫晶素色',ink:'#4e157b',paint:'#4e157b',coat:[0,.085,.092,0]},
 {name:'模拟银灰',ink:'#97999c',paint:'#90949b',coat:[.16,.17,.12,0]},
 {name:'模拟曜黑赛车',ink:'#242432',paint:'#242432',coat:[0,.16,.12,0],art:1},
]};

// Tampo redrawn against the physical HXV27, not the digital NFT artwork.
// A single black/white number mark, tiny black header with Hot Wheels-style
// script, NFT footer, short thin tricolore and a microscopic nose shield.
export function venenoArt({fill,line,word,both,top,tail,disc}){
 const white='#eeede8',black='#101014',green='#23864e',red='#b71e25',gold='#c6a161';
 both(()=>{
  // Low, close to the front of the door: white split around a bold black 1.
  fill(black,[-.730,.385],[-.345,.402],[-.345,.590],[-.730,.565]);
  fill(white,[-.718,.420],[-.357,.437],[-.357,.550],[-.718,.526]);
  // The toy's 1 is a block diagonal, not a narrow italic typeface.
  fill(black,[-.570,.417],[-.486,.421],[-.447,.545],[-.524,.542],[-.593,.505],[-.551,.505]);
  // The black label strips over and under the number get their own tiny marks.
  fill('#323237',[-.699,.552],[-.382,.570],[-.382,.585],[-.699,.565]);
  word('Hot Wheels',-.533,.568,.027,white,{slant:1,squash:.94});
  word('HWNFTG',-.535,.408,.023,white,{squash:.96});
  // Fine tricolore on the low flank; keep clear of the number and intake.
  for(const [i,c] of [green,white,red].entries()){
   const o=i*.026;line(c,.024,[.63-o,.785],[.47-o,.677],[.27-o,.382+o*.20],[-.31,.351+o]);
  }
  // Tiny painted marker strips on the two fender ends, viewed on the toy.
  line('#b7b8bb',.018,[-2.00,.369],[-1.91,.373]);
  line('#b7b8bb',.017,[1.84,.441],[1.96,.431]);
 });
 top(()=>{
  // The real car model has a compact flag with a shield immediately ahead.
  for(const [i,c] of [red,white,green].entries()){
   const x=-.047+i*.0313;fill(c,[-2.17,x],[-1.51,x],[-1.51,x+.0313],[-2.17,x+.0313]);
  }
  // Rounded gold rim and black centre of the Lamborghini shield.
  fill(gold,[-2.205,-.038],[-2.205,.038],[-2.263,.034],[-2.308,0],[-2.263,-.034]);
  fill(black,[-2.213,-.031],[-2.213,.031],[-2.261,.026],[-2.295,0],[-2.261,-.026]);
  // The gold bull is a small silhouette: horns, head, body, tail, four legs.
  fill(gold,[-2.249,-.019],[-2.241,-.026],[-2.231,-.021],[-2.244,-.009],[-2.236,.007],[-2.242,.020],[-2.249,.026],[-2.254,.016],[-2.260,.012],[-2.269,.008],[-2.272,.017],[-2.277,.014],[-2.273,.004],[-2.272,-.007],[-2.279,-.011],[-2.275,-.017],[-2.264,-.012],[-2.257,-.018]);
 });
 tail(()=>word('Lamborghini',0,.510,.038,white,{slant:1,squash:.88}));
}
