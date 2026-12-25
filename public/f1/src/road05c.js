// The closed delivery car of 1934, a convention car of 2005: a leaning shield of a grille, bright wings that sweep down into the boards, a tall
// round-cornered box with one light a side, slots in the sides of the bonnet, lamps that stand free. The bonnet lifts at its nose. In the form
// of road06.js. From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [d, value] points.
const flow=l=>d=>{if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=(d-a[0])/h;return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};

// Distances run back from the tips of the wings. Axles; the nose of the bonnet; where the box begins and ends at its foot; the bonnet's lid
// [front, rear, how far down its side it reaches]; the belt, the eave, the foot of the box.
const A=.600,Z=A+2.840,NOSE=.360,WOOD=1.600,AFT=3.980,LID=[.600,1.500,.200],BELT=1.020,EAVE=1.470,SILL=.340;
const TOP=flow([[NOSE,1.060],[.380,1.092],[.450,1.122],[.600,1.142],[.90,1.166],[1.30,1.196],[1.66,1.222]]);
const SIDE=flow([[NOSE,.900],[.600,.950],[1.00,.985],[1.66,1.040]]);
const WIDE=flow([[NOSE,.120],[.372,.172],[.400,.204],[.460,.232],[.600,.262],[.90,.330],[1.30,.440],[1.66,.570]]);
const POWER=flow([[NOSE,2.4],[.90,2.5],[1.66,2.9]]);
// The wings and the boards between them: crown, its place across the car, outer edge.
const CREST=flow([[.020,.340],[.060,.470],[.140,.610],[.280,.712],[.460,.762],[.620,.758],[.800,.700],[.980,.585],[1.140,.466],[1.300,.376],[1.450,.334],[1.600,.322],[2.740,.322],[2.840,.352],[2.930,.462],[3.040,.600],[3.200,.712],[3.400,.766],[3.560,.758],[3.740,.690],[3.900,.560],[4.010,.420],[4.060,.340]]);
const MID=flow([[0,.480],[.100,.570],[.300,.650],[.700,.680],[1.100,.690],[1.500,.740],[2.750,.760],[3.050,.770],[3.700,.770],[4.060,.730]]);
const OUT=flow([[.020,.580],[.055,.680],[.140,.780],[.280,.846],[.600,.872],[.950,.862],[1.300,.846],[2.750,.850],[3.050,.872],[3.400,.888],[3.700,.876],[3.950,.830],[4.060,.780]]);
const ARCHES=[[A,.352,.372],[Z,.352,.378]];
const LIP=d=>{for(const [c,y,r] of ARCHES)if(Math.abs(d-c)<r)return Math.min(CREST(d)-.020,Math.max(d<.3?.300:d>3.75?.310:.262,y+Math.sqrt(r*r-(d-c)**2)));return Math.min(CREST(d)-.020,d<.3?.300:d>3.75?.310:.262);};
// The timber house: half its width by height, its two ends, which lean in as they rise; the roof over it.
const HOUSE=y=>y<BELT?.716-.060*((BELT-y)/.70)**2:mix(.716,.660,((y-BELT)/(EAVE-BELT))**1.3);
const FORE=y=>WOOD+(y>BELT?.300*(y-BELT):0),REARS=y=>AFT-.040*unit((.70-y)/.36)**2-(y>.90?.110*(y-.90):0);
const roofX=d=>.668-.040*(1-unit((d-1.71)/.26))**2-.060*unit((d-3.66)/.26)**2,CROWN=flow([[1.700,1.500],[1.760,1.556],[1.900,1.606],[2.300,1.652],[2.800,1.664],[3.300,1.650],[3.660,1.606],[3.820,1.556],[3.910,1.480]]);
const roof=(d,k,l=0)=>[roofX(d)*k,EAVE+.004+(CROWN(d)-EAVE)*Math.max(0,1-Math.abs(k)**3.2)**.60+l,d-.050*(1-k*k)*(1-smooth((d-1.70)/.36))+.030*(1-k*k)*smooth((d-3.70)/.20)];

export const SHAPES05C={
 deliv34:{
  // (the skin of the shared body is dropped again in features05c: every panel of this one is its own)
  front:A,length:4.060,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.20,
  shoulder:[.030,.025],sill:.270,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.800,.790,.700],[1.2,.990,.980,.800],[2.40,1.020,1.010,.800],[4.060,.990,.980,.720]],
  nose:[[.34,.01],[.60,0],[.79,.004]],tail:[[.34,.01],[.50,0],[.98,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.660,1.00],top:[1.700,1.02,1.440],bow:0,bare:true},a:1.610,b:1.840,c:2.700,d:2.900,base:.640,roof:.580,door:2.420,quarter:2.60,frit:.5},
  seat:2.200,trimming:['#d8d4c8','#2a2c30'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.270),floor:()=>.270,
 },
};
export const WHEELS05C={
 // five plated spokes in a deep rim
 deliv34:{polished:true,count:5,width:.0420,lip:.034,twist:0,dish:.030,taper:[.80,.95,1.15,1.45],caliper:'#1c1d20',cap:'#c9ccd0'},
};

