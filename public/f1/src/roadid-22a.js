// Case C physical 2022 boxed id. Each distinctive shape follows exact toy
// photographs; one repeated tooling (DeLorean, Taycan) retains its audited mold.
import {pack as E} from './roadid-19e.js?v=1';
import {pack as Y} from './roadid-21a.js?v=5';
import {id5WheelRecipe,idHardware} from './roadid-tools.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {STRIDE} from './mesh.js?v=5';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2)),span=(d,a,b,r)=>s((d-a)/r)*s((b-d)/r);
const cuts=[[0,.035,.075,.13,.20,.29,.39,.50,.61,.72,.82,.90,.96,1],[0,.07,.15,.26,.38,.51,.64,.77,.89,1]];
const base={ownDoors:true,fairing:.075,crisp:.010,clearance:.032,shoulder:[.064,.046],sill:.15,flare:[.012,.56,.64],cuts};
const clone=(p,key,over={})=>({...p.shapes[key],cabin:{...p.shapes[key].cabin},...over});
export const shapes={
 // Rig Heat: upright rounded truck nose and single tall wraparound cab, then
 // exposed longitudinal power unit and broad twin rear sculpted racing fenders.
 'id-hbg11':{...base,front:.68,length:4.45,sill:.24,seat:1.0,eye:.23,shoulder:[.060,.047],trimming:['#1a1d1c','#4b5150'],
 body:[[0,.85,.89,.77],[.09,.93,.94,.89],[.28,1.03,1.02,.966],[.49,1.09,1.07,1.010],[.68,1.10,1.08,1.016],[.97,1.11,1.07,.985],[1.27,1.10,1.07,.958],[1.56,.88,.88,.925],[1.82,.73,.75,.912],[2.12,.70,.73,.925],[2.44,.73,.76,.945],[2.77,.78,.83,.985],[3.12,.83,.95,1.012],[3.60,.85,1.00,1.022],[3.99,.82,.94,1.000],[4.25,.78,.85,.976],[4.45,.74,.80,.92]],
 roof:[[.10,1.05],[.17,1.43],[.25,1.97],[.34,2.32],[.47,2.445],[.68,2.46],[.94,2.46],[1.25,2.44],[1.43,2.36],[1.57,2.04],[1.63,1.19]],
 nose:[[.25,.08],[.42,.015],[.73,.005],[.97,.02]],tail:[[.25,.06],[.41,.015],[.70,0],[.79,.025]],sweep:[.095,.06],
 cabin:{a:.065,b:.47,c:1.27,d:1.66,base:.88,roof:.79,door:.83,quarter:1.22,round:.11,crown:.028,cap:'#171a20',paint:'#1b2026',own:true,closed:true,trim:.018,margin:[.74,.68],header:.40,blend:.13},
 floor:()=>.24,sideWidth(d,y,{w,t}){return w-.035*t*t-.07*bump(d-2.15,.59)*bump(y-.44,.23)+.010*bump(y-.74,.035);}},
 // Dune Daddy: desert racing coupe raised on chunky offroad tires, rounded
 // narrow roof, low front bonnet, open front/rear skid bumpers.
 'id-hbg24':{...base,front:.70,length:4.10,seat:2.30,sill:.29,eye:.23,shoulder:[.080,.065],trimming:['#151719','#37413d'],flare:[.008,.48,.68],well:.48,
 body:[[0,.55,.53,.79],[.12,.60,.65,.87],[.31,.66,.72,.94],[.50,.74,.83,.977],[.70,.79,.88,.990],[1.06,.86,.91,.973],[1.32,.90,.90,.937],[1.62,.95,.93,.918],[1.98,.98,.93,.911],[2.32,1.01,.96,.925],[2.65,1.01,.99,.962],[2.98,.99,1.02,.99],[3.36,.95,1.01,1.003],[3.72,.88,.94,.977],[3.98,.81,.84,.925],[4.10,.77,.78,.87]],
 roof:[[1.01,.96],[1.19,1.14],[1.38,1.37],[1.60,1.53],[1.87,1.60],[2.13,1.61],[2.43,1.56],[2.71,1.43],[3.01,1.25],[3.40,1.04]],
 nose:[[.27,.08],[.42,.018],[.55,0],[.66,.023]],tail:[[.30,.08],[.53,.018],[.71,0],[.80,.03]],sweep:[.13,.13],
 cabin:{a:.96,b:1.60,c:2.36,d:3.43,base:.73,roof:.57,door:2.24,quarter:2.65,crown:.025,round:.082,low:.29,margin:[.91,.77],trim:.018,frame:true},
 sideWidth(d,y,{w,t}){return w-.055*t*t-.065*bump(d-2.23,.55)*bump(y-.55,.20)+.026*bump(y-.83,.04);},floor:()=>.29},
 // Freightliner race truck: compact forward hood/cab, very low rear open
 // tube-frame, separate rear tire arches and braced high wing.
 'id-hbg25':{...base,front:.74,length:5.20,seat:1.54,sill:.22,eye:.24,shoulder:[.067,.057],trimming:['#a0a4a4','#55545a',true],flare:[.018,.58,.67],well:.43,
 body:[[0,.75,.80,.86],[.15,.88,.89,.98],[.44,.96,1.00,1.075],[.74,1.05,1.09,1.112],[1.03,1.10,1.13,1.113],[1.34,1.13,1.15,1.105],[1.70,1.14,1.15,1.096],[2.02,1.14,1.14,1.08],[2.24,1.13,1.13,1.065],[2.46,.81,.84,1.048],[2.68,.62,.64,1.055],[3.00,.60,.60,1.07],[3.34,.63,.63,1.098],[3.78,.70,.78,1.110],[4.22,.76,.90,1.12],[4.56,.72,.85,1.102],[4.94,.64,.72,1.05],[5.20,.60,.61,1.0]],
 roof:[[.72,1.15],[.81,1.48],[.90,1.89],[1.03,2.12],[1.18,2.19],[1.46,2.20],[1.76,2.20],[2.03,2.20],[2.19,2.17],[2.36,1.89],[2.44,1.14]],
 nose:[[.24,.08],[.43,.02],[.75,.006],[.92,.034]],tail:[[.24,.065],[.41,.018],[.58,0]],sweep:[.09,.07],
 cabin:{a:.67,b:1.10,c:2.19,d:2.46,base:.94,roof:.88,door:1.82,quarter:2.19,crown:.026,round:.042,margin:[.93,.68],low:.14,closed:true,trim:.018,blend:.14},
 sideWidth(d,y,{w,t}){return w-.027*t*t-.04*bump(d-2.77,.55)*bump(y-.43,.18);},floor:()=>.22},
 'id-hbg26':clone(E,'id-fxb44',{trimming:['#777777','#4c4945']}),
 // Short-tail FIA GTR shape is NOT the road-going F1 donor. Race-specific
 // extended low nose, broad fenders, vented deck, splitter and tall rear wing.
 'id-hbg27':{...base,front:.94,length:4.48,seat:2.11,sill:.115,eye:.18,shoulder:[.123,.092],flare:[.013,.60,.69],central:.30,trimming:['#9da0a1','#626568',true],
 body:[[0,.36,.39,.77],[.10,.40,.51,.87],[.30,.49,.64,.95],[.53,.58,.75,.997],[.79,.66,.81,1.005],[.94,.71,.84,1.005],[1.22,.74,.82,.971],[1.55,.74,.77,.942],[1.88,.75,.77,.93],[2.16,.77,.79,.938],[2.45,.79,.82,.954],[2.76,.82,.86,.993],[3.10,.85,.90,1.005],[3.66,.86,.92,1.005],[4.02,.82,.88,.992],[4.25,.78,.83,.961],[4.48,.75,.77,.91]],
 roof:[[.94,.83],[1.13,.92],[1.35,1.03],[1.62,1.12],[1.87,1.17],[2.11,1.176],[2.38,1.15],[2.67,1.095],[2.97,1.016],[3.28,.946],[3.58,.87]],
 nose:[[.10,.10],[.18,.035],[.31,0],[.44,.03]],tail:[[.15,.13],[.29,.035],[.48,.002],[.69,.01]],sweep:[.23,.116],
 cabin:{a:.87,b:1.82,c:2.55,d:3.61,base:.73,roof:.50,door:2.54,quarter:2.92,crown:.027,round:.094,margin:[.92,.66],trim:.014,closed:true,solo:true,blend:.2},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,s((x-.30)/.61))-.028*bump(x-.46,.15)*bump(d-.55,.53);},
 sideWidth(d,y,{w,t,axles}){return w-.033*t*t-.065*span(d,1.4,2.85,.31)*bump(y-.46,.20)+.021*bump(d-3.22,.60)*bump(y-.69,.06);},floor:()=>.125},
 'id-hbg28':clone(Y,'id-gtd65')
};
const p7back=()=>({count:7,width:.021,lip:.018,twist:0,dish:.020,matt:true,unpolished:true,tone:'#17191d',cap:'#151719'});
export const wheels={'id-hbg11':id5WheelRecipe(),'id-hbg24':{...id5WheelRecipe(),knob:true},'id-hbg25':p7back(),'id-hbg26':p7back(),'id-hbg27':p7back(),'id-hbg28':id5WheelRecipe()};
// ID2/IDP7 actual boxed 2022 wheel tooling: a little recessed centered boss,
// seven branching fork spokes with an outer annulus of fourteen elongated
// black pockets. Actual red/white/gold molded side rings are not ID5.
export function idp7Faces(kit,ctx,{spoke='#daddd9',band='#17191c',rear={},front={}}={}){
 const {C,lin,CHROME,METAL}=kit,{g,G,spec,hero,close,hi,far}=ctx;
 const black=lin('#121419'),mat=C(.33,.10,.45),dark=C(.52,.03,.16),N=hero?84:close?56:hi?42:far?14:18,tau=Math.PI*2;
 for(const [track,z,r,w,inch,flag,override]of [[G.trackF,G.zf,G.rF,G.wF,spec.tyres.rimF,2,front],[G.trackR,G.zr,G.rR,G.wR,spec.tyres.rimR,1,rear]])for(const sign of [-1,1]){
  const opts={spoke,band,...override},rr=inch*.0127,h=w*.5,x=sign*track*.5,e=[x,r,z,flag+.1],n=[sign,0,0],color=lin(opts.spoke),outer=lin(opts.band),offset=.009,
   rad=rr+(r-rr)*.65,at=(a,v,l=0)=>[x+sign*(h+offset+l),r+v*Math.cos(a),z+sign*v*Math.sin(a)];
  const quad=(a,b,lo,up,c,m,l=0)=>{let q=g.n;for(const [ang,v]of [[a,lo],[a,up],[b,up],[b,lo]])g.add(at(ang,v,l),n,c,m,e);g.quad(q,q+1,q+2,q+3);};
  const ring=(lo,up,c,m,l=0)=>{const verts=Array.from({length:N+1},(_,j)=>{let a=tau*j/N;return [g.add(at(a,lo,l),n,c,m,e),g.add(at(a,up,l),n,c,m,e)];});for(let j=0;j<N;j++)g.quad(verts[j][0],verts[j][1],verts[j+1][1],verts[j+1][0]);};
  // keep metallic spinner mounted inside the proper rotating flag.
  ring(.002,rr*1.01,black,dark,-.005);
  ring(rr*.75,rr*.825,black,dark,.001);
  ring(rr*.76,rad,outer,mat,0);
  const slotLo=rr*.91,slotHi=rad-.013;
  if(slotHi>slotLo+.009){
   const seg=14;for(let j=0;j<seg;j++){let a=tau*j/seg-.10,b=a+.20;quad(a,b,slotLo,slotHi,black,dark,.003);}
  }
  for(let j=0;j<7;j++){
   const a=tau*j/7;
   for(const k of [-1,1]){
    const rows=[[rr*.21,a+k*.045,rr*.041],[rr*.40,a+k*.065,rr*.032],[rr*.60,a+k*.14,rr*.027],[rr*.75,a+k*.225,rr*.021]];
    const q=rows.map(([rad,ang,w])=>[g.add(at(ang-w/rad,rad,.004),n,color,opts.spoke==='#17191d'?mat:CHROME,e),g.add(at(ang+w/rad,rad,.004),n,color,opts.spoke==='#17191d'?mat:CHROME,e)]);
    for(let i=0;i<q.length-1;i++)g.quad(q[i][0],q[i][1],q[i+1][1],q[i+1][0]);
   }
  }
  ring(rr*.16,rr*.25,color,opts.spoke==='#17191d'?mat:CHROME,.006);
  ring(.002,rr*.115,black,dark,.007);
 }
}
export function features(kit){
 const {C,lin,CHROME,METAL,LIGHT,LENS,CARBON,grid,range,grille,steel}=kit,{shop,letters}=clubTools(kit),hw=idHardware(kit),e=E.features(kit),yy=Y.features(kit);
 const black=lin('#13171a'),dark=lin('#34383b'),silver=lin('#c7c9c7'),white=lin('#eef0e8'),aqua=lin('#078ca6'),red=lin('#b32926'),yellow=lin('#b6c52c'),satin=C(.42,.05,.3),gloss=C(.19,.06,.80);
 const tintGlass=(ctx,hex)=>{let col=lin(hex);for(let k=0;k<ctx.g.v.length;k+=STRIDE)if(ctx.g.v[k+9]===5){for(let j=0;j<3;j++)ctx.g.v[k+6+j]=col[j];ctx.g.v[k+11]=.86;}};
 const old=(ctx,pack,k)=>pack[k]({...ctx,key:k,skipIdHardware:true});
 const loft=(ctx,rows,col,mat,seg=14)=>ctx.g.loft(rows.map(([d,w,b,t,x=0,e=3])=>({z:ctx.dz(d),w,bot:b,top:t,x,e})),{seg:ctx.hi?seg:7,sub:1,c:col,m:mat});
 const wing=(ctx,d,y,w,chord,col,mat)=>ctx.g.wing({x0:-w,x1:w,z:ctx.dz(d),y,chord,aoa:.085,th:.10,camber:.013,te:.035,steps:ctx.hero?6:ctx.hi?4:2,c:col,m:mat});
 const tip=(ctx,p,c=white)=>shop(ctx).lamp(p,[0,0,-1],.072,{c,out:.012,m:LENS});
 const engine=(ctx,d,y,w,l)=>{const {g,dz,twin,hi}=ctx,{box,rod,drum}=shop(ctx);
  box(0,y-.08,d,w,.25,l*.94,dark,satin);
  twin(()=>{box(w*.38,y+.095,d,w*.30,.16,l*.85,silver,CHROME);for(let j=0;j<(hi?7:3);j++){let z=d-l*.38+j*l*.76/(hi?6:2);rod([[w*.38,y+.175,z],[w*.56,y+.09,z],[w*.57,y-.01,z+.035]],.028,silver,CHROME,hi?8:5);}});
  box(0,y+.19,d,w*.54,.14,l*.69,silver,CHROME);for(const x of [-w*.17,w*.17])drum([x,y+.24,d-l*.34],'z',[[.074,-.025],[.073,.022],[.055,.027],[.001,.028]],black,satin,hi?16:8);
 };
 return {
 'id-hbg11'(ctx){
  const {g,G,dz,hi,twin,prow,stern,side,blob,line,paint,PAINT}=ctx,{box,rod,drum}=shop(ctx);
  // Actual tall cab nose and lowered side fairings, chrome exposed V unit
  // right behind cab, twin large blue sculpted rear fins.
  twin(()=>{blob(prow,[[.01,.44,.76],[.49,.43,.76],[.79,.48,.74]],black,grille,.016,{n:14,across:4,r0:0,r1:.018});for(let j=0;j<(hi?5:2);j++)line(prow,[[.02,.49+j*.052],[.68,.49+j*.052]],.013,silver,METAL,.024);
   line(prow,[[.69,.79],[.92,.83]],.034,white,LENS,.022);line(side,[[.21,1.08],[.23,.45],[1.32,.43],[1.36,1.08]],.008,black,satin,.014);
   loft(ctx,[[1.55,.11,.26,.61,.86],[1.93,.14,.24,.63,.85],[2.36,.15,.24,.63,.85],[2.89,.12,.29,.61,.86]],silver,CHROME);
   loft(ctx,[[2.89,.19,.76,1.00,.59],[3.10,.27,.76,1.16,.65],[3.58,.28,.77,1.387,.67],[3.862,.289,.781,1.443,.659],[4.10,.26,.78,1.44,.64],[4.271,.235,.78,1.367,.635],[4.39,.19,.78,1.22,.63]],paint,PAINT);
   line(stern,[[.61,.62],[.87,.64]],.047,red,LIGHT,.021);
   blob(stern,[[.555,.541,.703],[.882,.559,.718]],black,gloss,.009,{n:8,across:2,r0:.033,r1:.032});
   blob(stern,[[0,.303,.521],[.391,.305,.514],[.528,.352,.48]],black,grille,.011,{n:9,across:2,r0:0,r1:.029});
   line(stern,[[.582,.389],[.829,.412]],.047,silver,METAL,.018);
   line(prow,[[0,.352],[.56,.353],[.774,.398]],.032,steel,CHROME,.017);
   if(hi){
    for(const d of [1.824,2.531])loft(ctx,[[d-.035,.155,.242,.638,.859],[d,.164,.234,.644,.859],[d+.035,.156,.241,.639,.859]],dark,METAL,8);
    rod([[.594,1.142,3.113],[.663,1.359,3.597],[.642,1.414,4.089],[.626,1.201,4.372]],.014,yellow,gloss,6);
    line(side,[[1.087,.92],[1.224,.923]],.022,steel,CHROME,.019);
    rod([[.679,1.386,1.817],[.683,1.439,1.966]],.052,dark,METAL,8);
    for(const x of [.647,.775])line(stern,[[x,.596],[x,.67]],.012,steel,CHROME,.022);
   }
   if(ctx.close){
    for(const d of [2.055,2.145,2.235,2.325])box(.927,.428,d,.028,.164,.036,dark,METAL);
    for(const x of [.154,.312,.47])line(stern,[[x,.316],[x,.464]],.017,dark,METAL,.015);
   }
   rod([[.67,1.10,1.57],[.67,1.31,1.65],[.68,1.40,1.84]],.037,silver,CHROME,hi?10:6);
  });
  engine(ctx,2.13,.96,.86,1.00);
  // Thick graphite brow covering the actual upper half of the windshield;
  // not an all-glass cab. The diecast green/yellow pane remains below it.
  twin(()=>{const panel=(a,b,col)=>grid(g,range(hi?7:3,t=>range(hi?10:5,u=>{let p=ctx.screen(0,mix(a,b,t),u);return [p[0],p[1]+.005,p[2]-.013];})),col,satin);
   panel(.56,.989,black);panel(.54,.565,yellow);
  });
  tintGlass(ctx,'#91a437');hw.wheelFaces(ctx,{face:'#181b1d',rimColor:'#d6d9d6',band:'#d6ce41',bandSegments:10,series:'SPEED RIGS'});
 },
 'id-hbg24'(ctx){
  const {g,G,dz,hi,hero,twin,prow,stern,side,blob,line,paint,PAINT}=ctx,{box,rod,drum}=shop(ctx);
  twin(()=>{blob(prow,[[.02,.56,.72],[.55,.56,.75],[.82,.61,.73]],black,grille,.017,{r0:0,r1:.018});line(prow,[[.49,.643],[.598,.659],[.68,.664]],.029,white,LENS,.021);
   blob(stern,[[.458,.633,.791],[.843,.648,.797]],black,gloss,.01,{n:9,across:2,r0:.043,r1:.027});
   if(hi){
    line(stern,[[.511,.666],[.767,.678]],.014,white,LENS,.018);
    for(let i=0;i<3;i++)line(side,[[2.322+i*.115,.482],[2.41+i*.115,.612]],.021,dark,METAL,.032);
    rod([[.284,.431,.02],[.347,.525,.047],[.602,.534,.087],[.702,.468,.136]],.026,steel,METAL,7);
   }
   blob(side,[[1.17,.40,.56],[1.48,.39,.64],[2.60,.45,.68],[2.84,.51,.64]],black,satin,.017,{n:14,r0:.012,r1:.012});
   rod([[.87,.42,1.21],[.89,.40,1.43],[.89,.40,2.79],[.85,.43,2.98]],.052,paint,PAINT,hi?10:6);
   for(const [d,r] of [[.70,G.rF],[3.36,G.rR]]){const N=hi?18:8;grid(g,range(N,t=>{let a=(.06+.88*t)*Math.PI,x=.88+.09*Math.sin(a),h=r+(r+.025)*Math.sin(a),d0=d+(r+.025)*Math.cos(a);return [[x-.10,h,dz(d0)],[x,h+.025,dz(d0)],[x+.035,h,dz(d0)]];}),dark,satin);}
   line(stern,[[.56,.71],[.85,.73]],.043,red,LIGHT,.023);
  });
  loft(ctx,[[-.041,.968,.312,.421],[.022,1.352,.289,.46],[.162,1.634,.315,.477],[.311,1.631,.371,.457]],black,satin);
  loft(ctx,[[G.L-.291,1.482,.347,.442],[G.L-.137,1.659,.311,.473],[G.L-.036,1.522,.301,.48],[G.L+.019,1.132,.34,.455]],black,satin);
  if(hi){
   loft(ctx,[[-.046,.657,.344,.39],[.042,.76,.248,.357],[.234,.805,.236,.28]],steel,METAL,8);
   for(const x of [-.29,0,.29])box(x,.39,G.L+.021,.115,.036,.012,steel,METAL);
  }
  // Photo: roof-mounted amber plastic spare wheel and upright three-part lamp
  // unit, not a black rubber spare or a fake sunroof.
  const c=lin('#d0bc20'),m=C(.24,.03,.80),z=2.18;
  drum([0,1.69,z],'y',[[.31,-.065],[.33,-.02],[.33,.12],[.30,.145],[.24,.145],[.22,.10],[.02,.10]],c,m,hero?40:hi?24:12);
  drum([0,1.825,z],'y',[[.18,0],[.15,.046],[.06,.055],[.002,.055]],c,m,hi?18:8);
  for(let j=0;j<(hi?12:6);j++){let a=j*Math.PI*2/(hi?12:6);rod([[.315*Math.cos(a),1.68,z+.315*Math.sin(a)],[.315*Math.cos(a),1.80,z+.315*Math.sin(a)]],.016,c,m,5);}
  for(const x of [-.25,0,.25])loft(ctx,[[1.38,.072,1.33,1.67,x],[1.46,.097,1.39,1.83,x],[1.54,.089,1.42,1.86,x],[1.60,.061,1.46,1.74,x]],c,m);
  loft(ctx,[[1.824,.513,1.589,1.667],[2.121,.608,1.556,1.68],[2.469,.507,1.518,1.675]],paint,PAINT,10);
  if(hi){
   rod([[-.346,1.627,1.471],[.346,1.627,1.471]],.022,dark,METAL,8);
   for(const x of [-.25,0,.25]){
    drum([x,1.734,1.45],'z',[[.105,.059],[.108,-.015],[.091,-.036],[.075,-.037]],c,m,14);
    drum([x,1.734,1.411],'z',[[.078,0],[.061,-.015],[.001,-.021]],lin('#fff29b'),LENS,12);
   }
  }
  // Raised shoulder lugs are independently modeled, not merely dark
  // wheel-face stripes. Actual bounding radius is maintained.
  for(const [track,z,r,w,flag] of [[G.trackF,G.zf,G.rF,G.wF,2],[G.trackR,G.zr,G.rR,G.wR,1]])for(const sign of [-1,1]){
   let n=hero?24:hi?16:8,x=sign*track*.5,flagData=[x,r,z,flag];
   for(let j=0;j<n;j++)for(const sideSign of [-1,1]){
    const a=j*Math.PI*2/n+(sideSign===1?.08:0),bEnd=(j+1)*Math.PI*2/n-.045;
    const p=(angle,offset,rad)=>[x+offset,r+rad*Math.cos(angle),z+rad*Math.sin(angle)];
    const x0=sideSign*w*.09,x1=sideSign*w*.48,m=[3,.88,0,0],v=g.n;
    for(const [theta,off,rad]of [[a,x0,r],[a+.09,x1,r-.011],[bEnd-.035,x1,r-.011],[bEnd-.10,x0,r]])g.add(p(theta,off,rad),[0,Math.cos(theta),Math.sin(theta)],dark,m,flagData);
    g.quad(v,v+1,v+2,v+3);
   }
  }
  tintGlass(ctx,'#cdb93b');hw.wheelFaces(ctx,{face:'#191c1e',rimColor:'#c9ceca',band:'#d6c33b',bandSegments:12,series:'BAJA BLAZERS'});
 },
 'id-hbg25'(ctx){
  const {g,G,dz,hi,hero,twin,prow,stern,side,line,blob,paint,PAINT}=ctx,{box,rod,drum}=shop(ctx);
  // Real exposed rear race-frame supports high full-width wing, two chunky
  // wheel-lip panels and red chassis floor.
  box(0,.47,3.32,1.69,.065,1.72,red,gloss);box(0,.69,2.70,.73,.28,.86,black,satin);
  twin(()=>{
   blob(prow,[[.00,.48,.79],[.64,.46,.80],[.86,.49,.77]],black,grille,.015,{n:14,r0:0,r1:.013});for(let j=0;j<(hi?6:3);j++)line(prow,[[.01,.52+j*.048],[.64,.52+j*.048]],.011,silver,METAL,.022);
   line(prow,[[.71,.82],[.95,.83]],.028,white,LENS,.026);
   if(ctx.close){
    blob(stern,[[0,.303,.506],[.547,.316,.516],[.823,.383,.482]],black,grille,.011,{n:10,across:3,r0:0,r1:.016});
    for(const x of [.138,.342,.524])line(stern,[[x,.315],[x,.476]],.018,dark,METAL,.018);
    line(side,[[1.815,1.004],[1.972,1.004]],.024,black,satin,.017);
    line(prow,[[0,.802],[.586,.813],[.797,.785]],.016,steel,CHROME,.018);
    box(.93,2.077,4.787,.076,.029,.324,red,gloss);
    box(.781,.565,5.15,.315,.175,.047,black,satin);
    rod([[.61,1.43,3.31],[.752,1.435,3.31]],.078,dark,METAL,10);
   }
   line(side,[[.94,1.16],[.94,.46],[2.11,.45],[2.17,1.13]],.008,black,satin,.013);
   for(let j=0;j<3;j++)line(side,[[.41,.95-j*.054],[.63,.95-j*.054]],.013,black,satin,.018);
   rod([[.97,1.02,1.18],[1.11,1.04,1.23]],.022,black,satin);box(1.10,1.12,1.24,.095,.15,.20,silver,METAL);
   // Triangular tubular truss visible between cab and upper wing.
   rod([[.78,.74,2.42],[.58,1.43,3.34],[.72,2.20,4.75]],.058,silver,CHROME,hi?12:6);
   rod([[.78,1.15,2.24],[.58,1.43,3.28],[.66,.78,4.30]],.056,silver,CHROME,hi?12:6);
   rod([[.78,.70,2.50],[.77,.69,4.46]],.042,silver,METAL,hi?10:6);
   loft(ctx,[[3.83,.16,.62,.88,.85],[4.05,.21,.66,1.00,.86],[4.22,.22,.68,1.02,.865],[4.42,.21,.65,.98,.86],[4.68,.17,.61,.81,.85]],silver,CHROME);
   box(.93,2.15,4.74,.07,.35,.44,black,satin);
   box(.78,.57,5.18,.26,.12,.045,red,LIGHT);
  });
  for(const x of [-.72,.72])rod([[x,1.52,3.75],[x,2.14,4.66]],.038,silver,CHROME);
  loft(ctx,[[-.033,1.368,.263,.337],[.032,1.818,.243,.363],[.184,1.965,.238,.365],[.409,1.912,.265,.327]],red,gloss,10);
  if(ctx.close){
   box(0,.308,.009,.711,.071,.097,black,grille);
   for(const sign of [-1,1])letters(g,(u,v,l)=>[sign*(.965+l),v,dz(4.74-sign*u)],'ID',0,2.19,.213,.124,white,gloss,{lift:.006,pen:.23,flip:sign<0});
  }
  wing(ctx,4.75,2.24,.99,.57,silver,CHROME);
  engine(ctx,2.78,.81,.72,.77);
  idp7Faces(kit,ctx,{spoke:'#17191d',front:{band:'#e0e2de'},rear:{band:'#c52d28'}});
 },
 'id-hbg26'(ctx){
  old(ctx,e,'id-fxb44');
  const {close,hi,twin,line,side,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  twin(()=>{
   if(hi){
    loft(ctx,[[3.22,.091,.838,.938,.374],[3.53,.158,.823,1.013,.382],[3.86,.172,.811,1.047,.389],[4.124,.134,.816,.932,.391]],dark,METAL,8);
    rod([[.29,.906,3.28],[.34,1.029,3.56],[.347,1.061,3.85],[.381,.938,4.108],[.578,.852,4.19]],.018,lin('#a44c23'),satin,6);
    line(side,[[2.421,.687],[2.621,.69]],.021,black,satin,.013);
   }
   if(close){
    for(let i=0;i<5;i++)box(.38,1.037,3.616+i*.054,.146,.042,.019,steel,METAL);
    rod([[.728,.871,3.912],[.761,1.008,4.022],[.736,1.174,4.196]],.016,dark,METAL,7);
    line(prow,[[.448,.454],[.638,.459],[.734,.451]],.012,dark,METAL,.023);
    line(stern,[[.299,.476],[.721,.478]],.017,steel,METAL,.015);
   }
  });
  if(hi)drum([0,1.236,3.78],'y',[[.115,0],[.096,.023],[.056,.023],[.002,.017]],dark,METAL,16);
  idp7Faces(kit,ctx,{spoke:'#d9dedb'});
 },
 'id-hbg27'(ctx){
  const {g,G,dz,hero,hi,close,twin,prow,stern,side,bonnet,line,blob,paint,PAINT}=ctx,{box,rod,tip}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
  twin(()=>{
   blob(prow,[[.015,.18,.34],[.41,.17,.33],[.68,.24,.35]],black,grille,.018,{n:16,across:4,r0:0,r1:.016});
   blob(deck,[[.49,.16,.37],[.60,.20,.54],[.75,.27,.69],[.85,.39,.77]],black,gloss,.015,{n:16,r0:.014,r1:.012});
   blob(deck,[[.53,.22,.37],[.65,.26,.49],[.77,.34,.63],[.83,.46,.69]],dark,gloss,.019,{n:14,r0:.007,r1:.008});
   for(const [x,d,r] of [[.589,.314,.042],[.684,.384,.049],[.763,.495,.032]]){
    blob(deck,[[x-r,d-.024,d+.024],[x,d-r*1.38,d+r*1.38],[x+r,d-.024,d+.024]],white,LENS,.028,{n:6,across:2,r0:.018,r1:.018});
   }
   blob(deck,[[.26,.53,.88],[.42,.53,.93],[.54,.62,.98]],black,satin,.015,{n:14,r0:.011,r1:.015});
   if(hi)for(let j=0;j<4;j++)line(deck,[[.28,.63+j*.052],[.45,.69+j*.052]],.008,dark,satin,.02);
   grid(g,[[0,.07,-.018],[.29,.068,-.008],[.58,.071,.030],[.86,.09,.13],[.95,.11,.23]].map(([x,y,z])=>[[x,y,dz(z+.14)],[x,y,dz(z)],[x,y+.038,dz(z+.013)],[x,y+.043,dz(z+.145)]]),red,gloss,true);
   blob(side,[[2.37,.36,.50],[2.63,.30,.65],[2.94,.40,.72],[3.17,.40,.68]],black,satin,.018,{n:16,r0:.01,r1:.02});
   line(side,[[1.20,.75],[1.34,.35],[2.02,.27],[2.88,.55],[2.83,.79]],.008,black,satin,.014);
   rod([[.76,.84,1.32],[.93,.89,1.42]],.018,paint,PAINT);
   // Rear engine vent pair and pronounced black tall wing.
   blob(deck,[[.33,2.95,3.57],[.49,3.00,3.69],[.60,3.18,3.80]],black,CARBON,.016,{n:14,r0:.008,r1:.012});
   rod([[.63,.78,3.73],[.66,1.02,3.96],[.72,1.14,4.14]],.034,black,satin,hi?10:6);
   box(.91,1.13,4.13,.045,.14,.33,black,satin);
   blob(stern,[[0,.45,.694],[.438,.465,.715],[.812,.514,.701]],black,grille,.012,{n:11,across:3,r0:0,r1:.017});
   for(const x of [.555,.708]){
    const p=stern(x,.604,.014),at=[p[0],p[1],p[2]-dz(0)];
    shop(ctx).drum(at,'z',[[.071,-.012],[.067,.005],[.059,.006]],dark,METAL,hi?12:7);
    shop(ctx).drum(at,'z',[[.059,.006],[.047,.012],[.001,.014]],red,LIGHT,hi?12:7);
   }
   tip(.33,.34,4.46,.044);
   if(close){
    loft(ctx,[[1.337,.055,.878,.92,.941],[1.398,.137,.862,.952,.962],[1.494,.119,.867,.943,.97],[1.518,.086,.879,.927,.97]],paint,PAINT,10);
    for(const x of [.097,.23,.463])box(x,.229,4.312,.019,.147,.32,black,CARBON);
    for(let i=0;i<5;i++)line(deck,[[.369,3.122+i*.082],[.549,3.208+i*.082]],.014,dark,METAL,.028);
    line(side,[[2.403,.372],[2.652,.316],[2.911,.412]],.015,dark,METAL,.028);
   }
  });
  wing(ctx,4.10,1.155,.915,.39,black,CARBON);
  loft(ctx,[[1.83,.09,1.16,1.19],[1.95,.13,1.16,1.22],[2.14,.11,1.16,1.21],[2.27,.08,1.15,1.18]],black,gloss);
  // One central driver cockpit, race GTR rather than road 3-seater.
  if(close){loft(ctx,[[1.95,.20,.63,.78],[2.06,.24,.64,1.015],[2.16,.20,.65,1.04],[2.23,.15,.68,1.02]],silver,C(.67,.02),18);
   const x=0,y=.89,d=1.72,p=g.n;g.tube(range(hero?32:18,t=>[.11*Math.cos(t*Math.PI*2),y+.11*Math.sin(t*Math.PI*2),dz(d-.02*Math.sin(t*Math.PI*2))]),.012,.012,{sides:6,c:black,m:satin,up:[0,0,1]});for(let k=p*STRIDE;k<g.v.length;k+=STRIDE){g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}
  idp7Faces(kit,ctx,{spoke:'#d9dedb',band:'#d4ab51'});
 },
 'id-hbg28'(ctx){old(ctx,yy,'id-gtd65');
  const {g,twin,hi,close,stern,side,prow,line,blob}=ctx;
  twin(()=>{
   blob(stern,[[0,.318,.498],[.291,.328,.493],[.374,.365,.473]],dark,satin,.009,{n:10,across:3,r0:0,r1:.021});
   line(stern,[[.524,.381],[.68,.398],[.788,.448]],.018,red,LIGHT,.015);
   line(side,[[1.366,.227],[2.232,.203],[3.363,.22],[3.641,.304]],.022,dark,CARBON,.022);
   if(hi){
    line(prow,[[.524,.18],[.727,.198],[.808,.287]],.018,steel,METAL,.021);
    for(const d of [2.645,3.596])line(side,[[d,.866],[d+.091,.866]],.008,steel,METAL,.018);
   }
  });
  if(close)letters(g,(u,v,l)=>{const p=ctx.screen(0,.782+v,Math.abs(u));return [-Math.sign(u)*Math.abs(p[0]),p[1]+l,p[2]-l];},'PORSCHE',0,0,.818,.108,white,gloss,{lift:.012,pen:.18,flip:false});
  hw.wheelFaces(ctx,{face:'#d2d6d4',rimColor:'#d7dad9',band:'#b92e35',bandSegments:10,series:'MOVING FORWARD'});}
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
