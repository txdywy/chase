import {pack as MB} from './road100-mid-b.js?v=1';
import {pack as ED} from './road100-early-d.js?v=1';
import {clubTools} from './roadclub.js?v=5';
const keys=['100-20977-eldorado','100-20977-woodie','100-20977-hearse','100-26792-black','100-26792-green'];
const e='hundred-54518',w='100-24560',mix=(a,b,t)=>a+(b-a)*t;
const hearse={front:1.02,length:6.15,eye:.18,sill:.16,clearance:.028,fairing:.050,crisp:.010,ownDoors:true,fan:28,columns:15,shoulder:[.075,.060],well:.56,flare:[0,.52,.65],cuts:[[0,.035,.075,.14,.23,.32,.42,.52,.63,.74,.85,.94,1],[0,.10,.22,.38,.54,.70,.84,.94,1]],
 body:[[0,.66,.73,.81],[.08,.76,.83,.93],[.32,.84,.94,.98],[.70,.91,.96,1.00],[1.02,.93,.98,1.00],[1.48,.94,.98,.993],[1.85,.94,.96,.984],[2.26,.94,.97,.984],[2.73,.95,.98,.985],[3.20,.95,.98,.984],[3.64,.95,.99,.987],[4.10,.94,.99,.99],[4.63,.94,1.01,1.00],[5.10,.93,1.02,.991],[5.60,.89,.99,.95],[5.95,.79,.90,.88],[6.15,.74,.84,.82]],
 nose:[[.20,.10],[.32,.034],[.55,0],[.76,.025]],tail:[[.19,.08],[.29,.03],[.53,0],[.73,.03]],sweep:[.11,.10],arches:[[.355,.010,0,1],[.34,-.13,0,1]],roof:[[1.80,.97],[1.99,1.23],[2.24,1.55],[2.48,1.66],[2.72,1.73],[3.30,1.77],[3.92,1.77],[4.50,1.76],[5.08,1.73],[5.44,1.66],[5.62,1.43],[5.79,1.01]],cabin:{a:1.80,b:2.48,c:5.47,d:5.81,base:.79,roof:.72,door:3.26,quarter:3.98,crown:.027,round:.027,trim:.016,margin:[.91,.81],blend:.17,chrome:true,flat:true,pillarless:false,header:.088,drop:.12,paint:'#202124',cap:'#202124'},seat:2.81,trimming:['#b3a595','#958778',true],sideWidth(d,y,{w,t}){return w-.026*t*t;},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f);}};
export const shapes=Object.fromEntries(keys.map((k,i)=>{if(i===2)return[k,hearse];if(i===1)return[k,{...ED.shapes[w],trimming:['#e5e6d7','#4a806b',true]}];const base=MB.shapes[e],roof=i===4?'#222327':'#eae8dd';return[k,{...base,roof:base.roof.map(([d,y])=>[d,.97+(y-.97)*.72]),cabin:{...base.cabin,paint:roof,cap:roof,matt:true,low:.20,header:.12},trimming:i===0?['#eee9df','#9f323e',true]:i===3?['#651f2b','#b43c43',true]:['#ecede2','#86abb2',true]}];}));
export const wheels=Object.fromEntries(keys.map((k,i)=>[k,{...(i===1?ED.wheels[w]:MB.wheels[e]),tone:'#dadbd5',cap:'#d4d5d0',bright:true,polished:true}]));
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a);}finally{c.key=old;}};
export function features(kit,{physicalHearse=null,physicalNoBoards=false}={}){const a=MB.features(kit,{eldoradoRoof:'#eae8dd',eldoradoRefined:true}),aDark=MB.features(kit,{eldoradoRoof:'#222327',eldoradoRefined:true}),b=ED.features(kit,{woodieSurfboard:'#2a63b7',woodiePlate:'',woodieNoBoards:physicalNoBoards}),{C,CHROME,METAL,GLASS,LENS,LIGHT,lin,grid,range,grille,seal}=kit,{shop}=clubTools(kit),chrome=lin('#d9d9d4'),black=lin('#1a1c1e'),red=lin('#c6252a'),white=lin('#eceae6'),m=C(.56,.03,.30);
 const face=(c,f,x0,x1,y0,y1,col,mat,l=.018,rev=true)=>grid(c.g,range(c.hi?18:7,t=>[f(mix(x0,x1,t),y0,l),f(mix(x0,x1,t),y1,l)]),col,mat,rev);
 const line=(c,f,xy,r=.012,col=chrome,mat=CHROME,l=.020)=>c.g.tube(xy.map(([x,y])=>f(x,y,l)),r,r,{sides:c.hi?8:4,c:col,m:mat,up:[0,1,0]});
 const hearseF=c=>{const{g,hi,twin,prow,stern,side,screen,dz,G}=c;
  face(c,prow,-.83,.83,.43,.70,chrome,CHROME,.019);face(c,prow,-.75,.75,.46,.65,black,grille,.028);
  for(let j=0;j<(hi?20:8);j++){const x=-.72+j*1.44/(hi?19:7);line(c,prow,[[x,.46],[x,.65]],.008,chrome,CHROME,.031);}
  twin(()=>{for(const x of [.63,.78]){const p=prow(x,.72,.026);shop(c).lamp([p[0],p[1],p[2]-G.z0],[0,0,-1],.075,{ring:chrome,c:physicalHearse?lin('#d2ca60'):white,m:LENS,out:.008,bucket:.014});}
   face(c,stern,.74,.84,.56,.82,red,LIGHT,.025,false);line(c,stern,[[.73,.55],[.73,.83],[.86,.83],[.86,.55],[.73,.55]],.009);
   line(c,side,[[.50,.84],[1.58,.86],[3.54,.87],[5.60,.83]],.010);
   line(c,side,[[1.85,.94],[1.86,.35],[3.30,.35],[3.30,.94]],.005,black,seal,.008);line(c,side,[[3.12,.84],[3.29,.84]],.010);
   line(c,side,[[3.38,.94],[3.38,.35],[4.02,.35],[4.02,.94]],.005,black,seal,.008);
   if(c.pane&&c.rail){const panel=(d,y)=>{const p=c.pane(d,y);p[0]+=.010;return p;};grid(g,range(c.close?16:7,t=>{const d=mix(4.10,5.49,t),b=c.bonnet(d,c.S.cabin.base)[1]+.014,h=c.rail(d)[1]-.038;return [panel(d,b),panel(d,h)];}),physicalHearse?lin(physicalHearse):black,m,true);
    g.tube((physicalHearse?[[4.21,1.46],[4.55,1.43],[5.12,1.27],[5.42,1.25]]:[[4.23,1.36],[4.59,1.25],[5.19,1.46],[5.41,1.43]]).map(([d,y])=>panel(d,y)),.020,.020,{sides:hi?8:5,c:chrome,m:CHROME,up:[0,1,0]});
   }
  });
  line(c,prow,[[-.85,.32],[0,.30],[.85,.32]],.028,chrome,CHROME,.009);line(c,stern,[[-.86,.32],[0,.30],[.86,.32]],.028,chrome,CHROME,.009);
  face(c,stern,-.14,.14,.44,.56,black,m,.017,false);
 };
 return Object.fromEntries(keys.map((k,i)=>[k,i===2?hearseF:i===1?alias(b[w],w):alias((i===4?aDark:a)[e],e)]));
}
export function openers(kit,more){const a=MB.openers(kit,more),b=ED.openers(kit,more);return Object.fromEntries(keys.flatMap((k,i)=>i===2?[]:[[k,i===1?alias(b[w],w):alias(a[e],e)]]));}
export const pack={shapes,wheels,features,openers};
