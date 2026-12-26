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
 m:(()=>{
const SITE='https://164custom.com/hotwheels/',TEXAS='https://www.southtexasdiecast.com/hwguide/vwdragtruck.html';
const pick=(id,sku,o)=>({id,key:'cv-'+sku.toLowerCase(),sku,...o});
const bug=(id,sku,page,o)=>pick(id,sku,{base:'customvw',short:'Custom Volkswagen',title:'Custom Volkswagen',wheel:'#dfe2e6',src:SITE+'custom-volkswagen/'+page,...o,over:{atlas:{half:2.4,y:.96,side:.56,tail:3.2},...o.over}});
const BUS={open:undefined,estimated:true,headline:'二十一窗车身 · 铆钉尾翼 · 中置鲁茨增压 V8（估算）',ps:608,kw:447,nm:760,kg:1420,zero100:3.6,vmax:226,ratios:{gears:[2.52,1.52,1],final:5.5},
 dims:{length:4.215,width:1.72,height:2.08,wheelbase:2.66,trackF:1.40,trackR:1.29},tyres:{front:'205/35 R17',rear:'380/38 R29',rimF:17,rimR:29},atlas:{half:2.25,y:.52,side:.515,tail:1.90}};
const bus=(id,sku,page,o)=>pick(id,sku,{base:'dragbus',mesh:'cvbus',short:'T1 Drag Bus',title:'Volkswagen T1 Drag Bus',trim:'#26272b',wheel:'#dfe2e6',src:SITE+'volkswagen-t1-drag-bus/'+page,...o,over:{year:1963,...BUS,...o.over}});
const TRUCK={ratios:{gears:[2.52,1.52,1],final:4.5},headline:'货斗盖连尾翼一同掀起 · 盖下是增压 V8',tyres:{front:'195/52 R17',rear:'275/27 R28',rimF:17,rimR:28},dims:{length:4.460,width:1.740,height:1.640,wheelbase:2.620,trackF:1.420,trackR:1.200},atlas:{half:2.6,y:.80,side:.55,tail:3.80}};
const truck=(id,sku,src,o)=>pick(id,sku,{base:'dragtruck',short:'VW Drag Truck',title:'Volkswagen Drag Truck',wheel:'#dfe2e6',src,...o,over:{...TRUCK,...o.over}});
return [
 bug(3201,'GDF80','GDF80/spectraflame-pink.html',{name:'大众 Custom Volkswagen · 第 33 届大会',show:'L19',role:'P',made:0,colour:'电镀粉红白翼子板',paint:'#c21a78',finish:'plated',trim:'#c9ccd2',over:{tyres:{front:'195/50 R16',rear:'215/56 R16',rimF:16,rimR:16}}}),
 bug(3202,'BLR43','BRL43/blue-and-white.html',{name:'大众 Custom Volkswagen · 第 28 届大会',show:'L14',role:'3',made:2000,colour:'金属蓝白翼红边赛道',paint:'#1548b0',finish:'flake',trim:'#a51b1f',over:{tyres:{front:'195/58 R15',rear:'245/48 R18',rimF:15,rimR:18}}}),
 bug(3203,'L2100','L2100/spectraflame-pink.html',{name:'大众 Custom Volkswagen · 第 21 届大会',show:'L07',role:'H',made:3000,colour:'电镀粉红 7 号黑腰带',paint:'#c4187c',finish:'plated',trim:'#1b1c20',over:{tyres:{front:'195/50 R16',rear:'225/52 R17',rimF:16,rimR:17}}}),
 bug(3204,'H2935','H2935/spectraflame-green.html',{name:'大众 Custom Volkswagen · 第 19 届大会',show:'L05',role:'H',made:10000,colour:'电镀绿三色腰线',paint:'#0a8a44',finish:'plated',trim:'#cfd0cc',over:{tyres:{front:'195/58 R15',rear:'215/62 R15',rimF:15,rimR:15}}}),
 bus(3205,'V0519','V0519/white.html',{name:'大众 T1 Drag Bus · 第 25 届大会',show:'L11',role:'1',made:3500,colour:'珠光白蓝黑顶闪电',paint:'#f3f3f1',finish:'gloss',trim:'#a3163c'}),
 bus(3206,'DMJ06','DMJ06/metalflake-blue.html',{name:'大众 T1 Drag Bus · 第 16 届年会',show:'N16',role:'3',made:2600,colour:'金属片蓝白顶火焰幡',paint:'#1450b4',finish:'flake',trim:'#2a2b2f'}),
 bus(3207,'BLR36','BLR36/orange.html',{name:'大众 T1 Drag Bus · 第 14 届年会',show:'N14',role:'1',made:2400,colour:'红橙白腰银卷草',paint:'#f0401e',finish:'metal',trim:'#1d1e21'}),
 bus(3208,'V0508','V0508/tan.html',{name:'大众 T1 Drag Bus · 第 11 届年会',show:'N11',role:'1',made:3500,colour:'珠光米黄酒红顶火焰',paint:'#e3c884',finish:'gloss',trim:'#6b1326'}),
 truck(3209,'H1526',SITE+'volkswagen-drag-truck/H1526/white.html',{name:'大众 Drag Truck · 第 18 届慈善车',show:'L04',role:'C',made:4000,colour:'珠光白金属蓝慈善车',paint:'#f2f2ef',finish:'gloss',trim:'#1a55b8'}),
 truck(3210,'X0566',TEXAS,{from:'South Texas Diecast',name:'大众 Drag Truck · 第 12 届年会',show:'N12',role:'1',made:1100,colour:'红白蓝星条波浪',paint:'#f0f0ea',finish:'gloss',trim:'#2a2b2f'}),
 truck(3211,'P2189',SITE+'volkswagen-drag-truck/P2189/spectraflame-red.html',{name:'大众 Drag Truck · 第 9 届年会',show:'N09',role:'1',made:3000,colour:'电镀红黑芯银边火焰',paint:'#b4121c',finish:'plated',trim:'#3a2a26'}),
 truck(3212,'L7864',TEXAS,{from:'South Texas Diecast',name:'大众 Drag Truck · 第 7 届年会',show:'N07',role:'3',made:3000,colour:'亮黑镀铬盖满身火焰',paint:'#0b0b0d',finish:'gloss',trim:'#2e2320'}),
 ];})(),
 n:(()=>{
const P=(id,sku,o)=>({id,key:'cv-'+sku.toLowerCase(),base:'purple',sku,title:'Purple Passion',short:'Purple Passion',wheel:'#dcdfe2',trim:'#e6e1d2',...o,over:{dims:{length:5.050,width:1.915,height:1.345,wheelbase:2.920,trackF:1.500,trackR:1.440},tyres:{front:'205/80 R13',rear:'205/80 R13',rimF:13,rimR:13},atlas:{half:2.60,y:.84,side:.62,tail:4.72},...o.over}});
const M=(id,sku,o)=>({id,key:'cv-'+sku.toLowerCase(),base:'merc',mesh:'purple',sku,title:"'49 Merc",short:'49 Merc',wheel:'#dcdfe2',trim:'#e2d3a6',...o,over:{headline:'削低车顶 · 圆背溜尾 · 后轮裙板',dims:{length:4.940,width:1.900,height:1.345,wheelbase:3.050,trackF:1.500,trackR:1.440},atlas:{half:2.77,y:.80,side:.62,tail:4.70},...o.over}});
return [
 P(3221,'H1527',{name:'Purple Passion · 第 18 届大会晚宴',show:'L04',role:'D',made:2000,colour:'镀铬黄红紫渐变焰',paint:'#c9cfd5',finish:'chrome',ink:'#c0361f',over:{tyres:{front:'215/56 R17',rear:'215/56 R17',rimF:17,rimR:17}},src:'https://164custom.com/hotwheels/purple-passion/H1527/chrome.html'}),
 P(3222,'53959',{name:'Purple Passion · 第 15 届大会晚宴',show:'L01',role:'D',made:2000,colour:'亮黑银紫火焰晚宴车',paint:'#0c0c0e',finish:'gloss',src:'https://164custom.com/hotwheels/purple-passion/53959/black.html'}),
 P(3223,'53959y',{sku:'53959',name:'Purple Passion · 第 15 届大会',show:'L01',role:'V',made:8000,colour:'亮黄黑顶银红火焰',paint:'#f2d417',finish:'gloss',src:'https://164custom.com/hotwheels/purple-passion/53959_/yellow.html'}),
 P(3224,'K3814',{name:'Purple Passion · 第 6 届全美年会',show:'N06',role:'H',made:10000,colour:'电镀水蓝银腰线',paint:'#0b5a66',finish:'plated',wheel:'#5d6166',over:{tyres:{front:'205/66 R16',rear:'205/66 R16',rimF:16,rimR:16}},src:'https://164custom.com/hotwheels/purple-passion/K3814/spectraflame-aqua.html'}),
 P(3225,'B8534',{name:'Purple Passion · 第 3 届全美年会 1 号',show:'N03',role:'1',made:4000,colour:'紫转黑浅蓝长焰',paint:'#35209a',finish:'metal',src:'https://164custom.com/hotwheels/purple-passion/B8534/purple-to-black.html'}),
 P(3226,'B9609',{name:'Purple Passion · 第 3 届全美年会 2 号',show:'N03',role:'2',made:4000,colour:'黑转紫浅蓝长焰',paint:'#3f2378',finish:'metal',src:'https://164custom.com/hotwheels/purple-passion/B9609/black-to-purple.html'}),
 P(3227,'56263',{name:'Purple Passion · 第 2 届全美年会慈善',show:'N02',role:'C',colour:'大红白顶描金焰',paint:'#b51219',finish:'gloss',over:{tyres:{front:'205/70 R15',rear:'205/70 R15',rimF:15,rimR:15}},src:'https://164custom.com/hotwheels/purple-passion/56263/red.html'}),
 M(3228,'J7480',{name:'水星 49 Merc 削顶改装车 · 第 19 届大会',show:'L05',role:'3',made:3500,colour:'金属片金银紫火焰',paint:'#d0a016',finish:'flake',src:'https://164custom.com/hotwheels/49-merc/J7480/gold.html'}),
 M(3229,'B9891',{name:'水星 49 Merc 削顶改装车 · 第 17 届大会',show:'L03',role:'S',made:3000,colour:'金属片橙奶油火焰',paint:'#d2501a',finish:'flake',src:'https://164custom.com/hotwheels/49-merc/B9891/metalflake-orange.html'}),
 {id:3230,key:'cv-h9267',base:'merc',sku:'H9267',name:'水星 49 Merc 敞篷 · 第 5 届全美年会',short:'49 Merc',title:"'49 Merc",show:'N05',role:'2',made:4000,colour:'亮黑洋红水滴焰',paint:'#0b0b0d',finish:'gloss',trim:'#141417',wheel:'#dcdfe2',
  over:{headline:'削低的分体风挡 · 后轮裙板',atlas:{half:2.77,y:.95,side:.62,tail:4.62}},src:'https://164custom.com/hotwheels/49-merc/H9267/black.html'},
 {id:3231,key:'cv-3natbaggy',base:'sofine51',sku:'',name:'别克 So Fine · 第 3 届全美年会袋装',short:'So Fine',title:'So Fine',show:'N03',role:'B',made:2000,colour:'亮黑奶油下身 35 周年',paint:'#0b0b0d',finish:'gloss',trim:'#5a1014',wheel:'#d8dadb',
  over:{headline:'圆拱硬顶 · 三孔翼子板 · 下坠腰线遮住后轮',dims:{length:5.450,width:2.020,height:1.385,wheelbase:3.280,trackF:1.560,trackR:1.480},atlas:{half:3.05,y:.90,side:.58,tail:5.10}},src:'https://164custom.com/hotwheels/so-fine/3NATbaggy/black.html'},
 {id:3232,key:'cv-52700',base:'sofine51',sku:'52700',name:'别克 So Fine · 第 1 届全美年会',short:'So Fine',title:'So Fine',show:'N01',role:'V',colour:'金属片蓝白顶银细线',paint:'#0a528c',finish:'flake',trim:'#d8d5c8',wheel:'#dcdfe2',
  over:{headline:'圆拱硬顶 · 三孔翼子板 · 下坠腰线遮住后轮',dims:{length:5.450,width:2.020,height:1.385,wheelbase:3.280,trackF:1.560,trackR:1.480},atlas:{half:3.05,y:.90,side:.58,tail:5.10}},src:'https://164custom.com/hotwheels/so-fine/52700/blue.html'},
 {id:3233,key:'cv-21423',base:'dragger',sku:'21423',name:'Tail Dragger 溜背 · 第 12 届大会',short:'Tail Dragger',title:'Tail Dragger',show:'L98',role:'V',colour:'亮黑奶油顶黄橙焰',paint:'#0a0a0c',finish:'gloss',trim:'#5a2f8a',wheel:'#dcdfe2',
  over:{tyres:{front:'205/75 R15',rear:'205/75 R15',rimF:15,rimR:15},atlas:{half:2.74,y:.80,side:.52,tail:4.63}},src:'https://164custom.com/hotwheels/tail-dragger/21423/black.html'},
 {id:3234,key:'cv-20650',base:'dragger',sku:'20650',name:'Tail Dragger 溜背 · 第 12 届大会收官',short:'Tail Dragger',title:'Tail Dragger No.1',show:'L98',role:'F',colour:'荧光黄红齿焰收官车',paint:'#c4ee12',finish:'gloss',trim:'#1b1b1e',wheel:'#d8dadb',
  over:{tyres:{front:'215/65 R16',rear:'215/65 R16',rimF:16,rimR:16},atlas:{half:2.74,y:.80,side:.52,tail:4.63}},src:'https://164custom.com/hotwheels/tail-dragger/20650/yellow.html'},
 ];})(),
 o:(()=>{
const at='https://164custom.com/hotwheels/';
const SHOE={length:5.09,width:1.877,wheelbase:2.921};
// the stocky '57 of 1977, the estate of 1969, the coupe with an open bay: over the wheels of the castings
const c57={dims:{...SHOE,height:1.840,trackF:1.480,trackR:1.450},tyres:{front:'245/70 R17',rear:'275/71 R20',rimF:17,rimR:20},atlas:{half:2.62,y:.62}};
const estate={dims:{length:5.02,width:1.86,height:1.655,wheelbase:2.921,trackF:1.50,trackR:1.50},tyres:{front:'225/76 R16',rear:'275/62 R22',rimF:16,rimR:22},atlas:{half:2.60,y:.74}};
const heavy={dims:{length:4.691,width:1.842,height:1.660,wheelbase:2.840,trackF:1.500,trackR:1.480},tyres:{front:'215/65 R17',rear:'265/68 R20',rimF:17,rimR:20},atlas:{half:2.62,y:.72}};
return [
 {id:3241,key:'cv-l8741',base:'chevy57',mesh:'chevy55',sku:'L8741',name:'雪佛兰 57 Chevy · 第 22 届大会',short:"'57 Chevy",title:"'57 Chevy",show:'L08',role:'C',made:3000,colour:'蓝身珠光白顶暗火焰',paint:'#3a7fcc',finish:'metal',trim:'#16171a',over:{...c57,tyres:{front:'255/54 R21',rear:'275/48 R25',rimF:21,rimR:25}},src:at+'57-chevy/L8741/blue-and-pearl.html'},
 {id:3242,key:'cv-l7874',base:'100-54651-chevy150',sku:'L7874',name:'雪佛兰 150 轿车（1957）· 第 21 届大会',short:"'57 Chevy 150",title:"'57 Chevy",show:'L07',role:'D',made:2000,colour:'哑光黑糖果红尾 10 号',paint:'#0e0e10',finish:'satin',trim:'#1a1a1d',wheel:'#c81a22',over:{make:'Chevrolet',engine:'4.6 L V8 283',headline:'两门立柱轿车 · 红色钢轮 · 十周年 10 号',atlas:{half:2.62,y:.74}},src:at+'57-chevy/L7874/black.html'},
 {id:3243,key:'cv-g5551',base:'chevy57',mesh:'chevy55',sku:'G5551',name:'雪佛兰 57 Chevy · 第 4 届年会',short:"'57 Chevy",title:"'57 Chevy",show:'N04',role:'1',made:4000,colour:'金属片白黑顶橙焰',paint:'#dfe4ea',finish:'pearl',trim:'#7a6414',over:c57,src:at+'57-chevy/G5551/white.html'},
 {id:3244,key:'cv-b9608',base:'chevy57',mesh:'chevy55',sku:'B9608',name:'雪佛兰 57 Chevy · 第 3 届年会',short:"'57 Chevy",title:"'57 Chevy",show:'N03',role:'C',made:4000,colour:'大红白顶黄火焰',paint:'#cf1210',finish:'gloss',trim:'#6a5410',over:{...c57,open:undefined,headline:'机盖开孔 · 双排八支进气管 · 侧排气'},src:at+'57-chevy/B9608/red.html'},
 {id:3245,key:'cv-k3829',base:'chevy55',sku:'K3829',name:'雪佛兰 55 Bel Air · 第 20 届大会',short:"'55 Bel Air",title:"'55 Chevy Bel Air",show:'L06',role:'3',made:3000,colour:'金属红细线金火焰',paint:'#cc1020',finish:'metal',trim:'#1a1a1d',over:{headline:'原厂比例 · 镀铬腰线 · 宽白胎壁',dims:{length:4.97,width:1.88,height:1.540,wheelbase:2.921,trackF:1.480,trackR:1.460},tyres:{front:'235/55 R18',rear:'245/60 R19',rimF:18,rimR:19},atlas:{half:2.62,y:.74}},src:at+'55-chevy-bel-air/K3829/red.html'},
 {id:3246,key:'cv-r8428',base:'chevy56',mesh:'chevy55',sku:'R8428',name:'雪佛兰 56 Chevy · 第 10 届年会',short:"'56 Chevy",title:"'56 Chevy",show:'N10',role:'2',made:2400,colour:'金属紫白尾白火焰',paint:'#431a66',finish:'flake',trim:'#c9c6be',over:{dims:{length:5.09,width:1.877,height:1.590,wheelbase:2.921,trackF:1.480,trackR:1.470},tyres:{front:'235/55 R17',rear:'245/60 R18',rimF:17,rimR:18},atlas:{half:2.62,y:.74}},src:at+'56-chevy/R8428/white.html'},
 {id:3247,key:'cv-blr42',base:'nomad',sku:'BLR42',name:'Classic Nomad 旅行车 · 第 28 届大会',short:'Classic Nomad',title:'Classic Nomad',show:'L14',role:'2',made:2000,colour:'亮黑黄焰蓝暗火',paint:'#0c0e18',finish:'gloss',trim:'#1a1a1d',over:{...estate,headline:'黑色横筋车顶 · 镀铬窗框 · 五辐轮',tyres:{front:'225/46 R22',rear:'265/50 R24',rimF:22,rimR:24}},src:at+'classic-nomad/BLR42/black.html'},
 {id:3248,key:'cv-22245',base:'nomad',sku:'22245',name:'Classic Nomad 旅行车 · 第 12 届大会',short:'Classic Nomad',title:'Classic Nomad',show:'L98',role:'V',made:0,colour:'金属片红白顶赛车贴',paint:'#7c1a24',finish:'flake',trim:'#e6e2d6',over:{...estate,headline:'白色横筋车顶 · 赛车贴花 · 红线胎'},src:at+'classic-nomad/22245/metalflake-red.html'},
 {id:3249,key:'cv-b8531',base:'nomad',sku:'B8531',name:'55 Nomad 旅行车 · 第 3 届年会',short:"'55 Nomad",title:"'55 Nomad",show:'N03',role:'G',made:2000,colour:'暗红奶油顶黑火焰',paint:'#8a1018',finish:'gloss',trim:'#e6e2d6',over:{...estate,headline:'奶油色横筋车顶 · 黑底火焰 · 红线胎'},src:at+'55-nomad/B8531/red.html'},
 {id:3250,key:'cv-h9271',base:'nomad',sku:'H9271',name:'Chevy Nomad 旅行车 · 第 5 届年会',short:'Chevy Nomad',title:'Chevy Nomad',show:'N05',role:'C',made:4000,colour:'金属片蓝白头白焰',paint:'#1450b4',finish:'flake',trim:'#e6e2d6',over:{...estate,headline:'白色横筋车顶 · 白色车头 · 宽白胎壁'},src:at+'chevy-nomad/H9271/blue.html'},
 {id:3251,key:'cv-l8739',base:'heavychevy',sku:'L8739',name:'Heavy Chevy 无盖热棒 · 第 22 届大会',short:'Heavy Chevy',title:'Heavy Chevy',show:'L08',role:'3',made:3000,colour:'金属红银线火焰',paint:'#a90c1e',finish:'metal',trim:'#b9bdc2',over:heavy,src:at+'heavy-chevy/L8739/metallic-red.html'},
 {id:3252,key:'cv-fcm54',base:'heavychevy',sku:'FCM54',name:'Heavy Chevy 无盖热棒 · 第 17 届年会',short:'Heavy Chevy',title:'Heavy Chevy',show:'N17',role:'4',made:1300,colour:'镀铬黑顶 17 届徽',paint:'#eef0f2',finish:'chrome',trim:'#a8141c',wheel:'#4a4642',over:heavy,src:at+'heavy-chevy/FCM54/chrome.html'},
 {id:3253,key:'cv-l7868',base:'heavychevy',sku:'L7868',name:'Heavy Chevy 无盖热棒 · 第 7 届年会',short:'Heavy Chevy',title:'Heavy Chevy',show:'N07',role:'C',made:3000,colour:'金属片深蓝白身红蓝线',paint:'#2a2c78',finish:'flake',trim:'#a8141c',over:{...heavy,tyres:{front:'215/77 R15',rear:'265/78 R18',rimF:15,rimR:18}},src:at+'heavy-chevy/L7868/metalflake-dark-blue.html'},
 ];})(),
 p:(()=>{
const U='https://164custom.com/hotwheels/',lift=(view,angle,R,a=.66)=>({name:['开机盖','关机盖'],view,angle,shot:{a,R,h:3.1,y:.74,z:-1.1}});
const PONY={dims:{length:4.6,width:1.90,height:1.426,wheelbase:2.743,trackF:1.49,trackR:1.60},tyres:{front:'225/60 R16',rear:'285/45 R20',rimF:16,rimR:20}};
const M69={dims:{length:4.76,width:1.86,height:1.333,wheelbase:2.743,trackF:1.55,trackR:1.53},tyres:{front:'245/45 R19',rear:'285/40 R24',rimF:19,rimR:24}};
return [
 {id:3261,key:'cv-k3833',base:'mustang67',sku:'K3833',name:'福特 Custom Mustang · 第 20 届大会慈善车',short:'Custom Mustang',title:'Custom Mustang',show:'L06',role:'C',made:3000,colour:'金属银双蓝腰线',paint:'#b9bdc1',finish:'metal',trim:'#1c1d20',wheel:'#dfe1e3',
  over:{engine:'6.4 L 机械增压 V8（390）',headline:'罗茨增压穿出机盖 · 约 480 hp（估算）',ps:487,kw:358,nm:720,zero100:4.9,vmax:226,dims:{length:4.6,width:1.90,height:1.476,wheelbase:2.743,trackF:1.49,trackR:1.55},tyres:{front:'245/75 R16',rear:'315/65 R18',rimF:16,rimR:18}},src:U+'custom-mustang/K3833/silver.html'},
 {id:3262,key:'cv-h1523',base:'100-56590-red',sku:'H1523',name:'福特 Custom Mustang · 第 18 届大会',short:'Custom Mustang',title:'Custom Mustang',show:'L04',role:'3',made:2000,colour:'亮黑银线黑窗',paint:'#0c0d0f',finish:'gloss',trim:'#121316',wheel:'#dfe1e3',
  over:{tyres:{front:'225/70 R15',rear:'225/70 R15',rimF:15,rimR:15}},src:U+'custom-mustang/H1523/black.html'},
 {id:3263,key:'cv-dmj10',base:'mustang67',sku:'DMJ10',name:'福特 Custom Mustang · 第 16 届年会 RLC 派对',short:'Custom Mustang',title:'Custom Mustang',show:'N16',role:'P',made:0,colour:'电镀粉白双条',paint:'#e0288c',finish:'plated',trim:'#e9e6dc',wheel:'#dfe1e3',over:PONY,src:U+'custom-mustang/DMJ10/spectraflame-pink.html'},
 {id:3264,key:'cv-l2121',base:'mustang67',sku:'L2121',name:'福特 Custom Mustang · 第 7 届年会',short:'Custom Mustang',title:'Custom Mustang',show:'N07',role:'H',made:10000,colour:'电镀红素身',paint:'#a3130f',finish:'plated',trim:'#dcd9cf',wheel:'#dfe1e3',over:PONY,src:U+'custom-mustang/L2121/spectraflame-red.html'},
 {id:3265,key:'cv-dmj15',base:'mustang69',sku:'DMJ15',name:'福特 Mustang 1969 · 第 30 届大会',short:'69 Mustang',title:"'69 Ford Mustang",show:'L16',role:'4',made:1400,colour:'金属片红银盖 30',paint:'#a3121b',finish:'flake',trim:'#17181b',wheel:'#dfe1e3',over:M69,src:U+'69-ford-mustang/DMJ15/metalflake-red.html'},
 {id:3266,key:'cv-r8438',base:'mustang69',sku:'R8438',name:'福特 Mustang 1969 · 第 24 届大会慈善车',short:'69 Mustang',title:"'69 Ford Mustang",show:'L10',role:'C',made:2000,colour:'金属片橙缎黑盖',paint:'#e2491a',finish:'flake',trim:'#17181b',wheel:'#cfd1d3',over:M69,src:U+'69-ford-mustang/R8438/metalflake-orange.html'},
 {id:3267,key:'cv-j7478',base:'hundred-h2988',mesh:'boss302',sku:'J7478',name:'福特 Mustang Mach 1 · 第 19 届大会',short:'70 Mach 1',title:'Mustang Mach I',show:'L05',role:'4',made:3500,colour:'金属蓝红色火焰',paint:'#1b68b6',finish:'metal',trim:'#1b1c1f',wheel:'#dfe1e3',
  over:{headline:'进气箱穿出机盖 · 约 480 hp（估算）',ps:487,kw:358,nm:740,dims:{length:4.78,width:1.88,height:1.410,wheelbase:2.743,trackF:1.54,trackR:1.50},tyres:{front:'255/65 R17',rear:'325/60 R20',rimF:17,rimR:20}},src:U+'mustang-mach-i/J7478/blue.html'},
 {id:3268,key:'cv-glh81',base:'boss302',sku:'GLH81',name:'福特 Mustang Boss 302 1970 · 第 34 届大会 RLC 派对',short:'70 Boss 302',title:"'70 Mustang Boss 302",show:'L20',role:'P',made:0,colour:'电镀粉白尾翼',paint:'#dc1f86',finish:'plated',trim:'#ecebe6',wheel:'#d3d6d9',
  over:{tyres:{front:'235/50 R18',rear:'275/45 R18',rimF:18,rimR:18}},src:U+'70-ford-mustang-boss-302/GLH81/spectraflame-pink.html'},
 {id:3269,key:'cv-dhc06',base:'mustang69',sku:'DHC06',name:'福特 Mustang Boss 302 1969 · 第 15 届年会',short:'69 Boss 302',title:"'69 Ford Mustang Boss 302",show:'N15',role:'2',made:2000,colour:'缎金哑黑盖',paint:'#a39713',finish:'metal',trim:'#121316',wheel:'#17181b',
  over:{engine:'4.9 L V8 302',headline:'四圆灯 · 宽体轮眉 · 290 hp 302 V8',dims:{length:4.76,width:1.90,height:1.313,wheelbase:2.743,trackF:1.58,trackR:1.58},tyres:{front:'245/50 R19',rear:'255/50 R19',rimF:19,rimR:19}},src:U+'69-ford-mustang-boss-302/DHC06/satin-gold.html'},
 {id:3270,key:'cv-p2194',base:'gt350',sku:'P2194',name:'福特 Mustang 1965 溜背 · 第 9 届年会慈善车',short:'65 Mustang',title:"'65 Mustang Fastback",show:'N09',role:'C',made:3000,colour:'珠光白红黄边线',paint:'#e4e7e7',finish:'pearl',trim:'#a3161c',wheel:'#17181b',
  over:{tyres:{front:'215/50 R17',rear:'225/50 R17',rimF:17,rimR:17}},src:U+'65-mustang-fastback/P2194/white.html'},
 {id:3271,key:'cv-y0593',base:'100-57352',sku:'Y0593',name:'谢尔比 GT500 1967 · 第 13 届年会慈善车',short:'67 GT500',title:"'67 Shelby GT500",show:'N13',role:'C',made:1500,colour:'白顶金属片墨绿',paint:'#0a4a34',finish:'flake',trim:'#17181b',wheel:'#dfe1e3',
  over:{tyres:{front:'215/50 R17',rear:'225/50 R17',rimF:17,rimR:17}},src:U+'67-shelby-gt500/Y0593/white-and-metalflake-dark-green.html'},
 {id:3272,key:'cv-p2198',base:'cobra',sku:'P2198',name:'谢尔比 Cobra 427 S/C · 第 23 届大会',short:'Cobra 427',title:'Shelby Cobra 427 S/C',show:'L09',role:'4',made:2500,colour:'金属片深蓝黄双条',paint:'#151a63',finish:'flake',trim:'#121316',wheel:'#d3d6d9',
  over:{dims:{length:3.81,width:1.727,height:1.245,wheelbase:2.286,trackF:1.397,trackR:1.372},tyres:{front:'245/60 R16',rear:'315/55 R16',rimF:16,rimR:16}},src:U+'shelby-cobra-427-s-c/P2198/metalflake-blue.html'},
 {id:3273,key:'cv-h1525',base:'cobra',sku:'H1525',name:'谢尔比 Cobra 427 S/C · 第 18 届大会',short:'Cobra 427',title:'Shelby Cobra 427 S/C',show:'L04',role:'2',made:4000,colour:'暗红白双条 18',paint:'#6e1420',finish:'gloss',trim:'#efece2',wheel:'#dfe1e3',
  over:{dims:{length:3.81,width:1.727,height:1.245,wheelbase:2.286,trackF:1.397,trackR:1.372},tyres:{front:'255/55 R16',rear:'295/50 R16',rimF:16,rimR:16}},src:U+'shelby-cobra-427-s-c/H1525/dark-red.html'},
 ];})(),
 q:(()=>{
const SITE='https://164custom.com/hotwheels/';
const CONVOY={tyres:{front:'275/42 R25',rear:'335/36 R28',rimF:25,rimR:28},atlas:{half:3.109,y:.6,side:.42,tail:3.96}};
const convoy=(id,sku,page,o)=>({id,key:'cv-'+sku.toLowerCase(),base:'convoy',sku,short:'Convoy Custom',title:'Convoy Custom',wheel:'#d8dadc',trim:'#25272b',src:SITE+'convoy-custom/'+page,...o,over:{...CONVOY,...o.over}});
const ROLLER={atlas:{half:2.720,y:.505,side:.65,tail:2.66}},roller=(id,sku,page,o)=>({id,key:'cv-'+sku.toLowerCase(),base:'thunder',sku,short:'Thunder Roller',title:'Thunder Roller',wheel:'#d8dadc',trim:'#2a2b2f',src:SITE+'thunder-roller/'+page,...o,over:{...ROLLER,...o.over}});
const PICKUP={tyres:{front:'265/54 R17',rear:'265/62 R17',rimF:17,rimR:17},dims:{length:5.110,width:2.000,height:2.015,wheelbase:3.120,trackF:1.660,trackR:1.660},atlas:{half:2.862,y:.660,side:.48,tail:4.95}},pickup=(id,sku,page,o)=>({id,key:'cv-'+sku.toLowerCase(),base:'coe50',sku,short:"'50s Chevy Truck",title:"'50s Chevy Truck",wheel:'#d8dadc',src:SITE+'50s-chevy-truck/'+page,...o,over:{...PICKUP,...o.over}});
const PANEL={open:undefined,tyres:{front:'235/45 R20',rear:'275/35 R24',rimF:20,rimR:24},atlas:{half:2.640,y:.62,side:.64,tail:4.43}},panel=(id,sku,page,o)=>({id,key:'cv-'+sku.toLowerCase(),base:'gmc64',sku,short:"GMC '64 Panel",title:"GMC '64 Panel",src:SITE+page,...o,over:{...PANEL,...o.over}});
return [
 convoy(3281,'FCM60','FCM60/black.html',{name:'Convoy Custom · 第 31 届大会',show:'L17',role:'3',made:2800,colour:'亮黑红银横纹',paint:'#0a0a0c',finish:'gloss',over:{headline:'短头卧铺 · 镀铬平台 · 红银横纹'}}),
 convoy(3282,'P9104','P9104/zamac.html',{name:'Convoy Custom · 第 23 届大会晚宴',show:'L09',role:'D',made:2500,colour:'锌色拼金属橙红',paint:'#c23424',finish:'flake',over:{headline:'裸锌顶 · 栗色波带 · 棋盘圆标'}}),
 convoy(3283,'X0567','X0567/blue.html',{name:'Convoy Custom · 第 12 届年会',show:'N12',role:'2',made:2400,colour:'电镀蓝白车队翼标',paint:'#1c1ea4',finish:'plated',over:{headline:'白翼子板 · 车队翼标 · 白字轮胎'}}),
 convoy(3284,'V0509','V0509/red.html',{name:'Convoy Custom · 第 11 届年会',show:'N11',role:'2',made:2700,colour:'正红珠光白蓝腰线',paint:'#9c0b1c',finish:'gloss',over:{headline:'珠光白顶 · 蓝腰线 · 手绘拉线'}}),
 roller(3285,'DMJ12','DMJ12/white.html',{name:'Thunder Roller · 第 30 届大会',show:'L16',role:'2',made:2600,colour:'白红星条波浪蓝顶',paint:'#e9ebe0',finish:'gloss',over:{headline:'星条波浪 · 海军蓝车顶 · 六辐镀铬轮',tyres:{front:'255/39 R20',rear:'360/28 R20',rimF:20,rimR:20}}}),
 roller(3286,'H2933','H2933/blue.html',{name:'Thunder Roller · 第 19 届大会',show:'L05',role:'H',made:2500,colour:'电镀蓝白黑框线',paint:'#2a1cb4',finish:'plated',from:'Chrome Wheels White',src:'https://chromewheelswhite.com/hot-wheels-thunder-roller-19th-annual-convention-series-2005-h2933-00036-02500.htm',over:{headline:'前倾白黑框线 · 车队徽 · 红线轮胎',tyres:{front:'255/74 R13',rear:'360/52 R13',rimF:13,rimR:13}}}),
 roller(3287,'X0569','X0569/black.html',{name:'Thunder Roller · 第 12 届年会慈善',show:'N12',role:'C',made:1500,colour:'亮黑银带橙红双线',paint:'#0a0a0c',finish:'gloss',over:{headline:'银腰带 · 橙红双线 · 深唇镀铬轮'}}),
 pickup(3288,'L7873','L7873/metalflake-gray-and-white.html',{name:"雪佛兰 '50s 四门皮卡 · 第 21 届大会",show:'L07',role:'4',made:3000,colour:'蓝灰亮片拼白送货车',paint:'#22384e',finish:'flake',trim:'#d9d6cf',over:{headline:'红线腰身 · 白货斗红地板 · 宽白边轮胎'}}),
 pickup(3289,'K3832','K3832/silver-and-yellow.html',{name:"雪佛兰 '50s 四门皮卡 · 第 20 届大会",show:'L06',role:'5',made:3000,colour:'金属灰底明黄火焰',paint:'#59666e',finish:'flake',trim:'#3a3d42',over:{headline:'明黄火焰 · 淡蓝描边 · 木地板货斗'}}),
 {id:3290,key:'cv-v0521',base:'hiway',sku:'V0521',name:'Hiway Hauler · 第 25 届大会',short:'Hiway Hauler',title:'Hiway Hauler',show:'L11',role:'3',made:2400,colour:'黑亮片影院灯牌',paint:'#121217',finish:'flake',trim:'#1b1d20',wheel:'#e2e1da',
  over:{headline:'影院灯牌货厢 · 手绘拉线 · 裸金属车架',tyres:{front:'295/70 R24.5',rear:'295/70 R24.5',rimF:24.5,rimR:24.5},atlas:{half:3.881,y:.498,side:.782,tail:6.62}},src:SITE+'hiway-hauler/V0521/metalflake-black.html'},
 {id:3291,key:'cv-p2197',base:'decovan',sku:'P2197',name:'Deco Delivery · 第 23 届大会',short:'Deco Delivery',title:'Deco Delivery',show:'L09',role:'3',made:3000,colour:'珠光白金亮片锈色火焰',paint:'#a4955a',finish:'flake',trim:'#1a1b1e',wheel:'#d8dadc',
  over:{headline:'珠光白顶 · 金亮片车身 · 锈红火焰',atlas:{half:2.895,y:.720,side:.63,tail:4.10}},src:SITE+'deco-delivery/P2197/pearl-white-and-metalflake-gold.html'},
 panel(3292,'R8436','64-gmc-panel/R8436/copper.html',{name:"GMC '64 厢式车 · 第 24 届大会",show:'L10',role:'4',made:1500,colour:'电镀铜深红火焰',paint:'#c98a68',finish:'plated',trim:'#17181a',wheel:'#d6d8da',over:{headline:'镀铜车身 · 深红火焰 · 车顶会徽'}}),
 panel(3293,'GLH74','64-gmc-panel-truck/GLH74/black.html',{name:"GMC '64 厢式车 · 第 20 届年会晚宴",show:'N20',role:'D',made:4000,colour:'白框黑青金纹样',paint:'#e6e4dc',finish:'gloss',trim:'#0c0d0f',wheel:'#141517',over:{headline:'白框分格 · 青黑鳞纹 · 金色保险杠'}}),
 ];})(),
 r:(()=>{
const SITE='https://164custom.com/hotwheels/';
const nth=s=>s[0]==='L'?'第 '+(+s.slice(1)>90?+s.slice(1)-86:+s.slice(1)+14)+' 届大会':'第 '+(+s.slice(1))+' 届年会';
const car=(id,sku,show,role,made,colour,paint,finish,page,o)=>({id,key:'cv-'+(o.tag||sku.toLowerCase()),sku,show,role,made,colour,paint,finish,wheel:'#dfe2e6',src:SITE+page,...o,name:o.name+' · '+nth(show)});
const drag=(...a)=>car(...a,{name:'Drag Dairy 牛奶厢车',base:'dairy',short:'Drag Dairy',title:'Drag Dairy',trim:'#25272b',over:{tyres:{front:'205/35 R18',rear:'305/25 R27',rimF:18,rimR:27},atlas:{half:2.78,y:.86,side:.665,tail:4.70}}});
const blown=(...a)=>{const o=a.pop();return car(...a,{name:'Blown Delivery 厢式热棒',base:'delivery',short:'Blown Delivery',title:'Blown Delivery',trim:'#d8d2c6',...o,over:{atlas:{half:2.94,y:.76,side:.62,tail:4.50}}});};
const ford=(...a)=>{const o=a.pop();return car(...a,{name:"福特 32 Sedan Delivery 厢车",base:'deliv34',short:'32 Ford Delivery',title:"'32 Ford Delivery",...o,over:{year:1932,open:undefined,dims:{length:4.230,width:1.780,height:1.480,wheelbase:2.840,trackF:1.460,trackR:1.480},atlas:{half:2.42,y:.77,side:.22,tail:3.70},...o.over}});};
const cool=(...a)=>{const o=a.pop();return car(...a,{name:"S'Cool Bus 翻壳校车",base:'scoolbus',short:"S'Cool Bus",title:"S'Cool Bus",...o,over:{vmax:250,atlas:{half:3.15,y:.72,side:.69,tail:5.50}}});};
const school=(...a)=>car(...a,{name:'School Busted 改装校车',base:'busted',short:'School Busted',title:'School Busted',trim:'#c3c7c9',over:{tyres:{front:'235/44 R20',rear:'275/42 R26',rimF:20,rimR:26},atlas:{half:2.72,y:.80,side:.70,tail:4.98}}});
return [
 drag(3301,'Y0601','L13','D',2000,'金属片黑橙 20 号','#0c0c0e','flake','drag-dairy/Y0601/metalflake-black.html'),
 drag(3302,'FCM53','N17','D',1600,'深紫淡紫翼勾红线','#251460','metal','drag-dairy/FCM53/purple.html'),
 drag(3303,'DHC05','N15','1',3600,'冰霜粉水滴鬼焰','#d8368a','pearl','drag-dairy/DHC05/pink.html'),
 blown(3304,'X0574','L12','2',3000,'浅黄黑顶黑翼细线画','#d9d32c','gloss','blown-delivery/X0574/light-yellow.html',{trim:'#17181b'}),
 blown(3306,'FCM50','N17','1',2800,'实色紫撕裂锈铁皮','#24128c','gloss','blown-delivery/FCM50/purple.html',{trim:'#1b1c20',wheel:'#4a4c51'}),
 ford(3307,'V0520','L11','3',2400,'全镀铬红焰灰翼','#d9dce0','chrome','32-ford-delivery/V0520/chrome.html',{trim:'#17181b',over:{headline:'平顶厢体 · 圆翼到底 · 侧置气门 V8',tyres:{front:'195/70 R15',rear:'225/63 R17',rimF:15,rimR:17}}}),
 ford(3308,'29254','L00','1',0,'珊瑚粉黑顶细线画','#dc4a5c','gloss','32-ford-delivery/29254/black-and-pink.html',{trim:'#17181b',over:{headline:'立式格栅 · 方正机盖 · 踏板式翼子板',tyres:{front:'205/35 R20',rear:'235/35 R22',rimF:20,rimR:22}}}),
 cool(3309,'H9273','N05','H',10000,'电镀黄黑腰线校车','#9c8d06','plated','s-cool-bus/H9273/spectraflame-yellow.html',{trim:'#17181b'}),
 cool(3310,'56267','N02','V',4000,'金属蓝象牙顶棋盘带','#1b62b6','metal','s-cool-bus/56267/blue.html',{trim:'#e6e2d2'}),
 school(3311,'V0511','N11','C',1500,'橙色银顶黑字腰带','#bb3a1c','gloss','school-busted/V0511/orange.html'),
 car(3312,'','N01','B',0,'红橙白顶黑羽翼','#c73a18','gloss','surfin-school-bus/1natbaggy/red-and-white.html',{tag:'1natbaggy',name:"Surfin' School Bus 冲浪校车",base:'busted',short:"Surfin' Bus",title:"Surfin' School Bus",trim:'#e9ebe8',over:{year:1955,open:undefined,headline:'平头长车身 · 斜窗 · 后轮后侧露天发动机',layout:'后置后驱',dims:{length:5.325,width:1.910,height:2.080,wheelbase:2.900,trackF:1.480,trackR:1.480},tyres:{front:'215/65 R17',rear:'215/65 R17',rimF:17,rimR:17},atlas:{half:3.06,y:.72,side:.62,tail:5.00}}}),
 car(3313,'85563','L02','F',2000,'绿黄白三色火焰','#1b5f28','metal','56-ford-panel-truck/85563/green-yellow.html',{name:'福特 F-100 厢式货车 1956',base:'panel56',short:'56 Ford Panel',title:"'56 Ford Panel",trim:'#24221e',over:{vmax:190,dims:{length:4.780,width:1.950,height:1.820,wheelbase:2.794,trackF:1.560,trackR:1.560},atlas:{half:2.60,y:.68,side:.60,tail:4.55}}}),
 ];})(),
 s:(()=>{
const S='https://164custom.com/hotwheels/';
const cam=(id,sku,page,front,rear,rimF,rimR,final,o)=>({id,key:'cv-'+sku.toLowerCase(),base:'ss69',sku,title:"'69 Camaro",src:S+page,...o,over:{dims:{length:4.724,width:1.880,height:1.372,wheelbase:2.820,trackF:1.600,trackR:1.580},tyres:{front,rear,rimF,rimR},ratios:{gears:[2.20,1.64,1.27,1],final},atlas:{half:2.645,y:.90,side:.640,tail:4.44},...o.over}});
const rod=(id,sku,page,front,rear,rimF,rimR,o)=>({id,key:'cv-'+sku.toLowerCase(),base:'rodger',sku,short:'Rodger Dodger',title:'Rodger Dodger',src:S+'rodger-dodger/'+page,...o,over:{dims:{length:4.900,width:2.150,height:1.760,wheelbase:3.080,trackF:1.560,trackR:1.560},tyres:{front,rear,rimF,rimR},atlas:{half:2.744,y:.86,side:.810,tail:4.66},...o.over}});
const nova=(id,sku,page,o)=>({id,key:'cv-'+sku.toLowerCase(),base:'snova',sku,short:"'66 Super Nova",title:"'66 Super Nova",src:S+page,...o,over:{atlas:{half:2.605,y:.86,side:.615,tail:4.255},...o.over}});
const pony=(id,sku,page,front,rear,rimF,rimR,final,o)=>({id,key:'cv-'+sku.toLowerCase(),base:'camaro67',sku,src:S+page,...o,over:{dims:{length:4.780,width:1.842,height:1.485,wheelbase:2.850,trackF:1.490,trackR:1.460},tyres:{front,rear,rimF,rimR},ratios:{gears:[2.20,1.64,1.27,1],final},atlas:{half:2.632,y:.86},...o.over}});
return [
 rod(3321,'BLR39','BLR39/metallic-blue.html','255/40 R20','295/43 R22',20,22,{name:'Rodger Dodger · 第 14 届年会晚宴',show:'N14',role:'D',made:2000,colour:'金属蓝黑顶彩丝',paint:'#1f6fae',finish:'metal',trim:'#141517',wheel:'#d9dbdd',over:{headline:'增压 V8 穿出机盖 · 黑顶白线 · 车侧彩丝'}}),
 rod(3322,'L2117','L2117/spectraflame-pink.html','255/50 R18','295/55 R20',18,20,{name:'Rodger Dodger · 第 7 届年会粉红派对',show:'N07',role:'P',made:0,colour:'电镀粉红白双纹',paint:'#cf1f96',finish:'plated',trim:'#e6e6e4',wheel:'#dfe2e5',over:{headline:'增压 V8 穿出机盖 · 白色双条纹 · 红线胎'}}),
 rod(3323,'B8532','B8532/blue.html','255/50 R18','295/55 R20',18,20,{name:'Rodger Dodger · 第 3 届年会',show:'N03',role:'3',made:10000,colour:'亮蓝黄焰三十五周年',paint:'#0d50b4',finish:'gloss',trim:'#b9b4a8',wheel:'#dcdcd8',over:{headline:'增压 V8 穿出机盖 · 黄色火焰 · 红线胎'}}),
 nova(3324,'GXJ11','66-super-nova/GXJ11/white.html',{name:"雪佛兰 '66 Super Nova · 第 35 届大会",show:'L21',role:'2',made:6200,colour:'亮白星条旗黑顶',paint:'#f1f1ee',finish:'gloss',trim:'#2a2c30',wheel:'#c3c6c9',over:{headline:'罗茨增压 427 · 无机盖 · 前轴高架',nm:940,ps:680,kw:500}}),
 nova(3325,'GXJ07','66-super-nova/GXJ07/spectraflame-pink.html',{name:"雪佛兰 '66 Super Nova · 第 21 届年会粉红派对",show:'N21',role:'P',made:0,colour:'电镀玫红白顶白裙边',paint:'#f0148a',finish:'plated',trim:'#c9cbce',wheel:'#d6d9dc'}),
 nova(3326,'FPN18','66-super-nova/FPN18/spectraflame-copper.html',{name:"雪佛兰 '66 Super Nova · 第 18 届年会",show:'N18',role:'1',made:5000,colour:'电镀铜蛇皮纹车顶',paint:'#a83e2a',finish:'plated',trim:'#6d7076',wheel:'#d6d9dc'}),
 nova(3327,'BLR45','66-chevy-nova/BLR45/metalflake-gold.html',{name:"雪佛兰 '66 Nova · 第 28 届大会收官",short:"'66 Chevy Nova",title:"'66 Chevy Nova",show:'L14',role:'4',made:1200,colour:'闪金黑顶勾线火舌',paint:'#d79c16',finish:'flake',trim:'#17181b',wheel:'#d6d9dc',
  over:{engine:'5.4 L V8 327 L79',headline:'街道版 · 黑色机盖车顶尾箱 · 约 350 hp',ps:355,kw:261,nm:488,kg:1390,zero100:6.4,vmax:200,rpm:{torque:[3600,3600],power:[5800,5800]},est:{lat:.84,brake:.86,down:0,redline:6200,front:.55},dims:{length:4.651,width:1.811,height:1.320,wheelbase:2.794,trackF:1.500,trackR:1.480},tyres:{front:'205/45 R18',rear:'245/40 R20',rimF:18,rimR:20}}}),
 cam(3328,'R8435','69-camaro/R8435/metalflake-blue.html','235/40 R19','275/40 R20',19,20,3.64,{name:"雪佛兰 '69 Camaro · 第 24 届大会",short:"'69 Camaro",show:'L10',role:'3',made:2400,colour:'金属闪蓝银条纹',paint:'#12319c',finish:'flake',trim:'#e6e2d6',wheel:'#e2dccb'}),
 cam(3329,'P2190','69-camaro/P2190/spectraflame-dark-red.html','235/40 R19','275/40 R20',19,20,3.64,{name:"雪佛兰 '69 Camaro · 第 9 届年会",short:"'69 Camaro",show:'N09',role:'2',made:3000,colour:'暗红黑顶勾金线',paint:'#b80c28',finish:'plated',trim:'#17181b',wheel:'#d6d9dc'}),
 cam(3330,'HWF32','1969-chevy-camaro-ss/HWF32/spectraflame-pink.html','225/30 R20','275/25 R22',20,22,3.48,{name:'雪佛兰 1969 Camaro SS · 第 38 届大会粉红派对',short:"'69 Camaro SS",title:'1969 Chevy Camaro SS',show:'L24',role:'P',made:0,colour:'电镀粉红白顶派对车',paint:'#ff1890',finish:'plated',trim:'#e9e2d6',wheel:'#d6d9dc'}),
 cam(3331,'HGK69','1969-chevy-camaro/HGK69/metalflake-silver.html','225/30 R20','275/25 R22',20,22,3.48,{name:'雪佛兰 1969 Camaro · 第 36 届大会',short:'1969 Camaro',title:'1969 Chevy Camaro',show:'L22',role:'3',made:4000,colour:'亮银黑条纹黑轮',paint:'#c0c4c7',finish:'flake',trim:'#17181b',wheel:'#1a1b1e'}),
 pony(3332,'GDF70','custom-camaro/GDF70/metallic-pink.html','235/45 R20','295/50 R22',20,22,3.98,{name:'雪佛兰 Custom Camaro · 第 19 届年会',short:'Custom Camaro',title:'Custom Camaro',show:'N19',role:'2',made:5000,colour:'金属玫红黑鼻带',paint:'#c4127e',finish:'metal',trim:'#17181b',wheel:'#d6d9dc',over:{headline:'黑顶黑鼻带 · 粉线胎 · 375 hp'}}),
 pony(3333,'DMJ08','68-copo-camaro/DMJ08/yellow.html','245/40 R20','285/40 R22',20,22,3.66,{name:"雪佛兰 '68 COPO Camaro · 第 16 届年会",short:"'68 COPO Camaro",title:"'68 COPO Camaro",show:'N16',role:'3',made:2400,colour:'奶黄黑顶黑机盖贴',paint:'#e4c04a',finish:'gloss',trim:'#17181b',wheel:'#d6d9dc',over:{year:1968,headline:'黑顶 · 机盖黑色箭形贴 · 侧排气管'}}),
 {id:3334,key:'cv-l8722',base:'camaro70',sku:'L8722',name:"雪佛兰 '70 Camaro RS · 第 8 届年会",short:"'70 Camaro RS",title:"'70 Camaro RS",show:'N08',role:'5',made:2000,colour:'闪深蓝白顶白盖',paint:'#17177f',finish:'flake',trim:'#17181b',wheel:'#d6d9dc',src:S+'70-camaro-rs/L8722/metalflake-dark-blue.html',
  over:{headline:'分体保险杠 · 白色机盖车顶尾箱 · 蓝色尾翼',tyres:{front:'225/35 R20',rear:'255/40 R20',rimF:20,rimR:20},atlas:{half:2.643,y:.90,side:.642,tail:4.39}}},
 ];})(),
 t:(()=>{
const W='https://164custom.com/hotwheels/';
return [
 {id:3341,key:'cv-gdf76',base:'r34',sku:'GDF76',name:'日产 Skyline GT-R R34 · 第 33 届大会',short:'Skyline GT-R R34',title:'Nissan Skyline GT-R (BNR34)',show:'L19',role:'1',made:5000,colour:'闪电黄素车灰六辐',paint:'#f2d316',finish:'gloss',trim:'#121316',wheel:'#8d9194',
  over:{dims:{length:4.660,width:1.785,height:1.360,wheelbase:2.76,trackF:1.48,trackR:1.49},tyres:{front:'255/32 R20',rear:'265/31 R20',rimF:20,rimR:20},ratios:{gears:[3.827,2.36,1.685,1.312,1,.793],final:3.72}},src:W+'nissan-skyline-gt-r-bnr34/GDF76/yellow.html'},
 {id:3342,key:'cv-hnl06',base:'r34',sku:'HNL06',name:'日产 Skyline GT-R R34 · 第 23 届年会',short:'Skyline GT-R R34',title:'Nissan Skyline GT-R (BNR34)',show:'N23',role:'P',made:0,colour:'电镀粉白盖白裙',paint:'#e0218f',finish:'plated',trim:'#121316',wheel:'#eceae6',
  over:{dims:{length:4.660,width:1.785,height:1.360,wheelbase:2.76,trackF:1.48,trackR:1.49},tyres:{front:'255/28 R21',rear:'265/27 R21',rimF:21,rimR:21},ratios:{gears:[3.827,2.36,1.685,1.312,1,.793],final:3.72}},src:W+'nissan-skyline-gt-r-bnr34/HNL06/spectraflame-pink.html'},
 {id:3343,key:'cv-fcm59',base:'z240',sku:'FCM59',name:'达特桑 240Z · 第 31 届大会晚宴',short:'Datsun 240Z',title:'Datsun 240Z',show:'L17',role:'D',made:1600,colour:'素白原厂晚宴车',paint:'#eceef0',finish:'gloss',trim:'#121316',wheel:'#4a4d52',
  over:{open:undefined,dims:{length:4.12,width:1.66,height:1.23,wheelbase:2.305,trackF:1.40,trackR:1.40},tyres:{front:'195/48 R16',rear:'215/57 R17',rimF:16,rimR:17},ratios:{gears:[3.549,2.197,1.42,1],final:3.7}},from:'Lamley Group',src:'https://lamleyblog.com/2017/10/06/the-hot-wheels-datsun-240z-hits-its-peak-at-the-2017-convention/'},
 {id:3344,key:'cv-dmj16',base:'z240',sku:'DMJ16',name:'达特桑 240Z · 第 30 届大会 RLC',short:'Datsun 240Z',title:'Datsun 240Z',show:'L16',role:'P',made:0,colour:'电镀粉单侧白条',paint:'#e0218f',finish:'plated',trim:'#121316',wheel:'#d8dadc',
  over:{open:undefined,dims:{length:4.12,width:1.66,height:1.23,wheelbase:2.305,trackF:1.40,trackR:1.40},tyres:{front:'195/52 R15',rear:'215/60 R16',rimF:15,rimR:16},ratios:{gears:[3.549,2.197,1.42,1],final:3.7}},src:W+'datsun-240z/DMJ16/spectraflame-pink.html'},
 {id:3345,key:'cv-gxj10',base:'z240',sku:'GXJ10',name:"达特桑 240Z 改装版 '72 · 第 35 届大会",short:"Custom '72 240Z",title:"Custom '72 Datsun 240Z",show:'L21',role:'2',made:6200,colour:'黑身橙双斜条',paint:'#0a0b0d',finish:'gloss',trim:'#121316',wheel:'#d8dadc',
  over:{year:1972,dims:{length:4.12,width:1.76,height:1.23,wheelbase:2.305,trackF:1.46,trackR:1.45},tyres:{front:'225/48 R16',rear:'255/45 R17',rimF:16,rimR:17},ratios:{gears:[3.549,2.197,1.42,1],final:3.7}},src:'https://164custom.com/hot-wheels/hot-wheels-collectors-convention/2021.html'},
 {id:3346,key:'cv-dmj14',base:'s2000',sku:'DMJ14',name:'本田 S2000 · 第 30 届大会晚宴',short:'Honda S2000',title:'Honda S2000',show:'L16',role:'D',made:1500,colour:'黄身黑顶晚宴车',paint:'#f3d216',finish:'gloss',trim:'#121316',wheel:'#4a3626',
  over:{ps:250,kw:184,nm:218,vmax:240,ratios:{gears:[3.133,2.045,1.481,1.161,.971,.811],final:4.95},tyres:{front:'225/50 R17',rear:'245/47 R17',rimF:17,rimR:17}},src:W+'honda-s2000/DMJ14/yellow.html'},
 {id:3347,key:'cv-hgk63',base:'s2000',sku:'HGK63',name:'本田 S2000 · 第 22 届年会',short:'Honda S2000',title:'Honda S2000',show:'N22',role:'1',made:6200,colour:'电镀红黑尾翼',paint:'#a30f24',finish:'plated',trim:'#121316',wheel:'#101114',
  over:{ps:250,kw:184,nm:218,vmax:240,ratios:{gears:[3.133,2.045,1.481,1.161,.971,.811],final:4.95}},src:W+'honda-s2000/HGK63/red.html'},
 // (3348 goes to the estate: the saloon's donor spells its number on a plate and has no letter for it)
 {id:3348,key:'cv-fpn22',base:'wagon510',sku:'FPN22',name:'达特桑 510 旅行车 · 第 32 届大会',short:'Datsun 510 Wagon',title:'Datsun 510 Wagon',show:'L18',role:'1',made:6000,colour:'双蓝橙白火焰旗',paint:'#1656b0',finish:'flake',trim:'#121316',wheel:'#dcdee0',
  over:{dims:{length:4.108,width:1.66,height:1.356,wheelbase:2.42,trackF:1.4,trackR:1.4},tyres:{front:'205/50 R17',rear:'225/46 R17',rimF:17,rimR:17}},src:W+'datsun-510-wagon/FPN22/blue.html'},
 {id:3349,key:'cv-glh75',base:'d510',sku:'GLH75',name:'达特桑 Bluebird 510 · 第 20 届年会',short:'Bluebird 510',title:"'71 Datsun 510",show:'N20',role:'3',made:5000,colour:'黑身橙斜条年会车',paint:'#0a0b0d',finish:'gloss',trim:'#121316',wheel:'#dadcde',
  over:{year:1971,dims:{length:4.22,width:1.67,height:1.42,wheelbase:2.59,trackF:1.40,trackR:1.40},tyres:{front:'205/50 R17',rear:'205/50 R17',rimF:17,rimR:17},open:{name:['开机盖','关机盖'],view:1,angle:1.02,shot:{a:.60,R:6.0,h:2.75,y:.80,z:-.85}}},src:W+'datsun-bluebird-510/GLH75/black.html'},
 {id:3350,key:'cv-fpn12',base:'d510',sku:'FPN12',name:'达特桑 510 · 第 18 届年会 RLC',short:'Datsun 510',title:"'71 Datsun 510",show:'N18',role:'P',made:5000,colour:'电镀粉白顶白轮眉',paint:'#df1f8c',finish:'plated',trim:'#121316',wheel:'#d6d8da',
  over:{year:1971,dims:{length:4.22,width:1.67,height:1.42,wheelbase:2.59,trackF:1.40,trackR:1.40},tyres:{front:'205/56 R16',rear:'205/56 R16',rimF:16,rimR:16},open:undefined},src:W+'71-datsun-510/FPN12/spectraflame-pink.html'},
 {id:3351,key:'cv-hgk68',base:'ht',sku:'HGK68',name:'日产 Skyline H/T 2000GT-R · 第 36 届大会',short:'Skyline H/T',title:'1972 Nissan Skyline HT 2000GT-R',show:'L22',role:'2',made:6200,colour:'闪片橙黑盖黑轮眉',paint:'#f04a14',finish:'flake',trim:'#121316',wheel:'#141518',
  over:{tyres:{front:'205/60 R16',rear:'215/58 R16',rimF:16,rimR:16}},src:W+'1972-nissan-skyline-ht-2000gt-r/HGK68/metalflake-orange.html'},
 {id:3352,key:'cv-hwf27',base:'supra',sku:'HWF27',name:'丰田 Supra A80 · 第 24 届年会',short:'Supra A80',title:'Toyota Supra',show:'N24',role:'2',made:6200,colour:'玫粉碳盖三色尾条',paint:'#d01a66',finish:'metal',trim:'#121316',wheel:'#d9dbdd',
  over:{year:1994},src:W+'toyota-supra/HWF27/pink.html'},
 {id:3353,key:'cv-jkc03',base:'id-fxb13',sku:'JKC03',name:'日产 GT-R R35 · 第 40 届大会',short:'GT-R R35',title:'2017 Nissan GT-R (R35)',show:'L26',role:'2',made:6200,colour:'深蓝金属黑轮',paint:'#1c46b6',finish:'metal',trim:'#121316',wheel:'#101114',
  over:{dims:{length:4.710,width:1.895,height:1.370,wheelbase:2.80,trackF:1.60,trackR:1.60},tyres:{front:'275/38 R20',rear:'285/37 R20',rimF:20,rimR:20}},src:W+'2017-nissan-gt-r-r35/JKC03/blue.html'},
 ];})(),
 u:(()=>{
const at=(casting,sku,colour)=>'https://164custom.com/hotwheels/'+casting+'/'+sku+'/'+colour+'.html',N=n=>' · 第 '+n+' 届年会',L=n=>' · 第 '+n+' 届大会';
const TXD={dims:{length:5.630,width:2.040,height:2.150,wheelbase:2.972,trackF:1.720,trackR:1.720},tyres:{front:'330/66 R17',rear:'330/66 R17',rimF:17,rimR:17},atlas:{half:2.75,y:.61,side:.60,tail:4.72}};
const P70={vmax:163,dims:{length:5.040,width:2.030,height:2.360,wheelbase:2.950,trackF:1.700,trackR:1.700},tyres:{front:'355/76 R22',rear:'355/76 R22',rimF:22,rimR:22},atlas:{half:2.60,y:.60,side:.60,tail:4.62}};
const LIFT={dims:{length:4.910,width:2.300,height:2.270,wheelbase:2.985,trackF:1.970,trackR:1.970},tyres:{front:'330/80 R20',rear:'330/80 R20',rimF:20,rimR:20},atlas:{half:2.75,y:.57,side:.66,tail:4.52}};
const LOW={year:1983,layout:'前置后驱',drive:'RWD',headline:'低趴街道短斗皮卡 · 约 210 hp（估算）',engine:'5.7 L V8 350',ps:213,kw:157,nm:410,kg:1760,zero100:9.4,vmax:176,rpm:{torque:[2400,2400],power:[4200,4200]},
 dims:{length:4.850,width:1.990,height:1.590,wheelbase:2.985,trackF:1.680,trackR:1.680},tyres:{front:'255/30 R24',rear:'255/30 R24',rimF:24,rimR:24},est:{lat:.82,brake:.84,down:0,redline:4900,front:.56},atlas:{half:2.75,y:.82,side:.68,tail:4.52}};
return [
 {id:3361,key:'cv-dmj13',base:'texas',sku:'DMJ13',name:"福特 Texas Drive 'Em"+L(30),short:"Texas Drive 'Em",title:"Texas Drive 'Em",show:'L16',role:'3',made:2600,colour:'电镀黑象牙白腰带',paint:'#17181b',finish:'plated',trim:'#2a2023',wheel:'#d9dcdf',over:{...TXD,headline:'放平尾门的升高皮卡 · 斗里立着镀铬越野摩托'},src:at('texas-drive-em','DMJ13','spectraflame-black')},
 {id:3362,key:'cv-fcm52',base:'texas',sku:'FCM52',name:"福特 Texas Drive 'Em"+N(17),short:"Texas Drive 'Em",title:"Texas Drive 'Em",show:'N17',role:'3',made:2800,colour:'亮橙奶白炉火焰',paint:'#ee6d08',finish:'gloss',trim:'#8e3a1c',wheel:'#d9dcdf',over:{...TXD,headline:'放平尾门的升高皮卡 · 斗里立着蓝白越野摩托'},src:at('texas-drive-em','FCM52','orange')},
 {id:3363,key:'cv-y0603',base:'power70',sku:'Y0603',name:'道奇 Power Wagon 70'+L(27),short:'70 Power Wagon',title:"'70 Dodge Power Wagon",show:'L13',role:'P',made:0,colour:'电镀粉白顶银格条',paint:'#b81c4c',finish:'plated',trim:'#e6e3dc',wheel:'#dfe2e4',over:P70,src:at('70-dodge-power-wagon','Y0603','spectraflame-pink')},
 {id:3364,key:'cv-glh73',base:'power70',sku:'GLH73',name:'道奇 Power Wagon 70'+N(20),short:'70 Power Wagon',title:"'70 Dodge Power Wagon",show:'N20',role:'2',made:6000,colour:'亮湖蓝白线高底盘',paint:'#0c7cc0',finish:'gloss',trim:'#1c1e22',wheel:'#d9dcdf',over:P70,src:at('70-dodge-power-wagon','GLH73','light-blue')},
 {id:3365,key:'cv-gxj04',base:'silverado',sku:'GXJ04',name:'雪佛兰 Silverado 4x4'+N(21),short:'83 Silverado 4x4',title:"'83 Chevy Silverado 4x4",show:'N21',role:'2',made:5500,colour:'亮白星条旗高底盘',paint:'#eceeec',finish:'gloss',trim:'#1b1b1d',wheel:'#dadddf',over:LIFT,src:at('83-chevy-silverado-4x4','GXJ04','white')},
 {id:3366,key:'cv-dmj07',base:'silverado',sku:'DMJ07',name:'雪佛兰 Silverado 4x4'+N(16),short:'83 Silverado 4x4',title:"'83 Chevy Silverado 4x4",show:'N16',role:'2',made:2000,colour:'金属蓝银双拼',paint:'#1b4690',finish:'metal',trim:'#5a2a2c',wheel:'#dadddf',over:LIFT,src:at('83-chevy-silverado-4x4','DMJ07','metalflake-light-blue')},
 {id:3367,key:'cv-hgk67',base:'silverado',sku:'HGK67',name:'雪佛兰 Silverado 街道版'+L(36),short:'83 Silverado',title:'1983 Chevy Silverado',show:'L22',role:'1',made:6200,colour:'金属冰蓝白腰',paint:'#6a9cab',finish:'flake',trim:'#8b8f92',wheel:'#e2e4e6',over:LOW,src:at('1983-chevy-silverado','HGK67','metalflake-blue')},
 {id:3368,key:'cv-fpn19',base:'silverado',sku:'FPN19',name:'雪佛兰 Silverado 街道版'+N(18),short:'83 Silverado',title:"'83 Chevy Silverado",show:'N18',role:'2',made:5000,colour:'亮红米黄双拼',paint:'#b4060c',finish:'gloss',trim:'#e6e2d8',wheel:'#e2e4e6',over:LOW,src:at('83-chevy-silverado','FPN19','red-and-tan')},
 {id:3370,key:'cv-b9890',base:'fleetside',sku:'B9890',name:'雪佛兰 Custom Fleetside'+L(17),short:'Custom Fleetside',title:'Custom Fleetside',show:'L03',role:'4',made:10000,colour:'电镀紫粉淡焰黑斗盖',paint:'#9c1c4e',finish:'plated',trim:'#1c1a1c',wheel:'#d6d9dc',
  over:{dims:{length:4.790,width:1.900,height:1.540,wheelbase:2.921,trackF:1.610,trackR:1.610},tyres:{front:'215/75 R15',rear:'215/75 R15',rimF:15,rimR:15},ratios:{gears:[2.52,1.88,1.46,1],final:3.50}},src:at('custom-fleetside','B9890','spectraflame-pink')},
 {id:3371,key:'cv-jcp31',base:'w200',sku:'JCP31',name:'道奇 Power Wagon 64 四门'+N(25),short:'64 Power Wagon',title:"'64 Dodge Power Wagon",show:'N25',role:'F',made:4000,colour:'电镀烟黑红字',paint:'#47484c',finish:'plated',trim:'#1b1a1a',wheel:'#b9bcc0',
  over:{dims:{length:5.775,width:2.060,height:2.110,wheelbase:3.708,trackF:1.740,trackR:1.740},tyres:{front:'330/86 R18',rear:'330/86 R18',rimF:18,rimR:18},atlas:{half:3.05,y:.62,side:.68,tail:5.36}},src:at('64-dodge-power-wagon-finale-car','JCP31','spectraflame-smoke')},
 {id:3372,key:'cv-hnl09',base:'ss454',sku:'HNL09',name:'雪佛兰 454 SS 皮卡'+L(37),short:'1990 454 SS',title:'1990 Chevy 454 SS',show:'L23',role:'1',made:6200,colour:'抛光裸锌黑红线',paint:'#eef0ee',finish:'zamac',trim:'#121316',wheel:'#1a1b1d',
  over:{zero100:8.5,est:{lat:.79,brake:.82,down:0,redline:4460,front:.59},tyres:{front:'255/35 R21',rear:'255/35 R21',rimF:21,rimR:21},atlas:{half:2.70,y:1,side:.66,tail:4.68}},src:at('1990-chevy-454-ss','HNL09','zamac')},
 {id:3373,key:'cv-hnl11',base:'f100',sku:'HNL11',name:'福特 F-100'+L(37),short:'1962 Ford F100',title:'1962 Ford F100',show:'L23',role:'P',made:0,colour:'电镀玫粉白顶暗焰',paint:'#c4184f',finish:'plated',trim:'#1b1a1c',wheel:'#d6d9dc',over:{atlas:{half:2.671,y:.85,side:.56}},src:at('1962-ford-f100','HNL11','spectraflame-pink')},
 {id:3374,key:'cv-hgk62',base:'blazer70',sku:'HGK62',name:'雪佛兰 Blazer 70 两驱'+N(22),short:'70 Chevy Blazer',title:"'70 2WD Chevy Blazer",show:'N22',role:'2',made:6200,colour:'金属深蓝黑顶火焰',paint:'#2036a4',finish:'flake',trim:'#1c1e26',wheel:'#d8dadc',
  over:{dims:{length:4.580,width:2.000,height:1.750,wheelbase:2.642,trackF:1.680,trackR:1.680},tyres:{front:'255/42 R24',rear:'255/42 R24',rimF:24,rimR:24},atlas:{half:2.44,y:.62,side:.60,tail:4.24}},src:at('70-2wd-chevy-blazer','HGK62','metal-flake-blue')},
 ];})(),
};
