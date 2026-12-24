// Physical 2000–2001 collector editions. 23400 is a separate casting release,
// not the 16742 blue/white set component or a simulated finish.
import {CARS as DONOR} from './road100-early-b-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const viper=DONOR.find(c=>c.id===2010);
const stock=(id,sku,release,name,short,make,year,paint,trim,W,dims,ty,perf,refs,open=null)=>{
 const [ps,nm,kg,zero100,vmax,redline,gears]=perf,[length,width,height,wheelbase,trackF,trackR]=dims,[front,rear,rimF,rimR]=ty;
 return {id,key:'100-'+sku,code:'H'+(id-2000).toString(36).toUpperCase(),sku,physicalSku:sku,physicalEdition:release+'-'+sku+'-'+short.toLowerCase().replace(/[^a-z0-9]+/g,'-'),hundredReleaseYear:release,series:'100% 限定',name:name+' · 100%',short,make,year,collection:'HOT WHEELS 100% / '+release+' / '+sku,estimated:true,engine:(id===2070?'3.6 L Flathead V8':id===2072?'机械增压 V8':'V8')+' · 模拟估算',layout:'前置后驱',gearbox:'模拟 '+gears+' 速',drive:'RWD',gears,shift:.28,ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,rpm:{torque:[Math.round(redline*.58),Math.round(redline*.58)],power:[Math.round(redline*.88),Math.round(redline*.88)]},ratios:null,dims:{length,width,height,wheelbase,trackF,trackR},tyres:{front,rear,rimF,rimR},est:{lat:id===2071?.83:.89,brake:id===2071?.82:.90,down:0,downAt:250,redline,front:.54},paint,trim,wheel:W,castingLengthMm:refs.mm,photoProportions:{wheelbase:wheelbase/length,height:height/length,method:'photographic estimate checked to physical casting proportions'},sources:refs.urls.map(u=>['实体 SKU 照片及目录',u]),...(open?{open}:{})};
};
const hood={name:['开机盖','关机盖'],view:1,angle:1.02,shot:{a:.62,R:7.2,h:3.0,y:.82,z:-.6}};
const extra=[
 stock(2068,"22052",2000,"1955 Chevrolet Bel Air","55 Bel Air","Chevrolet",1955,"#642580","#f4eee6","#d2d2cf",[5.02, 1.95, 1.55, 2.91, 1.53, 1.53],["205/75 R15", "215/70 R15", 15, 15],[240, 405, 1550, 9, 180, 5600, 3],{"mm": 78, "urls": ["https://www.hwcgarage.com/en/vehicle/55-chevy-bel-air-2000-violet-22052", "https://www.southtexasdiecast.com/hwguide/hwbox.html", "https://hwcollectorsnews.com/1955-chevy-bel-air-78mm-1998/", "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9028/01_ac62d713-e6dd-4557-a0e0-f8d3f211f40d.webp", "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9031/02_8a9dfa13-67b6-4365-bda5-5b754da7485f.webp", "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9036/03_7854de4d-41a8-4058-8e93-e6f43464336e.webp", "https://southtexasdiecast.com/hwguide/images/hwbox/22052.jpg"]},hood),
 stock(2070,"26787",2000,"1934 Ford Convertible","34 Ford Convertible","Ford",1934,"#d82e25","#d9c49e","#2e2c2a",[4.56, 1.78, 1.42, 2.84, 1.4, 1.43],["195/75 R15", "205/70 R15", 15, 15],[145, 280, 1260, 11.5, 160, 4500, 3],{"mm": 71, "urls": ["https://www.hwcgarage.com/en/vehicle/34-ford-convertible-2000-rouge-26787", "https://www.southtexasdiecast.com/hwguide/hwbox.html", "https://hwcollectorsnews.com/34-ford-convertible-71mm-1998/", "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/13298/01_46377e09-ba87-443c-8400-bc95174af6c3.webp", "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/13300/02_0e11a269-5f68-4bb8-b62d-51519f6af40c.webp", "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/13301/03_c8e79e23-e9e6-4c64-8431-2be8e77c10eb.webp", "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/13302/04_7d7030f2-f4e4-4529-844e-94a9de7dd19c.webp", "https://southtexasdiecast.com/hwguide/images/hwbox/26787.jpg"]}),
 stock(2071,"26788",2000,"1956 Ford Pickup","56 Ford Pickup","Ford",1956,"#67277e","#67457a","#d4d4d0",[4.85, 1.98, 1.79, 2.78, 1.51, 1.5],["215/70 R15", "235/65 R15", 15, 15],[220, 390, 1670, 10, 178, 5500, 3],{"mm": 73, "urls": ["https://www.hwcgarage.com/en/vehicle/56-ford-pickup-2000-violet-26788", "https://www.southtexasdiecast.com/hwguide/hwbox.html", "https://hwcollectorsnews.com/1956-ford-pickup-73mm-2000/", "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/13507/01_6f535f4a-d630-4430-ae96-cab4b40548a3.webp", "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/13511/02_54682518-332e-4ce7-8d90-e24054fb79e0.webp", "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/13514/03_7c42c582-f0f1-4d00-aeb8-fdb6361e2789.webp", "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/13516/04_a6e1ae53-2d4a-44d5-b6cc-656acf58ae8e.webp", "https://southtexasdiecast.com/hwguide/images/hwbox/26788.jpg"]},hood),
 stock(2072,"29705",2001,"1956 Chevrolet 210 Sedan","56 Chevy 210","Chevrolet",1956,"#55c8d9","#e7e5e0","#d2d2cf",[5.05, 1.95, 1.49, 2.9, 1.54, 1.56],["205/75 R15", "235/65 R15", 15, 15],[350, 525, 1500, 6.2, 215, 6100, 4],{"mm": 75, "urls": ["https://www.hwcgarage.com/en/vehicle/56-chevy-210-sedan-2001-bleu-29705", "https://www.southtexasdiecast.com/hwguide/hwbox.html", "https://hwcollectorsnews.com/56-chevy-210-2-door-sedan-75mm-1999/", "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/12554/01_345d55c6-5f58-4c4d-a53b-4fdb25db2ab8.webp", "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/12557/02_789b3325-bca8-45c3-8b55-792badf67ee6.webp", "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/12562/03_9ad87db8-d90e-433f-9aa4-84e0aa592a7b.webp", "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/12564/04_82b65454-c5a0-4431-bb78-84ffba326f54.webp", "https://southtexasdiecast.com/hwguide/images/hwbox/29705.jpg"]},hood),
];
export const CARS=[...extra,{...viper,id:2069,key:'100-viper-23400',code:'H1X',sku:'23400',physicalSku:'23400',physicalEdition:'2000-23400-dodge-viper-gts-red-white-blue',hundredReleaseYear:2000,collection:'HOT WHEELS 100% / 2000 / 23400 · 红白蓝三色',paint:'#d72029',trim:'#202020',wheel:'#dededb',castingLengthMm:75,sources:[
 ['实体 23400 左侧正红、中央白、右侧深蓝照片','https://www.hwcgarage.com/en/vehicle/dodge-viper-gts-2000-rouge-23400'],
 ['实体正面左视','https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/14078/01_9299b727-9bc9-4276-b795-6681f4dfe428.webp'],
 ['实体后视三色分区','https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/14079/02_da8ee3bb-cf1d-4469-8175-e092772badab.webp'],
 ['75mm 实体目录与开盖证据','https://hwcollectorsnews.com/dodge-viper-gts-75mm-1997/'],
 ['同模具 16742 只用作前翻罩壳铰链依据','https://southtexasdiecast.com/hwguide/images/hwset/16742.jpg'],
 ['实体独立发售盒号','https://www.southtexasdiecast.com/hwguide/hwbox.html']
]},
 {id:2073,key:'100-cobra-54656',code:'H21',sku:'54656',physicalSku:'54656',physicalEdition:'2001-54656-shelby-cobra-427-sc-silver-blue',hundredReleaseYear:2001,series:'100% 限定',name:'Shelby Cobra 427 S/C · 100%',short:'Cobra 427 S/C',make:'Shelby',year:1965,collection:'HOT WHEELS 100% / 2001 / 54656 · 银蓝双条',estimated:true,engine:'7.0 L V8 · 模拟估算',layout:'前置后驱',gearbox:'4 速手动（模拟）',drive:'RWD',gears:4,shift:.30,ps:416,kw:306,nm:626,kg:1035,zero100:4.6,vmax:265,rpm:{torque:[2800,2800],power:[5600,5600]},ratios:{gears:[2.20,1.66,1.31,1.00],final:3.03,estimated:true},dims:{length:4.045,width:1.727,height:1.245,wheelbase:2.40,trackF:1.397,trackR:1.395},tyres:{front:'235/60 R15',rear:'255/55 R15',rimF:15,rimR:15},est:{lat:.98,brake:.98,down:0,redline:6500,front:.48},paint:'#c0c1c2',trim:'#1a1a1c',wheel:'#d5d5d3',castingLengthMm:63,photoProportions:{wheelbase:.61,height:.30,method:'exact physical oblique photos, approximate'},open:{name:['开机盖','关机盖'],view:2,angle:-.86,shot:{a:-Math.PI/2+.20,R:5.8,h:2.95,y:.74,z:-.45}},sources:[
  ['54656 实体三视角，银漆蓝双条、白色侧排气、单驾驶位镀铬防滚架','https://www.hwcgarage.com/en/vehicle/shelby-cobra-427-sc-hw-collectibles-2001-argent-54656'],
  ['实体目录与开盖证据','https://hwcollectorsnews.com/shelby-cobra-replica-427-s-c-63mm-1999/'],
  ['实体照片与开盖条件','https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/17150/01_dbec33ff-13b8-4901-ad8d-67e10dc974ba.webp'],['实体照片与开盖条件','https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/17155/02_ce195eee-094e-42e8-b1c9-596fc870e43b.webp'],['实体照片与开盖条件','https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/17159/03_4b204abf-1da9-440e-a23c-4e5521b4df03.webp'],['实体照片与开盖条件','https://southtexasdiecast.com/hwguide/images/hwbox/54656.jpg'],
  ['Mattel 官方 SKU','https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=25']
 ]}
];
export const PAINT={
 ...Object.fromEntries(extra.map(c=>[c.key,{id:c.id,number:'HW100-'+c.id,atlas:{half:Math.max(2.4,c.dims.length*.56),y:Math.min(1,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:c.short+' · 实体原版',ink:c.paint,paint:c.paint,coat:idCoat([2068,2071].includes(c.id)?'metalflake':'enamel'),art:1},{name:c.short+' · 原色净漆（模拟）',ink:c.paint,paint:c.paint,coat:idCoat('enamel')},{name:c.short+' · 石墨（模拟）',ink:'#2c3036',paint:'#2c3036',coat:idCoat('metalflake')}]}])),
 '100-viper-23400':{id:2069,number:'HW100-2069',finishes:[
 {name:'Dodge Viper GTS · 红白蓝实体原版',ink:'#d72029',paint:'#d72029',coat:idCoat('enamel'),art:1},
 {name:'Dodge Viper GTS · 原红净漆（模拟）',ink:'#d72029',paint:'#d72029',coat:idCoat('enamel')},
 {name:'Dodge Viper GTS 23400 · 石墨（模拟）',ink:'#2c3036',paint:'#2c3036',coat:idCoat('metalflake')}
 ]},
 '100-cobra-54656':{id:2073,number:'HW100-2073',finishes:[{name:'Cobra 427 S/C · 银蓝双条实体原版',ink:'#c0c1c2',paint:'#c0c1c2',coat:idCoat('metalflake'),art:1},{name:'Cobra 427 S/C · 银净漆（模拟）',ink:'#c0c1c2',paint:'#c0c1c2',coat:idCoat('metalflake')},{name:'Cobra 427 S/C · 石墨（模拟）',ink:'#2c3036',paint:'#2c3036',coat:idCoat('metalflake')}] }
};
// Tricolor is a true continuous paint partition in roadfinish, sampled in
// rest-space across nose/roof/rear and moving clamshell, not a mirrored decal.
const flame=(a,z,y,len,h,col)=>{
 a.fill(col,[z,y-h],[z+len*.20,y-h*.80,z+len*.40,y+h*.42,z+len*.65,y+h*.22],[z+len*.88,y+h*.08,z+len*.97,y+.016,z+len,y],[z+len*.81,y+h*.05,z+len*.49,y+h*.62,z+len*.30,y+h],[z,y+h]);
};
export const ART={
 '100-viper-23400':[()=>{}],'100-cobra-54656':[()=>{}],
 '100-22052':[a=>{const Z=d=>d-.99-2.91/2;
  a.both(()=>{for(let j=0;j<5;j++){const z=Z(1.03)+(j%2)*.06,y=.34+j*.115,len=1.88+(j%3)*.22;flame(a,z,y,len,.068,'#f8d11b');flame(a,z+.025,y,len*.94,.050,'#f47d1e');flame(a,z+.14,y,len*.72,.031,'#da3d21');}});
  a.top(()=>{for(let j=0;j<7;j++){const x=-.77+j*.25,z=Z(.45)+(j%2)*.08;flame(a,z,x,1.25+(j%3)*.10,.10,'#f4c725');flame(a,z+.028,x,1.21,.074,'#df6e25');flame(a,z+.14,x,.90,.047,'#d74020');}});
 }],
 '100-26787':[()=>{}],
 '100-26788':[a=>{const Z=d=>d-.78-2.78/2;
   a.both(()=>{for(let j=0;j<5;j++){const z=Z(1.10),y=.35+j*.135,len=.96+(j%3)*.22;flame(a,z,y,len,.079,'#254a8b');flame(a,z+.018,y,len*.95,.057,'#ff9e27');flame(a,z+.035,y,len*.75,.029,'#f9c516');}});
   a.top(()=>{for(let j=0;j<6;j++){const x=-.67+j*.267;flame(a,Z(.36),x,.92+(j%2)*.16,.119,'#28529b');flame(a,Z(.38),x,.83,.09,'#f68c22');flame(a,Z(.47),x,.70,.045,'#f8c91a');}});
 }],
 '100-29705':[()=>{}]
};
