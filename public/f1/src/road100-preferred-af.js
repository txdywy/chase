import {pack as L} from './road100-late-d.js?v=1';
import {pack as C} from './road100-99-c.js?v=1';
import {pack as N} from './road100-preferred-n.js?v=1';
const k=['100-22856-amx','100-22856-gtx','100-24791-el-blue','100-24791-el-gold','100-26798-gtx-black','100-26798-gtx-green','100-26798-gtx-orange'];
const donor=['100-26789','100-m3686','100-56596-orange','100-56596-orange','100-m3686','100-m3686','100-m3686'],packs=[C,L,N,N,L,L,L],isGTX=i=>[1,4,5,6].includes(i);
export const shapes=Object.fromEntries(k.map((key,i)=>{const s=packs[i].shapes[donor[i]];return[key,{...s,trimming:i===4?['#ba2430','#8e1828',true]:['#232426','#26282b',true],...(isGTX(i)?{
 // The original 82 mm GTX has a planar broad roof, a sharper windshield header
 // and a square rear deck. Keep the donor wheelbase and hinge; shape only these editions.
 fairing:.035,crisp:.009,shoulder:[.073,.052],sweep:[.062,.050],pull:.12,
 body:s.body.map(([d,y,h,w])=>[d,y,h,(d<.11?w+.035:d>4.81?w+.031:w)]),
 roof:[[1.81,.96],[2.02,1.17],[2.29,1.42],[2.43,1.45],[2.83,1.46],[3.08,1.45],[3.23,1.43],[3.45,1.30],[3.70,1.16],[3.93,1.03],[4.06,.99]],
 cabin:{...s.cabin,b:2.43,c:3.22,d:4.12,paint:undefined,cap:undefined,own:false,chrome:true,round:.027,blend:.12,header:.062}
 }:{})}];}));
