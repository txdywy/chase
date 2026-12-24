// Six exact physical 2002/03 collector editions; not the three-wheel Streetliner.
import {CARS as A} from './road100-99-a-data.js?v=1';
import {CARS as B} from './road100-99-b-data.js?v=1';
import {CARS as C} from './road100-99-c-data.js?v=1';
import {CARS as D} from './road100-early-b-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const donors=[...A,...B,...C,...D];
const rows=[
  {
    "id": 2230,
    "key": "100-54507",
    "sku": "54507",
    "name": "Go-Mad Twin V8",
    "year": 2002,
    "mm": 88,
    "paint": "#4fd0df",
    "trim": "#28292b",
    "wheel": "#c5c8ca",
    "coat": "enamel",
    "donor": 2007,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/go-mad-2002-bleu-54507",
      "https://catalog.hwcollectorsnews.com/Variation/Details/0a7b7264-d856-4697-86cf-31eab2aeec79",
      "https://hwcollectorsnews.com/go-mad-88mm-1999/",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/16123/01_6e4da1a5-5304-476d-87aa-113c5d1a577e.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/16126/02_e5013fe5-85c3-4114-afdf-2b72ce21bbd5.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/16128/03_1c096c8d-fce1-41ac-84f4-3fdf672ecdc3.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/16131/04_6ef65d54-3453-4c64-b4f9-d56b601f7e17.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Go-Mad-16987-769ad38f.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Go-Mad-16987-beb3103f.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Go-Mad-16987-d7ec29b6.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Go-Mad-16987-c25757a5.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Go-Mad-16987-fee83cb8.jpg"
    ]
  },
  {
    "id": 2231,
    "key": "100-54539",
    "sku": "54539",
    "name": "Porsche 917K Psychedelic #2",
    "year": 2003,
    "mm": 67,
    "paint": "#ddea19",
    "trim": "#222326",
    "wheel": "#2b2b2c",
    "coat": "enamel",
    "donor": 2052,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/porsche-917kh-2003-jaune-54539",
      "https://catalog.hwcollectorsnews.com/Variation/Details/18f99504-d87b-490a-9b64-c8f6b282174a",
      "https://hwcollectorsnews.com/porsche-917-67mm-1999/",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15202/01_84e2e4df-60d4-4b36-882f-34880c03eb6f.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15203/02_d2a0dd9f-2acf-4acd-ac2e-d80d9cc16d31.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15205/03_74311e1c-9243-4661-97a2-42a71d2c2341.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15208/04_7ef071b0-6536-492e-a21e-dfd8fffe6b86.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15211/05_2f6281d8-5365-4b8f-afea-ba0146ce3596.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15217/06_5233947e-864c-493e-86a5-ceef54833808.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15224/07_d8cf2d10-563f-4c65-b58d-81301cad5094.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Porsche 917K-4919-e52efd4b.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Porsche 917K-4919-60dcf76f.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Porsche 917K-4919-6c0601a8.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Porsche 917K-4919-d36b141b.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Porsche 917K-4919-7ba2de09.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Porsche 917K-4919-370f0b6d.jpg"
    ]
  },
  {
    "id": 2232,
    "key": "100-54540",
    "sku": "54540",
    "name": "1959 Chevy Apache Elwoods Garage",
    "year": 2003,
    "mm": 75,
    "paint": "#e84a2b",
    "trim": "#d7d2c9",
    "wheel": "#d4d4d2",
    "coat": "enamel",
    "donor": 2066,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/59-chevy-apache-2003-rouge-54540",
      "https://catalog.hwcollectorsnews.com/Variation/Details/f4b5c8ce-e212-4385-bc46-2eb01cd8bceb",
      "https://hwcollectorsnews.com/59-chevy-apache-fleetside-pickup-75mm-1999/",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15237/01_8249c33b-2be1-4ebf-865c-fafae605bc00.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15240/02_3fb58250-ef8c-453c-982f-8a547a547b73.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15243/03_bcb0f810-7a39-477b-ac33-ee8ab3b40c0b.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/_58 (59) Chevy Apache-18904-50a52d79.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/_58 (59) Chevy Apache-18904-ac4523c1.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/_58 (59) Chevy Apache-18904-11333ed5.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/_58 (59) Chevy Apache-18904-375e2e2f.jpg"
    ]
  },
  {
    "id": 2233,
    "key": "100-54541",
    "sku": "54541",
    "name": "1969 Chevrolet Chevelle SS Silver",
    "year": 2003,
    "mm": 77,
    "paint": "#b9bfc5",
    "trim": "#202124",
    "wheel": "#d3d3d1",
    "coat": "metalflake",
    "donor": 2064,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/1969-chevelle-2003-argent-54541",
      "https://catalog.hwcollectorsnews.com/Variation/Details/755adbbe-6254-4792-9684-8e6392876b98",
      "https://hwcollectorsnews.com/chevrolet-chevelle-1969-77mm-1999/",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15488/01_0ed488e6-0346-4cc3-b038-9661f8d8418b.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15500/02_9a6316a8-23f9-4cab-a731-5ee4719d7b4b.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15503/03_735f1539-fa27-4724-868a-e4b83bcfd370.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/69 Chevelle-19141-0e8d10bf.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/69 Chevelle-19141-a2513c37.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/69 Chevelle-19141-be478ff2.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/69 Chevelle-19141-4d00a3d7.jpg"
    ]
  },
  {
    "id": 2234,
    "key": "100-54542",
    "sku": "54542",
    "name": "1959 Chevrolet El Camino Aqua White",
    "year": 2003,
    "mm": 82,
    "paint": "#1fb9d2",
    "trim": "#f0ede3",
    "wheel": "#d4d6d4",
    "coat": "enamel",
    "donor": 2059,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/59-chevrolet-el-camino-2003-bleu-54542",
      "https://catalog.hwcollectorsnews.com/Variation/Details/d517b9c8-0138-41e0-b77e-52cd6735f0f9",
      "https://hwcollectorsnews.com/59-1959-chevrolet-el-camino-82mm-1999/",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15621/01_c9281397-359b-465b-ad79-3fc69f00e9b0.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15624/02_7fc51298-5b2f-44aa-9322-4cf28cc615a6.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15627/03_06d5839b-6c25-447d-9068-1ed3771cddaf.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/1959 El Camino-19146-24342138.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/1959 El Camino-19146-b5d84667.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/1959 El Camino-19146-ea8ea8e4.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/1959 El Camino-19146-1d18dd24.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/1959 El Camino-19146-d2ccbecb.jpg"
    ]
  },
  {
    "id": 2235,
    "key": "100-54543",
    "sku": "54543",
    "name": "Plymouth Duster Funny Car Mongoose II",
    "year": 2003,
    "mm": 78,
    "paint": "#0758c9",
    "trim": "#222326",
    "wheel": "#d7d7d5",
    "coat": "enamel",
    "donor": 2007,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/mongoose-2003-bleu-54543",
      "https://catalog.hwcollectorsnews.com/Variation/Details/7783fa85-4bef-4e2d-9583-58d085ba2e38",
      "https://hwcollectorsnews.com/mongoose-tom-the-mongoose-mcewens-plymouth-duster-funny-car-78mm-1998/",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15400/01_91d159b8-8104-45f1-bf42-f4363bd07a6a.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15406/02_532a039d-6d28-404b-96dc-9a138c2947bd.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15409/03_100e44a6-46c4-4afd-943a-8cf7955062e7.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15416/04_a48f44a8-4774-446a-9d36-6c1324f5880a.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Mongoose (1998)-19150-d5379e96.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Mongoose (1998)-19150-2435d9e0.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Mongoose (1998)-19150-99d50f22.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Mongoose (1998)-19150-03503f80.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Mongoose (1998)-19150-a8061ef9.jpg"
    ]
  }
];
const physical=r=>{const d=donors.find(d=>d.id===r.donor);if(r.id===2230){const {open,...rest}=d;return {...rest,year:1999,make:'Hot Wheels',engine:'双 V8 · 幻想车型模拟估算',ps:610,kw:449,nm:850,kg:1490,zero100:5.1,vmax:238,dims:{length:5.55,width:2.03,height:1.45,wheelbase:3.38,trackF:1.63,trackR:1.62},tyres:{front:'235/60 R15',rear:'265/60 R15',rimF:15,rimR:15},est:{...d.est,lat:.84,brake:.88,front:.55,redline:7200},rpm:{torque:[3800,4100],power:[5700,6200]}};}
 if([2231,2233,2234].includes(r.id))return {...d,open:{...d.open,shot:{...d.open.shot,R:r.id===2231?8.9:10.2,h:r.id===2231?3.3:3.8,y:r.id===2231?1.0:1.12,z:r.id===2231?.40:-.24}}};
 if(r.id===2235)return {...d,year:1972,make:'Plymouth',engine:'机械增压 V8 · 模拟估算',dims:{length:5.16,width:1.91,height:1.27,wheelbase:2.99,trackF:1.34,trackR:1.49},tyres:{front:'165/70 R14',rear:'335/60 R15',rimF:14,rimR:15},open:{name:['抬车壳','合车壳'],view:2,angle:.66,shot:{a:-1.18,R:11.8,h:4.05,y:1.48,z:-.15}}};return d;};
