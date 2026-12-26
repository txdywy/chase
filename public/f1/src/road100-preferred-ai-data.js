// Mustang Monthly two-car set 29362, two physical release identities.
import {CARS as A} from './road100-99-a-data.js?v=1';
import {CARS as M} from './road100-mid-e-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const H='https://catalog.hwcollectorsnews.com/Castings/Details/';
const rows=[
[2455,'100-29362-gt500','1967 Shelby GT500 Mustang Monthly Red','#e62e31',70,M.find(c=>c.id===2228),H+'9678746c-5541-4efd-b2d6-d2c1dfbb373c','https://www.hwcgarage.com/en/vehicle/67-shelby-gt500-2001-rouge-29362','enamel'],
[2456,'100-29362-gt350','1965 Shelby GT350 Mustang Monthly Blue','#2b68d4',74,A.find(c=>c.id===2054),H+'1a4882eb-dcb9-499f-8b13-f4c020bdbbc0','https://www.hwcgarage.com/en/vehicle/1965-shelby-gt-350-2001-bleu-29362','metalflake']];
export const CARS=rows.map(([id,key,name,paint,mm,d,h,s],i)=>({...d,id,key,sku:'29362',physicalSku:'29362',physicalEdition:'2001-'+key.slice(4),hundredReleaseYear:2001,series:'100% 限定',name:name+' · 100%',short:name,code:'AI'+(i+1),collection:'HOT WHEELS 100% / Mustang Monthly 2-car Set / 29362',estimated:true,paint,trim:'#202125',wheel:'#d9d9d6',castingLengthMm:mm,sources:[['实体收藏版',s],['独立实物实体工具',h],['整套实体发行记录','https://catalog.hwcollectorsnews.com/SetVariation/Details?id=678'],...i===1?[['同工具实体开盖','https://hwcollectorsnews.com/1965-shelby-gt-350-74mm-1999/']]:[]]}));
export const PAINT=Object.fromEntries(rows.map((r,i)=>{const c=CARS[i];return[c.key,{id:c.id,number:'HW100-'+c.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:c.short+' · 实体原版',ink:c.paint,paint:c.paint,coat:idCoat(r[8]),art:1},{name:c.short+' · 原色净漆（模拟）',ink:c.paint,paint:c.paint,coat:idCoat('enamel')},{name:c.short+' · 石墨（模拟）',ink:'#262a2d',paint:'#262a2d',coat:idCoat('metalflake')}]}];}));
const W='#f6f4e8',Y='#d3d860',I='#dce7ee',B='#aecbe4',D='#2654aa';
function gt500(a){const q=d=>d-.94-CARS[0].dims.wheelbase/2;a.top(()=>{for(const x of [-.15,.15])a.line(W,.235,[q(.04),x],[q(4.67),x]);});a.tail(()=>{for(const x of [-.15,.15])a.line(W,.235,[x,.28],[x,.98]);});a.both(()=>{for(const [y,w] of [[.28,.020],[.33,.072],[.38,.020]])a.line(W,w,[q(1.41),y],[q(3.88),y]);a.word('G.T.500',q(1.94),.33,.064,'#c82830',{squash:.80});});}
function flame(a,q,start,end,y,h,colors){for(let j=0;j<colors.length;j++){let scale=1-j*.25,hi=[],lo=[];for(let i=0;i<=30;i++){let t=i/30,d=start+(end-start)*t,mid=y+.055*Math.sin(5*Math.PI*t)*Math.sin(Math.PI*t),w=h*scale*(.25+.75*(1-t))*(.65+.35*Math.cos(3*Math.PI*t)**2);hi.push([q(d),mid+w]);lo.unshift([q(d),mid-w]);}a.fill(colors[j],...hi,...lo);}}
function gt350(a){const q=d=>d-.82-CARS[1].dims.wheelbase/2;
 // The pale nose runs out into separate flames, each edged in yellow: all the edges first, then the flames, then the nose.
 const tongues=list=>{for(const pass of [0,1])for(const [start,end,mid,w,phase] of list){const hi=[],lo=[],k=pass?.76:1;for(let i=0;i<=26;i++){const t=i/26,d=start+(end-(pass?.05:0)-start)*t,cy=mid+.055*Math.sin(2*Math.PI*t+phase)*Math.sin(Math.PI*t),r=k*w*(1-t)**.8*(.80+.20*Math.sin(t*4*Math.PI+phase));hi.push([q(d),cy+r]);lo.unshift([q(d),cy-r]);}a.fill(pass?I:Y,...hi,...lo);}};
 a.top(()=>{tongues(Array.from({length:7},(_,i)=>[.16,1.42-.11*Math.abs(3-i),-.66+i*.22,.118,1.4+i*.92]));a.fill(I,[q(-.05),-.90],[q(.30),-.90],[q(.36),0],[q(.30),.90],[q(-.05),.90]);});
 a.both(()=>{tongues([[.10,1.36,.355,.095,1],[.10,1.62,.545,.105,2],[.10,1.24,.735,.095,3]]);a.fill(I,[q(-.05),.20],[q(.20),.20],[q(.25),.55],[q(.22),.95],[q(-.05),.95]);
  for(let j=0;j<4;j++){const start=.96+j*.69,end=start+1.25,mid=.62+j*.008;let p=[],n=[];for(let i=0;i<=22;i++){const t=i/22,d=start+(end-start)*t,cy=mid+.045*Math.sin(t*3*Math.PI+.7*j),r=.05*Math.sin(Math.PI*t);p.push([q(d),cy+r]);n.push([q(d),cy-r]);}a.fill(Y,...p,...[...n].reverse());const p0=p.map(([d,h],i)=>[d,.77*h+.23*n[i][1]]),n0=n.map(([d,h],i)=>[d,.77*h+.23*p[i][1]]);a.fill(D,...p0,...n0.reverse());}
 });}
export const ART={'100-29362-gt500':[gt500],'100-29362-gt350':[gt350]};
