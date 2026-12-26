// Exact 2001 Cool Collectibles 1:64 physical editions; same-tool variants stay distinct by SKU/finish.
import {CARS as LA} from './road100-late-a-data.js?v=1';
import {CARS as AD} from './road100-preferred-ad-data.js?v=1';
import {CARS as MD} from './road100-mid-d-data.js?v=1';
import {CARS as MA} from './road100-mid-a-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const H='https://hwcollectorsnews.com/',G='https://www.hwcgarage.com/en/vehicle/',S='https://southtexasdiecast.com/hwguide/',I=H+'wp-content/uploads/2021/11/';
const f=LA.find(c=>c.id===2605),h=AD.find(c=>c.id===2424),sm=MD.find(c=>c.id===2221),w=MA.find(c=>c.id===2204);
const hood={name:['打开机盖','合上机盖'],view:1,angle:1.04,shot:{a:.80,R:10.8,h:3.8,y:1.04,z:-.55}};
const rows=[
[2465,'100-29691-firebird','29691','1970 Pontiac Firebird T/A Blue','#1b54c6','#f4f1e9',78,f,'1970-firebird-ta-2001-bleu-29691','1970-firebird-t-a-78mm-2000/','IMG_7250.jpg','enamel'],
[2466,'100-29692-firebird','29692','1970 Pontiac Firebird T/A Black Gold','#171719','#202123',78,f,'1970-firebird-ta-2001-noir-29692','1970-firebird-t-a-78mm-2000/','IMG_7985.jpg','enamel'],
[2468,'100-29707-hearse-black','29707','1963 Cadillac Fleetwood Phantom Coaches Black','#171719','#eeeae4',96,h,'63-cadillac-fleetwood-2001-noir-29707','1963-cadillac-fleetwood-hearse-96mm-1999/','IMG_7584.jpg','enamel'],
[2469,'100-29707-hearse-white','29707','1963 Cadillac Fleetwood Phantom Coaches White','#f2f2ee','#eeeae4',96,h,null,'1963-cadillac-fleetwood-hearse-96mm-1999/','IMG_8092.jpg','enamel'],
[2470,'100-29718-smoothster','29718','1937 Ford Smoothster Dark Red','#b91e30','#d0af86',65,sm,'customized-37-ford-2001-rouge-29718','smoothster-65mm-1996/',null,'metalflake'],
[2471,'100-29719-willys','29719','1933 Willys K.S. Pittman Gasser','#eb4617','#202123',72,w,null,'1933-willys-coupe-72mm-2000/','IMG_7866.jpg','metalflake']
];
export const CARS=rows.map(([id,key,sku,name,paint,trim,mm,d,hwc,hcn,photo],i)=>({
 ...d,id,key,sku,physicalSku:sku,physicalEdition:'2001-'+key.slice(4),hundredReleaseYear:2001,series:'100% 限定',name:name+' · 100%',short:name,code:'AO'+(i+1),collection:'HOT WHEELS 100% / 2001 / '+sku,estimated:true,paint,trim,wheel:'#d9dad7',castingLengthMm:mm,
 ...(i<2?{tyres:{front:'225/65 R15',rear:'245/60 R15',rimF:15,rimR:15},open:hood}:i<4?{open:hood}:i===4?{dims:{...d.dims,height:1.50}}:{}),
 sources:[['真实实体模具与版本',H+hcn],['原盒与款号',S+'images/hwbox/'+sku+(i===3?'a':'')+'.jpg'],['实体目录',S+'hwbox.html'],...hwc?[['对应实体照片',G+hwc]]:[],...photo?[['原始实物特写',I+photo]]:[],...i===3?[['同工具开盖证明','https://munclemikes.com/pages/hot-wheels-casting-63-cadillac-fleetwood']]:[]]}));
export const PAINT=Object.fromEntries(rows.map((r,i)=>{const c=CARS[i];return[c.key,{id:c.id,number:'HW100-'+c.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:c.short+' · 实体原版',ink:c.paint,paint:c.paint,coat:idCoat(r[11]),art:1},{name:c.short+' · 原色净漆（模拟）',ink:c.paint,paint:c.paint,coat:idCoat('enamel')},{name:c.short+' · 石墨（模拟）',ink:'#292d33',paint:'#292d33',coat:idCoat('metalflake')}]}];}));
const W='#f5f3e9',GOLD='#95853c',SIL='#cfcfc6';
const stripe=(a,i)=>{const z=d=>d-.92-CARS[i].dims.wheelbase/2,col=i?GOLD:W,edge=i?'#b9a65c':'#f8f8f1';a.top(()=>{for(const [d,e] of [[.20,1.45],[2.13,3.00],[3.98,4.76]]){a.fill(edge,[z(d),-.27],[z(e),-.27],[z(e),.27],[z(d),.27]);a.fill(CARS[i].paint,[z(d+.014),-.251],[z(e-.014),-.251],[z(e-.014),.251],[z(d+.014),.251]);a.fill(col,[z(d+.032),-.234],[z(e-.032),-.234],[z(e-.032),.234],[z(d+.032),.234]);}});a.both(()=>{a.word('TRANS AM',z(1.44),.66,.053,col,{squash:.85});a.line(SIL,.008,[z(1.65),.75],[z(1.76),.71]);});};
const hearse=(a,i)=>{const z=d=>d-1.02-CARS[i].dims.wheelbase/2,col=i===2?'#d4d5ce':'#9e9d98';a.both(()=>{a.line(col,.012,[z(.13),.54],[z(5.95),.55]);a.line(col,.023,[z(4.09),.84],[z(5.62),.85]);});};
const willys=a=>{const z=d=>d-.64-CARS[5].dims.wheelbase/2,k='#252221',y='#dfb740';a.top(()=>a.fill(k,[z(1.87),-.39],[z(2.45),-.39],[z(2.45),.39],[z(1.87),.39]));a.both(()=>{a.line(y,.032,[z(.91),1.12],[z(2.52),1.105],[z(3.15),1.07]);a.word('K.S. PITTMAN',z(1.98),.90,.128,k,{slant:1,squash:.83});a.word('K.S. PITTMAN',z(1.98),.903,.101,y,{slant:1,squash:.83});a.word('S & S',z(2.00),.61,.10,k);a.word('RACING TEAM',z(2.03),.49,.044,k);a.word('B&M',z(2.79),.83,.104,y);a.word('AUTOMOTIVE',z(2.80),.72,.044,k);a.word('MILODON',z(.82),.99,.074,k);for(const [x,h] of [[1.84,.76],[1.98,.76],[2.12,.76],[1.91,.70],[2.05,.70]]){a.disc(k,z(x),h,.046);a.disc('#e94718',z(x),h,.031);}});};
export const ART=Object.fromEntries(CARS.map((c,i)=>[c.key,[a=>i<2?stripe(a,i):i<4?hearse(a,i):i===5?willys(a):null]]));