export const CARS=rows.map(r=>{const d=physical(r);return {...d,id:r.id,key:r.key,code:'J'+(r.id-2200).toString(36).toUpperCase().padStart(2,'0'),sku:r.sku,physicalSku:r.sku,physicalEdition:r.year+'-'+r.sku,hundredReleaseYear:r.year,series:'100% 限定',name:r.name+' · 100%',short:r.name,collection:'HOT WHEELS 100% / '+r.year+' / '+r.sku,paint:r.paint,trim:r.trim,wheel:r.wheel,castingLengthMm:r.mm,estimated:true,sources:r.refs.map(u=>['实体版本、同工具型与照片',u.replaceAll("'",'%27').replaceAll(' ','%20')])};});
export const PAINT=Object.fromEntries(rows.map(r=>{const c=CARS.find(x=>x.id===r.id);return [r.key,{id:r.id,number:'HW100-'+r.id,atlas:{half:c.dims.length*.56,y:Math.min(1,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:r.name+' '+r.sku+' · 实体原版',ink:r.paint,paint:r.paint,coat:idCoat(r.coat),art:1},{name:r.name+' '+r.sku+' · 原色净漆（模拟）',ink:r.paint,paint:r.paint,coat:idCoat(r.coat)},{name:r.name+' '+r.sku+' · 石墨（模拟）',ink:'#292c31',paint:'#292c31',coat:idCoat('metalflake')}]}]}));
const red='#e9434a',white='#f3f2e9',black='#151719',gray='#e7e4d9',gold='#efd440';
const z=(d,front,wb)=>d-front-wb/2;
export const ART={
 '100-54507':[a=>a.both(()=>a.word('GO-MAD',.92,.50,.048,gray,{slant:1}))],
 '100-54539':[a=>{const number=(z,y,r,turn=0)=>{a.disc(white,z,y,r);a.word('2',z,y,r*1.34,black,{turn});};a.top(()=>{
  for(const x of [-1,1]){a.line(red,.086,[-1.77,.63*x],[-1.48,.41*x,-1.02,.27*x,-.77,.44*x],[.18,.56*x,.42,.30*x,.73,.37*x],[1.18,.73*x,1.72,.80*x,1.98,.43*x],[1.76,.24*x,1.39,.37*x,1.08,.53*x]);a.line(red,.070,[-1.85,.35*x],[-1.52,.51*x,-1.32,.66*x,-1.21,.76*x]);a.line(red,.073,[.83,.87*x],[1.47,.93*x,1.94,.66*x,1.94,.40*x]);a.word('Shell',-1.13,.62*x,.071,red,{slant:1,turn:Math.PI/2});}
  number(-1.22,0,.23,Math.PI/2);number(1.61,.56,.18,Math.PI/2);a.word('PORSCHE',.58,.40,.068,black,{turn:Math.PI/2});});a.both(()=>{a.line(red,.075,[-2.03,.38],[-1.38,.66,-.95,.26,-.67,.52],[.08,.67,.43,.31,.77,.38],[1.45,.79,1.82,.51,2.01,.55]);number(.02,.54,.23);a.word('PORSCHE',1.52,.70,.07,black);});}],
 '100-54540':[a=>{const Z=d=>z(d,.19*4.84,2.89);a.both(()=>{a.fill(black,[Z(.13),.12],[Z(4.73),.12],[Z(4.73),.90],[Z(.13),.90]);a.line(gold,.025,[Z(.13),.92],[Z(4.75),.92]);a.disc(black,Z(2.27),.67,.20);a.disc(gold,Z(2.27),.67,.17);a.disc('#812d28',Z(2.27),.67,.149);a.word("ELWOOD'S",Z(2.27),.69,.080,white);a.word('GARAGE',Z(2.27),.60,.056,gold);});a.tail(()=>{a.fill(black,[-.85,.27],[.85,.27],[.85,.92],[-.85,.92]);a.word('CHEVROLET',0,.68,.118,red,{squash:.9});});}],
 '100-54541':[a=>{a.top(()=>{for(const x of [-.25,.25])for(const [a0,a1] of [[-2.35,-1.06],[1.19,2.27]]){a.line(gray,.32,[a0,x],[a1,x]);a.line(black,.286,[a0,x],[a1,x]);}});a.both(()=>{a.fill(black,[-2.38,.15],[2.37,.15],[2.37,.39],[-2.38,.39]);a.word('SS 396',-.88,.63,.071,black);});}],
 '100-54542':[a=>{a.both(()=>a.line(gray,.018,[-2.55,.86],[-1.55,.88],[1.13,.86],[2.54,.90]));}],
 '100-54543':[a=>{const flames=(a0,a1,w)=>{a.fill(red,[a0,-w],[a0,w],[a0+.22,w],[a0+.40,w*.87,a1-.12,w*.1,a1,w*.72],[a1-.48,w*.11,a1-.25,w*.21,a1,-w*.61],[a0+.27,-w],[a0,-w]);for(const y of [-.54,-.28,0,.28,.54])a.line(white,.016,[a0+.30,y],[a0+.52,y-.11,a1-.35,y+.12,a1,y]);};a.top(()=>{flames(-2.34,-1.03,.74);flames(-.54,.55,.54);flames(1.15,2.25,.66);a.word('Coca-Cola',-1.93,0,.13,white,{turn:Math.PI/2,slant:1});});a.both(()=>{a.fill(white,[-1.66,.44],[-1.48,.82,-.17,.91,1.02,.71],[1.29,.58,.96,.34,.64,.35],[-.90,.38,-1.40,.39,-1.66,.44]);a.fill(red,[-1.48,.55],[-.86,.72,-.19,.73,.76,.61],[.38,.67,.53,.76,.92,.72],[.61,.54,-.48,.47,-1.48,.55]);a.word('HOT WHEELS',-.19,.62,.121,white,{slant:1,squash:.83});a.word('TOM MCEWEN',.16,.48,.069,black);a.word('MONGOOSE',.55,.44,.062,red);a.word('713',.75,.93,.09,white);a.word('GOODYEAR',-1.51,.92,.065,white);a.word("WYNN'S",1.20,.81,.060,gold);});}]
};
