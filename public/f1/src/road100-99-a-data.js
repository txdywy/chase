// Exact 1999 physical editions; dimensions are enlarged toy proportions and all driving performance is estimated.
const H='https://hwcollectorsnews.com/',G='https://www.hwcgarage.com/en/vehicle/',ST='https://southtexasdiecast.com/hwguide/';
const rearOpen={name:['开后舱','关后舱'],view:3,angle:-.95,shot:{a:Math.PI-.66,R:6.1,h:2.4,y:.62,z:.9,f:[.42,.76],w:3.5}};
const frontOpen={name:['开机盖','关机盖'],view:1,angle:1.02,shot:{a:.62,R:6.2,h:2.6,y:.75,z:-.85}};
const rows=[
 [2050,'19486-boxster','19486','保时捷 Boxster 986','Boxster 986','Porsche',1998,'#f0ba08','#ae9b72','#b9b9b7',[4.29,1.78,1.27,2.53,1.40,1.42],['205/50 R17','225/47 R17',17,17],[204,245,1250,6.9,240,5000,6200,7000,5,.47],['2.5 L 水平对置六缸','中置后驱','RWD'],null,'Porsche 50th Anniversary',[[G+'1998-porsche-boxster-1999-jaune-19486',H+'porsche-boxster-67mm-1999/']]],
 [2051,'19486-550','19486','保时捷 550 Spyder','550 Spyder','Porsche',1955,'#b7babb','#222220','#c6c7c6',[3.71,1.57,1.03,2.27,1.27,1.29],['155/70 R15','175/65 R15',15,15],[110,130,590,7.4,220,4700,6200,7200,4,.43],['1.5 L 水平对置四缸','中置后驱','RWD'],rearOpen,'Porsche 50th Anniversary',[[G+'porsche-550-spyder-1999-argent-19486',H+'porsche-550-spyder-58mm-1999/']]],
 [2052,'19486-917','19486','保时捷 917 KH #2','917 KH','Porsche',1970,'#78b6cc','#202226','#242328',[4.29,1.99,1.12,2.37,1.64,1.63],['250/55 R15','335/50 R15',15,15],[600,580,820,3.3,330,6200,8300,8600,5,.44],['4.9 L 水平对置十二缸','中置后驱','RWD'],rearOpen,'Porsche 50th Anniversary',[[G+'porsche-917kh-1999-bleu-19486',H+'porsche-917-67mm-1999/',ST+'porsche917_cc.html']]],
 [2053,'20282-gold','20282','King Kuda · 金色','King Kuda','Plymouth',1970,'#b59b26','#171719','#f0eae1',[4.74,1.93,1.48,2.86,1.53,1.54],['225/68 R15','255/62 R15',15,15],[390,610,1530,5.6,218,3200,5400,6400,4,.53],['7.0 L V8（模型估计）','前置后驱','RWD'],frontOpen,'Cool Collectibles',[[G+'king-kuda-1999-dore-20282',H+'king-kuda-plymouth-barracuda-74mm-1999/',ST+'kingkuda_cc.html']]],
 [2054,'19902-gt350','19902','1965 Shelby GT350','Shelby GT350','Shelby',1965,'#e8e8e4','#1b1b1b','#b2b3b4',[4.61,1.78,1.30,2.743,1.43,1.43],['215/60 R15','225/60 R15',15,15],[306,446,1290,6.2,207,4000,6000,6800,4,.54],['4.7 L V8（模型估计）','前置后驱','RWD'],{...frontOpen,angle:.88,shot:{a:.66,R:6.9,h:2.9,y:.66,z:-1.20}},'Jay Leno Legends',[[H+'1965-shelby-gt-350-74mm-1999/','https://www.bullockauctioneers.com/auctions/8579/lot/20348-Hot-Wheels-Legends-Jay-Leno-Collection-Shelby-GT-350-Mustang','https://www.ebay.com/itm/267335050099']]],
 [2055,'22320-xkss','22320','1957 Jaguar XKSS','Jaguar XKSS','Jaguar',1957,'#b51d21','#1b1b1e','#c9c8c6',[4.86,1.79,1.38,2.81,1.45,1.45],['205/70 R16','215/68 R16',16,16],[250,325,1010,5.8,240,4000,5800,6500,4,.52],['3.4 L 直六（模型估计）','前置后驱','RWD'],{...frontOpen,angle:-.80,shot:{a:.91,R:8.8,h:2.85,y:.79,z:-.25,f:[.45,.78]}},'Jaguar Classic Sportscar',[[H+'jaguar-xkss-76mm-1999/','https://warmwheels.com/collectibles/jaguar-xkss','https://www.ebay.com/itm/355588253485','https://www.attictoyz.net/product/24019']]]
];
export const CARS=rows.map(([id,x,sku,name,short,make,year,paint,trim,wheel,d,ty,p,engine,open,collection,refs],i)=>{
 let [ps,nm,kg,zero100,vmax,t,pw,redline,gears,front]=p;
 return {key:'100-'+x,id,sku,code:'H'+(id-2000).toString(36).toUpperCase().padStart(2,'0'),name,short,make,year,physicalSku:sku,physicalEdition:x,hundredReleaseYear:1999,series:'100% 限定',collection:'1999 · '+collection+' · '+sku,estimated:true,engine:engine[0],layout:engine[1],drive:engine[2],gearbox:'模拟 '+gears+' 速',gears,shift:.27,ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,rpm:{torque:[t-400,t],power:[pw-300,pw]},ratios:null,dims:{length:d[0],width:d[1],height:d[2],wheelbase:d[3],trackF:d[4],trackR:d[5]},tyres:{front:ty[0],rear:ty[1],rimF:ty[2],rimR:ty[3]},est:{lat:i===2?1.20:.90,brake:i===2?1.14:.9,down:i===2?55:0,downAt:250,front,redline,cda:i===0?.59:i===1?undefined:i===2?.57:.73},paint,trim,wheel,...(open?{open}:{}),sources:[...refs[0].map(u=>['实物版次与照片 / 开合证据',u]),['100% 收藏目录',H+'164-100-cool-collectibles/']]};
});
const coat=(metal=false)=>metal?[.26,.22,.14,0]:[-1,.30,.18,0];
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'100'+c.id,finishes:[
 {name:'100% 1999 '+c.short+' · 原版实物',paint:c.paint,ink:c.paint,coat:coat([1,3].includes(i)),art:1},
 {name:'100% 1999 '+c.short+' · 模拟素色',paint:c.paint,ink:c.paint,coat:coat([1,3].includes(i))},
 {name:'100% 1999 '+c.short+' · 模拟深夜蓝',paint:'#202c43',ink:'#202c43',coat:coat(true),art:i===2||i===4?1:0}
]}]));
export const ART={
 '100-19486-boxster':[a=>a.top(()=>a.word('Boxster',1.76,0,.085,'#292a28'))],
 '100-19486-550':[a=>{}],
 // Exact 1999 pale blue #2 19486 loose die-cast, not a later Gulf
 // variant. Reference: HWC Garage exact 3/4 photograph, manifest
 // evidence/photos/3-1-01.img. The livery has a red-orange stripe,
 // black-outlined cream numbers and circular Gulf emblems with pale belt.
 '100-19486-917':[a=>{
  const orange='#d6422e',ink='#212326',w='#eee9dc';
  const number=(z,y,r,size,turn=0)=>{a.disc(ink,z,y,r+.012);a.disc(w,z,y,r);a.word('2',z,y,size,ink,{turn});};
  const gulf=(z,y,r)=>{a.disc(ink,z,y,r+.009);a.disc(w,z,y,r);a.disc(orange,z,y,r-.011);
   a.fill(ink,[z-r*.97,y-r*.36],[z+r*.97,y-r*.36],[z+r*.97,y+r*.36],[z-r*.97,y+r*.36]);
   a.fill(w,[z-r*.94,y-r*.28],[z+r*.94,y-r*.28],[z+r*.94,y+r*.28],[z-r*.94,y+r*.28]);
   a.word('Gulf',z,y,r*.47,ink,{squash:.88});};
  a.top(()=>{
   a.line(ink,.29,[-2.10,0],[2.10,0]);a.line(orange,.235,[-2.10,0],[2.10,0]);
   number(-1.24,0,.26,.34,Math.PI/2);number(1.60,.53,.205,.27,Math.PI/2);
   gulf(-.94,.56,.118);gulf(-.94,-.56,.118);
   a.word('Gulf-Porsche',.72,.43,.074,ink,{turn:Math.PI/2,slant:1});
  });
  a.both(()=>{
   number(.04,.49,.24,.33);gulf(.68,.43,.136);
  });
 }],
 '100-20282-gold':[a=>{}],
 '100-19902-gt350':[a=>{const b='#194fa8';a.top(()=>{for(const x of [-.150,.150])a.line(b,.225,[-2.30,x],[2.42,x]);});a.tail(()=>{for(const x of [-.150,.150])a.line(b,.225,[x,.10],[x,.90]);});a.both(()=>{a.line(b,.060,[-1.00,.285],[1.02,.285]);a.line(b,.012,[-1.00,.335],[1.02,.335]);a.line(b,.012,[-1.00,.236],[1.02,.236]);a.fill('#e8e8e4',[-.93,.262],[-.56,.262],[-.56,.308],[-.93,.308]);a.word('G.T.350',-.745,.285,.054,b);});}],
 '100-22320-xkss':[a=>{}]
};
