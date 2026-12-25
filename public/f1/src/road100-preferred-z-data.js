// Actual 2002 two-car set releases: physical models individually catalogued.
import {idCoat} from './roadid-tools.js?v=1';
import {CARS as D} from './road100-early-d-data.js?v=1';
import {CARS as N} from './road100-preferred-n-data.js?v=1';
import {CARS as X} from './road100-preferred-x-data.js?v=1';
import {CARS as ME} from './road100-mid-e-data.js?v=1';
const rows=[
  {
    "id": 2403,
    "key": "100-53800-camaro",
    "sku": "53800",
    "name": "1969 Camaro Trans Am #6",
    "paint": "#1d4eae",
    "trim": "#222427",
    "mm": 70,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/1969-camaro-trans-am-2002-bleu-53800",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/16571/01_b589e58c-43cc-4b4f-b91e-e1b39b38c221.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53800.jpg",
      "https://hwcollectorsnews.com/69-camaro-70mm-2002/"
    ]
  },
  {
    "id": 2404,
    "key": "100-53800-mustang",
    "sku": "53800",
    "name": "1970 Mustang #15",
    "paint": "#f3ac13",
    "trim": "#202123",
    "mm": 78,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/1970-ford-mustang-boss-2002-jaune-53800",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/16487/01_2b12dfbf-7ccd-4d80-b4ae-5fc90970ca3b.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53800.jpg",
      "https://www.southtexasdiecast.com/hwguide/1970fordmustang.html"
    ]
  },
  {
    "id": 2405,
    "key": "100-53805-el-camino",
    "sku": "53805",
    "name": "1959 El Camino Mooneyes",
    "paint": "#f5d82b",
    "trim": "#242525",
    "mm": 82,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/59-chevrolet-el-camino-2002-jaune-53805",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/16473/01_ff76d73c-bba2-41e1-9eae-4a1660eb6e67.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53805.jpg",
      "https://hwcollectorsnews.com/59-1959-chevrolet-el-camino-82mm-1999/"
    ]
  },
  {
    "id": 2406,
    "key": "100-53805-apache",
    "sku": "53805",
    "name": "1959 Chevy Apache Clay Smith",
    "paint": "#92913e",
    "trim": "#242525",
    "mm": 75,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/59-chevy-apache-2002-vert-53805",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/16404/01_d7185464-990b-4ab1-8389-4fe51e44848a.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53805.jpg",
      "https://southtexasdiecast.com/hwguide/58chevyapache.html"
    ]
  },
  {
    "id": 2407,
    "key": "100-53810-series1",
    "sku": "53810",
    "name": "Shelby Series 1 Silver Blue",
    "paint": "#aeb2b1",
    "trim": "#242427",
    "mm": 70,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/shelby-series-1-2002-argent-53810",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/15944/01_91abfbf6-01cc-4e50-9ea4-ed5ecfc4e99d.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53810.jpg",
      "https://hwcollectorsnews.com/shelby-series-1-70mm-2002/"
    ]
  },
  {
    "id": 2408,
    "key": "100-53810-cobra",
    "sku": "53810",
    "name": "Shelby Cobra 427 S/C #98",
    "paint": "#315cac",
    "trim": "#222327",
    "mm": 63,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/shelby-cobra-427-sc-hw-collectibles-2002-bleu-53810",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/15939/01_1d1afebd-925c-4bfe-9828-6422f9afb25f.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53810.jpg",
      "https://hwcollectorsnews.com/shelby-cobra-replica-427-s-c-63mm-1999/"
    ]
  }
];
const base=D.find(c=>c.id===2023);
const specs=[{...base,dims:{length:4.60,width:1.89,height:1.35,wheelbase:2.74,trackF:1.56,trackR:1.60},tyres:{front:'225/60 R15',rear:'245/60 R15',rimF:15,rimR:15},open:{...base.open,angle:1.04},engine:'Trans-Am V8 · 模拟估算',ps:360,kw:265,nm:490,kg:1380,zero100:5.6,vmax:235},D.find(c=>c.id===2024),N.find(c=>c.id===2308),N.find(c=>c.id===2312),X.find(c=>c.id===2391),ME.find(c=>c.id===2229)];
export const CARS=rows.map((r,i)=>({...specs[i],id:r.id,key:r.key,name:r.name+' · 100%',short:r.name,code:'Z'+String(i+1).padStart(2,'0'),sku:r.sku,physicalSku:r.sku,physicalEdition:'2002-'+r.key.slice(4),hundredReleaseYear:2002,series:'100% 限定',collection:'HOT WHEELS 100% / 2002 '+['Vintage Pony Wars II','Vintage Pony Wars II','Custom Classic Trucks I','Custom Classic Trucks I','Carroll Shelby','Carroll Shelby'][i]+' / '+r.sku,estimated:true,photoProportions:{method:'visual comparison of physical edition, estimated proportions'},paint:r.paint,trim:r.trim,wheel:i===0?'#f3c930':i===1?'#e6e5de':'#cecfc9',castingLengthMm:r.mm,sources:[...new Set(r.refs)].map(u=>['实体版次及照片',u.replaceAll(' ','%20')])}));
export const PAINT=Object.fromEntries(rows.map((r,i)=>{const c=CARS[i];return[r.key,{id:r.id,number:'HW100-'+r.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.32},finishes:[{name:r.name+' '+r.sku+' · 实体原版',ink:r.paint,paint:r.paint,coat:idCoat([0,3,4,5].includes(i)?'metalflake':'enamel'),art:1},{name:r.name+' · 原色净漆（模拟）',ink:r.paint,paint:r.paint,coat:idCoat('enamel')},{name:r.name+' · 石墨（模拟）',ink:'#2b2d32',paint:'#2b2d32',coat:idCoat('metalflake')}]}];}));
const W='#f4f1e5',K='#1d1e20',R='#ca2924',Y='#f4ce29',B='#1e4db0',S='#d6d5cd';const z=(d,f,w)=>d-f-w/2;
function cam(a){const q=d=>z(d,.91,2.74);a.top(()=>{a.word('6',q(.94),0,.45,W,{turn:Math.PI});});a.both(()=>{a.word('6',q(2.34),.68,.37,W);a.word('SUNOCO CAMARO',q(3.47),.88,.088,Y,{squash:.64});a.line(W,.018,[q(.22),.55],[q(4.38),.55]);for(let i=0;i<3;i++)a.fill([W,Y,R][i],[q(1.43+i*.17),.45],[q(1.55+i*.17),.45],[q(1.55+i*.17),.53],[q(1.43+i*.17),.53]);});}
function boss(a){const q=d=>z(d,1.06,2.75);a.top(()=>{a.line(K,.20,[q(.09),0],[q(1.83),0]);a.disc(W,q(.90),.39,.20);a.word('15',q(.90),.39,.26,K,{turn:Math.PI});});a.both(()=>{a.line(K,.11,[q(1.65),.36],[q(4.57),.36]);a.disc(W,q(2.29),.68,.23);a.word('15',q(2.29),.68,.29,K);for(let j=0;j<4;j++)a.disc([R,K,R,K][j],q(.66+j*.27),.72,.038);});}
function el(a){const c=CARS[2],q=d=>z(d,5.35*.19,3.07);a.top(()=>a.fill(R,[q(.05),-.95],[q(1.84),-.95],[q(1.84),.95],[q(.05),.95]));a.both(()=>{a.fill(R,[q(.07),.87],[q(5.25),.96],[q(5.25),1.12],[q(.07),1.10]);a.word('MOONEYES RACING TEAM',q(3.50),.65,.104,K,{squash:.68});for(let j=0;j<2;j++){a.disc(K,q(2.06+j*.24),.67,.124);a.disc(W,q(2.06+j*.24),.67,.096);a.disc(K,q(2.10+j*.24),.68,.046);}});}
function apache(a){const q=d=>z(d,4.84*.18,2.89);a.top(()=>a.fill(R,[q(.06),-.95],[q(1.52),-.95],[q(1.52),.95],[q(.06),.95]));a.both(()=>{a.fill(R,[q(.15),.70],[q(.99),.52],[q(1.76),.80],[q(.75),1.06],[q(.15),1.13]);a.fill(Y,[q(.98),.73],[q(1.72),.81],[q(1.32),.88],[q(2.20),.83],[q(1.64),.99],[q(.84),.99]);a.word('CLAY SMITH CAMS',q(3.15),.84,.095,Y,{squash:.72});a.disc(K,q(2.42),.73,.12);a.disc(R,q(2.36),.80,.11);a.fill(W,[q(2.38),.75],[q(2.60),.74],[q(2.51),.69]);a.disc(W,q(2.42),.80,.038);a.disc(K,q(2.44),.80,.019);});}
function series(a){const c=CARS[4],q=d=>z(d,.91,c.dims.wheelbase);a.top(()=>{for(const x of [-.136,.136])a.line(B,.195,[q(.10),x],[q(1.55),x]);for(const x of [-.136,.136])a.line(B,.195,[q(3.03),x],[q(c.dims.length-.13),x]);});}
function cobra(a){const c=CARS[5],q=d=>z(d,.72,c.dims.wheelbase);a.top(()=>{for(const x of [-.13,.13])a.line(W,.19,[q(.10),x],[q(1.50),x]);for(const x of [-.13,.13])a.line(W,.19,[q(2.92),x],[q(c.dims.length-.08),x]);a.disc(W,q(.82),0,.23);a.word('98',q(.82),0,.28,K,{turn:Math.PI});});a.both(()=>{a.disc(W,q(2.08),.65,.225);a.word('98',q(2.08),.65,.29,K);a.line(W,.06,[q(1.21),.28],[q(2.89),.28]);});}
export const ART=Object.fromEntries(rows.map((r,i)=>[r.key,[[cam,boss,el,apache,series,cobra][i]]]));
