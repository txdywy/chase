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
const cam=(id,sku,page,front,rear,rimF,rimR,final,o)=>({id,key:'cv-'+sku.toLowerCase(),base:'ss69',shell:'coupe69',sku,title:"'69 Camaro",src:S+page,...o,over:{dims:{length:4.724,width:1.880,height:1.372,wheelbase:2.820,trackF:1.600,trackR:1.580},tyres:{front,rear,rimF,rimR},ratios:{gears:[2.20,1.64,1.27,1],final},atlas:{half:2.645,y:.90,side:.640,tail:4.44},...o.over}});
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
  over:{dims:{length:4.710,width:1.895,height:1.370,wheelbase:2.78,trackF:1.60,trackR:1.60},tyres:{front:'275/38 R20',rear:'285/37 R20',rimF:20,rimR:20}},src:W+'2017-nissan-gt-r-r35/JKC03/blue.html'},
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
 v:(()=>{
const at=(casting,sku,colour)=>'https://164custom.com/hotwheels/'+casting+'/'+sku+'/'+colour+'.html',N=n=>' · 第 '+n+' 届年会',L=n=>' · 第 '+n+' 届大会';
const FOX={base:'fox93',short:'93 Cobra R',title:'1993 Ford Mustang Cobra R'},cobra=o=>({tyres:{front:'245/42 R17',rear:'245/42 R17',rimF:17,rimR:17},...o});
return [
 {id:3381,key:'cv-hnl10',...FOX,sku:'HNL10',name:'福特 93 Cobra R'+L(37),show:'L23',role:'2',made:6200,colour:'金属橙黑腰线黑尾翼',paint:'#f4682a',finish:'pearl',trim:'#121316',wheel:'#d9dcdf',over:cobra(),src:'https://164custom.com/hot-wheels-collectors-convention/HNL10.html'},
 {id:3382,key:'cv-hwf29',...FOX,sku:'HWF29',name:'福特 93 Cobra R'+N(24),show:'N24',role:'P',made:0,colour:'电镀粉银色裙线',paint:'#e01a96',finish:'plated',trim:'#121316',wheel:'#c6c9cc',over:cobra(),src:at('1993-ford-mustang-cobra-r','HWF29','spectraflame-pink')},
 {id:3383,key:'cv-hgk61',...FOX,sku:'HGK61',name:'福特 93 Cobra R'+N(22),show:'N22',role:'D',made:4000,colour:'闪片青蓝白圈黑轮',paint:'#0795b4',finish:'flake',trim:'#121316',wheel:'#15161a',over:cobra(),from:'164 Custom（年会车单）',src:'https://164custom.com/hot-wheels/hot-wheels-collectors-nationals/2022.html'},
 {id:3384,key:'cv-jkc02',base:'nft-hrx26',mesh:'itr',sku:'JKC02',name:'保时捷 911 GT3 RS'+L(40),short:'911 GT3 RS',title:'2022 Porsche 911 GT3 RS',show:'L26',role:'1',made:6200,colour:'红宝石星碳纤盖白轮',paint:'#a50f62',finish:'metal',trim:'#121316',wheel:'#e6e7e6',
  over:{year:2022,engine:'4.0 L 高转自吸水平对置六缸',gearbox:'7 速双离合',gears:7,shift:.09,ps:525,kw:386,nm:465,kg:1450,zero100:3.2,vmax:296,rpm:{torque:[6300,6300],power:[8500,8500]},dims:{length:4.480,width:1.920,height:1.322,wheelbase:2.457,trackF:1.610,trackR:1.590},tyres:{front:'275/34 R20',rear:'325/29 R20',rimF:20,rimR:20},est:{lat:1.22,brake:1.24,down:320,downAt:250,redline:9000,front:.39}},src:at('2022-porsche-911-gt3-rs','JKC02','ruby-star')},
 {id:3385,key:'cv-jcp36',base:'mustang',sku:'JCP36',name:'福特 Shelby GT500'+L(39),short:'GT500 Code Red',title:'2022 Ford Shelby GT500 Code Red',show:'L25',role:'2',made:6200,colour:'大红双白条黑五辐',paint:'#d8101a',finish:'gloss',trim:'#f4f3f0',wheel:'#141518',src:at('2022-ford-shelby-gt500-code-red','JCP36','red')},
 {id:3386,key:'cv-jcp34',base:'itr',sku:'JCP34',name:'本田思域 Type R EK9'+L(39),short:'Civic EK9',title:'Honda Civic EK9',show:'L25',role:'1',made:6200,colour:'冠军白红腰碳纤盖',paint:'#f1f2f3',finish:'gloss',trim:'#121316',wheel:'#a88a3c',
  over:{year:1999,engine:'1.6 L 高转自吸直列四缸',headline:'高转自吸直四 · 185 PS / 8200 rpm',ps:185,kw:136,nm:160,kg:1050,zero100:6.7,vmax:225,rpm:{torque:[7500,7500],power:[8200,8200]},dims:{length:4.180,width:1.715,height:1.355,wheelbase:2.620,trackF:1.490,trackR:1.490},tyres:{front:'205/46 R18',rear:'205/46 R18',rimF:18,rimR:18},est:{lat:1.02,brake:1.05,down:15,redline:8700,front:.63},open:undefined},src:at('honda-civic-ek9','JCP34','white')},
 {id:3387,key:'cv-hnl08',base:'e46',sku:'HNL08',name:'宝马 M5 E39'+L(37),short:'M5 E39',title:'2001 BMW M5',show:'L23',role:'3',made:4000,colour:'电镀深蓝银十辐',paint:'#151182',finish:'plated',trim:'#121316',wheel:'#c4c7ca',
  over:{year:2001,engine:'4.9 L 高转自吸 V8',headline:'八喉 V8 · 394 hp / 6600 rpm',ps:400,kw:294,nm:500,kg:1795,zero100:5.3,vmax:250,rpm:{torque:[3800,3800],power:[6600,6600]},dims:{length:4.640,width:1.800,height:1.430,wheelbase:2.830,trackF:1.560,trackR:1.560},tyres:{front:'245/38 R19',rear:'255/37 R19',rimF:19,rimR:19},est:{lat:.98,brake:1.04,down:0,redline:7000,front:.52},open:undefined},src:at('2001-bmw-m5','HNL08','blue')},
 {id:3388,key:'cv-hnl02',base:'id-hbg13',mesh:'itr',sku:'HNL02',name:'日产 Silvia S15'+N(23),short:'Silvia S15',title:'Nissan Silvia (S15)',show:'N23',role:'D',made:5000,colour:'虎斑迷彩黑轮橙芯',paint:'#141417',finish:'metal',trim:'#121316',wheel:'#17181b',
  over:{year:1999,engine:'2.0 L 涡轮直列四缸',layout:'前置后驱',gearbox:'6 速手动',shift:.24,headline:'涡轮直四 · 250 PS / 6400 rpm',ps:250,kw:184,nm:275,kg:1240,zero100:5.8,vmax:235,rpm:{torque:[4800,4800],power:[6400,6400]},dims:{length:4.350,width:1.770,height:1.285,wheelbase:2.525,trackF:1.520,trackR:1.520},tyres:{front:'235/42 R18',rear:'245/40 R18',rimF:18,rimR:18},est:{lat:1.04,brake:1.05,down:20,downAt:250,redline:7100,front:.55}},src:at('nissan-silvia-s15','HNL02','camouflage')},
 {id:3389,key:'cv-hwf35',base:'p959',sku:'HWF35',name:'保时捷 959'+L(38),short:'959',title:'Porsche 959',show:'L24',role:'2',made:6200,colour:'亮黄黑字银灰十辐',paint:'#f2c50a',finish:'gloss',trim:'#121316',wheel:'#9ea1a4',src:at('porsche-959','HWF35','yellow')},
 {id:3390,key:'cv-jcp30',base:'nft-hmy51',mesh:'itr',sku:'JCP30',name:'雪佛兰 Corvette C8.R'+N(25),short:'Corvette C8.R',title:'Corvette C8.R',show:'N25',role:'1',made:6200,colour:'金属橙黑双条镀铬轮',paint:'#f47212',finish:'metal',trim:'#121316',wheel:'#dfe1e3',
  over:{dims:{length:4.630,width:2.050,height:1.205,wheelbase:2.720,trackF:1.700,trackR:1.700},tyres:{front:'295/34 R19',rear:'325/31 R19',rimF:19,rimR:19}},src:at('corvette-c8r','JCP30','orange')},
 {id:3391,key:'cv-jcp29',base:'id-hbg13',mesh:'itr',sku:'JCP29',name:'日产 240SX S14'+N(25),short:'240SX S14',title:'1997 Nissan 240SX (S14)',show:'N25',role:'2',made:6200,colour:'亮黑青铜五辐',paint:'#0c0d0f',finish:'gloss',trim:'#121316',wheel:'#8a6d33',
  over:{year:1997,engine:'2.4 L 自吸直列四缸',layout:'前置后驱',gearbox:'5 速手动',gears:5,shift:.26,headline:'自吸直四 · 155 hp / 5600 rpm',ps:157,kw:116,nm:217,kg:1270,zero100:8.2,vmax:205,ratios:{gears:[3.321,1.902,1.308,1,.80],final:4.35},rpm:{torque:[4400,4400],power:[5600,5600]},dims:{length:4.420,width:1.765,height:1.290,wheelbase:2.525,trackF:1.510,trackR:1.510},tyres:{front:'225/44 R18',rear:'235/42 R18',rimF:18,rimR:18},est:{lat:1.00,brake:1.02,down:10,downAt:250,redline:6500,front:.55}},src:at('1997-nissan-240sx-s14','JCP29','black')},
 {id:3392,key:'cv-jcp33',base:'id-fxb13',sku:'JCP33',name:'日产 GT-R 09 款'+N(25),short:'GT-R 2009',title:'2009 Nissan GT-R',show:'N25',role:'D',made:4200,colour:'灰青几何拉花黄窗',paint:'#6f979d',finish:'metal',trim:'#121316',wheel:'#85745c',
  over:{year:2009,ps:485,kw:357,nm:588,kg:1740,zero100:3.6,vmax:310,rpm:{torque:[3200,3200],power:[6400,6400]},dims:{length:4.655,width:1.895,height:1.370,wheelbase:2.780,trackF:1.590,trackR:1.600},tyres:{front:'265/40 R20',rear:'285/37 R20',rimF:20,rimR:20}},src:at('2009-nissan-gt-r','JCP33','green')},
 {id:3393,key:'cv-hwf26',base:'id-fxb16',mesh:'itr',sku:'HWF26',name:'雪佛兰 COPO Camaro'+N(24),short:'COPO Camaro',title:'2018 COPO Camaro SS',show:'N24',role:'3',made:4000,colour:'闪片蓝白火焰镀铬轮',paint:'#1340c4',finish:'flake',trim:'#121316',wheel:'#d9dcdf',
  over:{headline:'直线加速工厂赛车 · 约 580 hp（估算）',engine:'5.0 L 302 机械增压 V8',gearbox:'3 速自动',gears:3,shift:.12,ps:588,kw:432,nm:760,kg:1470,zero100:3.6,vmax:265,rpm:{torque:[4600,4600],power:[7000,7000]},dims:{length:4.900,width:1.900,height:1.375,wheelbase:2.811,trackF:1.610,trackR:1.590},tyres:{front:'225/48 R17',rear:'275/52 R18',rimF:17,rimR:18},est:{lat:.92,brake:1.0,down:0,downAt:250,redline:7600,front:.53}},src:at('2018-copo-camaro-ss','HWF26','metalflake-blue')},
 ];})(),
 w:(()=>{
const U='https://164custom.com/hotwheels/';
const chev70=(id,sku,o)=>({id,key:'cv-'+sku.toLowerCase(),base:'ssexpress',mesh:'chevelle69',sku,short:"'70 Chevelle SS",title:"'70 Chevelle SS",...o,over:{dims:{length:4.86,width:1.96,height:1.542,wheelbase:2.845,trackF:1.56,trackR:1.56},atlas:{half:2.70,y:.88,side:.656,tail:4.56},...o.over}});
const C3=(id,sku,o)=>({id,key:'cv-'+sku.toLowerCase(),sku,...o,over:{open:undefined,dims:{length:4.58,width:1.80,height:1.205,wheelbase:2.489,trackF:1.50,trackR:1.50},atlas:{half:2.60,y:1,side:.610,tail:4.32},...o.over}});
return [
 C3(3401,'JKC04',{base:'vette',mesh:'vette65',name:'雪佛兰 72 Corvette 敞篷 · 第 40 届大会晚宴',short:"'72 Corvette Conv.",title:"'72 Corvette Stingray Convertible",show:'L26',role:'D',made:4000,colour:'亮黑敞篷红条 88 号',paint:'#0c0d11',finish:'gloss',trim:'#17181b',wheel:'#d4d7da',src:U+'72-corvette-stingray-convertible/JKC04/black.html',
  over:{year:1972,open:undefined,dims:{length:4.58,width:1.80,height:1.165,wheelbase:2.489,trackF:1.50,trackR:1.50},tyres:{front:'235/57 R18',rear:'255/54 R18',rimF:18,rimR:18}}}),
 C3(3402,'HWF31',{base:'nft-hpm54',name:'雪佛兰 69 COPO Corvette · 第 38 届大会',short:"'69 COPO Corvette",title:"'69 COPO Corvette",show:'L24',role:'3',made:4000,colour:'亮黑银白焰 38 号',paint:'#0d0e11',finish:'gloss',trim:'#17181b',wheel:'#dfe1e3',src:U+'69-copo-corvette/HWF31/black.html',
  over:{tyres:{front:'235/52 R18',rear:'285/50 R18',rimF:18,rimR:18}}}),
 {id:3403,key:'cv-p9105',base:'vette62',sku:'P9105',name:'雪佛兰 62 Corvette · 第 23 届大会慈善车',short:"'62 Corvette",title:"'62 Corvette",show:'L09',role:'C',made:3000,colour:'金属片红白侧槽',paint:'#c4141c',finish:'flake',trim:'#17181b',wheel:'#dfe1e3',src:U+'62-corvette/P9105/metalflake-red.html',
  over:{dims:{length:4.31,width:1.80,height:1.312,wheelbase:2.591,trackF:1.47,trackR:1.47},tyres:{front:'225/45 R18',rear:'255/40 R20',rimF:18,rimR:20},atlas:{half:2.50,y:1,side:.610,tail:4.02}}},
 C3(3404,'GDF73',{base:'vette',shell:'sting68',name:'雪佛兰 Custom Corvette · 第 19 届年会派对',short:'Custom Corvette',title:'Custom Corvette',show:'N19',role:'P',made:0,colour:'电镀粉红双白条',paint:'#dc3c92',finish:'plated',trim:'#17181b',wheel:'#dfe1e3',src:U+'custom-corvette/GDF73/spectraflame-pink.html',
  over:{tyres:{front:'235/68 R15',rear:'275/64 R15',rimF:15,rimR:15}}}),
 {id:3405,key:'cv-dhc09',base:'greenwood',shell:'wide76',sku:'DHC09',name:'Greenwood Corvette 1976 · 第 15 届年会',short:"'76 Greenwood",title:"'76 Greenwood Corvette",show:'N15',role:'4',made:1200,colour:'电镀蓝橙银 15 号战队',paint:'#0f2f9c',finish:'plated',trim:'#17181b',wheel:'#dfe1e3',src:U+'76-greenwood-corvette/DHC09/blue.html',
  over:{open:undefined,dims:{length:4.64,width:1.97,height:1.170,wheelbase:2.489,trackF:1.61,trackR:1.60},tyres:{front:'255/40 R19',rear:'305/40 R20',rimF:19,rimR:20},atlas:{half:2.60,y:1,side:.655,tail:4.40}}},
 {id:3406,key:'cv-k3817',base:'vette63',sku:'K3817',name:'雪佛兰 63 Corvette 分窗 · 第 6 届年会',short:"'63 Split Window",title:"'63 Split Window Corvette",show:'N06',role:'2',made:3000,colour:'黑黄橙线 6 号',paint:'#121216',finish:'gloss',trim:'#17181b',wheel:'#dfe1e3',from:'South Texas Diecast',src:'https://www.southtexasdiecast.com/hwguide/splitwindow63.html',
  over:{dims:{length:4.17,width:1.80,height:1.300,wheelbase:2.500,trackF:1.48,trackR:1.48},tyres:{front:'215/66 R15',rear:'235/66 R15',rimF:15,rimR:15},atlas:{half:2.45,y:1,side:.610,tail:3.86}}},
 chev70(3407,'R8432',{name:'雪佛兰 70 Chevelle SS · 第 10 届年会晚宴',show:'N10',role:'D',made:1200,colour:'金属片蓝红黄火焰',paint:'#3b606c',finish:'flake',trim:'#17181b',wheel:'#dfe1e3',src:U+'70-chevelle-ss/R8432/metalflake-blue.html',over:{tyres:{front:'235/38 R21',rear:'285/40 R21',rimF:21,rimR:21}}}),
 chev70(3408,'L7867',{name:'雪佛兰 70 Chevelle SS · 第 7 届年会收官',show:'N07',role:'5',made:2000,colour:'亮黄红黑腰线火尾',paint:'#f2c60a',finish:'gloss',trim:'#17181b',wheel:'#dfe1e3',src:U+'70-chevelle-ss/L7867/yellow.html',over:{tyres:{front:'235/68 R15',rear:'295/56 R17',rimF:15,rimR:17}}}),
 chev70(3409,'25445',{name:'雪佛兰 1970 Chevelle SS · 第 13 届大会慈善车',short:'1970 Chevelle',title:'1970 Chevelle SS',show:'L99',role:'C',made:0,colour:'正红奶黄腰线慈善',paint:'#d3131c',finish:'gloss',trim:'#17181b',wheel:'#dfe1e3',src:U+'1970-chevelle-ss/25445/red.html',over:{tyres:{front:'225/60 R17',rear:'245/62 R17',rimF:17,rimR:17}}}),
 {id:3410,key:'cv-25441',base:'chevelle69',sku:'25441',name:'雪佛兰 69 Chevelle · 第 13 届大会',short:"'69 Chevelle",title:'1969 Chevelle',show:'L99',role:'1',made:5000,colour:'亮蓝白顶街道赛车',paint:'#0f62cf',finish:'gloss',trim:'#17181b',wheel:'#dfe1e3',src:U+'69-chevelle/25441/blue.html',
  over:{dims:{length:4.99,width:1.94,height:1.485,wheelbase:2.845,trackF:1.55,trackR:1.55},tyres:{front:'235/58 R18',rear:'245/58 R18',rimF:18,rimR:18},atlas:{half:2.72,y:.90,side:.660,tail:4.72}}},
 {id:3411,key:'cv-p2192',base:'chevelle69',sku:'P2192',name:'雪佛兰 69 Chevelle SS 396 · 第 9 届年会',short:"'69 Chevelle SS 396",title:"'69 Chevelle SS 396",show:'N09',role:'4',made:2000,colour:'金属片浅绿白焰腰',paint:'#3c9c1e',finish:'flake',trim:'#17181b',wheel:'#dfe1e3',src:U+'69-chevelle-ss-396/P2192/metalflake-light-green.html',
  over:{open:undefined,dims:{length:5.00,width:1.95,height:1.300,wheelbase:2.845,trackF:1.52,trackR:1.50},tyres:{front:'245/35 R20',rear:'285/30 R22',rimF:20,rimR:22},atlas:{half:2.72,y:.98,side:.660,tail:4.72}}},
 {id:3412,key:'cv-fcm57',base:'chevelle69',sku:'FCM57',name:'雪佛兰 66 Chevelle · 第 31 届大会',short:"'66 Chevelle",title:"'66 Chevelle",show:'L17',role:'4',made:1400,colour:'蓝顶银身白贝壳纹',paint:'#8d9195',finish:'flake',coat:[1,.45,.16,-.001],trim:'#17181b',wheel:'#8d8a84',src:U+'66-chevelle/FCM57/blue-and-silver.html',
  over:{year:1966,open:undefined,dims:{length:5.07,width:1.93,height:1.256,wheelbase:2.921,trackF:1.52,trackR:1.50},tyres:{front:'225/40 R18',rear:'255/40 R18',rimF:18,rimR:18},atlas:{half:2.78,y:1,side:.660,tail:4.84}}},
 {id:3413,key:'cv-hnl04',base:'irocz',sku:'HNL04',name:'雪佛兰 Camaro IROC-Z 1985 · 第 23 届年会',short:"'85 Camaro IROC-Z",title:'1985 Chevrolet Camaro IROC-Z',show:'N23',role:'2',made:6200,colour:'亮黄黑裙边 T 顶',paint:'#f0b410',finish:'gloss',trim:'#17181b',wheel:'#e2e1da',src:U+'1985-chevrolet-camaro-iroc-z/HNL04/yellow.html',
  over:{dims:{length:4.80,width:1.86,height:1.338,wheelbase:2.565,trackF:1.55,trackR:1.56},tyres:{front:'235/56 R18',rear:'245/53 R20',rimF:18,rimR:20},atlas:{half:2.62,y:1,side:.630,tail:4.55}}},
 ];})(),
 x:(()=>{
const N=n=>' · 第 '+n+' 届全美年会',L=n=>' · 第 '+n+' 届大会',at=(casting,sku,c)=>'https://164custom.com/hotwheels/'+casting+'/'+sku+'/'+c+'.html';
const tyres=(f,r,a,b=a)=>({front:f+' R'+a,rear:r+' R'+b,rimF:a,rimR:b});
return [
 {id:3421,key:'cv-hgk64',base:'charger',sku:'HGK64',name:'道奇 Charger R/T 1969'+N(22),short:'69 Charger R/T',title:'1969 Dodge Charger R/T',show:'N22',role:'3',made:4000,colour:'亮橙黑顶尾箍线',paint:'#ec5a1c',finish:'gloss',trim:'#121316',wheel:'#c9c8c2',over:{headline:'黑顶黑机盖 · 尾部双线箍 · 十窗银轮',tyres:tyres('225/28','255/25',20,22)},src:at('1969-dodge-charger-r-t','HGK64','orange')},
 {id:3422,key:'cv-hwla2026',base:'charger',sku:'HWLA2026',name:'道奇 Charger 1968'+L(40),short:'68 Charger',title:"'68 Dodge Charger (code 3)",show:'L26',role:'C',made:650,colour:'金属橙黑金四十',paint:'#e4461a',finish:'metal',trim:'#121316',wheel:'#8a6236',over:{year:1968,headline:'机盖双黑板 · 车顶黑带三杠 · 古铜深盘轮',tyres:tyres('225/28','255/25',20,22)},src:at('68-dodge-charger-code-3','HWLA2026','orange')},
 {id:3423,key:'cv-29252',base:'charger',mesh:'longnose',sku:'29252',name:'道奇 Charger Daytona 1969'+L(14),short:'Charger Daytona',title:'Dodge Charger Daytona',show:'L00',role:'D',made:0,colour:'金属银黑尾十五号',paint:'#b4b8b6',finish:'metal',trim:'#a8301f',wheel:'#d9dcdf',
  over:{headline:'尖鼻 · 双立柱高尾翼 · 流线后窗 · 380 hp',vmax:240,dims:{length:5.373,width:1.948,height:1.560,wheelbase:2.946,trackF:1.545,trackR:1.545},tyres:tyres('225/34','225/34',20),atlas:{half:2.95,y:.92}},src:at('dodge-charger-daytona','29252','silver')},
 {id:3424,key:'cv-53958',base:'charger67',sku:'53958',name:'道奇 Charger 1967'+L(15),short:'67 Charger',title:"'67 Dodge Charger",show:'L01',role:'C',made:0,colour:'亮红白顶黄箭',paint:'#d21a16',finish:'gloss',trim:'#d8d5cc',wheel:'#d9dcdf',over:{headline:'白色溜背车顶 · 机盖黄色双箭 · 慈善纪念',tyres:tyres('225/50','235/50',18)},src:at('67-dodge-charger','53958','red')},
 {id:3425,key:'cv-dhh95',base:'chargerfc',sku:'DHH95',name:'道奇 Charger 翻壳赛车'+N(15),short:'Charger Funny Car',title:'Dodge Charger Funny Car',show:'N15',role:'P',made:0,colour:'电镀粉白顶双带',paint:'#d02270',finish:'plated',trim:'#22252a',wheel:'#d9dcdf',over:{},src:at('dodge-charger-funny-car','DHH95','spectraflame-pink')},
 {id:3426,key:'cv-blr35',base:'barracuda',sku:'BLR35',name:'普利茅斯 Custom Barracuda'+N(14),short:'Custom Barracuda',title:'Custom Barracuda',show:'N14',role:'4',made:1200,colour:'金属酒红格子旗',paint:'#6e0f18',finish:'metal',trim:'#8c9094',wheel:'#d9dcdf',
  over:{headline:'抬高车身 · 黑机盖 · 蓝带格子旗',dims:{length:4.930,width:1.830,height:1.440,wheelbase:2.743,trackF:1.480,trackR:1.480},tyres:tyres('185/53','235/54',15,19),est:{lat:.76,brake:.78,down:0,redline:5800,front:.55}},src:at('custom-barracuda','BLR35','burgundy')},
 {id:3427,key:'cv-hnl07',base:'cuda',sku:'HNL07',name:'普利茅斯 Barracuda 改装 1968'+L(37),short:'68 Cust. Barracuda',title:'1968 Custom Plymouth Barracuda',show:'L23',role:'D',made:4000,colour:'粗闪银灰黑轮',paint:'#7f847a',finish:'flake',trim:'#121316',wheel:'#111214',over:{headline:'宽体 · 黑色深盘亮边轮 · 275 hp',tyres:tyres('235/42','275/35',20,23)},src:at('1968-custom-plymouth-barracuda','HNL07','silver')},
 {id:3428,key:'cv-k3831',base:'kingkuda',sku:'K3831',name:'King Kuda 无盖热棒'+L(20),short:'King Kuda',title:'King Kuda',show:'L06',role:'D',made:2000,colour:'深紫火尾二号',paint:'#1d0f5c',finish:'metal',trim:'#22232a',wheel:'#d9dcdf',over:{tyres:tyres('235/70','275/62',15,18)},src:at('king-kuda','K3831','purple')},
 {id:3429,key:'cv-l2115',base:'challenger70',sku:'L2115',name:'道奇 Hemi Challenger 1970'+N(7),short:'70 Challenger',title:"'70 Hemi Challenger",show:'N07',role:'H',made:3000,colour:'电镀草绿黄焰',paint:'#66a00a',finish:'plated',trim:'#1c1613',wheel:'#d9dcdf',over:{headline:'黑顶黑机盖 · 黄色火焰 · 红线胎',tyres:tyres('225/46','235/49',17,18)},src:at('70-hemi-challenger','L2115','spectraflame-anti-freeze')},
 {id:3430,key:'cv-25443',base:'runner70',sku:'25443',name:'普利茅斯 GTX 1970'+L(13),short:'Road Runner GTX',title:'Plymouth RoadRunner GTX',show:'L99',role:'3',made:5000,colour:'亮白橙黑波纹带',paint:'#eceeed',finish:'gloss',trim:'#17181b',wheel:'#d9dcdf',over:{headline:'橙色波纹腰板 · 黑顶橙条 · 五窗银轮',tyres:tyres('235/45','235/45',19)},src:at('plymouth-roadrunner-gtx','25443','white')},
 {id:3431,key:'cv-l8735',base:'otto',sku:'L8735',name:'Custom Otto 溜背跑车'+L(22),short:'Custom Otto',title:'Custom Otto',show:'L08',role:'D',made:2000,colour:'电镀金黑银中线',paint:'#b08208',finish:'plated',trim:'#a5a49e',wheel:'#d9dcdf',over:{headline:'收窄船尾 · 金身黑银中线 · 四根侧排',tyres:tyres('225/38','255/40',21,23)},src:at('custom-otto','L8735','spectraflame-gold')},
 {id:3432,key:'cv-l8700',base:'funnymoney',sku:'L8700',name:'Funny Money 翻壳运钞车'+L(22),short:'Funny Money',title:'Funny Money',show:'L08',role:'P',made:0,colour:'电镀粉素身',paint:'#a4146a',finish:'plated',trim:'#26282c',wheel:'#d9dcdf',over:{},src:at('funny-money','L8700','spectraflame-pink')},
 ];})(),
 y:(()=>{
const U='https://164custom.com/hotwheels/';
const VW={engine:'1.8 L 风冷水平对置四缸（改装）',headline:'高尾大后轮 · 镀铬底盘和踏板',ps:120,kw:88,nm:160,kg:840,zero100:9.4,vmax:172,rpm:{torque:[3400,3400],power:[5600,5600]},gearbox:'4 速手动',est:{lat:.78,brake:.78,down:0,redline:6000,front:.42},
 dims:{length:3.87,width:1.560,height:1.574,wheelbase:2.510,trackF:1.330,trackR:1.290},tyres:{front:'205/73 R16',rear:'235/78 R17',rimF:16,rimR:17},atlas:{half:2.4,y:1,side:.40,tail:3.36}};
return [
 {id:3441,key:'cv-j7477',base:'100-b2258-orange',sku:'J7477',name:'大众 VW Bug 甲壳虫 · 第 19 届大会',short:'VW Bug',title:'VW Bug',show:'L05',role:'1',made:3500,colour:'金属红白头黄焰',paint:'#a80f18',finish:'metal',trim:'#1b1c1f',wheel:'#dfe2e6',over:VW,src:U+'vw-bug/J7477/red.html'},
 {id:3442,key:'cv-56265',base:'100-b2258-orange',sku:'56265',name:'大众 VW Bug 甲壳虫 · 第 2 届年会',short:'VW Bug',title:'VW Bug',show:'N02',role:'V',made:4000,colour:'金属紫网格火焰框',paint:'#57187c',finish:'metal',trim:'#c9c4b6',wheel:'#dfe2e6',over:{...VW,tyres:{front:'205/73 R16',rear:'245/76 R17',rimF:16,rimR:17}},src:U+'vw-bug/56265/purple.html'},
 {id:3443,key:'cv-glh76',base:'rockster',sku:'GLH76',name:'大众 T1 Rockster 越野皮卡 · 第 20 届年会',short:'T1 Rockster',title:'Volkswagen T1 Rockster',show:'N20',role:'P',made:4000,colour:'电镀粉红奶油顶',paint:'#c4147c',finish:'plated',trim:'#ece5d2',wheel:'#e2e4e6',
  over:{headline:'高位进气箱 · 镀铬底盘和踏板 · 可掀车身'},src:U+'volkswagen-t1-rockster/GLH76/spectraflame-pink.html'},
 {id:3444,key:'cv-fpn20',base:'rockster',sku:'FPN20',name:'大众 T1 Rockster 越野皮卡 · 第 18 届年会',short:'T1 Rockster',title:'Volkswagen T1 Rockster',show:'N18',role:'D',made:4000,colour:'明黄白顶黑护板',paint:'#f0c10c',finish:'gloss',trim:'#f2f1ec',wheel:'#1a1b1e',
  over:{headline:'高位进气箱 · 黑色护板和货斗罩 · 可掀车身'},src:U+'volkswagen-t1-rockster/FPN20/yellow-and-white.html'},
 {id:3445,key:'cv-l8738',base:'100-b2258-orange',sku:'L8738',name:'大众甲壳虫 Beetle · 第 22 届大会',short:'VW Beetle',title:'Volkswagen Beetle',show:'L08',role:'2',made:3000,colour:'亮黑橙焰暗红影',paint:'#0b0b0d',finish:'gloss',trim:'#7c1a20',wheel:'#dcdfe2',over:{...VW,headline:'高尾大后轮 · 五槽镀铬轮',tyres:{front:'205/58 R19',rear:'225/60 R20',rimF:19,rimR:20}},src:U+'volkswagen-beetle/L8738/black.html'},
 {id:3446,key:'cv-x0571',base:'dragbug',sku:'X0571',name:"大众 Custom '56 直线加速甲壳虫 · 第 12 届年会",short:"Custom '56 Beetle",title:"Custom '56 Volkswagen Drag Beetle",show:'N12',role:'4',made:1100,colour:'黑底红黄火焰',paint:'#0c0b0c',finish:'gloss',trim:'#141518',wheel:'#dcdfe2',
  over:{open:undefined,headline:'前盖压低 · 风挡后倾 · 进气罩 · 车顶大尾翼'},src:U+'custom-56-volkswagen-drag-beetle/X0571/black.html'},
 {id:3447,key:'cv-hwf28',base:'kawabug',sku:'HWF28',name:'大众 Kawa-Bug-A 甲壳虫 · 第 24 届年会',short:'Kawa-Bug-A',title:'Volkswagen Kawa-Bug-A',show:'N24',role:'D',made:4000,colour:'沙色黑块涂鸦门',paint:'#c9b37c',finish:'gloss',trim:'#2a2724',wheel:'#4a443c',
  over:{headline:'低趴老甲壳虫 · 深色行李架 · 尾部红色冲浪板'},src:U+'volkswagen-kawa-bug-a/HWF28/sand.html'},
 {id:3448,key:'cv-gxj03',base:'koolkombi',sku:'GXJ03',name:'大众 Kool Kombi 短身巴士 · 第 21 届年会',short:'Kool Kombi',title:'Volkswagen Kool Kombi',show:'N21',role:'1',made:5500,colour:'粉红白顶白线焰',paint:'#cf2860',finish:'gloss',trim:'#1c1d20',wheel:'#b4b9be',
  over:{atlas:{half:1.75,y:.44,side:.60},headline:'超短轴距 · 布面车顶 · 尾门敞开露出冲浪板 · 防翘头轮'},src:U+'volkswagen-kool-kombi/GXJ03/pink-and-white.html'},
 {id:3449,key:'cv-b9884',base:'beachtoo',sku:'B9884',name:'Beach Bomb Too 冲浪巴士 · 第 17 届大会',short:'Beach Bomb Too',title:'Beach Bomb Too',show:'L03',role:'2',made:5000,colour:'电镀粉红三色花',paint:'#c0187a',finish:'plated',trim:'#1f1b22',wheel:'#dfe2e6',
  over:{tyres:{front:'225/69 R17',rear:'245/65 R17',rimF:17,rimR:17},headline:'两侧立放黄色冲浪板 · 车顶天窗 · 尾门下的对置六缸'},src:U+'beach-bomb-too/B9884/spectraflame-pink.html'},
 {id:3450,key:'cv-h9268',base:'100-b2257-red-bus',sku:'H9268',name:'大众 VW Microbus 多窗巴士 · 第 5 届年会',short:'VW Microbus',title:'VW Microbus',show:'N05',role:'4',made:3500,colour:'珠光银玫红暗焰',paint:'#e00d5c',finish:'gloss',trim:'#232528',wheel:'#e0d6c6',
  over:{headline:'二十一窗车身 · 低趴压住车轮 · 深蓝玻璃',dims:{length:4.19,width:1.76,height:1.722,wheelbase:2.410,trackF:1.42,trackR:1.42},tyres:{front:'185/47 R17',rear:'185/47 R17',rimF:17,rimR:17},atlas:{half:2.4,y:.63,side:.60}},src:U+'vw-microbus/H9268/pearl-and-pink.html'},
 {id:3451,key:'cv-glh80',base:'hundred-54513',sku:'GLH80',name:'大众 T1 Panel Bus 厢式巴士 · 第 34 届大会',short:'T1 Panel Bus',title:'Volkswagen T1 Panel Bus',show:'L20',role:'3',made:4500,colour:'白顶红腰深蓝黄焰',paint:'#143f9e',finish:'metal',trim:'#7a7d84',wheel:'#dfe2e6',
  over:{dims:{length:4.21,width:1.76,height:1.800,wheelbase:2.585,trackF:1.42,trackR:1.42},tyres:{front:'185/45 R17',rear:'185/45 R17',rimF:17,rimR:17},atlas:{half:2.4,y:.63,side:.60}},src:U+'volkswagen-t1-panel-bus/GLH80/blue-and-white.html'},
 {id:3452,key:'cv-c5773',base:'supervan',sku:'C5773',name:'七十年代厢车 70s Van · 第 17 届大会',short:'70s Van',title:'70s Van',show:'L03',role:'P',made:0,colour:'黑底双层橙红焰',paint:'#0a0a0d',finish:'gloss',trim:'#141518',wheel:'#a4a8ae',
  over:{atlas:{half:2.4,y:.58,side:.70},headline:'车顶长筋和进气口 · 镀铬侧踏板 · 红线轮胎'},src:U+'70s-van/C5773/black.html'},
 {id:3453,key:'cv-l8695',base:'supervan',sku:'L8695',name:'Super Van 超级厢车 · 第 8 届年会',short:'Super Van',title:'Super Van',show:'N08',role:'H',made:10000,colour:'白顶黑身橙黄折带',paint:'#0a0a0c',finish:'gloss',trim:'#141518',wheel:'#dfe2e6',
  over:{atlas:{half:2.4,y:.58,side:.70},headline:'高身大轮 · 车顶长筋和进气口 · 镀铬侧踏板',dims:{length:4.44,width:2.09,height:1.99,wheelbase:2.79,trackF:1.68,trackR:1.68},tyres:{front:'245/45 R20',rear:'245/45 R20',rimF:20,rimR:20}},src:U+'super-van/L8695/black-and-white.html'},
 {id:3454,key:'cv-gdf72',base:'dodgevan',sku:'GDF72',name:"道奇 '66 A100 厢车 · 第 19 届年会",short:"'66 Dodge A100",title:"'66 Dodge A100",show:'N19',role:'3',made:4000,colour:'金属浅绿路牌红线',paint:'#959e38',finish:'metal',trim:'#2a2a22',wheel:'#dfe2e6',
  over:{headline:'平头厢车 · 五孔镀铬轮 · 右侧对开门',atlas:{half:2.4,y:.58,side:.60}},src:U+'66-dodge-a100/GDF72/metallic-light-green.html'},
 ];})(),
 z:(()=>{
const SITE='https://164custom.com/hotwheels/';
const nth=s=>s[0]==='L'?'第 '+(+s.slice(1)+14)+' 届大会':'第 '+(+s.slice(1))+' 届年会';
const car=(id,sku,show,role,made,colour,paint,finish,page,o)=>({id,key:'cv-'+sku.toLowerCase(),sku,show,role,made,colour,paint,finish,trim:'#17181b',wheel:'#dfe2e6',src:SITE+page,...o,name:o.name+' · '+nth(show)});
return [
 car(3461,'GXJ13','L21','D',4000,'白身黄顶蓝字拉力','#eceeed','gloss','land-rover-defender-90/GXJ13/white.html',{base:'bajabruiser',mesh:'bajabruiser',name:'路虎 Defender 90',short:'Defender 90',title:'Land Rover Defender 90',wheel:'#eec312',
  over:{open:undefined,make:'Land Rover',layout:'前置四驱',drive:'AWD',est:{lat:0.66,brake:0.72,down:0,redline:5400,front:0.5,cda:1.9},year:1994,engine:'3.9 L V8',gearbox:'5 速手动',gears:5,shift:.3,headline:'黄色棱纹车顶 · 黑色轮拱 · 外挂备胎',ps:184,kw:135,nm:314,kg:1770,zero100:11,vmax:150,rpm:{torque:[3100,3100],power:[4750,4750]},
   tyres:{front:'285/60 R21',rear:'285/60 R21',rimF:21,rimR:21},dims:{length:3.880,width:2.070,height:2.110,wheelbase:2.360,trackF:1.500,trackR:1.500},atlas:{half:2.4,y:.545,side:.55,tail:3.40}}}),
 car(3462,'GDF77','L19','2',5000,'午夜蓝白拱冲浪板','#17125c','gloss','custom-62-chevy-pickup/GDF77/dark-blue.html',{base:'bajabruiser',mesh:'f100',name:'雪佛兰 62 改装皮卡',short:"Custom '62 Chevy",title:"Custom '62 Chevy Pickup",
  over:{open:undefined,tall:false,est:{lat:0.94,brake:0.94,down:0,redline:5600,front:0.55,cda:1.2},make:'Chevrolet',year:1962,engine:'5.4 L V8（327）',gearbox:'4 速自动',gears:4,shift:.3,headline:'白色车顶与轮拱饰带 · 货厢冲浪板',ps:304,kw:224,nm:488,kg:1650,zero100:7,vmax:185,rpm:{torque:[3200,3200],power:[5000,5000]},
   tyres:{front:'245/40 R20',rear:'275/38 R20',rimF:20,rimR:20},dims:{length:4.750,width:1.880,height:1.500,wheelbase:2.918,trackF:1.470,trackR:1.430},atlas:{half:2.4,y:.750,side:.55,tail:4.34}}}),
 car(3463,'GLH77','L20','2',6700,'白身蓝红双杠34号','#eef0f0','gloss','93-nissan-d21-hard-body-custom-pick-up/GLH77/white.html',{base:'bajabruiser',mesh:'k720',name:'日产 D21 硬汉 1993',short:"'93 D21 Hardbody",title:"'93 Nissan D21 Hard Body Custom Pick Up",
  over:{open:undefined,make:'Nissan',tall:false,est:{lat:0.95,brake:0.98,down:0,redline:5900,front:0.53,cda:1.0},year:1993,engine:'2.4 L 直四（KA24E）',gearbox:'5 速手动',gears:5,shift:.25,headline:'贴地改装 · 前翼蓝红斜杠 · 车门圆环 34',ps:136,kw:100,nm:209,kg:1240,zero100:10,vmax:170,rpm:{torque:[3600,3600],power:[5200,5200]},
   tyres:{front:'205/40 R18',rear:'215/38 R18',rimF:18,rimR:18},dims:{length:4.480,width:1.690,height:1.330,wheelbase:2.651,trackF:1.380,trackR:1.360},atlas:{half:2.4,y:.850,side:.71,tail:4.34}}}),
 car(3464,'HWNAT26','N26','C',650,'银色红白蓝折线慈善车','#a9b0b6','metal','1987-toyota-tacoma-trd/HWNAT26/silver.html',{base:'bajabruiser',mesh:'raptor',name:'丰田 87 四驱皮卡',short:'1987 4x4 Pickup',title:'1987 Toyota Tacoma TRD',
  over:{open:undefined,make:'Toyota',engine:'2.4 L 直四（22R）',gearbox:'5 速手动',gears:5,shift:.35,ps:98,kw:72,nm:174,kg:1500,zero100:17,vmax:129,rpm:{torque:[2800,2800],power:[4800,4800]},layout:'前置四驱',drive:'AWD',est:{lat:0.64,brake:0.7,down:0,redline:5400,front:0.54,cda:1.9},year:1987,headline:'方形轮拱 · 五灯防滚架 · 高底盘大胎',tyres:{front:'335/74 R21',rear:'335/74 R21',rimF:21,rimR:21},dims:{length:4.20,width:1.96,height:2.32,wheelbase:2.596,trackF:1.53,trackR:1.53},atlas:{half:2.4,y:.668,side:.55,tail:3.80}}}),
 car(3465,'JKB98','N26','2',6200,'金属宝蓝黑顶双红条','#2218a8','flake','24-toyota-tacoma-trd-pro/JKB98/blue.html',{base:'bajabruiser',mesh:'raptor',name:'丰田 Tacoma 2024 越野版',short:"'24 Tacoma",title:"'24 Toyota Tacoma TRD Pro",wheel:'#0d0e10',
  over:{open:undefined,layout:'前置四驱',drive:'AWD',est:{lat:0.7,brake:0.76,down:0,redline:6700,front:0.56,cda:1.6},make:'Toyota',year:2024,engine:'2.4 L 涡轮混动四缸',gearbox:'8 速自动',gears:8,shift:.16,headline:'黑色轮拱 · 珠锁轮圈 · 红红黄三道条',ps:331,kw:243,nm:630,kg:2430,zero100:7.2,vmax:175,rpm:{torque:[1700,1700],power:[6000,6000]},
   tyres:{front:'305/65 R23',rear:'305/65 R23',rimF:23,rimR:23},dims:{length:5.410,width:2.030,height:2.020,wheelbase:3.350,trackF:1.690,trackR:1.690},atlas:{half:2.968,y:.700,side:.62,tail:5.02}}}),
 car(3466,'HWNAT24','N24','C',650,'电镀橙红彩框慈善车','#c4320c','plated','ford-bronco/HWNAT24/spectraflame-red.html',{base:'bajabruiser',mesh:'bronco',name:'福特 Bronco 85 全尺寸',short:"'85 Ford Bronco",title:'Ford Bronco',wheel:'#e2b010',
  over:{open:undefined,make:'Ford',layout:'前置四驱',drive:'AWD',est:{lat:0.66,brake:0.72,down:0,redline:4400,front:0.54,cda:1.9},year:1985,engine:'5.0 L V8',gearbox:'4 速自动',gears:4,shift:.35,headline:'黄色八孔轮圈 · 亮面前杠护栏 · 外挂备胎',ps:193,kw:142,nm:393,kg:2090,zero100:12,vmax:160,rpm:{torque:[2000,2000],power:[3800,3800]},
   tyres:{front:'305/55 R22',rear:'305/55 R22',rimF:22,rimR:22},dims:{length:4.860,width:2.200,height:1.970,wheelbase:2.660,trackF:1.680,trackR:1.680},atlas:{half:2.492,y:.760,side:.62,tail:4.26}}}),
 car(3467,'DHC07','N15','3',2000,'金属片蓝黑红火焰','#1b82c8','flake','1967-ford-bronco/DHC07/metalflake-blue.html',{base:'bajabruiser',mesh:'power70',name:'福特 Bronco 1967',short:"'67 Ford Bronco",title:'1967 Ford Bronco',
  over:{open:undefined,make:'Ford',layout:'前置四驱',drive:'AWD',est:{lat:0.62,brake:0.68,down:0,redline:5000,front:0.53,cda:2.0},year:1967,engine:'4.7 L V8（289）',gearbox:'3 速手动',gears:3,shift:.4,headline:'黑色硬顶 · 黑红火焰 · 白字巨胎',ps:203,kw:149,nm:382,kg:1510,zero100:11.5,vmax:150,rpm:{torque:[2400,2400],power:[4400,4400]},
   tyres:{front:'340/74 R24',rear:'340/74 R24',rimF:24,rimR:24},dims:{length:3.800,width:1.900,height:2.200,wheelbase:2.337,trackF:1.560,trackR:1.560},atlas:{half:2.4,y:.520,side:.55,tail:3.50}}}),
 car(3468,'JKC05','L26','F',4000,'白身青绿包围九零彩带','#e9ebe8','gloss','1992-gmc-typhoon/JKC05/white.html',{base:'typhoon',name:'GMC Typhoon',short:'1992 GMC Typhoon',title:'1992 GMC Typhoon',
  over:{headline:'青绿包围 · 九零年代彩带 · 镀铬五辐',atlas:{half:2.424,y:1,side:.58,tail:4.10}}}),
 car(3469,'K3820','N06','5',2000,'金属蓝银色扇贝黑顶','#1b7ab4','flake','56-flashsider/K3820/blue.html',{base:'flashsider',name:"雪佛兰 '56 Flashsider",short:"'56 Flashsider",title:"'56 Flashsider",
  over:{headline:'银色扇贝 · 黑顶黑机盖 · 细白边轮胎',tyres:{front:'225/45 R19',rear:'265/45 R21',rimF:19,rimR:21},atlas:{half:2.476,y:.904,side:.60,tail:4.05}}}),
 car(3470,'G5554','N04','C',0,'金属蓝顶白身慈善车','#1a62c0','flake','47-chevy-fleetside/G5554/blue-and-white.html',{base:'fleetline',name:"雪佛兰 '47 Fleetline",short:"'47 Chevy Fleetline",title:"'47 Chevy Fleetline",
  over:{year:1947,dims:{length:4.710,width:1.860,height:1.370,wheelbase:2.946,trackF:1.440,trackR:1.440},headline:'金属蓝尖形机盖 · 白色圆翼子板 · 遮阳眉',atlas:{half:2.666,y:1,side:.62,tail:4.20}}}),
 car(3471,'DJX39','L15','P',0,'电镀粉白色防滚笼','#cb3486','plated','baja-bruiser/DJX39/spectraflame-pink.html',{base:'bajabruiser',name:'Baja Bruiser',short:'Baja Bruiser',title:'Baja Bruiser',
  over:{headline:'白色敞顶防滚笼 · 八根喇叭 · 粗齿红线胎',tyres:{front:'315/78 R16',rear:'315/78 R16',rimF:16,rimR:16},dims:{length:4.11,width:1.94,height:1.88,wheelbase:2.34,trackF:1.62,trackR:1.62},atlas:{half:2.4,y:.824,side:.60,tail:3.72}}}),
 car(3472,'DMJ05','N16','4',1200,'金属灰火焰棋盘格','#6b6c69','flake','lone-gone/DMJ05/silver.html',{base:'longgone',name:'Long Gone 长头卡车头',short:'Long Gone',title:'Lone Gone',
  over:{est:{lat:.62,brake:.60,down:0,redline:2400,front:.45,cda:2.75},headline:'原色金属翼子板 · 卧铺火焰 · 白字轮胎',atlas:{half:3.612,y:.523,side:.49,tail:6.3}}}),
 car(3473,'BLR40','N14','P',0,'电镀粉白挡泥板','#ae2066','plated','38-ford-c-o-e-truck/BLR40/spectraflame-pink.html',{base:'coe38',name:'福特 COE 平板卡车 1938',short:"'38 COE Hauler",title:"'38 Ford C.O.E. Truck",
  over:{open:undefined,est:{lat:.56,brake:.60,down:0,redline:4900,front:.45,cda:2.7},layout:'前置后驱',engine:'7.0 L V8（改装）',headline:'高顶卧铺厢 · 镀铬烟囱 · 斜尾平板',ps:420,kw:309,nm:760,kg:3300,zero100:11,vmax:160,rpm:{torque:[2800,2800],power:[4400,4400]},
   tyres:{front:'235/64 R22',rear:'275/76 R22',rimF:22,rimR:22},dims:{length:6.500,width:2.300,height:2.800,wheelbase:4.180,trackF:1.720,trackR:1.720},atlas:{half:3.45,y:.90,side:.50,tail:5.9}}}),
 ];})(),
 i:(()=>{
const S='https://164custom.com/hotwheels/';
const car=(id,sku,show,role,made,colour,paint,finish,page,o)=>({id,key:'cv-'+sku.toLowerCase(),sku,show,role,made,colour,paint,finish,wheel:'#d9dcdf',trim:'#1b1c1f',src:S+page,...o});
const NOVA={length:4.750,width:1.880,height:1.350,wheelbase:2.819,trackF:1.500,trackR:1.490};
return [
 car(3481,'HGK66','L22','D',4000,'电镀蓝亮绿宽体','#1a1cb0','plated','custom-1970-chevy-nova/HGK66/blue.html',{base:'nova68',name:'雪佛兰 70 Nova 宽体改装 · 第 36 届晚宴',short:'70 Nova Custom',title:'Custom 1970 Chevy Nova',wheel:'#a8602c',
  over:{year:1970,headline:'宽体轮拱 · 亮绿裙边 · 高位尾翼',dims:{...NOVA,length:4.930,width:2.030,trackF:1.640,trackR:1.660},tyres:{front:'255/26 R22',rear:'305/28 R22',rimF:22,rimR:22},atlas:{half:2.68,y:1,side:.66,tail:4.46}}}),
 car(3482,'JKB97','N26','1',6200,'亮红黑顶曲棍条','#d40e14','gloss','chevy-nova/JKB97/red.html',{base:'nova68',name:'雪佛兰 70 Nova SS · 第 26 届年会',short:'70 Nova SS',title:'Chevy Nova',
  over:{year:1970,headline:'黑色车顶 · 银边曲棍球杆条 · 镀铬五辐',tyres:{front:'215/39 R20',rear:'245/36 R20',rimF:20,rimR:20},atlas:{half:2.68,y:1,side:.62,tail:4.46}}}),
 car(3483,'G5553','N04','3',2000,'金属暗红黑银条','#5e0d18','flake','68-nova/G5553/metallic-red.html',{base:'nova68',name:'雪佛兰 68 Nova · 第 4 届年会',short:'68 Nova 427',title:"'68 Nova",
  over:{headline:'黑色中条银白镶边 · 白色腰线 · 大后胎',tyres:{front:'215/70 R16',rear:'305/58 R18',rimF:16,rimR:18},atlas:{half:2.68,y:1,side:.62,tail:4.46}}}),
 car(3484,'FPN23','L18','2',6000,'电镀粉白身糖棍顶','#cc1f7c','plated','65-mercury-comet-cyclone/FPN23/spectraflame-pink-and-white.html',{base:'cyclone65',name:'水星 65 Comet Cyclone · 第 32 届大会',short:'65 Comet',title:"'65 Mercury Comet Cyclone",trim:'#d61f74',
  over:{headline:'糖果棍车顶 · 白色车身粉色机盖 · 粉色玻璃',tyres:{front:'215/65 R17',rear:'255/72 R19',rimF:17,rimR:19},ratios:{gears:[2.20,1.64,1.28,1],final:4.89},atlas:{half:2.79,y:.85,side:.62,tail:4.72}}}),
 car(3485,'DJX37','L15','D',1500,'金属湖蓝银顶赛车','#0f7f9c','flake','68-mercury-cougar/DJX37/teal.html',{base:'cougar68',name:'水星 68 Cougar 赛车 · 第 29 届晚宴',short:'68 Cougar Race',title:"'68 Mercury Cougar",wheel:'#17181b',
  over:{headline:'银色宽轮拱 · 15 号圆牌 · 黑色轮圈白字胎',dims:{length:4.860,width:2.000,height:1.336,wheelbase:2.819,trackF:1.560,trackR:1.580},tyres:{front:'255/49 R19',rear:'265/53 R19',rimF:19,rimR:19},atlas:{half:2.72,y:1,side:.64,tail:4.60}}}),
 car(3486,'B9889','L03','5',2500,'金属片红黑顶银焰','#b81410','flake','68-custom-cougar/B9889/metalflake-red.html',{base:'cougar68',name:'水星 68 Custom Cougar · 第 17 届大会',short:'68 Custom Cougar',title:"'68 Custom Cougar",
  over:{headline:'哑光黑顶 · 银色火焰黑勾边 · 红线胎',tyres:{front:'225/45 R18',rear:'235/45 R18',rimF:18,rimR:18},atlas:{half:2.72,y:1,side:.62,tail:4.60}}}),
 car(3487,'Y0597','L13','1',1100,'金属片酒红银机盖','#7a0c1e','flake','68-olds-442/Y0597/metalflake-red.html',{base:'olds442',name:'奥兹莫比尔 68 442 · 第 27 届大会',short:'68 Olds 442',title:"'68 Olds 442",
  over:{year:1968,engine:'6.6 L V8 400',headline:'银色机盖 · 银边轮拱 · 椭圆侧窗',ps:355,kw:261,nm:597,rpm:{torque:[3000,3000],power:[4800,4800]},tyres:{front:'235/46 R19',rear:'285/40 R21',rimF:19,rimR:21},atlas:{half:2.88,y:1,side:.64,tail:4.86}}}),
 car(3488,'K3822','N06','C',3000,'电镀金黑线慈善车','#c98406','plated','olds-442/K3822/gold.html',{coat:[0,.05,.06,-.001],base:'olds442',name:'奥兹莫比尔 442 · 第 6 届年会慈善',short:'Olds 442 Gold',title:'Olds 442',
  over:{dims:{length:5.161,width:1.941,height:1.442,wheelbase:2.845,trackF:1.510,trackR:1.500},headline:'电镀金 · 黑色尾翼 · 超大后胎',tyres:{front:'235/62 R16',rear:'325/58 R19',rimF:16,rimR:19},atlas:{half:2.88,y:1,side:.64,tail:4.86}}}),
 car(3489,'53957','L01','F',0,'金属绿白鼻彩条','#0a5a2c','flake','67-pontiac-gto/53957/green.html',{base:'goat67',name:'庞蒂亚克 67 GTO · 第 15 届收官',short:'67 GTO Green',title:"'67 Pontiac GTO",
  over:{headline:'白色车顶与车鼻 · 扇贝拉花 · 深盆轮圈',tyres:{front:'225/60 R16',rear:'295/53 R18',rimF:16,rimR:18},atlas:{half:2.82,y:1,side:.62,tail:4.76}}}),
 car(3490,'J7481','L05','5',2000,'亮黑双红条','#08080a','gloss','69-firebird-ta/J7481/black.html',{base:'bird69',shell:'hardtop69',name:'庞蒂亚克 69 Firebird T/A · 第 19 届大会',short:'69 Firebird T/A',title:"'69 Firebird TA",
  over:{dims:{length:4.850,width:1.877,height:1.370,wheelbase:2.748,trackF:1.524,trackR:1.524},headline:'双红条白边 · 红色内饰 · 红线大后胎',tyres:{front:'225/70 R16',rear:'305/61 R18',rimF:16,rimR:18},atlas:{half:2.72,y:1,side:.62,tail:4.54}}}),
 car(3491,'H2934','L05','P',0,'电镀粉黑机盖','#c41480','plated','chevy-camaro/H2934/spectraflame-pink.html',{base:'heavychevy',name:'雪佛兰 Camaro · 第 19 届粉红派对',short:'Camaro Party',title:'Chevy Camaro',
  over:{headline:'裸露 V8 · 黑机盖黑中条 · 05 号圆牌',atlas:{half:2.68,y:1,side:.62,tail:4.50}}}),
 car(3492,'C1548','L03','D',2000,'电镀湖蓝白线敞篷','#08a4b6','plated','custom-firebird/C1548/spectraflame-blue.html',{coat:[0,.05,.07,-.001],base:'firebird',name:'庞蒂亚克 Custom Firebird · 第 17 届晚宴',short:'Firebird 17th',title:'Custom Firebird',trim:'#e9e2c4',
  over:{headline:'敞篷 · 米白座舱 · 细白腰线红线胎',atlas:{half:2.69,y:1,side:.62,tail:4.50}}}),
 ];})(),
 j:(()=>{
const at='https://164custom.com/hotwheels/';
return [
 {id:3501,key:'cv-hwf34',base:'ford32',sku:'HWF34',name:'福特 32 五窗轿跑 · 第 38 届大会',short:"'32 Ford",title:"'32 Ford",show:'L24',role:'1',made:6200,colour:'金属深紫椭圆门标',paint:'#3d1a43',finish:'metal',trim:'#1a1a1d',wheel:'#d9dcdf',
  over:{atlas:{half:2.0,y:.80,side:.46,tail:3.25}},src:at+'32-ford/HWF34/metallic-purple.html'},
 {id:3502,key:'cv-glh78',base:'willys',sku:'GLH78',name:'威利斯 41 Gasser · 第 34 届大会',short:'41 Willys Gasser',title:"'41 Willys Gasser",show:'L20',role:'1',made:6700,colour:'电镀玫红滴血字',paint:'#7f0713',finish:'plated',trim:'#1a1a1d',wheel:'#d2d4d6',
  over:{engine:'7.0 L 机械增压 HEMI V8（426）',headline:'426 HEMI · 罗茨增压 · 约 650 hp（估算）',tyres:{front:'135/60 R15',rear:'315/55 R20',rimF:15,rimR:20},atlas:{half:2.2,y:.70,side:.40,tail:3.70}},src:at+'41-willys-gasser/GLH78/spectraflame-rose.html'},
 {id:3503,key:'cv-k3826',base:'coupe36',sku:'K3826',name:'福特 36 三窗轿跑 · 第 20 届派对车',short:'36 Ford Coupe',title:"'36 Ford Coupe",show:'L06',role:'P',made:0,colour:'电镀粉红暗影火焰',paint:'#a80670',finish:'plated',trim:'#1a1a1d',wheel:'#d9dcdf',
  over:{atlas:{half:2.16,y:.62,side:.235}},src:at+'36-ford-coupe/K3826/spectraflame-pink.html'},
 {id:3504,key:'cv-85564',base:'coupe40',sku:'85564',name:'福特 40 轿跑 · 第 16 届慈善车',short:'40 Ford Coupe',title:"'40 Ford Coupe",show:'L02',role:'C',made:4000,colour:'亮红珠白银灰扇贝',paint:'#b3121c',finish:'gloss',trim:'#1a1a1d',wheel:'#d9dcdf',
  over:{dims:{length:4.34,width:1.82,height:1.462,wheelbase:2.845,trackF:1.5,trackR:1.51},tyres:{front:'195/45 R18',rear:'205/47 R19',rimF:18,rimR:19},atlas:{half:2.35,y:.62,side:.15}},src:at+'40-ford-coupe/85564/red-and-pearl.html'},
 {id:3505,key:'cv-22247',base:'coupe40',sku:'22247',name:"Fat Fendered '40 两门轿车 · 第 12 届大会",short:"Fat Fendered '40",title:"Fat Fendered '40",show:'L98',role:'V',made:0,colour:'深蓝渐变橙红火焰',paint:'#17195e',finish:'pearl',trim:'#1a1a1d',wheel:'#c3231f',
  over:{dims:{length:4.28,width:1.82,height:1.512,wheelbase:2.845,trackF:1.5,trackR:1.51},tyres:{front:'195/50 R16',rear:'205/55 R16',rimF:16,rimR:16},atlas:{half:2.35,y:.62,side:.15}},src:at+'fat-fendered-40/22247/blue.html'},
 {id:3506,key:'cv-53961',base:'vicky32',sku:'53961',name:'福特 32 Vicky 热棒 · 第 15 届大会',short:'32 Ford Vicky',title:"Classic '32 Ford Vicky",show:'L01',role:'1',made:4000,colour:'亮黑橙闪电锯齿',paint:'#0d0d0f',finish:'gloss',trim:'#e9e6dd',wheel:'#d9dcdf',
  over:{tyres:{front:'225/50 R18',rear:'265/55 R18',rimF:18,rimR:18},atlas:{half:2.10,y:.58,side:.30}},src:at+'classic-32-ford-vicky/53961/black.html'},
 {id:3507,key:'cv-25442',base:'100-ford-23399-lime',sku:'25442',name:'福特 46 敞篷 · 第 13 届大会',short:'46 Ford Convertible',title:"'46 Ford Convertible",show:'L99',role:'2',made:5000,colour:'白紫青柠火焰',paint:'#3c1683',finish:'gloss',trim:'#17171a',wheel:'#d9dcdf',
  over:{year:1946,dims:{length:4.50,width:1.92,height:1.67,wheelbase:2.896,trackF:1.56,trackR:1.56},tyres:{front:'215/58 R16',rear:'225/58 R16',rimF:16,rimR:16},atlas:{half:2.70,y:.80,side:.50}},src:at+'46-ford-convertible/25442/white-and-purple.html'},
 {id:3508,key:'cv-k3816',base:'cord',sku:'K3816',name:'Classic Cord 812 · 第 6 届派对车',short:'Classic Cord',title:'Classic Cord',show:'N06',role:'P',made:0,colour:'电镀粉红银尖饰',paint:'#b4087a',finish:'plated',trim:'#1a1a1d',wheel:'#d9dcdf',
  over:{atlas:{half:2.60,y:.90,side:.50}},src:at+'classic-cord/K3816/spectraflame-pink.html'},
 {id:3509,key:'cv-25444',base:'buick50',sku:'25444',name:'Hollywoody 别克旅行车 · 第 13 届晚宴',short:'Hollywoody',title:'Hollywoody',show:'L99',role:'D',made:2000,colour:'整车镀铬顶标',paint:'#c9cdd2',finish:'chrome',trim:'#15161a',wheel:'#d9dcdf',
  over:{headline:'整车电镀 · 镀铬木框造型 · 车尾一块黑色冲浪板',dims:{length:5.5,width:2.02,height:1.54,wheelbase:3.086,trackF:1.56,trackR:1.48},tyres:{front:'215/58 R16',rear:'215/58 R16',rimF:16,rimR:16},atlas:{half:3.12,y:.70,side:.60}},src:at+'hollywoody/25444/chrome.html'},
 {id:3510,key:'cv-29253',base:'imp70',sku:'29253',name:'Lil Coffin 热棒 · 第 14 届大会',short:'Lil Coffin',title:'Lil Coffin',show:'L00',role:'2',made:0,colour:'金属片洋红白顶标',paint:'#8a0f5e',finish:'flake',trim:'#c9c4d6',wheel:'#d9dcdf',
  over:{atlas:{half:2.16,y:.70,side:.585}},src:at+'lil-coffin/29253/magenta.html'},
 {id:3511,key:'cv-y0596',base:'silverado',sku:'Y0596',name:'Backwoods Bomb 露营皮卡 · 第 13 届派对车',short:'Backwoods Bomb',title:'Backwoods Bomb',show:'N13',role:'P',made:0,colour:'电镀粉红暗焰白厢',paint:'#dc4a9c',finish:'plated',trim:'#e6e1d6',wheel:'#d9dcdf',
  over:{year:1975,layout:'前置后驱',drive:'RWD',headline:'短斗皮卡背罗纹露营厢 · 约 160 hp（估算）',engine:'5.7 L V8 350',ps:162,kw:119,nm:346,kg:2280,zero100:15.2,vmax:142,rpm:{torque:[2400,2400],power:[3800,3800]},est:{lat:.70,brake:.74,down:0,redline:4400,front:.48},
   dims:{length:5.41,width:1.99,height:1.83,wheelbase:2.985,trackF:1.68,trackR:1.68},tyres:{front:'225/60 R17',rear:'225/60 R17',rimF:17,rimR:17},atlas:{half:2.75,y:.82,side:.68,tail:4.52}},src:at+'backwoods-bomb/Y0596/spectraflame-pink.html'},
 ];})(),
 k:(()=>{
const U='https://164custom.com/hotwheels/',L=n=>' · 第 '+n+' 届大会 RLC 派对',N=n=>' · 第 '+n+' 届年会 RLC 派对';
const row=(id,sku,base,path,o)=>({id,key:'cv-'+sku.toLowerCase(),base,sku,finish:'plated',trim:'#17181b',wheel:'#d9dcdf',made:0,...o,src:U+path.replace('*',sku)+'.html'});
return [
 row(3521,'FCM61','bosshoss','mustang-boss-hoss/*/spectraflame-pink',{name:'福特 Mustang Boss Hoss'+L(31),short:'Boss Hoss',title:'Mustang Boss Hoss',show:'L17',role:'P',colour:'电镀粉白顶白红细线',paint:'#dc2a74',trim:'#ecebe6',
  over:{headline:'无盖增压 V8 · 白色车顶和内饰 · 红线胎'}}),
 row(3522,'Y0592','bosshoss','boss-hoss/*/blue',{mesh:'boss302',name:'福特 Boss Hoss（1970）· 第 13 届年会',short:'Boss Hoss',title:'Boss Hoss',show:'N13',role:'3',made:1000,colour:'金属蓝黑顶折线条',paint:'#1450b8',finish:'metal',
  over:{year:1970,headline:'增压 V8 穿出机盖 · 黑色百叶后窗 · 约 580 hp',dims:{length:4.78,width:1.88,height:1.410,wheelbase:2.743,trackF:1.54,trackR:1.50},tyres:{front:'245/60 R17',rear:'325/60 R19',rimF:17,rimR:19}}}),
 row(3523,'R8426','tntbird','t-bird-spoiler/*/spectraflame-pink',{name:'福特 T-Bird Spoiler'+L(24),short:'T-Bird Spoiler',title:'T-Bird Spoiler',show:'L10',role:'P',colour:'电镀洋红黑顶 10 号',paint:'#b81488',trim:'#8f9468'}),
 row(3524,'P2204','mightymav','mighty-maverick/*/spectraflame-pink',{name:'福特 Mighty Maverick'+L(23),short:'Mighty Maverick',title:'Mighty Maverick',show:'L09',role:'P',colour:'电镀桃红双白肩条',paint:'#e0249c',
  over:{headline:'宽轮眉 · 高尾翼 · 双凸包机盖'}}),
 row(3525,'L8698','ssexpress','ss-express/*/spectraflame-dark-blue',{mesh:'chevelle69',name:'雪佛兰 SS Express · 第 22 届大会',short:'SS Express',title:'SS Express',show:'L08',role:'H',made:10000,colour:'电镀深蓝红黄火焰 40',paint:'#142a9c',trim:'#c01a14',
  over:{dims:{length:4.86,width:1.96,height:1.542,wheelbase:2.845,trackF:1.56,trackR:1.56},tyres:{front:'235/60 R17',rear:'275/55 R18',rimF:17,rimR:18},atlas:{half:2.70,y:.88,side:.656,tail:4.56}}}),
 row(3526,'L2105','pinto','poison-pinto/*/spectraflame-pink',{name:'Poison Pinto'+L(21),short:'Poison Pinto',title:'Poison Pinto',show:'L07',role:'P',colour:'电镀粉同色骷髅焰',paint:'#da5c9e',
  over:{atlas:{half:2.4,y:.78,side:.50},headline:'封闭旅行车 · 穿盖双化油器 V8 · 红线胎'}}),
 row(3527,'V0518','lightfire','light-my-firebird/*/spectraflame-pink',{name:'Light My Firebird'+N(11),short:'Light My Firebird',title:'Light My Firebird',show:'N11',role:'P',colour:'电镀兰紫粉银腰条',paint:'#c62c9e',trim:'#e4e4da'}),
 row(3528,'K3815','bonerod','bone-shaker/*/spectraflame-red',{name:'Bone Shaker 骷髅热棒 · 第 6 届年会',short:'Bone Shaker',title:'Bone Shaker',show:'N06',role:'H',made:3000,colour:'电镀深红暗线焰',paint:'#7e0a10'}),
 row(3529,'X0572','vision','double-vision/*/spectraflame-pink',{name:'Double Vision 双发动机概念车'+N(12),short:'Double Vision',title:'Double Vision',show:'N12',role:'P',colour:'电镀紫红柠黄座舱',paint:'#8e1470',trim:'#b4b81e'}),
 row(3530,'X0579','haulflame','haul-of-flame/*/spectraflame-pink',{name:'Haul of Flame 火焰接驳车'+L(26),short:'Haul of Flame',title:'Haul of Flame',show:'L12',role:'P',colour:'白头紫红金边火焰',paint:'#6c0c44',trim:'#c9cbc8'}),
 row(3531,'BLR46','noodlist','noodlist/*/spectraflame-pink',{name:'Noodlist'+L(28),short:'Noodlist',title:'Noodlist',show:'L14',role:'P',colour:'电镀粉白细双条',paint:'#d0288a',trim:'#e6e4de'}),
 ];})(),
 // Both stand on real vehicles: a show truck of 1967 and a delivery van of 1929.
 l:(()=>{

return [
 {id:3541,key:'cv-gxj06',base:'deora',sku:'GXJ06',name:'道奇 Deora 概念皮卡 · 第 21 届年会晚宴',short:'Deora Concept',title:'Dodge Deora Concept',show:'N21',role:'D',made:4000,colour:'电镀品红白花海浪',paint:'#a80c78',ink:'#e02ca0',finish:'plated',trim:'#1c1e26',wheel:'#d2d6da',over:{atlas:{half:2.50,y:.90,side:.60}},src:'https://164custom.com/hotwheels/dodge-deora-concept/GXJ06/spectraflame-magenta.html'},
 {id:3542,key:'cv-p2193',base:'aok',sku:'P2193',name:'A-OK 1929 热棒厢车 · 第 9 届年会晚宴',short:'A-OK 9th',title:'A-OK',show:'N09',role:'D',made:2500,colour:'镀铬车身紫焰红边',paint:'#eef0f2',ink:'#8470d8',finish:'chrome',trim:'#7a54b0',wheel:'#d2d6da',over:{atlas:{half:2.20,y:.62,side:.42,tail:3.30}},src:'https://164custom.com/hotwheels/a-ok/P2193/chrome.html'},
 ];})(),
 // Convention cars, set aa: see roadconv-registry.js for what a row holds.
 aa:(()=>{
const U='https://164custom.com/hotwheels/',at=(car,sku,colour)=>U+car+'/'+sku+'/'+colour+'.html',L=n=>' · 第 '+n+' 届大会',N=n=>' · 第 '+n+' 届年会';
return [
 {id:3561,key:'cv-hwla2025',base:'d510',sku:'HWLA2025',name:'沃尔沃 142 GL 1973'+L(39),short:'73 Volvo 142',title:"'73 Volvo 142 GL (code 3)",show:'L25',role:'C',made:650,colour:'电镀深紫银腰 39 号',paint:'#3e1170',finish:'plated',trim:'#121316',wheel:'#d9dce0',
  over:{make:'Volvo',year:1973,engine:'2.0 L 直列四缸',layout:'前置后驱',gearbox:'4 速手动',gears:4,shift:.30,headline:'低趴双门砖头 · 39 号 · 慈善车',ps:135,kw:99,nm:176,kg:1190,zero100:10.0,vmax:178,rpm:{torque:[3500,3500],power:[6000,6000]},dims:{length:4.560,width:1.760,height:1.320,wheelbase:2.700,trackF:1.480,trackR:1.480},tyres:{front:'215/35 R19',rear:'215/35 R19',rimF:19,rimR:19},est:{lat:.94,brake:.95,down:0,redline:6500,front:.54},open:undefined},src:at('73-volvo-142-gl-code-3','HWLA2025','purple')},
 {id:3562,key:'cv-hwf33',base:'d510',sku:'HWF33',name:'Datsun Fairlady 2000'+L(38),short:'Fairlady 2000',title:'Datsun Fairlady 2000',show:'L24',role:'D',made:4000,colour:'金属蓝黑硬顶 55 号',paint:'#1a46cc',finish:'metal',trim:'#121316',wheel:'#c3c6c9',
  over:{make:'Datsun',year:1967,engine:'2.0 L 直列四缸',headline:'硬顶敞篷跑车 · 宽轮眉 · 前置油冷器',ps:150,kw:110,nm:187,kg:930,zero100:7.9,vmax:205,rpm:{torque:[4800,4800],power:[6000,6000]},dims:{length:3.950,width:1.720,height:1.325,wheelbase:2.540,trackF:1.400,trackR:1.400},tyres:{front:'225/60 R16',rear:'235/60 R16',rimF:16,rimR:16},est:{lat:1.02,brake:1.0,down:0,redline:7000,front:.51,cda:.62},open:undefined},src:at('datsun-fairlady-2000','HWF33','blue')},
 {id:3563,key:'cv-jkc00',base:'countach',sku:'JKC00',name:'兰博基尼 Diablo SV 1995'+N(26),short:'Diablo SV',title:'Lamborghini Diablo',show:'N26',role:'F',made:4000,colour:'金属银黑飘带黑轮',paint:'#b4b7bb',finish:'metal',trim:'#121316',wheel:'#17181b',
  over:{make:'Lamborghini',year:1995,engine:'5.7 L V12',headline:'车顶双进气 · 大尾翼 · 510 PS / 7100 rpm',ps:510,kw:375,nm:580,kg:1576,zero100:3.9,vmax:320,rpm:{torque:[5200,5200],power:[7100,7100]},dims:{length:4.470,width:2.040,height:1.150,wheelbase:2.650,trackF:1.540,trackR:1.640},tyres:{front:'235/35 R19',rear:'335/25 R19',rimF:19,rimR:19},est:{lat:1.10,brake:1.10,down:40,downAt:250,redline:7500,front:.41},open:undefined},src:at('lamborghini-diablo-finale-car','JKC00','silver')},
 {id:3564,key:'cv-hwnat25',base:'camaro70',sku:'HWNAT25',name:'雪佛兰 Monza 1976'+N(25),short:'76 Monza',title:'Chevy Monza (code 3)',show:'N25',role:'C',made:650,colour:'亮黄蓝星白条 25 号',paint:'#e6c800',finish:'gloss',trim:'#121316',wheel:'#17181b',
  over:{make:'Chevrolet',year:1976,shift:.22,est:{lat:1.28,brake:1.22,down:1.0,redline:7600,front:.50},engine:'5.7 L 赛车 V8',headline:'宽体耐力赛车 · 高翘双翼板 · 约 600 hp',ps:608,kw:447,nm:700,kg:1130,zero100:3.5,vmax:300,rpm:{torque:[5200,5200],power:[6900,6900]},dims:{length:4.720,width:1.920,height:1.330,wheelbase:2.480,trackF:1.560,trackR:1.560},tyres:{front:'265/50 R15',rear:'315/50 R15',rimF:15,rimR:15},open:undefined},src:at('chevy-monza-code-3','HWNAT25','yellow')},
 {id:3565,key:'cv-gdf71',base:'dmc',sku:'GDF71',name:'德罗宁 DMC-12 1981'+N(19),short:'DMC-12',title:'1981 DeLorean DMC-12',show:'N19',role:'D',made:4000,colour:'拉丝锌合金原色',paint:'#a9aeac',finish:'metal',trim:'#1b1c1f',wheel:'#d9dcdf',
  over:{headline:'拉丝裸金属 · 鸥翼门 · 密辐轮圈',tyres:{front:'195/60 R15',rear:'235/55 R15',rimF:15,rimR:15}},src:at('1981-delorean-dmc-12','GDF71','zamac')},
 {id:3566,key:'cv-jkb99',base:'impala',sku:'JKB99',name:"雪佛兰 Impala 1964"+N(26),short:'64 Impala',title:'1964 Chevy Impala',show:'N26',role:'D',made:4200,colour:'电镀青绿象牙顶纹身',paint:'#067b82',finish:'plated',trim:'#ece9a8',wheel:'#d2a030',
  over:{headline:'满身彩绘的低趴 · 象牙色车顶 · 金色钢丝轮',tyres:{front:'165/60 R15',rear:'165/60 R15',rimF:15,rimR:15},ratios:{gears:[2.20,1.64,1.28,1],final:2.97}},src:at('1964-chevy-impala','JKB99','spectraflame-teal-with-ivory-roof')},
 {id:3567,key:'cv-gdf78',base:'wrecker',sku:'GDF78',name:"Ramblin' Wrecker 拖车"+L(33),short:"Ramblin' Wrecker",title:"Ramblin' Wrecker",show:'L19',role:'D',made:4000,colour:'镀金红蓝腰线',paint:'#c89640',finish:'plated',trim:'#17181a',wheel:'#d8a838',
  over:{headline:'镀金车身 · 黑色拖臂可升起 · 五十周年晚宴车',atlas:{half:2.94,y:.7243,side:.56}},src:at('ramblin-wrecker','GDF78','chrome-gold')},
 {id:3568,key:'cv-h9274',base:'towtruck',sku:'H9274',name:'Tow Truck 拖车'+N(5),short:'Tow Truck',title:'Tow Truck',show:'N05',role:'H',made:3000,colour:'电镀红白背板黑吊臂',paint:'#7a0410',finish:'plated',trim:'#17181a',wheel:'#d9dcdf',
  over:{headline:'楔形玻璃车头 · 白色工具舱 · 黑色吊臂',dims:{length:4.300,width:1.780,height:2.120,wheelbase:2.320,trackF:1.480,trackR:1.480},est:{lat:.76,brake:.78,down:0,redline:5200,front:.50,cda:2.75},atlas:{half:2.30,y:.70,side:.36}},src:at('tow-truck','H9274','spectraflame-red')},
 {id:3569,key:'cv-k3372',base:'signtruck',sku:'K3372',name:'Billboard Truck 广告牌车'+L(20),short:'Billboard Truck',title:'Billboard Truck',show:'L06',role:'H',made:2500,colour:'电镀绿黄色广告厢',paint:'#04602e',finish:'plated',trim:'#17181a',wheel:'#d9dcdf',
  over:{headline:'黄色广告牌车厢 · 厢内灯管 · 蓝窗',est:{lat:.80,brake:.82,down:0,redline:6000,front:.48,cda:2.75},atlas:{half:2.30,y:.44,side:.36}},src:at('billboard-truck','K3372','spectraflame-green')},
 {id:3570,key:'cv-85562',base:'motorhome',sku:'85562',name:'GMC 六轮房车'+L(16),short:'GMC Motor Home',title:'GMC Motor Home',show:'L02',role:'2',made:4000,colour:'亮黑金黄火焰红底盘',paint:'#0c0d0f',finish:'gloss',trim:'#c42220',wheel:'#d9dcdf',
  over:{headline:'六轮房车 · 金黄火焰 · 红色底盘和保险杠',est:{lat:.60,brake:.62,down:0,redline:4600,front:.44,cda:2.75},tyres:{front:'245/40 R26',rear:'245/40 R26',rimF:26,rimR:26},atlas:{half:3.62,y:.62,side:.90}},src:at('gmc-motor-home','85562','black')},
 {id:3571,key:'cv-y0594',base:'rocketoil',sku:'Y0594',name:'Rocket Oil 流线油罐车'+N(13),short:'Rocket Oil',title:'Rocket Oil',show:'N13',role:'D',made:1200,colour:'黑身红翼子板火焰',finish:'gloss',trim:'#25272b',wheel:'#d9dcdf',
  paint:'#d3201f',ink:'#101116',over:{headline:'六轮流线油罐 · 红色翼子板 · 火焰车厢',est:{lat:.66,brake:.64,down:0,redline:2700,front:.42,cda:2.7}},src:at('rocket-oil','Y0594','black')},
 {id:3572,key:'cv-l7866',base:'rocketoil',sku:'L7866',name:'Rocket Oil 流线油罐车'+N(7),short:'Rocket Oil',title:'Rocket Oil',show:'N07',role:'D',made:2000,colour:'电镀铜棕黑下身',paint:'#8a3410',finish:'plated',trim:'#25272b',wheel:'#d9dcdf',
  over:{headline:'六轮流线油罐 · 铜色上身黑色下身',est:{lat:.66,brake:.64,down:0,redline:2700,front:.42,cda:2.7}},from:'164 Custom · 年会总表',src:'https://164custom.com/hot-wheels/hot-wheels-collectors-nationals/2007.html'},
 ];})(),
};
