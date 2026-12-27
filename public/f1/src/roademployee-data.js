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
