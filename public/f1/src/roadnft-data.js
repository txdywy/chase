// NFT Garage feature drop: 2023 Lamborghini set completion reward, delivered in 2024.
// The visual subject is the physical HXV27 casting, NOT the holographic digital card.
// Real-car dimensions and performance are references for the simulator, not measured
// dimensions or properties of the toy. No downloaded models or image textures.
export const VENENO={
 key:'veneno-nft',id:900,code:'VEN',name:'兰博基尼 Veneno · NFT',short:'Veneno',make:'Lamborghini · Hot Wheels NFT',year:2013,series:'NFT 限定',collection:'NFT GARAGE / LAMBORGHINI · HXV27 (2024)',
 engine:'6.5 L 自然吸气 V12',layout:'中置四驱',gearbox:'7 速 ISR 序列式',drive:'AWD',gears:7,shift:.08,
 ps:750,kw:552,nm:690,kg:1450,zero100:2.8,vmax:355,rpm:{torque:[5500,5500],power:[8400,8400]},ratios:null,
 dims:{length:5.020,width:2.075,height:1.165,wheelbase:2.700,trackF:1.720,trackR:1.700},
 tyres:{front:'255/30 ZR20',rear:'355/25 ZR21',rimF:20,rimR:21},
 est:{lat:1.20,brake:1.25,down:150,downAt:250,redline:8500,front:.43},
 paint:'#6521a5',trim:'#111216',wheel:'#17171a',
 sources:[
  ['LamboCars · Veneno（动力、干重、尺寸、轮距、轮胎、极速）','https://www.lambocars.com/veneno-specs-performance/'],
  ['Hot Wheels 实物 HXV27：Spectraflame 紫、编号 1、Real Riders 十辐','https://warmwheels.com/hw/lamborghini-veneno/spectraflame-purple-2023-rr10sp'],
  ['实物背面：紫色尾翼、中央鲨鱼鳍及黑色扩散器','https://www.ebay.com/itm/186498652714'],
  ['Mattel · NFT Lamborghini 系列主题图','https://creations.mattel.com/collections/catalog-series-4'],
 ],
};

// Reserve a separate ID range for NFT models. It does not change any existing
// RLC team ID, paint recipe ID or stored selection when more RLC cars are added.
export const NFT_PAINT={id:900,number:'01',finishes:[
 {name:'NFT 电镀紫',ink:'#6521a5',paint:'#6521a5',coat:[0,.15,.105,0],art:1},
 {name:'紫晶素色',ink:'#6521a5',paint:'#6521a5',coat:[0,.15,.105,0]},
 {name:'模拟银灰',ink:'#97999c',paint:'#90949b',coat:[.16,.17,.12,0]},
 {name:'模拟曜黑赛车',ink:'#242432',paint:'#242432',coat:[0,.16,.12,0],art:1},
]};

// Hand-drawn tampo shapes in the existing projected atlas. Use the physical
// collectible's small flag on the nose and its black/white number panel, not
// the much more conspicuous digital NFT rainbow. The label is typeset anew.
export function venenoArt({fill,line,word,both,top,tail}){
 const white='#e8e7e0',black='#17171a',green='#158142',red='#bd2027';
 both(()=>{
  // Only the narrow flag stripe across the flank and the door card are printed.
  const q=(c,y)=>line(c,.021,[-.69,y-.02],[-.48,y],[-.29,y+.025],[-.20,y+.05]);
  q(green,.34);q(white,.365);q(red,.390);
  fill(black,[-.68,.38],[-.32,.41],[-.32,.58],[-.68,.55]);
  fill(white,[-.66,.397],[-.34,.427],[-.34,.557],[-.66,.527]);
  word('1',-.50,.48,.112,black,{slant:1});
  word('HWNFTG',-.50,.379,.024,white,{squash:.82});
 });
 top(()=>{
  // Centre line on the raised ridge of the nose, behind the tip and before the screen.
  for(const [i,c] of [green,white,red].entries()){
   const x=-.063+i*.042;fill(c,[-2.29,x],[-1.42,x],[-1.42,x+.042],[-2.29,x+.042]);
  }
 });
 tail(()=>word('Lamborghini',0,.47,.043,white,{slant:1,squash:.85}));
}
