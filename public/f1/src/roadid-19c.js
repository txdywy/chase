// Original sectional recreations of nine distinct physical 2019 id castings.
// The Batmobile family uses independently sculpted decks/pods/fins, not one
// body recolored five times. No scans, mesh downloads or embedded photos.
import {CARS} from './roadid-19c-data.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {id5WheelRecipe,idHardware} from './roadid-tools.js?v=1';
import {shapes as oldRod,features as rodFeatures} from './roadnft-s1.js?v=2';
const u=t=>Math.max(0,Math.min(1,t)),smooth=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(x,w)=>Math.exp(-((x/w)**2)),span=(d,a,b,r)=>smooth((d-a)/r)*smooth((b-d)/r);
const cuts=[[0,.035,.075,.13,.20,.29,.39,.50,.61,.72,.82,.90,.96,1],[0,.07,.15,.26,.38,.51,.64,.77,.89,1]];
function form(id,{f,rows,roof,cab,tail,nose,sill=.15,shoulder=[.058,.042],extra={}}){
 const c=CARS.find(c=>c.id===id),{length:L,height:H,width:W}=c.dims,half=W/2;
 const [a,b,c0,d,base,r,door,quarter]=cab;
 return {front:f*L,length:L,ownDoors:true,fairing:.070,crisp:.009,clearance:.028,shoulder,sill,cuts,flare:[0,.54,.68],
  body:rows.map(([x,y,yh,w])=>[x*L,y*H,yh*H,w*half]),
  roof:roof.map(([x,y])=>[x*L,y*H]),nose:nose.map(([y,l])=>[y*H,l]),tail:tail.map(([y,l])=>[y*H,l]),sweep:[.07,.07],
  cabin:{a:a*L,b:b*L,c:c0*L,d:d*L,base:base*half,roof:r*half,door:door*L,quarter:quarter*L,round:.045,crown:.029,blend:.19,margin:[.91,.76],trim:.014},
  seat:(a+(b+c0)/2)*L*.5,trimming:['#19191c','#343437',true],eye:.25,
  ...extra};
}
const rod=oldRod['nft-hlp62'];
export const shapes={
 // Same physical Rodger Dodger casting as the S1 redemption. Use the
 // exact previously sculpted form, not its unrelated NFT wheel/graphics.
 'id-fxb21':{...rod,front:.91,body:rod.body.map(([d,y,h,w])=>[d,y+.012*bump(d-1.09,.46),h+.021*bump(d-3.91,.49),w+.009*bump(d-3.91,.42)]),clearance:.040,cabin:{...rod.cabin},trimming:['#121317','#171719',true]},
 // Oval Drive: stock-car low splitter, long sloping bonnet, trapezoidal
 // side glass and broad rear fastback; wide racing tail, small blade wing.
 'id-fxb22':form(1219,{f:.20,sill:.14,rows:[[0,.40,.46,.87],[.035,.44,.51,.94],[.112,.51,.578,.963],[.16,.541,.604,.974],[.206,.564,.619,.984],[.31,.59,.62,.97],[.39,.61,.63,.94],[.49,.62,.63,.94],[.60,.63,.66,.95],[.71,.648,.692,.973],[.765,.657,.708,.985],[.82,.66,.703,.987],[.91,.64,.66,.98],[1,.59,.61,.94]],roof:[[.34,.72],[.42,.88],[.49,.96],[.56,.97],[.64,.94],[.72,.86],[.80,.74],[.85,.67]],cab:[.32,.49,.65,.86,.79,.63,.65,.79],nose:[[.12,.08],[.18,.018],[.31,.018],[.40,.035]],tail:[[.13,.09],[.27,.02],[.48,.021],[.59,.04]],extra:{eye:.24,sideWidth(d,y,{w,t,axles}){return w-.030*t*t-.035*span(d,1.35,3.45,.4)*bump(y-.48,.19)+.015*bump(y-.31,.04);}}}),
 // Rally Finale: raised front arches, short hatchback, upside-down
 // trapezoidal screen, round roof and prominent four-pod rally lamps.
 'id-fxb23':form(1220,{f:.19,sill:.14,rows:[[0,.46,.47,.77],[.03,.51,.56,.86],[.11,.553,.622,.942],[.167,.586,.66,.969],[.214,.6,.665,.973],[.29,.61,.65,.95],[.39,.63,.65,.91],[.51,.63,.66,.91],[.66,.66,.70,.96],[.742,.673,.738,.983],[.795,.673,.727,.981],[.87,.65,.69,.96],[.96,.60,.64,.94],[1,.57,.60,.88]],roof:[[.30,.75],[.39,.92],[.48,.97],[.60,.97],[.72,.96],[.79,.88],[.83,.75]],cab:[.28,.44,.71,.85,.78,.64,.64,.78],nose:[[.09,.08],[.20,.02],[.35,.003],[.46,.03]],tail:[[.11,.09],[.25,.03],[.48,.024],[.59,.052]],extra:{eye:.24,sideWidth(d,y,{w,t,axles}){return w-.035*t*t-.035*span(d,1.2,2.7,.30)*bump(y-.55,.16);}}}),
 // JL armored roadster has a low narrow central chassis, exposed large
 // aft wheels, separated front axles, narrow rear turret and ribbed pods.
 'id-fxb24':form(1221,{f:.16,sill:.22,rows:[[0,.34,.37,.35],[.07,.36,.42,.38],[.16,.36,.44,.41],[.25,.39,.46,.47],[.34,.46,.51,.62],[.45,.50,.57,.68],[.56,.54,.62,.68],[.67,.58,.66,.65],[.77,.62,.70,.59],[.84,.60,.68,.57],[.94,.53,.61,.52],[1,.51,.55,.40]],roof:[[.36,.63],[.45,.80],[.53,.89],[.61,.90],[.69,.84],[.74,.71]],cab:[.34,.52,.65,.76,.47,.32,.63,.69],nose:[[.16,.031],[.27,.026],[.35,.036]],tail:[[.16,.046],[.37,.026],[.50,.04]],extra:{eye:.32,clearance:.02,shoulder:[.035,.025],arches:[[.09,-.20,.06,.94],[.10,-.24,.06,.94]],well:.28,floor:()=>.22,hem:(d,y)=>Math.max(.22,y)}}),
 // Classic 1966 fins, broad pointed nose intake, open twin windscreen
 // cockpits and rear rocket tubes; glass bubbles are independently modeled.
 'id-fxb25':form(1222,{f:.21,sill:.17,rows:[[0,.42,.46,.70],[.05,.48,.51,.94],[.13,.52,.57,.98],[.21,.57,.61,.98],[.31,.58,.60,.94],[.44,.59,.61,.93],[.55,.57,.59,.93],[.66,.59,.63,.96],[.77,.62,.67,.98],[.89,.62,.72,.98],[.97,.59,.73,.98],[1,.54,.67,.89]],roof:[[.38,.73],[.45,.90],[.53,.90],[.64,.86]],cab:[.35,.48,.60,.67,.73,.55,.57,.62],nose:[[.12,.12],[.27,.02],[.40,.023],[.46,.061]],tail:[[.12,.08],[.3,.041],[.48,.025],[.56,.071]],extra:{eye:.31,lid:{open:.32,start:2.02,end:3.75,half:()=>.72,c:'#101115'},cabin:{open:{foot:[2.03,.66],top:[2.45,.54,1.19],bow:.12,plain:true},a:2.03,b:2.45,c:3.55,d:3.76,base:.66,roof:.54,door:3.15,quarter:3.55,frit:.5},seat:2.85}}),
 // Tumbler: two outboard front wheel nacelles with a narrow bridge,
 // short tall central armoured glass capsule and twin huge rear wheels.
 'id-fxb26':form(1223,{f:.16,sill:.23,rows:[[0,.31,.35,.27],[.06,.34,.37,.28],[.16,.39,.42,.31],[.24,.41,.49,.42],[.35,.50,.58,.65],[.45,.56,.63,.66],[.56,.59,.66,.64],[.68,.65,.73,.65],[.78,.67,.74,.58],[.89,.64,.71,.53],[1,.58,.60,.43]],roof:[[.32,.63],[.40,.76],[.48,.83],[.59,.88],[.67,.88],[.74,.77]],cab:[.30,.47,.64,.76,.47,.34,.57,.68],nose:[[.16,.06],[.28,.023],[.33,.032]],tail:[[.16,.065],[.39,.029],[.57,.051]],extra:{eye:.32,clearance:.025,shoulder:[.025,.026],arches:[[.085,-.22,.06,.94],[.105,-.24,.06,.94]],well:.28,floor:()=>.22,hem:(d,o)=>Math.max(o,.23)}}),
 // Arkham Knight: swept central prow, flaring armoured outboard wheel
 // shells, narrow red canopy and raised blue dorsal tails.
 'id-fxb27':form(1224,{f:.17,sill:.20,rows:[[0,.33,.37,.36],[.05,.37,.41,.37],[.17,.42,.46,.48],[.24,.45,.52,.49],[.34,.54,.61,.63],[.44,.58,.64,.69],[.55,.62,.68,.68],[.69,.68,.74,.74],[.79,.70,.75,.64],[.89,.68,.74,.64],[.96,.62,.72,.58],[1,.57,.66,.50]],roof:[[.33,.63],[.43,.80],[.49,.87],[.59,.92],[.69,.88],[.76,.76]],cab:[.32,.46,.64,.76,.50,.36,.61,.69],nose:[[.13,.035],[.29,.029],[.33,.048]],tail:[[.14,.04],[.37,.034],[.56,.021]],extra:{eye:.30,clearance:.025,shoulder:[.036,.03],arches:[[.095,-.18,.06,.94],[.10,-.19,.06,.94]],well:.27,floor:()=>.20}}),
 // Graphite long-nose fantasy Batmobile: pointed wing tips on back haunches,
 // amber turbine intake at nose and exposed amber side exhaust runners.
 'id-fxb28':form(1225,{f:.26,sill:.12,rows:[[0,.25,.30,.52],[.03,.29,.34,.76],[.12,.34,.44,.92],[.19,.40,.53,.95],[.26,.45,.60,.97],[.36,.49,.60,.91],[.46,.53,.62,.78],[.56,.56,.63,.77],[.65,.58,.69,.88],[.74,.62,.78,.97],[.84,.65,.82,.98],[.94,.64,.76,.98],[1,.56,.64,.93]],roof:[[.43,.67],[.49,.84],[.56,.93],[.61,.94],[.67,.87],[.72,.75]],cab:[.40,.54,.63,.75,.54,.37,.58,.66],nose:[[.07,.06],[.16,.02],[.23,.02],[.27,.042]],tail:[[.11,.10],[.30,.02],[.50,.026],[.62,.051]],extra:{eye:.42,shoulder:[.092,.064],bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f-.022*bump(x-.47,.16)*span(d,.16,1.56,.3);},sideWidth(d,y,{w,t}){return w-.043*t*t-.047*span(d,2.0,3.45,.33)*bump(y-.40,.12);}}}),
 // Fiat 500e short rounded city car, tall roof with large glass doors, lean
 // bumper with chrome mesh low down and circular headlamp pockets.
 'id-fxb29':form(1226,{f:.19,sill:.14,rows:[[0,.46,.44,.70],[.039,.51,.503,.801],[.087,.55,.537,.871],[.133,.566,.562,.922],[.19,.59,.58,.96],[.29,.62,.61,.95],[.39,.64,.63,.94],[.50,.64,.64,.94],[.62,.64,.65,.96],[.74,.63,.66,.97],[.85,.60,.63,.97],[.94,.55,.59,.93],[1,.52,.56,.84]],roof:[[.29,.68],[.37,.86],[.46,.96],[.56,.97],[.64,.96],[.72,.91],[.80,.80],[.87,.65]],cab:[.27,.44,.69,.89,.78,.62,.63,.78],nose:[[.10,.075],[.22,.02],[.38,.022],[.46,.058]],tail:[[.12,.08],[.30,.02],[.45,.022],[.52,.041]],extra:{eye:.20,shoulder:[.075,.06],sideWidth(d,y,{w,t}){return w-.027*t*t-.017*bump(y-.60,.15)*span(d,.88,2.42,.24);}}})
};




