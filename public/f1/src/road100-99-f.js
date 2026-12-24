// Exact 2000 physical editions, based on the verified cast tooling where applicable.
import {clubTools} from './roadclub.js?v=5';
import {shapes as n,wheels as nw,features as nf,openers as no} from './road100-late-e.js?v=1';
import {shapes as w,wheels as ww,features as wf,openers as wo} from './road100-99-c.js?v=1';
import {shapes as b,wheels as bw,features as bf,openers as bo} from './road100-99-b.js?v=1';
import {shapes as e,wheels as ew,features as ef,openers as eo} from './road100-early-e.js?v=1';
const nomad=n['100-m3696-nomad'],c1=e['100-19028-c53'],olds=b['100-20795-442'];
const mix=(a,b,t)=>a+(b-a)*t,B=(x,r)=>Math.exp(-((x/r)**2));
// The distinct custom casting is chopped and lowered, not a repaint of the stock wagon.
const custom={...nomad,sill:.13,body:nomad.body.map(([d,y,h,x])=>[d,y-.044,h-.050,x+.012*B(d-3.95,.61)]),clearance:.020,roof:[[1.62,.90],[1.83,1.055],[2.06,1.277],[2.29,1.39],[2.62,1.40],[2.99,1.395],[3.40,1.383],[3.82,1.36],[4.16,1.325],[4.36,1.19],[4.62,.95]],
 cabin:{...nomad.cabin,base:.779,roof:.637,cap:undefined,paint:undefined,own:true,header:.061,trim:.026,margin:[.90,.75],drop:.14,quarter:4.43},trimming:['#353536','#92918f',true],seat:2.43,
 sideWidth(d,y,{w,t}){return w-.036*t*t+.022*B(d-4.22,.65)*B(y-.69,.16);}};
