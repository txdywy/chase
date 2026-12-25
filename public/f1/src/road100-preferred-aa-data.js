// Original 2002 AMBR/Route66/Psychedelic Relics physical editions, not digital castings.
import {idCoat} from './roadid-tools.js?v=1';
import {CARS as MA} from './road100-mid-a-data.js?v=1';
import {CARS as X} from './road100-preferred-x-data.js?v=1';
import {CARS as W,ART as WA} from './road100-preferred-w-data.js?v=1';
import {CARS as EF,ART as EFA} from './road100-early-f-data.js?v=1';
const rows=[
  {
    "id": 2409,
    "key": "100-53815-red-baron",
    "name": "Red Baron",
    "sku": "53815",
    "paint": "#c52c26",
    "trim": "#222326",
    "mm": 48,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/red-baron-2002-rouge-53815",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/124282/01_e128e92e-9d62-45fa-83a3-46c6fe51e07a.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53815.jpg",
      "https://hwcollectorsnews.com/red-baron-48mm-2002/"
    ]
  },
  {
    "id": 2410,
    "key": "100-53815-twin-mill",
    "name": "Twin Mill Orange",
    "sku": "53815",
    "paint": "#f8771b",
    "trim": "#ee7027",
    "mm": 80,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/twin-mill-2002-orange-53815",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/124756/01_58020531-0934-4a68-93f7-0b443f396754.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53815.jpg",
      "https://hwcollectorsnews.com/twin-mill-80mm-1998/"
    ]
  },
  {
    "id": 2411,
    "key": "100-53820-blown-ford",
    "name": "1934 Ford Hot Rod Purple",
    "sku": "53820",
    "paint": "#64217e",
    "trim": "#222326",
    "mm": 65,
    "refs": [
      "https://southtexasdiecast.com/hwguide/blown34ford.html",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://southtexasdiecast.com/hwguide/images/hwset/53820.jpg",
      "https://southtexasdiecast.com/hwguide/images/hwset/53820.jpg",
      "https://hwcollectorsnews.com/34-ford-hot-rod-coupe-65mm-2000/"
    ]
  },
  {
    "id": 2412,
    "key": "100-53820-camaro",
    "name": "1969 Pro Street Camaro White Stripes",
    "sku": "53820",
    "paint": "#d92722",
    "trim": "#222326",
    "mm": 72,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/1969-pro-street-camaro-2002-rouge-53820",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/16282/01_36df77c2-ca2a-4d58-87fa-aeee82c77503.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53820.jpg",
      "https://southtexasdiecast.com/hwguide/prostreetcamaro.html"
    ]
  },
  {
    "id": 2413,
    "key": "100-53825-0032",
    "name": "0032 Roadster Black",
    "sku": "53825",
    "paint": "#161719",
    "trim": "#885b3c",
    "mm": 63,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/0032-roadster-2002-noir-53825",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/16110/01_fba88777-8100-4838-881d-ae958ca1d3ac.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53825.jpg",
      "https://hwcollectorsnews.com/0032-roadster-63mm-2002/"
    ]
  },
  {
    "id": 2414,
    "key": "100-53825-ala-kart",
    "name": "1929 Ala Kart Metallic White",
    "sku": "53825",
    "paint": "#e8e5dd",
    "trim": "#eee9e0",
    "mm": 62,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/ala-kart-2002-blanc-53825",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/16378/01_9b14eaa2-06e3-4023-a544-6857c9f82b2d.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53825.jpg",
      "https://hwcollectorsnews.com/ala-kart-62mm-1997/"
    ]
  }
];
const spec=(make,year,d,ty,ps,nm,kg,zero100,vmax,redline,engine)=>({make,year,dims:{length:d[0],width:d[1],height:d[2],wheelbase:d[3],trackF:d[4],trackR:d[5]},tyres:{front:ty[0],rear:ty[1],rimF:ty[2],rimR:ty[3]},engine,ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,rpm:{torque:[Math.round(redline*.54),Math.round(redline*.65)],power:[Math.round(redline*.83),Math.round(redline*.90)]},layout:'前中置后驱',drive:'RWD',gears:4,gearbox:'模拟 4 速',shift:.25,ratios:null,est:{lat:.87,brake:.89,down:0,front:.53,downAt:230,redline}});
const baron=spec('Tom Daniel',1969,[3.28,1.72,1.73,2.25,1.37,1.39],['185/65 R15','295/60 R15',15,15],400,570,1090,4.8,220,6200,'改装 V8 · 模拟估算');
const mill=spec('Hot Wheels',1969,[4.91,2.08,1.13,3.16,1.60,1.67],['245/50 R18','345/45 R20',18,20],850,1120,1550,3.5,290,6500,'双增压 V8 · 模拟估算');
const specs=[baron,mill,MA.find(c=>c.id===2203),X.find(c=>c.id===2394),W.find(c=>c.id===2388),EF.find(c=>c.id===2033)];
export const CARS=rows.map((r,i)=>{const{open,...d}=specs[i];return{...d,...([3,4].includes(i)?{open}:{}),id:r.id,key:r.key,name:r.name+' · 100%',short:r.name,code:'AA'+String(i+1),sku:r.sku,physicalSku:r.sku,physicalEdition:'2002-'+r.key.slice(4),hundredReleaseYear:2002,series:'100% 限定',collection:'HOT WHEELS 100% / 2002 '+['Psychedelic Relics','Psychedelic Relics','Route 66 Rendezvous','Route 66 Rendezvous','AMBR Winners','AMBR Winners'][i]+' / '+r.sku,estimated:true,paint:r.paint,wheel:'#d6d7d2',trim:r.trim,castingLengthMm:r.mm,sources:r.refs.map(u=>['实体版次及照片',u.replaceAll(' ','%20')])};});
export const PAINT=Object.fromEntries(rows.map((r,i)=>{const c=CARS[i];return[r.key,{id:r.id,number:'HW100-'+r.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.32},finishes:[{name:r.name+' '+r.sku+' · 实体原版',ink:r.paint,paint:r.paint,coat:idCoat([2,5].includes(i)?'metalflake':'enamel'),art:1},{name:r.name+' · 原色净漆（模拟）',ink:r.paint,paint:r.paint,coat:idCoat('enamel')},{name:r.name+' · 石墨（模拟）',ink:'#2b2d32',paint:'#2b2d32',coat:idCoat('metalflake')}]}];}));
const W0='#f2eee4',K='#202123',Y='#f6cf2a',R='#cd3026',O='#ed7d24',G='#bc974e';const z=(d,f,w)=>d-f-w/2;
function blown(a){const c=CARS[2],q=d=>z(d,.47,c.dims.wheelbase);a.both(()=>{for(let j=0;j<4;j++){const p=[],n=[],x=1.10+.09*j,y=.49+j*.13;for(let k=0;k<=24;k++){const t=k/24,d=x+1.38*t,h=y+.06*Math.sin(t*Math.PI*2+j)*Math.sin(Math.PI*t),w=.10*(1-t)*(.65+.35*Math.cos(2*Math.PI*t));p.push([q(d),h+w]);n.unshift([q(d),h-w]);}a.fill(j<2?Y:O,...p,...n);}a.line(R,.018,[q(1.15),.42],[q(2.53),.48]);});a.top(()=>{for(const x of [-.15,.15])a.line(Y,.04,[q(.21),x],[q(.64),x]);});}
function cam(a){const c=CARS[3],q=d=>z(d,.94,c.dims.wheelbase);a.top(()=>{for(const x of [-.16,.16])a.line(W0,.24,[q(.11),x],[q(1.58),x]);for(const x of [-.16,.16])a.line(W0,.24,[q(3.64),x],[q(c.dims.length-.10),x]);});}
function roadster(a){const q=d=>z(d,.70,2.43);a.both(()=>{a.line(G,.017,[q(.21),.57],[q(.90),.70],[q(1.53),.77],[q(2.57),.79],[q(3.78),.64]);a.line(G,.011,[q(1.41),.45],[q(2.55),.45]);});}
export const ART=Object.fromEntries(rows.map((r,i)=>[r.key,[[()=>{},()=>{},blown,cam,roadster,EFA['100-17632-ala'][0]][i]]]));
