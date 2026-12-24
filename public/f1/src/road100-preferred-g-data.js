// Seven independent Preferred 100% physical releases; model years are not release years.
// HWC/Mattel assortment 2003 and HCN 2002 are cross-indexed, not duplicated.
import {CARS as J} from './road100-99-b-data.js?v=1';
import {CARS as F} from './road100-early-c-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const rows=[
  {
    "id": 2254,
    "key": "100-56575-silver",
    "name": "Porsche 930 Turbo Silver",
    "sku": "56575",
    "mm": 67,
    "paint": "#b8babb",
    "trim": "#17191b",
    "wheel": "#d5d5d3",
    "coat": "metalflake",
    "refs": [
      "https://southtexasdiecast.com/hwguide/preferred.html",
      "https://www.hwcgarage.com/en/vehicle/porsche-930-turbo-2003-argent-56575",
      "https://catalog.hwcollectorsnews.com/Castings/Details/ea6bf93c-4a2d-4634-981f-0aefd0530a08",
      "https://catalog.hwcollectorsnews.com/Variation/Details/7ce40565-2b56-406c-8366-9dd1098e5747",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15247/01_638f1e63-3eab-4156-a0b9-fb217f966064.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15249/02_36798a85-91a7-49ec-9b9d-8042814e4f07.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15250/03_d2f2c40c-4de4-4145-8c97-8764a1f70607.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15252/04_214619d4-3b66-4a0b-8eca-916e92bf1d25.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Porsche 930 Turbo-16272-724269d3.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Porsche 930 Turbo-16272-4c1fc0e9.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Porsche 930 Turbo-16272-5f3cad7e.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Porsche 930 Turbo-16272-12aac4bb.jpg",
      "https://hwcollectorsnews.com/porsche-930-turbo-67mm-1999/"
    ]
  },
  {
    "id": 2255,
    "key": "100-56575-yellow",
    "name": "Porsche 930 Turbo Yellow",
    "sku": "56575",
    "mm": 67,
    "paint": "#eaca17",
    "trim": "#17191a",
    "wheel": "#d5d5d3",
    "coat": "enamel",
    "refs": [
      "https://southtexasdiecast.com/hwguide/preferred.html",
      "https://www.hwcgarage.com/en/vehicle/porsche-930-turbo-2003-jaune-56575",
      "https://catalog.hwcollectorsnews.com/Castings/Details/ea6bf93c-4a2d-4634-981f-0aefd0530a08",
      "https://catalog.hwcollectorsnews.com/Variation/Details/cdcbed5c-23a2-4864-8294-04e0071615ef",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15579/01_c1fa9222-e5e8-4e4b-8401-2ed82589e97d.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Porsche 930 Turbo-16271-4f83eb75.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Porsche 930 Turbo-16271-8657f6b3.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Porsche 930 Turbo-16271-2ea36bb5.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Porsche 930 Turbo-16271-dd6bab06.jpg",
      "https://hwcollectorsnews.com/porsche-930-turbo-67mm-1999/"
    ]
  },
  {
    "id": 2256,
    "key": "100-56576",
    "name": "Jaguar XKR Red",
    "sku": "56576",
    "mm": 76,
    "paint": "#b91c21",
    "trim": "#a58c73",
    "wheel": "#d7d7d7",
    "coat": "enamel",
    "refs": [
      "https://southtexasdiecast.com/hwguide/preferred.html",
      "https://www.hwcgarage.com/en/vehicle/jaguar-xkr-2003-rouge-56576",
      "https://catalog.hwcollectorsnews.com/Castings/Details/9e0a3b80-6b3a-4778-9814-37cf797329f2",
      "https://catalog.hwcollectorsnews.com/Variation/Details/370c2423-69a2-427c-aab6-f19b8267d591",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15319/01_1b71239d-81c4-4546-b899-b4ed8a92e493.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15327/02_a76e3512-3d66-4833-af6f-f4a8216bae0d.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15330/03_170641b7-4d05-497b-8b25-9832694935f3.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15335/04_71b3d823-2ba7-4e62-b137-a696ad47cf5c.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15337/05_bba9dc31-7fbc-4e54-83f9-8397368136b8.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Jaguar XKR-16867-16628f66.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Jaguar XKR-16867-6a94b79c.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Jaguar XKR-16867-03dfc3d1.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Jaguar XKR-16867-b578decf.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Jaguar XKR-16867-6c6ef05d.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Jaguar XKR-16867-241a89ab.jpg",
      "https://hwcollectorsnews.com/jaguar-xkr-76mm-1999/"
    ]
  },
  {
    "id": 2257,
    "key": "100-56578-red",
    "name": "Jaguar E-Type XKE Red",
    "sku": "56578",
    "mm": 68,
    "paint": "#bb2023",
    "trim": "#202123",
    "wheel": "#d2d2d1",
    "coat": "enamel",
    "refs": [
      "https://southtexasdiecast.com/hwguide/preferred.html",
      "https://www.hwcgarage.com/en/vehicle/jaguar-xke-2003-rouge-56578",
      "https://catalog.hwcollectorsnews.com/Castings/Details/5f36724f-51e5-4b54-bb82-ca1fdb4eedcd",
      "https://catalog.hwcollectorsnews.com/Variation/Details/949bcd9d-57f8-47b8-80c7-d72d22bb18e7",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/14559/01_2f01b4ba-1974-423c-967a-8d97681670f5.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Jaguar XK E Type-16864-8c4fd6eb.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Jaguar XK E Type-16864-3b5baa52.jpg",
      "https://hwcollectorsnews.com/jaguar-xke-68mm-1999/"
    ]
  },
  {
    "id": 2258,
    "key": "100-56578-silver",
    "name": "Jaguar E-Type XKE Silver",
    "sku": "56578",
    "mm": 68,
    "paint": "#c1c2bf",
    "trim": "#202123",
    "wheel": "#d2d2d1",
    "coat": "metalflake",
    "refs": [
      "https://southtexasdiecast.com/hwguide/preferred.html",
      "https://www.hwcgarage.com/en/vehicle/jaguar-xke-2003-argent-56578",
      "https://catalog.hwcollectorsnews.com/Castings/Details/5f36724f-51e5-4b54-bb82-ca1fdb4eedcd",
      "https://catalog.hwcollectorsnews.com/Variation/Details/11898b9a-be11-4146-b033-b454ac8a59be",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/14548/01_fe4d93d5-908d-438e-841c-ac6afc9fe362.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Jaguar XK E Type-16865-1d900a93.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Jaguar XK E Type-16865-8b703f08.jpg",
      "https://hwcollectorsnews.com/jaguar-xke-68mm-1999/"
    ]
  },
  {
    "id": 2259,
    "key": "100-56579-blue",
    "name": "1968 Pontiac Firebird H.O. Blue",
    "sku": "56579",
    "mm": 75,
    "paint": "#4188b9",
    "trim": "#17191b",
    "wheel": "#d4d3d0",
    "coat": "metalflake",
    "refs": [
      "https://southtexasdiecast.com/hwguide/preferred.html",
      "https://www.hwcgarage.com/en/vehicle/pontiac-firebird-2003-bleu-56579",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15396/01_ba6848ce-c60a-4ba1-a5eb-c08908d7fbfd.webp",
      "https://hwcollectorsnews.com/68-custom-pontiac-firebird-convertible-75mm-1998/",
      "https://catalog.hwcollectorsnews.com/Variation/Details/89ef8bcf-b416-4713-99dc-55d859b71834",
      "https://catalog.hwcollectorsnews.com/Castings/Details/bae8b3d2-146d-4b32-a1a4-74653b13882c",
      "https://images.hwcollectorsnews.com/images/Variation/wm/68 Custom Firebird-25138-c911a3d5.jpg?v="
    ]
  },
  {
    "id": 2260,
    "key": "100-56579-green",
    "name": "1968 Pontiac Firebird H.O. Green",
    "sku": "56579",
    "mm": 75,
    "paint": "#3b6543",
    "trim": "#17191b",
    "wheel": "#d4d3d0",
    "coat": "metalflake",
    "refs": [
      "https://southtexasdiecast.com/hwguide/preferred.html",
      "https://www.hwcgarage.com/en/vehicle/pontiac-firebird-2003-vert-56579",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15145/01_2effd17a-69ee-40c8-bfef-1825b457d495.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15152/02_251ec462-9120-4322-b157-1cd6d21fe39d.webp",
      "https://hwcollectorsnews.com/68-custom-pontiac-firebird-convertible-75mm-1998/",
      "https://catalog.hwcollectorsnews.com/Variation/Details/79a41552-c8e0-419c-bdfc-2500b62cf85f",
      "https://catalog.hwcollectorsnews.com/Castings/Details/bae8b3d2-146d-4b32-a1a4-74653b13882c",
      "https://images.hwcollectorsnews.com/images/Variation/wm/68 Custom Firebird-18689-a251abe3.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/68 Custom Firebird-18689-509722c3.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/68 Custom Firebird-18689-067ab979.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/68 Custom Firebird-18689-3837a522.jpg?v="
    ]
  }
];
const porsche={make:'Porsche',year:1978,engine:'3.3 L 涡轮增压水平对置六缸 · 模拟估算',layout:'后置后驱',drive:'RWD',gears:4,gearbox:'4 速手动 · 模拟',shift:.25,ps:300,kw:221,nm:412,kg:1300,zero100:5.4,vmax:260,rpm:{torque:[3800,4200],power:[5300,5500]},ratios:null,est:{lat:.92,brake:.91,down:0,downAt:250,front:.39,redline:6600,cda:.63},dims:{length:4.25,width:1.82,height:1.32,wheelbase:2.36,trackF:1.44,trackR:1.48},tyres:{front:'205/55 R16',rear:'225/50 R16',rimF:16,rimR:16},open:{name:['掀开后机盖','合上后机盖'],view:3,angle:-1.04,shot:{a:-2.4,R:8.6,h:4.0,y:.95,z:.50}}};
const base=r=>r.id<2256?porsche:r.id===2256?J.find(c=>c.id===2058):r.id<=2258?J.find(c=>c.id===2057):F.find(c=>c.id===2015);
export const CARS=rows.map(r=>{let c=base(r);return {...c,id:r.id,key:r.key,name:r.name+' · 100%',short:r.name,code:'J'+(r.id-2200).toString(36).toUpperCase().padStart(2,'0'),sku:r.sku,physicalSku:r.sku,physicalEdition:'2003-'+r.key.slice(4),hundredReleaseYear:2003,catalogYearAliases:[2002],...(r.id>=2259?{physicalSkuAliases:['56571']}:{}),series:'100% 限定',collection:'HOT WHEELS 100% / 2003 Preferred '+(r.id<2259?'Motor Trend':'Popular Hot Rodding')+' / '+r.sku+(r.id>=2259?' · HCN 56571':''),paint:r.paint,trim:r.trim,wheel:r.wheel,castingLengthMm:r.mm,estimated:true,sources:[...new Set(r.refs)].map(u=>['实体版次及照片',u.replaceAll(' ','%20')])};});
export const PAINT=Object.fromEntries(rows.map(r=>{const c=CARS.find(x=>x.id===r.id);return [r.key,{id:r.id,number:'HW100-'+r.id,atlas:{half:c.dims.length*.56,y:Math.min(1,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:r.name+' '+r.sku+' · 实体原版',ink:r.paint,paint:r.paint,coat:idCoat(r.coat),art:1},{name:r.name+' · 原色净漆（模拟）',ink:r.paint,paint:r.paint,coat:idCoat(r.coat)},{name:r.name+' · 石墨（模拟）',ink:'#292c31',paint:'#292c31',coat:idCoat('metalflake')}]}]}));
const porscheArt=a=>{const B='#191b1d';a.both(()=>{a.fill(B,[-1.00,.23],[.72,.23],[.94,.31],[1.19,.55],[1.33,.57],[1.23,.36],[1.12,.19],[-1.00,.19]);a.line('#a4a5a3',.012,[-1.00,.23],[.76,.23]);});a.top(()=>{a.fill('#352e21',[-1.90,-.026],[-1.85,-.028],[-1.83,.018],[-1.86,.032],[-1.90,.025]);a.line('#bda34d',.008,[-1.90,-.026],[-1.85,-.028],[-1.83,.018]);a.word('turbo',1.80,0,.066,B,{turn:-Math.PI/2,slant:1,squash:.88});});a.tail(()=>a.word('turbo',0,.59,.068,B,{slant:1,squash:.90}));};
const firebird=a=>{const W='#eeeee8';a.both(()=>{a.line(W,.022,[-1.60,.48],[-.25,.46],[1.26,.48]);a.line(W,.012,[-1.60,.446],[-.25,.427],[1.26,.446]);a.word('H.O.',-.87,.493,.064,W,{slant:1,squash:.92});a.word('Firebird',.71,.475,.060,W,{slant:1,squash:.80});});};
export const ART={'100-56575-silver':[porscheArt],'100-56575-yellow':[porscheArt],'100-56576':[a=>{a.both(()=>{a.word('Jaguar',-1.04,.54,.055,'#c6c6c5',{slant:1,squash:.78});});}],'100-56578-red':[()=>{}],'100-56578-silver':[()=>{}],'100-56579-blue':[firebird],'100-56579-green':[firebird]};
