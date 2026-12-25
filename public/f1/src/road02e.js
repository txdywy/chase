// Twin Mill, a club car of 2002 and a casting of 1969 come back: two plated eights side by side behind a long pointed nose, a pinched waist, a
// chevron of a roof over a wrapped pane, hind wings that sweep out over fat tyres. The skin is drawn over nets of control points; the canopy
// tips up about its hind edge. From photographs of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [d, value] points.
const flow=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=unit((d-a[0])/h);return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};


// Distances run back from the tip of the nose. Axles; the well of the engines; the canopy's front and its hinge [height, distance].
const A=.870,Z=A+2.800,WELL=[1.340,1.920],FLOOR=.450,FOOT=.275,PIN=[1.000,3.095],TAIL=3.800;
// A net: rows of [distance, [x, y] from the middle outwards]; at(d, u) is the point u 0…1 along the row drawn through distance d.
const net=rows=>{const n=rows[0][1].length,f=range(n-1,t=>[0,1].map(k=>flow(rows.map(([d,p])=>[d,p[Math.round(t*(n-1))][k]]))));
 return {row:d=>f.map(q=>q.map(h=>h(d))),n};};
const along=(row,u)=>[0,1].map(k=>flow(row.map((p,i)=>[i/(row.length-1),p[k]]))(u));
const arch=(d,c,r,y,floor)=>{const q=r*r-(d-c)**2;return q>0?Math.max(floor,y+Math.sqrt(q)):floor;};
const NOSE=net([
 [0,[[0,.545],[.008,.545],[.015,.543],[.021,.540],[.026,.535],[.029,.528],[.030,.520]]],
 [.030,[[0,.576],[.045,.575],[.085,.571],[.118,.563],[.145,.549],[.160,.530],[.165,.502]]],
 [.120,[[0,.625],[.080,.622],[.160,.616],[.225,.602],[.275,.572],[.300,.525],[.306,.474]]],
 [.280,[[0,.680],[.110,.676],[.215,.682],[.315,.680],[.405,.640],[.462,.560],[.475,.452]]],
 [.480,[[0,.730],[.140,.722],[.280,.742],[.415,.762],[.545,.720],[.625,.605],[.645,.440]]],
 [.650,[[0,.765],[.150,.755],[.310,.792],[.470,.824],[.630,.786],[.722,.680],[.742,.440]]],
 [.870,[[0,.795],[.160,.782],[.330,.832],[.510,.876],[.685,.846],[.772,.760],[.795,.440]]],
 [1.080,[[0,.812],[.160,.800],[.340,.850],[.520,.894],[.695,.860],[.780,.760],[.802,.440]]],
 [WELL[0],[[0,.825],[.160,.812],[.340,.857],[.520,.900],[.685,.866],[.765,.750],[.782,.440]]]]);
const WAIST=net([
 [WELL[1],[[0,.862],[.150,.860],[.320,.862],[.500,.862],[.640,.812],[.692,.670],[.704,.450]]],
 [2.200,[[0,.880],[.150,.878],[.320,.874],[.510,.868],[.648,.806],[.706,.670],[.726,.450]]],
 [2.550,[[0,.890],[.150,.888],[.330,.878],[.530,.866],[.660,.804],[.718,.670],[.742,.450]]],
 [2.900,[[0,.900],[.150,.898],[.340,.892],[.560,.880],[.680,.816],[.734,.680],[.752,.450]]],
 [3.095,[[0,1.030],[.250,1.014],[.470,.962],[.572,.912],[.690,.836],[.748,.694],[.760,.450]]]]);
const HIND=net([
 [3.095,[[0,1.030],[.250,1.014],[.470,.962],[.572,.912],[.690,.836],[.748,.694],[.760,.450]]],
 [3.200,[[0,1.016],[.250,1.001],[.465,.950],[.604,.900],[.730,.838],[.790,.730],[.795,.600]]],
 [3.320,[[0,.986],[.250,.974],[.455,.930],[.622,.882],[.768,.838],[.846,.772],[.858,.690]]],
 [3.460,[[0,.942],[.250,.932],[.440,.898],[.620,.862],[.785,.836],[.890,.804],[.912,.752]]],
 [3.620,[[0,.886],[.250,.878],[.430,.856],[.610,.836],[.790,.826],[.915,.812],[.945,.782]]],
 [TAIL,[[0,.816],[.250,.811],[.425,.800],[.605,.802],[.785,.810],[.910,.812],[.950,.800]]]]);
