// 2001 Bruce Meyer Gallery set: two proven shared castings, distinct physical paints.
import {CARS as LATEST} from './road100-fine-9-data.js?v=2';import {CARS as MD} from './road100-mid-d-data.js?v=1';import {CARS as MC} from './road100-mid-c-data.js?v=1';import {idCoat} from './roadid-tools.js?v=1';
const G='https://www.hwcgarage.com/en/vehicle/',H='https://hwcollectorsnews.com/',S='https://southtexasdiecast.com/hwguide/images/hwset/29215.jpg';
const rows=[
[2494,'100-29215-lakes','1934 Ford Lakes Coupe Pierson Brothers #2D','#bd2329','#202123',63,MD.find(c=>c.id===2219),'34-ford-lakes-coupe-2001-blanc-29215','pierson-brothers-34-ford-3-window-coupe-63mm-2001/'],
[2497,'100-29215-belly','So-Cal Belly Tank Lakester #28','#c82a2b','#202123',60,MC.find(c=>c.id===2213),'belly-tank-lakester-2001-rouge-29215','so-cal-belly-tank-lakester-60mm-2001/']];
export const CARS=rows.map(([id,key,name,paint,trim,mm,d,url,hcn],i)=>({...d,id,key,sku:'29215',physicalSku:'29215',physicalEdition:'2001-'+key.slice(4),hundredReleaseYear:2001,series:'100% 限定',name:name+' · 100%',short:name,code:'AW'+(i+1),collection:'HOT WHEELS 100% / 2001 / 29215',estimated:true,dims:i===1?{...d.dims,height:1.11}:LATEST.find(c=>c.key==='100-54523').dims,tyres:i===1?d.tyres:LATEST.find(c=>c.key==='100-54523').tyres,paint,trim,wheel:'#d7d7d3',castingLengthMm:mm,sources:[['实体收藏版照片',G+url],['同模实物说明',H+hcn],['原包装',S]]}));
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'HW100-'+c.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:i===0?.245:.31},finishes:[{name:c.short+' · 实体原版',ink:c.paint,paint:c.paint,coat:idCoat(i===0?'metalflake':'enamel'),art:1},{name:c.short+' · 原色净漆（模拟）',ink:c.paint,paint:c.paint,coat:idCoat('enamel')},{name:c.short+' · 石墨（模拟）',ink:'#292c30',paint:'#292c30',coat:idCoat('metalflake')}]}]));
const W='#f4f3ea',B='#174db9',R='#c92b2a',K='#18191b';
export const ART={
'100-29215-lakes':[a=>{const c=CARS[0],z=d=>d-.40-c.dims.wheelbase/2;
 // Continuous tricolour and roof panel are drawn in the stock-only shader.
 // Keep the two printed glyphs on the broad section of the curved door.
 a.both(()=>{a.word('2',z(2.14),.66,.235,K,{slant:1});a.word('D',z(2.41),.65,.165,K);});}],
'100-29215-belly':[a=>{const c=CARS[1],z=d=>d-.30-c.dims.wheelbase/2;a.both(()=>{a.fill(W,[z(0),.24],[z(0),.86],[z(1.64),.86],[z(2.04),.24]);a.word('28',z(2.61),.61,.21,W,{slant:1});a.word('SO-CAL',z(.93),.49,.085,R,{slant:1});a.word('SPEED SHOP',z(.93),.40,.043,R,{slant:1});a.word('Edelbrock',z(2.18),.44,.060,W,{slant:1});});a.top(()=>{a.fill(W,[z(0),-.64],[z(0),.64],[z(1.57),.64],[z(2.10),0],[z(1.57),-.64]);a.word('28',z(2.78),0,.17,W,{turn:Math.PI/2});});}]
};
