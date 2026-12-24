// Nine exact 2003 Preferred Ford releases. Four castings, distinct paint and glazing.
import {clubTools} from './roadclub.js?v=5';
import {pack as F} from './road100-late-f.js?v=1';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t,B=(x,r)=>Math.exp(-((x/r)**2));
const P=o=>({fairing:.057,crisp:.009,clearance:.023,ownDoors:true,fan:27,columns:15,shoulder:[.090,.066],sill:.15,well:.54,flare:[0,.54,.66],cuts:[[0,.034,.075,.14,.23,.32,.42,.52,.63,.74,.85,.94,1],[0,.10,.22,.38,.54,.70,.84,.94,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,more={})=>({a,b,c,d,base,roof,door,quarter,crown:.027,round:.035,trim:.015,margin:[.90,.78],blend:.20,pull:[.11,.035,-.035,-.05],chrome:true,...more});
const focus={...F.shapes['100-54549'],cabin:{...F.shapes['100-54549'].cabin,low:.33,chrome:false},trimming:['#eeeae0','#d7d5cd',true]};
const cougar=P({front:.87,length:4.70,eye:.17,sill:.15,shoulder:[.115,.085],body:[
 [0,.48,.52,.80],[.09,.53,.61,.87],[.27,.61,.69,.94],[.57,.66,.75,.971],[.87,.70,.795,.979],[1.15,.74,.80,.948],[1.43,.79,.81,.913],[1.75,.83,.83,.888],[2.09,.84,.84,.88],[2.45,.84,.85,.891],[2.80,.83,.87,.931],[3.14,.83,.89,.962],[3.57,.82,.91,.981],[3.90,.79,.88,.97],[4.21,.74,.83,.938],[4.48,.70,.77,.895],[4.70,.66,.72,.852]],
 nose:[[.14,.11],[.24,.03],[.40,0],[.56,.04]],tail:[[.14,.08],[.30,.02],[.48,0],[.66,.028]],sweep:[.19,.12],
 roof:[[1.53,.84],[1.73,1.01],[1.91,1.18],[2.14,1.33],[2.38,1.43],[2.64,1.43],[2.90,1.39],[3.13,1.31],[3.37,1.20],[3.61,1.07],[3.91,.90]],
 cabin:cab(1.51,2.17,2.88,3.93,.704,.52,2.88,3.44,{chrome:false,pillarless:true,round:.075,slant:true,taper:.55,margin:[.92,.80],header:.08}),seat:2.39,trimming:['#d9c49b','#bda683',true],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.023*B(x,.35)*B(d-.75,.50);},sideWidth(d,y,{w,t}){return w-.035*t*t-.060*B(d-2.23,.83)*B(y-.41,.22);}});
const conv=P({front:.91,length:4.62,eye:.18,sill:.18,shoulder:[.078,.061],body:[
 [0,.61,.71,.76],[.08,.73,.84,.85],[.30,.86,.92,.944],[.61,.91,.96,.958],[.91,.93,.97,.962],[1.21,.94,.968,.95],[1.58,.943,.957,.933],[1.82,.944,.94,.921],[2.17,.95,.946,.922],[2.50,.95,.954,.927],[2.85,.95,.96,.94],[3.18,.95,.97,.953],[3.65,.937,.991,.966],[4.0,.92,.975,.955],[4.31,.88,.93,.923],[4.62,.82,.89,.855]],
 nose:[[.18,.085],[.28,.03],[.43,0],[.63,.021],[.77,.04]],tail:[[.19,.07],[.30,.02],[.48,0],[.78,.029]],sweep:[.09,.075],
 cabin:{...cab(1.70,2.10,3.27,3.27,.69,.63,2.76,3.27),open:{foot:[1.70,.69],top:[2.10,.63,1.34],bow:.052,plain:true,bare:true}},seat:2.38,trimming:['#1b1b1e','#e5e2d9',true],
 lid:{start:1.85,end:3.23,half:d=>.655*Math.sqrt(Math.max(.08,1-(Math.max(0,d-3.04)/.19)**2)),open:.36,c:'#1b1b1e',m:[.38,.04,.35]},
 sideWidth(d,y,{w,t}){return w-.025*t*t-.018*B(d-2.15,.65)*B(y-.58,.17);}});
const fast=P({front:.94,length:4.76,eye:.18,sill:.16,shoulder:[.10,.073],body:[
 [0,.63,.73,.77],[.08,.72,.82,.86],[.31,.84,.92,.94],[.62,.90,.96,.966],[.94,.935,.98,.973],[1.25,.947,.974,.952],[1.55,.957,.969,.927],[1.83,.957,.96,.917],[2.15,.96,.967,.922],[2.47,.966,.977,.938],[2.81,.968,.991,.956],[3.14,.963,1.012,.968],[3.68,.95,1.026,.981],[4.05,.911,1.006,.965],[4.40,.865,.97,.927],[4.76,.81,.91,.87]],
 nose:[[.17,.10],[.28,.026],[.45,0],[.61,.015],[.75,.055]],tail:[[.18,.09],[.33,.025],[.51,0],[.78,.033]],sweep:[.105,.08],
 roof:[[1.72,.97],[1.90,1.10],[2.12,1.31],[2.29,1.39],[2.47,1.40],[2.72,1.40],[2.94,1.37],[3.18,1.30],[3.43,1.20],[3.71,1.10],[4.03,1.015]],
 cabin:cab(1.70,2.34,2.83,4.06,.70,.54,2.80,3.10,{flat:true,slant:true,taper:.25,header:.09,pillarless:true,round:.033,margin:[.91,.71]}),seat:2.43,trimming:['#202123','#28282a',true],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.025*B(x,.25)*B(d-.80,.58);},sideWidth(d,y,{w,t}){return w-.03*t*t-.034*B(d-2.46,.66)*B(y-.50,.19);}});
cougar.body=cougar.body.map(([d,y,h,w])=>[d,y,h,w*.925]);
conv.body=conv.body.map(([d,y,h,w])=>[d,y,h,w*.895]);
fast.body=fast.body.map(([d,y,h,w])=>[d,y,h,w*.92]);
const keys=[['100-56587-blue','100-56587-purple-tinted','100-56587-purple-clear'],['100-56588-orange','100-56588-white'],['100-56589-black','100-56589-silver'],['100-56590-red','100-56590-silver']];
export const shapes=Object.fromEntries(keys.flatMap((ks,i)=>ks.map(k=>[k,[focus,cougar,conv,fast][i]])));
const rr={count:5,width:.035,lip:.023,twist:0,dish:.022,polished:true,bright:true,cap:'#d9d9d4',tone:'#c3c6c6'};
export const wheels=Object.fromEntries(keys.flatMap((ks,i)=>ks.map(k=>[k,[{...rr,count:6,width:.026,taper:[1,.8,.9,1.15]},{...rr,taper:[1,.8,.84,1.2]},{...rr,taper:[1,.84,.88,1.17]},{...rr,holes:[.092,.022,1],hub:true}][i]])));
export function features(kit){
 const {C,CHROME,METAL,LENS,LIGHT,GLASS,lin,grid,range,grille,seal}=kit,{shop,letters}=clubTools(kit),chrome=lin('#ddd9d1'),black=lin('#121517'),white=lin('#f1eee8'),red=lin('#bf2426'),amber=lin('#dfa12a'),mat=C(.46,.04,.35);
 const face=(c,f,x0,x1,y0,y1,col,m,l=.020,rev=true)=>grid(c.g,range(c.hi?14:6,t=>[f(mix(x0,x1,t),y0,l),f(mix(x0,x1,t),y1,l)]),col,m,rev);
 const pipe=(c,f,p,r=.011,col=chrome,m=CHROME,l=.024)=>c.g.tube(p.map(([x,y])=>f(x,y,l)),r,r,{sides:c.hi?7:4,c:col,m,up:[0,1,0]});
 const lamp=(c,f,x,y,r,col=white,m=LENS)=>{const p=f(x,y,.024);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[0,0,f===c.prow?-1:1],r,{c:col,m,ring:chrome,out:.012,bucket:.018});};
 const doors=(c,a,b,y)=>c.twin(()=>{pipe(c,c.side,[[a,y],[a,.33],[b,.33],[b,y]],.005,black,seal,.008);pipe(c,c.side,[[b-.25,y-.075],[b-.10,y-.075]],.010);});
 const focusArt=c=>{const {g,hi,twin,bonnet,prow,stern,side,dz,paint,PAINT}=c,{rod,box}=shop(c);
  // Tinted and clear variants must stay distinct in the actual mesh.
  if(!c.key.endsWith('clear'))for(let k=0;k<g.v.length;k+=17)if(g.v[k+9]===GLASS[0]){const a=lin('#53473b');g.v[k+6]=a[0];g.v[k+7]=a[1];g.v[k+8]=a[2];g.v[k+11]=.84;}
  face(c,prow,-.52,.52,.23,.40,black,grille);twin(()=>{c.blob(prow,[[.43,.48,.55],[.55,.47,.61],[.69,.50,.675],[.77,.56,.68]],white,LENS,.023,{n:hi?20:8,across:4,r0:.008,r1:.012,rim:[.008,chrome,CHROME,.005]});face(c,prow,.69,.78,.29,.37,amber,LENS,.018);
  if(c.screen)grid(g,range(hi?16:8,t=>[.82,.985].map(x=>{let p=c.screen(2,mix(.10,.90,t),x);p[2]+=.009;p[0]+=.006;return p;})),red,LIGHT,true);
  // Tall supports run from lower rear hatch up beyond the roof; two side-shaped fins.
  const rows=range(hi?14:5,t=>{const d=mix(3.75,4.14,t),y=mix(.70,1.69,t),x=.32+.03*t,w=.050-.008*t;return [[x-w,y,dz(d)],[x+w,y,dz(d)],[x+w,y,dz(d-.12)],[x-w,y,dz(d-.12)]];});
  for(let i=0;i<4;i++)grid(g,rows.map(r=>[r[i],r[(i+1)%4]]),paint,PAINT,true);
  const poly=[[4.00,1.65],[4.01,1.73],[4.04,1.755],[4.23,1.755],[4.26,1.73],[4.26,1.60],[4.24,1.58],[4.07,1.59]];
  grid(g,poly.concat([poly[0]]).map(([d,y])=>[[.86,1.675,dz(4.12)],[.86,y,dz(d)]]),paint,PAINT,true);
  });g.wing({x0:-.86,x1:.86,z:dz(4.11),y:1.705,chord:.24,aoa:.04,th:.06,camber:.012,te:.018,steps:hi?6:2,c:paint,m:PAINT});
  // Molded horizontal web connects the uprights on the physical hatch, between the stripes.
  box(0,1.10,3.87,.64,.18,.115,paint,PAINT);box(0,.78,3.76,.61,.11,.115,paint,PAINT);
  box(0,.27,4.13,1.08,.16,.12,black,mat);doors(c,1.39,2.75,.79);
 };
 const cougarArt=c=>{const {g,hi,twin,bonnet,prow,stern,dz,paint,PAINT}=c,{rod,box}=shop(c);
  c.blob(prow,[[-.75,.18,.47],[-.53,.18,.50],[0,.18,.51],[.53,.18,.50],[.75,.18,.47]],lin('#e7df24'),C(.29,.02,.75),.010,{n:hi?20:8,across:4,r0:.02,r1:.02});face(c,prow,-.54,.54,.21,.37,black,grille,.029);
  twin(()=>{c.blob(bonnet,[[.10,.43,.62],[.25,.49,.74],[.43,.60,.79]],white,LENS,.008,{n:hi?16:7,across:4,r0:.006,r1:.009});
   face(c,prow,.70,.81,.28,.36,amber,LENS);c.blob(stern,[[.46,.48,.63],[.64,.49,.66],[.78,.53,.61]],red,LIGHT,.022,{n:hi?14:6,across:3,r0:.007,r1:.007});
   // Stock casting white-painted pedestal wing, not the previous 1968 Cougar.
   const rows=range(hi?10:4,t=>{let d=mix(4.22,4.39,t),y=mix(.79,1.20,t),w=.046;return[[.56-w,y,dz(d-.06)],[.56+w,y,dz(d-.06)],[.56+w,y,dz(d+.07)],[.56-w,y,dz(d+.07)]];});for(let j=0;j<4;j++)grid(g,rows.map(r=>[r[j],r[(j+1)%4]]),white,C(.37,.04,.37),true);});
  g.wing({x0:-.77,x1:.77,z:dz(4.39),y:1.20,chord:.24,aoa:.08,th:.052,camber:.006,te:.017,steps:hi?6:2,c:white,m:C(.37,.04,.37)});
  // Exact Cougar has a smoked hood window showing metallic motor detail. The thin fitted
  // 3D insert and engraved engine detail remain on the fixed hood; no false opening added.
  const hood=(d,x,l)=>bonnet(d,x,l);grid(g,range(hi?14:6,t=>{let d=mix(.52,1.25,t);return range(hi?9:4,q=>hood(d,mix(-.26,.26,q),.011));}),lin('#33373a'),GLASS,false);
  if(hi){for(const x of [-.15,.15])for(let j=0;j<5;j++)pipe(c,hood,[[.64+j*.095,x-.045],[.64+j*.095,x+.045]],.007,chrome,METAL,.020);}
  doors(c,1.57,2.91,.83);for(const x of [-.27,.27])g.lathe([x,.18,dz(4.64)],[[.042,-.04],[.042,.017],[.027,.017],[.027,-.01]],{axis:'z',segs:hi?12:6,c:chrome,m:CHROME});
 };
 const mustang=(c,fast)=>{const {g,hi,twin,bonnet,prow,stern,front,side,dz}=c,{rod,box}=shop(c),q=fast?1:0;
  face(c,prow,-.69,.69,.41,.66,black,grille,.024);
  for(let j=0;j<3;j++)pipe(c,prow,[[-.55,.46+j*.067],[.55,.46+j*.067]],.007,chrome,CHROME,.031);
  if(fast)pipe(c,prow,[[0,.43],[0,.65]],.012,chrome,CHROME,.034);
  twin(()=>{lamp(c,prow,.65,.61,.095);face(c,prow,.57,.71,.32,.38,amber,LENS);
   for(let j=0;j<3;j++){face(c,stern,.458+j*.09,.548+j*.09,.508,.712,chrome,CHROME,.017,false);face(c,stern,.47+j*.09,.536+j*.09,.52,.70,red,LIGHT,.021,false);}
   pipe(c,side,[[1.53,.33],[3.48,.33]],.013,chrome,CHROME,.023);
   if(fast)for(let j=0;j<4;j++)pipe(c,side,[[3.05+j*.042,.53],[3.05+j*.042,.78]],.009,chrome,METAL,.016);
  });
  pipe(c,prow,[[-.77,.28],[0,.265],[.77,.28]],.031,chrome,CHROME,.020);pipe(c,stern,[[-.77,.29],[0,.28],[.77,.29]],.031,chrome,CHROME,.020);
  doors(c,1.72,3.03,.92);
  if(!fast){ // white-striped black seats behind the actual open windshield.
   const {rod}=shop(c),cloth=C(.67,.03,.25);
   // Real open cabin: two bucket seats, a small rear bench and a steering wheel
   // separate from the moving hood, framed windshield rather than floating glass.
   twin(()=>{box(.33,.63,2.29,.43,.17,.43,black,cloth);box(.33,.91,2.52,.38,.49,.12,black,cloth);box(.33,.94,2.45,.20,.39,.045,white,cloth);box(.33,.73,2.28,.19,.065,.37,white,cloth);});
   box(0,.66,2.99,1.16,.16,.37,black,cloth);box(0,.84,3.13,1.15,.38,.13,black,cloth);
   for(const x of [-.32,.32])box(x,.92,3.05,.22,.24,.03,white,cloth);
   box(0,.875,1.91,1.23,.15,.19,black,mat);
   const from=g.n,x=-.31,y=.99,d=2.06;
   const rim=(a,r)=>[x+r*Math.cos(a),y+r*Math.sin(a),d-.10*r*Math.sin(a)];
   rod(range(hi?30:16,t=>rim(t*Math.PI*2,.13)),.014,black,mat,hi?8:5);
   for(const i of [0,Math.PI,Math.PI*1.5])rod([rim(i,.012),rim(i,.124)],.010,chrome,CHROME,hi?8:4);
   for(let i=from;i<g.n;i++){let k=i*17;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}
   if(c.screen){for(const z of [-1,1])g.tube(range(hi?16:6,t=>c.screen(0,t,z)),.013,.013,{sides:hi?8:4,c:chrome,m:CHROME});g.tube(range(hi?18:8,t=>c.screen(0,1,mix(-1,1,t))),.013,.013,{sides:hi?8:4,c:chrome,m:CHROME});}

  }else if(hi&&c.pane){twin(()=>{const f=(d,y,l)=>{let p=c.pane(d,y);p[0]+=.012+l;return p;};for(let j=0;j<5;j++)pipe(c,f,[[3.01+j*.05,1.06],[3.03+j*.05,1.24]],.008,black,mat,.006);});}
 };
 return Object.fromEntries(keys.flatMap((ks,i)=>ks.map(k=>[k,[focusArt,cougarArt,c=>mustang(c,false),c=>mustang(c,true)][i]])));
}
export function openers(kit,more){const {C,CHROME,METAL,lin,pair}=kit,{shop}=clubTools(kit);
 const engine=(c,p)=>{const {g,bonnet}=c,{box,rod,drum}=shop(c),h=bonnet(1.65,0)[1],top=Math.min(...[.45,.72,1.03,1.28].flatMap(d=>[0,.24,.34].map(x=>bonnet(d,x)[1])))-.06,chrome=lin('#d7d6d4'),iron=lin('#3f4346'),blue=lin('#213b90');
 more.lid(c,p,{outline:[[0,.10],[.48,.10],[.64,.22],[.71,.50],[.69,1.53],[.61,1.65],[0,1.65]],hinge:[7,0,h,1.65],floor:.32,narrow:.62,depth:.044});
 box(0,top-.23,.96,.48,.23,.72,blue,METAL);pair(g,()=>{box(.25,top-.12,.96,.23,.14,.62,chrome,CHROME);for(let j=0;j<5;j++)rod([[.18+j*.026,top-.044,.68],[.18+j*.026,top-.044,1.25]],.005,iron,METAL,5);});drum([0,top-.055,.98],'y',[[.16,-.02],[.16,0],[.145,.027],[.001,.027]],chrome,CHROME,18);
 const front=Math.min(...[.25,.32,.38].flatMap(d=>[0,.24].map(x=>bonnet(d,x)[1])))-.05;box(0,front-.11,.31,.67,.20,.07,iron,C(.6));
 };return Object.fromEntries([...keys[2],...keys[3]].map(k=>[k,engine]));}
export const pack={shapes,wheels,features,openers};
