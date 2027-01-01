// The Lola GT70 of 1969 (Hong Kong, British racing green enamel, 6254) on skins of its own, drawn after photographs of the original whose
// cameras were fitted to one another (roadvintage-skin.js says how): round front wings with cast lamp rings over a flat bonnet with a sunk
// outlet behind a lip, a small cabin under blue glass, and behind a gap the tail: two flat decks with sharp folds either side of a trough with
// ribs, air intakes ahead of the rear wheels and an upturned lip. The tail turns about a pin at its foot, over a cast V8 between the cast wheel
// houses. Nothing on it is painted but the body. What no photograph shows is an estimate.
import {lin} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {arch,body,bump,curve,mix,oval,pack as cars,poly,range,shape,smooth,unit,works} from './roadvintage-skin.js?v=2';
const L=4.20,F=.905,WB=2.466,R=F+WB,GAP=2.585,T0=2.594,PIN=[7,0,.400,4.005];
// ---- nose to the gap ----
const mid=curve([[0,.402],[.25,.490],[.50,.578],[.70,.646],[1.0,.735],[1.26,.795],[1.5,.795],[2.0,.790],[GAP,.785]]);
const wing=curve([[0,.402],[.12,.438],[.20,.495],[.30,.598],[.42,.700],[.64,.826],[.86,.886],[1.02,.896],[1.18,.890],[1.45,.862],[1.75,.826],[2.0,.803],[2.3,.790],[GAP,.782]],.10);
const valley=curve([[0,.50],[.3,.48],[.7,.42],[1.0,.40],[1.3,.45],[1.6,.55],[1.9,.60],[GAP,.60]]);
const A=1.935,IN=.312,OUT=.634;
// (how far down the glass a point lies: 0 at the edge of the roof, 1 at the foot of the windows)
const level=(d,x)=>{x=Math.abs(x);const side=(x-IN)/(OUT-IN);if(d>=A)return side;const e=A-d;let p=-.24,q=2.4;for(let j=0;j<18;j++){const s=(p+q)/2,n=mix(1.6,2,unit(s));(e/mix(.145,.672,s))**n+(x/mix(IN,OUT,s))**n>1?p=s:q=s;}return (p+q)/2;};
const crown=curve([[1.75,1.062],[1.85,1.078],[2.0,1.097],[2.25,1.112],[GAP,1.118]]),roofAt=(d,x)=>crown(d)-.050*(x/IN)**2.3;
const cabin=(d,x)=>{const s=level(d,x);if(s<=0)return roofAt(d,Math.abs(x));const y0=roofAt(Math.max(d,A-.145*Math.sqrt(1-unit(x/mix(IN,OUT,s))**2)),Math.abs(x)*IN/mix(IN,OUT,s)),k=smooth((A-d)/.35);return mix(y0,.792,s>1?1+(s-1)*1.15:mix(s,s**1.18,k));};
const ground=(d,x)=>{const m=mid(d),v=valley(d);return m+(wing(d)-m)*smooth((Math.abs(x)-v)/(.705-v))-.010*bump(Math.abs(x)-.30,.28)*smooth((d-.2)/.3)*smooth((1.2-d)/.3);};
const bow=x=>{x=Math.min(.95,Math.abs(x));return .35*x*x+5.3*Math.max(0,x-.58)**2.5;};
const fold1=curve([[0,.430],[.3,.415],[.6,.410],[1.0,.43],[1.4,.450],[GAP,.450]]);
const B=body({length:GAP,
 crest:curve([[0,.625],[.3,.680],[.6,.712],[1.0,.722],[1.6,.735],[2.1,.742],[GAP,.742]]),
 top(d,x){const D=d+bow(x)*unit(1-d/.95)**1.5,g=ground(D,x),c=D>1.2?cabin(D,x):0,h=.012,e=c-g;return e<=-h?g:e>=h?c:g+(e+h)**2/(4*h);},
 belt:d=>fold1(d),hem:curve([[0,.172],[.40,.190],[.58,.245],[1.0,.25],[1.38,.236],[GAP,.262]],.05),
 flank:(d,y)=>{const k=fold1(d),w=curve0(d);return y<k?w-(k-y)*.46:w+.016*bump(y-k-.17,.17);},
 warp:(d,x,y)=>(bow(x)+.78*Math.max(0,.392-y))*unit(1-d/.95)**1.5,
 foot:k=>k?.262:.172,full:[.62,.60],rows:pick=>pick(92,44,20,11,7),capRows:{}});
