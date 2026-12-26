// The open Volkswagen that the Red Line Club kept for the 2006 convention: a low screen, a pale hood folded in a thick roll behind the seats, a waist
// that runs level to the tail, flames drawn in line along the doors. Over the same wings as road24i.js, with the same lid behind. From photographs of
// the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {reform} from './roadreform.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
// A curve through [d, y] points with level tangents at its ends (Catmull-Rom over uneven steps).
const along=p=>d=>{
 if(d<=p[0][0])return p[0][1];if(d>=p.at(-1)[0])return p.at(-1)[1];
 const i=p.findIndex(q=>q[0]>=d)-1,h=p[i+1][0]-p[i][0],t=(d-p[i][0])/h;
 const m=k=>k<=0?(p[1][1]-p[0][1])/(p[1][0]-p[0][0]):k>=p.length-1?(p.at(-1)[1]-p.at(-2)[1])/(p.at(-1)[0]-p.at(-2)[0]):(p[k+1][1]-p[k-1][1])/(p[k+1][0]-p[k-1][0]);
 return (2*t**3-3*t*t+1)*p[i][1]+(t**3-2*t*t+t)*h*m(i)+(3*t*t-2*t**3)*p[i+1][1]+(t**3-t*t)*h*m(i+1);
};
const smax=(a,b,k)=>{const h=unit(.5+.5*(a-b)/k);return mix(b,a,h)+k*h*(1-h);};
// Down the middle of the car: the bonnet, and the back from the roof to the bumper. Half the width of the body
// between the wings, of the bonnet at its shut line, and what the cabin loses in width towards the tail.
const BONNET=along([[-.60,-1.2],[-.02,.27],[0,.330],[.02,.400],[.05,.490],[.10,.595],[.22,.736],[.46,.868],[.70,.925],[.905,.955],[1.10,.966],[1.30,.970]]);
const BACK=along([[2.35,.812],[2.67,.838],[2.87,.858],[3.035,.852],[3.180,.812],[3.32,.712],[3.45,.585],[3.56,.470],[3.64,.345],[3.70,.240],[4.2,-.60]]);
const CORE=along([[0,.290],[.10,.335],[.30,.395],[.55,.465],[.80,.560],[.98,.630],[1.14,.662],[1.30,.666],[2.50,.666],[2.72,.645],[2.95,.590],[3.20,.525],[3.40,.480],[3.55,.440],[3.678,.390]]);
const LID=along([[0,.070],[.063,.165],[.25,.320],[.55,.430],[1.04,.505]]);
const plan=along([[2.10,0],[2.50,.026],[2.80,.078],[3.00,.128],[3.22,.200]]),BASE=.640;
// Each wing: the line over its crown [station, height] from the bumper back, and how far out it stands there.
const WING=[
 [[.004,.110],[.010,.230],[.048,.387],[.120,.489],[.220,.558],[.320,.616],[.430,.662],[.540,.681],[.660,.678],[.770,.654],[.864,.606],[.945,.531],[1.025,.417],[1.085,.293],[1.138,.128]],
 [[3.622,.118],[3.606,.233],[3.553,.330],[3.457,.445],[3.357,.552],[3.236,.630],[3.116,.671],[2.995,.684],[2.874,.668],[2.774,.616],[2.694,.522],[2.625,.392],[2.561,.253],[2.504,.128]]];
const WIDE=[along([[0,.600],[.05,.655],[.12,.700],[.25,.745],[.50,.770],[1.2,.770]]),along([[2.4,.770],[3.12,.770],[3.35,.752],[3.50,.715],[3.62,.640]])];

// The engine lid, seen from behind: [x, height] down one side.
const HATCH=[[0,.770],[.130,.766],[.250,.750],[.335,.722],[.368,.694],[.366,.640],[.350,.560],[.318,.460],[.280,.394],[.250,.366],[0,.366]];

