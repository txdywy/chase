// The Carabo of 1970 (US, light green, 6420) on a skin of its own, drawn after photographs of the original (roadvintage-skin.js says how): one
// straight wedge from the thin nose to the roof, flat panes and sharp edges, doors that stand up about a pin at their front with open window
// frames, black slats over the whole tail under an upturned lip, and everything below the waist in the black of the base. What no photograph
// shows is an estimate.
import {lin} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {arch,body,mix,pack as cars,poly,range,shape,smooth,unit} from './roadvintage-skin.js?v=1';
const L=4.16,F=.955,R=3.393,PIN=[7,0,.62,1.22];
const black=[lin('#151718'),[K.COLOR,.20,.04,.86]],flatBlack=[lin('#252827'),[K.COLOR,.62,.03,.12]],orange=[lin('#ff8d22'),[K.COLOR,.38,.03,.30]],hide=[lin('#1d1f1f'),[K.COLOR,.50,.04,.20]];
// Heights of the middle, of the edge where the flat top turns down (that of the roof, then of the slats), of the shoulder; and how far out they run.
const mid=poly([[0,.655],[.5,.772],[1.02,.905],[1.45,1.020],[1.95,1.142],[2.10,1.165],[2.52,1.172],[2.95,1.105],[4.02,.925],[L,.960]]);
const edge=poly([[0,.652],[.5,.768],[1.02,.895],[1.16,.925],[1.45,1.005],[1.72,1.072],[1.95,1.115],[2.15,1.138],[2.52,1.145],[2.95,1.050],[3.23,.992],[4.02,.905],[L,.955]]);
const high=poly([[0,.646],[.5,.762],[.80,.835],[.98,.872],[1.16,.890],[1.6,.905],[2.2,.912],[2.70,.925],[3.02,.962],[3.23,.975],[4.02,.895],[L,.945]]);
const fold=poly([[0,.60],[.60,.62],[1.02,.575],[1.16,.555],[1.45,.525],[1.95,.480],[2.52,.475],[2.95,.690],[3.23,.800],[L,.845]]);
const crest=poly([[0,.800],[.5,.835],[.95,.855],[1.16,.850],[1.6,.825],[2.2,.825],[2.70,.835],[3.02,.855],[3.23,.865],[L,.872]]);
const wide=poly([[0,.818],[.5,.868],[.95,.898],[1.4,.895],[2.3,.895],[3.0,.905],[3.4,.908],[L,.895]]);
const hem=poly([[0,.612],[.56,.566],[1.2,.552],[2.95,.552],[3.005,.560],[3.22,.790],[L,.785]]);
const B=body({length:L,crest,hem,fold,share:.5,full:[.45,.45],
 creases:{d:[1.16,2.52,2.95,3.23,4.02],top:[.5],side:[]},
 top:(d,x)=>{const f=fold(d),c=crest(d),m=mid(d),e=edge(d),h=high(d);if(x<=f)return mix(m,e,(x/f)**2.2);const t=(x-f)/(c-f);return mix(e,h,t)+.020*Math.sin(Math.PI*t)*smooth((d-1.2)/.2)*smooth((2.9-d)/.3);},
 belt:d=>high(d)-mix(.022,.085,smooth((d-.3)/.7))*(d>3?mix(1,.6,unit((d-3)/.3)):1),
 flank:(d,y)=>wide(d)-.030*unit((high(d)-.09-y)/.30)**1.5,
 warp:(d,x,y)=>.050*(x/.82)**2.4*unit(1-d/.55)**1.3+(-.03*(x/.87)**4-.16*Math.max(0,.93-y))*unit(1-(L-d)/.25),
 foot:k=>k?.905:.612,bulge:(k,x,y,s)=>k?0:.008*Math.sin(Math.PI*s)});
