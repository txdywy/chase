// Hand-built meshes based on the four physical Series 10 redemption castings.
// Independent SKU keys; no reused RLC paint or opening parts.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {SHAPES25D} from './road25d.js?v=1';
import {parts26} from './road26f.js?v=3';
const u=x=>Math.max(0,Math.min(1,x)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(x,w)=>Math.exp(-((x/w)**2));
const common={ownDoors:true,fan:25,fairing:.11,crisp:.012,clearance:.032,shoulder:[.07,.065],sill:.15,flare:[.014,.60,.72],cuts:[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]]};
export const shapes={
 'nft-jgl67':{...common,front:.94,length:4.49,shoulder:[.045,.037],sill:.16,flare:[.019,.55,.72],
  body:[[0,.685,.693,.786],[.11,.746,.754,.826],[.37,.802,.813,.855],[.94,.866,.882,.868],[1.36,.908,.910,.862],[1.75,.935,.930,.853],[2.25,.946,.94,.855],[2.72,.953,.95,.859],[3.16,.967,.971,.869],[3.55,.975,.986,.872],[4.00,.983,.979,.865],[4.37,.983,.977,.839],[4.49,.979,.977,.825]],
  nose:[[.16,.03],[.24,.006],[.42,.004],[.51,.038],[.68,.065]],tail:[[.16,.18],[.33,.05],[.52,.01],[.72,.02],[.96,.015]],sweep:[.10,.035],
  roof:[[1.49,1.01],[1.64,1.13],[1.78,1.242],[1.93,1.36],[2.08,1.397],[2.32,1.407],[2.70,1.405],[3.10,1.398],[3.44,1.393],[3.80,1.38],[4.08,1.365],[4.22,1.345],[4.36,1.28],[4.48,1.08]],
  cabin:{a:1.42,b:2.02,c:4.12,d:4.49,base:.755,roof:.656,door:2.67,quarter:4.12,drop:.12,crown:.023,round:.033,blend:.11,margin:[.94,.91],flat:true,pull:[.10,.045,-.015,-.025],frit:.96},seat:2.32,trimming:['#1a1b1f','#36383a'],
  shoulderAt(d){const f=s(d/.22),r=s((4.49-d)/.22);return [.043+.018*Math.min(f,r),.035+.014*Math.min(f,r)];},
  bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.009*bump(x-.45,.085)*s(d/.20)*s((1.35-d)/.22);},
  sideWidth(d,y,{w,t,axles}){const arch=Math.max(...axles.map(([a,r])=>.018*bump(Math.hypot((d-a)/1.06,Math.max(0,y-r))-r-.032,.025)));const waist=s((d-1.25)/.3)*s((3.12-d)/.4);return w-.030*t*t+.012*bump(y-.68,.06)+arch-.012*waist*bump(y-.52,.13);},floor:d=>mix(.16,.21,s((d-4.13)/.33))
 },
 'nft-jhg80':{...common,front:.88,length:4.67,shoulder:[.065,.056],flare:[.017,.64,.74],sidewall:[.008,.014],
  body:[[0,.618,.645,.757],[.12,.70,.731,.817],[.34,.750,.796,.865],[.88,.813,.845,.897],[1.33,.851,.863,.891],[1.72,.883,.885,.879],[2.12,.891,.902,.876],[2.58,.902,.919,.879],[3.03,.924,.951,.896],[3.60,.951,.978,.901],[4.06,.947,.967,.886],[4.43,.901,.915,.852],[4.67,.869,.882,.820]],
  nose:[[.14,.051],[.19,.007],[.33,.011],[.39,.05],[.51,0],[.63,.035]],tail:[[.16,.12],[.33,.04],[.48,.009],[.64,0],[.86,.025]],sweep:[.13,.07],
  roof:[[1.60,.93],[1.72,1.00],[1.86,1.115],[2.03,1.24],[2.18,1.307],[2.36,1.342],[2.56,1.35],[2.76,1.348],[2.96,1.335],[3.14,1.308],[3.36,1.25],[3.56,1.17],[3.78,1.09],[4.0,.98]],
  cabin:{a:1.47,b:2.23,c:3.15,d:4.01,base:.73,roof:.558,door:2.91,quarter:3.56,crown:.026,round:.073,margin:[.92,.84]},seat:2.58,trimming:['#202226','#262831'],
  floor:d=>mix(.15,.21,s((d-4.28)/.32)),
  shoulderAt(d){const f=s((d-.22)/.35)*s((1.55-d)/.38),r=s((d-2.85)/.35)*s((4.65-d)/.34);return [.053+.040*f+.064*r,.044+.029*f+.045*r];},
  bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.012*bump(x-.23,.14)*s(d/.25)*s((1.55-d)/.35)-.014*bump(x-.57,.12)*s((1.55-d)/.5);},
  sideWidth(d,y,{w,t,axles}){const arch=Math.max(...axles.map(([a,r])=>.020*bump(Math.hypot(d-a,Math.max(0,y-r))-r-.033,.035)));const waist=s((d-1.22)/.34)*s((2.95-d)/.40);return w-.032*t*t-.027*waist*bump(y-.52,.18)+arch+.012*bump(y-.25,.06)*waist;}
 },
 'nft-jgl65':{...common,front:.85,length:4.49,shoulder:[.093,.080],sill:.165,flare:[.008,.62,.79],sidewall:[.031,.032],clearance:.022,
  body:[[0,.599,.656,.77],[.065,.641,.706,.83],[.14,.684,.750,.891],[.30,.734,.809,.933],[.53,.775,.853,.958],[.85,.805,.892,.962],[1.05,.827,.885,.947],[1.24,.852,.872,.935],[1.49,.875,.884,.905],[1.80,.891,.915,.883],[2.22,.905,.922,.882],[2.67,.925,.937,.897],[3.04,.943,.973,.943],[3.28,.952,.992,.956],[3.49,.966,1.012,.967],[3.76,.957,.995,.954],[4.02,.938,.962,.906],[4.27,.880,.910,.880],[4.49,.851,.888,.831]],
  nose:[[.14,.037],[.20,.005],[.28,.020],[.36,.008],[.44,.035],[.52,.013],[.60,.025],[.66,.057]],tail:[[.18,.20],[.35,.078],[.52,.01],[.70,0],[.88,.020]],sweep:[.235,.09],
  roof:[[1.24,.925],[1.40,1.052],[1.58,1.174],[1.80,1.302],[2.00,1.38],[2.21,1.408],[2.47,1.42],[2.74,1.417],[3.02,1.404],[3.29,1.388],[3.55,1.346],[3.78,1.286],[4.02,1.176],[4.20,1.056],[4.34,.947]],
  cabin:{a:1.15,b:1.99,c:3.52,d:4.34,base:.744,roof:.553,door:2.56,quarter:3.65,crown:.031,round:.091,cap:'#11161e',margin:[.92,.85],taper:.18,slant:true,plan:z=>.033*s((z-3.12)/1.20)},seat:2.53,trimming:['#13161d','#2c3037',true],
  shoulderAt(d){const f=s((d-.17)/.4)*s((1.38-d)/.36),r=s((d-2.75)/.34)*s((4.49-d)/.30);return [.065+.045*f+.080*r,.05+.033*f+.065*r];},
  bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.021*bump(x-.18,.20)*s((d-.15)/.40)*s((1.45-d)/.32)-.025*bump(x-.42,.09)*s((d-.30)/.25)*s((1.1-d)/.24);},
  sideWidth(d,y,{w,t,axles}){const waist=s((d-1.20)/.32)*s((3.02-d)/.35);return w-.031*t*t-.074*waist*bump(y-.52,.15)+.012*bump(y-.73,.085)+.014*bump(y-.21,.07)*waist;},hem:(d,o)=>Math.max(o,.165,.20*(1-s(d/.25)),.22*s((d-4.13)/.33)),floor:()=>.165
 },
 // 1970 Dodge shares the B-body platform and inset rear window with the 1969 prototype,
 // but this physical NFT is the dramatic blown-engine custom, with its own face and livery.
 'nft-hxn10':{...SHAPES25D.charger,front:1.02,length:5.22,crown:-.03,
  // 1970 cast: sharper upper quarter crease and grille surrounds, low swept hardtop.
  roof:[[1.74,.998],[1.88,1.115],[2.03,1.236],[2.17,1.292],[2.43,1.325],[2.72,1.327],[3.03,1.32],[3.30,1.298],[3.51,1.259],[3.74,1.18],[3.96,1.09],[4.12,1.036]],
  cabin:{...SHAPES25D.charger.cabin,b:2.17,c:3.34,margin:[.945,.86],round:.065,paint:null,cap:null,chrome:true},
  shoulderAt(d){const end=1-Math.min(s(d/.26),s((5.22-d)/.3));return [.093-.045*end,.071-.033*end];},
  sideWidth(d,y,{w,t,axles}){const arch=Math.max(...axles.map(([a,r])=>.015*bump(Math.hypot((d-a)/1.08,Math.max(0,y-r))-r-.030,.037)));const arc=.70+.025*s((d-2.5)/.9);return w-.076*t**2.6+arch+.017*bump(y-arc,.072)-.020*s((d-1.35)/.35)*s((2.92-d)/.44)*bump(y-.48,.16);},trimming:['#2278ae','#0c416a',true],seat:2.68}
};
export const wheels={
 'nft-jgl67':{twist:0,count:10,width:.011,lip:.019,dish:.028,polished:true,hub:true,caliper:'#434449'},
 'nft-jhg80':{twist:0,count:5,width:.039,lip:.020,dish:.035,cap:'#ecece5',caliper:'#4b4d50'},
 'nft-jgl65':{twist:0,count:10,width:.012,lip:.014,dish:.03,hub:true,caliper:'#282a2b'},
 'nft-hxn10':{twist:0,count:10,width:.014,lip:.023,dish:.042,hub:true,caliper:'#33363c',matt:true}
};
function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,CARBON,steel,range,grid,lin}=kit,{shop,letters}=clubTools(kit),{arch,blade}=forms26(kit);
 const black=lin('#0b0d11'),dark=lin('#25282e'),red=lin('#ab1719'),white=lin('#e2eaf1'),amber=lin('#d67d12'),silver=lin('#b9bfc6'),blue=lin('#2b71a6'),bronze=lin('#ad8960'),satin=C(.35,.1,.35),gloss=C(.18,.04,.88);
 const deck=ctx=>(x,d,l)=>ctx.bonnet(d,x,l);
 const door=(ctx,pts)=>{if(!ctx.far)ctx.line(ctx.side,pts,.0048,black,satin,.011,true);};
 const wing=(ctx,y,chord=.25,w=.84,d=ctx.G.L-.4)=>{
  const {g,dz,twin,hero,hi,paint,PAINT}=ctx;
  twin(()=>grid(g,[[.59,y-.24,d-.16],[.70,y-.12,d-.05],[.73,y,d]].map(([x,h,z])=>[[x-.027,h,dz(z)],[x+.027,h,dz(z)],[x+.027,h,dz(z+.12)],[x-.027,h,dz(z+.12)]]),paint,PAINT));
  g.wing({x0:-w,x1:w,z:dz(d),y,chord,aoa:.09,th:.095,camber:-.012,te:.045,steps:hero?6:hi?3:1,c:paint,m:PAINT});
 };
 const mirror=(ctx,d,y,x=.87)=>{const {g,dz,twin,paint,PAINT,hi,far}=ctx,{rod}=shop(ctx);if(far)return;twin(()=>{rod([[x-.17,y-.05,d-.02],[x-.02,y+.015,d+.03]],.014,black,satin);g.loft([[-.065,.4],[-.03,.88],[.02,1],[.08,.56]].map(([v,k])=>({z:dz(d+v),x:x+.035,w:.11*k,top:y+.048*k,bot:y-.030*k,e:3})),{seg:hi?12:6,sub:1,c:paint,m:PAINT});});};
 return {
 'nft-jgl67'(ctx){
  const {g,G,dz,twin,paint,PAINT,prow,stern,side,bonnet,blob,line,hi,far,pane,rail}=ctx,{tip}=shop(ctx);
  twin(()=>{
   // Restored rear cargo glazing; a thin black C-pillar separates the rear door from the last window.
   const post=range(hi?5:2,t=>mix(3.40,3.475,t));grid(g,post.map(d=>[.16,.90].map(t=>{const y=mix(.946,rail(d)[1]-.030,t),q=pane(d,y);return [q[0]+.004,q[1],q[2]];})),black,satin);
   // Rectangular Audi grille below bonnet, twin-lens headlights, fogs and bumper strip.
   blob(prow,[[-.01,.49,.67],[.36,.49,.68],[.50,.50,.65]],black,satin,.016,{r0:0,r1:.012,rim:[.009,silver,METAL,.004]});
   if(hi)for(let j=0;j<5;j++)line(prow,[[0,.51+j*.025],[.48,.51+j*.025]],.005,silver,satin,.026,true);
   blob(prow,[[.51,.50,.66],[.70,.50,.67],[.79,.51,.65]],white,LENS,.013,{r0:.010,r1:.01,rim:[.008,black,satin,.005]});
   line(prow,[[.51,.52],[.79,.52]],.009,amber,LENS,.027,true);
   blob(prow,[[.16,.22,.34],[.58,.21,.34],[.74,.24,.35]],black,satin,.017,{r0:.016,r1:.01});
   blob(prow,[[.59,.33,.43],[.75,.33,.43]],white,LENS,.020,{r0:.01,r1:.012});
   for(const [a,b] of [[.14,.50],[1.40,3.10],[4.03,4.30]]){line(side,[[a,.398],[b,.405]],.015,black,satin,.013,true);line(side,[[a,.245],[b,.245]],.017,black,satin,.012,true);}
   door(ctx,[[1.57,.93],[1.58,.44],[1.65,.255],[2.6,.255],[2.62,.94]]);
   door(ctx,[[2.62,.94],[2.62,.31],[3.39,.31],[3.49,.61],[3.49,.95]]);
   blob(stern,[[.48,.67,.84],[.71,.65,.84],[.82,.65,.84]],red,LIGHT,.014,{r0:.008,r1:.012});
   line(stern,[[.49,.705],[.82,.705]],.017,white,LENS,.023,true);
   tip(.52,.29,G.L+.03,.052);
  });
  if(hi)for(let i=0;i<4;i++){const x=-.105+i*.070,y=.599;g.lathe([x,y,prow(x,y,.034)[2]],[[.046,0],[.044,.008],[.036,.008],[.035,0]],{axis:'z',segs:16,c:silver,m:METAL});}
  mirror(ctx,1.64,.98,.86);
  // Tailgate top spoiler integrated into tall wagon roof, with roof rails.
  g.wing({x0:-.70,x1:.70,z:dz(4.25),y:1.345,chord:.25,aoa:.05,th:.10,camber:0,te:.025,steps:hi?4:1,c:paint,m:PAINT});
  if(!far)twin(()=>shop(ctx).rod([[.598,1.39,2.15],[.595,1.435,2.33],[.594,1.435,3.80],[.595,1.39,3.99]],.013,black,satin));
 },
 'nft-jhg80'(ctx){
  const {g,G,dz,twin,paint,PAINT,prow,stern,side,bonnet,blob,line,hi,far}=ctx,{tip}=shop(ctx);
  twin(()=>{
   blob(prow,[[-.012,.435,.575],[.20,.42,.57],[.35,.43,.56]],black,satin,.016,{r0:0,r1:.014});
   blob(prow,[[.39,.47,.65],[.65,.49,.65],[.79,.49,.61]],white,LENS,.016,{r0:.01,r1:.018,rim:[.009,black,satin,.008]});
   line(prow,[[.40,.48],[.76,.49]],.012,white,LENS,.023,true);
   blob(prow,[[.07,.19,.35],[.46,.18,.39],[.71,.19,.35]],black,satin,.021,{r0:.015,r1:.02});
   blob(prow,[[.62,.34,.41],[.78,.34,.40]],amber,LENS,.01,{r0:.01,r1:.01});
   grid(g,[[0,-.025],[.54,.005],[.81,.15],[.86,.33]].map(([x,d])=>[[x,.13,dz(d)],[x,.155,dz(d)],[x,.16,dz(d+.14)]]),black,CARBON);
   door(ctx,[[1.60,.87],[1.57,.59],[1.65,.27],[2.98,.27],[3.01,.48],[3.08,.87]]);
   if(!far)line(side,[[2.70,.80],[2.90,.80]],.013,silver,METAL,.014,true);
   // R33 trademark pairs of red round tail lights, larger outboard.
   blob(stern,[[.23,.564,.805],[.51,.55,.82],[.82,.54,.81]],dark,gloss,.017,{r0:.01,r1:.012});
   for(const [x,r] of [[.42,.078],[.67,.100]]){g.lathe([x,.68,stern(x,.68,.027)[2]],[[r,0],[r,.012],[r*.82,.018],[r*.82,.008],[.001,.008]],{axis:'z',segs:hi?20:10,c:red,m:LIGHT});}
   tip(.65,.24,G.L+.025,.066);
  });
  mirror(ctx,1.64,.91,.88);wing(ctx,1.22,.29,.86,4.25);
 },
 'nft-jgl65'(ctx){
  const {g,G,S,dz,twin,paint,PAINT,front,rear,prow,stern,side,bonnet,blob,line,hero,close,hi,far}=ctx,{box,rod}=shop(ctx);
  twin(()=>{
   // The racing widebody has actual add-on flared wing pressings and deep recessed door channels.
   // A separately rolled arch meets the independent skirt, as on the RLC E30.
   for(const k of [0,1])arch(ctx,k,[[-.008,-.012],[-.003,.015],[.008,.030],[.033,.036],[.070,.029],[.107,.015],[.150,.004],[.182,-.004]],.185,.17);
   // The full-width low central brake inlet, angular outer air ducts, and copper/white LED eyebrow.
   blob(prow,[[-.02,.206,.473],[.24,.205,.480],[.44,.218,.466],[.56,.25,.430]],black,satin,.024,{n:16,across:4,r0:0,r1:.025,rim:[.008,dark,CARBON,.003]});
   if(hi)for(const x of [.14,.32,.47])line(prow,[[x,.23],[x+.025,.43]],.014,dark,CARBON,.031,true);
   blob(prow,[[.61,.250,.458],[.79,.228,.454],[.89,.278,.424]],black,satin,.026,{n:12,across:4,r0:.016,r1:.016,rim:[.008,paint,PAINT,.003]});
   // Lip line, central grille slit, lens under the sloping bonnet corners, clear geometric triangular lamps.
   blob(prow,[[-.025,.490,.551],[.22,.481,.551],[.43,.503,.581]],black,gloss,.018,{n:12,across:3,r0:0,r1:.012});
   // The blue die-cast's lamp housing is dark and angular; a thin
   // silver-blue optical trace is visible, not a solid white headlamp.
   line(prow,[[0,.546],[.24,.534],[.46,.561],[.57,.586]],.011,paint,PAINT,.021,true);
   blob(prow,[[.45,.50,.597],[.60,.496,.637],[.72,.517,.655],[.83,.548,.643]],black,gloss,.019,{n:16,across:4,r0:.009,r1:.012,rim:[.005,paint,PAINT,.005]});
   line(prow,[[.49,.566],[.61,.570],[.78,.613],[.71,.550]],.009,lin('#98aabd'),LENS,.026,true);
   line(prow,[[.04,.563],[.11,.564],[.04,.521]],.006,bronze,METAL,.023,true);
   // Flat carbon splitter with vertical rounded edge and a full-width curved forward lip.
   blade(ctx,front,.01,[[.100,.025],[.103,.067],[.117,.083],[.137,.076],[.147,.018]],black,CARBON,{end:.92});
   grid(g,[[0,-.039],[.58,-.026],[.88,.112],[.99,.45]].map(([x,d])=>[[x,.107,dz(d)],[x,.131,dz(d+.12)],[x,.145,dz(d+.23)]]),black,CARBON);
   grid(g,[[1.26,.945],[1.52,.902],[2.1,.901],[2.80,.925],[3.21,.968]].map(([d,x])=>[[x-.075,.174,dz(d)],[x+.044,.160,dz(d)],[x+.035,.116,dz(d)],[x-.04,.113,dz(d)]]),black,CARBON);
   door(ctx,[[1.47,.915],[1.46,.65],[1.57,.29],[2.59,.29],[2.64,.94]]);
   door(ctx,[[2.64,.94],[2.64,.31],[3.15,.31],[3.29,.68],[3.29,.98]]);
   // Lower molded diffuser; continuous center line is shared by the mirrored halves.
   const apron=[[0,G.L-.24],[.30,G.L-.26],[.58,G.L-.25],[.79,G.L-.20],[.92,G.L-.13]];
   grid(g,apron.map(([x,d])=>[[x,.369,dz(d)],[x,.32,dz(Math.min(G.L-.045,d+.14))],[x,.25,dz(Math.min(G.L+.014,d+.22))],[x,.155,dz(Math.min(G.L+.014,d+.23))],[x,.115,dz(Math.min(G.L+.014,d+.22))],[x,.11,dz(d-.09)]]),black,CARBON,true);
   // Compact tapered ribs belong inside the connected lower shell, ending
   // at a common rolled lip rather than floating out as rectangular teeth.
   for(const x of [.18,.42,.65,.82]){
    const z=G.L-(x>.7?.08:.025);g.plateX(x,[[z-.27,.13],[z-.19,.27],[z-.06,.302],[z+.015,.153],[z-.025,.115]].map(([d,y])=>[dz(d),y]),.024,dark,CARBON);
   }
   grid(g,[[0,.113],[.45,.113],[.78,.119],[.94,.142]].map(([x,y])=>[[x,y+.035,dz(G.L-.09)],[x,y+.027,dz(G.L+.014)],[x,y,dz(G.L+.014)],[x,y,dz(G.L-.07)]]),black,CARBON,true);
  });
  // One continuous physical rear hatch panel across the body's centre.
  // Full-width surfaces avoid a false central shut line through the lamp.
  blob(stern,[[-.75,.77,.85],[-.44,.78,.83],[0,.79,.835],[.44,.78,.83],[.75,.77,.85]],black,gloss,.017,{n:hero?28:hi?14:8,r0:.009,r1:.009});
  line(stern,[[-.79,.80],[-.73,.826],[-.45,.81],[0,.81],[.45,.81],[.73,.826],[.79,.80]],.011,red,LIGHT,.026,true);
  blob(stern,[[-.70,.67,.746],[-.60,.61,.744],[-.36,.57,.743],[0,.594,.743],[.36,.57,.743],[.60,.61,.744],[.70,.67,.746]],lin('#1e315e'),C(.28,.09,.7),.012,{n:hero?28:hi?16:8,across:4,r0:.016,r1:.016,rim:[.008,paint,PAINT,.009]});
  line(stern,[[-.69,.675],[-.58,.60],[-.32,.574],[0,.588],[.32,.574],[.58,.60],[.69,.675]],.010,lin('#465778'),gloss,.021,true);
  line(stern,[[-.77,.513],[-.42,.477],[0,.49],[.42,.477],[.77,.513]],.009,paint,PAINT,.016,true);
  if(hi){letters(g,stern,'CUPRA',0,.655,.225,.034,silver,METAL,{lift:.033});line(stern,[[-.040,.726],[0,.685],[.040,.726],[0,.707],[-.040,.726]],.006,silver,METAL,.032,true);}
  mirror(ctx,1.40,.956,.86);
  // Actual JGL65 is a hatch, with a short upright rear deck, two
  // substantial blue cast mounts and an integral rounded-end wing.
  twin(()=>{
   g.plateX(.57,[[3.93,.957],[4.10,.958],[4.19,1.270],[4.16,1.326],[4.02,1.325],[3.97,1.135]].map(([d,y])=>[dz(d),y]),.096,paint,PAINT);
   g.plateX(.933,[[4.01,1.276],[4.00,1.335],[4.07,1.368],[4.29,1.36],[4.38,1.33],[4.38,1.282],[4.29,1.257],[4.08,1.258]].map(([d,y])=>[dz(d),y]),.035,paint,PAINT);
  });
  g.wing({x0:-.948,x1:.948,z:dz(4.04),y:1.296,chord:.31,aoa:.07,th:.13,camber:.006,te:.035,steps:hero?18:close?12:hi?8:4,c:paint,m:PAINT});
  // Gold header and the two white roof stripes are sampled from the
  // actual glass / crown, never placed on the wrong bonnet.
  if(ctx.screen){
   const strip=(k,t0,t1,u0,u1,col)=>grid(g,range(hero?16:close?10:hi?6:3,t=>range(hero?20:close?12:hi?8:4,u=>{
    const p=ctx.screen(k,mix(t0,t1,t),mix(u0,u1,u));return [p[0],p[1]+.004,p[2]-(k===0?.005:0)];
   })),col,C(.46,0,.15),true);
   strip(0,.80,.96,-.91,.91,bronze);
   for(const sign of [-1,1])strip(1,.02,.86,sign*.23,sign*.30,white);
  }
 },
 'nft-hxn10'(ctx){
  const {g,G,dz,twin,paint,PAINT,prow,stern,side,bonnet,blob,line,hi,far,hero}=ctx,{tip,box,rod,drum}=shop(ctx);
  twin(()=>{
   // 1970 full-width recessed grille, with the bright chrome loop around it.
   blob(prow,[[-.016,.48,.67],[.43,.47,.67],[.79,.48,.66],[.87,.50,.64]],black,satin,.023,{r0:0,r1:.02,rim:[.016,silver,METAL,.008]});
   if(hi)for(let j=0;j<5;j++)line(prow,[[.02,.50+j*.03],[.82,.50+j*.03]],.005,silver,METAL,.032,true);
   line(prow,[[0,.450],[.70,.448],[.91,.475]],.041,silver,CHROME,.018,true);
   blob(prow,[[.48,.32,.39],[.67,.32,.39]],white,LENS,.02,{r0:.012,r1:.012});
   door(ctx,[[1.76,.905],[1.72,.82],[1.72,.34],[1.79,.31],[3.04,.31],[3.09,.36],[3.11,.90]]);
   if(!far)line(side,[[2.85,.804],[3.03,.804]],.013,steel,METAL,.020,true);
   blob(stern,[[.12,.78,.88],[.40,.77,.88],[.81,.77,.87]],black,gloss,.015,{r0:.01,r1:.014});
   line(stern,[[.16,.825],[.77,.824]],.036,red,LIGHT,.027,true);
   line(stern,[[0,.67],[.56,.66],[.90,.68]],.038,silver,CHROME,.018,true);tip(.52,.31,G.L+.015,.048);
   // Molded blue glasshouse interior and trailing chrome exhaust.
   rod([[.46,.27,2.0],[.55,.25,3.30],[.55,.29,4.84]],.036,steel,METAL);
  });
  // Massive protruding Roots blower and dual inlets, the real custom casting's signature.
  g.loft([[.90,.22,.92,1.05],[.99,.29,.90,1.14],[1.18,.30,.90,1.16],[1.44,.27,.92,1.16],[1.59,.21,.94,1.10]].map(([d,w,b,t])=>({z:dz(d),x:0,w,bot:b,top:t,e:3.2})),{seg:hi?20:8,sub:1,c:steel,m:METAL});
  g.loft([[.96,.18,1.12,1.19],[1.10,.25,1.13,1.22],[1.38,.25,1.13,1.22],[1.49,.16,1.14,1.18]].map(([d,w,b,t])=>({z:dz(d),x:0,w,bot:b,top:t,e:4})),{seg:hi?18:8,sub:1,c:silver,m:CHROME});
  for(const x of [-.13,.13]){drum([x,1.24,1.08],'z',[[.077,-.07],[.084,.10],[.065,.10],[.062,.04],[.001,.04]],silver,CHROME);box(x,1.239,.966,.12,.12,.027,black,satin);}
  if(hi)for(let k=0;k<7;k++)for(const x of [-.294,.294])box(x,1.034,1.03+k*.070,.018,.08,.024,steel,CHROME);
  for(const x of [-.29,.29])rod([[x,.96,1.38],[x,1.1,1.42],[x*.64,1.20,1.42]],.018,steel,METAL);
  if(hi){const {branded}=parts26(kit);for(const k of [0,1]){const r=k?G.rR:G.rF;branded(ctx,k,'HOT WHEELS',r-.028,.018,.22);branded(ctx,k,'RADIAL TIRES',r-.029,.018,.25,Math.PI);}}
  mirror(ctx,1.92,.99,.91);
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