// The skin of the bonnet and of the tail at (d, x): their middle lines, set back towards the sides.
const skinAt=(d,x)=>{
 const w=CORE(d);x=Math.min(x,w-.05);
 if(d<1.9)return mix(BONNET(d-1.35*x*x),.800,smooth((d-1.12)/.12));
 // (flat under the cabin; the roof's sheet comes down to meet the tail behind it)
 const y=mix(.800,BACK(d+.50*x*x+.05*(x/w)**6),smooth((d-2.600)/.120));
 return y;
};
// The well for the seats.
const PIT=[1.340,2.560],IN=.596;
export const SHAPES06G={
 bugopen:{
  front:.567,length:3.678,crown:-.374,fairing:.05,crisp:.014,ownDoors:true,eye:.20,
  well:.30,sill:.075,flare:[0,.5,.6],sidewall:[0,0],shoulder:[.050,.045],
  arches:[[.008,-.200,0,1],[.008,-.200,0,1]],
  body:[0,.02,.045,.075,.11,.15,.20,.26,.36,.567,.70,.85,1.00,1.10,1.18,1.25,1.40,2.10,2.52,2.60,2.68,2.76,2.86,2.96,3.04,3.10,3.15,3.20,3.24,3.28,3.32,3.36,3.40,3.45,3.53,3.60,3.645,3.678].map(d=>[d,skinAt(d,0),skinAt(d,9),CORE(d)]),
  nose:[[.110,.030],[.170,.006],[.230,0],[.330,0]],
  tail:[[.120,.050],[.160,.020],[.200,.006],[.260,0]],
  sweep:[.060,.050],
  cabin:{open:{foot:[1.120,.590],top:[1.395,.525,1.170],bow:.120,plain:true},a:1.130,b:1.400,c:2.580,d:2.590,base:.600,roof:.525,door:2.137,quarter:2.560,frit:.5},
  lid:{open:.200,start:PIT[0],end:PIT[1],half:()=>IN,c:'#000000',m:[.8,0,0]},
  seat:2.020,trimming:['#e8e4da','#cfc9bc'],cuts:[[0,.10,.22,.36,.52,.68,.84,1],[0,.20,.46,.74,1]],columns:16,fan:2,
  bonnet:(d,x)=>skinAt(d,x),
  sideWidth(d,y,{w}){return w-.012+.024*bump(y-.42,.30)-.014*smooth((y-.74)/.10);},
  hem:d=>d<.30?.120:.078,floor:()=>.080,
 },
};

