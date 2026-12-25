// 2003 Black Box: seven independently source-verified physical releases.
import {idCoat} from './roadid-tools.js?v=1';
import {CARS as LB} from './road100-late-b-data.js?v=1';
import {CARS as ME} from './road100-mid-e-data.js?v=1';
import {CARS as LD} from './road100-late-d-data.js?v=1';
import {CARS as MG} from './road100-mid-g-data.js?v=1';
const rows=[
  {
    "id": 2390,
    "key": "100-57347",
    "sku": "57347",
    "name": "1949 Mercury Lime Flames",
    "paint": "#76dc40",
    "trim": "#212125",
    "mm": 80,
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/49-merc-2003-vert-57347",
      "https://southtexasdiecast.com/hwguide/images/hwbox/57347.jpg",
      "https://hwcollectorsnews.com/1949-mercury-80mm-1996/",
      "https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=29"
    ]
  },
  {
    "id": 2391,
    "key": "100-57348",
    "sku": "57348",
    "name": "Shelby Series 1 Blue",
    "paint": "#376ec3",
    "trim": "#202123",
    "mm": 70,
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/shelby-series-1-2003-bleu-57348",
      "https://southtexasdiecast.com/hwguide/images/hwbox/57348.jpg",
      "https://hwcollectorsnews.com/shelby-series-1-70mm-2002/",
      "https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=29"
    ]
  },
  {
    "id": 2392,
    "key": "100-57349",
    "sku": "57349",
    "name": "1932 Ford Pickup Elwoods Garage",
    "paint": "#86837b",
    "trim": "#e7e4db",
    "mm": 50,
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/32-ford-pickup-2003-gris-57349",
      "https://southtexasdiecast.com/hwguide/images/hwbox/57349.jpg",
      "https://hwcollectorsnews.com/32-ford-pickup-50mm-2002/",
      "https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=29"
    ]
  },
  {
    "id": 2393,
    "key": "100-57350",
    "sku": "57350",
    "name": "1956 Chevrolet 210 Aqua #56",
    "paint": "#157fa5",
    "trim": "#d1b88c",
    "mm": 75,
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/56-chevy-210-sedan-2003-bleu-57350",
      "https://southtexasdiecast.com/hwguide/images/hwbox/57350.jpg",
      "https://hwcollectorsnews.com/56-chevy-210-2-door-sedan-75mm-1999/",
      "https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=29"
    ]
  },
  {
    "id": 2394,
    "key": "100-57351",
    "sku": "57351",
    "name": "1969 Pro Street Camaro Red",
    "paint": "#db3025",
    "trim": "#242327",
    "mm": 72,
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/1969-pro-street-camaro-2003-rouge-57351",
      "https://southtexasdiecast.com/hwguide/images/hwbox/57351.jpg",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/18869/01_614b08a6-346d-42a2-a34b-dbe8e00462af.webp",
      "https://hwcollectorsnews.com/pro-street-camaro-72mm-2000/",
      "https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=29"
    ]
  },
  {
    "id": 2395,
    "key": "100-57352",
    "sku": "57352",
    "name": "1967 Shelby GT500 Red",
    "paint": "#aa1e28",
    "trim": "#202123",
    "mm": 70,
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/67-shelby-gt500-2003-rouge-57352",
      "https://southtexasdiecast.com/hwguide/images/hwbox/57352.jpg",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/19851/01_e3643d56-c2ee-46fc-8b46-2eb86e03122d.webp",
      "https://hwcollectorsnews.com/67-mustang-gt500-70mm-2000/",
      "https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=29"
    ]
  },
  {
    "id": 2396,
    "key": "100-b5339",
    "sku": "B5339",
    "name": "Ford Focus Hot Wheels Yellow Black",
    "paint": "#eac322",
    "trim": "#232327",
    "mm": 62,
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/hot-wheels-ford-focus-2003-noir-b5339",
      "https://southtexasdiecast.com/hwguide/images/hwbox/B5339.jpg",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/19166/01_041ab14f-dd63-4525-a3a7-f631327215e1.webp",
      "https://hwcollectorsnews.com/ford-focus-62mm-2002/",
      "https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=29"
    ]
  }
];
const spec=(make,year,dims,tyres,engine,ps,nm,kg,zero100,vmax,redline,cda)=>({make,year,dims:{length:dims[0],width:dims[1],height:dims[2],wheelbase:dims[3],trackF:dims[4],trackR:dims[5]},tyres:{front:tyres[0],rear:tyres[1],rimF:tyres[2],rimR:tyres[3]},engine,ps,nm,kw:Math.round(ps*.7355),kg,zero100,vmax,rpm:{torque:[Math.round(redline*.55),Math.round(redline*.65)],power:[Math.round(redline*.82),Math.round(redline*.90)]},est:{lat:.90,brake:.89,down:0,downAt:230,redline,front:.52,cda},layout:'前置后驱',drive:'RWD',gears:4,gearbox:'模拟 4 速',shift:.27,ratios:null});
const shelby={...spec('Shelby',1999,[4.29,1.93,1.19,2.44,1.58,1.58],['255/45 R18','295/40 R18',18,18],'4.0 L V8 · 模拟估算',324,390,1225,4.6,273,6900,.65),open:{name:['开机盖','合机盖'],view:1,angle:-1.02,shot:{a:1.12,R:9.4,h:3.2,y:1.01,z:-.40}}};
const pickup=spec('Ford',1932,[3.72,1.68,1.67,2.62,1.30,1.35],['165/70 R15','255/65 R15',15,15],'机械增压 V8 · 模拟估算',380,560,1100,5.2,220,6200,.93);
const specs=[LB.find(c=>c.id===2607),shelby,pickup,ME.find(c=>c.id===2225),LD.find(c=>c.id===2623),ME.find(c=>c.id===2228),MG.find(c=>c.id===2245)];
export const CARS=rows.map((r,i)=>{const {open,...d}=specs[i];return {...d,...([1,3,4,5,6].includes(i)?{open}:{}),id:r.id,key:r.key,name:r.name+' · 100%',short:r.name,code:'X'+(r.id-2300).toString(36).toUpperCase().padStart(2,'0'),sku:r.sku,physicalSku:r.sku,physicalEdition:'2003-'+r.key.slice(4),hundredReleaseYear:2003,series:'100% 限定',collection:'HOT WHEELS 100% / 2003 Black Box Cool Collectibles / '+r.sku,estimated:true,paint:r.paint,trim:r.trim,wheel:i===2?'#d82922':i===6?'#f3ce00':'#dad8d3',castingLengthMm:r.mm,sources:[...new Set(r.refs)].map(u=>['实体版次及照片',u])};});
export const PAINT=Object.fromEntries(rows.map((r,i)=>{const c=CARS[i];return [r.key,{id:r.id,number:'HW100-'+r.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.32},finishes:[{name:r.name+' '+r.sku+' · 实体原版',ink:r.paint,paint:r.paint,coat:i===3?[.055,.45,.18,0]:i===2?[-1,.53,.14,0]:idCoat([1,5].includes(i)?'metalflake':'enamel'),art:1},{name:r.name+' · 原色净漆（模拟）',ink:r.paint,paint:r.paint,coat:idCoat('enamel')},{name:r.name+' · 石墨（模拟）',ink:'#2b2d32',paint:'#2b2d32',coat:idCoat('metalflake')}]}];}));
const W='#f4f1df',K='#18191d',S='#ced0d0',Y='#edcf2b',R='#d64524',O='#ee8827',B='#285c9c';const z=(d,f,w)=>d-f-w/2;
function flame(a,q,y,x,end,fill,edge){let p=[],n=[];for(let j=0;j<=24;j++){let t=j/24,d=x+(end-x)*t,y0=y+.035*Math.sin(t*Math.PI*4)*Math.sin(t*Math.PI),w=(.033+.063*Math.sin(t*Math.PI*4)**2)*(1-t)+.013;p.push([q(d),y0+w]);n.unshift([q(d),y0-w]);}a.fill(edge,...p,...n);p=p.map(([d,h])=>[d,y+(h-y)*.72]);n=n.map(([d,h])=>[d,y+(h-y)*.72]);a.fill(fill,...p,...n);}
function merc(a){const q=d=>z(d,1.04,3.0);a.both(()=>{a.fill(Y,[q(0),.18],[q(1.35),.18],[q(1.20),.86],[q(0),.90]);for(let i=0;i<5;i++)flame(a,q,.28+i*.11,.50+i*.08,4.18-i*.38,i%2?O:Y,R);});a.top(()=>{a.fill(Y,[q(0),-.84],[q(.57),-.84],[q(.47),.83],[q(0),.83]);for(let i=0;i<4;i++)flame(a,q,-.40+i*.26,.08,2.08-i*.12,Y,R);});}
function stripe(a,q,color,front,back,w){a.top(()=>{for(const x of [-.17,.17])a.fill(color,[q(front),x-w],[q(back),x-w],[q(back),x+w],[q(front),x+w]);});}
function series(a){const q=d=>z(d,.91,2.44);stripe(a,q,S,.08,4.20,.09);}
function pick(a){const q=d=>z(d,.47,2.62);a.both(()=>{let d=q(1.94),y=.64;a.fill(K,...Array.from({length:24},(_,j)=>[d+.27*Math.cos(j*Math.PI/12),y+.21*Math.sin(j*Math.PI/12)]));for(let j=0;j<4;j++)for(let k=0;k<4;k++)if((j+k)%2===0)a.fill(W,[d-.20+j*.1,y-.16+k*.08],[d-.10+j*.1,y-.16+k*.08],[d-.10+j*.1,y-.08+k*.08],[d-.20+j*.1,y-.08+k*.08]);a.word('ELWOODS',d,y+.17,.096,R,{squash:.7});a.word('GARAGE',d,y,.105,Y,{slant:1,squash:.83});});}
function chevy(a){const q=d=>z(d,.99,2.9);a.both(()=>{a.line(S,.026,[q(.13),.74],[q(2.18),.73],[q(2.33),.66],[q(2.80),.56],[q(4.75),.56]);a.word('56',q(2.5),.57,.27,K);a.word('56',q(2.5),.57,.23,Y);for(let j=0;j<3;j++)a.word(['B/GS','RACING','HOT ROD'][j],q(3.63),.43+j*.08,.060,j%2?W:R,{squash:.70});});}
function cam(a){const q=d=>z(d,.83,2.73);stripe(a,q,K,.06,1.62,.16);stripe(a,q,K,3.47,4.57,.16);}
function gt(a){const q=d=>z(d,.94,2.75);stripe(a,q,W,.07,4.62,.15);a.both(()=>{a.line(W,.064,[q(1.35),.33],[q(3.78),.33]);a.word('G.T.500',q(2.21),.33,.074,K);});}
function focus(a){const q=d=>z(d,.85,2.62);a.both(()=>{a.fill(K,[q(2.0),.18],[q(4.15),.19],[q(4.15),.93],[q(3.30),.99],[q(2.1),.73]);for(let i=0;i<4;i++)flame(a,q,.34+i*.12,.45+i*.13,4.15-i*.25,i%2?Y:O,R);a.fill(W,[q(1.30),.57],[q(1.54),.76],[q(1.92),.79],[q(2.45),.75],[q(2.95),.60],[q(2.64),.51],[q(2.04),.50],[q(1.62),.52]);a.word('HOT WHEELS',q(2.16),.65,.19,B,{slant:1,squash:.77});});a.top(()=>{a.fill(K,[q(.08),-.71],[q(1.38),-.63],[q(1.38),.63],[q(.08),.71]);for(let i=0;i<4;i++)flame(a,q,-.38+i*.25,.11,1.37-i*.12,O,R);a.word('HOT WHEELS',q(.70),0,.17,B,{turn:Math.PI/2,squash:.70});a.fill(K,[q(1.66),-.65],[q(3.40),-.65],[q(3.40),.65],[q(1.66),.65]);a.fill(W,[q(1.85),-.43],[q(2.72),-.43],[q(2.72),.43],[q(1.85),.43]);a.word('PPG',q(2.10),0,.16,K);});a.tail(()=>a.fill(K,[-.95,.10],[.95,.10],[.95,1.40],[-.95,1.40]));}
export const ART=Object.fromEntries(rows.map((r,i)=>[r.key,[[merc,series,pick,chevy,cam,gt,focus][i]]]));