function curve0(d){return wide(d);}
const wide=curve([[0,.795],[.2,.850],[.45,.886],[.9,.899],[1.4,.892],[GAP,.896]]);
// ---- the tail: distances from the nose are T0 + d ----
const at=f=>d=>f(T0+d);
const crease=poly([[T0,.571],[4.0,.467],[4.125,.305],[L,.300]]),rim=curve([[T0,.805],[3.2,.812],[3.8,.795],[4.02,.775],[L,.722]]);
const floorY=curve([[T0,.893],[3.0,.902],[3.6,.935],[L,.978]]),ridgeY=curve([[T0,1.098],[3.0,1.074],[3.5,1.052],[3.9,1.040],[4.1,1.038],[L,1.045]]),foldY=poly([[T0,.884],[4.0,.984],[4.125,.992],[L,1.040]]),rimY=poly([[T0,.912],[2.72,.914],[3.2,.922],[3.8,.940],[4.0,.952],[L,1.030]]);
const wideR=curve([[T0,.896],[3.0,.902],[3.55,.904],[3.79,.888],[3.99,.872],[L,.848]]);
const mouth=(x,y)=>.122*unit((x-.571)/(.805-.571))*unit((y-.70)/.20);
const Q=body({length:L-T0,cols:[[0,()=>0],[.20,()=>.245],[.28,()=>.276],[.58,at(crease)],[1,at(rim)]],
 creases:{top:[.20,.28,.58,1],round:[],d:[1.398]},
 crest:at(rim),
 top(d,x,_,v){const D=T0+d+.122*unit((x-.571)/.234)*unit(1-d/.45),c=crease(D),r=rim(D);if(v===undefined?x<=.245:v<=.20)return floorY(D);if(x<.276)return mix(floorY(D),ridgeY(D),(x-.245)/.031);if(x<=c)return mix(ridgeY(D),foldY(D),(x-.276)/(c-.276));return mix(foldY(D),rimY(D),(x-c)/(r-c));},
 belt:d=>.640,hem:d=>curveHem(T0+d),
 flank:(d,y)=>{const D=T0+d;return wideR(D)-.014*unit((.64-y)/.2)**1.5-.075*smooth((.545-y)/.115)*smooth((D-3.80)/.30)+.004*bump(y-.68,.12);},
 warp:(d,x,y)=>T0+mouth(x,y)*unit(1-d/.45)+(-.34*Math.max(0,1.0-y)-.050*(x/.80)**3)*unit(1-(L-T0-d)/.50)**1.3,
 full:[.42,.52],foot:k=>k?.432:.60,rows:pick=>pick(60,30,15,8,5),capRows:{1:[.62]}});
