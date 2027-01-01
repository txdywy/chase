// Hand-built meshes based on the four physical Series 10 redemption castings.
// Independent SKU keys; no reused RLC paint or opening parts.
import {rs2,rs2Shape} from './roadaudi.js?v=1';
import {castingTools} from './roadnft-details.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {SHAPES25D} from './road25d.js?v=4';
import {parts26} from './road26f.js?v=4';
const u=x=>Math.max(0,Math.min(1,x)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(x,w)=>Math.exp(-((x/w)**2));
const common={ownDoors:true,fan:25,fairing:.11,crisp:.012,clearance:.032,shoulder:[.07,.065],sill:.15,flare:[.014,.60,.72],cuts:[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]]};
export const shapes={
 // the Avant of roadaudi.js
 'nft-jgl67':rs2Shape,
 'nft-jhg80':{...common,front:.88,length:4.67,shoulder:[.065,.056],flare:[.017,.64,.74],sidewall:[.037,.041],well:.602,
  body:[[0,.675,.692,.779],[.12,.712,.747,.835],[.34,.756,.801,.87],[.88,.813,.845,.897],[1.33,.851,.863,.891],[1.72,.883,.885,.879],[2.12,.891,.902,.876],[2.58,.902,.919,.879],[3.03,.924,.951,.896],[3.60,.951,.978,.901],[4.06,.947,.967,.886],[4.43,.901,.915,.852],[4.67,.869,.882,.820]],
  nose:[[.14,.051],[.19,.007],[.33,.011],[.39,.05],[.51,0],[.63,.035]],tail:[[.16,.12],[.33,.04],[.48,.009],[.64,0],[.86,.025]],sweep:[.13,.07],
  roof:[[1.60,.93],[1.72,1.00],[1.86,1.115],[2.03,1.24],[2.18,1.307],[2.36,1.342],[2.56,1.35],[2.76,1.348],[2.96,1.335],[3.14,1.308],[3.36,1.25],[3.56,1.17],[3.78,1.09],[4.0,.98]],
  cabin:{a:1.47,b:2.23,c:3.15,d:4.01,base:.755,roof:.594,door:2.94,quarter:3.58,crown:.034,round:.093,margin:[.942,.801],pull:[.155,.08,-.04,-.06],blend:.28},seat:2.58,trimming:['#202226','#262831'],
  floor:d=>mix(.15,.21,s((d-4.28)/.32)),
  shoulderAt(d){const f=s((d-.22)/.35)*s((1.55-d)/.38),r=s((d-2.85)/.35)*s((4.65-d)/.34);return [.053+.040*f+.064*r,.044+.029*f+.045*r];},
  bonnet(d,x,{yc,yh,f}){return mix(yc,yh,s((f-.22)/.64))+.019*bump(x-.34,.089)*s(d/.25)*s((1.55-d)/.35)-.014*bump(x-.57,.12)*s((1.55-d)/.5);},
  sideWidth(d,y,{w,t,axles}){const arch=Math.max(...axles.map(([a,r])=>.020*bump(Math.hypot(d-a,Math.max(0,y-r))-r-.033,.035)));const waist=s((d-1.22)/.34)*s((2.95-d)/.40);return w-.032*t*t-.034*waist*bump(y-.52,.18)+arch+.027*bump(y-.235,.06)*waist+.012*waist*bump(y-.734,.038);}
 },
 'nft-jgl65':{...common,front:.85,length:4.49,shoulder:[.093,.080],sill:.165,flare:[.008,.62,.79],sidewall:[.031,.032],clearance:.022,
  body:[[0,.599,.656,.77],[.065,.641,.706,.83],[.14,.684,.750,.891],[.30,.734,.809,.933],[.53,.775,.853,.958],[.85,.805,.892,.962],[1.05,.827,.885,.947],[1.24,.852,.872,.935],[1.49,.875,.884,.905],[1.80,.891,.915,.883],[2.22,.905,.922,.882],[2.67,.925,.937,.897],[3.04,.943,.973,.943],[3.28,.952,.992,.956],[3.49,.966,1.012,.967],[3.76,.957,.995,.954],[4.02,.938,.962,.906],[4.27,.880,.910,.880],[4.49,.851,.888,.831]],
  nose:[[.14,.037],[.20,.005],[.28,.020],[.36,.008],[.44,.035],[.52,.013],[.60,.025],[.66,.057]],tail:[[.18,.20],[.35,.078],[.52,.01],[.70,0],[.88,.020]],sweep:[.235,.09],
  roof:[[1.24,.925],[1.40,1.052],[1.58,1.174],[1.80,1.302],[2.00,1.38],[2.21,1.408],[2.47,1.42],[2.74,1.410],[3.02,1.389],[3.29,1.347],[3.55,1.282],[3.78,1.187],[4.06,1.056],[4.28,.947]],
  cabin:{a:1.15,b:1.99,c:3.27,d:4.28,base:.744,roof:.553,door:2.56,quarter:3.56,crown:.031,round:.091,cap:'#11161e',margin:[.92,.85],taper:.24,slant:true,plan:z=>.065*s((z-2.9)/1.20)},seat:2.53,trimming:['#13161d','#2c3037',true],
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
  sideWidth(d,y,{w,t,axles}){const arch=Math.max(...axles.map(([a,r])=>.015*bump(Math.hypot((d-a)/1.08,Math.max(0,y-r))-r-.030,.037)));const arc=.70+.025*s((d-2.5)/.9);return w-.076*t**2.6+arch+.017*bump(y-arc,.072)-.020*s((d-1.35)/.35)*s((2.92-d)/.44)*bump(y-.48,.16);},trimming:['#161719','#2b2d31',true],seat:2.68}
};
export const wheels={
 'nft-jgl67':{twist:0,count:10,width:.025,lip:.014,dish:.018,taper:[1.14,.92,.88,1.19],polished:true,hub:true,caliper:'#bd2129'},
 'nft-jhg80':{twist:0,count:5,width:.035,lip:.021,dish:.021,taper:[1.16,.92,.78,1.12],tone:'#fffaf6',enamel:true,unpolished:true,cap:'#aba8a7',caliper:'#4b4d50'},
 'nft-jgl65':{twist:0,count:10,width:.023,lip:.013,dish:.023,taper:[1.28,.92,.72,1.06],hub:true,caliper:'#272c38'},
 'nft-hxn10':{twist:0,count:8,width:.034,lip:.015,dish:.049,tone:'#111214',hub:true,caliper:'#33363c',matt:true}
};
function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,CARBON,steel,range,grid,lin}=kit,{shop,letters}=clubTools(kit),{arch,blade}=forms26(kit);
 const black=lin('#0b0d11'),dark=lin('#25282e'),red=lin('#ab1719'),white=lin('#e2eaf1'),amber=lin('#d67d12'),silver=lin('#b9bfc6'),blue=lin('#2b71a6'),bronze=lin('#ad8960'),satin=C(.35,.1,.35),gloss=C(.18,.04,.88);
 const deck=ctx=>(x,d,l)=>ctx.bonnet(d,x,l);
 const door=(ctx,pts)=>{if(!ctx.far)ctx.line(ctx.side,pts,.0048,black,satin,.011,true);};
 const mirror=(ctx,d,y,x=.87)=>{const {g,dz,twin,paint,PAINT,hi,far}=ctx,{rod}=shop(ctx);if(far)return;twin(()=>{rod([[x-.17,y-.05,d-.02],[x-.02,y+.015,d+.03]],.014,black,satin);g.loft([[-.065,.4],[-.03,.88],[.02,1],[.08,.56]].map(([v,k])=>({z:dz(d+v),x:x+.035,w:.11*k,top:y+.048*k,bot:y-.030*k,e:3})),{seg:hi?12:6,sub:1,c:paint,m:PAINT});});};
 return {
 'nft-jgl67'(ctx){rs2(kit)(ctx);if(ctx.far)return;const {hoop}=parts26(kit);for(const k of [0,1])hoop(ctx,k,[[.222,.001],[.217,.007],[.206,.007],[.202,-.003]],white,C(.19,.64,.71));},
 'nft-jhg80'(ctx){
  const {g,G,dz,twin,paint,PAINT,prow,stern,side,blob,line,hi,far}=ctx;
  const {bar}=shop(ctx),{deck,lens,solid,recess,bead}=castingTools(kit,ctx);
  const ruby=lin('#ec1c34'),smoke=lin('#373a42'),deepRed=lin('#641017'),innerRed=lin('#8c1722'),glassCol=lin('#514b40');
  recess(prow,[[-.359,.516,.616],[-.316,.478,.63],[0,.467,.641],[.316,.478,.63],[.359,.516,.616]],
   {lip:dark,mat:gloss,r:.018,l:.01,depth:.014});
  recess(prow,[[-.435,.189,.215],[-.354,.173,.372],[0,.166,.381],[.354,.173,.372],[.435,.189,.215]],{r:.025,l:.01,depth:.016});
  if(hi){
   for(const y of [.21,.241,.272,.303,.334])line(prow,[[-.352,y],[0,y-.006],[.352,y]],.008,smoke,METAL,.021);
   line(prow,[[-.31,.556],[0,.552],[.31,.556]],.011,smoke,METAL,.021);
   line(prow,[[0,.513],[0,.571],[.047,.571],[.047,.544],[0,.543],[.049,.51]],.009,ruby,LIGHT,.03);
  }
  // Two airfoil surfaces with swept, curved outboard supports.
  solid(0,[[4.146,1.402,1.12,1.136],[4.197,1.475,1.115,1.156],[4.357,1.486,1.134,1.163],[4.414,1.472,1.158,1.169]],paint,PAINT,7);
  solid(0,[[4.034,1.234,.906,.937],[4.132,1.333,.913,.954],[4.26,1.383,.904,.941]],paint,PAINT,6);
  blob(stern,[[-.708,.206,.304],[-.42,.169,.323],[0,.165,.31],[.42,.169,.323],[.708,.206,.304]],black,CARBON,.015,{n:22,across:4});
  twin(()=>{
   bead(true,white,satin,.024);bead(false,white,satin,.024);
   solid(.68,[[4.001,.079,.902,.933,.604],[4.117,.097,.899,1.038,.639],[4.239,.102,.908,1.16,.688],
    [4.367,.088,1.047,1.185,.727],[4.42,.052,1.142,1.177,.735]],paint,PAINT);
   blob(prow,[[.353,.484,.604],[.422,.479,.644],[.667,.492,.647],[.792,.534,.635]],
    dark,gloss,.014,{n:22,across:6,r0:.022,r1:.023,rim:[.012,black,satin]});
   for(const [x,r] of [[.456,.048],[.597,.053],[.711,.033]]){
    const y=.56+.026*(x-.45);
    lens(prow,x,y,r,ctx.close?smoke:silver,gloss,{l:.019,aspect:.91});
    if(ctx.close)lens(prow,x,y,r*.53,white,LENS,{l:.032,aspect:.91,ring:silver,rim:METAL});
   }
   line(prow,[[.384,.496],[.61,.504],[.766,.531]],.009,silver,METAL,.026);
   recess(prow,[[.473,.201,.304],[.542,.195,.344],[.713,.207,.352],[.789,.228,.327]],{lip:dark,mat:gloss,r:.037});
   lens(prow,.68,.277,.042,amber,LENS,{l:.024});
   recess(prow,[[.291,.411,.444],[.422,.408,.444]],{r:.011,n:8,depth:.009});
   bar([[0,.012],[.529,.039],[.779,.112],[.844,.226],[.863,.377]],[[.179,.083],[.151,-.027],[.102,-.022],[.097,.132]],black,CARBON);
   door(ctx,[[1.532,.836],[1.521,.581],[1.599,.272],[2.933,.272],[3.008,.49],[3.035,.867]]);
   if(!far){
    line(deck,[[0,.066],[.306,.058],[.484,.152],[.586,.778],[.645,1.486]],.006,black,satin,.008,true);
    recess(side,[[2.695,.759,.815],[2.876,.759,.815]],{lip:paint,r:.024,n:10,depth:.009});
    line(side,[[2.711,.797],[2.851,.797]],.018,smoke,METAL,.019);
    line(side,[[1.342,.176],[2.915,.178],[3.124,.217]],.026,paint,PAINT,.014);
   }
   blob(stern,[[.218,.601,.789],[.304,.562,.825],[.684,.557,.832],[.831,.609,.802]],dark,gloss,.012,{n:20,r0:.054,r1:.042});
   for(const [x,r] of [[.398,.087],[.666,.107]]){
    lens(stern,x,.691,r,deepRed,LIGHT,{ring:black,rim:gloss,l:.018});
    if(hi)lens(stern,x,.691,r*.57,innerRed,gloss,{ring:deepRed,rim:gloss,l:.045});
   }
   line(stern,[[.301,.524],[.566,.524],[.774,.536]],.011,silver,METAL,.014);
  });
  // Exact HWC rear photo: one dark driver's-side exhaust, not twin polished tips.
  g.lathe([-.61,.218,dz(G.L+.016)],[[.072,-.070],[.071,.005],[.058,.009],[.055,-.035],[.001,-.035]],{axis:'z',segs:hi?20:8,c:dark,m:METAL});
  // Rounded gunmetal lower bumper and crease, documented black/gold vanity plate.
  blob(stern,[[-.80,.175,.365],[-.58,.18,.470],[0,.195,.495],[.58,.18,.470],[.80,.175,.365]],lin('#34363d'),C(.34,.055,.52),.013,{n:hi?18:10,across:4,r0:.025,r1:.025,rim:[.005,paint,PAINT,.006]});
  // Brown-smoked molded window insert and dark recessed lower plate.
  blob(stern,[[-.25,.326,.456],[-.15,.306,.471],[.15,.306,.471],[.25,.326,.456]],black,satin,.022,{n:hi?16:8,across:3,r0:.014,r1:.014,rim:[.008,lin('#41444a'),satin,.012]});
  if(hi){letters(g,stern,'SEE YA',0,.386,.21,.040,lin('#b29b5c'),METAL,{lift:.043});letters(g,stern,'GT',-.012,.686,.074,.041,silver,METAL,{lift:.025});letters(g,stern,'R',.06,.686,.033,.042,red,LENS,{lift:.027});}
  for(let j=0;j<g.v.length;j+=17)if(g.v[j+9]===5){for(let k=0;k<3;k++)g.v[j+6+k]=glassCol[k];g.v[j+11]=.85;}
 },
 'nft-jgl65'(ctx){
  const {g,G,S,dz,twin,paint,PAINT,front,rear,prow,stern,side,bonnet,blob,line,hero,close,hi,far}=ctx,{box,rod}=shop(ctx);
  const brass=lin('#d99d41'),anodized=C(.19,.71,.67),smoke=lin('#142037'),{hoop}=parts26(kit);
  twin(()=>{
   if(!far)grid(g,range(hi?14:6,t=>[.823,.908,.993].map(v=>{
    const p=ctx.screen(0,v,t*.963);
    return [p[0],p[1]+.006,p[2]-.006];
   })),brass,anodized);
   if(hi){
    for(let j=0;j<4;j++){
     const x=.64+j*.063;
     line(prow,[[x,.272],[x-.022,.423]],.013,dark,CARBON,.031);
    }
    line(side,[[1.421,.183],[2.215,.18],[2.928,.185]],.011,brass,anodized,.011);
    line(prow,[[0,.575],[.051,.612],[.083,.603],[.029,.569],[.047,.546]],.009,brass,anodized,.031);
   }
   // The racing widebody has actual add-on flared wing pressings and deep recessed door channels.
   // A separately rolled arch meets the independent skirt, as on the RLC E30.
   for(const k of [0,1])arch(ctx,k,[[-.008,-.012],[-.003,.015],[.008,.030],[.033,.036],[.070,.029],[.107,.015],[.150,.004],[.182,-.004]],.185,.17);
   // The full-width low central brake inlet, angular outer air ducts, and copper/white LED eyebrow.
   blob(prow,[[-.02,.206,.473],[.24,.205,.480],[.44,.218,.466],[.56,.25,.430]],black,satin,.024,{n:16,across:4,r0:0,r1:.025,rim:[.008,dark,CARBON,.003]});
   if(hi)for(const x of [.14,.32,.47])line(prow,[[x,.23],[x+.025,.43]],.014,dark,CARBON,.031,true);
   blob(prow,[[.61,.250,.458],[.79,.228,.454],[.89,.278,.424]],black,satin,.026,{n:12,across:4,r0:.016,r1:.016,rim:[.008,paint,PAINT,.003]});
   // Lip line, central grille slit, lens under the sloping bonnet corners, clear geometric triangular lamps.
   blob(prow,[[-.025,.490,.551],[.22,.481,.551],[.43,.503,.581]],black,gloss,.018,{n:12,across:3,r0:0,r1:.012});
   line(prow,[[0,.546],[.24,.534],[.46,.561],[.57,.586]],.014,bronze,METAL,.023,true);
   blob(prow,[[.47,.50,.610],[.60,.496,.651],[.72,.517,.670],[.83,.548,.653]],black,gloss,.019,{n:16,across:4,r0:.009,r1:.012,rim:[.005,steel,METAL,.005]});
   blob(prow,[[.536,.548,.589],[.665,.542,.611],[.768,.576,.636]],smoke,LENS,.024,{r0:.006,r1:.009});
   line(prow,[[.50,.581],[.624,.588],[.78,.628],[.71,.546],[.57,.563],[.50,.581]],.011,white,LENS,.03,true);
   // Flat carbon splitter with vertical rounded edge and a full-width curved forward lip.
   blade(ctx,front,.01,[[.100,.025],[.103,.067],[.117,.083],[.137,.076],[.147,.018]],black,CARBON,{end:.92});
   grid(g,[[0,-.039],[.58,-.026],[.88,.112],[.99,.45]].map(([x,d])=>[[x,.107,dz(d)],[x,.131,dz(d+.12)],[x,.145,dz(d+.23)]]),black,CARBON);
   grid(g,[[1.26,.945],[1.52,.902],[2.1,.901],[2.80,.925],[3.21,.968]].map(([d,x])=>[[x-.075,.174,dz(d)],[x+.044,.160,dz(d)],[x+.035,.116,dz(d)],[x-.04,.113,dz(d)]]),black,CARBON);
   door(ctx,[[1.401,.876],[1.36,.641],[1.372,.208],[2.59,.208],[2.64,.929]]);
   door(ctx,[[2.59,.208],[3.032,.208],[3.075,.541],[3.205,.775],[3.206,.963]]);
   blob(stern,[[0,.762,.837],[.39,.754,.839],[.646,.736,.864],[.809,.809,.875]],black,gloss,.017,{r0:0,r1:.008});
   line(stern,[[0,.804],[.432,.797],[.624,.791],[.796,.856],[.589,.838],[.514,.802]],.019,red,LIGHT,.028,true);
   if(!far){
    line(stern,[[.47,.756],[.616,.634],[.716,.588],[.747,.486],[.707,.398]],.007,black,satin,.01);
    blob(stern,[[.515,.435,.487],[.758,.469,.515]],dark,CARBON,.014,{r0:.01,r1:.009});
   }
   grid(g,[[.05,.115],[.30,.12],[.60,.13],[.88,.18]].map(([x,y])=>[[x,y,dz(G.L-.30)],[x,y+.11,dz(G.L-.06)],[x,y+.28,dz(G.L+.008)]]),dark,CARBON);
   // Four actual curved diffuser tunnels separated by thin vertical strakes, not a single black plate.
   for(const x of [.17,.39,.62,.80]){
    const section=[[.119,.209,G.L-.32],[.124,.258,G.L-.17],[.161,.322,G.L+.006]];
    for(const side of [-1,1])grid(g,section.map(([lo,hi,d])=>[[x+side*.011,lo,dz(d)],[x+side*.011,hi,dz(d)]]),dark,CARBON,side<0);
    grid(g,section.map(([lo,hi,d])=>[[x-.011,lo,dz(d)],[x+.011,lo,dz(d)]]),dark,CARBON);
    grid(g,[[[x-.011,.161,dz(G.L+.006)],[x+.011,.161,dz(G.L+.006)]],[[x-.011,.322,dz(G.L+.006)],[x+.011,.322,dz(G.L+.006)]]],dark,CARBON);
   }
  });
  mirror(ctx,1.40,.956,.86);
  // Mount each pylon on the hatch shoulder, with a swept foot and a wider saddle.
  twin(()=>{
   g.loft([[3.678,.561,1.043,1.105],[3.785,.572,1.008,1.159],[3.971,.601,1.123,1.319],[4.026,.606,1.228,1.358],[4.176,.608,1.319,1.352]].map(([d,x,bot,top])=>({z:dz(d),x,w:.044,bot,top,e:4})),{seg:hi?10:6,sub:1,c:paint,m:PAINT});
   g.loft([[3.917,1.31,1.358],[3.957,1.279,1.388],[4.217,1.265,1.403],[4.346,1.292,1.399]].map(([d,bot,top])=>({z:dz(d),x:.94,w:.033,bot,top,e:4})),{seg:hi?10:6,sub:1,c:paint,m:PAINT});
   if(close)for(const d of [3.993,4.25])box(.959,1.347,d,.005,.014,.014,steel,METAL);
  });
  g.wing({x0:-.945,x1:.945,z:dz(4.085),y:1.345,chord:.314,aoa:.07,th:.136,camber:-.012,te:.045,steps:hero?8:hi?5:2,c:paint,m:PAINT});
  g.wing({x0:-.94,x1:.94,z:dz(4.263),y:1.368,chord:.148,aoa:.18,th:.104,camber:.008,te:.03,steps:hero?5:hi?3:1,c:paint,m:PAINT});
  if(!far)for(const k of [0,1])hoop(ctx,k,[[.232,.002],[.228,.006],[.215,.007],[.211,-.004]],brass,anodized);
  if(hi)g.loft([[2.972,.046,1.4],[3.012,.066,1.433],[3.081,.049,1.42],[3.138,.02,1.389]].map(([d,w,top])=>({z:dz(d),w,bot:1.368,top,e:2})),{seg:10,sub:1,c:paint,m:PAINT});
 },
 'nft-hxn10'(ctx){
  const {g,G,dz,twin,paint,PAINT,prow,stern,side,bonnet,blob,line,hi,far,hero}=ctx,{tip,box,rod,drum}=shop(ctx);
  const bright=lin('#e6e7e7'),alloy=C(.17,.76,.71),n=hero?20:ctx.close?12:6;
  const panel=(f,w,lo,top,c,m,l)=>blob(f,[[-w,lo+.018,top-.012],[0,lo,top],[w,lo+.018,top-.012]],c,m,l,{n:hi?22:8,across:3,r0:.022,r1:.022});
  panel(prow,.907,.431,.704,bright,alloy,.019);
  panel(prow,.874,.471,.677,black,satin,.025);
  panel(stern,.873,.667,.905,black,gloss,.015);
  panel(stern,.912,.524,.644,silver,CHROME,.021);
  panel(stern,.18,.404,.551,black,satin,.025);
  if(ctx.close)letters(g,(x,y,l)=>stern(x,y,.038+l),'HWVG',0,.484,.197,.052,bronze,METAL);
  if(hi){
   for(let j=0;j<6;j++)line(prow,range(hero?24:10,t=>[1.66*(t-.5),.49+j*.029+.05*(t-.5)**2]),.006,steel,METAL,.036,true);
   for(let j=-10;j<=10;j++)line(prow,[[j*.048,.479],[j*.048,.664]],.006,dark,satin,.033,true);
  }
  twin(()=>{
   blob(prow,[[.497,.321,.389],[.585,.326,.39],[.672,.331,.39]],white,LENS,.024,{r0:.012,r1:.012,rim:[.009,dark,satin,.003]});
   if(!far){
    line(prow,[[.529,.49],[.529,.659]],.009,steel,METAL,.033);
    line(side,[[.201,.43],[.35,.433]],.028,amber,LENS,.014);
    line(side,[[4.884,.475],[5.038,.48]],.029,red,LIGHT,.015);
    line(side,[[2.839,.789],[3.018,.789]],.03,dark,satin,.012);
    line(side,[[2.845,.797],[3.012,.797]],.017,bright,alloy,.019);
   }
   door(ctx,[[1.76,.89],[1.72,.82],[1.72,.34],[1.79,.31],[3.04,.31],[3.09,.36],[3.11,.90]]);
   blob(stern,[[.122,.745,.844],[.571,.748,.847],[.797,.755,.837]],red,LIGHT,.023,{r0:.009,r1:.009});
   line(stern,[[.14,.791],[.46,.791],[.78,.795]],.006,black,gloss,.028,true);
   if(hi)for(let j=1;j<=6;j++)line(stern,[[.12+j*.097,.75],[.12+j*.097,.839]],.008,dark,satin,.029);
   tip(.546,.354,5.213,.045);
   if(!far)rod([[.469,.302,2.0],[.546,.31,3.32],[.546,.367,4.768],[.546,.354,5.031]],.038,steel,METAL,6);
  });
  // Blower case, ribbed rotor housing and the three butterflies share a single intake hat.
  const casing=(rows,c,m)=>g.loft(rows.map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:n,sub:1,c,m});
  casing([[.789,.351,.811,.893],[.868,.48,.814,.935],[1.466,.471,.848,.95],[1.568,.389,.866,.933]],dark,satin);
  casing([[.881,.371,.89,1.028],[.931,.436,.883,1.06],[1.393,.435,.898,1.077],[1.494,.343,.911,1.039]],silver,alloy);
  casing([[.918,.428,1.034,1.147],[.964,.451,1.041,1.174],[1.191,.432,1.043,1.177],[1.415,.363,1.042,1.137],[1.465,.294,1.02,1.088]],bright,CHROME);
  if(!far){
   drum([0,.993,.849],'z',[[.066,-.022],[.069,.022],[.012,.022]],dark,satin,n);
   drum([0,.993,.818],'z',[[.054,.011],[.05,0],[.012,0]],bright,alloy,n);
   for(const sign of [-1,1])box(.063*sign,.933,.851,.012,.132,.03,black,satin);
  }
  for(const x of [-.129,0,.129]){
   drum([x,1.099,.908],'z',[[.062,.034],[.061,-.017],[.052,-.021],[.048,.003]],bright,alloy,n);
   drum([x,1.099,.908],'z',[[.05,.002],[.001,.003]],black,satin,n);
   if(hi)box(x,1.099,.903,.096,.008,.009,steel,METAL);
  }
  if(ctx.close)twin(()=>{
   for(let j=0;j<8;j++)box(.218,.981,.973+.055*j,.016,.101,.018,bright,CHROME);
   rod([[.218,.919,1.399],[.243,.998,1.401],[.206,1.071,1.344]],.011,steel,METAL,6);
  });
  if(hi){const {branded}=parts26(kit);for(const k of [0,1]){const r=k?G.rR:G.rF;branded(ctx,k,'HOT WHEELS',r-.028,.018,.22);branded(ctx,k,'RADIAL TIRES',r-.029,.018,.25,Math.PI);}}
  mirror(ctx,1.92,.99,.91);
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