// The stock-car's bucket backs sit behind the windscreen crown.
shapes['id-fxb22'].seat=2.84;
// The closed armoured cockpits do not share road-car seats.
for(const k of ['id-fxb24','id-fxb26','id-fxb27','id-fxb28']){
 const cab=shapes[k].cabin;
 Object.assign(cab,{closed:true,solo:true,header:.075,margin:[.68,.58],pillars:true});
}
export const wheels=Object.fromEntries(CARS.map(c=>[c.key,id5WheelRecipe()]));
function features(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,CARBON,RUBBER,lin,grid,range,tint}=kit,{shop,letters}=clubTools(kit),HW=idHardware(kit);
 const black=lin('#111318'),dark=lin('#25262b'),silver=lin('#c0c2c5'),grey=lin('#5f6568'),red=lin('#c51d2c'),ice=lin('#e8edf0'),gold=lin('#bd841c'),amber=lin('#e3a437'),gloss=C(.19,.08,.84),mat=C(.48,.07,.2),chrome=CHROME,armor=C(.30,.64,.35);
 const panel=(ctx,pts,c,m)=>grid(ctx.g,pts.map(row=>row.map(([x,y,d])=>[x,y,ctx.dz(d)])),c,m,true);
 const loft=(ctx,rows,c,m,{seg=ctx.hi?12:6,sub=1}={})=>ctx.g.loft(rows.map(([d,x,w,b,t,e=4])=>({z:ctx.dz(d),x,w,bot:b,top:t,e})),{seg,sub,c,m});
 const boxBand=(ctx,surf,p,w,y,h,c,m,l=.012)=>grid(ctx.g,[[surf(p-w/2,y-h/2,l),surf(p+w/2,y-h/2,l)],[surf(p-w/2,y+h/2,l),surf(p+w/2,y+h/2,l)]],c,m,true);
 const slit=(ctx,surf,pts,c=black,m=mat,l=.018)=>ctx.blob(surf,pts,c,m,l,{n:ctx.hi?16:7,across:3,r0:.009,r1:.012});
 const wheel=(ctx,opts)=>HW.wheelFaces(ctx,opts);
 const ordinary=(ctx,face,band,series,print='#eeeeeb')=>wheel(ctx,{face,band,series,print});
 const wing=(ctx,d,y,w,ch,color=ctx.paint,m=ctx.PAINT)=>ctx.g.wing({x0:-w,x1:w,z:ctx.dz(d),y,chord:ch,aoa:.08,th:.065,camber:.012,te:.03,steps:ctx.hi?5:2,c:color,m});
 const idbase=(ctx)=>HW.underside(ctx,{center:ctx.G.L*.52,length:Math.min(1.38,ctx.G.L*.28),width:.70,evidence:ctx.spec.sources[0][1]});
 return {
 'id-fxb21'(ctx){
  rodFeatures(kit)['nft-hlp62'](ctx);
  const {g,hi,dz}=ctx,{box,drum,rod}=shop(ctx);
  // Original FXB21 physical metal casting has giant chrome supercharger stack
  // above the windshield header and two recessed rectangular intake mouths.
  loft(ctx,[[.88,0,.24,1.08,1.30],[1.01,0,.28,1.11,1.46],[1.27,0,.28,1.14,1.48],[1.46,0,.23,1.13,1.42]],silver,chrome);
  box(0,1.47,1.10,.49,.11,.54,dark,armor);
  loft(ctx,[[.79,0,.22,1.48,1.61],[.91,0,.24,1.48,1.65],[1.14,0,.24,1.48,1.65],[1.34,0,.18,1.48,1.58]],black,gloss,{seg:hi?12:6});
  for(const x of [-.11,.11]){
   box(x,1.561,.785,.188,.109,.032,silver,chrome);
   box(x,1.561,.766,.161,.086,.012,black,mat);
   if(ctx.close)for(let j=-1;j<=1;j++)box(x+j*.043,1.561,.757,.006,.082,.008,grey,armor);
  }
  // Belt drive follows the raised case. The upper pulley sits below the twin scoops.
  for(const [y,r] of [[1.148,.08],[1.344,.067]]){
   drum([0,y,.852],'z',[[r,-.101],[r,.022],[r*.74,.026],[.001,.027]],black,mat,hi?14:7);
   drum([0,y,.819],'z',[[r*.71,0],[r*.53,.009],[.001,.011]],silver,chrome,hi?12:6);
  }
  ctx.twin(()=>{
   rod([[.078,1.145,.842],[.067,1.349,.842]],.014,black,mat,6);
   if(hi)for(let j=0;j<6;j++)box(.278,1.304,.998+j*.058,.027,.219,.018,grey,armor);
   ctx.line(ctx.side,[[.175,.432],[.339,.44]],.021,amber,LENS,.016);
   ctx.line(ctx.side,[[4.544,.555],[4.688,.567]],.019,red,LIGHT,.017);
  });
  ordinary(ctx,'#33353a','#bc202a','HW RACE TEAM','#e5c659');idbase(ctx);
 },
 'id-fxb22'(ctx){
  const {g,hi,far,paint,PAINT,prow,stern,side,bonnet,dz,twin,line}=ctx,{box,rod}=shop(ctx);
  slit(ctx,prow,[[-.77,.27,.47],[0,.26,.50],[.77,.27,.47]],grey,METAL);
  for(let j=0;j<(hi?7:3);j++)line(prow,[[-.66,.29+j*.026],[.66,.29+j*.026]],.008,silver,chrome,.033);
  twin(()=>{
   slit(ctx,prow,[[.51,.47,.55],[.72,.49,.60],[.89,.51,.58]],black,gloss);
   line(prow,[[.52,.54],[.70,.56],[.87,.56]],.026,ice,LENS,.029);
   slit(ctx,stern,[[.32,.57,.703],[.67,.561,.714],[.864,.612,.69]],black,gloss,.011);
   line(stern,[[.368,.661],[.646,.675],[.829,.65],[.675,.608],[.435,.613]],.023,red,LIGHT,.022);
   slit(ctx,stern,[[0,.191,.324],[.54,.191,.358],[.83,.266,.394]],black,CARBON,.009);
   if(hi)for(const x of [.156,.386,.606])box(x,.218,ctx.G.L-.142,.022,.151,.227,black,CARBON);
   slit(ctx,prow,[[.715,.293,.414],[.798,.281,.439],[.862,.336,.458]],black,mat,.014);
   line(prow,[[.736,.326],[.792,.331],[.848,.419]],.014,ice,LENS,.026);
   if(hi)for(let i=0;i<3;i++)line(bonnet,[[1.097+i*.072,.405],[1.13+i*.072,.604]],.018,black,mat,.014);
   line(side,[[1.421,.196],[1.74,.166],[3.121,.17],[3.364,.216]],.046,black,CARBON,.013);
   if(!far){line(side,[[1.63,.82],[1.64,.26],[3.19,.26],[3.22,.85]],.007,tint(paint,.32),mat,.012);rod([[.74,.85,1.7],[.88,.89,1.76]],.018,dark,mat);box(.89,.92,1.76,.12,.075,.12,paint,PAINT);}
   loft(ctx,[[4.32,.664,.019,.78,.878],[4.421,.673,.037,.767,.984],[4.551,.684,.038,.795,1.067],[4.627,.691,.018,.832,1.06]],paint,PAINT);
   box(.932,1.049,4.594,.018,.098,.352,black,CARBON);
  });
  wing(ctx,4.59,1.06,.94,.38);loft(ctx,[[.002,0,.514,.108,.202],[.029,0,.797,.102,.203],[.103,0,.922,.106,.211],[.289,0,.94,.124,.197]],black,CARBON,{seg:hi?20:8});
  ordinary(ctx,'#33353a','#c82731','HW RACE TEAM','#e5c659');idbase(ctx);
 },
 'id-fxb23'(ctx){
  const {g,hi,far,paint,PAINT,prow,stern,side,bonnet,dz,twin,line}=ctx,{box,rod,lamp}=shop(ctx);
  slit(ctx,prow,[[-.77,.22,.45],[0,.20,.43],[.77,.23,.42]],black,gloss);
  twin(()=>{
   // Four physical rally lamps rise off the front grille and curved
   // separate headlamps trace the outer sculpted front wings.
   for(const x of [.122,.331]){
    rod([[x,.499,.146],[x,.657,.062],[x,.73,.052]],.031,grey,armor,hi?10:6);
    lamp([x,.741,.005],[0,0,-1],.087,{out:.012,ring:silver,shell:black,bucket:.104});
    if(ctx.close)for(const h of [-.032,0,.032])rod([[x-.069,.741+h,-.012],[x+.069,.741+h,-.012]],.004,grey,armor,5);
   }
   slit(ctx,bonnet,[[.476,.07,.22],[.708,.096,.267],[.91,.136,.213]],black,mat,.009);
   if(hi)for(let j=0;j<4;j++)line(bonnet,[[.549+j*.087,.132],[.567+j*.087,.22]],.014,grey,armor,.017);
   line(prow,[[0,.175],[.47,.182],[.772,.222]],.038,dark,CARBON,.015);
   const deck=(x,d,l)=>bonnet(d,x,l);
   slit(ctx,deck,[[.47,.12,.28],[.64,.20,.42],[.78,.28,.41]],black,gloss,.015);
   line(deck,[[.52,.19],[.67,.31],[.77,.35]],.024,ice,LENS,.031);
   lamp([.72,.65,.012],[0,0,-1],.057,{out:.012,ring:silver});
   slit(ctx,stern,[[.414,.598,.774],[.697,.621,.811],[.86,.673,.771]],black,gloss,.011);
   line(stern,[[.449,.728],[.688,.763],[.829,.738],[.751,.676],[.489,.668]],.032,red,LIGHT,.023);
   line(stern,[[.49,.705],[.675,.722]],.013,ice,LENS,.023);
   slit(ctx,stern,[[0,.197,.368],[.526,.209,.359],[.787,.244,.416]],dark,CARBON,.008);
   shop(ctx).tip(.546,.316,ctx.G.L-.038,.061);
   line(side,[[1.165,.226],[1.465,.197],[2.524,.201],[2.85,.252]],.043,black,CARBON,.019);
   if(!far){line(side,[[1.25,.78],[1.33,.24],[2.71,.25],[2.81,.88]],.006,tint(paint,.23),mat,.012);rod([[.66,.91,1.32],[.85,.99,1.40]],.020,dark,mat);box(.87,1.01,1.40,.14,.083,.13,paint,PAINT);}
   loft(ctx,[[3.509,.592,.026,.824,.989],[3.653,.611,.047,.841,1.225],[3.813,.622,.034,.827,1.483],[3.948,.624,.023,1.316,1.484]],dark,CARBON);
   box(.879,1.455,3.889,.021,.159,.336,grey,armor);
  });
  wing(ctx,3.88,1.47,.89,.36,silver,chrome);
  ordinary(ctx,'#33353a','#e8e8e7','HW RACE TEAM','#568ec9');idbase(ctx);
 },
 'id-fxb24'(ctx){
  const {g,G,hi,far,paint,PAINT,dz,twin}=ctx,{box,rod,drum,lamp}=shop(ctx);
  // The central torsion frame is narrow; front tyre pods, ribbed
  // suspension and rear broom-shaped armor wings are separate solids.
  twin(()=>{
   const {line,stern,prow}=ctx;
   slit(ctx,stern,[[.065,.31,.562],[.289,.307,.581],[.443,.37,.521]],black,CARBON,.009);
   line(stern,[[.097,.51],[.289,.528],[.441,.49]],.027,red,LIGHT,.019);
   if(hi)for(let i=0;i<3;i++)line(stern,[[.099,.351+i*.051],[.326,.356+i*.048]],.011,grey,armor,.016);
   slit(ctx,prow,[[0,.235,.421],[.216,.259,.425],[.333,.301,.381]],black,mat,.009);
   if(hi)for(let i=0;i<3;i++)line(prow,[[.031,.27+i*.05],[.26,.29+i*.042]],.009,grey,armor,.018);
   const x=G.trackF*.5;
   loft(ctx,[[.05,.53,.17,.19,.38,3],[.184,.639,.211,.179,.46,3],[.383,.711,.236,.186,.547,3],[.631,.745,.221,.211,.606,2.8],[.92,.70,.21,.25,.57,3],[1.18,.62,.16,.31,.56,3]],silver,armor);
   rod([[.491,.326,.076],[.527,.451,.269],[.535,.574,.587],[.532,.518,.91]],.038,dark,armor,hi?10:6);
   for(let j=0;j<4;j++)box(.534,.408+j*.051,.194+j*.123,.123,.065,.047,grey,armor);
   panel(ctx,[[[.39,.53,1.56],[.91,.48,1.67],[.87,.58,2.08]],[[.37,.76,2.78],[.95,.71,2.98],[.92,.55,3.38]]],grey,armor);
   for(const y of [.31,.39])rod([[.37,y,.68],[.82,y,.84],[x,y+.03,.94]],.033,silver,chrome);
   lamp([.59,.38,.04],[0,0,-1],.061,{ring:silver,out:.011});
   loft(ctx,[[1.30,.72,.16,.25,.57],[1.62,.78,.26,.22,.66],[2.10,.81,.29,.23,.71],[2.75,.84,.28,.26,.80],[3.18,.80,.24,.30,.85],[3.52,.69,.18,.37,.86]],silver,armor);
   panel(ctx,[[[.37,.61,1.35],[.91,.48,1.67],[.87,.58,2.08]],[[.38,.76,2.78],[.95,.71,2.98],[.92,.55,3.38]],[[.35,.84,3.60],[.81,.90,4.13],[.74,.81,4.48]]],grey,armor);
   // Sculpted rear fin as thick tapered surface and a horizontal upper wing.
   loft(ctx,[[3.42,.79,.14,.84,.99],[3.79,.846,.181,.896,1.099],[4.132,.89,.183,.974,1.199],[4.49,.925,.162,1.059,1.263],[4.943,.908,.124,1.096,1.305],[5.179,.836,.113,1.102,1.273],[5.37,.71,.09,1.09,1.21]],paint,PAINT);
   loft(ctx,[[1.684,.979,.012,.345,.425],[1.976,1.078,.022,.311,.585],[2.325,1.105,.025,.357,.647],[2.71,1.106,.021,.475,.716],[2.947,1.054,.012,.617,.703]],dark,armor);
   rod([[.986,.422,1.69],[1.092,.583,1.975],[1.128,.65,2.325],[1.125,.72,2.71],[1.055,.705,2.946]],.013,gold,chrome,hi?8:5);
   if(hi)for(let k=0;k<5;k++){
    const d=2.04+k*.113;
    rod([[1.098+.006*k,.367+.021*k,d],[1.124+.002*k,.541+.022*k,d+.092]],.014,grey,armor,6);
   }
  });
  // Armored cockpit shroud and a small sculpted communications block.
  loft(ctx,[[1.72,0,.36,.67,.79],[2.10,0,.49,.69,1.04],[2.45,0,.47,.83,1.18],[2.83,0,.37,.85,1.22]],paint,PAINT);
  loft(ctx,[[2.89,0,.18,1.02,1.22],[3.12,0,.19,1.05,1.37],[3.37,0,.16,1.07,1.32]],dark,mat);
  ordinary(ctx,'#33353a','#d9c36b','BATMAN','#e4d59c');idbase(ctx);
 },
 'id-fxb25'(ctx){
  const {g,hi,far,paint,PAINT,front,rear,side,dz,twin,line}=ctx,{box,rod,drum,lamp}=shop(ctx);
  twin(()=>{
   boxBand(ctx,ctx.rear,.47,.16,.43,.08,red,LIGHT,.024);
   // Futura-style forked front grille; round chromed intake and bat nose.
   slit(ctx,front,[[.13,.30,.55],[.55,.25,.56],[.86,.33,.55]],grey,chrome,.015);
   for(let j=0;j<(hi?5:2);j++)line(front,[[.18,.32+j*.048],[.76,.35+j*.045]],.010,silver,METAL,.024);
   line(front,[[.10,.54],[.55,.61],[.87,.55]],.030,red,gloss,.021);
   lamp([.79,.68,.11],[0,0,-1],.075,{ring:silver,out:.019});
   // Actual split clear bubbles: front and rear seats each sit under
   // a diecast canopy dome with central spine, not a full-width roof.
   for(const [z,x,w,h] of [[2.33,.39,.29,1.38],[3.18,.38,.28,1.34]]){
    grid(g,range(hi?14:7,t=>{const a=-Math.PI/2+Math.PI*t;return range(hi?9:4,v=>{const q=-Math.PI/2+Math.PI*v;return [x+w*Math.sin(q),.89+(h-.89)*Math.cos(a)*Math.cos(q),dz(z+.48*Math.sin(a))];});}),lin('#777d87'),GLASS,true);
    rod([[x-w,.91,z-.46],[x,.91,z-.54],[x+w,.91,z-.46]],.016,silver,chrome,hi?10:5);
   }
   loft(ctx,[[3.46,.848,.09,.79,.927],[3.79,.896,.127,.814,.987],[4.11,.93,.13,.81,1.064],[4.58,.95,.117,.808,1.143],[4.984,.956,.099,.792,1.222],[5.342,.921,.083,.77,1.299],[5.62,.85,.056,.745,1.337]],paint,PAINT);
   rod([[.912,.926,3.59],[.98,.976,3.85],[1.008,1.039,4.11],[1.017,1.118,4.58],[1.015,1.199,4.984],[.972,1.271,5.342],[.878,1.315,5.587]],.013,red,gloss,hi?8:5);
   line(side,[[1.763,.884],[1.834,.385],[3.359,.385],[3.527,.872]],.008,grey,mat,.011);
   line(side,[[3.122,.856],[3.278,.865]],.018,silver,chrome,.018);
   line(rear,[[.067,.365],[.563,.37],[.854,.423]],.031,silver,chrome,.015);
   slit(ctx,rear,[[.237,.497,.745],[.536,.495,.771],[.809,.542,.736]],black,gloss,.009);
   if(hi)for(let j=0;j<4;j++)line(rear,[[.294,.539+j*.052],[.65,.556+j*.049]],.009,grey,METAL,.016);
   lamp([.77,.63,5.69],[0,0,1],.078,{c:red,ring:silver,out:.022});
  });
  // Two physically visible molded headrests beneath the clear twin bubbles.
  // No fictitious second row: one driver and passenger, with the LHD control
  // under the front windshield. Rounded cloth backs remain below glass.
  if(ctx.close){
   twin(()=>{
    loft(ctx,[[2.66,.37,.23,.87,1.08],[2.72,.37,.23,.88,1.13],[2.78,.37,.23,.88,1.15],[2.84,.37,.22,.90,1.14],[2.91,.37,.20,.91,1.10]],dark,C(.78),{seg:12});
    loft(ctx,[[2.78,.37,.15,1.10,1.18],[2.82,.37,.17,1.12,1.23],[2.88,.37,.17,1.12,1.23],[2.94,.37,.14,1.10,1.18]],dark,C(.78),{seg:10});
   });
   const x=-.36,y=1.00,d=2.20,p=g.n;
   rod(range(24,t=>{let a=t*Math.PI*2;return [x+.12*Math.cos(a),y+.12*Math.sin(a),d-.020*Math.sin(a)]}),.012,black,mat);
   rod([[x-.11,y,d],[x+.11,y,d]],.010,silver,chrome);
   rod([[x,y,d],[x,y-.1,d+.017]],.010,silver,chrome);
   for(let j=p*17;j<g.n*17;j+=17){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=dz(d);g.v[j+16]=3;}
  }
  // Rear rocket stack: three raised round exhaust/air outlets.
  for(const x of [-.29,0,.29])drum([x,1.01,3.72],'z',[[.066,-.13],[.067,.13],[.050,.13]],silver,chrome,hi?18:8);
  const end=ctx.G.L-.025;
  drum([0,.603,end],'z',[[.184,-.21],[.196,.011],[.178,.025],[.151,.026],[.144,-.034]],silver,chrome,hi?24:10);
  drum([0,.603,end],'z',[[.15,.012],[.001,.011]],black,mat,hi?24:10);
  drum([0,.603,end],'z',[[.094,.014],[.081,.021],[.001,.018]],dark,armor,hi?18:8);
  if(hi)for(let j=0;j<10;j++){
   const a=j*Math.PI/5;
   rod([[.077*Math.cos(a),.603+.077*Math.sin(a),end+.019],[.139*Math.cos(a+.25),.603+.139*Math.sin(a+.25),end+.017]],.009,grey,METAL,5);
  }
  ordinary(ctx,'#33353a','#c82530','BATMAN','#ece9de');idbase(ctx);
 },
 'id-fxb26'(ctx){
  const {g,G,hi,far,dz,twin,paint,PAINT}=ctx,{box,rod,lamp}=shop(ctx);
  twin(()=>{
   const {line,stern,prow}=ctx;
   slit(ctx,stern,[[0,.268,.644],[.355,.273,.63],[.49,.382,.539]],black,mat,.009);
   line(stern,[[.183,.57],[.361,.563],[.476,.504]],.024,red,LIGHT,.021);
   if(hi)for(let j=0;j<4;j++)line(stern,[[.187,.327+j*.05],[.371,.356+j*.039]],.014,grey,armor,.018);
   slit(ctx,prow,[[0,.217,.396],[.116,.228,.38],[.217,.292,.352]],dark,mat,.01);
   // Heavy segmented front wheel armor arches plus visible steel arms.
   const x=G.trackF/2,r=G.rF,z=shapes['id-fxb26'].front;
   const arc=(t,b,h)=>{
    const a=(.05+.9*t)*Math.PI;
    return [x+b,r+(r+h)*Math.sin(a),z+(r+h)*Math.cos(a)];
   };
   panel(ctx,range(ctx.close?19:hi?12:6,t=>[arc(t,-.18,.041),arc(t,-.12,.067),arc(t,.101,.068),arc(t,.19,.045),arc(t,.19,.014)]),paint,PAINT);
   if(hi)for(const t of [.24,.5,.76])rod([arc(t,-.158,.062),arc(t,-.078,.073),arc(t,.10,.073),arc(t,.183,.052)],.009,dark,armor,5);
   rod([[.25,.34,.40],[.67,.44,.64],[x,.41,z]],.052,silver,armor);
   loft(ctx,[[.04,.30,.16,.17,.32,3],[.22,.32,.25,.19,.40,3],[.62,.36,.26,.26,.46,3],[1.0,.35,.22,.28,.52,3]],paint,PAINT);
   lamp([.32,.37,.12],[0,0,-1],.053,{c:amber,ring:grey,out:.01});
   // Faceted side armor is independent from canopy and chassis.
   panel(ctx,[[[.37,.60,1.21],[.70,.41,1.33],[.96,.33,1.48]],[[.43,.89,2.10],[.87,.70,2.18],[1.04,.40,2.26]],[[.42,.82,2.91],[.82,.65,3.13],[.91,.37,3.20]]],paint,PAINT);
   panel(ctx,[[[.43,.92,1.75],[.76,.84,1.95],[.80,.70,2.05]],[[.46,1.12,2.60],[.75,1.04,2.70],[.81,.82,2.84]]],dark,armor);
   loft(ctx,[[3.12,.57,.15,.58,.86],[3.53,.64,.19,.64,1.04],[4.12,.73,.18,.75,1.24],[4.50,.72,.12,.79,1.17]],paint,PAINT);
   loft(ctx,[[2.403,.869,.026,.433,.539],[2.648,.9,.073,.392,.692],[3.021,.919,.059,.446,.73],[3.188,.895,.033,.545,.671]],dark,armor);
   for(let j=0;j<(hi?5:3);j++){
    const d=2.568+j*(hi?.104:.203);
    rod([[.962,.469,d],[.988,.591,d+.054],[.968,.665,d+.083]],.018,grey,METAL,6);
   }
   rod([[.518,.92,3.52],[.748,1.138,3.981],[.756,1.134,4.342]],.032,dark,armor,6);
  });
  const tail=G.L-.017;
  shop(ctx).drum([0,.463,tail],'z',[[.18,-.133],[.188,.009],[.159,.011],[.14,-.015]],grey,armor,hi?20:9);
  shop(ctx).drum([0,.463,tail],'z',[[.153,.003],[.102,.004],[.001,-.011]],black,mat,hi?20:9);
  loft(ctx,[[3.0,0,.27,1.08,1.27],[3.36,0,.31,1.12,1.44],[3.84,0,.26,1.09,1.40]],paint,PAINT);
  wheel(ctx,{face:'#aeb0b2',metal:true,band:'#df8c35',series:'BATMAN',print:'#e3ded2',front:{face:'#303236',metal:false},rear:{face:'#aeb0b2',metal:true}});idbase(ctx);
 },
 'id-fxb27'(ctx){
  const {g,G,hi,far,dz,twin,paint,PAINT}=ctx,{box,rod,lamp}=shop(ctx);
  twin(()=>{
   const {stern,prow,line}=ctx;
   slit(ctx,stern,[[0,.241,.664],[.334,.279,.675],[.539,.408,.611]],black,CARBON,.008);
   line(stern,[[.092,.586],[.363,.603],[.507,.549],[.396,.503]],.032,red,LIGHT,.019);
   if(hi)for(let i=0;i<3;i++)line(stern,[[.103,.336+i*.054],[.342,.367+i*.041]],.011,silver,armor,.016);
   slit(ctx,prow,[[0,.234,.41],[.184,.231,.35],[.346,.302,.366]],dark,mat,.01);
   line(prow,[[0,.207],[.231,.236],[.354,.31]],.026,black,CARBON,.018);
   // Octagonal front wheel protection and angular silver-blue splitter.
   const x=G.trackF/2,r=G.rF,z=shapes['id-fxb27'].front;
   panel(ctx,range(hi?13:6,t=>{const a=(.04+.92*t)*Math.PI;return [[x-.21,r+(r+.065)*Math.sin(a),z+(r+.065)*Math.cos(a)],[x+.02,r+(r+.075)*Math.sin(a),z+(r+.075)*Math.cos(a)],[x+.20,r+(r+.053)*Math.sin(a),z+(r+.053)*Math.cos(a)]];}),paint,PAINT);
   loft(ctx,[[.02,.35,.14,.19,.36,3],[.24,.45,.24,.20,.49,3],[.60,.51,.23,.24,.60,3],[1.13,.48,.20,.30,.63,3]],paint,PAINT);
   lamp([.44,.45,.11],[0,0,-1],.062,{ring:silver,out:.015});
   rod([[.40,.32,.57],[.72,.39,.92],[x,.39,z]],.041,silver,armor);
   panel(ctx,[[[.37,.57,1.24],[.73,.44,1.32],[.96,.34,1.47]],[[.39,.87,1.94],[.88,.63,2.10],[1.03,.35,2.27]],[[.47,.89,2.93],[.88,.69,3.20],[.98,.41,3.35]]],paint,PAINT);
   panel(ctx,[[[.65,.56,1.97],[.75,.57,2.06],[.84,.59,2.17]],[[.65,.91,2.71],[.80,.91,2.78],[.87,.90,2.95]]],red,gloss);
   const xr=G.trackR/2,rr=G.rR,zr=z+G.WB;
   panel(ctx,range(hi?13:6,t=>{const a=(.03+.94*t)*Math.PI;return [[xr-.22,rr+(rr+.060)*Math.sin(a),zr+(rr+.060)*Math.cos(a)],[xr,rr+(rr+.074)*Math.sin(a),zr+(rr+.074)*Math.cos(a)],[xr+.19,rr+(rr+.049)*Math.sin(a),zr+(rr+.049)*Math.cos(a)]];}),paint,PAINT);
   loft(ctx,[[3.095,.534,.106,.829,1.069],[3.319,.576,.148,.862,1.256],[3.646,.627,.182,.912,1.373],[3.971,.673,.196,.991,1.433],[4.332,.684,.153,1.013,1.405],[4.701,.637,.127,.985,1.338],[4.83,.61,.071,.982,1.292]],paint,PAINT);
   loft(ctx,[[2.421,.917,.026,.42,.502],[2.789,.976,.062,.453,.675],[3.188,.944,.067,.503,.777],[3.319,.914,.034,.636,.731]],black,CARBON);
   for(let j=0;j<(hi?5:3);j++){
    const d=2.683+j*(hi?.113:.21);
    rod([[1.034,.497+.029*j,d],[1.042,.596+.03*j,d+.083]],.014,silver,armor,6);
   }
   rod([[.678,1.058,3.234],[.794,1.183,3.651],[.864,1.228,3.974],[.827,1.205,4.332],[.753,1.168,4.694]],.014,dark,armor,6);
  });
  // Physical Arkham id has pronounced segmented shoulder tread; wheel-local
  // flags preserve axle rotation. Mesh stays within the original tire bounds.
  if(!far)for(const [track,z,r,w,flag] of [[G.trackF,G.zf,G.rF,G.wF,2],[G.trackR,G.zr,G.rR,G.wR,1]])for(const sign of [-1,1]){
   const x=sign*track/2,center=[x,r,z,flag],N=hi?28:16;
   for(let i=0;i<N;i++)for(const side of [-1,1]){
    const a0=(i+.09)*2*Math.PI/N,a1=(i+.76)*2*Math.PI/N,vr=[];
    for(const a of [a0,a1])for(const u of [.035,.90]){
     const rr=r+.001-(u>.5?.021:0),angle=a+side*u*.012;
     vr.push(g.add([x+side*u*w*.48,r+rr*Math.cos(angle),z+rr*Math.sin(angle)],[0,Math.cos(angle),Math.sin(angle)],dark,RUBBER,center));
    }
    g.quad(vr[0],vr[1],vr[3],vr[2]);
   }
  }
  wheel(ctx,{face:'#28494f',metal:true,band:'#a52430',series:'BATMAN',print:'#d74040'});idbase(ctx);
 },
 'id-fxb28'(ctx){
  const {g,hi,dz,twin,paint,PAINT,side,line}=ctx,{lamp,rod,drum}=shop(ctx);
  twin(()=>{
   slit(ctx,ctx.stern,[[0,.238,.579],[.433,.266,.589],[.712,.352,.507]],black,CARBON,.009);
   line(ctx.stern,[[.205,.497],[.422,.521],[.633,.469],[.513,.424]],.024,red,LIGHT,.019);
   if(hi)for(let j=0;j<3;j++)line(ctx.stern,[[.164,.312+j*.039],[.438,.334+j*.035]],.009,grey,armor,.014);
   line(ctx.prow,[[0,.191],[.409,.178],[.581,.233]],.026,grey,CARBON,.013);
   // Low wing nose tips, the visible amber transparent turbine housing,
   // three side slats and high crescent-shaped rear fins.
   loft(ctx,[[.01,.61,.26,.14,.33,2.7],[.30,.75,.28,.13,.47,2.7],[.76,.79,.26,.16,.61,3],[1.27,.76,.23,.25,.67,3]],paint,PAINT);
   for(let j=0;j<3;j++)rod([[.70+j*.085,.28,.25],[.72+j*.085,.39,.49]],.024,silver,CHROME);
   loft(ctx,[[2.12,.72,.16,.17,.31],[2.55,.81,.21,.16,.38],[3.08,.82,.24,.21,.49],[3.40,.79,.18,.26,.47],[3.57,.73,.15,.24,.39]],amber,C(.22,.28,.8));
   drum([.86,.36,3.36],'x',[[.14,-.08],[.14,.015],[.11,.02],[.07,.02]],amber,LENS,hi?20:8);
   for(let j=0;j<4;j++)line(side,[[3.45,.31+j*.075],[3.71,.34+j*.075]],.029,black,mat,.02);
   loft(ctx,[[3.42,.73,.11,.74,.89],[3.79,.821,.147,.827,1.035],[4.128,.891,.176,.91,1.145],[4.53,.932,.169,.979,1.222],[4.95,.96,.128,.997,1.265],[5.226,.916,.101,.95,1.252],[5.39,.86,.063,.903,1.212]],paint,PAINT);
   for(let j=0;j<3;j++)rod([[.92,1.03+j*.055,4.52],[.99,1.07+j*.052,4.95],[.88,.99+j*.052,5.35]],.014,grey,armor);
  });
  loft(ctx,[[.199,0,.119,.251,.483],[.321,0,.195,.263,.578],[.58,0,.206,.301,.583],[.876,0,.127,.404,.556]],black,armor);
  drum([0,.423,.204],'z',[[.184,.173],[.19,-.014],[.157,-.022],[.142,-.002]],amber,LENS,hi?24:10);
  drum([0,.423,.204],'z',[[.155,-.006],[.001,-.006]],black,mat,hi?24:10);
  drum([0,.423,.204],'z',[[.068,-.005],[.057,-.032],[.001,-.033]],gold,chrome,hi?20:8);
  for(let i=0;i<6;i++){const a=i*Math.PI/3;rod([[.08*Math.cos(a),.42+.08*Math.sin(a),.189],[.14*Math.cos(a+.4),.42+.14*Math.sin(a+.4),.193]],.019,gold,chrome);}
  ordinary(ctx,'#33353a','#bdab73','BATMAN','#e5d4ad');idbase(ctx);
 },
 'id-fxb29'(ctx){
  const {g,hi,far,paint,PAINT,front,rear,side,bonnet,dz,twin,line}=ctx,{box,rod,lamp}=shop(ctx);
  slit(ctx,ctx.prow,[[-.588,.235,.323],[-.44,.201,.361],[0,.192,.38],[.44,.201,.361],[.588,.235,.323]],dark,mat,.009);
  if(hi)for(let i=0;i<5;i++)line(ctx.prow,[[-.49,.241+i*.022],[0,.218+i*.032],[.49,.241+i*.022]],.008,silver,chrome,.017);
  twin(()=>{
   for(const [x,y,r] of [[.537,.725,.106],[.519,.511,.053]]){
    const band=(a,b,z,c,m)=>grid(g,range(ctx.close?26:hi?15:8,t=>[a,b].map(k=>ctx.prow(x+k*r*Math.cos(2*Math.PI*t),y+k*r*Math.sin(2*Math.PI*t),z))),c,m,true);
    band(.001,1.12,.009,black,mat);
    band(.805,1.04,.016,silver,chrome);
    band(.001,.82,.019,ice,LENS);
    if(hi)band(.22,.51,.024,grey,LENS);
   }
   slit(ctx,ctx.stern,[[.454,.527,.818],[.551,.511,.86],[.658,.545,.829]],dark,mat,.011);
   line(ctx.stern,[[.485,.57],[.481,.778],[.537,.823],[.619,.79],[.628,.595],[.584,.552],[.485,.57]],.029,red,LIGHT,.021);
   line(ctx.stern,[[.508,.639],[.598,.641]],.024,ice,LENS,.022);
   line(ctx.stern,[[0,.623],[.295,.635]],.023,silver,chrome,.017);
   line(ctx.stern,[[.391,.292],[.638,.31]],.029,red,LIGHT,.017);
   line(front,[[.052,.61],[.292,.642]],.018,silver,chrome,.022);
   line(side,[[.961,.238],[1.37,.212],[2.347,.246]],.019,silver,METAL,.019);
   if(!far){line(side,[[.96,.90],[1.00,.29],[2.33,.29],[2.39,.97]],.007,tint(paint,.25),mat,.010);line(side,[[2.16,.91],[2.29,.91]],.015,silver,METAL,.012);rod([[.521,.929,.968],[.706,1.001,.982],[.806,1.068,.971]],.024,dark,mat);loft(ctx,[[.909,.799,.043,1.058,1.114],[.951,.806,.085,1.031,1.132],[1.032,.805,.071,1.045,1.122]],paint,PAINT);}
  });
  boxBand(ctx,front,0,.111,.607,.069,red,gloss,.026);
  wheel(ctx,{face:'#e4e1d8',metal:true,band:'#c7c9ca',series:'HW METRO',print:'#eeefe9'});idbase(ctx);
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
