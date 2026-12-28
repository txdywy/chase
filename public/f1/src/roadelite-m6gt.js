// 2025 Elite64 HWG05 McLaren M6GT, orange physical blister issue. The reference
// rear shell actually lifts off the engine, retaining the rear wheels/chassis.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {fit} from './road100-sport.js?v=1';
const L=4.21,F=.865,WB=2.42,Z=F+WB,E=2.78,key='elite-hwg05';
const shape=fit({...shell,thin:false,front:F,length:L,fairing:.085,crisp:.010,clearance:.025,ownDoors:true,valley:true,eye:.27,shoulder:[.110,.096],sill:.178,flare:[0,.5,.6],arches:[[.344,.010,0,1],[.366,.012,0,1]],
 body:[[0,.253,.285,.564],[.045,.292,.330,.641],[.14,.323,.422,.722],[.28,.363,.529,.806],[.45,.411,.635,.860],[.66,.456,.716,.896],[.865,.501,.749,.915],[1.12,.535,.732,.911],[1.35,.610,.702,.884],[1.57,.710,.694,.843],[1.88,.732,.702,.834],[2.23,.745,.738,.836],[2.55,.742,.752,.851],[2.78,.752,.769,.875],[3.02,.750,.785,.909],[3.285,.752,.800,.925],[3.55,.753,.796,.916],[3.79,.735,.762,.895],[4.01,.699,.728,.864],[4.21,.668,.690,.818]],
 nose:[[.145,.077],[.195,.027],[.235,.013],[.275,.003],[.300,.006]],tail:[[.228,.05],[.31,.016],[.39,.004],[.49,.009],[.57,.017],[.655,.04],[.69,.092]],sweep:[.18,.108],
 roof:[[1.31,.738],[1.55,.836],[1.80,.975],[1.98,1.058],[2.13,1.071],[2.36,1.070],[2.51,1.045],[2.69,.95],[2.84,.795]],
 cabin:{a:1.28,b:1.93,c:2.53,d:2.89,base:.642,roof:.48,door:2.49,quarter:2.48,taper:.18,crown:.029,round:.077,blend:.20,margin:[.925,.77],trim:.018,header:.042,frit:.91,closed:true},
 seat:2.05,trimming:['#17171a','#343437',true],columns:13,
 shoulderAt(d){return [mix(.065,.135,smooth(d/.64))*(1-.42*smooth((d-3.75)/.46)),mix(.047,.118,smooth(d/.64))*(1-.45*smooth((d-3.75)/.46))];},
 bonnet(d,x,{yc,yh,f}){const front=smooth((1.48-d)/.36),mid=smooth((d-1.40)/.18)*(1-smooth((d-2.80)/.24));return mix(yc,yh,smooth((x-.34)/.34))+.025*bump(x-.68,.15)*front-.03*mid*bump(x,.44)-.091*smooth((d-.482)/.045)*(1-smooth((d-.54)/.62))*(1-smooth((x-.255)/.072));},
 sideWidth(d,y,{w,t,top,axles}){let s=lipOver(axles,d,y,top,.017);return w-.037*t*t+.019*bump(y-.52,.13)+s;},
 hem:(d,open)=>Math.max(open,.053*(1-smooth(d/.27)),.061*smooth((d-3.78)/.36)),floor:d=>mix(.158,.211,smooth((d-3.90)/.27))
},[.31425,.33625])(WB);
const wheel={...five,count:5,width:.035,tone:'#272a2d',cap:'#333537',lip:.023,dish:.031,polished:true,bright:false,taper:[1.17,.93,.89,1.22],caliper:'#505052',hub:true};
// The same rear trim is drawn on the fixed race shell and on the moving
// studio clamshell. Dimensions below are distances from its recessed face.
function rearTrim(ctx,kit){
 const {g,rear,close,hi,paint,PAINT}=ctx,{grid,range,steel,CHROME,LENS,C}=kit;
 const panel=(l,r,b,h,c,m,lift)=>grid(g,range(hi?8:3,u=>[b,h].map(y=>rear(mix(l,r,u),y,lift))),c,m,true);
 const shade=paint.map(x=>x*.47),dark=[.012,.011,.009],satin=C(.53,.04,.31);
 panel(0,.43,.265,.514,shade,PAINT,.006);
 panel(0,.179,.321,.469,dark,satin,.013);
 panel(.30,.403,.286,.489,dark,satin,.012);
 if(hi){
  for(const x of [.207,.282,.42])panel(x,x+.019,.263,.519,paint,PAINT,.022);
  for(const y of [.26,.513])panel(0,.734,y,y+.016,paint,PAINT,.018);
  for(let j=0;j<4;j++)panel(0,.177,.34+j*.032,.346+j*.032,shade,satin,.016);
 }
 for(const [x,col] of [[.509,[.84,.019,.012]],[.641,[1,.34,.018]]]){
  const p=rear(x,.401,.013),segs=close?20:hi?12:7;
  g.lathe(p,[[.058,-.013],[.057,.012],[.046,.021]],{axis:'z',segs,c:steel,m:CHROME});
  g.lathe(p,[[.046,.019],[.037,.031],[.001,.037]],{axis:'z',segs,c:col,m:x<.6?[6,.3,0,0]:LENS});
 }
}
const base=tailor(key,{shape,wheel,parts:t=>{
 const {ctx,g,G,hero,close,hi,far,dz,paint,PAINT,bonnet,side,prow,stern,twin,grid,range,pick,line,blob,box,rod,drum,mirror,handle,shut,ink,satin,grille,seal,chrome,bright,GLASS,glass,LIGHT,LENS,ruby,C}=t;
 // A very low Can-Am-derived nose; three small separate cooling mouths,
 // not a generic overlarge grille.
 twin(()=>{
  blob(prow,[[-.002,.165,.245],[.27,.165,.245],[.313,.176,.231]],ink,grille,.007,{n:hi?10:5,across:3,r0:0,r1:.012});
  if(hi){
   line(prow,[[0,.174],[.28,.174],[.315,.187]],.014,...chrome,.018);
   line(bonnet,[[.49,0],[.49,.269],[.575,.293],[1.11,.324]],.006,shut,seal,.009);
   blob(bonnet,[[.485,0,.273],[.53,0,.275]],ink,grille,.008,{n:6,across:4,r0:0,r1:0});
  }
  blob(prow,[[.43,.181,.233],[.62,.180,.233],[.68,.191,.220]],ink,grille,.010,{n:hi?12:6,across:3,r0:.010,r1:.012});
  // Elongated headlamp coves, rounded into the front fender, with two
  // individual circular reflectors beneath each clear sloping enclosure.
  const P=(d,u,l)=>bonnet(d,.64+u,l),rows=[[.11,0],[.14,.07],[.22,.106],[.36,.110],[.50,.102],[.65,.075],[.72,0]];
  const off=hi?7:4;grid(g,rows.map(([d,w])=>range(off,u=>P(d,mix(-w,w,u),.003))),[.64,.34,.13],satin,true);
  const {spin,turned}=t;for(const [d,r] of [[.25,.070],[.46,.075]]){const b=P(d,0,.003),p=turned(b,[.08,.66,-.78]);spin(g,p,[[r,-.008],[r,.003],[r*.83,.009],[.001,.014]],pick(26,17,10,6),[.78,.79,.80],LENS);}
  grid(g,rows.map(([d,w])=>range(off,u=>P(d,mix(-w,w,u),.010+.005*Math.sin(Math.PI*u)))),[.54,.49,.42],GLASS);
  // Separate fender-mounted mirror stalks in bright metal.
  if(hi){const d=.87,y=bonnet(d,.65)[1];rod([[.67,y,d],[.67,y+.09,d]],.009,...chrome,8);g.loft([{z:dz(d-.045),x:.68,w:.077,bot:y+.057,top:y+.136,e:2.2},{z:dz(d+.02),x:.68,w:.129,bot:y+.047,top:y+.152,e:2.6}],{seg:hi?14:6,sub:1,c:chrome[0],m:chrome[1]});}
  // Front and rear mount lines, doors, and the deep vertical intake behind
  // the cabin. Silver rocker exhaust tube matches the HWG05 physical part.
  if(hi){line(side,[[1.38,.70],[1.38,.48],[1.44,.24],[2.49,.24],[2.59,.47],[2.62,.73]],.0055,shut,seal,.004);line(side,[[2.78,.75],[2.80,.50],[2.84,.29]],.0055,shut,seal,.005);}
  blob(side,[[2.47,.277,.443],[2.54,.277,.44],[2.64,.277,.302]],ink,grille,.011,{n:hi?11:5,across:3,r0:.005,r1:.004});
  if(!far){
   // Curved aluminium sill with two end brackets and a riveted top flange.
   const plate=(d,u,l)=>side(d,.189+u*.263,l+.014+.023*Math.sin(Math.PI*u));
   grid(g,range(hi?16:5,i=>range(hi?8:3,u=>plate(mix(1.32,2.45,i),u,0))),[.76,.78,.80],t.C(.39,.33,.34),true);
   if(hi){
    for(const d of [1.344,2.418])line(side,[[d,.196],[d,.310],[d,.447]],.012,...chrome,.041);
    for(let j=0;j<14;j++){
     const p=plate(1.35+j*.081,.925,.002);
     g.lathe(p,[[.016,0],[.014,.007],[.001,.012]],{axis:'x',segs:close?8:5,c:chrome[0],m:chrome[1]});
    }
    const pane=(d,y,l)=>{const p=ctx.pane(d,y);return [p[0]+l,p[1],p[2]]};
    line(pane,[[1.82,.763],[2.026,.989],[2.406,.988],[2.416,.762],[1.82,.763]],.043,paint,PAINT,.016);
    line(pane,[[1.947,.806],[2.077,.937],[2.345,.937],[2.345,.807],[1.947,.806]],.013,ink,seal,.022);
    if(close){
     for(const d of [1.345,2.421])for(const u of [.13,.32,.51,.70]){
      g.lathe(plate(d,u,.012),[[.012,0],[.009,.007],[.001,.009]],{axis:'x',segs:8,c:chrome[0],m:chrome[1]});
     }
     for(const d of [2.01,2.15,2.29])g.lathe(pane(d,.789,.024),[[.008,0],[.002,.004]],{axis:'x',segs:8,c:chrome[0],m:chrome[1]});
     for(const y of [.399,.583])g.lathe(side(2.718,y,.021),[[.023,0],[.017,.011],[.001,.014]],{axis:'x',segs:10,c:chrome[0],m:chrome[1]});
    }
    line(side,[[2.718,.406],[2.718,.583]],.017,...chrome,.018);
   }
  }
  rearTrim(ctx,t.kit);
 });
 // The rear canopy is in the hinged shell; its dark inset and curved
 // clear lens are the actual separate cover, not a roof-sized painted decal.
 const window=[[2.88,.02],[2.91,.28],[3.03,.45],[3.36,.46],[3.62,.39],[3.68,.21],[3.69,0]];
 grid(g,window.map(([d,w])=>range(pick(16,10,7,4),u=>bonnet(d,w*(2*u-1),.010))),[.041,.055,.071],GLASS,true);
 if(hi)twin(()=>{line(bonnet,window.map(([d,w])=>[d,w]),.008,ink,seal,.012);line(bonnet,[[E,0],[E,.67],[E,.79]],.006,shut,seal,.004);});
 if(!far)box(0,.20,2.15,1.35,.025,2.10,ink,satin);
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
   rearTrim(ctx,kit);
  });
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
