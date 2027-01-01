// The Chaparral 2G of 1969 (US, antifreeze, 6256) on a skin of its own, drawn after photographs of the original (roadvintage-skin.js says how):
// tall fenders over a low flat nose with a lip all round its foot, flat door tops, an open black cockpit in a low clear screen, and behind it
// one cover that turns about a pin at its foot: a chamfered front edge, a fairing behind the driver alone, a sunk grating, a deep pocket on
// either side and two sockets that carry the white wing on its posts. Paper numbers as on the original; no badges. What no photograph shows
// (the depth of the pockets, the engine below its trumpets, the floor) is an estimate.
import {lin} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {plate} from './roadvintage-1970-kit.js?v=1';
import {arch,body,bump,curve,mix,oval,pack as cars,poly,range,shape,smooth,unit} from './roadvintage-skin.js?v=2';
const L=3.90,F=.845,R=3.385,PIN=[7,0,.36,3.78],CUT=2.305,SEAM=.478;
const paper=[lin('#f4f0e5'),[K.COLOR,.55,.03,.18]],white=[lin('#e9e5d8'),[K.COLOR,.40,.03,.34]],hide=[lin('#191b1b'),[K.COLOR,.50,.04,.20]];
// Heights: the middle of the nose and the door tops; the crest of the fender, the door top, the shoulder, the deck.
const mid=curve([[0,.392],[.05,.415],[.30,.492],[.56,.568],[.80,.630],[.96,.668],[1.15,.692],[1.4,.690],[1.64,.680],[2.0,.678],[L,.678]],.10);
const fender=curve([[0,.400],[.04,.430],[.09,.485],[.21,.600],[.36,.738],[.53,.858],[.70,.925],[.87,.945],[1.04,.912],[1.21,.842],[1.385,.748],[1.51,.696],[1.64,.680],[2.0,.678],[L,.678]],.10);
const back=poly([[0,0],[2.085,.678],[2.15,.688],[2.205,.710],[2.245,.742],[2.275,.778],[2.285,.786],[CUT,.789],[2.312,.838],[2.43,.857],[2.552,.942],[2.70,.949],[3.10,.936],[3.35,.920],[3.65,.880],[L,.828]]);
const edge=d=>d<2.085?fender(d):back(d),foot=curve([[0,.62],[.2,.54],[.5,.42],[.9,.37],[1.2,.40],[1.5,.46],[L,.46]]);
const crest=curve([[0,.72],[.25,.70],[.85,.69],[1.15,.72],[1.45,.82],[1.65,.872],[2.2,.882],[2.55,.880],[3.1,.868],[3.6,.828],[L,.796]],.10);
const wide=curve([[0,.800],[.10,.845],[.30,.885],[.55,.912],[F,.932],[1.3,.916],[1.6,.902],[2.2,.908],[2.7,.914],[3.1,.916],[3.5,.905],[L,.876]]);
const hem=poly([[0,.335],[.44,.335],[.46,.245],[2.96,.245],[2.97,.300],[3.74,.400],[3.80,.372],[L,.306]]);
const B=body({length:L,crest,hem,fold:foot,share:.42,sides:pick=>pick(18,10,4,2,1),full:[.58,.58],creases:{d:[2.085,2.285,CUT,2.312,2.43,2.552],top:[],side:[]},
 top:(d,x)=>{const e=edge(d),m=d<2.085?mid(d):e;if(e-m<.0005)return e;const s=unit((x-foot(d))/(crest(d)-foot(d)));return mix(m,e,mix(smooth(s),1-(1-s)**2.7,.55));},
 belt:d=>edge(d)-(d<1.75?mix(.050,mix(.235,.036,smooth((d-1.05)/.62)),smooth(d/.34)):mix(.036,.030,unit(d-1.75))),
 // (the wing swells round the rear wheel; the tail leans in to its top)
 flank:(d,y)=>wide(d)-.016*unit((y-SEAM)/.40)*unit((d-1.2)/.4)*(1-unit((d-3.0)/.3))-.085*unit((y-.31)/.52)*unit((d-3.1)/.6)
  +.054*smooth((.660-Math.hypot(d-R,(y-.290)*.96))/.22)*smooth((L-d)/.16),
 warp:(d,x,y)=>(.030+.095*unit((x-.40)/.44)**3)*unit(1-d/.50)**1.5+.030*unit((.70-y)/.40)*unit(1-(L-d)/.25)-.020*unit(1-(L-d)/.25),
 foot:k=>k?.306:.335,bulge:(k,x,y,s)=>k?0:.006*Math.sin(Math.PI*s)});
