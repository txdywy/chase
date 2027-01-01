import {studio} from './roadconv-kit.js?v=2';
// Documented Mattel employee gifts are a separate physical collection. The
// 1989 D1/D2 catalog references are variation labels, NOT invented toy SKUs.
const otto='employee-2008-p3114',pink='#dd25a4',white='#f4f4ed',chrome='#c4c5c6';
const common={make:'Chevrolet · Hot Wheels',year:1957,employeeReleaseYear:1989,series:'员工限定',collection:'MATTEL EMPLOYEE HOLIDAY / 1989 / 57 CHEVY',engine:'镀铬八喉 V8（模拟）',layout:'前置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.31,ps:435,kw:320,nm:620,kg:1660,zero100:5.5,vmax:220,rpm:{torque:[3800,3900],power:[5300,5500]},dims:{length:5.09,width:1.877,height:1.840,wheelbase:2.921,trackF:1.480,trackR:1.450},tyres:{front:'245/70 R17',rear:'275/71 R20',rimF:17,rimR:20},atlas:{half:2.62,y:.62},est:{lat:.78,brake:.78,down:0,redline:6100,front:.57},trim:'#53272d',wheel:'#c3c4c3',estimated:true,physicalSku:null,sku:null,dimensionNote:'1989 员工节日原版，Happy Holidays 与冬青彩印、亮绿尾翼饰板、红色透明车窗、裸露八喉发动机及黑边轮，非后期 RLC 57 Chevy。HCN D1/D2 为变体标识，原始 SKU 不详。车身按两台实物照片重画：高尾翼硬顶、漆色窗柱、开孔机盖上的双排八支短喉管、侧排气和黑边轮。游戏动力为估算。'};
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
// The print of 1989, from the side view of the white car: a green fin in a dark line, a bow of red ribbon with holly on the door, the wish below it.
const holiday=light=>a=>{const z=d=>d-2.2105,green='#58a765',dark='#1f2a22',red='#c4202a',wine='#6b161c',ink=light?'#e2383c':'#a81f26',leaf='#3f9a58',
  poly=(c,...q)=>a.fill(c,...q.map(([d,y])=>[z(d),y])),edge=(w,...q)=>a.line(dark,w,...q.map(([d,y])=>[z(d),y]));
 a.both(()=>{
  const fin=[[3.06,1.030],[3.40,1.085],[3.90,1.190],[4.40,1.290],[4.80,1.350],[5.12,1.390],[5.12,.860],[4.66,.820],[4.44,.985],[4.16,1.095],[3.80,1.110],[3.46,1.080]];
  poly(green,...fin);edge(.014,...fin,fin[0]);
  // (the line that runs on along the door to the front wheel)
  edge(.013,[3.06,1.030],[2.70,1.016],[2.20,1.002],[1.62,.950],[1.42,.925]);
  const ribbon=(c,k)=>{poly(c,[2.42,1.065+k],[2.66,1.100+k],[2.86,1.055+k],[3.02,1.135+k],[3.13,1.090],[3.04,1.015-k],[2.84,.970-k],[2.64,1.018-k],[2.42,.995-k]);
   poly(c,[2.00,1.055+k],[1.82,1.075+k],[1.66,1.000+k],[1.46,1.015+k],[1.52,.940],[1.44,.865-k],[1.68,.915-k],[1.84,.995-k],[2.00,.985-k]);};
  ribbon(wine,.010);ribbon(red,-.006);poly(wine,[2.84,1.055],[2.96,1.105],[2.97,1.065],[2.86,1.018]);poly(wine,[1.67,.995],[1.56,1.000],[1.58,.965],[1.69,.955]);
  const sprig=(d,y,l,w,turn)=>{const c=Math.cos(turn),s=Math.sin(turn),n=4,pts=[];for(const k of [1,-1])for(let i=0;i<=n*2;i++){const u=(k>0?i:n*2-i)/(n*2),h=k*w*(Math.sin(Math.PI*u)**.7)*(i%2?.62:1);pts.push([d+(u*l)*c-h*s,y+(u*l)*s+h*c]);}
   poly(leaf,...pts);edge(.007,...pts,pts[0]);edge(.006,[d,y],[d+l*.85*c,y+l*.85*s]);};
  for(const [l,w,t] of [[.34,.062,.42],[.36,.066,2.80],[.33,.060,-.34],[.34,.060,3.52],[.20,.050,1.45]])sprig(2.20,1.035,l,w,t);
  for(const [d,y] of [[2.15,1.055],[2.26,1.060],[2.205,.995]]){a.disc(wine,z(d),y,.060);a.disc(red,z(d),y,.050);a.disc('#e8606a',z(d-.014),y+.016,.012);}
  a.word('Happy Holidays',z(2.33),.800,.180,ink,{squash:.86});
  a.word('HOT WHEELS 1989',z(2.50),.648,.076,light?'#6cc088':'#2f7a4c',{squash:1.02});
  poly(green,[1.94,.695],[1.50,.695],[1.50,.680],[1.94,.680]);poly(green,[1.94,.670],[1.50,.670],[1.50,.646],[1.94,.646]);
 });
};
export const EMPLOYEE_ART={'employee-1989-57chevy-d1':[holiday()],'employee-1989-57chevy-d2':[holiday(true)]};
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
EMPLOYEE_CARS.push({id:7005,key:passionHoliday,code:'EPP',physicalSku:null,sku:null,employeeCode:'1992-SEASONS-GREETINGS-93',physicalEdition:'employee-1992-purple-passion-silver-seasons-greetings-1993',employeeReleaseYear:1992,series:'员工限定',name:'Purple Passion 银色 25 周年 · 1992 员工节日',short:'Purple Passion Holiday 1992',make:'Mercury · Hot Wheels',year:1951,collection:'MATTEL EMPLOYEE HOLIDAY / 1992 / SEASON’S GREETINGS 1993',engine:'复古 Mercury V8 改装（模拟估算）',layout:'前置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.35,ps:250,kw:184,nm:410,kg:1560,zero100:8.1,vmax:195,rpm:{torque:[2800,3200],power:[4200,4800]},dims:{length:5.05,width:1.915,height:1.345,wheelbase:2.92,trackF:1.50,trackR:1.44},tyres:{front:'205/80 R13',rear:'205/80 R13',rimF:13,rimR:13},atlas:{half:2.6,y:.84,side:.62,tail:4.72},est:{lat:.76,brake:.80,down:0,redline:5300,front:.55},paint:passionSilver,trim:'#b73534',wheel:'#bfc2c0',estimated:true,sources:[['Warm Wheels · 1992 员工圣诞银色原版与绿火焰、红色内饰、白边轮资料','https://warmwheels.com/hw/purple-passion/silver-1992-ww'],['Hot Wheels Collectors News · 1990 原始铸模、25周年车顶字样','https://hwcollectorsnews.com/purple-passion-75mm-1990/'],['Purple-Passion.nl · 原始1993贺年卡及1992同时期实体铸模照片','https://www.purple-passion.nl/PP-1990/PP-1990.htm']],dimensionNote:'1992 年末员工圣诞礼物，1993 年 25 周年贺年题字。按两张员工卡里的实物照片重画：低顶溜背改装车、平滑后轮裙、镀铬车身，前轮后和前盖上是绿底红边的火焰，车顶印红绿两色贺词，红色座舱、透明玻璃、白边轮。员工原始 SKU 未公开；不同包装不虚增数量，未确认可开的部件保持固定。车辆参数为模拟估算。'});
EMPLOYEE_PAINT[passionHoliday]={id:7005,number:'1992-SEASONS-GREETINGS-93',finishes:[{name:'银色绿扇形 · 1992 圣诞员工原版',ink:passionSilver,paint:passionSilver,coat:[0,.24,.12,0],art:1},{name:'Purple Passion 镀铬净面（模拟）',ink:passionSilver,paint:passionSilver,coat:[0,.0,.10,0]},{name:'Purple Passion 钢青（模拟）',ink:'#727e84',paint:'#727e84',coat:[.18,.22,.15,0]}]};
// Flames that run back from behind the front wheel and over the bonnet, read off the photographs of 1992: green at the root, then only their red lines.
EMPLOYEE_ART[passionHoliday]=[t=>{const s=studio(t,{front:.56,wb:2.92}),{flank,plan,fire,blend,cut,c}=s,R='#b3262b',G='#1f9a4a',N='rgba(31,154,74,0)';
 // (the line first, then all that lies inside it down to the plating, then the green)
 const flames=(body,licks,ink,w)=>{fire(body,licks,[{line:R,w}]);const was=c.globalCompositeOperation;c.globalCompositeOperation='destination-out';fire(body,licks,[{fill:'#000'}]);c.globalCompositeOperation=was;fire(body,licks,[{fill:ink}]);};
 const at=(...q)=>q.map(([x,y])=>[(1122-x)/249+.56,(435-y)/249*.80]);
 flank(()=>{
  flames(at([1012,226],[985,214],[950,222],[915,240],[885,262],[870,285],[885,305],[912,326],[940,356],[962,330],[985,285],[1006,250]),[
   [at([950,236],[860,222],[780,238],[690,226],[588,244]),.080],[at([905,268],[830,258],[750,274],[680,260],[596,272]),.070],
   [at([895,296],[830,312],[765,294],[690,306],[556,294]),.080],[at([930,335],[870,340],[795,328],[715,338],[630,326]),.050]],blend(1.20,0,2.15,0,G,[.55,G],N),.030);
  // (a small one of its own under the window)
  flames(at([650,156],[625,150],[590,168],[555,166],[520,148],[478,146],[498,160],[470,172],[428,178],[470,188],[520,182],[560,188],[600,186],[636,176]),[],N,.024);
 });
 plan(()=>{
  flames([[.10,0],[.16,-.20],[.30,-.34],[.50,-.36],[.44,-.22],[.60,-.10],[.52,0],[.60,.10],[.44,.22],[.50,.36],[.30,.34],[.16,.20]],[-1,1].flatMap(k=>[
   [[[.40,k*.30],[.62,k*.36],[.80,k*.29],[1.10,k*.34]],.100],[[[.42,k*.20],[.66,k*.19],[.86,k*.24],[1.18,k*.17]],.095],[[[.46,k*.07],[.70,k*.10],[.92,k*.04],[1.22,k*.07]],.090]]),blend(.10,0,.95,0,G,[.45,G],N),.028);
  const row=(text,d,h,ink,o)=>cut(text,d,0,h,ink,null,0,{turn:Math.PI/2,...o});
  row("SEASON'S",2.06,.125,G,{squash:1.05});row('GREETINGS',2.24,.125,R,{squash:.95});row('25',2.50,.250,R,{squash:1.25});row('ANNIVERSARY',2.72,.085,G);row('1993',2.87,.110,R,{squash:1.1});row('HOT WHEELS',3.02,.075,G,{slant:1});
 });}];

// Independently sourced employee Holiday physical editions, no convention duplicates.
EMPLOYEE_CARS.push({"engine":"12.7 L 直六 涡轮柴油","layout":"前置后双桥驱动","drive":"RWD","gearbox":"6 速手动","ps":558,"kw":410,"nm":2300,"kg":5600,"zero100":12,"vmax":155,"gears":6,"shift":0.42,"rpm":{"torque":[1200,1500],"power":[2300,2300]},"dims":{"length":7.28,"width":2.17,"height":2.39,"wheelbase":4.197,"trackF":1.64,"trackR":1.56},"tyres":{"front":"235/65 R21","rear":"235/65 R21","rimF":21,"rimR":21},"est":{"lat":0.66,"brake":0.64,"down":0,"redline":2700,"front":0.42,"cda":3},"open":{"name":["翻起外壳","放下外壳"],"view":2,"angle":-0.7,"shot":{"a":1.9,"R":15.5,"h":4.6,"y":1.95,"z":-0.2}},"trim":"#a3a3a0","tall":true,"id":7006,"key":"employee-2000-00003","code":"ER0","name":"Rocket Oil 银绿三色 · 2000 员工节日","short":"Rocket Oil Holiday 2000","make":"Hot Wheels · Mattel Employee","year":2000,"employeeReleaseYear":2000,"physicalSku":"00003","sku":"00003","employeeCode":"00003","physicalEdition":"employee-2000-00003","series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 2000 / 00003","paint":"#23774b","wheel":"#c6c8c6","estimated":true,"sources":[["HW Price Guide · 正版员工实物包装与涂装照片","https://hwpriceguide.com/item/2000-mattel-employee-holiday-rocket-oil/"],["Hot Wheels Collector Newsletter · 00003 绿银与红黑条纹原版","https://hwcollectorsnews.com/rocket-oil-112mm-2000/"],["Wheel Wonderland · 2000 00003 物理编号","https://www.wheelwonderland.com/en/hot-wheels-2000/rocket-oil-00003/"]],"dimensionNote":"原版绿银双段铸造油罐车，三轴、黄透明玻璃、镀锌底盘、红黑细条和 Happy Holidays 2000 车身字样；整体车壳前翻原有机构，非另一年 RLC 涂装。 原版照片与目录交叉核实，游戏动力为估算。"});
EMPLOYEE_PAINT["employee-2000-00003"]={"id":7006,"number":"00003","finishes":[{"name":"2000 原版员工涂装","ink":"#23774b","paint":"#23774b","coat":[0.0,0.15,0.11,0],"art":1},{"name":"2000 净漆（模拟）","ink":"#23774b","paint":"#23774b","coat":[0.0,0.15,0.11,0]},{"name":"2000 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.08,0.19,0.18,0]}]};
EMPLOYEE_CARS.push({"engine":"复古 V8 热棒送奶车（模拟估算）","layout":"前置后驱","drive":"RWD","gearbox":"4 速自动","ps":350,"kw":257,"nm":522,"kg":1740,"zero100":7.3,"vmax":185,"gears":4,"shift":0.35,"rpm":{"torque":[3300,3500],"power":[4900,5200]},"dims":{"length":4.12,"width":1.86,"height":1.75,"wheelbase":2.56,"trackF":1.49,"trackR":1.54},"tyres":{"front":"225/55 R16","rear":"235/53 R16","rimF":16,"rimR":16},"est":{"lat":0.78,"brake":0.82,"down":0,"redline":5900,"front":0.56},"trim":"#e4e2dc","tall":true,"id":7007,"key":"employee-2010-w1326","code":"EDD","name":"Dairy Delivery 红白花纹 · 2010 员工节日","short":"Dairy Holiday 2010","make":"Hot Wheels · Mattel Employee","year":1950,"employeeReleaseYear":2010,"physicalSku":"W1326","sku":"W1326","employeeCode":"W1326","physicalEdition":"employee-2010-W1326","series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 2010 / W1326","paint":"#b31b34","wheel":"#c6c8c6","estimated":true,"atlas":{"half":2.60,"y":0.66,"side":0.54,"tail":3.74},"sources":[["HW Price Guide · 正版员工实物包装与涂装照片","https://hwpriceguide.com/item/2010-mattel-employee-holiday-dairy-delivery/"],["Die Carz · W1326 2010 实体红色、白内饰、透明玻璃、白边轮","https://diecarz.com/cars/hotwheels/dairy-delivery-173577"],["Wheel Wonderland · W1326 原始员工编号","https://www.wheelwonderland.com/en/hot-wheels-2010/dairy-delivery-w1326/"]],"dimensionNote":"2010 原版红色 Spectraflame，白色内饰和白边五辐轮；按实物重画红白装饰卷纹和 Season’s Greetings、Hot Wheels 2010，固定箱体。 原版照片与目录交叉核实，游戏动力为估算。"});
EMPLOYEE_PAINT["employee-2010-w1326"]={"id":7007,"number":"W1326","finishes":[{"name":"2010 原版员工涂装","ink":"#b31b34","paint":"#b31b34","coat":[0.0,0.15,0.11,0],"art":1},{"name":"2010 净漆（模拟）","ink":"#b31b34","paint":"#b31b34","coat":[0.0,0.15,0.11,0]},{"name":"2010 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.08,0.19,0.18,0]}]};
EMPLOYEE_CARS.push({"engine":"2.3 L 机械增压水平对置四缸（模拟估算）","layout":"中置后驱","drive":"RWD","gearbox":"3 速自动","ps":406,"kw":299,"nm":520,"kg":1190,"zero100":3.9,"vmax":214,"gears":3,"shift":0.27,"rpm":{"torque":[4400,4400],"power":[6400,6400]},"dims":{"length":4.215,"width":1.72,"height":1.97,"wheelbase":2.66,"trackF":1.4,"trackR":1.29},"tyres":{"front":"205/46 R15","rear":"380/58 R22","rimF":15,"rimR":22},"est":{"lat":0.86,"brake":0.88,"redline":7000,"front":0.4},"open":{"name":["翻开整车壳","合上车壳"],"view":2,"angle":1.04,"shot":{"a":2.45,"R":10.1,"h":3.45,"y":1.18,"z":-0.1}},"trim":"#bfc2c2","tall":true,"id":7008,"key":"employee-2009-p9116","code":"EVB","name":"VW Drag Bus 镀铬红轮 · 2009 员工节日","short":"Drag Bus 2009 Chrome","make":"Volkswagen · Mattel Employee","year":1963,"employeeReleaseYear":2009,"physicalSku":"P9116","sku":"P9116","employeeCode":"P9116","physicalEdition":"employee-2009-P9116","series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 2009 / P9116","paint":"#c6c8c9","wheel":"#b31b2e","estimated":true,"atlas":{"half":2.60,"y":0.64,"side":0.50,"tail":3.94},"sources":[["HW Price Guide · 正版员工实物包装与涂装照片","https://hwpriceguide.com/item/2009-mattel-employee-holiday-volkswagen-drag-bus/"],["Warm Wheels · P9116 2009 原版铬面、红玻璃与红白边五辐","https://warmwheels.com/hw/volkswagen-drag-bus/chrome-2009"]],"dimensionNote":"泰国原版 P9116 抛光镀铬，暗红透明塑料、白边红色五辐、侧面银火焰、反铬车顶及 From Mattel 2009。保存真实前翻车身与原版独立底盘。 原版照片与目录交叉核实，游戏动力为估算。"});
EMPLOYEE_PAINT["employee-2009-p9116"]={"id":7008,"number":"P9116","finishes":[{"name":"2009 原版员工涂装","ink":"#c6c8c9","paint":"#c6c8c9","coat":[0,0,0.1,0],"art":1},{"name":"2009 净漆（模拟）","ink":"#c6c8c9","paint":"#c6c8c9","coat":[0,0,0.1,0]},{"name":"2009 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.08,0.19,0.18,0]}]};
EMPLOYEE_CARS.push({"engine":"5.7 L V8 350","layout":"前置后驱","drive":"RWD","gearbox":"4 速手动","ps":325,"kw":239,"nm":475,"kg":1290,"zero100":6.6,"vmax":206,"gears":4,"shift":0.3,"rpm":{"torque":[3600,3600],"power":[5400,5400]},"dims":{"length":4.34,"width":1.82,"height":1.562,"wheelbase":2.845,"trackF":1.5,"trackR":1.51},"tyres":{"front":"205/60 R16","rear":"225/60 R16","rimF":16,"rimR":16},"est":{"lat":0.78,"brake":0.78,"down":0,"redline":5800,"front":0.5},"trim":"#b21f31","id":7009,"key":"employee-1997-fat-fendered-40-white","code":"EF4","name":"Fat Fendered ’40 白色冬青 · 1997 员工节日","short":"Fat Fendered 40 Holiday","make":"Ford · Mattel Employee","year":1940,"employeeReleaseYear":1997,"physicalSku":null,"sku":null,"employeeCode":"1997 WHITE BW HOLIDAY","physicalEdition":"employee-1997-fat-fendered-40-white-bw","series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 1997 / FAT FENDERED 40","paint":"#f3f0e9","wheel":"#c6c8c6","estimated":true,"sources":[["HW Price Guide · 正版员工实物包装与涂装照片","https://hwpriceguide.com/item/1997-mattel-employee-holiday-fat-fendered-40/"],["South Texas Diecast · 1997 员工白色、红绿冬青、原版 BW","https://southtexasdiecast.com/hwguide/fatfendered40.html"],["Warm Wheels · 1997 白色 BW 实体变体","https://warmwheels.com/hw/fat-fendered-40/white-1997-bw"]],"dimensionNote":"原版白色实体、红色玻璃、银色五孔 BW 黑轮胎，车侧真实冬青、红丝带与金铃，车顶 Happy Holidays 97。固定车壳，不添加现代 RLC 后备箱开启机构。 原版照片与目录交叉核实，游戏动力为估算。"});
EMPLOYEE_PAINT["employee-1997-fat-fendered-40-white"]={"id":7009,"number":"1997 HOLIDAY","finishes":[{"name":"1997 原版员工涂装","ink":"#f3f0e9","paint":"#f3f0e9","coat":[-1,0.16,0.16,0],"art":1},{"name":"1997 净漆（模拟）","ink":"#f3f0e9","paint":"#f3f0e9","coat":[-1,0.16,0.16,0]},{"name":"1997 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.08,0.19,0.18,0]}]};
EMPLOYEE_CARS.push({"engine":"5.0 L V8 机械增压","layout":"前置后驱","drive":"RWD","gearbox":"3 速自动","ps":406,"kw":299,"nm":610,"kg":1780,"zero100":6.6,"vmax":188,"gears":3,"shift":0.3,"rpm":{"torque":[3400,3400],"power":[5600,5600]},"dims":{"length":4.83,"width":1.95,"height":1.82,"wheelbase":2.794,"trackF":1.56,"trackR":1.56},"tyres":{"front":"225/70 R15","rear":"235/70 R15","rimF":15,"rimR":15},"est":{"lat":0.76,"brake":0.76,"down":0,"redline":6000,"front":0.52},"open":{"name":["翻开前部车壳","合上前部车壳"],"view":1,"angle":-1.0,"shot":{"a":1.35,"R":7.8,"h":3.20,"y":1.0,"z":-0.82}},"trim":"#bd923f","tall":true,"id":7010,"key":"employee-1999-00002","code":"EF6","name":"1956 Ford F-100 Panel 红金 · 1999 员工节日","short":"Ford Panel 1999 Holiday","make":"Ford · Mattel Employee","year":1956,"employeeReleaseYear":1999,"physicalSku":"00002","sku":"00002","employeeCode":"00002","physicalEdition":"employee-1999-00002","series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 1999 / 00002","paint":"#ad1834","wheel":"#c9a13e","estimated":true,"atlas":{"half":2.70,"y":0.65,"side":0.53,"tail":4.52},"sources":[["HW Price Guide · 正版员工实物包装与涂装照片","https://hwpriceguide.com/item/1999-mattel-employee-holiday-56-ford-truck/"],["Model Car Database · 00002 1999 独立实体编号","https://modelcardatabase.com/model/ford-56-truck-hot-wheels-00002-452499"],["Hot Wheels Collector Newsletter · 原版铸造与开启机构","https://hwcollectorsnews.com/56-ford-truck-70mm-1999/"],["Original First Edition · 真实前部翻开","https://warmwheels.com/hw/56-ford-truck/light-blue-gray-1999-5sp"],["Warm Wheels 00002 实际拆卡顶侧照片、黄色玻璃及镀金内饰","https://warmwheels.com/hw/56-ford-truck/spectraflame-red-1999-cddrr"]],"dimensionNote":"根据原版员工金卡实车，深红 Spectraflame、金色 Real Riders、金镀铬底盘与 V8、黄透明塑料，Happy Holidays、车顶礼物标签、银金蝴蝶结和丝带以及浅金 Hot Wheels 侧标。原模完整前翼/机盖向前翻开，固定镀铬 V8 和独立轮轴。 Warm Wheels 00002 实际拆卡多角度色彩核实，原版照片与目录交叉核实，游戏动力为估算。"});
EMPLOYEE_PAINT["employee-1999-00002"]={"id":7010,"number":"00002","finishes":[{"name":"1999 原版员工涂装","ink":"#ad1834","paint":"#ad1834","coat":[0.0,0.15,0.11,0],"art":1},{"name":"1999 净漆（模拟）","ink":"#ad1834","paint":"#ad1834","coat":[0.0,0.15,0.11,0]},{"name":"1999 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.08,0.19,0.18,0]}]};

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
// Read off the car in its gold card: a gold band runs down from the roof to the sill, a flame with the name lies across it, the wish is on the panel behind.
EMPLOYEE_ART['employee-1999-00002']=[t=>{const s=studio(t,{front:.86,wb:2.794}),{flank,plan,trace,curve,fire,blend,cut,c}=s,W='#fff4dc',A='#cda24a',B='#ecd08a',R='#d3202a',K='#3a0812';
 const px=(x,y)=>[(636-x)/88+.86,(948-y)/88*1.11],run=(...q)=>q.map(([x,y])=>px(x,y));
 const band=(q,w)=>{const off=(k,o=0)=>q.map(([d,y])=>[d+k*w/2+o,y]),strip=(a,b,ink)=>t.fill(ink,...a,...b.reverse());strip(off(-1),off(1),A);strip(off(-.10),off(.62),B);strip(off(.30),off(.44),'#fbeec0');};
 flank(()=>{
  cut("HAPPY HOLIDAYS '99",3.43,1.505,.145,W,null,0,{slant:1,squash:.77});
  band([[3.02,1.86],[2.90,1.60],[2.70,1.24],[2.42,.82],[2.10,.40],[1.96,.20]],.150);
  // (the flame: its head to the front, tongues licking up behind)
  const body=run([572,886],[566,872],[545,866],[520,868],[500,872],[486,868],[474,860],[463,852],[467,864],[474,874],[466,876],[476,884],[490,892],[510,896],[530,899],[552,904],[566,899]);
  trace(curve(body,true),{line:K,w:.070});trace(curve(body,true),{line:W,w:.050});trace(curve(body,true),{fill:blend(1.60,0,2.80,0,R,[.62,R],'#f08a24')});
  c.save();cut('HOT WHEELS',2.120,.820,.170,'#ffd83a',K,.012,{slant:1,squash:.64});c.restore();
  for(const [text,y] of [['THE LAST',.650],['CAR OF THE',.570],['20TH CENTURY',.490]])cut(text,2.590,y,.054,W,null,0,{squash:.92});
 });
 plan(()=>{
  // ---- the ribbon goes on over the roof, tied in a bow ----
  const bar=(w,ink)=>t.fill(ink,[3.02-w,-.80],[3.02+w,-.80],[3.02+w,.80],[3.02-w,.80]);bar(.075,A);bar(.045,B);
  for(const k of [-1,1]){const m=q=>q.map(([d,x])=>[d,x*k]),loop=m([[3.02,.02],[2.88,.16],[2.84,.36],[2.96,.46],[3.10,.40],[3.10,.18]]),eye=m([[3.01,.13],[2.93,.22],[2.92,.34],[3.00,.38],[3.05,.32],[3.06,.20]]),end=m([[3.03,.02],[3.18,.12],[3.42,.30],[3.36,.16],[3.44,.10],[3.16,.03]]);
   trace(curve(end,true),{line:K,w:.022});trace(curve(end,true),{fill:A});trace(curve(loop,true),{line:K,w:.026});trace(curve(loop,true),{fill:blend(2.84,0,3.12,0,B,A)});trace(curve(eye,true),{fill:'#8a6420'});}
  t.disc(K,3.02,0,.085);t.disc('#f3dfa0',3.02,0,.070);
  // (the label that hangs from it)
  t.fill(K,[2.22,-.37],[2.66,-.37],[2.74,-.28],[2.74,.28],[2.66,.37],[2.22,.37]);t.fill(W,[2.24,-.35],[2.65,-.35],[2.72,-.27],[2.72,.27],[2.65,.35],[2.24,.35]);
  cut('HAPPY HOLIDAYS',2.58,0,.072,R,null,0,{turn:Math.PI/2,squash:.84});cut('FROM THE',2.46,0,.056,R,null,0,{turn:Math.PI/2});cut('HOT WHEELS GROUP',2.34,0,.060,R,null,0,{turn:Math.PI/2,squash:.80});
 });
}];

EMPLOYEE_CARS.push({"key":"employee-2002-88519","code":"EB2","name":"Beach Bomb Too 粉红后装冲浪板 · 2002 员工节日","short":"Beach Bomb Too Rear Loader 2002","make":"Volkswagen · Mattel Employee","year":1969,"tall":true,"engine":"3.0 L 水平对置六缸","layout":"后置后驱","gearbox":"5 速手动","drive":"RWD","gears":5,"shift":0.32,"estimated":true,"ps":230,"kw":169,"nm":270,"kg":1320,"zero100":7.9,"vmax":186,"rpm":{"torque":[4200,4200],"power":[6200,6200]},"dims":{"length":4.13,"width":1.77,"height":1.86,"wheelbase":2.4,"trackF":1.35,"trackR":1.35},"tyres":{"front":"225/52 R20","rear":"245/50 R20","rimF":20,"rimR":20},"est":{"lat":0.8,"brake":0.82,"down":0,"redline":6700,"front":0.42,"cda":1.55},"paint":"#b82872","trim":"#d1b187","wheel":"#d2d6da","sources":[["HW Price Guide · 2002 原装粉红员工实物侧面","https://hwpriceguide.com/item/2002-mattel-employee-holiday-beach-bomb-too/"],["HCN · 2002 88519 65mm 后装铸件","https://hwcollectorsnews.com/1969-beach-bomb-too-rear-65mm-2002/"],["HCN 原版铸件目录","https://catalog.hwcollectorsnews.com/Castings/Details/968e737f-d1e0-4f0e-8e15-6394abe32aeb"],["2002 同铸件原版实物前侧与开放天窗","https://hwrlc.com/beach-bomb-too-red/"],["2002 实体原版重新开模与月窗资料","https://orangetrackdiecast.com/2017/08/16/hotwheelscollectors-com-series-1-beach-bomb-too/"],["Wheel Wonderland · 2002 B6328 与 HCN 编号差异记录","https://www.wheelwonderland.com/it/hot-wheels-2002/beach-bomb-too-b6328/"]],"id":7011,"sku":"88519","physicalSku":"88519","physicalEdition":"employee-2002-88519","employeeCode":"88519","employeeReleaseYear":2002,"series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 2002 / 88519","physicalPlainPaint":true,"headline":"窄身后装冲浪巴士 · 两块原版冲浪板","dimensionNote":"HCN 以 88519 收录，与 Wheel Wonderland 员工款编号 B6328 存在目录差异；只计同一辆粉红 LE275 实体。原版窄身 Spectraflame 粉红，透明玻璃、棕色内饰、实心后侧车窗、Neo Classics 红线五辐轮，黄色/橙色后装冲浪板。根据同铸件 2002 公开实物与目录复核原版方形通透月窗；无后期侧装冲浪板或可动尾门；游戏动力估算。","studioLength":4.608});
EMPLOYEE_PAINT["employee-2002-88519"]={"id":7011,"number":"88519","finishes":[{"name":"2002 原版员工粉红","ink":"#b82872","paint":"#b82872","coat":[0,0.15,0.11,0]},{"name":"2002 深紫（模拟）","ink":"#823779","paint":"#823779","coat":[0,0.15,0.14,0]},{"name":"2002 石墨（模拟）","ink":"#37363d","paint":"#37363d","coat":[0.08,0.19,0.18,0]}]};

EMPLOYEE_CARS.push({"key":"employee-2003-85788","code":"EB3","name":"Beach Bomb Too 红色四冲浪板 · 2003 员工节日","short":"Beach Bomb Too Holiday 2003","make":"Volkswagen · Mattel Employee","year":1969,"tall":true,"engine":"3.0 L 水平对置六缸","layout":"后置后驱","gearbox":"5 速手动","drive":"RWD","gears":5,"shift":0.32,"estimated":true,"ps":230,"kw":169,"nm":270,"kg":1320,"zero100":7.9,"vmax":186,"rpm":{"torque":[4200,4200],"power":[6200,6200]},"dims":{"length":4.13,"width":1.88,"height":1.86,"wheelbase":2.4,"trackF":1.4,"trackR":1.56},"tyres":{"front":"225/52 R20","rear":"245/50 R20","rimF":20,"rimR":20},"est":{"lat":0.8,"brake":0.82,"down":0,"redline":6700,"front":0.42,"cda":1.55},"paint":"#ae1929","trim":"#c4c6c8","wheel":"#d2d6da","sources":[["HW Price Guide · 2003 员工节日原版实体包装","https://hwpriceguide.com/item/2003-mattel-employee-holiday-beach-bomb-too/"],["HCN · 明确 85788 红色搭配四块绿板与独特节日字样","https://hwcollectorsnews.com/beach-bomb-too-side-65mm-2003/"],["Wheel Wonderland · 2003 85788 独立物理编号","https://www.wheelwonderland.com/it/hot-wheels-2003/beach-bomb-too-85788/"],["2003 同铸件绿色零售版实物照片，非员工红版","https://hwrlc.com/beach-bomb-too-3/"]],"id":7012,"sku":"85788","physicalSku":"85788","physicalEdition":"employee-2003-85788","employeeCode":"85788","employeeReleaseYear":2003,"series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 2003 / 85788","headline":"侧装与后装四块冲浪板 · 35周年节日涂装","atlas":{"half":2.65,"y":0.65,"side":0.55,"tail":3.95},"dimensionNote":"依据原版 85788 红色 Spectraflame、通透玻璃与镀铬内饰、四块绿色冲浪板、Neo Classics 红线轮；原版 2003 员工节日雪花与 35 周年文字、后部 Mattel Inc., Toy Makers。使用公开绿色同铸件几何比对，并依据红版独立实体清单选择颜色与纹样；不是 2006/2007 RLC 尾盖机构。估算游戏动力。","studioLength":4.588});
EMPLOYEE_PAINT["employee-2003-85788"]={"id":7012,"number":"85788","finishes":[{"name":"2003 原版员工节日涂装","ink":"#ae1929","paint":"#ae1929","coat":[0,0.15,0.11,0],"art":1},{"name":"2003 红净漆（模拟）","ink":"#ae1929","paint":"#ae1929","coat":[0,0.15,0.11,0]},{"name":"2003 石墨（模拟）","ink":"#37363d","paint":"#37363d","coat":[0.08,0.19,0.18,0]}]};
EMPLOYEE_ART['employee-2003-85788']=[a=>{
 const z=d=>d-1.99,W='#f8eeca',K='#202020',Y='#f8d04e',G='#27834a';
 const snow=(x,y,r,col=W)=>{
   for(let q=0;q<6;q++){let ang=q*Math.PI/3,dx=Math.cos(ang),dy=Math.sin(ang);
    const pt=t=>[x+dx*r*t,y+dy*r*t];a.line(col,r*.12,[x,y],pt(1));
    for(const sign of [-1,1])a.line(col,r*.10,pt(.65),[x+dx*r*.44-sign*dy*r*.27,y+dy*r*.44+sign*dx*r*.27]);
   }
 };
 const outlined=(txt,x,y,h,ink,options={})=>{
   for(let i=0;i<12;i++){let q=i*Math.PI/6;a.word(txt,x+.012*Math.cos(q),y+.012*Math.sin(q),h,K,options);}
   a.word(txt,x,y,h,ink,options);
 };
 a.both(()=>{
   // The sibling 85787 shows a tall tilted white Holiday wordmark on the
   // cargo pod. 85788 is the separate red/green employee edition.
   // Individually outlined elongated holiday lettering, modeled from the
   // 2003 period artwork, not a modern bold UI typeface.
   const ornate=(txt,x,y,h,ink,squash)=>{const c=a.c;c.save();c.translate(a.X(x),a.Y(y));c.scale(a.flipped()?-squash:squash,a.scaleY());c.font='italic 700 '+(h*a.metre*1.40)+'px Georgia, Times New Roman, serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle=K;c.lineWidth=.025*a.metre;c.strokeText(txt,0,0);c.fillStyle=ink;c.fillText(txt,0,0);c.restore();};
   ornate('Happy Holidays!',z(2.62),.81,.34,'#fffbe9',.70);
   ornate('2003',z(2.43),.51,.25,Y,.92);
   outlined('35 Years of Smiles',z(1.99),1.46,.102,Y,{squash:.82});
   outlined('From Hot Wheels!',z(1.99),1.32,.095,Y,{squash:.88});
   for(const [d,y,r] of [[.66,.92,.095],[1.03,.79,.10],[2.99,1.45,.105],[3.26,1.49,.08],[3.74,.91,.095]])snow(z(d),y,r);
 });
 a.top(()=>{
   for(const [d,x,r] of [[.74,-.28,.10],[1.10,.26,.12],[2.72,-.26,.10],[3.14,.27,.08],[3.53,-.18,.09]])snow(z(d),x,r);
 });
 a.tail(()=>{
   outlined('Mattel Inc.',0,1.02,.105,W,{squash:.9});
   outlined('Toy Makers',0,.88,.105,Y,{squash:.9});
   snow(-.46,.98,.075);snow(.46,.98,.075);
 });
}];

EMPLOYEE_CARS.push({"key":"employee-2001-54509","id":7013,"code":"EE1","name":"Elwoody 红金圣诞 · 2001 员工节日","short":"Elwoody 2001 Christmas Car","make":"Buick · Mattel Employee","year":1950,"series":"员工限定","physicalSku":"54509","estimated":true,"engine":"V8（模拟动力）","layout":"前置后驱","gearbox":"4 速模拟变速箱","drive":"RWD","gears":4,"shift":0.26,"ps":260,"kw":191,"nm":420,"kg":1650,"zero100":8.3,"vmax":190,"rpm":{"torque":[3600,3600],"power":[5100,5100]},"ratios":{"gears":[2.6658,1.7137,1.2377,0.9521],"final":3.55},"dims":{"length":5.45,"width":2,"height":1.55,"wheelbase":3.086,"trackF":1.58,"trackR":1.56},"tyres":{"front":"205/70 R15","rear":"205/70 R15","rimF":15,"rimR":15},"est":{"lat":0.9,"brake":0.9,"down":0,"downAt":250,"redline":5600,"front":0.52},"paint":"#b52032","trim":"#f4eee0","wheel":"#b69b50","sources":[["HW Price Guide · 2001 原版金罩、红金涂装与开启机盖实体包装","https://hwpriceguide.com/item/2001-mattel-employee-holiday-elwoody/"],["HCN · 单独 2001 Christmas Car 红、金机盖车顶尾门、文字与白内饰","https://hwcollectorsnews.com/50s-buick-woody-80mm-1997/"],["Retrodex · 2001 员工红金白和 2002 橙白独立发行记录","https://retronig.com/en/retrodex/model-araclar/hot-wheels/model/50s-buick-woody-2cd748bbf1"],["同铸件实物前后侧、车顶与真实可开启机盖物理结构","https://my1bloggyexp.blogspot.com/2014/11/1950-buick-roadmaster-estate-wagon.html?showComment=1415795393668"]],"sku":"54509","physicalEdition":"employee-2001-54509","employeeCode":"2001 CHRISTMAS CAR","employeeReleaseYear":2001,"collection":"MATTEL EMPLOYEE HOLIDAY / 2001 / ELWOODY","headline":"Larry Wood 经典低趴车身 · 镀金机盖、车顶与尾门","atlas":{"half":3.25,"y":0.8,"side":0.6,"tail":5.47},"open":{"name":["掀开金色机盖","合上机盖"],"view":1,"angle":0.81,"shot":{"a":1.18,"R":8.2,"h":3.55,"y":0.75,"z":-1.2}},"dimensionNote":"实体包装图可见独立镀金开启机盖、金色车顶、金色尾门及金轮，红色金属车身、白银弧形侧板、2001 与绿色 Hot Wheels 侧标及员工团队金色丝带；原版开模低姿态、尾鳍与四颗独立子弹尾灯。仅员工红金白实体，不重复普通 2002 橙白 54509；动力与尺寸为游戏估算。"});
EMPLOYEE_PAINT["employee-2001-54509"]={"id":7013,"number":"54509 · 2001 HOLIDAY","finishes":[{"name":"2001 原版员工红金白","ink":"#b52032","paint":"#b52032","coat":[0.02,0.16,0.13,0],"art":1},{"name":"2001 红净漆（模拟）","ink":"#b52032","paint":"#b52032","coat":[0.02,0.16,0.13,0]},{"name":"2001 石墨（模拟）","ink":"#37363d","paint":"#37363d","coat":[0.08,0.19,0.18,0]}]};
EMPLOYEE_ART['employee-2001-54509']=[a=>{
 const z=d=>d-2.443,W='#f0f2e8',S='#c3c8c4',G='#bda85f',L='#e6d394',D='#313226',V='#216f39',K='#133e27',q=l=>l.map(([d,y])=>[z(d),y]);
 a.both(()=>{
  // Silver flank under the sweep, a gold band that follows it from the nose, drops ahead of the rear wheel and runs level to the
  // tail; period green Hot Wheels flame and 2001 lettering match the red/gold package.
  a.fill(S,...q([[.42,.770],[.80,.758],[1.40,.732],[2.00,.698],[2.50,.655],[2.85,.600],[3.10,.535],[3.30,.450],[3.44,.355],[3.53,.270],[3.57,.200],[3.57,.05],[.30,.05],[.30,.770]]));
  const up=[[.16,.905],[.80,.900],[1.40,.876],[2.00,.842],[2.50,.800],[2.90,.742],[3.20,.660],[3.46,.560],[3.62,.500]],low=[[3.74,.400],[3.52,.440],[3.32,.530],[3.10,.612],[2.85,.672],[2.50,.722],[2.00,.768],[1.40,.802],[.80,.828],[.16,.836]];
  const band=q([...up,...low]);a.fill(G,...band);a.line(L,.012,...band,band[0]);
  const foot=q([[3.62,.500],[5.22,.470],[5.24,.340],[3.74,.368]]);a.fill(G,...foot);a.line(L,.012,...foot,foot[0]);
  a.word('DESIGN GRAPHICS, PACKAGING, ENGINEERING, MARKETING, LEGAL',z(1.51),.838,.044,D,{squash:.77,turn:a.flipped()?-.045:.045});
  a.word('VODC · FROM THE HOT WHEELS TEAM',z(4.48),.420,.058,D,{squash:.75});
  a.word('2001',z(4.42),.640,.20,D,{slant:1,squash:1.12});
  // Thin white letterform on the green elongated Hot Wheels flame.
  const x=z(2.27),y=.420;
  a.fill(V,[x-.76,y+.045],[x-.41,y+.085],[x-.65,y+.12],[x-.18,y+.14],[x+.40,y+.13],[x+.58,y+.07],[x+.64,y-.025],[x+.33,y-.10],[x-.10,y-.10],[x-.58,y-.04]);
  a.line(K,.007,[x-.18,y+.14],[x+.40,y+.13],[x+.58,y+.07],[x+.64,y-.025],[x+.33,y-.10],[x-.10,y-.10]);
  a.word('HOT WHEELS',x+.055,y,.145,W,{slant:1,squash:.90});
 });
 a.top(()=>{
   a.word('HAPPY HOLIDAYS',z(3.10),0,.17,D,{turn:Math.PI/2,squash:.82});
 });
}];
EMPLOYEE_CARS.push({id:7014,key:'employee-1994-viper-dark-chrome',code:'EV9',name:'Dodge Viper RT/10 深色镀铬 · 1994 员工节日',short:'Viper RT/10 1994 Holiday',make:'Dodge · Mattel Employee',year:1992,physicalSku:null,sku:null,physicalEdition:'employee-1994-viper-dark-chrome-gold-pc6',employeeCode:'1994 DARK CHROME GOLD PC6',employeeReleaseYear:1994,series:'员工限定',collection:'MATTEL EMPLOYEE HOLIDAY / 1994 / VIPER RT/10',engine:'8.0 L V10',layout:'前置后驱',drive:'RWD',gearbox:'6 速手动',gears:6,shift:.28,ps:400,kw:294,nm:630,kg:1510,zero100:4.6,vmax:266,rpm:{torque:[3600,3600],power:[4600,4600]},dims:{length:4.448,width:1.924,height:1.12,wheelbase:2.444,trackF:1.514,trackR:1.53},tyres:{front:'275/40 R17',rear:'335/35 R17',rimF:17,rimR:17},est:{lat:.89,brake:.86,down:0,redline:6000,front:.51,cda:.72},studioHeight:1.036,paint:'#62585d',trim:'#c4a16c',wheel:'#c5a13c',estimated:true,atlas:{half:2.75,y:.88,side:.5,tail:4.45},sources:[['HW Price Guide · 1994 原版实物包装和金色节日机盖字样','https://hwpriceguide.com/item/1994-mattel-employee-holiday-dodge-viper-rt10/'],['Warm Wheels · 1994 员工深铬金六辐实体拆卡照片','https://warmwheels.com/hw/dodge-viper-rt-10/1994-pc6'],['Wheel Vault · 原版 Gold PC6 与金色 Seasons Greetings 94 的版本独立记录','https://wheelvault.app/casting/dodge-viper-rt-10'],['Wheel Wonderland · 1994 Employee Holiday Release 深色镀铬','https://www.wheelwonderland.com/fr/hot-wheels-1994/dodge-viper-rt-10/']],dimensionNote:'原版 1994 深色镜面镀铬、金色六辐 PC6、棕米色开放座舱和透明整体风挡，铸造固定防滚框与原版金色 Seasons Greetings ’94。编号未可靠核实，不编造 SKU 或活动机构。按实际拆卡实体图复刻前灯、车身肩线与侧排气，发动机参数为真实车型接近值。'});
EMPLOYEE_PAINT['employee-1994-viper-dark-chrome']={id:7014,number:'1994 HOLIDAY',finishes:[{name:'1994 深铬原版员工节日',ink:'#62585d',paint:'#62585d',coat:[0,.04,.10,0],art:1},{name:'1994 深铬净面（模拟）',ink:'#62585d',paint:'#62585d',coat:[0,.04,.10,0]},{name:'1994 银铬（模拟）',ink:'#a7a4a2',paint:'#a7a4a2',coat:[0,.04,.11,0]}]};
EMPLOYEE_ART['employee-1994-viper-dark-chrome']=[a=>{
 const z=d=>d-2.102,Y='#cbb359';
 a.top(()=>{
   const gold=(txt,d,h)=>{const c=a.c;c.save();c.translate(a.X(z(d)),a.Y(0));c.rotate(Math.PI/2);c.font='italic 700 '+h*a.metre*1.4+'px Georgia, Times New Roman, serif';c.fillStyle=Y;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,0,0);c.restore();};
   gold('Seasons',1.12,.146);gold('Greetings',.94,.146);gold("'94",.76,.132);
 });
}];

EMPLOYEE_CARS.push({"id":7015,"key":"employee-2004-h6498","code":"EP4","physicalSku":"H6498","sku":"H6498","employeeCode":"H6498","employeeReleaseYear":2004,"series":"员工限定","name":"Passion Too 雪花红绿 · 2004 员工节日","short":"Passion Too Holiday 2004","make":"Mercury · Mattel Employee","year":1949,"engine":"复古 Mercury V8 改装（模拟估算）","layout":"前置后驱","drive":"RWD","gearbox":"4 速手动","gears":4,"shift":0.35,"ps":250,"kw":184,"nm":410,"kg":1560,"zero100":8.1,"vmax":195,"rpm":{"torque":[2800,3200],"power":[4200,4800]},"dims":{"length":5.05,"width":1.915,"height":1.345,"wheelbase":2.92,"trackF":1.5,"trackR":1.44},"tyres":{"front":"205/66 R16","rear":"205/66 R16","rimF":16,"rimR":16},"est":{"lat":0.76,"brake":0.8,"down":0,"redline":5300,"front":0.55},"paint":"#a31e32","trim":"#eeeadd","wheel":"#c7c8c5","estimated":true,"sources":[["HW Price Guide · 2004 原版白顶红绿雪花员工实物包装","https://hwpriceguide.com/item/2004-mattel-employee-holiday-passion-too/"],["We-R-Toys · 原版编号 141 / 275 实体多角度照片","https://wertoys.com/hot-wheels-2004-employee-holiday-car-passion-too-141-of-275-mint/"],["Wheel Wonderland · 2004 H6498 独立实体编号","https://www.wheelwonderland.com/it/hot-wheels-2004/49-merc-h6498/"],["South Texas Diecast · Passion Too 原型铸件目录","https://www.southtexasdiecast.com/hwguide/49merc.html"]],"dimensionNote":"原版 H6498 员工礼品，275 辆编号；白色软篷、红色 Spectraflame 金属漆，前部是向后散开的乳白雪花，前轮后伸出三条绿色长舌和黑色阴影，后翼 Happy Holidays 2004，红线五辐轮。按两台实物（其中一台编号 141/275）的照片重画，车身是 Purple Passion 同款铸模改软篷，不重复 1992 Purple Passion；没有证据的可动件不添加。动力为游戏估算。","physicalEdition":"employee-2004-h6498","collection":"MATTEL EMPLOYEE HOLIDAY / 2004 / H6498","headline":"白色篷顶 · 红绿金属漆节日雪花 · 原版红线轮","atlas":{"half":2.6,"y":0.84,"side":0.62,"tail":4.72}});
EMPLOYEE_PAINT["employee-2004-h6498"]={"id":7015,"number":"H6498","finishes":[{"name":"2004 原版红绿雪花","ink":"#a31e32","paint":"#a31e32","coat":[0,0.15,0.115,0],"art":1},{"name":"2004 红净漆（模拟）","ink":"#a31e32","paint":"#a31e32","coat":[0,0.15,0.115,0]},{"name":"2004 石墨（模拟）","ink":"#37363d","paint":"#37363d","coat":[0.08,0.19,0.18,0]}]};
// Read off the side of car 141: px(x, y) turns a point of that picture into a distance from the nose and a height.
EMPLOYEE_ART['employee-2004-h6498']=[t=>{const s=studio(t,{front:.56,wb:2.92}),{flank,plan,trace,curve,blend,line,disc,c,X,Y,M}=s;
 const W='#f6f2df',K='#0e0807',G='#58a82c',Y1='#f5ea8c',px=(x,y)=>[(1305-x)/323.6+.56,(540-y)*.00290],run=(...q)=>{const r=q.map(([x,y])=>px(x,y));return (m,l)=>{m(...r[0]);for(const p of r.slice(1))l(...p);};};
 // (a flake: six arms with two barbs each, its middle open)
 const flake=(x,y,r,turn=0,col=W)=>{for(let k=0;k<6;k++){const q=k*Math.PI/3+turn,u=Math.cos(q),v=Math.sin(q),P=(a,b)=>[x+(a*u-b*v)*r,y+(a*v+b*u)*r];line(col,r*.17,P(.12,0),P(1,0));if(r>.022)for(const b of [-1,1]){line(col,r*.14,P(.48,0),P(.80,b*.27));if(r>.05)line(col,r*.12,P(.22,0),P(.44,b*.20));}}};
 let seed=6498;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 // The frost on the nose: nearly solid in front, then flakes that thin out to the rear.
 const frost=(d0,d1,spot,n)=>{for(let i=0;i<n;i++){const u=rnd()**1.7,d=d0+(d1-d0)*u,[x,y]=spot(d);flake(x,y,.012+.030*rnd()*(1-.35*u)+(u>.7?.010:0),rnd()*1.05);}};
 const serif=(text,x,y,h,wide,o={})=>{c.save();c.translate(X(x),Y(y));c.scale(t.flipped()?-1:1,t.scaleY());c.rotate(t.flipped()?-.130:.130);c.scale(wide,1);c.font='700 '+h*M*1.42+'px Georgia, "Times New Roman", serif';c.textAlign='center';c.textBaseline='middle';
  // (the letters grow towards the tail)
  const n=text.length,size=i=>1.17-.34*(t.flipped()?i/(n-1):1-i/(n-1));let w=0;const ws=[...text].map((ch,i)=>{const k=size(i),v=c.measureText(ch).width*k;w+=v;return [ch,k,v];});let q=-w/2;
  for(const pass of [0,1]){q=-w/2;for(const [ch,k,v] of ws){c.save();c.translate(q+v/2,0);c.scale(k,k);if(pass){c.fillStyle=Y1;c.fillText(ch,0,0);}else{c.strokeStyle=K;c.lineWidth=.030*M;c.lineJoin='round';c.strokeText(ch,0,0);}c.restore();q+=v;}}c.restore();};
 flank(()=>{
  const dark=blend(1.02,0,2.95,0,K,[.55,K],'rgba(14,8,7,0)');
  trace(run([800,292],[1050,290],[1120,300],[1176,336],[1120,348],[1000,346],[800,358],[560,374],[620,345],[700,312]),{fill:dark});
  trace(run([640,374],[1060,372],[1125,384],[1150,408],[1120,416],[1000,414],[760,426],[560,436],[500,436]),{fill:dark});
  trace(run([820,300],[940,290],[1010,280],[1110,262],[1210,250],[1420,244],[1420,345],[1330,335],[1262,345],[1216,400],[1202,480],[1140,480],[1108,464],[1040,452],[650,449],[190,445],[190,440],[650,433],[900,418],[1060,416],[1128,412],[1146,404],[1120,384],[1060,371],[900,370],[560,372],[600,365],[900,349],[1060,344],[1172,336],[1152,317],[1110,304],[1050,300]),{fill:G});
  const snow=blend(-.02,0,.62,0,W,[.50,W],'rgba(246,242,223,0)');trace((m,l)=>{m(-.2,0);l(.8,0);l(.8,1.1);l(-.2,1.1);},{fill:snow});
  frost(.30,1.25,d=>[d,.30+rnd()*(.68-.20*(d-.3))],210);
  for(const [x,y,r] of [[687,275,.098],[790,290,.112],[948,292,.118],[1088,308,.100],[862,362,.088],[1015,248,.044],[1017,350,.042],[1053,376,.054],[730,435,.080],[898,436,.072],[965,432,.038],[813,474,.048],[1093,450,.076],[1143,457,.066],[1187,432,.070],[425,427,.042],[1110,236,.054],[1127,275,.060],[1160,375,.080],[1125,346,.050]])flake(...px(x,y),r,x*.37%1);
  serif('HAPPY HOLIDAYS',...px(383,333),.300,.445);
  s.cut('2004',...px(568,412),.130,Y1,K,.020,{squash:1.12});
 });
 plan(()=>{
  const snow=blend(.30,0,.92,0,W,[.35,W],'rgba(246,242,223,0)');trace((m,l)=>{m(-.2,-1);l(1,-1);l(1,1);l(-.2,1);},{fill:snow});
  frost(.45,1.42,d=>[d,(rnd()-.5)*1.84],330);
  for(const [d,x,r] of [[1.08,.46,.060],[1.20,-.38,.066],[1.34,.20,.056],[1.30,-.62,.050],[1.02,-.12,.062],[1.38,.62,.046]])flake(d,x,r,d);
 });
}];
