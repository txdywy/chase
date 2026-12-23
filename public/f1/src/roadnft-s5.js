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
 'nft-hrx24':shape({front:.96,length:4.81,shoulder:[.135,.085],sill:.11,flare:[.022,.62,.78],
 body:[[0,.425,.44,.77],[.06,.475,.48,.85],[.11,.505,.535,.88],[.23,.55,.628,.925],[.34,.595,.707,.96],[.47,.64,.776,.995],[.65,.71,.829,1.017],[.96,.806,.94,1.032],[1.35,.871,.916,1.01],[1.65,.916,.913,.987],[1.94,.924,.913,.981],[2.27,.92,.918,.97],[2.75,.891,.935,.994],[3.20,.866,.99,1.029],[3.75,.886,.994,1.038],[4.10,.87,.925,1.012],[4.45,.797,.836,.98],[4.81,.703,.747,.91]],
 nose:[[.11,.18],[.22,.07],[.34,.012],[.49,0]],tail:[[.13,.25],[.34,.11],[.49,.012],[.62,0],[.75,.013]],sweep:[.23,.15],
 roof:[[2.0,.94],[2.13,1.035],[2.28,1.151],[2.45,1.23],[2.62,1.276],[2.80,1.287],[2.98,1.273],[3.18,1.221],[3.39,1.145],[3.59,1.046],[3.93,.9]],
 cabin:{a:1.95,b:2.65,c:3.08,d:3.95,base:.72,roof:.47,door:3.09,quarter:3.56,crown:.035,round:.105,trim:.012,pull:[.31,.15,-.02,-.06]},seat:2.77,
 bonnet(d,x,{yc,yh}){return lerp(yc,yh,smooth((Math.abs(x)-.28)/.62))-.03*Math.exp(-(((Math.abs(x)-.51)/.12)**2))*smooth(d/.3)*(1-smooth((d-1.55)/.4));},
 sideWidth(d,y,{w,t}){return w-.052*t*t-.103*Math.exp(-(((y-.51)/.18)**2))*smooth((d-1.25)/.32)*(1-smooth((d-2.9)/.55))+.020*Math.exp(-(((y-.80)/.11)**2))*smooth((d-3.1)/.36)*(1-smooth((d-4.1)/.4));}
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
export const wheels={'nft-hrx26':wheel(10),'nft-hrx24':wheel(10),'nft-hrx22':wheel(10,'#c8c7c2'),'nft-hrx23':{...wheel(5,'#262629'),lip:.023},'nft-hrx25':{...wheel(5,'#161719'),lip:.038,bright:true,holes:[.13,.018,.73]}};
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
 'nft-hrx24'(ctx){const {g,hi,far,paint,PAINT,side,prow,stern,dz,twin,blob,line}=ctx,d=deck(ctx);
 blob(prow,[[-.75,.21,.46],[-.42,.17,.47],[0,.16,.48],[.42,.17,.47],[.75,.21,.46]],black,mat,.012,{n:hi?24:8,across:4,r0:.07,r1:.07});
 for(let k=0;k<(hi?6:3);k++){const y=.21+k*(hi?.043:.086);line(prow,[[-.68,y],[-.35,y-.018],[0,y-.022],[.35,y-.018],[.68,y]],.009,grey,mat,.025);}
 twin(()=>{blob(d,[[.63,.29,.36],[.77,.34,.46],[.89,.44,.56]],black,gloss,.008,{n:hi?14:6,across:2,r0:.015,r1:.02});line(d,[[.61,.325],[.70,.40],[.79,.50]],.016,ice,LENS,.036);
 blob(d,[[.47,.92,1.13],[.54,1.00,1.26],[.60,1.11,1.35]],black,mat,.008,{n:hi?10:5,across:3,r0:.015,r1:.025});
 if(!far){blob(side,[[1.17,.29,.65],[1.44,.28,.64],[1.75,.32,.57]],black,mat,.012,{n:hi?14:6,across:3,r0:.015,r1:.025});line(side,[[1.91,.83],[2.08,.29],[3.05,.24],[3.26,.81]],.007,tint(paint,.14),mat,.014);}
 for(let i=0;i<(hi?7:4);i++){const x=.49+i*.07;line(stern,[[x,.64],[x+.032,.67]],.016,red,LIGHT,.022);}
 grid(g,[[[.35,.09,dz(.09)],[1.01,.10,dz(.35)]],[[.35,.12,dz(.30)],[1.02,.12,dz(.54)]]],black,CARBON);
 grid(g,[[[.84,.10,dz(1.3)],[1.02,.10,dz(1.4)]],[[.84,.12,dz(3.20)],[1.02,.12,dz(3.30)]]],black,CARBON);
 });wing(ctx,-1.035,1.035,4.47,1.27,.37,false);
 // Metallic exhaust stubs mounted low beside the front-mounted engine.
 if(hi)for(const x of [-.93,.93])g.lathe([x,.26,dz(1.65)],[[.055,-.045],[.055,0],[.039,0],[.039,-.025]],{axis:'x',segs:10,c:silver,m:METAL});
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