function curveHem(D){return hemR(D);}
const hemR=curve([[T0,.452],[2.95,.452],[3.3,.44],[3.78,.420],[L,.436]],.05);
const LAMP=oval(.262,.658,.166,.130,{turn:.12});
const ring=(d,x,a,b,turn=0,n=26,wave=0)=>range(n,u=>{const t=u*2*Math.PI,k=1-wave*Math.sin(2*t)**2,p=a*Math.cos(t)*k,q=b*Math.sin(t)*k;return [d+p*Math.cos(turn)-q*Math.sin(turn),x+p*Math.sin(turn)+q*Math.cos(turn)];});
const draw=t=>{
 const {skin,ridge,pick,twin,z,g,face,rod,drum,box,form,hi,close,hero,cast,dull,ink,deep,glass,axle,wheel,moving,G,PAINT,paint,C}=t,tail=works(t.ctx,t.kit,Q),P=[paint,PAINT],hide=[lin('#191c1c'),[K.COLOR,.52,.04,.20]],BLUE=glass('#2b86c6',.90),O=(d,x,l)=>B.over(d,x,l),V=(d,y,l)=>B.beside(d,y,l),line=(f,p,w=.009,h=.0075,o)=>twin(()=>ridge(f,p,w,h,P,o));
 const cab=p=>level(p[2],p[0]),above=(p,q)=>q.v<=1;
 // ---- the front body ----
 skin([
  arch(.945,.332,.392,.60,{tag:'archF',roof:(d,x)=>B.top(d,x)-.03}),
  {tag:'foot',f:p=>Math.max(cab(p)-1,1.22-p[2]),where:above},
  {tag:'screen',from:'foot',f:p=>Math.max(cab(p)-.965,.035-cab(p),p[2]-(A-.012)),c:BLUE,depth:.007,wall:P},
  {tag:'pane',from:'foot',f:p=>Math.max(cab(p)-.975,.105-cab(p),2.018-p[2],p[2]-2.440),c:BLUE,depth:.014,wall:P},
  {tag:'sunk',f:p=>Math.max(Math.abs(p[0])-mix(.334,.318,unit((p[2]-.71)/.34)),.712-p[2],p[2]-1.06),where:above,c:[paint.map(v=>v*.80),PAINT],depth:p=>.004+.072*unit((1.055-p[2])/.335),wall:P,least:0},
  {tag:'lamp',f:p=>LAMP(p[2],p[0]),where:above,c:P,depth:.005,wall:P,least:1},
 ],{ends:[1,0]});
 {const e=[...range(pick(12,8,5,3),u=>u),...range(pick(7,5,3,1),u=>1+u).slice(1),2.5,3].map(v=>B.at(GAP,v)),o=[0,.60,GAP];twin(()=>face([e.map(z),e.map(()=>z(o))],...cast,[0,0,1]));twin(()=>face([[z(e.at(-1)),z([0,.262,GAP])],[z(o),z(o)]],...cast,[0,0,1]));}
 // cast lines: the lip ahead of the outlet, lamp rings, the outline on each wing, door lines, the two strips of the roof
 if(hi){
  ridge(O,[[.700,-.352],[.700,0],[.700,.352]],.014,.016,P);
  line(O,ring(.262,.658,.172,.136,.12,40),.009,.007);
  line(O,ring(1.557,.690,.155,.090,0,30,.34),.007,.008);
  line(O,[[1.945,.745],[1.945,.690],[1.948,.640]],.011,.010);line(V,[[1.945,.782],[1.945,.62],[1.945,.455]],.011,.010);
  line(O,[[1.972,.628],[1.972,.50],[1.970,.345]],.014,.012,{step:.02});
  line(O,[[2.452,.102],[2.10,.102],[1.965,.104],[1.925,.118],[1.900,.160]],.007,.007);
  line(O,[[GAP-.01,.268],[2.10,.268],[2.035,.285],[2.005,.325]],.007,.006);
  
  line(V,[[1.36,.452],[1.9,.452],[GAP,.452]],.006,.004);
  // (two clear pips low in the screen)
  twin(()=>{const n=pick(12,8,5,3),[c,m]=[lin('#3f9ad0'),[K.COLOR,.10,.10,.95]];face(range(3,q=>range(n*2,u=>{const a=u*2*Math.PI,r=[1,.86,.5,0][Math.round(q*3)],h=[-.004,.016,.024,.026][Math.round(q*3)];return z(B.over(1.372+.050*r*Math.cos(a),.178+.078*r*Math.sin(a),h));})),c,m,[0,1,-.5]);});
 }
 // the sill below the tail, which stays with the front body
 twin(()=>{const q=[GAP-.002,2.75,2.905].map((d,i)=>{const h=mix(.262,.290,i/2);return [[.60,.452],[.868,.452],[.887,.440],[.885,.425],[mix(.885,.800,1),h],[.60,h]].map(([x,y])=>z([x,y,d]));});face(q,...P,[1,0,0]);face([[q[2][0],q[2][1],q[2][2]],[q[2][5],q[2][4],q[2][3]]],...P,[0,0,1]);});
 // ---- the tail ----
 tail.skin([
  arch(3.375,.325,.425,.62,{tag:'archR',roof:(d,x)=>Q.top(Math.min(L-T0,Math.max(0,d-T0)),Math.min(x,.79))-.04}),
 ],{part:()=>-1,hinge:PIN,ends:[0,1]});
 moving(PIN,()=>{
  const up=(D,x,l)=>Q.over(D,x,l),s=(D,y,l)=>Q.beside(D,y,l);void s;
  twin(()=>{
   // the intake: a facet that faces forward between the cabin and the flank
   const n=pick(10,7,4,2),c=[...range(n,u=>Q.at(0,mix(.58,1,u))),...range(n,u=>Q.at(0,mix(1,1.72,u))).slice(1)],o=[.715,.775,T0-.002];face([c.map(z),c.map(()=>z(o))],...P,[.3,0,-1]);face([[z(c[0]),z([c[0][0],.66,T0-.002])],[z(o),z([c.at(-1)[0],c.at(-1)[1],T0-.002])]],...P,[0,0,-1]);
   if(hi){
    // (thickness of the front edge, as it shows when the tail is up)
    for(const vs of [[0,.10,.1999,.20,.28,.44,.58],[1.75,2,2.5,3]])face(vs.map(v=>{const p=Q.at(0,v),i=v<.2?[0,-.035]:v<.28?[.032,-.035]:v<.5?[.030,-.050]:v<=1?[-.005,-.035]:[-.040,-.004];return [z(p),z([Math.max(0,p[0]+i[0]),p[1]+i[1],p[2]+.006])];}),...(vs[0]?[paint.map(v=>v*.55),PAINT]:cast),[0,0,-1]);
    // the underside, in bare metal
    const top=D=>D>2.97&&D<3.78?.325+Math.sqrt(Math.max(0,.437**2-(D-3.375)**2)):0,N=pick(26,14,6);
    face(range(N,u=>{const d=mix(.008,1.52,u),D=T0+d;return [0,.10,.1999,.20,.28,.44,.58,.8,1,1.25,1.5,1.8,2.2,2.6,3].map(v=>{const p=Q.at(d,v),i=v<.2?[0,-.032]:v<.28?[.032,-.033]:v<.5?[.030,-.050]:v<=1?[-.005,-.034]:[-.032,-.008];return z([Math.max(0,p[0]+i[0]),Math.max(p[1]+i[1],Math.min(top(D),.80),hemR(D)),p[2]]);});}),...cast,[0,-1,0]);}
  });
  // ribs at the head of the trough, and the folds of the decks
  if(hi){const n=pick(16,16,8);for(let j=0;j<n;j++){const D=mix(T0+.014,3.065,j/(n-1)),w=.158;face([-.011,-.004,.004,.011].map((e,i)=>[-w,w].map(x=>z([x,floorY(D)+(i%3?.017:-.002),D+e*(16/n)]))),...P,[0,1,0]);if(close)for(const x of [-w,w])face([[z([x,floorY(D)-.002,D-.011]),z([x,floorY(D)-.002,D+.011])],[z([x,floorY(D)+.017,D-.004]),z([x,floorY(D)+.017,D+.004])]],...P,[Math.sign(x),0,0]);}
   const e=[[T0+.01,-.166],[3.085,-.166],[3.085,.166],[T0+.01,.166]];for(let i=0;i<3;i++)rod([e[i],e[i+1]].map(([d,x])=>[x,floorY(d)+.004,d]),.007,...P,5);
   twin(()=>{const r=(p,w=.006,h=.005)=>ridge(up,p,w,h,P);r([[T0+.02,.569],[3.4,.513],[3.99,.469],[4.118,.312]]);r([[2.735,.800],[3.3,.808],[3.9,.790]],.005,.003);});
   // the tail panel: a plate between two lamp outlines
   const back=(x,y,l=0)=>{const d=L-T0;return [x,y,d+Q.warp(d,Math.abs(x),y)+l];},tl=(p,w=.006,h=.006)=>{for(let i=1;i<p.length;i++)rod([p[i-1],p[i]].map(([x,y])=>back(x,y,.001)),h,...P,5);void w;};
   tl([[-.372,.690],[-.372,.872],[.372,.872],[.372,.690]]);
   for(const s of [-1,1]){tl([[s*.475,.690],[s*.475,.815],[s*.520,.832],[s*.555,.822],[s*.575,.845],[s*.595,.822],[s*.630,.832],[s*.700,.815],[s*.700,.735]],.005,.005);}
  }
 });
 // ---- what stays below: the zinc base with its four square holes, axles, wheel houses, the engine ----
 const low=(pts,h)=>twin(()=>{const q=pts.map(([d,w,y])=>[[0,y],[w,y],[w,y+h],[0,y+h]].map(([x,v])=>z([x,v,d])));face(q.map(r=>[r[0],r[1]]),...cast,[0,-1,0]);face(q.map(r=>[r[1],r[2]]),...cast,[1,0,0]);face(q.map(r=>[r[2],r[3]]),...cast,[0,1,0]);face([[q[0][0],q[0][1]],[q[0][3],q[0][2]]],...cast,[0,0,-1]);face([[q.at(-1)[0],q.at(-1)[1]],[q.at(-1)[3],q.at(-1)[2]]],...cast,[0,0,1]);});
 low([[.26,.40,.205],[.36,.52,.208],[.50,.590,.215],[1.335,.590,.235]],.03);low([[1.325,.785,.243],[2.90,.785,.268]],.03);low([[2.89,.590,.268],[3.45,.590,.300],[3.64,.590,.350]],.025);
 if(hi)twin(()=>{for(const d of [1.41,2.89])box(.172,d<2?.2435:.2675,d,.20,.006,.295,...deep);});
 if(hi)for(const [d,y] of [[.40,.208]])drum([0,y,d],'y',[[.105,0],[.105,-.010],[.085,-.014],[.0005,-.014]],...cast,pick(20,12,8));
 axle(G.rF,F,.80);axle(G.rR,R,.80);if(close){rod([[-.56,.412,3.975],[.56,.412,3.975]],.016,...cast,8);twin(()=>box(.50,.375,3.96,.045,.06,.04,...cast));}
 twin(()=>{
  // (the wheel houses: a cast arch over each tyre, open inwards to the bay)
  const n=pick(18,12,8,4),r=.352,q=range(n,u=>{const a=mix(-1.62,1.62,u);return [R+r*Math.sin(a),G.rR+r*Math.cos(a)];});
  face(q.map(([d,y])=>[.500,.80].map(x=>z([x,y,d]))),...cast,[0,1,0]);face(q.map(([d,y])=>[z([.500,y,d]),z([.500,.25,d])]),...cast,[-1,0,0]);face(q.map(([d,y])=>[z([.505,y-.012,d]),z([.80,y-.012,d])]),...ink,[0,-1,0]);face(q.map(([d,y])=>[z([.508,y,d]),z([.508,.25,d])]),...ink,[1,0,0]);
 });
 {const m=cast,d0=2.66;box(0,.310,3.12,1.0,.05,1.00,...m);
  twin(()=>form(.66,[[GAP,.30,.27,.452],[2.94,.30,.27,.452]],...m,{e:9,seg:10}));
  if(hi)twin(()=>{for(let j=0;j<5;j++)rod([[.58,.456,2.64+j*.045],[.74,.456,2.64+j*.045]],.010,...m,5);});
  form(0,[[d0-.02,.36,.30,.60],[3.24,.36,.30,.60],[3.34,.24,.32,.54]],...m,{e:5,seg:16});
  // (two banks with their covers, eight trumpets between them)
  twin(()=>{form(.200,[[d0,.155,.50,.690],[3.22,.155,.50,.690]],...m,{e:4,seg:12});if(hi)for(let j=0;j<4;j++){drum([.068,.655,d0+.07+j*.135],'y',[[.040,0],[.034,.06],[.034,.125],[.044,.150],[.030,.150],[.024,.110],[.0005,.105]],...m,pick(14,10,6));}
   // four pipes a side gather into one that runs over the axle to the rear
   if(hi)for(let j=0;j<4;j++){const d=d0+.08+j*.135;rod([[.265,.56,d],[.370,.545,d+.03],[.400,.50,d+.15]],.027,...m,pick(9,7,5));}
   if(hi)rod([[.395,.50,d0+.10],[.410,.50,3.15],[.385,.545,3.40],[.300,.560,3.62],[.285,.545,3.80]],.042,...m,pick(12,9,6));});
  form(0,[[3.30,.30,.30,.55],[3.52,.34,.30,.52],[3.72,.26,.31,.47],[3.80,.20,.32,.44]],...m,{e:3.4,seg:16});
  if(hi){drum([0,.43,3.80],'z',[[.088,-.02],[.088,.050],[.070,.060],[.0005,.060]],...m,pick(18,12,8));box(0,.585,d0+.02,.62,.07,.05,...m);}
 }
 // ---- the black cockpit ----
 box(0,.42,1.98,1.36,.03,1.10,...hide);face([.42,.62,.80,.92,1.03].map((y,i)=>range(6,u=>z([mix(-1,1,u)*[.78,.76,.60,.48,.30][i],y,GAP-.012]))),...hide,[0,0,-1]);
 twin(()=>{form(.800,[[1.30,.06,.42,.735],[1.9,.06,.42,.755],[2.56,.06,.42,.745]],...hide,{e:8,seg:8});
  form(.285,[[1.72,.34,.44,.54],[1.90,.40,.43,.56],[2.12,.42,.43,.62],[2.22,.40,.44,.80],[2.34,.36,.46,.97],[2.40,.28,.50,.985]],...hide,{e:5,seg:16});if(hi)for(const s of [-1,1])form(.285+s*.17,[[1.76,.07,.50,.585],[2.08,.07,.50,.63],[2.26,.06,.62,.83],[2.36,.05,.80,.93]],...hide,{e:4,seg:8});});
 form(0,[[1.30,.60,.42,.700],[1.46,1.16,.42,.740],[1.64,1.24,.42,.765],[1.74,1.16,.52,.745]],hide[0],[K.COLOR,.52,.04,1.02],{e:5,seg:18});form(0,[[1.62,.15,.42,.60],[2.50,.15,.42,.64]],hide[0],[K.COLOR,.52,.04,1.02],{e:6,seg:12});
 wheel([.285,.765,1.845],.118,hide,{lean:.85,tube:.012});if(close)rod([[.285,.66,1.66],[.285,.765,1.845]],.013,...hide,7);
};
export const pack=cars({'vintage-6254-hk-brg':{B,draw,wheel:{},shape:{front:F,length:L,rhd:true,sill:.245,seat:2.05,trimming:['#191c1c','#171a1a',true],eye:.24,low:.2,
 body:[[0,.393,.395,.79],[.5,.578,.76,.88],[F,.70,.89,.90],[2,.79,.80,.90],[3.3,.92,.93,.90],[L,1.0,1.03,.85]],
 cabin:{a:1.26,b:1.93,c:2.45,d:2.58,base:.63,roof:.33,door:2.45,quarter:2.5,closed:true,periodSeat:true,flat:true,low:.10,glassTint:'#3d86b4'}}}});
