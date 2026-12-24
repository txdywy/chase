// Exact GM Performance Parts 2003 colorways, old Nomad tool with sunroof distinguished.
import {idCoat} from "./roadid-tools.js?v=1";
import {CARS as Kcars} from "./road100-preferred-k-data.js?v=1";
const releases=[
 {
  "id": 2300,
  "key": "100-56591-aqua",
  "name": "1955 Chevrolet Nomad Aqua",
  "sku": "56591",
  "family": "nomad",
  "paint": "#33afbd",
  "opening": false,
  "refs": [
   "https://southtexasdiecast.com/hwguide/preferred.html",
   "https://www.hwcgarage.com/en/vehicle/classic-nomad-2003-bleu-56591",
   "https://southtexasdiecast.com/hwguide/images/preferred/56591a.jpg",
   "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/14708/01_1b5b2fa2-8f12-43d1-bc04-357413bb1bd4.webp"
  ]
 },
 {
  "id": 2301,
  "key": "100-56591-red",
  "name": "1955 Chevrolet Nomad Red",
  "sku": "56591",
  "family": "nomad",
  "paint": "#ee2928",
  "opening": false,
  "refs": [
   "https://southtexasdiecast.com/hwguide/preferred.html",
   "https://www.hwcgarage.com/en/vehicle/classic-nomad-2003-rouge-56591",
   "https://catalog.hwcollectorsnews.com/Castings/Details/3841ce48-2c87-48a0-8b43-b532bd92a09d",
   "https://catalog.hwcollectorsnews.com/Variation/Details/aaaddedf-e5bf-4a97-83c0-7d776844ddca",
   "https://southtexasdiecast.com/hwguide/images/preferred/56591.jpg",
   "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/14859/01_096fcda3-b184-4c13-8a6e-abff1e8b7801.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Classic Nomad-15984-0341e49f.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Classic Nomad-15984-42acc48b.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Classic Nomad-15984-f840028f.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Classic Nomad-15984-939df8b2.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/Classic Nomad-15984-384ac341.jpg?v="
  ]
 },
 {
  "id": 2302,
  "key": "100-56592-lime",
  "name": "Chevrolet Camaro SS Lime Flames",
  "sku": "56592",
  "family": "cam",
  "paint": "#c1ed1c",
  "opening": true,
  "refs": [
   "https://southtexasdiecast.com/hwguide/preferred.html",
   "https://www.hwcgarage.com/en/vehicle/67-camaro-2003-vert-56592",
   "https://catalog.hwcollectorsnews.com/Castings/Details/7be1504d-3c1d-401d-8206-b8b8497b7f36",
   "https://catalog.hwcollectorsnews.com/Variation/Details/ac19616f-1791-4281-abca-107cbdd47555",
   "https://southtexasdiecast.com/hwguide/images/preferred/56592.jpg",
   "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/15544/01_0188fd5d-0c07-490e-892d-2452d28afd9d.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1968 Camaro-15949-6118d124.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1968 Camaro-15949-5f616914.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1968 Camaro-15949-ad720bec.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1968 Camaro-15949-103a895e.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1968 Camaro-15949-817e6a1e.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1968 Camaro-15949-7a452125.jpg?v="
  ]
 },
 {
  "id": 2303,
  "key": "100-56592-magenta",
  "name": "Chevrolet Camaro SS Magenta Flames",
  "sku": "56592",
  "family": "cam",
  "paint": "#b1278e",
  "opening": true,
  "refs": [
   "https://southtexasdiecast.com/hwguide/preferred.html",
   "https://www.hwcgarage.com/en/vehicle/67-camaro-2003-rose-56592",
   "https://southtexasdiecast.com/hwguide/images/preferred/56592a.jpg",
   "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/15179/01_d324153f-9a61-4c99-9c49-1ee682eb25ba.webp"
  ]
 },
 {
  "id": 2304,
  "key": "100-56593-magenta",
  "name": "1958 Chevrolet Corvette Magenta",
  "sku": "56593",
  "family": "c1",
  "paint": "#79183f",
  "opening": false,
  "refs": [
   "https://southtexasdiecast.com/hwguide/preferred.html",
   "https://www.hwcgarage.com/en/vehicle/58-corvette-coupe-2003-rose-56593",
   "https://southtexasdiecast.com/hwguide/images/preferred/56593a.jpg",
   "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/15305/01_81713f9b-f369-4de8-bb9b-ccc25f38a2ca.webp"
  ]
 },
 {
  "id": 2305,
  "key": "100-56593-yellow",
  "name": "1958 Chevrolet Corvette Yellow",
  "sku": "56593",
  "family": "c1",
  "paint": "#f5d624",
  "opening": false,
  "refs": [
   "https://southtexasdiecast.com/hwguide/preferred.html",
   "https://www.hwcgarage.com/en/vehicle/58-corvette-coupe-2003-jaune-56593",
   "https://catalog.hwcollectorsnews.com/Castings/Details/1173c972-4f56-41cb-a617-4921fe12f598",
   "https://catalog.hwcollectorsnews.com/Variation/Details/f02723d1-ae4c-42df-a2ef-b4f9732df731",
   "https://southtexasdiecast.com/hwguide/images/preferred/56593.jpg",
   "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/14595/01_c008d5e9-a96d-42f1-b654-648eab67ff69.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_58 Corvette Coupe-15040-ee4fb39e.jpg?v="
  ]
 },
 {
  "id": 2306,
  "key": "100-56594-red",
  "name": "1984 Chevrolet Corvette Red Two-Tone",
  "sku": "56594",
  "family": "c4",
  "paint": "#f02f24",
  "opening": false,
  "refs": [
   "https://southtexasdiecast.com/hwguide/preferred.html",
   "https://www.hwcgarage.com/en/vehicle/84-corvette-2003-rouge-56594",
   "https://catalog.hwcollectorsnews.com/Castings/Details/df55362a-dc19-40f8-b857-02da8131b3d9",
   "https://catalog.hwcollectorsnews.com/Variation/Details/b3bbeac1-627c-4a60-8184-f76b40b8b690",
   "https://southtexasdiecast.com/hwguide/images/preferred/56594.jpg",
   "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/15358/01_68d55adb-a86e-4f11-8286-57f17a1149ef.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_80s Corvette-15951-34d68c21.jpg?v="
  ]
 },
 {
  "id": 2307,
  "key": "100-56594-silver",
  "name": "1984 Chevrolet Corvette Silver Two-Tone",
  "sku": "56594",
  "family": "c4",
  "paint": "#acaeb1",
  "opening": false,
  "refs": [
   "https://southtexasdiecast.com/hwguide/preferred.html",
   "https://www.hwcgarage.com/en/vehicle/84-corvette-2003-argent-56594",
   "https://catalog.hwcollectorsnews.com/Castings/Details/df55362a-dc19-40f8-b857-02da8131b3d9",
   "https://catalog.hwcollectorsnews.com/Variation/Details/5fa3f9ba-3aad-4b96-ae1c-7ad1d3795a40",
   "https://southtexasdiecast.com/hwguide/images/preferred/56594a.jpg",
   "https://www.hwcgarage.com/_img/rs:fit:640:0/el:1/q:80/plain/s3://media-hwc/public/15427/01_d9e9ee36-bc0f-4d67-94e7-a1caa638e919.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_80s Corvette-15950-1e5581ea.jpg?v="
  ]
 }
];
const camDonor=Kcars.find(c=>c.id===2281);
const p=(make,year,dims,tyres,engine,ps,nm,kg,zero100,vmax,redline,front)=>({make,year,dims:{length:dims[0],width:dims[1],height:dims[2],wheelbase:dims[3],trackF:dims[4],trackR:dims[5]},tyres:{front:tyres[0],rear:tyres[1],rimF:tyres[2],rimR:tyres[3]},engine,ps,nm,kw:Math.round(ps*.7355),kg,zero100,vmax,rpm:{torque:[Math.round(redline*.55),Math.round(redline*.59)],power:[Math.round(redline*.84),Math.round(redline*.90)]},est:{lat:.80,brake:.83,down:0,downAt:235,redline,front,cda:.81},layout:'前置后驱',drive:'RWD',gears:4,gearbox:'模拟4速',shift:.26,ratios:null});
const models={cam:camDonor,nomad:p('Chevrolet',1955,[4.73,1.91,1.63,2.88,1.50,1.49],['215/70 R15','225/70 R15',15,15],'4.3 L V8 · 模拟估算',180,350,1590,10.6,165,5000,.55),c1:p('Chevrolet',1958,[4.56,1.81,1.30,2.59,1.46,1.43],['215/70 R15','235/65 R15',15,15],'4.6 L V8 · 模拟估算',290,410,1320,7.1,205,6000,.52),c4:p('Chevrolet',1984,[4.51,1.82,1.19,2.44,1.51,1.53],['255/50 R16','255/50 R16',16,16],'5.7 L V8 · 模拟估算',205,393,1450,7.2,220,5300,.51)};
models.c4.est.cda=0; // calibrated top speed; fourth gear is not a hard rev limiter.
export const CARS=releases.map(r=>{const p=models[r.family],{open:oldOpen,...base}=p;return {...base,id:r.id,key:r.key,name:r.name+' · 100%',short:r.name,code:'M'+(r.id-2200).toString(36).toUpperCase(),sku:r.sku,physicalSku:r.sku,physicalEdition:'2003-'+r.key.slice(4),hundredReleaseYear:2003,series:'100% 限定',collection:'HOT WHEELS 100% / 2003 GM Performance Parts / '+r.sku,estimated:true,paint:r.paint,trim:r.family==='nomad'||r.family==='c1'?'#efebe3':'#202123',wheel:'#d6d7d5',sources:r.refs.map(u=>['实体版次及照片',u]),...(r.opening?{open:oldOpen}:{})};});
export const PAINT=Object.fromEntries(releases.map(r=>{const c=CARS.find(x=>x.id===r.id);return[r.key,{id:r.id,number:'HW100-'+r.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.32},finishes:[{name:r.name+' '+r.sku+' · 实体原版',ink:r.paint,paint:r.paint,coat:idCoat([2300,2303,2304,2307].includes(r.id)?'metalflake':'enamel'),art:1},{name:r.name+' · 原色净漆（模拟）',ink:r.paint,paint:r.paint,coat:idCoat('enamel')},{name:r.name+' · 石墨（模拟）',ink:'#282b2e',paint:'#282b2e',coat:idCoat('metalflake')}]}];}));
const W='#f5f1e7',K='#161819',R='#e63027',O='#f28a26',Y='#f6d935',B='#2c58d4',S='#cac9c5';
const z=(d,f,w)=>d-f-w/2;
function nomad(a){const Z=d=>z(d,.90,2.88);a.both(()=>{a.line(S,.026,[Z(.12),.83],[Z(1.54),.86],[Z(3.75),.85],[Z(4.57),.79]);a.word('Bel Air',Z(4.17),.92,.062,W,{slant:1});});a.tail(()=>{for(let i=-3;i<=3;i++)a.line(S,.017,[i*.21,.34],[i*.21,.86]);});}
function cam(a){const Z=d=>z(d,.83,2.67),Q=(...p)=>p.map((x,i)=>i%2?x:Z(x));
 a.both(()=>{
  const outer=[Q(.91,.40),Q(1.12,.48,1.38,.51,1.61,.55),Q(1.82,.66,2.06,.71,2.34,.69),Q(2.64,.67,2.83,.75,3.09,.78),Q(3.27,.79,3.51,.84,3.87,.89),Q(3.57,.77,3.39,.76,3.10,.70),Q(3.02,.66,3.27,.65,3.48,.64),Q(3.15,.60,2.89,.55,2.79,.48),Q(2.98,.48,3.13,.49,3.38,.50),Q(3.10,.39,2.74,.36,2.55,.37),Q(2.69,.31,2.92,.31,3.06,.27),Q(2.47,.22,2.08,.28,1.85,.30),Q(1.52,.24,1.10,.29,.91,.40)];
  a.fill(K,...outer);a.fill(W,...outer.map(p=>p.map((v,i)=>i%2?.54+(v-.54)*.87:Z(2.32)+(v-Z(2.32))*.976)));
  a.fill(Y,Q(1.32,.43),Q(1.74,.47,1.97,.58,2.27,.62),Q(2.81,.61,3.10,.76,3.71,.85),Q(3.32,.72,3.12,.67,2.90,.63),Q(3.11,.64,3.22,.63,3.36,.62),Q(3.04,.56,2.76,.50,2.60,.44),Q(2.84,.43,3.05,.45,3.20,.46),Q(2.92,.36,2.67,.34,2.39,.35),Q(2.64,.30,2.78,.29,2.83,.28),Q(2.31,.25,1.82,.34,1.32,.43));
  a.fill(O,Q(1.86,.53),Q(2.16,.64,2.40,.64,2.68,.65),Q(2.96,.72,3.23,.78,3.53,.81),Q(3.11,.67,2.96,.61,2.72,.56),Q(2.96,.57,3.10,.57,3.23,.59),Q(2.85,.51,2.69,.45,2.51,.42),Q(2.76,.39,2.96,.40,3.07,.42),Q(2.78,.34,2.58,.34,2.38,.36),Q(2.13,.34,1.92,.42,1.86,.53));
  a.fill(R,Q(2.47,.61),Q(2.75,.66,3.12,.73,3.48,.81),Q(3.07,.68,2.88,.59,2.78,.56),Q(3.00,.57,3.11,.57,3.23,.59),Q(2.99,.54,2.81,.50,2.65,.45),Q(2.85,.44,3.00,.45,3.10,.46),Q(2.84,.39,2.56,.40,2.47,.44),Q(2.41,.51,2.47,.61));
  a.line(B,.017,...outer.slice(0,6));for(let j=0;j<6;j++){const d=1.58+j*.19;a.fill(K,Q(d,.26),Q(d+.135,.26),Q(d+.135,.31),Q(d,.31));a.line(j%2?W:Y,.012,Q(d+.02,.285),Q(d+.115,.285));}
 });}