// The lower edges: over the front wheel; the lip of the hind wing, which climbs over the tyre and runs out level.
const edgeF=d=>arch(d,A,.375,.300,NOSE.row(d)[6][1]),edgeR=flow([[3.095,.450],[3.150,.470],[3.200,.590],[3.260,.668],[3.340,.716],[3.460,.750],[3.620,.776],[TAIL,.794]]);
const cut=(row,y)=>{const a=row.map(p=>[...p]),t=a[4][1];a[6]=[a[6][0],y];a[5]=[a[5][0],y+(t-y)*unit((a[5][1]-row[6][1])/(t-row[6][1]))];return a;};
// (the shell of the nose is one smooth piece that the arch only cuts: u 1 is where it meets the edge)
const nose=(d,u)=>{const r=NOSE.row(d),e=edgeF(d);let a=.55,b=1;if(e<=r[6][1]+1e-6)a=1;else for(let k=0;k<18;k++){const m=(a+b)/2;if(along(r,m)[1]>e)a=m;else b=m;}return along(r,u<.55?u:.55+(u-.55)/.45*(a-.55));};
const hind=d=>cut(HIND.row(d),edgeR(d));
// The foot of the glass and the edge of the roof over it, both [x, y, d] from the middle of the car round to the corner behind.
const BASE=[[0,.886,2.215],[.180,.882,2.240],[.350,.874,2.330],[.480,.868,2.500],[.550,.873,2.720],[.582,.888,2.920],[.580,.912,3.090]];
const BROW=[[0,1.004,2.540],[.130,.998,2.585],[.270,.988,2.650],[.390,.977,2.760],[.462,.964,2.880],[.516,.946,2.990],[.560,.922,3.090]];
const on=(l,t)=>[0,1,2].map(k=>flow(l.map((p,i)=>[i/(l.length-1),p[k]]))(t));
const inner=d=>{if(d<BASE[0][2])return 0;let a=0,b=1;for(let k=0;k<18;k++){const m=(a+b)/2;if(on(BASE,m)[2]<d)a=m;else b=m;}return on(BASE,a)[0];};

export const SHAPES02E={
 twinmill:{
  // (the skin of the shared body is dropped again in features02e: every panel of this one is its own)
  front:A,length:4.000,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.07,
  shoulder:[.030,.025],sill:.300,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.560,.550,.120],[.40,.720,.710,.560],[1.30,.840,.830,.700],[2.20,.880,.870,.700],[3.60,.860,.850,.700],[4.000,.800,.790,.700]],
  nose:[[.40,.01],[.52,0],[.60,.004]],tail:[[.40,.01],[.60,0],[.80,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[2.260,.88],top:[2.300,.92,.98],bow:0,bare:true},a:2.180,b:2.440,c:3.050,d:3.200,base:.560,roof:.440,door:2.900,quarter:3.05,frit:.5},
  seat:2.820,trimming:['#1c1d20','#8a1018'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.290),floor:()=>.290,
 },
};
export const WHEELS02E={
 // five plated wedges, dark between them, deep in a black tyre
 twinmill:{polished:true,count:5,width:.0440,lip:.030,twist:0,dish:.028,taper:[.42,.72,1.10,1.55],caliper:'#1c1d20',cap:'#c8ccd0'},
};

