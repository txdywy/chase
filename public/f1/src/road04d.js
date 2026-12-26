// The five-window coupe of 1940, a club car of 2004: a prow with fine level bars low in it, lamps let into the wings, a round roof that sits
// forward of a long falling boot, wings that run back to the very tail. The boot lid lifts. In the form of road04b.js. From photographs of the
// casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [d, value] points.
const flow=l=>d=>{if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=(d-a[0])/h;return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};

// Distances run back from the front wings. Axles; the nose and the tail of the body; the foot and head of the screen; the boot lid.
const A=.520,Z=A+2.845,NOSE=.060,TAIL=4.300,SCREEN=[1.360,1.620],LID=[3.020,4.020,.500];
const TOP=flow([[NOSE,.900],[.100,.984],[.180,1.020],[.400,1.044],[.900,1.066],[1.330,1.098],[1.420,1.170],[1.520,1.320],[1.640,1.450],[1.800,1.530],[2.050,1.562],[2.350,1.540],[2.600,1.456],[2.760,1.326],[2.900,1.176],[3.020,1.104],[3.300,1.026],[3.600,.922],[3.900,.784],[4.100,.650],[4.220,.536],[TAIL,.420]]);
const BELT=flow([[NOSE,.700],[.200,.812],[.600,.896],[1.200,.976],[1.600,1.024],[2.300,1.040],[2.900,.996],[3.200,.920],[3.600,.796],[3.900,.664],[4.100,.548],[4.220,.450],[TAIL,.360]]);
const WIDE=flow([[NOSE,.030],[.080,.096],[.130,.164],[.200,.226],[.350,.296],[.700,.384],[1.200,.520],[1.600,.636],[2.100,.700],[2.600,.700],[3.000,.660],[3.400,.584],[3.800,.480],[4.100,.370],[4.220,.300],[TAIL,.200]]);
const POWER=flow([[NOSE,2.1],[1.200,2.3],[1.600,2.8],[2.500,2.8],[3.000,2.4],[TAIL,2.1]]);
const FOOT=flow([[NOSE,.340],[.900,.250],[3.200,.250],[3.700,.300],[TAIL,.280]]);
// The wings and the boards between them: crown, its place across the car, outer edge, how far the inner side falls to the body.
const CREST=flow([[0,.520],[.030,.636],[.080,.728],[.200,.786],[.420,.806],[.620,.790],[.850,.710],[1.050,.580],[1.200,.440],[1.340,.320],[1.500,.270],[2.700,.270],[2.820,.340],[2.920,.520],[3.040,.720],[3.200,.852],[3.400,.904],[3.600,.888],[3.800,.820],[4.000,.716],[4.150,.604],[4.260,.480],[4.320,.370],[4.340,.290]]);
const MID=flow([[0,.560],[.250,.640],[.600,.680],[1.000,.700],[1.400,.720],[2.700,.740],[3.100,.750],[3.500,.730],[3.900,.660],[4.200,.560],[4.340,.480]]);
const OUT=flow([[0,.710],[.060,.796],[.200,.862],[.500,.896],[.900,.886],[1.300,.836],[1.500,.806],[2.700,.806],[2.850,.836],[3.100,.900],[3.500,.910],[3.900,.874],[4.200,.796],[4.340,.690]]);
const ARCHES=[[A,.325,.372],[Z,.338,.392]];
const LIP=d=>{for(const [c,y,r] of ARCHES)if(Math.abs(d-c)<r)return Math.min(CREST(d)-.020,Math.max(d<.3?.340:d>3.6?.240:.205,y+Math.sqrt(r*r-(d-c)**2)));return Math.min(CREST(d)-.020,d<.16?.340:d>3.7?.240:.205);};

