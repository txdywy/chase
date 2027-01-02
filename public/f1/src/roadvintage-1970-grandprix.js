// The Porsche 917 (US, magenta, 6416) and the Ferrari 312P (Hong Kong, purple, 6417) of 1970, each on a skin of its own drawn after
// photographs of the originals (roadvintage-skin.js says how). Both open at the tail: everything behind the cockpit turns about a pin at
// its foot, over a cast engine. Paper numbers and the sill strip as on the originals; no badges. What no photograph shows is an estimate.
import {lin} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {arch,body,bump,curve,mix,oval,pack as cars,range,shape,smooth,unit} from './roadvintage-skin.js?v=2';
const paper=[lin('#ece8d7'),[K.COLOR,.52,.03,.22]],cream=[lin('#ece8d7'),[K.COLOR,.52,.04,.22]],RED=lin('#c8402c'),metal=lin('#c8c8c2');

// ==== Porsche 917 ====
const P=(()=>{
 const L=4.16,F=.97,R=3.39;
 const mid=curve([[0,.335],[.10,.378],[.30,.455],[.50,.522],[.70,.580],[.90,.618],[1.2,.655],[1.6,.700],[2.0,.725],[2.5,.765],[3.0,.805],[3.5,.828],[3.9,.816],[L,.784]]);
 const high=curve([[0,.337],[.06,.372],[.15,.446],[.295,.550],[.46,.690],[.62,.800],[.79,.872],[.95,.897],[1.11,.886],[1.44,.822],[1.65,.795],[1.93,.785],[2.13,.795],[2.30,.818],[2.56,.862],[2.82,.910],[3.08,.938],[3.31,.945],[3.57,.924],[3.80,.876],[3.97,.840],[L,.796]],.10);
 const crest=curve([[0,.72],[.2,.70],[.5,.69],[.9,.70],[1.4,.77],[2,.81],[2.6,.79],[3.3,.73],[3.9,.71],[L,.73]]);
 const flat=curve([[0,.50],[.5,.54],[1.0,.44],[1.5,.36],[2.5,.35],[3.3,.30],[L,.30]]);
 const roof=curve([[0,.34],[.5,.48],[.74,.592],[.90,.700],[1.10,.868],[1.28,.980],[1.45,1.045],[1.60,1.078],[1.80,1.098],[2.10,1.106],[2.46,1.100],[2.62,1.068],[3.0,.985],[3.41,.898],[3.72,.832],[L,.80]],.08);
 const dome=curve([[0,.03],[.74,.03],[.80,.17],[.90,.285],[1.05,.395],[1.25,.485],[1.45,.550],[1.65,.605],[1.9,.645],[2.3,.650],[2.5,.625],[2.98,.535],[3.33,.395],[3.55,.235],[3.72,.03],[L,.03]],.05);
 const wide=curve([[0,.790],[.15,.825],[.40,.885],[.97,.975],[1.5,.958],[2.0,.952],[2.6,.958],[R,.985],[3.9,.962],[L,.925]]);
 const hem=curve([[0,.262],[.5,.245],[.9,.30],[1.45,.345],[2.4,.345],[2.93,.360],[3.9,.330],[L,.392]],.06);
 const B=body({length:L,crest,hem,fold:dome,share:.55,creases:{top:[.55]},
  top(d,x){const t=x/crest(d),b=flat(d),h=mix(mid(d),high(d),smooth((t-b)/(1-b))),w=dome(d),y=x<w?h+Math.max(0,roof(d)-mid(d))*(1-(x/w)**3.6)**.92:h;return y;},
  belt:d=>mix(.300,high(d)-.235,smooth(d/.5))-.05*smooth((d-3.7)/.4),
  flank:(d,y)=>wide(d)-.016*bump(d-2.0,.8)*bump(y-.52,.16)-.030*smooth((.45-y)/.16)*smooth((d-.6)/.3),
  warp:(d,x,y)=>(.012+.060*(x/.80)**4)*unit(1-d/.55)**1.5+(-.26*(.796-y)-.055*(x/.93)**6)*unit(1-(L-d)/.50)**1.4,
  foot:k=>k?.392:.262,bulge:(k,x,y,s)=>k?0:.016*Math.sin(Math.PI*s)});
 const screen=shape([[.76,-.14],[.76,.10],[.84,.215],[.96,.315],[1.12,.395],[1.34,.460],[1.53,.490,.03],[1.555,.455,.02],[1.45,.345],[1.365,.215],[1.325,.09],[1.325,-.14]].map(([d,x,r])=>[d,x,r??.06]));
 const pane=shape([[1.738,.415],[2.115,.405],[2.125,.603],[1.715,.592]],.03);
 const back=shape([[2.505,-.14],[2.505,.520],[2.60,.525],[2.98,.455],[3.33,.318],[3.54,.165],[3.635,.05],[3.645,-.14]].map(([d,x])=>[d,x,.05]));
 const lamp=oval(.365,.660,.225,.098,{e:2.3,turn:.44}),vent=shape([[2.80,.690],[3.02,.605],[3.02,.775]],.02);
 const tail=shape([[-.3,.735],[.84,.725],[.872,.60],[.80,.452],[.345,.438],[.335,.535],[-.3,.535]].map(([x,y],i)=>[x,y,i===1||i===3?.07:i===2?.05:.02]));
 const strip=shape([[1.47,.348],[2.60,.348],[2.50,.236],[1.47,.236]]);
 const draw=t=>{
  const {skin,ridge,text,pick,twin,z,g,face,rod,drum,box,form,hi,close,hero,cast,dull,ink,deep,glass,pan,axle,wheel,moving,G,PAINT}=t,{over,beside}=B,top=f=>p=>f(p[2],p[0]),pin=[7,0,.34,4.16];
  const win=glass('#c1c6bd'),grey=[metal,t.C(.38,.70,.26)],black=[lin('#131415'),t.C(.60,.02,.12)];
  const saw=p=>{const u=(p[2]-2.53)/.190;return u>0&&u<4.6?.034*(u-Math.floor(u))*smooth((.50-p[0]*1)/.10):0;};
  skin([
   arch(F,.345,.455,.655,{tag:'archF',roof:(d,x)=>B.top(d,x)-.03}),arch(3.425,.345,.462,.67,{tag:'archR',roof:(d,x)=>B.top(d,x)-.03}),
   {tag:'screen',f:top(screen),c:win,depth:.014,wall:ink},{tag:'pane',f:top(pane),open:true,depth:.014,wall:ink},
   {tag:'back',f:top(back),c:win,depth:.012,shift:hi?saw:undefined},
   {tag:'lamp',f:top(lamp),c:dull,depth:.045,wall:dull,pane:{c:glass('#747c79',.55),depth:.006},where:(p,q)=>q.v<2,least:0},
   {tag:'vent',f:top(vent),c:deep,depth:.020,where:(p,q)=>q.v<2,least:1},
   {tag:'tail',patch:2,f:p=>tail(p[0],p[1]),c:black,depth:.018},
   {tag:'nose18',f:top(oval(.47,0,.122,.130)),c:paper,least:1,where:(p,q)=>q.v<1},
   {tag:'door18',f:p=>oval(1.79,.575,.150,.150)(p[2],p[1]),c:paper,least:1,where:(p,q)=>q.v>1.02},
  ],{part:p=>2.305-p[2],hinge:pin});
  // the side windows: a clear moulding of its own behind the metal
  twin(()=>face(range(pick(10,8,4,2),u=>range(pick(8,7,3,2),v=>z(over(mix(1.695,2.145,u),mix(.385,.622,v),-.011)))),...win,[1,.4,0]));
  // the numbers, and the black lines and letters of the sill
  if(hi){text((x,y,l)=>over(.47+y,-x,l),'18',.150,.135,ink,{pen:.24});for(const s of [-1,1])text((x,y,l)=>beside(1.79-s*x,.575+y,l,s),'18',.180,.170,ink,{pen:.24});}
  for(const s of [-1,1]){const at=(d,y,l)=>{const x=.925+l;return z([s*x,y,d]);},n=[s,0,0];
   // Tile a single print plane so the thin rules never overlap the black field.
   const row=(y0,y1,breaks,colors)=>{
    const end=y=>mix(2.50,2.60,(y-.238)/.108);
    for(let j=0;j<colors.length;j++)face([y0,y1].map(y=>
     [breaks[j]??1.47,breaks[j+1]??end(y)].map(d=>at(d,y,.003))),...colors[j],n);
   };
   const stripe=(y0,y1,b)=>row(y0,y1,[null,1.485,b,null],[ink,paper,ink]);
   const field=(y0,y1)=>row(y0,y1,[null,null],[ink]);
   if(hi){
    field(.238,.243);stripe(.243,.259,2.501);field(.259,.270);
    stripe(.270,.286,2.525);
    row(.286,.301,[null,1.80,2.20,null],[ink,paper,ink]);
    stripe(.301,.317,2.545);field(.317,.328);stripe(.328,.342,2.575);field(.342,.346);
    text((x,y,l)=>[s*(.928+l),.2935+y,2.0-s*x],'PORSCHE',.378,.040,ink,{pen:.17,gap:1.32,lift:.004});
   }else{field(.238,.260);stripe(.260,.320,2.515);field(.320,.346);}
  }
  // ridges and grooves of the casting
  const line=(f,pts)=>twin(()=>ridge(f,pts,.0085,.0050)),O=(d,x,l)=>over(d,x,l),S=(d,y,l)=>beside(d,y,l);
  if(hi){
   line(O,[[.135,0],[.135,.345],[.44,.345],[.66,.335],[.735,.24]]);line(S,[[1.445,.815],[1.440,.60],[1.445,.352]]);line(O,[[1.445,.78],[1.475,.64],[1.60,.56],[1.655,.50]]);
   line(O,[[1.655,.50],[1.70,.34],[1.66,.20],[1.64,0]]);line(O,[[2.165,0],[2.165,.40],[2.17,.66],[2.17,.82]]);line(S,[[2.17,.79],[2.17,.352]]);line(O,[[1.66,.205],[2.165,.205]]);moving(pin,()=>line(O,[[2.45,0],[2.45,.45],[2.455,.66]]));
   if(close)twin(()=>{ridge(O,range(14,u=>[1.385+.040*Math.cos(u*6.2832),.735+.040*Math.sin(u*6.2832)]),.006,.005);ridge(O,[[1.385,.700],[1.385,.770]],.006,.005);});
   // four gills beside the bonnet, each a small wedge with its mouth to the rear
   twin(()=>{for(const [d,x,a] of [[.56,.285,.10],[.225,.395,.12]]){const q=(u,v,l)=>z(over(d+u*Math.cos(a)-v*Math.sin(a),x+v*Math.cos(a)+u*Math.sin(a),l)),A=q(-.095,0,.001),b=q(.02,-.036,.001),c=q(.02,.036,.001),e=q(.02,0,.034);face([[A,A],[b,e]],t.paint,PAINT,[-.6,.6,0]);face([[A,A],[c,e]],t.paint,PAINT,[.6,.6,0]);face([[b,e],[q(.03,0,.001),q(.03,0,.001)]],...ink,[0,0,1]);face([[c,e],[q(.03,0,.001),q(.03,0,.001)]],...ink,[0,0,1]);}});
  }
  // the lip that runs round the foot of the nose and stands out at its corners
  {const path=curve([[0,0],[.45,.004],[.70,.022],[.82,.060],[.885,.120],[.925,.200],[.958,.320]],0),pts=[...range(pick(9,6,4,2),u=>[u*.80,path(u*.80)]),...range(pick(7,5,3,1),u=>{const x=mix(.84,.958,u);return [x,path(x)];}),[.972,.400],[.970,.455]];
   twin(()=>face(pts.map(([x,d],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l],e=i===pts.length-1?.4:1;return [[-.13,.362],[-.035,.350],[-.008,.340],[0,.322],[0,.288],[-.010,.268],[-.15,.258]].map(([o,y])=>z([Math.max(0,x+n[0]*o*e),y,d+n[1]*o*e]));}),t.paint,PAINT,[0,.3,-1]));}
  // what the tail carries: two fins, two steps, red lamps, the pipes in their box
  moving(pin,()=>{twin(()=>{
   const n=pick(3,2,1,1);face(range(n*2,u=>{const d=mix(3.80,4.135,u),h=.070*Math.min(1,u*1.25)*(u>.86?(1-u)/.14*.5+.5:1);return [[.705-.030,0],[.705,h],[.705+.030,0]].map(([x,l])=>{const p=over(Math.min(d,L-.03),x,0);return z([x,p[1]+l-.004,d]);});}),t.paint,PAINT,[0,1,0]);
   form(.535,[[4.06,.52,.730,.766],[4.12,.54,.728,.786],[4.20,.52,.734,.780],[4.288,.50,.744,.768]],t.paint,PAINT,{e:7,seg:14});
   if(hi)for(const x of [.42,.64])form(x,[[4.17,.055,.76,.794],[4.255,.050,.75,.782]],t.paint,PAINT,{e:6,seg:8});
   form(.760,[[4.080,.165,.578,.638],[4.132,.155,.583,.633]],RED,t.kit.LIGHT,{e:5,seg:12});
   const pipe=[.235,.450,4.04],seg=pick(24,16,9,6);
   drum(pipe,'z',[[.066,-.10],[.066,.052],[.063,.059],[.058,.062],[.051,.061],[.048,.056]],t.paint,PAINT,seg);
   drum(pipe,'z',[[.048,.056],[.045,.039],[.0005,.038]],...deep,seg);});
   form(0,[[3.96,.66,.395,.545],[4.065,.64,.400,.540]],t.paint,PAINT,{e:8,seg:14});form(0,[[4.05,.34,.43,.52],[4.072,.32,.44,.51]],...black,{e:8,seg:10});});
  // the plate underneath, its outriggers, the megaphones that end ahead of the rear wheels
  pan([[.10,.60,.262],[.45,.64,.245],[.50,.50,.235],[1.42,.50,.225],[1.47,.915,.226],[2.62,.915,.226],[2.72,.50,.225],[3.9,.50,.240],[3.98,.46,.285]],dull,.030);
  twin(()=>{form(.84,[[1.47,.16,.226,.35],[2.60,.16,.226,.35]],...cast,{e:9,seg:10});rod([[.82,.262,2.56],[.885,.262,2.90]],.046,...cast,pick(14,10,6,4));if(hi)rod([[.878,.262,2.86],[.886,.262,2.905]],.053,...cast,pick(14,10,6));});
  axle(G.rF,F);axle(G.rR,R);
  // cream cockpit: two hollow seats, the long scuttle under the screen, a wheel on the right
  box(0,.37,1.72,1.16,.05,1.30,...cream);form(0,[[.84,.30,.44,.60],[1.00,.58,.42,.655],[1.25,.84,.42,.69],[1.42,.96,.42,.67]],...cream,{e:3.2,seg:18});
  twin(()=>{form(.265,[[1.50,.34,.40,.50],[1.72,.40,.38,.52],[1.94,.40,.38,.60],[2.06,.36,.40,.80],[2.16,.28,.42,.90],[2.22,.20,.44,.90]],...cream,{e:3.4,seg:18});});
  form(0,[[1.45,.13,.38,.56],[2.1,.13,.38,.60]],...cream,{e:5,seg:10});wheel([.265,.735,1.60],.118,cream,{lean:1.1});
  // behind them a wall, and the cast engine with its fan and two rows of six pipes
  face([.34,.62,.86,1.02].map((y,i)=>range(6,u=>z([mix(-1,1,u)*[.80,.80,.56,.30][i],y,2.285]))),...cream,[0,0,-1]);face([.34,.62,.86,1.02].map((y,i)=>range(6,u=>z([mix(-1,1,u)*[.80,.80,.56,.30][i],y,2.300]))),...grey,[0,0,1]);
  // (sill and inner wings that stay when the tail is up)
  twin(()=>{form(.845,[[2.315,.14,.310,.400],[2.72,.14,.310,.400],[2.90,.14,.310,.36]],t.paint,PAINT,{e:8,seg:10});face([[.28,2.96],[.52,3.01],[.66,3.14],[.70,3.42],[.62,3.66],[.40,3.78],[.28,3.80]].map(([y,d])=>[z([.655,.27,d]),z([.655,y,d])]),...ink,[1,0,0]);});
  form(0,[[2.34,.94,.25,.52],[2.80,.94,.25,.52],[2.92,.80,.25,.46]],...grey,{e:8,seg:14});form(0,[[2.36,.70,.50,.645],[3.20,.66,.50,.645],[3.30,.42,.46,.60]],...grey,{e:7,seg:14});
  if(hi){
   const hub=[0,.645,2.80],seg=pick(36,24,12),shadow=[[.087,.092,.088],t.C(.49,.58,.19)];
   drum(hub,'y',[[.205,-.02],[.205,.047],[.201,.056],[.191,.060],[.180,.057],[.174,.044],[.170,.014]],...grey,seg);
   drum(hub,'y',[[.170,.014],[.053,.014]],...shadow,seg);
   drum(hub,'y',[[.060,.010],[.059,.053],[.052,.066],[.038,.071],[.0005,.072]],...grey,seg);
   // Eight curved vanes with a raised leading edge, all fixed to the block.
   for(let j=0;j<8;j++)face(range(pick(9,6,3),u=>{
    const r=mix(.055,.174,u);
    return [[-.12,.016],[-.09,.050],[.04,.045],[.19,.019]].map(([offset,l])=>{
     const a=j*Math.PI/4+.36*u*u+offset;
     return z([r*Math.cos(a),.645+l,2.80+r*Math.sin(a)]);
    });
   }),...grey,[0,1,0]);
   twin(()=>{for(let j=0;j<6;j++){
    const p=[.290,.640,2.44+j*.145],m=pick(18,12,7);
    drum(p,'y',[[.038,-.02],[.032,.042],[.036,.063],[.045,.079],[.044,.085],[.038,.087],[.032,.084]],...grey,m);
    drum(p,'y',[[.032,.084],[.024,.062],[.021,.040],[.0005,.038]],...shadow,m);
   }for(let j=0;j<(close?6:3);j++)box(.345,.575,2.44+j*(close?.145:.29),.05,.09,.07,...grey);rod([[.40,.47,2.40],[.40,.47,3.20],[.34,.42,3.60]],.040,...grey,pick(10,8,5));});}
  form(0,[[3.28,.34,.27,.52],[3.55,.36,.27,.50],[3.84,.26,.29,.44]],...grey,{e:4,seg:14});
 };
 return {B,draw,shape:{front:F,length:L,rhd:true,sill:.245,seat:1.95,trimming:['#ece8d7','#cac7ba',true],eye:.24,low:.2,
  body:[[0,.335,.337,.80],[.5,.52,.70,.90],[F,.63,.89,.97],[2,.72,.79,.95],[3.3,.83,.94,.98],[L,.80,.82,.92]],
  cabin:{a:1.17,b:1.60,c:2.46,d:3.65,base:.62,roof:.40,door:2.16,quarter:2.3,solo:true,open:{opaqueCowl:true},low:.30,rearTaper:[1,.24]}},wheel:{}};
})();