export function features02e(kit){
 const {C,GLASS,LIGHT,CHROME,METAL,glass,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50);
 const HIDE=[[.030,.031,.035],C(.55,.03,.05)],SEW=[.42,.020,.026];
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME];
 return {
 twinmill(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub,c,m});
  // A smooth tube of changing thickness through points [x, y, d, r].
  const limb=(pts,c,m,n=pick(14,9,6,4),k=pick(4,3,1,1))=>{
   const l=pts.length-1,cat=(i,t)=>{const [p,q,r,s]=[pts[Math.max(0,i-1)],pts[i],pts[i+1],pts[Math.min(l,i+2)]];return q.map((_,j)=>.5*(2*q[j]+(r[j]-p[j])*t+(2*p[j]-5*q[j]+4*r[j]-s[j])*t*t+(3*q[j]-p[j]-3*r[j]+s[j])*t**3));};
   const run=[...Array.from({length:l*k},(_,i)=>cat(Math.floor(i/k),i%k/k)),pts[l]];
   grid(g,run.map((p,i)=>{const a=run[Math.max(0,i-1)],b=run[Math.min(run.length-1,i+1)],at=turned(z(p),[b[0]-a[0],b[1]-a[1],b[2]-a[2]]);return range(n,t=>at(Math.max(.0005,p[3]),0,t*2*Math.PI));}),c,m,false);
  };

  const us=pick(K(24,0,1),K(14,0,1),K(8,0,1),K(5,0,1)),raw=p=>[p[0],p[1],p[2]-dz(0)];

  // ==== the floor pan, the axles ====
  face([[.120,.200,.420],[.300,.420,.360],[.500,.500,.330],[1.240,.500,.300],[1.300,.680,.280],[2.200,.690,FOOT],[3.140,.700,FOOT],[3.190,.500,.290],[3.720,.500,.340]].map(([d,w,y])=>[-1,0,1].map(t=>z([t*w,y,d]))),ink,satin,D);
  rod([[-.720,G.rF,A],[.720,G.rF,A]],.030,...bright,pick(10,7,5,4));rod([[-.74,G.rR,Z],[.74,G.rR,Z]],.044,coal,gloss,pick(12,8,5,4));
  drum([0,G.rR,Z],'z',[[.0005,-.170],[.050,-.170],[.066,-.110],[.095,-.060],[.095,.040],[.076,.066],[.0005,.076]],...bright);
  if(hi)twin(()=>{drum([.560,G.rF,A],'x',[[.040,-.060],[.115,-.055],[.125,-.030],[.114,0],[.040,.02]],...bright);rod([[.500,.380,A+.02],[.620,.330,A]],.022,...bright,7);rod([[.500,.420,Z-.02],[.660,.350,Z]],.026,...bright,7);});

  // ==== the nose: a ridge over each wheel, a shallow valley between them, a clean point ====
  twin(()=>{
   const ds=[0,.012,.030,...K(pick(26,16,9,5),.070,WELL[0]),...(hi?[A-.374,A-.366,A-.33,A+.33,A+.366,A+.374]:[])].sort((a,b)=>a-b);
   face(ds.map(d=>us.map(u=>{const p=nose(d,u);return z([p[0],p[1],d]);})),...P,[.3,1,-.1]);
   // the pan under it, up to a line along its widest part; the same line runs on as the edge of the arch
   const e=d=>{return NOSE.row(d)[6];};
   face(K(pick(10,7,4,3),0,A-.374).map(d=>{const [x,y]=e(d);return [[1,0],[.985,-.030],[.90,-.085],[.70,-.115],[0,-.130]].map(([k,o])=>z([x*k,y+o*unit(d/.10)*.8,d]));}),...P,[.4,-1,-.2]);
   if(hi)rod(K(pick(12,8,5,3),.004,A-.374).map(d=>{const [x,y]=e(d);return [x-.002,y,d];}),.0070,shut,satin,5);
   if(hi)rod(K(pick(26,16,8,5),A-.374,A+.374).map(d=>{const q=nose(d,1);return [q[0]-.004,q[1],d];}),.0110,...P,pick(7,5,4,4));
   // the liner of the arch and the wall behind the wheel
   const as=K(pick(16,10,6,4),-1.50,1.50);face(as.map(a=>[.012,-.300].map(o=>z([nose(A+.374*Math.sin(a),1)[0]-.020+o*.9,.300+.382*Math.cos(a),A+.382*Math.sin(a)]))),ink,satin,D);
   face(as.map(a=>[1,0].map(k=>z([.495,.300+.382*Math.cos(a)*k,A+.382*Math.sin(a)*k]))),ink,satin,O);
   // the lamps lie under clear plates between the ridge and the point
   {const at=(d,u,l=0)=>{const p=nose(d,u);return z([p[0]+l*.25,p[1]+l,d-l*.5]);},q=(a,b)=>K(pick(5,4,2,1),0,1).map(t=>K(pick(5,4,2,1),0,1).map(v=>at(mix(mix(.235,.330,v),mix(.330,.395,v),t),mix(mix(.52,.70,v),mix(.44,.60,v),t),a+b*Math.sin(v*Math.PI)*Math.sin(t*Math.PI))));
    face(q(.0035,.002),[.80,.82,.84],kit.LENS,[.2,1,-.6]);if(hi){const r=q(.004,0),n=r.length-1,l=[...r[0],...r.slice(1).map(v=>v[n]),...[...r[n]].reverse().slice(1),...r.slice(1,-1).map(v=>v[0]).reverse(),r[0][0]];rod(l.map(raw),.0045,...chrome,5);}}
  });

  // ==== the well: a spine down the middle, a floor and two walls each side, an eight in either half ====
  {const [a,b]=WELL,ds=K(pick(7,5,3,1),a,b),top=d=>mix(NOSE.row(a)[0][1],WAIST.row(b)[0][1],smooth((d-a)/(b-a))),w=d=>.150;
   face(ds.map(d=>[-1,-.96,-.86,-.5,0,.5,.86,.96,1].map(t=>z([t*w(d),top(d)-.030*Math.max(0,(Math.abs(t)-.86)/.14)**2,d]))),...P,U);
   twin(()=>{
    face([()=>-.030,()=>-.12,()=>0].map((f,i)=>ds.map(d=>z([w(d)+(i===1?.006:0),i===2?FLOOR:top(d)+f(d),d]))),...P,O);
    face(ds.map(d=>[.150,.45,.700].map(x=>z([x,FLOOR,d]))),tint(paint,.45),PAINT,U);
    // the walls: from the skin of the nose, and of the waist, down to the floor
    for(const [d,r,n] of [[a,NOSE.row(a),B],[b,WAIST.row(b),F]])face([0,1].map(k=>us.filter(u=>along(r,u)[0]>.148).map(u=>{const p=along(r,u);return z([p[0],k?FLOOR:p[1],d]);})),...P,n);
    if(hi)for(const [d,r] of [[a,NOSE.row(a)],[b,WAIST.row(b)]])rod(us.filter(u=>along(r,u)[0]>.140).map(u=>{const p=along(r,u);return [p[0],p[1]-.004,d];}),.0075,...P,pick(7,5,4,4));
    // the sill along the foot of both
    face(ds.map(d=>{const x=mix(NOSE.row(a)[6][0],WAIST.row(b)[6][0],smooth((d-a)/(b-a)));return [[x-.030,FLOOR],[x-.006,FLOOR],[x,FLOOR-.010],[x-.006,.360],[x-.040,.290],[x-.090,FOOT]].map(([q,y])=>z([q,y,d]));}),...P,O);
    // ---- the engine ----
    const X=.440,D0=1.430,D1=1.795;
    form(X,[[D0,.200,.455,.640],[D0+.015,.230,.450,.650],[D1-.015,.230,.450,.650],[D1,.200,.455,.640]],coal,gloss,{e:5,seg:16});
    for(const s of [1,-1]){
     const bank=(u,v,d)=>z([X+s*(.060+u*.72+v*.62),.640-u*.62+v*.72,d]);
     const slab=(u0,u1,v0,v1,p,q,c,m,r=.010)=>{face([p,p+r,q-r,q].map((d,i)=>{const k=i%3?0:r;return [[u0,v0],[u0,v1-k],[u0+r,v1],[u1-r,v1],[u1,v1-k],[u1,v0]].map(([u,v])=>bank(u,v,d));}),c,m,[.3*s,1,0]);for(const d of [p,q])face([v0,v1-r].map(v=>[u0,u1].map(u=>bank(u,v,d))),c,m,d<1.6?F:B);};
     slab(-.010,.165,0,.060,D0+.010,D1-.010,...bright);slab(.014,.132,.058,.104,D0+.022,D1-.022,...bright,.016);
     if(close)for(let j=0;j<4;j++)rod([bank(.030+j*.028,.107,D0+.045),bank(.030+j*.028,.107,D1-.045)].map(raw),.0042,...bright,5);
     // stubs from the head down into a pipe under it, four to a side
     if(hi)for(let j=0;j<4;j++){const d=D0+.055+j*.082;rod([[X+s*.176,.560,d],[X+s*.225,.545,d+.006],[X+s*.240,.505,d+.020]],.0190,...bright,pick(9,7,4,4));}
     rod([[X+s*.235,.492,D0+.03],[X+s*.238,.488,D1+(s>0?.02:-.02)]],.026,...bright,pick(12,8,5,4));}
    form(X,[[D0+.03,.110,.640,.760],[D0+.045,.140,.630,.770],[D1-.045,.140,.630,.770],[D1-.03,.110,.640,.760]],...bright,{e:5,seg:14});
    // the blower, its ribs, and the square mouth on top
    form(X,[[1.455,.150,.762,.850],[1.468,.190,.758,.868],[1.742,.190,.758,.868],[1.755,.150,.762,.850]],...bright,{e:3.2,seg:20});
    if(hi)for(let j=0;j<pick(7,6,4,0);j++){const d=1.490+j*.230/pick(6,5,3,1);form(X,[[d-.008,.190,.758,.866],[d-.004,.212,.754,.880],[d+.004,.212,.754,.880],[d+.008,.190,.758,.866]],...bright,{e:3.2,seg:16,sub:1});}
    form(X,[[1.480,.150,.872,.934],[1.492,.164,.868,.958],[1.620,.164,.868,.962],[1.710,.150,.868,.926],[1.728,.120,.872,.900]],...bright,{e:6,seg:18});
    if(hi)face([.884,.944].map(y=>K(3,-.062,.062).map(x=>z([X+x,y,1.4790]))),deep,grille,F);
    if(hi)for(const x of [-.040,.040])drum([X+x,.956,1.590],'y',[[.030,-.006],[.034,.006],[.034,.022],[.026,.024],[.022,.004],[.0005,.004]],...bright,pick(16,10,7,5));
    if(hi)for(const [y,r] of [[.530,.066],[.812,.046]])drum([X,y,D0-.002],'z',[[.0005,-.036],[r*.6,-.036],[r,-.030],[r,-.008],[r*.7,-.006],[r*.7,.02]],...bright,pick(18,12,8,5));
    if(close)for(const s of [1,-1])grid(g,[D0-.012,D0-.030].map(d=>[[.067,.530],[.047,.812]].map(([x,y])=>z([X+s*x,y,d]))),ink,satin,true);
    // a pair of upright coils behind it
    if(hi)for(const x of [.300,.590])drum([x,.600,1.860],'y',[[.028,-.15],[.028,.12],[.022,.130],[.012,.134],[.010,.160],[.0005,.162]],...bright,pick(14,9,6,5));
    // the pipe that runs back along the flank and swells to its mouth in a painted step
    limb([[.676,.488,1.700,.024],[.716,.486,1.840,.026],[.752,.484,2.020,.028],[.775,.482,2.300,.036],[.786,.480,2.560,.044]],...bright,pick(16,10,6,4),pick(5,3,2,1));
    if(hi)drum([.786,.480,2.560],'z',[[.044,-.004],[.047,.006],[.038,.006],[.0005,-.060]],deep,satin,pick(16,10,6,4));
    form(.752,[[2.560,.030,.420,.470],[2.590,.110,.400,.500],[2.660,.120,.396,.500],[2.760,.040,.420,.470]],...P,{e:3,seg:14});
   });}

  // ==== the waist, the hind wings, the tail ====
  twin(()=>{
   const ds=[...K(pick(18,11,6,3),WELL[1],2.216),...K(pick(20,12,7,4),2.216,3.095).slice(1)];
   face(ds.map(d=>{const r=WAIST.row(Math.min(d,3.094)),i=inner(d);let u0=0;if(i>0){let a=0,b=1;for(let k=0;k<16;k++){const m=(a+b)/2;if(along(r,m)[0]<i)a=m;else b=m;}u0=a;}
    return us.map(u=>{const p=along(r,mix(u0,1,u));if(i>0){const y=flow(BASE.map(p=>[p[2],p[1]]))(d);p[1]=mix(y,p[1],smooth(u*4));}return z([p[0],p[1],d]);});}),...P,[.5,1,0]);
   // the lower half, under the line that parts it
   face(K(pick(14,9,5,3),WELL[1],3.150).map(d=>{const x=(d<3.095?WAIST:HIND).row(d)[6][0];return [[x-.010,FLOOR+.004],[x,FLOOR-.006],[x-.002,.400],[x-.018,.330],[x-.060,.288],[x-.110,FOOT]].map(([q,y])=>z([q,y,d]));}),...P,O);
   if(hi)rod(K(pick(14,9,5,3),WELL[0],3.150).map(d=>{const x=d<WELL[1]?mix(NOSE.row(WELL[0])[6][0],WAIST.row(WELL[1])[6][0],smooth((d-WELL[0])/(WELL[1]-WELL[0]))):(d<3.095?WAIST:HIND).row(d)[6][0];return [x-.004,FLOOR,d];}),.0065,shut,satin,5);
   const hs=[...K(pick(8,5,3,2),3.095,3.280),...K(pick(14,9,5,3),3.280,TAIL).slice(1)];
   face(hs.map(d=>{const r=hind(d);return us.map(u=>{const p=along(r,u);return z([p[0],p[1],d+.030*smooth((d-3.5)/.3)*smooth((u-.55)/.45)]);});}),...P,[.4,1,.1]);
   if(hi)rod(us.map(u=>{const p=along(hind(3.096),u);return [p[0],p[1]-.001,3.096];}),.0042,shut,satin,5);
   if(hi){const lip=d=>{const q=hind(d)[6];return [q[0]-.004,q[1],d+.030*smooth((d-3.5)/.3)];};rod([[.752,.300,3.146],[.756,.450,3.148],...K(pick(16,10,6,4),3.165,TAIL).map(lip)],.0110,...P,pick(7,5,4,4));
    // its underside; the trailing edge
    face(hs.map(d=>{const r=hind(Math.max(3.16,d));return K(5,.46,1).map(u=>{const p=along(r,u);return z([p[0]-.010,p[1]-.022,Math.max(3.16,d)]);});}),ink,satin,D);
    rod(us.filter(u=>u>.44).map(u=>{const p=along(hind(TAIL),u);return [p[0],p[1]-.008,TAIL+.030*smooth((u-.55)/.45)-.004];}),.0120,...P,pick(7,5,4,4));}
   // the wall inside the hind wheel, and the one ahead of it
   face([3.150,3.45,3.780].map(d=>[.310,.560,.800].map(y=>z([.505,Math.min(y,along(hind(Math.max(3.16,d)),.46)[1]-.01),d]))),ink,satin,O);
   face([FOOT+.01,.45,.70].map(y=>[.500,.62,.745].map(x=>z([x,y,3.150]))),ink,satin,B);
  });
  // the tail rolls over and down between the wheels: a fold across it, two upright lamps on raised strips
  {const prof=flow([[0,.804],[.16,.776],[.34,.700],[.56,.590],[.78,.470],[1,.350]]),back=flow([[0,TAIL-.006],[.16,TAIL+.040],[.34,TAIL+.066],[.56,TAIL+.070],[.78,TAIL+.044],[1,TAIL-.020]]),ts=K(pick(12,8,5,3),0,1),xs=[-1,-.97,-.80,-.4,0,.4,.80,.97,1];
   const at=(t,x,l=0)=>z([x,prof(t)+l*.3,back(t)-.030*unit((Math.abs(x)-.44)/.08)**2+l]);
   face(ts.map(t=>xs.map(k=>at(t,k*.520))),...P,B);
   twin(()=>{face(ts.map(t=>[0,1].map(q=>{const p=at(t,.520);return q?[p[0]-.02,p[1],dz(3.60)]:p;})),...P,O);
    if(hi)face(K(pick(9,6,4,2),.06,.96).map(t=>[-.044,-.036,.036,.044].map((o,i)=>at(t,.385+o,i%3?.016:.001))),...P,B);
    face(K(pick(8,5,3,2),.16,.62).map(t=>[-.026,-.020,.020,.026].map((o,i)=>at(t,.385+o,(i%3?.026:.014)+(hi?0:.01)))),scarlet,LIGHT,B);
    if(hi)rod([at(.70,.18,.004),at(.70,.0,.004)].map(raw),.0060,shut,satin,5);
    if(hi)drum([.200,.318,TAIL-.020],'z',[[.0005,-.30],[.034,-.30],[.034,.050],[.028,.054],[.025,.01],[.0005,.00]],...chrome,pick(16,10,6,4));});
   if(hi)rod(K(pick(18,11,6,4),-1,1).map(t=>{const d=3.420-.050*Math.abs(t)**3,p=along(hind(d),Math.abs(t)*.44);return [Math.sign(t)*p[0],p[1]+.001,d];}),.0085,...P,pick(7,5,4,4));}

  // ==== inside: a dark tub, two low seats, the wheel, a hooded dash ====
  face([2.150,2.60,3.110].map(d=>[-1,0,1].map(s=>z([s*.560,.320,d]))),ink,plain,U);
  twin(()=>face(K(pick(8,5,3,2),0,1).map(t=>{const p=on(BASE,t);return [0,1].map(k=>z(k?[Math.min(p[0],.560),.320,p[2]]:[p[0]-.004,p[1]-.006,p[2]]));}),coal,plain,I));
  face([.320,.88].map(y=>[-.57,0,.57].map(x=>z([x,y,3.100]))),ink,plain,F);
  form(0,[[2.200,.500,.740,.850],[2.230,.700,.730,.862],[2.330,.860,.720,.860],[2.400,.880,.716,.838]],ink,plain,{e:4,seg:18});
  if(hi)for(const x of [-.350,-.270,-.190,.10])drum([x,.796,2.402],'z',[[.0005,.003],[.028,.004],[.030,.010],[.034,.010],[.034,-.01]],...bright,pick(12,9,6,5));
  for(const x of [-.285,.285]){const d=2.800,y=.335,w=.380;form(x,[[d-.26,w*.86,y,y+.100],[d-.23,w,y-.01,y+.125],[d+.13,w,y-.01,y+.090],[d+.16,w*.9,y,y+.070]],...HIDE,{e:4.5,seg:18});
   form(x,[[d+.05,w*.86,y+.07,y+.28],[d+.085,w,y+.05,y+.38],[d+.200,w,y+.05,y+.50],[d+.275,w*.86,y+.16,y+.47]],...HIDE,{e:4,seg:18});
   if(close)for(let k=1;k<5;k++){const q=x-w/2+k*w/5;rod([[q,y+.121,d-.21],[q,y+.108,d+.02],[q,y+.270,d+.060],[q,y+.380,d+.098]],.0050,SEW,hide,4);}}
  {const o=[-.285,.735,2.480],ax=[0,.42,.907],at=turned(z(o),ax),v=g.n,R=.140;
   spin(g,(r,_,a)=>at(R+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),ink,gloss);
   if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(R,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   rod([[-.285,.732,2.470],[-.285,.640,2.260]],.014,...bright,pick(8,6,4,4));}

  const mark=g.n;
  // ==== the canopy tips up: the chevron of the roof and the pane that wraps under it ====
  {const n=pick(26,16,9,5),ts=K(n,0,1),roof=(t,s,l=0)=>{const e=on(BROW,t),c=flow([[2.540,1.004],[2.640,1.020],[2.760,1.032],[2.900,1.037],[3.090,1.030]])(e[2]);return z([e[0]*s,mix(c,e[1],s**2.2)+l,e[2]]);};
   twin(()=>{
    face(ts.map(t=>K(pick(10,7,4,2),0,1).map(s=>roof(t,s))),...P,U);
    if(hi)face(ts.map(t=>[0,.5,.97].map(s=>roof(t,s,-.022))),ink,plain,D);
    const e=ts.map(t=>on(BROW,t)),q=ts.map(t=>on(BASE,t));
    if(hi)rod(e.map(p=>[p[0]+.002,p[1]-.008,p[2]]),.0110,...P,pick(7,5,4,4));
    face(ts.map((_,i)=>K(pick(5,4,2,1),0,1).map(v=>{const a=q[i],b=e[i],k=.022*Math.sin(v*Math.PI)*(1-ts[i]*.8);return z([mix(a[0],b[0]*.985,v)+k*(b[0]>.05?.7:0),mix(a[1],b[1]-.010,v)+k*.5,mix(a[2],b[2]+.010,v)-k*.7*(1-ts[i])]);})),glass,GLASS,[.6,.6,-.6]);
    rod(q.map(p=>[p[0]+.002,p[1]+.003,p[2]]),hi?.0075:.010,...(hi?P:[ink,satin]),pick(7,5,4,4));});
   if(hi)rod([[-.100,.930,2.655],[0,.936,2.650],[.100,.930,2.655]],.013,ink,satin,pick(8,6,4,4));}
  ctx.frame=[mark,g.n];
  if(hero)tag(ctx,.420,dz(TAIL+.034),1,'DUO 69',[.012,.012,.013],[.86,.86,.84],.210,.064);
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.030,.0010],[R-.032,.0060],[R-.048,.0060],[R-.050,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers02e(){
 return {
 // The canopy tips up about its hind edge.
 twinmill({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES02E,wheels:WHEELS02E,features:features02e,openers:openers02e};
