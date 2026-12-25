// 2000 Drive-In 3-car set (27009). All three individual variations photo-verified.
import {CARS as F} from './road100-early-f-data.js?v=1';
import {CARS as E} from './road100-99-e-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const H='https://catalog.hwcollectorsnews.com/Castings/Details/',S='https://www.hwcgarage.com/en/vehicle/';
const rows=[
[2445,'100-27009-ford','1932 Ford Coupe Drive-In Red','#e22c2c','#f1ede2',60,F.find(c=>c.key==='100-19025-ford'),H+'95a66787-0ea0-45c9-b98d-747796e291d2',S+'32-ford-coupe-2000-rouge-27009','enamel'],
[2446,'100-27009-merc','1949 Mercury Drive-In Green','#32c38b','#f1e9cf',80,F.find(c=>c.key==='100-17632-merc49'),H+'179225bf-6e24-404f-be51-249ab47240c2',S+'49-merc-2000-vert-27009','metalflake'],
[2447,'100-27009-buick','1950 Buick Elwoody Drive-In Lavender','#d28dbd','#643b73',80,E.find(c=>c.id===2074),H+'f064730f-f3c4-4562-b4ab-968e5b64a199',S+'50s-buick-woody-2000-violet-27009','metalflake'],
];
export const CARS=rows.map(([id,key,name,paint,trim,mm,d,h,s],i)=>({...d,id,key,sku:'27009',physicalSku:'27009',physicalEdition:'2000-'+key.slice(4),hundredReleaseYear:2000,series:'100% 限定',name:name+' · 100%',short:name,code:'AH'+(i+1),collection:'HOT WHEELS 100% / Drive-In 3-Car Set / 27009',estimated:true,paint,trim,wheel:i===0?'#c51f27':'#d1d0ca',castingLengthMm:mm,...(i<2?{open:undefined}:{}),sources:[['同批实体套装',s],['独立实体版次及多角度照片',h],['实体目录','https://southtexasdiecast.com/hwguide/hwset.html']]}));
export const PAINT=Object.fromEntries(rows.map((r,i)=>{const c=CARS[i];return[c.key,{id:c.id,number:'HW100-'+c.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:c.short+' · 实体原版',ink:c.paint,paint:c.paint,coat:idCoat(r[9]),art:1},{name:c.short+' · 原色净漆（模拟）',ink:c.paint,paint:c.paint,coat:idCoat('enamel')},{name:c.short+' · 石墨（模拟）',ink:'#292c30',paint:'#292c30',coat:idCoat('metalflake')}]}];}));
const ivory='#f7f1d9',purple='#9a245f',light='#c9cbcb';
function badge(a,x,y,w){a.fill(ivory,[x-w,y],[x-w*.38,y+.038],[x,y+.06],[x+w*.38,y+.038],[x+w,y],[x+w*.35,y-.012],[x,y-.042],[x-w*.35,y-.012]);a.fill('#d4a642',[x-.04,y],[x,y+.10],[x+.04,y],[x,y-.025]);a.disc('#242124',x,y,.021);}
function rear(a,name){a.tail(()=>{badge(a,0,.68,.22);a.fill('#e2cb5a',[-.12,.34],[.12,.34],[.12,.46],[-.12,.46]);a.word(name,0,.40,.064,'#271c13',{squash:.83});});}
function mercury(a){const c=CARS[1],z=d=>d-1.04-c.dims.wheelbase/2;
 a.both(()=>{const y0=.25,y1=.94;a.fill(ivory,[z(-.1),y0],[z(1.19),y0],[z(1.23),.40],[z(1.29),.58],[z(1.25),.76],[z(1.22),y1],[z(-.1),y1]);for(let j=0;j<5;j++){const yy=.30+j*.13,len=1.20-j*.11;for(const [p,col] of [[.079,ivory],[.052,purple],[.022,'#239962']])a.fill(col,[z(1.06),yy-p],[z(1.23+len),yy],[z(1.06),yy+p]);}a.fill(ivory,[z(3.46),.35],[z(3.36),.43],[z(3.47),.50],[z(3.39),.57],[z(3.51),.65],[z(3.33),.71],[z(4.0),.73],[z(4.03),.34]);for(let j=0;j<3;j++){const yy=.41+j*.124;for(const [p,col] of [[.064,ivory],[.043,purple],[.018,'#239962']])a.fill(col,[z(3.65),yy-p],[z(4.80-j*.07),yy],[z(3.65),yy+p]);}});
 a.top(()=>{a.fill(ivory,[z(-.1),-.94],[z(1.04),-.94],[z(1.14),.94],[z(-.1),.94]);for(let j=-3;j<=3;j++){let x=j*.22;for(const [w,col] of [[.095,ivory],[.066,purple],[.031,'#239962']])a.fill(col,[z(.96),x-w],[z(1.64-.04*Math.abs(j)),x],[z(.96),x+w]);}});rear(a,'DRIVE IN');}
function woody(a){const c=CARS[2],z=d=>d-1.02-c.dims.wheelbase/2;a.both(()=>{a.fill('#a64080',[z(.44),.27],[z(3.67),.27],[z(3.66),.47,z(3.47),.57,z(3.18),.60],[z(2.25),.66],[z(.44),.67]);});}
export const ART={'100-27009-ford':[a=>rear(a,'HOT ROD')],'100-27009-merc':[mercury],'100-27009-buick':[woody]};
