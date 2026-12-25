// Exact 2001 retail-box four physical releases, independent source evidence.
import {CARS as W} from './road100-mid-c-data.js?v=1';
import {CARS as M} from './road100-early-d-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const H='https://hwcollectorsnews.com/',G='https://www.hwcgarage.com/en/vehicle/',P=H+'wp-content/uploads/2021/11/';
const w=W.find(c=>c.id===2216),m=M.find(c=>c.id===2024);
const rows=[
[2457,'100-29687-woody-red','29687','1948 Ford / Merc Woody Red','#e13731','#bca478',75,w,'48-ford-woody-75mm-2000/','48-ford-woodie-2001-rouge-29687','IMG_7641.jpg','enamel'],
[2458,'100-29687-woody-blue','29687','1948 Ford / Merc Woody Turquoise','#45bce2','#bca478',75,w,'48-ford-woody-75mm-2000/','48-ford-woodie-2001-bleu-29687','IMG_7647.jpg','enamel'],
[2459,'100-29695-boss429','29695','1970 Mustang Boss 429 Turquoise','#24a6af','#e8e6df',78,m,'1970-ford-mustang-78mm-2000/','1970-ford-mustang-boss-2001-bleu-29695','IMG_7293.jpg','enamel'],
[2460,'100-29696-boss302','29696','1970 Mustang Boss 302 Yellow','#e6e53d','#222327',78,m,'1970-ford-mustang-78mm-2000/','1970-ford-mustang-boss-2001-jaune-29696','IMG_7628.jpg','enamel']];
export const CARS=rows.map(([id,key,sku,name,paint,trim,mm,d,h,g,p],i)=>({...d,...(i<2?{dims:{...d.dims,length:5.264}}:{}),id,key,sku,physicalSku:sku,physicalEdition:'2001-'+key.slice(4),hundredReleaseYear:2001,series:'100% 限定',name:name+' · 100%',short:name,code:'AJ'+(i+1),collection:'HOT WHEELS 100% / 2001 Cool Collectibles / '+sku,estimated:true,paint,trim,wheel:'#d4d4d0',castingLengthMm:mm,sources:[['实体版次',G+g],['实体工具和开盖',H+h],['同款实物原图',P+p],['实体目录','https://southtexasdiecast.com/hwguide/hwbox.html']]}));
export const PAINT=Object.fromEntries(rows.map((r,i)=>{const c=CARS[i];return[c.key,{id:c.id,number:'HW100-'+c.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:c.short+' · 实体原版',ink:c.paint,paint:c.paint,coat:idCoat(r[11]),art:1},{name:c.short+' · 原色净漆（模拟）',ink:c.paint,paint:c.paint,coat:idCoat('enamel')},{name:c.short+' · 石墨（模拟）',ink:'#282c30',paint:'#282c30',coat:idCoat('metalflake')}]}];}));
function woody(a,i){const s=CARS[i],z=d=>d-.86-s.dims.wheelbase/2,T='#bb7c30',P='#8d4329',D='#a15a32',S='#deddd3',paint=s.paint;
 a.both(()=>{a.fill(T,[z(1.72),.33],[z(5.08),.33],[z(5.08),1.87],[z(1.72),1.87]);for(const [a0,b0] of [[1.82,2.52],[2.63,3.39],[3.51,4.92]])for(const [l,h] of [[.39,.64],[.70,.99]]){a.fill(P,[z(a0),l],[z(b0),l],[z(b0),h],[z(a0),h]);for(let j=0;j<3;j++)a.line(D,.008,[z(a0+.02),l+.043+j*.058],[z(b0-.02),l+.037+j*.058]);}a.fill(paint,[z(3.48),.18],[z(3.48),.28],[z(3.68),.51],[z(3.89),.79],[z(4.18),.80],[z(4.43),.61],[z(4.66),.24],[z(4.78),.17]);a.line(S,.016,[z(.21),.68],[z(1.39),.71]);a.line(S,.014,[z(3.58),.57],[z(3.82),.72],[z(4.16),.76],[z(4.51),.56]);});
 a.top(()=>a.fill('#171719',[z(2.22),-.81],[z(5.20),-.81],[z(5.20),.81],[z(2.22),.81]));a.tail(()=>{a.fill('#ab712e',[-.90,.23],[.90,.23],[.90,1.86],[-.90,1.86]);for(const [a0,b0] of [[-.77,-.06],[.06,.77]])for(const [l,h] of [[.33,.57],[.66,.89]])a.fill('#803f28',[a0,l],[b0,l],[b0,h],[a0,h]);});}
function boss(a,i){const c=CARS[i],z=d=>d-1.06-c.dims.wheelbase/2,K='#1d1e20';if(i===2){a.both(()=>{a.word('BOSS',z(1.47),.49,.067,'#f5f4e8');a.word('429',z(1.47),.42,.067,'#f5f4e8');});return;}
 a.top(()=>a.fill(K,[z(.06),-.62],[z(1.75),-.72],[z(1.75),.72],[z(.06),.62]));a.both(()=>{a.line(K,.032,[z(1.85),.36],[z(4.36),.36]);a.fill(K,[z(1.54),.31],[z(1.68),.62],[z(1.84),.62],[z(1.72),.31]);a.word('BOSS',z(1.65),.70,.062,K);a.word('302',z(1.65),.64,.061,K);});}
export const ART=Object.fromEntries(CARS.map((c,i)=>[c.key,[a=>i<2?woody(a,i):boss(a,i)]]));
