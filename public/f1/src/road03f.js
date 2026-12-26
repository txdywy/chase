// Hyper Mite, a convention car of 2003, in the form of road04d.js: one seat in a tall egg of a cab on two tiny front wheels, big hind wheels under
// plated guards, a blown eight in the open right behind the driver, a horn on each side of it. The upper half of the cab tips forward. From a
// photograph of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
import {tower10} from './road10b.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [d, value] points.
const flow=l=>d=>{if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=(d-a[0])/h;return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};

// Distances run back from the nose of the cab. Axles; the height at which the cab parts; the pivot at its nose.
const A=.300,Z=1.585,PART=1.330,PIVOT=[1.330,.215];
// The cab in level slices: its nose and its back, half its width, by height.
const FORE=flow([[.130,.060],[.300,.035],[.550,.050],[.940,.112],[1.300,.196],[1.630,.306],[1.900,.462],[2.080,.640],[2.180,.800],[2.240,.930]]);
const AFT=flow([[.130,.900],[.600,.905],[.980,.930],[1.120,1.020],[1.240,1.150],[1.330,1.180],[1.460,1.120],[1.600,1.030],[1.800,1.000],[2.240,1.000]]);
const HALF=flow([[.130,.400],[.420,.440],[.600,.520],[.800,.592],[1.100,.630],[1.400,.628],[1.700,.572],[1.950,.474],[2.100,.380],[2.200,.280],[2.240,.215]]);
// A point of it: u from 0 at the nose round to 1 at the back (below 0 on the other side), y its height.
const cab=(u,y)=>{const t=Math.abs(u)*Math.PI,c=Math.cos(t),s=Math.max(0,Math.sin(t)),n=c>0?2/2.3:2/4.4,f=FORE(y),b=AFT(y),w=HALF(y);return [Math.sign(u||1)*w*s**n,y,(f+b)/2-(b-f)/2*Math.sign(c)*Math.abs(c)**n];};
const MILL={hole:[1.3,2.1],half:.3,K:.98,up:.800,mid:1.715,well:false,horns:true};

