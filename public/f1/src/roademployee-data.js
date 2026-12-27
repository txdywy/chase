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

const passionHoliday='employee-1992-purple-passion-silver',passionSilver='#c2c6c7';
EMPLOYEE_CARS.push({id:7005,key:passionHoliday,code:'EPP',physicalSku:null,sku:null,employeeCode:'1992-SEASONS-GREETINGS-93',physicalEdition:'employee-1992-purple-passion-silver-seasons-greetings-1993',employeeReleaseYear:1992,series:'员工限定',name:'Purple Passion 银色 25 周年 · 1992 员工节日',short:'Purple Passion Holiday 1992',make:'Mercury · Hot Wheels',year:1951,collection:'MATTEL EMPLOYEE HOLIDAY / 1992 / SEASON’S GREETINGS 1993',engine:'复古 Mercury V8 改装（模拟估算）',layout:'前置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.35,ps:250,kw:184,nm:410,kg:1560,zero100:8.1,vmax:195,rpm:{torque:[2800,3200],power:[4200,4800]},dims:{length:5.10,width:1.99,height:1.29,wheelbase:2.91,trackF:1.56,trackR:1.54},tyres:{front:'215/70 R15',rear:'215/70 R15',rimF:15,rimR:15},est:{lat:.76,brake:.80,down:0,redline:5300,front:.55},paint:passionSilver,trim:'#b73534',wheel:'#bfc2c0',estimated:true,sources:[['Warm Wheels · 1992 员工圣诞银色原版与绿火焰、红色内饰、白边轮资料','https://warmwheels.com/hw/purple-passion/silver-1992-ww'],['Hot Wheels Collectors News · 1990 原始铸模、25周年车顶字样','https://hwcollectorsnews.com/purple-passion-75mm-1990/'],['Purple-Passion.nl · 原始1993贺年卡及1992同时期实体铸模照片','https://www.purple-passion.nl/PP-1990/PP-1990.htm']],dimensionNote:'1992 年末员工圣诞礼物，1993 年 25 周年贺年题字。依据同时期实体图：1951 Mercury Club Coupe 低顶改装、平滑后轮裙、银色镀铬、深浅绿长扇形侧贴与前盖图案，红色座舱、透明玻璃、白边轮。员工原始 SKU 未公开；不同包装不虚增数量，未确认可开的部件保持固定。车辆参数为模拟估算。'});
EMPLOYEE_PAINT[passionHoliday]={id:7005,number:'1992-SEASONS-GREETINGS-93',finishes:[{name:'银色绿扇形 · 1992 圣诞员工原版',ink:passionSilver,paint:passionSilver,coat:[0,.0,.07,0],art:1},{name:'Purple Passion 镀铬净面（模拟）',ink:passionSilver,paint:passionSilver,coat:[0,.0,.10,0]},{name:'Purple Passion 钢青（模拟）',ink:'#727e84',paint:'#727e84',coat:[.18,.22,.15,0]}]};
EMPLOYEE_ART[passionHoliday]=[a=>{const z=d=>d-2.37,L='#8fc879',D='#285640';
 a.both(()=>{const shape=(c,y,h,d0,d1)=>a.fill(c,[z(d0),y],[z(d0+.18),y+h*.54,z(d0+.22),y+h,z(d0+.5),y+h*.63],[z(d0+.76),y+h*.25,z(d1-.65),y+h*.13,z(d1),y],[z(d1-.65),y-h*.10,z(d0+.68),y-h*.24,z(d0+.45),y-h*.47],[z(d0+.20),y-h*.46,z(d0+.13),y-h*.2,z(d0),y]);shape(D,.52,.26,.68,4.69);shape(L,.52,.205,.75,4.51);shape(D,.39,.095,1.32,4.62);shape(L,.39,.057,1.40,4.46);});
 a.top(()=>{for(const s of [-1,1]){a.fill(D,[z(.24),s*.04],[z(.49),s*.42,z(.82),s*.53,z(1.13),s*.39],[z(1.45),s*.12],[z(.69),s*.09]);a.fill(L,[z(.35),s*.07],[z(.60),s*.37,z(.81),s*.45,z(1.04),s*.33],[z(1.29),s*.14],[z(.67),s*.13]);}
 a.word('SEASON’S',z(2.28),-.16,.12,D,{turn:Math.PI/2,squash:.94});a.word('GREETINGS',z(2.44),-.16,.12,D,{turn:Math.PI/2,squash:.94});a.word('25th ANNIVERSARY',z(2.64),-.16,.073,D,{turn:Math.PI/2,squash:.91});a.word('1993',z(2.80),-.16,.106,D,{turn:Math.PI/2});a.word('HOT WHEELS',z(2.96),-.16,.063,D,{turn:Math.PI/2,slant:1});});}];

// Independently sourced employee Holiday physical editions, no convention duplicates.
EMPLOYEE_CARS.push({"engine":"12.7 L 直六 涡轮柴油","layout":"前置后双桥驱动","drive":"RWD","gearbox":"6 速手动","ps":558,"kw":410,"nm":2300,"kg":5600,"zero100":12,"vmax":155,"gears":6,"shift":0.42,"rpm":{"torque":[1200,1500],"power":[2300,2300]},"dims":{"length":7.28,"width":2.17,"height":2.39,"wheelbase":4.197,"trackF":1.64,"trackR":1.56},"tyres":{"front":"235/65 R21","rear":"235/65 R21","rimF":21,"rimR":21},"est":{"lat":0.66,"brake":0.64,"down":0,"redline":2700,"front":0.42,"cda":3},"open":{"name":["翻起外壳","放下外壳"],"view":2,"angle":-0.7,"shot":{"a":1.9,"R":15.5,"h":4.6,"y":1.95,"z":-0.2}},"trim":"#a3a3a0","tall":true,"id":7006,"key":"employee-2000-00003","code":"ER0","name":"Rocket Oil 银绿三色 · 2000 员工节日","short":"Rocket Oil Holiday 2000","make":"Hot Wheels · Mattel Employee","year":2000,"employeeReleaseYear":2000,"physicalSku":"00003","sku":"00003","employeeCode":"00003","physicalEdition":"employee-2000-00003","series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 2000 / 00003","paint":"#23774b","wheel":"#c6c8c6","estimated":true,"sources":[["HW Price Guide · 正版员工实物包装与涂装照片","https://hwpriceguide.com/item/2000-mattel-employee-holiday-rocket-oil/"],["Hot Wheels Collector Newsletter · 00003 绿银与红黑条纹原版","https://hwcollectorsnews.com/rocket-oil-112mm-2000/"],["Wheel Wonderland · 2000 00003 物理编号","https://www.wheelwonderland.com/en/hot-wheels-2000/rocket-oil-00003/"]],"dimensionNote":"原版绿银双段铸造油罐车，三轴、黄透明玻璃、镀锌底盘、红黑细条和 Happy Holidays 2000 车身字样；整体车壳前翻原有机构，非另一年 RLC 涂装。 原版照片与目录交叉核实，游戏动力为估算。"});
EMPLOYEE_PAINT["employee-2000-00003"]={"id":7006,"number":"00003","finishes":[{"name":"2000 原版员工涂装","ink":"#23774b","paint":"#23774b","coat":[0.0,0.15,0.11,0],"art":1},{"name":"2000 净漆（模拟）","ink":"#23774b","paint":"#23774b","coat":[0.0,0.15,0.11,0]},{"name":"2000 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.08,0.19,0.18,0]}]};
EMPLOYEE_CARS.push({"engine":"复古 V8 热棒送奶车（模拟估算）","layout":"前置后驱","drive":"RWD","gearbox":"4 速自动","ps":350,"kw":257,"nm":522,"kg":1740,"zero100":7.3,"vmax":185,"gears":4,"shift":0.35,"rpm":{"torque":[3300,3500],"power":[4900,5200]},"dims":{"length":4.12,"width":1.86,"height":1.75,"wheelbase":2.56,"trackF":1.49,"trackR":1.54},"tyres":{"front":"225/55 R16","rear":"235/53 R16","rimF":16,"rimR":16},"est":{"lat":0.78,"brake":0.82,"down":0,"redline":5900,"front":0.56},"trim":"#e4e2dc","tall":true,"id":7007,"key":"employee-2010-w1326","code":"EDD","name":"Dairy Delivery 红白花纹 · 2010 员工节日","short":"Dairy Holiday 2010","make":"Hot Wheels · Mattel Employee","year":1950,"employeeReleaseYear":2010,"physicalSku":"W1326","sku":"W1326","employeeCode":"W1326","physicalEdition":"employee-2010-W1326","series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 2010 / W1326","paint":"#b31b34","wheel":"#c6c8c6","estimated":true,"atlas":{"half":2.60,"y":0.66,"side":0.54,"tail":3.74},"sources":[["HW Price Guide · 正版员工实物包装与涂装照片","https://hwpriceguide.com/item/2010-mattel-employee-holiday-dairy-delivery/"],["Die Carz · W1326 2010 实体红色、白内饰、透明玻璃、白边轮","https://diecarz.com/cars/hotwheels/dairy-delivery-173577"],["Wheel Wonderland · W1326 原始员工编号","https://www.wheelwonderland.com/en/hot-wheels-2010/dairy-delivery-w1326/"]],"dimensionNote":"2010 原版红色 Spectraflame，白色内饰和白边五辐轮；按实物重画红白装饰卷纹和 Season’s Greetings、Hot Wheels 2010，固定箱体。 原版照片与目录交叉核实，游戏动力为估算。"});
EMPLOYEE_PAINT["employee-2010-w1326"]={"id":7007,"number":"W1326","finishes":[{"name":"2010 原版员工涂装","ink":"#b31b34","paint":"#b31b34","coat":[0.0,0.15,0.11,0],"art":1},{"name":"2010 净漆（模拟）","ink":"#b31b34","paint":"#b31b34","coat":[0.0,0.15,0.11,0]},{"name":"2010 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.08,0.19,0.18,0]}]};
EMPLOYEE_CARS.push({"engine":"2.3 L 机械增压水平对置四缸（模拟估算）","layout":"中置后驱","drive":"RWD","gearbox":"3 速自动","ps":406,"kw":299,"nm":520,"kg":1190,"zero100":3.9,"vmax":214,"gears":3,"shift":0.27,"rpm":{"torque":[4400,4400],"power":[6400,6400]},"dims":{"length":4.215,"width":1.72,"height":1.97,"wheelbase":2.66,"trackF":1.4,"trackR":1.29},"tyres":{"front":"205/46 R15","rear":"380/58 R22","rimF":15,"rimR":22},"est":{"lat":0.86,"brake":0.88,"redline":7000,"front":0.4},"open":{"name":["翻开整车壳","合上车壳"],"view":2,"angle":1.04,"shot":{"a":2.45,"R":10.1,"h":3.45,"y":1.18,"z":-0.1}},"trim":"#bfc2c2","tall":true,"id":7008,"key":"employee-2009-p9116","code":"EVB","name":"VW Drag Bus 镀铬红轮 · 2009 员工节日","short":"Drag Bus 2009 Chrome","make":"Volkswagen · Mattel Employee","year":1963,"employeeReleaseYear":2009,"physicalSku":"P9116","sku":"P9116","employeeCode":"P9116","physicalEdition":"employee-2009-P9116","series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 2009 / P9116","paint":"#c6c8c9","wheel":"#b31b2e","estimated":true,"atlas":{"half":2.60,"y":0.64,"side":0.50,"tail":3.94},"sources":[["HW Price Guide · 正版员工实物包装与涂装照片","https://hwpriceguide.com/item/2009-mattel-employee-holiday-volkswagen-drag-bus/"],["Warm Wheels · P9116 2009 原版铬面、红玻璃与红白边五辐","https://warmwheels.com/hw/volkswagen-drag-bus/chrome-2009"]],"dimensionNote":"泰国原版 P9116 抛光镀铬，暗红透明塑料、白边红色五辐、侧面银火焰、反铬车顶及 From Mattel 2009。保存真实前翻车身与原版独立底盘。 原版照片与目录交叉核实，游戏动力为估算。"});
EMPLOYEE_PAINT["employee-2009-p9116"]={"id":7008,"number":"P9116","finishes":[{"name":"2009 原版员工涂装","ink":"#c6c8c9","paint":"#c6c8c9","coat":[0,0,0.1,0],"art":1},{"name":"2009 净漆（模拟）","ink":"#c6c8c9","paint":"#c6c8c9","coat":[0,0,0.1,0]},{"name":"2009 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.08,0.19,0.18,0]}]};
EMPLOYEE_CARS.push({"engine":"5.7 L V8 350","layout":"前置后驱","drive":"RWD","gearbox":"4 速手动","ps":325,"kw":239,"nm":475,"kg":1290,"zero100":6.6,"vmax":206,"gears":4,"shift":0.3,"rpm":{"torque":[3600,3600],"power":[5400,5400]},"dims":{"length":4.34,"width":1.82,"height":1.562,"wheelbase":2.845,"trackF":1.5,"trackR":1.51},"tyres":{"front":"205/60 R16","rear":"225/60 R16","rimF":16,"rimR":16},"est":{"lat":0.78,"brake":0.78,"down":0,"redline":5800,"front":0.5},"trim":"#b21f31","id":7009,"key":"employee-1997-fat-fendered-40-white","code":"EF4","name":"Fat Fendered ’40 白色冬青 · 1997 员工节日","short":"Fat Fendered 40 Holiday","make":"Ford · Mattel Employee","year":1940,"employeeReleaseYear":1997,"physicalSku":null,"sku":null,"employeeCode":"1997 WHITE BW HOLIDAY","physicalEdition":"employee-1997-fat-fendered-40-white-bw","series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 1997 / FAT FENDERED 40","paint":"#f3f0e9","wheel":"#c6c8c6","estimated":true,"sources":[["HW Price Guide · 正版员工实物包装与涂装照片","https://hwpriceguide.com/item/1997-mattel-employee-holiday-fat-fendered-40/"],["South Texas Diecast · 1997 员工白色、红绿冬青、原版 BW","https://southtexasdiecast.com/hwguide/fatfendered40.html"],["Warm Wheels · 1997 白色 BW 实体变体","https://warmwheels.com/hw/fat-fendered-40/white-1997-bw"]],"dimensionNote":"原版白色实体、红色玻璃、银色五孔 BW 黑轮胎，车侧真实冬青、红丝带与金铃，车顶 Happy Holidays 97。固定车壳，不添加现代 RLC 后备箱开启机构。 原版照片与目录交叉核实，游戏动力为估算。"});
EMPLOYEE_PAINT["employee-1997-fat-fendered-40-white"]={"id":7009,"number":"1997 HOLIDAY","finishes":[{"name":"1997 原版员工涂装","ink":"#f3f0e9","paint":"#f3f0e9","coat":[-1,0.16,0.16,0],"art":1},{"name":"1997 净漆（模拟）","ink":"#f3f0e9","paint":"#f3f0e9","coat":[-1,0.16,0.16,0]},{"name":"1997 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.08,0.19,0.18,0]}]};
EMPLOYEE_CARS.push({"engine":"5.0 L V8 机械增压","layout":"前置后驱","drive":"RWD","gearbox":"3 速自动","ps":406,"kw":299,"nm":610,"kg":1780,"zero100":6.6,"vmax":188,"gears":3,"shift":0.3,"rpm":{"torque":[3400,3400],"power":[5600,5600]},"dims":{"length":4.83,"width":1.95,"height":1.82,"wheelbase":2.794,"trackF":1.56,"trackR":1.56},"tyres":{"front":"225/70 R15","rear":"235/70 R15","rimF":15,"rimR":15},"est":{"lat":0.76,"brake":0.76,"down":0,"redline":6000,"front":0.52},"open":{"name":["翻开前部车壳","合上前部车壳"],"view":1,"angle":-1.0,"shot":{"a":1.35,"R":7.8,"h":3.20,"y":1.0,"z":-0.82}},"trim":"#bd923f","tall":true,"id":7010,"key":"employee-1999-00002","code":"EF6","name":"1956 Ford F-100 Panel 红金 · 1999 员工节日","short":"Ford Panel 1999 Holiday","make":"Ford · Mattel Employee","year":1956,"employeeReleaseYear":1999,"physicalSku":"00002","sku":"00002","employeeCode":"00002","physicalEdition":"employee-1999-00002","series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 1999 / 00002","paint":"#b32b4d","wheel":"#c9a13e","estimated":true,"atlas":{"half":2.70,"y":0.65,"side":0.53,"tail":4.52},"sources":[["HW Price Guide · 正版员工实物包装与涂装照片","https://hwpriceguide.com/item/1999-mattel-employee-holiday-56-ford-truck/"],["Model Car Database · 00002 1999 独立实体编号","https://modelcardatabase.com/model/ford-56-truck-hot-wheels-00002-452499"],["Hot Wheels Collector Newsletter · 原版铸造与开启机构","https://hwcollectorsnews.com/56-ford-truck-70mm-1999/"],["Original First Edition · 真实前部翻开","https://warmwheels.com/hw/56-ford-truck/light-blue-gray-1999-5sp"],["Warm Wheels 00002 实际拆卡顶侧照片、黄色玻璃及镀金内饰","https://warmwheels.com/hw/56-ford-truck/spectraflame-red-1999-cddrr"]],"dimensionNote":"根据原版员工金卡实车，红色偏玫红 Spectraflame、金色 Real Riders、金镀铬底盘与 V8、黄透明塑料，Happy Holidays、车顶礼物标签、银金蝴蝶结和丝带以及浅金 Hot Wheels 侧标。原模完整前翼/机盖向前翻开，固定镀铬 V8 和独立轮轴。 Warm Wheels 00002 实际拆卡多角度色彩核实，原版照片与目录交叉核实，游戏动力为估算。"});
EMPLOYEE_PAINT["employee-1999-00002"]={"id":7010,"number":"00002","finishes":[{"name":"1999 原版员工涂装","ink":"#b32b4d","paint":"#b32b4d","coat":[0.0,0.15,0.11,0],"art":1},{"name":"1999 净漆（模拟）","ink":"#b32b4d","paint":"#b32b4d","coat":[0.0,0.15,0.11,0]},{"name":"1999 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.08,0.19,0.18,0]}]};

// A hand-redrawn Hot Wheels flame mark using the same distinctive period
// colors and wordmark layout as the photographed employee gifts.
function holidayMark(a,z,y,w,h){
 const R='#b51f25',Y='#ffe16a',W='#fff1ca';
 a.fill(R,[z-w*.69,y+h*.07],[z-w*.50,y+h*.28],[z-w*.60,y+h*.44],[z-w*.23,y+h*.34],[z+w*.34,y+h*.39],[z+w*.56,y+h*.22],[z+w*.58,y-h*.16],[z+w*.34,y-h*.40],[z-w*.20,y-h*.32],[z-w*.48,y-h*.20]);
 a.line(W,.012,[z-w*.30,y+h*.32],[z+w*.31,y+h*.39],[z+w*.56,y+h*.22],[z+w*.58,y-h*.16],[z+w*.34,y-h*.40],[z-w*.20,y-h*.32]);
 a.word('HOT WHEELS',z+.025,y,h*.48,Y,{slant:1,squash:.72});
}
function holly(a,z,y,dx=.10,dy=.055){
 const G='#37623d',L='#618f43',R='#c32c31',D='#7c2228';
 for(const s of[-1,1]){a.fill(G,[z,y],[z+s*dx*.26,y+dy*.3],[z+s*dx*.22,y+dy*.87],[z+s*dx*.66,y+dy*.60],[z+s*dx*.86,y+dy*1.02],[z+s*dx,y+dy*.42],[z+s*dx*.61,y+dy*.26],[z+s*dx*.66,y-dy*.18],[z+s*dx*.23,y-dy*.12]);a.line(L,.008,[z,y],[z+s*dx*.84,y+dy*.56]);}
 for(const [x,h]of [[-.022,-.008],[.022,-.008],[0,.027]]){a.disc(D,z+x,y+h,.030);a.disc(R,z+x-.004,y+h+.004,.024);}
}
EMPLOYEE_ART['employee-2000-00003']=[a=>{
 const z=d=>d-2.8185,R='#b92326',G='#356544',K='#272725',Y='#f5d35b';
 a.both(()=>{
  // Long thin red stripe at the green/silver belt with black shadow.
  const line=[[.08,1.405],[.60,1.43],[1.62,1.44],[2.40,1.44],[4.50,1.42],[5.30,1.36],[6.10,1.14],[6.93,.62]];
  a.line(K,.052,...line.map(([d,h])=>[z(d),h-.012]));a.line(R,.032,...line.map(([d,h])=>[z(d),h]));
  holidayMark(a,z(3.53),1.84,.85,.37);
  a.word('HAPPY HOLIDAYS',z(3.56),1.22,.158,R,{squash:.91});a.word('2000',z(3.54),1.04,.108,R,{squash:1});
  for(let i=0;i<3;i++)holly(a,z(3.14+i*.34),.87,.19,.07);
 });
}];
EMPLOYEE_ART['employee-2010-w1326']=[a=>{
 const z=d=>d-2.025,W='#fff5e8',R='#b52236',D='#9a1627';
 a.both(()=>{
  a.word('Season’s Greetings',z(3.05),1.53,.115,W,{slant:1,squash:.91});
  a.word('HOT WHEELS · 2010',z(3.05),1.38,.067,W,{squash:.87});
  // The source side has a dense ornamental red/white flourish across
  // the entire lower panel, including the fender crowns, not isolated icons.
  const curls=[[.65,.63,.22,.22,1],[1.00,.79,.23,.20,-1],[1.27,.57,.22,.19,1],[1.59,.83,.24,.22,-1],[1.86,.56,.24,.20,1],[2.12,.84,.23,.21,1],[2.41,.56,.25,.20,-1],[2.72,.84,.22,.21,1],[3.01,.54,.22,.20,-1],[3.28,.80,.21,.20,1],[3.53,.58,.18,.18,-1]];
  for(const [d,y,rx,ry,sgn] of curls){
   const x=z(d);
   // Wide filled paisley leaf, red inset, and two fine tapered curls.
   a.fill(W,[x-rx,y-ry],[x-rx*1.07,y+ry*.6,x-rx*.16,y+ry*1.2,x+rx*.72,y+ry*.51],[x+rx*1.17,y+ry*.07,x+rx*.64,y-ry*.59,x+rx*.22,y-ry*.38],[x-rx*.25,y-ry*.15,x+rx*.42,y+ry*.20,x+rx*.48,y+ry*.02],[x+rx*.62,y-ry*.28,x+rx*.13,y-ry*.55,x-rx*.54,y-ry*.76],[x-rx,y-ry]);
   a.line(R,.017,[x-rx*.80,y-ry*.52],[x-rx*.95,y+ry*.42,x-rx*.04,y+ry*.89,x+rx*.60,y+ry*.38],[x+rx*.89,y+ry*.04,x+rx*.47,y-ry*.31,x+rx*.22,y-ry*.12]);
   const spiral=[];for(let j=0;j<=25;j++){let t=j/25,ang=sgn*(.32+t*2.5*Math.PI);let rr=(1-t)*.84+.05;spiral.push([x+rx*rr*Math.cos(ang),y+ry*rr*Math.sin(ang)]);}
   a.line(W,.027,...spiral);
   for(let j=0;j<3;j++){a.disc(W,x+sgn*rx*(.4+.22*j),y-ry*(.82-.16*j),.024);a.disc(R,x+sgn*rx*(.4+.22*j),y-ry*(.82-.16*j),.011);}
  }
  // Connecting serpentine tendrils keep the continuous livery readable
  // when wrapped around the true 3D wheel arches.
  for(let j=0;j<10;j++){let x=z(.69+j*.29),y=.49+(j%2)*.25;a.line(W,.031,[x-.11,y],[x-.07,y+.14,x+.11,y+.16,x+.16,y+.02],[x+.21,y-.085,x+.08,y-.12,x+.025,y-.04]);}
 });
}];
EMPLOYEE_ART['employee-2009-p9116']=[a=>{
 const z=d=>d-1.99,S='#b8b9b7',L='#e7e7e2',C='#8d9093',R='#ad2635',K='#4f5053';
 a.both(()=>{
  // Continuous silver reverse-flame with three narrow curled branches:
  // the actual polished chrome portions remain visible between tips.
  a.fill(S,[z(.42),1.04],
   [z(.68),1.19,z(.92),1.12,z(1.20),1.04],
   [z(1.50),.88,z(1.65),1.12,z(1.97),1.16],
   [z(2.25),1.22,z(2.44),1.10,z(2.68),1.06],
   [z(3.08),.95,z(3.38),1.08,z(3.86),1.18],
   [z(3.52),.96,z(3.22),.87,z(2.87),.95],
   [z(2.56),1.06,z(2.43),1.02,z(2.20),.87],
   [z(1.92),.75,z(1.67),.88,z(1.49),.95],
   [z(1.15),1.03,z(.87),.82,z(.42),.85]);
  a.fill(S,[z(.44),.78],
   [z(.73),.91,z(.93),.84,z(1.20),.72],
   [z(1.45),.58,z(1.64),.73,z(1.93),.81],
   [z(2.20),.91,z(2.42),.76,z(2.73),.71],
   [z(3.03),.67,z(3.36),.82,z(3.94),.77],
   [z(3.54),.58,z(3.16),.49,z(2.80),.59],
   [z(2.37),.70,z(2.04),.61,z(1.70),.52],
   [z(1.37),.44,z(.96),.60,z(.44),.57]);
  a.fill(S,[z(1.15),.52],[z(1.43),.60,z(1.60),.54,z(1.90),.45],[z(2.20),.37,z(2.56),.54,z(3.10),.52],[z(2.86),.43,z(2.29),.32,z(1.80),.38],[z(1.47),.43,z(1.25),.36,z(1.06),.39]);
  a.word('Happy',z(.62),1.27,.102,R,{slant:1,squash:.79});a.word('Holidays',z(.66),1.14,.100,R,{slant:1,squash:.77});
 });
 a.top(()=>{a.fill(S,[z(.30),-.61],[z(3.75),-.61],[z(3.95),-.43],[z(3.95),.43],[z(3.75),.61],[z(.30),.61]);
  for(const side of[-1,1])for(let j=0;j<3;j++){let x=side*(.16+j*.15);a.fill(C,[z(.32),x-.045],[z(.79),x-.090,z(1.14),x+.10,z(1.48),x+.025],[z(1.81),x-.10,z(2.13),x+.08,z(2.55),x+.035],[z(2.88),x-.01,z(3.11),x+.09,z(3.47),x+.09],[z(3.05),x-.06,z(2.57),x-.065,z(2.21),x-.02],[z(1.85),x+.08,z(1.47),x-.07,z(1.08),x-.02],[z(.78),x+.08,z(.50),x+.03,z(.32),x+.045]);}
  a.word('FROM: MATTEL 2009',z(3.72),0,.090,K,{turn:Math.PI/2,squash:.77});
 });
}];
EMPLOYEE_ART['employee-1997-fat-fendered-40-white']=[a=>{
 const z=d=>d-1.86,G='#2d613b',W='#f8edcf',R='#b5212f',Y='#c39c43';
 a.both(()=>{
  a.line(Y,.016,[z(1.10),.90],[z(1.25),.78],[z(1.76),.72],[z(2.21),.88],[z(2.61),.72],[z(3.03),.85]);
  for(let i=0;i<8;i++)holly(a,z(1.27+i*.254),.91+Math.sin(i*1.1)*.066,.13,.075);
  for(const [d,y] of [[1.75,.75],[2.51,.76]]){a.line(Y,.017,[z(d),y],[z(d-.03),y-.16]);a.fill(Y,[z(d-.056),y-.16],[z(d+.022),y-.16],[z(d+.055),y-.25],[z(d-.09),y-.25]);a.disc(R,z(d-.017),y-.264,.022);}
 });
 a.top(()=>{a.word('HAPPY',z(2.17),-.08,.132,G,{turn:Math.PI/2,slant:1});a.word('HOLIDAYS ’97',z(2.48),.04,.116,G,{turn:Math.PI/2,slant:1,squash:.86});
  for(let i=0;i<4;i++)holly(a,z(.37+i*.19),-.02,.10,.065);
 });
}];
EMPLOYEE_ART['employee-1999-00002']=[a=>{
 const z=d=>d-2.257,R='#a3284a',W='#fff1d4',Y='#dbc68e',S='#a4a58e',G='#4c4a39';
 a.both(()=>{
  a.word('HAPPY HOLIDAYS ’99',z(3.42),1.53,.143,W,{slant:1,squash:.84});
  // Loose original shows a diagonal silver-gold gift ribbon, not the
  // candy cane illustrated on its packaging. It crosses the front door.
  a.line(G,.102,[z(3.04),1.76],[z(2.88),1.57],[z(2.70),1.27],[z(2.43),1.04],[z(2.19),.96]);
  a.line(Y,.081,[z(3.04),1.76],[z(2.88),1.57],[z(2.70),1.27],[z(2.43),1.04],[z(2.19),.96]);
  a.line(W,.014,[z(3.07),1.76],[z(2.91),1.57],[z(2.73),1.27],[z(2.46),1.04],[z(2.22),.96]);
  a.fill(Y,[z(1.88),.88],[z(2.15),1.06],[z(2.47),1.16],[z(2.80),1.14],[z(2.97),1.03],[z(2.79),.86],[z(2.46),.81],[z(2.11),.77]);
  a.line(W,.016,[z(1.88),.88],[z(2.15),1.06],[z(2.47),1.16],[z(2.80),1.14],[z(2.97),1.03],[z(2.79),.86],[z(2.46),.81],[z(2.11),.77],[z(1.88),.88]);
  a.word('HOT WHEELS',z(2.45),.95,.113,W,{slant:1,squash:.73});
  a.word('FROM THE',z(2.86),.73,.055,W,{squash:.85});a.word('HOT WHEELS GROUP',z(2.91),.64,.049,W,{squash:.78});
 });
 a.top(()=>{
  // Bow, silver ribbons, and a white gift label seen on actual roof.
  a.line(G,.115,[z(2.62),-.69],[z(3.13),0],[z(3.08),.69]);a.line(Y,.086,[z(2.62),-.69],[z(3.13),0],[z(3.08),.69]);
  const x=z(3.17);
  for(const s of[-1,1]){
   a.fill(G,[x,0],[x+s*.50,.09],[x+s*.49,.36],[x+s*.24,.39],[x+s*.06,.14],[x,0]);
   a.fill(Y,[x+s*.06,.025],[x+s*.45,.10],[x+s*.44,.31],[x+s*.23,.33],[x+s*.09,.13],[x+s*.06,.025]);
   a.fill(S,[x,.02],[x+s*.35,-.34],[x+s*.50,-.29],[x+s*.34,-.08],[x,0]);
   a.line(W,.016,[x+s*.06,.08],[x+s*.45,.13],[x+s*.43,.29]);
  }
  a.disc(G,x,0,.11);a.disc(Y,x,0,.079);
  const tag=[[2.32,-.03],[2.75,-.31],[3.04,-.11],[2.65,.21]].map(([d,x])=>[z(d),x]);
  a.fill(W,...tag);a.line(G,.020,...tag,tag[0]);a.word('TO:',z(2.63),-.045,.062,G,{turn:-.45});a.word('HAPPY',z(2.66),.015,.055,G,{turn:-.45,squash:.85});
 });
}];
