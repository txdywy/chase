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
  body:[[0,.18,.18,.22],[.28,.25,.24,.27],[.65,.39,.34,.295],[.98,.45,.41,.32],[1.38,.54,.50,.38],[1.75,.57,.56,.57],[2.14,.60,.58,.69],[2.64,.67,.61,.70],[3.13,.67,.62,.55],[3.45,.61,.56,.41],[3.74,.57,.51,.36],[4.11,.52,.48,.43],[4.51,.51,.43,.58],[4.76,.46,.40,.56]],
  nose:[[.125,.03],[.16,.0],[.185,.03]],tail:[[.15,.02],[.24,0],[.34,.005],[.4,.035]],sweep:[.04,.04],
  roof:[[1.65,.60],[1.91,.74],[2.12,.87],[2.36,.94],[2.51,.96],[2.76,.91],[3.12,.72],[3.30,.62]],
  cabin:{a:1.58,b:2.24,c:2.66,d:3.30,base:.32,roof:.22,door:2.65,quarter:2.78,crown:.021,round:.060,closed:true,solo:true,margin:[.92,.65],frit:.68},seat:2.27,
  arches:[[.06,-.20,0,1],[.06,-.20,0,1]],floor:()=>.12,hem:()=>.13,sideWidth(d,y,{w,t}){return w-.027*t*t;}
 }),
 'nft-hnv33':coupe({length:4.28,front:.39,shoulder:[.09,.075],flare:[0,.5,.6],sill:.155,well:.10,fan:8,eye:.245,
  body:[[0,.18,.20,.31],[.16,.27,.29,.38],[.39,.40,.41,.44],[.65,.50,.49,.51],[1.04,.60,.58,.60],[1.42,.66,.63,.68],[1.80,.69,.66,.70],[2.22,.69,.66,.64],[2.65,.63,.61,.54],[3.00,.50,.47,.45],[3.40,.43,.40,.36],[3.70,.39,.36,.34],[4.0,.34,.31,.31],[4.28,.28,.27,.25]],
  nose:[[.155,.04],[.22,.0],[.30,.035]],tail:[[.15,.04],[.22,.005],[.31,.013]],sweep:[.075,.055],
  roof:[[.9,.64],[1.2,.78],[1.52,.88],[1.80,.95],[2.16,1.025],[2.45,1.10],[2.64,1.12],[2.74,1.08],[2.84,.92],[2.90,.62]],
  cabin:{a:.89,b:1.69,c:2.63,d:2.91,base:.39,roof:.29,door:2.15,quarter:2.35,crown:.02,round:.04,closed:true,solo:true,margin:[.89,.65],frit:.7},seat:1.95,trimming:['#e34e26','#e34e26'],
  arches:[[.06,-.20,0,1],[.06,-.20,0,1]],floor:()=>.155,hem:()=>.155,sideWidth(d,y,{w,t}){return w-.065*t*t+.008*Math.sin(t*3.14);}
 }),
 'nft-hnv34':coupe({length:4.47,front:.86,shoulder:[.126,.092],flare:[.01,.60,.71],sill:.12,
  body:[[0,.435,.485,.774],[.10,.500,.581,.860],[.38,.575,.675,.937],[.65,.635,.748,.958],[.90,.691,.805,.968],[1.20,.749,.819,.953],[1.52,.768,.803,.936],[1.80,.773,.797,.929],[2.30,.786,.801,.938],[2.73,.804,.822,.952],[3.20,.831,.864,.979],[3.53,.844,.883,.986],[3.93,.817,.840,.960],[4.28,.748,.779,.904],[4.47,.705,.746,.878]],
  nose:[[.12,.06],[.235,.0],[.32,.032],[.47,.01],[.55,.043]],tail:[[.15,.18],[.28,.060],[.48,.003],[.59,.004],[.74,.026]],
  roof:[[1.4,.84],[1.63,.98],[1.89,1.11],[2.12,1.185],[2.35,1.20],[2.57,1.205],[2.78,1.185],[2.99,1.13],[3.25,1.05],[3.55,.95],[3.77,.89]],
  cabin:{a:1.28,b:2.09,c:2.78,d:3.88,base:.709,roof:.538,door:2.60,quarter:2.79,crown:.026,round:.11,closed:true,cap:'#131419',margin:[.92,.68],pull:[.25,.16,-.025,-.02],pillarless:true},seat:2.36,
  bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f)-.021*Math.exp(-(((x-.42)/.11)**2))*s((d-.13)/.3)*s((1.25-d)/.3);},
  shoulderAt(d){const f=s(d/.35)*(1-s((d-1.16)/.45)),r=s((d-3.10)/.38)*(1-s((d-4.15)/.35));return [.085+.065*f+.07*r,.065+.045*f+.05*r];},sideWidth(d,y,{w,t}){return w-.032*t*t-.067*s((d-1.43)/.38)*s((3.29-d)/.4)*bump(y-.43,.19);}
 }),
 'nft-hnv36':coupe({length:5.0,front:1.02,shoulder:[.08,.065],flare:[.045,.66,.77],sill:.17,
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
  g.wing({x0:-.90,x1:.90,z:dz(.22),y:.16,chord:.29,aoa:.05,th:.065,camber:-.01,te:.04,steps:hi?5:2,c:paint,m:PAINT});
  twin(()=>{
   for(let i=0;i<2;i++){
    rod([[.22,.29+i*.19,.97],[.68,.35,.66],[.806,.33,.98]],.026,steel,METAL);
    rod([[.31,.26+i*.20,3.77],[.65,.35,4.02],[.82,.34,3.74]],.027,black,satin);
   }
   grid(g,[[.27,.14,.80],[.47,.14,1.52],[.77,.12,2.18],[.64,.13,2.95],[.42,.16,3.53]].map(([x,y,d])=>[[x-.10,y+.06,dz(d)],[x,y,dz(d)],[x+.075,y+.025,dz(d)],[x-.02,y+.13,dz(d)]]),black,CARBON);
   grid(g,[[.28,.43,1.33],[.49,.47,1.61],[.78,.44,2.18],[.73,.46,2.56],[.49,.50,3.23]].map(([x,y,d])=>[[x-.16,y+.09,dz(d)],[x,y,dz(d)],[x+.027,y-.105,dz(d)],[x-.09,y-.19,dz(d)]]),paint,PAINT);
   grid(g,[[.40,.27,1.51],[.64,.30,1.94],[.77,.31,2.23],[.65,.30,2.82],[.40,.30,3.27]].map(([x,y,d])=>[[x-.045,y-.04,dz(d)],[x,y,dz(d)],[x-.015,y+.071,dz(d)]]),red,gloss);
   grid(g,[[.25,.58,3.20],[.40,.64,3.48],[.68,.69,3.88],[.79,.64,4.32],[.82,.55,4.63]].map(([x,y,d])=>[[x-.04,y-.08,dz(d)],[x,y,dz(d)],[x-.09,y+.04,dz(d)],[x-.12,y-.03,dz(d)]]),paint,PAINT);
   // red/white 03 side sail built as real printing over the sculpted shield.
   plate(ctx,[[.714,.345,dz(2.84)],[.599,.38,dz(3.22)],[.72,.46,dz(2.84)],[.607,.48,dz(3.22)]],red);
  });
  if(hi)for(const sideSign of [-1,1])letters(g,(a,b,l)=>{const d=3.02-a*sideSign;return [sideSign*(.727-(d-2.84)*.303+l),b,dz(d)];},'03',0,.411,.23,.088,white,print,{lift:.008,flip:sideSign<0});
  smallCockpit(ctx,2.28,0,.74,lin('#231c21'));
  // Red glazing and spine on the central canopy.
  if(!far&&ctx.screen)twin(()=>{grid(g,range(12,t=>range(8,q=>{const p=ctx.screen(0,t,q*.91);return [p[0],p[1]+.004,p[2]-.004];})),lin('#a61b24'),gloss);});
  box(0,.42,4.755,.12,.038,.021,red,LIGHT);g.wing({x0:-.70,x1:.70,z:dz(4.48),y:.58,chord:.24,aoa:.11,th:.065,camber:-.012,te:.04,steps:hi?5:2,c:paint,m:PAINT});
 },
 'nft-hnv33'(ctx){
  const {g,dz,paint,PAINT,side,bonnet,twin,hero,hi,far,line}=ctx,{box,rod,drum,tip}=shop(ctx);
  // Jet aircraft belly tank, exposed chassis and an orange engine bay.
  twin(()=>{
   for(let i=0;i<2;i++){
    rod([[.20,.25+i*.19,.39],[.55,.33,.23],[.77,.35,.39]],.028,black,satin);
    rod([[.28,.24+i*.22,3.70],[.57,.35,3.40],[.79,.34,3.70]],.031,black,satin);
   }
   box(.24,.53,3.13,.34,.24,.91,orange,METAL);
   for(let k=0;k<3;k++)drum([.30,.64,2.82+.22*k],'y',[[.057,0],[.072,.025],[.065,.105],[.05,.105],[.045,.08]],silver,METAL);
   rod([[.42,.49,2.78],[.52,.42,3.18],[.48,.35,3.55],[.40,.31,3.89]],.055,steel,METAL);
   if(!far)for(let j=0;j<4;j++)line(side,[[2.24-j*.085,.255],[2.01-j*.085,.48]],.044,white,print,.015,true);
   if(!far){line(side,[[1.74,.29],[1.59,.44]],.055,orange,print,.018,true);
    grid(g,[ [side(1.94,.37,.021),side(2.30,.36,.021)],[side(1.89,.52,.021),side(2.15,.54,.021)] ],white,print,true);
    grid(g,[ [side(1.84,.54,.02),side(2.16,.55,.02)],[side(1.79,.63,.02),side(2.11,.65,.02)] ],white,print,true);}
   grid(g,[[.21,.52,3.51],[.29,.66,3.72],[.31,.72,4.03],[.24,.64,4.13]].map(([x,y,d])=>[[x-.02,y-.07,dz(d)],[x,y,dz(d)],[x+.02,y,dz(d)],[x+.02,y-.07,dz(d)]]),orange,gloss);
   tip(.31,.37,4.06,.055);
  });
  box(0,.66,3.95,.72,.05,.25,orange,gloss);for(const x of [-.22,.22])box(x,.29,4.25,.084,.047,.025,red,LIGHT);
  if(hi)for(const sgn of [-1,1]){
   letters(g,(a,b,l)=>{const q=side(1.97-a*sgn,b,l);return [q[0]*sgn,q[1],q[2]];},'02',0,.598,.18,.075,lin('#ae7946'),print,{lift:.029,flip:sgn<0});
   letters(g,(a,b,l)=>{const q=side(2.10-a*sgn,b,l);return [q[0]*sgn,q[1],q[2]];},'2JETZ',0,.458,.22,.039,lin('#ae7946'),print,{lift:.029,flip:sgn<0});
  }
  // Nose tricolour printed strip, applied directly to the narrow tank.
  for(const [i,c] of [red,white,red].entries()){const x=-.10+i*.07;grid(g,range(10,t=>{let d=mix(.10,.92,t);return [bonnet(d,x,.014),bonnet(d,x+.05,.014)];}),c,print);}
  smallCockpit(ctx,1.99,0,.87,orange);
  box(0,.80,2.19,.28,.18,.24,orange,satin);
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