export const SHAPES03F={
 hypermite:{
  // (the skin of the shared body is dropped again in features03f: every panel of this one is its own)
  front:A,length:2.240,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.20,
  shoulder:[.030,.025],sill:.170,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,1.200,1.190,.500],[.70,1.300,1.290,.560],[1.50,1.100,1.090,.500],[2.240,.900,.890,.420]],
  nose:[[.34,.01],[.60,0],[1.10,.004]],tail:[[.34,.01],[.50,0],[.80,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[.360,1.30],top:[.380,1.32,2.05],bow:0,bare:true},a:.300,b:.560,c:.950,d:1.150,base:.480,roof:.400,door:.750,quarter:.900,frit:.5},
  seat:.700,trimming:['#1a1b1e','#2a2c30'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.170),floor:()=>.170,
 },
};
export const WHEELS03F={
 // five plated spokes, parallel-sided
 hypermite:{polished:true,hub:true,count:5,width:.0240,lip:.024,twist:0,dish:.030,taper:[.80,.95,1.10,1.35],caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features03f(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,glass,steel,rubber,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{tag,hoop}=parts26(kit),tower=tower10(kit);
 const satin=C(.42,.1,.35),gloss=C(.12,.06,.09),hide=C(.55,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],scarlet=[.52,.010,.014],ruby=[.400,.020,.012],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME];
 return {
 hypermite(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum,box}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t)),R=pick(5,3,2,1);
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub,c,m});
  // Points of the cab's skin, lifted along its normal.
  const at=(u,y,l=0)=>{const p=cab(u,y);if(!l)return z(p);const e=.004,a=cab(u+e,y),q=cab(u-e,y),b=cab(u,y+e),c=cab(u,y-e),v=a.map((x,i)=>x-q[i]),w=b.map((x,i)=>x-c[i]),n=[v[1]*w[2]-v[2]*w[1],v[2]*w[0]-v[0]*w[2],v[0]*w[1]-v[1]*w[0]],m=[p[0],0,p[2]-(FORE(y)+AFT(y))/2],k=Math.hypot(...n)||1,s=n[0]*m[0]+n[2]*m[2]<0?-1:1;return z(p.map((x,i)=>x+l*s*n[i]/k));};
  const un=p=>[p[0],p[1],p[2]-dz(0)];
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
   face(K(8,w[0]-.008,w[1]+.008).map(u=>K(6,w[2]-.008,w[3]+.008).map(v=>at(u,v,hi?-.016:.006))),ruby,[GLASS[0],GLASS[1],.9,GLASS[3]],n);};

  // ==== the lower half of the cab: a floor, dark inside, a rolled edge where the lid sits ====
  const ks=n=>[...K(n,0,.5).map(t=>t+.02*Math.sin(t*4*Math.PI)),...K(n,.5,1).slice(1)];
  twin(()=>{const us=ks(pick(16,10,6,3)),ys=K(pick(22,13,7,4),.150,PART);
   face(ys.map(y=>us.map(u=>at(u,y))),...P,[.6,0,-.2]);
   face([us.map(u=>at(u,.150)),us.map(u=>{const p=cab(u,.130);return z([p[0]*.90,.130,mix(p[2],.48,.08)]);}),us.map(()=>z([0,.130,.48]))],ink,plain,D);
   if(!hi)return;
   face([.200,.330,.440,.560,.75,PART].map(y=>us.map(u=>at(u,y,-.026))),coal,hide,I);
   face([[0,.0005],[-.003,.007],[-.016,.009],[-.026,0]].map(([l,v])=>us.map(u=>{const p=at(u,PART,l);return [p[0],p[1]+v-.002,p[2]];})),shut,satin,U);
   face([us.map(u=>at(u,.240,-.020)),us.map(()=>z([0,.240,.50]))],ink,plain,U);
  });
  // ==== guards: small domes over the front wheels, plated ones that run from the cab over the big ones ====
  twin(()=>{
   const guard=(c,y,r,a0,a1,x0,x1,t,cc,m,top)=>{const as=K(pick(20,12,7,4),a0,a1),T=a=>top?top(a):t;
    face(as.map(a=>K(pick(8,5,3,2),0,1).map(q=>{const k=T(a)*Math.sqrt(Math.max(0,1-(2*q-1)**4)),v=r+k;return z([mix(x0,x1,q),y+v*Math.cos(a),c+v*Math.sin(a)]);})),cc,m,U);
    face(as.map(a=>[x0,x1].map(x=>z([x,y+r*Math.cos(a),c+r*Math.sin(a)]))),ink,satin,D);};
   guard(A,G.rF,.205,-1.52,1.80,.420,.655,.045,...P);
   if(hi)guard(A,G.rF,.206,-1.50,1.78,.640,.662,.022,...P);
   guard(Z,G.rR,.452,-1.42,.30,.505,.775,.045,...bright,a=>.045+.120*unit((-.45-a)/.5)*(1-.55*unit((-.95-a)/.5)));
   // the web between the hind guard and the cab
{const as=K(pick(12,8,4,2),-1.42,-.20),row=a=>{const v=.470+.045+.120*unit((-.45-a)/.5)*(1-.55*unit((-.95-a)/.5)),y=G.rR+v*Math.cos(a),d=Z+v*Math.sin(a),Y=Math.min(y,1.16),p=cab(.80,Y);return [z([.758,y-.012,d+.02]),z([.735,y-.004,d]),z([mix(.735,p[0],.45),mix(y,Y,.45)+.004,mix(d,p[2],.40)]),z([p[0]*.99,Y,p[2]-.02]),z([p[0]*.60,Y-.02,p[2]+.02])];};
    face(as.map(row),...bright,[.4,1,.1]);}
  });
  // ==== the seat, the yoke, a dash with two dials ====
  form(0,[[.560,.42,.330,.560],[.590,.50,.320,.590],[.850,.50,.320,.560],[.870,.44,.330,.540]],scarlet,hide,{e:4.5,seg:22});
  form(0,[[.740,.42,.520,1.280],[.765,.50,.500,1.360],[.840,.50,.500,1.370],[.862,.42,.530,1.300]],scarlet,hide,{e:4,seg:22});
  form(0,[[.755,.22,1.330,1.520],[.770,.27,1.320,1.545],[.825,.27,1.320,1.545],[.840,.23,1.330,1.525]],scarlet,hide,{e:3.4,seg:20});
  if(close){for(let k=-3;k<4;k++)rod([[k*.062,.590,.600],[k*.062,.572,.720],[k*.062,.640,.746],[k*.062,1.330,.754]],.0050,tint(scarlet,.5),hide,4);twin(()=>rod([[.090,1.345,.770],[.095,1.200,.730],[.110,.800,.725],[.170,.600,.700]],.014,ink,satin,5));}
  form(0,[[.300,.62,1.080,1.230],[.315,.68,1.060,1.260],[.390,.74,1.060,1.255],[.405,.70,1.080,1.230]],ink,satin,{e:5,seg:22});
  if(hi)twin(()=>{const o=turned(z([.120,1.170,.408]),[0,.22,1]);spin(g,o,[[.052,-.004],[.056,.006],[.050,.010],[.046,.004]],pick(24,14,8,5),...bright);spin(g,o,[[.046,.004],[.0005,.005]],pick(24,14,8,5),[.80,.80,.76],enamel);});
  {const o=[0,1.140,.530],ax=[0,.45,.89],q=turned(z(o),ax),v=g.n,r=.130;
   spin(g,(s,_,a)=>q(r+.011*Math.cos(s*2*Math.PI),.011*Math.sin(s*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(26,16,8,6),ink,gloss);
   if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([q(.016,-.010,a),q(r,0,a)],.007,.007,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   rod([[0,1.135,.515],[0,.90,.300]],.014,coal,gloss,pick(8,6,4,4));}
  if(close)twin(()=>{form(.110,[[.200,.07,.330,.360],[.215,.08,.330,.470],[.235,.08,.360,.480]],...bright,{e:4,seg:10});rod([[.200,.300,.560],[.220,.560,.590],[.215,.660,.560]],.010,...bright,6);drum([.215,.660,.560],'y',[[.018,-.01],[.022,.010],[.0005,.022]],ink,gloss,10);});

  // ==== the frame behind, the axles, the engine in the open with its pipes, a horn to each side ====
  twin(()=>{rod([[.240,.420,.860],[.250,.500,1.200],[.250,.520,1.560],[.230,.500,2.060]],.034,...P,pick(12,8,5,4));if(hi)rod([[.300,1.120,.980],[.290,1.000,1.300],[.260,.560,1.480]],.022,...bright,pick(10,7,5,4));});
  rod([[-.60,G.rR,Z],[.60,G.rR,Z]],.052,coal,gloss,pick(14,9,6,4));rod([[-.56,G.rF,A],[.56,G.rF,A]],.028,coal,gloss,pick(10,7,5,4));
  drum([0,G.rR,Z],'z',[[.0005,-.150],[.070,-.150],[.090,-.100],[.140,-.070],[.140,.060],[.100,.100],[.0005,.115]],...bright,pick(26,16,9,6));
  if(hi)twin(()=>{for(const s of [.42])rod([[s,.420,Z],[s,.640,Z-.02]],.030,...bright,pick(12,8,5,4));if(close)for(let j=0;j<7;j++)drum([.420,.470+j*.026,Z-.004-j*.002],'y',[[.030,-.007],[.050,-.005],[.050,.005],[.030,.007]],scarlet,gloss,hero?14:8);});
  tower({...ctx,hi:close},MILL);
  form(0,[[1.480,.24,.560,.780],[1.500,.28,.540,.800],[1.960,.28,.540,.800],[1.985,.24,.560,.780]],coal,satin,{e:5});
  twin(()=>{
   // four pipes a side that meet low down and turn up behind
   if(hi)for(let j=0;j<4;j++){const d=1.510+j*.135;rod([[.300,.830,d],[.390,.790,d+.020],[.400,.640,d+.060],[.330-.010*j,.460,d*.45+1.170],[.290,.390,2.110]],.0225,...bright,pick(10,7,4,4));}
   rod([[.290,.390,2.080],[.290,.385,2.150],[.290,.440,2.205],[.300,.540,2.215]],.042,...bright,pick(14,9,6,4));drum([.300,.540,2.215],'y',[[.042,-.01],[.047,.010],[.040,.012],[.034,-.05],[.0005,-.06]],...bright,pick(16,10,6,5));
   // the horn: narrow at the cab, wide open behind and above the engine
   const c=[[.470,1.300,1.110],[.500,1.370,1.250],[.515,1.500,1.400],[.525,1.650,1.540],[.545,1.780,1.650],[.575,1.862,1.725]],rr=[.040,.046,.066,.092,.122,.150],end=[.72,.30,.62],N=pick(30,18,10,6),S=K(pick(15,10,5,3),0,1);
   const go=(q,k=1,back=0)=>{const w=q*(c.length-1),i=Math.min(c.length-2,Math.floor(w)),t=w-i,o=c[i].map((v,j)=>mix(v,c[i+1][j],t)),r=(mix(rr[i],rr[i+1],t)-back)*k,a=c[i+1].map((v,j)=>v-c[i][j]),al=Math.hypot(...a),e=smooth((q-.55)/.45),n=a.map((v,j)=>mix(v/al,end[j],e)),nl=Math.hypot(...n),m=n.map(v=>v/nl),e1=[m[2],0,-m[0]],l1=Math.hypot(...e1),x=e1.map(v=>v/l1),y=[m[1]*x[2]-m[2]*x[1],m[2]*x[0]-m[0]*x[2],m[0]*x[1]-m[1]*x[0]];return range(N,s=>{const A2=s*2*Math.PI;return z(o.map((v,j)=>v+r*(Math.cos(A2)*x[j]+Math.sin(A2)*y[j])));});};
   grid(g,S.map(q=>go(q)),...bright,true);if(hi)g.tube(go(1),.010,.010,{sides:pick(7,5,4,3),c:bright[0],m:plated,up:[0,1,0]});
   grid(g,[1,.86,.70,.55].map(q=>go(q,1,.006)),[.10,.10,.11],plated,false);grid(g,[go(.55,1,.006),go(.55,.02)],deep,satin,false);
   if(close)drum([.470,1.300,1.095],'z',[[.060,-.03],[.060,.012],[.046,.020]],...bright,16);
   rod([[.300,1.180,1.640],[.420,1.400,1.560],[.500,1.560,1.500]],.014,...bright,pick(8,6,4,4));
  });
  // ==== lamps let into the nose, tail lamps on the guards, a plate ====
  twin(()=>{const p=cab(.155,.700),o=turned(z([p[0],.700,p[2]+.004]),[.42,.05,-1]),n=pick(26,16,9,6);spin(g,o,hi?[[.0005,-.05],[.080,-.05],[.092,-.004],[.090,.008],[.080,.010],[.074,.004]]:[[.090,-.03],[.078,.006]],n,...chrome);spin(g,o,[[.076,.004],[.058,.016],[.030,.024],[.0005,.028]],n,[.80,.82,.84],LENS);
   const q=turned(z([.640,.800,Z+.140]),[0,.10,1]);spin(g,q,[[.0005,-.12],[.040,-.08],[.046,.004],[.040,.012]],pick(18,11,7,5),...chrome);spin(g,q,[[.041,.010],[.024,.022],[.0005,.026]],pick(18,11,7,5),scarlet,LIGHT);
   if(hi){const l=(pts,w=.0045)=>grid(g,pts.map(([u,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],k=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-w,w].map(o=>at(u-(b[1]-a[1])/k*o*.6,y+(b[0]-a[0])/k*o,.003));}),shut,satin,false),q2=pick(14,9,5,2);
    // the edge of a low panel in the side, screws at its corners
    l([...K(q2,.300,.640).map(u=>[u,.480]),...K(q2,.500,.960).map(y=>[.650,y]),...K(q2,.640,.300).map(u=>[u,.980]),...K(q2,.960,.500).map(y=>[.290,y]),[.300,.480]]);
    if(close)for(const [u,y] of [[.310,.510],[.632,.510],[.632,.950],[.310,.950]])spin(g,turned(at(u,y,.003),[1,0,0]),[[.0085,-.002],[.007,.003],[.0005,.004]],8,...bright);}
  });
  if(hero)tag(ctx,.300,dz(1.985)+.02,1,'MITE 10',[.012,.012,.013],[.86,.86,.84],.200,.066);
  for(const k of [0,1]){const w=k?G.rR:G.rF,s=k?.295:.104;hoop(ctx,k,[[s+.004,.0010],[s+.006,.0050],[s+.006+w*.045,.0050],[s+.008+w*.045,.0010]],[.60,.012,.024],enamel);}

  // ==== the upper half of the cab, from here on: three red windows in black, red ribs, a peak at its head ====
  const mark=g.n,Y0=PART+.006,Y1=2.110;
  window(at,[-.270,.270,Y0,Y1],[-.218,.218,1.430,2.030],.070,F);
  twin(()=>{
   window(at,[.270,.800,Y0,Y1],[.300,.725,1.410,1.995],.200,O,[scarlet,C(.14,.06,.90)]);
   face(K(pick(9,6,3,2),Y0,Y1).map(y=>K(pick(7,5,3,2),.800,1).map(u=>at(u,y))),...P,B);
   const us=ks(pick(14,9,5,3));face(K(pick(7,5,3,1),Y1,2.236).map(y=>us.map(u=>at(u,y))),...P,U);face([us.map(u=>at(u,2.236)),us.map(u=>{const p=cab(u,2.236);return z([p[0]*.5,2.248,mix(p[2],.95,.5)]);}),us.map(()=>z([0,2.250,.95]))],...P,U);
   if(!hi)return;
   // its lining and the edge it stands on
   const vs=ks(pick(16,10,6,3));face([[0,0],[-.010,-.003],[-.024,.004]].map(([l,v])=>vs.map(u=>{const p=at(u,Y0,l);return [p[0],p[1]+v,p[2]];})),shut,satin,D);
   face(K(3,Y0,1.420).map(y=>vs.map(u=>at(u,y,-.022))),coal,hide,I);face(K(pick(5,3,2,1),2.035,2.225).map(y=>vs.map(u=>at(u,y,-.020))),coal,hide,D);
   for(const u of [.270,.800])face(K(4,1.40,2.06).map(y=>[-.028,.028].map(o=>at(u+o,y,-.024))),coal,hide,I);
  });
  // the peak
  form(0,[[.880,.22,2.215,2.262],[.900,.30,2.205,2.275],[1.060,.28,2.200,2.268],[1.120,.20,2.205,2.246]],scarlet,C(.14,.06,.90),{e:4,seg:20});
  if(hi){twin(()=>rod(K(10,1.420,2.090).map(y=>un(at(.268,y,.003))),.0110,scarlet,C(.14,.06,.90),pick(8,6,4,4)));rod([-.05,0,.05].map(u=>un(at(u,1.372,.020))),.0090,...bright,pick(7,5,4,4));twin(()=>drum([.120,PIVOT[0]+.004,PIVOT[1]-.006],'x',[[.0005,-.045],[.016,-.043],[.016,.043],[.0005,.045]],...bright,pick(12,8,5,4)));}
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers03f(){
 return {
 // The upper half of the cab tips forward over the nose.
 hypermite({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIVOT[0];g.v[o+15]=G.z0+PIVOT[1];g.v[o+16]=10.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES03F,wheels:WHEELS03F,features:features03f,openers:openers03f};
