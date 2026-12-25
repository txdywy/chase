// The Kawa-Bug among the 2024 Red Line Club releases, in the form of road26.js: a 1949 Volkswagen with its split
// rear window, pale panels along the sides, a roof rack with a surfboard, a cool box and a case on it.
// From the maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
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
const BACK=along([[2.35,1.325],[2.67,1.266],[2.87,1.158],[3.035,1.057],[3.216,.896],[3.32,.766],[3.45,.610],[3.56,.470],[3.64,.345],[3.70,.240],[4.2,-.60]]);
const CORE=along([[0,.290],[.10,.335],[.30,.395],[.55,.465],[.80,.560],[.98,.630],[1.14,.662],[1.30,.666],[2.50,.666],[2.72,.645],[2.95,.590],[3.20,.525],[3.40,.480],[3.55,.440],[3.678,.390]]);
const LID=along([[0,.070],[.063,.165],[.25,.320],[.55,.430],[1.04,.505]]);
const plan=along([[2.10,0],[2.50,.026],[2.80,.078],[3.00,.128],[3.22,.200]]),BASE=.640;
// Each wing: the line over its crown [station, height] from the bumper back, and how far out it stands there.
const WING=[
 [[.004,.110],[.010,.230],[.048,.394],[.120,.515],[.220,.598],[.320,.667],[.430,.722],[.540,.744],[.660,.740],[.770,.712],[.864,.655],[.945,.565],[1.025,.430],[1.085,.293],[1.138,.128]],
 [[3.622,.118],[3.606,.233],[3.553,.330],[3.457,.463],[3.357,.590],[3.236,.683],[3.116,.732],[2.995,.748],[2.874,.728],[2.774,.667],[2.694,.555],[2.625,.400],[2.561,.253],[2.504,.128]]];
const WIDE=[along([[0,.600],[.05,.655],[.12,.700],[.25,.745],[.50,.770],[1.2,.770]]),along([[2.4,.770],[3.12,.770],[3.35,.752],[3.50,.715],[3.62,.640]])];

// The engine lid, seen from behind: [x, height] down one side.
const HATCH=[[0,.868],[.130,.862],[.260,.840],[.365,.800],[.405,.770],[.398,.700],[.372,.600],[.330,.480],[.285,.400],[.250,.366],[0,.366]];

// The skin of the bonnet and of the tail at (d, x): their middle lines, set back towards the sides.
const skinAt=(d,x)=>{
 const w=CORE(d);x=Math.min(x,w-.05);
 if(d<1.9)return mix(BONNET(d-1.35*x*x),.800,smooth((d-1.12)/.12));
 // (flat under the cabin; the roof's sheet comes down to meet the tail behind it)
 const y=mix(.800,BACK(d+.50*x*x+.05*(x/w)**6),smooth((d-3.155+.100*(x/.43)**2)/.045));
 return mix(y,Math.min(y,.800),smooth((x-.425)/.050)*(1-smooth((d-3.16)/.14)));
};
// (the drag racer in road13e.js is drawn over the same body)
export const BUG={along,skinAt,BONNET,BACK,CORE,LID,WING,WIDE,HATCH};
export const SHAPES24I={
 kawabug:{
  front:.567,length:3.678,crown:-.374,fairing:.05,crisp:.014,ownDoors:true,eye:.20,
  well:.30,sill:.075,flare:[0,.5,.6],sidewall:[0,0],shoulder:[.050,.045],
  arches:[[.008,-.200,0,1],[.008,-.200,0,1]],
  body:[0,.02,.045,.075,.11,.15,.20,.26,.36,.567,.70,.85,1.00,1.10,1.18,1.25,2.10,2.80,3.00,3.055,3.08,3.105,3.13,3.155,3.18,3.205,3.24,3.28,3.36,3.45,3.53,3.60,3.645,3.678].map(d=>[d,skinAt(d,0),skinAt(d,9),CORE(d)]),
  nose:[[.110,.030],[.170,.006],[.230,0],[.330,0]],
  tail:[[.120,.050],[.160,.020],[.200,.006],[.260,0]],
  sweep:[.060,.050],
  roof:[[1.20,1.055],[1.33,1.155],[1.47,1.228],[1.67,1.262],[2.02,0],[2.39,1.258],[2.67,1.218],[2.87,1.132],[3.035,1.045]],pull:.060,
  cabin:{a:1.060,b:1.440,c:2.350,d:3.215,heel:.895,plan,base:BASE,cover:.430,roof:.520,door:2.137,quarter:2.775,crown:.090,round:.080,blend:.24,margin:[.840,.600],trim:.014,drop:.340,header:.075,pillarless:true,closed:true,pull:[.110,.060,-.010,-.090]},
  seat:1.960,trimming:['#b98d45','#6e4d20',true],cuts:[[0,.10,.22,.36,.52,.68,.84,1],[0,.20,.46,.74,1]],columns:16,fan:2,
  bonnet:(d,x)=>skinAt(d,x),
  sideWidth(d,y,{w}){return w-.012+.024*bump(y-.42,.30)-.014*smooth((y-.74)/.10);},
  hem:d=>d<.30?.120:.078,floor:()=>.080,
 },
};