// The bonnet: at (distance, k) with k 0 at the widest line and 1 on the middle; its side by height. The nose leans back.
const lean=(d,y)=>d+.140*unit((y-.36)/.74)**1.2*(1-smooth((d-NOSE)/.80));
const over=(d,k)=>{const a=k*Math.PI/2,p=2/POWER(d),b=SIDE(d);return [WIDE(d)*Math.max(0,Math.cos(a))**p,b+(TOP(d)-b)*Math.sin(a)**p,d];};
const under=(d,y)=>[WIDE(d)*(1.030-.050*unit((SIDE(d)-y)/.56)**2),y,d];

export function features05c(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,glass,steel,rubber,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{tag,hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.12,.06,.09),hide=C(.55,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50),timber=C(.34,.03,.40);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],dark=[.030,.031,.035],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME],pale=[.60,.58,.52],brown=[.10,.10,.11],oxblood=[.60,.57,.50],amber=[.95,.34,.02];
 return {
 deliv34(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),rodA=rod,drumA=drum,face=facing(g,grid),P=[paint,PAINT],W=[paint,PAINT],M=[paint,PAINT],V=[[.46,.47,.49],C(.24,.72,.89)],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t)),un=p=>[p[0],p[1],p[2]-dz(0)];
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub,c,m});
  const formA=form;
  // Points of the body's skin, lifted along its normal.
  const skin=(f)=>(u,v,l=0)=>{const p=f(u,v),q=[p[0],p[1],lean(p[2],p[1])];if(!l)return z(q);const e=.004,a=f(u+e,v),b=f(u,v+e),A1=[a[0]-p[0],a[1]-p[1],a[2]-p[2]],B1=[b[0]-p[0],b[1]-p[1],b[2]-p[2]],n=[A1[1]*B1[2]-A1[2]*B1[1],A1[2]*B1[0]-A1[0]*B1[2],A1[0]*B1[1]-A1[1]*B1[0]],s=Math.hypot(...n)||1,w=(n[0]*Math.sign(p[0]||1)*(Math.abs(p[0])>.02?1:0)+n[1]*.6)<0?-1:1;return z(q.map((x,i)=>x+l*w*n[i]/s));};
  const hood=skin((d,k)=>{const p=over(d,k>1?2-k:k);return k>1?[-p[0],p[1],p[2]]:p;}),flank=skin((d,y)=>under(d,y));
  const wall=(d,y,l=0)=>z([HOUSE(y)+l,y,d]);

  // ==== the floor, the axles, two pipes ====
  face([.56,1.56,3.92].map((d,i)=>[-1,0,1].map(s=>z([s*[.24,.64,.64][i],.280,d]))),ink,plain,D);
  for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.036,coal,gloss,pick(12,8,5,4));
  if(hi)twin(()=>{rod([[.300,.245,1.36],[.340,.235,3.30],[.340,.235,4.06]],.024,...bright,pick(12,8,5,4));drum([.340,.235,4.06],'z',[[.024,-.01],[.028,.004],[.024,.012],[.020,.006],[.0005,-.05]],...bright,pick(16,10,6,4));});

  // ==== the wings and boards, one piece from the lamps to the tail ====
  twin(()=>{
   const near=(c,r,n)=>K(n,-1,1).map(a=>c+r*Math.sin(a*Math.PI/2)),ds=[...new Set([.020,.035,.055,.085,...near(A,.3715,pick(24,15,7,4)).filter(d=>d>.10),.180,.225,...K(pick(9,6,3,2),1.02,1.56),...K(pick(4,3,2,1),1.70,2.72),...K(pick(5,3,2,1),2.78,3.03),...near(Z,.3775,pick(26,16,8,5)),...K(pick(7,4,2,1),3.86,4.06)].map(d=>+d.toFixed(4)))].sort((a,b)=>a-b);
   const inner=(d,y)=>d<WOOD?mix(under(Math.max(d,NOSE),Math.min(y,SIDE(d)))[0],HOUSE(y),smooth((d-1.42)/.18)):HOUSE(y)-(d>3.94?.03:0);
   const wing=(d,k)=>{ // (k -1 where it meets the body, 0 on the crown, 1 at the lip)
    const c=CREST(d),m=Math.min(MID(d),OUT(d)-.03),s=Math.sin(Math.abs(k)*Math.PI/2),q=Math.max(0,Math.cos(k*Math.PI/2)),flat=smooth((d-1.36)/.20)*(1-smooth((d-2.74)/.16)),e=mix(.86,.42,flat);
    if(k>=0){const l=LIP(d);return [m+(OUT(d)-m)*s**e,l+(c-l)*q**e,d];}
    const fall=mix(d<1.6?.120:.040,.002,flat)*smooth((d-.02)/.30),y=Math.max(c-fall,.290),X=Math.max(inner(d,y)-.012,.200+.16*unit((.36-d)/.30));
    return [m+(Math.min(X,m-.004)-m)*s**.95,y+(c-y)*q**.95,d];};
   const ks=pick([-1,-.86,-.68,-.48,-.26,-.08,0,.10,.24,.40,.56,.70,.82,.91,.97,1],[-1,-.75,-.45,-.15,0,.18,.40,.62,.80,.93,1],[-1,-.5,0,.35,.70,1],[-1,0,.6,1]);
   face(ds.map(d=>ks.map(k=>z(wing(d,k)))),...V,[.3,1,0]);
   face([ks.map(k=>z(wing(.020,k))),ks.map(k=>{const p=wing(.020,k);return z([p[0],mix(p[1],.300,.5),.012]);}),ks.map(k=>z([wing(.020,k)[0],.300,.018]))],...V,F);
   if(hi){face(ds.map(d=>[[1,0,0],[1,-.030,.004],[1,-.034,.060]].map(([k,x,y],i)=>{const p=wing(d,k);return z([p[0]+x,p[1]+(i===2?Math.min(.05,CREST(d)-p[1]):y),p[2]]);})),coal,satin,I);
    rod(ds.map(d=>{const p=wing(d,1);return [p[0]-.004,p[1]+.002,p[2]];}),.0080,...V,pick(7,5,4,4));
    for(const [c,y,r] of ARCHES){const N=K(pick(18,11,6,4),-1.42,1.42),at=(x,a)=>z([x,y+(r+.012)*Math.cos(a),c+(r+.012)*Math.sin(a)]);face([0,1].map(k=>N.map(a=>at(k?.440:OUT(c)-.040,a))),ink,satin,D);face([0,1].map(k=>N.map(a=>k?z([.440,.27,c+(r+.012)*Math.sin(a)]):at(.440,a))),ink,satin,O);}}
   if(close)for(let j=0;j<5;j++)rod([[.760+j*.020,.327,1.66],[.760+j*.020,.327,2.72]],.0036,ink,satin,4);
   face([1.60,2.74].map(d=>[.735,.842].map(x=>z([x,.3265,d]))),ink,satin,U);
   if(hi)rod([[.846,.266,1.10],[.848,.264,2.0],[.850,.266,2.92]],.0075,...bright,pick(7,5,4,4));
  });

  // ==== inside: a dash, the wheel, two benches, a floor of boards ====
  face([[.350,1.46],[.350,3.92]].map(([y,d])=>[-1,0,1].map(s=>z([s*.64,y,d]))),ink,plain,U);
  if(hi)twin(()=>{face([.350,1.030,1.460].map(y=>[Math.max(2.52,1.66),3.2,REARS(y)-.04].map(d=>wall(d,y,-.030))),brown,hide,I);face([.350,1.030].map(y=>[1.64,2.52].map(d=>wall(d,y,-.030))),brown,hide,I);face([1.76,2.7,3.84].map(d=>[0,.62].map(x=>z([x,1.478,d]))),pale,timber,D);});
  form(0,[[1.620,1.10,.86,1.060],[1.650,1.16,.84,1.090],[1.740,1.16,.84,1.080],[1.760,1.10,.87,1.050]],...P,{e:5});
  for(const [d,c] of [[1.960,oxblood]]){form(0,[[d,1.00,.420,.640],[d+.030,1.12,.410,.670],[d+.440,1.12,.410,.640],[d+.460,1.12,.420,.610]],c,hide,{e:4.5,seg:22});form(0,[[d+.390,1.02,.570,1.010],[d+.415,1.12,.560,1.070],[d+.520,1.12,.560,1.080],[d+.550,1.04,.590,1.040]],c,hide,{e:4,seg:22});if(close)for(let k=-5;k<6;k++)rod([[k*.088,.674,d+.05],[k*.088,.654,d+.36],[k*.088,.720,d+.400],[k*.088,1.010,d+.406]],.0050,tint(c,.6),hide,4);}
  {const o=[-.310,1.020,1.900],ax=[0,.50,.87],at=turned(z(o),ax),v=g.n,R=.185;
   spin(g,(r,_,a)=>at(R+.011*Math.cos(r*2*Math.PI),.011*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),pale,gloss);
   if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(R,0,a)],.007,.007,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   rod([[-.310,1.010,1.885],[-.310,.70,1.40]],.016,coal,gloss,pick(8,6,4,4));}

  // ==== the box: one skin from sill to eave with a door cut in it, a light over the door, a panel pressed in behind ====
  const cols=n=>K(n,0,1),lay=(u,y,l)=>wall(mix(FORE(y),REARS(y),(u-WOOD)/(E-WOOD)),y,l),E=AFT,DOOR=2.560,hole=[1.700,2.440,1.080,1.400],panel=[2.680,3.860,1.075,1.410];
  twin(()=>{
   const L=[...new Set([WOOD,...K(pick(7,5,2,1),hole[0],hole[1]),DOOR,panel[0],...K(pick(12,8,4,2),2.80,3.74),panel[1],E])].sort((a,b)=>a-b),up=u=>{const d=mix(FORE(.6),REARS(.6),(u-WOOD)/(E-WOOD)),q=.388**2-(d-Z)**2;return q>0?G.rR+Math.sqrt(q)+.01:SILL;};
   face(K(pick(8,5,2,1),SILL,BELT).map(y=>L.map(u=>lay(u,Math.max(y,Math.min(up(u),.98)),0))),...M,O);
   const vs=[BELT,hole[2],...K(pick(4,3,1,1),hole[2],hole[3]).slice(1,-1),hole[3],EAVE];
   for(let j=1;j<vs.length;j++){let run=[L[0]];const end=()=>{if(run.length>1)face([vs[j-1],vs[j]].map(y=>run.map(u=>lay(u,y,0))),...W,O);};for(let i=1;i<L.length;i++){const a=(L[i]+L[i-1])/2,open=vs[j]>hole[2]+.001&&vs[j]<=hole[3]&&a>hole[0]&&a<hole[1];if(open){end();run=[L[i]];}else run.push(L[i]);}end();}
   face(K(pick(3,3,2,1),hole[2],hole[3]).map(y=>K(pick(5,4,2,1),hole[0],hole[1]).map(u=>lay(u,y,hi?-.018:.004))),glass,GLASS,O);
   const ring=(h,q,w,l,c,m,up=true)=>{const R=rounded([h[0]+w*.4,h[1]-w*.4,h[2]+w*.4,h[3]-w*.4],q,pick(5,4,2,1)),loop=[...R,R[0]];g.tube(loop.map(([u,y])=>lay(u,y,l)),w,w,{sides:pick(6,5,3,3),c,m,up:[1,0,0]});return loop;};
   if(hi){const loop=ring(hole,.060,.0100,.002,...P);face([0,1].map(k=>loop.map(([u,y])=>lay(u,y,.004-k*.026))),ink,satin,O);ring([hole[0]+.016,hole[1]-.016,hole[2]+.016,hole[3]-.016],.050,.0050,-.012,...chrome);
    // the pressed panel, the raised line along the belt, the shut lines of the door
    ring(panel,.060,.0080,.000,...P);
    rod(K(pick(16,10,4,2),WOOD,E).map(u=>{const p=un(lay(u,BELT-.004,.000));return p;}),.0100,...P,pick(7,5,4,4));
    const cut=[[DOOR,EAVE-.030],[DOOR,.86],[DOOR-.006,.50],[DOOR-.030,SILL+.030],[WOOD+.090,SILL+.030],[WOOD+.050,.44],[WOOD+.040,.86],[WOOD+.040,EAVE-.060]];grid(g,cut.map(([u,y],i)=>{const a=cut[Math.max(0,i-1)],b=cut[Math.min(cut.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1]);return [-.0045,.0045].map(o=>lay(u-(b[1]-a[1])/q*o,y+(b[0]-a[0])/q*o,.0030));}),shut,satin,true);
    const w=wall(2.46,.96)[0];drum([w+.008,.950,2.470],'x',[[.020,-.002],[.020,.008],[.009,.012],[.009,.030]],...bright,pick(12,9,6,4));rod([[w+.040,.950,2.480],[w+.046,.950,2.420],[w+.042,.950,2.370]],.0085,...bright,pick(7,5,4,4));
    for(const y of [.470,.900,1.250])drum([HOUSE(y)+.004,y,FORE(y)+.036],'y',[[.0005,-.034],[.011,-.032],[.011,.032],[.0005,.034]],...bright,9);
    // a mirror on the door's hinge
    rod([[HOUSE(1.05),1.060,1.690],[.800,1.120,1.680]],.0075,...bright,6);drum([.815,1.150,1.684],'z',[[.0005,-.022],[.044,-.014],[.052,0],[.048,.006],[.0005,.004]],...bright,pick(20,14,8,6));}
  });
  // behind: one wide door that bows a little, a light in it, hinges on one side and a handle on the other
  {const gate=(x,y,l)=>z([x,y,REARS(y)+.060*(1-(x/HOUSE(y))**2)+l]),ho=[0,.300,1.090,1.370];
   twin(()=>{const xs=[0,...K(pick(3,2,1,1),0,.300).slice(1),.42,.52,.58,.63],ys=[...K(pick(6,4,2,1),SILL,BELT),ho[2],...K(pick(3,2,1,1),ho[2],ho[3]).slice(1),EAVE],X=(x,y)=>x>=.63?HOUSE(y)-.030:x;
    for(let j=1;j<ys.length;j++){const cut=ys[j]>ho[2]+.001&&ys[j]<=ho[3]+.001;face([ys[j-1],ys[j]].map(y=>xs.filter(x=>!cut||x>=.300-1e-6).map(x=>gate(X(x,y),y,0))),...P,B);}
    // the corner rolls round from the side
    face(K(pick(8,5,3,1),SILL,EAVE).map(y=>K(pick(4,3,2,1),0,1).map(t=>{const a=t*Math.PI/2,w=HOUSE(y);return z([w-.030+.030*Math.cos(a),y,REARS(y)-.002+.010*Math.sin(a)]);})),...P,[1,0,1]);
    face(K(pick(3,3,2,2),ho[2],ho[3]).map(y=>K(pick(5,4,2,1),0,.300).map(x=>gate(x,y,hi?-.014:.003))),glass,GLASS,B);
    if(hi)g.tube([[0,ho[2]],[.250,ho[2]],[.288,ho[2]+.014],[.300,ho[2]+.050],[.300,ho[3]-.050],[.288,ho[3]-.014],[.250,ho[3]],[0,ho[3]]].map(([x,y])=>gate(x,y,.002)),.0100,.0100,{sides:pick(6,5,3,3),c:paint,m:PAINT,up:[0,0,1]});
    if(hi){const L=[[0,EAVE-.030],[.560,EAVE-.030],[.600,EAVE-.080],[.606,.60],[.590,SILL+.030],[0,SILL+.030]];grid(g,L.map(([x,y],i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1]);return [-.0045,.0045].map(o=>gate(Math.max(0,x-(b[1]-a[1])/q*o),y+(b[0]-a[0])/q*o,.0030));}),shut,satin,true);}
    // a small round lamp on each wing, on a short stalk
    {const o=[.790,.700,3.930];rod([[.790,.560,3.86],[.790,.690,3.88]],.012,...bright,6);drum(o,'z',[[.0005,-.070],[.026,-.052],[.040,-.018],[.044,0],[.036,.008]],...chrome,pick(20,12,7,5));drum(o,'z',[[.036,.004],[.022,.014],[.0005,.018]],scarlet,LIGHT,pick(20,12,7,5));}
   });
   if(hi){const e=REARS(.58)+.060;for(const y of [.480,.900,1.300])form(-.600,[[REARS(y)+.004,.070,y-.018,y+.018],[REARS(y)+.022,.074,y-.022,y+.022],[REARS(y)+.026,.060,y-.014,y+.014]],...bright,{e:4,seg:10});
    drum([.500,.900,REARS(.9)+.034],'z',[[.018,-.01],[.018,.014],[.008,.018],[.008,.036]],...bright,10);rod([[.500,.900,REARS(.9)+.070],[.400,.900,REARS(.9)+.076]],.009,...bright,6);
    form(0,[[e-.004,.30,.520,.640],[e+.010,.32,.514,.646],[e+.014,.30,.524,.636]],ink,satin,{e:9,seg:16});if(hero)tag(ctx,.580,dz(e+.019),1,'FAST 34',[.70,.68,.58],[.05,.05,.06],.280,.090);}}

  // ==== the roof: a black skin rolled over at every edge ====
  {const ds=[1.702,1.712,...K(pick(24,14,6,4),1.74,3.86),3.900,3.910],ks=K(pick(26,16,8,4),-1,1).map(k=>Math.sign(k)*Math.abs(k)**.85);
   face(ds.map(d=>ks.map(k=>z(roof(d,k)))),...P,U);
   for(const [d,n,o] of [[1.702,F,.006],[3.910,B,-.006]])face([ks.map(k=>z(roof(d,k))),ks.map(k=>{const p=roof(d,k);return z([p[0],Math.max(EAVE-.030,p[1]-.080),p[2]+o]);})],...P,n);
   if(hi)twin(()=>{rod([...K(8,1.720,3.900).map(d=>[roofX(d)+.004,EAVE+.002,d])],.0080,...P,pick(7,5,4,3));});}
  // ==== the screen: one flat pane in a painted frame ====
  {const at=(x,v,l=0)=>{const y=mix(1.050,EAVE+.010,v),k=Math.abs(x);return z([x*mix(.640,.612,v),y,mix(1.560,1.700,v)+.050*k*k-l]);},v0=.10,v1=.92;
   twin(()=>{face([v0,.5,v1].map(v=>K(pick(6,6,4,3),0,.930).map(x=>at(x,v,-.006))),glass,GLASS,F);
    face([0,v0].map(v=>K(4,0,1).map(x=>at(x,v))),...P,F);face([v1,1].map(v=>K(4,0,1).map(x=>at(x,v))),...P,F);face([v0,v1].map(v=>[.930,1].map(x=>at(x,v))),...P,F);
    face([0,.5,1].map(v=>{const p=at(1,v),y=p[1];return [p,z([HOUSE(y)+.010,y,Math.max(FORE(y),p[2]-dz(0)+.01)])];}),...P,[1,0,-1]);
    if(hi){const L=[[0,v0+.01],[.86,v0+.01],[.926,v0+.06],[.926,v1-.06],[.86,v1-.01],[0,v1-.01]];g.tube(L.map(([x,v])=>at(x,v,.002)),.0085,.0085,{sides:pick(6,5,3,3),c:steel,m:CHROME,up:[0,0,1]});if(close)rod([un(at(.34,.98,.010)),un(at(.44,.45,.012))],.0050,...bright,5);}});
  }

  // ==== the bonnet: its fixed nose, sides and cowl ====
  const [l0,l1,lk]=LID,nose=[NOSE,.366,.376,.400,.440,.510,l0].filter((_,i)=>hi||i%3===0);
  twin(()=>{
   const m=K(pick(14,9,5,2),l0,WOOD+.03).slice(1),low=ds=>face(ds.map(d=>K(pick(6,4,2,1),0,1).map(t=>flank(d,mix(SIDE(d),Math.min(.360,SIDE(d)-.05),t)))),...P,O);low([...nose,...m]);if(hi)rod([...nose,...m].map(d=>{const p=under(d,SIDE(d));return [p[0]-.003,p[1]+.002,lean(d,p[1])];}),.0075,...P,pick(7,5,4,4));
   const top=(ds,k0,k1,n)=>face(ds.map(d=>K(n,k0,k1).map(k=>hood(d,k))),...P,[.2,1,0]);
   top(nose,0,1,pick(14,9,5,3));top([l0,...m.filter(d=>d<l1),l1],0,lk,pick(4,3,1,1));top([l1,1.56,WOOD+.03],0,1,pick(14,9,5,3));
   face([0,1].map(k=>K(4,.34,SIDE(1.62)).map(y=>k?z([HOUSE(y)+.012,y,WOOD+.002]):flank(1.62,y))),...P,F);face([0,1].map(k=>K(5,0,.7).map(q=>{const p=hood(1.62,q);return k?z([HOUSE(p[1])+.012,p[1],WOOD+.002]):p;})),...P,F);
   // the grille: level bars from the middle to a bright edge, wide at the brow, pointed at the foot
   const row=y=>nose.map(d=>{const b=SIDE(d),x=y<=b?under(d,y)[0]:(()=>{const t=unit((y-b)/Math.max(.001,TOP(d)-b));return WIDE(d)*Math.max(0,1-t**POWER(d))**(1/POWER(d));})();return [x,y,lean(d,y)];});
   const on=(x,y,l=0)=>{const p=row(y);let i=0;while(i<p.length-2&&p[i+1][0]<x)i++;const a=p[i],b=p[i+1],t=unit((x-a[0])/((b[0]-a[0])||1));return z([x+l*.6,y,mix(a[2],b[2],t)-l]);},X=y=>.050+.142*unit((y-.360)/.56)**.80*(1-.42*unit((y-.90)/.16)**2);
   const Y=K(pick(16,10,5,2),.370,1.050);face(Y.map(y=>K(6,0,1).map(t=>on(X(y)*t,y,.003))),deep,grille,F);
   const n=pick(11,7,3,0);for(let j=0;j<n;j++){const x=.010+j*(.176/(n-1)),yy=K(pick(9,6,3,1),.385,1.036).filter(y=>X(y)>x+.004);if(yy.length>1)g.tube(yy.map(y=>on(x,y,.008)),.0042,.0042,{sides:pick(5,4,3,3),c:bright[0],m:plated,up:[1,0,0]});}if(hi)g.tube(K(pick(9,6,3,1),.370,1.050).map(y=>on(0,y,.010)),.0075,.0075,{sides:5,c:bright[0],m:plated,up:[1,0,0]});
   if(hi)g.tube([...K(pick(16,10,5,3),.370,1.050).map(y=>on(X(y),y,.006)),on(0,1.058,.006)],.0140,.0140,{sides:pick(6,5,3,3),c:bright[0],m:plated,up:[0,0,1]});
   // lamps on a bar across the front, clear of the wings
   {const c=[.470,.900,.330],o=turned(z(c),[.05,.04,-1]),N=pick(30,20,10,6);spin(g,o,hi?[[.0005,-.150],[.040,-.142],[.074,-.112],[.096,-.066],[.106,-.020],[.108,.004],[.100,.010],[.092,.004]]:[[.0005,-.13],[.090,-.07],[.106,.006]],N,...chrome);spin(g,o,[[.096,.004],[.076,.020],[.040,.032],[.0005,.036]],N,[.80,.82,.84],LENS);
    rod([[0,.760,.420],[.300,.740,.420],[.470,.710,.410]],.015,...bright,pick(9,6,4,4));rod([[.470,.710,.410],[.470,.810,.390]],.018,...bright,pick(9,6,4,4));}
   if(!hi)return;
   // lines along the lid, bright strips down the side, a small ornament
   const s=(at,pts,w=.0045,l=.0030)=>grid(g,pts.map(([u,v],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-w,w].map(o=>at(u-(b[1]-a[1])/q*o,v+(b[0]-a[0])/q*o,l));}),shut,satin,false),q=pick(18,11,5,2);
   s(hood,K(q,l0,l1).map(d=>[d,lk-.012]));s(hood,K(q,lk,1).map(k=>[l1+.006,k]));s(hood,K(q,lk,1).map(k=>[l0-.006,k]));
   // a row of leaning slots in each side
   for(let j=0;j<pick(18,12,6,0);j++){const d=.880+j*(.590/(pick(18,12,6,2)-1)),at=v=>flank(d+.050*v,mix(.560,.860,v),.004);g.tube([0,.12,.5,.88,1].map((v,i)=>{const p=at(v);return i%4?p:[p[0]-.010,p[1],p[2]];}),pick(.0085,.0100,.012,.01),.0085,{sides:pick(6,5,3,3),c:paint,m:PAINT,up:[0,0,1]});grid(g,[.06,.94].map(v=>[.009,.0145].map(o=>flank(d+.050*v+o,mix(.560,.860,v),.0025))),deep,satin,true);}
  });
  // ==== a low bar between the wings in front, a hooped bar behind ====
  if(hi){rod([[-.560,.330,.140],[-.500,.330,.110],[.500,.330,.110],[.560,.330,.140]],.020,...bright,pick(12,8,5,4));twin(()=>rod([[.300,.330,.110],[.280,.340,.560]],.016,coal,satin,6));
   rod([[-.700,.400,4.040],[-.660,.400,4.160],[-.560,.400,4.190],[.560,.400,4.190],[.660,.400,4.160],[.700,.400,4.040]],.020,...bright,pick(12,8,5,4));twin(()=>{rod([[.300,.400,4.190],[.300,.300,3.900]],.016,coal,satin,6);rod([[.420,.400,4.196],[.420,.500,4.210],[.300,.500,4.210],[.300,.400,4.196]],.014,...bright,pick(9,6,4,4));});}

  // ==== the bay: a flat-headed V8 with three carburettors ====
  if(hi){
   const J=d=>LID[0]+.055+(d-.42)*.80,UP=.105,rod=(p,...r)=>rodA(p.map(q=>[q[0],q[1]+UP,J(q[2])]),...r),drum=(p,...r)=>drumA([p[0],p[1]+UP,J(p[2])],...r),form=(x,rows,...r)=>formA(x,rows.map(([d,w,a,b])=>[J(d),w,a+UP,b+UP]),...r);
   const crate=(x,y,d,w,h,l,c,m)=>form(x,[[d-l/2,w-.02,y-h/2+.01,y+h/2-.01],[d-l/2+.012,w,y-h/2,y+h/2],[d+l/2-.012,w,y-h/2,y+h/2],[d+l/2,w-.02,y-h/2+.01,y+h/2-.01]],c,m,{e:10,seg:16,sub:1});
   twin(()=>{const ds=K(pick(8,5,3,2),l0,l1);
    face([ds.map(d=>hood(d,lk)),ds.map(d=>hood(d,lk,-.022)),ds.map(d=>{const p=hood(d,0);return [Math.max(.05,p[0]-.040),.44,p[2]];})],tint(paint,.5),PAINT,I);
    for(const [d,n] of [[l1,F],[l0+.020,B]])face([0,1].map(t=>K(6,lk,1).map(k=>{const p=hood(d,k,-.010);return t?[p[0],.44,dz(d)]:p;})),tint(paint,.5),PAINT,n);
    face([l0,l1].map(d=>[0,Math.max(.06,WIDE(d)-.03)].map(x=>z([x,.440,d]))),ink,satin,U);
    // each bank under a finned head, its plugs, the pipes that leave it low
    const tilt=(u,v,d)=>[.105+u*.78+v*.62,.785-u*.62+v*.78,d],real=p=>z([p[0],p[1]+UP,J(p[2])]);
    const slab=(u0,u1,v0,v1,d0,d1,c,m)=>{const q=[[u0,v0],[u0,v1],[u1,v1],[u1,v0],[u0,v0]];face([d0,d1].map(d=>q.map(([u,v])=>real(tilt(u,v,d)))),c,m,[.6,.8,0]);for(const [d,n] of [[d0,F],[d1,B]])face([[q[0],q[1]],[q[3],q[2]]].map(r=>r.map(([u,v])=>real(tilt(u,v,d)))),c,m,n);};
    slab(-.070,.140,-.220,.004,.700,1.290,[.030,.110,.060],satin);slab(-.066,.136,.004,.030,.706,1.284,...bright);if(close){for(let j=0;j<8;j++)slab(-.058+j*.024,-.050+j*.024,.030,.050,.720,1.270,...bright);
     for(let j=0;j<4;j++){const p=tilt(.040,.050,.780+j*.150);drum([p[0],p[1],p[2]],'y',[[.011,-.01],[.011,.022],[.0005,.026]],[.80,.80,.76],enamel,7);rod([[p[0],p[1]+.02,p[2]],[p[0]-.03,p[1]+.085,p[2]+.01],[.050,.965,1.10+j*.012],[.030,.985,1.200]],.0050,[.62,.050,.020],gloss,5);}}
    rod([[.270,.640,.760],[.310,.580,.900],[.290,.440,1.36]],.028,...bright,pick(11,8,5,4));});
   crate(0,.770,.995,.200,.110,.560,...bright);
   for(let j=0;j<3;j++){const d=.820+j*.175;drum([0,.820,d],'y',[[.046,0],[.046,.030],[.034,.040],[.034,.080],[.052,.088],[.056,.110],[.044,.122],[.0005,.126]],...bright,pick(22,14,8,6));if(close)drum([0,.914,d],'y',[[.0575,0],[.0575,.010]],ink,satin,18);}
   if(close)rod([[.070,.860,.78],[.070,.860,1.24]],.006,[.60,.40,.05],gloss,5);
   // the cooler, a fan, the dynamo, belts
   crate(0,.690,.420,.330,.440,.050,ink,grille);crate(0,.945,.420,.300,.050,.066,...bright);drum([0,.968,.420],'y',[[.024,0],[.024,.012],[.0005,.016]],...bright,12);
   drum([0,.690,.600],'z',[[.0005,-.05],[.026,-.05],[.030,-.01],[.060,-.01],[.064,.02],[.046,.03],[.046,.10]],...bright,pick(24,15,8,6));for(let k=0;k<(close?4:0);k++){const a=k*Math.PI/2+.4,c=Math.cos(a),s=Math.sin(a);for(const [n,o] of [[F,0],[B,.001]])face([[-.026,-.007],[.026,.009]].map(([w,v])=>[.028,.140].map(r=>z([r*c-w*s,.690+UP+r*s+w*c,J(.545)+v+o]))),scarlet,gloss,n);}
   drum([-.060,.890,.660],'z',[[.0005,-.06],[.044,-.056],[.048,-.04],[.048,.080],[.0005,.086]],coal,gloss,pick(20,12,7,5));drum([.060,.560,.620],'z',[[.0005,-.02],[.040,-.02],[.040,.01],[.0005,.01]],...bright,pick(18,12,7,5));rod([[-.108,.890,.610],[-.064,.690,.610],[.060,.520,.610],[.100,.560,.610],[.062,.700,.610],[-.030,.930,.610],[-.108,.890,.610]],.0065,ink,rubber,5);
   if(close){rod([[.060,.860,.600],[.090,.900,.52],[.080,.930,.44]],.020,ink,rubber,9);crate(.230,.860,1.420,.150,.150,.110,ink,satin);for(const x of [.19,.27])drum([x,.936,1.420],'y',[[.012,0],[.012,.014],[.0005,.016]],...bright,8);drum([-.230,.880,1.420],'x',[[.0005,-.04],[.050,-.036],[.056,0],[.050,.036],[.0005,.04]],...bright,16);}}
  // ==== the lid itself, from here on ====
  const mark=g.n;
  {const ds=K(pick(26,16,6,3),l0+.004,l1-.004),ks=K(pick(24,16,8,4),lk+.004,2-lk-.004);
   face(ds.map(d=>ks.map(k=>hood(d,k))),...P,U);
   if(hi){face(ds.map(d=>ks.map(k=>hood(d,k,-.018))),tint(paint,.45),PAINT,D);const rim=[...ds.map(d=>[d,ks[0]]),...ks.slice(1).map(k=>[ds[ds.length-1],k]),...ds.slice(0,-1).reverse().map(d=>[d,ks[ks.length-1]]),...ks.slice(0,-1).reverse().map(k=>[ds[0],k])];grid(g,[rim.map(([d,k])=>hood(d,k)),rim.map(([d,k])=>hood(d,k,-.018))],...P,true);
    rod(K(14,l0+.02,l1-.02).map(d=>[0,TOP(d)+.002,lean(d,TOP(d))]),.0070,...bright,pick(7,5,4,4));
    {const d=.720,y=TOP(d);form(0,[[lean(d,y)-.060,.010,y+.018,y+.034],[lean(d,y)-.030,.024,y+.006,y+.050],[lean(d,y)+.060,.016,y+.004,y+.046],[lean(d,y)+.130,.006,y+.004,y+.016]],...bright,{e:2.4,seg:12});}
    if(close)for(const s of [.42,.70])for(const q of [s,2-s])rod(K(8,l0+.10,l1-.08).map(d=>un(hood(d,q,-.024))),.010,tint(paint,.45),PAINT,5);}}
  ctx.frame=[mark,g.n];
  // (what faces the front takes its picture from above or from the side, whichever is nearer; what lies flat but far from the middle, from the side)
  for(let i=0;i<g.n;i++){const k=i*17,[nx,ny,nz]=[g.v[k+3],g.v[k+4],g.v[k+5]],x=g.v[k];if(g.v[k+9]!==PAINT[0])continue;const lean=(j,v)=>{const q=Math.sqrt((1-v*v)/(1-g.v[k+3+j]**2));for(let m=0;m<3;m++)g.v[k+3+m]=m===j?v:g.v[k+3+m]*q;};
   if(nz<-.60&&ny<.44&&Math.abs(nx)<.5){[g.v[k+3],g.v[k+4],g.v[k+5]]=Math.abs(x)<.08?[0,.44,-.898]:Math.abs(x)<.45&&g.v[k+1]>1.38?[Math.sign(x)*.37,.44,-.818]:[Math.sign(x)*.62,.02,-.784];}else if(ny>.5&&Math.abs(x)>.24&&Math.abs(nx)<.19)lean(0,Math.sign(x)*.19);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.050,.0010],[R-.052,.0060],[R-.100,.0060],[R-.102,.0010]],[.82,.81,.77],enamel,pick(30,20,10,6));}
 },
 };
}

export function openers05c(){
 return {
 // The bonnet's lid turns up at the cowl.
 deliv34({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=TOP(LID[1])-.006;g.v[o+15]=G.z0+LID[1]+.004;g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES05C,wheels:WHEELS05C,features:features05c,openers:openers05c};
