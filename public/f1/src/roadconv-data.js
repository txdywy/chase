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
  over:{engine:'5.4 L 机械增压 V8（327）',headline:'327 缸体 · 罗茨增压 · 约 600 hp（估算）',ps:608,kw:447,nm:800,kg:1430,zero100:3.6,vmax:217,ratios:{gears:[2.20,1.64,1.28,1],final:4.92},tyres:{front:'185/60 R18',rear:'335/60 R17',rimF:18,rimR:17},dims:{length:4.97,width:1.88,height:1.617,wheelbase:2.921,trackF:1.52,trackR:1.40}},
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
 {id:3024,key:'cv-29251',base:'camaro67',sku:'29251',name:'雪佛兰 Camaro 1967 · 第 14 届大会',short:"'67 Camaro",title:"'67 Camaro",show:'L00',role:'F',made:0,colour:'奶白黑顶三色腰线',paint:'#f0eee2',finish:'gloss',trim:'#121316',wheel:'#dfe2e5',
  over:{atlas:{half:2.627,y:.93},ratios:{gears:[2.20,1.64,1.27,1],final:4.03},dims:{length:4.730,width:1.842,height:1.571,wheelbase:2.80,trackF:1.500,trackR:1.450},tyres:{front:'235/44 R20',rear:'305/42 R24',rimF:20,rimR:24}},src:'https://164custom.com/hotwheels/67-camaro/29251/white.html'},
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
};
