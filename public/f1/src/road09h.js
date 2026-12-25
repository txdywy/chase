// The Red Baron, a show rod with a steel helmet for a roof that Tom Daniel drew in 1968 and a toy maker cast two years later, in its form
// for the 2009 Red Line Club: a tub with cut-down sides, a straight six in the open behind an upright radiator, front wings that spread
// from the frame like leaves. Here the helmet tips back over the seats. From photographs of the casting from every side; no scans,
// third-party meshes or badges, and the mark on the helmet is a made-up propeller.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded,holed} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [d, value] points.
const flow=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=unit((d-a[0])/h);return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};

// Distances run back from the prow. Axles; the start of the tub's sides, the cowl, where the tail turns in; the pin [height, distance].
const A=.300,Z=A+2.300,BOW=.560,COWL=1.400,DASH=1.700,END=2.690,PIN=[1.030,2.700];
const PLAN=flow([[BOW,.262],[.900,.300],[COWL,.345],[1.750,.385],[2.100,.420],[2.690,.440]]);
const TOP=flow([[BOW,.610],[.900,.670],[1.250,.700],[COWL,.745],[1.480,.860],[1.560,.930],[1.680,.950],[1.730,.900],[1.800,.780],[1.900,.690],[2.010,.665],[2.110,.700],[2.210,.830],[2.320,.970],[2.420,1.012],[2.690,1.020]]);
const FOOT=flow([[BOW,.360],[2.000,.350],[2.160,.420],[2.340,.700],[2.690,.720]]);
// The helmet by its height, 0 at its lowest edge and 1 at the crown: half width, front and back.
const WIDE=flow([[0,.478],[.12,.444],[.30,.412],[.55,.388],[.78,.350],[.90,.290],[.965,.200],[1,.020]]);
const FORE=flow([[0,1.560],[.25,1.655],[.34,1.725],[.55,1.785],[.78,1.835],[.90,1.905],[.965,1.985],[1,2.110]]);
const AFT=flow([[0,2.755],[.12,2.690],[.30,2.625],[.55,2.560],[.78,2.480],[.90,2.390],[.965,2.290],[1,2.150]]);
const LOW=1.030,HIGH=1.645;

export const SHAPES09H={
 redbaron:{
  // (the skin of the shared body is dropped again in features09h: every panel of this one is its own)
  front:A,length:3.040,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.02,
  shoulder:[.030,.025],sill:.330,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.600,.590,.280],[COWL,.930,.920,.400],[2.40,.960,.950,.440],[3.040,.940,.930,.440]],
  nose:[[.40,.01],[.50,0],[.58,.004]],tail:[[.40,.01],[.70,0],[.94,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.620,.92],top:[1.640,.95,1.10],bow:0,bare:true},a:1.600,b:1.720,c:2.500,d:2.640,base:.400,roof:.340,door:2.100,quarter:2.40,frit:.5},
  seat:2.120,trimming:['#17181b','#0e0f11'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.330),floor:()=>.330,
 },
};
export const WHEELS09H={
 // six bright wedges, broad at the lip, over a dark well
 redbaron:{polished:true,count:6,width:.0360,lip:.026,twist:0,dish:.014,taper:[.60,.95,1.40,1.95],caliper:'#1c1d20',cap:'#d9dcdf'},
};

// The tub's side at (distance, height), rolled under at its foot.
const sideX=(d,y)=>PLAN(d)-.030*unit((.52-y)/.20)**1.5;
const TURN=2.500;
// A line round the tub at one height, k 0…1 along the side, 1…2 round the tail to its middle.
const round=(y,k)=>{if(k<=1)return [sideX(mix(BOW,TURN,k),y),mix(BOW,TURN,k)];const a=(k-1)*Math.PI/2,n=.72;return [sideX(TURN,y)*Math.cos(a)**n,TURN+(END-.05*unit((1.0-y)/.3)-TURN)*Math.sin(a)**n];};
// The helmet at an angle from the front, a height 0…1 and a little way out.
const OVAL=2/2.25,helm=(a,v,l=0)=>{const w=WIDE(v)+l,f=FORE(v)-l,b=AFT(v)+l,c=Math.cos(a),s=Math.sin(a);return [w*Math.sign(s)*Math.abs(s)**OVAL,mix(LOW,HIGH,v)+l*unit((v-.7)/.3),(f+b)/2-(b-f)/2*Math.sign(c)*Math.abs(c)**OVAL];};
const brim=a=>.255*(1-smooth((a-1.02)/.52));

