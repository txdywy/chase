// Five Series 5 physical castings. Profile stations in full-scale metres, the
// curves are our original reconstruction from casting photos, not a laser scan.
import {clubTools} from './roadclub.js?v=5';
import {SHAPES24,features24} from './road24.js?v=1';
const lerp=(a,b,t)=>a+(b-a)*t,clamp=t=>Math.max(0,Math.min(1,t)),smooth=t=>clamp(t)**2*(3-2*clamp(t));
const shape=(s)=>({fairing:.10,crisp:.012,clearance:.040,ownDoors:true,fan:28,well:.57,shoulder:[.12,.085],sill:.135,flare:[.016,.56,.72],cuts:[[0,.05,.12,.20,.29,.38,.47,.56,.65,.75,.84,.93,1],[0,.10,.25,.45,.66,.84,1]],...s});
export const shapes={
 'nft-hrx26':shape({front:.98,length:4.46,shoulder:[.16,.115],flare:[.006,.57,.72],
 body:[[0,.557,.594,.70],[.05,.576,.62,.76],[.11,.604,.705,.80],[.22,.625,.751,.83],[.35,.65,.807,.855],[.52,.665,.849,.89],[.70,.677,.879,.91],[.99,.728,.905,.921],[1.24,.755,.872,.908],[1.47,.780,.802,.877],[1.89,.80,.813,.88],[2.27,.815,.831,.883],[2.73,.832,.887,.92],[3.10,.855,.976,.937],[3.37,.87,.972,.936],[3.68,.878,.948,.92],[4.05,.844,.871,.87],[4.46,.745,.781,.81]],
 nose:[[.135,.16],[.23,.08],[.37,.025],[.53,0],[.59,.04]],tail:[[.15,.22],[.29,.035],[.48,.008],[.64,0],[.78,.045]],sweep:[.19,.12],
 roof:[[1.22,.83],[1.37,.943],[1.53,1.066],[1.70,1.169],[1.88,1.24],[2.10,1.28],[2.32,1.284],[2.53,1.276],[2.77,1.239],[3.05,1.17],[3.30,1.09],[3.54,1.015],[3.78,.94],[4.02,.85]],
 cabin:{a:1.22,b:2.0,c:2.42,d:4.02,base:.752,roof:.588,door:2.62,quarter:3.45,crown:.06,round:.14,blend:.22,margin:[.93,.86],trim:.014,taper:.49},seat:2.12,
 bonnet(d,x,{yc,yh}){return lerp(yc,yh,smooth((Math.abs(x)-.34)/.47));},
 sideWidth(d,y,{w,t}){return w-.045*t*t-.027*Math.exp(-(((y-.42)/.16)**2))*smooth((d-1.3)/.4)*(1-smooth((d-2.8)/.5))+.013*Math.exp(-(((y-.72)/.085)**2))*smooth((d-2.8)/.38)*(1-smooth((d-3.95)/.35));}
 }),
 // HRX24 side-on measured length and wheel centres. Long dark fastback and low nose.
 'nft-hrx24':shape({front:.96,length:4.36,eye:.20,sill:.085,clearance:.023,fairing:.08,crisp:.009,
 shoulder:[.10,.07],flare:[0,.47,.54],sidewall:[.009,.009],columns:16,
 shoulderAt(d){const f=smooth((d-.14)/.4)*(1-smooth((d-1.26)/.39)),r=smooth((d-3.08)/.38)*(1-smooth((d-4.18)/.4));return [.074+.050*f+.071*r,.045+.043*f+.052*r];},
 body:[[0,.38,.39,.78],[.035,.399,.42,.845],[.10,.432,.46,.89],[.23,.515,.55,.934],[.37,.58,.63,.968],[.54,.620,.680,.996],[.73,.672,.744,1.023],[.96,.714,.790,1.034],[1.16,.758,.788,1.017],[1.36,.797,.800,.979],[1.60,.820,.805,.951],[1.88,.832,.807,.933],[2.15,.834,.809,.928],[2.44,.833,.814,.934],[2.72,.834,.838,.955],[2.97,.851,.869,.987],[3.20,.865,.916,1.013],[3.46,.876,.946,1.037],[3.75,.870,.942,1.04],[3.91,.850,.918,1.027],[4.04,.824,.878,.997],[4.18,.796,.830,.957],[4.27,.763,.785,.921],[4.36,.739,.752,.888]].map(([d,y,h,w])=>{const f=.044*Math.exp(-(((d-.16)/.38)**2))+.030*Math.exp(-(((d-.87)/.55)**2));return[d,y+f,h+f,w];}),
 nose:[[.085,.14],[.14,.055],[.22,.010],[.30,0],[.38,0]],tail:[[.14,.09],[.26,.035],[.46,.008],[.65,0],[.75,.022]],sweep:[.155,.085],
 roof:[[1.66,.805],[1.82,.89],[1.99,1.00],[2.18,1.105],[2.40,1.162],[2.62,1.193],[2.83,1.199],[3.04,1.187],[3.28,1.15],[3.54,1.098],[3.80,1.015],[4.05,.925],[4.23,.855]],pull:.08,
 cabin:{a:1.63,b:2.39,c:3.12,d:4.25,base:.755,roof:.505,door:2.96,quarter:3.63,crown:.025,round:.09,trim:.006,blend:.30,pillars:true,pillarless:true,paint:'#15161a',cap:'#17181b',margin:[.97,.96],frit:.92,pull:[.22,.095,-.012,-.055],plan(d){return .065*Math.exp(-(((d-2.85)/.70)**2));}},seat:2.76,trimming:['#15151a','#24252a',true],
 crease:{half:d=>.36+.085*smooth((d-.3)/1.2),share:.51},
 bonnet(d,x,{yc,yh,t}){const u=Math.abs(x),f=smooth((u-.32)/.46),hood=smooth((d-.13)/.3)*(1-smooth((d-1.54)/.22));const vent=smooth((d-.34)/.19)*(1-smooth((d-1.04)/.26));return lerp(yc+.021*hood,yh,f)-.057*vent*Math.exp(-(((u-.48)/.135)**2))-.012*hood*Math.exp(-(((u-.48)/.13)**2))+.013*hood*Math.exp(-(((u-.34)/.060)**2));},
 sideWidth(d,y,{w,t,axles}){const mid=smooth((d-1.28)/.25)*(1-smooth((d-3.00)/.38)),crease=.014*Math.exp(-(((y-.69)/.044)**2));let arch=0;for(const [a,r] of axles)arch=Math.max(arch,.010*Math.exp(-(((Math.hypot(d-a,Math.max(0,y-r))-(r+.040))/.036)**2)));const cove=.032*Math.exp(-(((d-1.42)/.31)**2))*Math.exp(-(((y-.45)/.21)**2));return w-.052*t**2-cove-mid*(.115*Math.exp(-(((y-.43)/.20)**2))+.022*Math.exp(-(((y-.72)/.10)**2)))+crease*(1-.6*mid)+arch;},
 hem:(d,o)=>Math.max(o,.12+.19*smooth((d-4.05)/.25)),floor:d=>.13+.17*smooth((d-3.92)/.44)
 }),
 // The actual F1 road model shares the overall body form; independent
 // geometry entry and wheels/paint, no opening features on this NFT casting.
 'nft-hrx22':{...SHAPES24.mcf1,trimming:['#c38c3b','#e7af54',true],cabin:{...SHAPES24.mcf1.cabin,closed:true,trim:.011,margin:[.94,.43]},sideWidth(d,y,v){return SHAPES24.mcf1.sideWidth(d,y,v)-.011*Math.exp(-(((y-.38)/.13)**2))*smooth((d-1.35)/.3)*(1-smooth((d-2.72)/.35));}},
 'nft-hrx23':shape({front:.98,length:4.605,sill:.10,shoulder:[.12,.095],flare:[.015,.59,.70],
 body:[[0,.43,.44,.69],[.12,.49,.535,.80],[.36,.56,.692,.93],[.64,.655,.773,1.0],[.88,.728,.828,1.018],[1.18,.769,.822,1.006],[1.51,.785,.795,.959],[1.91,.789,.789,.925],[2.26,.80,.81,.941],[2.65,.826,.867,.982],[3.05,.856,.915,1.018],[3.68,.828,.900,1.018],[4.05,.776,.831,.985],[4.41,.722,.763,.923],[4.605,.663,.718,.89]],
 nose:[[.13,.12],[.25,.032],[.4,0],[.44,.015]],tail:[[.19,.23],[.32,.035],[.49,.01],[.62,0],[.71,.01]],sweep:[.16,.095],
 cabin:{open:{foot:[1.40,.61],top:[1.90,.48,1.156],bow:.15},a:1.40,b:1.90,c:2.66,d:2.67,base:.63,roof:.50,door:2.53,quarter:2.66,frit:.56},
 lid:{open:.205,start:1.72,end:2.71,half:()=>.535,c:'#111215',m:[.8,0,0]},seat:2.30,trimming:['#bc7e42','#6d3d1e',true],
 bonnet(d,x,{yc,yh}){return lerp(yc,yh,smooth((Math.abs(x)-.24)/.57));},
 sideWidth(d,y,{w,t}){return w-.040*t*t-.101*Math.exp(-(((y-.48)/.17)**2))*smooth((d-1.31)/.35)*(1-smooth((d-2.86)/.36))+.019*Math.exp(-(((y-.74)/.10)**2))*smooth((d-2.9)/.4);}
 }),
 'nft-hrx25':shape({front:.56,length:4.76,fairing:.1,sill:.25,shoulder:[.07,.05],flare:[.018,.58,.64],clearance:.035,
 body:[[0,.93,.96,.76],[.06,1.04,1.09,.85],[.17,1.10,1.17,.925],[.38,1.15,1.21,.949],[.56,1.18,1.22,.955],[.80,1.19,1.23,.952],[1.01,1.18,1.21,.948],[1.37,1.19,1.19,.942],[1.64,1.19,1.13,.915],[1.93,1.14,1.12,.906],[2.30,1.12,1.12,.91],[2.90,1.12,1.12,.92],[3.44,1.12,1.14,.949],[3.91,1.12,1.14,.951],[4.45,1.12,1.13,.927],[4.76,1.10,1.10,.87]],
 nose:[[.25,.09],[.38,.01],[.52,0],[.91,.04],[1.08,.10]],tail:[[.25,.09],[.47,.018],[.9,0],[1.1,.02]],sweep:[.095,.05],
 roof:[[1.45,1.19],[1.52,1.39],[1.60,1.58],[1.72,1.70],[1.90,1.75],[2.17,1.76],[2.51,1.76],[3.1,1.76],[3.7,1.75],[4.29,1.73],[4.60,1.67],[4.72,1.59],[4.75,1.13]],
 cabin:{a:1.44,b:1.90,c:4.34,d:4.75,base:.84,roof:.767,door:2.55,quarter:2.62,closed:true,flat:true,chrome:true,round:.045,crown:.045,trim:.019},seat:2.14,trimming:['#9d252c','#c52d36',true],
 bonnet(d,x,{yc,yh}){const v=Math.abs(x),f=smooth((v-.49)/.39),a=smooth(d/.20)*(1-smooth((d-.95)/.40));return lerp(yc,yh,f)-.050*Math.exp(-(((v-.50)/.105)**2))*a+.018*Math.exp(-(((v-.74)/.10)**2))*a;},sideWidth(d,y,{w,t}){return w-.040*t*t+.014*Math.exp(-(((y-.97)/.05)**2))*smooth(d/.28)*(1-smooth((d-4.48)/.25));},
 hem:(d,o)=>Math.max(o,.25),floor:()=>.25
 })
};
const wheel=(count,cap='#88898b',color='#26272b')=>({count,width:count===10?.016:.037,lip:.022,twist:0,dish:.040,matt:true,cap,caliper:color});
export const wheels={'nft-hrx26':wheel(10),'nft-hrx24':{...wheel(10,'#17181b'),lip:.012,dish:.025,taper:[.92,.78,1,1.38]},'nft-hrx22':wheel(10,'#c8c7c2'),'nft-hrx23':{...wheel(5,'#262629'),lip:.023},'nft-hrx25':{...wheel(5,'#161719'),lip:.038,bright:true,holes:[.13,.018,.73]}};
function features(kit){
 const {C,CARBON,CHROME,METAL,LIGHT,LENS,GLASS,lin,grid,range,tint}=kit,{shop}=clubTools(kit),mat=C(.35,.03,.35),gloss=C(.14,.05,.9),black=lin('#111217'),grey=lin('#4c4f51'),ice=lin('#eceef2'),red=lin('#9d1522'),silver=lin('#bfc4c8');
 const deck=ctx=>(x,d,l=0)=>ctx.bonnet(d,x,l);
 const wing=(ctx,x0,x1,d,y,chord,painted=true)=>{
  const {g,dz,hi,close,paint,PAINT}=ctx;
  for(const s of [-1,1])grid(g,[[[s*.47,y-.35,dz(d-.18)],[s*.52,y-.35,dz(d-.18)]],[[s*.48,y,dz(d)],[s*.53,y,dz(d)]]],black,CARBON);
  g.wing({x0,x1,z:dz(d),y,chord,aoa:.04,th:.085,camber:.02,steps:close?7:hi?4:1,c:painted?paint:black,m:painted?PAINT:CARBON});
  for(const x of [x0,x1])grid(g,[[[x,y-.06,dz(d-.22)],[x,y+.07,dz(d-.22)]],[[x,y-.08,dz(d+.21)],[x,y+.09,dz(d+.21)]]],black,CARBON);
 };
 const disc=(ctx,surf,x,y,r,c,m,l=.012)=>grid(ctx.g,range(ctx.close?24:ctx.hi?12:6,t=>[surf(x,y,l),surf(x+r*Math.cos(t*Math.PI*2),y+r*Math.sin(t*Math.PI*2),l)]),c,m);
 return {
 'nft-hrx26'(ctx){const {g,hero,hi,far,paint,PAINT,side,prow,stern,dz,twin,blob,line}=ctx,d=deck(ctx),{box}=shop(ctx);
 twin(()=>{
  blob(d,[[.65,.26,.48],[.74,.34,.68],[.80,.43,.78],[.86,.52,.70]],black,gloss,.008,{n:hi?16:6,across:3,r0:.035,r1:.035});
  const p=d(.695,.51,.022);shop(ctx).lamp([p[0],p[1],p[2]-dz(0)],[.15,.86,-.65],.107,{c:ice,m:LENS,out:.018,bucket:.028});
  blob(prow,[[.32,.25,.40],[.51,.24,.39],[.75,.27,.43]],black,mat,.01,{n:hi?14:6,across:3,r0:.02,r1:.015});
  line(prow,[[.32,.44],[.72,.45]],.012,ice,LENS,.016);
  blob(stern,[[.52,.59,.68],[.68,.58,.71],[.80,.62,.73]],red,LIGHT,.017,{n:hi?16:6,across:3,r0:.02,r1:.02});
  if(!far){line(side,[[1.36,.72],[1.46,.48],[1.52,.27],[2.55,.27],[2.75,.67]],.008,tint(paint,.15),mat,.01);line(side,[[2.23,.70],[2.44,.70]],.013,grey,gloss,.013);}
 });
 blob(prow,[[-.27,.19,.35],[0,.19,.36],[.27,.19,.35]],black,mat,.012,{n:hi?12:6,across:3,r0:.025,r1:.025});wing(ctx,-.83,.83,4.06,1.17,.27,true);
 if(hi){box(-.14,.27,4.43,.12,.09,.12,silver,METAL);box(.14,.27,4.43,.12,.09,.12,silver,METAL);}
 },
 'nft-hrx24'(ctx){
 const {g,hero,close,hi,far,paint,PAINT,side,prow,stern,dz,twin,blob,line}=ctx,d=deck(ctx);
 const nr=hero?24:close?16:hi?9:4;const blackGloss=C(.19,.02,.78);
 for(let j=0;j<g.v.length;j+=17)if(g.v[j+9]===5){const c=lin('#37342d');g.v[j+6]=c[0];g.v[j+7]=c[1];g.v[j+8]=c[2];g.v[j+11]=.86;}
 // Sculpted splitter lip, wide trapezoid radiator mouth and thin lights.
 const edge=[[0,-.040],[.23,-.04],[.48,-.035],[.69,-.025],[.83,.055],[.91,.20],[.95,.41]];
 twin(()=>{
  grid(g,edge.map(([x,z])=>[[x,.095,dz(z+.16)],[x,.092,dz(z+.02)],[x,.075,dz(z)],[x,.050,dz(z+.018)],[x,.046,dz(z+.16)]]),black,CARBON,true);
  blob(prow,[[-.010,.115,.337],[.37,.115,.342],[.61,.130,.320],[.75,.164,.285],[.80,.197,.248]],black,blackGloss,.020,{n:nr,across:5,r0:0,r1:.012,rim:[.008,grey,gloss,.018]});
  if(hi){for(let row=0;row<8;row++){const y=.146+row*.021;line(prow,[[.018,y],[.40,y+.010],[.68,y+.018]],.0025,lin('#303136'),mat,.023);}for(let col=0;col<18;col++){const x=.02+col*.037;line(prow,[[x,.150+.012*x],[x,.295+.018*x]],.002,lin('#27282b'),mat,.024);}}
  blob(prow,[[.46,.344,.376],[.58,.340,.391],[.72,.351,.407],[.83,.368,.407]],black,gloss,.018,{n:nr,across:4,r0:.005,r1:.004});
  line(prow,[[.49,.359],[.58,.366],[.72,.374],[.815,.389]],.013,ice,LENS,.028);
  if(close)for(let k=0;k<4;k++){const x=.53+k*.065;line(prow,[[x,.350+k*.007],[x+.032,.357+k*.007]],.008,ice,LENS,.031);}
  // Twin bonnet NACA intakes, pressed scallop roof and inset front fender outlet.
  blob(d,[[.39,.42,.63],[.45,.44,.81],[.53,.50,.98],[.60,.80,1.07]],black,blackGloss,.004,{n:nr,across:5,r0:.015,r1:.014});
  if(hi)for(const z of [.78,.86,.94,1.02])line(d,[[.465,z],[.535,z+.025]],.004,black,mat,.003);
  blob(side,[[1.22,.22,.34],[1.38,.25,.39],[1.58,.28,.42],[1.74,.32,.39]],black,mat,.017,{n:nr,across:4,r0:.022,r1:.012});
  line(side,[[1.25,.691],[1.45,.705],[1.64,.728]],.022,silver,METAL,.016);
  line(side,[[1.83,.79],[1.84,.32],[2.76,.32],[2.91,.80]],.009,tint(paint,.16),mat,.009,true);
  if(hi)line(side,[[2.43,.80],[2.66,.805]],.011,black,gloss,.019);
  grid(g,range(nr,t=>{let z=lerp(1.30,3.16,t),x=.87+.10*Math.sin(Math.PI*t),h=.027*Math.sin(Math.PI*t);return [[x-.14,.205+h,dz(z)],[x-.025,.20+h,dz(z)],[x,.18,dz(z)],[x+.023,.108,dz(z)],[x-.015,.092,dz(z)],[x-.17,.096,dz(z)]];}),black,CARBON);
  // Exact FYB45 rear corner lights are split around the sculpted haunches.
  line(stern,[[.46,.733],[.68,.747],[.86,.78]],.018,red,LIGHT,.026,true);
  line(side,[[4.02,.815],[4.15,.797],[4.30,.756]],.014,red,LIGHT,.009,true);
  blob(stern,[[-.01,.42,.66],[.45,.415,.65],[.72,.42,.63],[.84,.44,.57]],black,blackGloss,.020,{n:nr,across:4,r0:0,r1:.015});
  grid(g,range(nr,t=>{const x=.85*t,e=.080*t*t,z=4.40-.025*t*t,drop=.08*Math.pow(t,5);return [[x,.65-drop,dz(z-.032-e)],[x,.61-drop,dz(z+.040-e)],[x,.56-drop,dz(z+.055-e)],[x,.485-drop*.6,dz(z+.025-e)],[x,.40-drop*.3,dz(z+.060-e)],[x,.34,dz(z+.065-e)],[x,.29,dz(z+.045-e)]];}),black,blackGloss,true);
  // Sculpt one continuous lower diffuser apron, curved up at both outer ends
  // and underneath the center. The real diecast has compact rounded lobes,
  // not a long full-width flat tray with protruding teeth.
  grid(g,range(nr,t=>{const x=.90*t,e=.075*Math.pow(t,4),h=.050*Math.pow(t,5);return [
   [x,.31+h,dz(4.25-e)],[x,.30+h,dz(4.43-e)],[x,.25+h,dz(4.49-e)],
   [x,.20+h,dz(4.51-e)],[x,.136+h,dz(4.46-e)],[x,.117+h,dz(4.39-e)],[x,.12+h,dz(4.28-e)]
  ];}),black,blackGloss,true);
  for(const x of [.31,.66])grid(g,[[[x,.116,dz(4.32)],[x,.19,dz(4.47)]],[[x,.101,dz(4.48)],[x,.18,dz(4.53)]]],black,CARBON,true);
  // Standalone rear wing and solid swept endplates.
  const pylon=[[[.47,.825,dz(4.19)],[.64,.825,dz(4.19)],[.65,.835,dz(4.44)],[.46,.835,dz(4.44)]],[[.48,.965,dz(4.28)],[.63,.965,dz(4.28)],[.64,.975,dz(4.46)],[.47,.975,dz(4.46)]],[[.46,1.155,dz(4.38)],[.65,1.155,dz(4.38)],[.65,1.155,dz(4.62)],[.46,1.155,dz(4.62)]]];for(let i=0;i<4;i++){const j=(i+1)%4;grid(g,pylon.map(row=>[row[i],row[j]]),black,blackGloss,true);}grid(g,[[pylon[2][0],pylon[2][1]],[pylon[2][3],pylon[2][2]]],black,CARBON,true);
  const plate=[[4.37,1.125],[4.38,1.21],[4.47,1.226],[4.69,1.215],[4.75,1.17],[4.74,1.105],[4.63,1.088],[4.44,1.100]];
  const p0=[.974,1.15,dz(4.59)];grid(g,plate.concat([plate[0]]).map(([z,y])=>[p0,[.974,y,dz(z)]]),black,CARBON,true);
  if(hi){g.lathe([.90,.285,dz(1.57)],[[.053,-.035],[.053,0],[.040,0],[.040,-.020]],{axis:'x',segs:close?16:9,c:grey,m:mat});}
 });
 g.wing({x0:-.974,x1:.974,z:dz(4.50),y:1.174,chord:.27,aoa:.10,th:.080,camber:.016,te:.03,steps:close?9:hi?4:2,c:black,m:CARBON});
 },
 'nft-hrx22':features24(kit).mcf1,
 'nft-hrx23'(ctx){const {g,hi,far,paint,PAINT,side,prow,stern,dz,twin,blob,line}=ctx,d=deck(ctx),{box,rod}=shop(ctx);
 blob(prow,[[-.48,.22,.39],[0,.19,.42],[.48,.22,.39]],black,mat,.012,{n:hi?20:8,across:3,r0:.075,r1:.075});
 twin(()=>{blob(d,[[.67,.34,.62],[.82,.40,.74],[.89,.50,.68]],black,gloss,.008,{n:hi?14:6,across:3,r0:.025,r1:.025});
 for(const [x,e,r] of [[.71,.46,.062],[.79,.56,.059]])disc(ctx,d,x,e,r,ice,LENS,.019);
 if(!far){blob(side,[[2.35,.35,.60],[2.65,.32,.70],[2.98,.42,.77]],black,mat,.016,{n:hi?12:6,across:3,r0:.015,r1:.02});line(side,[[1.44,.72],[1.55,.29],[2.50,.29],[2.74,.73]],.007,tint(paint,.14),mat,.012);}
 for(const [x,y] of [[.68,.59],[.78,.64],[.87,.60]])disc(ctx,stern,x,y,.039,red,LIGHT,.023);
 // Raised tan seats and restrained roll hoops inside the open cast body.
 if(!far){const form=(rows,c)=>g.loft(rows.map(([e,w,b,t])=>({x:.285,z:dz(e),w,bot:b,top:t,e:3.3})),{seg:hi?12:6,sub:hi?2:1,c,m:C(.63,.08)});
 form([[1.99,.23,.30,.47],[2.08,.34,.28,.52],[2.37,.36,.27,.49],[2.44,.29,.27,.48]],lin('#bd833f'));
 form([[2.37,.29,.38,.84],[2.42,.39,.36,.95],[2.53,.37,.36,.96],[2.60,.29,.41,.91]],lin('#b67538'));
 form([[2.46,.14,.86,1.03],[2.52,.21,.86,1.08],[2.58,.16,.89,1.05]],lin('#be8747'));}
 if(hi)rod([[.13,.74,2.72],[.16,.99,2.72],[.39,1.02,2.72],[.46,.74,2.72]],.025,black,mat,8);
 });
 if(hi){const v=g.n,wheel=range(28,t=>[-.285+.125*Math.cos(t*2*Math.PI),.765+.125*Math.sin(t*2*Math.PI),dz(1.94+.045*Math.sin(t*2*Math.PI))]);g.tube(wheel,.012,.012,{sides:6,c:black,m:mat,up:[0,0,1]});for(let j=v*17;j<g.n*17;j+=17){g.v[j+13]=-.285;g.v[j+14]=.765;g.v[j+15]=dz(1.94);g.v[j+16]=3;}}
 for(const x of [-.083,.083])for(const y of [.52,.672]){g.lathe([x,y,dz(4.59)],[[.058,-.08],[.058,0],[.049,0],[.049,-.04]],{axis:'z',segs:hi?16:6,c:silver,m:METAL});g.lathe([x,y,dz(4.58)],[[.048,-.015],[.001,-.015]],{axis:'z',segs:hi?12:6,c:black,m:mat});}
 },
 'nft-hrx25'(ctx){const {g,hi,far,paint,PAINT,side,pane,prow,stern,dz,twin,blob,line}=ctx,{box}=shop(ctx);
 twin(()=>{const sh=shop(ctx);const p=prow(.714,.925,.013);sh.lamp([p[0],p[1],p[2]-dz(0)],[.07,0,-1],.13,{c:ice,m:LENS,out:.020,bucket:.038});
 blob(prow,[[.12,.43,.77],[.45,.43,.77],[.57,.47,.73]],black,mat,.013,{n:hi?10:5,across:3,r0:.04,r1:.04});
 for(let i=0;i<(hi?5:3);i++)line(prow,[[0,.48+i*.065],[.53,.48+i*.065]],.013,silver,CHROME,.027);
 blob(stern,[[.73,.58,.82],[.80,.59,.80]],red,LIGHT,.015,{n:hi?8:4,across:2,r0:.025,r1:.025});
 if(!far){line(side,[[.23,.93],[1.25,.95],[2.8,.89],[4.6,.89]],.017,silver,CHROME,.014);
 line(side,[[1.58,1.09],[1.65,.42],[2.49,.40],[2.53,1.09]],.008,tint(paint,.16),mat,.015);
 // Solid panel van behind front side windows; panel follows the same roof rail as the shell.
 grid(g,range(hi?15:5,t=>{const z=lerp(2.56,4.65,t);return range(hi?7:3,u=>{const q=ctx.rail(z),y=lerp(1.115,q[1]-.018,u),p=pane(z,y);return [p[0]+.009,y,p[2]];});}),paint,PAINT);
 }
 box(.39,.34,.14,.79,.12,.18,silver,CHROME);box(.41,.35,4.61,.82,.12,.16,silver,CHROME);});
 line(stern,[[0,.42],[0,1.08]],.009,tint(paint,.14),mat,.013);
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
