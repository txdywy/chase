// Candidate wave7 exact physical editions. Independent paint references retained.
import {CARS as Late} from './road100-late-f-data.js?v=1';
import {CARS as C2} from './road100-early-e-data.js?v=1';
import {CARS as C3} from './road100-mid-b-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const donors=[...Late,...C2,...C3];
const rows=[
  {
    "id": 2242,
    "key": "100-53540-bizarro",
    "sku": "53540",
    "name": "Bizarro Lost Treasures",
    "year": 2002,
    "mm": 80,
    "paint": "#4c9baa",
    "trim": "#b29077",
    "wheel": "#b4a99d",
    "coat": "satin",
    "donor": 2240,
    "openVerified": true,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/bizarro-2002-bleu-53540",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://catalog.hwcollectorsnews.com/Castings/Details/5befdaa1-1185-4047-8162-e3f683c613f2",
      "https://catalog.hwcollectorsnews.com/Variation/Details/a51cd53d-429b-4bd4-b9a7-86bdbf36f573",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15987/01_0422262e-8360-419c-ab05-11a9cb7f574c.webp",
      "https://hwcollectorsnews.com/bizarro-80mm-2000/",
      "https://southtexasdiecast.com/hwguide/images/hwset/53540.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Bizarro-28088-5ba8936f.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Bizarro-28088-54a659be.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Bizarro-28088-a1fec8c0.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Bizarro-28088-a6384560.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Bizarro-28088-fd45686f.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Bizarro-28088-9c039f32.jpg?v="
    ]
  },
  {
    "id": 2243,
    "key": "100-53543-stock",
    "sku": "53543",
    "name": "1967 Corvette 427 Lime",
    "year": 2002,
    "mm": 69,
    "paint": "#adbf22",
    "trim": "#16171b",
    "wheel": "#c4c5c3",
    "coat": "metalflake",
    "donor": 2027,
    "openVerified": true,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/1967-corvette-2002-vert-53543",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://catalog.hwcollectorsnews.com/Castings/Details/abde27de-d3a3-404a-8ae9-d45482d8f028",
      "https://catalog.hwcollectorsnews.com/Variation/Details/86fd49a4-59cf-4778-8991-4a6299a04c97",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/16510/01_e2544b42-f905-4004-a1d1-a6709ec7d9c9.webp",
      "https://hwcollectorsnews.com/67-corvette-stingray-69mm-1998/",
      "https://southtexasdiecast.com/hwguide/images/hwset/53543.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/67 Corvette Stingray-19199-d908e735.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/67 Corvette Stingray-19199-6472062d.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/67 Corvette Stingray-19199-f7f6d63d.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/67 Corvette Stingray-19199-3c533503.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/67 Corvette Stingray-19199-37a9752f.jpg?v="
    ]
  },
  {
    "id": 2244,
    "key": "100-53543-prostreet",
    "sku": "53543",
    "name": "Corvette Pro Street Hard Knocks",
    "year": 2002,
    "mm": 80,
    "paint": "#1454aa",
    "trim": "#17191d",
    "wheel": "#c8caca",
    "coat": "metalflake",
    "donor": 2210,
    "openVerified": false,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/1967-corvette-pro-street-2002-bleu-53543",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://catalog.hwcollectorsnews.com/Castings/Details/5589cfb5-14e3-4b9d-b3ee-4756a96b68e5",
      "https://catalog.hwcollectorsnews.com/Variation/Details/c8b29f54-5585-4f3e-89f7-921dfbb96368",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/16326/01_5ea684a7-d4e6-4c46-b1f6-7aaec97522b5.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/16328/02_e2007a36-8799-41fe-a0ce-1025532daefb.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/16331/03_45340e18-f83e-4ac8-b233-524cc2c6508f.webp",
      "https://hwcollectorsnews.com/1967-pro-street-corvette-80mm-2002/",
      "https://southtexasdiecast.com/hwguide/images/hwset/53543.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/1967 Pro Street Corvette-27580-7f73f47c.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/1967 Pro Street Corvette-27580-dc160055.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/1967 Pro Street Corvette-27580-58bf9b75.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/1967 Pro Street Corvette-27580-b39c7d64.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/1967 Pro Street Corvette-27580-b752ea07.jpg?v="
    ]
  },
  {
    "id": 2245,
    "key": "100-53546-focus",
    "sku": "53546",
    "name": "Ford Focus Super Street",
    "year": 2002,
    "mm": 62,
    "paint": "#eacf0b",
    "trim": "#15161a",
    "wheel": "#ebecea",
    "coat": "enamel",
    "donor": 2241,
    "openVerified": true,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/ford-focus-2002-jaune-53546",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://catalog.hwcollectorsnews.com/Castings/Details/3e5a45c4-003d-46fb-aaae-58c299bb4baf",
      "https://catalog.hwcollectorsnews.com/Variation/Details/0f82c905-36a6-479e-a09a-7f8d2169b2ed",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/16481/01_48ec39db-fa52-48e4-83a1-89ea3a097938.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/16483/02_34b55ec5-519e-4ba2-87bc-5fab6c5c98b2.webp",
      "https://hwcollectorsnews.com/ford-focus-62mm-2002/",
      "https://southtexasdiecast.com/hwguide/images/hwset/53546.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Ford Focus-15196-30784025.jpg?v="
    ]
  },
  {
    "id": 2246,
    "key": "100-53546-civic",
    "sku": "53546",
    "name": "Honda Civic Si Super Street",
    "year": 2002,
    "mm": 68,
    "paint": "#63bf23",
    "trim": "#141618",
    "wheel": "#cdd0d1",
    "coat": "metalflake",
    "donor": 2241,
    "openVerified": true,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/honda-civic-si-2002-vert-53546",
      "https://southtexasdiecast.com/hwguide/hwset.html",
      "https://catalog.hwcollectorsnews.com/Castings/Details/f14fc935-8b31-4c48-9e14-0298f31193de",
      "https://catalog.hwcollectorsnews.com/Variation/Details/1e44c0d2-65c5-4776-b2d8-79c889695be3",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/14979/01_162aacaa-739f-4f3e-a969-e0eb84946fc5.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/14982/02_ae048729-a205-44ae-88bb-1493380e313d.webp",
      "https://hwcollectorsnews.com/honda-civic-si-68mm-2002/",
      "https://southtexasdiecast.com/hwguide/images/hwset/53546.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Honda Civic SI-33902-38f21a79.jpg?v="
    ]
  },
  {
    "id": 2247,
    "key": "100-54554",
    "sku": "54554",
    "name": "Lamborghini Miura Red",
    "year": 2003,
    "mm": 70,
    "paint": "#e01f23",
    "trim": "#141518",
    "wheel": "#d4d4d2",
    "coat": "enamel",
    "donor": 2027,
    "openVerified": true,
    "refs": [
      "https://www.hwcgarage.com/en/vehicle/lamborghini-miura-1999-jaune-19901",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9532/02_a1140340-3308-4f9d-b4a3-24d53bb47df3.webp",
      "https://www.hwcgarage.com/en/vehicle/lamborghini-miura-2003-rouge-54554",
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://hwcollectorsnews.com/lamborghini-miura-70mm-1999/",
      "https://catalog.hwcollectorsnews.com/Castings/Details/146ec4fe-013f-479b-935a-e69e279aeaee",
      "https://catalog.hwcollectorsnews.com/Variation/Details/935e327b-a1c4-472d-a62b-d9bc225e3484",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Lamborghini Miura-18902-8915e7ce.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Lamborghini Miura-18902-42f9ebfa.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Lamborghini Miura-18902-a0c23b92.jpg?v=",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Lamborghini Miura-18902-2f47ff08.jpg?v=",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15272/01_3cabcbd4-e840-4729-8742-3d3bf157eeeb.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15275/02_46ee5d2f-5c86-4937-82f5-839bc022a6d7.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15284/03_01db71b3-a4d8-430d-8dac-999374b91095.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15287/04_e816a08d-3610-4ca4-9568-fed6b758ef69.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15288/05_7f090096-2911-42bb-a5f2-4662d3560e1d.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15289/06_ca71c0b6-4f8a-4c66-b2b2-1f86e040ca16.webp"
    ]
  }
];
const hood={name:['开机盖','关机盖'],view:1,angle:1.04,shot:{a:.75,R:8.5,h:3.2,y:1.05,z:-.4}};
const physical=r=>{
 const d=donors.find(c=>c.id===r.donor),{open,...base}=d;
 if(r.id===2243)return {...base,open:{...open,shot:{a:.70,R:9.5,h:3.8,y:1.05,z:-.25}}};
 if(r.id===2245)return {...base,open:{...open,shot:{...open.shot,R:9.1,h:3.35,y:1.05}}};
 if(r.id===2242)return {...base,open};
 if(r.id===2244)return base;
 if(r.id===2246)return {...base,year:2000,make:'Honda',engine:'1.6L VTEC · 改装模拟估算',layout:'前置横置',drive:'FWD',gears:5,gearbox:'5 速手动',shift:'manual',ps:178,kw:131,nm:176,kg:1160,zero100:7.7,vmax:207,rpm:{torque:[6400,6600],power:[7500,7900]},ratios:null,est:{lat:.92,brake:.92,down:0,downAt:220,redline:8250,front:.61,cda:.65},dims:{length:4.46,width:1.76,height:1.36,wheelbase:2.62,trackF:1.46,trackR:1.46},tyres:{front:'205/45 R16',rear:'205/45 R16',rimF:16,rimR:16},open:hood};
 return {...base,open:{name:['掀开后舱盖','合上后舱盖'],view:2,angle:.94,shot:{a:1.42,R:8.9,h:3.35,y:1.05,z:.38}},year:1968,make:'Lamborghini',engine:'3.9L V12 · 模拟估算',layout:'中置横置后驱',drive:'RWD',gears:5,gearbox:'5 速手动',shift:'manual',ps:350,kw:257,nm:355,kg:1280,zero100:6.5,vmax:275,rpm:{torque:[5000,5500],power:[6900,7200]},ratios:null,est:{lat:.91,brake:.9,down:0,downAt:250,redline:7800,front:.44,cda:.68},dims:{length:4.39,width:1.78,height:1.10,wheelbase:2.505,trackF:1.41,trackR:1.51},tyres:{front:'205/60 R15',rear:'215/60 R15',rimF:15,rimR:15}};
};
export const CARS=rows.map(r=>{const c=physical(r);return {...c,id:r.id,key:r.key,code:'J'+(r.id-2200).toString(36).toUpperCase().padStart(2,'0'),sku:r.sku,physicalSku:r.sku,physicalEdition:r.year+'-'+r.key.slice(4),hundredReleaseYear:r.year,series:'100% 限定',name:r.name+' · 100%',short:r.name,collection:'HOT WHEELS 100% / '+r.year+' / '+r.sku,paint:r.paint,trim:r.trim,wheel:r.wheel,castingLengthMm:r.mm,estimated:true,sources:r.refs.map(u=>['实体版本、同工具型与照片',u.replaceAll(' ','%20')])};});
const coat=k=>k==='satin'?[-1,.72,.035,0]:idCoat(k);
export const PAINT=Object.fromEntries(rows.map(r=>{const c=CARS.find(x=>x.id===r.id);return [r.key,{id:r.id,number:'HW100-'+r.id,atlas:{half:c.dims.length*.56,y:Math.min(1,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:r.name+' '+r.sku+' · 实体原版',ink:r.paint,paint:r.paint,coat:coat(r.coat),art:1},{name:r.name+' '+r.sku+' · 原色净漆（模拟）',ink:r.paint,paint:r.paint,coat:coat(r.coat)},{name:r.name+' '+r.sku+' · 石墨（模拟）',ink:'#292c31',paint:'#292c31',coat:idCoat('metalflake')}]}]}));
// Original physical art, no photographs embedded. Shape-specific graphic masks
// are in longitudinal model coordinates, repeated deterministically.
const black='#19191a', white='#f2f0e8', gold='#ffd822', silver='#c9d1d0', red='#d12d24';
const hash=(a,b)=>{let n=Math.sin(a*91.71+b*73.3)*43758.5453;return n-Math.floor(n);};
const spot=(a,c,x,y,r)=>a.fill(c,[x-r,y],[x-r*.2,y-r*.7],[x+r*.9,y-r*.3],[x+r*.6,y+r*.6],[x-r*.35,y+r*.72]);
const distressed=(a,x0,x1,y0,y1,mask,c,step=.031)=>{let i=0;for(let x=x0;x<x1;x+=step,i++){let j=0;for(let y=y0;y<y1;y+=step,j++){const px=x+(hash(i,j)-.5)*step,py=y+(hash(j,i+7)-.5)*step;if(hash(i+71,j+31)<mask(px,py))spot(a,c,px,py,step*(.12+.42*hash(i+11,j+3)));}}};
const blue='#165cbd', rust='#715e5b', rust2='#514542';
const flame=(a,c,z,x,w,len)=>a.fill(c,[z,x-w],[z+len*.24,x-w*.86,z+len*.33,x-w*.16,z+len*.55,x-w*.31],[z+len*.72,x-w*.55,z+len*.85,x-w*.09,z+len,x],[z+len*.84,x+w*.34,z+len*.70,x+w*.13,z+len*.52,x+w*.35],[z+len*.27,x+w*.74,z+len*.15,x+w*.65,z,x+w],[z,x-w]);
const decalBank=(a,z,y,fg)=>{for(let i=0;i<5;i++){a.fill(fg,[z-.035,y-i*.056-.018],[z+.10,y-i*.056-.018],[z+.10,y-i*.056+.018],[z-.035,y-i*.056+.018]);a.line(black,.007,[z-.021,y-i*.056],[z+.078,y-i*.056]);}};
export const ART={
 '100-53540-bizarro':[a=>{
  a.both(()=>{const edge=x=>.245+.085*Math.pow(Math.sin(1.9*x+1.2),2)+.030*Math.sin(17*x)+.013*Math.sin(44*x);let pts=[[-2.72,.07],[2.72,.07]];for(let x=2.72;x>=-2.72;x-=.047)pts.push([x,edge(x)]);a.fill(rust2,...pts);let second=[[-2.72,.15],[2.72,.15]];for(let x=2.72;x>=-2.72;x-=.043)second.push([x,edge(x)+.012*Math.sin(31*x)]);a.fill(rust,...second);const mask=(x,y)=>Math.min(.9,Math.max(0,1-(y-edge(x))/.15))*((.67+.3*Math.sin(12*x)**2));distressed(a,-2.71,2.71,.22,.57,mask,rust2,.024);distressed(a,-2.71,2.71,.20,.52,(x,y)=>mask(x,y)*.45,'#ab8e7f',.034);});
  a.top(()=>{a.fill(rust,[-2.54,-.44],[-2.32,-.62],[-1.31,-.58],[-.81,-.39],[-.75,0],[-.81,.39],[-1.31,.58],[-2.32,.62],[-2.54,.44]);a.fill(rust,[1.13,-.48],[1.35,-.58],[2.11,-.47],[2.33,-.31],[2.33,.31],[2.11,.47],[1.35,.58],[1.13,.48]);const edge=(x,y)=>Math.exp(-((Math.abs(y)-(.43+.13*Math.sin(2.7*x)))**2)/.015)*.65;for(const [x0,x1] of [[-2.6,-.7],[1.03,2.49]]){distressed(a,x0,x1,-.73,.73,edge,rust2,.035);distressed(a,x0,x1,-.70,.70,(x,y)=>edge(x,y)*.45,'#a48981',.043);}});a.tail(()=>distressed(a,-.75,.75,.3,.65,()=>.42,rust2,.03));}],
 '100-53543-stock':[a=>{a.top(()=>{a.fill(black,[-1.76,-.43],[-.75,-.42],[-.75,.42],[-1.76,.43]);for(const y of [-.24,.24]){a.word('427',-1.13,y,.22,'#dc4d31',{turn:Math.PI/2,squash:.86});a.word('427',-1.13,y,.17,'#f3d2a9',{turn:Math.PI/2,squash:.86});}});}],
 '100-53543-prostreet':[a=>{a.top(()=>{a.fill(gold,[-2.36,-1.10],[-1.50,-1.10],[-1.50,1.10],[-2.36,1.10]);for(let i=0;i<9;i++){let x=-.83+i*.205,l=1.0+.24*hash(i,3);flame(a,gold,-1.59,x,.15,l);flame(a,blue,-.64,x+.052,.060,.28+.14*hash(i,4));}});a.both(()=>{a.fill(gold,[-2.65,.02],[-1.71,.02],[-1.66,1.08],[-2.65,1.08]);for(let i=0;i<5;i++){let y=.25+i*.105,span=.75+.30*hash(i,3);flame(a,'#ee5423',-1.71,y,.10,span+.22);flame(a,gold,-1.76,y,.077,span);}a.word('HARD',.12,.67,.15,white,{slant:1});a.word('KNOCKS',.13,.51,.145,white,{slant:1,squash:.92});a.word('99',-.78,.27,.080,black);decalBank(a,-1.18,.42,white);});}],
 '100-53546-focus':[a=>{a.both(()=>{a.fill(black,[-1.72,.22],[-1.77,.48,-1.70,.66,-1.38,.69],[-.9,.79,-.38,.75,.46,.64],[-.19,.57,-.35,.60,-.72,.65],[-1.04,.57,-.67,.53,.23,.46],[-.24,.40,-.49,.42,-.72,.46],[-.86,.40,-.32,.32,.49,.30],[-.39,.19,-.86,.25,-1.67,.25],[-1.72,.22]);a.fill('#96342d',[-1.58,.27],[-1.47,.50,-1.23,.61,-.92,.64],[-.53,.65,-.12,.65,.29,.63],[-.17,.59,-.61,.60,-.82,.55],[-.72,.50,-.25,.47,.10,.46],[-.57,.40,-.76,.46,-1.00,.44],[-.64,.37,-.20,.31,.28,.30],[-.66,.25,-1.19,.35,-1.60,.30]);a.fill('#7f2224',[.59,.61],[.78,.78,1.12,.78,1.43,.68],[1.41,.48,1.2,.53,.87,.54],[.59,.61]);a.word('HOT WHEELS',1.03,.65,.116,'#f5d9b6',{slant:1,squash:.81});decalBank(a,.55,.51,black);});a.top(()=>{for(const k of [-.36,0,.36]){flame(a,black,-1.92,k,.17,.98+.12*hash(k,3));flame(a,red,-1.90,k,.09,.72+.10*hash(k,8));flame(a,black,.00,k,.12,1.02);}a.word('HOT WHEELS',-1.33,0,.155,red,{turn:Math.PI/2,slant:1,squash:.83});});}],
 '100-53546-civic':[a=>{a.both(()=>{a.fill(black,[-1.62,.31],[-1.42,.50,-1.13,.59,-.79,.64],[-.36,.72,-.09,.74,.02,.72],[-.29,.66,-.48,.58,-.67,.56],[-.34,.40,.01,.57,.54,.62],[1.02,.69,1.20,.72,1.44,.73],[1.22,.59,.79,.49,.52,.49],[-.03,.39,-.48,.30,-1.51,.27]);a.line(silver,.055,[-1.49,.42],[-1.00,.59,-.53,.62,-.11,.73],[-.48,.55,-.39,.54,-.28,.51],[.28,.48,.84,.68,1.31,.70]);a.line(white,.017,[-1.38,.36],[-.73,.54,-.48,.49,-.31,.47],[.15,.45,.48,.56,.93,.63]);for(const y of [.38,.48])a.fill(silver,[-.92,y],[-.49,y+.05,-.20,y+.13,.16,y+.11],[-.13,y+.06,-.45,y+.02,-.92,y]);a.word('HOT WHEELS',1.23,.755,.082,silver,{slant:1,squash:.77});decalBank(a,-1.05,.49,white);});a.top(()=>{a.fill(black,[-1.96,-.55],[-.87,-.64],[-.87,.64],[-1.96,.55]);a.word('HOT WHEELS',-1.36,0,.125,silver,{turn:Math.PI/2,slant:1,squash:.77});for(const n of [-.34,.34]){a.word('RACING',-1.19,n,.063,white,{turn:Math.PI/2});a.line(silver,.021,[-1.69,n],[-1.54,n]);}});}],
 '100-54554':[a=>{a.both(()=>{a.disc(black,.47,.38,.028);a.disc('#dfb947',.47,.38,.015);});a.top(()=>{a.fill(black,[-2.08,-.042],[-2.03,-.042],[-2.03,.042],[-2.08,.042]);a.fill('#dbb647',[-2.064,-.020],[-2.044,-.020],[-2.044,.020],[-2.064,.020]);});a.tail(()=>a.word('Lamborghini',.12,.46,.037,black,{squash:.78}));}]
};
