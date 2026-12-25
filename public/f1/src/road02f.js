// Mutt Mobile, a club car of 2002 and a casting of 1971 come back: a dog catcher's hot rod. Two prongs of a nose with a louvred lid between them,
// an open engine as wide as the car, a round bite out of each side for the seat, a curled black hood over a pen with bars across its back. The
// hood tips up about the tail. From photographs of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [d, value] points.
const flow=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=unit((d-a[0])/h);return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};


// Distances run back from the tips of the nose. Axles; the mill's bay; the round opening [distance, height, radius]; the tail; the pin.
const A=.910,Z=A+2.290,BAY=[1.480,1.965],BITE=[2.476,1.080,.340],TAIL=3.900,RIM=.945,PIN=[.960,3.870];
const net=rows=>{const n=rows[0][1].length,f=range(n-1,t=>[0,1].map(k=>flow(rows.map(([d,p])=>[d,p[Math.round(t*(n-1))][k]]))));return d=>f.map(q=>q.map(h=>h(d)));};
const along=(row,u)=>[0,1].map(k=>flow(row.map((p,i)=>[i/(row.length-1),p[k]]))(u));
// One prong with the wing behind it: [distance, [x, y] from its inner foot over the crest to its outer edge].
const WING=net([
 [0,[[.440,.575],[.462,.590],[.520,.600],[.580,.600],[.640,.594],[.688,.582],[.700,.562]]],
 [.050,[[.412,.575],[.424,.630],[.480,.652],[.570,.656],[.655,.648],[.712,.618],[.722,.558]]],
 [.120,[[.362,.590],[.384,.675],[.450,.700],[.560,.705],[.672,.692],[.730,.645],[.742,.554]]],
 [.260,[[.338,.735],[.366,.758],[.440,.770],[.560,.766],[.680,.750],[.746,.690],[.758,.550]]],
 [.450,[[.340,.808],[.366,.812],[.440,.808],[.560,.804],[.682,.784],[.756,.705],[.768,.550]]],
 [.660,[[.340,.826],[.366,.832],[.440,.850],[.560,.872],[.684,.842],[.762,.755],[.776,.550]]],
 [A,[[.340,.842],[.366,.854],[.436,.898],[.560,.944],[.686,.900],[.768,.800],[.786,.550]]],
 [1.160,[[.340,.854],[.366,.860],[.440,.880],[.560,.902],[.686,.866],[.762,.775],[.780,.550]]],
 [BAY[0],[[.340,.862],[.366,.862],[.440,.863],[.560,.862],[.690,.846],[.756,.770],[.770,.530]]]]);
const LID=flow([[.110,.790],[.260,.806],[.500,.820],[1.000,.844],[BAY[0],.862]]);
const bow=(d,c,r,y,floor)=>{const q=r*r-(d-c)**2;return q>0?Math.max(floor,y+Math.sqrt(q)):floor;};
const wing=(d,u)=>{const r=WING(d),e=bow(d,A,.385,.330,r[6][1]);let a=.60,b=1;if(e<=r[6][1]+1e-6)a=1;else for(let k=0;k<18;k++){const m=(a+b)/2;if(along(r,m)[1]>e)a=m;else b=m;}return along(r,u<.60?u:.60+(u-.60)/.40*(a-.60));};
// The top of the flank: a rise to the scuttle, the round bite, the rim of the pen behind it.
const TOP=d=>{const y=d<2.200?mix(.852,.918,smooth((d-BAY[1])/.215)):RIM,[c,h,r]=BITE;return Math.abs(d-c)<r?Math.min(y,h-Math.sqrt(r*r-(d-c)**2)):y;};
// The hood from the side: its upper line from the lip over the seat to the tail and down the raked end; its lower line round the bite.
const ROOF=flow([[2.112,1.272],[2.170,1.348],[2.280,1.436],[2.430,1.504],[2.590,1.530],[2.780,1.516],[2.960,1.480],[3.130,1.462],[3.320,1.480],[3.520,1.536],[3.680,1.592]]);

