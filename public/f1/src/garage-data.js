// 名车车库: real road cars, with the published figures they are built and tuned from.
// Except for the track special marked estimated, figures outside `est` come from
// the listed sources (manufacturer, a period magazine or a
// reference that cites one): power and torque with the revs they peak at, mass, dimensions,
// tyres, 0-100, top speed and, where published, the gear and final-drive ratios. Not published as
// single figures, so `est` holds our own estimates, labelled 估算 in the garage: cornering and
// braking grip for the car's era and tyres, the rev limit, the weight on the front axle (from the
// engine's place), and for the turbo engines how much torque is there off boost, from what revs
// the turbo starts to blow and how quickly it builds (spool, seconds). Names say which car this is;
// no badges, logos or artwork are reproduced.
// open: what opens in the studio, as on the casting: the button's two names, the angle it is seen from
// (1 front, 2 side, 3 tail), how far it turns (radians, see roadopen.js) and the camera (view.js).
export const ROAD_CARS=[
 {
  key:'f40',code:'F40',name:'法拉利 F40',short:'F40',make:'Ferrari · RLC',year:1987,rlc:'RLC / FERRARI F40',
  engine:'2.9 L 双涡轮 V8',layout:'中置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.32,
  ps:478,kw:352,nm:577,kg:1254,zero100:4.7,vmax:321,rpm:{torque:[4000,4000],power:[7000,7000]},
  // (No reliable published ratios for the five-speed box: spaced so fifth meets peak power at vmax.)
  ratios:null,
  dims:{length:4.358,width:1.97,height:1.124,wheelbase:2.45,trackF:1.594,trackR:1.606},
  tyres:{front:'245/40 ZR17',rear:'335/35 ZR17',rimF:17,rimR:17},
  est:{lat:1.0,brake:1.05,down:0,redline:7750,front:.42,lag:.5,boost:2800,spool:.5},
  paint:'#c00a12',trim:'#15161a',wheel:'#d9dbe0',
  open:{name:['前后盖打开','前后盖合上'],view:2,angle:-.98,shot:{a:-Math.PI/2-.30,R:9.6,h:2.8,y:1.02,z:.05}},
  sources:[
   ['Wikipedia: Ferrari F40（发动机、功率 7000 rpm、扭矩 4000 rpm、整备质量、0–100 实测 4.7 s、极速）','https://en.wikipedia.org/wiki/Ferrari_F40'],
   ['auto motor und sport：Ferrari F40 技术数据（长 4358 mm、宽、高、轴距、扭矩）','https://www.auto-motor-und-sport.de/oldtimer/ferrari-f40-im-fahrbericht-den-teufel-im-leib/technische-daten/'],
   ['Ultimate Specs: Ferrari F40（长 4358 mm、前后轮距、轮胎）','https://www.ultimatespecs.com/car-specs/Ferrari/17162/Ferrari-F40-.html'],
   ['Mattel · RLC Ferrari F40','https://creations.mattel.com/products/hot-wheels-rlc-exclusive-ferrari-f40-jjy72'],
  ],
 },
 {
  key:'quattro',code:'QUA',name:'奥迪 quattro',short:'quattro',make:'Audi',year:1980,
  engine:'2.1 L 涡轮直列五缸',layout:'前置四驱',gearbox:'5 速手动',drive:'AWD',gears:5,shift:.38,
  ps:200,kw:147,nm:285,kg:1300,zero100:7.1,vmax:222,rpm:{torque:[3500,3500],power:[5500,5500]},
  ratios:{gears:[3.6,2.13,1.36,.97,.78],final:3.89},
  // The sources give no track widths for the quattro; 1.42 / 1.46 m are read off the body width.
  dims:{length:4.404,width:1.722,height:1.346,wheelbase:2.524,trackF:1.42,trackR:1.46},
  tyres:{front:'205/60 R15',rear:'205/60 R15',rimF:15,rimR:15},
  est:{lat:.82,brake:.95,down:0,redline:6500,front:.58,lag:.45,boost:3000,spool:.6},
  paint:'#e9e6dc',trim:'#17181b',wheel:'#c9ccd2',
  sources:[
   ['Wikipedia: Audi Quattro（1980 款，发动机、功率、0–100、极速、尺寸）','https://en.wikipedia.org/wiki/Audi_Quattro'],
   ['Ultimate Specs: Audi Quattro（功率 5500 rpm、扭矩 3500 rpm、整备质量 1300 kg、轮胎）','https://www.ultimatespecs.com/car-specs/Audi/221/Audi-Quattro-.html'],
   ['supercars.net: 1980 Audi Quattro（五挡齿比、主减速比 3.89）','https://www.supercars.net/blog/1980-audi-quattro'],
  ],
 },
 {
  key:'22b',code:'22B',name:'斯巴鲁 Impreza 22B STi',short:'22B',make:'Subaru · RLC',year:1998,rlc:'RLC / 1998 SUBARU IMPREZA WRX STi',
  engine:'2.2 L 涡轮水平对置四缸',layout:'前置四驱',gearbox:'5 速手动',drive:'AWD',gears:5,shift:.3,
  ps:280,kw:206,nm:363,kg:1270,zero100:5.3,vmax:241,rpm:{torque:[3200,3200],power:[6000,6000]},
  // (Final drive 4.444 from the STi 22B data sheet; another reference gives 3.416, which would leave
  // fifth far short of its revs at the 241 km/h top speed.)
  ratios:{gears:[3.083,2.062,1.545,1.151,.825],final:4.444},
  dims:{length:4.365,width:1.77,height:1.39,wheelbase:2.52,trackF:1.48,trackR:1.5},
  tyres:{front:'235/40 R17',rear:'235/40 R17',rimF:17,rimR:17},
  est:{lat:1.0,brake:1.05,down:0,redline:7900,front:.6,lag:.6,boost:2600,spool:.32},
  paint:'#1f4fa8',trim:'#121316',wheel:'#c9a54a',
  open:{name:['开机盖','关机盖'],view:2,angle:1.02,shot:{a:-Math.PI/2+.42,R:5.9,h:2.95,y:.78,z:-1.10}},
  sources:[
   ['supercars.net: 1998 Subaru Impreza WRX STi 22B（功率 6000 rpm、尺寸、轮距、五挡齿比、轮胎）','https://www.supercars.net/blog/1998-subaru-impreza-wrx-sti-22b'],
   ['Impreza 22B 技术资料页（扭矩 3200 rpm、主减速比 4.444、整备质量）','https://www.oocities.org/scooby22b2000/techspec.html'],
   ['evo：Subaru Impreza 22B STi（0–100 5.3 s、极速 150 mph、整备质量）','https://www.evo.co.uk/subaru/impreza/207472/subaru-impreza-22b-sti-1998-a-rally-inspired-icon'],
   ['Mattel · RLC 1998 Subaru Impreza WRX STi','https://creations.mattel.com/products/rlc-exclusive-98-subaru-impreza-wrx-sti-jjy62'],
  ],
 },
 {
  key:'amg',code:'AMG',name:'梅赛德斯-AMG GT Black Series',short:'AMG GT BS',make:'Mercedes-AMG',year:2021,
  engine:'4.0 L 双涡轮 V8',layout:'前中置后驱',gearbox:'7 速双离合',drive:'RWD',gears:7,shift:.08,
  ps:730,kw:537,nm:800,kg:1640,zero100:3.2,vmax:325,rpm:{torque:[2000,6000],power:[6700,6900]},
  ratios:{gears:[3.08,2.19,1.63,1.29,1.03,.84,.69],final:3.88},
  dims:{length:4.604,width:2.023,height:1.28,wheelbase:2.634,trackF:1.694,trackR:1.694},
  tyres:{front:'285/35 ZR19',rear:'335/30 ZR20',rimF:19,rimR:20},
  // Mercedes-AMG quotes "well over 400 kg" of downforce at 250 km/h with the wing in its race setting.
  est:{lat:1.25,brake:1.3,down:400,downAt:250,redline:7200,front:.47,lag:.8,boost:1800,spool:.15},
  paint:'#d9661f',trim:'#121316',wheel:'#2b2d31',
  sources:[
   ['Mercedes-Benz USA 新闻资料：2021 AMG GT Black Series 规格（功率与转速、扭矩与转速、七挡齿比、主减速比、整备质量、尺寸、轮胎、极速）','https://media.mbusa.com/releases/release-35650297d856e41f18a057160c0993ce-2021-mercedes-amg-gt-black-series-specifications'],
   ['Mercedes-Benz Canada 新闻资料：The new Mercedes-AMG GT Black Series（0–100 3.2 s、极速 325 km/h、下压力）','https://media.mercedes-benz.ca/releases/release-97ed16fa779e41ce1c8368df0d0728c7-the-new-mercedes-amg-gt-black-series'],
  ],
 },
 {
  // The RLC casting dictates the styling. The simulator uses Shelby's E85 output,
  // the donor GT500's ratios and a simulated final drive, mass and speed targets.
  key:'mustang',code:'GT5',name:'福特野马 Shelby GT500 Code Red',short:'GT500',make:'Ford · RLC',year:2022,
  rlc:'RLC / 2022 FORD MUSTANG',title:'Shelby GT500 Code Red',
  engine:'5.2 L 双涡轮 V8',layout:'前置后驱',gearbox:'7 速双离合',drive:'RWD',gears:7,shift:.08,
  estimated:true,ps:1318,kw:969,nm:1356,kg:1851,zero100:3.2,vmax:385,rpm:{torque:[4300,5700],power:[7200,7200]},
  ratios:{gears:[3.14,2.05,1.43,1.10,.86,.68,.56],final:4.10},
  dims:{length:4.813,width:2.055,height:1.364,wheelbase:2.720,trackF:1.621,trackR:1.69},
  tyres:{front:'305/30 R20',rear:'345/30 R20',rimF:20,rimR:20},
  est:{lat:1.08,brake:1.16,down:125,downAt:250,redline:7500,front:.55,lag:.54,boost:2350,spool:.29},
  paint:'#114abc',trim:'#5fd7ff',wheel:'#16161b',
  open:{name:['开机盖','关机盖'],view:1,angle:1.07},
  sources:[
   ['Shelby American · Code Red（E85 动力和轮胎）','https://shelby.com/Vehicles/Shelby-GT500-Code-Red/'],
   ['Ford · 2022 Mustang（基础车型尺寸、齿比）','https://media.ford.com/content/dam/fordmedia/North%20America/US/product/2022/mustang/2022-Mustang-Tech-Specs.pdf'],
   ['Mattel · RLC GT500 Code Red 靛蓝','https://creations.mattel.com/products/hot-wheels-rlc-2022-ford-mustang-shelby-gt500-code-red-jjy59'],
   ['Mattel · RLC GT500 Code Red 钛灰','https://creations.mattel.com/products/hot-wheels-rlc-22-ford-mustang-hwf05'],
  ],
 },
 {
  // The full-size donor is the last five-speed 930; the wide arches, wheels and wing are a Japanese
  // workshop's bolt-on kit, as on the casting. Its engine is left standard.
  key:'rwb',code:'930',name:'RWB 保时捷 930',short:'RWB 930',make:'Porsche · RWB',year:1989,rlc:'RLC / RWB PORSCHE 930',
  engine:'3.3 L 涡轮水平对置六缸',layout:'后置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.3,
  ps:300,kw:221,nm:430,kg:1335,zero100:5.2,vmax:260,rpm:{torque:[4000,4000],power:[5500,5500]},
  ratios:{gears:[3.154,1.789,1.269,.967,.756],final:3.444},
  dims:{length:4.291,width:1.97,height:1.25,wheelbase:2.272,trackF:1.585,trackR:1.622},
  tyres:{front:'255/35 R18',rear:'315/30 R18',rimF:18,rimR:18},
  est:{lat:1.12,brake:1.12,down:60,downAt:250,redline:6800,front:.38,lag:.42,boost:3000,spool:.6},
  paint:'#ff7c0c',trim:'#121316',wheel:'#1b1c1f',
  open:{name:['开后盖','关后盖'],view:3,angle:-1.02,shot:{a:Math.PI-.62,R:5.4,h:2.15,y:.80,z:1.42,f:[.42,.76],w:3.3}},
  sources:[
   ['auto-data.net · 911 Turbo 3.3（930）','https://www.auto-data.net/en/porsche-911-3.3-turbo-300hp-6654'],
   ['Turbosition · 930 技术数据（1989 五速箱）','https://turbosition.com/en/porsche-930/technical-specifications'],
   ['Mattel · RLC RWB Porsche 930 青金版','https://creations.mattel.com/products/hot-wheels-rlc-exclusive-rwb-porsche-930-jjy69'],
   ['Mattel · RLC RWB Porsche 930 橙色版','https://creations.mattel.com/products/rlc-porsche-930-jlj20'],
  ],
 },
 {
  key:'r34',code:'R34',name:'日产 Skyline GT-R R34',short:'GT-R R34',make:'Nissan · RLC',year:1999,rlc:'RLC / NISSAN SKYLINE GT-R',
  engine:'2.6 L 双涡轮直列六缸',layout:'前置四驱',gearbox:'6 速手动',drive:'AWD',gears:6,shift:.28,
  ps:280,kw:206,nm:392,kg:1560,zero100:5.4,vmax:250,rpm:{torque:[4400,4400],power:[6800,6800]},
  ratios:{gears:[3.827,2.360,1.685,1.312,1,.793],final:3.545},
  dims:{length:4.6,width:1.785,height:1.36,wheelbase:2.665,trackF:1.48,trackR:1.49},
  tyres:{front:'245/40 R18',rear:'245/40 R18',rimF:18,rimR:18},
  est:{lat:1.04,brake:1.08,down:40,downAt:250,redline:8000,front:.55,lag:.55,boost:3200,spool:.45},
  paint:'#d20c4a',trim:'#121316',wheel:'#85613f',
  open:{name:['开机盖','关机盖'],view:1,angle:1.02,shot:{a:.60,R:6.3,h:2.75,y:.72,z:-1.05}},
  sources:[
   ['J-Garage · BNR34 技术数据','https://j-garage.com/nissan/skyline34spec2.html'],
   ['Supercar Nostalgia · R34 GT-R','https://supercarnostalgia.com/blog/nissan-r34-skyline-gt-r'],
   ['supercars.net · 1999 Skyline GT-R','https://www.supercars.net/blog/1999-nissan-skyline-gtr'],
   ['Mattel · RLC Skyline GT-R (BNR34) 酒红版','https://creations.mattel.com/products/hot-wheels-selections-car-2-hwf25'],
   ['Mattel · RLC Skyline GT-R (R34) 变色版','https://creations.mattel.com/products/hot-wheels-rlc-nissan-skyline-gt-r-r34-hwf14'],
  ],
 },
 {
  // A period drag-strip build, not a catalogue car: the shell's dimensions are Chevrolet's, the engine,
  // box and axle follow one published build, and what it does on the road is the game's estimate.
  key:'gasser',code:'G55',name:'雪佛兰 Bel Air 55 Gasser',short:'55 Gasser',make:'Chevrolet · RLC',year:1955,rlc:"RLC / '55 CHEVY BEL AIR GASSER",
  engine:'7.8 L 机械增压 V8',layout:'前置后驱',gearbox:'4 速手动',drive:'RWD',gears:4,shift:.22,
  estimated:true,headline:'罗茨增压 · 750 hp',ps:760,kw:559,nm:949,kg:1450,zero100:3.1,vmax:222,rpm:{torque:[4500,4500],power:[6000,6000]},
  ratios:{gears:[2.20,1.64,1.28,1],final:4.11},
  dims:{length:4.97,width:1.88,height:1.617,wheelbase:2.921,trackF:1.52,trackR:1.47},
  tyres:{front:'165/80 R15',rear:'275/60 R15',rimF:15,rimR:15},
  est:{lat:.92,brake:.90,redline:6800,front:.51,cda:1.04},
  paint:'#e8189a',trim:'#121316',wheel:'#c9ced4',
  open:{name:['开车门','关车门'],view:2,angle:1.18,shot:{a:-Math.PI/2-.78,R:7.6,h:1.66,y:.80,z:.02}},
  sources:[
   ['OverDrive Magazine · 1955 Chevrolet 参数表','https://over-drive-magazine.com/2023/05/23/1955-chevrolet-full-size-cars-fact-sheet'],
   ['Motortopia · 55 Chevy Gasser（476 立方英寸增压 V8、M-22、4.11）','https://www.motortopia.com/?p=25002'],
   ['In The Garage Media · 55 Chevy A/Gas','https://inthegaragemedia.com/?p=28985'],
   ['Mattel · RLC 55 Chevy Bel Air Gasser 粉色版','https://creations.mattel.com/products/hot-wheels-rlc-2025-la-convention-car-gasser-jcp37'],
  ],
 },
 {
  // The casting is the race-ready two-door. Power, weight and the five-speed box are those of the 1971
  // Trans-Am car as Nissan lists it; its gear ratios are not published and the rest is estimated.
  key:'d510',code:'510',name:'Datsun 510 赛车版',short:'Datsun 510',make:'Datsun · RLC',year:1971,rlc:"RLC / '71 DATSUN 510",
  engine:'2.0 L 直列四缸',layout:'前置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.24,
  estimated:true,headline:'赛用自吸 · 190 hp',ps:193,kw:142,nm:218,kg:857,zero100:5.4,vmax:220,rpm:{torque:[5000,5000],power:[6500,6500]},
  ratios:null,
  dims:{length:4.12,width:1.67,height:1.33,wheelbase:2.42,trackF:1.40,trackR:1.40},
  tyres:{front:'205/55 R14',rear:'225/50 R14',rimF:14,rimR:14},
  est:{lat:1.08,brake:1.08,down:0,redline:7400,front:.53},
  paint:'#6a22c4',trim:'#121316',wheel:'#b98a34',
  open:{name:['开机盖','关机盖'],view:2,angle:-1.02,shot:{a:-Math.PI/2-.16,R:6.3,h:3.15,y:.82,z:-.72}},
  sources:[
   ['Nissan USA · 1971 Datsun BRE 510 #46（发动机、功率、五速箱、质量）','https://usa.nissannews.com/en-US/releases/1971-datsun-bre-510-46-trans-am-2-5-champion'],
   ['Nissan Heritage · Bluebird 1600SSS Coupe（原车长度、轴距）','https://www.nissan-global.com/EN/HERITAGE_COLLECTION/datsun_bluebird_1600sss_coupe.html'],
   ['Mattel · RLC 71 Datsun 510 紫色版','https://creations.mattel.com/products/red-line-club-exclusive-71-datsun-510-jjy57'],
  ],
 },
 {
  // (The published ratios, 2.256 to 0.775 with a 4.09 final drive, would run out of revs in fifth
  // well short of the quoted top speed, so the gears are spaced as the F40's are.)
  key:'countach',code:'LP5',name:'兰博基尼 Countach LP500 S',short:'Countach',make:'Lamborghini · RLC',year:1982,rlc:'RLC / LAMBORGHINI COUNTACH LP500 S',
  engine:'4.8 L V12',layout:'中置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.34,
  ps:375,kw:276,nm:410,kg:1490,zero100:5.6,vmax:290,rpm:{torque:[4500,4500],power:[7000,7000]},
  ratios:null,
  dims:{length:4.14,width:2,height:1.07,wheelbase:2.45,trackF:1.532,trackR:1.606},
  tyres:{front:'205/50 R15',rear:'345/35 R15',rimF:15,rimR:15},
  est:{lat:1.02,brake:1.04,down:0,redline:7600,front:.41},
  paint:'#f2b400',trim:'#121316',wheel:'#b9bec6',
  open:{name:['开剪刀门','关剪刀门'],view:2,angle:-1.16,shot:{a:-Math.PI/2+.42,R:8.2,h:1.55,y:.80,z:-.05}},
  sources:[
   ['LamboCars · Countach LP500 S（功率、尺寸、轮距、轮胎、配重、0–100）','https://lambocars.com/countach-lp500-s-specs-performance/'],
   ['auto-data.net · Countach LP500 S（扭矩、极速 290 km/h）','https://www.auto-data.net/en/lamborghini-countach-lp500-s-375hp-3074'],
   ['Mattel · RLC Countach LP500 S','https://creations.mattel.com/products/rlc-exclusive-lamborghini-countach-lp500-s'],
  ],
 },
 {
  // (6.50-15 cross-plies, written as the metric size of the same diameter; top speed for the 3.64 axle)
  key:'sl300',code:'3SL',name:'奔驰 300 SL 鸥翼',short:'300 SL',make:'Mercedes-Benz · RLC',year:1955,rlc:"RLC / '55 MERCEDES-BENZ 300 SL",
  engine:'3.0 L 直列六缸',layout:'前置后驱',gearbox:'4 速手动',drive:'RWD',gears:4,shift:.36,
  ps:215,kw:158,nm:274,kg:1295,zero100:10,vmax:235,rpm:{torque:[4600,4600],power:[5800,5800]},
  ratios:{gears:[3.34,1.97,1.39,1],final:3.64},
  dims:{length:4.52,width:1.79,height:1.3,wheelbase:2.4,trackF:1.385,trackR:1.435},
  tyres:{front:'185/85 R15',rear:'185/85 R15',rimF:15,rimR:15},
  est:{lat:.80,brake:.82,down:0,redline:6600,front:.49},
  paint:'#8c0a16',trim:'#121316',wheel:'#c9ced4',
  open:{name:['开鸥翼门','关鸥翼门'],view:2,angle:1.32,shot:{a:-Math.PI/2+.38,R:7.6,h:1.70,y:.82,z:.10}},
  sources:[
   ['Mercedes-Benz Public Archive · 300 SL（功率、齿比、质量、尺寸、轮距、0–100）','https://mercedes-benz-publicarchive.com/marsClassic/en/instance/ko/300-SL--W-198-I-1954---1957.xhtml?oid=4699'],
   ['auto motor und sport · 300 SL（扭矩、主减速比 3.64）','https://www.auto-motor-und-sport.de/test/mercedes-300-sl/technische-daten/'],
   ['Jalopnik · 300 SL 各主减速比的极速','https://www.jalopnik.com/2326562/mercedes-300sl-gullwing-top-speed-final-drive-ratio/'],
   ['Hot Wheels Wiki · RLC 55 Mercedes-Benz 300 SL','https://hotwheels.fandom.com/wiki/%2755_Mercedes-Benz_300_SL'],
  ],
 },
 {
  // A custom, not a catalogue car: Volkswagen's shell lowered over one published mid-engined build.
  key:'dragbus',code:'T1B',name:'大众 T1 Drag Bus',short:'Drag Bus',make:'Volkswagen · RLC',year:1963,rlc:'RLC / VOLKSWAGEN DRAG BUS',
  engine:'5.8 L 机械增压 V8',layout:'中置后驱',gearbox:'3 速自动',drive:'RWD',gears:3,shift:.2,
  estimated:true,headline:'罗茨增压 · 600 hp',ps:608,kw:447,nm:760,kg:1480,zero100:3.6,vmax:234,rpm:{torque:[4200,4200],power:[6200,6200]},
  ratios:{gears:[2.52,1.52,1],final:3.7},
  dims:{length:4.28,width:1.75,height:1.76,wheelbase:2.4,trackF:1.44,trackR:1.40},
  tyres:{front:'165/80 R15',rear:'275/60 R15',rimF:15,rimR:15},
  est:{lat:.88,brake:.90,redline:6470,front:.42,cda:1.04},
  paint:'#06a3a0',trim:'#eeebe4',wheel:'#c9ced4',
  open:{name:['掀车身','放下车身'],view:2,angle:-.50,shot:{a:-Math.PI/2-.46,R:10.2,h:1.9,y:1.22,z:.10}},
  sources:[
   ['Dimensions.com · Type 2 Microbus（长度、轴距、原车宽高）','https://dimensions.com/element/volkswagen-type-2-microbus'],
   ['Engine Swap Depot · 中置 355 立方英寸增压 V8 的 T1（约 600 hp、TH-350）','https://engineswapdepot.com/?p=1552'],
   ['Mattel · RLC Volkswagen Drag Bus 青色版','https://creations.mattel.com/products/rlc-selections-volkswagen-drag-bus-hwf24'],
   ['Mattel · RLC Volkswagen Drag Bus 粉白版','https://creations.mattel.com/pages/hot-wheels-collectors-past-drops-rlc-volkswagen-drag-bus'],
  ],
 },
 {
  // The car of the 2023 NFT Garage redemption casting: spectraflame pink on lattice wheels.
  // Body, track and wheel sizes are measured off photographs of the casting (hence 20-inch rims).
  // Its figures are the film car's, as one magazine tested it: a supercharger, 18-inch wheels, a body kit. Power is the museum's estimate; torque, mass and speeds are ours.
  key:'s2000',code:'S2K',name:'本田 S2000 女武神',short:'S2000',make:'Honda · Hot Wheels NFT',year:2001,rlc:'NFT GARAGE / HONDA S2000',series:'NFT 限定',
  engine:'2.0 L 机械增压直列四缸',layout:'前中置后驱',gearbox:'6 速手动',drive:'RWD',gears:6,shift:.24,
  estimated:true,headline:'机械增压 · 约 340 hp',ps:345,kw:254,nm:305,kg:1290,zero100:6.0,vmax:260,rpm:{torque:[7000,7000],power:[8300,8300]},
  ratios:{gears:[3.133,2.045,1.481,1.161,.971,.811],final:4.756},
  dims:{length:4.12,width:1.86,height:1.23,wheelbase:2.4,trackF:1.555,trackR:1.545},
  tyres:{front:'225/30 R20',rear:'265/30 R20',rimF:20,rimR:20},
  est:{lat:.94,brake:1.0,down:0,redline:8900,front:.49},
  paint:'#ff2a72',trim:'#f1e9ec',wheel:'#dfe3e8',
  open:{name:['开机盖','关机盖'],view:1,angle:1.02,shot:{a:.62,R:5.9,h:2.65,y:.70,z:-.90}},
  sources:[
   ['Petersen 汽车博物馆 · 片中 2001 款 S2000（约 340 hp、18 英寸轮圈、女性漫画喷绘）','https://www.petersen.org/vehicle-spotlights/2001-honda-s2000-from-2-fast-2-furious'],
   ['Honda · 2002 S2000 规格（齿比、轴距、前后配重、整备质量）','https://hondanews.com/en-US/releases/release-ac6c52b46473ca4f83631d004c34c7ed-2002-honda-s2000-specifications'],
   ['片中车改装清单与实测（增压器、轮胎、0–60 mph 5.7 s、0.94 g）','https://www.wikiwirral.co.uk/forums/ubbthreads.php/topics/121849/honda-s2000-2-fast-2-furious-suki.html'],
   ['Hot Wheels Wiki · NFT Garage 速激系列 S2000（HWW93，粉色 Spectraflame 漆，MCRR 轮圈，2,500 台）','https://hotwheels.fandom.com/wiki/Virtual_Garage'],
   ['Mattel · 速激 NFT 卡包（集齐可兑换 S2000 实体车）','https://creations.mattel.com/products/hot-wheels-nft-fast-furious-hxx84'],
   ['Orange Track Diecast · 风火轮速激 S2000（硬顶车模）','https://orangetrackdiecast.com/2016/11/11/fast-furious-honda-s2000/'],
  ],
 },
 {
  // The 1991 casting: the last catalysed 2.3, on wider gold ten-spokes than the factory's.
  key:'e30',code:'E30',name:'宝马 M3 E30',short:'M3 E30',make:'BMW · RLC',year:1991,rlc:'RLC / 1991 BMW M3',
  engine:'2.3 L 直列四缸',layout:'前置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.27,
  ps:215,kw:158,nm:230,kg:1200,zero100:6.7,vmax:241,rpm:{torque:[4600,4600],power:[6750,6750]},
  ratios:{gears:[3.72,2.40,1.77,1.26,1],final:3.25},
  dims:{length:4.345,width:1.68,height:1.37,wheelbase:2.565,trackF:1.414,trackR:1.435},
  tyres:{front:'225/35 R19',rear:'225/35 R19',rimF:19,rimR:19},
  est:{lat:.98,brake:1.02,down:0,redline:7250,front:.52},
  paint:'#a8aa12',trim:'#121316',wheel:'#c08a34',
  open:{name:['开车门','关车门'],view:2,angle:1.12,shot:{a:-Math.PI/2-.74,R:7.2,h:1.86,y:.66,z:.02}},
  sources:[
   ['auto-data.net · M3 Coupe (E30) 2.3 215 Hp（功率、扭矩、质量、尺寸、轮距、0–100、极速）','https://www.auto-data.net/en/bmw-m3-coupe-e30-2.3-215hp-cat-9888'],
   ['auto motor und sport · BMW M3 E30（五挡齿比、主减速比 3.25）','https://www.auto-motor-und-sport.de/oldtimer/bmw-m3-e30-1988-250000-dollar/technische-daten/'],
   ['Mattel · RLC 1991 BMW M3 橄榄绿','https://creations.mattel.com/en-ch/products/rlc-exclusive-1991-bmw-m3-jjy68'],
  ],
 },
 {
  key:'nsx',code:'NSX',name:'本田 NSX',short:'NSX',make:'Honda · RLC',year:1994,rlc:'RLC / 1994 NSX',
  engine:'3.0 L V6',layout:'中置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.27,
  ps:274,kw:201,nm:284,kg:1370,zero100:5.9,vmax:270,rpm:{torque:[5400,5400],power:[7300,7300]},
  ratios:{gears:[3.071,1.727,1.230,.967,.771],final:4.062},
  dims:{length:4.405,width:1.81,height:1.17,wheelbase:2.53,trackF:1.51,trackR:1.53},
  tyres:{front:'225/35 R19',rear:'255/35 R19',rimF:19,rimR:19},
  est:{lat:1.04,brake:1.06,down:0,redline:8000,front:.42},
  paint:'#0c62f4',trim:'#121316',wheel:'#b4b9c0',
  open:{name:['开后舱','关后舱'],view:3,angle:-.80,shot:{a:Math.PI-.66,R:5.7,h:2.50,y:.72,z:.92,f:[.42,.76],w:3.5}},
  sources:[
   ['auto-data.net · Honda NSX I 3.0 24V VTEC (NA1)（功率、扭矩、质量、尺寸、轮距、0–100、极速）','https://www.auto-data.net/en/honda-nsx-i-coupe-3.0-24v-vtec-na1-274hp-12365'],
   ['Acura · 1993 NSX 规格（五挡齿比、主减速比 4.062、前后配重 42/58、8000 rpm 红线）','https://acuranews.com/en-US/releases/release-051b48cb4f8b5927c5bc5a004c34c115-1993-acura-nsx-specifications'],
   ['Mattel · RLC 1994 NSX 湛蓝','https://creations.mattel.com/products/rlc-exclusive-1994-acura-nsx-jjy73'],
  ],
 },
 {
  // The engine is the standard GTI's; the arches, wheels and stance are the casting's.
  key:'golf',code:'GTI',name:'大众 Golf GTI Mk1',short:'Golf GTI',make:'Volkswagen · RLC',year:1976,rlc:'RLC / 1976 VOLKSWAGEN GOLF MK1 GTI',
  engine:'1.6 L 直列四缸',layout:'前置前驱',gearbox:'4 速手动',drive:'FWD',gears:4,shift:.30,
  ps:110,kw:81,nm:140,kg:810,zero100:9,vmax:180,rpm:{torque:[5000,5000],power:[6100,6100]},
  ratios:{gears:[3.45,1.94,1.37,.97],final:3.70},
  dims:{length:3.725,width:1.75,height:1.30,wheelbase:2.4,trackF:1.49,trackR:1.50},
  tyres:{front:'215/55 R14',rear:'215/55 R14',rimF:14,rimR:14},
  est:{lat:.94,brake:.98,down:0,redline:6900,front:.62},
  paint:'#5fb4dc',trim:'#f07c14',wheel:'#eef0f2',
  open:{name:['开机盖','关机盖'],view:1,angle:.98,shot:{a:.66,R:5.7,h:2.60,y:.72,z:-.78}},
  sources:[
   ['auto motor und sport · VW Golf I GTI 1976（功率、扭矩、四挡齿比、主减速比、轴距）','https://www.auto-motor-und-sport.de/test/vw-golf-1-gti/technische-daten/'],
   ['auto-data.net · Golf I 1.6 GTI 110 Hp（质量、0–100、极速）','https://auto-data.net/en/volkswagen-golf-i-3-door-1.6-gti-110hp-8796'],
   ['Mattel · RLC 1976 Volkswagen Golf MK1 GTI 蓝橙版','https://creations.mattel.com/en-gb/products/rlc-exclusive-volkswagen-golf-jjy63'],
  ],
 },
 {
  key:'r32',code:'R32',name:'日产 Skyline GT-R R32',short:'GT-R R32',make:'Nissan · RLC',year:1989,rlc:'RLC / 1989 NISSAN SKYLINE GT-R',
  engine:'2.6 L 双涡轮直列六缸',layout:'前置四驱',gearbox:'5 速手动',drive:'AWD',gears:5,shift:.29,
  ps:280,kw:206,nm:353,kg:1430,zero100:5.6,vmax:251,rpm:{torque:[4400,4400],power:[6800,6800]},
  ratios:{gears:[3.214,1.925,1.302,1,.752],final:4.111},
  dims:{length:4.545,width:1.755,height:1.34,wheelbase:2.615,trackF:1.48,trackR:1.48},
  tyres:{front:'245/35 R19',rear:'245/35 R19',rimF:19,rimR:19},
  est:{lat:1.02,brake:1.05,down:20,downAt:250,redline:7800,front:.57,lag:.52,boost:3200,spool:.45},
  paint:'#5e564b',trim:'#121316',wheel:'#aeb3b9',
  open:{name:['开机盖','关机盖'],view:1,angle:1.00,shot:{a:.60,R:6.3,h:2.75,y:.72,z:-1.05}},
  sources:[
   ['Ultimatecarpage · Skyline GT-R (R32)（功率、扭矩、质量、尺寸、轮距、极速、0–60 mph）','https://www.ultimatecarpage.com/spec/390/Nissan-Skyline-GT-R.html'],
   ['Motor Matchup · Skyline GT-R R32（五挡齿比、主减速比 4.111、前后配重）','https://www.motormatchup.com/catalog/Nissan/Skyline-GT_R/1993/R32'],
   ['Mattel · RLC 1989 Nissan Skyline R32','https://creations.mattel.com/products/hot-wheels-rlc-exclusive-1989-nissan-skyline-r32-jjy54'],
  ],
 },
 {
  // The engine and box are the standard car's; the arches, tyres and apron are the casting's.
  key:'z240',code:'24Z',name:'达特桑 240Z',short:'240Z',make:'Datsun · RLC',year:1971,rlc:'RLC / DATSUN 240Z',
  engine:'2.4 L 直列六缸',layout:'前置后驱',gearbox:'4 速手动',drive:'RWD',gears:4,shift:.29,
  ps:153,kw:113,nm:198,kg:1068,zero100:8.4,vmax:201,rpm:{torque:[4400,4400],power:[5600,5600]},
  ratios:{gears:[3.549,2.197,1.42,1],final:3.364},
  dims:{length:4.135,width:1.72,height:1.285,wheelbase:2.305,trackF:1.46,trackR:1.41},
  tyres:{front:'205/55 R15',rear:'255/50 R17',rimF:15,rimR:17},
  est:{lat:.96,brake:.98,down:0,redline:7000,front:.50},
  paint:'#1194d4',trim:'#121316',wheel:'#a87834',
  open:{name:['开机盖','关机盖'],view:2,angle:-1.02,shot:{a:-Math.PI/2-.16,R:6.4,h:3.10,y:.82,z:-.72}},
  sources:[
   ['ZHome · 240Z 规格（功率、扭矩、质量、尺寸、轴距、0–60 mph、极速）','https://zhome.com/History/240Spec.htm'],
   ['ZHome · 变速箱与主减速比（四挡 3.549 / 2.197 / 1.420 / 1.000，主减 3.364）','https://zhome.com/ZCMnL/tech/GearRatios.html'],
   ['Mattel · RLC Datsun 240Z','https://creations.mattel.com/products/hot-wheels-rlc-exclusive-datsun-240z-jpm47'],
  ],
 },
 {
  key:'targa',code:'TGA',name:'保时捷 911 Targa Turbo',short:'911 Targa',make:'Porsche · RLC',year:1988,rlc:'RLC / 1988 PORSCHE 911 TARGA TURBO',
  engine:'3.3 L 涡轮水平对置六缸',layout:'后置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.3,
  ps:300,kw:221,nm:430,kg:1380,zero100:5.2,vmax:260,rpm:{torque:[4000,4000],power:[5500,5500]},
  ratios:{gears:[3.154,1.789,1.269,.967,.756],final:3.444},
  dims:{length:4.291,width:1.80,height:1.255,wheelbase:2.272,trackF:1.49,trackR:1.51},
  tyres:{front:'205/40 R18',rear:'265/35 R18',rimF:18,rimR:18},
  est:{lat:1.02,brake:1.06,down:20,downAt:250,redline:6800,front:.38,lag:.42,boost:3000,spool:.6},
  paint:'#a4561a',trim:'#121316',wheel:'#1b1c1f',
  open:{name:['开后盖','关后盖'],view:3,angle:-.92,shot:{a:Math.PI-.62,R:5.4,h:2.15,y:.80,z:1.42,f:[.42,.76],w:3.3}},
  sources:[
   ['auto-data.net · 911 Targa（930）3.3 Turbo 300 Hp（功率、扭矩、尺寸、轮距、0–100、极速）','https://www.auto-data.net/en/porsche-911-targa-type-930-3.3-turbo-300hp-6679'],
   ['Turbosition · 930 技术数据（1989 五速箱）','https://turbosition.com/en/porsche-930/technical-specifications'],
   ['Mattel · RLC 1988 Porsche 911 Targa Turbo','https://creations.mattel.com/products/rlc-exclusive-1988-porsche-911-targa-turbo-jjy65'],
  ],
 },
 {
  key:'s1',code:'ES1',name:'奥迪 Sport quattro S1',short:'quattro S1',make:'Audi · RLC',year:1985,rlc:'RLC / 1985 AUDI SPORT QUATTRO S1',
  engine:'2.1 L 涡轮直列五缸',layout:'前置四驱',gearbox:'6 速手动',drive:'AWD',gears:6,shift:.2,
  ps:483,kw:355,nm:480,kg:1090,zero100:3.1,vmax:220,rpm:{torque:[5500,5500],power:[7500,7500]},
  dims:{length:4.24,width:1.86,height:1.344,wheelbase:2.224,trackF:1.465,trackR:1.502},
  tyres:{front:'235/45 R18',rear:'235/45 R18',rimF:18,rimR:18},
  est:{lat:1.10,brake:1.10,down:110,downAt:200,redline:8600,front:.54,lag:.5,boost:3800,spool:.6,cda:.98},
  paint:'#0a45c4',trim:'#f1f1ec',wheel:'#c9ced4',
  open:{name:['开机盖','关机盖'],view:2,angle:.90,shot:{a:-Math.PI/2-.20,R:6.2,h:2.95,y:.86,z:-.78}},
  sources:[
   ['Supercars.net · 1985 Audi Sport quattro S1（功率、扭矩、质量、尺寸、轮距、0–100）','https://supercars.net/blog/1985-audi-sport-quattro-s1'],
   ['motor-car.net · quattro S1 E2（六挡、极速）','https://www.motor-car.net/audi/item/10804-quattro-s1-e2-1984-86'],
   ['Mattel · RLC 1985 Audi Sport quattro S1','https://creations.mattel.com/products/hot-wheels-rlc-exclusive-1985-audi-sport-quattro-s1-jjy70'],
  ],
 },
 {
  // The standard pick-up's engine; mass and speeds are estimates for the lowered custom, sizes are the casting's.
  key:'k720',code:'72K',name:'日产 720 King Cab',short:'720 King Cab',make:'Nissan · RLC',year:1986,rlc:'RLC / 1986 NISSAN 720 KING CAB',
  engine:'2.4 L 直列四缸',layout:'前置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.32,
  estimated:true,headline:'Z24 · 低趴皮卡',ps:101,kw:74,nm:177,kg:1200,zero100:11.4,vmax:168,rpm:{torque:[2800,2800],power:[4800,4800]},
  dims:{length:4.76,width:1.66,height:1.21,wheelbase:2.815,trackF:1.42,trackR:1.40},
  tyres:{front:'195/35 R18',rear:'195/35 R18',rimF:18,rimR:18},
  est:{lat:.95,brake:.98,down:0,redline:5300,front:.53},
  paint:'#1c2fae',trim:'#c9ccd0',wheel:'#aeb3b9',
  open:{name:['升起货厢','放下货厢'],view:2,angle:.62,shot:{a:-Math.PI/2+.52,R:9.2,h:2.05,y:1.02,z:.45}},
  sources:[
   ['motor-car.net · Datsun 720（尺寸、发动机谱系）','https://motor-car.net/nissan/item/22899-datsun-720'],
   ['carsales · 1986 Nissan Navara ST（Z24：74 kW / 177 Nm、五挡）','https://www.carsales.com.au/research/nissan/navara/1986/st/'],
   ['Mattel · RLC 1986 Nissan 720 King Cab','https://au.creations.mattel.com/products/hot-wheels-rlc-exclusive-1986-nissan-720-king-cab-978456879476'],
  ],
 },
 {
  // A one-off show car on a tube frame: nobody published a sheet for the casting, so the figures are ours,
  // held within what a blown street car on a three-speed box would do.
  key:'j2000',code:'J2K',name:'庞蒂亚克 J2000 Pro Street',short:'J2000',make:'Pontiac · RLC',year:1982,rlc:'RLC / PONTIAC J2000',
  engine:'5.7 L 机械增压双涡轮 V8',layout:'前置后驱',gearbox:'3 速自动',drive:'RWD',gears:3,shift:.2,
  estimated:true,headline:'双增压 · 约 800 hp',ps:811,kw:596,nm:950,kg:1250,zero100:3.4,vmax:270,rpm:{torque:[4400,4400],power:[6400,6400]},
  dims:{length:4.36,width:1.74,height:1.145,wheelbase:2.57,trackF:1.48,trackR:1.30},
  tyres:{front:'135/50 R14',rear:'345/40 R15',rimF:14,rimR:15},
  est:{lat:.96,brake:.94,down:10,downAt:250,redline:6900,front:.46,cda:.72},
  paint:'#f6d80a',trim:'#c4160e',wheel:'#d4d8dc',
  open:{name:['掀开车身','合上车身'],view:2,angle:1.10,shot:{a:-Math.PI/2-.42,R:8.6,h:2.25,y:.86,z:-.55}},
  sources:[
   ['Dobbertin Performance · J2000（管架、增压加双涡轮 V8 的原型思路）','https://www.dobbertinperformance.com/j2000'],
   ['Mattel · RLC Pontiac J2000','https://creations.mattel.com/products/hot-wheels-rlc-exclusive-pontiac-j2000-jjy71'],
  ],
 },
 {
  key:'demon',code:'170',name:'道奇挑战者 SRT Demon 170',short:'Demon 170',make:'Dodge · RLC',year:2023,rlc:"RLC / '23 DODGE CHALLENGER SRT DEMON 170",
  engine:'6.2 L 机械增压 V8',layout:'前置后驱',gearbox:'8 速自动',drive:'RWD',gears:8,shift:.12,
  ps:1039,kw:764,nm:1281,kg:1941,zero100:2.3,vmax:346,rpm:{torque:[4200,4200],power:[6500,6500]},
  ratios:{gears:[4.71,3.14,2.10,1.67,1.29,1.00,.84,.67],final:3.09},
  dims:{length:5.016,width:2.002,height:1.459,wheelbase:2.950,trackF:1.61,trackR:1.668},
  tyres:{front:'245/55 R18',rear:'315/50 R17',rimF:18,rimR:17},
  est:{lat:1.14,brake:1.04,down:20,downAt:250,redline:7000,front:.55},
  paint:'#d23a1c',trim:'#121316',wheel:'#6d7177',
  open:{name:['开机盖','关机盖'],view:1,angle:.86,shot:{a:.56,R:6.5,h:2.85,y:.74,z:-1.15}},
  sources:[
   ['auto-data.net · Challenger SRT Demon 170（功率、扭矩、质量、尺寸、轮距、极速；官方 0–60 mph 1.66 s 是直线赛道成绩，这里的 0–100 按普通路面估算）','https://www.auto-data.net/en/dodge-challenger-iii-facelift-2018-srt-demon-170-6.2-hemi-v8-900-1025hp-ethanol-torqueflite-49070'],
   ['MotorMatchup · 2023 Challenger SRT Demon 170（变速箱与主减速比、红线、轴荷）','https://www.motormatchup.com/catalog/Dodge/Challenger/2023/SRT-Demon-170'],
   ["Mattel · RLC '23 Dodge Challenger SRT Demon 170",'https://creations.mattel.com/products/hot-wheels-rlc-exclusive-dodge-challenger-jjy53'],
  ],
 },
 {
  // The standard truck's 292 V8; mass, gearing and speeds are estimates for the lowered custom, sizes are the casting's.
  key:'f100',code:'F62',name:'福特 F-100 一体式皮卡',short:'F-100',make:'Ford · RLC',year:1962,rlc:"RLC / '62 FORD F100",
  engine:'4.8 L V8',layout:'前置后驱',gearbox:'3 速手动',drive:'RWD',gears:3,shift:.4,
  estimated:true,headline:'292 V8 · 低趴皮卡',ps:162,kw:119,nm:366,kg:1590,zero100:11.6,vmax:168,rpm:{torque:[1800,2000],power:[4000,4000]},
  dims:{length:4.77,width:1.95,height:1.425,wheelbase:2.896,trackF:1.60,trackR:1.58},
  tyres:{front:'205/45 R17',rear:'215/50 R17',rimF:17,rimR:17},
  est:{lat:.92,brake:.92,down:0,redline:4600,front:.56,cda:1.0},
  paint:'#12809a',trim:'#c9ccd0',wheel:'#c9ced4',
  open:{name:['开机盖','关机盖'],view:1,angle:.86,shot:{a:.56,R:6.5,h:2.85,y:.76,z:-1.15}},
  sources:[
   ['auto-data.net · F-100 4.8 V8（功率、扭矩、轴距、三挡手动）','https://www.auto-data.net/en/ford-f-series-f-100-iv-4.8-292-v8-160hp-40247'],
   ["Mattel · RLC '62 Ford F100",'https://creations.mattel.com/products/rlc-exclusive-ford-f100-jjy60'],
  ],
 },
 {
  key:'cobra',code:'427',name:'谢尔比 Cobra 427 S/C',short:'Cobra 427',make:'Shelby · RLC',year:1965,rlc:'RLC / 1965 SHELBY COBRA 427 S/C',
  engine:'7.0 L V8',layout:'前置后驱',gearbox:'4 速手动',drive:'RWD',gears:4,shift:.3,
  ps:416,kw:306,nm:626,kg:1035,zero100:4.6,vmax:265,rpm:{torque:[2800,2800],power:[5600,5600]},
  ratios:{gears:[2.20,1.66,1.31,1.00],final:3.03},
  dims:{length:3.962,width:1.727,height:1.245,wheelbase:2.286,trackF:1.397,trackR:1.372},
  tyres:{front:'235/50 R15',rear:'295/50 R15',rimF:15,rimR:15},
  est:{lat:.98,brake:.98,down:0,redline:6500,front:.48},
  paint:'#c80a12',trim:'#121316',wheel:'#8d9298',
  open:{name:['开机盖','关机盖'],view:2,angle:-.86,shot:{a:-Math.PI/2+.20,R:5.3,h:2.95,y:.74,z:-.45}},
  sources:[
   ['Supercars.net · 1966 Shelby Cobra 427 S/C（功率、扭矩、质量、尺寸、轮距、变速箱）','https://www.supercars.net/blog/1966-shelby-cobra-427-sc/'],
   ['MotorMatchup · Shelby Cobra 427（主减速比 3.03、红线、轴荷）','https://www.motormatchup.com/catalog/Shelby/Cobra'],
   ['Mattel · RLC 1965 Shelby Cobra 427 S/C','https://creations.mattel.com/products/rlc-1965-shelby-cobra-427-sc-jjy67'],
  ],
 },
 {
  // The standard car's 401 with a blower the maker drew on it: output, mass and speeds are estimates; sizes are the casting's.
  key:'javelin',code:'J71',name:'AMC Javelin AMX 街头怪兽',short:'Javelin AMX',make:'AMC · RLC',year:1971,rlc:"RLC / '71 AMC JAVELIN AMX",
  engine:'6.6 L 机械增压 V8',layout:'前置后驱',gearbox:'4 速手动',drive:'RWD',gears:4,shift:.3,
  estimated:true,headline:'401 V8 加罗茨增压 · 约 600 hp',ps:608,kw:447,nm:830,kg:1620,zero100:4.1,vmax:232,rpm:{torque:[3400,3400],power:[5600,5600]},
  dims:{length:4.55,width:1.945,height:1.60,wheelbase:2.794,trackF:1.560,trackR:1.600},
  tyres:{front:'235/55 R15',rear:'345/61 R15',rimF:15,rimR:15},
  est:{lat:.90,brake:.90,down:0,redline:6200,front:.55,cda:1.0},
  paint:'#0a52b4',trim:'#121316',wheel:'#c2c6cb',
  open:{name:['开车门','关车门'],view:2,angle:1.10,shot:{a:-Math.PI/2-.74,R:7.8,h:2.35,y:.92,z:.02}},
  sources:[
   ['AMX-perience · 1971 Javelin AMX（401 发动机、轴距、车宽、轮距）','https://www.amx-perience.com/articles/1971JavelinAMX.php'],
   ["Mattel · RLC '71 AMC Javelin AMX",'https://creations.mattel.com/products/rlc-exclusive-71-amc-javelin-amx-jjy58'],
  ],
 },
 {
  // The standard car had 90 bhp; the lowered custom gets a warmed-over six so that it can finish a race. Estimates.
  key:'fleetline',code:'F48',name:'雪佛兰 Fleetline 低趴改装',short:'Fleetline',make:'Chevrolet · RLC',year:1948,rlc:"RLC / '48 CHEVY FLEETLINE",
  engine:'3.5 L 直列六缸',layout:'前置后驱',gearbox:'3 速手动',drive:'RWD',gears:3,shift:.4,
  estimated:true,headline:'改装直列六缸 · 约 160 hp',ps:162,kw:119,nm:330,kg:1430,zero100:10.8,vmax:172,rpm:{torque:[2200,2200],power:[4200,4200]},
  dims:{length:4.76,width:1.86,height:1.37,wheelbase:2.946,trackF:1.44,trackR:1.44},
  tyres:{front:'155/65 R15',rear:'155/65 R15',rimF:15,rimR:15},
  est:{lat:.88,brake:.90,down:0,redline:4900,front:.54,cda:.95},
  paint:'#d49a0c',trim:'#c9ccd0',wheel:'#d8a020',
  open:{name:['升起车身','放下车身'],view:2,angle:.27,shot:{a:-Math.PI/2-.50,R:8.8,h:1.55,y:.90,z:-.20}},
  sources:[
   ['conceptcarz · Chevrolet Fleetline（原厂六缸、质量、长度、轴距）','https://www.conceptcarz.com/s1621/chevrolet-fleetline.aspx'],
   ["Mattel · RLC '48 Chevy Fleetline",'https://creations.mattel.com/products/rlc-1948-chevy-fleetline-jjy66'],
  ],
 },
 {
  key:'bronco',code:'B21',name:'福特 Bronco 两门版',short:'Bronco',make:'Ford · RLC',year:2021,rlc:"RLC / '21 FORD BRONCO",
  engine:'2.7 L 双涡轮 V6',layout:'前置四驱',gearbox:'10 速自动',drive:'AWD',gears:10,shift:.14,
  ps:335,kw:246,nm:563,kg:2130,zero100:6.6,vmax:185,rpm:{torque:[3100,3100],power:[5250,5250]},
  dims:{length:4.36,width:1.93,height:1.91,wheelbase:2.55,trackF:1.62,trackR:1.62},
  tyres:{front:'305/62 R20',rear:'305/62 R20',rimF:20,rimR:20},
  est:{lat:.82,brake:.86,down:0,redline:6000,front:.55,cda:1.6,lag:.6,boost:2200,spool:.3},
  paint:'#ae0e18',trim:'#121316',wheel:'#15161a',
  open:{name:['开车门','关车门'],view:2,angle:1.12,shot:{a:-Math.PI/2-.72,R:7.8,h:2.45,y:1.02,z:.02}},
  sources:[
   ['Ford · 2022 Bronco Technical Specifications（2.7 L、十挡、轴距、尺寸）','https://www.fromtheroad.ford.com/content/dam/fordmediasite/us/en/library/2022/specs/2022-Ford-Bronco-Technical-Specifications.pdf'],
   ["Mattel · RLC '21 Ford Bronco",'https://creations.mattel.com/products/hot-wheels-rlc-exclusive-21-ford-bronco-with-chase-version-jjy74'],
  ],
 },
 {
  // The maker gives power, torque and mass but no lap or launch figures: speeds and grip are estimates.
  key:'huayra',code:'H21',name:'帕加尼 Huayra R 赛道版',short:'Huayra R',make:'Pagani · RLC',year:2021,rlc:"RLC / '21 PAGANI HUAYRA R",
  engine:'6.0 L 自吸 V12',layout:'中置后驱',gearbox:'6 速序列式',drive:'RWD',gears:6,shift:.05,
  ps:850,kw:625,nm:750,kg:1050,zero100:2.9,vmax:340,rpm:{torque:[5500,7900],power:[8250,8250]},
  dims:{length:4.64,width:2.036,height:1.240,wheelbase:2.795,trackF:1.665,trackR:1.650},
  tyres:{front:'275/30 R19',rear:'325/25 R19',rimF:19,rimR:19},
  est:{lat:1.55,brake:1.55,down:1.6,redline:9000,front:.44},
  paint:'#b9bdc2',trim:'#121316',wheel:'#15161a',
  open:{name:['掀后舱盖','合后舱盖'],view:2,angle:.92,shot:{a:-Math.PI/2+.42,R:8.6,h:3.1,y:1.02,z:.62}},
  sources:[
   ['Pagani · Huayra R（发动机、功率、扭矩、质量、转速、变速箱）','https://www.pagani.com/huayra-r/'],
   ["Mattel · RLC '21 Pagani Huayra R",'https://creations.mattel.com/products/red-line-club-exclusive-21-pagani-huayra-r-jcp22'],
  ],
 },
 {
  // Power, mass and sizes as published; torque, launch and top speed are estimates.
  key:'p312',code:'312',name:'法拉利 312 P 原型赛车',short:'312 P',make:'Ferrari · RLC',year:1969,rlc:'RLC / 1969 FERRARI 312 P',
  engine:'3.0 L V12',layout:'中置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.2,
  estimated:true,headline:'耐力赛 V12 · 430 bhp / 9800 rpm',ps:436,kw:321,nm:333,kg:680,zero100:3.4,vmax:318,rpm:{torque:[7600,7600],power:[9800,9800]},
  dims:{length:4.230,width:1.980,height:.890,wheelbase:2.370,trackF:1.485,trackR:1.500},
  tyres:{front:'240/48 R15',rear:'330/42 R15',rimF:15,rimR:15},
  est:{lat:1.35,brake:1.30,down:.5,redline:10400,front:.42},
  paint:'#c8100c',trim:'#121316',wheel:'#9a7a2a',
  open:{name:['掀后车身','合后车身'],view:3,angle:-.95,shot:{a:Math.PI-.80,R:6.6,h:2.05,y:.74,z:.62}},
  sources:[
   ['Supercars.net · 1969 Ferrari 312 P（功率、转速、质量、尺寸、轮距、变速箱）','https://www.supercars.net/blog/1969-ferrari-312-p'],
   ['Ultimatecarpage · Ferrari 312 P','https://www.ultimatecarpage.com/spec/1049/Ferrari-312-P-Berlinetta.html'],
   ['Mattel · RLC Ferrari 312 P','https://creations.mattel.com/products/hot-wheels-red-line-club-ferrari-312p-jpm48'],
  ],
 },
 {
  // A fantasy truck: sizes scaled from the casting, everything mechanical an estimate for a tuned flat four.
  key:'rockster',code:'R64',name:'大众 T1 Rockster 圣诞越野皮卡',short:'T1 Rockster',make:'Volkswagen · RLC',year:1964,rlc:'RLC / VOLKSWAGEN T1 ROCKSTER',
  engine:'2.3 L 水平对置四缸',layout:'后置四驱',gearbox:'4 速手动',drive:'AWD',gears:4,shift:.4,
  estimated:true,headline:'改装风冷水平对置四缸 · 约 180 hp',ps:182,kw:134,nm:240,kg:1680,zero100:10.5,vmax:155,rpm:{torque:[3600,3600],power:[5600,5600]},
  dims:{length:4.09,width:2.14,height:2.55,wheelbase:2.400,trackF:1.740,trackR:1.740},
  tyres:{front:'400/62 R22',rear:'400/62 R22',rimF:22,rimR:22},
  est:{lat:.80,brake:.82,down:0,redline:6200,front:.46,cda:1.9},
  paint:'#b80d16',trim:'#efece4',wheel:'#c9ced4',
  open:{name:['掀起车身','放下车身'],view:2,angle:-.52,shot:{a:-Math.PI/2-.52,R:11.4,h:2.3,y:1.55,z:.10}},
  sources:[
   ['Mattel · RLC Volkswagen T1 Rockster','https://creations.mattel.com/products/hot-wheels-rlc-exclusive-volkswagen-rockster-jjy61'],
  ],
 },
 {
  // A street-strip car: the size and engine family of the 1972 coupe, its tuning an estimate.
  key:'nova',code:'N72',name:'雪佛兰 Nova SS 街头直线版',short:'Nova SS',make:'Chevrolet · RLC',year:1972,rlc:'RLC / 1972 CHEVY NOVA SS',
  engine:'5.7 L V8',layout:'前置后驱',gearbox:'4 速手动',drive:'RWD',gears:4,shift:.25,
  estimated:true,headline:'改装 350 V8 · 约 400 hp',ps:405,kw:298,nm:560,kg:1450,zero100:4.7,vmax:262,rpm:{torque:[4200,4200],power:[5800,5800]},
  dims:{length:4.68,width:1.90,height:1.290,wheelbase:2.819,trackF:1.530,trackR:1.450},
  tyres:{front:'185/54 R16',rear:'345/50 R18',rimF:16,rimR:18},
  est:{lat:.95,brake:.95,down:0,redline:6500,front:.55},
  paint:'#2a9ccb',trim:'#c9ccd0',wheel:'#6e7074',
  open:{name:['掀起车头','合上车头'],view:1,angle:-1.02,shot:{a:-Math.PI/2+.62,R:7.4,h:2.2,y:.72,z:-1.25}},
  sources:[
   ['MotorMatchup · 1971 Chevrolet Nova SS 350（原厂轴距、质量、功率）','https://www.motormatchup.com/catalog/Chevrolet/Nova/1971/SS-350-2DR-Coupe'],
   ['Mattel · RLC sELECTIONs 1972 Chevy Nova SS','https://creations.mattel.com/products/rlc-exclusive-selections-1972-chevy-nova-ss-jlx17'],
  ],
 },
 {
  key:'p959',code:'959',name:'保时捷 959',short:'959',make:'Porsche · RLC',year:1987,rlc:'RLC / PORSCHE 959',
  engine:'2.8 L 双涡轮水平对置六缸',layout:'后置四驱',gearbox:'6 速手动',drive:'AWD',gears:6,shift:.3,
  ps:450,kw:331,nm:500,kg:1450,zero100:3.9,vmax:315,rpm:{torque:[5000,5000],power:[6500,6500]},
  ratios:null,
  dims:{length:4.110,width:1.840,height:1.230,wheelbase:2.272,trackF:1.550,trackR:1.510},
  tyres:{front:'235/36 R19',rear:'275/32 R19',rimF:19,rimR:19},
  est:{lat:1.02,brake:1.05,down:20,downAt:250,redline:7000,front:.40,lag:.5,boost:3400,spool:.6},
  paint:'#5a2088',trim:'#121316',wheel:'#a87a1e',
  open:{name:['开后盖','关后盖'],view:3,angle:-.80,shot:{a:Math.PI-.66,R:5.6,h:2.15,y:.80,z:1.35,f:[.42,.76],w:3.3}},
  sources:[
   ['auto-data.net · Porsche 959 2.8 AWD（功率、扭矩、质量、0–100、极速）','https://auto-data.net/en/porsche-959-2.8-450hp-awd-6701'],
   ['Mattel · RLC sELECTIONs Porsche 959','https://creations.mattel.com/products/rlc-exclusive-selections-porsche-959-jlx18'],
  ],
 },
 {
  key:'ht',code:'KPG',name:'日产 Skyline H/T 2000GT-R 粉色年会版',short:'Skyline H/T',make:'Nissan · RLC',year:1972,rlc:'RLC / 1972 SKYLINE H/T 2000GT-R',
  engine:'2.0 L 直列六缸 DOHC',layout:'前置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.28,
  ps:160,kw:118,nm:176,kg:1100,zero100:8.6,vmax:200,rpm:{torque:[5600,5600],power:[7000,7000]},
  ratios:null,
  dims:{length:4.260,width:1.720,height:1.280,wheelbase:2.570,trackF:1.420,trackR:1.420},
  tyres:{front:'205/60 R14',rear:'205/60 R14',rimF:14,rimR:14},
  est:{lat:.95,brake:.96,down:0,redline:7500,front:.55},
  paint:'#e63a9e',trim:'#c9ccd0',wheel:'#a9adb2',
  open:{name:['开机盖','关机盖'],view:2,angle:-1.02,shot:{a:-Math.PI/2-.16,R:6.4,h:3.10,y:.78,z:-.86}},
  sources:[
   ['日产历史车馆 · Skyline Hardtop 2000GT-R（功率、扭矩、质量、尺寸、轴距、轮距）','https://www.nissan-global.com/EN/HERITAGE_COLLECTION/skyline_hardtop_2000gt-r.html'],
   ['Mattel · RLC 1972 Skyline H/T 2000GT-R','https://creations.mattel.com/products/rlc-exclusive-1972-skyline-ht-2000gt-r-jkc01'],
  ],
 },
 {
  key:'fd',code:'FD3',name:'马自达 RX-7 R1 粉色年会版',short:'RX-7 R1',make:'Mazda · RLC',year:1993,rlc:'RLC / 1993 MAZDA RX-7 R1',
  engine:'1.3 L 双转子双涡轮',layout:'前中置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.26,
  ps:259,kw:190,nm:294,kg:1290,zero100:5.3,vmax:250,rpm:{torque:[5000,5000],power:[6500,6500]},
  ratios:{gears:[3.483,2.015,1.391,1,.719],final:4.1},
  dims:{length:4.110,width:1.780,height:1.170,wheelbase:2.425,trackF:1.500,trackR:1.500},
  tyres:{front:'225/40 R17',rear:'255/38 R17',rimF:17,rimR:17},
  est:{lat:1.04,brake:1.08,down:18,downAt:250,redline:8000,front:.50,lag:.35,boost:2600,spool:.5},
  paint:'#e4359a',trim:'#121316',wheel:'#c9ccd0',
  open:{name:['开机盖','关机盖'],view:2,angle:1.02,shot:{a:-Math.PI/2+.42,R:5.6,h:2.75,y:.70,z:-1.10}},
  sources:[
   ['auto-data.net · Mazda RX-7 III（FD）255 hp（功率、扭矩、质量、尺寸、极速）','https://www.auto-data.net/en/mazda-rx-7-iii-fd-wankel-twin-turbo-255hp-11128'],
   ['MotorMatchup · 1993 Mazda RX-7（各挡速比、红线转速）','https://www.motormatchup.com/catalog/Mazda/RX_7/1993/Base-2DR-Coupe'],
   ['Mattel · RLC 1993 Mazda RX-7 R1','https://creations.mattel.com/products/hot-wheels-rlc-exclusive-1993-mazda-rx-7-r1-jkc06'],
  ],
 },
 {
  // Hybrid drive to all four wheels: 707 hp of petrol engine is what it can hold; the 870 hp of the boost button is not counted.
  key:'f499',code:'499',name:'法拉利 499P Modificata',short:'499P Modificata',make:'Ferrari · RLC',year:2023,rlc:'RLC / FERRARI 499P MODIFICATA',
  engine:'3.0 L 双涡轮 V6 混动',layout:'中置四驱',gearbox:'7 速序列式',drive:'AWD',gears:7,shift:.05,
  ps:717,kw:527,nm:800,kg:1030,zero100:2.2,vmax:346,rpm:{torque:[5200,5600],power:[8500,8500]},
  dims:{length:5.100,width:2.000,height:1.200,wheelbase:3.148,trackF:1.690,trackR:1.660},
  tyres:{front:'310/43 R18',rear:'340/39 R18',rimF:18,rimR:18},
  est:{lat:1.70,brake:1.72,down:1.6,redline:9200,front:.47,lag:.3,boost:3200,spool:.4},
  paint:'#b80c14',trim:'#121316',wheel:'#17181b',
  open:{name:['取下后舱盖','装回后舱盖'],view:2,angle:-.066,shot:{a:-Math.PI/2+.52,R:9.2,h:3.7,y:.98,z:.62}},
  sources:[
   ['Ferrari · 499P Modificata（V6、前轴电机、七速序列式）','https://www.ferrari.com/en-EN/corse-clienti/499p-modificata'],
   ['Encycarpedia · Ferrari 499P Modificata（功率、扭矩、质量、尺寸、轴距、极速）','https://www.encycarpedia.com/us/ferrari/23-499p-modificata-coupe'],
   ['Mattel · Hot Wheels x Ferrari Heritage Set','https://creations.mattel.com/products/hot-wheels-x-ferrari-heritage-set-jdk37'],
  ],
 },
 {
  // Power, mass and sizes as published; torque and launch are estimates.
  key:'p4',code:'330',name:'法拉利 330 P4 电镀版',short:'330 P4',make:'Ferrari · HWC',year:1967,rlc:'HWC SERIES 2 / FERRARI P4',
  engine:'4.0 L V12',layout:'中置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.2,
  estimated:true,headline:'耐力赛 V12 · 450 bhp / 8000 rpm',ps:456,kw:335,nm:420,kg:792,zero100:3.6,vmax:320,rpm:{torque:[6200,6200],power:[8000,8000]},
  dims:{length:4.185,width:1.810,height:1.000,wheelbase:2.400,trackF:1.488,trackR:1.450},
  tyres:{front:'235/55 R15',rear:'300/46 R15',rimF:15,rimR:15},
  est:{lat:1.25,brake:1.22,down:.3,redline:8600,front:.42},
  paint:'#d3d6da',trim:'#121316',wheel:'#c9ccd0',
  open:{name:['掀后车身','合后车身'],view:2,angle:.95,shot:{a:-Math.PI/2+.42,R:7.6,h:2.7,y:.86,z:.62}},
  sources:[
   ['Ultimatecarpage · Ferrari 330 P4（尺寸、轮距、轮胎、极速）','https://www.ultimatecarpage.com/spec/708/Ferrari-330-P4.html'],
   ['Supercars.net · 1967 Ferrari 330 P4（功率、质量、变速箱）','https://www.supercars.net/blog/1967-ferrari-330-p4'],
   ['Orange Track Diecast · HotWheelsCollectors.com Series 2 Ferrari P4','https://orangetrackdiecast.com/2016/09/22/hotwheelscollectors-com-series-2-ferrari-p4/'],
  ],
 },
 {
  // The export version with two turbos in sequence. Its track is an estimate from the tyres and the width.
  key:'supra',code:'A80',name:'丰田 Supra 可拆顶版',short:'Supra A80',make:'Toyota · RLC',year:1997,rlc:'RLC / 1997 TOYOTA SUPRA',
  engine:'3.0 L 双涡轮直列六缸',layout:'前置后驱',gearbox:'6 速手动',drive:'RWD',gears:6,shift:.26,
  estimated:true,headline:'序列双涡轮直六 · 320 hp / 5600 rpm',ps:324,kw:239,nm:427,kg:1565,zero100:4.9,vmax:250,rpm:{torque:[4000,4000],power:[5600,5600]},
  dims:{length:4.515,width:1.810,height:1.275,wheelbase:2.550,trackF:1.520,trackR:1.525},
  tyres:{front:'235/40 R18',rear:'265/40 R18',rimF:18,rimR:18},
  est:{lat:1.02,brake:1.06,down:20,redline:6800,front:.53,lag:.55,boost:3000,spool:.42},
  paint:'#077a4a',trim:'#121316',wheel:'#c9ccd0',
  open:{name:['开机盖','关机盖'],view:1,angle:.92,shot:{a:.60,R:6.3,h:2.75,y:.72,z:-1.05}},
  sources:[
   ['Supercars.net · 1993 Toyota Supra（功率、扭矩、质量、尺寸、极速、0–60 mph）','https://www.supercars.net/blog/1993-toyota-supra-guide-history-specifications-performance/'],
   ['Mattel · RLC 1997 Toyota Supra','https://creations.mattel.com/products/rlc-exclusive-1997-toyota-supra-jcp14'],
  ],
 }, {
  // The first Type R of the line. Mass, width and wheelbase as sold in Japan; length and height are scaled off the casting.
  key:'itr',code:'DC2',name:'本田 Integra Type R',short:'Integra R',make:'Honda · RLC',year:1995,rlc:'RLC / 1995 HONDA INTEGRA TYPE R',
  engine:'1.8 L 高转自吸直列四缸',layout:'前置前驱',gearbox:'5 速手动',drive:'FWD',gears:5,shift:.22,
  estimated:true,headline:'高转自吸直四 · 200 PS / 8000 rpm',ps:200,kw:147,nm:181,kg:1100,zero100:6.9,vmax:230,rpm:{torque:[7500,7500],power:[8000,8000]},
  dims:{length:4.280,width:1.695,height:1.320,wheelbase:2.570,trackF:1.480,trackR:1.480},
  tyres:{front:'205/45 R16',rear:'205/45 R16',rimF:16,rimR:16},
  est:{lat:1.02,brake:1.05,down:18,redline:8400,front:.62},
  paint:'#0a56dc',trim:'#121316',wheel:'#eceef0',
  open:{name:['开机盖','关机盖'],view:1,angle:.92,shot:{a:.60,R:6.0,h:2.65,y:.68,z:-1.05}},
  sources:[
   ['Honda · INTEGRA TYPE R FACT BOOK（功率、扭矩、红线转速）','https://www.honda.co.jp/factbook/auto/INTEGRA/19950824/in95-003.html'],
   ['221616.com · Integra Type R（质量、尺寸、轴距）','https://221616.com/catalog/honda/integra/199305_200107/2001345/'],
   ['AutoZine · Honda Integra（加速、极速）','https://w.autozine.org/Archive/Honda/classic/Integra.html'],
   ['Mattel · RLC 1995 Honda Integra Type R','https://creations.mattel.com/products/hot-wheels-rlc-exclusive-1995-honda-integra-type-r-jcp06'],
  ],
 },
 {
  key:'e36',code:'E36',name:'宝马 M3 LTW E36',short:'M3 E36',make:'BMW · RLC',year:1995,rlc:'RLC / 1995 BMW M3 LTW',
  engine:'3.0 L 直列六缸',layout:'前置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.24,
  estimated:true,headline:'轻量化直六 · 240 hp / 6000 rpm',ps:243,kw:179,nm:305,kg:1340,zero100:5.6,vmax:233,rpm:{torque:[4250,4250],power:[6000,6000]},
  dims:{length:4.433,width:1.710,height:1.335,wheelbase:2.700,trackF:1.480,trackR:1.490},
  tyres:{front:'235/40 R18',rear:'245/40 R18',rimF:18,rimR:18},
  est:{lat:1.00,brake:1.05,down:20,redline:6800,front:.50},
  paint:'#ff8a10',trim:'#121316',wheel:'#c4c8cd',
  open:{name:['开机盖','关机盖'],view:1,angle:.92,shot:{a:.60,R:6.2,h:2.75,y:.74,z:-1.05}},
  sources:[
   ['Encycarpedia · 1995 BMW M3 LTW（功率、扭矩、质量、尺寸、加速、极速）','https://www.encycarpedia.com/us/bmw/95-m3-ltw-lightweight-e36-coupe'],
   ['Mattel · RLC 1995 BMW M3 LTW','https://creations.mattel.com/products/rlc-1995-bmw-m3-ltw-jcp08'],
  ],
 },
 {
  // Published figures of the first closed cars; the bright eighteen-inch wheels are the casting's.
  key:'etype',code:'XKE',name:'捷豹 E-Type 硬顶轿跑',short:'E-Type',make:'Jaguar · RLC',year:1964,rlc:'RLC / 1964 JAGUAR E-TYPE',
  engine:'3.8 L 双顶置凸轮轴直列六缸',layout:'前置后驱',gearbox:'4 速手动',drive:'RWD',gears:4,shift:.34,
  estimated:true,headline:'三化油器直六 · 269 PS / 5500 rpm',ps:269,kw:198,nm:353,kg:1245,zero100:7.4,vmax:241,rpm:{torque:[4000,4000],power:[5500,5500]},
  dims:{length:4.455,width:1.657,height:1.222,wheelbase:2.438,trackF:1.270,trackR:1.270},
  tyres:{front:'205/50 R18',rear:'205/50 R18',rimF:18,rimR:18},
  est:{lat:.84,brake:.88,down:0,redline:5900,front:.50},
  paint:'#066a3e',trim:'#121316',wheel:'#dfe3e7',
  open:{name:['掀前盖','合前盖'],view:2,angle:-.66,shot:{a:-Math.PI/2+.02,R:6.9,h:3.0,y:.80,z:-.95}},
  sources:[
   ['Encycarpedia · 1961 Jaguar E-Type Fixed-Head Coupé（功率、扭矩、质量、尺寸、轮距、加速、极速）','https://www.encycarpedia.com/us/jaguar/61-e-type-gt-fixed-head-coupe'],
   ['Mattel · RLC 1964 Jaguar E-Type','https://creations.mattel.com/products/rlc-exclusive-1964-jaguar-e-type-hgk82'],
  ],
 },
];
// The year each casting's Red Line Club release came out: the headings of the car list. A car not named here
// came out earlier, or is no club release.
export const RELEASED={2026:['mustang','rwb','d510','e30','nsx','golf','r32','z240','targa','s1','k720','j2000','demon','f100','cobra','javelin','fleetline','bronco','huayra','p312','rockster','nova','p959','ht','fd','f40','22b'],2025:['f499','supra','itr','e36','etype'],2003:['p4']};
export const releaseYear=key=>Number(Object.keys(RELEASED).find(y=>RELEASED[y].includes(key)))||0;
// Wheel radius from the tyre size: rim radius plus the sidewall (width × aspect ratio).
export function wheelRadius(size,rim){
 const m=/(\d+)\/(\d+)/.exec(size);if(!m)return .32;
 return rim*.0254/2+Number(m[1])/1000*Number(m[2])/100;
}
