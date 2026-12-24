// Exact 2008 physical releases; separate M3264/M3696 set members, not alternate finishes.
import {CARS as Early} from './road100-early-d-data.js?v=1';
import {CARS as Late} from './road100-late-d-data.js?v=1';
import {CARS as Older} from './road100-99-d-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const boss=Early.find(c=>c.id===2024),camaro=Late.find(c=>c.id===2623),chevy=Older.find(c=>c.id===2072);
const rows=[
 {
  "id": 2624,
  "key": "100-m3689",
  "sku": "M3689",
  "name": "1970 Ford Mustang Boss 429 Red",
  "color": "#db2926",
  "interior": "#202022",
  "coat": "enamel",
  "donor": "boss",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/1970-ford-mustang-boss-2008-rouge-m3689",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/102996/01_558fb1ea-3207-4e9c-9f50-ea9b42327cc4.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1970 Ford Mustang (Boss 429)-19197-e333e707.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1970 Ford Mustang (Boss 429)-19197-6620a475.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1970 Ford Mustang (Boss 429)-19197-74ba0ba4.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1970 Ford Mustang (Boss 429)-19197-cb0b5990.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1970 Ford Mustang (Boss 429)-19197-917dd5d4.jpg?v=",
   "https://hwcollectorsnews.com/wp-content/uploads/2021/11/IMG_8222.jpg",
   "https://southtexasdiecast.com/hwguide/images/hwbox/M3689.jpg",
   "https://catalog.hwcollectorsnews.com/Castings/Details/bec1e392-02b3-4ec8-a7ec-12ae38d34aa3"
  ]
 },
 {
  "id": 2625,
  "key": "100-m3690",
  "sku": "M3690",
  "name": "1952 Custom Chevrolet Sky Blue",
  "color": "#9bcdf0",
  "interior": "#f3eee3",
  "coat": "metalflake",
  "donor": "custom",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/52-chevy-2008-bleu-m3690",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/104195/01_4e908737-709b-4116-8fe7-e93936727b1b.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/52 Chevy-19215-41557b7a.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/52 Chevy-19215-e8e318a0.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/52 Chevy-19215-55576cbb.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/52 Chevy-19215-b47ff0dc.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/52 Chevy-19215-a5ae9f3d.jpg?v=",
   "https://hwcollectorsnews.com/wp-content/uploads/2021/11/IMG_8457.jpg",
   "https://southtexasdiecast.com/hwguide/images/hwbox/M3690.jpg",
   "https://hwcollectorsnews.com/52-chevy-76mm-2006/",
   "https://blogger.googleusercontent.com/img/a/AVvXsEiDhrHMo_SbqpsJxKL08cNIY0LdPv5We4aqiKpSDt02G_w1mrHPBV9IYACKz8jspv0wFJRg3jA62FgNF3S2UKm-VwDuv_Nwdhfsoesoa3ErVROJa4iGP0_GWEHIHml9sSopDBjHdFGy0vcl1zY_QWVBH_yjWzMRNOvXwoN9wHSDNZ_tpO0QoItS4Tl2=s757"
  ]
 },
 {
  "id": 2626,
  "key": "100-m3264-camaro",
  "sku": "M3264",
  "name": "1969 Chevrolet Pro Street Camaro Blue",
  "color": "#2067cb",
  "interior": "#202022",
  "coat": "metalflake",
  "donor": "camaro",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/1969-pro-street-camaro-2008-bleu-m3264",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/122792/01_307841d0-c00b-4e16-a8f0-2aa8b7044dc3.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/'69 Pro Street Camaro-16251-17a63c45.jpg?v=",
   "https://orangetrackdiecast.com/wp-content/uploads/2019/05/69-camaro-pro-street-08-100motownmetal-r1-1200pxotd.png",
   "https://orangetrackdiecast.com/wp-content/uploads/2019/05/69-camaro-pro-street-08-100motownmetal-pkg-1200pxotd.png",
   "https://orangetrackdiecast.com/wp-content/uploads/2019/05/69-camaro-pro-street-08-100motownmetal-topr-1200pxotd.png",
   "https://orangetrackdiecast.com/wp-content/uploads/2019/05/69-camaro-pro-street-08-100motownmetal-side-1200pxotd.png",
   "https://orangetrackdiecast.com/wp-content/uploads/2019/05/69-camaro-pro-street-08-100motownmetal-rev-1200pxotd.png",
   "https://orangetrackdiecast.com/wp-content/uploads/2019/05/69-camaro-pro-street-08-100motownmetal-1200pxotd.png",
   "https://orangetrackdiecast.com/2019/05/28/100-hot-wheels-motown-metal-2-pack-69-chevy-camaro-pro-street/",
   "https://southtexasdiecast.com/hwguide/images/hwset/M3264.jpg"
  ]
 },
 {
  "id": 2627,
  "key": "100-m3264-boss",
  "sku": "M3264",
  "name": "1970 Ford Mustang Boss 429 White",
  "color": "#eeeae0",
  "interior": "#202022",
  "coat": "enamel",
  "donor": "boss",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/1970-ford-mustang-boss-2008-blanc-m3264",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/120224/01_e5c762d5-a59f-4f49-b013-04a314d47548.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1970 Ford Mustang (Boss 429)-16250-75566a0d.jpg?v=",
   "https://catalog.hwcollectorsnews.com/Castings/Details/bec1e392-02b3-4ec8-a7ec-12ae38d34aa3",
   "https://southtexasdiecast.com/hwguide/images/hwset/M3264.jpg"
  ]
 },
 {
  "id": 2628,
  "key": "100-m3696-210",
  "sku": "M3696",
  "name": "1956 Chevrolet 210 Sedan Red",
  "color": "#ae2b3b",
  "interior": "#942832",
  "coat": "metalflake",
  "donor": "210",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/56-chevy-210-sedan-2008-rouge-m3696",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/104471/01_25695517-1243-44b1-995a-242b71ecf60b.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/104473/02_0178fa84-f23f-4230-9b3c-41343492f7a3.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_56 Chevy 210-19272-94f2a3d8.jpg?v=",
   "https://hwcollectorsnews.com/wp-content/uploads/2021/12/DSCN6612.jpg",
   "https://hwcollectorsnews.com/56-chevy-210-2-door-sedan-75mm-1999/",
   "https://southtexasdiecast.com/hwguide/images/hwset/M3696.jpg"
  ]
 },
 {
  "id": 2629,
  "key": "100-m3696-nomad",
  "sku": "M3696",
  "name": "1957 Chevrolet Nomad Stock Blue",
  "color": "#81c7cf",
  "interior": "#eae7df",
  "coat": "enamel",
  "donor": "nomad",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/1957-chevy-nomad-2008-bleu-m3696",
   "https://southtexasdiecast.com/hwguide/images/hwset/M3696.jpg",
   "https://hwcollectorsnews.com/1957-chevy-nomad-stock-75mm-2000/",
   "https://www.hwcgarage.com/en/vehicle/1957-chevy-nomad-2001-jaune-54653",
   "https://www.hwcgarage.com/en/vehicle/1957-chevy-nomad-2003-noir-57346",
   "https://southtexasdiecast.com/hwguide/images/hwset/24553.jpg"
  ]
 }
];
const donor={boss,camaro,'210':chevy,custom:chevy,nomad:chevy};
const fresh=(r,c)=>{
 if(r.donor==='custom')return {...c,year:1952,make:'Chevrolet',dims:{length:5.05,width:1.95,height:1.43,wheelbase:3.04,trackF:1.52,trackR:1.49},tyres:{front:'205/55 R16',rear:'215/55 R16',rimF:16,rimR:16},ps:250,kw:184,nm:375,kg:1490,zero100:8.8,vmax:175,castingLengthMm:76,open:{name:['开机盖','关机盖'],view:2,angle:1.03,shot:{a:-1.16,R:9.2,h:3.05,y:.92,z:-.5}}};
 if(r.donor==='nomad'){const {open,...rest}=c;return {...rest,year:1957,make:'Chevrolet',engine:'V8 · 模拟估算',dims:{length:5.09,width:1.95,height:1.58,wheelbase:2.76,trackF:1.53,trackR:1.51},tyres:{front:'205/70 R15',rear:'215/70 R15',rimF:15,rimR:15},ps:245,kw:180,nm:385,kg:1620,zero100:9.2,vmax:177,castingLengthMm:75,open:{name:['开机盖','关机盖'],view:1,angle:1.02,shot:{a:.62,R:7.2,h:3.0,y:.82,z:-.60}}};}
 return c;
};
export const CARS=rows.map(r=>{const c=fresh(r,donor[r.donor]);return {...c,id:r.id,key:r.key,code:'HF'+(r.id-2600).toString(36).toUpperCase(),sku:r.sku,physicalSku:r.sku,physicalEdition:'2008-'+r.sku+'-'+r.key.slice(4),hundredReleaseYear:2008,series:'100% 限定',name:r.name+' · 100%',short:r.name,collection:'HOT WHEELS 100% / 2008 / '+r.sku+' · '+r.name,estimated:true,paint:r.color,trim:r.interior,wheel:'#d8d8d4',photoProportions:{wheelbase:c.dims.wheelbase/c.dims.length,height:c.dims.height/c.dims.length,method:'physical photo estimates, not factory measurements'},sources:r.src.map(u=>['实体版本照片及目录',u.replaceAll("'",'%27').replaceAll(' ','%20')])};});
export const PAINT=Object.fromEntries(rows.map(r=>{const c=CARS.find(c=>c.id===r.id);return [r.key,{id:r.id,number:'HW100-'+r.id,atlas:{half:c.dims.length*.56,y:Math.min(1,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:r.name+' '+r.sku+' · 实体原版',ink:r.color,paint:r.color,coat:idCoat(r.coat),art:1},{name:r.name+' '+r.sku+' · 原色净漆（模拟）',ink:r.color,paint:r.color,coat:idCoat(r.coat)},{name:r.name+' '+r.sku+' · 石墨（模拟）',ink:'#292d34',paint:'#292d34',coat:idCoat('metalflake')}]}]}));
const S='#d3d3cc',K='#151719',W='#efeee8',O='#e75122',B='#b4c5d4';
const z=(d,front,wb)=>d-front-wb/2;
const bossArt=(a,red)=>a.both(()=>{const x=d=>z(d,1.06,2.75);a.word('BOSS',x(1.58),.485,.058,S,{squash:.87});a.word('429',x(1.58),.430,.055,S,{squash:.87});if(red){a.line(K,.026,[x(.38),.37],[x(4.56),.37]);a.line(K,.015,[x(.45),.40],[x(4.52),.40]);}});
export const ART={
 '100-m3689':[a=>bossArt(a,true)],
 '100-m3690':[()=>{}],
 '100-m3264-camaro':[a=>a.both(()=>{const x=d=>z(d,.83,2.67);
  // Continuous tapered top stripe, silver flame-shaped ring and orange word
  // on the blue door rather than crossing the stripe. Direct OTD side reference.
  const stripe=[[x(.36),.84],[x(1.15),.84,x(1.95),.87,x(2.94),.84],[x(3.46),.88,x(4.08),.89,x(4.41),.85],[x(4.08),.83,x(3.60),.79,x(3.39),.73],[x(3.14),.67,x(2.94),.72,x(2.59),.76],[x(2.03),.79,x(1.35),.78,x(.40),.68]];
  a.fill(B,...stripe);
  a.fill(O,[x(.39),.824],[x(1.15),.824,x(1.95),.85,x(2.94),.824],[x(3.46),.863,x(4.08),.873,x(4.35),.85],[x(4.07),.841,x(3.61),.80,x(3.40),.749],[x(3.14),.697,x(2.94),.742,x(2.59),.779],[x(2.03),.807,x(1.35),.796,x(.43),.708]);
  const flame=[[x(1.79),.55],[x(1.91),.67,x(2.27),.72,x(2.70),.70],[x(2.96),.69,x(3.08),.76,x(3.34),.74],[x(3.19),.67,x(3.17),.62,x(3.31),.59],[x(3.08),.56,x(3.02),.51,x(2.89),.48],[x(2.75),.41,x(2.37),.39,x(2.11),.43],[x(1.86),.46,x(1.79),.49,x(1.79),.55]];
  a.fill(B,...flame);a.fill('#2268bb',[x(1.85),.55],[x(1.96),.65,x(2.27),.69,x(2.70),.675],[x(2.98),.66,x(3.06),.70,x(3.23),.71],[x(3.11),.64,x(3.06),.60,x(3.21),.59],[x(3.02),.54,x(2.98),.51,x(2.86),.505],[x(2.71),.446,x(2.37),.42,x(2.12),.455],[x(1.93),.48,x(1.85),.51,x(1.85),.55]);
  a.word('HOT WHEELS',x(2.49),.555,.155,O,{slant:true,squash:.83});
  a.word('Firestone',x(1.47),.67,.069,W,{squash:.84});a.word('BOSS',x(1.47),.56,.066,W,{slant:true});a.word('Holley',x(1.47),.475,.066,W,{slant:true});
  a.word('Camaro',x(.48),.765,.05,W,{slant:true});
  for(let j=0;j<3;j++)a.line(S,.014,[x(3.08+j*.075),.40],[x(3.22+j*.075),.56]);})],
 '100-m3264-boss':[a=>bossArt(a,false)],
 '100-m3696-210':[a=>a.both(()=>{const x=d=>z(d,.99,2.9);a.word('Chevy',x(1.51),.58,.09,S,{slant:true});a.word('Power',x(1.51),.49,.08,S,{slant:true});})],
 '100-m3696-nomad':[()=>{}]
};