function c1(a){const Z=d=>z(d,.89,2.59),Q=(...p)=>p.map((x,i)=>i%2?x:Z(x));a.both(()=>{a.fill(S,Q(.95,.46),Q(1.10,.61,1.42,.68,1.83,.67),Q(2.17,.64,2.64,.58,2.96,.48),Q(2.69,.35,2.26,.32,1.85,.34),Q(1.45,.37,1.10,.39,.95,.46));a.fill(W,Q(1.0,.46),Q(1.15,.59,1.47,.64,1.83,.63),Q(2.25,.60,2.66,.54,2.90,.48),Q(2.65,.37,2.23,.35,1.85,.36),Q(1.45,.39,1.14,.42,1.0,.46));a.fill(R,Q(1.25,.55),Q(1.34,.60),Q(1.42,.55),Q(1.34,.50));a.fill(K,Q(1.42,.55),Q(1.51,.60),Q(1.59,.55),Q(1.51,.50));});}
const c4Art=(r)=>(a)=>{const Z=d=>z(d,.87,2.44),lower=r.id===2306?'#951b25':'#55585b';a.both(()=>{a.fill(lower,[Z(.06),.16],[Z(4.47),.16],[Z(4.47),.57],[Z(2.72),.57],[Z(1.06),.53],[Z(.06),.46]);a.line(K,.022,[Z(.09),.46],[Z(1.06),.54],[Z(2.72),.58],[Z(4.45),.58]);});a.top(()=>{a.fill(R,[Z(.46),-.035],[Z(.50),-.08],[Z(.54),-.035],[Z(.50),.015]);a.fill(K,[Z(.46),.035],[Z(.50),.015],[Z(.54),.035],[Z(.50),.08]);});};
export const ART=Object.fromEntries(releases.map(r=>[r.key,[r.family==='c4'?c4Art(r):({nomad,cam,c1})[r.family]]]));