const wh={count:5,width:.029,lip:.022,twist:0,dish:.022,polished:true,bright:true,cap:'#d4d5d0',tone:'#cccac5',hub:true};
export const wheels=Object.fromEntries(k.map((key,i)=>[key,isGTX(i)||i===2||i===3?wh:{...packs[i].wheels[donor[i]],count:5,width:.028,bright:true,polished:true}]));
const wrap=(f,key)=>(c,p)=>{const old=c.key;c.key=key;try{return f(c,p)}finally{c.key=old;}};
export function features(kit){const {C:mat,CHROME,lin,range}=kit,black=lin('#202123'),chrome=lin('#d7d8d2'),darkM=mat(.62,.05,.30);
 const fL=L.features(kit,{collectorGTX:true,gtxDarkScoop:false})['100-m3686'],fC=C.features(kit,{physicalAmxFace:true}),fN=N.features(kit);
 const gtx=(c,i)=>{wrap(fL,'100-m3686')(c);const {g,hi,close,dz,bonnet,paint,PAINT,twin}=c,begin=g.i.length;
  if(i===6){const rows=[[.57,.34],[.60,.40],[1.14,.40],[1.20,.35]];g.loft(rows.map(([d,w])=>({z:dz(d),w,bot:bonnet(d,0)[1]+.003,top:bonnet(d,0)[1]+.035,e:6})),{seg:hi?12:6,sub:1,c:black,m:darkM});}
  else {twin(()=>{const x=.35;const rows=[[.73,.075,.006],[.79,.10,.037],[1.13,.10,.031],[1.20,.072,.009]];g.loft(rows.map(([d,w,h])=>({z:dz(d),x,w,bot:bonnet(d,x)[1]+.002,top:bonnet(d,x)[1]+h,e:4})),{seg:hi?12:6,sub:1,c:i===1?paint:black,m:i===1?PAINT:darkM});});}
  c.tail=[begin,g.i.length];
  // Continuous silver rocker/arch molding on the four real variants, with the
  // lower red tracer on the blue/black/dark green only. Build directly on the
  // shell's true wheel openings so the arch trim cannot be clipped by UV masks.
  const trimPath=(delta=0)=>{const P=[],base=.337-delta;
   P.push([.19,base]);
   for(const [a,r] of c.axles){const R=r+(c.S.clearance??.028)+.047-delta,cy=r;
    const y=Math.max(base,cy+.005),span=Math.sqrt(Math.max(.001,R*R-(y-cy)**2)),t=Math.asin((y-cy)/R),n=close?18:hi?10:6;
    P.push([a-span,base],[a-span,y]);
    for(let j=1;j<n;j++){const th=t+(Math.PI-2*t)*j/n;P.push([a-R*Math.cos(th),cy+R*Math.sin(th)]);}
    P.push([a+span,y],[a+span,base]);
   }
   P.push([c.G.L-.19,base]);return P;
  };
  twin(()=>{const tube=(points,width,col,m)=>{
   // A flush two-triangle ribbon per station instead of a round many-sided
   // tube: this is painted/foiled trim, not heavy projecting chrome.
   const seq=[points[0]];for(let j=1;j<points.length;j++){const a=points[j-1],b=points[j],steps=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/(close?.10:.25)));for(let k=1;k<=steps;k++)seq.push([a[0]+(b[0]-a[0])*k/steps,a[1]+(b[1]-a[1])*k/steps]);}
   const strip=seq.map(([d,y],j)=>{const a=seq[Math.max(0,j-1)],b=seq[Math.min(seq.length-1,j+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nd=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;
    return [-1,1].map(k=>{const z=d+k*nd*width,h=y+k*ny*width,p=c.side(z,h,.012);const dxdy=(c.side(z,h+.002)[0]-c.side(z,h-.002)[0])/.004,dxdz=(c.side(z+.002,h)[0]-c.side(z-.002,h)[0])/.004,nn=Math.hypot(1,dxdy,dxdz);return g.add(p,[1/nn,-dxdy/nn,-dxdz/nn],col,m);});});
   for(let j=1;j<strip.length;j++)g.quad(strip[j-1][0],strip[j-1][1],strip[j][1],strip[j][0]);
  };
   tube(trimPath(),.010,chrome,CHROME);
   if(i!==6){const y=.299,breaks=c.axles.map(([a,r])=>[a-r-.075,a+r+.075]),segments=[[.19,breaks[0][0]],[breaks[0][1],breaks[1][0]],[breaks[1][1],c.G.L-.19]];for(const [a,b] of segments)if(b>a)tube(range(hi?10:4,t=>[a+(b-a)*t,y]),.005,lin('#a73737'),darkM);}
   if(close){const marker=(d,col)=>{const xx=.075,yy=.478;g.tube([c.side(d-xx,yy,.016),c.side(d+xx,yy,.016)],.014,.014,{sides:6,c:chrome,m:CHROME,up:[0,1,0]});g.tube([c.side(d-xx+.014,yy,.025),c.side(d+xx-.014,yy,.025)],.009,.009,{sides:6,c:col,m:darkM,up:[0,1,0]});};
    marker(.25,lin('#bd8c39'));marker(c.G.L-.25,lin('#b83636'));
    // The donor already includes the cast door handle; do not duplicate it.
   }
  });
 };
 return Object.fromEntries(k.map((key,i)=>[key,isGTX(i)?c=>gtx(c,i):wrap(i===0?fC[donor[i]]:fN[donor[i]],donor[i])]));
}
export function openers(kit,more){const c=C.openers(kit,more),n=N.openers(kit,more),{C:mat,CHROME,METAL,lin,pair}=kit,{lid,tools}=more,steel=lin('#cdd0cf'),blk=lin('#232427');
 const gtx=(c,parts)=>{lid(c,parts,{outline:[[0,.10],[.50,.10],[.70,.28],[.77,.58],[.75,1.53],[.66,1.70],[0,1.72]],hinge:[7,0,.94,1.72],floor:.36,narrow:.61,depth:.044,carry:(_,t)=>t>=c.tail[0]&&t<c.tail[1]});const{box,rod}=tools(c);
 const h=Math.min(...[.45,.67,.95,1.17,1.40].flatMap(d=>[0,.18,.30].map(x=>c.bonnet(d,x)[1])))-.07;
 box(0,h-.24,.94,.48,.25,.65,blk,METAL);
 pair(c.g,()=>{box(.25,h-.13,.93,.20,.12,.55,steel,CHROME);
 for(let j=0;j<5;j++)rod([[.16+j*.025,h-.067,.68],[.16+j*.025,h-.067,1.17]],.006,steel,CHROME,7);});
 box(0,h-.065,.94,.32,.10,.34,steel,CHROME);
 };
 return Object.fromEntries(k.map((key,i)=>[key,isGTX(i)?gtx:wrap(i===0?c[donor[i]]:n[donor[i]],donor[i])]));
}
export const pack={shapes,wheels,features,openers};
