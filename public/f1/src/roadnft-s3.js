// Original hand-built, reference-photo-based geometry for Series 3 redemption toys.
// Every body has its own station profile, proportions and details; no downloaded meshes.
import {shape77T,partsT,shaker} from './roadpony70.js?v=1';
import {atsvr,atsShape} from './roadatsv.js?v=1';
import {nsx,nsxShape} from './roadhyper.js?v=1';
import {castingTools} from './roadnft-details.js?v=1';
import {clubTools} from './roadclub.js?v=5';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t;
const CUTF=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,.97,1],[0,.08,.16,.28,.42,.56,.70,.83,.92,1]];
const bump=(v,w)=>Math.exp(-((v/w)**2));
const base={ownDoors:true,fairing:.10,crisp:.012,fan:24,clearance:.032,cuts:CUTF};
const coupe=({length,front,body,roof,cabin,nose,tail,flare=[.025,.63,.76],shoulder=[.065,.06],sill=.13,...o})=>({...base,length,front,body,roof,cabin,nose,tail,flare,shoulder,sill,sweep:[.16,.085],...o});
export const shapes={
 // the coupe of roadatsv.js
 'nft-hnv32':atsShape,
 'nft-hnv35':coupe({length:4.76,front:.94,eye:.26,shoulder:[.075,.060],flare:[0,.55,.6],sill:.13,well:.105,fan:8,
  body:[[0,.32,.31,.22],[.28,.33,.32,.27],[.65,.40,.37,.295],[.98,.45,.41,.32],[1.38,.54,.50,.38],[1.75,.57,.56,.57],[2.14,.60,.58,.69],[2.64,.67,.61,.70],[3.13,.67,.62,.55],[3.45,.61,.56,.41],[3.74,.57,.51,.36],[4.11,.52,.48,.39],[4.51,.56,.53,.32],[4.76,.58,.55,.245]],
  nose:[[.125,.03],[.16,.0],[.185,.03]],tail:[[.456,.02],[.49,0],[.52,.005],[.55,.035]],sweep:[.04,.04],
  roof:[[1.65,.57],[1.90,.67],[2.14,.77],[2.34,.81],[2.55,.80],[2.76,.75],[3.0,.69],[3.30,.62]],
  cabin:{a:1.58,b:2.30,c:2.60,d:3.30,base:.32,roof:.20,door:2.65,quarter:2.78,crown:.021,round:.060,closed:true,solo:true,margin:[.92,.65],frit:.68},seat:2.27,
  arches:[[.06,-.20,0,1],[.06,-.20,0,1]],floor:d=>Math.max(.12,.23*(1-s((d-.15)/.65)),.40*s((d-4.10)/.52)),hem:d=>Math.max(.13,.25*(1-s((d-.15)/.65)),.46*s((d-4.08)/.60)),sideWidth(d,y,{w,t}){return w-.027*t*t;}
 }),
 'nft-hnv33':coupe({length:4.28,front:.39,shoulder:[.045,.042],flare:[0,.5,.6],sill:.155,well:.10,fan:14,eye:.20,sidewall:[.055,.055],
  body:[[0,.33,.32,.25],[.094,.447,.42,.297],[.25,.57,.526,.364],[.39,.647,.592,.409],[.65,.79,.72,.49],[.90,.90,.80,.53],[1.18,.98,.86,.57],[1.50,1.04,.91,.58],[1.80,1.08,.94,.60],[2.10,1.13,.98,.61],[2.42,1.16,1.02,.60],[2.66,1.02,.91,.57],[2.86,.82,.74,.49],[3.12,.68,.60,.39],[3.45,.53,.47,.31],[3.70,.46,.42,.25],[4.0,.39,.35,.24],[4.28,.28,.27,.24]],
  nose:[[.155,.04],[.22,.0],[.30,.035]],tail:[[.15,.04],[.22,.005],[.31,.013]],sweep:[.075,.055],
  roof:[[.95,.95],[1.25,1.10],[1.48,1.18],[1.76,1.24],[2.04,1.32],[2.29,1.40],[2.50,1.49],[2.58,1.52],[2.65,1.52],[2.80,1.44],[3.05,1.27],[3.23,1.02],[3.32,.77]],
  cabin:{a:.89,b:1.47,c:2.53,d:3.32,base:.54,roof:.29,door:2.15,quarter:2.35,pillarless:true,blend:.29,crown:.022,round:.061,closed:true,solo:true,margin:[.89,.65],frit:.7},seat:1.95,trimming:['#e34e26','#e34e26'],
  arches:[[.06,-.20,0,1],[.06,-.20,0,1]],floor:()=>.155,hem:()=>.155,sideWidth(d,y,{w,t}){return w-.032*t*t+.006*Math.sin(t*3.14)+.026*bump(y-.66,.08);}
 }),
 // the shell of roadhyper.js: the second NSX, from the drawing of the car itself, its wheels a little further apart, as the casting has them
 'nft-hnv34':{...nsxShape,front:.905,trimming:['#15151a','#19181b']},
 // the shell of roadpony70.js with the face and tail of 1977, on the big wheels of the casting
 'nft-hnv36':{...shape77T,sidewall:[.005,.020],arches:[[.386,-.004,0,1],[.420,-.004,0,1]],trimming:['#d2ae76','#a57849'] }
};
export const wheels={
 'nft-hnv32':{twist:.07,count:10,width:.014,lip:.016,dish:.039,polished:true,bright:true,tone:'#e0e0dc',taper:[1.25,.8,.83,1.07],hub:true,caliper:'#ba2921'},
 'nft-hnv35':{twist:.035,count:5,width:.034,lip:.019,dish:.054,matt:true,cap:'#23242a',caliper:'#282828'},
 'nft-hnv33':{twist:0,count:6,width:.044,lip:.021,dish:.039,hub:true,taper:[1.27,1.01,.98,1.12],cap:'#dfd1b3',caliper:'#303030'},
 'nft-hnv34':{twist:0,count:5,width:.043,lip:.018,dish:.037,taper:[.8,1,.86,1.25],tone:'#1b1b20',matt:true,cap:'#e0dacd',caliper:'#27272a'},
 'nft-hnv36':{twist:0,count:5,width:.046,lip:.025,dish:.059,polished:true,bright:true,taper:[1.25,.81,.782,1.28],hub:true,caliper:'#54565a'}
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
 'nft-hnv32':atsvr(kit),
 'nft-hnv35'(ctx){
  const {g,G,paint,PAINT,dz,side,bonnet,line,twin,hi,close,hero,far}=ctx,{box,rod}=shop(ctx);
  if(!far)twin(()=>{for(const [x,y,z,w,r,k] of [[G.trackF/2,G.rF,G.zf,G.wF,.216,2],[G.trackR/2,G.rR,G.zr,G.wR,.216,1]])g.lathe([x,y,z],[[r+.019,w/2+.003],[r+.015,w/2+.009],[r-.014,w/2+.011],[r-.018,w/2+.002]],{segs:close?46:hi?20:10,c:lin('#fc3820'),m:print,e:[x,y,z,k]});});
  // Long thin front aero foils and swept rear fins. Separate wheels and suspension.
  g.wing({x0:-.815,x1:.815,z:dz(.08),y:.274,chord:.243,aoa:.02,th:.065,camber:-.01,te:.04,steps:close?6:2,c:paint,m:PAINT});
  twin(()=>{
   if(hi){
    rod([[.147,.292,.293],[.355,.304,.245],[.673,.305,.166],[.803,.293,.115]],.008,white,print,5);
    rod([[.217,.388,.775],[.448,.322,.599],[.684,.354,.633]],.034,red,gloss,5);
   }
   for(let i=0;i<2;i++){
    rod([[.22,.29+i*.19,.97],[.68,.35,.66],[.806,.33,.98]],.026,steel,METAL);
    rod([[.31,.26+i*.20,3.77],[.65,.35,4.02],[.82,.34,3.74]],.027,black,satin);
   }
   grid(g,[[.27,.14,.80],[.47,.14,1.52],[.77,.12,2.18],[.64,.13,2.95],[.42,.16,3.53]].map(([x,y,d])=>[[x-.10,y+.06,dz(d)],[x,y,dz(d)],[x+.075,y+.025,dz(d)],[x-.02,y+.13,dz(d)]]),black,CARBON);
   sculpt(ctx,[[1.13,.25,.42,.43,.52],[1.49,.37,.58,.51,.59],[1.90,.36,.77,.53,.62],[2.31,.42,.81,.55,.64],[2.70,.40,.76,.56,.66],[3.18,.32,.65,.57,.65]],paint,PAINT,.018);
   // A radiused pod keeps highlights continuous below the blade.
   g.loft([[1.012,.335,.088,.304,.413],[1.26,.413,.118,.283,.468],[1.52,.467,.162,.261,.494],[1.947,.551,.19,.228,.52],[2.28,.558,.2,.242,.521],[2.715,.529,.189,.279,.538],[3.121,.414,.141,.382,.568]].map(([d,x,w,bot,top])=>({z:dz(d),x,w:2*w,bot,top,e:3.45})),{seg:close?18:8,sub:close?2:1,c:red,m:gloss});
   if(close){
    grid(g,[[1.418,.407,.581],[1.742,.511,.617],[2.16,.597,.634],[2.461,.638,.65]].map(([d,x,h])=>[[x-.087,h,dz(d)],[x,h,dz(d)]]),white,print);
    for(let k=0;k<4;k++)box(.553+k*.013,.631+k*.003,2.036+k*.069,.089,.009,.022,paint,PAINT);
   }
   // The real casting has triangular thick side sails ahead of the rear wheels and raised swept rear blades.
   sculpt(ctx,[[2.388,.496,.686,.481,.635],[2.626,.532,.774,.34,.667],[2.989,.561,.848,.111,.703],[3.141,.557,.875,.083,.722],[3.25,.544,.894,.153,.737],[3.545,.531,.95,.691,.779]],paint,PAINT,.019);
   // The graphics live on the sail itself, outside the shared body texture.
   const at=(d,y,o=0)=>[.849+.19*(d-2.989)+o,y,dz(d)];
   const panel=(rows,c,l)=>grid(g,rows.map(([d,a,b])=>[at(d,a,l),at(d,b,l)]),c,print,true);
   panel([[2.498,.506,.603],[2.825,.311,.642],[3.078,.163,.682],[3.20,.189,.69],[3.446,.631,.725]],lin('#da3327'),.009);
   panel([[2.476,.492,.526],[2.873,.264,.313],[3.115,.13,.192],[3.217,.169,.231],[3.442,.6,.648]],white,.014);
   panel([[2.501,.551,.573],[2.888,.313,.339],[3.121,.197,.224],[3.199,.236,.266],[3.438,.657,.676]],dark,.017);
   // Swept end plates turn upwards, exposing the rear tyre shoulders.
   sculpt(ctx,[[3.445,.374,.878,.676,.778],[3.682,.408,.918,.733,.812],[4.088,.43,.94,.741,.837],[4.342,.464,.957,.789,.907],[4.532,.524,.932,.674,.781],[4.712,.571,.875,.588,.657]],paint,PAINT,.018);
   if(hi)rod([[.906,.808,3.725],[.923,.829,4.09],[.934,.901,4.342],[.905,.783,4.532],[.852,.657,4.707]],.009,silver,METAL,5);
   sculpt(ctx,[[4.149,.101,.235,.16,.402],[4.45,.104,.31,.127,.476],[4.69,.136,.428,.139,.537]],black,CARBON,.021);
   if(close)for(const x of [.164,.26,.357])box(x,.288,4.676,.021,.269,.105,dark,satin);
  });
  if(hi)for(const sign of [-1,1]){
   const badge=(a,b,l)=>{const d=3.025-a*sign;return [sign*(.849+.19*(d-2.989)+l),b+.116*(d-3.025),dz(d)];};
   letters(g,badge,sign===1?'03':'HWRFX',0,.528,sign===1?.416:.51,sign===1?.202:.108,white,print,{lift:.025,pen:.218,flip:sign<0});
  }
  smallCockpit(ctx,2.28,0,.67,lin('#231c21'));
  // Upright squared dorsal blade: rear of the canopy, height and contour from HNV35 side photo.
  sculpt(ctx,[[2.25,-.045,.045,.65,.70],[2.52,-.052,.052,.65,1.01],[2.79,-.058,.058,.65,1.055],[3.21,-.06,.06,.64,1.055],[3.42,-.055,.055,.62,1.015],[3.48,-.045,.045,.61,.72]],paint,PAINT,.012);
  // Red glazing and spine on the central canopy.
  if(!far&&ctx.screen)twin(()=>{grid(g,range(12,t=>range(8,q=>{const p=ctx.screen(0,t,q*.91);return [p[0],p[1]+.004,p[2]-.004];})),lin('#a61b24'),gloss);});
  box(0,.337,4.689,.211,.324,.083,black,satin);
  box(0,.334,4.739,.104,.225,.027,red,LIGHT);
  if(hi)for(let k=-2;k<=2;k++)box(0,.336+k*.04,4.756,.085,.014,.007,orange,LIGHT);
  g.wing({x0:-.70,x1:.70,z:dz(4.48),y:.651,chord:.24,aoa:.11,th:.065,camber:-.012,te:.04,steps:close?6:2,c:paint,m:PAINT});
 },
 'nft-hnv33'(ctx){
  const {g,G,dz,paint,PAINT,side,bonnet,twin,hero,hi,close,far,line}=ctx,{box,rod,drum,tip}=shop(ctx);
  // Jet aircraft belly tank, exposed chassis and an orange engine bay.
  twin(()=>{
   for(let i=0;i<2;i++){
    rod([[.20,.25+i*.19,.39],[.55,.33,.23],[.77,.35,.39]],.028,black,satin);
    rod([[.28,.24+i*.22,3.70],[.57,.35,3.40],[.79,.34,3.70]],.031,black,satin);
   }
   sculpt(ctx,[[2.88,.039,.349,.377,.649],[3.09,.044,.435,.337,.755],[3.58,.039,.434,.282,.762],[3.883,.041,.355,.271,.622],[4.026,.045,.283,.308,.575]],lin('#ed4c26'),gloss,.035);
   if(close)for(let j=0;j<3;j++){
    const d=3.046+.185*j;
    rod([[.219,.905,d],[.393,.813,d+.021],[.479,.686,d+.061],[.506,.58,d+.118]],.041,steel,METAL,9);
    rod([[.433,.442,d],[.459,.55,d],[.441,.686,d+.024]],.014,orange,gloss,7);
   }
   if(hi)rod([[.325,.479,.05],[.498,.458,.26],[.742,.401,.4]],.034,orange,gloss,6);
   for(let k=0;k<3;k++)drum([.30,.746,3.04+.19*k],'y',[[.057,0],[.072,.025],[.065,.172],[.05,.172],[.045,.121]],silver,METAL);
   rod([[.42,.49,2.78],[.52,.42,3.18],[.48,.35,3.55],[.40,.31,3.89]],.055,steel,METAL);
   // Actual HNV33 has an independent angular intake/pod on each side, not a decal on a smooth fuselage.
   sculpt(ctx,[[1.38,.47,.61,.20,.44],[1.56,.47,.78,.17,.58],[1.84,.48,.84,.17,.71],[2.16,.48,.84,.17,.77],[2.55,.47,.78,.17,.77],[2.91,.40,.68,.19,.73],[3.15,.35,.58,.25,.62]],paint,PAINT,.04);
   // Black inlet is inset behind the front chamfer, with a distinct lip around the mouth.
   sculpt(ctx,[[1.39,.49,.64,.24,.45],[1.47,.50,.72,.22,.48]],black,C(.84),.018);
   // The angled white identity panel lies on the intake's actual flank plane.
   const edge=d=>{const k=[[1.38,.61],[1.56,.78],[1.84,.84],[2.16,.84],[2.55,.78],[2.91,.68],[3.15,.58]],j=Math.max(0,Math.min(k.length-2,k.findIndex(q=>q[0]>d)-1));return mix(k[j][1],k[j+1][1],u((d-k[j][0])/(k[j+1][0]-k[j][0])));};
   const panel=(a,b,low,high,lean,col,depth)=>grid(g,range(hi?12:5,t=>{const d=mix(a,b,t),q=d+lean;return [[edge(d)+depth,low,dz(d)],[edge(q)+depth,high,dz(q)]];}),col,print);
   panel(1.619,2.749,.236,.554,.137,white,.011);
   panel(1.843,2.65,.542,.647,.073,white,.015);
   if(!far){
    for(let j=0;j<3;j++){const d=1.683+j*.147;panel(d,d+.072,.239,.552,.161,black,.019);}
    panel(2.471,2.732,.24,.315,.04,red,.017);
    panel(2.592,2.772,.313,.407,.043,red,.017);
    panel(2.746,2.809,.404,.539,.043,red,.018);
    line(side,[[.71,.572],[1.145,.702],[1.827,.763],[2.562,.796]],.012,steel,METAL,.012);
   }
   if(close)for(let k=0;k<16;k++){
    const d=.788+.112*k,y=.602+.116*Math.min(1,(d-.788)/.53)+.053*(d-.788);
    const [x]=side(d,y,.015);
    drum([x,y,d],'x',[[.013,0],[.012,.007],[.001,.012]],steel,METAL,6);
   }
   if(hi)g.lathe([G.trackR/2,G.rR,G.zr],[[.239,G.wR/2+.002],[.227,G.wR/2+.008],[.221,G.wR/2+.006]],{segs:close?36:14,c:lin('#e9ad6a'),m:CHROME,e:[G.trackR/2,G.rR,G.zr,1]});
   sculpt(ctx,[[3.602,.226,.352,.441,.629],[3.78,.257,.431,.409,.846],[3.916,.286,.443,.383,.913],[4.024,.301,.431,.386,.864]],lin('#f15326'),gloss,.027);
   tip(.294,.359,4.068,.052);
  });
  g.wing({x0:-.478,x1:.478,z:dz(3.838),y:.892,chord:.292,aoa:.107,th:.17,camber:.021,te:.072,steps:close?8:3,c:orange,m:gloss});
  g.loft([[3.369,.43,.623,.787],[3.62,.569,.609,.792],[3.966,.535,.586,.76],[4.105,.429,.595,.718]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.4})),{seg:close?20:8,sub:1,c:black,m:gloss});
  box(0,.323,4.234,.28,.203,.064,orange,gloss);
  box(0,.349,4.269,.147,.085,.013,red,LIGHT);
  if(hi)for(const sign of [-1,1]){
   const plaque=(a,b,l)=>{
    const d=1.994-a*sign+.56*(b-.849),q=side(d,b,l);
    return [sign*q[0],b,dz(d)];
   };
   grid(g,range(close?9:4,t=>[plaque(mix(-.205,.205,t),.772,.013),plaque(mix(-.205,.205,t),.924,.013)]),white,print,sign<0);
   if(close)for(const k of [-1,1])grid(g,[[plaque(k*.23,.79,.017),plaque(k*.246,.914,.017)],[plaque(k*.342,.844,.017),plaque(k*.342,.858,.017)]],red,print,k*sign<0);
   letters(g,plaque,'02',0,.849,.204,.103,lin('#bb8034'),print,{lift:.021,flip:sign<0,pen:.21});
   letters(g,(a,b,l)=>{const d=2.213-a*sign;return [sign*(.84-.153*Math.max(0,d-2.16)+l),b,dz(d)];},'2JETZ',0,.597,.368,.058,lin('#a97131'),print,{lift:.031,flip:sign<0});
  }
  smallCockpit(ctx,1.99,0,1.13,orange);
  box(0,1.02,2.19,.28,.18,.24,orange,satin);
 },
 'nft-hnv34'(ctx){
  nsx(kit)(ctx);const {stern,line,twin,far}=ctx,{deck,lens}=castingTools(kit,ctx);if(far)return;
  lens(deck,0,.200,.050,black,gloss,{l:.013,aspect:1.19});lens(stern,0,.776,.058,black,gloss,{l:.024});
  twin(()=>{line(deck,[[0,.242],[.027,.166]],.007,white,METAL,.032);line(deck,[[0,.196],[.016,.186]],.007,white,METAL,.032);
   line(stern,[[0,.820],[.030,.742]],.007,white,METAL,.046);line(stern,[[0,.786],[.019,.773]],.0055,white,METAL,.046);});
 },
 'nft-hnv36'(ctx){
  const {g,G,twin,hi,close}=ctx,ink=[lin('#17181c'),C(.42,.1,.35)];
  partsT({year:77,plate:false,trim:ink,handle:ink,mirror:false,bars:[.20,.21,.22]})(ctx,kit);shaker(ctx,kit,ctx.paint,ctx.PAINT,1.100,.560);
  if(hi)twin(()=>{
    for(const [x,z,r,w,f] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]]){
     const rr=f===2?.2286:.2413,h=w/2+.006;
     g.lathe([x,r,z],[[rr+.006,h-.003],[rr-.003,h+.004],[rr-.021,h+.004],[rr-.031,h-.006]],{segs:close?40:18,c:silver,m:CHROME,e:[x,r,z,f]});
    }
  });
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
