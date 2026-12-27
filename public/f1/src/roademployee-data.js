// Documented Mattel employee gifts are a separate physical collection. The
// 1989 D1/D2 catalog references are variation labels, NOT invented toy SKUs.
const otto='employee-2008-p3114',pink='#dd25a4',white='#f4f4ed',chrome='#c4c5c6';
const common={make:'Chevrolet · Hot Wheels',year:1957,employeeReleaseYear:1989,series:'员工限定',collection:'MATTEL EMPLOYEE HOLIDAY / 1989 / 57 CHEVY',engine:'镀铬八喉 V8（模拟）',layout:'前置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.31,ps:435,kw:320,nm:620,kg:1660,zero100:5.5,vmax:220,rpm:{torque:[3800,3900],power:[5300,5500]},dims:{length:4.98,width:2.00,height:1.49,wheelbase:2.89,trackF:1.58,trackR:1.63},tyres:{front:'225/75 R15',rear:'255/70 R15',rimF:15,rimR:15},est:{lat:.78,brake:.78,down:0,redline:6100,front:.57},trim:'#53272d',wheel:'#c3c4c3',estimated:true,physicalSku:null,sku:null,dimensionNote:'1989 员工节日原版，Happy Holidays 与冬青彩印、亮绿尾翼饰板、红色透明车窗、裸露八喉发动机及黑边轮，非后期 RLC 57 Chevy。HCN D1/D2 为变体标识，原始 SKU 不详。车身比例与游戏动力为估算。'};
export const EMPLOYEE_CARS=[
 {id:7000,key:otto,sku:'P3114',physicalSku:'P3114',physicalEdition:'employee-2008-p3114-spectraflame-pink-black-roof',employeeReleaseYear:2008,series:'员工限定',name:'Custom Otto 粉红黑顶 · 2008 员工节日',short:'Custom Otto Pink Employee',make:'Hot Wheels · Fantasy',year:1968,code:'EOT',collection:'MATTEL EMPLOYEE HOLIDAY / 2008 / P3114',engine:'7.0 L V8（游戏估算）',layout:'前置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.30,ps:390,kw:287,nm:630,kg:1540,zero100:6.0,vmax:226,rpm:{torque:[3200,3200],power:[5200,5200]},dims:{length:4.830,width:1.960,height:1.300,wheelbase:2.750,trackF:1.560,trackR:1.590},tyres:{front:'225/60 R15',rear:'255/60 R15',rimF:15,rimR:15},est:{lat:.84,brake:.82,down:0,redline:5800,front:.54},paint:pink,trim:'#17181b',wheel:'#d2d6da',estimated:true,physicalPlainPaint:true,open:{name:['开机盖','关机盖'],view:1,angle:.88,shot:{a:.66,R:7,h:3,y:.68,z:-1.15}},sources:[['Mattel · 官方 2008 员工限定 Custom Otto 名单','https://community.creations.mattel.com/news/hot-wheels/public-news-stories/custom-otto-is-back-by-collector-request-r1612/'],['Hot Wheels Collectors News · 员工节日原版黑顶变体','https://hwcollectorsnews.com/custom-otto-77mm-2008/'],['Die Carz · 原版实物及带员工节日标签的泡壳','https://diecarz.com/cars/hotwheels/custom-otto-173583'],['Warm Wheels · 粉红员工款独立实物照片','https://warmwheels.com/hw/custom-otto/spectraflame-pink-2008-ncrl-2']],dimensionNote:'2008 P3114 官方员工节日款，鲜粉 Spectraflame、黑顶、黑内饰、Neo Classics 红线轮、原始可开机盖。2008 首发铸模与2012收藏版同源，精细化车身依据原铸模及员工实物照片；非粉红 L8693 RLC 销售款，不重复计数。概念车动力为模拟估算。'},
 {...common,id:7001,key:'employee-1989-57chevy-d1',physicalEdition:'employee-1989-57chevy-d1-white',employeeCode:'HCN D1',name:'雪佛兰 1957 白色 Happy Holidays · 1989 员工限定',short:'57 Chevy White Holiday',code:'E57',paint:white,sources:[['HCN · 1989 D1 白色员工 Holiday 实物','https://catalog.hwcollectorsnews.com/Variation/Details/0aabc40b-413e-4290-b245-676e953ce8c0'],['HCN · 原始 1984 铸模变体清单','https://catalog.hwcollectorsnews.com/Castings/Details/b39c9c61-44fb-4568-b82d-5ec24da5e500']]},
 {...common,id:7002,key:'employee-1989-57chevy-d2',physicalEdition:'employee-1989-57chevy-d2-chrome',employeeCode:'HCN D2',name:'雪佛兰 1957 镀铬 Happy Holidays · 1989 员工限定',short:'57 Chevy Chrome Holiday',code:'E5C',paint:chrome,sources:[['HCN · 1989 D2 镀铬员工 Holiday 实物','https://catalog.hwcollectorsnews.com/Variation/Details/8c7257a5-f0c1-4cec-8439-1230e99f7821'],['HCN · 原始 1984 铸模变体清单','https://catalog.hwcollectorsnews.com/Castings/Details/b39c9c61-44fb-4568-b82d-5ec24da5e500']]}
];
export const EMPLOYEE_PAINT={
 [otto]:{id:7000,number:'P3114',finishes:[{name:'Spectraflame 粉红黑顶 · P3114 员工实物',ink:pink,paint:pink,coat:[.0,.18,.105,0]},{name:'Otto 深粉（模拟）',ink:'#b3187e',paint:'#b3187e',coat:[.06,.15,.14,0]},{name:'Otto 石墨（模拟）',ink:'#35323a',paint:'#35323a',coat:[.18,.18,.15,0]}]},
 'employee-1989-57chevy-d1':{id:7001,number:'HCN D1',finishes:[{name:'白色 Happy Holidays · D1 原版',ink:'#d23a34',paint:white,coat:[-1,.18,.17,0],art:1},{name:'1957 D1 白净漆（模拟）',ink:white,paint:white,coat:[-1,.16,.18,0]},{name:'1957 D1 深红（模拟）',ink:'#ab282e',paint:'#ab282e',coat:[.23,.18,.18,0]}]},
 'employee-1989-57chevy-d2':{id:7002,number:'HCN D2',finishes:[{name:'亮镀铬 Happy Holidays · D2 原版',ink:'#d0342f',paint:chrome,coat:[0,.0,.10,0],art:1},{name:'1957 D2 铬净面（模拟）',ink:chrome,paint:chrome,coat:[0,.0,.1,0]},{name:'1957 D2 钢青（模拟）',ink:'#666d78',paint:'#666d78',coat:[.22,.13,.14,0]}]}
};
function holiday(a){const z=d=>d-2.345,green='#79b965',dark='#394c2c',red='#c9232b',brown='#671c22',cream='#f2ede3';
 a.both(()=>{
  // Physical fin insert is green with its dark border. Main holly wreath
  // and long gift ribbon are independently drawn using the reference.
  a.fill(dark,[z(3.15),.69],[z(3.42),.88],[z(4.95),.98],[z(4.95),.58],[z(3.50),.54]);
  a.fill(green,[z(3.20),.68],[z(3.47),.85],[z(4.91),.95],[z(4.91),.622],[z(3.52),.59]);
  a.fill(brown,[z(1.63),.80],[z(1.92),.72],[z(2.30),.77],[z(2.64),.79],[z(3.14),.76],[z(3.54),.88],[z(3.43),.71],[z(3.13),.66],[z(2.71),.70],[z(2.25),.67],[z(1.87),.73]);
  a.fill(red,[z(1.69),.78],[z(1.94),.75],[z(2.30),.79],[z(2.66),.81],[z(3.13),.79],[z(3.49),.86],[z(3.42),.75],[z(3.11),.70],[z(2.67),.74],[z(2.25),.70],[z(1.91),.76]);
  const leaves=[[[2.34,.84],[2.13,.99],[2.47,.97],[2.56,.88]],[[2.50,.84],[2.60,.96],[2.91,.94],[2.73,.82]],[[2.53,.81],[2.78,.72],[2.95,.66],[2.64,.69]],[[2.48,.79],[2.30,.68],[2.13,.65],[2.25,.79]],[[2.53,.85],[2.42,1.01],[2.68,.96],[2.68,.86]]];
  for(const q of leaves){a.fill(dark,...q.map(([d,y])=>[z(d),y]));const mx=q.reduce((n,p)=>n+p[0],0)/q.length,my=q.reduce((n,p)=>n+p[1],0)/q.length;a.fill(green,...q.map(([d,y])=>[z(mx+(d-mx)*.82),my+(y-my)*.78]));}
  for(const [d,y] of [[2.48,.86],[2.61,.84],[2.57,.78]]){a.disc(brown,z(d),y,.077);a.disc(red,z(d),y,.061);}
  a.word('Happy Holidays',z(2.48),.46,.186,brown,{squash:.84});
  a.word('HOT WHEELS 1989',z(2.48),.29,.063,dark,{squash:.90});
 });
}
export const EMPLOYEE_ART={'employee-1989-57chevy-d1':[holiday],'employee-1989-57chevy-d2':[holiday]};
const emplBus='employee-1996-drag-bus-white',emplDairy='employee-1998-00026',dairyGreen='#147c48',busWhite='#f1f1e8';
EMPLOYEE_CARS.push(
 {id:7003,key:emplBus,physicalSku:null,sku:null,employeeCode:'1996 HOLIDAY',physicalEdition:'employee-1996-vw-drag-bus-white-season-greetings',employeeReleaseYear:1996,series:'员工限定',name:'VW Drag Bus 白色圣诞老人 · 1996 员工节日',short:'VW Drag Bus Holiday 1996',make:'Volkswagen · Hot Wheels',year:1963,code:'E96',collection:'MATTEL EMPLOYEE HOLIDAY / 1996 / VW DRAG BUS',engine:'2.3 L 机械增压水平对置四缸（模拟估算）',layout:'中置后驱',drive:'RWD',gearbox:'3 速自动',gears:3,shift:.27,ps:406,kw:299,nm:520,kg:1190,zero100:3.9,vmax:214,rpm:{torque:[4400,4400],power:[6400,6400]},ratios:{gears:[2.52,1.52,1],final:5.9},dims:{length:4.215,width:1.72,height:1.97,wheelbase:2.66,trackF:1.40,trackR:1.29},tyres:{front:'205/46 R15',rear:'380/58 R22',rimF:15,rimR:22},est:{lat:.86,brake:.88,redline:7000,front:.40},atlas:{half:2.25,y:.52,side:.515,tail:1.95},paint:busWhite,trim:'#303030',wheel:'#c5c8c5',estimated:true,tall:true,open:{name:['翻开整车壳','合上车壳'],view:2,angle:1.04,shot:{a:2.45,R:10.1,h:3.45,y:1.18,z:-.1}},sources:[['Warm Wheels · 1996 白色 Employee Holiday 原版 5SP / 10DOT 实物','https://warmwheels.com/hw/volkswagen-drag-bus/white-1996-rl5sp'],['South Texas Diecast · 原始 1996 员工圣诞款','https://southtexasdiecast.com/hwguide/vwbus.html'],['Hot Wheels Collectors News · 原始 1996 Drag Bus 铸模','https://hwcollectorsnews.com/vw-drag-bus-85mm-1996/']],dimensionNote:'独立员工节日实体，无可信公开玩具号（不编造）。白身、绿色祝福横幅、红衣圣诞老人、异径5辐/10孔后轮与白色铆接尾翼；原始 Drag Bus 全车壳向前翻起（实体铸模同源），动力为模拟估算。与后续 RLC 节日及展会版本严格分开。'},
 {id:7004,key:emplDairy,physicalSku:'00026',sku:'00026',employeeCode:'00026',physicalEdition:'employee-1998-00026-dairy-delivery-green-gold',employeeReleaseYear:1998,series:'员工限定',name:'Dairy Delivery 绿色三十周年 · 1998 员工节日',short:'Dairy Delivery Holiday 1998',make:'Hot Wheels · Dairy Delivery',year:1998,code:'E98',collection:'MATTEL EMPLOYEE HOLIDAY / 1998 / 00026',engine:'复古 V8 热棒送奶车（模拟估算）',layout:'前置后驱',drive:'RWD',gearbox:'4 速自动',gears:4,shift:.35,ps:350,kw:257,nm:522,kg:1740,zero100:7.3,vmax:185,rpm:{torque:[3300,3500],power:[4900,5200]},ratios:{gears:[3.06,1.63,1,.70],final:4.55},dims:{length:4.12,width:1.86,height:1.75,wheelbase:2.56,trackF:1.49,trackR:1.54},tyres:{front:'225/55 R16',rear:'235/53 R16',rimF:16,rimR:16},est:{lat:.78,brake:.82,down:0,redline:5900,front:.56},atlas:{half:2.40,y:.68,side:.60},paint:dairyGreen,trim:'#272923',wheel:'#c69a32',estimated:true,tall:true,sources:[['Warm Wheels · 1998 编号 00026 Spectraflame Green，金5辐实物','https://warmwheels.com/hw/dairy-delivery/spectraflame-green-1998-5sp'],['South Texas Diecast · 00026 员工 Happy Holidays、30 Years 车顶及金轮规格','https://www.southtexasdiecast.com/hwguide/dairydelivery_new.html']],dimensionNote:'1998 三十周年员工实体 00026 绿色金属光、红金 Hot Wheels 火焰标、侧上方 Happy Holidays、车顶 30 Years 和金5辐轮，透明玻璃灰色马来西亚底盘。1998 原始版本未确认可开门，不套用后期 2012 收藏版的开门设定。驾驶参数为估算。'}
);
EMPLOYEE_PAINT[emplBus]={id:7003,number:'1996 HOLIDAY BUS',finishes:[{name:'白色 Season’s Greetings · 1996 员工原版',ink:busWhite,paint:busWhite,coat:[-1,.15,.18,0],art:1},{name:'Drag Bus 白净漆（模拟）',ink:busWhite,paint:busWhite,coat:[-1,.18,.18,0]},{name:'Drag Bus 深红（模拟）',ink:'#8c272b',paint:'#8c272b',coat:[-1,.19,.18,0]}]};
EMPLOYEE_PAINT[emplDairy]={id:7004,number:'00026',finishes:[{name:'Spectraflame 绿 · 00026 员工原版',ink:dairyGreen,paint:dairyGreen,coat:[.05,.21,.15,0],art:1},{name:'Dairy 深绿净漆（模拟）',ink:'#225738',paint:'#225738',coat:[.08,.19,.15,0]},{name:'Dairy 深红（模拟）',ink:'#843137',paint:'#843137',coat:[.09,.18,.15,0]}]};
EMPLOYEE_ART[emplBus]=[a=>{
 const z=d=>d-2.06,R='#d12d29',G='#087e33',GD='#135b24',Y='#e6be49',W='#f4eee1',K='#202823',skin='#e3b58c';
 a.both(()=>{
  // Photographed original employee side graphic, reconstructed as vector
  // forms rather than imported photographic pixels. Green banner and Santa.
  a.fill(GD,[z(.94),1.20],[z(2.94),1.20],[z(3.18),1.29],[z(3.03),1.45],[z(1.00),1.46],[z(.92),1.38]);
  a.fill(G,[z(1.02),1.25],[z(2.95),1.25],[z(3.10),1.33],[z(2.96),1.41],[z(1.02),1.42],[z(.99),1.33]);
  a.word("SEASON'S GREETINGS",z(1.98),1.333,.112,Y,{squash:.79});
  a.word("& A GREAT '97",z(2.05),1.116,.120,K,{squash:.8});
  a.word('FROM THE',z(2.05),.974,.098,K,{squash:.8});
  const logo=z(a.flipped()?2.30:1.48),team=z(a.flipped()?1.48:2.30);
  a.fill(Y,[logo-.44,.865],[logo-.29,.938],[logo+.46,.902],[logo+.37,.792],[logo-.26,.785]);
  a.fill(R,[logo-.39,.866],[logo-.25,.914],[logo+.40,.891],[logo+.33,.811],[logo-.23,.805]);
  a.word('HOT WHEELS',logo,.86,.083,W,{slant:1,squash:.78});
  a.word('TEAM',team,.845,.114,K,{slant:1,squash:.86});
  a.fill(G,[z(1.03),.65],[z(2.69),.65],[z(2.69),.72],[z(1.03),.72]);
  // Santa's red coat, mittens, face, white beard and curled cap.
  const x=z(3.10),h=1.05;
  a.disc(K,x,h-.15,.231);a.disc(R,x,h-.15,.202);a.fill(R,[x-.21,h-.04],[x-.39,h+.08],[x-.37,h+.17],[x-.20,h+.10],[x+.15,h+.10],[x+.33,h+.16],[x+.38,h+.07],[x+.20,h-.06]);a.disc(W,x-.37,h+.15,.067);a.disc(W,x+.36,h+.14,.067);
  a.fill(W,[x-.17,h-.18],[x+.17,h-.18],[x+.15,h-.235],[x-.16,h-.235]);a.fill(K,[x-.17,h-.13],[x+.17,h-.13],[x+.17,h-.092],[x-.17,h-.092]);a.disc(Y,x,h-.11,.042);
  a.disc(W,x,h+.13,.159);a.disc(skin,x,h+.18,.117);a.fill(W,[x-.122,h+.17],[x-.06,h+.109],[x,h+.071],[x+.065,h+.11],[x+.12,h+.17],[x+.10,h+.008],[x,h-.05],[x-.11,h+.018]);
  a.fill(R,[x-.145,h+.236],[x-.13,h+.35],[x+.06,h+.38],[x+.13,h+.29],[x+.17,h+.23]);a.fill(W,[x-.15,h+.217],[x+.15,h+.217],[x+.15,h+.265],[x-.15,h+.265]);a.disc(W,x+.13,h+.31,.052);
  a.disc(K,x-.041,h+.196,.014);a.disc(K,x+.041,h+.196,.014);a.disc(R,x,h+.159,.019);
 });
}];
EMPLOYEE_ART[emplDairy]=[a=>{
 const z=d=>d-1.85,R='#bc312e',Y='#d7b451',W='#efe9c9',G='#24513c';
 const flame=(x,y,w,h)=>{a.fill(Y,[x-w*.52,y-h*.15],[x-w*.27,y+h*.20],[x+w*.07,y+h*.29],[x+w*.51,y+h*.16],[x+w*.31,y-h*.20],[x-w*.31,y-h*.22]);a.fill(R,[x-w*.47,y-h*.10],[x-w*.27,y+h*.15],[x+w*.06,y+h*.22],[x+w*.43,y+h*.13],[x+w*.26,y-h*.15],[x-w*.27,y-h*.16]);a.word('HOT WHEELS',x,y,.115,W,{slant:1,squash:.90});};
 a.both(()=>{a.fill(G,[z(1.90),1.24],[z(2.12),1.50],[z(3.81),1.50],[z(3.81),1.24]);a.line(Y,.014,[z(1.96),1.25],[z(2.15),1.475],[z(3.75),1.475],[z(3.75),1.265],[z(1.96),1.265]);a.word('HAPPY HOLIDAYS',z(2.91),1.365,.114,Y,{slant:1,squash:.9});flame(z(1.48),.875,.73,.43);});
 a.top(()=>{a.word('30 YEARS',z(2.46),-.20,.19,Y,{slant:1,squash:.88});a.fill(Y,[z(1.74),.025],[z(2.12),.25],[z(3.25),.25],[z(3.35),.13],[z(3.11),-.01],[z(1.86),-.06]);a.fill(R,[z(1.84),.052],[z(2.15),.218],[z(3.20),.218],[z(3.26),.13],[z(3.07),.015],[z(1.99),.005]);a.word('HOT WHEELS',z(2.55),.115,.135,W,{slant:1,squash:.87});});
}];