export const SHAPES04D={
 coupe40:{
  // (the skin of the shared body is dropped again in features04d: every panel of this one is its own)
  front:A,length:4.340,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.20,
  shoulder:[.030,.025],sill:.205,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.800,.790,.700],[1.2,.960,.950,.850],[2.40,.990,.980,.860],[4.340,.560,.550,.700]],
  nose:[[.34,.01],[.60,0],[.79,.004]],tail:[[.34,.01],[.50,0],[.69,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.420,.98],top:[1.440,1.00,1.36],bow:0,bare:true},a:1.360,b:1.620,c:2.600,d:2.950,base:.560,roof:.540,door:2.200,quarter:2.50,frit:.5},
  seat:2.060,trimming:['#1a1b1e','#2a2c30'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.205),floor:()=>.205,
 },
};
export const WHEELS04D={
 // six plated wedges
 coupe40:{polished:true,count:6,width:.0360,lip:.028,twist:0,dish:.018,taper:[.55,.85,1.15,1.45],caliper:'#1c1d20',cap:'#c9ccd0'},
};

// The body: at (distance, k) with k 0 at the belt and 1 on the middle line of the roof; below the belt by height. The nose leans back.
const lean=(d,y)=>d+.040*unit((y-.50)/.46)**1.5*(1-smooth((d-NOSE)/.40));
const over=(d,k)=>{const a=k*Math.PI/2,p=2/POWER(d),b=BELT(d);return [WIDE(d)*Math.max(0,Math.cos(a))**p,b+(TOP(d)-b)*Math.sin(a)**p,d];};
const under=(d,y)=>[WIDE(d)*(1+.020*Math.sin(Math.PI*unit((BELT(d)-y)/.45))-.050*unit((BELT(d)-.35-y)/.35)**2),y,d];

// (for the castings of road100-fine-10.js, which stand on this body)
export const FORM04D={lean,over,under,TOP,BELT,WIDE,POWER,FOOT};