export function features09h(kit){
 const {C,LIGHT,CHROME,METAL,GLASS,glass,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),plain=C(.62,.02,.05),hide=C(.55,.03,.05),plated=C(.13,.92,.50);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],HIDE=[[.018,.018,.021],C(.46,.03,.05)],SEW=[.10,.10,.11],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],iron=[[.40,.41,.42],C(.22,.90,.50)],chrome=[steel,CHROME];
 return {
 redbaron(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum,box}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.13);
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

  const n8=pick(10,7,5,4),n16=pick(20,12,7,5);

  // ==== the plated pan under it all, in two halves, with its axles ====
  twin(()=>{
   grid(g,[.180,.420,1.000,1.540,2.050,2.600,2.780].map((d,i)=>{const w=[.270,.270,.300,.355,.360,.300,.270][i],y=[.330,.330,.345,.350,.350,.380,.400][i];return [[0,y+.012],[w-.02,y+.012],[w,y],[w,y-.055],[w-.02,y-.070],[0,y-.070]].map(([x,v])=>z([x,v,d]));}),...bright,true);
   if(hi)rod([[.368,.318,1.000],[.374,.316,1.540],[.374,.316,2.050]],.014,...bright,n8);
   if(hi)form(.300,[[1.545,.150,.270,.375],[1.560,.165,.262,.382],[1.590,.165,.262,.382],[1.605,.150,.270,.375]],...bright,{e:5});
   // the ends of the front beam, each with its short arm
   form(.390,[[A-.050,.110,.220,.300],[A-.035,.130,.210,.312],[A+.035,.130,.210,.312],[A+.050,.110,.220,.300]],...bright,{e:5});
   rod([[.42,G.rF,A],[.690,G.rF,A]],.017,...bright,n8);
   if(hi)rod([[.300,.350,.780],[.420,.300,.500],[.560,.250,A+.05]],.013,...bright,n8);
  });
  form(0,[[.140,.540,.200,.290],[.155,.580,.190,.300],[.400,.580,.190,.300],[.420,.540,.200,.290]],...bright,{e:5,seg:18});
  // ==== the box over the front axle: a painted crate with a flat face and ribs across its lid ====
  {const lid=d=>.500+.060*unit((d-.110)/.44),R=[[.060,.262,.262,-.008],[.068,.280,.248,.006],[.110,.286,.244,0],[.330,.276,.250,0],[.570,.262,.300,0]].map(([d,w,b,t])=>({x:0,z:dz(d),w:2*w,bot:b,top:lid(d)+t,e:9}));g.loft(R,{seg:pick(28,16,8,6),sub:1,c:paint,m:PAINT});
   if(hi)for(let j=0;j<5;j+=close?1:2){const d=.140+j*.052;rod([[-.250,lid(d)+.002,d],[0,lid(d)+.002,d],[.250,lid(d)+.002,d]],.0095,...P,n8);}}

  // ==== the radiator: an upright plated shell with cut corners, a dark core in it, two filler caps, a drum of a lamp each side ====
  {const D0=.560,ring=(k,d,q=0)=>[[-.200,.480],[-.200,.780],[-.120,.880],[.120,.880],[.200,.780],[.200,.480]].map(([x,y])=>[x*(1-k),mix(y,.680,k)+q,d]);
   const edge=(k,d)=>{const r=ring(k,d);return [...r,r[0]].map(z);};
   face([edge(0,D0+.110),edge(0,D0+.012),edge(.03,D0),edge(.13,D0-.002),edge(.17,D0+.010),edge(.18,D0+.040)],...bright,F);
   {const r=edge(.17,D0+.038),c=z([0,.680,D0+.038]);face([r,r.map(()=>c)],deep,grille,F);const b=edge(0,D0+.110),e=z([0,.680,D0+.110]);face([b,b.map(()=>e)],...bright,B);}
   if(hi){const n=close?9:5;for(let j=1;j<n;j++){const x=mix(-.166,.166,j/n),h=Math.min(.840,.840-(Math.abs(x)-.100)*1.2);rod([[x,.516,D0+.032],[x,h,D0+.032]],.0042,...bright,4);}
    // (four ribs that spread from its middle like the blades of a propeller)
    for(const [x,y] of [[-.140,.800],[.140,.800],[-.150,.540],[.150,.540]])rod([[0,.680,D0+.020],[x*.5,mix(.680,y,.5),D0+.012],[x,y,D0+.024]],.0100,...bright,n8);drum([0,.680,D0+.020],'z',[[.0005,-.020],[.018,-.016],[.026,0]],...bright,n16);}
   drum([-.030,.878,D0+.060],'y',[[.030,-.004],[.032,.014],[.018,.022],[.018,.034],[.034,.050],[.040,.076],[.030,.104],[.0005,.112]],...bright,n16);
   drum([.085,.872,D0+.066],'y',[[.028,-.004],[.028,.080],[.023,.088],[.0005,.090]],...bright,n16);
   twin(()=>{const o=[.268,.762,.580];drum(o,'z',hi?[[.0005,.092],[.026,.086],[.044,.060],[.056,.020],[.060,-.016],[.052,-.024]]:[[.0005,.08],[.060,-.016]],...bright,n16);drum(o,'z',[[.0005,-.040],[.028,-.034],[.052,-.018]],[.80,.82,.84],kit.LENS,n16);
    rod([[.190,.720,.60],[.240,.724,.61],[.264,.740,.612]],.012,...bright,n8);});}

  // ==== the engine: a long straight six, six rockers in a row along its head, six pipes out of its right side, a boxy intake on its left ====
  {const D0=.720,D1=1.360,at=j=>D0+.060+j*.104;
   form(0,[[D0,.200,.330,.620],[D0+.02,.230,.320,.640],[D1-.02,.230,.320,.640],[D1,.210,.330,.620]],...bright,{e:6,seg:18});
   form(0,[[D0+.01,.180,.620,.760],[D0+.025,.200,.620,.775],[D1-.025,.200,.620,.775],[D1-.01,.180,.620,.760]],...bright,{e:6,seg:18});
   form(-.010,[[D0+.02,.100,.770,.832],[D0+.04,.118,.768,.844],[D1-.04,.118,.768,.844],[D1-.02,.100,.770,.832]],...bright,{e:3.5,seg:18});
   for(let j=0;j<6;j++){const d=at(j);
    if(hi){drum([-.010,.846,d],'y',[[.026,-.010],[.026,.012],[.016,.016],[.016,.030],[.022,.034],[.022,.046],[.0005,.050]],...bright,n8);
     rod([[-.082,.800,d-.016],[-.040,.872,d-.016],[.030,.872,d-.016],[.070,.800,d-.016]],.0085,...bright,6);
     if(close)for(const y of [.655,.690,.725])rod([[.101,y,d-.035],[.104,y,d],[.101,y,d+.035]],.0060,...bright,5);}
    // (car's right: every pipe comes up out of the head, turns over and runs back and down beside the tub)
    limb([[-.090,.730,d,.024],[-.190,.750,d+.012,.026],[-.300,.735,d+.060,.027],[-.375,.690,d+.150,.028],[-.415,.640,d+.250,.029]],...bright,n8,pick(4,3,2,1));
    if(hi)drum([-.415,.640,d+.250],'z',[[.029,-.004],[.032,.006],[.024,.004],[.0005,-.020]],...bright,n8);}
   form(.200,[[D0+.07,.150,.650,.800],[D0+.09,.180,.640,.815],[D1-.16,.180,.640,.815],[D1-.14,.150,.650,.800]],...bright,{e:6,seg:16});
   if(hi)for(const d of [D0+.17,D0+.29,D0+.41])rod([[.292,.640,d],[.294,.730,d],[.286,.818,d],[.200,.822,d],[.112,.816,d]],.0080,...bright,6);
   if(hi)for(const d of [D0+.20,D0+.38])drum([.200,.812,d],'y',[[.036,0],[.036,.030],[.046,.044],[.040,.048],[.028,.030]],...bright,n16);
   if(close)for(const d of [D0+.20,D0+.38])drum([.200,.812,d],'y',[[.030,.026],[.0005,.024]],deep,grille,12);
   if(hi){for(const [y,r] of [[.420,.076],[.680,.050]])drum([0,y,D0-.004],'z',[[.0005,-.036],[r*.6,-.036],[r,-.030],[r,-.010],[r*.7,-.006],[r*.7,.02]],...bright,n16);
    grid(g,range(pick(4,3,2,2),t=>range(pick(6,4,2,2),u=>{const a=t*2*Math.PI;return z([(.018+.080*u)*Math.cos(a)-.016*Math.sin(a),.680+(.018+.080*u)*Math.sin(a)+.016*Math.cos(a),D0-.052]);})),...bright,true);}
   form(0,[[D1-.01,.190,.340,.560],[D1+.10,.160,.330,.500],[1.80,.120,.330,.440]],...bright,{e:4});}

  // ==== the tub ====
  const skin=(k,y,l=0)=>{const [x,d]=round(y,k),e=round(y,Math.max(0,k-.01)),f=round(y,Math.min(1.999,k+.01)),dx=f[0]-e[0],dd=f[1]-e[1],q=Math.hypot(dx,dd)||1;return z([Math.max(0,x+l*dd/q),y,d-l*dx/q]);};
  const deg=k=>round(.8,k)[1],kd=d=>(d-BOW)/(TURN-BOW);
  // (more stations where its edge climbs and falls)
  const ks=[...(hi&&!close?[BOW,1.05,1.34,1.42,1.50,1.60,1.70,1.76,1.84,1.94,2.06,2.16,2.24,2.34,TURN]:hi?[BOW,.80,1.05,1.25,1.34,1.40,1.44,1.48,1.52,1.56,1.62,1.68,1.71,1.74,1.77,1.80,1.85,1.90,1.96,2.02,2.08,2.13,2.18,2.22,2.27,2.32,2.38,2.44,TURN]:[BOW,1.25,1.42,1.54,1.68,1.80,2.00,2.18,2.32,TURN]).map(kd),...K(pick(12,8,4,2),1,1.9999).slice(1)];
  const topAt=k=>TOP(deg(k)),footAt=k=>FOOT(deg(k));
  twin(()=>{
   face(K(pick(9,5,3,2),0,1).map(t=>ks.map(k=>skin(k,mix(topAt(k)-.010,footAt(k),t)))),...P,[1,0,.2]);
   // its edge, rolled over, and its inside
   const lip=pr=>face(pr.map(([o,l])=>ks.map(k=>skin(k,topAt(k)+o,l))),...P,U);
   lip(hi?[[-.010,0],[-.003,-.002],[0,-.008],[0,-.018],[-.006,-.024]]:[[-.010,0],[0,-.012],[-.006,-.024]]);
   if(hi)face([0,.5,1].map(t=>ks.map(k=>skin(k,mix(topAt(k)-.006,Math.max(.370,footAt(k)-.01),t),-.024))),tint(paint,.35),satin,I);
   if(hi)face([0,-.024].map(l=>ks.map(k=>skin(k,footAt(k),l))),...P,D);
   // a drip of a line where the door would be, a hinge at each end of it
   if(close){for(const d of [1.560,2.040])grid(g,K(6,0,1).map(t=>[-.0035,.0035].map(o=>{const y=mix(TOP(d)-.035,.420,t);return z([sideX(d,y)+.002,y,d+o]);})),shut,satin,false);}
   // ---- a pair of plated horns along the cowl, ribbed round their barrels, on two feet ----
   {const x=.420,y=.760;drum([x,y,1.500],'z',hi?[[.0005,-.190],[.014,-.190],[.017,-.180],[.017,-.150],...K(close?7:4,-.140,.120).flatMap(v=>[[.030,v],[.030,v+.018],[.021,v+.022],[.021,v+.034]]),[.027,.165],[.027,.215],[.012,.220],[.012,.250],[.0005,.252]]:[[.0005,-.19],[.026,-.14],[.026,.21],[.0005,.25]],...bright,pick(14,9,6,5));
    if(hi)for(const d of [1.420,1.640])rod([[.340,y-.040,d],[.385,y-.036,d],[x,y,d]],.012,...bright,n8);}
  });
  // ---- the cowl: an arch from side to side that rises towards the seats, a sunk panel in its front, instruments behind ----
  {const H=flow([[1.400,.850],[1.480,.925],[1.560,.965],[1.660,.985],[DASH,.982]]),xs=K(pick(16,10,5,3),-1,1),arch=(d,k=0)=>xs.map(t=>{const w=PLAN(d)-.016-k,lo=TOP(d)-.020;return [w*t,mix(lo,H(d)-k,(1-Math.abs(t)**3.2)**.6),d];});
   const ds=hi?[1.400,1.430,1.470,1.520,1.580,1.640,DASH-.010,DASH]:[1.400,1.480,1.580,DASH];
   face(ds.map((d,i)=>arch(d,i===ds.length-1?.008:0).map(z)),...P,U);
   const front=(k,l)=>arch(1.400,k).map(p=>z([p[0],p[1],1.400+l]));
   face(hi?[front(0,0),front(.006,-.006),front(.018,-.008),front(.032,-.004),front(.036,.026)]:[front(0,0),front(.034,.020)],...P,F);
   {const r=front(.034,.024);face([r,r.map(p=>[p[0]*.97,.400,p[2]])],tint(paint,.55),PAINT,F);}
   {const r=arch(DASH,.008);face([r.map(z),r.map(p=>z([p[0]*.98,.560,DASH+.010]))],ink,plain,B);}
   if(close)for(const [x,r] of [[-.220,.040],[-.120,.034],[-.300,.026],[.060,.026]]){drum([x,.880,DASH+.004],'z',[[r-.006,.004],[r,.012],[r+.006,.004]],...bright,n16);drum([x,.880,DASH+.004],'z',[[r-.004,.006],[.0005,.007]],[.82,.80,.74],enamel,n16);if(close)rod([[x,.880,DASH+.014],[x+r*.5,.880+r*.5,DASH+.014]],.002,scarlet,satin,3);}
   // a low pair of aero screens on its crest
   twin(()=>{const c=.190,at=(u,v)=>z([c+u*.115,.972+v*.088*(1-.55*u*u)-.018*u*u*(c+u*.1>.2?1.6:.8),DASH-.075+v*.040+.020*u*u]);
    face(K(pick(9,6,4,3),-1,1).map(u=>[0,.5,1].map(v=>at(u,v))),glass,GLASS,F);if(hi)rod(K(pick(13,8,4,3),-1,1).map(u=>{const p=at(u,1);return [p[0],p[1],p[2]-dz(0)];}),.0048,...bright,6);});}

  // ==== inside: floor, two shells of black hide, the wheel, the lever ====
  face([1.42,1.80,2.20,2.60].map(d=>[-1,0,1].map(s=>z([s*(PLAN(d)-.030),mix(.372,.420,unit((d-2)/.4)),d]))),ink,plain,U);
  for(const x of [-.205,.205]){const w=.320;
   form(x,[[1.850,w*.86,.400,.500],[1.880,w,.392,.530],[2.180,w,.392,.500],[2.230,w*.9,.400,.480]],...HIDE,{e:4.5,seg:18});
   grid(g,range(pick(9,6,4,3),t=>{const y=mix(.470,.990,t),d=mix(2.190,2.330,t**1.2),q=w*.5*(1-.30*t**4);return range(pick(12,8,5,4),u=>{const a=(u-.5)*Math.PI*1.1;return z([x+q*Math.sin(a),y,d+.075-.075*Math.cos(a)-.020]);});}),...HIDE,false);
   grid(g,range(pick(9,6,4,3),t=>{const y=mix(.470,.990,t),d=mix(2.190,2.330,t**1.2)+.075,q=w*.5*(1-.30*t**4);return range(pick(12,8,5,4),u=>{const a=(u-.5)*Math.PI*1.1;return z([x+q*Math.sin(a),y,d+.075-.075*Math.cos(a)-.020]);});}),...HIDE,true);
   if(close)for(let k=-2;k<=2;k++)rod([[x+k*.055,.534,1.900],[x+k*.055,.508,2.150],[x+k*.055,.700,2.216],[x+k*.055,.900,2.262]],.0040,SEW,hide,4);}
  {const o=[-.205,.900,1.830],ax=[0,.42,.907],at=turned(z(o),ax),v=g.n,R=.135;
   spin(g,(r,_,a)=>at(R+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),ink,gloss);
   if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(R,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   rod([[-.205,.895,1.818],[-.205,.820,DASH-.02]],.016,...bright,n8);}
  if(hi){rod([[0,.400,1.80],[.004,.560,1.860],[0,.640,1.880]],.0090,...bright,6);drum([0,.655,1.882],'y',[[.0005,-.026],[.020,-.016],[.026,0],[.020,.016],[.0005,.026]],ink,gloss,n16);}

  // ==== the front wings: a leaf each side that leaves the tub low behind the wheel, climbs out over it and curls down at its tip ====
  twin(()=>{
   // [distance, inner edge x, its height, outer edge x, its height, crown]
   const L=[[1.180,.300,.500,.345,.520,.004],[1.020,.294,.520,.440,.570,.020],[.860,.288,.540,.610,.640,.040],[.700,.284,.560,.760,.680,.060],[.540,.282,.560,.850,.680,.076],[.380,.284,.545,.876,.655,.082],[.240,.300,.530,.868,.620,.074],[.120,.340,.520,.830,.580,.052],[.050,.420,.530,.740,.560,.022]];
   const f=[1,2,3,4,5].map(i=>flow(L.map(p=>[2-p[0],p[i]]))),ds=K(pick(28,17,9,5),1.180,.050),us=pick([0,.05,.14,.26,.40,.54,.68,.80,.90,.97,1],[0,.12,.32,.56,.80,1],[0,.35,.75,1],[0,.55,1]);
   // (across: up off the frame in a hollow, over a round crown, and down at the edge)
   const at=(d,u,o=0)=>{const [a,ya,b,yb,c]=f.map(q=>q(2-d));return z([mix(a,b,u),mix(ya,yb,u)+c*(1.55*Math.sin(Math.PI*unit(u)**1.55))-.050*(1-smooth((d-.05)/.10))*0-o,d]);};
   face(ds.map(d=>us.map(u=>at(d,u))),...P,U);
   if(hi){grid(g,ds.map(d=>us.map(u=>at(d,u,.013))),coal,satin,false);const raw=p=>[p[0],p[1]-.004,p[2]-dz(0)];
    for(const u of [0,1])rod(ds.map(d=>raw(at(d,u))),.0090,...P,pick(7,5,4,4));rod(us.map(u=>raw(at(.050,u))),.0090,...P,pick(7,5,4,4));}
  });
  // ==== the rear wings: out of the tub beside the seats, over the wheel and down behind it ====
  twin(()=>{
   const c=[G.rR,Z],as=K(pick(36,21,10,6),-1.30,1.90),us=pick([0,.06,.16,.30,.46,.62,.78,.90,.97,1],[0,.14,.34,.58,.82,1],[0,.30,.75,1],[0,.5,1]);
   const at=(a,k,o=0)=>{const lead=smooth((-.45-a)/.85),back=smooth((a-.8)/.8),R=mix(.500+.050*(1-lead)*(1-back),.402,k**2.6)+.095*lead-o,d=c[1]+R*Math.sin(a),x0=d<TURN?sideX(d,.8)-.02:Math.max(.375,PLAN(d)*(1-unit((d-TURN)/(END-TURN))**2.78)**.36-.020)+.030*back,x=mix(x0,.868-.330*lead**1.5-.030*back,k);return z([x,c[0]+R*Math.cos(a)+.060*lead,d]);};
   face(as.map(a=>us.map(k=>at(a,k))),...P,U);
   if(hi){grid(g,as.map(a=>us.map(k=>at(a,k,.014))),coal,satin,false);const raw=p=>[p[0],p[1],p[2]-dz(0)];
    rod(as.map(a=>raw(at(a,1,.003))),.0095,...P,pick(7,5,4,4));rod(us.map(k=>raw(at(as[as.length-1],k,.003))),.0090,...P,pick(7,5,4,4));rod(as.filter(a=>a>.35).map(a=>raw(at(a,0,.003))),.0085,...P,pick(7,5,4,4));}
   {const p=at(1.36,.52,-.004),o=[p[0],p[1],p[2]-dz(0)+.004];drum(o,'z',[[.026,-.020],[.036,.004],[.038,.016],[.031,.024]],...chrome,n16);drum(o,'z',[[.031,.020],[.020,.030],[.0005,.034]],scarlet,LIGHT,n16);}
  });

  // ==== the tail under the tub: a drum of a tank across it with a filler, the final drive on its springs ====
  drum([0,.640,2.735],'x',[[.0005,-.262],[.040,-.262],[.056,-.250],[.064,-.236],[.064,-.216],[.058,-.210],[.058,.210],[.064,.216],[.064,.236],[.056,.250],[.040,.262],[.0005,.262]],...bright,n16);
  if(close)for(const k of [-.5,0,.5])rod([[-.208,.640+.058*Math.sin(k),2.735+.058*Math.cos(k)],[.208,.640+.058*Math.sin(k),2.735+.058*Math.cos(k)]],.0050,...bright,5);
  drum([0,.690,2.735],'y',[[.030,-.010],[.026,.020],[.026,.030],[.056,.040],[.058,.056],[.044,.062],[.0005,.064]],...bright,n16);
  form(0,[[2.560,.480,.340,.560],[2.600,.520,.330,.580],[2.700,.500,.330,.570],[2.740,.440,.340,.540]],...bright,{e:5,seg:18});
  rod([[-.60,G.rR,Z],[.60,G.rR,Z]],.036,...bright,pick(12,8,5,4));
  drum([0,.390,2.700],'z',[[.0005,-.10],[.090,-.10],[.130,-.02],[.120,.050],[.070,.090],[.052,.130],[.052,.160],[.064,.166],[.064,.182],[.040,.190],[.034,.226],[.0005,.236]],...bright,n16);
  twin(()=>{rod([[.050,.420,2.790],[.180,.400,2.800],[.290,.330,2.790]],.026,...bright,n8);if(hi){rod([[.265,.700,2.640],[.280,.560,2.700],[.300,.300,2.760]],.024,...bright,n8);form(.400,[[2.540,.120,.260,.400],[2.560,.140,.250,.410],[2.650,.140,.250,.410],[2.670,.120,.260,.400]],coal,satin,{e:5});}
   rod([[.360,.300,2.10],[.380,.300,2.50],[.380,.330,2.86]],.024,...bright,n8);if(hi)drum([.380,.330,2.86],'z',[[.024,-.004],[.028,.006],[.020,.004],[.0005,-.030]],...bright,n8);});

  const mark=g.n;
  // ==== the helmet: it tips back about the edge it stands on ====
  {const as=K(pick(46,28,12,8),0,Math.PI),vs=pick([0,.06,.13,.22,.33,.46,.58,.68,.77,.84,.895,.935,.965,.985,1],[0,.08,.20,.38,.58,.74,.86,.93,.975,1],[0,.12,.45,.76,.92,1],[0,.3,.8,1]),at=(a,t,l=0)=>helm(a,mix(brim(a),1,t),l);
   twin(()=>{
    face(vs.map(t=>as.map(a=>z(at(a,t)))),...iron,[.3,1,0]);
    // its rolled edge, and the hide that lines it
    if(hi)rod(as.map(a=>at(a,0,.001)),.0090,...iron,n8);
    face(vs.map(t=>as.map(a=>{const p=at(a,Math.min(t,.985),-.016);return z([p[0],p[1]-.010*t,p[2]]);})).reverse(),[.10,.055,.026],hide,I);
    if(hi){// a padded band inside, three rivets each side
     face([[.05,-.016],[.07,-.034],[.18,-.040],[.21,-.016]].map(([t,l])=>as.map(a=>z(at(a,t,l)))),[.16,.090,.045],hide,I);
     for(const [a,t] of [[1.22,.34],[2.05,.30],[2.75,.30]]){const p=at(a,t),q=at(a,t,.01),u=turned(z(p),[q[0]-p[0],q[1]-p[1],q[2]-p[2]]);grid(g,[[.013,0],[.012,.006],[.006,.010],[.0005,.011]].map(([r,l])=>range(n8,k=>u(r,l,k*2*Math.PI))),...iron,false);}}
   });
   // the peg on its crown
   drum([0,HIGH-.004,2.130],'y',[[.030,0],[.030,.006],[.014,.014],[.011,.050],[.014,.056],[.010,.066],[.0005,.068]],...iron,n16);
   // a made-up mark on each side: three blades in a ring
   if(hi)twin(()=>{const M=[2.190,1.300],hx=(d,y)=>{const v=(y-LOW)/(HIGH-LOW),f=FORE(v),b=AFT(v),q=Math.abs((d-(f+b)/2)/((b-f)/2));return WIDE(v)*(1-Math.min(.999,q)**2.25)**(1/2.25);},on=(d,y,l)=>z([hx(M[0]+d,M[1]+y)+l,M[1]+y,M[0]+d]);
    const n=close?40:20,ringed=(r0,r1,l,c)=>face([r0,r1].map(r=>range(n,t=>on(r*Math.cos(t*2*Math.PI),r*Math.sin(t*2*Math.PI),l))),c,satin,O);
    ringed(.122,.098,.0035,ink);
    for(let k=0;k<3;k++){const a=Math.PI/2+k*2*Math.PI/3,c=Math.cos(a),s=Math.sin(a);face([-1,0,1].map(e=>range(close?10:5,t=>{const r=mix(.012,.086,t),w=.024*Math.sin(Math.PI*(.12+.80*t))**.8*e;return on(r*c-w*s,r*s+w*c,.0035);})),ink,satin,O);}
    face([.0005,.019].map(r=>range(close?16:8,t=>on(r*Math.cos(t*2*Math.PI),r*Math.sin(t*2*Math.PI),.0050))),...bright,O);});}
  if(hero)tag(ctx,.500,dz(2.800),1,'TRIPLANE',[.012,.012,.013],[.86,.86,.84],.230,.062);
  ctx.frame=[mark,g.n];
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers09h(){
 return {
 // The helmet tips back about the back of the tub.
 redbaron({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09H,wheels:WHEELS09H,features:features09h,openers:openers09h};
