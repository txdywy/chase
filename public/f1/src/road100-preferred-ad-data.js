// 1999 Hard Rock Café Cadillac set + two physical 2000 Cool Collectibles convertible finishes.
import {CARS as MB,ART as MBA} from './road100-mid-b-data.js?v=1';
import {CARS as ED,ART as EDA} from './road100-early-d-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const H='https://www.hwcgarage.com/en/vehicle/',E='https://hwcollectorsnews.com/57-eldorado-1957-cadillac-eldorado-88mm-1999/',W='https://hwcollectorsnews.com/1959-cadillac-eldorado-woody-98mm-1999/',F='https://hwcollectorsnews.com/1963-cadillac-fleetwood-hearse-96mm-1999/';
const eld=MB.find(c=>c.id===2208),woody=ED.find(c=>c.id===2022);
const hearse={...woody,year:1963,engine:'6.4 L V8 · 模拟估算',dims:{length:6.15,width:2.045,height:1.78,wheelbase:3.63,trackF:1.58,trackR:1.59},ps:310,kw:228,nm:580,kg:2420,zero100:11.8,vmax:176,tyres:{front:'225/75 R15',rear:'225/75 R15',rimF:15,rimR:15},est:{...woody.est,lat:.73,brake:.80,cda:1.13,front:.54}};
const rows=[
 [2422,'100-20977-eldorado','20977',1999,'1957 Cadillac Eldorado Convertible Pearl Pink','#db92aa','#f0ece5',88,eld,'57-cadillac-eldorado-convertible-1999-rose-20977',E,'metalflake'],
 [2423,'100-20977-woodie','20977',1999,'1959 Cadillac Eldorado Woody Green','#62c2a1','#e2e8d5',98,woody,'1959-cadillac-eldorado-woodie-1999-vert-20977',W,'metalflake'],
 [2424,'100-20977-hearse','20977',1999,'1963 Cadillac Fleetwood Hearse Flames','#494b4d','#b3a595',96,hearse,'63-cadillac-fleetwood-1999-gris-20977',F,'metalflake'],
 [2435,'100-26792-black','26792',2000,'1957 Cadillac Eldorado Convertible Black','#1a1d20','#6d242c',88,eld,'57-cadillac-eldorado-convertible-2000-noir-26792',E,'metalflake'],
 [2436,'100-26792-green','26792',2000,'1957 Cadillac Eldorado Convertible Pale Green','#a1b6b4','#d9e0d8',88,eld,'57-cadillac-eldorado-convertible-2000-vert-26792',E,'enamel']
];
export const CARS=rows.map(([id,key,sku,release,name,paint,trim,mm,donor,page,hcn],i)=>{const {open,...rest}=donor;return{...rest,...(i!==2?{open}:{}),...([0,3,4].includes(i)?{dims:{...rest.dims,height:1.58}}:{}),id,key,sku,physicalSku:sku,physicalEdition:release+'-'+key.slice(4),hundredReleaseYear:release,series:'100% 限定',name:name+' · 100%',short:name,make:'Cadillac',code:'AD'+(i+1),collection:'HOT WHEELS 100% / '+release+' / '+sku,estimated:true,paint,trim,wheel:'#d7d8d3',castingLengthMm:mm,sources:[['实体照片',H+page],['真实工具与独立版次',hcn],['实体目录','https://southtexasdiecast.com/hwguide/'+(release===1999?'hwset.html':'hwbox.html')]]};});
export const PAINT=Object.fromEntries(rows.map(([id,key,sku,release,name,paint,trim,mm,donor,page,hcn,coat])=>[key,{id,number:'HW100-'+id,atlas:{half:donor.dims.length*.57,y:Math.min(1.12,1.55/donor.dims.height),side:donor.dims.width*.34},finishes:[{name:name+' · 实体原版',ink:paint,paint,coat:idCoat(coat),art:1},{name:name+' · 原色净漆（模拟）',ink:paint,paint,coat:idCoat('enamel')},{name:name+' · 石墨（模拟）',ink:'#292d34',paint:'#292d34',coat:idCoat('metalflake')}]}]));
const z=(d,f,w)=>d-f-w/2;
function hearseArt(a){const q=d=>z(d,1.02,3.63);const fire=(start,end,y,w,col)=>{const p=[],n=[];for(let k=0;k<=32;k++){const t=k/32,d=start+(end-start)*t,h=y+.07*Math.sin(t*Math.PI*4)*Math.sin(t*Math.PI),m=w*(1-t)*(.6+.4*Math.cos(t*Math.PI*5)**2);p.push([q(d),h+m]);n.unshift([q(d),h-m]);}a.fill(col,...p,...n);};a.both(()=>{for(let j=0;j<4;j++){const y=.37+j*.13;fire(.20,3.45-j*.34,y,.075,'#293eab');fire(.24,3.26-j*.34,y,.046,'#c43551');fire(.28,3.06-j*.34,y,.023,'#e3bd4d');}});a.top(()=>{for(let j=0;j<6;j++){const y=-.47+j*.19;fire(.22,1.61-j%2*.12,y,.084,'#334ba8');fire(.25,1.48-j%2*.12,y,.052,'#d4384a');fire(.28,1.32-j%2*.12,y,.025,'#efc454');}});}
export const ART=Object.fromEntries(rows.map((r,i)=>[r[1],[[MBA['hundred-54518'][0],EDA['100-24560'][0],hearseArt,MBA['hundred-54518'][0],MBA['hundred-54518'][0]][i]]]));