// ==== Ferrari 312P ====
const S=(()=>{
 const L=4.16,F=.95,R=3.31,BLUE='#4b8ab2',dark=[lin('#1b1d1e'),[K.COLOR,.50,.04,.20]],white=[lin('#ece9d8'),[K.COLOR,.50,.03,.22]];
 const mid=curve([[0,.392],[.10,.432],[.30,.496],[.60,.570],[.90,.622],[1.2,.662],[1.5,.700],[1.9,.735],[2.3,.752],[2.8,.768],[3.3,.780],[3.8,.778],[L,.752]]);
 const high=curve([[0,.396],[.10,.470],[.27,.592],[.49,.722],[.71,.812],[.93,.852],[1.15,.855],[1.40,.828],[1.62,.795],[1.90,.775],[2.20,.785],[2.50,.822],[2.80,.872],[3.05,.902],[3.30,.905],[3.60,.880],[3.90,.832],[L,.776]],.10);
 const crest=curve([[0,.70],[.3,.695],[.9,.70],[1.4,.77],[2,.81],[2.6,.80],[3.2,.77],[3.8,.77],[L,.80]]),flat=curve([[0,.40],[.4,.44],[.9,.44],[1.4,.34],[2.2,.34],[2.7,.52],[3.3,.58],[3.8,.50],[L,.30]]);
 const wide=curve([[0,.790],[.15,.835],[.40,.895],[F,.975],[1.5,.962],[2.0,.955],[2.6,.965],[R,.990],[3.8,.980],[L,.950]]),hem=curve([[0,.265],[.5,.245],[.9,.25],[1.4,.248],[2.6,.255],[2.95,.30],[3.7,.315],[3.85,.330],[L,.385]],.05);
 const B=body({length:L,crest,hem,
  top(d,x){const t=x/crest(d),b=flat(d);return mix(mid(d),high(d),smooth((t-b)/(1-b)))-.018*bump(d-3.3,.9)*bump(t-.52,.14);},
  belt:d=>mix(.325,high(d)-.215,smooth(d/.5))-.03*smooth((d-3.8)/.3),
  flank:(d,y)=>wide(d)-.018*bump(d-2.0,.85)*bump(y-.50,.16)-.026*smooth((.42-y)/.14)*smooth((d-.5)/.4)-.050*smooth((.37-y)/.10)*unit(1-d/.5),
  warp:(d,x,y)=>(.085*(x/.79)**4+.16*unit((.36-y)/.12)**1.6)*unit(1-d/.55)**1.5+(-.30*(.776-y)-.030*(x/.95)**8)*unit(1-(L-d)/.50)**1.4,
  foot:k=>k?.385:.265,bulge:(k,x,y,s)=>k?0:.014*Math.sin(Math.PI*s)});
 const seat=shape([[2.285,-.1],[2.285,.505],[2.02,.490],[1.86,.475],[1.72,.385],[1.655,.245],[1.72,.110],[1.86,.030],[1.93,-.1]].map(([d,x],i)=>[d,x,i===1?.04:i>1&&i<8?.10:0]));
 const bench=shape([[2.285,-.1],[2.285,.480],[2.10,.470],[1.965,.390],[1.93,.20],[1.93,-.1]].map(([d,x],i)=>[d,x,i===1?.04:i>1&&i<4?.06:0]));
 const bay=shape([[2.20,-.1],[2.20,.190],[3.06,.190],[3.06,-.1]],.02),slot=shape([[.94,.478],[1.10,.445],[1.33,.395],[1.345,.470],[1.24,.515],[1.08,.510]],.03),gill=shape([[1.17,.115],[1.33,.085],[1.33,.160]],.01);
 const panel=shape([[-.3,.732],[.872,.722,.05],[.845,.43,.06],[-.3,.418]]),mouth=shape([[-.3,.338],[.40,.338,.01],[.40,.392,.01],[-.3,.392]]);
 const shut=p=>Math.max(2.31+.60*Math.max(0,.77-p[1])*smooth((p[0]-.74)/.12)-p[2],.395-p[1]);
 const draw=t=>{
  const {skin,ridge,text,pick,twin,z,face,rod,drum,box,form,hi,close,hero,cast,dull,ink,deep,glass,pan,axle,wheel,moving,G,PAINT,paint}=t,{over,beside}=B,top=f=>p=>f(p[2],p[0]),pin=[7,0,.34,4.04],grey=[metal,t.C(.38,.70,.26)];
  skin([
   arch(F,.325,.405,.69,{tag:'archF',roof:(d,x)=>B.top(d,x)-.03}),arch(R+.02,.352,.430,.665,{tag:'archR',roof:(d,x)=>B.top(d,x)-.03}),
   {tag:'seat',side:1,f:top(seat),open:true,depth:.09,wall:dark,where:(p,q)=>q.v<1},{tag:'bench',side:-1,f:top(bench),open:true,depth:.09,wall:dark,where:(p,q)=>q.v<1},
   {tag:'bay',f:top(bay),open:true,depth:.06,wall:[paint.map(v=>v*.6),PAINT],where:(p,q)=>q.v<1&&p[2]>2.30},
   {tag:'slot',f:top(slot),c:deep,depth:p=>.006+.055*smooth((p[2]-.96)/.36),where:(p,q)=>q.v<1,least:0},{tag:'gill',side:1,f:top(gill),c:deep,depth:p=>.004+.03*smooth((p[2]-1.17)/.16),where:(p,q)=>q.v<1,least:1},
   {tag:'mouth',patch:1,f:p=>mouth(p[0],p[1]),c:deep,depth:.030,wall:ink},
   {tag:'panel',patch:2,f:p=>panel(p[0],p[1]),c:[lin('#131415'),t.C(.60,.02,.12)],depth:.045},
   {tag:'nose60',f:top(oval(.53,0,.175,.185)),c:white,least:0,where:(p,q)=>q.v<1},{tag:'deck60',f:top(oval(3.56,0,.190,.190)),c:white,least:0,where:(p,q)=>q.v<1},
   {tag:'door60',f:p=>oval(1.96,.560,.185,.185)(p[2],p[1]),c:white,least:0,where:(p,q)=>q.v>1.02},
  ],{part:shut,hinge:pin});
  // the numbers, on the nose to be read from ahead, on the tail from behind
  if(hi){const n={pen:.17,gap:1.30};text((x,y,l)=>over(.53+y,-x,l),'60',.175,.190,ink,n);moving(pin,()=>text((x,y,l)=>over(3.56-y,x,l),'60',.190,.205,ink,n));for(const s of [-1,1])text((x,y,l)=>beside(1.96-s*x,.560+y,l,s),'60',.190,.205,ink,n);
   // the small white shield on each flank behind the door
   moving(pin,()=>{for(const s of [-1,1]){const at=(x,y,l)=>beside(2.72-s*x,.535+y,l,s),rim=[[-.085,.085],[-.070,-.035],[0,-.105],[.070,-.035],[.085,.085],[-.085,.085]];face([rim.map(([x,y])=>z(at(x,y,.006))),rim.map(([x,y])=>z(at(x*.05,y*.05,.006)))],...white,[s,0,0]);text(at,'F',.050,.075,ink,{pen:.18,lift:.010});}});}
  // the raised lines of the Hong Kong casting
  const O=(d,x,l)=>over(d,x,l),V=(d,y,l)=>beside(d,y,l),line=(f,p,w=.010,h=.0075)=>twin(()=>ridge(f,p,w,h));
  if(hi){for(const d of [1.50,1.565]){line(V,[[d,.765],[d,.58],[d,.262]]);line(O,[[d,.64],[d,.80],[d,.84]]);}
   line(O,[[1.50,.64],[1.455,.56],[1.385,.37],[1.385,0]]);line(O,[[1.565,.64],[1.62,.555],[1.80,.505]]);line(O,[[2.235,.50],[2.235,.66],[2.235,.84]]);line(V,[[2.235,.765],[2.235,.55],[2.235,.34]]);line(V,[[1.44,.335],[2.0,.335],[2.60,.335]]);
   if(close){const ring=(d,x,a,b,turn=0)=>line(O,range(18,u=>{const p=a*Math.cos(u*6.2832),q=b*Math.sin(u*6.2832);return [d+p*Math.cos(turn)-q*Math.sin(turn),x+p*Math.sin(turn)+q*Math.cos(turn)];}),.007,.006);ring(1.40,.665,.042,.042);ring(.33,.650,.155,.098,.24);}
  }
  // ducts on the tail: a low box with a grating on top and its mouth ahead
  moving(pin,()=>{twin(()=>{const a=.065,p=(u,v,l)=>z(over(2.72+u*Math.cos(a)-v*Math.sin(a),.630+v*Math.cos(a)+u*Math.sin(a),l)),q=(u,l)=>range(3,k=>p(u,mix(-.082,.082,k),l));
    face([q(-.085,.004),q(-.080,.050)],...ink,[0,0,-1]);face([q(-.095,.052),q(.075,.046),q(.115,0)],paint,PAINT,[0,1,0]);for(const v of [-.082,.082])face([[p(-.095,v,.052),p(.075,v,.046),p(.115,v,0)],[p(-.095,v,-.004),p(.075,v,-.004),p(.115,v,-.004)]],paint,PAINT,[Math.sign(v),0,0]);
    if(hi){face([-.060,.055].map(u=>range(2,k=>p(u,mix(-.055,.055,k),.055))),...ink,[0,1,0]);if(close){for(let j=0;j<5;j++)face([-.060,.055].map(u=>[-.004,.004].map(e=>p(u,-.048+j*.024+e,.058))),paint,PAINT,[0,1,0]);for(let j=0;j<4;j++)face([-.004,.004].map(e=>[-.055,.055].map(v=>p(-.045+j*.03+e,v,.058))),paint,PAINT,[0,1,0]);}}
    // three red lamps a side in the black panel, narrower at the foot
    for(const x of [.430,.605,.780]){const back=y=>L+B.warp(L,x,y)-.030,h=[[.036,.545],[.046,.565],[.050,.675],[.044,.692]];face(h.map(([w,y])=>[-1,-.6,.6,1].map(k=>z([x+k*w,y,back(y)+(Math.abs(k)<1?.022:0)]))),lin('#d3482c'),t.kit.LIGHT,[0,0,1]);}});
   if(hi)for(const [a,b] of [[[-.235,.440],[-.235,.545]],[[-.235,.545],[.235,.545]],[[.235,.545],[.235,.440]]])rod([a,b].map(([x,y])=>[x,y,L+B.warp(L,Math.abs(x),y)-.042]),.008,...ink,5);});
  // ---- what stays: pan, axles, black cockpit, the wheel on the right, the blue screen round it ----
  pan([[.12,.50,.255],[.50,.52,.240],[1.38,.52,.228],[1.44,.895,.236],[2.58,.895,.236],[2.70,.52,.228],[3.9,.52,.245],[4.0,.46,.290]],dull,.026);axle(G.rF,F);axle(G.rR,R);
  twin(()=>{form(.860,[[2.36,.16,.255,.392],[2.74,.16,.255,.392],[2.88,.15,.258,.36]],paint,PAINT,{e:8,seg:10});if(hi)face([[.28,2.88],[.50,2.94],[.64,3.08],[.69,3.33],[.62,3.56],[.42,3.70],[.28,3.74]].map(([y,d])=>[z([.645,.27,d]),z([.645,y,d])]),...ink,[1,0,0]);});
  box(0,.345,1.95,1.10,.05,.90,...dark);face([.34,.56,.745].map(y=>range(5,u=>z([mix(-.52,.56,u),y,2.300]))),...dark,[0,0,-1]);face([.34,.66].map(y=>range(4,u=>z([mix(-.52,.52,u),y,1.62]))),...dark,[0,0,1]);
  for(const s of [-1,1]){form(s*.265,[[1.72,.34,.36,.42],[1.90,.38,.35,.43],[2.08,.40,.35,.50],[2.17,.40,.36,.66],[2.27,.38,.38,.735]],...dark,{e:4.5,seg:16});if(close)for(let j=0;j<4;j++)rod([[s*.265-.15,.445+j*.018,1.86+j*.065],[s*.265+.15,.445+j*.018,1.86+j*.065]],.012,...dark,5);}
  form(0,[[1.66,.11,.36,.52],[2.26,.11,.36,.56]],...dark,{e:6,seg:10});if(hi)for(let j=0;j<4;j++)rod([[-.44,.60-j*.03,2.25-j*.02],[-.06,.60-j*.03,2.25-j*.02]],.010,...dark,5);
  wheel([.245,.735,1.885],.110,dark,{lean:1.0,tube:.013});if(close)rod([[.245,.56,1.66],[.245,.735,1.885]],.014,...dark,7);
  {const c=[.245,1.885],r=.225,N=pick(36,30,10,6,4),n=pick(7,7,3,2,1),at=(u,v)=>{const a=mix(-2.25,2.25,u),k=Math.cos(a*.66),q=r*(1-.20*v*k),b=Math.min(1.5708,Math.abs(a)),e=Math.abs(a)-b,X=c[0]+q*Math.sin(b)*Math.sign(a),d=c[1]-q*Math.cos(b)+e*.24+.05*v*(1-e),y=over(Math.max(1.64,c[1]-r*Math.cos(b)),c[0]+r*Math.sin(b)*Math.sign(a))[1];return z([X,y-.006+v*(.055+.085*Math.max(0,k)**1.5),d]);};
   const [b,m]=glass(BLUE,.95);face(range(N,u=>range(n,v=>at(u,v))),b,m,[0,1,0]);if(hi)t.g.tube(range(N,u=>at(u,1)),.007,.007,{sides:5,c:lin(BLUE),m:[K.COLOR,.25,.04,.6]});}
  // the bare bulkhead behind the driver, and the cast twelve with its trumpets in two rows
  {const o=[[-.030,.60],[-.030,.800],[.055,.955],[.100,.975],[.230,.975],[.275,.955],[.350,.820],[.350,.60]],q=d=>o.map(([x,y])=>z([x,y,d])),m=d=>o.map(()=>z([.16,.70,d]));face([q(2.322),m(2.322)],...grey,[0,0,-1]);face([q(2.352),m(2.352)],...grey,[0,0,1]);face([q(2.322),q(2.352)],...grey,[0,1,0]);}
  form(0,[[2.36,.34,.50,.860],[3.02,.34,.50,.860]],...grey,{e:12,seg:12});form(0,[[2.34,.72,.28,.60],[3.05,.72,.28,.60]],...grey,{e:8,seg:14});form(0,[[3.02,.36,.28,.56],[3.45,.38,.28,.50],[3.85,.24,.30,.44]],...grey,{e:4,seg:14});
  if(hi)for(let j=0;j<6;j++){const d=2.425+j*.106;for(const s of [-1,1]){drum([s*.072,.855,d],'y',[[.034,0],[.031,.060],[.033,.165],[.036,.178],[.024,.178],[.020,.150],[.0005,.145]],...grey,pick(14,9,6));if(close){box(s*.176,.800,d,.020,.100,.050,...grey);drum([s*.340,.560,d],'x',[[.026,s*.0],[.026,s*.03],[.0005,s*.03]],...grey,8);}}}
  else for(const s of [-1,1])form(s*.072,[[2.40,.06,.85,1.02],[2.98,.06,.85,1.02]],...grey,{e:6,seg:6});
  if(hi)twin(()=>{form(.44,[[2.44,.17,.40,.52],[2.96,.17,.40,.52]],...grey,{e:7,seg:10});drum([.44,.50,2.56],'y',[[.045,0],[.040,.10],[.0005,.10]],...grey,pick(14,10,6));});
 };
 return {B,draw,shape:{front:F,length:L,rhd:true,sill:.245,seat:2.05,trimming:['#1b1d1e','#151617',true],eye:.27,low:.35,
  body:[[0,.392,.396,.79],[.5,.55,.72,.90],[F,.63,.85,.97],[2,.74,.775,.95],[3.3,.78,.905,.99],[L,.752,.776,.95]],
  cabin:{a:1.45,b:1.70,c:1.96,d:2.42,base:.53,roof:.42,door:2.16,quarter:2.2,solo:true,open:{opaqueCowl:true},low:.10}},wheel:{}};
})();
export const pack=cars({'vintage-6416-us-magenta':P,'vintage-6417-hk-purple':S});
