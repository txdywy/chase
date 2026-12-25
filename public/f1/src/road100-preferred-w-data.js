// 2003 black-box Cool Collectibles, nine physically photographed numbered editions.
import {idCoat} from './roadid-tools.js?v=1';
import {CARS as LD} from './road100-late-d-data.js?v=1';
import {CARS as MD} from './road100-mid-d-data.js?v=1';
import {CARS as LC} from './road100-late-c-data.js?v=1';
import {CARS as EC} from './road100-early-c-data.js?v=1';
import {CARS as ME} from './road100-mid-e-data.js?v=1';
import {CARS as LE} from './road100-late-e-data.js?v=1';
const rows=[
  {
    "id": 2381,
    "key": "100-57337",
    "sku": "57337",
    "name": "1957 Ford Ranchero Gray Flames",
    "paint": "#96968e",
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/57-ford-ranchero-2003-gris-57337",
      "https://southtexasdiecast.com/hwguide/images/hwbox/57337.jpg",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/18793/01_7e2b1794-7085-4197-b51d-705a42342605.webp",
      "https://southtexasdiecast.com/hwguide/57fordranchero.html",
      "https://hwcollectorsnews.com/57-ford-ranchero-57-ranchero-75mm-2002/",
      "https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=29"
    ]
  },
  {
    "id": 2382,
    "key": "100-57338",
    "sku": "57338",
    "name": "1934 Ford Lakes Coupe Red/Silver",
    "paint": "#ce2228",
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/34-ford-lakes-coupe-2003-rouge-57338",
      "https://southtexasdiecast.com/hwguide/images/hwbox/57338.jpg",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/18797/01_6bd8d116-e710-466b-97a4-10e0d63536a2.webp",
      "https://southtexasdiecast.com/hwguide/34ford3windowcoupe.html",
      "https://hwcollectorsnews.com/pierson-brothers-34-ford-3-window-coupe-63mm-2001/",
      "https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=29"
    ]
  },
  {
    "id": 2383,
    "key": "100-57339",
    "sku": "57339",
    "name": "1971 Chevrolet Chevelle SS White",
    "paint": "#f0ede6",
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/71-chevelle-2003-blanc-57339",
      "https://southtexasdiecast.com/hwguide/images/hwbox/57339.jpg",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/20212/01_98fab7ca-b59c-4b14-95e2-dc6f0d0a8512.webp",
      "https://southtexasdiecast.com/hwguide/71chevelle.html",
      "https://hwcollectorsnews.com/71-chevelle-72mm-2001/",
      "https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=29"
    ]
  },
  {
    "id": 2384,
    "key": "100-57341",
    "sku": "57341",
    "name": "Fuel Altered Racer Rat Trap",
    "paint": "#2147aa",
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/pure-hell-2003-bleu-57341",
      "https://southtexasdiecast.com/hwguide/images/hwbox/57341.jpg",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/18750/01_6db7d315-8d5d-4b86-9255-d31c6a6ae35c.webp",
      "https://southtexasdiecast.com/hwguide/fuelalteredracer.html",
      "https://hwcollectorsnews.com/pure-hell-53mm-2002/",
      "https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=29"
    ]
  },
  {
    "id": 2385,
    "key": "100-57342",
    "sku": "57342",
    "name": "1953 Cadillac Biarritz Custom Burnt Orange",
    "paint": "#d7432b",
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/1953-biarritz-2003-rouge-57342",
      "https://southtexasdiecast.com/hwguide/images/hwbox/57342.jpg",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/19062/01_250a1c2b-eca7-44c0-ac63-87c10505881d.webp",
      "https://southtexasdiecast.com/hwguide/1953biarritz.html",
      "https://hwcollectorsnews.com/1953-biarritz-80mm-2002/",
      "https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=29"
    ]
  },
  {
    "id": 2386,
    "key": "100-57343",
    "sku": "57343",
    "name": "1957 Oldsmobile Stock Car #133",
    "paint": "#d62c24",
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/57-olds-2003-rouge-57343",
      "https://southtexasdiecast.com/hwguide/images/hwbox/57343.jpg",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/19586/01_60654629-e8e1-4466-84a8-d9031827e041.webp",
      "https://southtexasdiecast.com/hwguide/57oldsmobile.html",
      "https://hwcollectorsnews.com/57-oldsmobile-78mm-1998/",
      "https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=29"
    ]
  },
  {
    "id": 2387,
    "key": "100-57344",
    "sku": "57344",
    "name": "1970 Dodge Challenger R/T #27",
    "paint": "#306bb6",
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/70-dodge-challenger-rt-2003-bleu-57344",
      "https://southtexasdiecast.com/hwguide/images/hwbox/57344.jpg",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/18657/01_14c241f6-c94b-480d-bbdd-39b3a38c6312.webp",
      "https://southtexasdiecast.com/hwguide/70dodgechallengerrt.html",
      "https://hwcollectorsnews.com/70-dodge-challenger-r-t-78mm-2000/",
      "https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=29"
    ]
  },
  {
    "id": 2388,
    "key": "100-57345",
    "sku": "57345",
    "name": "1932 0032 Roadster Red",
    "paint": "#e52c28",
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/0032-roadster-2003-rouge-57345",
      "https://southtexasdiecast.com/hwguide/images/hwbox/57345.jpg",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/18497/01_11dad444-332d-40aa-8d6b-789ad7f1e994.webp",
      "https://southtexasdiecast.com/hwguide/0032.html",
      "https://hwcollectorsnews.com/0032-roadster-63mm-2002/",
      "https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=29"
    ]
  },
  {
    "id": 2389,
    "key": "100-57346",
    "sku": "57346",
    "name": "1957 Chevrolet Nomad Stock Black",
    "paint": "#202122",
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/1957-chevy-nomad-2003-noir-57346",
      "https://southtexasdiecast.com/hwguide/images/hwbox/57346.jpg",
      "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/18900/01_5628abba-c297-4fc8-9d27-77ab4b3dd042.webp",
      "https://southtexasdiecast.com/hwguide/1957chevynomad.html",
      "https://hwcollectorsnews.com/1957-chevy-nomad-stock-75mm-2000/",
      "https://service.mattel.com/us/include/pdf/HWLIST%20new%20margins.pdf#page=29"
    ]
  }
];
const p=(make,year,dims,tyres,engine,ps,nm,kg,zero100,vmax,redline,cda)=>({make,year,dims:{length:dims[0],width:dims[1],height:dims[2],wheelbase:dims[3],trackF:dims[4],trackR:dims[5]},tyres:{front:tyres[0],rear:tyres[1],rimF:tyres[2],rimR:tyres[3]},engine,ps,nm,kw:Math.round(ps*.7355),kg,zero100,vmax,rpm:{torque:[Math.round(redline*.51),Math.round(redline*.59)],power:[Math.round(redline*.81),Math.round(redline*.88)]},est:{lat:.90,brake:.89,down:0,downAt:230,redline,front:.53,cda},layout:'前置后驱',drive:'RWD',gears:4,gearbox:'模拟 4 速',shift:.27,ratios:null});
const chev={...p('Chevrolet',1971,[4.91,1.99,1.42,2.84,1.57,1.59],['225/65 R15','245/65 R15',15,15],'7.4 L V8 · 模拟估算',420,640,1700,6.2,235,5900,.95),open:{name:['开机盖','合机盖'],view:2,angle:1.02,shot:{a:-1.17,R:9.5,h:3.30,y:1.01,z:-.55}}};
const fuel={...p('Hot Wheels',2003,[3.42,1.75,1.51,2.37,1.24,1.40],['145/80 R13','295/65 R15',13,15],'机械增压 V8 · 模拟估算',520,720,980,4.1,245,6800,.90),est:{lat:.83,brake:.84,down:0,downAt:230,redline:6800,front:.44,cda:.90}};
const roadster={...p('Ford',1932,[4.07,1.83,1.47,2.43,1.39,1.43],['195/65 R15','235/65 R15',15,15],'改装 V8 · 模拟估算',280,455,1200,6.7,206,5900,.92),open:{name:['拆下车顶（展示）','装回车顶'],view:2,angle:1.20,shot:{a:-1.1,R:10.5,h:3.8,y:1.23,z:-.25}},physicalAdjustment:'removable-roof'};
const specs=[LD.find(c=>c.id===2619),MD.find(c=>c.id===2219),chev,fuel,LC.find(c=>c.id===2615),EC.find(c=>c.id===2013),ME.find(c=>c.id===2227),roadster,LE.find(c=>c.id===2629)];
export const CARS=rows.map((r,i)=>{const {open,...d}=specs[i];return {...d,...([2,4,6,7,8].includes(i)?{open}:{}),id:r.id,key:r.key,name:r.name+' · 100%',short:r.name,code:'W'+(r.id-2200).toString(36).toUpperCase(),sku:r.sku,physicalSku:r.sku,physicalEdition:'2003-'+r.key.slice(4),hundredReleaseYear:2003,series:'100% 限定',collection:'HOT WHEELS 100% / 2003 Black Box Cool Collectibles / '+r.sku,estimated:true,paint:r.paint,trim:[0,4,8].includes(i)?'#ebe7df':i===1?'#c4a487':'#232326',wheel:'#d9d8d4',sources:r.refs.map(u=>['实体版次及照片',u.replaceAll(' ','%20')])};});
export const PAINT=Object.fromEntries(rows.map((r,i)=>{const c=CARS[i];return[r.key,{id:r.id,number:'HW100-'+r.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.32},finishes:[{name:r.name+' '+r.sku+' · 实体原版',ink:r.paint,paint:r.paint,coat:i===0?[.065,.39,.17,0]:idCoat([4,6].includes(i)?'metalflake':'enamel'),art:1},{name:r.name+' · 原色净漆（模拟）',ink:r.paint,paint:r.paint,coat:idCoat('enamel')},{name:r.name+' · 石墨（模拟）',ink:'#282b2e',paint:'#282b2e',coat:idCoat('metalflake')}]}];}));
const W='#f4f0e6',K='#151719',R='#bc2427',S='#c9ccce',Y='#f2ca2b',O='#ed7825',P='#87419c',B='#296bb0';const z=(d,f,w)=>d-f-w/2;
function flames(a,q,y,x,end,color,outline){let path=(pad=0)=>{let a=[],b=[];for(let k=0;k<=24;k++){let t=k/24,d=x+(end-x)*t,h=y+.052*Math.sin(t*Math.PI*2)*Math.sin(t*Math.PI),w=(.052*(1-t)+.035*Math.sin(t*3*Math.PI)**2)*(1-t)+pad*(1-t);a.push([q(d),h+w]);b.unshift([q(d),h-w]);}return a.concat(b);};a.fill(outline,...path(.017));a.fill(color,...path(0));}
function ranch(a){const q=d=>z(d,.89,2.85);a.both(()=>{for(let j=0;j<4;j++)flames(a,d=>q(5.1-d),.53+j*.086,.14+j*.12,4.81-j*.40,j%2?O:R,j%2?P:S);});a.top(()=>{for(let j=0;j<3;j++)a.line(P,.012,[q(.6),-.16+j*.16],[q(1.40),0],[q(.6),.16-j*.16]);});}
function lakes(a){const q=d=>z(d,.39,3.19);a.both(()=>{a.fill(S,[q(.25),.29],[q(3.9),.29],[q(3.9),.74],[q(2.85),.64],[q(1.8),.63],[q(.25),.62]);for(let j=0;j<4;j++)a.line(R,.025,[q(.58),.40+j*.063],[q(3.1),.52+j*.043]);});}
function chevArt(a){const q=d=>z(d,1.04,2.84);a.top(()=>{for(const x of [-.19,.19]){a.fill(K,[q(.24),x-.13],[q(1.50),x-.13],[q(1.50),x+.13],[q(.24),x+.13]);a.fill(K,[q(3.65),x-.13],[q(4.77),x-.13],[q(4.77),x+.13],[q(3.65),x+.13]);}});a.both(()=>a.word('SS 454',q(1.55),.64,.085,S,{squash:.74}));a.tail(()=>a.word('CHEVELLE',0,.57,.073,S,{squash:.72}));}
function fuelArt(a){const q=d=>z(d,.45,2.37);a.both(()=>{const d=q(2.37),y=.68;a.fill(Y,...Array.from({length:24},(_,j)=>[d+.24*Math.cos(j*Math.PI/12),y+.18*Math.sin(j*Math.PI/12)]));a.word('RAT TRAP',d,y,.104,R,{slant:1,squash:.67});});a.top(()=>{a.fill(Y,[q(1.82),-.65],[q(2.80),-.65],[q(2.80),.65],[q(1.82),.65]);});}
function olds(a){const q=d=>z(d,1.0,3.18);a.both(()=>{for(let j=0;j<5;j++)flames(a,q,.42+j*.085,.05,2.42-j*.13,j%2?O:Y,R);a.fill(W,[q(1.75),.42],[q(2.65),.42],[q(2.65),.76],[q(1.75),.76]);a.word('133',q(2.14),.60,.20,K,{squash:.75});a.word('MUEBLE EQUIPO',q(3.58),.71,.10,Y,{slant:1,squash:.69});for(let j=0;j<4;j++)a.word(['EQUIPO','RACING','133','MEXICO'][j],q(2.90),.43+j*.07,.057,j%2?Y:W,{squash:.61});});a.top(()=>{for(let j=0;j<5;j++)flames(a,q,-.45+j*.22,.08,1.46,j%2?O:Y,R);});}
function challenger(a){const q=d=>z(d,.91,2.96);a.both(()=>{a.fill(W,[q(3.05),.29],[q(4.96),.29],[q(4.96),.90],[q(3.67),.91],[q(3.05),.80]);a.word('27',q(2.48),.64,.32,W,{squash:.83});a.word('27',q(2.48),.64,.28,R,{squash:.83});a.word('DODGE',q(4.42),.65,.16,K,{slant:1});a.fill(R,[q(3.03),.59],[q(3.17),.75],[q(3.42),.79],[q(3.76),.74],[q(4.05),.83],[q(3.91),.69],[q(3.78),.55],[q(3.40),.53]);a.word('HOT WHEELS',q(3.49),.65,.13,Y,{slant:1,squash:.70});});a.top(()=>{for(const x of [-.21,.21])a.fill(W,[q(.15),x-.13],[q(4.91),x-.13],[q(4.91),x+.13],[q(.15),x+.13]);a.word('27',q(.77),0,.25,W,{turn:Math.PI/2});a.word('27',q(.77),0,.22,R,{turn:Math.PI/2});});}
function roadsterArt(a){const q=d=>z(d,.70,2.43);a.both(()=>{for(let j=0;j<3;j++)flames(a,q,.47+j*.10,.53,2.64-j*.20,O,R);});}
function nomad(a){const q=d=>z(d,.95,2.75);a.both(()=>{a.fill(S,[q(2.9),.56],[q(4.89),.56],[q(4.89),.83],[q(2.90),.79]);a.line(S,.026,[q(.15),.81],[q(4.94),.81]);});}
export const ART=Object.fromEntries(rows.map((r,i)=>[r.key,[[ranch,lakes,chevArt,fuelArt,()=>{},olds,challenger,roadsterArt,nomad][i]]]));
