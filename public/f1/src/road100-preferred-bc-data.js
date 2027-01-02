// Exact boxed release imagery establishes the primary paint and castings.
// Some back/underbody fine decor is not visible; no unproved text is invented.
import {CARS as AD} from './road100-preferred-ad-data.js?v=1';
import {CARS as EF} from './road100-early-f-data.js?v=1';
import {CARS as MD} from './road100-mid-d-data.js?v=1';
import {CARS as LG} from './road100-late-g-data.js?v=2';
import {idCoat} from './roadid-tools.js?v=1';
const H='https://www.hwcgarage.com/en/vehicle/',C='https://hwcollectorsnews.com/',S='https://southtexasdiecast.com/hwguide/images/hwset/';
const rows=[
[2498,'100-29216-eldorado-woody','29216','1959 Cadillac Eldorado Woody Blue','#283ca4','#202123',98,AD.find(c=>c.id===2423),'1959-cadillac-eldorado-woodie-2001-bleu-29216','1959-cadillac-eldorado-woody-98mm-1999/','metalflake'],
[2499,'100-29217-merc49','29217','1949 Mercury Black Red Yellow Flames','#19191b','#a9242b',80,EF.find(c=>c.id===2032),'49-merc-2001-noir-29217','1949-mercury-80mm-1996/','enamel'],
[2504,'100-29361-big-mutha','29361','Big Mutha Designer Dreamz Black Red Blue','#17181a','#222224',95,MD.find(c=>c.id===2218),'big-mutha-2001-noir-29631','big-mutha-95mm-2001/','enamel'],
[2506,'100-29784-mazmanian','29784','1940–41 Willys Gasser Big John Mazmanian #36','#ae2226','#1a1a1c',68,LG.find(c=>c.id===2250),'40-willys-2001-rouge-29784','willys-gasser-68mm-1998/','metalflake']
];
export const CARS=rows.map(([id,key,sku,name,paint,trim,mm,d,slug,hcn],i)=>({...d,id,key,sku,physicalSku:sku,physicalEdition:'2001-'+key.slice(4),hundredReleaseYear:2001,series:'100% 限定',name:name+' · 100%',short:name,code:'BC'+(i+1),collection:'HOT WHEELS 100% / 2001 / '+sku,estimated:true,paint,trim,wheel:i===1?'#c12328':'#d5d6d2',castingLengthMm:mm,atlas:{half:Math.max(2.4,d.dims.length*.57),y:Math.min(1,1.55/d.dims.height),side:d.dims.width*.32},...(i===1?{open:undefined}:{}),...(i===3?{dims:{...d.dims,height:1.76}}:i===2?{dims:{...d.dims,length:6.04}}:{}),sources:[['确切实体套装包装（配色与开启件）',S+sku+'.jpg'],['实体版次照片',H+slug],['同一铸模实物与尺寸',C+hcn],['HCN 确切实体版次图库','https://catalog.hwcollectorsnews.com/Variation/Details/'+['13206544-e25e-45b1-9421-7ddba193b9e2','94e5d043-add1-4198-8c63-50faf0aac051','fddab762-c071-41c5-9c36-adb55bb01ef6','441662b8-9eb9-46a2-8d6d-d4e58bfb4fa3'][i]]],dimensionNote:'包装实物照片校准确切版次；未见清晰背部的微小印刷细节不虚构。动力为模拟估算。'}));
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'HW100-'+c.id,finishes:[{name:c.short+' · 实体原版',ink:c.paint,paint:c.paint,coat:i===1?[-1,.17,.42,.86]:idCoat(rows[i][10]),art:1},{name:c.short+' · 原色净漆（模拟）',ink:c.paint,paint:c.paint,coat:idCoat('enamel')},{name:c.short+' · 石墨（模拟）',ink:'#292c30',paint:'#292c30',coat:idCoat('metalflake')}]}]));
const Y='#edd62e',O='#ec741b',R='#df2b25',K='#1b1b20',W='#f0e8d4',B='#265eaa';
function lick(a,z,col,d,y,l,h){a.fill(col,[z(d),y-h*.72],[z(d+l*.19),y-h*.92,z(d+l*.38),y+h*.08,z(d+l*.53),y-h*.15],[z(d+l*.69),y-h*.39,z(d+l*.83),y+h*.27,z(d+l),y+h*.23],[z(d+l*.77),y+h*.63,z(d+l*.63),y+h*.25,z(d+l*.51),y+h*.52],[z(d+l*.31),y+h*.89,z(d+l*.18),y+h*.70,z(d),y+h*.42]);}
const woody=a=>{const c=CARS[0],z=d=>d-1.02-c.dims.wheelbase/2;a.both(()=>{for(const [d0,d1] of [[1.72,2.69],[2.76,3.72],[3.79,4.52],[4.60,5.53]]){a.fill(W,[z(d0),.31],[z(d1),.31],[z(d1),.90],[z(d0),.90]);for(const [y0,y1] of [[.36,.60],[.65,.85]])a.fill('#824d2d',[z(d0+.035),y0],[z(d1-.035),y0],[z(d1-.035),y1],[z(d0+.035),y1]);}});};
function fire(a,z,col,d,y,l,h,sg=1){const X=t=>z(d+sg*l*t),Y=t=>y+h*t;
 a.fill(col,[X(0),Y(-.66)],[X(.20),Y(-.92),X(.26),Y(-.94),X(.38),Y(-.56)],
 [X(.55),Y(-.05),X(.43),Y(.40),X(.63),Y(.44)],
 [X(.75),Y(.37),X(.84),Y(-.21),X(1),Y(-.60)],
 [X(.93),Y(.08),X(.91),Y(.67),X(.78),Y(.76)],
 [X(.61),Y(.90),X(.53),Y(.48),X(.37),Y(.71)],
 [X(.24),Y(1.03),X(.10),Y(.81),X(0),Y(.58)]);
}
const merc=a=>{const c=CARS[1],z=d=>d-1.04-c.dims.wheelbase/2;
 const flame=(d,y,l,h,sg=1)=>{fire(a,z,R,d,y,l,h,sg);fire(a,z,O,d+sg*.015,y,l*.87,h*.79,sg);fire(a,z,Y,d+sg*.026,y,l*.65,h*.51,sg);};
 a.both(()=>{
  a.fill(Y,[z(-.04),.25],[z(1.03),.25],[z(1.21),.46],[z(.94),.63],[z(1.16),.96],[z(-.04),.96]);
  for(const t of [[.85,.37,1.12,.14],[.68,.59,1.62,.14],[.79,.78,1.43,.11],[1.31,.47,1.50,.12],[1.22,.82,1.28,.10]])flame(...t);
  for(const t of [[4.96,.37,1.33,.115,-1],[4.83,.55,1.34,.12,-1],[4.88,.70,.95,.10,-1]])flame(...t);
 });
 a.top(()=>{a.fill(Y,[z(0),-.95],[z(.76),-.95],[z(.95),-.3],[z(.85),.25],[z(.82),.95],[z(0),.95]);
  for(const [x,l,w] of [[-.65,1.02,.13],[-.43,1.44,.13],[-.17,1.49,.14],[.08,1.29,.12],[.34,1.41,.14],[.60,1.05,.12]])flame(.65,x,l,w);
 });
 // Exact LIMBO plate and horned imp emblem on the 29217 trunk. The fine
 // collector print is simplified to an independently drawn vector.
 a.tail(()=>{const w='#f7edde';for(const q of [-1,1]){a.fill(R,[q*.03,.50],[q*.11,.75],[q*.26,.84],[q*.24,.64],[q*.14,.62],[q*.18,.54],[q*.26,.59],[q*.15,.44],[q*.08,.42],[0,.37]);a.fill(O,[q*.02,.51],[q*.13,.72],[q*.22,.78],[q*.20,.64],[q*.12,.60],[q*.07,.46],[0,.40]);a.fill(w,[q*.02,.77],[q*.06,.85],[q*.08,.75],[q*.07,.68],[q*.04,.67]);}a.fill(w,[-.085,.70],[.085,.70],[.076,.60],[0,.53],[-.076,.60]);a.disc(K,-.034,.665,.012);a.disc(K,.034,.665,.012);a.line(R,.012,[-.036,.615],[.02,.60],[.043,.626]);});
};
const big=a=>{const c=CARS[2],z=d=>d-.91-c.dims.wheelbase/2;
 // HCN images show three large sweeping red islands bordered by blue and
 // narrow dark-red/black curved forks. Rebuild the layout from those views.
 const mask=(col,pts)=>a.fill(col,...pts.map(p=>p.length===2?[z(p[0]),p[1]]:[z(p[0]),p[1],z(p[2]),p[3],z(p[4]),p[5]]));
 a.both(()=>{
  mask(B,[[.08,.57],[.46,.82],[1.15,1.02],[2.08,1.00],[3.0,.91],[4.05,.91],[5.64,.69],[5.86,.49],[5.58,.25],[4.38,.27],[3.30,.35],[2.02,.38],[.55,.29],[.08,.39]]);
  mask('#ef3c30',[[.13,.58],[.48,.78],[1.18,.99],[2.08,.96],[3.0,.87],[4.04,.87],[5.60,.66],[5.78,.47],[5.48,.27],[4.36,.31],[3.30,.38],[2.02,.42],[.60,.33],[.13,.43]]);
  for(const [d,y,l,h,sg] of [[.33,.62,2.43,.12,1],[.47,.80,2.05,.09,1],[2.80,.75,1.6,.10,-1],[2.76,.55,1.46,.10,-1],[3.52,.60,2.17,.115,1],[3.72,.76,1.93,.09,1],[4.94,.48,1.42,.093,-1]]){
   fire(a,z,'#233d86',d,y,l,h,sg);fire(a,z,'#292226',d+sg*.018,y,l*.95,h*.75,sg);
  }
 });
 a.top(()=>{for(const q of [-1,1]){mask(R,[[.06,q*.09],[1.62,q*.61],[1.75,q*.76],[.77,q*.33],[.06,q*.16]]);a.line(B,.037,[z(.04),q*.16],[z(.77),q*.33],[z(1.75),q*.76]);}});
};
const maz=a=>{const c=CARS[3],z=d=>d-.714-c.dims.wheelbase/2;a.both(()=>{a.word('BIG JOHN',z(2.03),.81,.167,W,{slant:1,squash:.89});a.word('MAZMANIAN',z(2.03),.63,.121,W,{squash:.91});a.word('B&M',z(2.81),.78,.12,W);a.word('HYDRO',z(2.81),.65,.054,K);a.word('ISKENDERIAN',z(.76),.93,.088,W,{slant:1,squash:.88});a.word('ROLLER CAMS',z(.74),.82,.05,W,{slant:1});});};
export const ART={'100-29216-eldorado-woody':[woody],'100-29217-merc49':[merc],'100-29361-big-mutha':[big],'100-29784-mazmanian':[maz]};
