// Photo-calibrated physical 2001 editions, distinct tooling variants.
import {CARS as REFINED} from './road100-fine-13-data.js?v=1';import {CARS as LG} from './road100-late-g-data.js?v=1';
import {CARS as EF} from './road100-early-f-data.js?v=1';
import {CARS as EA} from './road100-early-a-data.js?v=1';
import {CARS as MA} from './road100-mid-a-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const H='https://www.hwcgarage.com/en/vehicle/',C='https://hwcollectorsnews.com/',S='https://southtexasdiecast.com/hwguide/images/hwset/';
const rows=[
[2492,'100-29214-chevy','29214','1937 Chevrolet Five Window Coupe Yellow','#e5b20c','#19191b',60,LG.find(c=>c.id===2249),'1937-chevy-2001-jaune-29214','37-chevy-60mm-2001/','enamel'],
[2500,'100-29217-merc51','29217','1951 Hirohata Mercury Black Lime Flames','#191a18','#f0eee0',85,EF.find(c=>c.key==='100-17632-merc51'),'51-merc-2001-noir-29217','hirohata-merc-85mm-1997/','enamel'],
[2501,'100-29361-vern-luce','29361','1934 Ford Vern Luce Coupe Flame','#18191a','#222224',60,EA.find(c=>c.id===2003),'34-ford-coupe-2001-noir-29361','vern-luce-coupe-60mm-1996/','enamel'],
[2505,'100-29784-coonrod','29784','1933 Willys Coupe Jack Coonrod','#c89925','#242325',72,MA.find(c=>c.id===2204),'33-willys-coupe-2001-jaune-29784','1933-willys-coupe-72mm-2000/','metalflake']
];
export const CARS=rows.map(([id,key,sku,name,paint,trim,mm,d,slug,hcn],i)=>({...d,...(id===2492?{...REFINED.find(c=>c.key==='100-54551'),physicalPlainPaint:true}:{}),id,key,sku,physicalSku:sku,physicalEdition:'2001-'+key.slice(4),hundredReleaseYear:2001,series:'100% 限定',name:name+' · 100%',short:name,code:'BA'+(i+1),collection:'HOT WHEELS 100% / 2001 / '+sku,estimated:true,paint,trim,wheel:'#d7d7d2',castingLengthMm:mm,atlas:{half:Math.max(2.4,(id===2492?4.25:d.dims.length)*.57),y:Math.min(1,1.55/d.dims.height),side:d.dims.width*(i===2?.29:.32)},...(i===1||i===2?{open:undefined}:{}),sources:[['实体版次照片',H+slug],['实体套装包装',S+sku+'.jpg'],...(i===2?[]:[['铸模尺寸及实物说明',C+hcn]]),...(id===2500?[['实体多角度及铭牌（HCN）','https://catalog.hwcollectorsnews.com/Variation/Details/49b147ea-fd87-4953-9718-de132f247455']]:[])],dimensionNote:'照片校准实体造型与涂装；模拟驾驶参数为估算。'}));
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'HW100-'+c.id,finishes:[{name:c.short+' · 实体原版',ink:c.paint,paint:c.paint,coat:i===1?[-1,.17,.42,.86]:idCoat(rows[i][10]),...(i?{art:1}:{})},{name:c.short+' · 原色净漆（模拟）',ink:c.paint,paint:c.paint,coat:idCoat('enamel')},{name:c.short+' · 石墨（模拟）',ink:'#292c30',paint:'#292c30',coat:idCoat('metalflake')}]}]));
const Y='#e9d430',L='#d0e952',G='#4c9c25',R='#e72d20',O='#f29914',K='#211f20',W='#efeee8';
function lick(a,z,col,d,y,l,h,curve=.20){a.fill(col,[z(d),y-h*.65],[z(d+l*.21),y-h*.97,z(d+l*.37),y+h*.10,z(d+l*.52),y-h*.13],[z(d+l*.72),y-h*.42,z(d+l*.82),y+h*.42,z(d+l),y+h*curve],[z(d+l*.77),y+h*.65,z(d+l*.63),y+h*.21,z(d+l*.51),y+h*.47],[z(d+l*.31),y+h*.90,z(d+l*.18),y+h*.70,z(d),y+h*.29]);}
// Organic open flame curls, individually staggered to match the actual HCN
// photos rather than repeating straight, equal-height stripes.
function curl(a,z,col,d,y,l,h,sg=1){
 const X=t=>z(d+sg*l*t),Y=t=>y+h*t;
 a.fill(col,[X(0),Y(-.58)],[X(.19),Y(-.94),X(.30),Y(-1.06),X(.42),Y(-.55)],
 [X(.57),Y(.08),X(.49),Y(.45),X(.65),Y(.43)],
 [X(.82),Y(.44),X(.84),Y(-.60),X(1),Y(-.79)],
 [X(.91),Y(-.17),X(.92),Y(.64),X(.77),Y(.83)],
 [X(.57),Y(1.0),X(.50),Y(.58),X(.38),Y(.80)],
 [X(.17),Y(1.13),X(.13),Y(.56),X(0),Y(.53)]);
}
const merc=a=>{const c=CARS[1],z=d=>d-1.04-c.dims.wheelbase/2;
 const flame=(d,y,l,w,sign=1)=>{curl(a,z,'#9cd63f',d,y,l,w,sign);curl(a,z,'#f3e641',d+sign*.015,y+.005,l*.93,w*.87,sign);curl(a,z,'#18231b',d+sign*.07,y+.008,l*.71,w*.43,sign);};
 a.both(()=>{
  for(const t of [[.04,.76,1.72,.13],[.16,.51,1.95,.14],[.42,.37,1.47,.11],[1.06,.76,1.57,.12],[1.28,.50,1.49,.13],[2.24,.69,1.65,.15],[2.50,.40,1.48,.12],[3.12,.77,1.74,.12],[3.28,.52,1.64,.14],[4.09,.32,1.08,.10]])flame(...t);
  // Extra loop on the rear quarter photo, isolated from the chrome scoop.
  flame(4.92,.68,1.21,.099,-1);
 });
 a.top(()=>{for(const [x,len,y] of [[-.62,1.18,-.10],[-.34,1.38,.13],[-.06,1.53,-.04],[.22,1.41,.10],[.51,1.25,-.05]])flame(.07,x,len,.13);});
};
const vern=a=>{const c=CARS[2],z=d=>d-.36-c.dims.wheelbase/2;a.both(()=>{a.fill(Y,[z(0),.24],[z(1.24),.24],[z(1.24),1.08],[z(0),1.08]);a.fill(R,[z(1.18),.27],[z(1.60),.27],[z(1.68),.42,z(1.51),.48,z(1.65),.59],[z(1.78),.70,z(1.54),.79,z(1.69),.92],[z(1.87),1.10,z(1.60),1.30,z(1.80),1.45],[z(1.18),1.45]);for(let j=0;j<6;j++){let y=.32+j*.14;lick(a,z,Y,1.04,y,1.04-(j%3)*.14,.09);lick(a,z,R,1.50,y,1.21-(j%3)*.16,.083);lick(a,z,K,1.89,y+.02,.75-(j%3)*.10,.035);}});a.top(()=>{a.fill(Y,[z(0),-.8],[z(1.28),-.8],[z(1.28),.8],[z(0),.8]);a.fill(R,[z(1.26),-.8],[z(1.79),-.8],[z(1.93),-.53,z(1.70),-.32,z(1.85),-.13],[z(2.02),.03,z(1.70),.24,z(1.85),.42],[z(1.98),.63,z(1.79),.72,z(1.79),.8],[z(1.26),.8]);for(let j=-3;j<=3;j++){const x=j*.17;lick(a,z,Y,1.10,x,.65+(j%2)*.06,.08);lick(a,z,R,1.81,x,.69-(Math.abs(j)%2)*.10,.08);}});};
const willys=a=>{const c=CARS[3],z=d=>d-.64-c.dims.wheelbase/2;a.both(()=>{a.word('JACK',z(1.92),.93,.15,K,{squash:.87});a.word('COONROD',z(1.92),.73,.15,K,{squash:.83});a.word('PORTLAND',z(2.00),.55,.058,K);a.word('ORE.',z(2.00),.48,.044,K);a.word('B&M automotive',z(2.82),.91,.091,K,{squash:.84,slant:1});a.word('CROWER CAMS',z(2.83),.73,.074,K,{slant:1});a.word('RACE CARS BY',z(2.80),.60,.046,K);a.word('CHUCK FINDERS',z(2.82),.49,.06,K);a.word('RACING ENGINES',z(.88),.88,.055,K,{squash:.84});});a.top(()=>a.fill(W,[z(1.80),-.45],[z(2.50),-.45],[z(2.50),.45],[z(1.80),.45]));};
export const ART={'100-29214-chevy':[], '100-29217-merc51':[merc],'100-29361-vern-luce':[vern],'100-29784-coonrod':[willys]};
