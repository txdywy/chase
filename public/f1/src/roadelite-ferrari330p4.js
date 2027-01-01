// JCP47 1967 Ferrari 330 P4 #3, Elite 64 physical Rosso Corsa edition.
// The earlier independently reconstructed P4 shell supplies body stations;
// this physical variant modifies the authentic gold rims, clear lights,
// rear clamshell hinge (forward pivot), red base and spare tyre.
import{pack as base}from'./road25.js?v=2';
import{clubTools}from'./roadclub.js?v=5';
import{donorPack}from'./road100-donor.js?v=3';
import{STRIDE}from'./mesh.js?v=5';
const key='elite-jcp47',wheel={...base.wheels.p4,tone:'#ba8b32',cap:'#c7a04b',polished:false,bright:false,unpolished:true,count:5,width:.028,lip:.02,dish:.038,taper:[1.12,.86,1.01,1.27],capRadius:.045};
const shape={
 trimming:['#1c1b1b','#a52a25',true],
 cabin:{chrome:true,trim:.019,header:.043,margin:[.97,.68],quarter:2.36,drop:.081,glassTint:'#635859',pull:[.325,.195,-.022,-.039]},
 shoulder:[.17,.132],fairing:.13,fan:31,clearance:.025,
 // The physical nose runs low between two long wheel humps. Taper the
 // outer wings into the door cut and raise the rolled lip over the tail.
 body:[[0,.322,.315,.69],[.07,.36,.378,.754],[.2,.407,.512,.828],[.4,.467,.675,.88],
  [.65,.53,.78,.898],[.905,.58,.803,.904],[1.12,.609,.77,.89],[1.35,.631,.69,.865],
  [1.60,.642,.638,.843],[2.10,.654,.642,.841],[2.4,.664,.664,.856],[2.7,.697,.739,.88],
  [3,.727,.814,.901],[3.26,.739,.853,.909],[3.55,.735,.829,.90],[3.82,.744,.787,.876],
  [4.04,.77,.797,.86],[4.165,.802,.821,.849]],
 tail:[[.295,.119],[.42,.073],[.54,.048],[.704,.031],[.802,.002]],
 nose:[[.155,.085],[.194,.046],[.27,.021],[.302,.002],[.322,0]],
 sweep:[.105,.052]
};
// Keep the P4 mechanical layout, but build the JCP47 casting's own exterior.
// The frame index separates hinged rear details from stationary exhausts.
const features=kit=>({p4(ctx){
 const {g,hero,close,hi,far,paint,PAINT,dz,prow,stern,bonnet,side,twin,line,blob,screen,pane}=ctx;
 const {C,LENS,LIGHT,CHROME,steel,grid,range}=kit,{shop,stud}=clubTools(kit),{drum,box,rod}=shop(ctx);
 const dark=[.006,.006,.008],satin=C(.41,.05,.28),glass=C(.15,.48,.85),black=[dark,satin],body=[paint,PAINT],silver=[steel,CHROME];
 const deck=(x,d,l)=>bonnet(d,x,l),shadow=paint.map(x=>x*.29);
 const oval=(f,x,y,w,h,l,c,m,n=close?16:8)=>grid(g,range(n,u=>[1,.76,.01].map(q=>{
  const a=u*2*Math.PI;return f(x+w*q*Math.cos(a),y+h*q*Math.sin(a),l+.008*(1-q*q));
 })),c,m,f!==stern);
 twin(()=>{
  blob(prow,[[.018,.197,.272],[.19,.199,.272],[.324,.21,.256]],...black,.012,{n:11,r0:.006,r1:.012,rim:hi?[.006,shadow,PAINT,.017]:null});
  for(const y of [.198,.254])blob(prow,[[.364,y-.014,y+.019],[.511,y-.021,y+.016],[.573,y-.014,y+.008]],...black,.014,{n:9,across:2,r0:.008,r1:.012});
  grid(g,range(close?19:7,u=>{
   const x=.734*u,h=.033*u**5;
   return [[.15,.001],[.158,.022],[.177,.032],[.191,.012]].map(([y,l])=>prow(x,y+h,l));
  }),...body,true);
  line(prow,[[.009,.167],[.34,.164],[.531,.172],[.69,.201],[.776,.247]],.014,...body,.012);
  // Silver reflector shell with two optically distinct bowls per fender.
  blob(deck,[[.566,.138,.23],[.624,.074,.427],[.70,.088,.48],[.776,.176,.438],[.799,.289,.357]], [.32,.35,.38],glass,.009,{n:close?23:11,across:5,r0:.014,r1:.014,rim:hi?[.007,...silver,.014]:null});
  if(hi)for(const [x,d,r] of [[.655,.166,.057],[.699,.337,.076]]){
   oval(deck,x,d,r,r*1.15,.016,[.082,.09,.102],glass);
   oval(deck,x,d,r*.86,r,.023,[.6,.62,.63],LENS);
   if(close)oval(deck,x,d,r*.59,r*.70,.03,[.26,.29,.32],glass);
  }
  blob(deck,[[-.01,.693,.837],[.263,.695,.827],[.336,.715,.803]],shadow,PAINT,.005,{n:10,across:3,r0:0,r1:.022});
  blob(deck,[[-.01,.709,.78],[.315,.725,.79]],...silver,.011,{n:9,across:2,r0:0,r1:.008});
  if(hi){
   line(bonnet,[[.785,.345],[.927,.333],[1.106,.318],[1.118,0]],.004,shadow,satin,.007,true);
   line(side,[[1.32,.659],[1.36,.418],[1.397,.19],[2.238,.19],[2.342,.326],[2.353,.637]],.004,shadow,satin,.006);
   line(side,[[1.364,.221],[2.241,.221],[2.49,.224],[2.779,.241]],.009,...body,.005);
   // Sliding pane and a separate bright aluminium surround.
   const window=(d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];};
   line(window,[[1.63,.674],[1.795,.903],[1.862,.933],[2.277,.926],[2.315,.888],[2.32,.68],[1.63,.674]],.012,...silver,.013);
   line(window,[[1.839,.727],[1.894,.872],[2.162,.87],[2.186,.726],[1.839,.727]],.007,...silver,.016);
   line(window,[[2.058,.733],[2.058,.873]],.005,...silver,.018);
   for(let j=0;j<3;j++)line(side,[[2.528,.241+j*.032],[2.759,.248+j*.032]],.005,shadow,satin,.007);
   for(let j=0;j<(close?8:4);j++){
    const y=.355+j*(close?.041:.084);
    line(side,[[3.858-(y-.35)*.37,y],[4.066,y+.004]],.011,...black,.006);
    if(close)line(side,[[3.858-(y-.35)*.37,y+.013],[4.066,y+.017]],.006,...body,.011);
   }
   for(const d of [1.32,2.44,2.51])if(close)stud(g,side,d,.383,.007,...silver);
   const rim=range(close?14:6,u=>{const p=screen(2,.025+.94*u,.68);return [p[0],p[1]+.005,p[2]];});
   g.tube(rim,.007,.007,{sides:5,c:steel,m:CHROME,up:[0,1,0]});
  }
  // Two vertically aligned red units per side. The rectangular aperture
  // is physically cut out on the opening mesh below.
  if(!hero)blob(stern,[[-.01,.475,.666],[.324,.48,.66]],...black,.009,{n:9,r0:0,r1:.019});
  for(const [y,r] of [[.591,.065],[.419,.036]]){
   oval(stern,.643,y,r+.006,r+.006,.008,[.085,.004,.003],satin);
   oval(stern,.643,y,r*.83,r*.83,.016,[.41,.005,.003],LIGHT);
   if(close)oval(stern,.643,y,r*.53,r*.53,.023,[.13,.001,.001],glass);
  }
  if(hi){
   if(hero){
    // Rolled red return around the cut-out. Both flanges move with the cover.
    const rim=[[0,.477],[.321,.477],[.321,.669],[0,.669]];
    for(let i=1;i<rim.length;i++)grid(g,range(6,u=>{
     const [x,y]=rim[i].map((p,j)=>p*u+rim[i-1][j]*(1-u));
     const a=stern(x,y,.003);
     const dx=i===2?1:0,dy=i-2;
     return [stern(x+dx*.015,y+dy*.015,.001),stern(x+dx*.007,y+dy*.007,.006),a,[x,y,a[2]-.026],[x,y,a[2]-.046]];
    }),...body);
   }

   line(side,[[2.37,.634],[2.396,.501],[2.415,.307]],.0038,shadow,satin,.007);
  }
  line(stern,[[0,.762],[.48,.764],[.737,.768],[.829,.765]],.018,...body,.018);
  line(stern,[[0,.452],[.406,.452],[.634,.464],[.78,.48]],.006,shadow,satin,.008);
  if(close)for(const x of [.38,.47,.56])for(const y of [.493,.68])stud(g,stern,x,y,.006,...body);
 });
 ctx.frame=g.i.length;
 if(!far){
  box(0,.111,2.10,1.35,.021,2.26,...body);
  box(0,.279,3.984,1.18,.094,.165,...body);
  twin(()=>{
   g.loft([[3.79,.514,.208,.23,.284],[3.938,.561,.287,.202,.321],[4.063,.58,.241,.195,.314],[4.128,.571,.203,.213,.288]].map(([d,x,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3})),{c:paint,m:PAINT,seg:close?14:7,sub:1});
   if(hi)rod([[.566,.253,3.994],[.45,.224,3.592],[.45,.182,2.405]],.033,...body,7);
   for(const y of [.202,.28]){
    drum([.302,y,4.087],'z',[[.035,-.261],[.039,.063],[.03,.066],[.028,.017]],[.84,.818,.755],satin,close?15:7);
    drum([.302,y,4.087],'z',[[.029,.057],[.001,.057]],...black,close?12:6);
   }
  });
 }
 if(close&&!hero){
  box(0,.622,2.959,.48,.12,.64,...silver);
  drum([0,.602,3.64],'y',[[.18,-.07],[.302,-.06],[.302,.06],[.18,.07]],dark,kit.rubber,22);
  drum([0,.602,3.64],'y',[[.18,.07],[.144,.081],[.002,.08]],[.67,.49,.20],C(.28,.58,.45),18);
 }
}});
const donor=donorPack([{pack:{...base,features},car:'p4',shape,wheel,cars:{[key]:{open:true}}}]);
export const pack={...donor,openers:(kit,api)=>{
 const hinge=[10,0,.665,2.40];
 // RLC tool hinged the shell rearwards. Mattel JCP47 opens forward from
 // the bulkhead behind the cabin, while the lower rear chassis stays put.
 const mod={...api,carve:(ctx,rules,k)=>{
  // The generic donor contains dark wheel-well liners and under-floor grids.
  // They are chassis components, not part of the hinged die-cast exterior.
  // Discard those duplicate internal surfaces across the rear cover split.
  const {g,G}=ctx,sourceI=g.i.slice(),row=i=>g.v.slice(i*STRIDE,i*STRIDE+STRIDE);
  const liner=(c,t)=>{if(t>=ctx.eliteP4BodyEnd||c[2]<2.33||c[1]<.275)return false;const a=sourceI.slice(t,t+3).map(row);
    return a.every(v=>v[6]<.055&&v[7]<.055&&v[8]<.055)&&a.every(v=>Math.abs(v[0])>.42)&&a.some(v=>Math.abs(v[2]-G.zr)<.40);};
  const transformed=rules.map(r=>{const out={...r};if(r.hinge){out.hinge=hinge;if(Array.isArray(r.cut))out.cut=[...r.cut,[0,-1,0,-.275]];if(r.back)out.back=(v,t)=>v[4]>.5?r.back(v,t):null;}
    if(r.rest)out.rest=hinge;return out;});
  const opening={pick:([x,y,d],i)=>i<ctx.eliteP4BodyEnd&&d>4.015&&Math.abs(x)<.52&&y>.36&&y<.766,
   cut:[[1,0,0,.321],[-1,0,0,.321],[0,1,0,.669],[0,-1,0,-.477],[0,0,-1,-4.012]],rest:hinge};
  api.carve(ctx,[{pick:liner},opening,...transformed],k);
 }};
 const run=donor.openers(kit,mod)[key];return{[key]:(ctx,parts)=>{ctx.eliteP4BodyEnd=parts.cabin;run(ctx,parts);delete ctx.eliteP4BodyEnd;const{g,G,S,dz,bonnet,side,paint,PAINT,B}=ctx,{drum,rod}=api.tools(ctx),{grid,range,pair}=kit,C=kit.C,metal=[.67,.49,.20],black=[.018,.019,.021],rubber=kit.rubber;
 // Continuous die-cast inner skin independently laid out along the same arch,
 // not a second set of chassis triangles or individual clipped backs.
 const E=2.40,L=G.L,Z=S.front+G.WB,R=G.rR+(S.clearance||.034),hub=G.rR,skin=paint.map(v=>v*.72);
 const lerp=(a,b,t)=>a+(b-a)*t,station=[E,L,Z-R-.018,Z-R,Z+R,Z+R+.018,...S.body.map(x=>x[0]),...range(32,t=>lerp(E,L,t)),...range(24,t=>Z-R*Math.cos(t*Math.PI))].filter(d=>d>=E&&d<=L).sort((a,b)=>a-b).filter((d,i,ds)=>!i||d-ds[i-1]>.0004);
 const lip=d=>{let {w,yh}=B(d),[rx,ry]=S.shoulderAt(d);return {x:w-rx,y:yh-ry,yh};};
 const lower=d=>{const k=Math.abs(d-Z)/R,a=k<=1?hub+Math.sqrt(Math.max(0,R*R-(d-Z)*(d-Z))):S.sill;return Math.min(lip(d).y-.008,Math.max(.276,S.hem(d,a)));};
 const inset=(d,y)=>{const a=side(d,y);return[a[0]-.065,a[1],a[2]];};
 api.moving(ctx,hinge,()=>pair(g,()=>{
  // Inward-facing single curved fender skin, arch return, and bottom of
  // the outer shoulder. The physical rear window remains an open inset.
  grid(g,station.map(d=>range(7,t=>inset(d,lerp(lip(d).y,lower(d),t)))),skin,PAINT,true);
  // The original curved deck remains the outer skin (only its genuine
  // top-facing lacquer has a back). No second shoulder layer intersects it.

 }));
 // Actual spare hangs horizontally just behind the V12 over the transaxle.
 const D=3.64,Y=.602;drum([0,Y,D],'y',[[.17,-.075],[.265,-.071],[.303,-.054],[.307,-.037],[.302,-.029],[.307,-.022],[.307,-.006],[.301,0],[.307,.006],[.307,.022],[.302,.029],[.307,.037],[.303,.054],[.267,.074],[.17,.075]],black,rubber,34);drum([0,Y,D],'y',[[.172,.077],[.155,.082],[.061,.081],[.033,.091],[.0005,.091]],metal,C(.28,.58,.45),28);
 for(let j=0;j<5;j++){let a=j*Math.PI*2/5;rod([[.035*Math.cos(a),Y+.087,D+.035*Math.sin(a)],[.15*Math.cos(a),Y+.081,D+.15*Math.sin(a)]],.015,metal,C(.24,.66,.4),6);}
 }};
}};