const cockpit=shape([[.955,-.14],[.957,.02,.02],[1.085,.215],[1.27,.370],[1.50,.470],[1.85,.522],[2.20,.532],[2.462,.532],[2.462,-.14]].map(([d,x,r],i)=>[d,x,r??(i>1&&i<7?.05:0)]));
const slot=shape([[.555,.040],[.555,.360],[.70,.352],[.88,.215],[.915,.095],[.80,.060]].map(([d,x],i)=>[d,x,i>1?.03:.01])),grate=shape([[2.610,-.1],[2.610,.140],[3.085,.140],[3.085,-.1]]),well=shape([[2.590,.655],[2.590,.862],[3.085,.838],[3.085,.655]],.012);
const lamp=oval(.262,.716,.158,.098,{e:2.2,turn:-.05}),panel=shape([[-.3,.806],[.770,.806],[.832,.330],[-.3,.330]],.008),frame=shape([[.185,.392],[.185,.742],[.700,.742],[.725,.392]],.022),glassy=shape([[.238,.446],[.238,.694],[.648,.694],[.665,.446]],.020);
const draw=t=>{
 const {skin,ridge,pick,twin,z,g,grid,face,rod,drum,box,form,hi,close,hero,dull,ink,deep,glass,pan,axle,wheel,moving,G,paint,PAINT,METAL,C}=t,{over,beside}=B,top=f=>p=>f(p[2],p[0]),own=[paint,PAINT],shade=[paint.map(v=>v*.62),PAINT],zinc=[lin('#b9bbb7'),METAL];
 const ribs=p=>{const u=(p[2]-2.63)/.0275;return u>0&&u<16?.010*Math.abs((u%1)*2-1):0;};
 const front={...arch(F,.393,.398,.655,{tag:'archF',roof:(d,x)=>B.top(d,x)-.03}),f:p=>p[1]>.393?Math.hypot(p[2]-F,p[1]-.393)-.398:Math.abs(p[2]-F)-.398};
 skin([
  front,arch(R,.290,.420,.655,{tag:'archR',roof:(d,x)=>B.top(d,x)-.03}),
  {tag:'cockpit',f:top(cockpit),open:true,depth:.085,wall:shade,where:(p,q)=>q.v<1},
  {tag:'slot',f:top(slot),depth:p=>.005+.055*unit(1-(p[2]-.555)/.33),wall:shade,where:(p,q)=>q.v<1,least:0},
  {tag:'grate',f:top(grate),depth:p=>.006+.060*unit((p[2]-2.61)/.475),shift:close?ribs:undefined,wall:shade,where:(p,q)=>q.v<1,least:0},
  {tag:'well',f:top(well),depth:p=>.001+.095*unit((3.085-p[2])/.485)**.8,wall:shade,where:(p,q)=>q.v<1,least:0},
  {tag:'lamp',f:top(lamp),depth:.009,where:(p,q)=>q.v<2,least:1},
  {tag:'tail',patch:2,f:p=>panel(p[0],p[1]),depth:.010,least:1},{tag:'frame',patch:2,from:'tail',f:p=>frame(p[0],p[1]),depth:.024,least:1},{tag:'glassy',patch:2,from:'frame',f:p=>glassy(p[0],p[1]),depth:.014,least:1},
 ],{part:p=>p[2]>3.3?-1:Math.max(CUT+.030*smooth((.80-p[1])/.02)-p[2],SEAM-p[1]),hinge:PIN});
 const O=(d,x,l)=>over(d,x,l),S=(d,y,l)=>beside(d,y,l);
 if(hi){
  // the knife ridge down the middle of the nose, the dark lines of the cover, the seam over the sill
  face([.20,.34,.50,.66,.82,.955].map(d=>{const w=mix(.006,.036,unit((d-.2)/.5))*mix(1,.5,unit((d-.7)/.25)),h=.024*Math.sin(Math.PI*Math.min(.5,(d-.19)/.7));return [[-w,-.004],[0,h],[w,-.004]].map(([x,l])=>{const p=B.at(d,Math.abs(x)/crest(d));return z([x,p[1]+l,p[2]]);});}),...own,[0,1,0]);
  twin(()=>{ridge(S,[[1.255,SEAM-.006],[1.8,SEAM-.006],[2.33,SEAM-.006]],.0075,.0055);ridge(S,[[1.255,SEAM+.004],[1.8,SEAM+.004],[2.335,SEAM+.004]],.0030,-1,ink);ridge(S,[[2.34,SEAM-.012],[2.65,SEAM-.012],[2.955,SEAM-.012]],.0075,.0055);ridge(S,[[2.337,.755],[2.337,.60],[2.337,SEAM]],.0065,-1,ink);ridge(S,[[2.337,SEAM],[2.65,SEAM],[2.955,SEAM]],.0065,-1,ink);});
 }
 // the lip round the foot of the nose: it starts beside a plain chin plate, stands out at the corners and runs back to the wheel
 {const path=curve([[.40,.006],[.60,.010],[.72,.032],[.80,.072],[.855,.130],[.888,.210]],0),P=[...range(pick(9,6,4,2),u=>{const x=mix(.40,.80,u);return [x,path(x)];}),...range(pick(6,4,2,1),u=>{const x=mix(.828,.888,u);return [x,path(x)];}),[.905,.32],[.916,.452]];
  twin(()=>{const rows=P.map(([x,d],i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l],e=i>P.length-3?.5:1;return [[-.060,.362],[-.022,.352],[.000,.338],[.006,.322],[-.004,.296],[-.022,.276],[-.15,.268]].map(([o,y])=>z([x+n[0]*o*e,y-.012*unit((d-.1)/.3),d+n[1]*o*e]));});face(rows,...own,[0,.3,-1]);
   const r=rows[0];face([r.slice(0,4),[r[6],r[6],r[5],r[4]]],...own,[-1,0,0]);const q=rows.at(-1);face([q.slice(0,4),[q[6],q[6],q[5],q[4]]],...own,[0,0,1]);});
  face([[.350,.040],[.335,.034],[.278,.036],[.268,.050],[.264,.20]].map(([y,d])=>range(6,u=>z([mix(-.41,.41,u),y,d]))),...own,[0,0,-1]);}
 // the paper numbers on the flanks of the cover
 const [D,Y,Q]=[2.560,.690,.160];
 moving(PIN,()=>{for(const s of [-1,1]){const at=(x,y,l)=>beside(D-s*x,Y+y,l,s);face(range(pick(40,26,18,14,14),a=>[1,.55,.001].map(k=>z(at(Q*k*Math.cos(a*6.28319),Q*k*Math.sin(a*6.28319),.004)))),...paper,[s,0,0]);if(hi)for(const e of [-.050,.046]){const o=range(pick(18,12,8),a=>[e+.038*Math.cos(Math.PI*(.84-2*a)),-.034+.050*Math.sin(Math.PI*(.84-2*a))]);ridge((x,y,l)=>at(x,y,l+.006),[[e+.027,.082],[e+.006,.078],[e-.016,.056],[e-.032,.022],[e-.037,-.010],...o.slice(1)],.0072,-1,ink,{step:.02});}}});
 // ---- what stands on the cover ----
 moving(PIN,()=>{
  const deck=d=>edge(d);
  // the fairing behind the driver: a steep round-headed front, falling to the rear
  {const X=.320,ring=(d,w,h,k=1)=>range(pick(18,12,7,4),u=>{const a=Math.PI*(1-u),c=Math.cos(a),q=Math.sin(a),b=d<2.56?mix(.880,.944,unit((d-2.47)/.085)):deck(d)-.004;return z([X+k*.116*w*Math.sign(c)*Math.abs(c)**.72,b+k*h*Math.max(0,q)**.72,d]);});
   face([ring(2.486,.93,.196),ring(2.494,1,.207),ring(2.555,1,.150),ring(2.80,.96,.124),ring(3.00,.86,.092),ring(3.20,.62,.050),ring(3.36,.30,.010)],...own,[0,1,0]);face([ring(2.486,.93,.196),ring(2.484,.5,.10),ring(2.484,.01,.001)],...own,[0,0,-1]);}
  // the raised middle behind the grating, its frame, and the low rib ahead of it
  const y=(d,h)=>deck(d)+h;face([[3.088,.058],[3.30,.055],[3.60,.034],[3.84,.001]].map(([d,h])=>[[-.172,-.003],[-.146,h],[0,h+.004*(h>.01)],[.146,h],[.172,-.003]].map(([x,l])=>z([x,y(d,l),d]))),...own,[0,1,0]);
  face([[-.066,3.086],[.058,3.088]].map(([h,d])=>[-.146,0,.146].map(x=>z([x,y(3.088,h),d]))),...shade,[0,0,-1]);
  if(hi)twin(()=>ridge(O,[[2.600,.146],[2.90,.148],[3.090,.150]],.011,.020));
  twin(()=>{
   // sockets, posts, saddles
   const X=.460,W=3.225;drum([X,.90,W],'y',[[.136,-.01],[.131,.05],[.122,.225],[.116,.238],[.100,.243],[.070,.243],[.066,.20],[.0005,.20]],...own,pick(28,18,11,8));
   g.lathe(z([X,1.11,W]),[[.058,0],[.058,.19],[.058,.375]],{axis:'y',segs:pick(20,14,10,8),c:white[0],m:white[1]});
   form(X,[[W-.120,.315,1.492,1.518],[W+.120,.315,1.492,1.518]],...white,{e:9,seg:10});form(X,[[W-.085,.245,1.515,1.590],[W+.110,.245,1.515,1.590]],...white,{e:9,seg:10});
   if(hi)rod([[X,1.598,W+.05],[X,1.606,3.585]],.038,...white,pick(12,8,6));
  });
  // the wing: a top of two planes that meet in a crease, a full belly, a round nose and a sharp tail, and square ends
  {const d0=2.845,c=.755,H=1.570,half=.860,sec=[[1,.056],[.80,.082],[.43,.110],[.20,.090],[.06,.056],[0,.026],[.02,.004],[.12,-.024],[.34,-.045],[.58,-.036],[.80,-.006],[1,.050]].map(([u,h])=>[d0+c*u,H+h]),n=pick(8,5,3,2);
   face(sec.slice(0,3).map(([d,h])=>range(n,u=>z([mix(-half,half,u),h,d]))),...white,[0,1,0]);face(sec.slice(2,8).map(([d,h])=>range(n,u=>z([mix(-half,half,u),h,d]))),...white,[0,0,-1]);face(sec.slice(7).map(([d,h])=>range(n,u=>z([mix(-half,half,u),h,d]))),...white,[0,-1,0]);
   for(const s of [-1,1])face([sec.slice(0,6),[...sec.slice(6)].reverse()].map(r=>r.map(([d,h])=>z([s*half,h,d]))),...white,[s,0,0]);}
  // twin pipes and the plate lamp in the tail, all of the one casting
  if(hi)twin(()=>drum([.066,.640,L-.014],'z',[[.054,-.01],[.053,.030],[.046,.034],[.038,.026],[.034,-.004],[.0005,-.006]],...own,pick(18,12,8)));
  if(hi){const at=(x,y,l)=>z([x,y,L+.016+l]);face(range(pick(24,16,10),u=>{const a=u+.5/pick(24,16,10);return [[1,-.02],[.92,.012],[.74,.012],[.64,-.004],[.001,-.004]].map(([k,l])=>{const c=Math.cos(a*6.28319),s=Math.sin(a*6.28319);return at(.108*k*Math.sign(c)*Math.abs(c)**.5,.376+.036*k*Math.sign(s)*Math.abs(s)**.7,l);});}),...own,[0,0,1]);}
 });
 // ---- what stays: the plate, the axles, the bay ----
 pan([[.10,.60,.262],[.42,.62,.245],[.46,.50,.235],[1.23,.50,.225],[1.26,.870,.228],[2.94,.870,.228],[2.97,.50,.225],[3.70,.50,.240],[3.84,.44,.290]],dull,.030);axle(G.rF,F);axle(G.rR,R);
 twin(()=>{form(.825,[[1.26,.12,.226,.32],[2.94,.12,.226,.32]],...dull,{e:9,seg:8});
  // (the sill and the cast cheeks behind the shoulders, sloping down to it; the inner wings)
  face([[2.325,.765],[2.345,.765],[2.70,.478],[2.95,.478]].map(([d,y])=>[.56,.895].map(x=>z([x,y,d]))),...zinc,[0,1,0]);face([[2.345,.765],[2.70,.478]].map(([d,y])=>[.25,y].map(h=>z([.895,h,d]))),...zinc,[1,0,0]);face([[2.345,.765],[2.70,.478],[2.95,.478]].map(([d,y])=>[.25,y].map(h=>z([.56,h,d]))),...zinc,[-1,0,0]);
  if(hi){const q=range(pick(16,10,6),u=>mix(-1.5,1.62,u));face(q.map(a=>[.50,.610].map(x=>z([x,.30+.385*Math.cos(a),R+.385*Math.sin(a)]))),...zinc,[0,1,0]);face(q.map(a=>[.50,.650].map(x=>z([x,.30+.375*Math.cos(a),R+.375*Math.sin(a)]))),...ink,[0,-1,0]);face(q.map(a=>[1,.02].map(k=>z([.498,.30+.385*k*Math.cos(a),R+.385*k*Math.sin(a)]))),[.030,.031,.032],C(.55,.5,.1),[1,0,0]);}});
 // the bulkhead, the cast V8 with its eight trumpets, the gearbox
 face([.30,.60,.845].map(y=>range(4,u=>z([mix(-.56,.56,u),y,2.478]))),...zinc,[0,0,1]);face([.845,.86].map((y,i)=>range(3,u=>z([mix(-.53,.53,u),.845,i?2.478:2.462]))),...zinc,[0,1,0]);
 form(0,[[2.48,.74,.25,.60],[2.60,.74,.25,.60],[3.12,.66,.25,.58],[3.20,.52,.25,.50]],...zinc,{e:8,seg:14});form(0,[[2.56,.34,.56,.735],[3.10,.34,.56,.735]],...zinc,{e:9,seg:12});
 twin(()=>{form(.285,[[2.56,.16,.56,.680],[3.08,.16,.56,.680]],...zinc,{e:5,seg:12});if(hi){for(let j=0;j<4;j++){drum([.085,.735,2.64+j*.125],'y',[[.040,-.02],[.036,.05],[.044,.088],[.034,.088],[.028,.055],[.0005,.05]],...zinc,pick(14,9,6));if(close){box(.285,.690,2.63+j*.125,.060,.035,.060,...zinc);rod([[.34,.55,2.63+j*.125],[.43,.46,2.70+j*.10]],.026,...zinc,7);}}rod([[.43,.46,2.64],[.43,.44,3.15],[.36,.40,3.55]],.038,...zinc,pick(10,8,5));}});
 form(0,[[3.18,.36,.26,.50],[3.45,.38,.26,.50],[3.70,.26,.29,.44]],...zinc,{e:4,seg:14});if(hi)rod([[0,.36,3.60],[0,.36,3.76]],.06,...zinc,pick(12,8,6));
 // ---- the cockpit: one black moulding, ribbed seats, the wheel on the right ----
 box(0,.345,1.72,1.02,.04,1.46,...hide);face([.345,.60,.840,.868].map((y,i)=>range(5,u=>z([mix(-.525,.525,u),y,2.455+.006*(i>2)]))),...hide,[0,0,-1]);
 twin(()=>{face([[1.08,.20],[1.27,.358],[1.50,.458],[1.85,.508],[2.20,.518],[2.455,.518]].map(([d,x])=>[.345,mid(d)-.012].map(y=>z([x,y,d]))),...hide,[-1,0,0]);
  const x=.255;form(x,[[1.60,.44,.36,.430],[1.84,.45,.36,.455],[2.02,.45,.36,.50],[2.12,.45,.37,.60],[2.26,.44,.38,.735],[2.38,.43,.40,.80],[2.43,.42,.42,.80]],...hide,{e:6,seg:16});
  if(close)for(let j=0;j<6;j++){const u=j/5,d=mix(1.99,2.34,u),y=mix(.495,.792,smooth(u*.85+.08));rod([[x-.185,y,d],[x+.185,y,d]],.016,...hide,6);}});
 face([[1.00,.640],[1.20,.680],[1.42,.700],[1.50,.690],[1.53,.600],[1.53,.40]].map(([d,y])=>range(8,u=>{const x=mix(-1,1,u),w=Math.max(.02,poly([[.955,0],[1.085,.20],[1.27,.355],[1.50,.455],[1.6,.47]])(d));return z([x*w,y-.02*x*x,d]);})),...hide,[0,1,-.1]);
 wheel([.245,.690,1.655],.112,hide,{lean:.95,tube:.013});if(close)rod([[.245,.60,1.50],[.245,.690,1.655]],.016,...hide,7);
 // the clear screen: a drop-shaped bubble with tall sides, cut away over the seats and further still ahead of the driver
 {const half=curve([[.962,.012],[1.085,.205],[1.27,.358],[1.50,.458],[1.85,.508],[2.255,.520]],0),rise=curve([[.962,.006],[1.15,.095],[1.40,.195],[1.62,.255],[1.77,.274],[2.255,.262]],.06);
  const at=(s,d,l=0)=>{const c=half(d),a=s*Math.PI/2,x=Math.sin(a),y=Math.cos(a);return z([(c+l)*Math.sign(x)*Math.abs(x)**.50,mid(d)-.010+(rise(d)+l)*Math.max(0,y)**.42,d]);};
  const rim=[[.90,2.250],[.66,2.245],[.60,2.10],[.58,1.80],[.55,1.62],[.46,1.525],[.28,1.495],[.14,1.520],[.06,1.600],[-.01,1.700],[-.12,1.760],[-.35,1.790],[-.55,1.84],[-.62,1.96],[-.66,2.245],[-.90,2.250]];
  const ds=range(pick(14,10,5,3),u=>mix(.964,2.25,u)),[c,m]=glass('#4b5351',.93);
  plate({g},{at,out:p=>[p[0],.4,0],outline:[...ds.map(d=>[.985,d]),...rim,...[...ds].reverse().map(d=>[-.985,d])],c,m,deep:0,len:pick(.10,.14,.30,.6)});
  if(close)g.tube(rim.map(([s,d])=>at(s,d)),.0065,.0065,{sides:5,c,m});}
};
const car={B,draw,shape:{front:F,length:L,rhd:true,sill:.245,seat:1.95,trimming:['#191b1b','#131415',true],eye:.24,low:.2,
 body:[[0,.392,.40,.80],[.5,.55,.86,.91],[F,.64,.945,.93],[2,.678,.68,.90],[3.3,.925,.925,.94],[L,.828,.828,.876]],
 cabin:{a:1.17,b:1.50,c:2.30,d:2.46,base:.52,roof:.42,door:2.16,quarter:2.3,solo:true,open:{opaqueCowl:true},low:.10}},wheel:{}};
export const pack=cars({'vintage-6256-us-antifreeze':car});