export const WHEELS06G={
 // five bright wedges in a plated rim, a red line round each tyre
 bugopen:{polished:true,count:5,width:.0400,lip:.022,twist:0,dish:.014,taper:[.60,.95,1.40,1.95],caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features06g(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop,spin,turned}=clubTools(kit),{dense}=forms26(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),film=C(.46,.05,.25),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.016,.017,.019],clear=[.80,.81,.82],silver=CHROME,alu=steel,milk=lin('#ddd8cc'),hide=C(.52,.03,.08),pile=C(.70,.02,.04),chrome=[steel,CHROME],lampRed=[.62,.05,.012],yellow=[.86,.52,.02],orange=[.80,.10,.012],white=[.80,.79,.75],blue=[.015,.10,.36],canvas=C(.60,.02,.10);
 return {
 bugopen(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,pane,dz,line,twin,blob}=ctx;
  const at=(x,y,d)=>[x,y,dz(d)],hubs=[[S.front,G.rF],[S.front+G.WB,G.rR]],R=.344,RISE=.258;
  twin(()=>{
   // ---- the wings: a crown over each wheel that rolls over into a flat side round the opening ----
   for(const k of [0,1]){
    const n=hero?44:close?24:hi?8:6,p=WING[k],[hd,hy]=hubs[k],dir=k?1:-1;
    const X=along(p.map((q,i)=>[i,q[0]])),Y=along(p.map((q,i)=>[i,q[1]])),m=p.length-1;
    const rows=range(n,t=>{
     const i=t*m,d=X(i),y=Y(i),e=.02,[dd,dy]=[X(Math.min(m,i+e))-X(Math.max(0,i-e)),Y(Math.min(m,i+e))-Y(Math.max(0,i-e))],l=Math.hypot(dd,dy),nd=dy/l*-dir*-1,ny=-dd/l*-dir*-1;
     const xo=WIDE[k](d),xi=Math.min(CORE(d)-(k?.05:.12*(1-smooth((d-.05)/.3))+.05),xo-.10);
     // the edge of the opening: round the wheel, then straight down to the hem
     const a=Math.PI*t,c0=dir*Math.cos(a),s0=Math.sin(a),low=.118,ey=Math.max(low,hy+RISE*s0),ed=ey>hy?hd+R*c0:hd+dir*Math.sign(Math.cos(a))*R;
     const y2=s0<.32?mix(low,hy+RISE*.32,s0/.32):hy+RISE*s0,d2=s0<.32?hd+Math.sign(c0)*mix(R*1.0,R*Math.sqrt(1-.32**2),s0/.32):ed;
     const sec=[[0,-.012],[.30,0],[.55,0],[.74,-.010],[.88,-.036],[.96,-.076],[1,-.130]].filter((_,j)=>hi||[0,2,4,6].includes(j));
     const pts=sec.map(([u,o])=>at(mix(xi,xo,u),y+ny*o,d+nd*o)),z=pts.at(-1);
     return [...pts,...[.55,1].map(v=>at(xo-.004*v,mix(z[1],y2,v),mix(z[2]-dz(0),d2,v))),at(xo-.026,y2+.004,d2),at(xo-.030,y2+.012,d2)];
    });
    grid(g,rows,paint,PAINT,k===1);
    grid(g,rows.map(r=>{const q=r.at(-1);return [q,[.42,q[1],q[2]]];}),black,rubber,k===0);
   }
  });
  const {rod,box,drum}=shop(ctx),{line:draw}=ctx,shut=tint(paint,.15),n1=close?(hero?28:15):hi?8:5;
  // The skin seen from ahead and from behind: x and height, found by halving along the car.
  const find=(f,y,a,b)=>{for(let k=0;k<18;k++){const m=(a+b)/2;if((f(m)-y)*(f(b)-y)>0)b=m;else a=m;}return (a+b)/2;};
  const skin=(f,y,x,a,b,l)=>{const d=find(q=>f(q,x),y,a,b),e=.004,s=(f(d+e,x)-f(d-e,x))/(2*e),t=(f(d,x+e)-f(d,x-e))/(2*e),k=Math.hypot(1,s,t);return at(x-t/k*l,y+l/k,d-s/k*l);};
  const nose=(x,y,l=0)=>y<.345?front(x,y,l):skin(skinAt,y,Math.min(x,.95*CORE(.3)),0,1.05,l);
  const tail=(x,y,l=0)=>y<.36?rear(x,y,l):skin(skinAt,y,x,3.06,3.677,l);
  const ring=(cx,cy,rx,ry,n,e=1)=>range(n,t=>{const a=t*2*Math.PI,c=Math.cos(a),q=Math.sin(a);return [cx+rx*Math.sign(c)*Math.abs(c)**e,cy+ry*Math.sign(q)*Math.abs(q)**e];});
  twin(()=>{
   // ---- lamps: round white lenses in bright rings, let into the crowns of the wings ----
   {const o=[.532,.518,.108],prof=far?[[.0005,-.055],[.105,-.03],[.112,.06]]:[[.117,-.006],[.121,.020],[.112,.075],[.092,.150],[.060,.230]];
    drum(o,'z',prof,far?clear:paint,far?LENS:PAINT,n1);
    if(!far){drum(o,'z',[[.101,-.016],[.111,-.024],[.119,-.014],[.117,-.004]],...chrome,n1);drum(o,'z',[[.0005,-.052],[.050,-.047],[.085,-.034],[.103,-.016]],clear,LENS,n1);}
    if(close)for(const x of [-.070,-.047,-.024,0,.024,.047,.070]){const h=Math.sqrt(.098**2-x*x);grid(g,[-1,-.5,0,.5,1].map(v=>[-.0025,.0025].map(w=>{const y=v*h,r=Math.min(1,Math.hypot(x,y)/.103);return at(o[0]+x+w,o[1]+y,o[2]-.053+.036*r**2.4);})),[.50,.51,.53],enamel);}}
   // small oval grilles between the lamps and the bonnet
   if(hi){const q=ring(.392,.410,.036,.058,close?20:10),f=(x,y,l)=>at(x,y,mix(.012,.062,unit((y-.24)/.17))-l-.018*unit((y-.39)/.1));
    grid(g,[[.05,.006],[.8,.006]].map(([k,l])=>q.map(([x,y])=>f(.392+(x-.392)*k,.410+(y-.410)*k,l))),deep,grille,true);
    grid(g,[[1.14,-.004],[1.08,.010],[.90,.010],[.80,.004]].map(([k,l])=>q.map(([x,y])=>f(.392+(x-.392)*k,.410+(y-.410)*k,l))),...chrome,false);
    if(close)for(const v of [-.027,-.009,.009,.027])grid(g,[-.027,.027].map(u=>[-.0025,.0025].map(w=>f(.392+u,.410+v+w,.010))),...chrome,true);}
   // ---- tail lamps, round, their lower halves red ----
   {const o=[.560,.500,3.436];drum(o,'z',far?[[.055,-.04],[.050,.03],[.0005,.045]]:[[.034,-.130],[.058,-.060],[.068,.004],[.067,.024],[.061,.036],[.053,.034]],far?lampRed:paint,far?LIGHT:PAINT,n1);
    if(!far){drum(o,'z',[[.054,.032],[.056,.042],[.049,.047],[.045,.038]],...chrome,n1);drum(o,'z',[[.047,.038],[.030,.050],[.0005,.054]],[.16,.17,.18],LENS,n1);grid(g,range(close?10:5,t=>{const a=Math.PI*(1+t);return [0,.6,1].map(r=>at(o[0]+.043*r*Math.cos(a),o[1]-.004+.040*r*Math.sin(a),o[2]+.0565-.014*r*r));}),lampRed,LIGHT,true);}}
   // ---- running boards: ribbed rubber in a bright edge ----
   grid(g,[1.128,2.516].map(d=>[[.640,.150],[.752,.146],[.768,.140],[.772,.118],[.766,.090],[.640,.082]].map(([x,y])=>at(x,y,d))),ink,film,true);
   if(hi){grid(g,[1.128,2.516].map(d=>[[.756,.1475],[.770,.142],[.7755,.128],[.7755,.112],[.768,.098]].map(([x,y])=>at(x,y,d))),...chrome,true);
    if(close)for(let j=0;j<6;j++){const x=.656+j*.016;grid(g,[1.135,2.509].map(d=>[[-.004,.149],[0,.1525],[.004,.149]].map(([u,y])=>at(x+u,y,d))),coal,rubber,true);}}
   if(far)return;
   // ---- side: bright waist strip, shuts, handle, gutter ----
   {const f=[[.800,.756],[1.020,.764],[1.50,.766],[2.10,.766],[2.62,.760],[2.80,.752]];if(hi)grid(g,(close?dense(f,.10):f).map(([d,y])=>[[-.010,.001],[-.006,.010],[.006,.010],[.010,.001]].map(([v,l])=>side(d,y+v,l))),...chrome,true);}
   const door=[[1.180,.795],[1.180,.40],[1.182,.200],[1.215,.168],[2.050,.168],[2.092,.200],[2.100,.40],[2.100,.795]];
   draw(side,close?dense(door,.10):door,.0050,shut,seal,.003);
   if(close){for(const y of [.300,.640])drum(side(1.168,y,.008).map((v,k)=>k===2?1.168:v),'y',[[.0005,-.034],[.011,-.032],[.011,.032],[.0005,.034]],paint,PAINT,8);
    const y=.720;if(close)blob(side,[[1.965,y-.010,y+.010],[1.985,y-.014,y+.014],[2.030,y-.014,y+.014],[2.048,y-.010,y+.010]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});rod([[2.030,y],[1.990,y],[1.905,y-.002]].map(([d,v])=>{const p=side(d,v,.034);return [p[0],p[1],d];}),.0085,...chrome,8);rod([side(2.030,y,0),side(2.030,y,.034)].map(p=>[p[0],p[1],2.030]),.009,...chrome,8);}
   draw(tail,close?dense(HATCH,.06):HATCH,.0065,shut,seal,.004);
   // two rows of short slots in the lid, for air
   if(hi)for(let j=0;j<(close?9:4);j++){const y=.730-j*(close?.0125:.028);if(close||j<4)for(const [a,b] of [[.060,.250]])grid(g,[[y+.0045,.001],[y,.008],[y-.003,.001]].map(([v,l])=>range(4,t=>tail(mix(a,b,t),v-.10*0,l))),paint,PAINT,false);}

  });
  if(!far){
   // The hooded lamp for the licence plate, a knob at the foot of the lid.
   {const O=[[-.026,.672],[.026,.672],[.034,.660],[.058,.556],[.052,.540],[-.052,.540],[-.058,.556],[-.034,.660]],M=[0,.606],q=[...O,O[0]];
    grid(g,[[1.10,.000],[1.0,.026],[.84,.034],[.70,.030],[.64,.012]].map(([k,l])=>q.map(([x,y])=>tail(M[0]+x*k,M[1]+(y-M[1])*k,l))),paint,PAINT,false);
    grid(g,[.64,.02].map(k=>q.map(([x,y])=>tail(x*k,M[1]+(y-M[1])*k,.012))),shut,PAINT,false);blob((x,y,l)=>tail(x,y,l),[[-.030,.560,.600],[.030,.560,.600]],clear,LENS,.024,{n:8,across:3,r0:.012,r1:.012});}
   if(hi){const p=tail(0,.390,.010);g.lathe(p,[[.008,-.012],[.008,.010],[.015,.014],[.015,.024],[.0005,.028]],{axis:'z',segs:12,c:steel,m:CHROME});}
  }
  // ---- bonnet: shut line, a bright strip down the middle, its handle ----
  {const q=[...range(close?18:5,t=>{const y=mix(.330,.925,t);return [0,y];}).map(([,y])=>{const d=find(q=>skinAt(q,LID(q)),y,0,1.04);return [LID(d),d];}),[LID(1.045),1.045]];
   const f=(x,d,l)=>{const p=bonnet(d,x);return [p[0],p[1]+l,p[2]-l*.4];};
   if(!far)twin(()=>grid(g,q.map(([x,d])=>[-.0045,.0045].map(w=>f(x+w*(.8+.4*unit((.2-d)/.2)),d,.0030))),shut,C(PAINT[1],.30,PAINT[3])));
   if(!far)draw((x,d,l)=>f(x,d,l),range(8,t=>[mix(-.50,.50,t),1.045]),.0050,shut,seal,.0025);
   const strip=range(far?4:close?22:8,t=>find(q=>skinAt(q,0),mix(.550,.950,1-(1-t)**1.5),0,1.04));
   grid(g,strip.map((d,i)=>{const w=.0095*(i?1:.6);return [[-w,.001],[-w*.5,.010],[w*.5,.010],[w,.001]].map(([x,l])=>{const p=bonnet(d,Math.abs(x)),e=.01,k=(BONNET(d+e)-BONNET(d-e))/(2*e),h=Math.hypot(1,k);return [x,p[1]+l/h,p[2]-l*k/h];});}),...chrome,false);
   if(hi){g.tube([[.362,.002],[.378,.016],[.430,.021],[.482,.016],[.500,.002]].map(([y,l])=>nose(0,y,l)),.010,.010,{sides:close?8:5,c:steel,m:CHROME,up:[1,0,0]});}}
  // ---- bumpers: a curved blade on two irons, a rail over it, overriders ----
  for(const [s,d,len] of [[-1,-.090,.200],[1,3.840,.220]]){
   const path=x=>d-s*len*(.30*(x/.716)**2+.70*(Math.abs(x)/.716)**7),xs=range(far?6:close?26:6,t=>.716*Math.sin(mix(-Math.PI/2,Math.PI/2,t)));
   const sec=far?[[.110,-.010],[.165,.014],[.220,-.010]]:[[.100,-.030],[.103,-.010],[.128,.010],[.168,.019],[.210,.010],[.236,-.010],[.239,-.030]];
   grid(g,xs.map(x=>sec.map(([y,o])=>at(x,y,path(x)+s*o))),alu,silver,s<0);
   if(close)grid(g,xs.map(x=>[.120,.210].map(y=>at(x,y,path(x)-s*.012))),dark,satin,s>0);
   rod(range(far?4:close?18:4,t=>mix(-.640,.640,t)).map((x,i,q)=>[x,i&&i<q.length-1?.312:.235,path(x)]),.0185,alu,silver,close?8:hi?5:3);
   if(!far)for(const k of [-1,1]){const x=k*.382;drum([x,.105,path(x)+s*.014],'y',[[.0005,0],[.022,.006],[.027,.040],[.027,.200],[.020,.232],[.0005,.240]],alu,silver,close?12:6);
    if(close)rod([[k*.330,.165,path(.33)-s*.01],[k*.300,.170,s<0?.10:3.58]],.018,ink,satin,close?6:4);}
  }
  // Aprons under the nose and the tail; tail pipes.
  grid(g,range(close?14:6,t=>{const x=mix(-.50,.50,t);return [[.335,.018],[.240,-.004],[.120,.020],[.085,.050]].map(([y,d])=>at(x,Math.min(y,.335-.10*(x/.5)**2),d+.05*(x/.5)**4+.006));}),paint,PAINT,false);
  grid(g,range(close?18:6,t=>{const x=mix(-.52,.52,t);return [[.356,3.640],[.300,3.672],[.266,3.680],[.150,3.670],[.110,3.640]].map(([y,d])=>at(x,y,d-.130*Math.abs(x/.52)**3));}),paint,PAINT,true);
  if(!far)twin(()=>{drum([.200,.095,3.760],'z',[[.022,-.16],[.022,0],[.017,0],[.017,-.04]],...chrome,close?14:7);if(close)drum([.200,.095,3.760],'z',[[.018,-.02],[.0005,-.021]],deep,grille,8);});
  // ---- the hood, folded: a thick pale roll round the back of the well, three creases across it, a bright strip at its foot ----
  {const half=[[0,2.900,.250,.165],[.200,2.898,.250,.165],[.380,2.880,.240,.160],[.500,2.820,.215,.150],[.565,2.730,.180,.132],[.590,2.630,.140,.108],[.598,2.560,.090,.078]],path=[...half.slice(1).reverse().map(([x,...v])=>[-x,...v]),...half],m=hero?16:close?12:hi?8:5;
   const rows=hi?path.flatMap((p,i)=>i===path.length-1?[p]:[p,p.map((v,j)=>(v+path[i+1][j])/2)]):path;
   grid(g,rows.map(([x,d,w,h],i)=>{const [p,q]=[rows[Math.max(0,i-1)],rows[Math.min(rows.length-1,i+1)]],l=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=-(q[1]-p[1])/l,nd=(q[0]-p[0])/l;
    return range(m,t=>{const a=t*Math.PI,c=Math.cos(a),v=Math.sin(a),o=w*.5*Math.sign(c)*Math.abs(c)**.7,k=close&&hero?1-.07*Math.max(0,Math.sin(t*Math.PI*7))**6:1;return at(x+nx*o,.800+h*Math.abs(v)**.62*k,d+nd*o);});}),milk,hide,true);
   if(hi)g.tube(rows.map(([x,d,w],i)=>{const [p,q]=[rows[Math.max(0,i-1)],rows[Math.min(rows.length-1,i+1)]],l=Math.hypot(q[0]-p[0],q[1]-p[1]);return at(x-(q[1]-p[1])/l*(w*.5+.004),bonnet(d+(q[0]-p[0])/l*(w*.5+.004),Math.abs(x))[1]+.006,d+(q[0]-p[0])/l*(w*.5+.004));}),.0085,.0070,{sides:close?6:4,c:steel,m:CHROME,up:[0,1,0]});}
  // (the lining between the bench and the roll)
  grid(g,[2.530,2.600,2.700,2.790,2.850].map(d=>range(hi?8:3,t=>{const x=mix(-.560,.560,t),p=bonnet(d,Math.abs(x));return [x,p[1]+.012,p[2]];})),milk,hide,true);
  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.028,.0010],[q-.030,.0060],[q-.046,.0060],[q-.048,.0010]],[.72,.016,.020],enamel);}
  if(!hi)return;
  // ---- cockpit ----
  const F=.190,H=.806,[a,b]=[1.180,2.100];
  grid(g,range(close?6:2,t=>[-IN+.004,0,IN-.004].map(x=>at(x,F,mix(PIT[0]+.01,PIT[1]-.01,t)))),milk,pile);
  const form=(x,rows,c,q,{seg=14,e=3.6,sub=2}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:hero?seg:8,sub:hero?sub:1,c,m:q});
  // a pale shell with a pleated middle: cushion from d0 to d1, back of height up; w wide, p of it pink
  const seat=(X,s,w,p,up,seg)=>{
   form(X,[[s-.470,w-.06,F+.02,.440],[s-.430,w,F,.500],[s-.080,w,F,.480],[s+.020,w-.04,F+.02,.470]],milk,hide,{e:6,seg});
   form(X,[[s-.075,w-.02,.340,.520],[s-.030,w,.340,.660],[s+.030,w,.340,up-.030],[s+.075,w-.02,.340,up],[s+.110,w-.04,.340,up-.020],[s+.130,w-.08,.340,up-.080]],milk,hide,{e:6,seg});
   const q=hero?9:4,h=.0065,back=v=>s-mix(.100,-.020,v);
   for(let j=0;j<q;j++){const x0=X-p/2+p*j/q,x1=X-p/2+p*(j+1)/q,row=(x,y,d)=>at(x,y,d);
    grid(g,[x0+.002,(x0+x1)/2,x1-.002].map((x,i)=>range(4,t=>row(x,.503+(i===1?h:0)-.018*t+.004,mix(s-.415,s-.120,t)))),milk,hide);
    grid(g,[x0+.002,(x0+x1)/2,x1-.002].map((x,i)=>range(4,t=>row(x,mix(.520,up-.040,t),back(t)-.006-(i===1?h:0)))),milk,hide);}
  };
  twin(()=>seat(.290,S.seat-.040,.48,.360,.985,14));seat(0,2.440,1.10,.900,.900,20);
  const D=1.390,face=(x,y,l=0)=>at(x,y,D+.10*(H-y)+l);
  grid(g,range(close?10:4,t=>{const x=mix(-.590,.590,t);return [[H-.010,-.16],[H+.018,-.04],[H+.010,.014],[H-.012,.026],[H-.130,.010],[H-.170,-.05]].map(([y,l])=>face(x,y,l));}),milk,hide,true);
  twin(()=>{const w=(d,y,l)=>at(IN-.010-l,y,d),panel=(p0,p1,y0,y1,c,q,l)=>grid(g,[p0,p1].map(d=>[y0,y1].map(y=>w(d,y,l))),c,q,true);
   panel(PIT[0]+.02,PIT[1]-.02,F,H-.030,milk,hide,0);for(const [p0,p1] of [[a+.26,b-.04],[b+.08,PIT[1]-.10]]){panel(p0,p1,.360,.680,milk,hide,.007);if(close)for(const y of [.360,.520,.680])g.tube([w(p0,y,.010),w(p1,y,.010)],.005,.004,{sides:4,c:steel,m:CHROME});}
   if(close){rod([[IN-.018,.720,1.62],[IN-.045,.720,1.64],[IN-.045,.720,1.84],[IN-.018,.720,1.86]],.0100,...chrome,6);}
   // the crown of the door, black, over the edge of the well
   g.tube(range(6,t=>at(IN+.004,bonnet(mix(PIT[0]+.05,PIT[1]-.06,t),IN+.002)[1]+.004,mix(PIT[0]+.05,PIT[1]-.06,t))),.020,.014,{sides:close?8:5,c:milk,m:hide,up:[0,1,0]});});
  grid(g,range(4,t=>[F,.55,.812].map(y=>at(mix(-IN+.006,IN-.006,t),y,PIT[1]-.012))),milk,pile,true);
  form(0,[[1.38,.20,F,.36],[1.60,.16,F,.300],[2.30,.16,F,.290]],milk,pile,{seg:12});
  if(!close)return;
  const dial=(x,y,q)=>{const p=turned(face(x,y,.022),[0,.10,1]);spin(g,p,[[q*1.14,0],[q*1.10,.008],[q,.010]],hero?24:10,...chrome);spin(g,p,[[q,.006],[.0005,.007]],hero?20:8,[.86,.85,.80],enamel);
   if(hero)for(let j=0;j<9;j++){const r=-.5+j*.52;grid(g,[.70,.90].map(k=>[-1,1].map(v=>p(q*k,.0085,r+v*.05))),ink,enamel);}};
  dial(-.290,H-.066,.050);
  grid(g,[.090,.520].map(x=>[H-.100,H-.034].map(y=>face(x,y,.026))),...chrome);grid(g,[.105,.505].map(x=>[H-.092,H-.042].map(y=>face(x,y,.029))),milk,enamel);
  // The wheel: a pale rim, a bright bar across it and a horn ring.
  const v=g.n,wx=-.290,wy=.792,wd=1.560,p=turned([wx,wy,dz(wd)],[0,.42,1]);
  g.tube(range(hero?30:18,t=>p(.196,0,t*2*Math.PI)),.0125,.0125,{sides:hero?8:5,c:milk,m:gloss,up:[0,0,1]});
  g.tube(range(hero?20:14,t=>p(.112,.006,t*2*Math.PI)),.0050,.0050,{sides:5,c:steel,m:CHROME,up:[0,0,1]});
  for(const r of [0,Math.PI])grid(g,[.028,.192].map(q=>[-.020,.020].map(w=>p(Math.hypot(q,w),.002,r+Math.atan2(w,q)))),steel,METAL);
  spin(g,p,[[.046,-.010],[.044,.012],[.0005,.018]],14,...chrome);
  for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
  rod([[wx,wy-.012,wd-.03],[wx,wy-.100,D+.02]],.020,ink,satin,8);rod([[wx-.02,wy-.040,wd-.07],[wx-.14,wy-.020,wd-.06]],.006,...chrome,6);
 },
 };
}
export function openers06g(kit,{lid,tools,each}){
 const {C,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,range,grid,pair,tint}=kit;
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.012,.013,.015],tan=[.36,.22,.08];
 // The engine lid turns up about its top edge, over an upright-fan flat four.
 return {bugopen(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),D=(x,y)=>{let a=3.06,b=3.677;for(let k=0;k<18;k++){const m=(a+b)/2;if(skinAt(m,x)>y)a=m;else b=m;}return (a+b)/2;};
  const edge=HATCH.map(([x,y])=>[x,D(x,y)]);
  const hinge=[7,0,.782,3.215];
  lid(ctx,parts,{outline:edge,hinge,floor:.200,narrow:.375,back:.014,lining:[tint(paint,.7),PAINT],ribs:[[.014,range(12,t=>[.300*Math.sin(Math.PI*.5*(1-t)),mix(3.290,3.560,t)])],[.012,range(8,t=>[.300*t,3.330+.010*t])],[.010,range(12,t=>[.290*Math.sin(Math.PI*.5*t),mix(3.600,3.520,t*t)])]]});
  // Bulkhead and tin round the engine.
  grid(g,range(8,t=>{const x=mix(-.345,.345,t);return [.735,.50,.22].map(y=>[x,Math.min(y,.735-.5*x*x),dz(3.245)]);}),tan,satin,true);
  grid(g,[-.345,.345].map(x=>[3.24,3.60].map(d=>[x,.330,dz(d)])),ink,satin,true);
  // Fan housing: a half round of black sheet, its cooler on top of the left bank.
  {const o=[0,.490,3.300],R=.175,arc=range(20,t=>{const a=Math.PI*(1.12-1.24*t);return [Math.cos(a),Math.sin(a)];});
   grid(g,arc.map(([c,q])=>[[.0,.055],[.6,.055],[.94,.050],[1,.036],[1,-.040]].map(([r,z])=>[o[0]+R*r*c*1.05,Math.max(.40,o[1]+R*r*q),dz(o[2]+z)])),ink,gloss,true);
   drum([0,.490,3.357],'z',[[.070,-.004],[.064,.008],[.058,-.002]],ink,gloss,24);drum([0,.490,3.350],'z',[[.060,0],[.0005,.002]],black,rubber,16);}
  // Generator across its middle, the two pulleys and their belt.
  drum([0,.490,3.430],'z',[[.0005,-.10],[.046,-.09],[.050,-.07],[.050,.035],[.036,.045]],steel,CHROME,20);
  drum([0,.490,3.478],'z',[[.0005,-.012],[.048,-.012],[.036,0],[.048,.012],[.014,.013],[.0005,.022]],steel,CHROME,22);drum([0,.335,3.484],'z',[[.0005,-.012],[.066,-.012],[.054,0],[.066,.012],[.018,.013],[.0005,.022]],steel,CHROME,24);
  {const q=[...range(8,t=>{const a=Math.PI*t;return [.043*Math.cos(a),.490+.043*Math.sin(a)];}),...range(8,t=>{const a=Math.PI*(1+t);return [.060*Math.cos(a),.335+.060*Math.sin(a)];})];q.push(q[0]);grid(g,q.map(([x,y])=>[-.007,.007].map(w=>[x,y,dz(3.480+w)])),black,rubber,false);grid(g,q.map(([x,y])=>[-.007,.007].map(w=>[x*.93,y,dz(3.480+w)])),black,rubber,true);}
  // Cylinder covers, manifold, a round bright air cleaner on each side.
  pair(g,()=>{
   form(.230,[[3.29,.16,.338,.400],[3.31,.19,.332,.415],[3.47,.19,.332,.415],[3.49,.16,.338,.400]],ink,gloss,{e:5,seg:14});
   for(const d of [3.350,3.430])pipe([[.215,.410,d],[.215,.440,d+.02],[.170,.450,d+.04]],.007,ink,rubber,5);
   pipe([[.040,.450,3.440],[.130,.455,3.445],[.215,.440,3.420]],.015,alloy,METAL,8);
   drum([.240,.400,3.400],'y',[[.022,0],[.022,.062]],alloy,METAL,12);
   drum([.240,.455,3.400],'y',[[.0005,-.004],[.060,-.002],[.066,.006]],steel,CHROME,26);drum([.240,.455,3.400],'y',[[.061,.004],[.061,.036]],[.60,.56,.46],enamel,26);drum([.240,.455,3.400],'y',[[.066,.034],[.066,.042],[.050,.052],[.018,.054],[.012,.062],[.0005,.064]],steel,CHROME,26);
  });
  // Coil and regulator on the housing, fuel pump, filler cap, dipstick.
  box(-.105,.590,3.362,.060,.050,.034,red,enamel);drum([.100,.585,3.365],'x',[[.0005,-.045],[.022,-.043],[.022,.040],[.010,.044],[.010,.058],[.0005,.060]],red,enamel,14);pipe([[.160,.585,3.365],[.180,.520,3.40],[.120,.420,3.45]],.0055,ink,rubber,5);
  drum([.095,.380,3.470],'y',[[.026,0],[.026,.036],[.018,.042],[.018,.060],[.0005,.064]],alloy,cast,14);drum([-.095,.370,3.470],'y',[[.020,0],[.020,.070],[.027,.072],[.027,.088],[.0005,.092]],ink,gloss,16);
  each(3,-.02,.05,(d,j)=>drum([.095+.012*Math.cos(j*2.1),.438,3.470+.012*Math.sin(j*2.1)],'y',[[.005,0],[.005,.016],[.0005,.018]],ink,rubber,5));
 }};
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
// The casting is a stub: its ends stand close to its big wheels, its waist and its screen high over them.
const drawn=(u,k,s)=>u<=0?u:u-k*u*u/(u+s);
export const pack=reform({shapes:SHAPES06G,wheels:WHEELS06G,features:features06g,openers:openers06g},{bugopen:([x,y,d])=>[x,y+.150*smooth((y-.12)/.75)*unit((y-.27)/.06),d<.30?.30-drawn(.30-d,.40,.12):d>3.20?3.20+drawn(d-3.20,.41,.12):d]});
