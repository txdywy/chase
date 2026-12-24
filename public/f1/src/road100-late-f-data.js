// Exact 2003 black-box editions #6-11, no artificial opening.
import {CARS as A} from './road100-early-a-data.js?v=1';
import {CARS as B} from './road100-early-b-data.js?v=1';
import {CARS as C} from './road100-mid-b-data.js?v=1';
import {CARS as D} from './road100-99-d-data.js?v=1';
import {CARS as E} from './road100-early-c-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const donors=[...A,...B,...C,...D,...E];
const rows=[
  {
    "id": 2236,
    "key": "100-54544",
    "sku": "54544",
    "name": "VW 21-Window Tour Bus",
    "year": 2003,
    "mm": 65,
    "paint": "#f3f4ef",
    "trim": "#a8d9c6",
    "wheel": "#c9cbcb",
    "coat": "pearl",
    "donor": 2206,
    "openVerified": false,
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/volkwagen-microbus-2003-blanc-54544",
      "https://hwcollectorsnews.com/volkswagen-21-window-microbus-65mm-2001/",
      "https://catalog.hwcollectorsnews.com/Variation/Details/a1838b7a-73c2-46e8-acf9-304976c13cff",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/14618/01_686250e6-2f9c-4ff0-8972-d0fe0d95d8ff.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/14620/02_aee59a0e-1000-44f2-8f87-98f02cdf5053.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/14621/03_e481885c-e7c8-418f-b7fb-c7c047510de0.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/14624/04_da83a72b-7803-4b6b-afe2-87482a4ec3e5.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/14625/05_d63ecb79-f173-433a-baed-bda3ae21b5cd.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/VW Microbus-19249-6aef69a2.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/VW Microbus-19249-ba3fe9c1.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/VW Microbus-19249-4ac2710f.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/VW Microbus-19249-98e5220a.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/VW Microbus-19249-d243a543.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/VW Microbus-19249-ea526cd0.jpg"
    ],
    "tooling": "independent new geometry (physics donor only)"
  },
  {
    "id": 2237,
    "key": "100-54545",
    "sku": "54545",
    "name": "1934 Ford Hi-Boy Vern Luce Coupe",
    "year": 2003,
    "mm": 60,
    "paint": "#f28a05",
    "trim": "#17181a",
    "wheel": "#c9cbcb",
    "coat": "enamel",
    "donor": 2003,
    "openVerified": false,
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/34-ford-coupe-2003-orange-54545",
      "https://hwcollectorsnews.com/vern-luce-coupe-60mm-1996/",
      "https://catalog.hwcollectorsnews.com/Variation/Details/ec6f41b2-8a58-4dd3-84ec-4f32b2cea00c",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15049/01_25922fab-4c1f-4f8c-8088-d6000131ebb1.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15051/02_07b8c1da-625d-4564-8e52-7a768559ebff.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15054/03_9ab1987a-54ea-4aaf-9509-f6568112aad9.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/34 Ford Hi-Boy Coupe-16257-560dbba2.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/34 Ford Hi-Boy Coupe-16257-4c334252.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/34 Ford Hi-Boy Coupe-16257-ffa954d2.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/34 Ford Hi-Boy Coupe-16257-27b2fbed.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/34 Ford Hi-Boy Coupe-16257-4b9b3445.jpg"
    ],
    "tooling": "exact collectible tooling donor"
  },
  {
    "id": 2238,
    "key": "100-54546",
    "sku": "54546",
    "name": "1956 Ford Pickup Gray Flames",
    "year": 2003,
    "mm": 73,
    "paint": "#777a79",
    "trim": "#c13a27",
    "wheel": "#c9cbcb",
    "coat": "satin",
    "donor": 2071,
    "openVerified": true,
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/56-ford-pickup-2003-gris-54546",
      "https://hwcollectorsnews.com/1956-ford-pickup-73mm-2000/",
      "https://catalog.hwcollectorsnews.com/Variation/Details/33c0a786-8f23-4102-ba84-aec119aa4447",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15553/01_24fafc38-0b53-4f98-8ac6-939fd6f9958f.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15555/02_f21924d2-cd68-4303-860d-943a5c8baa5a.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15556/03_0240cccf-78a9-41c5-bb92-a390c58e9f41.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15567/04_35b093bd-93e2-4535-9954-aa22f0a23c47.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/_56 Ford-4296-5d794d3f.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/_56 Ford-4296-a7559316.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/_56 Ford-4296-9bbcfaa2.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/_56 Ford-4296-65ab19ae.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/_56 Ford-4296-3a14d9b7.jpg"
    ],
    "tooling": "exact collectible tooling donor"
  },
  {
    "id": 2239,
    "key": "100-54547",
    "sku": "54547",
    "name": "1982 Corvette Stingray Dark Red",
    "year": 2003,
    "mm": 75,
    "paint": "#92242c",
    "trim": "#efede4",
    "wheel": "#c9cbcb",
    "coat": "metalflake",
    "donor": 2018,
    "openVerified": true,
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/1982-corvette-2003-rouge-54547",
      "https://hwcollectorsnews.com/1982-corvette-stingray-75mm-1998/",
      "https://catalog.hwcollectorsnews.com/Variation/Details/c2f07886-fb9a-4177-8f85-6def23f50cf1",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15363/01_9ad8c073-ff57-426d-9f59-8c0808afb07c.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15365/02_abf8ddb9-2b20-4c08-8f70-0f6a8b051e2a.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15367/03_902e499c-899f-42b0-8835-dc5a465cc49d.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15370/04_7a3b54d7-f24d-4292-b862-92c0e7bde503.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/_82 Corvette Stingray-19151-f0f6daaa.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/_82 Corvette Stingray-19151-80218d36.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/_82 Corvette Stingray-19151-d2d611ba.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/_82 Corvette Stingray-19151-b8f91d15.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/_82 Corvette Stingray-19151-0636b56c.jpg"
    ],
    "tooling": "exact collectible tooling donor"
  },
  {
    "id": 2240,
    "key": "100-54548",
    "sku": "54548",
    "name": "Bizarro Custom Roadster",
    "year": 2003,
    "mm": 80,
    "paint": "#49227c",
    "trim": "#c7ad76",
    "wheel": "#c9cbcb",
    "coat": "metalflake",
    "donor": 2006,
    "openVerified": true,
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/bizarro-2003-violet-54548",
      "https://hwcollectorsnews.com/bizarro-80mm-2000/",
      "https://catalog.hwcollectorsnews.com/Variation/Details/8f583d59-5fe0-4bf1-a1a3-25556b79d493",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15606/01_9bb93fc3-c91a-44ec-b77e-36c4c57b4357.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15609/02_889e48ce-ea0a-4f64-9188-528c5687ff91.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15610/03_b6a39f2d-809c-46ef-afff-e7703234c2c6.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15612/04_12e08620-346f-4a6d-aa9a-3be4625bd5a7.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15615/05_4375454f-e3a5-40ac-b81d-ec07abf6718f.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Bizarro-19250-f827fce7.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Bizarro-19250-6865ed4b.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Bizarro-19250-2b02d5f5.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Bizarro-19250-b94e6f9e.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Bizarro-19250-a9e5d48a.jpg"
    ],
    "tooling": "independent new geometry (physics donor only)"
  },
  {
    "id": 2241,
    "key": "100-54549",
    "sku": "54549",
    "name": "Ford Focus ZX3",
    "year": 2003,
    "mm": 62,
    "paint": "#bec1c3",
    "trim": "#191a1c",
    "wheel": "#eeefeb",
    "coat": "metalflake",
    "donor": 115,
    "openVerified": true,
    "refs": [
      "https://southtexasdiecast.com/hwguide/hwbox.html",
      "https://www.hwcgarage.com/en/vehicle/ford-focus-2003-argent-54549",
      "https://hwcollectorsnews.com/ford-focus-62mm-2002/",
      "https://catalog.hwcollectorsnews.com/Variation/Details/894b1e6c-ea85-46c7-94c1-b6be5afcfb52",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15368/01_b71484ff-1be9-43e9-ac69-61612f934dd0.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15371/02_1a9ae046-868d-4c06-a8ec-626ff948368c.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15382/03_63b2c1a0-a305-421d-b0e4-35801585e579.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15384/04_ebb59fd4-b701-441c-a986-5c905f17b95a.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15387/05_eb3dd2cc-4881-466d-9414-a02aca957b52.webp",
      "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/15389/06_dc67c682-59ff-4fd7-8830-f560b8bf89e3.webp",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Ford Focus-15194-3a3a8674.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Ford Focus-15194-659bf0f7.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Ford Focus-15194-c46537f2.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Ford Focus-15194-b39f1a0f.jpg",
      "https://images.hwcollectorsnews.com/images/Variation/wm/Ford Focus-15194-4d494567.jpg"
    ],
    "tooling": "independent new geometry (physics donor only)"
  }
];
const hood={name:['开机盖','关机盖'],view:1,angle:1.02,shot:{a:.74,R:8.8,h:3.2,y:1.05,z:-.4}};
const physical=r=>{
 const d=donors.find(c=>c.id===(r.id===2241?2018:r.donor));const {open,...base}=d;
 if(r.id===2236)return {...base,year:1962,make:'Volkswagen',engine:'水平对置四缸 · 模拟估算',dims:{length:4.43,width:1.86,height:1.88,wheelbase:2.56,trackF:1.22,trackR:1.23},tyres:{front:'155/70 R14',rear:'165/65 R14',rimF:14,rimR:14}};
 if(r.id===2237)return {...base};
 if(r.id===2238)return {...base,open:{...open,shot:{...open.shot,R:9.2,h:3.6,y:1.12,z:-.4}}};
 if(r.id===2239)return {...base,open};
 if(r.id===2240)return {...base,year:1959,make:'Hot Wheels',engine:'V8 定制 · 幻想车型模拟估算',ps:300,kw:221,nm:480,kg:1930,zero100:8.8,vmax:190,rpm:{torque:[3100,3300],power:[4500,4800]},est:{...base.est,lat:.80,brake:.83,redline:5350},dims:{length:5.53,width:2.02,height:1.20,wheelbase:3.27,trackF:1.64,trackR:1.60},tyres:{front:'205/65 R15',rear:'225/60 R15',rimF:15,rimR:15},open:{...hood,shot:{a:.72,R:10.8,h:3.65,y:1.2,z:-.4}}};
 return {...base,year:2002,make:'Ford',engine:'2.0 L 直列四缸 · 改装版模拟估算',layout:'前置横置',drive:'FWD',gears:5,gearbox:'5 速手动',shift:'manual',ps:165,kw:121,nm:205,kg:1190,zero100:8.0,vmax:204,rpm:{torque:[4000,4200],power:[5700,6100]},ratios:null,est:{lat:.91,brake:.93,down:0,downAt:220,redline:6650,front:.60,cda:.67},dims:{length:4.16,width:1.79,height:1.39,wheelbase:2.61,trackF:1.49,trackR:1.48},tyres:{front:'205/40 R17',rear:'205/40 R17',rimF:17,rimR:17},open:{...hood,shot:{a:.75,R:7.8,h:2.95,y:1.0,z:-.4}}};
};
export const CARS=rows.map(r=>({...physical(r),id:r.id,key:r.key,code:'J'+(r.id-2200).toString(36).toUpperCase().padStart(2,'0'),sku:r.sku,physicalSku:r.sku,physicalEdition:r.year+'-'+r.sku,hundredReleaseYear:r.year,series:'100% 限定',name:r.name+' · 100%',short:r.name,collection:'HOT WHEELS 100% / '+r.year+' / '+r.sku,paint:r.paint,trim:r.trim,wheel:r.wheel,castingLengthMm:r.mm,estimated:true,sources:r.refs.map(u=>['实体版本、同工具型与照片',u.replaceAll(' ','%20')])}));
const coat=k=>k==='satin'?[-1,.68,.045,0]:k==='pearl'?[-1,.255,.20,0]:idCoat(k);
export const PAINT=Object.fromEntries(rows.map(r=>{const c=CARS.find(x=>x.id===r.id);return [r.key,{id:r.id,number:'HW100-'+r.id,atlas:{half:c.dims.length*.56,y:Math.min(1,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:r.name+' '+r.sku+' · 实体原版',ink:r.paint,paint:r.paint,coat:coat(r.coat),art:1},{name:r.name+' '+r.sku+' · 原色净漆（模拟）',ink:r.paint,paint:r.paint,coat:coat(r.coat)},{name:r.name+' '+r.sku+' · 石墨（模拟）',ink:'#292c31',paint:'#292c31',coat:idCoat('metalflake')}]}]}));
const black='#1b1920',white='#f5f3ea',red='#d72e31',gold='#f4c53c',mint='#9ed8c2',pink='#d02a8d';
const Z=(d,f,w)=>d-f-w/2;
export const ART={
 '100-54544':[a=>a.both(()=>{const z=Z(2.15,.82,2.56);a.line(mint,.058,[-1.95,1.07],[2.2,1.07]);a.fill(black,[z-1.47,.52],[z-1.36,.77],[z+1.40,.77],[z+1.50,.52],[z+1.20,.47],[z-1.2,.47]);a.fill(red,[z-1.40,.55],[z-1.32,.735],[z+1.32,.735],[z+1.42,.55]);a.fill(gold,[z-1.33,.57],[z-1.26,.705],[z+1.25,.705],[z+1.33,.57]);a.word('CALIFORNIA',z+(a.flipped()?.86:-.86),.634,.104,black,{squash:.80});a.word('DREAMING',z+(a.flipped()?-.87:.87),.634,.104,black,{squash:.80});a.disc(black,z,.628,.285);a.disc(gold,z,.628,.26);a.disc('#308790',z,.628,.232);a.word('TOUR',z,.68,.16,white,{squash:.90});a.word('BUS',z,.53,.11,gold);a.word("GABBI'S",z-.8,.80,.065,black);a.word('SURFING SHOPPING & CRUISING',z,.405,.065,black,{squash:.85});})],
 '100-54545':[a=>{a.both(()=>{a.fill(black,[-1.65,.98],[-.65,1.09],[.60,1.08],[1.42,.99],[2.05,.68],[2.05,1.6],[-1.65,1.6]);a.line(pink,.027,[-1.65,.98],[-.65,1.09],[.60,1.08],[1.42,.99],[2.05,.68]);});a.top(()=>{a.fill(black,[-2,-1],[2,-1],[2,1],[-2,1]);for(const q of [-1,1])a.line(pink,.022,[.93,.04*q],[1.2,.17*q],[1.55,.10*q],[1.7,.25*q]);});}],
 '100-54546':[a=>{const flame=(x,y,w,h)=>{a.fill(gold,[x-w,y],[x-w*.85,y+h*.20,x-w*.33,y+h*.53,x-w*.28,y+h],[x-w*.15,y+h*.70,x-w*.3,y+h*.23,x+w*.18,y+h*.35],[x+w*.51,y+h*.22,x+w,y],[x-w,y]);a.fill(red,[x-w*.91,y],[x-w*.78,y+h*.18,x-w*.31,y+h*.47,x-w*.23,y+h*.85],[x-w*.13,y+h*.65,x-w*.2,y+h*.20,x+w*.17,y+h*.29],[x+w*.47,y+h*.17,x+w*.89,y],[x-w*.91,y]);};a.both(()=>{a.fill(red,[-2.5,.12],[2.6,.12],[2.6,.38],[-2.5,.38]);for(let i=0;i<12;i++){const x=-2.02+i*.38;flame(x,.36,.22,.31+(i%4)*.05);}});a.top(()=>{a.fill(red,[-2.22,-.82],[-2.22,.82],[-1.79,.82],[-1.79,-.82]);for(const x of [-.64,-.43,-.22,0,.22,.43,.64]){a.fill(gold,[-1.90,x-.12],[-1.77,x-.11,-1.70,x-.02,-1.61,x-.06],[-1.53,x-.11,-1.42,x-.03,-1.34,x+.005],[-1.47,x+.05,-1.56,x+.10,-1.72,x+.07],[-1.90,x+.11],[-1.90,x-.12]);a.fill(red,[-1.91,x-.096],[-1.77,x-.09,-1.70,x-.01,-1.61,x-.035],[-1.52,x-.08,-1.43,x-.015,-1.39,x+.005],[-1.48,x+.035,-1.58,x+.077,-1.72,x+.05],[-1.91,x+.09]);}});a.tail(()=>{for(const x of [-.66,-.44,-.22,0,.22,.44,.66])flame(x,.26,.14,.31);});}],
 '100-54547':[a=>{a.both(()=>a.word('CROSS FIRE INJECTION',-.73,.63,.047,white,{squash:.85}));a.tail(()=>a.word('corvette',0,.56,.09,white,{squash:.9}));a.top(()=>{a.fill(black,[-2.05,-.03],[-1.99,.03],[-1.94,-.035]);a.fill(white,[-2.05,.03],[-1.99,-.03],[-1.94,.035]);});}],
 '100-54548':[a=>a.both(()=>{for(const [a0,a1] of [[-2.7,-2.12],[-1.20,1.20],[1.96,2.63]])a.line('#e9e4df',.018,[a0,.29],[a1,.29]);})],
 '100-54549':[a=>{a.both(()=>{a.word('ZX3',-.03,.57,.45,black,{slant:1,squash:.9});a.word('ZX3',-.03,.57,.40,white,{slant:1,squash:.9});a.word('Focus',-.03,.60,.23,red,{slant:1,squash:1.03});a.disc('#17578d',1.08,.77,.12);a.word('FORD',1.08,.77,.066,white);});a.top(()=>{a.fill(black,[-2.10,-.70],[-.70,-.72],[-.70,.72],[-2.10,.70]);a.word('ZX3',-1.25,0,.36,red,{slant:1,turn:Math.PI/2});a.word('Focus',-1.38,0,.20,white,{slant:1,turn:Math.PI/2});a.word('HOT WHEELS',-1.80,0,.10,red,{turn:Math.PI/2});});a.tail(()=>{a.word('Focus',-.46,.55,.083,black);a.word('HOT WHEELS',0,.63,.105,black,{slant:1});a.word('ZX3',.48,.55,.083,black);});}]
};
