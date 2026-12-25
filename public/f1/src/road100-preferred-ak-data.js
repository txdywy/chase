// 2001 1959 Cadillac Coupe de Ville 90mm, two distinct 29699 physical releases.
import {CARS as L} from './road100-late-d-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const G='https://www.hwcgarage.com/en/vehicle/',H='https://hwcollectorsnews.com/1959-cadillac-59-cadillac-coupe-90mm-2001/',P='https://hwcollectorsnews.com/wp-content/uploads/2021/10/';
const rows=[[2463,'100-29699-cad-black','1959 Cadillac Coupe Black Flames','#141416','#77282f','1959-cadillac-2001-noir-29699','IMG_5093.jpg','enamel'],[2464,'100-29699-cad-purple','1959 Cadillac Coupe Lavender','#d19ac7','#eae6de','1959-cadillac-2001-violet-29699','IMG_5097.jpg','metalflake']];
const donor=L.find(c=>c.id===2622);
export const CARS=rows.map(([id,key,name,paint,trim,g,p],i)=>({...donor,id,key,sku:'29699',physicalSku:'29699',physicalEdition:'2001-'+key.slice(4),hundredReleaseYear:2001,series:'100% 限定',name:name+' · 100%',short:name,code:'AK'+(i+1),collection:'HOT WHEELS 100% / 2001 Cool Collectibles / 29699',estimated:true,paint,trim,wheel:'#d8d8d5',castingLengthMm:90,sources:[['实体版本',G+g],['90mm物理工具开盖',H],['原版实物照片',P+p],['实体目录','https://southtexasdiecast.com/hwguide/hwbox.html']]}));
export const PAINT=Object.fromEntries(rows.map((r,i)=>{const c=CARS[i];return[c.key,{id:c.id,number:'HW100-'+c.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:c.short+' · 实体原版',ink:c.paint,paint:c.paint,coat:idCoat(r[7]),art:1},{name:c.short+' · 原色净漆（模拟）',ink:c.paint,paint:c.paint,coat:idCoat('enamel')},{name:c.short+' · 石墨（模拟）',ink:'#25282d',paint:'#25282d',coat:idCoat('metalflake')}]}];}));
const W='#f7f3e7',Y='#f0de42',O='#f3782d',R='#ed425a',B='#81d0ff',D='#18191d';
function flames(a){const q=d=>d-1.15-CARS[0].dims.wheelbase/2;
 const tongue=(d0,d1,y,w,cols,k)=>{let top=[],low=[],center=[];for(let i=0;i<=30;i++){const t=i/30,d=d0+(d1-d0)*t,cy=y+.065*Math.sin(t*4*Math.PI+k)*Math.sin(t*Math.PI),r=w*(1-t)*(.55+.45*Math.cos(t*3*Math.PI+k)**2);top.push([q(d),cy+r]);low.push([q(d),cy-r]);center.push(cy);}for(let j=0;j<cols.length;j++){const f=1-.27*j;let p=top.map(([x,h],i)=>[x,center[i]+(h-center[i])*f]),n=low.map(([x,h],i)=>[x,center[i]+(h-center[i])*f]);a.fill(cols[j],...p,...n.reverse());}};
 a.top(()=>{a.fill(W,[q(0),-.95],[q(.33),-.95],[q(.33),.95],[q(0),.95]);a.fill(Y,[q(.32),-.92],[q(.57),-.92],[q(.57),.92],[q(.32),.92]);for(let j=0;j<9;j++){const x=-.82+j*.205;tongue(.30,1.78-.08*Math.abs(j-4),x,.104,[Y,B,D],j*.6);}});
 a.both(()=>{a.fill(W,[q(0),.23],[q(.29),.23],[q(.35),.94],[q(0),.95]);a.fill(Y,[q(.26),.24],[q(.53),.26],[q(.60),.92],[q(.30),.95]);for(let j=0;j<4;j++)tongue(.35+j*.07,3.10-j*.24,.31+j*.145,.16,j%2?[B,R]:[B,R,D],j*.8);});}
export const ART={'100-29699-cad-black':[flames],'100-29699-cad-purple':[()=>{}]};
