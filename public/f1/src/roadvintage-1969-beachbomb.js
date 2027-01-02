// Volkswagen Beach Bomb, the original side loader of 1969 (Hong Kong, 6274), on a body of its own: a low narrow bus with a broad box along each
// side, a board stuck down through each box so that its tip comes out again behind the front wheel, a roof that is one long pane of blue plastic,
// open windows in the doors of the cab and blue ones behind them, and a tail cut out over a plated engine. Nothing opens. Measured on photographs of
// the production casting; no scans, no marks.
import {lin} from './mesh.js?v=5';
import {pressed} from './roadvintage-redline.js?v=1';
import {plate,soft,rib,redlines} from './roadvintage-1970-kit.js?v=1';
import {tools,range,mix,unit,flow,shared} from './roadvintage-1970-tools.js?v=1';
const key='vintage-6274-hk-purple';

// Distances run back from the front bumper. The axles, the foot of the skin between the wheels, the belt of the cab, the top of the box, the eave; where the box
// begins and ends, half its width; the rear edge of the door.
const AXLE=.790,REAR=3.190,SILL=.305,BELT=1.120,BOX=1.205,EAVE=1.552,STEP=1.430,END=3.945,WIDE=.875,POST=1.300,N0=.190;
// By height: where the nose and the tail stand on the middle line, how far the corners lie behind (ahead of) it, half the width of the bus.
const NOSE=flow([[.30,.076],[.485,.064],[.62,.057],[.85,.060],[1.00,.076],[1.07,.096],[1.105,.124],[1.120,.160],[1.150,.205],[1.190,.243],[1.40,.366],[1.56,.462]]),
 BACK=flow([[1.10,3.880],[1.21,3.862],[1.40,3.800],[1.56,3.735]]),EDGE=flow([[.30,.135],[.80,.128],[1.07,.112],[1.12,.100],[1.19,.090],[1.40,.072],[1.56,.058]]),
 HALF=flow([[.30,.730],[.50,.742],[.80,.748],[1.05,.742],[BELT,.730]]),UPPER=flow([[BELT,.712],[1.19,.700],[1.40,.668],[1.56,.640]]),half=y=>y<=BELT?HALF(y):UPPER(y);
// The wheel openings, [distance, height]: neither is round, and the front one runs out under the door.
const FRONT=[[.262,.470],[.285,.505],[.340,.590],[.390,.665],[.450,.727],[.510,.770],[.570,.797],[.650,.816],[.740,.824],[.830,.819],[.900,.805],[.970,.780],[1.030,.746],[1.085,.700],[1.135,.625],[1.180,.540],[1.220,.450],[1.255,.370],[1.275,SILL]],
 AFT=[[2.645,SILL],[2.690,.410],[2.740,.512],[2.795,.600],[2.855,.685],[2.920,.750],[2.990,.798],[3.060,.826],[3.140,.838],[3.220,.832],[3.300,.808],[3.370,.772],[3.430,.730],[3.480,.682],[3.525,.615],[3.555,.545],[3.575,.475]];
// Openings: the door's window, the two behind it, the light in the roof [front, rear, half].
const DOOR=[[.288,1.190,.05],[POST-.018,1.190,.04],[POST-.018,1.530,.04],[.288,1.530,.05]],MIDDLE=[[1.400,1.190,.05],[2.352,1.190,.05],[2.352,1.532,.05],[1.400,1.532,.05]],HIND=[[2.478,1.190,.05],[3.395,1.190,.10],[3.365,1.532,.13],[2.478,1.532,.05]],SKY=[.610,3.455,.450];

const packShape=shared(4.000,AXLE,{
 // (the skin of the shared body is dropped again: every panel of this one is its own)
 eye:.24,sill:.300,body:[[0,1.000,.990,.740],[.60,1.010,1.000,.780],[2.80,1.010,1.000,.780],[4.000,1.000,.990,.760]],nose:[[.40,.01],[.80,0],[1.00,.004]],tail:[[.40,.01],[.75,0],[.95,.004]],
 cabin:{open:{foot:[.200,.60],top:[.400,.58,1.46],bow:0,bare:true},a:.200,b:.400,c:1.560,d:1.700,base:.700,roof:.620,door:1.20,quarter:1.60,frit:.5},
 seat:1.080,trimming:['#343b3a','#333a39'],hem:(d,open)=>Math.max(open,SILL),floor:()=>.300});

