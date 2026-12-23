// Original hand-built, reference-photo-based geometry for Series 3 redemption toys.
// Every body has its own station profile, proportions and details; no downloaded meshes.
import {clubTools} from './roadclub.js?v=5';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t;
const CUTF=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,.97,1],[0,.08,.16,.28,.42,.56,.70,.83,.92,1]];
const bump=(v,w)=>Math.exp(-((v/w)**2));
const base={ownDoors:true,fairing:.10,crisp:.012,fan:24,clearance:.032,cuts:CUTF};
const coupe=({length,front,body,roof,cabin,nose,tail,flare=[.025,.63,.76],shoulder=[.065,.06],sill=.13,...o})=>({...base,length,front,body,roof,cabin,nose,tail,flare,shoulder,sill,sweep:[.16,.085],...o});
export const shapes={
 'nft-hnv32':coupe({length:4.80,front:.87,crown:-.08,shoulder:[.09,.08],flare:[.045,.68,.80],
  body:[[0,.648,.705,.819],[.16,.723,.779,.893],[.43,.776,.850,.943],[.99,.830,.903,.963],[1.48,.905,.911,.948],[1.76,.935,.931,.919],[2.19,.913,.920,.919],[2.66,.907,.930,.922],[3.18,.936,.966,.955],[3.77,.972,1.006,.980],[4.19,.939,.986,.960],[4.57,.943,.963,.913],[4.8,.918,.930,.882]],
  nose:[[.115,.095],[.25,.017],[.40,0],[.52,.027],[.65,.007],[.705,.058]],tail:[[.13,.235],[.31,.14],[.48,.032],[.64,.008],[.84,.00],[.93,.033]],
  roof:[[1.82,.98],[2.0,1.14],[2.31,1.285],[2.54,1.302],[2.79,0],[3.04,1.285],[3.36,1.18],[3.78,.986]],
  cabin:{a:1.68,b:2.35,c:2.99,d:3.87,base:.758,roof:.57,door:2.94,quarter:3.47,crown:.03,round:.095,margin:[.91,.77]},shoulderAt(d){const mid=s((d-1.35)/.38)*(1-s((d-3.18)/.40));return [.093-.044*mid,.082-.035*mid];},sideWidth(d,y,{w,t}){return w-.024*t*t-.026*s((d-1.38)/.45)*(1-s((d-3.18)/.40))*bump(y-.38,.18);},seat:2.69,trimming:['#1d2023','#1a1c20'],floor:()=>.13,
  bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f)+.024*s((d-.2)/.4)*s((1.55-d)/.35)*(1-s((x-.27)/.20));}
 }),
 'nft-hnv35':coupe({length:4.76,front:.94,eye:.26,shoulder:[.075,.060],flare:[0,.55,.6],sill:.13,well:.105,fan:8,
  body:[[0,.32,.31,.22],[.28,.33,.32,.27],[.65,.40,.37,.295],[.98,.45,.41,.32],[1.38,.54,.50,.38],[1.75,.57,.56,.57],[2.14,.60,.58,.69],[2.64,.67,.61,.70],[3.13,.67,.62,.55],[3.45,.61,.56,.41],[3.74,.57,.51,.36],[4.11,.52,.48,.43],[4.51,.56,.53,.58],[4.76,.58,.55,.56]],
  nose:[[.125,.03],[.16,.0],[.185,.03]],tail:[[.15,.02],[.24,0],[.34,.005],[.4,.035]],sweep:[.04,.04],
  roof:[[1.65,.57],[1.90,.67],[2.14,.77],[2.34,.81],[2.55,.80],[2.76,.75],[3.0,.69],[3.30,.62]],
  cabin:{a:1.58,b:2.30,c:2.60,d:3.30,base:.32,roof:.20,door:2.65,quarter:2.78,crown:.021,round:.060,closed:true,solo:true,margin:[.92,.65],frit:.68},seat:2.27,
  arches:[[.06,-.20,0,1],[.06,-.20,0,1]],floor:d=>Math.max(.12,.23*(1-s((d-.15)/.65)),.40*s((d-4.10)/.52)),hem:d=>Math.max(.13,.25*(1-s((d-.15)/.65)),.46*s((d-4.08)/.60)),sideWidth(d,y,{w,t}){return w-.027*t*t;}
 }),
 'nft-hnv33':coupe({length:4.28,front:.39,shoulder:[.045,.042],flare:[0,.5,.6],sill:.155,well:.10,fan:8,eye:.20,sidewall:[.055,.055],
  body:[[0,.33,.32,.25],[.10,.43,.42,.30],[.25,.56,.54,.35],[.39,.64,.60,.41],[.65,.79,.72,.49],[.90,.90,.80,.53],[1.18,.98,.86,.57],[1.50,1.04,.91,.58],[1.80,1.08,.94,.60],[2.10,1.13,.98,.61],[2.42,1.16,1.02,.60],[2.66,1.02,.91,.57],[2.86,.82,.74,.49],[3.12,.68,.60,.39],[3.45,.53,.47,.31],[3.70,.46,.42,.25],[4.0,.39,.35,.24],[4.28,.28,.27,.24]],
  nose:[[.155,.04],[.22,.0],[.30,.035]],tail:[[.15,.04],[.22,.005],[.31,.013]],sweep:[.075,.055],
  roof:[[.95,.95],[1.25,1.10],[1.48,1.18],[1.76,1.24],[2.04,1.32],[2.29,1.40],[2.50,1.49],[2.58,1.52],[2.65,1.52],[2.80,1.44],[3.05,1.27],[3.23,1.02],[3.32,.77]],
  cabin:{a:.89,b:1.47,c:2.53,d:3.32,base:.54,roof:.29,door:2.15,quarter:2.35,crown:.015,round:.025,closed:true,solo:true,margin:[.89,.65],frit:.7},seat:1.95,trimming:['#e34e26','#e34e26'],
  arches:[[.06,-.20,0,1],[.06,-.20,0,1]],floor:()=>.155,hem:()=>.155,sideWidth(d,y,{w,t}){return w-.032*t*t+.006*Math.sin(t*3.14)+.026*bump(y-.66,.08);}
 }),
 'nft-hnv34':coupe({length:4.47,front:.86,shoulder:[.126,.092],flare:[.01,.60,.71],sill:.12,
  body:[[0,.435,.485,.774],[.10,.500,.581,.860],[.38,.575,.675,.937],[.65,.635,.748,.958],[.90,.691,.805,.968],[1.20,.749,.819,.953],[1.52,.768,.803,.936],[1.80,.773,.797,.929],[2.30,.786,.801,.938],[2.73,.804,.822,.952],[3.20,.831,.864,.979],[3.53,.844,.883,.986],[3.93,.817,.840,.960],[4.28,.748,.779,.904],[4.47,.705,.746,.878]],
  nose:[[.12,.06],[.235,.0],[.32,.032],[.47,.01],[.55,.043]],tail:[[.15,.18],[.28,.060],[.48,.003],[.59,.004],[.74,.026]],
  roof:[[1.4,.84],[1.63,.98],[1.89,1.11],[2.12,1.185],[2.35,1.20],[2.57,1.205],[2.78,1.185],[2.99,1.13],[3.25,1.05],[3.55,.95],[3.77,.89]],
  cabin:{a:1.28,b:2.09,c:2.78,d:3.88,base:.709,roof:.538,door:2.60,quarter:2.79,crown:.026,round:.11,closed:true,cap:'#131419',margin:[.92,.68],pull:[.25,.16,-.025,-.02],pillarless:true},seat:2.36,
  bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f)-.021*Math.exp(-(((x-.42)/.11)**2))*s((d-.13)/.3)*s((1.25-d)/.3);},
  shoulderAt(d){const f=s(d/.35)*(1-s((d-1.16)/.45)),r=s((d-3.10)/.38)*(1-s((d-4.15)/.35));return [.085+.065*f+.07*r,.065+.045*f+.05*r];},sideWidth(d,y,{w,t}){return w-.032*t*t-.067*s((d-1.43)/.38)*s((3.29-d)/.4)*bump(y-.43,.19);}
 }),
 'nft-hnv36':coupe({length:5.0,front:1.02,shoulder:[.08,.065],flare:[.045,.66,.77],sill:.17,sidewall:[.005,.033],
  body:[[0,.646,.660,.797],[.12,.720,.728,.866],[.46,.784,.812,.905],[1.04,.849,.867,.932],[1.46,.873,.873,.916],[1.84,.890,.888,.896],[2.24,.886,.887,.886],[2.64,.885,.903,.893],[3.08,.913,.949,.917],[3.78,.947,.985,.932],[4.21,.925,.944,.921],[4.63,.879,.906,.885],[5.00,.850,.880,.851]],
  nose:[[.17,.14],[.31,.043],[.49,0],[.58,.00],[.66,.068]],tail:[[.19,.16],[.39,.05],[.56,0],[.76,.006],[.88,.042]],
  roof:[[1.99,.93],[2.20,1.08],[2.43,1.213],[2.61,1.25],[2.90,1.25],[3.19,1.225],[3.55,1.13],[3.82,1.002],[4.05,.945]],
  cabin:{a:1.83,b:2.43,c:3.16,d:4.13,base:.714,roof:.548,door:2.99,quarter:3.56,crown:.025,round:.075,cap:'#202127',margin:[.91,.82],chrome:true},shoulderAt(d){const f=s(d/.34)*(1-s((d-1.26)/.4)),r=s((d-3.12)/.35)*(1-s((d-4.60)/.40));return [.070+.025*f+.037*r,.054+.029*f+.032*r];},sideWidth(d,y,{w,t}){const mid=s((d-1.5)/.4)*(1-s((d-3.20)/.35));return w-.028*t*t-.032*mid*bump(y-.48,.16)+.010*bump(y-.66,.09);},seat:2.8,trimming:['#c8b49b','#3d312f'],
  bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f)+.013*s((d-.2)/.4)*s((1.80-d)/.4)*(1-s((x-.17)/.22));}
 })
};
export const wheels={
 'nft-hnv32':{twist:0,count:10,width:.010,lip:.014,dish:.024,polished:true,hub:true,caliper:'#676a6d'},
 'nft-hnv35':{twist:0,count:8,width:.019,lip:.022,dish:.04,matt:true,cap:'#23242a',caliper:'#282828'},
 'nft-hnv33':{twist:0,count:6,width:.031,lip:.018,dish:.045,hub:true,caliper:'#303030'},
 'nft-hnv34':{twist:0,count:5,width:.035,lip:.014,dish:.03,matt:true,cap:'#33363a',caliper:'#27272a'},
 'nft-hnv36':{twist:0,count:5,width:.035,lip:.03,dish:.038,polished:true,hub:true,caliper:'#54565a'}
};
function features(kit){
 const {C,LENS,LIGHT,CARBON,METAL,CHROME,GLASS,grid,range,lin,steel}=kit;
 const {shop,letters}=clubTools(kit);
 const black=lin('#0c0d11'),dark=lin('#24252b'),white=lin('#edeceb'),red=lin('#ca1f28'),orange=lin('#e34f29'),amber=lin('#ef9c27'),silver=lin('#bfc5cc'),satin=C(.32,.08,.43),print=C(.24,.03,.72),gloss=C(.19,.04,.9),whiteLamp=lin('#dbe5ef');
 const plate=(ctx,pts,c,m=print)=>grid(ctx.g,[pts.slice(0,2),pts.slice(2)],c,m);
 // Closed, faceted solid mouldings using explicitly authored transverse rings:
 // [station, inner lateral, outer lateral, lower elevation, upper elevation].
 // No shared body template; the loft follows the photographed pod/wing mold.
 const sculpt=(ctx,sections,c,mat,edge=.03)=>{
  const {g,dz}=ctx,ring=([d,a,b,l,h])=>[[a+edge,l],[b-edge,l],[b,l+edge],[b,h-edge],[b-edge,h],[a+edge,h],[a,h-edge],[a,l+edge],[a+edge,l]].map(([x,y])=>[x,y,dz(d)]);
  const rs=sections.map(ring);grid(g,rs,c,mat);
  for(const j of [0,rs.length-1]){const q=rs[j],r=q.slice(0,-1),center=r.reduce((v,p)=>v.map((a,i)=>a+p[i]/r.length),[0,0,0]);grid(g,[r.concat([r[0]]),Array.from({length:r.length+1},()=>center)],c,mat,j===0);}
 };

 const common=(ctx,{split=.12,wing=0,mirror=1.5,hood=0}={})=>{
  const {g,G,hero,hi,far,paint,PAINT,dz,side,front,rear,bonnet,line,twin}=ctx,{rod}=shop(ctx);
  twin(()=>{
   grid(g,[[0,-.055],[.64,-.04],[.91,.18],[.976,.44]].map(([x,d])=>[[split,.18],[split-.015,.0],[split+.016,-.004],[split+.04,.14]].map(([y,z])=>[x,y,dz(d+z)])),black,CARBON);
   if(!far){rod([[.70,G.H-.49,mirror],[.92,G.H-.45,mirror+.06]],.017,black,satin);g.loft([[-.075,.50],[-.04,.86],[.02,1],[.09,.55]].map(([d,t])=>({z:dz(mirror+d+.06),x:.942,w:.105*t,top:G.H-.43+.03*t,bot:G.H-.43-.04*t,e:3})),{seg:hi?10:5,sub:1,c:paint,m:PAINT});}
   if(hood&&!far)line((x,d,l)=>bonnet(d,x,l),[[.28,.30],[.43,.46],[.43,1.21],[.25,1.39]],.005,black,satin,.01,true);
   if(wing)grid(g,[[.60,wing-.44,G.L-.66],[.78,wing-.16,G.L-.40],[.81,wing,G.L-.29]].map(([x,y,d])=>[[x-.027,y,dz(d)],[x+.027,y,dz(d)],[x+.027,y,dz(d+.17)],[x-.027,y,dz(d+.17)]]),black,CARBON);
  });
  if(wing)g.wing({x0:-.91,x1:.91,z:dz(G.L-.30),y:wing,chord:.35,aoa:.09,th:.08,camber:-.02,te:.05,steps:hero?5:hi?3:1,c:black,m:CARBON});
 };
 // Narrow fantasy cockpits need their own bucket rather than the full-width shared interior.
 const smallCockpit=(ctx,seat,x,y,paintSeat)=>{
  const {g,dz,hero,close}=ctx;
  if(!close)return;
  g.loft([[seat-.16,.21,y-.24,y-.13],[seat-.025,.29,y-.24,y+.08],[seat+.12,.22,y-.22,y+.10]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.2})),{seg:hero?14:8,sub:2,c:paintSeat,m:C(.67,.02)});
  const cy=y-.06,cz=dz(seat-.32),v=g.n;
  g.tube(range(hero?36:18,t=>[x+.083*Math.cos(t*2*Math.PI),cy+.083*Math.sin(t*2*Math.PI),cz-.018*Math.sin(t*2*Math.PI)]),.009,.009,{sides:6,c:black,m:C(.56),up:[0,0,1]});
  for(let k=v*17;k<g.n*17;k+=17){g.v[k+13]=x;g.v[k+14]=cy;g.v[k+15]=cz;g.v[k+16]=3;}
 };
 return {
 'nft-hnv32'(ctx){
  common(ctx,{split:.12,wing:1.39,mirror:1.75,hood:1});
  const {g,G,dz,front,rear,prow,stern,bonnet,side,blob,line,twin,hi,far,paint,PAINT}=ctx,{tip}=shop(ctx);
  twin(()=>{
   blob(prow,[[-.02,.27,.62],[.22,.25,.62],[.43,.29,.60],[.55,.39,.59]],black,satin,.013,{r0:0,r1:.016,rim:[.013,silver,METAL,.006]});
   if(hi)for(let i=0;i<7;i++)line(prow,[[.01,.32+i*.038],[.46-i*.012,.32+i*.038]],.006,silver,METAL,.026,true);
   blob(prow,[[.64,.44,.66],[.76,.43,.69],[.84,.52,.67]],black,gloss,.015,{r0:.015,r1:.014});line(prow,[[.76,.48],[.74,.60],[.80,.685]],.016,whiteLamp,LENS,.027,true);
   blob(prow,[[.6,.18,.32],[.77,.18,.34],[.86,.22,.30]],dark,satin,.02,{r0:.018,r1:.016});
   blob((x,d,l)=>bonnet(d,x,l),[[.15,.65,1.02],[.26,.58,1.14],[.35,.68,1.12]],black,satin,.012,{r0:.02,r1:.02});
   if(!far)line(side,[[1.72,.91],[1.73,.61],[1.86,.30],[2.75,.31],[2.95,.45],[3.01,.91]],.006,black,satin,.012,true);
   blob(stern,[[.68,.59,.84],[.77,.56,.88],[.84,.55,.82]],black,gloss,.015);line(stern,[[.77,.60],[.77,.83]],.022,red,LIGHT,.028,true);tip(.58,.22,G.L+.03,.064);
  });
  // Shield grille emblem; red/gold/blue enamel stripes.
  for(const [i,c] of [red,silver,lin('#d5a745'),lin('#186aab')].entries())plate(ctx,[[ -.062+i*.031,.486,dz(-.026) ],[-.033+i*.031,.486,dz(-.026)],[-.048+i*.031,.442,dz(-.024)],[-.02+i*.031,.442,dz(-.024)]],c);
 },
 'nft-hnv35'(ctx){
  const {g,G,paint,PAINT,dz,side,bonnet,line,twin,hi,far}=ctx,{box,rod}=shop(ctx);
  if(!far)twin(()=>{for(const [x,y,z,w,r,k] of [[G.trackF/2,G.rF,G.zf,G.wF,.216,2],[G.trackR/2,G.rR,G.zr,G.wR,.216,1]])g.lathe([x,y,z],[[r,w/2+.003],[r-.007,w/2+.003]],{segs:hi?42:18,c:red,m:print,e:[x,y,z,k]});});
  // Long thin front aero foils and swept rear fins. Separate wheels and suspension.
  g.wing({x0:-.49,x1:.49,z:dz(.08),y:.295,chord:.21,aoa:.02,th:.065,camber:-.01,te:.04,steps:hi?5:2,c:paint,m:PAINT});
  twin(()=>{
   for(let i=0;i<2;i++){
    rod([[.22,.29+i*.19,.97],[.68,.35,.66],[.806,.33,.98]],.026,steel,METAL);
    rod([[.31,.26+i*.20,3.77],[.65,.35,4.02],[.82,.34,3.74]],.027,black,satin);
   }
   grid(g,[[.27,.14,.80],[.47,.14,1.52],[.77,.12,2.18],[.64,.13,2.95],[.42,.16,3.53]].map(([x,y,d])=>[[x-.10,y+.06,dz(d)],[x,y,dz(d)],[x+.075,y+.025,dz(d)],[x-.02,y+.13,dz(d)]]),black,CARBON);
   sculpt(ctx,[[1.13,.25,.42,.43,.52],[1.49,.37,.58,.51,.59],[1.90,.36,.77,.53,.62],[2.31,.42,.81,.55,.64],[2.70,.40,.76,.56,.66],[3.18,.32,.65,.57,.65]],paint,PAINT,.018);
   // Angular red belly pods, distinct from the dark floor and blue shoulder.
   sculpt(ctx,[[1.01,.22,.43,.28,.42],[1.44,.30,.59,.24,.51],[1.90,.36,.79,.17,.49],[2.36,.42,.80,.17,.51],[2.75,.37,.76,.23,.53],[3.18,.27,.57,.38,.57]],red,gloss,.025);
   // The real casting has triangular thick side sails ahead of the rear wheels and raised swept rear blades.
   sculpt(ctx,[[2.51,.50,.64,.41,.62],[2.83,.56,.77,.25,.66],[3.15,.59,.86,.10,.70],[3.40,.61,.88,.13,.75],[3.57,.55,.77,.42,.77]],paint,PAINT,.025);
   grid(g,[[2.83,.785,.47],[3.12,.865,.26],[3.39,.886,.19],[3.52,.80,.46]].map(([d,x,y])=>[[x,y,dz(d)],[x-.006,.65,dz(d)]]),red,print);
   // Solid swept rear blade wraps round each rear wheel and climbs to wing height.
   sculpt(ctx,[[3.55,.30,.62,.68,.84],[3.79,.47,.865,.67,.87],[4.13,.48,.96,.68,.87],[4.40,.54,.95,.65,.84],[4.63,.64,.91,.46,.69],[4.73,.66,.85,.43,.60]],paint,PAINT,.025);
  });
  if(hi)for(const sideSign of [-1,1])letters(g,(a,b,l)=>{const d=3.20-a*sideSign;return [sideSign*(.88+l),b,dz(d)];},'03',0,.51,.35,.16,white,print,{lift:.008,flip:sideSign<0});
  smallCockpit(ctx,2.28,0,.67,lin('#231c21'));
  // Upright squared dorsal blade: rear of the canopy, height and contour from HNV35 side photo.
  sculpt(ctx,[[2.25,-.045,.045,.65,.70],[2.52,-.052,.052,.65,1.01],[2.79,-.058,.058,.65,1.055],[3.21,-.06,.06,.64,1.055],[3.42,-.055,.055,.62,1.015],[3.48,-.045,.045,.61,.72]],paint,PAINT,.012);
  // Red glazing and spine on the central canopy.
  if(!far&&ctx.screen)twin(()=>{grid(g,range(12,t=>range(8,q=>{const p=ctx.screen(0,t,q*.91);return [p[0],p[1]+.004,p[2]-.004];})),lin('#a61b24'),gloss);});
  box(0,.42,4.755,.12,.038,.021,red,LIGHT);g.wing({x0:-.70,x1:.70,z:dz(4.48),y:.78,chord:.24,aoa:.11,th:.065,camber:-.012,te:.04,steps:hi?5:2,c:paint,m:PAINT});
 },
 'nft-hnv33'(ctx){
  const {g,dz,paint,PAINT,side,bonnet,twin,hero,hi,far,line}=ctx,{box,rod,drum,tip}=shop(ctx);
  // Jet aircraft belly tank, exposed chassis and an orange engine bay.
  twin(()=>{
   for(let i=0;i<2;i++){
    rod([[.20,.25+i*.19,.39],[.55,.33,.23],[.77,.35,.39]],.028,black,satin);
    rod([[.28,.24+i*.22,3.70],[.57,.35,3.40],[.79,.34,3.70]],.031,black,satin);
   }
   box(.24,.68,3.40,.34,.30,.80,orange,METAL);
   for(let k=0;k<3;k++)drum([.30,.91,3.04+.19*k],'y',[[.057,0],[.072,.025],[.065,.105],[.05,.105],[.045,.08]],silver,METAL);
   rod([[.42,.49,2.78],[.52,.42,3.18],[.48,.35,3.55],[.40,.31,3.89]],.055,steel,METAL);
   // Actual HNV33 has an independent angular intake/pod on each side, not a decal on a smooth fuselage.
   sculpt(ctx,[[1.38,.47,.61,.20,.44],[1.56,.47,.78,.17,.58],[1.84,.48,.84,.17,.71],[2.16,.48,.84,.17,.77],[2.55,.47,.78,.17,.77],[2.91,.40,.68,.19,.73],[3.15,.35,.58,.25,.62]],paint,PAINT,.04);
   // Black inlet is inset behind the front chamfer, with a distinct lip around the mouth.
   sculpt(ctx,[[1.39,.49,.64,.24,.45],[1.47,.50,.72,.22,.48]],black,C(.84),.018);
   // The angled white identity panel lies on the intake's actual flank plane.
   const edge=d=>{const k=[[1.38,.61],[1.56,.78],[1.84,.84],[2.16,.84],[2.55,.78],[2.91,.68],[3.15,.58]],j=Math.max(0,Math.min(k.length-2,k.findIndex(q=>q[0]>d)-1));return mix(k[j][1],k[j+1][1],u((d-k[j][0])/(k[j+1][0]-k[j][0])));};
   const panel=(a,b,low,high,lean,col,depth)=>grid(g,range(hi?12:5,t=>{const d=mix(a,b,t),q=d+lean;return [[edge(d)+depth,low,dz(d)],[edge(q)+depth,high,dz(q)]];}),col,print);
   panel(1.72,2.48,.23,.58,.13,white,.007);
   if(!far)for(let j=0;j<4;j++){const d=1.76+j*.13;panel(d,d+.056,.235,.575,.13,black,.013);}
   grid(g,[[.21,.52,3.51],[.29,.66,3.72],[.31,.72,4.03],[.24,.64,4.13]].map(([x,y,d])=>[[x-.02,y-.07,dz(d)],[x,y,dz(d)],[x+.02,y,dz(d)],[x+.02,y-.07,dz(d)]]),orange,gloss);
   tip(.31,.37,4.06,.055);
  });
  box(0,.96,3.95,.72,.06,.25,orange,gloss);
  twin(()=>box(.28,.67,3.94,.095,.55,.13,orange,gloss));for(const x of [-.22,.22])box(x,.29,4.25,.084,.047,.025,red,LIGHT);
  if(hi)for(const sgn of [-1,1]){
   letters(g,(a,b,l)=>{const q=side(1.97-a*sgn,b,l);return [q[0]*sgn,q[1],q[2]];},'02',0,.598,.18,.075,lin('#ae7946'),print,{lift:.029,flip:sgn<0});
   letters(g,(a,b,l)=>{const q=side(2.10-a*sgn,b,l);return [q[0]*sgn,q[1],q[2]];},'2JETZ',0,.458,.22,.039,lin('#ae7946'),print,{lift:.029,flip:sgn<0});
  }
  // Nose tricolour printed strip, applied directly to the narrow tank.
  for(const [i,c] of [red,white,red].entries()){const x=-.10+i*.07;grid(g,range(10,t=>{let d=mix(.10,.92,t);return [bonnet(d,x,.014),bonnet(d,x+.05,.014)];}),c,print);}
  smallCockpit(ctx,1.99,0,1.13,orange);
  box(0,1.02,2.19,.28,.18,.24,orange,satin);
 },
 'nft-hnv34'(ctx){
  common(ctx,{split:.11,mirror:1.46,hood:1});
  const {g,G,dz,front,prow,stern,side,blob,line,twin,hi,far,paint,PAINT}=ctx,{tip}=shop(ctx);
  twin(()=>{
   blob(prow,[[-.015,.20,.42],[.29,.19,.45],[.48,.21,.40],[.60,.30,.37]],black,satin,.020,{r0:0,r1:.012});
   line(prow,[[.02,.435],[.27,.44],[.52,.51]],.019,silver,METAL,.020,true);
   blob(prow,[[.56,.21,.42],[.74,.15,.43],[.83,.22,.43]],black,satin,.02,{r0:.016,r1:.015});
   blob(prow,[[.55,.48,.57],[.72,.51,.62],[.86,.54,.60]],black,gloss,.012);line(prow,[[.57,.525],[.73,.567],[.83,.574]],.011,whiteLamp,LENS,.027,true);
   if(hi)for(let k=0;k<6;k++)line(prow,[[.57+k*.043,.526+k*.007],[.57+k*.043,.549+k*.007]],.004,whiteLamp,LENS,.03,true);
   blob(side,[[2.71,.33,.44],[2.95,.27,.54],[3.12,.31,.68],[3.32,.40,.68]],black,satin,.019,{r0:.005,r1:.027});
   if(!far)line(side,[[1.53,.72],[1.50,.48],[1.63,.28],[2.5,.27],[2.70,.4],[2.70,.75]],.005,black,satin,.012,true);
   blob(stern,[[.05,.58,.62],[.40,.57,.63],[.66,.57,.67],[.83,.60,.71]],black,gloss,.016,{r0:0,r1:.015});line(stern,[[.06,.606],[.43,.603],[.78,.674]],.018,red,LIGHT,.027,true);
   blob(stern,[[.20,.17,.34],[.55,.2,.38],[.77,.24,.36]],black,satin,.014);tip(.18,.19,G.L+.02,.054);tip(.30,.19,G.L+.02,.054);
  });
 },
 'nft-hnv36'(ctx){
  const {g,G,dz,prow,stern,bonnet,side,blob,line,twin,paint,PAINT,hi,far}=ctx,{rod,box,tip}=shop(ctx);
  twin(()=>{
   // Divided pointed Pontiac nose, twin rectangles in a dark inset.
   blob(prow,[[.05,.39,.58],[.30,.39,.61],[.46,.42,.59]],black,satin,.017,{r0:.009,r1:.01,rim:[.009,steel,METAL,.009]});
   for(let k=0;k<2;k++)blob(prow,[[.48+k*.15,.43,.57],[.61+k*.15,.43,.57]],whiteLamp,LENS,.023,{r0:.006,r1:.006,rim:[.011,black,gloss,.008]});
   line(prow,[[.026,.34],[.44,.29],[.78,.29],[.84,.32]],.017,paint,PAINT,.016,true);
   if(!far){line(side,[[1.93,.83],[1.90,.59],[2.04,.33],[3.0,.33],[3.21,.49],[3.22,.90]],.005,black,satin,.012,true);rod([[.72,.90,2.05],[.89,.94,2.12]],.014,paint,PAINT);}
   blob(stern,[[.16,.55,.78],[.49,.55,.78],[.79,.57,.79]],black,satin,.022,{r0:.008,r1:.01});
   for(let k=0;k<5;k++)line(stern,[[.17+k*.125,.59],[.26+k*.125,.59]],.036,red,LIGHT,.032,true);
   tip(.48,.29,G.L+.04,.062);
  });
  // Raised characteristic shaker scoop and three-piece rear ducktail.
  g.loft([[1.25,.17,.91],[1.42,.22,1.021],[1.60,.22,1.025],[1.8,.18,.961]].map(([d,w,y])=>({z:dz(d),x:0,w,top:y,bot:.87,e:4})),{seg:hi?16:6,sub:1,c:paint,m:PAINT});
  box(0,1.006,1.50,.38,.055,.065,black,satin);
  grid(g,range(14,t=>{const x=mix(-.87,.87,t),y=.875+.04*(1-Math.abs(x)/.87);return [[x,y,dz(4.75)],[x,y+.074,dz(4.79)],[x,y+.09,dz(4.96)],[x,y,dz(4.97)]];}),paint,PAINT);g.wing({x0:-.88,x1:.88,z:dz(4.85),y:.938,chord:.24,aoa:.135,th:.15,camber:-.01,te:.035,steps:hi?5:2,c:paint,m:PAINT});
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
