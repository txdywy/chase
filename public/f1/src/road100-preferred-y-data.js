// 2002 two-packs: exact independent physical editions and authentic documented openings.
import {idCoat} from './roadid-tools.js?v=1';
import {CARS as W} from './road100-preferred-w-data.js?v=1';
import {CARS as EB} from './road100-early-b-data.js?v=1';
const rows=[
  {
    "id": 2397,
    "key": "100-53571-pure-hell",
    "sku": "53571",
    "name": "Pure Hell Fuel Altered Dark Red",
    "paint": "#8c2526",
    "trim": "#202022",
    "mm": 53,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/pure-hell-2002-rouge-53571",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/15684/01_f965a4e9-813c-4523-bff8-1cd53cda5824.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53571.jpg",
      "https://hwcollectorsnews.com/pure-hell-53mm-2002/"
    ]
  },
  {
    "id": 2398,
    "key": "100-53571-winged-express",
    "sku": "53571",
    "name": "Winged Express Fuel Altered Red",
    "paint": "#c12229",
    "trim": "#202022",
    "mm": 64,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/winged-express-2002-rouge-53571",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/15599/01_7f2b1792-2cf1-4fc1-bff1-0b62333b3da3.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53571.jpg",
      "https://hwcollectorsnews.com/winged-express-64mm-2002/"
    ]
  },
  {
    "id": 2399,
    "key": "100-53692-biarritz",
    "sku": "53692",
    "name": "1953 Cadillac Biarritz Yellow",
    "paint": "#f5d52a",
    "trim": "#e5d5ae",
    "mm": 80,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/1953-biarritz-2002-jaune-53692",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/16836/01_669b5bcc-5960-490c-b716-7b8dae003679.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53692.jpg",
      "https://hwcollectorsnews.com/1953-biarritz-80mm-2002/"
    ]
  },
  {
    "id": 2400,
    "key": "100-53692-eldorado",
    "sku": "53692",
    "name": "1957 Cadillac Eldorado Green",
    "paint": "#109b50",
    "trim": "#f0ede3",
    "mm": 87,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/1957-cadillac-eldorado-2002-vert-53692",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/123060/01_250fedc7-7aa4-4a1b-b516-c5a0e5789afd.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53692.jpg",
      "https://hwcollectorsnews.com/57-cadillac-eldorado-87mm-1997/"
    ]
  },
  {
    "id": 2401,
    "key": "100-53695-hemisfear",
    "sku": "53695",
    "name": "Foose HemisFear Orange",
    "paint": "#ec6a20",
    "trim": "#ece7dd",
    "mm": 70,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/hemisfear-2002-orange-53695",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/16746/01_c8a8634b-e125-4487-8e1a-a9fb6a9fcaca.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53695.jpg",
      "https://hwcollectorsnews.com/164-100-cool-collectibles/"
    ]
  },
  {
    "id": 2402,
    "key": "100-53695-manhattan",
    "sku": "53695",
    "name": "Foose Manhattan Blue",
    "paint": "#143574",
    "trim": "#e8e6e1",
    "mm": 85,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/manhattan-2002-bleu-53695",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/16425/01_93f5c7ac-a4f4-45a5-a79c-a4168ba5f587.webp",
      "https://southtexasdiecast.com/hwguide/images/hwset/53695.jpg",
      "https://hwcollectorsnews.com/manhattan-85mm-2002/"
    ]
  }
];
const spec=(make,year,dims,tyres,engine,ps,nm,kg,zero100,vmax,redline,cda,layout='前置后驱')=>({make,year,dims:{length:dims[0],width:dims[1],height:dims[2],wheelbase:dims[3],trackF:dims[4],trackR:dims[5]},tyres:{front:tyres[0],rear:tyres[1],rimF:tyres[2],rimR:tyres[3]},engine,ps,nm,kw:Math.round(ps*.7355),kg,zero100,vmax,rpm:{torque:[Math.round(redline*.55),Math.round(redline*.65)],power:[Math.round(redline*.82),Math.round(redline*.90)]},est:{lat:.90,brake:.89,down:0,downAt:230,redline,front:.52,...(cda?{cda}:{})},layout,drive:'RWD',gears:4,gearbox:'模拟 4 速',shift:.27,ratios:null});
const wing=spec('Marcellus & Borsch',1967,[3.88,1.82,1.86,2.72,1.32,1.51],['155/80 R13','305/65 R15',13,15],'机械增压 V8 · 模拟估算',550,760,1040,4.0,240,6800,null);
const hemi=spec('Foose',2002,[4.56,1.90,1.25,2.98,1.52,1.57],['195/55 R17','285/40 R19',17,19],'Hemi V8 · 模拟估算',420,550,1200,4.4,255,6500,null,'中置后驱');
const man={...spec('Foose',2002,[5.37,2.02,1.38,3.12,1.56,1.66],['215/65 R16','245/60 R16',16,16],'改装 V8 · 模拟估算',330,460,1580,6.7,230,6200,null),open:{name:['开机盖','合机盖'],view:2,angle:1.05,shot:{a:-1.06,R:11.2,h:3.6,y:1.22,z:-.55}}};
const data=[W.find(c=>c.id===2384),wing,W.find(c=>c.id===2385),EB.find(c=>c.id===2006),hemi,man];
export const CARS=rows.map((r,i)=>{const {open,...d}=data[i];return {...d,...([2,5].includes(i)?{open}:{}),id:r.id,key:r.key,name:r.name+' · 100%',short:r.name,code:'Y'+(i+1).toString(36).toUpperCase().padStart(2,'0'),sku:r.sku,physicalSku:r.sku,physicalEdition:'2002-'+r.key.slice(4),hundredReleaseYear:2002,series:'100% 限定',collection:'HOT WHEELS 100% / 2002 '+['Fuel Altereds','Fuel Altereds','John D’Agostino Kustoms','John D’Agostino Kustoms','Foose Design','Foose Design'][i]+' / '+r.sku,estimated:true,paint:r.paint,trim:r.trim,wheel:i===1?'#bd9b39':'#cecfc9',castingLengthMm:r.mm,sources:r.refs.map(u=>['实体版次及照片',u.replaceAll(' ','%20')])};});
export const PAINT=Object.fromEntries(rows.map((r,i)=>{const c=CARS[i];return[r.key,{id:r.id,number:'HW100-'+r.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.32},finishes:[{name:r.name+' '+r.sku+' · 实体原版',ink:r.paint,paint:r.paint,coat:idCoat([0,3,5].includes(i)?'metalflake':'enamel'),art:1},{name:r.name+' · 原色净漆（模拟）',ink:r.paint,paint:r.paint,coat:idCoat('enamel')},{name:r.name+' · 石墨（模拟）',ink:'#2b2d32',paint:'#2b2d32',coat:idCoat('metalflake')}]}];}));
const W0='#f6f2e6',K='#1b1c1e',S='#ced0cf',R='#bd2227',Y='#edd13d';const z=(d,f,w)=>d-f-w/2;
function pure(a){const q=d=>z(d,.45,2.37);a.both(()=>{a.fill(Y,[q(1.75),.39],[q(2.74),.39],[q(2.74),.71],[q(1.88),.74]);a.fill(R,[q(1.80),.42],[q(2.69),.42],[q(2.69),.68],[q(1.93),.70]);for(let j=0;j<3;j++){const p=[],n=[];for(let k=0;k<=28;k++){const t=k/28,d=1.88+.76*t,y=.46+j*.087+.047*Math.sin(2*Math.PI*t+j*.5)*Math.sin(Math.PI*t),w=.038*(1-t)*(.65+.35*Math.sin(4*Math.PI*t)**2);p.push([q(d),y+w]);n.unshift([q(d),y-w]);}a.fill(W0,...p,...n);}a.word('PURE HELL',q(2.52),.79,.113,W0,{slant:1,squash:.69});});a.top(()=>a.word('DALE EMORY',q(3.02),0,.10,W0,{squash:.70}));}
function wingArt(a){const q=d=>z(d,.46,2.72);a.both(()=>{a.fill(W0,[q(2.03),.51],[q(3.0),.51],[q(3.12),.86],[q(1.96),.86]);a.fill(R,[q(2.09),.54],[q(2.97),.54],[q(3.07),.82],[q(2.04),.82]);a.word('WINGED',q(2.55),.74,.113,W0,{squash:.70});a.word('EXPRESS',q(2.55),.61,.113,W0,{squash:.70});a.word('MARCELLUS & BORSCH',q(2.42),.90,.060,W0,{squash:.58});});}
function hemiArt(a){const q=d=>z(d,.68,2.98);a.both(()=>a.word('HEMISFEAR',q(3.06),.45,.079,K,{slant:1,squash:.71}));}
function manArt(a){const q=d=>z(d,1.07,3.12);a.both(()=>{a.fill(W0,[q(3.65),.37],[q(5.19),.42],[q(5.21),.59],[q(4.36),.61],[q(3.79),.56]);a.line(S,.015,[q(.40),.76],[q(3.22),.83]);});}
export const ART=Object.fromEntries(rows.map((r,i)=>[r.key,[[pure,wingArt,()=>{},()=>{},hemiArt,manArt][i]]]));
