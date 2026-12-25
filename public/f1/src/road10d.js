// The Superfine Turbine, a hot rod that a toy maker drew in 1973, one of the 2010 Red Line Club releases: a jet engine laid along
// a bright frame, long wings over the front wheels, plated boxes at the sides, a tall cab whose roof reaches forward over the
// seats and tips back. In the form of road10.js, from photographs of the casting and the drawings on its card; no scans,
// third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A soft line through [distance, value] points.
const along=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const [p,a,b,q]=[l[Math.max(0,i-1)],l[i],l[i+1],l[Math.min(l.length-1,i+2)]],w=b[0]-a[0],t=unit((d-a[0])/w),m=(b[1]-p[1])/(b[0]-p[0])*w,n=(q[1]-a[1])/(q[0]-a[0])*w;return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*m+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*n;};

// Distances run back from the intake. Axles; the hub, the wheel opening; the height of the turbine; the belt, the tail; the pin [height, distance].
const A=.450,Z=3.000,L=3.360,HUB=.348,R0=.405,JET=.930,BELT=.800,TAIL=3.320,PIN=[.800,3.330];
// The front wing: its top, its outer and inner edges, its lower edge (the arch, then the skirt behind the wheel).
const FW={a:.050,b:1.440,top:along([[.050,.600],[.110,.715],[.280,.802],[.500,.826],[.800,.790],[1.100,.722],[1.300,.668],[1.440,.620]]),out:along([[.050,.900],[.120,.945],[.500,.955],[.900,.945],[1.200,.890],[1.440,.830]]),in:along([[.050,.470],[.120,.425],[.700,.420],[1.440,.440]]),
 low:d=>d>A+R0?.175:d<A?Math.max(.575,HUB+Math.sqrt(Math.max(0,R0*R0-(d-A)**2))):HUB+Math.sqrt(Math.max(0,R0*R0-(d-A)**2)),cut:[A-R0*.82,A+R0-.001,A+R0+.001]};
const RW={a:2.440,b:3.350,top:along([[2.440,.500],[2.480,.640],[2.600,.768],[2.800,.836],[3.000,.852],[3.180,.822],[3.300,.730],[3.350,.600]]),out:along([[2.440,.880],[2.520,.925],[3.250,.930],[3.350,.900]]),in:()=>.480,
 low:d=>Math.max(d<Z?.470:.560,HUB+Math.sqrt(Math.max(0,R0*R0-(d-Z)**2))),cut:[Z-R0*.95,Z+R0*.8]};
// The cab: half its width at a height, its roof line, the edge of its side ahead of the seats.
const cabX=y=>mix(.500,.455,unit((y-BELT)/.8)),ROOF=along([[2.030,1.405],[2.140,1.472],[2.300,1.555],[2.500,1.628],[2.750,1.676],[3.000,1.690],[3.200,1.682],[3.330,1.655]]);
const LEAD=[[2.480,.800],[2.474,.950],[2.462,1.120],[2.440,1.240],[2.400,1.325],[2.330,1.378],[2.240,1.396],[2.140,1.390],[2.040,1.372]];

export const SHAPES10D={
 turbine:{
  // (the skin of the shared body is dropped again in features10d: every panel of this one is its own)
  front:A,length:L,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.10,
  shoulder:[.030,.025],sill:.230,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.780,.770,.700],[1.25,.950,.850,.830],[2.40,.930,.850,.830],[L,.920,.840,.830]],
  nose:[[.30,.01],[.50,0],[.77,.004]],tail:[[.30,.01],[.50,0],[.80,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.900,.98],top:[1.960,.60,1.380],bow:0,bare:true},a:1.800,b:2.060,c:2.950,d:3.050,base:.500,roof:.480,door:2.700,quarter:2.90,frit:.5},
  seat:2.700,trimming:['#141517','#222428'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.230),floor:()=>.230,
 },
};
export const WHEELS10D={
 // five plated wedges over a dark well
 turbine:{count:5,width:.0340,lip:.022,twist:0,caliper:'#1c1d20',dish:.022,polished:true,hub:true,taper:[.55,1.0,1.75,2.55],cap:'#1c1d20'},
};