const door=shape([[1.155,1.40],[1.155,.70],[1.34,.50],[2.44,.50],[2.765,.985],[2.505,1.25],[2.505,1.40]]),pane=shape([[1.635,.988,.04],[1.76,1.035,.02],[1.95,1.075],[2.18,1.102],[2.50,1.112,.03],[2.645,1.005,.04],[2.565,.925,.05],[2.25,.908],[1.90,.908],[1.74,.930,.06]]);
const screen=shape([[1.045,-.14],[1.045,.05],[1.060,.20],[1.098,.35],[1.155,.475],[1.215,.530,.03],[1.45,.507],[1.93,.462,.015],[1.93,-.14]]);
const slats=shape([[2.575,-.14],[2.575,.462],[2.95,.672,.02],[3.22,.785,.03],[3.95,.815,.03],[3.985,-.14]]);
const stripe=shape([[.050,-.14],[.052,.30],[.078,.772],[.225,.772],[.205,.30],[.203,-.14]]);
const draw=t=>{
 const {skin,ridge,pick,twin,z,face,rod,box,form,hi,close,hero,glass,axle,wheel,G,paint,PAINT,C}=t,{over,beside}=B,top=f=>p=>f(p[2],p[0]),side=f=>p=>f(p[2],p[1]),well=[[.008,.009,.010],C(.80,.02,.03)];
 skin([
  arch(F,.320,.452,.62,{tag:'archF',roof:(d,x)=>B.top(d,x)-.03}),
  {tag:'screen',f:top(screen),c:glass('#aab5b0',.95),depth:.010,wall:hide,where:(p,q)=>q.v<1},
  {tag:'pane',f:side(pane),open:true,depth:.030,wall:[paint,PAINT],where:(p,q)=>q.v>=.5&&q.v<2},
  {tag:'slats',f:top(slats),c:flatBlack,depth:.006,wall:flatBlack,where:(p,q)=>q.v<1},
  {tag:'stripe',f:top(stripe),c:orange,where:(p,q)=>q.v<1.01},
 ],{part:(p,q)=>Math.max(door(p[2],p[1]),(fold(p[2])-p[0])),hinge:PIN});
 // The hollow window frames stay clear. The inner return on the lower
 // casting follows the angled rear cut and rotates on the same front pin.
 if(hero)t.moving(PIN,()=>twin(()=>{
  const inner=paint.map(x=>x*.68),section=[[.59,.004],[.607,.024],[.62,.030],[.644,.032],[.656,.025],[.768,.025],[.792,.033],[.814,.030],[.828,.009]];
  face(range(18,u=>section.map(([y,l])=>{
   const d=mix(1.31+.15*unit((.77-y)/.18),2.415+.65*(y-.59),u);
   const k=.18+.82*smooth(Math.min(u,1-u)/.10);
   return z(beside(d,y,-l*k));
  })),inner,PAINT,[-1,0,0]);
  // Two collars and a pin at the actual rotation axis.
  rod([[.631,.62,1.22],[.665,.66,1.29],[.769,.689,1.412],[.860,.699,1.525]],.021,...hide,10);
  t.drum([.631,PIN[2],PIN[3]],'x',[[.001,-.044],[.030,-.044],[.035,-.038],[.035,-.024],[.028,-.019],[.028,.018],[.034,.023],[.034,.038],[.029,.043],[.001,.043]],...hide,18);
 }));
 // rows of slats: each rises to the rear and drops on to the next
 const row=(d0,d1,n,half,h,c,m,tip=.045)=>{for(let j=0;j<n;j++){const a=mix(d0,d1,j/n),b=mix(d0,d1,(j+1)/n),s=half((a+b)/2),us=pick(9,6,4,2,1),xs=[...range(us,u=>mix(-s,s,u))];
  const at=(d,x,l)=>z(over(d,x,l)),k=x=>unit((s-Math.abs(x))/tip),w=d=>half(d)/s;
  const profile=close?[[a-.004,.001],[mix(a,b,.22),h*.25],[mix(a,b,.66),h*.74],[b-.021,h*.965],[b-.012,h],[b-.004,h*.985],[b,h*.86],[b+.003,h*.34],[b+.006,.001]]:[[a-.004,.001],[mix(a,b,.5),h*.55],[b-.012,h],[b,h*.92],[b+.006,.001]];
  face(profile.map(([d,l])=>[-s,...(hi?[-s+tip]:[]),...xs.slice(1,-1),...(hi?[s-tip]:[]),s].map(x=>at(d,x*w(Math.min(d,b)),.002+l*k(x)))),c,m,[0,1,0]);}};
 if(!t.far){row(2.590,3.950,6,poly([[2.57,.455],[2.95,.665],[3.22,.778],[3.95,.805]]),.030,...flatBlack);if(hi)row(.505,.785,4,()=>.375,.018,paint,PAINT,.02);}
 // pressed lines: across the bonnet, along it, and out to the corners of the screen
 const O=(d,x,l)=>over(d,x,l),V=(d,y,l)=>beside(d,y,l),line=(f,p,w=.011,h=.0075)=>twin(()=>ridge(f,p,w,h));
 if(hi){for(const d of [.262,.345,.428])line(O,[[d,0],[d,.40],[d+.012,.775]]);line(O,[[.045,.392],[.25,.395],[.505,.392]]);line(O,[[.795,0],[.795,.300],[.835,.345],[.845,.430],[.950,.470],[1.040,.480]]);
  // the shut lines of the doors
  twin(()=>{ridge(O,[[1.143,.565],[1.143,.70],[1.143,.852]],.0085,-1,hide);ridge(V,[[1.143,.868],[1.143,.80],[1.143,.752]],.0085,-1,hide);ridge(V,[[2.470,.556],[2.778,.985],[2.70,1.06]],.0065,-1,hide);});
  // the two slanting ribs behind the door and the step above them
  line(V,[[2.715,.560],[3.025,.890]],.016,.014);line(V,[[2.540,.560],[2.800,.930]],.014,.012);line(V,[[2.800,.930],[3.030,.895]],.010,.008);line(V,[[3.035,.905],[3.60,.862],[4.03,.838]],.008,.006);}
 // ---- the black base: sills, the stepped chin, the box of the tail with its grating ----
 const gloss=black,side3=(d0,d1,lo,up,x0,x1=x0)=>twin(()=>{const n=pick(8,5,3,2,1);const P=range(n,u=>{const d=mix(d0,d1,u),l=lo(d),h=up(d),X=mix(x0,x1,u);return [[X-.30,l],[X-.060,l],[X-.022,l+.018],[X,l+.10],[X,h-.012],[X-.012,h],[X-.30,h]].map(([x,y])=>z([x,y,d]));});face(P,...gloss,[1,0,0]);for(const [r,s] of [[P[0],-1],[P.at(-1),1]])face([[r[0],r[1],r[2],r[3]],[r[6],r[6],r[5],r[4]]],...gloss,[0,0,s]);});
 side3(1.365,2.965,d=>mix(.255,.238,smooth((d-1.4)/1.5)),()=>.550,.878,.884);
 if(hi)twin(()=>form(.845,[[2.86,.060,.205,.25],[2.965,.060,.190,.25]],...gloss,{e:7,seg:8}));
 {const xs=u=>mix(.786,.852,unit(u/.55)),low=poly([[.020,.575],[.085,.545],[.090,.515],[.150,.500],[.155,.465],[.225,.450],[.230,.415],[.300,.400],[.305,.360],[.375,.350],[.380,.300],[.440,.285],[.50,.255],[.585,.255]]),ds=hi?[.020,.085,.090,.150,.155,.225,.230,.300,.305,.375,.380,.440,.50,.585]:[.020,.20,.38,.585];
  const bow=(d,x)=>d+.050*(Math.abs(x)/.82)**2.4*unit(1-d/.55)**1.3;
  face(ds.map(d=>{const X=xs(d);return [-1,-.7,-.35,0,.35,.7,1].map(u=>z([u*X,low(d),bow(d,u*X)]));}),...flatBlack,[0,-1,-.2]);twin(()=>{face(ds.map(d=>{const X=xs(d),h=Math.min(hem(d)+.006,B.top(d,.8)-.02);return [low(d),mix(low(d),h,.5),h].map((y,i)=>z([X+(i===2?.006:0),y,bow(d,X)]));}),...gloss,[1,0,0]);const q=[0,.5,1].map(u=>u*.852);face([[.255,0],[.566,0]].map(([y])=>q.map(x=>z([x,y,.585]))),...gloss,[0,0,1]);});
  face([.575,.618].map(y=>range(8,u=>{const x=mix(-.786,.786,u);return z([x,y,bow(.016,x)]);})),...gloss,[0,0,-1]);}
 // (the tail: sides that lean in to the foot, a flat panel with a fine grating)
 twin(()=>{const r=[[3.610,.895,.785],[3.660,.895,.60],[3.720,.875,.40],[3.755,.845,.268]],e=[[4.120,.885,.800],[4.135,.885,.62],[4.085,.855,.50],[3.985,.800,.290]];face([0,.35,.7,1].map(u=>r.map((p,i)=>z([mix(p[1],e[i][1],u),mix(p[2],e[i][2],u),mix(p[0],e[i][0],u)]))),...gloss,[1,0,0]);
  face([r.map(p=>z([p[1],p[2],p[0]])),r.map(p=>z([.45,p[2],p[0]]))],...gloss,[0,0,-1]);face([0,1].map(u=>[z([u*.800,.290,3.985]),z([u*.845,.268,3.755])]),...gloss,[0,-1,0]);face([0,.5,1].map(u=>[z([u*.800,.290,3.985]),z([u*.855,.500,4.085])]),...gloss,[0,-.5,1]);});
 {const p=[[.505,4.080,.850],[.520,4.118,.866],[.560,4.135,.874],[.850,4.140,.874],[.893,4.128,.868],[.905,4.095,.860]],n=pick(14,10,6,3,2);face(p.map(([y,d,w])=>range(n,u=>{const x=mix(-w,w,u);return z([x,y,d-.030*(x/.87)**4]);})),...gloss,[0,0,1]);
  if(close){const d=(x,y)=>4.135+.005*unit((y-.56)/.29)-.030*(x/.87)**4+.003;for(let j=0;j<7;j++){const y=.575+j*.044;rod(range(6,u=>{const x=mix(-.855,.855,u);return [x,y,d(x,y)];}),.0045,...flatBlack,4);}for(let j=0;j<(hero?33:17);j++){const x=mix(-.84,.84,j/(hero?32:16));rod([[x,.560,d(x,.560)],[x,.850,d(x,.850)]],.0038,...flatBlack,4);}
   twin(()=>{for(const x of [.20,.44,.72])form(x,[[4.110,.070,.520,.545],[4.142-.03*(x/.87)**4,.064,.522,.543]],...gloss,{e:5,seg:8});});}
  twin(()=>form(.335,[[3.80,.17,.235,.33],[3.94,.17,.24,.33],[3.990,.15,.25,.32]],...gloss,{e:4,seg:12}));}
 // pan, axles, and the dark round the wheels
 for(const [a,b,w] of [[.56,1.40,.60],[1.30,2.97,.84],[2.90,3.80,.60]])box(0,.272,(a+b)/2,w*2,.030,b-a,...gloss);axle(G.rF,F,.72,[lin('#9a9c98'),C(.36,.72,.28)]);axle(G.rR,R,.72,[lin('#9a9c98'),C(.36,.72,.28)]);
 twin(()=>{face([[.25,2.90],[.775,2.90],[.775,3.66],[.25,3.72]].map(([y,d],i,a)=>[z([.60,y,d]),z([.60,.52,3.30])]),...well,[1,0,0]);face([[2.90,.60],[3.82,.60]].map(([d])=>[z([.60,.25,d]),z([.60,.80,d])]),...well,[1,0,0]);face([2.90,3.66].map(d=>[z([.60,.782,d]),z([.90,.782,d])]),...well,[0,-1,0]);face([.28,.78].map(y=>[z([.60,y,2.972]),z([.87,y,2.972])]),...well,[0,0,1]);face([[.50,.735],[.70,.78],[.95,.845],[1.38,.86]].map(([d,y])=>[z([.60,.25,d]),z([.60,y,d])]),...well,[1,0,0]);face([.28,.55].map(y=>[z([.60,y,1.362]),z([.87,y,1.362])]),...well,[0,0,-1]);});
 // ---- black cockpit ----
 box(0,.50,1.92,1.34,.03,1.25,...hide);twin(()=>{form(.845,[[1.36,.055,.50,.640],[2.44,.055,.50,.640]],paint,PAINT,{e:8,seg:8});
  form(.300,[[1.70,.40,.49,.59],[1.86,.44,.49,.61],[2.06,.44,.49,.66],[2.16,.44,.50,.80],[2.28,.42,.52,.95],[2.36,.36,.54,.985]],...hide,{e:5,seg:16});if(hi)for(const s of [-1,1])form(.300+s*.17,[[1.74,.075,.55,.625],[2.02,.075,.56,.665],[2.20,.07,.66,.84],[2.31,.06,.80,.95]],...hide,{e:4,seg:8});});
 form(0,[[1.20,1.20,.50,.795],[1.34,1.28,.50,.820],[1.44,1.24,.56,.805]],...hide,{e:6,seg:16});form(0,[[1.40,.17,.50,.64],[2.34,.17,.50,.70]],...hide,{e:6,seg:10});face([.50,.84,1.10].map((y,i)=>range(4,u=>z([mix(-1,1,u)*[.80,.78,.50][i],y,2.49]))),...hide,[0,0,-1]);
 wheel([-.300,.845,1.54],.120,hide,{lean:.95,tube:.012});if(close)rod([[-.30,.74,1.40],[-.30,.845,1.54]],.013,...hide,7);
};
export const pack=cars({'vintage-6420-us-lightgreen':{B,draw,wheel:{},shape:{front:F,length:L,sill:.62,seat:2.1,trimming:['#1d1f1f','#1a1c1c',true],eye:.22,
 body:[[0,.655,.646,.80],[.5,.772,.762,.86],[F,.89,.868,.89],[1.5,1.03,.90,.89],[3.2,1.05,.97,.90],[L,.960,.945,.89]],
 cabin:{a:1.045,b:1.93,c:2.50,d:2.60,base:.60,roof:.47,door:2.45,quarter:2.6,solo:true,open:{opaqueCowl:true,bare:true},low:.10}}}});
