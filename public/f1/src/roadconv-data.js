// Convention cars: the rows of roadconv-registry.js (what each holds is told there), by the file of artwork and trim they belong to.
const BUS={open:undefined,engine:'2.3 L 机械增压水平对置四缸',estimated:true,headline:'大脚鲁茨增压 · 约 400 hp（估算）',ps:406,kw:299,nm:520,kg:1190,zero100:3.9,vmax:214,rpm:{torque:[4400,4400],power:[6400,6400]},ratios:{gears:[2.52,1.52,1],final:5.9},
 dims:{length:4.215,width:1.72,height:1.97,wheelbase:2.66,trackF:1.40,trackR:1.29},tyres:{front:'205/46 R15',rear:'380/58 R22',rimF:15,rimR:22},est:{lat:.86,brake:.88,redline:7000,front:.40},atlas:{half:2.25,y:.52,side:.515,tail:1.95}};
const bus=(id,sku,o)=>({id,key:'cv-'+sku.toLowerCase(),base:'dragbus',mesh:'cvbus',sku,short:'Drag Bus',title:'Volkswagen Drag Bus',wheel:'#d5d8db',trim:'#26272b',...o,over:{year:1963,...BUS,...o.over}});
export const ROWS={
 a:[
 bus(3001,'53960',{name:'大众 Drag Bus · 第 15 届大会',show:'L01',role:'2',made:6000,colour:'金属蓝白顶火焰幡',paint:'#0f4fae',finish:'metal',src:'https://164custom.com/hotwheels/vw-bus/53960/blue.html'}),
 bus(3002,'B9887',{name:'大众 Drag Bus · 名人堂',show:'L03',role:'M',made:1300,colour:'黑身镀铬顶名人堂',paint:'#101115',finish:'gloss',src:'https://164custom.com/hotwheels/customized-vw-drag-bus/B9887/black.html'}),
 bus(3003,'R8434',{name:'大众 Drag Bus · 第 24 届大会',show:'L10',role:'2',made:3500,colour:'金属酒红珠光白火焰',paint:'#5d0d1c',finish:'flake',src:'https://164custom.com/hotwheels/volkswagen-drag-bus/R8434/metalflake-red-and-pearl.html'}),
 bus(3004,'FCM56',{name:'大众 Drag Bus · 第 31 届大会',show:'L17',role:'1',colour:'粉紫低趴拉花',paint:'#d8386f',finish:'metal',src:'https://164custom.com/hotwheels/volkswagen-drag-bus/FCM56/pink-and-purple.html'}),
 bus(3005,'GXJ12',{name:'大众 Drag Bus · 25 周年',show:'L21',role:'3',made:4500,colour:'亮黑银顶 25 周年火焰',paint:'#0e0f12',finish:'gloss',src:'https://164custom.com/hotwheels/volkswagen-drag-bus/GXJ12/black.html'}),
 ],
 b:[
 {id:3011,key:'cv-fpn21',base:'gasser',sku:'FPN21',name:'雪佛兰 Bel Air 55 Gasser · 第 18 届年会',short:'55 Gasser',title:"'55 Chevy Bel Air Gasser",show:'N18',role:'F',made:3500,colour:'电镀金黑顶 50 周年',paint:'#b2900a',finish:'plated',trim:'#17181b',wheel:'#d9dcdf',
  over:{engine:'5.4 L 机械增压 V8（327）',headline:'327 缸体 · 罗茨增压 · 约 600 hp（估算）',ps:608,kw:447,nm:800,kg:1430,zero100:3.6,vmax:217,ratios:{gears:[2.20,1.64,1.28,1],final:4.92},tyres:{front:'185/60 R18',rear:'335/60 R17',rimF:18,rimR:17},dims:{length:4.86,width:1.88,height:1.700,wheelbase:2.921,trackF:1.52,trackR:1.40},atlas:{half:2.62,y:.84,side:.64,tail:4.5}},
  src:'https://164custom.com/hotwheels/55-chevy-bel-air-gasser/FPN21/spectraflame-gold.html'},
 {id:3012,key:'cv-y0595',base:'mobster',sku:'Y0595',name:'Mob Rod 黑帮热棒厢车 · 第 13 届年会',short:'Mob Rod',title:'Mob Rod',show:'N13',role:'4',made:1100,colour:'金属片酒红奶油翼',paint:'#64252f',finish:'flake',trim:'#2a1a18',wheel:'#d9a23c',
  over:{dims:{length:3.800,width:1.810,height:1.500,wheelbase:2.700,trackF:1.500,trackR:1.500},tyres:{front:'205/42 R18',rear:'285/43 R22',rimF:18,rimR:22},atlas:{half:2.4,y:.76,side:.21}},
  src:'https://164custom.com/hotwheels/mob-rod/Y0595/metalflake-burgundy.html'},
 {id:3013,key:'cv-g5552',base:'milkvan',sku:'G5552',name:'Dairy Delivery 送奶车 · 第 4 届年会',short:'Dairy Delivery',title:'Dairy Delivery',show:'N04',role:'2',made:4000,colour:'亮黑橙幡银红火焰',paint:'#0d0e10',finish:'gloss',trim:'#1b1512',wheel:'#d9dcdf',
  over:{tyres:{front:'225/55 R16',rear:'235/53 R16',rimF:16,rimR:16},atlas:{half:2.4,y:.68,side:.60}},
  src:'https://164custom.com/hotwheels/dairy-delivery/G5552/black.html'},
 {id:3014,key:'cv-l7871',base:'bonerod',sku:'L7871',name:'Bone Shaker 骷髅热棒 · 第 21 届大会',short:'Bone Shaker',title:'Bone Shaker',show:'L07',role:'2',made:3000,colour:'电镀金顶亮黑车身',paint:'#b2900a',finish:'plated',trim:'#17181b',wheel:'#d9dcdf',
  over:{dims:{length:3.640,width:1.940,height:1.372,wheelbase:2.700,trackF:1.560,trackR:1.600},tyres:{front:'275/45 R21',rear:'335/31 R26',rimF:21,rimR:26},atlas:{half:2.4,y:.80,side:.19}},
  src:'https://164custom.com/hotwheels/bone-shaker/L7871/gold-black.html'},
 ],
 c:[
 {id:3021,key:'cv-fcm58',base:'d510',sku:'FCM58',name:'达特桑 Bluebird 510 · 第 31 届大会',short:'Bluebird 510',title:'Datsun Bluebird 510',show:'L17',role:'2',made:3000,colour:'白顶橙身 31 届赛车',paint:'#f4f4f1',finish:'gloss',trim:'#121316',wheel:'#dfe1e2',
  over:{year:1968,dims:{length:4.22,width:1.67,height:1.42,wheelbase:2.59,trackF:1.40,trackR:1.40},tyres:{front:'205/50 R17',rear:'205/50 R17',rimF:17,rimR:17},open:{name:['开机盖','关机盖'],view:1,angle:1.02,shot:{a:.60,R:6.0,h:2.75,y:.80,z:-.85}}},src:'https://164custom.com/hotwheels/datsun-bluebird-510/FCM58/white-and-orange.html'},
 {id:3022,key:'cv-hnl05',base:'targa',sku:'HNL05',name:'保时捷 930 Turbo · 第 23 届全美年会',short:'Porsche 930',title:'Porsche 930',show:'N23',role:'F',made:4200,colour:'亮黑古铜轮收官',paint:'#0b0c0e',finish:'gloss',trim:'#0b0c0e',wheel:'#a9662a',
  over:{year:1978,gearbox:'4 速手动',gears:4,nm:412,zero100:5.5,ratios:{gears:[2.25,1.30,.893,.625],final:4.67},dims:{length:4.490,width:1.800,height:1.365,wheelbase:2.41,trackF:1.475,trackR:1.520},tyres:{front:'235/30 R20',rear:'285/29 R21',rimF:20,rimR:21}},src:'https://164custom.com/hotwheels/porsche-930/HNL05/black.html'},
 {id:3023,key:'cv-jcp38',base:'r34',sku:'JCP38',name:'日产 Skyline GT-R R34 · 第 39 届大会',short:'Skyline GT-R R34',title:'Nissan Skyline GT-R (BNR34)',show:'L25',role:'D',made:4200,colour:'橄榄绿白顶晚宴车',paint:'#94a852',finish:'metal',trim:'#121316',wheel:'#86888b',
  over:{dims:{length:4.660,width:1.785,height:1.360,wheelbase:2.76,trackF:1.48,trackR:1.49},tyres:{front:'255/46 R17',rear:'265/45 R17',rimF:17,rimR:17}},src:'https://164custom.com/hotwheels/nissan-skyline-gtr-r34/JCP38/green-and-white.html'},
 ],
 d:[
 {id:3031,key:'cv-hnl03',base:'f100',sku:'HNL03',name:'福特 F-100 · 第 23 届年会',short:'1962 Ford F100',title:'1962 Ford F100',show:'N23',role:'1',made:6200,colour:'红白双拼黑胎镀铬轮',paint:'#ab0b18',finish:'gloss',trim:'#c9ccd0',wheel:'#d6d9dc',
  over:{headline:'292 V8 · 红白双拼低趴皮卡 · 红色座舱',atlas:{half:2.671,y:.85,side:.663,tail:4.47}},src:'https://164custom.com/hot-wheels/hot-wheels-collectors-nationals/2023.html'},
 {id:3032,key:'cv-22246',base:'rodger',sku:'22246',name:'Rodger Dodger · 第 12 届大会',short:'Rodger Dodger',title:'Rodger Dodger',show:'L98',role:'2',colour:'白底黑橙 426 拉花',paint:'#eceae2',finish:'gloss',trim:'#141517',wheel:'#d6d9dc',
  over:{headline:'426 增压 V8 穿出机盖 · 黑色车顶 · 白线胎',dims:{length:4.900,width:2.150,height:1.760,wheelbase:3.080,trackF:1.560,trackR:1.560},tyres:{front:'255/50 R18',rear:'295/55 R20',rimF:18,rimR:20},atlas:{half:2.744,y:.86,side:.810,tail:4.66}},src:'https://164custom.com/hotwheels/rodger-dodger/22246/white.html'},
 {id:3033,key:'cv-v0512',base:'dodgevan',sku:'V0512',name:'道奇 A100 · 第 11 届年会',short:"'66 Dodge A100",title:"'66 Dodge A100",show:'N11',role:'D',made:1200,colour:'金属紫银顶玫红火焰',paint:'#4a1880',finish:'flake',trim:'#1b1620',wheel:'#d9dcdf',
  over:{headline:'驾驶舱在前轮上方 · 银顶紫身 · 玫红火焰',tyres:{front:'225/40 R18',rear:'225/40 R18',rimF:18,rimR:18},atlas:{half:2.4,y:.62,side:.646,tail:3.72}},src:'https://164custom.com/hotwheels/66-dodge-a100/V0512/metalflake-purple.html'},
 {id:3034,key:'cv-r8429',base:'hiway',sku:'R8429',name:'Hiway Hauler · 第 10 届年会',short:'Hiway Hauler',title:'Hiway Hauler',show:'N10',role:'3',made:2400,colour:'蓝色拱门城市夜景',paint:'#1273cf',finish:'metal',trim:'#1b1d20',wheel:'#dfe1e4',
  over:{headline:'平头驾驶室 · 导流罩 · 货厢印圣路易斯拱门夜景',tyres:{front:'295/70 R24.5',rear:'295/70 R24.5',rimF:24.5,rimR:24.5},atlas:{half:3.881,y:.498,side:.782,tail:6.62}},src:'https://164custom.com/hotwheels/hiway-hauler/R8429/blue.html'},
 ],
 // Eleven panel Drag Buses.
 e:(()=>{
const SITE='https://164custom.com/hotwheels/';
const bus=(id,sku,page,o)=>({id,key:'cv-'+sku.toLowerCase(),base:'dragbus',mesh:'cvbus',sku,short:'Drag Bus',title:'Volkswagen Drag Bus',wheel:'#d5d8db',trim:'#26272b',src:SITE+page,...o,over:{year:1963,...BUS,...o.over}});
return [
 bus(3101,'P2195','volkswagen-drag-bus/P2195/pearl.html',{name:'大众 Drag Bus · 第 23 届大会',show:'L09',role:'1',made:3000,colour:'珠光白蓝底倒流火焰',paint:'#1573c4',finish:'metal'}),
 bus(3102,'L8737','volkswagen-drag-bus/L8737/spectraflame-blue.html',{name:'大众 Drag Bus · 第 22 届大会',show:'L08',role:'1',made:3000,colour:'电镀蓝紫黑勾线火焰',paint:'#16187c',finish:'plated'}),
 bus(3103,'V0523','volkswagen-drag-bus/V0523/spectraflame-pink.html',{key:'cv-v0523a',name:'大众 Drag Bus · 第 25 届大会',show:'L11',role:'4',made:1500,colour:'电镀洋红致谢火焰',paint:'#b5127a',finish:'plated'}),
 bus(3104,'X0573','volkswagen-drag-bus/X0573/silver-and-black.html',{name:'大众 Drag Bus · 第 26 届大会',show:'L12',role:'D',made:2000,colour:'黑白双拼黄橙火焰',paint:'#101114',finish:'flake'}),
 bus(3105,'Y0598','volkswagen-drag-bus/Y0598/blue.html',{name:'大众 Drag Bus · 第 27 届大会',show:'L13',role:'2',made:4000,colour:'亮蓝深蓝层叠火焰',paint:'#1467c0',finish:'gloss'}),
 bus(3106,'Y0590','volkswagen-drag-bus/Y0590/white-and-blue.html',{name:'大众 Drag Bus · 第 13 届年会',show:'N13',role:'1',made:3000,colour:'白蓝车队安保警灯',paint:'#1b2f9a',finish:'metal'}),
 bus(3107,'GDF69','volkswagen-drag-bus/GDF69/white.html',{name:'大众 Drag Bus · 第 19 届年会',show:'N19',role:'1',made:5000,colour:'白橙蓝加油站涂装',paint:'#f3f4f4',finish:'gloss'}),
 bus(3108,'GXJ05','volkswagen-drag-bus/GXJ05/silver.html',{name:'大众 Drag Bus · 第 21 届年会',show:'N21',role:'3',made:4000,colour:'金属银黑顶 25 周年',paint:'#a3a7aa',finish:'flake',wheel:'#17181b'}),
 bus(3109,'85522','volkswagen-drag-bus/85522/chrome.html',{name:'大众 Drag Bus · 第 2 届年会',show:'N02',role:'V',made:10000,colour:'镀铬黑顶手绘拉线',paint:'#e2dfd6',coat:[0,.05,.20,-.001],finish:'chrome'}),
 bus(3110,'85505','volkswagen-drag-bus/85505/gold-chrome.html',{name:'大众 Drag Bus · 设计师十周年',show:'N02',role:'V',made:2712,colour:'电镀金橙黑顶火舌',paint:'#ec860a',finish:'plated'}),
 bus(3111,'B6325','customized-vw-drag-bus/B6325/white.html',{name:'大众 Drag Bus · 第 17 届慈善车',show:'L03',role:'C',made:1000,colour:'珠光白红黄飞车带',paint:'#f1f1ee',finish:'gloss',title:'Customized VW Drag Bus'}),
 ];})(),
 f:(()=>{
const car=(id,key,sku,at,show,role,made,colour,paint,finish,trim,wheel,page,rear,rimR,front,rimF,final)=>({id,key:'cv-'+key,base:'camaro67',sku,name:'雪佛兰 Camaro 1967 · '+at,short:"'67 Camaro",title:"'67 Camaro",show,role,made,colour,paint,finish,trim,wheel,
 over:{atlas:{half:2.632,y:.86},ratios:{gears:[2.20,1.64,1.27,1],final},dims:{length:4.780,width:1.842,height:1.485,wheelbase:2.85,trackF:1.490,trackR:1.460},tyres:{front,rear,rimF,rimR}},src:'https://164custom.com/hotwheels/67-camaro/'+page+'.html'});
return [
 car(3024,'29251','29251','第 14 届大会','L00','F',0,'奶白黑顶三色腰线','#f0eee2','gloss','#121316','#e6e8ea','29251/white','285/36 R24',24,'245/43 R20',20,3.80),
 car(3121,'dmj11','DMJ11','第 30 届大会','L16','1',2600,'镀金电镀 50 号','#e4c516','plated','#17181b','#dfe2e5','DMJ11/spectraflame-gold','305/40 R24',24,'245/40 R20',20,3.97),
 car(3122,'v0523','V0523','第 25 届大会晚宴','L11','D',1500,'深蓝金属片银焰','#22329a','flake','#17181b','#e6e2df','V0523/metalflake-dark-blue','305/55 R22',22,'255/60 R18',18,4.16),
 car(3123,'l7870','L7870','第 21 届大会','L07','1',3000,'珠白银双条','#efece0','pearl','#17181b','#e9e4d6','L7870/white','305/55 R21',21,'245/60 R18',18,4.05),
 car(3124,'k3827','K3827','第 20 届大会','L06','1',3000,'缎蓝白顶白条','#1a77cc','metal','#e9eaec','#dcd8cf','K3827/blue','305/55 R21',21,'245/60 R18',18,4.05),
 car(3125,'b9883','B9883','第 17 届大会','L03','1',5000,'电镀红白顶白条','#e23c18','plated','#3a3c40','#e4e8ec','B9883/spectraflame-red','295/60 R19',19,'265/60 R18',18,3.89),
 car(3126,'29256','29256','第 14 届大会慈善','L00','C',0,'慈善红黄斜条','#dd1f1d','gloss','#e8e6df','#e4e6e8','29256/red','285/60 R19',19,'255/60 R17',17,3.84),
 car(3127,'fcm55','FCM55','第 17 届年会粉红派对','N17','P',0,'电镀粉白顶','#f01ea2','plated','#efeeea','#e6e8ea','FCM55/spectraflame-pink','285/60 R18',18,'225/50 R18',18,3.72),
 car(3128,'x0568','X0568','第 12 届年会','N12','3',2000,'金属橙黑顶蓝焰','#e64f14','metal','#1a1b1e','#c9cbcc','X0568/orange','305/40 R25',25,'255/45 R21',21,4.09),
 car(3129,'r8427','R8427','第 10 届年会','N10','1',2400,'珠白黑顶黑鼻','#ece6d2','pearl','#17181b','#cfccc4','R8427/white','305/45 R23',23,'255/45 R21',21,4.00),
 car(3130,'l8723','L8723','第 8 届年会','N08','1',3000,'金属绿黑焰线','#5a9a30','flake','#17181b','#e2ded4','L8723/metalflake-green','305/55 R21',21,'245/60 R18',18,4.05),
 car(3131,'l7862','L7862','第 7 届年会','N07','1',3000,'橙银焰双色','#e8481a','flake','#17181b','#dcd6ca','L7862/metalflake-orange','315/58 R20',20,'235/60 R18',18,4.07),
 car(3132,'h9265','H9265','第 5 届年会','N05','1',4000,'银红双色叠焰','#a9142a','metal','#17181b','#e6e4e6','H9265/silver-and-red','305/60 R20',20,'255/60 R18',18,4.07),
 car(3133,'1natcharity','','首届年会慈善','N01','C',0,'荧光绿红内饰','#3fe23c','gloss','#c5161b','#c6c8ca','1natcharity/green','285/45 R22',22,'235/50 R19',19,3.80),
 ];})(),
 // Nine '55 Chevy Panels, all on the one casting: long, low, on tyres of two sizes.
 g:(()=>{
const P={headline:'封闭厢体 · 低趴大轮 · 上掀尾门',open:{name:['开尾门','关尾门'],view:3,angle:-1.32,shot:{a:2.72,R:7.4,h:2.7,y:.86,z:.95}},dims:{length:4.870,width:1.950,height:1.750,wheelbase:2.885,trackF:1.620,trackR:1.560},tyres:{front:'215/47 R21',rear:'255/33 R24',rimF:21,rimR:24},atlas:{half:2.62,y:.72,side:.65,tail:4.08}};
const van=(id,sku,o,page)=>({id,key:o.key||'cv-'+sku.toLowerCase(),base:'panel55',sku,short:"'55 Chevy Panel",title:"'55 Chevy Panel",trim:'#1c1d20',wheel:'#d9dcdf',over:P,src:'https://164custom.com/hotwheels/55-chevy-panel/'+sku+'/'+page+'.html',...o});
return [
 van(3141,'GDF79',{over:{...P,headline:'封闭厢体 · 低趴大轮 · 尾门里有辆巡警摩托'},name:'雪佛兰 Panel 55 公路巡警 · 第 33 届大会',show:'L19',role:'3',made:3500,title:"'55 Chevy Panel with Bike",colour:'黑白 66 号公路巡警',paint:'#0d1018',finish:'gloss'},'black-and-white'),
 van(3142,'Y0602',{name:'雪佛兰 Panel 55 · 第 27 届大会',show:'L13',role:'4',made:1100,colour:'珠光白橙红火焰',paint:'#f1f0ec',finish:'gloss'},'white'),
 van(3143,'V0522',{name:'雪佛兰 Panel 55 慈善车 · 第 25 届大会',show:'L11',role:'C',made:2400,colour:'金属片红金翼银勾线',paint:'#8f0f20',finish:'flake'},'metalflake-red'),
 van(3144,'R8437',{name:'雪佛兰 Panel 55 晚宴车 · 第 24 届大会',show:'L10',role:'D',made:1500,colour:'珠光白蓝 20 号',paint:'#182d84',finish:'metal'},'pearl-and-blue'),
 van(3145,'Y0591',{name:'雪佛兰 Panel 55 · 第 13 届年会',show:'N13',role:'2',made:2000,colour:'红身银顶方格旗',paint:'#ae1526',finish:'gloss'},'red'),
 van(3146,'R8430',{name:'雪佛兰 Panel 55 · 第 10 届年会',show:'N10',role:'4',made:1200,colour:'金属片金白长尖条',paint:'#8a6a0c',finish:'flake'},'metalflake-gold-and-white'),
 van(3147,'P2191',{name:'雪佛兰 Panel 55 · 第 9 届年会',show:'N09',role:'3',made:3000,colour:'明黄黑尾火焰',paint:'#dcd409',finish:'gloss'},'black-and-yellow'),
 van(3148,'L8730',{name:'雪佛兰 Panel 55 · 第 8 届年会',show:'N08',role:'2',made:3000,colour:'金属片紫黑顶勾线',paint:'#4a1fa8',finish:'flake'},'metalflake-purple-and-black'),
 van(3149,'',{from:'Hot Wheels Wiki',key:'cv-n20-cmn',over:{...P,headline:'封闭厢体 · 低趴大轮 · 尾门里有辆摩托'},name:'雪佛兰 Panel 55 慈善车 · 第 20 届年会',show:'N20',role:'C',made:700,colour:'金属蓝橙扇贝 20 号',paint:'#0a35b0',finish:'metal',src:'https://hotwheels.fandom.com/wiki/20th_Annual_Hot_Wheels_Collectors_Nationals'}),
 ];})(),
 h:(()=>{
const GAS={ps:608,kw:447,nm:800,kg:1430,zero100:3.6,vmax:217,ratios:{gears:[2.20,1.64,1.28,1],final:4.92},tyres:{front:'185/60 R18',rear:'335/60 R17',rimF:18,rimR:17},dims:{length:4.86,width:1.88,height:1.700,wheelbase:2.921,trackF:1.52,trackR:1.40},atlas:{half:2.62,y:.84,side:.64,tail:4.5}};
const small={...GAS,engine:'5.4 L 机械增压 V8（327）',headline:'327 缸体 · 罗茨增压 · 约 600 hp（估算）'},big={...GAS,ps:700,kw:515,nm:950,zero100:3.3,vmax:222,ratios:{gears:[2.20,1.64,1.28,1],final:4.80},engine:'7.0 L 机械增压 V8（427）',headline:'427 缸体 · 罗茨增压 · 约 700 hp（估算）'};
const row=(id,sku,show,role,made,colour,paint,finish,over,slug)=>({id,key:'cv-'+sku.toLowerCase(),base:'gasser',sku,name:'雪佛兰 Bel Air 55 Gasser · 第 '+(show[0]==='L'?+show.slice(1)+14:+show.slice(1))+' 届'+(show[0]==='L'?'大会':'年会'),short:'55 Gasser',title:"'55 Chevy Bel Air Gasser",show,role,made,colour,paint,finish,trim:'#17181b',wheel:'#d9dcdf',over,src:'https://164custom.com/hotwheels/55-chevy-bel-air-gasser/'+sku+'/'+slug+'.html'});
const VAN={tyres:{front:'225/50 R17',rear:'255/50 R18',rimF:17,rimR:18},atlas:{half:2.4,y:.68,side:.60}};
const van=(id,sku,show,role,made,colour,paint,finish,over,slug)=>({id,key:'cv-'+sku.toLowerCase(),base:'milkvan',sku,name:'Dairy Delivery 送奶车 · 第 '+(show[0]==='L'?(+show.slice(1)>90?+show.slice(1)-86:+show.slice(1)+14):+show.slice(1))+' 届'+(show[0]==='L'?'大会':'年会'),short:'Dairy Delivery',title:'Dairy Delivery',show,role,made,colour,paint,finish,trim:'#1b1512',wheel:'#d9dcdf',over:{...VAN,...over},src:'https://164custom.com/hotwheels/dairy-delivery/'+sku+'/'+slug+'.html'});
return [
 row(3161,'JCP37','L25','P',0,'电镀粉白双色','#e0186f','plated',small,'spectraflame-pink'),
 row(3162,'GLH79','L20','D',5500,'白底代尔夫特蓝花','#f3f5f7','gloss',small,'white'),
 row(3163,'FPN25','L18','3',3500,'亮黑金顶 50 周年','#0c0d0f','gloss',small,'black'),
 row(3164,'HWF30','N24','1',6200,'亮黄黑顶细线画','#efb60a','gloss',big,'yellow'),
 row(3165,'GLH72','N20','1',6500,'白闪电送货黑顶','#eef0f2','gloss',big,'white'),
 row(3166,'FCM51','N17','2',2800,'金属暗红白条顶','#7e1029','metal',small,'maroon'),
 van(3167,'DJX38','L15','4',1200,'电镀玫红白翼白焰','#b00f3c','plated',{},'pink'),
 van(3168,'Y0599','L13','3',2000,'金属片蓝白翼条纹','#1c2f86','flake',{},'metalflake-blue'),
 van(3169,'R8433','L10','1',2400,'金属片紫银冲浪','#41296f','flake',{},'metalflake-purple'),
 van(3170,'X0570','N12','D',1100,'亮红黄焰晚宴','#a3141d','metal',{},'red'),
 van(3171,'20651','L98','C',0,'大红明黄慈善屋','#cf1f1c','gloss',{tyres:{front:'205/50 R17',rear:'235/50 R18',rimF:17,rimR:18}},'red'),
 ];})(),
};