export function features10d(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,glass,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50),burnt=C(.30,.85,.40);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],dark=[.024,.025,.028],scarlet=[.70,.016,.014],heat=[.34,.17,.11],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME];
 return {
 turbine(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shade=[tint(paint,.40),satin],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],N=[-1,0,0],Q=Math.PI/2,z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t)),R=pick(5,3,2,1);
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub:1,c,m});
  const cup=(p,ax,rows,c,m,n=pick(26,16,9,6))=>drum(p,ax,rows,c,m,n);
  const block=(x,d0,d1,w,b,t,c,m,r=.012)=>form(x,[[d0,w-r*2,b+r,t-r],[d0+r,w,b,t],[d1-r,w,b,t],[d1,w-r*2,b+r,t-r]],c,m,{e:12,seg:20});

  // ==== the frame: two bright rails, a dark floor, the axles ====
  twin(()=>{block(.300,.300,2.500,.120,.290,.460,...bright);if(hi)for(const d of [.95,1.30,1.65,2.00])cup([.362,.375,d],'x',[[.026,0],[.026,.008],[.014,.016],[.0005,.016]],...chrome,pick(12,8,6,4));});
  for(const [r,d] of [[G.rF,A],[G.rR,Z]]){rod([[-.74,r,d],[.74,r,d]],.040,...chrome,pick(12,8,5,4));}
  cup([0,G.rR,Z],'z',[[.0005,-.150],[.060,-.145],[.120,-.070],[.130,0],[.120,.060],[.050,.110],[.0005,.115]],...chrome);
  rod([[0,.400,1.70],[0,G.rR,2.90]],.034,...chrome,pick(10,8,5,4));
  if(hi)twin(()=>{rod([[.300,.330,.90],[.560,G.rF-.02,A+.03]],.018,...chrome,6);rod([[.300,.330,2.45],[.560,G.rR-.02,Z-.03]],.018,...chrome,6);});

  // ==== the turbine: an intake with its fan and bullet, a ribbed casing, a collar, the hot end ====
  {const n=pick(40,26,14,8),o=d=>[0,JET,d];
   cup(o(0),'z',[[.196,.200],[.204,.110],[.212,.075],[.226,.062],[.238,.070],[.244,.100],[.240,.160],[.232,.200],[.232,.540],[.222,.560]],...chrome,n);
   cup(o(.190),'z',[[.0005,0],[.200,0]],deep,grille,n);
   cup(o(0),'z',[[.0005,.012],[.018,.018],[.040,.050],[.056,.095],[.062,.150],[.062,.190]],...bright,pick(24,16,10,6));
   if(hi){const m=pick(24,16,12,6);for(let i=0;i<m;i++){const a=i*2*Math.PI/m,q=(r,b,d)=>z([r*Math.cos(b),JET+r*Math.sin(b),d]);grid(g,[.060,.130,.197].map((r,j)=>[q(r,a,.128),q(r,a+(.17-.03*j),.166)]),...bright,true);}}
   for(const d of pick([.260,.420,.545],[.260,.420,.545],[.260,.545],[]))cup(o(d),'z',[[.230,-.016],[.250,-.012],[.250,.012],[.230,.016]],...chrome,n);
   // the casing, ribbed right round, with burners let into it
   cup(o(0),'z',[[.222,.555],[.206,.580],[.206,1.020],[.230,1.040]],...bright,n);
   if(hi)for(let i=0;i<pick(9,7,4,1);i++)cup(o(mix(.610,.995,i/pick(8,6,3,1))),'z',[[.205,-.012],[.219,-.006],[.219,.006],[.205,.012]],...chrome,n);
   cup(o(0),'z',[[.230,1.035],[.262,1.050],[.268,1.080],[.268,1.200],[.262,1.230],[.190,1.250],[.176,1.300]],...chrome,n);
   if(close)for(let i=0;i<16;i++){const a=(i+.5)*Math.PI/8;cup([.246*Math.cos(a),JET+.246*Math.sin(a),1.044],'z',[[.0005,-.010],[.011,-.008],[.011,.006]],...bright,7);}
   cup(o(0),'z',[[.176,1.290],[.182,1.340],[.170,1.520],[.150,1.680],[.142,1.740]],heat,burnt,n);
   if(hi)for(const [d,r] of [[1.400,.180],[1.560,.167],[1.700,.150]])cup(o(d),'z',[[r-.004,-.016],[r+.014,-.010],[r+.014,.010],[r-.006,.016]],...chrome,n);
   // the box of works on top of it, finned across, with its lines; the starter under the collar; small cans round the hot end
   block(0,.590,1.010,.250,1.110,1.170,...bright,.012);if(hi)for(let i=0;i<pick(8,6,4,1);i++){const d=mix(.630,.970,i/pick(7,5,3,1));block(0,d-.013,d+.013,.225,1.165,1.205,...chrome,.006);}
   if(hi)twin(()=>{rod([[.100,1.150,.600],[.100,1.170,.500],[.090,1.160,.330],[.070,1.140,.290]],.0100,...chrome,pick(7,6,4,4));rod([[.118,1.140,1.000],[.140,1.190,1.120],[.120,1.120,1.330],[.110,1.060,1.480]],.0110,...chrome,pick(7,6,4,4));
    for(const [a,d] of [[.15,1.30],[.75,1.30]]){const x=.225*Math.cos(a),y=JET+.225*Math.sin(a);cup([x,y,d],'z',[[.0005,-.030],[.040,-.024],[.046,0],[.046,.200],[.036,.240],[.0005,.250]],...chrome,pick(16,11,7,5));}
    rod([[.215,.840,.600],[.260,.800,.72],[.260,.800,.92],[.225,.830,1.04]],.0120,...chrome,pick(7,6,4,4));});
   // it sits on two forked stands
   twin(()=>{for(const d of [.360,1.140])rod([[.300,.450,d],[.190,.760,d]],.022,...chrome,pick(8,6,4,4));});
   block(0,.560,1.180,.260,.500,.720,coal,gloss,.020);block(0,1.180,1.700,.420,.440,.660,coal,gloss,.020);}

  // ==== the four wings, crowned sheets with a rolled edge and a dark lining ====
  twin(()=>{
   for(const [w,back] of [[FW,false],[RW,true]]){
    const s=pick([0,.35,.68,.84,.93,1,2,3,4,5,6],[0,.5,.8,1,2,3.5,5,6],[0,.7,1,3,6],[0,1,3,6]);
    // (0 to 1: up the outer side; 1 to 5: over the crown; 5 to 6: down the inner side)
    const at=(d,k,l=0)=>{const t=w.top(d),a=w.low(d),xo=w.out(d),xi=w.in(d),c=Math.min(.058*smooth((d-w.a+.020)/.13)*smooth((w.b+.020-d)/.13)+.004,(t-a)*.92),y1=t-c;
     if(k<=1)return z([xo+l-.010*unit((.45-mix(a,y1,k))/.25),mix(a,y1,k),d]);if(k>=5){const y=mix(Math.max(a,.300),y1,6-k);return z([xi-l,y,d]);}
     const q=(k-1)/4,x=mix(xo,xi,q),e=(1-Math.abs(2*q-1)**4)**.5;return z([x,y1+c*e+l,d]);};
    const ds=[...new Set([...K(pick(5,3,2,1),0,1).map(t=>w.a+.10*t**1.6),...K(pick(20,13,7,4),w.a+.12,w.b),...w.cut,...(back?[]:[A,A+R0*.7,A+R0*.93]),...(back?[Z,3.33]:[])])].filter(d=>d>=w.a&&d<=w.b).sort((a,b)=>a-b);
    face(s.map(k=>ds.map(d=>at(d,k))),...P,[1,1,0]);
    // the ends closed off, the lining
    for(const [d,n] of [[w.a,F],[w.b,B]])face([0,1].map(j=>s.map(k=>{const p=at(d,k);return j?p:[p[0],mix(p[1],w.low(d),1),p[2]];})),...P,n);
    face([[w.out,-.012],[w.in,.012]].map(([x,o])=>ds.map(d=>z([x(d)+o,Math.max(w.low(d),w.top(d)-.075),d]))),ink,satin,D);
    if(!hi)continue;
    face([0,1].map(j=>ds.map(d=>z([w.out(d)-.012,j?w.top(d)-.075:w.low(d),d]))),ink,satin,N);
    rod(ds.map(d=>{const p=at(d,0);return [p[0]-.003,p[1]+.002,d];}),.0085,...P,pick(7,5,4,4));
   }
   // a small lamp on the nose of each front wing, a red one behind
   if(hi){const o=[.690,.705,.105];cup(o,'z',[[.050,.030],[.056,-.010],[.050,-.022],[.044,-.016]],...chrome,pick(24,16,9,6));cup(o,'z',[[.0005,-.034],[.026,-.030],[.045,-.014]],[.86,.88,.88],LENS,pick(24,16,9,6));}
   {const o=[.700,.690,3.335];if(hi)cup(o,'z',[[.040,-.030],[.044,.010],[.036,.020]],...chrome,pick(20,12,8,5));cup(o,'z',[[.036,.012],[.022,.024],[.0005,.028]],scarlet,LIGHT,pick(20,12,7,5));}
  });

  // ==== plated boxes between the wings ====
  twin(()=>{
   const pod=(d0,d1,x1,y0,y1,panes)=>{block((x1+.420)/2,d0,d1,x1-.420,y0,y1,...bright,.014);
    for(const [a,b,u,v] of panes)if(hi){const p=rounded([a,b,u,v],.016,R),q=[...p,p[0]].map(([d,y])=>[x1+.002,y,d]);rod(q,.0085,...chrome,pick(7,5,4,4));face([q.map(z),q.map(()=>z([x1+.002,(u+v)/2,(a+b)/2]))],heat,burnt,O);}};
   pod(1.960,2.420,.900,.500,.785,[[1.985,2.180,.530,.755],[2.215,2.395,.530,.755]]);
   pod(1.780,1.945,.880,.520,.770,[[1.800,1.925,.550,.745]]);
   pod(1.945,2.420,.860,.215,.430,[[1.985,2.380,.245,.400]]);
   pod(1.470,1.930,.850,.200,.500,[[1.500,1.900,.235,.465]]);
   if(hi){// straps round the boxes, the bent pipe that joins them, a cap
    for(const [d,x] of [[2.198,.900],[1.952,.900]])rod([[.44,.795,d],[x-.02,.795,d],[x+.010,.780,d],[x+.010,.500,d],[x-.03,.480,d]],.0140,...chrome,pick(8,6,4,4));
    g.tube([[.850,.560,1.440],[.880,.560,1.520],[.885,.550,1.590],[.885,.470,1.650],[.875,.450,1.720],[.870,.450,1.800],[.870,.450,1.980]].map(z),.0240,.0240,{sides:pick(12,8,5,4),c:steel,m:CHROME,up:[1,0,0]});
    cup([.680,.785,2.090],'y',[[.050,-.004],[.050,.018],[.040,.026],[.0005,.026]],...chrome,pick(20,12,8,5));cup([.640,.770,1.860],'y',[[.034,-.004],[.034,.016],[.0005,.020]],...chrome,pick(16,10,7,5));}
   // three stub pipes behind the front wing
   for(let i=0;i<pick(3,3,2,1);i++)rod([[.560,.640,1.50+i*.09],[.640,.600,1.53+i*.09],[.660,.480,1.57+i*.09]],.0230,...chrome,pick(10,7,5,4));
  });

  // ==== the tub: a cowl ahead of the seats, low sides, the tail ====
  {const top=d=>mix(.850,BELT,smooth((d-1.95)/.20)),xs=K(pick(12,8,4,2),-1,1);
   twin(()=>{face([.300,.500,.700,1].map((v,i)=>K(pick(12,8,4,2),1.790,TAIL).map(d=>z([.500-.010*unit((.45-v)/.15),i===3?top(d)-.050*smooth((1.98-d)/.1):v,d]))),...P,O);
    if(hi)rod([...K(8,1.990,2.480).map(d=>[.496,top(d)+.002,d])],.0110,...P,pick(7,5,4,4));
    face([[.500,BELT+.004],[.445,BELT+.006],[.440,.700]].map(([x,y])=>[2.02,2.30,TAIL].map(d=>z([x,y,d]))),...P,[-1,1,0]);});
   // (the cowl: a half barrel from side to side, its open end dark)
   const arc=[1.790,1.810,1.900,1.985],y=(x,d)=>.800+.070*Math.sqrt(Math.max(0,1-x**4))*(d<1.800?.80:1);
   face(arc.map(d=>xs.map(x=>z([x*.500,y(x,d),d]))),...P,U);face([0,1].map(k=>xs.map(x=>z([x*.500,k?y(x,1.79):.300,1.790]))),...P,F);
   face([0,1].map(k=>xs.map(x=>z([x*.480,k?y(x,1.9)-.010:.500,1.984]))),coal,satin,B);if(hi)rod(xs.map(x=>[x*.496,y(x,1.9)-.002,1.988]),.0095,ink,hide,pick(6,5,4,4));
   if(hi)for(const [x,r] of [[-.330,.030],[-.225,.046],[-.120,.030],[.180,.034]]){cup([x,.790,1.984],'z',[[r,-.004],[r+.004,.010],[r-.004,.014],[r-.006,.004]],...chrome,pick(20,12,8,5));cup([x,.790,1.984],'z',[[r-.005,.004],[.0005,.004]],ink,satin,pick(16,10,7,5));if(close)rod([[x,.790,1.991],[x-.5*r,.790+.5*r,1.991]],.0026,[.85,.85,.82],satin,4);}
   face([.300,.42,.55,.68,BELT].map(v=>K(pick(8,6,4,2),-1,1).map(s=>z([s*.500,v,TAIL]))),...P,B);
   if(hi)for(const s of [-1,1])cup([s*.200,.420,TAIL],'z',[[.0005,-.05],[.036,-.05],[.040,.020],[.034,.026],[.030,-.02]],...chrome,pick(16,11,7,5));}

  // ==== inside: a floor, two seats, the wheel, a lever ====
  face([1.99,2.70,3.30].map(d=>[-1,0,1].map(s=>z([s*.490,.330,d]))),ink,plain,U);
  for(const x of [-.225,.225]){form(x,[[2.420,.340,.360,.500],[2.450,.380,.360,.545],[2.800,.380,.360,.515],[2.840,.340,.360,.500]],dark,hide,{e:5,seg:18});
   const lean=y=>2.800+.180*(y-.5)/.6;for(const [o,n] of [[0,F],[.100,B]])face([.500,.560,.80,1.04,1.100,1.120].map((y,i)=>K(pick(8,6,4,2),-1,1).map(k=>{const e=(1-Math.abs(k)**7)*(i>4?.2:1);return z([x+k*(.190-(i>4?.03:0)),y,lean(y)+(o?o-.045*(1-e):.045*(1-e))]);})),dark,hide,n);
   if(close)for(const k of [-.5,0,.5])rod([[x+k*.32,.549,2.47],[x+k*.32,.522,2.79],[x+k*.32,.600,lean(.6)-.004],[x+k*.32,1.080,lean(1.08)-.004]],.0060,[.050,.051,.056],hide,5);}
  {const o=[-.225,.940,2.190],ax=[0,.42,.907],at=turned(z(o),ax),v=g.n,r0=.155;
   spin(g,(r,_,a)=>at(r0+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),ink,gloss);
   if(hi)for(let j=0;j<3;j++){const a=j*2*Math.PI/3+Q;g.tube([at(.018,-.012,a),at(r0,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const j=i*17;g.v[j+13]=o[0];g.v[j+14]=o[1];g.v[j+15]=dz(o[2]);g.v[j+16]=3;}
   rod([[-.225,.935,2.178],[-.225,.740,1.980]],.016,...chrome,pick(8,6,4,4));}
  if(hi){rod([[0,.340,2.32],[0,.560,2.34],[.020,.760,2.42]],.0110,...chrome,6);cup([.020,.775,2.425],'y',[[.0005,.028],[.022,.018],[.027,0],[.0005,-.026]],scarlet,gloss,12);}
  if(hero)tag(ctx,.560,dz(TAIL+.006),1,'HOT AIR',[.012,.012,.013],[.88,.88,.86],.250,.072);

  const mark=g.n;
  // ==== the cab: two tall sides, a roof that curves down over the seats, a wide window behind ====
  {const lead=y=>{let i=0;while(i<4&&LEAD[i+1][1]<y)i++;const [a,b]=[LEAD[i],LEAD[i+1]];return mix(a[0],b[0],unit((y-a[1])/(b[1]-a[1])));};
   const m=pick(10,7,4,2),n=pick(12,8,5,3),edge=d=>{for(let i=3;i<LEAD.length-1;i++){const [a,b]=[LEAD[i],LEAD[i+1]];if(d<=a[0]&&d>=b[0])return mix(a[1],b[1],(a[0]-d)/(a[0]-b[0]));}return d>LEAD[3][0]?LEAD[3][1]:LEAD.at(-1)[1];};
   const roofX=(d,t)=>cabX(ROOF(d))*(1-.0*t),c=.055; // (the corner between side and roof)
   twin(()=>{for(const [l,nn,f] of [[0,O,P],...(hi?[[-.024,N,shade]]:[])]){
    face(K(m,BELT,LEAD[3][1]).map(y=>K(n,0,1).map(t=>z([cabX(y)+l,y,mix(lead(y),TAIL+.006,t)]))),...f,nn);
    const ds=[...K(pick(10,7,4,2),LEAD.at(-1)[0],LEAD[3][0]),...K(pick(9,6,3,2),LEAD[3][0],TAIL+.006).slice(1)];
    face(K(pick(4,3,2,1),0,1).map(t=>ds.map(d=>{const y=mix(edge(d),Math.max(edge(d)+.004,ROOF(d)-c),t);return z([cabX(y)+l,y,d]);})),...f,nn);}
    // the corner, then half the roof
    const ds=K(pick(16,11,6,3),2.030,TAIL+.010);
    face(K(pick(5,3,2,1),0,1).map(t=>ds.map(d=>{const y=ROOF(d)-c,x=cabX(y);return z([x-c*(1-Math.cos(t*Q)),y+c*Math.sin(t*Q),d]);})),...P,[1,1,0]);
    face([1,.5,0].map(t=>ds.map(d=>z([(cabX(ROOF(d)-c)-c)*t,ROOF(d)+.014*(1-t*t),d]))),...P,U);
    if(hi)face([1,0].map(t=>ds.map(d=>z([(cabX(ROOF(d)-c)-.024)*t,Math.max(ROOF(d)-.050,edge(d)+.002),d]))),dark,hide,D);
    // the rolled leading edge, all the way up, across under the lip of the roof
    rod([...(hi?LEAD:LEAD.filter((_,i)=>i%2===0)).map(([d,y])=>[cabX(y)-.006,y,d]),[cabX(1.40)-.006,1.385,2.032]],.0130,...P,pick(9,7,5,4));
    if(hi)rod([[cabX(1.4)-.004,1.385,2.032],[cabX(1.4)-.055,1.408,2.028],[0,1.420,2.028]],.0130,...P,pick(9,7,5,4));
    // a row of louvres pressed in the roof over the lip
    if(hi)for(let i=0;i<pick(6,5,3,1);i++){const x=.040+i*pick(.062,.076,.12,.2);rod([[x,ROOF(2.120)+.013,2.120],[x,ROOF(2.250)+.016,2.250]],.0090,...P,pick(6,5,4,4));}
    // a hinge at the foot of the tail, a bead along the belt
    if(hi){cup([.360,PIN[0]+.004,PIN[1]+.012],'x',[[.0005,-.060],[.018,-.058],[.018,.058],[.0005,.060]],...chrome,pick(14,10,7,5));rod([[cabX(.81)+.002,.812,2.480],[cabX(.81)+.002,.812,TAIL]],.0100,...P,pick(7,5,4,4));}
   });
   // the back of it: a painted frame round a pane of glass
   const p=(h,l)=>{const q=[];const W=cabX(1.2);for(const [x,y] of rounded([-W+h,W-h,BELT+h,1.650-h],Math.max(.02,.055-h*.3),R))q.push(z([x,y,TAIL+.010+l]));return [...q,q[0]];};
   const y0=BELT+.110;face([p(0,-.004),p(.012,0),p(.095,0)],...P,B);{const q=p(.095,0),mid=z([0,(BELT+1.650)/2,TAIL+.010]),pane=l=>K(pick(4,3,2,1),1,0).map(t=>q.map(v=>[mix(mid[0],v[0],t),mix(mid[1],v[1],t),v[2]+l]));face(pane(0),glass,GLASS,B);if(hi)face(pane(-.006),glass,GLASS,F);}
   if(hi){const q=p(.095,.004);g.tube(q,.0090,.0090,{sides:pick(7,5,4,4),c:steel,m:CHROME,up:[0,0,1]});face([p(0,-.026),p(.095,-.026)],...shade,F);
    for(const s of [-1,1])rod([[s*.150,1.050,TAIL+.012],[s*.150,1.400,TAIL+.012]],.0070,ink,satin,5);}
  }
  ctx.frame=[mark,g.n];
  if(hi)for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.022,.0010],[q-.024,.0060],[q-.038,.0060],[q-.040,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers10d(){
 return {
 // The cab tips back about the foot of its tail.
 turbine({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10D,wheels:WHEELS10D,features:features10d,openers:openers10d};