export function features04d(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,glass,steel,rubber,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{tag,hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.12,.06,.09),hide=C(.55,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],dark=[.030,.031,.035],tan=[.30,.13,.045],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME];
 return {
 coupe40(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum,box}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub,c,m});
  // Points of the body's skin, lifted along its normal.
  const skin=(f)=>(u,v,l=0)=>{const p=f(u,v),q=[p[0],p[1],lean(p[2],p[1])];if(!l)return z(q);const e=.004,a=f(u+e,v),b=f(u,v+e),A1=[a[0]-p[0],a[1]-p[1],a[2]-p[2]],B1=[b[0]-p[0],b[1]-p[1],b[2]-p[2]],n=[A1[1]*B1[2]-A1[2]*B1[1],A1[2]*B1[0]-A1[0]*B1[2],A1[0]*B1[1]-A1[1]*B1[0]],s=Math.hypot(...n)||1,w=(n[0]*Math.sign(p[0]||1)*(Math.abs(p[0])>.02?1:0)+n[1]*.6)<0?-1:1;return z(q.map((x,i)=>x+l*w*n[i]/s));};
  const hood=skin((d,k)=>{const p=over(d,k>1?2-k:k);return k>1?[-p[0],p[1],p[2]]:p;}),flank=skin((d,y)=>under(d,y));

  // ==== the floor, the axles, a tank under the tail, two pipes ====
  face([.95,1.40,2.70,3.20,4.10].map((d,i)=>[-1,0,1].map(s=>z([s*Math.min(.62,WIDE(d)),[.300,.215,.215,.280,.300][i],d]))),ink,plain,D);
  rod([[-.700,G.rF,A],[-.40,.290,A],[.40,.290,A],[.700,G.rF,A]],.030,coal,gloss,pick(10,7,5,4));
  rod([[-.70,G.rR,Z],[.70,G.rR,Z]],.048,coal,gloss,pick(12,8,5,4));
  drum([0,G.rR,Z],'z',[[.0005,-.170],[.060,-.170],[.080,-.110],[.150,-.070],[.150,.060],[.110,.110],[.0005,.125]],coal,gloss);
  if(hi)twin(()=>{rod([[.300,.200,1.40],[.340,.190,2.70],[.360,.200,3.10],[.330,.225,3.80],[.330,.225,4.31]],.026,...bright,pick(12,8,5,4));drum([.330,.225,4.31],'z',[[.026,-.01],[.030,.004],[.026,.012],[.022,.006],[.0005,-.05]],...bright,pick(16,10,6,4));});

  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.042,.0010],[R-.044,.0055],[R-.056,.0055],[R-.058,.0010]],[.74,.016,.020],enamel);}

  // ==== the wings and boards: black, one piece from the lamps to the tail ====
  twin(()=>{
   const near=(c,r,n)=>K(n,-1,1).map(a=>c+r*Math.sin(a*Math.PI/2)),ds=[...new Set([0,.020,.050,.090,...near(A,.3715,pick(24,15,8,4)).filter(d=>d>.09),...K(pick(9,6,3,2),.92,1.40),...K(pick(5,3,2,1),1.5,2.72),...K(pick(4,3,2,1),2.78,2.960),...near(Z,.3915,pick(28,17,9,5)),...K(pick(6,4,2,1),3.79,4.34)].map(d=>+d.toFixed(4)))].sort((a,b)=>a-b);
   const wing=(d,k)=>{ // (k -1 where it meets the body, 0 on the crown, 1 at the lip)
    const c=CREST(d),m=MID(d),s=Math.sin(Math.abs(k)*Math.PI/2),q=Math.max(0,Math.cos(k*Math.PI/2)),flat=smooth((d-1.15)/.25)*(1-smooth((d-2.70)/.22)),e=mix(.86,.42,flat);
    if(k>=0){const l=LIP(d);return [m+(OUT(d)-m)*s**e,l+(c-l)*q**e,d];}
    const fall=mix(d<1.6?.190:.150,.004,flat)*smooth((d+.08)/.30)*(1-.5*smooth((d-3.8)/.4)),y=Math.max(c-fall,.235),X=Math.max(under(Math.max(d,NOSE+.03),Math.min(y,BELT(Math.max(d,NOSE+.03))))[0]-.012,.110+.05*unit((.2-d)/.2));
    return [m+(X-m)*s**.95,y+(c-y)*q**.95,d];};
   const ks=pick([-1,-.86,-.68,-.48,-.26,-.08,0,.10,.24,.40,.56,.70,.82,.91,.97,1],[-1,-.75,-.45,-.15,0,.18,.40,.62,.80,.93,1],[-1,-.5,0,.35,.70,1],[-1,0,.6,1]);
   face(ds.map(d=>ks.map(k=>z(wing(d,k)))),...P,[.3,1,0]);
   if(hi){face(ds.map(d=>[[1,0,0],[1,-.030,.004],[1,-.034,.060]].map(([k,x,y],i)=>{const p=wing(d,k);return z([p[0]+x,p[1]+(i===2?Math.min(.05,CREST(d)-p[1]):y),p[2]]);})),coal,satin,I);
    rod(ds.map(d=>{const p=wing(d,1);return [p[0]-.004,p[1]+.002,p[2]];}),.0080,...P,pick(7,5,4,4));
    // the dark wells behind the openings
    for(const [c,y,r] of ARCHES)face([0,1].map(k=>K(pick(18,11,6,4),c<1?-1.1:-1.45,c<1?1.45:1.2).map(a=>z([k?.480:OUT(c)-.040,y+(r+.015)*Math.cos(a),c+(r+.015)*Math.sin(a)]))),ink,satin,D);
    for(const [c,y,r] of ARCHES)face([0,1].map(k=>K(pick(18,11,6,4),c<1?-1.1:-1.45,c<1?1.45:1.2).map(a=>z([.480,k?Math.min(.30,y+(r+.015)*Math.cos(a)):y+(r+.015)*Math.cos(a),c+(r+.015)*Math.sin(a)]))),ink,satin,O);}
   // ribs on the board
   if(close)for(let j=0;j<6;j++)rod([[.715+j*.021,.278,1.52],[.715+j*.021,.278,2.66]],.0040,ink,satin,4);
  });

  const v0=g.n;
  // ==== inside: dash, wheel, a bench, dark walls ====
  face([[.470,1.50],[.470,2.70],[1.12,2.84]].map(([y,d])=>[-1,0,1].map(s=>z([s*.585,y,d]))),ink,plain,U);
  form(0,[[1.600,1.02,.90,1.130],[1.620,1.06,.88,1.150],[1.700,1.06,.88,1.140],[1.715,1.02,.92,1.110]],dark,satin,{e:5});
  form(0,[[1.990,.98,.560,.760],[2.020,1.10,.550,.790],[2.430,1.10,.550,.750],[2.450,1.00,.560,.720]],tan,hide,{e:4.5,seg:22});
  form(0,[[2.370,1.00,.700,1.120],[2.395,1.12,.690,1.180],[2.500,1.12,.690,1.200],[2.530,1.02,.720,1.150]],tan,hide,{e:4,seg:22});
  if(close)for(let k=-6;k<7;k++)rod([[k*.080,.788,2.06],[k*.080,.772,2.33],[k*.080,.830,2.376],[k*.080,1.130,2.386]],.0050,tint(tan,.6),hide,4);
  {const o=[-.290,1.130,1.845],ax=[0,.42,.91],at=turned(z(o),ax),v=g.n,R=.170;
   spin(g,(r,_,a)=>at(R+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),ink,gloss);
   if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(R,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   rod([[-.290,1.125,1.830],[-.290,.980,1.600]],.016,coal,gloss,pick(8,6,4,4));}

  for(let i=v0;i<g.n;i++){const k=i*17;g.v[k+1]-=.140;g.v[k+2]-=.150;if(g.v[k+16]===3){g.v[k+14]-=.140;g.v[k+15]-=.150;}}

  // ==== the body ====
  const R=pick(5,3,2,1),[s0,s1]=SCREEN,[l0,l1,lk]=LID;
  // The rows of a curved panel round an opening: rings that pass from the opening's rounded edge out to the panel's own.
  const frame=(at,[u0,u1,v0,v1],w,q)=>{
   const n=2*Math.ceil(R/2),e=pick(8,5,2,1),i0=rounded(w,q,n),corner=(i)=>{const c=Math.floor(i/(n+1)),t=i%(n+1)/n,[u,v]=i0[i],U=c===0||c===3?u1:u0,V=c<2?v1:v0,a=c%2?[u,V]:[U,v],b=c%2?[U,v]:[u,V];return t<.5?a.map((x,j)=>mix(x,[U,V][j],t*2)):[U,V].map((x,j)=>mix(x,b[j],t*2-1));};
   const inn=[],out=[],N=i0.length;for(let i=0;i<=N;i++){const a=i%N;inn.push(i0[a]);out.push(corner(a));if(i<N&&(i+1)%(n+1)===0){const b=(i+1)%N,A=corner(a),B2=corner(b);for(let j=1;j<e;j++){inn.push(i0[a].map((x,k)=>mix(x,i0[b][k],j/e)));out.push(A.map((x,k)=>mix(x,B2[k],j/e)));}}}
   return K(pick(5,4,2,1),0,1).map(t=>out.map((o,i)=>at(mix(o[0],inn[i][0],t),mix(o[1],inn[i][1],t))));};
  // A panel with an opening: bead round it, its return, the glass behind.
  const window=(at,box,w,q,n,bead=P)=>{
   if(hi){face(frame(at,box,w,q),...P,n);const loop=(o,l)=>{const p=rounded([w[0]-o,w[1]+o,w[2]-o,w[3]+o],q+o*.6,R),e=pick(8,5,2,1),m=R+1;return [...p,p[0]].flatMap((a,i,l2)=>i<l2.length-1&&(i+1)%m===0?K(e,0,1).slice(0,-1).map(t=>a.map((x,k)=>mix(x,l2[i+1][k],t))):[a]).map(([u,v])=>at(u,v,l));};
    if(close)face([[.020,.0005],[.015,.006],[.005,.007],[0,-.002]].map(([o,l])=>loop(o,l)),...bead,n);face([loop(0,0),loop(0,-.024)],...P,U);}
   else face(K(3,box[0],box[1]).map(u=>K(4,box[2],box[3]).map(v=>at(u,v))),...P,n);
   face(K(8,w[0]-.008,w[1]+.008).map(u=>K(6,w[2]-.008,w[3]+.008).map(v=>at(u,v,hi?-.016:.006))),glass,GLASS,n);};
  const door=[1.420,2.250],kh=.52,front=[NOSE,.068,.080,.098,.125,.170,.240];
  twin(()=>{
   // below the belt: black round the nose, then the paint
   const low=(ds,c)=>face(ds.map(d=>K(pick(8,5,3,2),0,1).map(t=>flank(d,mix(BELT(d),Math.min(FOOT(d),BELT(d)-.02),t)))),...c,O);
   const nose=hi?front:[NOSE,.10,.240],mid=[...K(pick(30,16,8,5),.240,3.60),...K(pick(9,6,3,2),3.60,TAIL).slice(1)];
   low(nose,P);low(mid,P);
   // above it: the bonnet; the side with its window; the quarter; the tail beside and below the lid
   const top=(ds,k0,k1,n,c=P)=>face(ds.map(d=>K(n,k0,k1).map(k=>hood(d,k))),...c,[.2,1,0]);
   top(nose,0,1,pick(14,9,5,3));top(K(pick(14,8,4,2),.240,s0),0,1,pick(14,9,5,3));
   top(K(pick(6,4,2,1),s0,door[0]),0,kh,pick(7,4,2,1));
   window(hood,[door[0],door[1],0,kh],[1.555,2.165,.080,.460],.060,O);window(hood,[door[1],2.760,0,kh],[2.330,2.630,.085,.440],.090,O);
   top(K(pick(8,5,3,1),2.760,l0),0,kh,pick(7,4,2,1));top(K(pick(10,6,3,2),s1+.030,2.620),kh,1,pick(9,6,3,2));
   top(K(pick(10,6,3,2),2.930,l0),kh,1,pick(9,6,3,2));
   top(K(pick(14,8,4,2),l0,l1),0,lk,pick(8,5,3,2));top(K(pick(9,6,3,2),l1,TAIL),0,1,pick(14,9,5,3));
   {const e=K(pick(14,9,5,3),0,1).map(k=>hood(TAIL,k)),m=[0,.390,dz(TAIL+.006)];face([e,e.map(()=>m)],...P,B);const f=K(4,0,1).map(t=>flank(TAIL,mix(BELT(TAIL),FOOT(TAIL),t)));face([f,f.map(()=>m)],...P,B);face([[flank(TAIL,FOOT(TAIL)),m],[z([0,FOOT(TAIL),TAIL]),m]],...P,B);}
  });
  // the screen in two panes behind a bright bar, the small window over the boot
  window((s,d,l)=>hood(d,s,l),[kh,2-kh,s0,s1+.030],[.590,1.410,s0+.036,s1-.016],.040,[0,.6,-1],P);
  if(hi)rod(K(6,s0+.03,s1-.014).map(d=>{const p=hood(d,1,-.004);return [0,p[1],p[2]-dz(0)];}),.0080,...bright,pick(7,5,4,4));
  window((s,d,l)=>hood(d,s,l),[kh,2-kh,2.620,2.930],[.640,1.360,2.700,2.850],.034,[0,1,.4]);
  if(close)for(const s of [-1,1])rod([[s*.07,TOP(1.335)+.006,1.350],[s*.28,1.230,1.450]],.0050,...bright,5);

  // ==== the nose: a pointed plated grille of upright bars, a band along the bonnet, lamps on the wings ====
  twin(()=>{
   const row=(y,o)=>{ // (the points of the nose at one height, out to an offset o)
    const p=[];for(const d of [NOSE,.063,.068,.076,.088,.104,.126,.154,.190]){const b=BELT(d),x=y<=b?under(d,y)[0]:(()=>{const t=unit((y-b)/Math.max(.001,TOP(d)-b));return WIDE(d)*Math.max(0,1-t**POWER(d))**(1/POWER(d));})();p.push([x,y,lean(d,y)-.004]);}return p;};
   const at=(x,y,l=0)=>{const p=row(y);let i=0;while(i<p.length-2&&p[i+1][0]<x)i++;const a=p[i],b=p[i+1],t=unit((x-a[0])/((b[0]-a[0])||1));return z([x,y,mix(a[2],b[2],t)-l]);};
   const W=y=>.186*Math.sqrt(Math.max(0,1-unit((y-.520)/.250)**2.0))*(1-.16*unit((.520-y)/.150)),y0=.375,y1=.760;
   face(K(pick(14,9,5,3),y0,y1).map(y=>K(6,0,1).map(t=>at(W(y)*t,y,.002))),deep,grille,F);
   const n=pick(17,11,5,0);for(let j=0;j<n;j++){const y=mix(y0+.012,y1-.014,j/(n-1)),w=W(y)-.004;if(w>.012)rod([0,.35,.7,1].map(t=>{const p=at(w*t,y,.006);return [p[0],p[1],p[2]-dz(0)];}),hero?.0046:.0060,...bright,pick(5,4,4,4));}
   if(hi){rod([...K(pick(18,11,6,3),y0,y1-.001).map(y=>{const p=at(W(y),y,.005);return [p[0],p[1],p[2]-dz(0)];})],.0085,...bright,pick(7,5,4,4));rod([0,.5,1].map(t=>{const p=at(W(y0)*t,y0,.005);return [p[0],p[1],p[2]-dz(0)];}),.0085,...bright,pick(7,5,4,4));
    // the bright spear down the middle, up over the brow of the bonnet
    rod([...K(6,y0,.900).map(y=>{const p=at(0,y,.007);return [0,p[1],p[2]-dz(0)];}),...K(5,.10,.46).map(d=>[0,TOP(d)+.004,lean(d,TOP(d))])],.0080,...bright,pick(7,5,4,4));}
   // lamps let into the wings, each in a bright oval rim
   {const c=[.600,.652,.034],o=turned(z(c),[.10,.16,-1]),M=pick(30,20,10,6);spin(g,o,hi?[[.0005,-.10],[.090,-.10],[.104,-.020],[.103,.000],[.094,.010],[.086,.004]]:[[.104,-.06],[.090,.006]],M,...chrome);spin(g,o,[[.088,.004],[.070,.016],[.038,.026],[.0005,.030]],M,[.80,.82,.84],LENS);}
   if(!hi)return;
   // the hinge band along the bonnet's side, its lower shut line, three bright louvre strips
   const s=(at,pts,w=.0045,l=.0030,c=[shut,satin])=>grid(g,pts.map(([u,v],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-w,w].map(o=>at(u-(b[1]-a[1])/q*o,v+(b[0]-a[0])/q*o,l));}),...c,false);
   const m=pick(18,11,5,2);
   s(hood,K(m,0,1).map(k=>[1.310,k*.98]),.0045);s(flank,K(m,.340,1.310).map(d=>[d,BELT(d)-.080]),.0045);s(flank,K(3,.904,.970).map(y=>[1.310,y]));
   // the door, its hinges and handle; the edge of the lid
   s(flank,[...K(m,1.004,.310).map(y=>[1.410,y]),...K(m,1.422,2.238).map(d=>[d,.298]),...K(m,.310,1.036).map(y=>[2.250,y])]);
   if(close)for(const y of [.500,.880])drum([under(1.41,y)[0]+.005,y,1.410],'y',[[.0005,-.032],[.011,-.030],[.011,.030],[.0005,.032]],...P,9);
   {const x=under(2.16,.93)[0]+.004;drum([x,.930,2.170],'x',[[.018,-.002],[.018,.010],[.008,.014],[.008,.030]],...bright,pick(12,9,6,4));rod([[x+.030,.930,2.176],[x+.036,.928,2.110],[x+.034,.924,2.060]],.0075,...bright,pick(7,5,4,4));}
   if(close)rod(K(26,.300,3.000).map(d=>{const p=flank(d,BELT(d)-.004,.001);return [p[0],p[1],p[2]-dz(0)];}),.0058,...P,5);
   // tail lamps: a flat bright chevron on each wing
   {const o=[.670,.600,4.190],q=turned(z(o),[.30,.35,1]);spin(g,q,[[.0005,-.05],[.058,-.03],[.060,.004],[.052,.012]],pick(20,12,7,5),...chrome);spin(g,q,[[.053,.010],[.030,.020],[.0005,.024]],pick(20,12,7,5),scarlet,LIGHT);}
  });
  if(hero)tag(ctx,.372,dz(TAIL)+.008,1,'CLUB 40',[.012,.012,.013],[.86,.86,.84],.220,.068);

  // ==== the boot: a painted tray with a spare wheel lying in it and a strapped case ====
  if(hi){twin(()=>{const e=K(pick(16,10,5,3),l0,l1),y=d=>.500,X=d=>Math.max(.05,hood(d,lk)[0]-.012);
    face([e.map(d=>hood(d,lk)),e.map(d=>{const p=hood(d,lk,-.030);return [p[0]-.016,p[1],p[2]];}),e.map(d=>z([X(d)*.96,y(d),d]))],tint(paint,.45),PAINT,I);
    face(e.map(d=>[0,.5,1].map(t=>z([X(d)*.96*t,y(d),d]))),[.030,.030,.034],plain,U);
    for(const [d,n] of [[l0,B],[l1,F]])face([0,1].map(t=>K(6,lk,1).map(k=>{const p=hood(d,k,-.004);return t?[p[0]*.96,y(d),p[2]]:p;})),tint(paint,.45),PAINT,n);});
   const c=[0,.600,3.400];drum(c,'y',[[.150,-.075],[.250,-.078],[.272,-.050],[.276,0],[.272,.050],[.250,.078],[.150,.075]],[.016,.017,.019],rubber,pick(48,32,16,8));
   drum(c,'y',[[.156,.070],[.150,.076],[.140,.066],[.120,.020],[.060,.030],[.056,.050],[.0005,.056]],...bright,pick(44,28,14,8));
   if(close)for(let k=0;k<8;k++){const a=k*Math.PI/4;drum([.092*Math.cos(a),.624,3.400+.092*Math.sin(a)],'y',[[.018,-.002],[.018,.006],[.012,.008],[.0005,.003]],ink,satin,12);}
   form(0,[[3.760,.420,.510,.640],[3.772,.460,.502,.656],[3.880,.460,.502,.656],[3.892,.420,.510,.640]],tan,hide,{e:6,seg:22});if(close)for(const x of [-.13,.13])form(x,[[3.754,.030,.506,.650],[3.768,.030,.498,.662],[3.885,.030,.498,.662],[3.898,.030,.506,.650]],[.12,.05,.02],hide,{e:6});}
  // ==== the lid itself, from here on ====
  const mark=g.n;
  twin(()=>{const ds=K(pick(26,16,6,3),l0+.003,l1-.004),ks=K(pick(15,10,5,3),lk+.004,1);
   face(ds.map(d=>ks.map(k=>hood(d,k))),...P,[.2,1,.2]);if(!hi)return;
   face(ds.map(d=>ks.map(k=>hood(d,k,-.020))),tint(paint,.45),PAINT,[-.2,-1,-.2]);
   const rim=[...ds.map(d=>[d,lk+.004]),...ks.slice(1).map(k=>[l1-.004,k])];face([rim.map(([d,k])=>hood(d,k)),rim.map(([d,k])=>hood(d,k,-.020))],...P,[1,0,1]);
   face([ks.map(k=>hood(l0+.003,k)),ks.map(k=>hood(l0+.003,k,-.020))],...P,F);
   // ribs under it, hinges at its head
   if(close){rod(K(8,l0+.10,l1-.10).map(d=>{const p=hood(d,.72,-.028);return [p[0],p[1],p[2]-dz(0)];}),.014,tint(paint,.45),PAINT,6);rod([[.300,TOP(l0)-.055,l0-.004],[.300,TOP(l0)-.075,l0+.070]],.014,...bright,8);}});
  // the handle in the middle of its foot
  {const p=hood(3.930,1,.002),b=[p[0],p[1],p[2]-dz(0)];drum(b,'y',[[.020,-.004],[.020,.010],[.010,.016],[.0005,.018]],...bright,pick(14,9,6,4));if(hi)rod([[-.055,b[1]+.022,b[2]],[0,b[1]+.026,b[2]],[.055,b[1]+.022,b[2]]],.0085,...bright,pick(7,5,4,4));}
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers04d(){
 return {
 // The lid of the boot turns up about its front edge.
 coupe40({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=TOP(LID[0])-.010;g.v[o+15]=G.z0+LID[0];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES04D,wheels:WHEELS04D,features:features04d,openers:openers04d};
