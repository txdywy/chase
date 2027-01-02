// The Classic '57 T-Bird of 1969 (US, purple, 6252) on a skin of its own, drawn after photographs of the original whose cameras were fitted to
// one another (roadvintage-skin.js says how): a short open two-seater on tall wheels, lamps in the ends of the front wings, a fin along
// each rear wing over a round red lamp, the long fairing behind the driver's headrest, one cream moulding inside, and bumpers, grille and fog
// lamps in the bare metal of the base. The bonnet turns forward about the nose, over a cast V8. What no photograph shows is an estimate.
import {lin} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {body,curve,mix,pack as cars,poly,range,shape,smooth,unit} from './roadvintage-skin.js?v=2';
const L=4.60,F=.717,WB=2.663,R=F+WB,D0=.131,LB=4.335,PIN=[7,0,.735,.335];
// Sections of the body: [distance from the nose, then six points from the middle of the top to the crest of the wing].
const ROWS=[[0.131,[0.000,0.599],[0.294,0.587],[0.509,0.587],[0.646,0.729],[0.720,0.866],[0.795,0.884]],
 [0.216,[0.000,0.685],[0.294,0.680],[0.519,0.685],[0.646,0.773],[0.724,0.871],[0.798,0.886]],
 [0.353,[0.000,0.827],[0.294,0.820],[0.536,0.798],[0.646,0.808],[0.724,0.869],[0.799,0.889]],
 [0.646,[0.000,0.896],[0.294,0.886],[0.563,0.852],[0.666,0.844],[0.734,0.873],[0.801,0.899]],
 [1.038,[0.000,0.952],[0.294,0.942],[0.592,0.901],[0.685,0.873],[0.744,0.883],[0.803,0.905]],
 [1.459,[0.000,0.993],[0.294,0.985],[0.629,0.948],[0.715,0.906],[0.764,0.898],[0.805,0.903]],
 [1.645,[0.000,1.018],[0.294,1.011],[0.627,0.977],[0.715,0.925],[0.764,0.903],[0.806,0.901]],
 [2.115,[0.000,1.028],[0.294,1.018],[0.627,0.979],[0.729,0.925],[0.769,0.903],[0.806,0.896]],
 [2.702,[0.000,1.038],[0.294,1.028],[0.627,0.979],[0.729,0.920],[0.769,0.896],[0.806,0.890]],
 [3.025,[0.000,1.049],[0.294,1.043],[0.587,0.994],[0.720,0.915],[0.773,0.893],[0.815,0.903]],
 [3.583,[0.000,1.055],[0.294,1.044],[0.587,0.981],[0.705,0.893],[0.783,0.903],[0.825,0.932]],
 [4.073,[0.000,1.028],[0.294,1.018],[0.587,0.963],[0.695,0.879],[0.783,0.914],[0.832,0.959]],
 [4.347,[0.000,0.987],[0.294,0.981],[0.587,0.948],[0.685,0.874],[0.783,0.922],[0.836,0.977]],
 [4.466,[0.000,0.930],[0.294,0.928],[0.587,0.915],[0.685,0.871],[0.783,0.926],[0.838,0.989]]];
const lines=range(5,i=>Math.round(i*5)).map(i=>[0,1].map(k=>curve(ROWS.map(r=>[r[0],r[i+1][k]]),.05)));
let last=NaN,cut=null;
const section=D=>{if(D!==last){last=D;cut=curve(lines.map(([x,y])=>[x(D),y(D)]),0);}return cut;};
const at=f=>d=>f(D0+d),SH=[0,.24,.50,.68,.84,1];
const wide=curve([[D0,.888],[.35,.892],[.72,.897],[2.0,.890],[3.0,.868],[3.9,.858],[L,.858]]),hemline=curve([[D0,.530],[.34,.480],[.60,.40],[1.16,.318],[2.98,.285],[3.3,.34],[3.80,.400],[4.34,.440],[4.466,.480]],.04);
const B=body({length:LB,crest:at(lines[5][0]),cols:SH.map((s,i)=>[s,at(lines[i][0])]),creases:{top:[1]},
 top:(d,x)=>section(D0+d)(x),belt:()=>.600,hem:at(hemline),
 flank:(d,y)=>{const D=D0+d;return wide(D)-.055*unit((.60-y)/.30)**1.6-.030*unit((y-.60)/.25)**2*unit((D-3.2)/.8)-.03*unit((.56-y)/.10)*unit((.36-D)/.2);},
 warp:(d,x,y)=>D0+.030*(x/.80)**2*unit(1-d/.4)+(.098*smooth((x-.690)/.05)*smooth((y-.70)/.05)-.018*unit((.93-y)/.35)*unit(1-unit((x-.66)/.05)))*unit(1-(LB-d)/.22)**1.2,
 foot:k=>k?x=>mix(.505,.47,unit((x-.6)/.1)):x=>x<.50?mix(.585,.572,x/.50):mix(.572,.530,unit((x-.50)/.12)),full:[.50,.62],rows:pick=>pick(104,50,24,12,7),capRows:{1:[.5]}});