const corvette=(seat,dash,deck)=>({...c1,trimming:[seat,dash,true],lid:{...c1.lid,c:deck}});
export const shapes={'100-24553-nomad':{...nomad,trimming:['#242426','#37393a',true]},'100-24553-custom':custom,'100-26266-wedge':{...w['100-26804'],trimming:['#d4bc9a','#80694d',true]},'100-26266-olds':{...olds,cabin:{...olds.cabin,own:true,cap:'#c3aa66'},trimming:['#242625','#535451',true]},'100-22053-blue':corvette('#3770a3','#81b7db','#29547f'),'100-22053-yellow':corvette('#202124','#ebeca3','#222426')};
const mag={count:5,width:.030,lip:.025,dish:.031,polished:true,bright:true,cap:'#e1dfd9',twist:0,taper:[1.28,.92,.90,1.12]};
export const wheels={'100-24553-nomad':{...nw['100-m3696-nomad']},'100-24553-custom':mag,'100-26266-wedge':{...ww['100-26804']},'100-26266-olds':{...bw['100-20795-442']},'100-22053-blue':{...ew['100-19028-c53']},'100-22053-yellow':{...ew['100-19028-c53']}};
export function features(kit){
 const {C,CHROME,METAL,LIGHT,LENS,lin,tint,grid,range,seal,grille}=kit,{shop}=clubTools(kit),steel=lin('#dad9d3'),dark=lin('#1a1b1e'),red=lin('#b82926'),mat=C(.45,.04,.39),violet=lin('#533a89');
 const N=nf(kit,{physicalNomad:true}),W=wf(kit),B=bf(kit),E1=ef(kit,{c1Palette:['#3770a3','#81b7db','#29547f']}),E2=ef(kit,{c1Palette:['#202124','#ebeca3','#222426']});
 const tube=(c,f,p,r=.013,col=steel,M=CHROME,l=.030)=>c.g.tube(p.map(([x,y])=>f(x,y,l)),r,r,{sides:c.close?9:c.hi?6:4,c:col,m:M,up:[0,1,0]});
 const bar=(c,f,w,y,r=.035)=>tube(c,f,range(c.close?24:c.hi?12:6,t=>{const x=mix(-w,w,t);return [x,y+.035*(x/w)**2];}),r);
 const plate=(c,f,a,b,y0,y1,col=dark,M=grille,l=.024)=>grid(c.g,range(c.close?18:c.hi?11:5,t=>{const x=mix(a,b,t);return [f(x,y0,l),f(x,y1,l)];}),col,M,true);
 const grate=(c,f,a,b,y0,y1,offset=0)=>{plate(c,f,a,b,y0,y1,steel,CHROME,.034+offset);plate(c,f,a+.015,b-.015,y0+.014,y1-.014,dark,grille,.039+offset);for(let j=1;j<(c.hi?7:4);j++){const y=mix(y0+.02,y1-.02,j/(c.hi?7:4));tube(c,f,[[a+.01,y],[b-.01,y]],.010,steel,CHROME,.052+offset);}for(let j=1;j<(c.close?16:8);j++){const x=mix(a+.02,b-.02,j/(c.close?16:8));tube(c,f,[[x,y0+.016],[x,y1-.016]],.003,steel,METAL,.049+offset);}};
 const lamp=(c,x,y,r)=>{const p=c.front(x,y,.021);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[.075,0,-1],r,{ring:steel,c:lin('#efede2'),out:.026,bucket:.018});};
 const sideTrim=(c,d0,d1,y)=>{if(!c.far)c.twin(()=>tube(c,c.side,[[d0,y],[d0+.26,y+.015],[d1-.25,y+.005],[d1,y]],.010,steel,CHROME,.017));};
 const customFeatures=c=>{
  const {g,dz,close,hi,far,bonnet,S,paint,PAINT}=c,{box,rod}=shop(c);
  grate(c,c.front,-.71,.71,.40,.63);bar(c,c.front,.89,.27,.047);bar(c,c.front,.84,.38,.030);bar(c,c.rear,.88,.29,.048);
  c.twin(()=>{lamp(c,.754,.685,.107);c.blob(c.stern,[[.752,.52,.71],[.815,.54,.73]],steel,CHROME,.029,{n:hi?12:5,across:3,r0:.008,r1:.008});
   for(const y of [.565,.655]){const p=c.stern(.785,y,.047);g.lathe(p,[[.038,0],[.037,.011],[.021,.019],[.001,.022]],{axis:'z',segs:hi?16:8,c:red,m:LIGHT});}
   if(!far){tube(c,c.side,[[1.56,.86],[1.56,.28],[2.83,.28],[2.83,.87]],.005,tint(paint,.35),seal,.009);tube(c,c.side,[[2.55,.78],[2.68,.78]],.010,steel,CHROME,.020);for(const d of [2.88,3.84]){const low=bonnet(d,S.cabin.base)[1]-.013,top=c.rail(d)[1]-.03;grid(g,range(hi?9:4,t=>[low,top].map(y=>{const p=c.pane(d-.018+.036*t,y);p[0]+=.008;return p;})),steel,METAL,true);}}
  });
  // Smooth red rear gate with a cast bright perimeter (no stock Nomad ribs).
  tube(c,c.stern,[[-.68,.53],[-.70,.88],[.70,.88],[.68,.53],[-.68,.53]],.020,steel,CHROME,.028);
  if(!far)c.twin(()=>tube(c,c.side,[[.25,.79],[1.44,.805],[2.81,.81],[3.18,.83],[4.32,.905],[4.68,.94]],.010,steel,CHROME,.017));
  if(hi){box(0,.53,3.80,1.19,.063,.90,dark,mat);const p=c.screen(2,.61,0),y=p[1]+.007,d=p[2]-c.G.z0-.105;box(0,y,d-.075,.98,.23,.13,dark,mat);for(const x of [-.27,0,.27])g.lathe([x,y,dz(d)],[[.100,0],[.095,.016],[.073,.023],[.065,.014],[.001,.009]],{axis:'z',segs:close?24:12,c:steel,m:CHROME});
   // True thick bright trim around both glass panels, fitted to the shell.
   for(const k of [0,2]){const m=S.cabin.margin[k===0?0:1],push=k===0?-.010:.010,f=(t,u)=>{const p=c.screen(k,t,Math.abs(u));p[0]*=u<0?-1:1;p[1]+=.006;p[2]+=push;return p;};for(const t of [.038,.962])g.tube(range(close?28:16,s=>f(t,mix(-m,m,s))),.021,.021,{sides:hi?8:5,c:steel,m:CHROME,up:[0,1,0]});c.twin(()=>g.tube(range(close?24:12,t=>f(mix(.04,.96,t),m)),.021,.021,{sides:hi?8:5,c:steel,m:CHROME,up:[0,1,0]}));}

   // Small cast crest on the red roof, conformal to actual roof surface.
   const roofY=1.397;g.loft([{z:dz(3.17),w:.10,bot:roofY-.04,top:roofY-.03},{z:dz(3.38),w:.13,bot:roofY-.045,top:roofY+.01},{z:dz(3.56),w:.04,bot:roofY-.05,top:roofY-.04}],{seg:hi?10:5,sub:1,c:paint,m:PAINT});}
 };
 const wedgeFeatures=c=>{W['100-26804'](c);plate(c,c.front,-.81,.81,.46,.76,steel,CHROME,.023);grate(c,c.front,-.55,.55,.58,.76,-.025);sideTrim(c,.30,4.79,.81);
  const {g,dz,bonnet,paint,PAINT}=c;c.twin(()=>{const x=.25,d=1.04,y=bonnet(d,x)[1];g.loft([[-.38,.10,.01],[-.27,.18,.105],[.25,.20,.083],[.43,.13,.012]].map(([q,width,h])=>({x,z:dz(d+q),w:width,bot:bonnet(d+q,x)[1]-.008,top:Math.max(bonnet(d+q,x)[1]+.007,y+h),e:3.5})),{seg:c.close?16:8,sub:1,c:paint,m:PAINT});if(c.hi)tube(c,c.bonnet,[[d-.27,x-.08],[d-.27,x+.08]],.008,dark,mat,.10);});};
 const oldsFeatures=c=>{B['100-20795-442'](c);c.twin(()=>{plate(c,c.front,.09,.83,.50,.78,steel,CHROME,.017);grate(c,c.front,.10,.55,.54,.72,-.025);});tube(c,c.front,[[0,.41],[0,.74]],.017,steel,CHROME,.04);for(const f of [c.front,c.stern])tube(c,f,range(c.close?24:c.hi?12:7,t=>{const x=mix(-.83,.83,t);return [x,.31+.024*(x/.83)**2];}),.022,steel,CHROME,.012);};
 const c1Features=(F,c)=>{F['100-19028-c53'](c);if(!c.far)c.twin(()=>tube(c,c.side,[[1.50,.68],[1.74,.70],[2.44,.69],[2.69,.71]],.008,steel,CHROME,.018));};
 return {'100-24553-nomad':N['100-m3696-nomad'],'100-24553-custom':customFeatures,'100-26266-wedge':wedgeFeatures,'100-26266-olds':oldsFeatures,'100-22053-blue':c=>c1Features(E1,c),'100-22053-yellow':c=>c1Features(E2,c)};
}
export function openers(kit,more){const N=no(kit,more),W=wo(kit,more),B=bo(kit,more),E=eo(kit,more);return {'100-24553-nomad':N['100-m3696-nomad'],'100-26266-wedge':W['100-26804'],'100-26266-olds':B['100-20795-442'],'100-22053-blue':E['100-19028-c53'],'100-22053-yellow':E['100-19028-c53']};}
export const pack={shapes,wheels,features,openers};
