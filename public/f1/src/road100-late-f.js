// Six exact 2003 collectible castings, photo-derived longitudinal sections.
// Independent body stations for the 21-window, Bizarro and ZX3; same-tool
// donors only for the three catalog-confirmed reissues.
import {clubTools} from './roadclub.js?v=5';
import {pack as A} from './road100-early-a.js?v=1';
import {pack as D} from './road100-99-d.js?v=1';
import {pack as E} from './road100-early-c.js?v=1';
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.max(0,Math.min(1,t)),s=t=>unit(t)**2*(3-2*unit(t)),B=(x,w)=>Math.exp(-((x/w)**2));
const P=o=>({fairing:.053,crisp:.012,clearance:.023,ownDoors:true,fan:26,columns:14,shoulder:[.075,.060],sill:.135,well:.57,flare:[0,.5,.62],cuts:[[0,.03,.08,.14,.23,.32,.42,.5,.60,.70,.80,.90,1],[0,.10,.22,.38,.53,.70,.85,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,more={})=>({a,b,c,d,base,roof,door,quarter,crown:.035,round:.055,trim:.018,margin:[.94,.82],blend:.20,chrome:true,pull:[.09,.03,-.035,-.05],...more});
const bus=P({front:.78,length:4.36,sill:.115,eye:.18,shoulder:[.048,.04],well:.52,arches:[[.27,-.085,0,1],[.27,-.085,0,1]],
 body:[[0,1.03,1.04,.78],[.06,1.08,1.08,.86],[.21,1.10,1.10,.912],[.40,1.10,1.10,.93],[.78,1.10,1.10,.936],[1.40,1.10,1.10,.94],[2.2,1.10,1.10,.945],[3.0,1.10,1.10,.94],[3.34,1.10,1.10,.935],[3.92,1.09,1.09,.92],[4.16,1.075,1.075,.89],[4.36,1.04,1.04,.82]],
 nose:[[.14,.10],[.22,.046],[.35,.01],[.51,0],[.81,.012],[1.05,.053]],tail:[[.14,.08],[.29,.02],[.50,0],[.83,0],[1.04,.03]],sweep:[.145,.085],
 roof:[[.22,1.37],[.29,1.57],[.36,1.75],[.45,1.825],[.65,1.858],[1.55,1.858],[2.75,1.858],[3.77,1.852],[4.01,1.81],[4.14,1.68],[4.22,1.39]],
 cabin:cab(.13,.45,4.01,4.22,.86,.80,1.42,3.98,{flat:true,closed:false,round:.08,header:.16,margin:[.91,.76],trim:.019,drop:.035,paint:'#f2f2eb',cap:'#f2f2eb',pull:[.10,.02,-.025,-.07]}),
 seat:1.02,trimming:['#5d6469','#bfc2c5',true],sideWidth(d,y,{w,t}){return w-.018*t*t+.012*B(y-1.07,.044);},floor:()=>.11});
const bizarro=P({fan:22,columns:12,front:1.10,length:5.50,sill:.08,eye:.17,shoulder:[.12,.09],well:.68,arches:[[.30,-.060,0,1],[.21,-.095,0,1]],
 body:[[0,.51,.56,.78],[.10,.60,.63,.91],[.28,.66,.70,.96],[.60,.70,.75,.994],[1.1,.737,.79,1.004],[1.48,.76,.79,.982],[1.84,.79,.80,.94],[2.17,.81,.82,.91],[2.52,.81,.82,.91],[2.9,.805,.82,.92],[3.22,.78,.81,.95],[3.61,.75,.84,.99],[4.00,.72,.90,1.004],[4.37,.68,.94,1.004],[4.76,.65,.99,.99],[5.10,.62,1.01,.965],[5.50,.59,.99,.88]],
 nose:[[.12,.12],[.20,.055],[.35,.015],[.48,0],[.60,.06]],tail:[[.12,.085],[.22,.025],[.40,0],[.55,.02],[.68,.06]],sweep:[.25,.20],
 cabin:{a:2.03,b:2.39,c:3.40,d:3.62,base:.73,roof:.63,door:3.18,quarter:3.50,open:{foot:[2.02,.73],top:[2.39,.65,1.195],bow:.028,plain:true},chrome:true},
 lid:{start:2.08,end:3.60,half:d=>.70*Math.sqrt(Math.max(.12,1-(Math.max(0,d-3.40)/.25)**2)),open:.32,c:'#bda36f',m:[.70,.02,.08]},seat:2.78,trimming:['#c9af7e','#d9c29d',true],
 shoulderAt:d=>[.095+.07*B(d-1.07,.66)+.12*B(d-4.51,.71),.082+.055*B(d-1.07,.66)+.10*B(d-4.5,.72)],
 sideWidth(d,y,{w,t}){return w-.027*t*t-.025*B(d-2.60,.75)*B(y-.47,.22);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.025*B(x,.12)*s(d/.30)*s((2.0-d)/.35);},floor:()=>.10});
const focus=P({front:.85,length:4.15,sill:.125,eye:.17,shoulder:[.065,.055],well:.54,body:[
 [0,.53,.56,.78],[.08,.60,.61,.89],[.26,.66,.69,.94],[.54,.705,.735,.96],[.85,.73,.78,.975],[1.12,.76,.79,.967],[1.36,.785,.79,.948],[1.63,.81,.81,.917],[1.95,.825,.825,.917],[2.29,.835,.835,.924],[2.61,.845,.86,.947],[2.88,.835,.88,.97],[3.15,.82,.89,.978],[3.46,.805,.875,.965],[3.72,.78,.84,.92],[3.95,.74,.78,.87],[4.15,.70,.73,.79]],
 nose:[[.14,.09],[.22,.035],[.40,0],[.49,.025],[.60,.085]],tail:[[.14,.08],[.27,.02],[.45,0],[.65,.03],[.72,.055]],sweep:[.21,.10],
 roof:[[1.40,.81],[1.57,1.00],[1.78,1.17],[2.00,1.30],[2.23,1.37],[2.48,1.39],[2.78,1.379],[3.05,1.35],[3.29,1.285],[3.50,1.17],[3.68,1.01],[3.80,.78]],
 cabin:cab(1.36,2.08,3.33,3.81,.742,.63,2.71,3.62,{chrome:false,margin:[.92,.79],round:.073,header:.10,pull:[.14,.055,-.065,-.12]}),
 seat:2.15,trimming:['#1d2024','#383a3d',true],sideWidth(d,y,{w,t}){return w-.043*t*t+.021*B(d-.84,.49)*B(y-.53,.20)+.02*B(d-3.46,.53)*B(y-.52,.20);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.022*B(x,.32)*B(d-.94,.45);}});
bus.body=bus.body.map(([d,y,h,w])=>[d,y,h,w*.96]);
focus.body=focus.body.map(([d,y,h,w])=>[d,y,h,w*.91]);
const hiKey='100-vern-luce-15798',truckKey='100-26788',c3Key='100-corvette-c3-23401-yellow',truck=D.shapes[truckKey];
const flatbed={...truck,lid:{start:2.88,end:4.51,half:d=>.67,c:'#b9a477',m:[.74,.015,.12]},trimming:['#b72b29','#741a23',true],well:d=>.57+.12*s((d-2.77)/.36)*s((4.59-d)/.36),
 bonnet(d,x,{yc,yh,f,w}){const rail=mix(yc,yh,f*f),bed=s((d-2.78)/.10)*s((4.58-d)/.11),floor=rail-.24*bed*s((w-.09-x)/.12),ax=3.56,r=.343,arch=r+Math.sqrt(Math.max(0,(r+.04)**2-(d-ax)**2))+.019;return Math.min(rail,floor+bed*Math.max(0,arch-floor)*s((x-.50)/.11));}};
export const shapes={'100-54544':bus,'100-54545':{...A.shapes[hiKey],cabin:{...A.shapes[hiKey].cabin,paint:'#17171a',cap:'#17171a'},trimming:['#15171b','#272727',true]},'100-54546':flatbed,'100-54547':{...E.shapes[c3Key],trimming:['#f1eee7','#d5d1c6',true]},'100-54548':bizarro,'100-54549':focus};
const chrome5={count:5,twist:0,width:.045,lip:.025,dish:.022,polished:true,bright:true,cap:'#dedfdd',tone:'#dedfdd',taper:[1.15,.9,.95,1.18]};
export const wheels={'100-54544':chrome5,'100-54545':{...A.wheels[hiKey],bright:true,polished:true,twist:0},'100-54546':D.wheels[truckKey],'100-54547':{...E.wheels[c3Key],polished:true,bright:true},'100-54548':{count:10,twist:0,width:.011,lip:.021,dish:.01,polished:true,bright:true,wall:[.012,.065]},'100-54549':{...chrome5,bright:false,polished:false,matt:true,unpolished:true,tone:'#f5f4ef',cap:'#f5f4ef',lip:.014,width:.043}};
const alias=(fn,key)=>(ctx,...args)=>{const old=ctx.key;ctx.key=key;try{return fn(ctx,...args)}finally{ctx.key=old;}};
export function features(kit){
 const {C,CHROME,METAL,LIGHT,LENS,GLASS,lin,steel,grid,range,tint,seal,grille}=kit,tools=clubTools(kit),{shop,letters}=tools,af=A.features(kit),df=D.features(kit),ef=E.features(kit);
 const bright=lin('#ecebe5'),black=lin('#181a20'),red=lin('#b62229'),mint=lin('#a7dcc8'),white=lin('#f4f3ed'),blue=lin('#082c69'),tan=lin('#cdb37e'),gold=lin('#bf9841'),mat=C(.46,.035,.30);
 const pipe=(ctx,f,points,r=.011,c=bright,m=CHROME,l=.020)=>ctx.g.tube(points.map(([x,y])=>f(x,y,l)),r,r,{sides:ctx.close?10:ctx.hi?7:4,c,m,up:[0,1,0]});
 const panel=(ctx,f,x0,x1,y0,y1,col=black,m=grille,l=.018)=>grid(ctx.g,range(ctx.close?22:ctx.hi?12:6,t=>{let x=mix(x0,x1,t);return [f(x,y0,l),f(x,y1,l)];}),col,m,true);
 const bumper=(ctx,f,w,y)=>pipe(ctx,f,range(ctx.hi?24:10,t=>[mix(-w,w,t),y+.015*(2*t-1)**2]),.032,bright,CHROME,.026);
 const lamp=(ctx,f,x,y,r,col=white)=>{const p=f(x,y,.020);shop(ctx).lamp([p[0],p[1],p[2]-ctx.G.z0],[0,0,-1],r,{ring:bright,c:col,out:.021,bucket:.014});};
 const busFeature=ctx=>{const {g,G,S,hi,close,twin,side,prow,stern,pane,rail,bonnet,screen}=ctx,{rod,drum,box}=shop(ctx);
  // Mint vee and raised belt, independent lower round lamp bowls, actual split screen.
  const v=x=>.29+.77*Math.pow(x/.83,.83);
  twin(()=>{grid(g,range(close?28:hi?14:6,t=>{let x=.82*t;return [prow(x,v(x),.020),prow(x,1.055,.020)];}),mint,C(.30,.03,.75),true);
   lamp(ctx,prow,.55,.51,.100);lamp(ctx,prow,.70,.75,.035,lin('#c98226'));pipe(ctx,side,[[.20,1.063],[4.15,1.063]],.033,mint,C(.30,.03,.75),.022);
   pipe(ctx,side,[[.48,1.045],[.48,.16],[1.48,.16],[1.48,1.05]],.006,tint(ctx.paint,.48),seal,.010);
   pipe(ctx,side,[[1.51,1.045],[1.51,.16],[2.68,.16],[2.68,1.05]],.006,tint(ctx.paint,.48),seal,.010);
   for(const d of [1.27,2.58])pipe(ctx,side,[[d,.85],[d+.14,.85]],.010,bright,CHROME,.024);
   for(const d of [1.48,2.12,2.76,3.40,3.96])if(pane&&rail){const a=bonnet(d,S.cabin.base)[1]-.005,b=rail(d)[1]-.016;grid(g,range(hi?10:5,t=>[d-.028,d+.028].map(z=>{let p=pane(z,mix(a,b,t));p[0]+=.018;return p;})),white,C(.32,.01,.72),true);}
   // Thick body-colour sill rail below upper skylights. 4 independently shaped
   // small glazed openings follow the roof eave, not a single black decal strip.
   for(const d of [1.0,1.79,2.57,3.35])if(pane&&rail){const f=(z,y)=>{let q=pane(z,y);q[0]+=.019;return q;};
    grid(g,range(hi?16:8,t=>{let z=d-.25+.50*t,top=rail(z)[1]-.018,h=.096*Math.sqrt(Math.max(.1,1-(Math.abs(t-.5)*1.92)**6));return [f(z,top-h-.023),f(z,top-.025)];}),blue,LENS,true);}
   if(pane&&rail)grid(g,range(close?32:hi?16:8,t=>{let d=mix(.53,3.94,t),top=rail(d)[1];return [top-.175,top-.122].map(y=>{let p=pane(d,y);p[0]+=.023;return p;});}),white,C(.31,.02,.75),true);
   for(let i=0;i<5;i++)pipe(ctx,side,[[3.84,.49+i*.05],[4.12,.49+i*.05]],.006,tint(ctx.paint,.55),mat,.013);
   panel(ctx,stern,.64,.73,.29,.40,red,LIGHT,.021);
  });
  if(screen)grid(g,range(hi?12:6,t=>[-.026,.026].map(x=>{let p=screen(0,t,0);return [x,p[1],p[2]-.009]})),white,C(.29,.03,.8),true);
  drum([0,.64,-.04],'z',[[.104,0],[.104,-.028],[.083,-.03]],bright,CHROME,hi?24:12);
  const P=(x,y)=>prow(x,y,.068);for(const [x,y] of [[[-.07,.69],[0,.625]],[[.07,.69],[0,.625]],[[-.07,.65],[-.04,.58]],[[-.04,.58],[0,.65]],[[0,.65],[.04,.58]],[[.04,.58],[.07,.65]]])pipe(ctx,P,[x,y],.008,bright,CHROME,0);
  pipe(ctx,stern,[[-.77,1.065],[.77,1.065]],.032,mint,C(.30,.03,.75),.022);
  twin(()=>{panel(ctx,stern,.43,.56,.79,.88,black,mat,.022);pipe(ctx,stern,[[.41,.78],[.60,.78]],.009,white,C(.36,.03,.68),.026);});
  bumper(ctx,stern,.76,.20);
  if(hi){box(0,.44,2.27,1.31,.13,.43,lin('#aeb9bf'),METAL);box(0,.76,2.49,1.29,.47,.13,lin('#aeb9bf'),METAL);box(0,.44,3.36,1.30,.13,.43,lin('#aeb9bf'),METAL);box(0,.76,3.54,1.28,.40,.12,lin('#aeb9bf'),METAL);}
 };
 const bizarroFeature=ctx=>{const {g,G,hi,close,hero,twin,side,prow,stern,bonnet,dz}=ctx,{rod,drum,box}=shop(ctx);
  const lost=ctx.key==='100-53540-bizarro',bright=lost?lin('#aaa096'):lin('#ecebe5'),tan=lost?lin('#b29885'):lin('#cdb37e');
  panel(ctx,prow,-.72,.72,.22,.42,bright,CHROME,.026);panel(ctx,prow,-.61,.61,.27,.38,black,grille,.030);
  for(let j=0;j<4;j++)pipe(ctx,prow,range(hi?20:8,t=>[mix(-.69,.69,t),.27+j*.030]),.009);
  twin(()=>{lamp(ctx,prow,.70,.55,.078);lamp(ctx,prow,.49,.56,.066);
   for(const [a,b] of [[.20,.70],[1.54,3.94],[4.77,5.35]]){pipe(ctx,side,[[a,.22],[b,.22]],.040,bright,CHROME,.018);pipe(ctx,side,[[a,.32],[b,.32]],.015,bright,CHROME,.020);}
   pipe(ctx,side,[[.25,.58],[1.65,.70],[2.07,.77]],.011,bright,CHROME,.018);pipe(ctx,side,[[3.64,.78],[4.45,.92],[5.30,.98]],.013,bright,CHROME,.018);
   if(!lost)panel(ctx,stern,.43,.74,.285,.355,red,LIGHT,.022);
   const finRows=[[3.62,.83,.035,.78,.89],[4.09,.91,.045,.80,.98],[4.61,.93,.06,.85,1.045],[5.12,.90,.04,.83,1.11],[5.42,.85,.026,.78,1.05]];
   g.loft(finRows.map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:2})),{seg:close?18:6,sub:1,c:ctx.paint,m:ctx.PAINT});
   if(lost){g.loft([{z:dz(5.385),x:.86,w:.018,bot:.77,top:.99,e:2},{z:dz(5.423),x:.85,w:.019,bot:.755,top:.99,e:2},{z:dz(5.439),x:.84,w:.013,bot:.78,top:.90,e:2}],{seg:close?12:6,sub:1,c:red,m:LIGHT});}
  });
  bumper(ctx,prow,.80,.23);bumper(ctx,stern,.79,.24);pipe(ctx,stern,[[-.78,.38],[-.40,.395],[.40,.395],[.78,.38]],.022,bright,CHROME,.025);
  // Real raised central chrome hood spear and fixed center windshield brace.
  pipe(ctx,bonnet,[[.18,0],[1.03,0],[1.95,0]],.025,bright,CHROME,.012);
  rod([[0,.82,2.04],[0,1.195,2.39]],.022,bright,CHROME,hi?10:6);rod([[0,1.195,2.39],[0,.87,3.43]],.017,bright,CHROME,hi?10:6);
  rod([[0,.79,3.43],[0,.79,4.32],[0,.70,5.25]],.024,bright,CHROME,hi?10:6);
  drum([0,.59,5.44],'z',[[.215,.011],[.199,.032],[.165,.047],[.001,.057]],ctx.paint,ctx.PAINT,hi?24:12);
  if(close){
   box(0,.36,2.80,1.30,.065,1.21,black,[...C(.68).slice(0,3),1.1]);
   for(const x of [-.36,.36]){g.loft([[2.45,.36,.40,.58],[2.62,.42,.40,.61],[2.82,.41,.42,.62],[2.96,.35,.44,.61]].map(([d,w,bot,top])=>({z:dz(d),x,w,bot,top})),{seg:hi?16:10,sub:1,c:tan,m:C(.72)});g.loft([[2.92,.35,.49,.84],[3.02,.42,.50,.90],[3.15,.37,.56,.85]].map(([d,w,bot,top])=>({z:dz(d),x,w,bot,top})),{seg:hi?16:10,sub:1,c:tan,m:C(.69)});}
   box(0,.69,2.11,1.19,.13,.18,ctx.paint,ctx.PAINT);
   const start=g.n,x=-.36,y=.72,z=2.39;const rim=(a,r)=>[x+r*Math.cos(a),y+r*Math.sin(a),z-.18*r*Math.sin(a)];
   rod(range(hi?42:20,t=>rim(t*Math.PI*2,.133)),.015,tan,C(.61),8);
   for(const a of [0,Math.PI,Math.PI*1.5])rod([rim(a,.018),rim(a,.124)],.012,bright,METAL,8);
   for(let k=start*17;k<g.n*17;k+=17){g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(z);g.v[k+16]=3;}
  }
 };
 const focusFeature=ctx=>{const {g,hi,close,twin,side,front,prow,stern,bonnet,dz}=ctx,{box,rod}=shop(ctx);
  panel(ctx,front,-.56,.56,.26,.46,black,grille,.022);for(let j=0;j<3;j++)pipe(ctx,front,range(hi?14:6,t=>[mix(-.53,.53,t),.285+.062*j]),.008,lin('#3d434b'),METAL,.026);
  twin(()=>{ctx.blob(bonnet,[[.10,.44,.66],[.24,.52,.74],[.41,.65,.79]],white,LENS,.010,{n:hi?17:8,across:4,r0:.010,r1:.010,rim:[.006,bright,CHROME,.006]});
   panel(ctx,front,.62,.80,.27,.42,black,grille,.022);panel(ctx,front,.57,.72,.465,.503,lin('#df9126'),LENS,.019);
   pipe(ctx,side,[[1.28,.19],[3.05,.19]],.023,ctx.paint,ctx.PAINT,.012);
   pipe(ctx,side,[[1.39,.79],[1.39,.30],[2.72,.30],[2.72,.83]],.005,tint(ctx.paint,.35),seal,.010);
   pipe(ctx,side,[[2.51,.75],[2.65,.75]],.010,lin('#b2b7ba'),METAL,.020);
   
   // Side-hugging vertical rear lamp rails go up the actual hatch, not rear fender paint.
   if(ctx.screen){grid(g,range(hi?16:8,t=>[.83,.985].map(u=>{let p=ctx.screen(2,mix(.10,.90,t),u);p[2]+=.009;p[0]+=.006;return p;})),red,LIGHT,true);}
   rod([[.49,1.30,3.31],[.49,1.355,3.54]],.032,ctx.paint,ctx.PAINT,hi?10:6);
  });
  box(0,1.355,3.56,1.42,.045,.19,ctx.paint,ctx.PAINT);panel(ctx,stern,-.44,.44,.43,.49,black,grille,.020);
  if(hi)for(const x of [-.36,-.22,.22,.36])pipe(ctx,stern,[[x,.26],[x,.36]],.008,lin('#7f8588'),METAL,.018);
 };
 return {'100-54544':busFeature,'100-54545':ctx=>{alias(af[hiKey],hiKey)(ctx);const {hi}=ctx;
  panel(ctx,ctx.prow,-.24,.24,.49,.86,black,grille,.041);
  for(let j=0;j<(hi?12:5);j++){const x=mix(-.225,.225,j/(hi?11:4));pipe(ctx,ctx.prow,[[x,.50],[x,.85]],.007,bright,CHROME,.046);}
  pipe(ctx,ctx.prow,[[-.25,.51],[-.25,.85],[-.18,.885],[.18,.885],[.25,.85],[.25,.51],[.16,.45],[-.16,.45],[-.25,.51]],.014,bright,CHROME,.047);

 },'100-54546':ctx=>{df[truckKey](ctx);const {g,G,hi}=ctx;grid(g,range(hi?25:9,t=>range(hi?11:5,u=>ctx.bonnet(mix(2.94,4.43,t),mix(-.48,.48,u),.018))),tan,C(.68,.02,.13),true);if(hi)for(const x of [-.42,-.28,-.14,0,.14,.28,.42])pipe(ctx,ctx.bonnet,[[2.96,x],[4.42,x]],.004,lin('#9b885d'),mat,.026);},'100-54547':ctx=>{alias(ef[c3Key],c3Key)(ctx);const {g,G,hi}=ctx;
  ctx.twin(()=>{pipe(ctx,ctx.bonnet,[[.19,.50],[.30,.69],[.58,.72],[.61,.50],[.19,.50]],.0045,tint(ctx.paint,.35),seal,.011);
   if(hi){for(const front of [true,false]){const x=(front?G.trackF:G.trackR)/2,y=front?G.rF:G.rR,z=front?G.zf:G.zr,w=front?G.wF:G.wR;
    const from=g.n,at=(a,u)=>[x+w/2+.006,y+(y-.033+u)*Math.cos(a),z+(y-.033+u)*Math.sin(a)];letters(g,at,'GOODYEAR',.04,0,1.72,.028,white,mat,{pen:.12});for(let j=from*17;j<g.n*17;j+=17){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=z;g.v[j+16]=front?2.1:1.1;}
   }}
  });},'100-54548':bizarroFeature,'100-54549':focusFeature};
}
export function openers(kit,more){
 const {C,METAL,CHROME,lin,pair}=kit,{shop}=clubTools(kit),{lid}=more,d=D.openers(kit,more),e=E.openers(kit,more),chrome=lin('#dededb'),black=lin('#1d2023');
 const engine=(ctx,parts,isFocus)=>{const {box,rod,drum}=shop(ctx),center=isFocus?.87:1.09,hinge=isFocus?1.32:2.03,top=isFocus?.59:.62,half=isFocus?.58:.68;
  const outline=[[0,.15],[half*.72,.15],[half,.31],[half,.64],[half,hinge-.08],[half*.89,hinge],[0,hinge]];
  lid(ctx,parts,{outline,hinge:[7,0,isFocus?.76:.79,hinge],floor:.30,narrow:half-.045,depth:.045});
  box(0,.42,center,isFocus?.53:.50,.22,.62,lin('#4d4f53'),METAL);
  if(isFocus){box(.06,top,center,.53,.11,.39,chrome,CHROME);for(let j=0;j<4;j++)rod([[-.23+j*.14,top+.07,center-.15],[-.23+j*.14,top+.07,center+.13]],.012,black,C(.4),8);box(-.43,.45,center+.09,.22,.18,.29,black,C(.6));box(0,.43,.28,.66,.21,.07,black,C(.5));}
  else{pair(ctx.g,()=>box(.25,top-.02,center,.23,.10,.63,chrome,CHROME));drum([0,top+.09,center],'y',[[.17,-.02],[.18,.01],[.15,.025],[.001,.025]],chrome,CHROME,20);for(const x of [-.26,.26])rod([[x,top,center-.23],[x,top-.15,center+.33]],.026,chrome,CHROME,10);}
 };
 return {'100-54546':alias(d[truckKey],truckKey),'100-54547':alias(e[c3Key],c3Key),'100-54548':(ctx,p)=>engine(ctx,p,false),'100-54549':(ctx,p)=>engine(ctx,p,true)};
}
export const pack={shapes,wheels,features,openers};
