// 名车车库: real road cars, with the published figures they are built and tuned from.
// Every number marked `src` comes from the listed sources (manufacturer or a reference that cites
// one). Grip and braking are not published as single figures, so `est` holds our own estimates
// for the car's era and tyres (and the rev limit, for the engine sound and rev bar); the garage labels them 估算. Names are used to say which car this is;
// no badges, logos or artwork are reproduced.
export const ROAD_CARS=[
 {
  key:'f40',code:'F40',name:'法拉利 F40',short:'F40',make:'Ferrari',year:1987,
  engine:'2.9 L 双涡轮 V8',layout:'中置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.32,
  ps:478,kw:352,nm:577,kg:1254,zero100:4.7,vmax:321,
  dims:{length:4.358,width:1.97,height:1.124,wheelbase:2.45,trackF:1.594,trackR:1.606},
  tyres:{front:'245/40 ZR17',rear:'335/35 ZR17',rimF:17,rimR:17},
  est:{lat:1.0,brake:1.05,down:0,redline:7750},
  paint:'#c4121a',trim:'#15161a',wheel:'#d9dbe0',
  sources:[
   ['Wikipedia: Ferrari F40（发动机、功率、扭矩、整备质量、0–100 实测 4.7 s、极速、尺寸）','https://en.wikipedia.org/wiki/Ferrari_F40'],
  ],
 },
 {
  key:'quattro',code:'QUA',name:'奥迪 quattro',short:'quattro',make:'Audi',year:1980,
  engine:'2.1 L 涡轮直列五缸',layout:'前置四驱',gearbox:'5 速手动',drive:'AWD',gears:5,shift:.38,
  ps:200,kw:147,nm:285,kg:1300,zero100:7.1,vmax:222,
  // The sources give no track widths for the quattro; 1.42 / 1.46 m are read off the body width.
  dims:{length:4.404,width:1.722,height:1.346,wheelbase:2.524,trackF:1.42,trackR:1.46},
  tyres:{front:'205/60 R15',rear:'205/60 R15',rimF:15,rimR:15},
  est:{lat:.82,brake:.95,down:0,redline:6500},
  paint:'#e9e6dc',trim:'#17181b',wheel:'#c9ccd2',
  sources:[
   ['Wikipedia: Audi Quattro（1980 款，发动机、功率、0–100、极速、尺寸）','https://en.wikipedia.org/wiki/Audi_Quattro'],
   ['Ultimate Specs: Audi Quattro（扭矩、整备质量 1300 kg）','https://www.ultimatespecs.com/car-specs/Audi/221/Audi-Quattro-.html'],
  ],
 },
 {
  key:'22b',code:'22B',name:'斯巴鲁 Impreza 22B STi',short:'22B',make:'Subaru',year:1998,
  engine:'2.2 L 涡轮水平对置四缸',layout:'前置四驱',gearbox:'5 速手动',drive:'AWD',gears:5,shift:.3,
  ps:280,kw:206,nm:363,kg:1270,zero100:5.3,vmax:241,
  dims:{length:4.365,width:1.77,height:1.39,wheelbase:2.52,trackF:1.48,trackR:1.5},
  tyres:{front:'235/40 R17',rear:'235/40 R17',rimF:17,rimR:17},
  est:{lat:1.0,brake:1.05,down:0,redline:7500},
  paint:'#1f4fa8',trim:'#121316',wheel:'#c9a54a',
  sources:[
   ['STI 官方：IMPREZA 22B-STi Version（发动机、功率、扭矩、尺寸、轮距、轮胎）','https://www.sti.jp/en/roadcars/1998/impreza-22b.html'],
   ['evo：Subaru Impreza 22B STi（0–100 5.3 s、极速 150 mph、整备质量）','https://www.evo.co.uk/subaru/impreza/207472/subaru-impreza-22b-sti-1998-a-rally-inspired-icon'],
  ],
 },
 {
  key:'amg',code:'AMG',name:'梅赛德斯-AMG GT Black Series',short:'AMG GT BS',make:'Mercedes-AMG',year:2021,
  engine:'4.0 L 双涡轮 V8',layout:'前中置后驱',gearbox:'7 速双离合',drive:'RWD',gears:7,shift:.08,
  ps:730,kw:537,nm:800,kg:1640,zero100:3.2,vmax:325,
  dims:{length:4.604,width:2.023,height:1.28,wheelbase:2.634,trackF:1.694,trackR:1.694},
  tyres:{front:'285/35 ZR19',rear:'335/30 ZR20',rimF:19,rimR:20},
  // Mercedes-AMG quotes "well over 400 kg" of downforce at 250 km/h with the wing in its race setting.
  est:{lat:1.25,brake:1.3,down:400,downAt:250,redline:7200},
  paint:'#d9661f',trim:'#121316',wheel:'#2b2d31',
  sources:[
   ['Mercedes-Benz USA 新闻资料：2021 AMG GT Black Series 规格（功率、扭矩、整备质量、尺寸、轮胎、极速）','https://media.mbusa.com/releases/release-35650297d856e41f18a057160c0993ce-2021-mercedes-amg-gt-black-series-specifications'],
   ['Mercedes-Benz Canada 新闻资料：The new Mercedes-AMG GT Black Series（0–100 3.2 s、极速 325 km/h、下压力）','https://media.mercedes-benz.ca/releases/release-97ed16fa779e41ce1c8368df0d0728c7-the-new-mercedes-amg-gt-black-series'],
  ],
 },
];
// Wheel radius from the tyre size: rim radius plus the sidewall (width × aspect ratio).
export function wheelRadius(size,rim){
 const m=/(\d+)\/(\d+)/.exec(size);if(!m)return .32;
 return rim*.0254/2+Number(m[1])/1000*Number(m[2])/100;
}
