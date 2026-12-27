// 2020 chase card physical mold matches. Existing 2019 exact-casting body
// geometry is reused without prior ID5 overlay; actual eight Mainline wheel
// styles are distinct. Two boxed 2020 items use the genuine ID5 hardware.
import {pack as A} from './roadid-19a.js?v=3';
import {pack as PC} from './roadid-19c.js?v=2';
import {pack as D} from './roadid-19d.js?v=1';
import {pack as E} from './roadid-19e.js?v=1';
import {pack as F} from './roadid-19f.js?v=2';
import {pack as N} from './roadnft-s3.js?v=1';
import {id5WheelRecipe,idHardware} from './roadid-tools.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {STRIDE} from './mesh.js?v=5';
const clone=(p,k,extra={})=>({...p.shapes[k],...extra});
const trim=(p,k,c1,c2)=>clone(p,k,{trimming:[c1,c2,true]});
const wrap=(p,k)=>({...p.shapes[k],cabin:{...p.shapes[k].cabin}});
export const shapes={
 'id-gjp00':trim(A,'id-fxb09','#253d77','#1a2753'),
 'id-gjp01':{...trim(A,'id-fxb07','#ece7d8','#b6b1a7'),shoulderAt(d){const [w,h]=A.shapes['id-fxb07'].shoulderAt(d);return [w*1.09,h*1.07];}},
 'id-gjp02':{...trim(D,'id-fxb30','#1b1917','#393229'),shoulder:[.089,.061]},
 'id-gjp03':trim(PC,'id-fxb25','#b22525','#861c1a'),
 'id-gjp04':{...trim(D,'id-fxb34','#b39135','#5084b2'),shoulder:[.12,.081]},
 'id-gjp05':{...trim(E,'id-fxb41','#202224','#111317'),shoulder:[.092,.077],flare:[.014,.52,.70]},
 'id-gjp06':trim(F,'id-fxb50','#75a39d','#a1c1c4'),
 'id-gjp07':{...trim(A,'id-fxb03','#c4c7cc','#878d95'),shoulderAt(d){const [w,h]=A.shapes['id-fxb03'].shoulderAt(d);return [w*1.129,h*1.12];}},
 // GMK73 has a uniquely low cab-over with a separate long polished
 // pressurized tanker body, flat upper walkway and red ladder/back rails.
 'id-gmk73':{...D.shapes['id-fxb33'],front:.74,length:5.80,sill:.31,seat:.81,trimming:['#232024','#3d3532',true],
  body:[[0,.94,.96,.94],[.13,1.04,1.07,1.02],[.40,1.10,1.11,1.075],[.74,1.13,1.13,1.084],[1.02,1.13,1.12,1.084],[1.39,1.10,1.10,1.08],[1.67,1.03,1.00,1.06],[1.92,.93,.92,1.04],[2.33,.92,.92,1.06],[2.84,.92,.92,1.069],[3.32,.92,.92,1.069],[3.86,.92,.92,1.070],[4.32,.92,.92,1.069],[4.81,.92,.92,1.073],[5.31,.91,.91,1.066],[5.80,.87,.87,1.04]],
  roof:[[.08,1.10],[.16,1.48],[.22,1.89],[.35,2.10],[.45,2.14],[1.29,2.14],[1.46,2.13],[1.56,1.96],[1.7,1.16]],
  cabin:{a:.08,b:.35,c:1.45,d:1.72,base:.98,roof:.92,door:.96,quarter:1.3,flat:true,round:.025,trim:.026,closed:true,header:.084,margin:[.9,.77]},floor:()=>.31},
 'id-gmk78':{...wrap(N,'nft-hnv34'),shoulder:[.119,.097],flare:[.015,.61,.725]}
};
const wheel=(count,width,extras={})=>({count,width,lip:.022,twist:0,dish:.022,unpolished:true,...extras});
export const wheels={
 // Mainline wheel face geometries: not ID5 and no fake sidewall text.
 'id-gjp00':wheel(5,.034,{dish:.01,tone:'#d2b32b',cap:'#15181b',taper:[1.05,1.15,1.0,1.12]}),
 'id-gjp01':wheel(5,.010,{dish:.006,split:.155,polished:true,hub:true,tone:'#dadcd9',taper:[1.22,.92,.95,1.05]}),
 'id-gjp02':wheel(8,.018,{dish:.043,tone:'#161719',matt:true,cap:'#b9ab63'}),
 'id-gjp03':wheel(5,.023,{dish:.009,holes:[.132,.051,1.16],tone:'#d9dce1',polished:true,hub:true}),
 'id-gjp04':wheel(5,.0095,{dish:.013,split:.116,tone:'#d3ac42',hub:true,taper:[1,.82,.72,.88]}),
 'id-gjp05':wheel(5,.033,{dish:.028,tone:'#171819',cap:'#c7c8c8',taper:[.95,1.15,.98,.86]}),
 'id-gjp06':wheel(5,.026,{dish:.010,tone:'#17252c',cap:'#18222a'}),
 'id-gjp07':wheel(5,.033,{dish:.021,tone:'#c9a244',cap:'#252728',taper:[1.03,1.19,.95,.80]}),
 'id-gmk73':id5WheelRecipe(),'id-gmk78':id5WheelRecipe()
};
const cloneCtx=(ctx,key)=>({...ctx,key,skipIdHardware:true});
function features(kit){
 const {C,lin,CHROME,METAL,LENS,LIGHT,GLASS,grid,range,grille,steel}=kit,{shop,letters}=clubTools(kit);
 const a=A.features(kit),c=PC.features(kit),d=D.features(kit),e=E.features(kit),f=F.features(kit),n=N.features(kit),HW=idHardware(kit);
 const satin=C(.42,.05,.30),gloss=C(.21,.06,.76),blk=lin('#151619'),silver=lin('#c5c8ca'),gold=lin('#dbba4b'),yellow=lin('#bda628'),blue=lin('#2156a0'),red=lin('#ac2027'),ivory=lin('#efece4');
 const same=(ctx,i,features,key)=>{const start=ctx.g.n;features[key](cloneCtx(ctx,key));return start;};
 // Selective exact physical material changes, never transform coordinates or
 // repurpose a different body template.
 const rgb=(g,k,color)=>{g.v[k+6]=color[0];g.v[k+7]=color[1];g.v[k+8]=color[2];};
 const match=(g,k,color)=>Math.abs(g.v[k+6]-color[0])+Math.abs(g.v[k+7]-color[1])+Math.abs(g.v[k+8]-color[2])<.003;
 // The dyed-glass shader reads vMat.z: RGB alone would leave the ordinary tint.
 const glass=(ctx,color)=>{for(let k=0;k<ctx.g.v.length;k+=STRIDE)if(ctx.g.v[k+9]===5){rgb(ctx.g,k,color);ctx.g.v[k+11]=.86;}};
 const newWheels=(ctx,{rim=null,tire=null})=>{
  const {g,G,spec,hero,close,hi,far}=ctx,N=spec.key==="id-gjp06"&&!hero?(close?32:hi?18:far?10:14):hero?64:close?44:hi?26:far?10:16;
  for(const [track,z,r,w,inch,flag] of [[G.trackF,G.zf,G.rF,G.wF,spec.tyres.rimF,2],[G.trackR,G.zr,G.rR,G.wR,spec.tyres.rimR,1]])for(const sign of [-1,1]){
   const rr=inch*.0127,h=w*.5,x=sign*track/2,e=[x,r,z,flag],es=[x,r,z,flag+.1];
   if(tire){
    const p=far||spec.key==="id-gjp06"&&!hero?[[rr,-h-.002],[r+.00035,-h+.017],[r+.00035,h-.017],[rr,h+.002]]:
    [[rr,-h-.003],[r-.029,-h-.003],[r-.0035,-h+.016],[r+.00035,h-.027],[r-.0085,h-.008],[r-.0315,h+.0045],[rr+.005,h+.002]];
    g.lathe([x,r,z],p,{segs:N,c:lin(tire),m:gloss,e});
   }
   if(rim){
    const color=lin(rim),isBlack=rim==='#151b22',mat=isBlack?satin:CHROME,ids=range(N,t=>{const u=2*Math.PI*t;return [rr-(isBlack?.030:.017),rr+(isBlack?.006:.002)].map(rad=>g.add([x+sign*(h+.007),r+rad*Math.cos(u),z+rad*Math.sin(u)],[sign,0,0],color,mat,es));});
    for(let j=0;j<N;j++)g.quad(ids[j][0],ids[j][1],ids[j+1][1],ids[j+1][0]);
   }
  }
 };
 return {
 'id-gjp00'(ctx){
  const {g,G,dz,hi,hero,twin,side,blob}=ctx,{rod,box}=shop(ctx);
  const fin=rows=>g.loft(rows.map(([d,w,bot,top,x=0])=>({z:dz(d),x,w,bot,top,e:2.4})),{seg:hero?16:hi?10:6,sub:1,c:blue,m:gloss});
  // Exact 2020 SKU side photo: six thick staggered stegosaur plates,
  // long pentagonal rather than eight narrow triangular sail spikes.
  fin([[.42,.12,.39,.56],[.84,.18,.59,.89],[1.28,.20,.79,1.09],[1.82,.23,.94,1.31],[2.32,.24,.96,1.33],[2.81,.20,.82,1.19],[3.38,.16,.61,.95],[3.82,.09,.47,.72]]);
  for(const [d,w,b,t] of [[.94,.26,.67,1.15],[1.42,.42,.89,1.63],[2.00,.54,1.12,1.98],[2.68,.50,1.12,1.88],[3.23,.36,.88,1.54],[3.73,.22,.67,1.10]]){
   fin([[d-w*.48,.022,b,b+.08],[d-w*.31,.070,b,t-.22],[d-w*.14,.088,b-.07,t-.044],[d-w*.04,.096,b-.09,t],[d+w*.065,.097,b-.09,t-.004],[d+w*.19,.079,b-.06,t-.079],[d+w*.42,.052,b,t-.25],[d+w*.52,.015,b,b+.10]]);
  }
  // Blue molded pointed head above the nose, amber clear base below,
  // distinct blue foot pocket molded into each side.
  fin([[.012,.265,.25,.40],[.16,.38,.25,.49],[.39,.42,.26,.52],[.66,.31,.22,.41]]);
  g.loft([[.06,.27,.12,.28],[.32,.48,.12,.33],[.66,.43,.12,.28],[1.06,.35,.12,.22],[2.95,.45,.12,.25],[3.61,.44,.12,.31],[4.16,.33,.13,.34],[4.29,.25,.14,.30]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3})),{seg:hi?12:8,sub:1,c:yellow,m:gloss});
  twin(()=>{
   blob(side,[[1.72,.30,.52],[1.89,.30,.56],[2.43,.30,.58],[2.52,.33,.54]],blue,gloss,.018,{r0:.013,r1:.013});
   for(const [d,x,y] of [[.58,.62,.39],[1.21,.81,.46],[1.65,.86,.47],[2.45,.90,.47],[3.12,.84,.38]])rod([[x*.86,y,d-.11],[x,y-.015,d],[x*1.07,y+.035,d+.17]],.062,blue,gloss,hi?10:5);
   blob(side,[[.115,.302,.355],[.243,.319,.453],[.39,.404,.462]],blue,gloss,.017,{n:9,across:3,r0:.01,r1:.012});
   blob(side,[[.153,.338,.354],[.24,.355,.422],[.33,.409,.427]],gold,LIGHT,.026,{n:7,across:3,r0:.008,r1:.009});
   ctx.line(side,[[.24,.357],[.255,.412]],.014,blk,satin,.032);
   ctx.line(side,[[1.66,.336],[1.83,.29],[2.36,.297],[2.53,.349]],.023,gold,gloss,.023);
   if(hi)for(let j=0;j<3;j++)ctx.line(side,[[1.88+j*.16,.357],[1.949+j*.16,.494]],.023,lin('#397dc2'),gloss,.026);
   blob(ctx.stern,[[.025,.225,.328],[.244,.204,.345],[.428,.239,.316]],yellow,gloss,.014,{n:8,across:3,r0:.009,r1:.013});
  });newWheels(ctx,{tire:'#235bb2',rim:'#d2b32b'});
 },
 'id-gjp01'(ctx){same(ctx,1,a,'id-fxb07');
  const {g,dz,twin,hi,bonnet,side,line,blob,paint,PAINT}=ctx,{rod}=shop(ctx);
  twin(()=>{
   rod([[.745,.773,1.82],[.844,.872,1.877],[.953,.916,1.913]],.019,blk,gloss,hi?8:5);
   g.loft([[1.827,.028,.911,.942],[1.873,.099,.89,.985],[1.954,.116,.902,.98],[1.99,.088,.915,.969]].map(([d,w,bot,top])=>({x:.95,z:dz(d),w,bot,top,e:2.6})),{seg:hi?12:6,c:paint,m:PAINT});
   if(hi){
    rod([[.87,.937,1.987],[.953,.942,1.998],[1.024,.946,1.987]],.018,silver,METAL,6);
    for(let i=0;i<3;i++)line(bonnet,[[.921+i*.093,.374],[.963+i*.093,.464],[1.02+i*.093,.519]],.016,blk,satin,.012);
    line(side,[[1.425,.443],[1.502,.564],[1.734,.69]],.012,steel,METAL,.026);
   }
   line(side,[[1.397,.201],[1.702,.169],[2.53,.17],[3.057,.24]],.028,blk,gloss,.012);
  });
  if(ctx.hi||ctx.far)newWheels(ctx,{rim:'#d9dcdf'});},
 'id-gjp02'(ctx){const start=same(ctx,2,d,'id-fxb30'),g=ctx.g,cyan=lin('#27a5b6');
  for(let k=start*STRIDE;k<g.v.length;k+=STRIDE)if(match(g,k,cyan)||(g.v[k+9]===4 && g.v[k+1]<.50))rgb(g,k,yellow);
  const {twin,dz,line,side,blob,prow,stern,hi}=ctx,{rod}=shop(ctx);
  twin(()=>{
   blob(prow,[[0,.421,.645],[.474,.432,.65],[.693,.465,.626]],blk,grille,.032,{n:12,across:3,r0:0,r1:.015});
   for(let i=0;i<4;i++)line(prow,[[0,.452+i*.053],[.46,.459+i*.051],[.648,.481+i*.044]],.012,gold,METAL,.046);
   line(prow,[[.697,.521],[.776,.525]],.031,lin('#f88318'),LENS,.03);
   line(stern,[[0,.51],[.338,.51],[.411,.56],[.411,.839]],.008,blk,satin,.014);
   rod([[.814,.938,1.51],[.889,1.008,1.588],[.913,1.011,1.636]],.021,blk,satin,hi?8:5);
   g.loft([[1.561,.035,.996,1.035],[1.591,.092,.974,1.083],[1.675,.094,.975,1.084],[1.695,.078,.986,1.07]].map(([d,w,bot,top])=>({z:dz(d),x:.912,w:w*.84,bot,top,e:3})),{seg:hi?10:6,c:yellow,m:gloss});
   if(hi)line(side,[[1.26,.31],[1.49,.278],[2.93,.28],[3.16,.323]],.022,blk,satin,.02);
  });
  glass(ctx,lin('#9f9358'));newWheels(ctx,{rim:'#d4bf53'});
 },
 'id-gjp03'(ctx){const start=same(ctx,3,c,'id-fxb25'),g=ctx.g;glass(ctx,lin('#a7b4bd'));newWheels(ctx,{rim:'#d9dce1'});
  const {rod}=shop(ctx);
  ctx.twin(()=>{
   for(const [z,x,w,h] of [[2.33,.39,.29,1.38],[3.18,.38,.28,1.34]]){
    rod([[x+w,.896,z-.48],[x+w,.896,z+.48]],.012,steel,METAL,5);
    if(ctx.close)rod(range(13,t=>{const q=(t-.5)*Math.PI;return [x+w*Math.sin(q),.89+(h-.89)*Math.cos(q),z];}),.009,steel,CHROME,5);
   }
   ctx.line(ctx.side,[[1.51,.36],[1.84,.319],[3.41,.319],[3.86,.387]],.021,steel,METAL,.016);
   ctx.line(ctx.front,[[.125,.298],[.54,.249],[.819,.326]],.015,red,gloss,.022);
  });
  // Actual red interior, not duplicated or fictitious rear seats.
  for(let k=start*STRIDE;k<g.v.length;k+=STRIDE){const d=g.v[k+2]-ctx.G.z0;if(g.v[k+9]===7&&g.v[k+10]>.65&&d>2.61&&d<2.95&&g.v[k+1]>.86&&Math.abs(g.v[k])<.61)rgb(g,k,red);}
 },
 'id-gjp04'(ctx){const start=same(ctx,4,d,'id-fxb34'),g=ctx.g;
  for(let k=start*STRIDE;k<g.v.length;k+=STRIDE){const z=g.v[k+2]-ctx.G.z0,y=g.v[k+1];if(g.v[k+9]===4&&y>.70&&((z>.42&&z<1.5)||(z>3.29&&z<4.03)))rgb(g,k,gold);}
  const {box,rod}=shop(ctx);
  ctx.twin(()=>{
   g.loft([[3.991,.688,.049,.791,.903],[4.185,.726,.061,.855,.952],[4.419,.779,.038,.944,1.016],[4.608,.813,.028,.991,1.065]].map(([z,x,w,bot,top])=>({z:ctx.dz(z),x,w,bot,top,e:3.3})),{seg:ctx.hi?10:6,c:ctx.paint,m:ctx.PAINT});
   for(const [z,y,w,l] of [[.92,.91,.75,.86],[3.62,.92,.59,.68]]){
    rod([[w*.32,y+.085,z-l*.426],[w*.32,y+.129,z-l*.37],[w*.32,y+.129,z+l*.367],[w*.32,y+.088,z+l*.426]],.011,steel,CHROME,6);
    if(ctx.close)for(let i=0;i<4;i++)box(w*.345,y+.133,z+(i-1.5)*l*.18,w*.203,.007,.018,blk,satin);
   }
   ctx.line(ctx.side,[[1.46,.243],[1.91,.213],[2.865,.213],[3.14,.26]],.013,gold,METAL,.021);
  });
  glass(ctx,lin('#60829c'));newWheels(ctx,{rim:'#cfaa45'});
 },
 'id-gjp05'(ctx){same(ctx,5,e,'id-fxb41');
  const {rod,box}=shop(ctx);
  ctx.twin(()=>{
   rod([[.098,.341,.017],[.302,.35,.029],[.411,.365,.058]],.014,steel,CHROME,6);
   for(const x of [.11,.316])box(x,.362,.036,.039,.072,.034,blk,satin);
   ctx.line(ctx.side,[[1.048,.718],[1.29,.732],[1.49,.743]],.009,steel,METAL,.014);
   ctx.line(ctx.stern,[[0,.492],[.358,.494],[.51,.524]],.013,steel,CHROME,.014);
   if(ctx.hi){
    ctx.line(ctx.bonnet,[[.284,.462],[.34,.466]],.027,steel,CHROME,.018);
    rod([[.21,.85,1.241],[.339,.859,1.197],[.505,.863,1.182]],.009,blk,satin,5);
   }
  });
  newWheels(ctx,{rim:'#e2e4e3'});},
 'id-gjp06'(ctx){same(ctx,6,f,'id-fxb50');
  const {rod}=shop(ctx);
  if(ctx.close)ctx.twin(()=>{
   rod([[.586,1.064,2.766],[.59,1.092,2.87],[.59,1.098,3.76],[.574,1.059,3.932]],.015,steel,CHROME,6);
   ctx.line(ctx.side,[[1.68,.348],[1.91,.31],[2.57,.31],[2.79,.355]],.018,blk,METAL,.016);
  });
  newWheels(ctx,{tire:'#409de7',rim:'#151b22'});},
 'id-gjp07'(ctx){same(ctx,7,a,'id-fxb03');
  const {g,twin,dz,hi,line,bonnet,side,paint,PAINT}=ctx,{rod}=shop(ctx);
  twin(()=>{
   rod([[.823,.879,1.96],[.901,.947,2.012],[.964,.966,2.056]],.018,steel,CHROME,6);
   g.loft([[1.977,.023,.947,.98],[2.024,.074,.917,1.034],[2.078,.092,.92,1.043],[2.104,.074,.934,1.026]].map(([d,w,bot,top])=>({z:dz(d),x:.965,w,bot,top,e:3})),{seg:hi?10:6,c:paint,m:PAINT});
   if(hi){
    rod([[.9,.977,2.106],[1.026,.98,2.106]],.029,silver,METAL,8);
    line(bonnet,[[.36,.425],[.65,.442],[1.082,.469],[1.564,.466]],.009,blk,satin,.011);
    for(const d of [3.19,3.32])line(side,[[d,.458],[d+.06,.695]],.011,blk,satin,.017);
   }
  });
  newWheels(ctx,{rim:'#c5a148'});},
 'id-gmk73'(ctx){
  const {g,G,dz,hi,close,twin,prow,stern,side,line,blob,paint,PAINT}=ctx,{box,rod,drum}=shop(ctx);
  // Chrome elliptical-section tank, rounded end caps and flat high access catwalk.
  const tank=[ [1.75,.79,1.15,2.10],[1.82,.95,1.02,2.23],[1.96,1.02,.99,2.325],[2.26,1.041,.99,2.33],[3.22,1.041,.99,2.33],[4.12,1.041,.99,2.33],[4.98,1.041,.99,2.33],[5.42,1.021,1.01,2.32],[5.64,.93,1.07,2.23],[5.69,.844,1.12,2.181],[5.72,.75,1.17,2.12],[5.748,.573,1.29,2.018],[5.764,.305,1.473,1.856],[5.769,.035,1.637,1.69] ];
  g.loft(tank.map(([z,w,b,t])=>({z:dz(z),w,bot:b,top:t,e:2.8})),{seg:close?40:hi?16:8,sub:1,c:silver,m:CHROME});
  box(0,2.33,3.74,.83,.045,3.29,silver,METAL);
  for(const z of [2.35,3.77,5.17])drum([0,2.35,z],'y',[[.15,-.033],[.15,.012],[.12,.026],[.0001,.026]],silver,CHROME,hi?16:8);
  twin(()=>{
   box(.98,1.07,3.74,.10,.16,3.71,silver,CHROME);
   box(1.075,.75,3.43,.032,.30,2.68,silver,METAL);
   for(const z of [2.49,3.23,3.95]){box(1.095,.78,z,.020,.21,.66,silver,CHROME);box(1.108,.80,z,.01,.028,.10,blk,satin);}
   rod([[.69,.99,1.71],[.92,1.32,1.78],[.99,2.19,1.79]],.041,silver,CHROME,hi?10:6);
   // Red cab livery is separate from tanker silver.
   blob(prow,[[.015,.48,.89],[.66,.47,.90],[.89,.49,.86]],blk,grille,.021,{n:14,across:4,r0:0,r1:.018});
   for(let i=0;i<(hi?5:2);i++)line(prow,[[.018,.51+i*.064],[.79,.52+i*.063]],.014,silver,METAL,.025);
   line(prow,[[.73,.97],[.95,.98]],.030,ivory,LENS,.023);
   line(side,[[.21,1.10],[.24,.57],[1.37,.57],[1.39,1.10]],.010,blk,satin,.016);
   rod([[.86,1.73,.43],[1.08,1.77,.48]],.025,blk,satin);box(1.06,1.78,.47,.12,.22,.20,blk,satin);
   box(.82,.56,5.772,.299,.162,.042,blk,satin);
   box(.778,.56,5.79,.157,.105,.026,red,LIGHT);
   box(.907,.56,5.79,.069,.104,.026,lin('#ee9221'),LENS);
   if(close){
    for(const z of [2.205,5.221])rod(range(24,t=>{const q=Math.PI*t-Math.PI/2;return [1.057*Math.pow(Math.max(0,Math.cos(q)),2/2.8),1.66+.676*Math.sign(q)*Math.pow(Math.abs(Math.sin(q)),2/2.8),z];}),.022,steel,METAL,6);
    for(const y of [1.25,1.89])rod([[.49,y,5.597],[.62,y,5.751],[.70,y,5.785]],.023,steel,METAL,6);
    box(.903,1.199,.646,.054,.046,.171,steel,CHROME);
   }
   for(const y of [1.07,1.46,1.90])rod([[.70,y,5.72],[.70,y,5.79]],.025,silver,METAL);
   rod([[.57,1.12,5.79],[.57,2.23,5.77]],.025,silver,CHROME);rod([[.83,1.12,5.79],[.83,2.23,5.75]],.025,silver,CHROME);
   for(let j=0;j<5;j++)rod([[.57,1.18+j*.20,5.78],[.83,1.18+j*.20,5.78]],.021,silver,METAL);
  });
  for(const sign of [-1,1]){
   // The tank graphics follow the actual curved metal; no flat rectangular billboard.
   const xAt=y=>1.041*Math.pow(Math.max(0,1-Math.pow(Math.abs(y-1.66)/.67,2.8)),1/2.8);
   const at=(x,y,l)=>[sign*(xAt(y)+.011+l),y,dz(3.74-sign*x)];
   grid(g,[[at(-1.43,1.50,0),at(1.43,1.50,0)],[at(-1.43,1.66,0),at(1.43,1.66,0)]],red,gloss,true);
   grid(g,[[at(-1.43,1.68,0),at(1.43,1.68,0)],[at(-1.43,1.73,0),at(1.43,1.73,0)]],ivory,gloss,true);
   if(hi)letters(g,at,'METRO FUEL',0,1.873,1.90,.206,red,gloss,{pen:.17,lift:.008});
   for(let i=0;i<10;i++){let z=2.11+i*.31;box(sign*1.008,1.013,z,.032,.045,.13,i%2?ivory:red,gloss);}
  }
  HW.wheelFaces(ctx,{face:'#17191c',rimColor:'#dadee0',band:'#c2262a',bandSegments:10,series:'SPEED RIGS'});
 },
 'id-gmk78'(ctx){
  n['nft-hnv34'](cloneCtx(ctx,'nft-hnv34'));
  const {g,twin,dz,close,hi,side,line,paint,PAINT}=ctx,{rod}=shop(ctx);
  twin(()=>{
   rod([[.765,.769,1.592],[.878,.852,1.686],[.96,.89,1.739]],.017,blk,gloss,close?8:4);
   g.loft([[1.659,.027,.887,.916],[1.712,.095,.868,.958],[1.781,.105,.874,.95],[1.809,.078,.89,.935]].map(([d,w,bot,top])=>({x:.96,z:dz(d),w,bot,top,e:2.7})),{seg:close?12:5,c:paint,m:PAINT});
   if(close){
    rod([[.889,.907,1.808],[.957,.917,1.818],[1.03,.919,1.807]],.019,steel,METAL,6);
    line(side,[[2.625,.461],[2.779,.663],[3.065,.775]],.011,blk,gloss,.018);
    line(side,[[1.447,.198],[1.819,.164],[2.573,.165],[3.086,.211]],.024,blk,satin,.012);
   }
  });
  // The detailed NSX casting donor now uses more body triangles. Keep the
  // full actual studio wheel faces; only the middle race LOD uses the
  // ordinary 20-segment ID5 rim overlay instead of the 30-segment version.
  const wheelCtx=ctx.hi&&!ctx.close?{...ctx,hi:false}:ctx;
  HW.wheelFaces(wheelCtx,{face:'#17191c',rimColor:'#d4d8d9',band:'#c62b2b',series:'HW TURBO'});
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
