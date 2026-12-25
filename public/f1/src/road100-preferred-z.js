// Distinct road-racing Camaro, no pro-street engine protrusion or rear slicks.
// The other five are exact known reused collector tools, with edition-only materials.
import {clubTools} from './roadclub.js?v=5';
import {pack as D} from './road100-early-d.js?v=1';
import {pack as N} from './road100-preferred-n.js?v=1';
import {pack as NB} from './road100-99-b.js?v=1';
import {pack as NC} from './road100-99-c.js?v=1';
import {pack as X} from './road100-preferred-x.js?v=1';
import {pack as ME} from './road100-mid-e.js?v=1';
const mix=(a,b,t)=>a+(b-a)*t,B=(x,w)=>Math.exp(-((x/w)**2)),s=t=>Math.max(0,Math.min(1,t));
const cam={...D.shapes['100-24060'],front:.91,length:4.60,sill:.14,eye:.17,shoulder:[.099,.078],arches:[[.36,.003,0,1],[.36,.003,0,1]],
body:[[0,.59,.68,.70],[.09,.68,.77,.84],[.30,.76,.85,.89],[.63,.80,.91,.93],[.91,.83,.94,.941],[1.20,.84,.93,.925],[1.55,.84,.91,.902],[1.85,.84,.90,.883],[2.18,.84,.89,.887],[2.50,.84,.91,.91],[2.87,.84,.94,.93],[3.22,.83,.96,.941],[3.65,.82,.97,.943],[3.98,.79,.94,.924],[4.30,.74,.90,.884],[4.60,.67,.80,.81]],
roof:[[1.65,.90],[1.82,1.07],[1.98,1.25],[2.15,1.34],[2.38,1.35],[2.64,1.348],[2.84,1.33],[3.10,1.26],[3.34,1.12],[3.54,.96]],
cabin:{...D.shapes['100-24060'].cabin,a:1.65,b:2.15,c:2.88,d:3.55,base:.67,roof:.54,door:2.78,quarter:3.14,margin:[.88,.74],cap:'#222427',paint:'#222427',own:true},trimming:['#212326','#25262a',true],seat:2.40,sideWidth(d,y,{w,t}){return w-.029*t*t-.019*B(d-2.26,.55)*B(y-.48,.18);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.038*B(x,.27)*s((d-.18)/.3)*s((1.55-d)/.31);}};
const boss={...D.shapes['100-24887'],trimming:['#222326','#292a2a',true]};
const d59=NB.shapes['100-21694-el59'],ap=NC.shapes['100-26790'];
const el={...d59,cabin:{...d59.cabin,cap:'#202123',paint:'#202123',own:true},lid:{...d59.lid,c:'#202123'},trimming:['#242527','#292a2b',true]};
const apache={...ap,cabin:{...ap.cabin},lid:{...ap.lid,c:'#292a29'},trimming:['#222325','#303130',true]};
const keys=['100-53800-camaro','100-53800-mustang','100-53805-el-camino','100-53805-apache','100-53810-series1','100-53810-cobra'];
export const shapes=Object.fromEntries(keys.map((k,i)=>[k,[cam,boss,el,apache,X.shapes['100-57348'],ME.shapes['100-54538']][i]]));
const rr={count:5,width:.030,lip:.022,twist:0,dish:.025,polished:true,bright:true,cap:'#d5d5d0',tone:'#cdceca',hub:true};
export const wheels=Object.fromEntries(keys.map((k,i)=>[k,[{...rr,count:8,width:.020,dish:.030,cap:'#e4b825',tone:'#f0c52c',bright:false,polished:false,matt:true},{...rr,cap:'#f4f1e8',tone:'#f4f1e8',bright:false,polished:false},N.wheels['100-56595-blue'],N.wheels['100-56597-orange'],X.wheels['100-57348'],ME.wheels['100-54538']][i]]));
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a);}finally{c.key=old;}};
export function features(kit){const{C,CHROME,METAL,LENS,LIGHT,lin,grid,range,grille,seal}=kit,{shop,letters}=clubTools(kit),chrome=lin('#d7d8d2'),black=lin('#191a1b'),white=lin('#eeeae1'),red=lin('#bd2328'),mat=C(.42,.025,.45);
 const face=(c,f,a,b,y0,y1,col,M,l=.026,rev=true)=>grid(c.g,range(c.hi?16:7,t=>[f(mix(a,b,t),y0,l),f(mix(a,b,t),y1,l)]),col,M,rev);
 const line=(c,f,xy,r=.011,col=chrome,M=CHROME,l=.026)=>c.g.tube(xy.map(([x,y])=>f(x,y,l)),r,r,{sides:c.hi?8:4,c:col,m:M,up:[0,1,0]});
 const lamp=(c,f,x,y,r,col=white,M=LENS)=>{const p=f(x,y,.028);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[0,0,f===c.prow?-1:1],r,{c:col,m:M,ring:chrome,out:.010,bucket:.018});};
 const camF=c=>{const{g,hi,twin,prow,stern,side,bonnet,dz,paint,PAINT}=c,{rod,box}=shop(c);face(c,prow,-.79,.79,.39,.67,chrome,CHROME);face(c,prow,-.68,.68,.43,.64,black,grille,.035);
 for(let j=0;j<(hi?13:6);j++)line(c,prow,[[mix(-.50,.50,j/(hi?12:5)),.44],[mix(-.50,.50,j/(hi?12:5)),.62]],.006,chrome,CHROME,.037);
 line(c,prow,[[-.81,.29],[0,.28],[.81,.29]],.020,chrome,CHROME,.014);line(c,stern,[[-.79,.30],[0,.29],[.79,.30]],.021,chrome,CHROME,.014);
 twin(()=>{lamp(c,prow,.60,.55,.097);for(let j=0;j<2;j++)face(c,stern,.45+j*.17,.59+j*.17,.49,.57,red,LIGHT,.025,false);line(c,side,[[1.64,.83],[1.72,.34],[2.79,.35],[2.86,.83]],.006,black,seal,.011);line(c,side,[[2.57,.74],[2.74,.74]],.009);rod([[.74,.23,2.38],[.80,.19,2.65],[.81,.20,2.75]],.023,chrome,CHROME,hi?8:4);});
 if(hi){letters(g,(x,y,l=0)=>prow(-x,y,l+.04),'Z/28',0,.54,.14,.064,white,mat,{flip:true});g.tube(range(18,t=>[.54*Math.cos(t*Math.PI),.78+.39*Math.sin(t*Math.PI),dz(2.98)]),.023,.023,{sides:6,c:black,m:mat});}
 // Small body-coloured Trans-Am deck extension, not a raised drag wing.
 grid(g,range(hi?18:8,t=>{let x=mix(-.74,.74,t);return [[x,.88,dz(4.29)],[x,.94,dz(4.50)]];}),paint,PAINT,false);
 };
 const f=[camF,D.features(kit,{physicalBossFace:true,physicalBossFlatHood:true})['100-24887'],NB.features(kit)['100-21694-el59'],NC.features(kit)['100-26790'],X.features(kit)['100-57348'],ME.features(kit)['100-54538']];
 const dk=[null,'100-24887','100-21694-el59','100-26790','100-57348','100-54538'];return Object.fromEntries(keys.map((k,i)=>[k,dk[i]?alias(f[i],dk[i]):f[i]]));
}
export function openers(kit,more){const d=D.openers(kit,more),nb=NB.openers(kit,more),nc=NC.openers(kit,more),x=X.openers(kit,more),me=ME.openers(kit,more),{lid,tools}=more,{C,CHROME,METAL,lin,pair}=kit,steel=lin('#c9c9c4'),black=lin('#232426');
 const camOpen=(c,parts)=>{lid(c,parts,{outline:[[0,.13],[.42,.14],[.62,.31],[.68,.72],[.65,1.46],[.48,1.62],[0,1.63]],hinge:[7,0,.86,1.62],floor:.34,narrow:.56,depth:.045});const{box,rod}=tools(c);box(0,.51,.95,.46,.25,.65,black,METAL);pair(c.g,()=>{box(.23,.64,.95,.22,.14,.57,steel,CHROME);for(let j=0;j<4;j++)rod([[.25,.60,.68+j*.15],[.43,.44,.74+j*.15]],.021,steel,CHROME,10);});box(0,.75,.95,.34,.07,.35,steel,CHROME);};
 return Object.fromEntries(keys.map((k,i)=>[k,[camOpen,alias(d['100-24887'],'100-24887'),alias(nb['100-21694-el59'],'100-21694-el59'),alias(nc['100-26790'],'100-26790'),alias(x['100-57348'],'100-57348'),alias(me['100-54538'],'100-54538')][i]]));
}
export const pack={shapes,wheels,features,openers};
