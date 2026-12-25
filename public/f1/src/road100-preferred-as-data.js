// Three Hot Wheels 100% open hot-rod/molded coupe original releases.
import {CARS as L} from './road100-late-d-data.js?v=1';import {CARS as EA} from './road100-early-a-data.js?v=1';import {idCoat} from './roadid-tools.js?v=1';
const H='https://hwcollectorsnews.com/',G='https://www.hwcgarage.com/en/vehicle/',S='https://southtexasdiecast.com/hwguide/',I=H+'wp-content/uploads/';
const hi=L.find(c=>c.id===2620),vl=EA.find(c=>c.id===2003);
const rows=[
[2476,'100-29783-hiboy','29783','1932 Ford Hi-Boy Roadster Clay Smith Cams','#a18e29','#1b1c1e',53,hi,'32-ford-roadster-2001-vert-29783','32-ford-hi-boy-roadster-53mm-1999/','2021/12/100-6.jpg','metalflake',.36],
[2484,'100-54652-vernluce','54652','1934 Ford Hi-Boy Vern Luce Purple Flames','#4d1876','#202123',60,vl,'34-ford-coupe-2001-violet-54652','vern-luce-coupe-60mm-1996/','2021/10/IMG_5109.jpg','metalflake',.36],
[2486,'100-54654-hiboy-black','54654','1932 Ford Hi-Boy Roadster Skull Flames','#1b1b1c','#eeeae5',53,hi,'32-ford-roadster-2001-noir-54654','32-ford-hi-boy-roadster-53mm-1999/','2021/11/1932-Ford-Hi-Boy-Roadster-14561-tmp2695.png','enamel',.36]];
export const CARS=rows.map(([id,key,sku,name,paint,trim,mm,d,page,hcn,photo],i)=>({...d,id,key,sku,physicalSku:sku,physicalEdition:'2001-'+key.slice(4),hundredReleaseYear:2001,series:'100% 限定',name:name+' · 100%',short:name,code:'AS'+(i+1),collection:'HOT WHEELS 100% / 2001 / '+sku,estimated:true,dims:i===1?d.dims:{...d.dims,height:1.37},paint,trim,wheel:'#dededb',castingLengthMm:mm,sources:[['实体照片',G+page],['实体工具与配色',H+hcn],['实体脱盒原照片',I+photo],['原盒款号',S+'images/hwbox/'+sku+'.jpg']]}));
export const PAINT=Object.fromEntries(rows.map((r,i)=>{const c=CARS[i];return[c.key,{id:c.id,number:'HW100-'+c.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:c.short+' · 实体原版',ink:c.paint,paint:c.paint,coat:idCoat(r[11]),art:1},{name:c.short+' · 原色净漆（模拟）',ink:c.paint,paint:c.paint,coat:idCoat('enamel')},{name:c.short+' · 石墨（模拟）',ink:'#292c32',paint:'#292c32',coat:idCoat('metalflake')}]}];}));
const Y='#ece331',O='#ed871d',R='#c83722',K='#242324',W='#f1e8bf';
function flame(a,z,d,e,y,h,phase,col){const hi=[],lo=[];for(let j=0;j<=30;j++){let t=j/30,x=d+(e-d)*t,cy=y+.065*Math.sin(5*Math.PI*t+phase)*Math.sin(Math.PI*t),w=h*(1-t)*(.60+.40*Math.sin(3*Math.PI*t+phase)**2);hi.push([z(x),cy+w]);lo.unshift([z(x),cy-w]);}a.fill(col,...hi,...lo);}
function smoothPoly(points){const out=[],n=points.length;for(let i=0;i<n;i++){const a=points[(i+n-1)%n],b=points[i],c=points[(i+1)%n],d=points[(i+2)%n];for(let j=0;j<5;j++){const t=j/5,t2=t*t,t3=t2*t;out.push([0,1].map(k=>.5*((2*b[k])+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(-a[k]+3*b[k]-3*c[k]+d[k])*t3)));}}return out;}
// Long, separate, tapered flame tongues rather than intersecting ribbons.
function tongue(a,z,d,e,y,h,bend,col){const hi=[],lo=[];for(let j=0;j<=36;j++){const t=j/36,dx=d+(e-d)*t,cy=y+bend*Math.sin(Math.PI*1.65*t)*Math.sin(Math.PI*t),w=h*Math.pow(1-t,.85)*(.84+.16*Math.cos(3*Math.PI*t));hi.push([z(dx),cy+w]);lo.unshift([z(dx),cy-w]);}a.fill(col,...hi,...lo);}
export const ART=Object.fromEntries(CARS.map((c,i)=>[c.key,[a=>{const z=d=>d-rows[i][12]-c.dims.wheelbase/2;
 if(i===0){
  a.both(()=>{const cx=z(2.16),cy=.73;
   // Face toward the front of the physical casting, with swept crest, curved cheek and beak.
   const q=(u,v)=>[cx-u,cy+v],poly=(col,pts)=>a.fill(col,...pts.map(([u,v])=>q(u,v)));
   poly(K,[[-.34,-.20],[-.39,.03],[-.25,.10],[-.35,.19],[-.22,.25],[-.33,.34],[-.02,.27],[.12,.19],[.20,.10],[.21,.01],[.39,-.12],[.22,-.19],[.05,-.18],[-.04,-.25],[-.19,-.25]]);
   poly(R,[[-.30,-.168],[-.34,.01],[-.19,.09],[-.29,.18],[-.16,.22],[-.27,.29],[-.015,.23],[.095,.16],[.16,.08],[.16,-.02],[.07,-.10],[-.09,-.18],[-.22,-.19]]);
   poly(Y,[[.018,-.035],[.17,.016],[.34,-.115],[.18,-.145],[.07,-.115],[-.03,-.17],[-.11,-.12]]);
   a.disc(W,cx-.035,cy+.083,.051);a.disc(K,cx-.050,cy+.079,.022);a.line(K,.011,q(.005,-.059),q(.16,-.095),q(.31,-.116));
   a.line(K,.014,q(-.17,.116),q(-.06,.16),q(.06,.13));poly(W,[[-.17,-.06],[-.07,-.07],[.01,-.13],[-.055,-.19],[-.14,-.14]]);a.line(K,.011,q(-.15,-.08),q(-.07,-.15),q(-.045,-.18));
   a.word('Clay Smith Cams',z(2.94),.93,.075,K,{slant:1,squash:.84});a.word('Clay Smith Cams',z(2.94),.934,.062,R,{slant:1,squash:.84});
  });a.top(()=>{for(let j=0;j<5;j++)flame(a,z,3.19,2.68,-.36+j*.17,.075,j,R);});}
 if(i===1){
   a.both(()=>{a.fill(Y,[z(0),.37],[z(0),1.04],[z(.76),1.04],[z(1.0),.83],[z(.68),.62],[z(.68),.37]);
    const grad=a.c.createLinearGradient(a.X(z(.35)),0,a.X(z(3.4)),0);grad.addColorStop(0,Y);grad.addColorStop(.4,Y);grad.addColorStop(.74,O);grad.addColorStop(1,R);
    const flow=(pts)=>a.fill(grad,...smoothPoly(pts).map(([d,y])=>[z(d),y]));
     flow([[.70,.98],[1.18,.98],[1.49,.95],[1.83,.87],[2.11,.87],[2.40,.95],[2.69,.93],[2.95,.84],[3.45,.79],[3.66,.79],[3.21,.87],[2.98,.96],[2.69,1.00],[2.45,.98],[2.14,.91],[1.89,.94],[1.55,1.05],[.70,1.08]]);
     flow([[.70,.65],[1.12,.65],[1.55,.77],[1.85,.72],[2.10,.64],[2.42,.68],[2.66,.79],[2.93,.75],[3.21,.67],[3.58,.68],[3.26,.71],[2.99,.81],[2.66,.86],[2.39,.75],[2.12,.70],[1.85,.78],[1.54,.84],[1.11,.75],[.70,.75]]);
     flow([[.72,.42],[1.11,.42],[1.48,.46],[1.76,.54],[2.02,.51],[2.32,.42],[2.67,.49],[2.89,.57],[3.28,.52],[3.54,.56],[3.21,.58],[2.92,.63],[2.66,.56],[2.32,.48],[2.01,.58],[1.77,.61],[1.47,.55],[1.11,.52],[.72,.52]]);

   });a.top(()=>{a.fill(Y,[z(0),-.40],[z(.82),-.40],[z(.82),.40],[z(0),.40]);for(let j=0;j<4;j++)flame(a,z,.27,1.45,-.27+j*.18,.09,j,Y);});}
 if(i===2){
  a.both(()=>{const grad=a.c.createLinearGradient(a.X(z(1.61)),0,a.X(z(3.5)),0);grad.addColorStop(0,Y);grad.addColorStop(.37,Y);grad.addColorStop(.70,O);grad.addColorStop(1,R);const flow=(pts)=>a.fill(grad,...smoothPoly(pts).map(([d,y])=>[z(d),y]));
   flow([[1.6,.90],[1.91,.96],[2.20,.98],[2.45,.94],[2.67,.89],[2.91,.96],[3.16,.97],[3.42,.89],[3.66,.85],[3.36,.94],[3.15,1.02],[2.90,1.00],[2.67,.95],[2.41,1.00],[2.15,1.04],[1.65,1.02]]);
   flow([[1.63,.66],[2.00,.69],[2.19,.73],[2.37,.65],[2.65,.73],[2.90,.81],[3.05,.78],[3.28,.86],[3.60,.80],[3.30,.91],[3.02,.85],[2.88,.87],[2.62,.79],[2.38,.72],[2.18,.81],[1.84,.77],[1.63,.78]]);
   flow([[1.64,.48],[1.92,.49],[2.10,.55],[2.37,.48],[2.56,.53],[2.80,.61],[3.08,.57],[3.35,.64],[3.59,.62],[3.29,.69],[3.08,.64],[2.79,.68],[2.56,.60],[2.35,.54],[2.10,.62],[1.89,.56],[1.64,.56]]);

   const x=z(1.99),y=.81;
   a.disc(Y,x,y,.223);a.disc(K,x,y,.181);a.fill(W,[x-.13,y+.13],[x-.04,y+.19],[x+.08,y+.18],[x+.14,y+.095],[x+.125,y-.03],[x+.09,y-.07],[x+.07,y-.14],[x-.038,y-.16],[x-.05,y-.06],[x-.13,y-.015]);
   a.fill(K,[x-.11,y+.035],[x-.035,y+.072],[x-.022,y-.01],[x-.075,y-.037]);a.fill(K,[x+.025,y+.06],[x+.11,y+.052],[x+.07,y-.035],[x+.020,y-.024]);a.fill(K,[x-.015,y-.03],[x+.026,y-.03],[x+.007,y-.078]);
   a.line(K,.016,[x-.058,y-.09],[x+.076,y-.09]);for(let j=0;j<5;j++)a.line(K,.008,[x-.049+j*.029,y-.09],[x-.049+j*.029,y-.13]);
  });a.tail(()=>a.word('HOP UP',-.28,.51,.052,'#e83c31'));}
 }]]));
