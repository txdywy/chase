// 2025 Elite64 HWG05 McLaren M6GT, orange physical blister issue. The reference
// rear shell actually lifts off the engine, retaining the rear wheels/chassis.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {fit} from './road100-sport.js?v=1';
const L=4.21,F=.865,WB=2.42,Z=F+WB,E=2.78,key='elite-hwg05';
const shape=fit({...shell,thin:false,front:F,length:L,fairing:.085,crisp:.010,clearance:.025,ownDoors:true,valley:true,eye:.27,shoulder:[.110,.096],sill:.178,flare:[0,.5,.6],arches:[[.344,.010,0,1],[.366,.012,0,1]],
 body:[[0,.250,.272,.680],[.045,.272,.308,.715],[.14,.301,.390,.766],[.28,.349,.492,.824],[.45,.411,.602,.870],[.66,.456,.702,.896],[.865,.501,.749,.915],[1.12,.535,.732,.911],[1.35,.610,.702,.884],[1.57,.710,.694,.843],[1.88,.732,.702,.834],[2.23,.745,.738,.836],[2.55,.742,.752,.851],[2.78,.752,.769,.875],[3.02,.750,.785,.909],[3.285,.752,.800,.925],[3.55,.753,.796,.916],[3.79,.735,.764,.900],[4.01,.702,.731,.885],[4.21,.655,.690,.854]],
 nose:[[.145,.077],[.195,.027],[.235,.013],[.275,.003],[.300,.006]],tail:[[.228,.05],[.31,.016],[.39,.004],[.49,.009],[.57,.017],[.655,.04],[.69,.092]],sweep:[.10,.072],
 roof:[[1.31,.738],[1.55,.841],[1.80,.982],[1.98,1.061],[2.13,1.071],[2.36,1.072],[2.51,1.068],[2.64,1.022],[2.75,.909],[2.84,.795]],
 cabin:{a:1.28,b:1.93,c:2.53,d:2.89,base:.642,roof:.48,door:2.49,quarter:2.65,taper:.18,crown:.029,round:.077,blend:.20,margin:[.925,.77],trim:.018,header:.042,frit:.91,closed:true},
 seat:2.05,trimming:['#17171a','#343437',true],columns:13,
 shoulderAt(d){return [mix(.065,.135,smooth(d/.64))*(1-.42*smooth((d-3.75)/.46)),mix(.047,.118,smooth(d/.64))*(1-.45*smooth((d-3.75)/.46))];},
 bonnet(d,x,{yc,yh,f}){const front=smooth((1.48-d)/.36),mid=smooth((d-1.40)/.18)*(1-smooth((d-2.80)/.24));return mix(yc,yh,smooth((x-.34)/.34))+.025*bump(x-.68,.15)*front-.03*mid*bump(x,.44);},
 sideWidth(d,y,{w,t,top,axles}){let s=lipOver(axles,d,y,top,.017);return w-.037*t*t+.019*bump(y-.52,.13)+s;},
 hem:(d,open)=>Math.max(open,.053*(1-smooth(d/.27)),.061*smooth((d-3.78)/.36)),floor:d=>mix(.158,.211,smooth((d-3.90)/.27))
},[.31425,.33625])(WB);
const wheel={...five,count:5,width:.035,tone:'#272a2d',cap:'#333537',lip:.023,dish:.031,polished:true,bright:false,taper:[1.17,.93,.89,1.22],caliper:'#505052',hub:true};
const base=tailor(key,{shape,wheel,parts:t=>{
 const {ctx,g,G,hero,close,hi,far,dz,paint,PAINT,bonnet,side,pane,rail,prow,stern,twin,grid,range,pick,line,blob,box,rod,drum,mirror,handle,shut,ink,satin,grille,seal,chrome,bright,GLASS,glass,LIGHT,LENS,ruby,C}=t;
 // A very low Can-Am-derived nose; three small separate cooling mouths,
 // not a generic overlarge grille.
 twin(()=>{
  blob(prow,[[.025,.169,.238],[.28,.169,.238],[.34,.182,.224]],ink,grille,.007,{n:hi?10:5,across:3,r0:0,r1:.012});
  blob(prow,[[.43,.181,.233],[.62,.180,.233],[.68,.191,.220]],ink,grille,.010,{n:hi?12:6,across:3,r0:.010,r1:.012});
  // Elongated headlamp coves, rounded into the front fender, with two
  // individual circular reflectors beneath each clear sloping enclosure.
  const P=(d,u,l)=>bonnet(d,.68+u,l),rows=[[.09,0],[.12,.068],[.22,.096],[.36,.105],[.52,.095],[.67,.065],[.73,0]];
  const off=hi?7:4;grid(g,rows.map(([d,w])=>range(off,u=>P(d,mix(-w,w,u),.003))),[.57,.57,.55],LENS,true);
  const {spin,turned}=t;for(const [d,r] of [[.25,.070],[.46,.075]]){const b=P(d,0,.006),p=turned(b,[.08,.66,-.78]);spin(g,p,[[r,-.008],[r,.003],[r*.83,.009],[.001,.014]],pick(26,17,10,6),[.78,.79,.80],LENS);}
  grid(g,rows.map(([d,w])=>range(off,u=>P(d,mix(-w,w,u),.010+.005*Math.sin(Math.PI*u)))),[.62,.69,.72],[5,.10,.20,.45]);
  // Separate fender-mounted mirror stalks in bright metal.
  if(hi){const d=.87,y=bonnet(d,.65)[1];rod([[.67,y,d],[.67,y+.09,d]],.009,...chrome,8);g.loft([{z:dz(d-.045),x:.68,w:.036,bot:y+.075,top:y+.106,e:2.2},{z:dz(d+.02),x:.68,w:.052,bot:y+.064,top:y+.120,e:2.6}],{seg:hi?14:6,sub:1,c:chrome[0],m:chrome[1]});}
  // Broad orange upright and small rear side window of the actual M6GT.
  if(hi){const glassP=(d,y,l=0)=>{const q=pane(d,Math.min(y,rail(d)[1]-.005));return [q[0]+l,q[1],q[2]];};
   const up=d=>rail(d)[1]-.012;grid(g,range(10,u=>{const d=mix(2.31,2.43,u);return range(5,z=>glassP(d,mix(.705,up(d),z),.009));}),paint,PAINT);
   for(const y of[.831,.889])line(glassP,[[2.47,y],[2.60,y-.016]],.010,ink,satin,.012);
   line(glassP,[[2.44,.727],[2.44,.944],[2.59,.976]],.006,ink,satin,.009);
  }
  // Front and rear mount lines, doors, and the deep vertical intake behind
  // the cabin. Silver rocker exhaust tube matches the HWG05 physical part.
  if(hi){line(side,[[1.38,.70],[1.38,.48],[1.44,.24],[2.49,.24],[2.59,.47],[2.62,.73]],.0055,shut,seal,.004);line(side,[[2.78,.75],[2.80,.50],[2.84,.29]],.0055,shut,seal,.005);}
  blob(side,[[2.48,.216,.304],[2.60,.216,.403],[2.70,.225,.401],[2.74,.239,.307]],ink,grille,.007,{n:hi?14:6,across:3,r0:.012,r1:.014,rim:[.004,paint,PAINT,.004]});
  if(!far){const sec=range(hi?14:5,u=>{const d=mix(1.22,2.55,u);return [[.810,.223,d],[.847,.235,d],[.858,.285,d],[.842,.326,d],[.810,.337,d]].map(([x,y,s])=>[x,y,dz(s)]);});grid(g,sec,...bright);if(hi)for(let j=0;j<22;j++){const d=1.29+j*.054;rod([[.858,.265,d],[.858,.302,d]],.0026,ink,satin,4);}}
  for(const x of [.51,.62,.72])t.disc(stern,x,.505,.012,[[.035,.028,.002,...chrome],[.028,.001,.009,ruby,LIGHT]]);
 });
 blob(stern,[[-.205,.409,.546],[0,.405,.549],[.205,.409,.546]],ink,grille,.008,{n:hi?14:7,across:4,r0:.008,r1:.008});
 // The rear canopy is in the hinged shell; its dark inset and curved
 // clear lens are the actual separate cover, not a roof-sized painted decal.
 const window=[[2.88,.02],[2.91,.28],[3.03,.45],[3.36,.46],[3.62,.39],[3.68,.21],[3.69,0]];
 grid(g,window.map(([d,w])=>range(pick(16,10,7,4),u=>bonnet(d,w*(2*u-1),.010))),[.041,.055,.071],GLASS,true);
 if(hi)twin(()=>{line(bonnet,window.map(([d,w])=>[d,w]),.008,ink,seal,.012);line(bonnet,[[E,0],[E,.67],[E,.79]],.006,shut,seal,.004);});
 if(!far){box(0,.20,2.15,1.35,.025,2.10,ink,satin);for(const x of [-.51,.51])drum([x,.24,L+.018],'z',[[.036,-.20],[.04,.015],[.032,.025],[.027,-.01]],...chrome,pick(18,12,8,6));}
 ctx.frame=g.i.length;
}});
export const pack={...base,openers:(kit,api)=>({[key](ctx,parts){
 const {g,G,S,dz,paint,PAINT,bonnet,side}=ctx,{C,CHROME,METAL,black,steel,grille,grid,range,pair,lin}=kit,{carve,moving,tools}=api,{rod,box,pipe,drum,form}=tools(ctx),satin=C(.42,.08,.42),cast=C(.30,.66,.42),silver=lin('#d5d7d7'),dark=lin('#25272a');
 const hinge=[7,0,.40,4.05],cut=[[0,0,-1,-E]],win=[[0,2.88],[.27,2.91],[.44,3.03],[.45,3.36],[.38,3.62],[.20,3.68],[0,3.69]];
 // Stop the fixed monocoque at the photographed shut line. The rear lid
 // is modeled as its own continuous top, shoulder and arched flank,
 // avoiding the needles caused by trimming the generic body into a flap.
 const sourceI=g.i.slice(),cross=i=>[0,1,2].some(j=>g.v[sourceI[i+j]*17+2]-G.z0>=E-.0001);
 carve(ctx,[{pick:([x,y,d],i)=>cross(i)&&(i<parts.interior||i>=parts.features&&i<ctx.frame&&y>.27),cut}],kit);
 const windowWidth=d=>{if(d<=win[0][1]||d>=win.at(-1)[1])return 0;let k=1;while(k<win.length-1&&d>win[k][1])k++;const a=win[k-1],b=win[k];return mix(a[0],b[0],unit((d-a[1])/(b[1]-a[1])));};
 const R=S.arches[1][0],hub=G.rR+S.arches[1][1],stations=[E,L,Z-R-.02,Z-R,Z+R,Z+R+.02,...win.map(t=>t[1]),...S.body.map(t=>t[0]),...range(31,t=>mix(E,L,t)),...range(26,t=>Z-R*Math.cos(Math.PI*t))].filter(d=>d>=E&&d<=L).sort((a,b)=>a-b).filter((d,i,a)=>!i||d-a[i-1]>.0004);
 const {w:rearW}=ctx.B(L);
 const ledge=d=>{const {yh,w}=ctx.B(d),[rx,ry]=S.shoulderAt(d);return {x:w-rx,y:yh-ry,ry,yh};};
 const lower=d=>{const k=Math.abs(d-Z)/R,open=k<=1?hub+Math.sqrt(Math.max(0,R*R-(d-Z)*(d-Z))):S.sill;return Math.min(ledge(d).y-.008,S.hem(d,open));};
 const shoulder=(d,a)=>{const h=ledge(d),begin=bonnet(d,h.x),end=side(d,h.y);return [mix(begin[0],end[0],Math.sin(a)),h.yh-h.ry*(1-Math.cos(a)),mix(begin[2],end[2],Math.sin(a))];};
 moving(ctx,hinge,()=>{
  pair(g,()=>{
   // The top is a real open-sided sheet around the rear glazing.
   grid(g,stations.map(d=>{const h=ledge(d),w=windowWidth(d);return range(12,u=>bonnet(d,mix(w,h.x,u)));}),paint,PAINT);
   grid(g,stations.map(d=>range(8,u=>shoulder(d,u*Math.PI/2))),paint,PAINT);
   // The steel fender is one panel per side. Arch relief is cut at the same
   // analytic circle as the fixed tire, with a short return under the lip.
   grid(g,stations.map(d=>range(9,u=>side(d,mix(ledge(d).y,lower(d),u)))),paint,PAINT);
   grid(g,stations.map(d=>{const p=side(d,lower(d));return [p,[p[0]-.018,p[1]+.007,p[2]]];}),paint.map(x=>x*.63),PAINT);
   grid(g,range(13,u=>{const y=mix(lower(L),ledge(L).y,u);return range(10,k=>ctx.rear(mix(0,side(L,y)[0],k),y));}),paint,PAINT,true);
   grid(g,range(8,u=>range(10,k=>{const y=mix(ledge(L).y,ctx.B(L).yh,u),x=mix(0,rearW*.97,k);return ctx.rear(x,y); })),paint,PAINT,true);
   // Sculpted front return behind the fixed cockpit, not a second skin.
   grid(g,range(12,u=>{const p=bonnet(E,ledge(E).x*u);return [p,[p[0],p[1]-.018,p[2]+.008]];}),paint,PAINT);
   g.tube([[.72,.65,dz(E+.06)],[.70,.70,dz(3.43)],[.69,.62,dz(L-.12)]],.011,.011,{sides:8,c:dark,m:satin});
   // Small red rear lamp housings are molded into the moving rear panel.
   for(const x of[.51,.62,.72]){
    const rings=[[.037,.028,.010,silver,METAL],[.028,.001,.017,[.68,.028,.019],[6,.3,0,0]]];
    for(const [r0,r1,l,col,mat]of rings)grid(g,range(20,t=>[r0,r1].map(r=>ctx.rear(x+r*Math.cos(t*Math.PI*2),.505+r*Math.sin(t*Math.PI*2),l))),col,mat);
   }
  });
  grid(g,range(9,u=>range(6,v=>ctx.rear(mix(-.20,.20,v),mix(.409,.546,u),.014))),dark,satin);
  // The actual transparent inset belongs to the lid. Its single glazing
  // spans the measured opening, with no opaque panel behind it.
  grid(g,win.map(([w,d])=>range(14,u=>bonnet(d,w*(2*u-1),.009))),[.041,.055,.071],[5,.12,.25,.85],true);
  pair(g,()=>{g.tube(win.map(([w,d])=>bonnet(d,w,.012)),.006,.006,{sides:7,c:dark,m:satin});});
 });

 // Full-length chassis and tubular suspension stay fixed under the orange lid.
 box(0,.18,3.40,1.30,.030,1.28,dark,satin);box(0,.51,E-.015,1.12,.55,.035,[.11,.12,.12],satin);
 pair(g,()=>{rod([[.45,.23,E+.04],[.69,.24,3.78],[.58,.28,4.02]],.042,dark,satin,10);rod([[.45,.21,2.90],[.62,.54,3.30]],.020,silver,METAL,8);rod([[.46,.61,2.90],[.68,.37,3.50]],.020,silver,METAL,8);drum([.62,G.rR,Z],'x',[[.002,-.035],[.13,-.03],[.13,.024],[.001,.025]],silver,cast,22);});
 // Silver-painted V8 casting and eight separate intake stacks, manifolds,
 // removable rear cover exposes these in the actual HWG05 product.
 box(0,.369,3.20,.52,.26,.68,silver,cast);
 pair(g,()=>{form(.235,[[2.86,.17,.46,.575],[2.92,.23,.46,.613],[3.46,.23,.46,.613],[3.53,.16,.46,.567]],silver,cast,{e:4,seg:18});for(let j=0;j<4;j++){const d=2.98+j*.145;drum([.155,.603,d],'y',[[.032,-.02],[.034,.07],[.052,.115],[.052,.14],[.043,.14],[.038,.115]],silver,CHROME,20);pipe([[.32,.52,d],[.43,.47,d],[.55,.39,d],[.56,.32,d+.11]],.030,silver,CHROME,10);}});
 form(0,[[3.52,.25,.30,.55],[3.64,.30,.29,.55],[3.90,.24,.27,.48],[4.00,.18,.28,.44]],silver,cast,{seg:18,e:3});
 for(const x of [-.38,.38])pipe([[x,.34,3.6],[x,.35,3.88],[x,.34,4.13]],.045,silver,CHROME,12);
 box(0,.42,3.85,.53,.13,.12,dark,satin);for(const x of [-.49,.49])rod([[x,.27,3.78],[x,.53,4.04]],.028,steel,METAL,10);
}})};
