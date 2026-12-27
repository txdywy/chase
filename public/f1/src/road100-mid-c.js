// Independently measured physical 2002 100% collector releases.
// 54511 uses the documented same-tool 17824 shell stations/drag chassis;
// all decals, chute paint, edition IDs are original to 54511.
import {clubTools} from './roadclub.js?v=5';
import {blownV8} from './road22d.js?v=1';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),m=(a,b,t)=>a+(b-a)*t,B=(x,w)=>Math.exp(-((x/w)**2));
const P=o=>({fairing:.049,crisp:.009,ownDoors:true,clearance:.026,fan:26,columns:14,shoulder:[.095,.075],sill:.17,flare:[0,.5,.6],cuts:[[0,.04,.08,.15,.23,.32,.42,.52,.62,.72,.82,.90,.96,1],[0,.12,.26,.40,.56,.72,.86,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,more={})=>({a,b,c,d,base,roof,door,quarter,crown:.04,round:.07,trim:.016,margin:[.92,.77],blend:.22,chrome:true,pull:[.10,.05,-.03,-.05],...more});
export const shapes={
 'hundred-54511':P({front:.75,length:4.69,eye:.18,sill:.175,well:.53,fan:24,columns:14,arches:[[.311,.005,0,1],[.455,.013,0,1]],body:[
  [0,.68,.65,.70],[.08,.76,.76,.80],[.23,.82,.81,.90],[.46,.86,.84,.949],[.75,.88,.86,.960],[1.08,.88,.86,.956],[1.47,.89,.87,.948],[1.79,.91,.90,.938],[2.13,.935,.92,.933],[2.48,.94,.93,.941],[2.79,.925,.945,.958],[3.10,.906,.96,.98],[3.45,.895,.98,.99],[3.69,.89,.98,.985],[3.99,.868,.949,.969],[4.35,.83,.90,.93],[4.69,.79,.84,.86]],
  nose:[[.18,.10],[.27,.04],[.40,0],[.58,.006],[.70,.052]],tail:[[.21,.11],[.34,.045],[.52,0],[.71,.03]],sweep:[.12,.065],
  roof:[[1.49,.90],[1.66,1.04],[1.85,1.19],[2.05,1.27],[2.29,1.29],[2.60,1.28],[2.86,1.25],[3.07,1.16],[3.36,.98]],
  cabin:cab(1.44,2.03,2.78,3.43,.73,.56,2.66,3.09,{solo:true,chrome:true,pillarless:true,pull:[.09,.03,-.06,-.10]}),seat:2.29,central:true,trimming:['#18191a','#383a3a'],
  sideWidth(d,y,{w,t}){return w-.040*t*t+.023*B(d-3.65,.45)*B(y-.76,.19);},floor:()=>.18}),
 'hundred-54520':P({front:.30,length:4.05,sill:.23,eye:.21,thin:true,fan:10,columns:10,well:d=>Math.min(.19,.028+d*.24, .035+(4.05-d)*.28),clearance:.014,arches:[[.008,-.20,0,1],[.008,-.26,0,1]],
  shoulder:[.047,.045],
  body:[[0,.38,.39,.10],[.09,.44,.43,.25],[.23,.53,.51,.38],[.42,.59,.56,.47],[.60,.65,.60,.53],[.85,.68,.64,.58],[1.12,.69,.66,.59],[1.34,.73,.70,.61],[1.62,.77,.75,.63],[1.89,.79,.77,.61],[2.14,.77,.75,.60],[2.46,.74,.72,.56],[2.77,.69,.68,.49],[3.08,.63,.61,.43],[3.38,.58,.56,.35],[3.64,.52,.50,.28],[3.88,.45,.43,.18],[4.05,.40,.40,.09]],
  nose:[[.25,.055],[.36,0],[.43,.02]],tail:[[.25,.04],[.36,0],[.43,.05]],sweep:[.07,.05],
  // Native windscreen is harmlessly buried, actual low clear bubble is independent.
  cabin:{a:1.34,b:1.35,c:1.36,d:1.37,base:.001,roof:.001,door:1.36,quarter:1.37,solo:true,open:{foot:[1.34,.001],top:[1.35,.001,.60],bow:0,bare:true,plain:true}},seat:1.62,central:true,
  sideWidth(d,y,{w,t}){return w-.065*t*t+.016*B(y-.46,.14);},hem:(d,o)=>Math.max(.23,o),floor:()=>.23}),
 'hundred-54521':P({front:.94,length:5.30,eye:.18,sill:.16,well:.61,shoulder:[.085,.068],arches:[[.34,.02,0,1],[.31,-.05,0,1]],
  body:[[0,.83,.82,.87],[.08,.88,.88,.92],[.25,.93,.94,.96],[.57,.97,.96,.97],[.94,.97,.98,.97],[1.34,.97,.98,.97],[1.75,.97,.98,.96],[2.18,.97,.98,.96],[2.68,.97,.98,.96],[3.15,.96,.98,.975],[3.60,.94,1.00,.98],[3.94,.92,1.04,.98],[4.28,.89,1.07,.98],[4.60,.87,1.10,.97],[4.96,.84,1.12,.95],[5.18,.81,1.10,.93],[5.30,.80,1.08,.90]],
  nose:[[.19,.10],[.30,.025],[.46,0],[.66,.018],[.80,.04]],tail:[[.22,.10],[.34,.020],[.55,0],[.75,.03],[.95,.05]],sweep:[.085,.085],
  roof:[[1.80,.99],[1.94,1.14],[2.13,1.35],[2.27,1.54],[2.42,1.64],[2.63,1.66],[3.10,1.665],[3.42,1.66],[3.63,1.61],[3.80,1.47],[4.02,1.25],[4.22,1.05]],
  cabin:cab(1.78,2.42,3.52,4.24,.81,.68,3.00,3.63,{paint:'#151719',cap:'#151719',flat:true,chrome:true,margin:[.91,.80],round:.05,header:.13,pull:[.15,.04,-.04,-.08],low:.24}),seat:2.55,trimming:['#b8a541','#2c2926',true],
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.015*B(x,.37)*s(d/.20)*s((1.78-d)/.24);},
  sideWidth(d,y,{w,t}){return w-.032*t*t+.014*B(y-.78,.08);}}),
 'hundred-54522':P({front:.80,length:4.78,eye:.20,sill:.19,well:.54,shoulder:[.12,.09],
  body:[[0,.56,.55,.66],[.09,.64,.63,.76],[.23,.73,.70,.87],[.49,.79,.80,.91],[.80,.86,.85,.94],[1.04,.92,.85,.93],[1.34,.94,.86,.91],[1.63,.95,.89,.88],[1.93,.96,.94,.83],[2.27,.955,.93,.80],[2.67,.95,.95,.80],[3.10,.97,.98,.85],[3.50,.96,.99,.88],[3.67,.92,.98,.87],[3.95,.86,.95,.80],[4.23,.77,.88,.73],[4.52,.65,.75,.65],[4.78,.53,.58,.54]],
  nose:[[.24,.10],[.34,.02],[.47,0],[.57,.05],[.67,.12]],tail:[[.22,.10],[.36,.03],[.53,0],[.66,.04]],sweep:[.17,.14],
  cabin:{a:1.68,b:1.94,c:2.48,d:3.48,base:.74,roof:.65,door:2.69,quarter:3.15,solo:true,open:{foot:[1.74,.69],top:[1.99,.61,1.67],bow:.10}},
  lid:{start:1.92,end:3.48,half:d=>.66,open:.29},seat:2.46,trimming:['#c52628','#ebeadc',true],
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.07*B(x,.31)*s(d/.22)*s((1.65-d)/.32);},
  sideWidth(d,y,{w,t,axles}){let f=0;for(const[a,r]of axles)f=Math.max(f,B(d-a,.43)*B(y-.44,.33));return w-.052*t*t+.037*f;}}),
 'hundred-54525':P({front:.86,length:5.20,eye:.22,sill:.18,well:.53,shoulder:[.08,.07],
  body:[[0,.71,.70,.81],[.10,.76,.77,.88],[.27,.83,.82,.96],[.56,.88,.89,.99],[.86,.92,.92,1.02],[1.16,.93,.94,1.01],[1.49,.94,.95,1.00],[1.78,1.10,1.10,.96],[2.16,1.11,1.11,.94],[2.57,1.11,1.11,.94],[3.03,1.11,1.11,.96],[3.46,1.11,1.11,.97],[3.92,1.11,1.11,.98],[4.03,1.11,1.11,.98],[4.40,1.11,1.11,.95],[4.73,1.10,1.10,.92],[5.02,1.08,1.08,.89],[5.20,1.06,1.06,.87]],
  nose:[[.20,.09],[.33,.02],[.48,0],[.60,.018],[.76,.050]],tail:[[.22,.08],[.36,.02],[.66,0],[.92,.015]],sweep:[.16,.09],
  roof:[[1.75,1.15],[1.95,1.44],[2.11,1.77],[2.29,1.97],[2.50,2.025],[3.03,2.035],[3.60,2.03],[4.09,2.025],[4.60,2.02],[4.86,1.98],[5.00,1.86],[5.08,1.61],[5.13,1.28]],
  cabin:cab(1.74,2.32,4.87,5.17,.84,.77,3.11,4.94,{paint:'#171719',cap:'#171719',flat:true,chrome:true,closed:true,margin:[.94,.75],round:.06,header:.22,drop:.06,pull:[.16,.035,-.02,-.045],low:.32}),seat:2.46,trimming:['#bc6135','#de9d55',true],
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.036*B(x,.36)*s(d/.22)*s((1.70-d)/.24);},
  sideWidth(d,y,{w,t,axles}){return w-.039*t*t+.025*B(d-axles[1][0],.48)*B(y-.49,.27);}}),
 'hundred-54528':P({front:.70,length:4.68,eye:.18,sill:.18,well:.52,shoulder:[.145,.09],
  body:[[0,.54,.52,.74],[.08,.62,.60,.86],[.27,.69,.73,.93],[.43,.78,.84,.98],[.70,.87,.96,.99],[.97,.92,.95,1.0],[1.20,.92,.96,.98],[1.47,.94,.99,.95],[1.81,.95,.99,.93],[2.15,.95,.995,.93],[2.46,.97,1.00,.93],[2.78,.99,1.05,.95],[3.15,1.015,1.10,.98],[3.48,1.025,1.14,1.025],[3.77,1.02,1.15,1.025],[4.06,.99,1.12,1.015],[4.35,.94,1.04,.96],[4.68,.90,.96,.92]],
  nose:[[.18,.04],[.28,.015],[.43,0],[.67,.03],[.84,.08]],tail:[[.22,.045],[.38,.01],[.64,0],[.86,.02]],sweep:[.095,.055],
  roof:[[1.44,.98],[1.61,1.20],[1.77,1.39],[1.98,1.52],[2.15,1.55],[2.41,1.55],[2.66,1.54],[2.84,1.47],[3.03,1.32],[3.17,1.08]],
  cabin:cab(1.40,1.96,2.72,3.24,.75,.58,2.50,2.88,{margin:[.89,.68],header:.15,round:.055,chrome:true,pull:[.14,.04,-.035,-.06],low:.23,solo:true}),seat:2.24,central:true,trimming:['#191b20','#3b3e42'],
  sideWidth(d,y,{w,t}){return w-.041*t*t+.025*B(y-.74,.09);},
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.032*B(x,.32)*s(d/.20)*s((1.40-d)/.25);}})
};
const cc={count:5,width:.031,lip:.027,twist:0,dish:.023,polished:true,bright:true,hub:true,taper:[1.20,.96,1.08,1.25],tone:'#c3c7c9',cap:'#d0d3d3'};
const narrow={...cc,count:5,holes:[.085,.025,.9],dish:.009};
export const wheels={
 'hundred-54511':{...cc,count:5,holes:[.08,.025,1],dish:.045,front:narrow},
 'hundred-54520':{...cc,count:8,holes:[.083,.0001,1],width:.003,dish:.010,front:{...cc,count:8,holes:[.083,.0001,1],width:.003,dish:.008}},
 'hundred-54521':{...cc,count:12,holes:[.079,.014,1],dish:.014},
 'hundred-54522':{...cc,count:16,lace:true,width:.0055,wall:[.012,.096],dish:.010},
 'hundred-54525':{...cc,count:5,width:.031,dish:.014},
 'hundred-54528':{...cc,count:10,lace:true,width:.012,dish:.041,front:{...cc,count:10,lace:true,width:.010,dish:.015}}
};
export function features(kit,{physical29687=false,physicalBelly28=false,physicalBds=false}={}){
 const {C,CHROME,METAL,GLASS,LENS,LIGHT,lin,steel,grid,range,tint,grille}=kit,tools=clubTools(kit),{shop,letters}=tools;
 const black=lin('#151719'),white=lin('#efeee4'),red=lin('#cf2527'),amber=lin('#e28c20'),chrome=lin('#deddd8'),wood=lin('#b97837'),woodDark=lin('#7c3822'),satin=C(.38,.045,.42),enamel=C(.25,.025,.72);
 const lamp=(ctx,x,y,r,rear=false,lift=.024)=>{const p=(rear?ctx.stern:ctx.prow)(x,y,lift);shop(ctx).lamp([p[0],p[1],p[2]-ctx.G.z0],[.045,0,rear?1:-1],r,{c:rear?red:white,m:rear?LIGHT:LENS,out:.010,bucket:.015});};
 const band=(ctx,f,rows,c,mat,lift=.018)=>{
  const rr=rows.flatMap((p,j)=>j?range(Math.max(1,Math.ceil(Math.abs(p[0]-rows[j-1][0])/(ctx.hero?.065:ctx.close?.12:ctx.hi?.22:.34))),t=>p.map((v,k)=>m(rows[j-1][k],v,t))).slice(1):[p]);
  grid(ctx.g,(f===ctx.stern?rr.reverse():rr).map(([x,a,b])=>range(ctx.hero?7:ctx.close?4:ctx.hi?3:2,t=>f(x,m(a,b,t),lift))),c,mat,true);
 };
 const rect=(ctx,f,x,y,w,h,c,mat,lift=.023)=>band(ctx,f,[[x-w/2,y-h/2,y+h/2],[x+w/2,y-h/2,y+h/2]],c,mat,lift);
 const seam=(ctx,a,b,y0,y1)=>ctx.line(ctx.side,[[a,y1],[a+.025,y0],[b-.025,y0],[b,y1]],.005,tint(ctx.paint,.21),satin,.007,true);
 const bumper=(ctx,d,w,y,h,back=false)=>ctx.g.loft([[d-(back?.04:.042),w*.87],[d,w],[d+(back?.028:.045),w*.93]].map(([dd,ww])=>({z:ctx.dz(dd),w:ww,bot:y-h/2,top:y+h/2,e:4.6})),{seg:ctx.hi?18:9,sub:1,c:chrome,m:CHROME});
 // Cut a true side trim polyline into separate runs around real openings. This
 // is done at authoring, not hidden with a shader; no thick chord over rubber.
 const trim=(ctx,path,width,c=chrome,mat=CHROME,lift=.016)=>{
  const circles=ctx.axles.map(([a,r],k)=>{const arch=ctx.S.arches?.[k];return [a,arch?r+arch[1]:r,Math.max(r,arch?.[0]??r+(ctx.S.clearance??.03))+width*1.4+.027];});
  for(let j=1;j<path.length;j++){
   const [d,y]=path[j-1],[e,z]=path[j],dx=e-d,dy=z-y,A=dx*dx+dy*dy;
   if(A<1e-8)continue;let ranges=[[0,1]];
   for(const [a,cy,R] of circles){const x=d-a,v=y-cy,bb=2*(x*dx+v*dy),cc=x*x+v*v-R*R,disc=bb*bb-4*A*cc;if(disc<=0)continue;
    const lo=(-bb-Math.sqrt(disc))/(2*A),hi=(-bb+Math.sqrt(disc))/(2*A);ranges=ranges.flatMap(([l,r])=>hi<=l||lo>=r?[[l,r]]:[[l,Math.min(lo,r)],[Math.max(hi,l),r]].filter(([l,r])=>r-l>1e-5));}
   for(const [l,r] of ranges)ctx.line(ctx.side,[[d+dx*l,y+dy*l],[d+dx*r,y+dy*r]],width,c,mat,lift,true);
  }
 };
 const springs=(ctx,ax,width,y)=>{const {rod,drum}=shop(ctx),{hi}=ctx;ctx.twin(()=>{
  rod([[.18,y,ax-.10],[width/2-.06,y,ax]],.030,steel,CHROME,hi?10:5);
  rod([[.20,y+.07,ax+.16],[width/2-.08,y+.01,ax]],.023,steel,CHROME,hi?8:5);
  drum([width/2-.12,y,ax],'x',[[.060,-.042],[.062,.027],[.045,.035],[.001,.043]],steel,CHROME,hi?14:7);
 });};
 const wheelie=(ctx,colour=steel)=>{const {G,g,hi,dz}=ctx,{box,rod,drum}=shop(ctx),a=ctx.S.front+G.WB,L=G.L;
  // Exposed twin wheelie bars and separate red parachute, anchored to chassis.
  ctx.twin(()=>{rod([[.31,.28,a+.14],[.20,.19,L+.10],[.15,.15,L+.36]],.020,colour,CHROME,hi?10:5);
   drum([.15,.15,L+.335],'x',[[.051,-.021],[.054,.024],[.036,.027],[.001,.028]],black,satin,hi?12:6);});
  box(0,.51,L-.015,.30,.205,.19,red,C(.52,.04,.28));
  if(hi){rod([[-.145,.51,L+.09],[0,.58,L+.09],[.145,.51,L+.09],[0,.44,L+.09],[-.145,.51,L+.09]],.008,lin('#70201e'),satin,5);}
 };
 const steering=(ctx,x,y,d,r=.115)=>{const {g,dz,hi,close}=ctx,{rod,drum}=shop(ctx);
  rod([[x,y-.24,d-.12],[x,y,d]],.018,steel,CHROME,hi?8:4);
  const n=g.n;
  drum([x,y,d],'z',[[r,-.010],[r,.009],[r*.75,.009],[r*.75,-.010]],black,satin,hi?24:10);
  rod([[x-r*.80,y,d],[x+r*.80,y,d]],.010,steel,CHROME,5);rod([[x,y-r*.80,d],[x,y,d]],.009,steel,CHROME,5);
  for(let k=n*17;k<g.n*17;k+=17){g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}
 };
 const bucket=(ctx,x,d,base,height=.46)=>{const {g,hi,dz}=ctx,{box,rod}=shop(ctx),c=lin('#242627');
  g.loft([[d-.23,.18,base,base+.08],[d-.12,.22,base,base+.10],[d+.09,.22,base,base+.13],[d+.19,.18,base+.01,base+height]].map(([d,w,b,t])=>({z:dz(d),x,w,bot:b,top:t,e:3.3})),{seg:hi?12:6,sub:1,c,m:C(.56,.04,.10)});
  if(hi)for(const sign of [-1,1])rod([[x+sign*.09,base+.09,d-.06],[x+sign*.09,base+height-.04,d+.20]],.010,lin('#ba2428'),C(.54),5);
 };
 const grille57=(ctx)=>{const {twin,prow,line,hi}=ctx;
  band(ctx,prow,[[-.86,.30,.66],[-.65,.29,.66],[0,.29,.67],[.65,.29,.66],[.86,.30,.66]],chrome,CHROME,.028);
  band(ctx,prow,[[-.66,.36,.55],[0,.35,.57],[.66,.36,.55]],black,grille,.052);
  twin(()=>{for(const y of [.37,.44,.51])line(prow,[[0,y],[.65,y]],.012,chrome,CHROME,.063,true);
   for(const x of [.77,.88])lamp(ctx,x,.59,x>.80?.038:.072,false,.063);
   for(let j=0;j<(hi?8:4);j++){const x=.08+j*(hi?.070:.14);line(prow,[[x,.36],[x,.54]],.006,steel,CHROME,.065,true);}
  });
 };
 const exposedBlower=(ctx,d,x=0,y=.88)=>{const {g,dz,hi}=ctx,{box,rod,drum}=shop(ctx);
  g.loft([[d-.26,.13,y-.15,y+.04],[d-.18,.19,y-.15,y+.10],[d+.15,.19,y-.15,y+.10],[d+.22,.13,y-.16,y+.03]].map(([d,w,b,t])=>({z:dz(d),x,w,bot:b,top:t,e:3.4})),{seg:hi?16:7,sub:1,c:steel,m:CHROME});
  box(x,y+.12,d,.28,.10,.33,steel,CHROME);
  for(const sign of [-1,1]){for(let j=0;j<(hi?4:2);j++){const z=d-.17+j*(hi?.115:.30);rod([[x+sign*.19,y+.01,z],[x+sign*.25,y-.08,z+.03],[x+sign*.28,y-.16,z+.10]],.018,steel,CHROME,hi?8:5);}}
  box(x,y+.18,d,.25,.085,.30,steel,CHROME);
  for(let i=-1;i<=1;i++)drum([x+i*.075,y+.19,d-.153],'z',[[.038,0],[.038,-.018],[.027,-.019],[.001,-.016]],black,grille,hi?12:6);
 };
 return{
 'hundred-54511'(ctx){const {g,hi,twin,side,prow,stern,bonnet,line,dz}=ctx,{rod,box}=shop(ctx);
  // The confirmed Snake tool's front/tail and side chrome shape, white edition
  // uses its own number panels, red rear chute and exact white flame layout.
  band(ctx,prow,[[-.76,.36,.62],[-.32,.36,.65],[0,.37,.64],[.32,.36,.65],[.76,.36,.62]],black,grille,.021);
  bumper(ctx,.055,.75,.27,.12);bumper(ctx,4.63,.73,.29,.10,true);
  twin(()=>{lamp(ctx,.59,.53,.077);lamp(ctx,.73,.53,.068);trim(ctx,[[.15,.78],[1.12,.82],[1.43,.84],[2.87,.88],[4.45,.86]],.009);
   rect(ctx,stern,.55,.555,.30,.145,black,satin,.022);for(let i=0;i<3;i++)line(stern,[[.43,.514+i*.034],[.68,.514+i*.034]],.012,red,LIGHT,.035,true);
   rod([[.87,.43,1.82],[.96,.43,2.10]],.021,black,satin,hi?8:5);
  });
  // Distinct low forward scoop, physically open chrome inlet appears through
  // the shell. The shell lifts with its rim, the visible inlet stays behind.
  g.loft([[1.04,.16,.89,.93],[1.20,.19,.91,.97],[1.42,.14,.90,.94]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:4.5})),{seg:hi?12:6,sub:1,c:ctx.paint,m:ctx.PAINT});
  ctx.frame=g.i.length;
  if(!ctx.hero){wheelie(ctx);box(0,.94,1.23,.145,.065,.14,steel,CHROME);bucket(ctx,0,ctx.S.seat,.33,.48);steering(ctx,0,.71,ctx.S.seat-.35,.117);}
 },
 'hundred-54520'(ctx){const {g,G,S,hi,twin,paint,PAINT,dz,line,side}=ctx,{rod,box,drum}=shop(ctx);
  // Entire belly tank sits between exposed wheels, with real silver axles.
  springs(ctx,S.front,G.trackF,G.rF);springs(ctx,S.front+G.WB,G.trackR,G.rR);
  twin(()=>{rod([[.22,.28,.48],[.50,.30,.79],[.54,.31,1.34],[.54,.32,2.72],[.43,.31,3.38]],.044,steel,CHROME,hi?10:5);
   for(let j=0;j<3;j++)drum([.32+j*.066,.35,.81],'x',[[.045,-.004],[.045,.014],[.024,.014],[.001,.014]],black,grille,hi?12:6);
   rod([[.33,.38,2.44],[.50,.35,2.78],[.49,.34,3.25]],.041,steel,CHROME,hi?10:5);
   if(hi)for(let i=0;i<12;i++)line(side,[[2.02+i*.106,.42],[2.02+i*.106,.52]],.007,black,satin,.008,true);
  });
  // Smooth solids on both axle wheel faces; real photographs show no open spokes. The
  // almost-zero holes of the core geometry still create wheel-spin flags.
  const d0=.95,d1=1.89,cx=.0;
  bucket(ctx,cx,1.53,.72,.26);steering(ctx,cx,.96,1.24,.085);
  const bubble=(t,a)=>{const k=Math.sin(Math.PI*t),ang=Math.PI*a;if(physicalBelly28){const w=.14+.22*Math.sin(Math.PI*.53*t);return [cx+w*Math.cos(ang),.735+.30*t*Math.sin(ang),dz(m(d0,d1,t))];}return [cx+.36*k**.65*Math.cos(ang),.735+.56*k**.78*Math.sin(ang),dz(m(d0,d1,t))];};
  grid(g,range(hi?20:9,t=>range(hi?18:8,a=>bubble(t,a))),lin('#bfc9c5'),GLASS,true);
  twin(()=>rod(range(hi?16:6,t=>{const p=bubble(t,0);return [p[0],p[1],p[2]-G.z0];}),.009,steel,CHROME,hi?6:4));
  // Tiny actual silver rear vertical stopper/rib.
  rod([[0,.36,3.99],[0,.55,4.01]],.026,steel,CHROME,hi?9:5);
  // Small rear red marker integrated at center.
  drum([0,.47,4.035],'z',[[.022,0],[.022,.012],[.001,.013]],red,LIGHT,hi?10:5);
 },
 'hundred-54521'(ctx){const {g,twin,hi,side,prow,stern,bonnet,line,paint,PAINT,dz}=ctx,{rod,drum}=shop(ctx);
  grille57(ctx);bumper(ctx,.06,.87,.24,.11);bumper(ctx,5.26,.90,.29,.10,true);
  twin(()=>{lamp(ctx,.76,.765,.087);rect(ctx,prow,.72,.27,.14,.050,amber,LENS,.040);
   seam(ctx,1.86,3.23,.29,.93);trim(ctx,[[3.00,.86],[3.19,.86]],.010);
   // Slab-sided 150 pillared sedan's long side wedge. Thin chrome edge remains
   // above rear arch crest, or is clipped where the photo skirt hides the tyre.
   trim(ctx,[[2.95,.83],[3.33,.78],[3.88,.68],[4.70,.70],[5.24,.74]],.013);
   trim(ctx,[[3.29,.59],[4.28,.61],[5.26,.67]],.012);
   line(bonnet,[[.54,.33],[1.16,.30]],.020,chrome,CHROME,.017,true);
   // Actual integral tail fin is slim, not a separate tall spoiler.
   g.loft([[4.05,.89,.021,1.02,1.05],[4.35,.91,.035,1.01,1.14],[4.66,.92,.035,1.01,1.20],[4.93,.91,.028,.99,1.22],[5.22,.86,.016,.98,1.16]].map(([d,x,w,b,t])=>({z:dz(d),x,w,bot:b,top:t,e:2.6})),{seg:hi?12:5,sub:1,c:ctx.paint,m:PAINT});
   rect(ctx,stern,.76,.67,.14,.19,chrome,CHROME,.036);lamp(ctx,.76,.67,.055,true,.047);
  });
  line(bonnet,[[.23,-.11],[.32,0],[.23,.11]],.007,chrome,CHROME,.017,true);
  rect(ctx,stern,0,.48,.28,.13,black,satin,.027);
 },
 'hundred-54522'(ctx){const {g,G,S,twin,hi,side,prow,stern,bonnet,line,dz}=ctx,{box,rod,drum}=shop(ctx);
  // Upper/lower split waterfall grille follows rounded '40 Ford nose.
  band(ctx,prow,[[-.40,.31,.57],[-.26,.28,.63],[0,.27,.67],[.26,.28,.63],[.40,.31,.57]],black,grille,.019);
  twin(()=>{for(let j=0;j<(hi?8:4);j++){const x=.025+j*(hi?.048:.094);line(prow,[[x,.30],[x,.60-.08*(x/.40)**2]],.013,chrome,CHROME,.042,true);}
   lamp(ctx,.66,.72,.084);seam(ctx,1.83,3.18,.29,.90);
   trim(ctx,[[2.82,.84],[3.01,.84]],.012);
   // Rounded running boards stop clear of front/rear rubber.
   const [[af,rf],[ar,rr]]=ctx.axles;rod([[.76,.23,af+rf+.08],[.84,.22,2.10],[.88,.22,ar-rr-.10]],.055,black,satin,hi?8:5);
   lamp(ctx,.49,.42,.044,true);
   // The seats are open, not covered by a generic cabin roof.
   box(.30,.43,2.42,.50,.20,.47,white,enamel);box(.30,.65,2.67,.48,.34,.13,red,enamel);
   box(.30,.61,2.58,.39,.16,.10,white,enamel);rod([[.07,.42,2.18],[.07,.49,2.62]],.015,chrome,CHROME,6);
  });
  bumper(ctx,.09,.77,.25,.10);bumper(ctx,4.71,.60,.26,.09,true);
  box(0,.80,1.92,1.15,.14,.18,black,satin);
  steering(ctx,-.37,1.01,2.02,.127);
  // Split windshield's center pillar follows real top/bottom posts.
  rod([[0,.90,1.72],[0,1.67,1.99]],.013,lin('#89928e'),C(.40,.05,.50),hi?8:4);
 },
 'hundred-54525'(ctx){const {g,G,S,hi,twin,side,prow,stern,bonnet,pane,rail,screen,line,dz}=ctx,{rod,box,drum}=shop(ctx);
  if(!physical29687)band(ctx,prow,[[-.69,.24,.71],[-.42,.22,.73],[0,.22,.75],[.42,.22,.73],[.69,.24,.71]],white,enamel,.009);
  band(ctx,prow,[[-.71,.39,.62],[-.40,.40,.64],[0,.40,.64],[.40,.40,.64],[.71,.39,.62]],black,grille,.016);
  twin(()=>{for(let j=0;j<4;j++)line(prow,[[.025,.43+j*.049],[.67,.43+j*.043]],.017,chrome,CHROME,.037,true);
   lamp(ctx,.72,.72,.083);rect(ctx,prow,.74,.45,.056,.048,amber,LENS,.030);
   // Wood frame at lower panels: narrow raised strips, outer paint artwork supplies wood-grain blocks.
   const strips=[1.70,2.54,3.40,4.81,5.10];
   for(const d of strips)line(side,[[d,.32],[d,1.03]],.015,wood,enamel,.013,true);
   for(const y of [.36,.66,1.015])trim(ctx,[[1.71,y],[5.02,y]],.018,wood,enamel,.013);
   trim(ctx,[[2.37,.94],[2.49,.94]],.012);trim(ctx,[[3.20,.94],[3.32,.94]],.012);
   // Distinct separate rounded fenders recover the black lower section and keep
   // the wooden door panels off front/rear actual apertures.
   for(const [ax,r] of ctx.axles){const a=(t)=>{const th=m(0,Math.PI,t),d=ax+(r+.031)*Math.cos(th),y=r+(r+.031)*Math.sin(th);return side(d,Math.max(.18,y),.018);};grid(g,range(hi?28:12,t=>{const p=a(t);return [p,[p[0]-.015,p[1]+.03,p[2]]];}),physical29687?ctx.paint:black,physical29687?ctx.PAINT:enamel,true);}
   if(physical29687)line(side,[[.13,.70],[1.53,.71]],.014,chrome,CHROME,.021,true);
   trim(ctx,[[3.62,.56],[3.82,.67],[4.10,.69],[4.36,.59],[4.60,.43]],.011);
  });
  bumper(ctx,.10,.80,.245,.10);bumper(ctx,5.14,.87,.24,.08,true);
  // Slab wagon has three bounded generally rectangular side glass panels,
  // and stained wood framework, not an all-glass greenhouse.
  if(pane&&rail){twin(()=>{
   const a=1.90,b=5.10,windows=[[2.03,2.54,1.25,1.76],[2.70,3.36,1.22,1.77],[3.54,4.89,1.23,1.76]];
   const ds=[...range(ctx.close?42:hi?28:16,t=>m(a,b,t)),...windows.flatMap(w=>[w[0]-.012,w[0],w[1],w[1]+.012])].sort((a,b)=>a-b);
   const lower=d=>bonnet(d,S.cabin.base)[1]-.018,upper=d=>Math.max(lower(d)+.001,rail(d)[1]-.012);
   for(let j=0;j<2;j++)grid(g,ds.map(d=>{const lo=lower(d),up=upper(d),w=windows.find(w=>d>=w[0]&&d<=w[1]);let p=lo,q=up;if(w){if(!j)q=Math.min(up,w[2]);else p=Math.max(lo,w[3]);}else if(j)p=up-.001;return range(ctx.close?3:ctx.hi?2:1,t=>{const r=pane(d,m(p,q,t));r[0]+=.010;return r;});}),wood,enamel,true);
   // Fixed black roof cap remains over the wood belt.
   grid(g,range(ctx.close?30:hi?18:10,t=>{const d=m(a,b,t),y=upper(d);return [Math.max(lower(d),y-.12),y+.005].map(yy=>{const p=pane(d,yy);p[0]+=.013;return p;});}),black,enamel,true);
  });}
  // Rear dark chrome-edged split windows on framed wood back. In exact physical
  // rear view the spare masks the middle, separate left tail lamp hangs low.
  if(screen){const R=(t,u,l=0)=>{const p=screen(2,t,u);return [p[0],p[1]+.004,p[2]+l];};
   twin(()=>{grid(g,range(hi?14:6,t=>range(hi?12:5,u=>R(m(.20,.97,t),u,.014))),wood,enamel,true);
    grid(g,range(hi?9:4,t=>range(hi?8:3,u=>R(m(.40,.73,t),m(.06,.83,u),.024))),lin('#35251e'),GLASS,true);
   });}
  band(ctx,stern,[[-.83,.26,1.05],[0,.26,1.05],[.83,.26,1.05]],wood,enamel,.024);
  for(const x of [-.76,.76])rect(ctx,stern,x,.48,.10,.055,chrome,CHROME,.04);
  rect(ctx,stern,-.64,.31,.21,.095,chrome,CHROME,.045);lamp(ctx,-.66,.43,.038,true,.054);
  // Full matching spare, tyre and its chrome five-spoke face attached to tail.
  if(!physical29687){const [x,y,d]=[0,.60,5.30],r=.275;
  drum([x,y,d],'z',[[.185,-.085],[r-.02,-.085],[r,-.059],[r,.055],[r-.017,.08],[.185,.08]],black,kit.RUBBER,hi?36:16);
  drum([x,y,d],'z',[[.181,.082],[.165,.09],[.147,.07],[.001,.06]],steel,CHROME,hi?28:12);
  for(let i=0;i<5;i++){const q=i*Math.PI*2/5;rod([[.035*Math.sin(q),y+.035*Math.cos(q),d+.09],[.155*Math.sin(q),y+.155*Math.cos(q),d+.083]],.018,chrome,CHROME,hi?8:4);}
  drum([0,y,d],'z',[[.05,.07],[.05,.09],[.001,.095]],steel,CHROME,hi?16:8);}
 },
 'hundred-54528'(ctx){const {g,G,S,paint,PAINT,hi,twin,side,prow,stern,bonnet,line,dz}=ctx,{box,rod,drum}=shop(ctx);
  // Exact highly customized drag nose has blank painted widened fenders and
  // brushed central spear; don't add stock road car headlamps.
  band(ctx,prow,[[-.13,.27,.68],[0,.26,.72],[.13,.27,.68]],chrome,CHROME,.028);
  twin(()=>{seam(ctx,1.49,2.68,.30,.92);trim(ctx,[[2.39,.85],[2.55,.85]],.010);
   trim(ctx,[[1.52,.29],[2.65,.29]],.021);
  });
  // Fixed visible silver blower and headers emerge from the exact cover.
  // The documented removable cover is not a proven hinged panel.
  if(physicalBds)ctx.bdsClipEnd=g.i.length;
  rect(ctx,bonnet,1.08,0,.47,.36,black,satin,.015);exposedBlower(ctx,1.10,0,.91);bucket(ctx,0,2.24,.49,.54);steering(ctx,0,.92,1.88,.11);
  // Large squared black wing with blue surround above rear chassis.
  twin(()=>{box(.86,1.10,4.24,.10,.26,.52,physicalBds?white:paint,physicalBds?enamel:PAINT);box(.84,1.31,4.24,.09,.13,.79,physicalBds?white:paint,physicalBds?enamel:PAINT);});
  g.loft([[3.94,.85,1.24,1.30],[4.24,.89,1.27,1.36],[4.61,.87,1.29,1.40]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:6})),{seg:hi?18:8,sub:1,c:physicalBds?white:black,m:C(.31,.03,.62)});
  if(hi&&!physicalBds)letters(g,(x,y,l)=>[x,1.374+l,dz(4.25+y)],'HOT WHEELS',0,0,.84,.09,lin('#e6ae25'),enamel,{pen:.08});
  band(ctx,stern,[[-.84,.44,.87],[0,.44,.87],[.84,.44,.87]],white,enamel,.045);
  twin(()=>{for(let y=.47;y<=.79;y+=.08)for(let x=.45;x<=.75;x+=.075)rect(ctx,stern,x,y,.056,.040,lin('#cacbca'),enamel,.052);});
  twin(()=>rect(ctx,stern,.30,.64,.26,.28,steel,CHROME,.063));
  // Long blue wheelie extension is static and counted in the model's dimensions.
  g.loft([[4.57,.29,.22,.41],[4.82,.24,.20,.39],[5.13,.11,.15,.23],[5.33,.04,.13,.18]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:4})),{seg:hi?15:7,sub:1,c:physicalBds?black:paint,m:physicalBds?satin:PAINT});
  drum([0,.145,5.31],'x',[[.045,-.045],[.047,.04],[.025,.041],[.001,.041]],black,satin,hi?12:6);
 }
 };
}
export function openers(kit,{carve,lid,tools,each},{physical29687=false}={}){
 const {C,CHROME,METAL,black,steel,lin,tint,pair}=kit,shop=clubTools(kit);
 const satin=C(.43,.04,.42),cast=C(.34,.65,.25),grey=lin('#3d4144'),dark=lin('#161719');
 const motor=(ctx,d,y,col='#b64c22')=>{const {box,rod,drum}=tools(ctx);
  box(0,y,d,.45,.21,.59,lin(col),cast);
  pair(ctx.g,()=>{box(.22,y+.10,d,.22,.105,.49,steel,CHROME);for(let j=0;j<(ctx.hi?5:3);j++)box(.22,y+.161,d-.20+j*(ctx.hi?.094:.17),.20,.009,.022,grey,satin);
   for(let j=0;j<4;j++)rod([[.19,y+.02,d-.22+j*.125],[.32,y-.08,d-.16+j*.125],[.32,y-.13,d-.10+j*.125]],.020,steel,CHROME,6);
  });
  box(0,y+.15,d,.26,.09,.37,grey,satin);drum([0,y+.205,d],'y',[[.14,-.015],[.14,.03],[.125,.040],[.001,.042]],steel,CHROME,20);
 };
 const bay=(ctx,w,lo,hi,y)=>{const {box,rod}=tools(ctx),{g,paint,PAINT}=ctx;
  pair(g,()=>{box(w,y-.19,(lo+hi)/2,.105,.38,hi-lo,paint,PAINT);box(w+.062,y-.02,(lo+hi)/2,.215,.050,hi-lo,paint,PAINT);});
  box(0,y-.10,lo+.07,w*1.87,.29,.085,black,satin);if(ctx.hi)for(let j=0;j<7;j++)box(-w+.12+j*w*.22,y-.11,lo+.02,.012,.24,.025,steel,METAL);
 };
 return{
 'hundred-54511'(ctx,parts){const {g,G,S,paint,PAINT,dz}=ctx,hinge=[7,0,.34,S.length-.18],{box,rod,drum}=tools(ctx);
  // Verified same 74-mm 17824 tool: whole shell rear-pivots, wheels, chassis,
  // driver and motor remain. The exterior red parachute is a different release.
  carve(ctx,[{pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.54&&Math.abs(y-S.floor(d))<.035&&d>.07&&d<G.L-.07},
   {pick:(c,t)=>t<parts.cabin,hinge,back:r=>r[12]>.84?[.010,tint(paint,.55),C(.40,.06,.58)]:null},
   {pick:(c,t)=>t>=parts.cabin&&t<parts.interior,hinge},
   {pick:(c,t)=>t>=parts.features&&t<(ctx.frame??Infinity),hinge}],kit);
  const ax=S.front+G.WB,engineD=S.front+.82;
  pair(g,()=>{rod([[.30,.22,.12],[.36,.23,1.0],[.43,.27,2.3],[.47,.34,ax],[.39,.34,G.L-.15]],.034,grey,METAL,8);
   rod([[.14,G.rF,S.front],[G.trackF/2-.06,G.rF,S.front]],.026,steel,METAL,8);
   rod([[.14,G.rR,ax],[G.trackR/2-.15,G.rR,ax]],.047,grey,METAL,8);
   for(let i=0;i<4;i++){const d=engineD-.25+i*.15;rod([[.25,.64,d],[.43,.58,d+.08],[.53,.40,d+.14],[.55,.23,d+.19]],.020,steel,CHROME,10);}
   rod([[.42,.27,2.28],[.42,.33,ax],[.36,.38,G.L-.12]],.021,steel,METAL,9);
  });
  box(0,.23,S.seat,.84,.065,1.25,dark,C(.47,.08,.44));
  box(0,.29,S.seat,.37,.08,.44,grey,METAL);
  const seat=lin('#222427'),seatMat=C(.48,.04,.30);
  g.loft([[S.seat-.26,.18,.33,.44],[S.seat-.18,.24,.33,.46],[S.seat+.15,.24,.33,.46],[S.seat+.24,.20,.34,.52],[S.seat+.29,.18,.45,.81],[S.seat+.35,.16,.56,.85]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.2})),{seg:16,sub:1,c:seat,m:seatMat});
  for(const x of [-.105,.105])rod([[x,.45,S.seat-.09],[x,.57,S.seat+.20],[x,.78,S.seat+.29]],.013,lin('#e01e26'),C(.6),7);
  rod([[0,.43,S.seat-.6],[0,.70,S.seat-.36]],.016,steel,CHROME,8);
  const wheelAt=g.n;
  g.tube(kit.range(28,t=>[.117*Math.cos(2*Math.PI*t),.71+.117*Math.sin(2*Math.PI*t),dz(S.seat-.35+.034*Math.sin(2*Math.PI*t))]),.013,.013,{sides:6,c:dark,m:seatMat,up:[0,0,1]});
  rod([[-.11,.71,S.seat-.35],[.11,.71,S.seat-.35]],.008,steel,CHROME,6);
  for(let k=wheelAt*17;k<g.n*17;k+=17){g.v[k+13]=0;g.v[k+14]=.71;g.v[k+15]=dz(S.seat-.35);g.v[k+16]=3;}
  blownV8(kit,ctx,shop,{D:engineD,Y:.54,leads:[.009,.009,.009],belt:true});
  box(0,.755,engineD,.25,.085,.32,steel,CHROME);box(0,.75,engineD-.173,.19,.047,.017,dark,C(.65));box(0,.94,1.23,.145,.065,.14,steel,CHROME);
  box(0,.43,.48,.65,.35,.07,dark,METAL);
  pair(g,()=>{rod([[.31,.28,ax+.14],[.20,.19,G.L+.10],[.15,.15,G.L+.36]],.020,steel,CHROME,10);drum([.15,.15,G.L+.335],'x',[[.051,-.021],[.054,.024],[.036,.027],[.001,.028]],black,satin,12);});
  box(0,.51,G.L-.015,.30,.205,.19,lin('#cf2527'),C(.52,.04,.28));
  rod([[-.145,.51,G.L+.09],[0,.58,G.L+.09],[.145,.51,G.L+.09],[0,.44,G.L+.09],[-.145,.51,G.L+.09]],.008,lin('#70201e'),satin,5);
 },
 'hundred-54521'(ctx,parts){lid(ctx,parts,{outline:[[0,.09],[.72,.13],[.78,1.62],[.68,1.76],[0,1.79]],hinge:[7,0,.97,1.78],floor:.31,narrow:.62,depth:.12});bay(ctx,.65,.44,1.43,.77);motor(ctx,.94,.55,'#df632a');},
 'hundred-54522'(ctx,parts){lid(ctx,parts,{outline:[[0,.10],[.53,.15],[.62,1.30],[.53,1.56],[0,1.61]],hinge:[7,0,.91,1.59],floor:.30,narrow:.48,depth:.12});bay(ctx,.51,.38,1.21,.80);motor(ctx,.82,.52,'#bf422b');},
 'hundred-54525'(ctx,parts){lid(ctx,parts,{outline:[[0,.10],[.54,.15],[.68,1.50],[.57,1.67],[0,1.70]],hinge:[7,0,1,1.69],floor:.32,narrow:.56,depth:.13});bay(ctx,.57,.40,1.37,.76);motor(ctx,.87,.57,physical29687?'#c9c8c4':'#df9623');}
 };
}
export const pack={shapes,wheels,features,openers};