export const SHAPES02F={
 muttmobile:{
  // (the skin of the shared body is dropped again in features02f: every panel of this one is its own)
  front:A,length:TAIL,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.39,
  shoulder:[.030,.025],sill:.420,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.620,.610,.560],[.60,.830,.820,.700],[2.00,.860,.850,.690],[TAIL,.940,.930,.680]],
  nose:[[.54,.01],[.58,0],[.64,.004]],tail:[[.52,.01],[.70,0],[.94,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[2.020,.86],top:[2.040,.92,1.10],bow:0,bare:true},a:1.980,b:2.260,c:3.400,d:3.700,base:.600,roof:.560,door:2.900,quarter:3.50,frit:.5},
  seat:2.560,trimming:['#1a1b1e','#2c2e33'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.420),floor:()=>.420,
 },
};
export const WHEELS02F={
 // five plated wedges, dark between them, deep in a black tyre
 muttmobile:{polished:true,count:5,width:.0420,lip:.026,twist:0,dish:.026,taper:[.40,.70,1.15,1.70],caliper:'#1c1d20',cap:'#c8ccd0'},
};

export function features02f(kit){
 const {C,GLASS,LIGHT,CHROME,METAL,glass,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.52,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50),cast=C(.32,.85,.30);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],alloy=[[.52,.53,.55],cast],chrome=[steel,CHROME],coat=[[.78,.76,.70],C(.40,.02,.20)];
 return {
 muttmobile(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t)),raw=p=>[p[0],p[1],p[2]-dz(0)];
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub,c,m});
  // A smooth tube of changing thickness through points [x, y, d, r].
  const limb=(pts,c,m,n=pick(14,9,6,4),k=pick(4,3,1,1))=>{
   const l=pts.length-1,cat=(i,t)=>{const [p,q,r,s]=[pts[Math.max(0,i-1)],pts[i],pts[i+1],pts[Math.min(l,i+2)]];return q.map((_,j)=>.5*(2*q[j]+(r[j]-p[j])*t+(2*p[j]-5*q[j]+4*r[j]-s[j])*t*t+(3*q[j]-p[j]-3*r[j]+s[j])*t**3));};
   const run=[...Array.from({length:l*k},(_,i)=>cat(Math.floor(i/k),i%k/k)),pts[l]];
   grid(g,run.map((p,i)=>{const a=run[Math.max(0,i-1)],b=run[Math.min(run.length-1,i+1)],at=turned(z(p),[b[0]-a[0],b[1]-a[1],b[2]-a[2]]);return range(n,t=>at(Math.max(.0005,p[3]),0,t*2*Math.PI));}),c,m,false);
  };

  const us=K(pick(22,13,8,5),0,1);

  // ==== the cast pan with its two pipes a side, the axles, the prow of bare metal under the nose ====
  form(0,[[.060,1.100,.440,.530],[.090,1.360,.415,.548],[.480,1.420,.385,.548],[.510,1.380,.395,.540]],...alloy,{e:6,seg:22});
  form(0,[[.500,.960,.330,.520],[1.300,.960,.300,.500]],coal,satin,{e:6});
  form(0,[[1.290,1.360,.300,.480],[1.310,1.420,.285,.505],[2.690,1.420,.285,.505],[2.720,1.360,.300,.490]],...alloy,{e:7,seg:22});
  form(0,[[2.700,.900,.320,.500],[3.820,.900,.420,.520]],coal,satin,{e:6});
  twin(()=>{
   for(const [y,r] of [[.440,.034],[.360,.034]])limb([[.640,.530,1.500,r*.9],[.700,.480,1.560,r],[.716,y,1.700,r],[.716,y,2.000,r],[.716,y,2.520,r]],...bright,pick(12,8,5,4),pick(4,3,2,1));
   form(.712,[[2.500,.040,.300,.490],[2.515,.066,.290,.500],[2.680,.066,.290,.500],[2.695,.040,.300,.490]],...bright,{e:5,seg:12});
   if(hi)for(const y of [.350,.400,.450])rod([[.748,y,2.535],[.748,y,2.660]],.0070,deep,satin,5);
   if(hi)drum([.560,G.rF,A],'x',[[.040,-.060],[.115,-.055],[.125,-.030],[.114,0],[.040,.02]],...bright);
  });
  rod([[-.660,G.rF,A],[.660,G.rF,A]],.030,...bright,pick(10,7,5,4));rod([[-.66,G.rR,Z],[.66,G.rR,Z]],.044,coal,gloss,pick(12,8,5,4));
  drum([0,G.rR,Z],'z',[[.0005,-.170],[.060,-.170],[.080,-.110],[.115,-.070],[.115,.060],[.090,.100],[.0005,.110]],...bright);

  // ==== the nose: a flat lid with two rows of raised louvres, a prong and a wing either side, a plated block between the tips ====
  {const ds=K(pick(12,8,4,2),.110,BAY[0]);
   face(ds.map(d=>[-1,-.6,0,.6,1].map(t=>z([t*.341,LID(d)+.006*(1-t*t),d]))),...P,U);
   face([0,1].map(k=>[-1,0,1].map(t=>z([t*.341,mix(LID(.11),.590,k),.110+.020*k]))),...P,F);
   twin(()=>face(K(pick(6,4,3,2),.110,.900).map(d=>[0,1].map(k=>z([.341,mix(LID(d),.560,k),d]))),...P,O));
   if(hi)twin(()=>rod(K(pick(12,8,4,2),.110,BAY[0]).map(d=>[.341,LID(d)-.001,d]),.0055,shut,satin,5));
   if(hi)twin(()=>{for(let j=0;j<pick(8,8,8,0);j++){const d=.250+j*.140;for(const x of [.125]){const y=LID(d)+.004;
    face([[-.036,0],[-.030,.020],[.010,.024],[.036,.002]].map(([o,h])=>[[-.068,0],[-.056,1],[.056,1],[.068,0]].map(([q,k])=>z([x+q,y+h*k,d+o]))),...P,U);
    if(close)face([0,1].map(k=>[-.050,.050].map(q=>z([x+q,y+.003+.013*k,d-.0365]))),deep,satin,F);}}});
   form(0,[[.022,.300,.660,.770],[.036,.340,.646,.784],[.140,.340,.646,.790],[.160,.300,.660,.780]],...bright,{e:6,seg:18});
   if(hi)for(const y of [.690,.715,.740])rod([[-.130,y,.0205],[.130,y,.0205]],.0055,deep,satin,5);}
  twin(()=>{
   const ds=[...K(pick(5,4,2,1),0,.060),...K(pick(26,16,9,5),.060,BAY[0]).slice(1),...(hi?[A-.3845,A-.374,A-.34,A+.34,A+.374,A+.3845]:[])].sort((a,b)=>a-b);
   face(ds.map(d=>us.map(u=>{const p=wing(d,u);return z([p[0],p[1],d]);})),...P,[.2,1,-.1]);
   // underneath, as far as the wheel; the inner side of the prong
   face(K(pick(8,5,3,2),0,A-.384).map(d=>{const r=WING(d);return [[r[6][0],.552],[mix(r[6][0],r[0][0],.5),.546],[r[0][0],Math.min(.56,r[0][1])]].map(([x,y])=>z([x,y,d]));}),ink,satin,D);
   face(K(pick(8,5,3,2),0,.450).map(d=>{const r=WING(d);return [[r[0][0],r[0][1]],[r[0][0]+.004,.550]].map(([x,y])=>z([x,y,d]));}),...P,I);
   // a rolled flange round the arch, standing off the wing
   const as=K(pick(26,16,8,5),-1.02,1.10);face(as.map(a=>[[.385,-.020],[.385,.016],[.398,.026],[.440,.022],[.462,-.010]].map(([r,o])=>{const y=.330+r*Math.cos(a),d=A+r*Math.sin(a);return z([.784+o-.05*unit((y-.70)/.12)**2,y,d]);})),...P,O);
   face(as.map(a=>[.010,-.280].map(o=>z([.774+o,.330+.392*Math.cos(a),A+.392*Math.sin(a)]))),ink,satin,D);face(as.map(a=>[1,0].map(k=>z([.490,.330+.392*Math.cos(a)*k,A+.392*Math.sin(a)*k]))),ink,satin,O);
   face([.520,.70,.840].map(y=>[.36,.56,.750].map(x=>z([x,y,BAY[0]]))),...P,B);
   // a lamp let into the end of the prong
   {const q=(l,s,n=3)=>K(n,0,1).map(t=>K(n,0,1).map(v=>{const p=along(WING(mix(.030,.105,.5+(t-.5)*s)),.5+(v-.5)*.36*s);return z([p[0],p[1]+l,mix(.030,.105,.5+(t-.5)*s)-l*.8]);}));face(q(.004,1.25),deep,satin,[0,1,-1]);face(q(.0075,.95),[.80,.82,.84],kit.LENS,[0,1,-1]);face(q(.0125,1.02,close?5:hi?2:1),glass,GLASS,[0,1,-1]);}
  });
  face([.300,LID(BAY[0])].map(y=>[-.40,0,.40].map(x=>z([x,y,BAY[0]]))),...P,B);

  // ==== the engine: as wide as the car, four fat pipes over each side, a stepped plate of plumbing on top ====
  {const [a,b]=BAY,D0=a+.020,D1=b-.015;
   form(0,[[D0,1.180,.480,.780],[D0+.02,1.240,.470,.800],[D1-.02,1.240,.470,.800],[D1,1.180,.480,.780]],coal,gloss,{e:7,seg:20});
   twin(()=>{
    for(let j=0;j<4;j++){const d=D0+.066+j*.106;limb([[.500,.800,d,.047],[.610,.842,d,.049],[.708,.800,d,.050],[.744,.700,d,.050],[.746,.600,d,.049],[.730,.510,d,.044]],...bright,pick(14,9,5,4),pick(4,3,2,1));}
    // a finned cover over each bank, a second step inside it, bolts along both
    form(.430,[[D0+.005,.300,.800,.880],[D0+.018,.330,.796,.896],[D1-.018,.330,.796,.896],[D1-.005,.300,.800,.880]],...bright,{e:7,seg:14});
    if(hi)for(let j=0;j<4;j++){const d=D0+.066+j*.106;form(.440,[[d-.030,.240,.890,.914],[d-.024,.260,.890,.922],[d+.024,.260,.890,.922],[d+.030,.240,.890,.914]],...bright,{e:5,seg:10,sub:1});}
    form(.225,[[D0+.030,.200,.880,.968],[D0+.044,.226,.876,.984],[D1-.050,.226,.876,.984],[D1-.036,.200,.880,.968]],...bright,{e:6,seg:14});
    if(hi)for(const d of [D0+.090,D0+.225,D0+.360])drum([.225,.984,d],'y',[[.030,-.006],[.030,.030],[.022,.038],[.0005,.040]],...bright,pick(14,9,6,5));
    // two pipes that run in from the bank and forward to the prow of the plate
    for(const [x,y] of [[.330,.930],[.150,1.010]])limb([[x+.02,y,D1-.080,.018],[x,y+.006,D0+.200,.020],[x*.80,y+.004,D0+.080,.020],[x*.42,.940,D0-.040,.019],[x*.34,.890,D0-.120,.016]],...bright,pick(10,7,4,4),pick(4,3,2,1));
    if(hi)for(let j=0;j<4;j++)drum([.585,.850,D0+.066+j*.106],'y',[[.013,-.010],[.013,.026],[.0005,.028]],...chrome,6);
   });
   form(0,[[D0+.060,.170,.960,1.080],[D0+.075,.200,.950,1.100],[D1-.095,.200,.950,1.100],[D1-.080,.170,.960,1.080]],...bright,{e:5,seg:16});
   if(hi)for(const d of [D0+.140,D0+.280])drum([0,1.098,d],'y',[[.060,-.006],[.064,.020],[.064,.034],[.054,.038],[.048,.012],[.0005,.010]],...bright,pick(20,12,7,5));
   if(hi)for(let j=0;j<pick(5,4,3,0);j++){const d=D0+.085+j*.072;form(0,[[d-.006,.212,.970,1.086],[d+.006,.212,.970,1.086]],...bright,{e:5,seg:12,sub:1});}}

  // ==== the tub: scuttle, flanks with a round bite, a ledge along the foot, the pen's walls ====
  {const [c,h,r]=BITE,cut=(k,s)=>c+s*Math.sqrt(Math.max(0,r*r-(h-k)**2)),ds=[...K(pick(6,4,3,2),BAY[1],cut(.918,-1)),...K(pick(22,14,8,5),0,1).slice(1).map(t=>{const a0=Math.asin((cut(.918,-1)-c)/r),a1=Math.asin((cut(RIM,1)-c)/r);return c+r*Math.sin(mix(a0,a1,t));}),...K(pick(14,9,6,4),cut(RIM,1)+.004,TAIL-.030),...(hi?[Z-.4195,Z-.40,Z+.40,Z+.4195]:[])].sort((p,q)=>p-q);
   const foot=d=>bow(d,Z,.420,G.rR,d>Z?.530:.510),X=(d,y)=>.700+.010*unit((d-2.0)/.8)-.006*unit((y-.7)/.25);
   twin(()=>{
    face(ds.map(d=>K(pick(7,5,3,2),0,1).map(t=>{const y=mix(TOP(d),foot(d),t);return z([X(d,y),y,d]);})),...P,O);
    // its rim is as thick as a thumb, and its inside is black
    face(ds.map(d=>[[0,-.004],[-.006,.004],[-.026,.004],[-.034,-.006]].map(([o,l])=>z([X(d,TOP(d))+o,TOP(d)+l,d]))),...P,U);
    face(ds.map(d=>[TOP(d)-.004,Math.max(.50,foot(d))].map(y=>z([X(d,y)-.034,y,d]))),ink,satin,I);
    // the ledge
    face([BAY[1],2.20,2.50,2.740].map(d=>[[.704,.590],[.760,.572],[.772,.560],[.772,.520],[.760,.508],[.690,.505]].map(([x,y])=>z([x,y,d]))),...P,[1,.6,0]);
    if(hi)rod([[.742,.578,BAY[1]],[.742,.578,2.700]],.0050,...P,5);
    // the hind wing: a hoop of a square section round the wheel
    const as=K(pick(34,20,11,6),-1.27,1.26),sec=[[.696,.560],[.770,.556],[.800,.540],[.812,.512],[.812,.470],[.800,.436],[.790,.424]];
    face(as.map(a=>sec.map(([x,r])=>z([x,G.rR+r*Math.cos(a),Z+r*Math.sin(a)]))),...P,[.5,1,0]);
    face(as.map(a=>[.792,.500].map(x=>z([x,G.rR+.424*Math.cos(a),Z+.424*Math.sin(a)]))),ink,satin,D);face(as.map(a=>[1,0].map(k=>z([.500,G.rR+.424*Math.cos(a)*k,Z+.424*Math.sin(a)*k]))),ink,satin,O);
    for(const [a,n] of [[-1.27,F],[1.26,B]])face([[.690,.690],[.812,.690]].map(([x],i)=>[.560,.424].map(r=>z([x,G.rR+r*Math.cos(a),Z+r*Math.sin(a)]))),...P,[0,-1,0]);
    if(hi)rod(as.map(a=>[.808,G.rR+.436*Math.cos(a),Z+.436*Math.sin(a)]),.0090,...P,pick(7,5,4,4));
   });
   // the scuttle leans up to a black dash; the tail board with its pressed ribs
   face(K(4,BAY[1],2.105).map(d=>[-1,-.5,0,.5,1].map(t=>z([t*.702,TOP(d)+.012*(1-t*t),d]))),...P,U);face([0,1].map(k=>[-1,0,1].map(t=>z([t*.702,mix(TOP(BAY[1])+.012*(1-t*t),.500,k),BAY[1]]))),...P,F);
   form(0,[[2.095,1.300,.700,.892],[2.108,1.350,.690,.908],[2.150,1.344,.690,.914],[2.196,1.340,.690,.910],[2.216,1.300,.700,.890]],ink,satin,{e:7,seg:20});
   if(hi)for(const x of [-.420,-.320,-.220])drum([x,.830,2.216],'z',[[.0005,.002],[.030,.004],[.032,.010],[.037,.010],[.037,-.01]],...bright,pick(14,9,6,5));
   const back=y=>TAIL-.028*unit((y-.53)/.42);
   face(K(pick(5,4,2,1),RIM,.530).map(y=>[-1,-.97,-.5,0,.5,.97,1].map(t=>z([t*.706,y,back(y)-.012*(Math.abs(t)===1?1:0)]))),...P,B);
   face([0,1].map(k=>[-1,1].map(t=>z([t*.690,RIM+.002,back(RIM)-.040*k]))),...P,U);face([.52,RIM].map(y=>[-1,1].map(t=>z([t*.680,y,back(y)-.040]))),ink,satin,F);
   if(hi)for(const x of [-.560,-.340,-.115,.115,.340,.560])face([.575,.590,.880,.900].map((y,i)=>[[-.016,.0005],[-.009,.010],[.009,.010],[.016,.0005]].map(([o,l])=>z([x+o,y,back(y)+(i%3?l:.0005)]))),...P,B);
   twin(()=>{drum([.520,.545,TAIL-.005],'z',[[.030,-.03],[.040,.0],[.042,.016],[.036,.022]],...chrome,pick(18,11,7,5));drum([.520,.545,TAIL-.005],'z',[[.036,.018],[.022,.028],[.0005,.032]],scarlet,LIGHT,pick(18,11,7,5));});}

  // ==== inside: one slatted seat that follows the round of the bite, a bar of a wheel on a stalk, two passengers in the pen ====
  face([2.180,2.75,2.800,TAIL-.040].map((d,i)=>[-1,0,1].map(s=>z([s*.660,i>1?.570:.500,d]))),ink,plain,U);
  {const [c,h,r]=BITE,q=r+.016,a=[-.62,1.62],pt=(t,o)=>{const e=mix(a[0],a[1],t);return [h-(q+o)*Math.cos(e),c+(q+o)*Math.sin(e)];};
   for(const s of [-1,1])face(K(pick(20,12,7,4),0,1).map(t=>[[.026,0],[.034,-.030],[.240,-.030],[.440,-.030],[.610,-.030],[.620,0]].map(([x,o])=>{const [y,d]=pt(t,o);return z([s*x,y,d]);})),[.020,.021,.024],hide,[0,1,-.4]);
   if(hi)for(let j=0;j<pick(12,9,6,0);j++){const [y,d]=pt(.06+j*.88/pick(11,8,5,1),-.034);for(const s of [-1,1])rod([[s*.050,y,d],[s*.590,y,d]],.0130,[.026,.027,.030],hide,pick(7,5,4,4));}
   face([0,1].map(k=>[-.640,0,.640].map(x=>{const [y,d]=pt(1,.004);return z([x,k?.560:y,d+.004]);})),ink,satin,B);}
  {const o=[-.300,.930,2.262],ax=[0,.62,.785],at=turned(z(o),ax),v=g.n,R=.135;
   spin(g,(r,_,a)=>at(R+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),ink,gloss);
   if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(R,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   rod([[-.300,.926,2.258],[-.300,.840,2.190]],.014,...bright,pick(8,6,4,4));}
  // (each dog: body, chest, neck, head with a muzzle, ears, forelegs, a tail)
  if(hi)for(const [x,d0,k] of [[-.270,3.300,1],[.290,3.180,.86]]){const y=.570,q=(o,dd,h,r)=>[x+o*k,y+h*k,d0+dd*k,r*k],n=pick(14,9,6,4);
   limb([q(0,-.26,.06,.020),q(0,-.20,.13,.100),q(0,-.06,.17,.118),q(0,.10,.25,.110),q(0,.18,.36,.086),q(0,.21,.47,.066),q(0,.20,.55,.040)],...coat,n,pick(4,3,2,1));
   limb([q(0,.10,.60,.030),q(0,.15,.59,.086),q(0,.24,.57,.084),q(0,.32,.53,.052),q(0,.40,.51,.044),q(0,.435,.51,.012)],...coat,n,pick(4,3,2,1));
   if(close)drum([x,y+.525*k,d0+.436*k],'z',[[.018*k,-.01],[.014*k,.008],[.0005,.010]],ink,gloss,8);
   for(const s of [-1,1]){limb([q(s*.060,.16,.64,.016),q(s*.100,.17,.60,.030),q(s*.112,.18,.50,.034),q(s*.104,.19,.42,.014)],...coat,pick(8,6,4,4),pick(3,2,1,1));limb([q(s*.060,.18,.26,.044),q(s*.064,.21,.12,.030),q(s*.064,.23,.02,.030),q(s*.064,.28,.015,.018)],...coat,pick(8,6,4,4),pick(3,2,1,1));
    if(close)drum([x+s*.046*k,y+.600*k,d0+.300*k],'z',[[.013*k,-.012],[.011*k,.002],[.0005,.005]],ink,gloss,7);}
   limb([q(0,-.24,.08,.026),q(.05,-.33,.10,.022),q(.12,-.38,.18,.012)],...coat,pick(8,6,4,4),pick(3,2,1,1));}

  const mark=g.n;
  // ==== the hood tips up about the tail: a curled roof on two sides, bars across its open end ====
  {const [c,h,r]=BITE,W=.692,e1=3.680,m=pick(22,14,8,5),m2=pick(7,5,3,2);
   // the lower line round the bite, from the lip over the top and down to the rim; then along the rim to the tail
   const a0=Math.atan2(2.150-c,1.196-h),a1=Math.PI-Math.asin(Math.sqrt(r*r-(h-RIM)**2)/r),low=t=>{const a=mix(a0,a1,t);return [c+r*Math.sin(a),h+r*Math.cos(a)];};
   const up=t=>{const d=mix(2.112,e1,t);return [d,ROOF(d)];},sides=[...K(m,0,1).map(t=>[up(t),t?low(t):[2.124,1.262]]),...K(m2,0,1).slice(1).map(t=>[[mix(e1,TAIL-.020,t),mix(ROOF(e1),RIM+.006,t)],[mix(low(1)[0],TAIL-.022,t),RIM+.004]])];
   twin(()=>{
    face(sides.map(([p,q])=>K(pick(6,4,2,1),0,1).map(t=>z([W-(t===0?.010:0),mix(p[1],q[1],t)-(t===0?.002:0),mix(p[0],q[0],t)]))),...P,O);
    face(sides.map(([p,q])=>[.03,1].map(t=>z([W-.030,mix(p[1],q[1],t),mix(p[0],q[0],t)]))),ink,satin,I);
    if(hi)rod(sides.map(([,q])=>[W-.015,q[1],q[0]]),.0150,...P,pick(9,6,4,4));
    if(hi)rod([[W-.016,ROOF(e1)-.006,e1],[W-.016,RIM+.010,TAIL-.022]],.0160,...P,pick(9,6,4,4));
   });
   const ds=K(pick(28,17,9,6),2.112,e1),xs=[-1,-.992,-.975,-.90,-.5,0,.5,.90,.975,.992,1];
   face(ds.map(d=>xs.map(t=>z([t*W,ROOF(d)+(Math.abs(t)>.98?-.004:Math.abs(t)>.95?.004:.008),d]))),...P,U);
   if(hi)face(ds.map(d=>[-1,0,1].map(t=>z([t*(W-.03),ROOF(d)-.022,d+(d<2.2?.012:0)]))),ink,plain,D);
   for(const [d,y] of [[2.114,1.264],[e1,ROOF(e1)-.008]])rod([[-W+.012,y,d],[W-.012,y,d]],.0140,...P,pick(9,6,4,4));
   // the gate
   const at=(x,t,l=0)=>[x,mix(ROOF(e1)-.040,RIM+.030,t)+l*.3,mix(e1+.012,TAIL-.030,t)+l],bar=(p,q,w)=>rod([p,q],w,ink,gloss,pick(8,6,4,4));
   bar(at(-.640,0),at(.640,0),.020);bar(at(-.640,1),at(.640,1),.020);bar(at(-.640,.5),at(.640,.5),.012);for(let j=0;j<pick(9,9,7,5);j++){const x=mix(-.640,.640,j/pick(8,8,6,4));bar(at(x,0),at(x,1),j%pick(8,8,6,4)?.013:.020);}
   if(hi)twin(()=>{for(const t of [.16,.84]){const p=at(.655,t,.010);form(p[0],[[p[2]-.016,.05,p[1]-.020,p[1]+.020],[p[2]+.016,.05,p[1]-.020,p[1]+.020]],ink,gloss,{e:5,seg:10});}});
   if(hi){const p=at(0,.62,.018);form(0,[[p[2]-.012,.100,p[1]-.030,p[1]+.030],[p[2]+.012,.090,p[1]-.026,p[1]+.026]],...chrome,{e:5,seg:12});}
  }
  ctx.frame=[mark,g.n];
  if(hero)tag(ctx,.735,dz(TAIL-.002),1,'STRAY 71',[.012,.012,.013],[.86,.86,.84],.190,.064);
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.036,.0010],[R-.038,.0060],[R-.054,.0060],[R-.056,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers02f(){
 return {
 // The hood tips up about the top of the tail board.
 muttmobile({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES02F,wheels:WHEELS02F,features:features02f,openers:openers02f};
