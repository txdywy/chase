// Reggie's Cars 1999 (four separate 100% castings, exact reference photos).
import {CARS as L} from './road100-late-d-data.js?v=1';
import {CARS as J} from './road100-preferred-j-data.js?v=1';
import {CARS as D} from './road100-99-d-data.js?v=1';
import {CARS as F} from './road100-99-f-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const H='https://www.hwcgarage.com/en/vehicle/';
const rows=[
[2425,'100-22330-hiboy','1932 Ford Hi-Boy Roadster Reggie','#8d1828','#d6983d',53,L.find(x=>x.id===2620),'32-ford-roadster-1999-rouge-22330','https://hwcollectorsnews.com/32-ford-hi-boy-roadster-53mm-1999/'],
[2426,'100-22330-ford40','1940 Ford Convertible Reggie','#141619','#b28645',75,J.find(x=>x.id===2273),'40s-ford-convertible-1999-noir-22330','https://hwcollectorsnews.com/40-ford-convertible-75mm-1999/'],
[2427,'100-22330-chevy210','1956 Chevrolet 210 Sedan Reggie','#6742aa','#242629',75,D.find(x=>x.id===2072),'56-chevy-210-sedan-1999-violet-22330','https://hwcollectorsnews.com/56-chevy-210-2-door-sedan-75mm-1999/'],
[2428,'100-22330-wedge','1963 Plymouth 426 Max Wedge Reggie','#f2f3f5','#212326',82,F.find(x=>x.id===2082),'1963-plymouth-426-max-wedge-1999-blanc-22330','https://hwcollectorsnews.com/1963-plymouth-426-max-wedge-82mm-1999/']
];
export const CARS=rows.map(([id,key,name,paint,trim,mm,donor,page,hcn],i)=>({...donor,id,key,sku:'22330',physicalSku:'22330',physicalEdition:'1999-'+key.slice(4),hundredReleaseYear:1999,series:'100% 限定',name:name+' · 100%',short:name,code:'AE'+(i+1),collection:'HOT WHEELS 100% / 1999 / 22330',paint,trim,wheel:'#d2d2cf',estimated:true,...(mm?{castingLengthMm:mm}:{}),sources:[['实体照片',H+page],['相同实体工具',hcn],['实体目录','https://southtexasdiecast.com/hwguide/hwset.html']]}));
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'HW100-'+c.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:c.short+' · 实体原版',ink:c.paint,paint:c.paint,coat:idCoat([0,2].includes(i)?'metalflake':'enamel'),art:1},{name:c.short+' · 原色净漆（模拟）',ink:c.paint,paint:c.paint,coat:idCoat('enamel')},{name:c.short+' · 石墨（模拟）',ink:'#292d30',paint:'#292d30',coat:idCoat('metalflake')}]}]));
const stripe=a=>a.both(()=>{const z=d=>d-.36-CARS[0].dims.wheelbase/2;a.line('#d4bdaf',.036,[z(1.75),.60],[z(2.43),.60],[z(3.25),.62]);a.line('#bf7980',.068,[z(1.80),.55],[z(2.90),.55],[z(3.24),.62]);a.line('#f2dcd5',.013,[z(2.24),.60],[z(3.25),.62]);});
export const ART=Object.fromEntries(CARS.map((c,i)=>[c.key,[i===0?stripe:()=>{}]]));