const over=(D,x,l=0)=>B.over(D,x,l),beside=(D,y,l=0,s=1)=>B.beside(D,y,l,s);
const LID=[[1.452,-.2],[1.452,.628,.045],[.352,.536,.070],[.312,.27,.10],[.300,-.2]],lid=shape(LID);
const TUB=[[1.625,-.2],[1.632,.18,.1],[1.668,.430,.12],[1.745,.610,.10],[1.900,.712,.08],[2.10,.742,.10],[2.66,.742,.12],[2.84,.700,.09],[2.965,.590,.10],[3.015,.400,.12],[3.022,-.2]],tub=shape(TUB);
const well=(c,e,r,q)=>p=>(((Math.abs(p[2]-c)/r)**q+(Math.abs(p[1]-e)/r)**q)**(1/q)-1)*r,void0=[[.006,.007,.008],[K.COLOR,.85,.02,.02]];
const opening=(tag,c,e,r,q,f)=>({tag,open:true,f:f||well(c,e,r,q),where:(p,q)=>q.v>=1,to:p=>[.60,p[1],p[2]],hub:[.60,e-.1,c],wall:void0});
const draw=t=>{
 const {skin,ridge,pick,twin,z,g,face,rod,drum,box,form,hi,close,far,hero,cast,dull,ink,glass,axle,wheel,moving,G,PAINT,paint,C}=t,P=[paint,PAINT],top=f=>p=>f(p[2],p[0]),above=(p,q)=>q.v<1;
 const cream=[lin('#e4d6b9'),[K.COLOR,.50,.04,.18]],shade=[lin('#cdbd9c'),[K.COLOR,.58,.03,.10]],red=[lin('#dc5630'),t.kit.LIGHT];
 const lampF=p=>Math.hypot(p[0]-.784,p[1]-.756)-.098,lensF=p=>Math.hypot(p[0]-.784,p[1]-.756)-.074;
 skin([
  opening('archF',.755,.300,.420,2.5),opening('archR',3.378,.300,.432,2.5),
  {tag:'tub',f:top(tub),open:true,depth:.045,wall:P,where:above},
  {tag:'lamp',patch:1,f:lampF,c:P,depth:.012,wall:P,least:0},{tag:'lens',from:'lamp',patch:1,f:lensF,c:P,depth:.022,wall:P,least:1},
 ],{part:(p,q)=>q.v<1?lid(p[2],p[0]):1,hinge:PIN});
 // ---- the bonnet: its shut line, the flat scoop with its mouth ahead, the bare metal under it ----
 if(hi)twin(()=>ridge((d,x,l)=>over(d,x,l),[[1.460,0],[1.460,.600],[1.440,.632],[1.38,.630],[.45,.552],[.375,.535],[.338,.490],[.318,.40],[.300,.20],[.297,0]],.008,-1,ink));
 moving(PIN,()=>{
  if(hi){const w=poly([[.895,.292],[1.115,.285],[1.305,.110],[1.330,.100]]),h=poly([[.895,.004],[.935,.070],[1.10,.066],[1.29,.044],[1.335,.000]]),ds=[.895,.915,.935,1.02,1.10,1.20,1.29,1.335];
   face(ds.map(d=>{const W=w(d),H=h(d),s=.030;return [[-1,0],[-1,1],[-.5,1],[0,1],[.5,1],[1,1],[1,0]].map(([u,v])=>{const x=u*(v?W-s:W),p=over(d,x,0);return z([x,p[1]+(v?H:-.003),d]);});}),...P,[0,1,0]);}
  if(hi){const half=poly([[.315,.33],[.36,.515],[1.44,.610]]);face(range(pick(12,8,4),u=>{const d=mix(.322,1.442,u);return range(pick(10,6,4),v=>{const x=mix(-1,1,v)*half(d);return z([x,over(d,x,0)[1]-.028,d]);});}),...cast,[0,-1,0]);
   if(close){const u=(d,x)=>[x,over(d,x,0)[1]-.036,d];rod(range(28,q=>u(1.105+.205*Math.sin(q*6.2832),.205*Math.cos(q*6.2832))),.014,...cast,6);twin(()=>{rod([u(.50,.44),u(1.38,.53)],.018,...cast,6);});for(const d of [.50,1.38])rod([u(d,-.46),u(d,0),u(d,.46)],.018,...cast,6);}
   // (two arms that run down to the hinge)
   twin(()=>form(.275,[[.335,.065,.66,.80],[.52,.065,.72,.825]],...cast,{e:8,seg:8}));}
 });
 // ---- under it: the tray of the base and the engine, all one casting ----
 {const y0=.640,half=poly([[.30,.33],[.352,.530],[1.452,.622]]),ds=[.305,.36,.50,.80,1.15,1.450];twin(()=>{face(ds.map(d=>[0,.5,1].map(u=>z([u*half(d),y0,d]))),...cast,[0,1,0]);face(ds.map(d=>[z([half(d),y0,d]),z([half(d)+.003,over(d,half(d))[1]-.012,d])]),...cast,[-1,0,0]);face([[z([0,y0,1.450]),z([half(1.45),y0,1.450])],[z([0,over(1.45,0)[1]-.012,1.450]),z([half(1.45),over(1.45,.6)[1]-.012,1.450])]],...cast,[0,0,-1]);face([[z([0,y0,.318]),z([.40,y0,.335])],[z([0,.755,.300]),z([.40,.755,.318])]],...cast,[0,0,1]);});
  if(hi){const m=cast;form(0,[[.86,.40,y0-.02,.760],[1.43,.40,y0-.02,.760]],...m,{e:6,seg:12});form(0,[[.72,.30,y0-.02,.715],[.90,.34,y0-.02,.735]],...m,{e:5,seg:12});
   twin(()=>{form(.290,[[.930,.175,y0-.02,.790],[1.440,.175,y0-.02,.790]],...m,{e:5,seg:12});if(close){for(let j=0;j<4;j++)for(const s of [-1,1])drum([.290+s*.040,.786,1.00+j*.115],'y',[[.017,0],[.015,.016],[.0005,.018]],...m,8);rod([[.185,.775,.93],[.185,.775,1.43]],.011,...m,5);}
    form(.300,[[.56,.150,y0-.02,.690],[.700,.150,y0-.02,.690]],...m,{e:8,seg:8});drum([.285,.690,.630],'y',[[.050,0],[.048,.030],[.036,.034],[.034,.012],[.0005,.012]],...m,pick(16,12,8));form(.515,[[.55,.10,y0-.02,.715],[1.36,.10,y0-.02,.720]],...m,{e:7,seg:8});});
   drum([0,.760,1.105],'y',[[.180,0],[.184,.020],[.184,.070],[.170,.084],[.130,.084],[.124,.074],[.110,.074],[.030,.084],[.0005,.086]],...m,pick(32,20,10));
   form(0,[[.56,.40,y0-.02,.700],[.600,.40,y0-.02,.700]],...m,{e:9,seg:10});if(close){for(const x of [-.06,.06])rod([[x,.735,.60],[x,.735,.92]],.016,...m,6);drum([0,.725,.770],'z',[[.060,-.02],[.060,.02],[.0005,.022]],...m,14);}
   // (the battery, with its six caps)
   form(-.545,[[1.085,.105,y0-.02,.755],[1.250,.105,y0-.02,.755]],...m,{e:10,seg:8});if(close)for(let j=0;j<6;j++)drum([-.545,.754,1.105+j*.025],'y',[[.008,0],[.007,.008],[.0005,.008]],...m,6);}}
 // ---- the nose: a grille plate with a mesh and two fog lamps, the bumper that rises round its ends, all of the base ----
 const bowed=x=>.030+.085*(x/.60)**2,GR=[[0,.600],[.18,.598],[.33,.588],[.44,.570],[.535,.535],[.568,.500],[.572,.440],[.560,.385],[.505,.340],[.40,.312],[.22,.300],[0,.298]];
 twin(()=>{face([GR.map(([x,y])=>z([x,y,bowed(x)+.030])),GR.map(([x])=>z([x*.5,.45,bowed(x*.5)+.030]))],...dull,[0,0,-1]);
  if(hi)for(const s of [1.0,.985])rod(GR.slice(0,6).map(([x,y])=>[x*s,y-.002+(1-s)*-.4,bowed(x)+(s<1?.022:.006)]),s<1?.010:.019,...cast,pick(8,6,5));
  face(GR.slice(0,8).map(([x,y])=>[z([x,y+.012,bowed(x)+.004]),z([x*1.02,y+.014,.235])]),...cast,[0,1,0]);
  // (the mesh: fine upright and level bars)
  if(close){const lo=x=>{const q=GR.slice(6).reverse();return poly(q.map(p=>[p[0]+1e-6*p[1],p[1]]))(x);},hiY=poly(GR.slice(0,6)),N=hero?15:9;for(let j=0;j<N;j++){const x=.018+j*(.53/N);rod([[x,lo(x)+.012,bowed(x)+.026],[x,hiY(x)-.018,bowed(x)+.026]],.0055,...cast,4);}for(let j=0;j<6;j++){const y=.345+j*.040;const w=y<.37?.48:y>.53?.48:.55;rod(range(5,u=>[w*u,y,bowed(w*u)+.026]),.0055,...cast,4);}}
  drum([.126,.478,.036],'z',[[.100,.010],[.100,-.008],[.092,-.022],[.070,-.040],[.035,-.050],[.0005,-.053]],...cast,pick(24,16,10,6,4));if(close)rod(range(24,u=>[.126+.088*Math.cos(u*6.2832),.478+.088*Math.sin(u*6.2832),.010]),.006,...cast,5);
  // the bumper
  const P0=[[0,.012,.286,.344],[.30,.030,.286,.344],[.46,.056,.290,.350],[.535,.076,.300,.385],[.575,.084,.312,.475],[.600,.082,.325,.518],[.632,.092,.340,.508],[.665,.110,.346,.492],[.74,.136,.348,.492],[.82,.176,.350,.492],[.868,.228,.354,.490],[.893,.310,.362,.486],[.898,.420,.372,.478]],q=P0.map(([x,d,a,b],i)=>{const [A,Z]=[P0[Math.max(0,i-1)],P0[Math.min(P0.length-1,i+1)]],l=Math.hypot(Z[0]-A[0],Z[1]-A[1]),n=[(Z[1]-A[1])/l,-(Z[0]-A[0])/l],t=.060;return [[-t,b-.006],[-.016,b],[0,b-.016],[.010,mix(a,b,.55)],[0,a+.014],[-.016,a],[-t,a+.006]].map(([o,y])=>z([Math.max(0,x+n[0]*o),y,d+n[1]*o]));});
  face(q,...cast,[.2,.1,-1]);face(q.map(r=>[r[6],r[0]]),...cast,[0,0,1]);face([q.at(-1).slice(0,4),[q.at(-1)[6],q.at(-1)[5],q.at(-1)[4],q.at(-1)[3]]],...cast,[0,0,1]);});
 // ---- the tail: round red lamps in the ends of the wings, the panel, the bumper ----
 twin(()=>{drum([.776,.760,.150],'z',[[.050,.30],[.082,.14],[.104,.04],[.108,.004],[.102,-.008],[.091,-.010],[.083,.002],[.079,.016],[.045,.006],[.0005,.002]],...P,pick(28,18,12,7,5));const o=[.737,.785];drum([...o,4.566],'z',[[.085,-.42],[.103,-.20],[.112,-.08],[.113,-.012],[.110,-.002],[.101,0]],...P,pick(28,18,12,7,5));drum([...o,4.566],'z',[[.102,-.002],[.101,.004],[.090,.008],[.0005,.010]],...red,pick(28,18,12,7,5));
  const P0=[[0,4.462,.470,.556],[.24,4.462,.470,.556],[.46,4.470,.468,.566],[.56,4.486,.462,.582],[.615,4.520,.446,.588],[.66,4.566,.432,.580],[.72,4.594,.428,.572],[.80,4.596,.428,.570],[.860,4.574,.430,.566],[.890,4.520,.434,.560],[.896,4.420,.440,.552]],q=P0.map(([x,d,a,b],i)=>{const [A,Z]=[P0[Math.max(0,i-1)],P0[Math.min(P0.length-1,i+1)]],l=Math.hypot(Z[0]-A[0],Z[1]-A[1]),n=[-(Z[1]-A[1])/l,(Z[0]-A[0])/l],t=.055;return [[-t,b-.006],[-.016,b],[0,b-.016],[.008,mix(a,b,.5)],[0,a+.014],[-.016,a],[-t,a+.006]].map(([o,y])=>z([Math.max(0,x+n[0]*o),y,d+n[1]*o]));});
  face(q,...cast,[.2,.1,1]);face(q.map(r=>[r[6],r[0]]),...cast,[0,0,-1]);face([q.at(-1).slice(0,4),[q.at(-1)[6],q.at(-1)[5],q.at(-1)[4],q.at(-1)[3]]],...cast,[0,0,-1]);
  if(hi){rod([[0,.562,4.452],[.60,.580,4.478]],.014,...cast,6);}});
 if(hi)form(0,[[4.440,.58,.462,.598],[4.480,.57,.468,.592]],...cast,{e:9,seg:12});
 // ---- the fairing behind the driver: a flat back that falls to the tail, steep on its inner side ----
 {const a=3.020,b=4.195,n=pick(22,14,8,4,2),xi=u=>-mix(.128,.055,u),xo=u=>-mix(.470,.560,u),top2=u=>mix(1.236,over(b,-.35)[1]+.002,u**1.08),base=(d,x)=>over(Math.min(d,4.25),x,0)[1];
  face(range(n,u=>{const d=mix(a,b,u),i=xi(u),o=xo(u),k=Math.max(0,1-u),T=top2(u),s=.042*k**.5,y0=base(d,i),Y=(x,y)=>Math.max(y,base(d,x)-.002+.002*k);return [[i,y0-.004],[i-s*.55,mix(y0,T,.62)],[i-s,Y(i-s,T-.012*k)],[i-s-.04,Y(i-s-.04,T)],[mix(i,o,.55),Y(mix(i,o,.55),T)],[o,Y(o,T-.004)],[o-.040,Y(o-.04,mix(T,base(d,o-.04),.22))],[o-.085*k-.045,mix(base(d,-.62),T,.35*k)],[-.680,base(d,-.680)-.004]].map(([x,y])=>z([x,y,d]));}),...P,[0,1,0]);
  const d=a,o=-.470;face([[[-.680,base(d,-.68)-.02],[-.600,.5*(T0()+base(d,-.6))],[o-.040,mix(1.236,base(d,o),.22)],[o,1.232],[-.30,1.236],[-.212,1.236],[-.170,1.224],[-.151,1.16],[-.128,base(d,-.128)-.02]].map(([x,y])=>z([x,y,d])),range(8,u=>z([mix(-.66,-.13,u),base(d,-.3)-.04,d]))],...P,[0,0,-1]);function T0(){return 1.236;}}
 // ---- inside: one cream moulding ----
 const Nr=pick(44,26,14,8,6),half=[];
 {const path=tub.path.map(p=>[p[0],Math.max(0,p[1])]).filter((p,i,a)=>!i||p[0]!==a[i-1][0]||p[1]!==a[i-1][1]),len=[0];for(let i=1;i<path.length;i++)len.push(len[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));let j=1;for(let i=0;i<=Nr;i++){const s=len.at(-1)*i/Nr;while(j<path.length-1&&s>len[j])j++;const u=(s-len[j-1])/(len[j]-len[j-1]||1);half.push([0,1].map(k=>mix(path[j-1][k],path[j][k],u)));}}
 const inner=(p,w)=>{const c=[2.32,0],e=[(p[0]-c[0])/.70,p[1]/.74],l=Math.hypot(...e)||1;return [p[0]-w*e[0]/l,Math.max(0,p[1]-w*e[1]/l)];};
 twin(()=>{const ring=half.map(p=>{const y=over(p[0],p[1])[1],q=w=>inner(p,w);const [a,b,c,e]=[q(.004),q(.016),q(.066),q(.090)];return [[a,y-.030],[a,y+.004],[b,y+.014],[c,y+.008],[e,y-.05],[e,.50]].map(([m,h])=>z([m[1],h,m[0]]));});face(ring,...cream,[0,1,0]);});
 box(0,.495,2.34,1.36,.03,1.24,...shade);
 // (the dashboard with its hood for the driver, the shelf, the block in the middle)
 {const X=pick(18,12,6,3,2),front=poly(TUB.slice(0,6).map(p=>[Math.max(0,p[1]),p[0]])),D=x=>front(Math.min(.70,Math.abs(x)))+.095,hump=x=>.045*smooth(1-Math.abs(x+.335)/.24),m=cream[1];
  face([[0,.90,0],[.020,1.000,.6],[.060,1.030,1],[.16,1.034,1],[.20,1.018,.9],[.215,.975,.5],[.205,.86,0],[.150,.80,0]].map(([o,y,h])=>range(X,u=>{const x=mix(-.690,.690,u),d0=D(x),q=Math.max(d0+o*(h?1:1),o>.15?1.995+(o-.20):0);return z([x,y+hump(x)*h,o>.15?q:Math.min(d0+o,1.97)]);})),cream[0],m,[0,1,.5]);
  face([.50,.70,.88].map(y=>range(4,u=>z([mix(-.70,.70,u),y,1.985]))),...shade,[0,0,1]);
  form(.015,[[1.96,.20,.50,.90],[2.06,.20,.50,.90],[2.10,.17,.50,.86]],...shade,{e:7,seg:12});if(close){box(.38,.885,2.022,.40,.055,.012,...shade);box(.38,.885,2.030,.34,.012,.008,...cream);}}
 // (the bench: pleats on cushion and back)
 const seat=(x0,x1)=>{const x=(x0+x1)/2,w=x1-x0;form(x,[[2.205,w*.97,.50,.700],[2.245,w,.50,.730],[2.50,w,.50,.725],[2.70,w,.50,.705]],...cream,{e:7,seg:16});
  face([[2.600,.690],[2.625,.80],[2.690,.97],[2.735,1.030],[2.800,1.040],[2.95,1.030]].map(([d,y])=>range(2,u=>z([mix(x0,x1,u),y,d]))),...cream,[0,.4,-1]);};
 seat(-.640,-.035);seat(-.035,.640);
 if(hi)for(const s of [-1,1])for(let j=0;j<(close?8:4);j++){const x=s*.335+mix(-.245,.245,j/(close?7:3));rod([[x,.722,2.225],[x,.726,2.48],[x,.706,2.615],[x,.80,2.624],[x,.965,2.686]],close?.0105:.016,...cream,close?6:4);}
 form(-.318,[[2.700,.30,.95,1.16],[2.740,.36,.95,1.215],[2.850,.375,.95,1.240],[3.018,.380,.95,1.236]],...cream,{e:7,seg:18});
 wheel([-.335,1.005,2.205],.135,cream,{lean:.95,tube:.020});if(close){rod([[-.335,.93,2.03],[-.335,1.005,2.205]],.022,...cream,8);rod([[-.335-.07,1.005,2.207],[-.335+.07,1.005,2.207]],.026,...cream,6);}
 // ---- the low clear screen that wraps round the dashboard: tall before the driver, cut down for the passenger ----
 {const [c,m]=glass('#c9c9c0',.95),n=pick(44,26,14,10,9),arc=poly([[-.742,2.090],[-.712,1.915],[-.610,1.758],[-.430,1.680],[-.18,1.642],[0,1.634],[.18,1.642],[.430,1.680],[.610,1.758],[.712,1.915],[.742,2.090]]),xs=[...range(n,u=>mix(-.738,.738,.5-.5*Math.cos(Math.PI*u))),-.040,-.012].sort((a,b)=>a-b),
   high=poly([[-.738,.955],[-.715,1.010],[-.66,1.070],[-.57,1.140],[-.46,1.185],[-.30,1.200],[-.040,1.192],[-.012,1.150],[.20,1.120],[.45,1.075],[.58,1.060],[.66,1.085],[.705,1.060],[.738,.955]]),
   pt=(x,v)=>{const d=arc(x)+.010,y0=over(d,x*.995)[1]-.012,h=Math.max(0,high(x)-y0),y=y0+h*v;return z([x*(1-.10*v*h),y,d+h*(.95*v-.25*v*v)]);};
  face(range(pick(6,4,2,1,1),v=>xs.map(x=>pt(x,v))),c,m,[0,.5,-1]);if(hi)g.tube(xs.map(x=>pt(x,1)),.006,.006,{sides:4,c:lin('#b9bab0'),m:[K.COLOR,.20,.05,.7]});}
 // ---- the base: one flat casting with its exhausts, tank and spare, axles, and the inner walls of the wheel openings ----
 const low=(pts,h)=>twin(()=>{const q=pts.map(([d,w,y])=>[[0,y],[w,y],[w,y+h],[0,y+h]].map(([x,v])=>z([x,v,d])));for(const [i,j,v] of [[0,1,[0,-1,0]],[1,2,[1,0,0]],[2,3,[0,1,0]]])face(q.map(r=>[r[i],r[j]]),...cast,v);face([[q[0][0],q[0][1]],[q[0][3],q[0][2]]],...cast,[0,0,-1]);face([[q.at(-1)[0],q.at(-1)[1]],[q.at(-1)[3],q.at(-1)[2]]],...cast,[0,0,1]);});
 low([[.10,.50,.300],[.34,.56,.285],[1.17,.56,.270],[1.18,.80,.270],[2.96,.80,.262],[2.97,.56,.262],[3.80,.56,.345],[3.81,.78,.370],[4.43,.78,.440]],.035);
 if(hi){rod([[0,.268,1.2],[0,.262,1.9],[0,.262,3.05]],.030,...cast,8);form(0,[[.95,.20,.225,.30],[1.25,.24,.215,.30],[1.45,.14,.225,.30]],...cast,{e:3,seg:12});drum([0,.300,3.38],'z',[[.0005,-.16],[.06,-.14],[.10,-.04],[.10,.04],[.06,.14],[.0005,.16]],...cast,pick(16,12,8));form(-.12,[[3.86,.60,.29,.38],[4.25,.60,.35,.42]],...cast,{e:6,seg:12});}
 axle(G.rF,F,.78);axle(G.rR,R,.78);
 if(hi)twin(()=>face([.40,1.19].map(d=>[z([.602,.29,d]),z([.602,.74,d])]),...ink,[1,0,0]));
};
export const pack=cars({'vintage-6252-us-purple':{B,draw,wheel:{},shape:{front:F,length:L,sill:.30,seat:2.50,trimming:['#e4d6b9','#cdbd9c',true],eye:.22,low:.2,
 body:[[0,.60,.60,.80],[.35,.83,.82,.87],[F,.90,.88,.89],[2,1.03,.95,.89],[3.4,1.05,.95,.86],[L,.93,.95,.86]],
 cabin:{a:1.63,b:1.90,c:2.9,d:3.02,base:.70,roof:.66,door:2.7,quarter:2.8,solo:true,open:{opaqueCowl:true,bare:true},low:.10,periodSeat:true}}}});
