// 1998 Barris Kustom and American Graffiti sets: individual physical castings.
import {CARS as Late} from './road100-late-b-data.js?v=1';
import {CARS as Mid} from './road100-mid-a-data.js?v=1';
import {CARS as Old} from './road100-99-d-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const spec=(make,year,d,ty,p,engine)=>{const [length,width,height,wheelbase,trackF,trackR]=d,[front,rear,rimF,rimR]=ty,[ps,nm,kg,zero100,vmax,redline,gears]=p;return {make,year,estimated:true,engine,layout:'前置后驱',gearbox:gears+' 速（模拟）',drive:'RWD',gears,shift:.30,ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,rpm:{torque:[Math.round(redline*.58),Math.round(redline*.58)],power:[Math.round(redline*.89),Math.round(redline*.89)]},ratios:null,dims:{length,width,height,wheelbase,trackF,trackR},tyres:{front,rear,rimF,rimR},est:{lat:.88,brake:.86,down:0,downAt:240,redline,front:.52}};};
const donor={merc51:Late.find(c=>c.id===2609),merc49:Late.find(c=>c.id===2607),ford:Mid.find(c=>c.id===2200),belair:Old.find(c=>c.id===2068),
ala:spec('Ford · George Barris',1929,[3.93,1.77,1.59,2.62,1.39,1.42],['165/80 R14','205/80 R14',14,14],[235,340,1100,7.6,190,5800,3],'Dodge Red Ram Hemi V8 · 模拟估算'),
elvis:spec('Cadillac · George Barris',1965,[5.69,2.029,1.37,3.289,1.588,1.588],['215/75 R15','215/75 R15',15,15],[345,651,2114,8.9,185,5200,3],'7.0 L Cadillac V8 · 模拟估算')};
const rows=[
 {
  "id": 2031,
  "key": "100-17632-merc51",
  "sku": "17632",
  "name": "1951 Hirohata Mercury Barris",
  "paint": "#85d9ac",
  "trim": "#f1ebd9",
  "wheel": "#c8c9c7",
  "mm": 85,
  "donor": "merc51",
  "coat": "enamel",
  "refs": [
   "https://www.hwcgarage.com/en/vehicle/51-merc-1998-vert-17632",
   "https://catalog.hwcollectorsnews.com/Variation/Details/2f920483-66dc-41b4-a6b1-93b78002b921",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/10897/01_a5356e36-508c-4f2e-900a-b51580fa966c.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Hirohata (_51) Merc -28114-23ac791a.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Hirohata (_51) Merc -28114-786dc10e.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Hirohata (_51) Merc -28114-61c74f84.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Hirohata (_51) Merc -28114-270c1189.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Hirohata (_51) Merc -28114-1c96a767.jpg?v=",
   "https://southtexasdiecast.com/hwguide/images/hwset/1951mercury_17632.jpg"
  ]
 },
 {
  "id": 2032,
  "key": "100-17632-merc49",
  "sku": "17632",
  "name": "1949 Mercury Barris Kustom",
  "paint": "#cf2f2a",
  "trim": "#e6dfcf",
  "wheel": "#c8c9c7",
  "mm": 80,
  "donor": "merc49",
  "coat": "metalflake",
  "refs": [
   "https://www.hwcgarage.com/en/vehicle/49-merc-1998-rouge-17632",
   "https://catalog.hwcollectorsnews.com/Variation/Details/628601bb-fbe1-4220-97a1-a33c8e3fc8c8",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/11078/01_70475df7-b4c1-4d39-a147-07daed2ae5ad.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/11079/02_446feb07-6961-44ab-bf9e-d395111b883e.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_49 Merc-19260-16662667.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_49 Merc-19260-d53e2675.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_49 Merc-19260-59358a1d.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_49 Merc-19260-1f422b6e.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_49 Merc-19260-f687a347.jpg?v="
  ]
 },
 {
  "id": 2033,
  "key": "100-17632-ala",
  "sku": "17632",
  "name": "1929 Ford Ala Kart Barris",
  "paint": "#eeeae0",
  "trim": "#e6e1d6",
  "wheel": "#c8c9c7",
  "mm": 62,
  "donor": "ala",
  "coat": "enamel",
  "refs": [
   "https://www.hwcgarage.com/en/vehicle/ala-kart-1998-blanc-17632",
   "https://catalog.hwcollectorsnews.com/Variation/Details/32628849-46c3-4a7b-b092-23ce20d36618",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/10616/01_f2546c59-5680-4f22-b283-18c838dd2ab2.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/10622/02_6524f677-5891-47de-9339-dc0785263b03.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/10628/03_c76ed800-493c-401d-b779-3439e813e554.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Ala Kart-28284-739c5860.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Ala Kart-28284-ab0a0032.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Ala Kart-28284-b12445bb.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Ala Kart-28284-6b8caffd.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Ala Kart-28284-36dca109.jpg?v=",
   "https://www.thehenryford.org/collections/explore/articles/detail/articles/2015/11/07/george-barris",
   "https://www.hotrod.com/news/0809rc-1929-ford-roadster-pickup-ala-kart"
  ]
 },
 {
  "id": 2034,
  "key": "100-17632-elvis",
  "sku": "17632",
  "name": "1965 Elvis Dream Cadillac Barris",
  "paint": "#d3a249",
  "trim": "#f3e5cb",
  "wheel": "#dbb96d",
  "mm": 88,
  "donor": "elvis",
  "coat": "metalflake",
  "refs": [
   "https://www.hwcgarage.com/en/vehicle/elvis-dream-cadillac-1998-dore-17632",
   "https://catalog.hwcollectorsnews.com/Variation/Details/f4f5c0b4-3f9f-47c7-9000-2f14c676e4a2",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9938/01_9e9de00b-689d-4e27-b764-c42af9ebe9a3.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9942/02_e3502b38-5db8-45fd-9977-c7daceb8bd7c.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Elvis Cadillac-28283-f2f6dcf1.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Elvis Cadillac-28283-ec7439c1.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Elvis Cadillac-28283-ec122165.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Elvis Cadillac-28283-c4161b53.jpg?v=",
   "https://www.uscars.biz/uscars/cadillac-documents/1965_Cadillac_VVI.pdf#page=108",
   "https://hwcollectorsnews.com/elvis-dream-cadillac-88mm-1997-legends/"
  ]
 },
 {
  "id": 2035,
  "key": "100-19025-ford",
  "sku": "19025",
  "name": "1932 Ford Coupe American Graffiti",
  "paint": "#efd81e",
  "trim": "#222224",
  "wheel": "#c7c8c8",
  "mm": 60,
  "donor": "ford",
  "coat": "enamel",
  "refs": [
   "https://www.hwcgarage.com/en/vehicle/32-ford-coupe-1998-jaune-19025",
   "https://catalog.hwcollectorsnews.com/Variation/Details/b26b82c6-79a3-4811-b7cf-93570f264992",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/11004/01_20938338-aed3-4a83-a45d-3e9b9fd58029.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/11007/02_7c067484-97d5-412e-ab52-a41c0be1b5fb.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/11016/03_34c6e91b-7843-48ab-86f9-c3975c7ce869.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/11019/04_f832fbf7-f01c-4571-a512-330e52216737.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_32 Ford Coupe-14568-18a817c0.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_32 Ford Coupe-14568-e9195702.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_32 Ford Coupe-14568-d0107803.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_32 Ford Coupe-14568-c2c7652b.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_32 Ford Coupe-14568-82a7e177.jpg?v=",
   "https://southtexasdiecast.com/hwguide/images/hwset/19025.jpg"
  ]
 },
 {
  "id": 2036,
  "key": "100-19025-belair",
  "sku": "19025",
  "name": "1955 Chevrolet Bel Air American Graffiti",
  "paint": "#17191c",
  "trim": "#191a1b",
  "wheel": "#d2d2d0",
  "mm": 78,
  "donor": "belair",
  "coat": "enamel",
  "refs": [
   "https://www.hwcgarage.com/en/vehicle/55-chevy-bel-air-1998-noir-19025",
   "https://catalog.hwcollectorsnews.com/Variation/Details/09f2d9e6-7afa-4369-9fae-f0a96bbc2d95",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/11242/01_116d093c-2973-4d8a-83e9-e6a57aa174f5.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/11244/02_b624522f-cb68-4da4-b47b-b05e6bd706cb.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1955 Chevy Bel Air-16822-a4bb25a3.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1955 Chevy Bel Air-16822-913d1460.jpg?v=",
   "https://southtexasdiecast.com/hwguide/images/hwset/19025.jpg"
  ]
 }
];
export const CARS=rows.map(r=>({...donor[r.donor],id:r.id,key:r.key,code:'J'+(r.id-2000).toString(36).toUpperCase().padStart(2,'0'),sku:r.sku,physicalSku:r.sku,physicalEdition:'1998-'+r.key.slice(4),hundredReleaseYear:1998,series:'100% 限定',name:r.name+' · 100%',short:r.name,collection:'HOT WHEELS 100% / 1998 / '+r.sku,paint:r.paint,trim:r.trim,wheel:r.wheel,...(['merc51','merc49'].includes(r.donor)?{dims:{...donor[r.donor].dims,height:1.37}}:{}),castingLengthMm:r.mm,sources:r.refs.map(u=>['实体版本与照片；原型资料',u.replaceAll("'",'%27').replaceAll(' ','%20')])}));
export const PAINT=Object.fromEntries(rows.map(r=>[r.key,{id:r.id,number:'HW100-'+r.id,atlas:{half:Math.max(2.4,donor[r.donor].dims.length*.56),y:Math.min(1,1.55/donor[r.donor].dims.height),side:donor[r.donor].dims.width*.34},finishes:[{name:r.name+' '+r.sku+' · 实体原版',ink:r.paint,paint:r.paint,coat:idCoat(r.coat),art:1},{name:r.name+' '+r.sku+' · 原色净漆（模拟）',ink:r.paint,paint:r.paint,coat:idCoat(r.coat)},{name:r.name+' '+r.sku+' · 石墨（模拟）',ink:'#2c3036',paint:'#2c3036',coat:idCoat('metalflake')}]}]));
const gold='#c89642',purple='#9553b2',white='#f2eddf',steel='#c6c8c6',z=(front,wb,d)=>d-front-wb/2;
export const ART=Object.fromEntries(rows.map(r=>[r.key,[a=>{
 if(r.donor==='merc51'){const Z=d=>z(1.06,3.02,d);a.both(()=>{a.fill('#145d45',[Z(1.44),.22],[Z(1.44),.46,Z(1.75),.61,Z(2.55),.65],[Z(3.35),.60,Z(3.69),.44,Z(3.76),.34],[Z(3.64),.22]);a.line(steel,.021,[Z(1.44),.46],[Z(1.75),.61,Z(2.55),.65,Z(3.35),.60],[Z(3.69),.44,Z(3.76),.34]);});}
 if(r.donor==='merc49'){const Z=d=>z(1.04,3,d),pin=(a,center,y,turn)=>{for(const s of [-1,1]){a.line('#e7c158',.015,[center,y],[center+s*.055,y+.17],[center+s*.12,y+.08],[center+s*.26,y-.012]);a.line('#b4d7ed',.010,[center,y-.012],[center+s*.040,y+.12],[center+s*.09,y+.038],[center+s*.18,y-.018]);}};a.top(()=>pin(a,Z(.60),0,0));a.tail(()=>pin(a,0,.67,0));}
 if(r.donor==='ala'){const Z=d=>z(.64,2.62,d);a.both(()=>{for(const [start,end,h] of [[.36,1.37,.76],[2.73,3.58,.65]]){a.fill(purple,[Z(start),h-.025],[Z(start+.35),h+.04],[Z(end),h+.015],[Z(start+.38),h-.06]);a.fill(gold,[Z(start+.05),h-.014],[Z(start+.37),h+.028],[Z(end-.06),h+.010],[Z(start+.40),h-.045]);}a.line(purple,.023,[Z(1.61),1.06],[Z(2.59),1.06]);});a.top(()=>{for(const x of [-.29,.29])for(let j=0;j<3;j++){a.line('#6f5d61',.010,[Z(1.76),x+j*.045],[Z(2.62),x+j*.045]);a.line('#6f5d61',.010,[Z(2.86),x+j*.045],[Z(3.66),x+j*.045]);}a.line(purple,.035,[Z(.30),0],[Z(.66),-.08],[Z(.94),0],[Z(.66),.08],[Z(.30),0]);a.line(gold,.019,[Z(.39),0],[Z(.66),-.04],[Z(.86),0],[Z(.66),.04],[Z(.39),0]);});}
 if(r.donor==='elvis'){const Z=d=>z(1.05,3.289,d);a.both(()=>{a.word('Elvis',Z(2.61),.59,.24,'#9c392c',{slant:true,squash:.9});a.word('Elvis',Z(2.61),.59,.20,'#f6e4c4',{slant:true,squash:.9});a.word('DREAM CADILLAC',Z(3.64),.62,.055,'#e4e0cc',{squash:.9});});a.top(()=>{a.word('Barris',Z(.72),0,.11,white,{turn:Math.PI/2,slant:true});});}
 if(r.donor==='belair'){a.both(()=>a.line(steel,.022,[z(1.00,2.91,.62),.76],[z(1.00,2.91,4.81),.85]));}
}]]));
