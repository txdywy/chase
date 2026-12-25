// The six-wheeled removal lorry of the 2012 Red Line Club convention cars, a casting of 1991: a flat-faced cab with a fairing
// rising from its roof, a long framed box over two driven axles, bright lockers between the wheels.
// Every panel is its own (road21forms.js). From photographs of the casting; no scans, third-party meshes or badges. (The
// casting copies no real lorry: its size and figures are estimates, and the hauliers on its flanks are invented.)
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,facing,holed,rounded,bent} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const along=l=>v=>{if(v<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(v<=l[i][0])return mix(l[i-1][1],l[i][1],(v-l[i-1][0])/(l[i][0]-l[i-1][0]));return l.at(-1)[1];};

// Distances run back from the bumper. Axles (the rear pair half a TANDEM either side of REAR); the back of the cab, the foot of its panels.
const AXLE=1.000,REAR=4.860,TANDEM=.630,END=6.870,CAB=2.000,HEM=1.060,HEAD=2.800,GATE=6.840;
// The cab in plan at each height: its front, half its width, the radius of its corners. The fairing: height along its middle.
const FRONT=along([[1.00,.300],[1.95,.300],[2.10,.312],[HEAD,.420],[2.90,.470]]),WIDE=along([[1.00,1.090],[2.10,1.100],[HEAD,1.050]]),TURN=.130;
const CAP=along([[.420,2.830],[.560,2.880],[.90,2.960],[1.35,3.040],[1.75,3.080],[CAB,3.085]]);
// The box: half its width, floor, eaves, its front; the frame round each panel.
const BW=1.150,FLOOR=1.130,EAVE=3.040,HEADB=2.130,RAIL=.095;

export const SHAPES12U={
 hiway:{
  // (the skin of the shared body is dropped again in features12u: every panel of this one is its own)
  front:AXLE,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.22,
  shoulder:[.050,.045],sill:.620,flare:[0,.5,.6],sidewall:[.004,.004],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,2.000,1.990,.900],[1.40,2.030,2.020,.950],[2.80,2.030,2.020,.950],[END,2.000,1.990,.950]],
  nose:[[.62,.01],[1.00,0],[1.90,.004]],tail:[[.62,.01],[1.00,0],[1.90,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[.340,.90],top:[.430,.86,2.780],bow:0,bare:true},a:.340,b:.440,c:1.900,d:1.980,base:.980,roof:.940,door:1.45,quarter:1.90,frit:.8},
  seat:1.500,trimming:['#1b1d20','#25272b'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.620),floor:()=>.620,
 },
};
export const WHEELS12U={
 // plain bright dishes with a ring of small holes round a broad hub
 hiway:{count:10,width:.0520,lip:.034,twist:0,caliper:'#1c1d20',dish:.060,polished:true,hub:true,taper:[1.30,1.10,1.05,1.25],cap:'#d9dcdf'},
};