export const WHEELS24I={
 // five broad polished spokes, a deep rim
 kawabug:{count:5,width:.0400,lip:.026,twist:0,caliper:'#33363a',dish:.030,polished:true,hub:true,taper:[1.10,1.00,1.00,1.20]},
};

export function features24i(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop,letters,stud}=clubTools(kit),{dense}=forms26(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),film=C(.46,.05,.25),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.016,.017,.019],clear=[.80,.81,.82],silver=C(.36,.42,.45),alu=[.70,.71,.72],chrome=[steel,CHROME],lampRed=[.62,.05,.012],yellow=[.86,.52,.02],orange=[.80,.10,.012],white=[.80,.79,.75],blue=[.015,.10,.36],canvas=C(.60,.02,.10);
 return {
 kawabug(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,pane,dz,line,twin,blob}=ctx;
  const at=(x,y,d)=>[x,y,dz(d)],hubs=[[S.front,G.rF],[S.front+G.WB,G.rR]],R=.302;
  twin(()=>{
   // ---- the wings: a crown over each wheel that rolls over into a flat side round the opening ----
   for(const k of [0,1]){
    const n=hero?44:close?24:hi?8:6,p=WING[k],[hd,hy]=hubs[k],dir=k?1:-1;
    const X=along(p.map((q,i)=>[i,q[0]])),Y=along(p.map((q,i)=>[i,q[1]])),m=p.length-1;
    const rows=range(n,t=>{
     const i=t*m,d=X(i),y=Y(i),e=.02,[dd,dy]=[X(Math.min(m,i+e))-X(Math.max(0,i-e)),Y(Math.min(m,i+e))-Y(Math.max(0,i-e))],l=Math.hypot(dd,dy),nd=dy/l*-dir*-1,ny=-dd/l*-dir*-1;
     const xo=WIDE[k](d),xi=Math.min(CORE(d)-(k?.05:.12*(1-smooth((d-.05)/.3))+.05),xo-.10);
     // the edge of the opening: round the wheel, then straight down to the hem
     const a=Math.PI*t,c0=dir*Math.cos(a),s0=Math.sin(a),low=.118,ey=Math.max(low,hy+R*s0),ed=ey>hy?hd+R*c0:hd+dir*Math.sign(Math.cos(a))*R;
     const y2=s0<.32?mix(low,hy+R*.32,s0/.32):hy+R*s0,d2=s0<.32?hd+Math.sign(c0)*mix(R*1.0,R*Math.sqrt(1-.32**2),s0/.32):ed;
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
  const tail=(x,y,l=0)=>y<.36?rear(x,y,l):skin(skinAt,y,x,3.215-.100*(x/.43)**2,3.677,l);
  const back=(x,y,l=0)=>{let t=0,u=0,p=[0,0,0];for(let k=0;k<8;k++){t=find(q=>screen(2,q,u)[1],y,0,1);p=screen(2,t,1);u=x/p[0];}p=screen(2,t,u);const q=screen(2,Math.min(1,t+.02),u),r=screen(2,Math.max(0,t-.02),u),dy=q[1]-r[1],dd=q[2]-r[2],k=Math.hypot(dy,dd);return [x,p[1]+dd/k*l,p[2]-dy/k*l];};
  const ring=(cx,cy,rx,ry,n,e=1)=>range(n,t=>{const a=t*2*Math.PI,c=Math.cos(a),q=Math.sin(a);return [cx+rx*Math.sign(c)*Math.abs(c)**e,cy+ry*Math.sign(q)*Math.abs(q)**e];});
  twin(()=>{
   // ---- lamps: round white lenses in bright rings, let into the crowns of the wings ----
   {const o=[.532,.545,.108],prof=far?[[.0005,-.055],[.105,-.03],[.112,.06]]:[[.117,-.006],[.121,.020],[.112,.075],[.092,.150],[.060,.230]];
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
   // ---- roof rack: two rails a side on posts from the gutters, slats across ----
   const RX=.492,r=close?.0120:.014,sd=close?6:hi?5:3,ry=[1.418,1.510],d0=1.470,d1=2.960,edge=(y,k)=>[[0,y,d0+.0],[RX-.07,y,d0],[RX-.02,y,d0+.02],[RX,y,d0+.07],[RX,y,d1-.07],[RX-.02,y,d1-.02],[RX-.07,y,d1],[0,y,d1]];
   rod(edge(ry[1]),r*1.15,alu,silver,sd);
   {const e=[[0,d0],[.36,d0],[.455,d0+.012],[.488,d0+.045],[.497,d0+.12],[.497,d1-.12],[.488,d1-.045],[.455,d1-.012],[.36,d1],[0,d1]],wall=[[-.014,1.392],[0,1.398],[.006,1.424],[0,1.448],[-.014,1.452],[-.018,1.420]];
    grid(g,e.map(([x,d],i)=>{const [p,q]=[e[Math.max(0,i-1)],e[Math.min(e.length-1,i+1)]],l=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=(q[1]-p[1])/l,nd=-(q[0]-p[0])/l;return wall.map(([k,y])=>at(x?x+nx*k:0,y,d+nd*k));}),alu,silver,true);}
   if(!far){if(close)for(const d of [1.560,1.800,2.110,2.420,2.730,2.880])rod([[RX,1.440,d],[RX,ry[1],d]],r,alu,silver,sd);if(close)for(const x of [.16,.40])for(const d of [d0,d1])rod([[x,1.440,d],[x,ry[1],d]],r,alu,silver,sd);
    for(const d of [1.800,2.420]){const p=ctx.rail(d);rod([[RX-.004,1.400,d],[p[0]+.030,p[1]+.040,d],[p[0]+.014,p[1]-.022,d]],r*1.7,alu,silver,sd);}}
   {const m=far?1:close?9:4;for(let j=0;j<m;j++){const d=far?2.215:mix(d0+.09,d1-.09,j/(m-1));grid(g,[0,RX].map(x=>[[-.022,1.409],[-.020,1.420],[.020,1.420],[.022,1.409]].map(([u,y])=>at(x,y,far?mix(d0,d1,(u+.022)/.044):d+u))),alu,silver,true);}}
   if(far)return;
   // ---- side: bright waist strip, shuts, handle, gutter ----
   {const f=[[.800,.756],[1.020,.764],[1.50,.766],[2.10,.766],[2.62,.760],[2.80,.752]];if(hi)grid(g,(close?dense(f,.10):f).map(([d,y])=>[[-.010,.001],[-.006,.010],[.006,.010],[.010,.001]].map(([v,l])=>side(d,y+v,l))),...chrome,true);}
   const door=[[1.180,.795],[1.180,.40],[1.182,.200],[1.215,.168],[2.050,.168],[2.092,.200],[2.100,.40],[2.100,.795]];
   draw(side,close?dense(door,.10):door,.0050,shut,seal,.003);
   if(close){for(const y of [.300,.640])drum(side(1.168,y,.008).map((v,k)=>k===2?1.168:v),'y',[[.0005,-.034],[.011,-.032],[.011,.032],[.0005,.034]],paint,PAINT,8);
    const y=.720;if(close)blob(side,[[1.965,y-.010,y+.010],[1.985,y-.014,y+.014],[2.030,y-.014,y+.014],[2.048,y-.010,y+.010]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});rod([[2.030,y],[1.990,y],[1.905,y-.002]].map(([d,v])=>{const p=side(d,v,.034);return [p[0],p[1],d];}),.0085,...chrome,8);rod([side(2.030,y,0),side(2.030,y,.034)].map(p=>[p[0],p[1],2.030]),.009,...chrome,8);}
   // the rear edge of the door on the glass, and a bright bead round the two panes
   if(hi){const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};
    // each pane in a frame of its own, every corner rounded; the rear one runs to a point
    const pane2=(ps,rx)=>{const n=ps.length,q=[];ps.forEach((p,i)=>{const a=ps[(i+n-1)%n],b=ps[(i+1)%n],cut=o=>{const l=Math.hypot(o[0]-p[0],o[1]-p[1]),k=Math.min(.45,p[2]/l);return [mix(p[0],o[0],k),mix(p[1],o[1],k)];},[u,v]=[cut(a),cut(b)];q.push(...range(close?5:1,t=>[(1-t)**2*u[0]+2*t*(1-t)*p[0]+t*t*v[0],(1-t)**2*u[1]+2*t*(1-t)*p[1]+t*t*v[1]]));});q.push(q[0]);
     const m=[q.reduce((s,p)=>s+p[0],0)/q.length,q.reduce((s,p)=>s+p[1],0)/q.length],hw=(Math.max(...q.map(p=>p[0]))-Math.min(...q.map(p=>p[0])))/2,hh=(Math.max(...q.map(p=>p[1]))-Math.min(...q.map(p=>p[1])))/2,out=([d,y],k)=>{return [d+(d-m[0])/hw*k,y+(y-m[1])/hh*k];},lim=([d,y])=>{d=Math.min(rx[1],Math.max(rx[0],d));return [d,Math.min(ctx.rail(d)[1]-.001,Math.max(.772,y))];};
     grid(g,q.map(p=>(close?[[0,.001],[.004,.007],[.020,.009],[.060,.0085],[.130,.009]]:[[0,.004],[.130,.009]]).map(([k,l])=>P(...lim(out(p,k)),l))),paint,PAINT,false);};
    pane2([[1.262,.868,.03],[2.076,.868,.05],[2.076,1.196,.09],[1.560,1.188,.16]],[1.150,2.139]);
    pane2([[2.186,.868,.04],[2.690,.868,.12],[2.800,.930,.09],[2.560,1.120,.16],[2.186,1.192,.05]],[2.139,2.860]);
    if(close)draw((d,y,l)=>P(d,y,.0105),[[2.118,.830],[2.118,ctx.rail(2.118)[1]-.020]],.0045,shut,seal,0);}
   // ---- split windows in the back, each in a rolled rim ----
   {const N=hero?26:close?16:9,q=ring(.146,1.108,.128,.066,N,.72);
    grid(g,[[.02,.004],[.55,.004],[.96,.004]].map(([k,l])=>q.map(([x,y])=>back(.146+(x-.146)*k,1.108+(y-1.108)*k,l))),[.018,.022,.028],kit.C(.10,.05,.7),false);
    grid(g,[[1.16,1.24,.000],[1.10,1.16,.009],[1.02,1.04,.010],[.95,.94,.004]].map(([a,b,l])=>q.map(([x,y])=>back(Math.max(.002,.146+(x-.146)*a),1.108+(y-1.108)*b,l))),paint,PAINT,true);}
   // louvres under them
   if(hi)for(let j=0;j<(close?11:4);j++){const x=close?.018+j*.030:.04+j*.082;grid(g,[1.006,.990,.950,.930].map((y,i)=>[[-.0105,0],[-.004,i&&i<3?.009:.001],[.006,i&&i<3?.009:.001],[.0085,0]].map(([u,l])=>back(x+u,y,l+.0015))),paint,PAINT,false);if(close)grid(g,[.996,.940].map(y=>[.0085,.0135].map(u=>back(x+u,y,.0025))),deep,seal,false);}
   // the line where roof and tail meet, the engine lid's shut
   if(hi)grid(g,range(close?14:6,t=>{const x=.425*t,d=3.205-.095*(x/.43)**2,y=BACK(3.205)+.006;return [[-.010,.004],[-.004,.010],[.006,.009],[.014,-.004]].map(([u,l])=>at(x,mix(y,skinAt(3.225-.095*(x/.43)**2,x),unit((u+.010)/.024))+l,d+u*1.2));}),paint,PAINT,true);
   draw(tail,close?dense(HATCH,.06):HATCH,.0065,shut,seal,.004);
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
  for(const [s,d,len] of [[-1,-.160,.200],[1,3.935,.220]]){
   const path=x=>d-s*len*(.30*(x/.716)**2+.70*(Math.abs(x)/.716)**7),xs=range(far?6:close?26:6,t=>.716*Math.sin(mix(-Math.PI/2,Math.PI/2,t)));
   const sec=far?[[.110,-.010],[.165,.014],[.220,-.010]]:[[.100,-.030],[.103,-.010],[.128,.010],[.168,.019],[.210,.010],[.236,-.010],[.239,-.030]];
   grid(g,xs.map(x=>sec.map(([y,o])=>at(x,y,path(x)+s*o))),alu,silver,s<0);
   if(close)grid(g,xs.map(x=>[.120,.210].map(y=>at(x,y,path(x)-s*.012))),dark,satin,s>0);
   rod(range(far?4:close?18:4,t=>mix(-.640,.640,t)).map((x,i,q)=>[x,i&&i<q.length-1?.312:.235,path(x)]),.0185,alu,silver,close?8:hi?5:3);
   if(!far)for(const k of [-1,1]){const x=k*.382;drum([x,.105,path(x)+s*.014],'y',[[.0005,0],[.022,.006],[.027,.040],[.027,.200],[.020,.232],[.0005,.240]],alu,silver,close?12:6);
    if(close)rod([[k*.330,.165,path(.33)-s*.01],[k*.300,.170,s<0?.10:3.58]],.018,ink,satin,close?6:4);}
  }
  // A yellow lamp on the front one.
  {const o=[-.283,.200,-.162];drum(o,'z',far?[[.0005,-.02],[.080,.05]]:[[.080,-.020],[.088,-.012],[.088,.004],[.080,.030],[.050,.062],[.0005,.070]],far?yellow:steel,far?LENS:CHROME,n1);if(!far){drum(o,'z',[[.0005,-.038],[.060,-.030],[.082,-.014]],yellow,LENS,n1);if(close)rod([[o[0],.12,o[2]+.03],[o[0],.10,-.10]],.012,ink,satin,5);}}
  // Aprons under the nose and the tail; tail pipes.
  grid(g,range(close?14:6,t=>{const x=mix(-.50,.50,t);return [[.335,.018],[.240,-.004],[.120,.020],[.085,.050]].map(([y,d])=>at(x,Math.min(y,.335-.10*(x/.5)**2),d+.05*(x/.5)**4+.006));}),paint,PAINT,false);
  grid(g,range(close?18:6,t=>{const x=mix(-.52,.52,t);return [[.356,3.640],[.300,3.672],[.266,3.680],[.150,3.670],[.110,3.640]].map(([y,d])=>at(x,y,d-.130*Math.abs(x/.52)**3));}),paint,PAINT,true);
  if(!far)twin(()=>{drum([.200,.095,3.760],'z',[[.022,-.16],[.022,0],[.017,0],[.017,-.04]],...chrome,close?14:7);if(close)drum([.200,.095,3.760],'z',[[.018,-.02],[.0005,-.021]],deep,grille,8);});
  // ---- a dark visor over the windscreen, on two brackets ----
  {const f=(u,t)=>{const p=screen(0,.985,u),e=1-.55*u*u*t;return [p[0]*mix(1.0,1.02,t),p[1]+.012-.040*t-.012*t*t,p[2]-.215*t*e];},m=far?4:close?16:8;
   grid(g,range(m,u=>range(far?1:4,t=>f(mix(-1,1,u),t))),[.012,.014,.018],gloss,true);if(hi)grid(g,range(m,u=>range(3,t=>f(mix(-1,1,u),t).map((v,k)=>k===1?v-.008:v))),ink,film,false);
   if(close){g.tube(range(m,u=>f(mix(-1,1,u),1)),.0065,.0065,{sides:6,c:ink,m:gloss,up:[0,1,0]});for(const u of [-.55,.55]){const a=f(u,.75),b=screen(0,.55,u);g.tube([a,b],.006,.006,{sides:5,c:steel,m:CHROME,up:[1,0,0]});}}}
  // ---- on the roof: a surfboard fins up, a cool box, a case ----
  {const bx=-.265,b0=1.090,b1=3.170,W=.205,wide=t=>W*(Math.sin(Math.PI*unit(t*.94+.03)**.80))**.62,high=t=>1.575+.055*(1-unit(t/.30))**2+.015*unit((t-.8)/.2)**2,m=far?6:hero?36:close?18:7,q=far?3:close?hero?12:9:5;
   const ts=range(m,t=>.5-.5*Math.cos(Math.PI*t)),sk=(t,u,h)=>[bx+wide(t)*u,high(t)+h*(1-Math.abs(u)**2.6)**.5*Math.min(1,wide(t)/.10),dz(mix(b0,b1,t))];
   for(const [h,f] of [[.030,true],[-.030,false]])grid(g,ts.map(t=>range(q,v=>sk(t,-Math.cos(Math.PI*v),h))),orange,gloss,!f);
   if(!far){const top=(x,d,l)=>{const t=(d-b0)/(b1-b0),u=Math.max(-.97,Math.min(.97,(x-bx)/Math.max(.02,wide(t)))),p=sk(t,u,.030);return [p[0],p[1]+l,p[2]];};
    // an orange middle, a yellow bolt along it
    grid(g,range(close?20:8,t=>{const k=mix(.05,.95,t);return range(close?6:3,v=>{const u=mix(-.72,.72,v),p=sk(k,u,.030);return [p[0],p[1]+.0022,p[2]];});}),orange,gloss,false);
    const bolt=[[1.300,.000,.030],[1.900,.030,.110],[1.905,-.080,.060],[2.300,-.040,.075],[2.305,-.110,.010],[2.900,-.030,-.015]];
    for(let i=0;i<bolt.length-1;i+=1){if(i%2)continue;const [a,b]=[bolt[i],bolt[i+1]];grid(g,range(close?8:3,t=>range(close?4:2,v=>top(bx+mix(mix(a[1],b[1],t),mix(a[2],b[2],t),v),mix(a[0],b[0]+(i<4?.12:0),t),.0045))),yellow,gloss,false);}
    // three fins at its tail
    for(const [x,d,h,c] of [[0,2.985,.108,0],[-.105,2.86,.085,.25],[.105,2.86,.085,-.25]]){const fin=s=>range(close?7:2,t=>{const y=h*t,a=.10*t**1.4,l=.120*(1-t)**.65;return [[a,0],[a+l*.4,.006*(1-t)],[a+l,0]].map(([u,w])=>{const p=top(bx+x,Math.min(3.13,d-.04+u),0);return [p[0]+s*w-c*y*.35,1.598+y+(p[1]-1.603)*(1-t),dz(d-.04+u)];});});grid(g,fin(1),orange,gloss,true);grid(g,fin(-1),orange,gloss,false);}
    // four clamps
    for(const d of [1.540,2.880])for(const s of [-1,1]){const x=bx+s*(wide((d-b0)/(b1-b0))+.012);rod([[x-s*.05,1.420,d],[x,1.440,d],[x+s*.004,1.590,d],[x-s*.020,1.625,d],[x-s*.060,1.628,d]].filter((_,i)=>close||i===1||i>2),.0170,alu,silver,close?7:4);}}
   const crate=(x,d,w,l,y0,y1,c,m,e=6)=>g.loft([[-.5,.94],[-.47,1],[.47,1],[.5,.94]].map(([v,k])=>({x,z:dz(d+v*l),w:w*k,bot:y0+(1-k)*.1,top:y1-(1-k)*.1,e})),{seg:close?16:hi?10:6,sub:1,c,m});
   // the case lies flat ahead; behind it the cool box, its lid like a low roof
   const cx=.205;crate(cx,2.010,.400,.640,1.424,1.560,yellow,satin,5);
   {const X=.185,L=.215,m=2.590,y=[1.424,1.560,1.625],P=(x,h,d)=>at(cx+x,h,m+d);
    grid(g,[[-X,-L],[X,-L],[X,L],[-X,L],[-X,-L]].map(([x,d])=>[y[0],y[1]].map((h,k)=>P(x*(k?1:.95),h,d*(k?1:.95)))),blue,gloss,true);
    grid(g,[-L-.006,L+.006].map(d=>[[-X-.006,y[1]-.012],[-X-.006,y[1]+.004],[-.085,y[2]],[.085,y[2]],[X+.006,y[1]+.004],[X+.006,y[1]-.012]].map(([x,h])=>P(x,h,d))),white,enamel,false);
    for(const d of [-L-.006,L+.006])grid(g,[-1,-.46,.46,1].map(u=>[P(u*(X+.006),y[1]-.012,d),P(u*(X+.006),Math.abs(u)>.9?y[1]+.004:y[2],d)]),white,enamel,d>0);
    if(hi)crate(cx,m,.090,.150,y[2]-.004,y[2]+.018,white,enamel);}
   if(close){for(const d of [1.850,2.170])box(cx+.202,1.500,d,.010,.036,.030,steel,CHROME);rod([[cx+.202,1.500,1.950],[cx+.220,1.490,1.960],[cx+.220,1.490,2.060],[cx+.202,1.500,2.070]],.006,ink,satin,5);
    grid(g,[1.700,2.320].map(d=>[-.004,.004].map(v=>at(cx+.2008,1.520+v,d))),ink,seal,false);
    // (words of our own)
    if(close){letters(g,(u,v,l)=>at(cx+u,1.5615+l,2.080-v),'SAFARI',0,0,.300,.070,ink,enamel,{lift:.003,pen:.20,flip:true});letters(g,(u,v,l)=>at(cx+u,1.5615+l,1.900-v),'49',0,0,.130,.110,[.70,.05,.02],enamel,{lift:.003,pen:.20,flip:true});
     letters(g,(u,v,l)=>at(cx+.138-v*.84+l*.5,1.5945+v*.51+l,2.590-u),'COOL',0,0,.300,.060,blue,enamel,{lift:.004,pen:.22,flip:true});}}
  }
  if(!hi)return;
  // Mirrors and indicators by the screen, wipers' spindles.
  twin(()=>{if(close)rod([[.600,.830,1.120],[.660,.900,1.110],[.720,.935,1.115]],.006,...chrome,5);drum([.735,.945,1.125],'z',[[.0005,-.022],[.030,-.016],[.042,0],[.042,.010]],...chrome,close?16:9);drum([.735,.945,1.125],'z',[[.040,.008],[.0005,.0082]],[.5,.52,.55],kit.C(.05,1,.9),close?16:9);
   drum([.545,.752,.560],'z',[[.0005,-.034],[.018,-.026],[.024,0],[.018,.040],[.0005,.052]],yellow,LENS,close?12:7);});
 },
 };
}
export function openers24i(kit,{lid,tools,each}){
 const {C,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,range,grid,pair,tint}=kit;
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.012,.013,.015],tan=[.36,.22,.08];
 // The engine lid turns up about its top edge, over an upright-fan flat four.
 return {kawabug(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),D=(x,y)=>{let a=3.12,b=3.677;for(let k=0;k<18;k++){const m=(a+b)/2;if(skinAt(m,x)>y)a=m;else b=m;}return (a+b)/2;};
  const edge=HATCH.map(([x,y])=>[x,D(x,y)]);
  const hinge=[7,0,.880,3.222];
  lid(ctx,parts,{outline:edge,hinge,floor:.200,narrow:.375,back:.014,lining:[tint(paint,.7),PAINT],ribs:[[.014,range(12,t=>[.300*Math.sin(Math.PI*.5*(1-t)),mix(3.262,3.560,t)])],[.012,range(8,t=>[.330*t,3.300+.010*t])]]});
  // Bulkhead and tin round the engine.
  grid(g,range(8,t=>{const x=mix(-.345,.345,t);return [.80,.56,.22].map(y=>[x,Math.min(y,.80-.5*x*x),dz(3.245)]);}),tan,satin,true);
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
export const pack={shapes:SHAPES24I,wheels:WHEELS24I,features:features24i,openers:openers24i};