function features(kit){
 const {C,LIGHT,CHROME,grid,tint}=kit;
 return {[key](ctx){
  const {g,hero,close,hi,paint,PAINT,dz,twin}=ctx,t=tools(ctx,kit),{pick,K,z,face,form,slab,rod,drum,steer}=t,P=[paint,PAINT],shut=[tint(paint,.40),C(PAINT[1],.30,PAINT[3])],kg={g,grid,range};
  const zinc=[lin('#aeb1b0'),C(.30,.82,.34)],bright=[lin('#d3d6d6'),CHROME],deep=[[.005,.006,.007],C(.60,.02,.08)],dark=[lin('#2c3231'),C(.46,.04,.26)],floor=[lin('#232827'),C(.60,.03,.12)];
  const blue=[lin('#3b84a3'),[kit.GLASS[0],.10,.94,.88]],ribbed=[lin('#2f7f9f'),[kit.GLASS[0],.12,.80,.88]],orange=[[.98,.28,.018],kit.enamel],yellow=[[.96,.67,.022],kit.enamel],ruby=[lin('#a31d22'),LIGHT];
  const n=pick(5,3,2,0),len=pick(.13,.20,.45,9),R=(a,b,c,d,r)=>soft([[a,c],[b,c],[b,d],[a,d]],r,n);

  // ==== the surfaces: the flank (distance, height), the face and the back of the bus (share of the way to its corner, height) ====
  const lead=y=>NOSE(y)+EDGE(y),last=y=>BACK(y)-.115,lean=(d,y)=>d<POST?POST-(POST-d)*(POST-lead(y))/(POST-N0):d>3.30?3.30+(d-3.30)*(last(y)-3.30)/.45:d;
  const wall=(d,y,l=0)=>[half(y)+l,y,dz(lean(d,y))],cab=(d,y,l=0)=>[UPPER(Math.max(BELT,y))+l,y,dz(lean(d,y))],box=(d,y,l=0)=>[WIDE-.008*unit((.40-y)/.10)+l,y,dz(d)];
  const round=(s,e)=>1-Math.max(0,1-s**e)**(1/e),bow=(y,a,l,wide=half)=>{const s=Math.sin(Math.min(1,Math.abs(a))*Math.PI/2),q=unit((s-.80)/.2);return [Math.sign(a)*(wide(y)*s+l*q),y,dz(NOSE(y)+EDGE(y)*round(s,2.5)-l*(1-.8*q))];};
  const low=(a,y,l=0)=>bow(y,a,l,HALF),high=(a,y,l=0)=>bow(y,a,l,UPPER),hind=(a,y,l=0)=>{const s=Math.sin(Math.min(1,Math.abs(a))*Math.PI/2),q=unit((s-.80)/.2);return [Math.sign(a)*(UPPER(y)*s+l*q),y,dz(BACK(y)-.115*round(s,3.4)+l*(1-.8*q))];};
  const stern=(x,y,l=0)=>[x,y,dz(END+.008*unit((1.05-y)/.5)+l)];
  // (a point of the face by its distance from the middle line)
  const prow=(x,y,l=0)=>low(Math.asin(Math.min(1,Math.abs(x)/HALF(y)))/(Math.PI/2)*(Math.sign(x)||1),y,l);
  const O=[1,0,0],out=()=>O,press=tint(paint,.72);
  // (heights at which two sheets meet, the same on both)
  const LOW=[...pick([.478,.54,.62,.72,.82,.92,1.00,1.045,1.075,1.095,1.108],[.478,.60,.76,.92,1.00,1.06,1.095],[.478,.70,.95,1.07],[.478,1.05]),BELT],UP=K(pick(8,4,2,1),BOX-.02,EAVE),AHEAD=K(pick(8,4,2,1),BELT,EAVE);

  // ==== the cab's flank under its belt, the ledge over it, the glasshouse in one piece from the nose to the tail ====
  const F=hi?FRONT:FRONT.filter((_,i)=>i%4===0||i===FRONT.length-1),A=hi?AFT:AFT.filter((_,i)=>i%4===0||i===AFT.length-1);
  twin(()=>{
   plate(ctx,{at:(d,y,l)=>wall(d,Math.min(y,BELT),l),out,outline:[...LOW.slice().reverse().map(y=>[N0,y]),[N0+.03,.462],...F,[STEP,SILL],[STEP,BELT]],c:P[0],m:P[1],len});
   face([HALF(BELT),UPPER(BELT)].map(x=>K(pick(8,5,2,1),N0,STEP).map(d=>[x,BELT,dz(lean(d,BELT))])),...P,[0,1,0]);
   plate(ctx,{at:cab,out,outline:[[3.75,BELT],...UP.map(y=>[3.75,y]),...AHEAD.slice().reverse().map(y=>[N0,y])],holes:[DOOR,MIDDLE,HIND].map(q=>soft(q,0,n)),c:P[0],m:P[1],deep:hi?.030:0,len,glass:[...blue,.022],pane:i=>i>0});
   // the edges of the openings, drawn up round every window
   if(hi)for(const q of [DOOR,MIDDLE,HIND]){const L=soft(q,0,n);rib(kg,cab,[...L,L[0]],.013,.009,...P,false,3);}
   // ---- the box: its side, its rounded front, its flat top, the corner behind ----
   const TOP=BOX-.022,TAIL=END-.030;
   plate(ctx,{at:box,out,outline:[[STEP+.020,SILL],...A,[TAIL,.470],[TAIL,TOP],[STEP+.020,TOP],[STEP+.020,.888],[1.482,.888],[1.482,.424],[STEP+.020,.424]],c:P[0],m:P[1],len:len*1.2});
   for(const ys of [[SILL,.424],[.888,1.05,TOP,BOX]]){const turn=[[.735,STEP-.040],[.825,STEP-.030],[.852,STEP-.018],[.869,STEP],[WIDE,STEP+.020]];
   face((hi?turn:[turn[0],turn[2],turn[4]]).map(([x,d])=>ys.map(y=>[x-(y===BOX?.016*unit((x-.8)/.07):0),y,dz(d+(y===BOX?.014:0))])),...P,[.3,0,-1]);}
   face([[WIDE,TOP],[WIDE-.006,BOX-.008],[WIDE-.022,BOX],[.66,BOX]].map(([x,y])=>[STEP-.020,STEP+.020,...K(pick(8,5,2,1),1.6,TAIL),END-.012].map((d,i)=>[x-(i?0:.020),y,dz(d)])),...P,[.3,1,0]);
   face([0,.35,.7,1].map(a=>[.462,TOP,BOX].map((y,i)=>[WIDE-.030+.030*Math.cos(a*Math.PI/2)-(i>1?.018:0),y,dz(TAIL+.030*Math.sin(a*Math.PI/2)+.006*a*(y<1?1:0))])),...P,[1,0,1]);
   if(hi)rib(kg,(d,x,l)=>[x,BOX+l,dz(d)],[[STEP+.02,WIDE-.024],...K(6,1.6,3.8).map(d=>[d,WIDE-.024]),[END-.03,WIDE-.030]],.010,.007,...P,true,3);
   // the opening in the front of the box that the tip of the board comes out of; the slot in its top that the board goes down through
   face([.420,.892].map(y=>[.735,.870].map(x=>[x,y,dz(1.486)])),...deep,[0,0,-1]);face([.420,.892].map(y=>[STEP-.045,1.486].map(d=>[.744,y,dz(d)])),...deep,O);for(const [y,s] of [[.888,-1],[.424,1]])face([STEP-.02,1.486].map(d=>[.735,.868].map(x=>[x,y,dz(d)])),...P,[0,s,0]);
   face([[2.34,.702,.722],[2.42,.694,.790],[2.70,.690,.800],[2.95,.690,.800]].map(([d,a,b])=>[a,b].map(x=>[x,BOX+.003,dz(d)])),...deep,[0,1,0]);
   // ---- lines of the casting: the door with its corner over the wheel, the gutter of the belt, the hatch in the box, the slot of the handle ----
   if(hi){const fine=(f,L,w=.0085,h=.007)=>rib(kg,f,L,w,h,...P,false,close?4:2);
    fine(wall,[[1.318,BELT-.006],[1.318,.915],[1.305,.886],[1.27,.876],[1.02,.880],[.80,.884],[.62,.876],[.50,.846],[.400,.780],[.320,.680],[.262,.570],[.232,.490]]);
    fine(wall,[[N0+.030,BELT-.030],...K(5,.4,STEP-.04).map(d=>[d,BELT-.030])],.0070,.005);
    fine(cab,[[1.318,BELT+.004],[1.318,EAVE-.004]],.0080);fine(cab,[[1.372,BELT+.004],[1.372,EAVE-.004]],.0080);
    // (the corner where the face meets the flank stands out as a fine ridge)
    fine(wall,K(8,.480,BELT-.008).map(y=>[N0+.006,y]),.0100,.006);
    const H=R(1.600,2.345,.437,.872,.075);fine(box,[...H,H[0]],.0100,.007);const q=R(1.580,2.365,.417,.892,.090);if(close)fine(box,[...q,q[0]],.0050,-.002);
    const S=R(1.155,1.275,.962,1.018,.027);fine(wall,[...S,S[0]],.0090,.008);face([.975,1.005].map(y=>[1.17,1.26].map(d=>wall(d,y,.0015))),press,PAINT,O);
    const lip=(L,f)=>rib(kg,f,L.slice(0,-1),.014,.010,...P,false,3);lip(F,wall);lip(A.slice().reverse(),box);}
   // dark behind the wheels
   for(const [L,f,c] of [[F,wall,AXLE],[A,box,REAR]]){const m=L.length>>1;face([.41,.90].map(y=>[Math.max(.20,c-.58),c+.50].map(d=>z([.535,y,d]))),...deep,O);
    for(const q of [L.slice(0,m+1),L.slice(m)])face([0,1].map(i=>q.map(([d,y])=>{const p=f(d,y,-.012);return i?[.535,y+.004,p[2]]:[p[0],y+.004,p[2]];})),...deep,[0,-1,q===L?0:(q[0][0]<c?1:-1)*.5]);}
  });

  // ==== the face: the sheet under the glass, rolled over at its top; the frame of the screen, whose foot dips on either side of a tongue ====
  const U=K(pick(26,16,8,4),-1,1);
  face(LOW.map(y=>U.map(a=>low(a,y))),...P,[0,0,-1]);
  {const H=[[.090,1.200],[.120,1.170],[.17,1.150],[.27,1.139],[.40,1.136],[.52,1.145],[.64,1.172],[.725,1.212],[.752,1.27],[.742,1.40],[.722,1.485],[.690,1.514],[.62,1.524],[.35,1.528]],q=(hi?H:[H[1],H[4],H[7],H[11]]),L=[...q,...q.slice().reverse().map(([a,y])=>[-a,y])];
   plate(ctx,{at:high,out:()=>[0,.3,-1],outline:[...U.map(a=>[a,BELT]),...AHEAD.slice(1,-1).map(y=>[1,y]),...U.slice().reverse().map(a=>[a,EAVE]),...AHEAD.slice(1,-1).reverse().map(y=>[-1,y])],holes:[L],c:P[0],m:P[1],deep:hi?.030:0,len:pick(.10,.16,.4,9),glass:[...blue,.022]});
   face([BELT,BELT].map((y,i)=>U.map(a=>i?high(a,y):low(a,y))),...P,[0,1,-.2]);
   if(hi)rib(kg,high,[...L,L[0]],.011,.008,...P,true,3);}
  // ==== the tail over the box: its window, its corners ====
  {const H=hi?soft([[.580,1.245,.05],[.566,1.488,.07],[-.566,1.488,.07],[-.580,1.245,.05]],0,n):[[.58,1.245],[.566,1.488],[-.566,1.488],[-.58,1.245]];
   plate(ctx,{at:hind,out:()=>[0,.3,1],outline:[...U.map(a=>[a,UP[0]]),...UP.slice(1,-1).map(y=>[1,y]),...U.slice().reverse().map(a=>[a,EAVE]),...UP.slice(1,-1).reverse().map(y=>[-1,y])],holes:[H],c:P[0],m:P[1],deep:hi?.030:0,len:pick(.10,.16,.4,9),glass:[...blue,.022]});
   if(hi)rib(kg,hind,[...H,H[0]],.012,.009,...P,false,3);}
  // ==== the roof: a gutter, a broad roll, and in the flat of it one long pane with ribs at both ends ====
  {const top=(x,d)=>1.601+.012*(1-(x/.6)**2)-.010*unit((d-2.9)/.8)-.006*unit((.9-d)/.4),e=pick(8,5,3,1),m=pick(12,7,3,1);
   // (the edge of the roof, once round: points and which way is in)
   const rim=[...U.map(a=>{const p=high(a,EAVE);return [p[0],p[2]-dz(0)];}),...K(m,lead(EAVE)+.02,last(EAVE)-.02).map(d=>[UPPER(EAVE),d]),...U.slice().reverse().map(a=>{const p=hind(a,EAVE);return [p[0],p[2]-dz(0)];}),...K(m,last(EAVE)-.02,lead(EAVE)+.02).map(d=>[-UPPER(EAVE),d])];
   const M=(lead(EAVE)+last(EAVE))/2,W=.085,into=rim.map(([x,d])=>[-x*W/UPPER(EAVE),-(d-M)*W*1.15/(last(EAVE)-M+.08)]);
   face(range(e,q=>{const w=q*Math.PI/2;return [...rim,rim[0]].map((p,i)=>{const o=into[i%rim.length],k=-.06+1.06*(1-Math.cos(w)),x=p[0]+o[0]*k,d=p[1]+o[1]*k;return z([x,mix(EAVE-.004,top(x,d),Math.sin(w)**1.1),d]);});}),...P,[0,1,0]);
   const inner=rim.map((p,i)=>[p[0]+into[i][0],p[1]+into[i][1]]),at=(d,x,l)=>[x,top(x,d)+l,dz(d)],hole=soft([[SKY[0],-SKY[2]],[SKY[1],-SKY[2]],[SKY[1],SKY[2]],[SKY[0],SKY[2]]],.11,hi?n+1:1);
   plate(ctx,{at,out:()=>[0,1,0],outline:inner.map(([x,d])=>[d,x]),holes:[hole],c:P[0],m:P[1],deep:hi?.030:0,len:pick(.20,.30,.7,9),glass:[...blue,.014]});
   if(hi){rib(kg,at,[...hole,hole[0]],.014,.007,...P,false,3);const k=pick(15,15,9,0);for(const [a,b] of [[SKY[0]+.035,1.010],[2.640,3.345]]){face([a,b].map(d=>[-.415,.415].map(x=>at(d,x,-.011))),...ribbed,[0,1,0]);for(let j=0;j<k;j++){const x=mix(-.400,.400,j/(k-1));rib(kg,(d,x,l)=>at(d,x,l-.011),[[a,x],[b,x]],.0085,.010,...ribbed,false,2);}}}
   // the gutter
   if(hi)g.tube([...rim,rim[0]].map(([x,d],i)=>{const o=into[i%rim.length];return z([x-o[0]*.05,EAVE,d-o[1]*.05]);}),.0105,.0085,{sides:pick(6,4,3,3),c:P[0],m:P[1],up:[0,1,0]});}

  // ==== the tail of the box: one flat plate, cut out over the engine; lamps and a lid only pressed into it ====
  {const c=.435,y1=.775,L=hi?[[-WIDE+.03,.463],[-c-.015,.463],...soft([[-c,y1-.05],[-c+.015,y1]],.02,n),[0,y1],...soft([[c-.015,y1],[c,y1-.05]],.02,n),[c+.015,.463],[WIDE-.03,.463],[WIDE-.03,BOX-.002],[0,BOX-.002],[-WIDE+.03,BOX-.002]]:[[-WIDE+.03,.463],[-c,.463],[-c,y1],[0,y1],[c,y1],[c,.463],[WIDE-.03,.463],[WIDE-.03,BOX],[0,BOX],[-WIDE+.03,BOX]];
   plate(ctx,{at:stern,out:()=>[0,0,1],outline:L,c:P[0],m:P[1],len:len*1.5});
   face([END+.002,3.735].map(d=>[-.86,-.66,0,.66,.86].map(x=>z([x,BOX-.0005,d]))),...P,[0,1,0]);
   if(hi){const ring=(x0,x1,y0,y1,r,w=.011)=>{const Q=R(x0,x1,y0,y1,r);rib(kg,stern,[...Q,Q[0]],w,.010,...P,false,3);return Q;};
    rib(kg,stern,[[-.85,BOX-.040],[.85,BOX-.040]],.010,.006,...P,true,3);ring(-.425,.425,.785,.915,.016);
    twin(()=>{ring(.672,.800,.560,1.010,.062,.013);ring(.452,.585,.752,.850,.045);ring(.462,.585,.545,.718,.045);
     for(const [x0,x1,y0,y1] of [[.690,.782,.590,.980],[.476,.562,.775,.827],[.484,.564,.570,.694]])face([y0,y1].map(y=>[x0,x1].map(x=>stern(x,y,.0015))),press,PAINT,[0,0,1]);});}
   // (a red spark in the corner lamps, so that the brake lights of the game have a place)
   twin(()=>face([.598,.620].map(y=>[.720,.752].map(x=>stern(x,y,.003))),...ruby,[0,0,1]));
   face([.34,.79].map(y=>[-.52,.52].map(x=>z([x,y,3.74]))),...deep,[0,0,1]);face([3.74,END-.01].map(d=>[-.45,.45].map(x=>z([x,.782,d]))),...deep,[0,-1,0]);
   twin(()=>face([.40,.78].map(y=>[3.74,END-.005].map(d=>z([.455,y,d]))),...deep,[-1,0,0]));}
  // ---- the engine, cast in one with the floor: a round case with ribs, a pot on either side, two flared pipes, half a bumper on each side ----
  form(0,[[3.72,.34,.34,.66],[3.90,.36,.35,.69],[3.955,.30,.38,.66],[3.975,.20,.42,.62]],...bright,{e:3,seg:22});
  if(hi){for(const x of [-.105,-.050,0,.050,.105])form(x,[[3.90,.026,.37,.72],[3.985,.026,.38,.70],[3.998,.018,.44,.64]],...bright,{e:5,seg:10});drum([0,.440,3.985],'z',[[.0005,.020],[.060,.016],[.078,.004],[.080,-.05]],...bright,pick(18,12,7,5));
   twin(()=>{form(.255,[[3.74,.12,.44,.60],[3.93,.13,.43,.61],[3.955,.09,.46,.58]],...bright,{e:4,seg:16});form(.345,[[3.80,.05,.46,.57],[3.92,.05,.46,.57]],...zinc,{e:4,seg:10});
    for(const y of [.475,.515,.555])form(.255,[[3.80,.15,y-.008,y+.008],[3.95,.15,y-.008,y+.008]],...zinc,{e:6,seg:8});
    const pipe=(profile,finish)=>drum([.262,.395,3.98],'z',profile,...finish,pick(26,16,8,5));
    pipe([[.0005,.077],[.024,.0775],[.034,.080]],bright);// (solid castings on the original, hardly dished)
    pipe([[.034,.080],[.038,.087],[.046,.089],[.052,.086],[.054,.080],[.051,.072],[.036,.010],[.032,-.20]],bright);});}
  twin(()=>{const sec=hi?[[-.085,0],[-.078,.040],[-.050,.056],[.050,.056],[.078,.040],[.085,0]]:[[-.085,0],[0,.056],[.085,0]];
   face((hi?[.452,.462,.480,.640,.770,.795,.806]:[.46,.80]).map((x,i,l)=>sec.map(([v,q])=>{const k=i===0||i===l.length-1?.25:i===1||i===l.length-2?.72:1;return z([x,.400+v*mix(.72,1,k),END+.030+q*k]);})),...bright,[0,0,1]);slab([.46,.80,.325,.470,3.78,END+.034],...bright,.02);});

  // ==== what is on the face: round lamps in rings and a row of slots, all in the paint; the plated bumper that folds round the corners ====
  twin(()=>{const q=(r,l,c,y)=>range(pick(24,16,10,6),a=>prow(.512+r*Math.cos(a*2*Math.PI),.705+r*Math.sin(a*2*Math.PI),l));
   face([[.104,.001],[.101,.008],[.096,.015],[.091,.018],[.085,.016],[.081,.011],[.078,.004]].map(([r,l])=>q(r,l)),...P,[0,0,-1]);face([[.078,.004],[.071,.012],[.061,.017],[.045,.022],[.023,.025],[.0005,.026]].map(([r,l])=>q(r,l)),...P,[0,0,-1]);
   if(hi){const k=pick(8,8,5,0);for(let j=0;j<k;j++){const x=(j+.5)*.325/k,y=.985+.018*(1-(x/.33)**2);rib(kg,(u,v,l)=>prow(u,v,l),[[x,y-.036],[x,y+.036]],.0105,.011,...P,true,3);if(close)face([y-.034,y+.034].map(v=>[x+.0105,x+.030].map(u=>prow(u,v,.0015))),...shut,[0,0,-1]);}
    rib(kg,prow,K(pick(12,8,4,2),0,.66).map(x=>[x,1.062+.004*Math.cos(x*3)]),.0075,.005,...P,false,3);}});
  {const S=hi?[[.492,-.006],[.486,.050],[.470,.062],[.388,.062],[.366,.050],[.356,-.006]]:[[.492,-.006],[.424,.062],[.356,-.006]],wide=.765,path=[...K(pick(18,11,5,3),0,1).map(a=>{const s=Math.sin(a*Math.PI/2);return [wide*s,NOSE(.45)+.125*round(s,3),s];})];
   twin(()=>{face(path.map(([x,d,s])=>S.map(([y,l])=>{const q=unit((s-.84)/.16);return z([x+(l>0?l*q*.35:-.02*q),y,d-l*(1-q)]);})),...bright,[0,0,-1]);
    face(K(pick(4,3,1,1),0,1).map(a=>S.map(([y,l])=>z([wide+mix(l>0?l*.35:-.02,-.02,a**6),mix(y,.424,.10*a**6),NOSE(.45)+.125+a*.165]))),...bright,[1,0,0]);
for(const [y,n] of [[.486,1],[.358,-1]])face([0,1].map(k=>path.map(([x,d])=>z([Math.max(0,x-.012*(1-k)),y,k?.345:d+.006]))),...zinc,[0,n,0]);});}

  // ==== underneath: the bright floor, its shoulders between the wheels, the weight hung under it ====
  slab([-.50,.50,.300,.405,.34,3.80],...zinc,.012);slab([-.80,.80,.285,.330,1.42,2.62],...zinc,.012);form(0,[[1.560,1.18,.110,.30],[1.590,1.26,.096,.30],[2.370,1.26,.096,.30],[2.400,1.18,.110,.30]],...zinc,{e:12,seg:18});
  for(const d of [AXLE,REAR])rod([[-.72,.345,d],[.72,.345,d]],.030,...zinc,pick(10,8,5,4));

  // ==== inside, one dark moulding: a dash, a bench in front, a wall behind it, a low bench and a floor behind, as they show through the roof ====
  const FL=.800;face([.26,STEP+.02].map(d=>[-1,0,1].map(s=>z([s*.700,FL,d]))),...floor,[0,1,0]);face([STEP-.02,2.55,3.80].map(d=>[-1,0,1].map(s=>z([s*.680,.93,d]))),...floor,[0,1,0]);
  twin(()=>{face([FL,1.185].map(y=>[.34,STEP].map(d=>z([.690,y,d]))),...dark,[-1,0,0]);face([.93,1.190].map(y=>[STEP,2.6,3.76].map(d=>z([.685,y,d]))),...dark,[-1,0,0]);});
  face([.90,1.215].map(y=>[-.67,.67].map(x=>z([x,y,3.74]))),...dark,[0,0,-1]);
  form(0,[[.300,1.06,.98,1.120],[.350,1.22,.94,1.135],[.500,1.30,.94,1.130],[.540,1.28,.97,1.100]],...dark,{e:6,seg:18});
  form(0,[[.930,1.24,FL,FL+.17],[.965,1.32,FL,FL+.215],[1.170,1.32,FL,FL+.190],[1.190,1.28,FL,FL+.17]],...dark,{e:7,seg:16});form(0,[[1.155,1.24,FL,1.330],[1.190,1.32,FL,1.372],[1.255,1.32,FL,1.372],[1.290,1.26,FL,1.330]],...dark,{e:8,seg:16});
  slab([-.66,.66,.93,1.020,1.52,2.00],...dark,.02);slab([-.66,.66,.93,1.215,2.00,2.13],...dark,.02);slab([-.34,.34,.93,1.030,2.50,3.70],...dark,.02);
  if(close)for(const x of [-.33,0,.33])g.tube([[x,FL+.222,.98],[x,FL+.206,1.14]].map(z),.006,.004,{sides:4,c:floor[0],m:floor[1],up:[0,1,0]});
  steer([-.340,1.145,.680],[0,.80,.60],.150,...dark,{thick:.012});

  // ==== the boards: one long blade each, from its tip behind the front wheel up through the box to its round tail; grooves where it leaves the box, a raked fin outside ====
  const T0=[.805,.520,1.120],T1=[.752,1.395,3.985],S=Math.hypot(...T1.map((v,i)=>v-T0[i])),e1=T1.map((v,i)=>(v-T0[i])/S),e2=(()=>{const a=[-.14,.96,0],k=a.reduce((s,v,i)=>s+v*e1[i],0),q=a.map((v,i)=>v-k*e1[i]),l=Math.hypot(...q);return q.map(v=>v/l);})(),e3=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]].map(v=>-v),o3=e3[0]<0?e3.map(v=>-v):e3;
  const blade=flow([[0,.004],[.006,.036],[.022,.078],[.055,.120],[.118,.168],[.25,.225],[.45,.262],[.65,.268],[.78,.245],[.87,.205],[.925,.165],[.965,.115],[.988,.066],[1,.004]]),thick=flow([[0,.008],[.03,.034],[.12,.056],[.3,.050],[.5,.046],[.9,.036],[1,.012]]);
  const at=(s,u,h)=>z([0,1,2].map(j=>T0[j]+e1[j]*s*S+e2[j]*u+o3[j]*h));
  const surf=c=>{const Q=hero?[0,.006,.014,.026,.045,.075,.118,.16,.25,.36,.48,.60,.70,.78,.84,.88,.915,.945,.965,.982,.993,1]:close?[0,.01,.03,.07,.13,.3,.5,.7,.82,.90,.95,.98,1]:hi?[0,.03,.12,.5,.8,.93,1]:[0,.12,.7,1];
    const sec=hi?range(pick(20,14,8,4),a=>{const w=a*2*Math.PI,s=Math.sin(w);return [-Math.cos(w),(s>0?1:.62)*Math.sign(s)*Math.abs(s)**.72];}):[[-1,0],[0,1],[1,0],[0,-.6],[-1,0]];
    face(Q.map(s=>sec.map(([u,h])=>at(s,u*blade(s),h*thick(s)))),...c,O);
    if(close)for(let j=0;j<9;j++){const s=.030+j*.0095,w=blade(s);g.tube(range(8,q=>{const u=mix(-.90,.90,q);return at(s,u*w,thick(s)*Math.sqrt(1-u*u)**.72+.001);}),.0045,.0040,{sides:4,c:c[0].map(v=>v*.62),m:c[1],up:[1,0,0]});}
    // Ease both ends of the moulded fin into the deck. Cross sections
    // narrow at the tip and share a rounded crown across the centreline.
    const E=close?[[.69,.001],[.72,.008],[.76,.030],[.81,.071],[.86,.107],[.91,.138],[.936,.149],[.946,.15],[.954,.144],[.958,.126],[.961,.073],[.966,.025],[.974,.001]]:[[.69,.001],[.80,.063],[.915,.14],[.948,.15],[.959,.11],[.975,.001]];
    const profile=close?[[1.65,-.004],[1.4,0],[1.16,.05],[.94,.26],[.72,.77],[.52,.95],[.28,.99],[0,1]]:[[1.5,-.004],[1,.35],[.68,.92],[0,1]];
    for(const k of [1,-1])face(E.map(([s,h])=>profile.map(([u,v])=>{
     const w=k*u*.017*(.36+.64*Math.min(1,h/.034));
     return at(s,w,thick(s)*(1-(w/blade(s))**2)**.36+(v<0?v:v*h));
    })),...c,e2.map(v=>v*k));
  };
  // (orange on the right, yellow on the left, as on the purple car of the photograph)
  surf(orange);{const a=g.n,b=g.i.length;surf(yellow);for(let i=a;i<g.n;i++){g.v[i*17]*=-1;g.v[i*17+3]*=-1;}for(let i=b;i<g.i.length;i+=3)[g.i[i+1],g.i[i+2]]=[g.i[i+2],g.i[i+1]];}

  redlines(ctx,kit,[1,1],[.72,.016,.020]);ctx.frame=[0,0];
 }};
}
export const pack={shapes:{[key]:packShape},wheels:{[key]:{...pressed}},features,openers:()=>({})};