export function features12u(kit){
 const {C,GLASS,LIGHT,LENS,METAL,glass,enamel,tint,grid}=kit;
 const {shop,letters,spin,turned,stud}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plated=C(.13,.92,.50),dull=C(.34,.72,.25),cloth=C(.72,.02,.06),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const clear=[.82,.84,.86],scarlet=[.72,.020,.016],amber=[.95,.30,.02],bright=[[.78,.78,.79],plated],alloy=[[.42,.43,.45],dull],liner=[.56,.54,.49],wood=[.36,.18,.070],card=[.52,.34,.18];
 return {
 hiway(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],face=facing(g,grid);
  undress(g,TANDEM);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,shut=tint(paint,.14);
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:6,sub,c,m});
  const K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const crate=([x0,x1,y0,y1,d0,d1],c,m,r=.014)=>{const cx=(x0+x1)/2,w=x1-x0;if(!close)return g.box(cx,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);form(cx,[[d0,w-r*2,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-r*2,y0+r,y1-r]],c,m,{e:12,seg:16,sub:1});};
  const RW=.640,CY=G.rF-.020,cut=d=>Math.abs(d-AXLE)<RW?CY+Math.sqrt(RW*RW-(d-AXLE)**2):0,hem=d=>Math.max(d<AXLE?HEM-.04:HEM+.060,cut(d));

  // ==== the cab: at(y, s): s runs from the middle of the face (0) to the corner (.6), round it (1) and back along the side in metres ====
  const at=(y,s,l=0)=>{const W=WIDE(y),r=TURN,f=FRONT(y),x0=W-r,d0=f+.040*(x0/W)**2;if(s<=.6){const x=x0*s/.6;return [x,y,f+.040*(x/W)**2-l];}
   if(s<=1){const a=(s-.6)/.4*Math.PI/2;return [x0+(r+l)*Math.sin(a),y,d0+r-(r+l)*Math.cos(a)];}return [W+l,y,d0+r+s-1];};
  const on=(d,y,l=0)=>[WIDE(y)+l,y,d],corner=y=>at(y,1)[2],S0=[...K(pick(6,4,3,1),0,.6),...K(pick(6,4,2,1),.6,1).slice(1)];
  const BELT=2.060,pane=[.028,.560,2.130,2.730],door=[.590,1.290,2.190,2.700];
  twin(()=>{
   // face: a flat panel below the screens, the screens either side of a post, the round corner
   face(K(pick(8,5,3,1),1.00,BELT).map(y=>S0.map(s=>z(at(y,s)))),...P,[.5,0,-1]);
   if(hi)face(holed((s,y,l)=>z(at(y,s,l)),[0,.6,BELT,HEAD],pane,.040,pick(5,3,2,1)),...P,F);else face([BELT,HEAD].map(y=>[0,.6].map(s=>z(at(y,s)))),...P,F);
   face(K(pick(4,3,2,1),BELT,HEAD).map(y=>K(pick(6,4,2,1),.6,1).map(s=>z(at(y,s)))),...P,[1,0,-1]);
   face([pane[2]-.004,(pane[2]+pane[3])/2,pane[3]+.004].map(y=>K(pick(8,8,3,1),pane[0]-.004,pane[1]+.004).map(s=>z(at(y,s,hi?-.014:.004)))),glass,GLASS,F);
   // flank: the skirt cut to the wheel, the door panel round its window, the wall behind it
   const ds=[...new Set([...K(pick(20,12,6,3),AXLE-RW+.004,AXLE+RW-.004),AXLE+RW,CAB-.02,CAB])].sort((a,b)=>a-b),R0=corner(1.6);
   face(K(pick(5,3,2,1),0,1).map(t=>[R0,...ds.filter(d=>d>R0+.01)].map(d=>z(on(d,mix(BELT,hem(d),t))))),...P,O);
   face([[-.050,0],[0,0]].map(([o])=>[R0,...ds.filter(d=>d>R0+.01)].map(d=>z([WIDE(1.2)+o,hem(d)+.001,d]))),coal,satin,D);
   const flank=(d,y,l)=>z(on(d,y,l));
   if(hi){face(holed(flank,[.560,1.440,BELT,HEAD],door,.050,pick(5,3,2,1)),...P,O);}else face([BELT,HEAD].map(y=>[.560,1.440].map(d=>flank(d,y,0))),...P,O);
   face([BELT,2.40,HEAD].map(y=>[z(at(y,1)),flank(.560,y,0)]),...P,O);face([BELT,2.40,HEAD].map(y=>[1.440,1.72,CAB].map(d=>flank(d,y,0))),...P,O);
   face([door[2]-.004,door[3]+.004].map(y=>K(pick(6,4,3,1),door[0]-.004,door[1]+.004).map(d=>flank(d,y,hi?-.016:.004))),glass,GLASS,O);
   // ---- roof: a drip rail, then the fairing that climbs to the height of the box, hollowed at its foot ----
   const ring=[...S0.map(s=>{const p=at(HEAD,s);return [p[0],p[2]];}),...[.80,1.10,1.40,1.70,CAB].map(d=>[WIDE(HEAD),d])];
   face([[0,0],[.012,.016],[.030,.018],[.044,.004],[.050,-.040]].map(([v,l])=>[...S0.map(s=>z(at(HEAD,s,l)).map((q,k)=>k===1?q+v:q)),...[.80,1.10,1.40,1.70,CAB].map(d=>z([WIDE(HEAD)+l,HEAD+v,d]))]),...P,[.6,.6,-.6]);
   {const edge=d=>d<.60?mix(.80,.90,smooth((d-.44)/.16)):mix(.90,.985,smooth((d-.60)/.7)),rows=[.440,.470,.560,.72,.90,1.12,1.35,1.60,1.80,CAB].filter((_,i)=>hi||[0,2,4,6,9].includes(i)),top=HEAD+.048,q=pick(6,4,2,1);
    const line=d=>{const w=edge(d),h=d<.47?mix(top+.004,CAP(.47),unit((d-.44)/.03)):CAP(d),r=Math.min(.16,(h-top)*.9);return [[0,h+.012],[w*.5,h+.009],[w-r,h],...range(q,t=>{const a=t*Math.PI/2;return [w-r+r*Math.sin(a),h-r+r*Math.cos(a)];}).slice(1),[w+.006,top-.002]].map(([x,y])=>z([x,y,d]));};
    face(rows.map(line),...P,[.3,1,-.2]);face([[...line(CAB)],[...line(CAB)].map(p=>[p[0],top-.02,p[2]])],...P,B);
    face([[0,-.0],[1,0]].map(([t])=>ring.map(([x,d])=>z([x*(t?.62:.985),top-.004,mix(d,1.2,t*.25)]))),...P,U);
    if(hi)for(const x of [0,.300,.620]){const d=.425+.040*x*x;form(x,[[d-.012,.030,top-.002,top+.020],[d,.062,top-.004,top+.034],[d+.050,.062,top-.004,top+.034],[d+.066,.030,top-.002,top+.020]],amber,LENS,{e:2.6,seg:12});}}
   // the back wall
   face([1.02,1.6,2.2,HEAD+.04].map(y=>[1,.5,0].map(t=>z([WIDE(y)*t,y,CAB]))),...P,B);
   // ---- a dark visor over the screens, wipers ----
   if(hi){face([[HEAD-.028,.004],[HEAD-.020,.060],[HEAD-.004,.074],[HEAD+.010,.012]].map(([y,l])=>K(pick(8,6,4,2),0,.66).map(s=>z(at(y,s,l)))),shut,PAINT,[0,.4,-1]);
    if(close)for(const [a,b] of [[.10,.40]]){rod([at(2.110,a,.016),at(2.220,(a+b)/2,.020),at(2.330,b-.02,.014)],.007,ink,satin,5);rod([at(2.170,a+.02,.010),at(2.560,b+.02,.010)],.005,ink,satin,5);}}
   // ---- grille: a tall bright frame with bars across it; oblong lamps in bright surrounds; the maker's plate left blank ----
   const lip=(q,l,c,m,n=F)=>{const [a,b,y0,y1]=q;face([y0,(y0+y1)/2,y1].map(y=>[a,(a+b)/2,b].map(s=>z(at(y,s,l)))),c,m,n);};
   lip([0,.330,1.120,1.900],.006,deep,satin);
   const frame=([a,b,y0,y1],w,l)=>{for(const q of [[a,b,y1-w,y1],[a,b,y0,y0+w],[b-w*.55,b,y0,y1]])face([[0,.002],[.12,l],[.88,l],[1,.002]].map(([t,h])=>{const v=q[3]-q[2]<w*1.5;return v?[q[0],(q[0]+q[1])/2,q[1]].map(s=>z(at(mix(q[2],q[3],t),s,h))):[q[2],(q[2]+q[3])/2,q[3]].map(y=>z(at(y,mix(q[0],q[1],t),h)));}),...bright,F);};
   frame([0,.350,1.090,1.930],.044,.034);
   if(hi){const N=pick(13,9,4,3);for(let j=0;j<N;j++){const y=1.165+j*(.710/(N-1));face([[-.012,.004],[-.008,.026],[.008,.026],[.012,.004]].map(([o,l])=>[0,.17,.332].map(s=>z(at(y+o,s,l)))),...bright,F);}
    face([[-.010,.004],[-.006,.032],[.006,.032],[.010,.004]].map(([o,l])=>[1.12,1.9].map(y=>z(at(y,.165+o,l)))),...bright,F);}
   if(!far){const q=[.395,.560,1.150,1.340],r=(o,l)=>{const p=rounded([q[0]-o,q[1]+o,q[2]-o*1.6,q[3]+o*1.6],.030+o,pick(4,3,2,1));return [...p,p[0]].map(([s,y])=>z(at(y,s,l)));};
    face([r(.020,.002),r(.018,.022),r(.006,.026),r(0,.010)],...bright,F);lip(q,.010,...alloy);
    for(const s of [.436,.519]){const o=turned(z(at(1.245,s,.012)),F);spin(g,o,[[.070,-.002],[.069,.012],[.062,.016],[.058,.006]],pick(26,18,8,6),...bright);spin(g,o,[[.060,.006],[.040,.018],[.0005,.026]],pick(22,14,8,6),clear,LENS);}
    face([1.420,1.480].map(y=>K(3,.420,.560).map(s=>z(at(y,s,.016)))),amber,LENS,F);}
   else lip([.40,.56,1.16,1.33],.010,clear,LENS);
   // ---- the deep plated bumper: a blade that turns the corner, two tow hooks, fog lamps ----
   {const W=1.110,r=.120,bar=(s,y,l)=>{const x0=W-r;if(s<=x0)return [s,y,.050*(s/W)**2+.004-l];const a=(s-x0)/r;if(a<=Math.PI/2)return [x0+(r+l)*Math.sin(a),y,.046+r-(r+l)*Math.cos(a)];return [W+l,y,.046+r+s-x0-r*Math.PI/2];},ss=[0,.35,.70,...K(pick(6,4,2,1),W-r,W-r+r*Math.PI/2),1.30];
    face([[1.010,-.10],[1.012,-.012],[1.000,.0],[.780,0],[.740,-.016],[.700,0],[.540,0],[.525,-.014],[.522,-.10]].map(([y,l])=>ss.map(s=>z(bar(s,y,l)))),...bright,[.5,0,-1]);
    face([1.008,1.012].map((y,i)=>[0,.5,1].map(t=>z([t*1.04,y,i?.05:.330]))),...bright,U);
    if(hi){for(const [x,y] of [[.720,.625]]){const o=turned(z(bar(x,y,.001)),F);spin(g,o,[[.062,0],[.060,.014],[.050,.018],[.046,.006]],pick(24,16,8,6),...bright);spin(g,o,[[.048,.006],[.0005,.020]],pick(20,12,8,6),amber,LENS);}
     face([.560,.690].map(y=>[0,.30].map(x=>z(bar(x,y,.002)))),deep,satin,F);
     for(const x of [.480])rod(bent([bar(x-.05,.60,.0),bar(x-.05,.60,.060),bar(x+.05,.60,.060),bar(x+.05,.60,.0)],.03),.013,...bright,pick(9,7,5,4));}}
   // ---- door line, handle, two long grab rails, steps, mirror ----
   if(hi){const seam=(pts,w=.0070)=>face([-w,w].map(o=>pts.map(([d,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return z(on(d-(b[1]-a[1])/s*o,y+(b[0]-a[0])/s*o,.003));})),deep,satin,O);
    seam([[.500,1.180],[.500,1.7],[.500,2.3],[.500,2.760]]);seam([[1.400,2.760],[1.400,2.1],[1.400,1.450],[1.340,1.330]]);seam([[.500,2.760],[.95,2.760],[1.400,2.760]]);
    form(WIDE(1.95)+.012,[[1.160,.016,1.940,1.965],[1.180,.040,1.930,1.975],[1.310,.040,1.930,1.975],[1.330,.016,1.940,1.965]],...bright,{e:2.4,seg:12});}
   if(!far){for(const [d,a,b] of [[.455,1.980,2.720],[1.500,1.520,2.700]])rod(bent([on(d,b,.0),on(d,b-.02,.052),on(d,a+.02,.052),on(d,a,.0)],.05,pick(4,3,1,1)),.016,...bright,pick(9,7,5,4));
    rod(bent([on(.40,2.700,.0),on(.36,2.700,.150),on(.36,2.080,.150),on(.42,2.080,.0)],.05,pick(4,3,1,1)),.012,...bright,pick(8,6,4,4));
    crate([WIDE(2.4)+.085,WIDE(2.4)+.215,2.150,2.620,.345,.400],...bright);if(hi)face([2.170,2.600].map(y=>[WIDE(2.4)+.095,WIDE(2.4)+.205].map(x=>z([x,y,.404]))),[.30,.34,.38],plated,B);}
   if(hi)for(const y of [.640,.880])crate([.960,1.095,y,y+.030,1.665,1.800],...alloy);
  });

  // ==== inside the cab: floor, two seats, a panel, a wheel ====
  const FL=1.240;
  twin(()=>{
   face([.36,.9,1.5,CAB-.03].map(d=>[0,.5,1].map(t=>z([t*1.03,FL,d]))),coal,hide,U);face([FL,1.7,BELT].map(y=>[.46,.95,1.4,CAB-.03].map(d=>z([WIDE(y)-.05,y,d]))),coal,hide,I);face([FL,2.1,HEAD].map(y=>[0,.5,1].map(t=>z([t*(WIDE(y)-.05),y,CAB-.03]))),coal,hide,F);
   face([.48,1.2,CAB-.03].map(d=>[0,.5,1].map(t=>z([t*.99,HEAD-.006,d]))),coal,hide,D);face([BELT,HEAD].map(y=>[1.42,CAB-.03].map(d=>z([WIDE(y)-.05,y,d]))),coal,hide,I);
   if(!hi)return;
   face([[2.050,.370],[2.085,.50],[2.070,.66],[1.980,.69],[1.76,.62],[1.50,.56]].map(([y,d])=>K(4,0,1.02).map(x=>z([x,y,d]))),ink,hide,[0,1,1]);if(close)for(const x of [.36,.52,.68])drum([x,2.010,.690],'z',[[.056,-.02],[.056,.010],[.050,.014]],...bright,16);
   form(.360,[[1.200,.50,1.62,1.78],[1.230,.58,1.60,1.82],[1.640,.58,1.60,1.80],[1.670,.52,1.62,1.78]],coal,hide,{e:4,seg:16});form(.360,[[1.630,.48,1.74,2.44],[1.655,.56,1.72,2.51],[1.740,.56,1.72,2.52],[1.765,.48,1.74,2.48]],coal,hide,{e:4,seg:16});
   form(.360,[[1.240,.34,FL,1.61],[1.640,.34,FL,1.61]],ink,satin,{e:5,seg:10});
   if(close)for(const o of [-.14,0,.14])face([[1.823,1.27],[1.812,1.60]].map(([y,d])=>[-.022,.022].map(e=>z([.360+o+e,y+.003,d]))),scarlet,hide,U);
  });
  if(hi){const c=[-.400,2.150,.960],v=g.n,o=turned(z(c),[0,.86,.51]);spin(g,(r,h,a)=>o(.225+.015*Math.cos(r*2*Math.PI),.015*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(28,16,10,8),ink,gloss);
   for(let k=0;k<3;k++){const a=k*2*Math.PI/3+.5;g.tube([o(.02,-.02,a),o(.22,0,a)],.010,.010,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=c[0];g.v[k+14]=c[1];g.v[k+15]=dz(c[2]);g.v[k+16]=3;}g.tube([o(0,-.01,0),z([-.400,1.80,.72])],.022,.022,{sides:7,c:ink,m:gloss,up:[1,0,0]});}

  // ==== the box: framed flanks with a sunk panel, a rolled eave, the framed doorway, the bay ====
  const T=.050,d1=END-.010,panelled=[HEADB+.200,GATE-.215,FLOOR+.105,EAVE-.120];
  twin(()=>{
   const sheet=(d,y,l)=>z([BW+l,y,d]),[a,b,c,e]=panelled,N=pick(9,6,2,1);
   // the frame, its inner bevel, the panel
   face([[HEADB+.05,d1,FLOOR,EAVE],[a,b,c,e],[a+.012,b-.012,c+.012,e-.012]].map(([p,q,r,s],i)=>[[p,r],[q,r],[q,s],[p,s],[p,r]].flatMap(([d,y],k,L)=>k<4?range(N,t=>[mix(d,L[k+1][0],t),mix(y,L[k+1][1],t)]).slice(0,-1):[[d,y]]).map(([d,y])=>sheet(d,y,i===2?-.012:0))),...P,O);
   face(K(pick(4,3,2,1),c+.012,e-.012).map(y=>K(pick(10,6,4,1),a+.012,b-.012).map(d=>sheet(d,y,-.012))),...P,O);
   // the front corner and wall, the eave, the roof
   const q=pick(4,3,2,1),r=.050;
   face([FLOOR,2.1,EAVE].map(y=>range(q,t=>{const A=t*Math.PI/2;return z([BW-r+r*Math.cos(A),y,HEADB+r-r*Math.sin(A)]);})),...P,[1,0,-1]);
   face([FLOOR,2.1,EAVE].map(y=>[0,.5,1].map(t=>z([(BW-r)*t,y,HEADB]))),...P,F);
   const crown=x=>EAVE+r+.022*(1-(x/BW)**2);
   face(range(q,t=>{const A=t*Math.PI/2;return [HEADB+.05,3.7,5.3,d1].map(d=>z([BW-r+r*Math.cos(A),EAVE+(crown(BW-r)-EAVE)*Math.sin(A),d]));}),...P,[1,1,0]);
   face([0,.25,.5,.75,1].map(t=>[HEADB+.05,3.7,5.3,d1].map(d=>z([(BW-r)*t,crown((BW-r)*t),d]))),...P,U);
   face([[HEADB,EAVE],[HEADB+.014,EAVE+.03],[HEADB+.05,null]].map(([d,y])=>[0,.5,1].map(t=>z([(BW-r)*t,y??crown((BW-r)*t),d]))),...P,[0,1,-1]);
   // bright strips at both ends of the panel with their rows of studs, a rubbing rail along the foot
   for(const d of [HEADB+.125,GATE-.140]){if(!far)face([[-.036,.001],[-.030,.010],[.030,.010],[.036,.001]].map(([o,l])=>[FLOOR+.02,2.1,EAVE-.02].map(y=>sheet(d+o,y,l))),...(d>4?alloy:alloy),O);
    if(close)for(let j=0;j<pick(34,16,0,0);j++){const y=FLOOR+.05+j*(EAVE-FLOOR-.10)/(pick(34,16,1,1)-1);stud(g,(u,v,l)=>sheet(d+u,y+v,.010+l),0,0,.0145,...bright,hero?6:4);}}
   face([[FLOOR+.050,.001],[FLOOR+.046,.016],[FLOOR+.012,.016],[FLOOR+.004,.001]].map(([y,l])=>[HEADB+.05,4.4,d1].map(d=>sheet(d,y,l))),...bright,O);
   if(hi)for(const [d,c] of [[HEADB+.40,amber],[4.45,amber],[GATE-.36,scarlet]])form(BW+.004,[[d-.040,.010,EAVE-.062,EAVE-.034],[d-.030,.034,EAVE-.066,EAVE-.030],[d+.030,.034,EAVE-.066,EAVE-.030],[d+.040,.010,EAVE-.062,EAVE-.034]],c,LENS,{e:4,seg:10});
   // underside, the frame of the doorway
   face([HEADB,4.4,d1].map(d=>[0,.5,1].map(t=>z([t*BW,FLOOR,d]))),coal,satin,D);
   const w=BW-RAIL+.02,h0=FLOOR+.060,h1=EAVE-.050;
   face([FLOOR,2.1,EAVE].map(y=>[w,BW].map(x=>z([x,y,d1]))),...P,B);face([[h1],[EAVE],[null]].map(([y])=>[0,.5,1].map(t=>{const x=t*BW;return z([x*(y===null?.956:1),y??crown(x*.956),d1]);})),...P,B);face([FLOOR,h0].map(y=>[0,.5,1].map(t=>z([t*BW,y,d1]))),...bright,B);
   if(!hi){face([h0,h1].map(y=>[0,w].map(x=>z([x,y,d1-.012]))),...P,B);return;}
   // the bay: planks, ribbed walls with a kicking board, a pale roof with its hoops, the front bulkhead
   const Z0=HEADB+.06,Z1=GATE-.050,X=BW-T,Y1=EAVE-.030;
   for(const [x,dir] of [[X,I]]){const m=pick(56,24,4,1);face([FLOOR+.040,FLOOR+.36].map(y=>K(3,Z0,Z1).map(d=>z([x-.022,y,d]))),wood,satin,dir);face([1,0].map(t=>K(2,Z0,Z1).map(d=>z([x-.022*t,FLOOR+.36,d]))),wood,satin,U);
    face([FLOOR+.36,2.2,Y1].map(y=>range(m,t=>z([x-(Math.round(t*m)%4<2?.012:0),y,mix(Z0,Z1,t)]))),liner,cloth,dir);}
   face([[w,Z1+.02],[X,Z1]].map(([x,d])=>[h0,2.1,h1].map(y=>z([x,y,d]))),liner,cloth,[-1,0,-1]);
   face([Z0,3.7,5.3,Z1].map(d=>[0,.5,1].map(t=>z([t*X,Y1+.010*(1-t*t),d]))),liner,cloth,D);face([FLOOR+.040,2.1,Y1].map(y=>[0,.5,1].map(t=>z([t*X,y,Z0]))),liner.map(v=>v*.7),cloth,B);
   face([[h0,d1],[h0-.018,Z1]].map(([y,d])=>[0,.5,1].map(t=>z([t*w,y,d]))),...bright,U);
  });
  if(hi){const Z0=HEADB+.06,Z1=GATE-.050,n=pick(12,8,4,1),X=BW-.072,q=2*X/n;for(let j=0;j<n;j++){const x=-X+j*q;face([Z0,4.4,Z1].map(d=>[.004,q-.004].map(o=>z([x+o,FLOOR+.040,d]))),wood.map(v=>v*(j%2?1:.8)),satin,U);}}
  if(hero){
   for(const d of [2.7,3.3,3.9,4.5,5.1,5.7,6.3])rod(range(6,u=>{const x=mix(-1.08,1.08,u);return [x,EAVE-.040+.010*(1-(x/1.1)**2),d];}),.013,...alloy,5);
   // the load: tea chests on pallets under straps, three drums, a sack barrow against the wall
   const y0=FLOOR+.042,pallet=(x,d)=>{for(let j=0;j<5;j++)box(x,y0+.122,d-.40+j*.20,1.00,.022,.15,wood,satin);for(const o of [-.44,0,.44])box(x+o,y0+.056,d,.09,.110,.92,wood.map(v=>v*.8),satin);return y0+.133;};
   const chest=(x,y,d,W,H,L)=>{crate([x-W/2,x+W/2,y,y+H,d-L/2,d+L/2],card,cloth,.010);for(const s of [-1,1])for(const e of [-1,1])box(x+s*(W/2-.012),y+H/2,d+e*(L/2-.012),.034,H+.004,.034,...alloy);box(x,y+H*.55,d+L/2+.002,W*.44,H*.26,.006,paint,PAINT);};
   for(const [x,d,s] of [[-.540,6.080,0],[.520,5.900,1],[-.520,4.850,2],[.540,4.700,3]]){const y=pallet(x,d);chest(x-.235,y,d+.21,.45,.44,.41);chest(x+.235,y,d+.21,.45,.44,.41);chest(x-.235,y,d-.22,.45,.44,.41);chest(x+.235,y,d-.22,.45,.44,.41);chest(x-.10,y+.446,d+.12,.52,.40,.46);if(s%2)chest(x+.30,y+.446,d+.10,.24,.30,.40);
    for(const o of [-.235,.235])rod(bent([[x+o,y0+.12,d+.44],[x+o,y+.447,d+.44],[x+o,y+.447,d-.45],[x+o,y0+.12,d-.45]],.03),.011,scarlet,satin,5);}
   for(const [x,d] of [[-.640,3.80],[0,3.62],[.620,3.78]]){drum([x,y0,d],'y',[[.0005,0],[.270,0],[.280,.012],[.280,.27],[.290,.285],[.280,.30],[.280,.56],[.290,.575],[.280,.59],[.280,.85],[.270,.862],[.0005,.850]],x?[.030,.10,.22]:scarlet,enamel,24);}
  }

  // ==== between and behind the wheels: bright lockers, frame rails, mud flaps, lamps, silencer ====
  twin(()=>{
   crate([.40,.50,.640,1.000,.40,6.60],ink,gloss);
   crate([.78,1.100,.500,1.080,1.860,3.300],...(far?alloy:bright));
   if(hi){for(const d of [2.340,2.820])face([-.006,.006].map(o=>[.52,1.06].map(y=>z([1.1015,y,d+o]))),deep,satin,O);for(const d of [2.10,2.58,3.06])form(1.106,[[d-.040,.010,.780,.800],[d-.030,.026,.772,.808],[d+.030,.026,.772,.808],[d+.040,.010,.780,.800]],ink,satin,{e:3,seg:8});
    face([.500,.560].map(y=>[1.88,3.28].map(d=>z([1.1025,y,d]))),deep,satin,O);}
   // flaps hung on bright bars behind the wheels, the bar across the tail with its lamps
   for(const d of [6.130]){crate([.62,1.120,1.040,1.085,d-.02,d+.03],...bright);crate([.66,1.10,.500,1.045,d-.008,d+.014],ink,satin);if(hi)face([.505,.560].map(y=>[.67,1.09].map(x=>z([x,y,d+.0155]))),...bright,B);}
   crate([0,1.110,.700,.830,6.700,6.780],...bright);crate([.50,.60,.780,1.12,6.60,6.74],ink,gloss);
   if(!far)for(const [x,c,m] of [[.700,clear,LENS],[.830,amber,LENS],[.960,scarlet,LIGHT]]){drum([x,.765,6.782],'z',[[.056,-.006],[.056,.010],[.050,.014]],...bright,pick(20,14,8,6));drum([x,.765,6.790],'z',[[.050,0],[.028,.016],[.0005,.020]],c,m,pick(20,14,8,6));}
   else face([.72,.81].map(y=>[.64,1.02].map(x=>z([x,y,6.784]))),scarlet,LIGHT,B);
   if(hi)for(const a of [REAR-TANDEM,REAR+TANDEM])form(.560,[[a-.42,.075,.560,.590],[a-.14,.080,.470,.530],[a+.14,.080,.470,.530],[a+.42,.075,.560,.590]],coal,satin,{e:5,seg:8});
  });
  if(hi)rod(bent([[-.62,.560,2.0],[-.62,.560,3.45],[-.74,.52,3.62],[-1.05,.50,3.66]],.10),.055,...alloy,pick(12,9,6,5));
  if(close){box(0,.900,6.735,.420,.130,.014,[.012,.012,.013],enamel);letters(g,(u,v,l)=>z([u,.900+v,6.743+l]),'HWY 91',0,0,.340,.074,[.86,.86,.84],enamel,{lift:.002,pen:.20,gap:1.35});crate([-.05,.05,.80,.97,6.70,6.73],ink,satin);}
  for(const d of [2.0,3.4,5.6])crate([-.42,.42,.760,.940,d-.05,d+.05],ink,gloss);
  if(close)form(0,[[.60,.66,.62,1.16],[.66,.74,.60,1.20],[1.80,.74,.60,1.20],[1.86,.60,.62,1.10]],coal,satin,{e:5,seg:16});
  rod([[-.90,G.rF,AXLE],[.90,G.rF,AXLE]],.055,kit.grey,METAL,pick(12,8,5,4));
  for(const a of [REAR-TANDEM,REAR+TANDEM]){rod([[-.90,G.rR,a],[.90,G.rR,a]],.065,kit.grey,METAL,pick(12,8,5,4));if(close)g.lathe([0,G.rR,dz(a)],[[.05,-.24],[.19,-.13],[.225,0],[.19,.13],[.05,.24]],{segs:18,c:coal,m:gloss});}
  if(hi)rod([[0,.70,1.9],[0,.56,REAR-TANDEM]],.045,coal,gloss,pick(10,7,5,4));
  for(const k of [0,1]){const Q=k?G.rR:G.rF,v=g.n;for(const a of k?[-TANDEM,TANDEM]:[0]){const s=g.n;hoop(ctx,k,[[Q-.020,.0010],[Q-.023,.0070],[Q-.040,.0070],[Q-.043,.0010]],[.72,.016,.020],enamel);for(let i=s;i<g.n;i++){g.v[i*17+2]+=a;g.v[i*17+15]+=a;}}void v;}
  if(!hi)return;

  // ==== from here on: the two doors in the tail, each about its own post ====
  const mark=g.n;
  twin(()=>{
   const w=BW-RAIL+.018,x0=.0015,h0=FLOOR+.064,h1=EAVE-.054,TH=.042,dd=END-.006,o=(x,y,l=0)=>z([x,y,dd+l]),n=pick(9,6,3,1);
   // outside: a frame round two sunk panels
   for(const [a,b] of [[h0,2.060],[2.060,h1]]){const q=[x0+.060,w-.070,a+.070,b-.070],L=(m,l)=>[[0,2],[1,2],[1,3],[0,3],[0,2]].flatMap(([i,j],k,A)=>k<4?range(n,t=>o(mix(m[i],m[A[k+1][0]],t),mix(m[j],m[A[k+1][1]],t),l)).slice(0,-1):[o(m[i],m[j],l)]);
    face([L([x0,w,a,b],0),L(q,0),L([q[0]+.012,q[1]-.012,q[2]+.012,q[3]-.012],-.010)],...P,B);face(K(pick(5,3,2,1),q[2]+.012,q[3]-.012).map(y=>K(pick(5,3,2,1),q[0]+.012,q[1]-.012).map(x=>o(x,y,-.010))),...P,B);}
   // its edges and its lining, pressed in long flutes
   for(const [x,nn] of [[x0,I],[w,O]])face([0,-TH].map(l=>[h0,2.06,h1].map(y=>o(x,y,l))),shut,PAINT,nn);for(const [y,nn] of [[h0,D],[h1,U]])face([0,-TH].map(l=>[x0,.5,w].map(x=>o(x,y,l))),shut,PAINT,nn);
   {const m=pick(32,16,6,2);face(K(pick(6,3,2,1),h0,h1).map(y=>range(m,t=>o(mix(x0,w,t),y,-TH-(Math.round(t*m)%4<2?0:.010)))),liner,cloth,F);}
   // the lock rod with its guides and handle, four hinges
   rod([[x0+.110,h0+.01,dd+.030],[x0+.110,h1-.01,dd+.030]],.013,...bright,pick(9,7,5,4));
   for(const y of [h0+.08,1.72,2.40,h1-.08])crate([x0+.080,x0+.140,y-.020,y+.020,dd,dd+.044],...bright,.006);
   crate([x0+.100,x0+.340,1.690,1.722,dd+.034,dd+.052],...bright,.006);
   for(const y of [h0+.12,1.80,2.38,h1-.14])crate([w-.130,w+.012,y-.024,y+.024,dd-.004,dd+.014],...bright,.006);
  });
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers12u(){
 return {
 // The two doors of the box swing out about the posts at its corners.
 hiway({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17,s=Math.sign(g.v[o]);g.v[o+13]=s*(BW-RAIL+.030);g.v[o+14]=1;g.v[o+15]=G.z0+END-.002;g.v[o+16]=8.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12U,wheels:WHEELS12U,features:features12u,openers:openers12u};
