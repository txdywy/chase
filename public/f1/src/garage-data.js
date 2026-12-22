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
  key:'f40',code:'F40',name:'法拉利 F40',short:'F40',make:'Ferrari',year:1987,
  engine:'2.9 L 双涡轮 V8',layout:'中置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.32,
  ps:478,kw:352,nm:577,kg:1254,zero100:4.7,vmax:321,rpm:{torque:[4000,4000],power:[7000,7000]},
  // (No reliable published ratios for the five-speed box: spaced so fifth meets peak power at vmax.)
  ratios:null,
  dims:{length:4.358,width:1.97,height:1.124,wheelbase:2.45,trackF:1.594,trackR:1.606},
  tyres:{front:'245/40 ZR17',rear:'335/35 ZR17',rimF:17,rimR:17},
  est:{lat:1.0,brake:1.05,down:0,redline:7750,front:.42,lag:.5,boost:2800,spool:.5},
  paint:'#c4121a',trim:'#15161a',wheel:'#d9dbe0',
  sources:[
   ['Wikipedia: Ferrari F40（发动机、功率 7000 rpm、扭矩 4000 rpm、整备质量、0–100 实测 4.7 s、极速）','https://en.wikipedia.org/wiki/Ferrari_F40'],
   ['auto motor und sport：Ferrari F40 技术数据（长 4358 mm、宽、高、轴距、扭矩）','https://www.auto-motor-und-sport.de/oldtimer/ferrari-f40-im-fahrbericht-den-teufel-im-leib/technische-daten/'],
   ['Ultimate Specs: Ferrari F40（长 4358 mm、前后轮距、轮胎）','https://www.ultimatespecs.com/car-specs/Ferrari/17162/Ferrari-F40-.html'],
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
  key:'22b',code:'22B',name:'斯巴鲁 Impreza 22B STi',short:'22B',make:'Subaru',year:1998,
  engine:'2.2 L 涡轮水平对置四缸',layout:'前置四驱',gearbox:'5 速手动',drive:'AWD',gears:5,shift:.3,
  ps:280,kw:206,nm:363,kg:1270,zero100:5.3,vmax:241,rpm:{torque:[3200,3200],power:[6000,6000]},
  // (Final drive 4.444 from the STi 22B data sheet; another reference gives 3.416, which would leave
  // fifth far short of its revs at the 241 km/h top speed.)
  ratios:{gears:[3.083,2.062,1.545,1.151,.825],final:4.444},
  dims:{length:4.365,width:1.77,height:1.39,wheelbase:2.52,trackF:1.48,trackR:1.5},
  tyres:{front:'235/40 R17',rear:'235/40 R17',rimF:17,rimR:17},
  est:{lat:1.0,brake:1.05,down:0,redline:7900,front:.6,lag:.6,boost:2600,spool:.32},
  paint:'#1f4fa8',trim:'#121316',wheel:'#c9a54a',
  sources:[
   ['supercars.net: 1998 Subaru Impreza WRX STi 22B（功率 6000 rpm、尺寸、轮距、五挡齿比、轮胎）','https://www.supercars.net/blog/1998-subaru-impreza-wrx-sti-22b'],
   ['Impreza 22B 技术资料页（扭矩 3200 rpm、主减速比 4.444、整备质量）','https://www.oocities.org/scooby22b2000/techspec.html'],
   ['evo：Subaru Impreza 22B STi（0–100 5.3 s、极速 150 mph、整备质量）','https://www.evo.co.uk/subaru/impreza/207472/subaru-impreza-22b-sti-1998-a-rally-inspired-icon'],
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
];
// Wheel radius from the tyre size: rim radius plus the sidewall (width × aspect ratio).
export function wheelRadius(size,rim){
 const m=/(\d+)\/(\d+)/.exec(size);if(!m)return .32;
 return rim*.0254/2+Number(m[1])/1000*Number(m[2])/100;
}
