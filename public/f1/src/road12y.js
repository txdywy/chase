// A show car of 1961 as the collector's replica of 2012 has it: a clear bubble over two seats, an open V8 ahead of it, wings that
// curl over bare wheels and run together along the sill, a beak of a nose between two pairs of lamps. The bubble tips forward.
// From photographs of the casting and of the car itself, and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,facing} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [distance, value] points.
const flow=(l,d)=>{
 if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];
 let i=1;while(d>l[i][0])i++;
 const S=j=>(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]),M=j=>j<1?S(1):j>=l.length-1?S(l.length-1):S(j)*S(j+1)<=0?0:2*S(j)*S(j+1)/(S(j)+S(j+1));
 const h=l[i][0]-l[i-1][0],t=(d-l[i-1][0])/h,a=t*t*(3-2*t);
 return l[i-1][1]*(1-a)+l[i][1]*a+h*(t*(1-t)**2*M(i-1)-t*t*(1-t)*M(i));
};

// Distances run back from the tip of the beak. Hubs; the ends of the wings; the tail.
const A=.640,Z=3.080,WING=.300,END=3.620;
// The wings: out, the height of their crest, the edge they end in (it sweeps down between the wheels into the sill).
const OUT=d=>flow([[WING,.585],[.36,.690],[.48,.765],[.68,.810],[.95,.800],[1.40,.748],[1.90,.735],[2.30,.745],[2.55,.778],[2.80,.822],[3.10,.832],[3.40,.808],[3.55,.765],[END,.690]],d);
const CREST=d=>flow([[WING,.560],[.36,.655],[.48,.725],[.66,.768],[.90,.752],[1.20,.722],[1.60,.710],[2.10,.718],[2.45,.750],[2.70,.840],[2.95,.912],[3.15,.922],[3.40,.848],[3.55,.752],[END,.690]],d);
const EDGE=d=>flow([[WING,.545],[.40,.625],[.55,.672],[.70,.672],[.90,.612],[1.08,.480],[1.26,.345],[1.48,.225],[1.70,.186],[2.05,.180],[2.40,.182],[2.475,.205],[2.52,.290],[2.58,.440],[2.67,.600],[2.80,.712],[2.95,.768],[3.12,.778],[3.35,.745],[3.52,.700],[END,.670]],d);
const DECK=d=>flow([[.60,.640],[.90,.700],[1.30,.748],[1.60,.785],[2.20,.825],[2.90,.862],[3.30,.848],[END,.795]],d);
// Across the top at d: out from the middle, over the valley to the crest, down the shoulder.
const across=(d,x)=>{const X=OUT(d),C=CREST(d),M=DECK(d),rear=smooth((d-2.50)/.40),fore=1-smooth((d-.70)/.80),s=Math.min(.10,(C-EDGE(d))*.45);
 return flow([[0,M],[.34*X,M-.004],[.56*X,mix(mix(M,C,.18),M-.022,rear)-.010*fore],[.70*X,mix(mix(M,C,.55),mix(M-.030,C,.30),rear)-.014*fore],[.84*X,C-.004],[.90*X,C],[.965*X,C-s*.28],[.995*X,C-s*.72],[X,C-s]],x);};
// The opening under the bubble and the one round the engine: rounded squares.
const OVAL=[2.225,.555,.535],BAY=[1.010,.300,.320,.46],ring=([m,h,w,e=.56],a,k=1)=>[w*k*Math.max(0,Math.cos(a))**e,m+h*k*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**e];
const RIMY=d=>mix(.842,.912,unit((d-1.67)/1.11)),PIN=[1.640,.850];

export const SHAPES12Y={
 bandit:{
  // (the skin of the shared body is dropped again in features12y: every panel of this one is its own)
  front:A,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.06,
  shoulder:[.050,.045],sill:.180,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.10,.2,0,1],[.10,.2,0,1]],
  body:[[0,.480,.470,.330],[.80,.700,.690,.700],[1.70,.780,.770,.700],[2.80,.850,.840,.740],[END,.790,.780,.690]],
  nose:[[.34,.01],[.40,0],[.45,.004]],tail:[[.40,.10],[.60,.02],[.76,.004]],sweep:[.050,.010],
  cabin:{open:{foot:[1.700,.45],top:[2.050,.45,1.180],bow:0,bare:true},a:1.700,b:2.050,c:2.50,d:2.76,base:.560,roof:.450,door:2.40,quarter:2.40,frit:.5},
  seat:2.420,central:1,trimming:['#e4e2d6','#c9c7bc'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.190),floor:()=>.190,
 },
};
export const WHEELS12Y={
 // the first redline wheel: five wedges in a bright face
 bandit:{count:5,width:.0400,lip:.026,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf',
  front:{count:5,width:.0340,lip:.022,twist:0,caliper:'#1c1d20',dish:.010,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'}},
};

export function features12y(kit){
 const {C,GLASS,LIGHT,METAL,LENS,rubber,grille,enamel,tint,grid}=kit;
 const {shop,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.10),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const cream=[.70,.68,.60],shade=[.46,.44,.38],sky=[.110,.190,.220],bright=[[.78,.78,.79],plated],dull=[[.52,.53,.55],brushed],gold=[[.80,.56,.20],plated],scarlet=[.62,.014,.012];
 return {
 bandit(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),P=[paint,PAINT],shut=tint(paint,.14),face=facing(g,grid);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?8:hi?6:5,sub,c,m});
  const crate=([x0,x1,y0,y1,d0,d1],c,m,r=.010)=>{const cx=(x0+x1)/2,w=x1-x0;if(!hi)return g.box(cx,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);form(cx,[[d0,w-r*2,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-r*2,y0+r,y1-r]],c,m,{e:14,seg:16,sub:1});};
  // A smooth tube of changing thickness through points [x, y, d, r].
  const cat=(p,i,t)=>{const l=p.length-1,[a,q,r,s]=[p[Math.max(0,i-1)],p[i],p[i+1],p[Math.min(l,i+2)]];return q.map((_,j)=>.5*(2*q[j]+(r[j]-a[j])*t+(2*a[j]-5*q[j]+4*r[j]-s[j])*t*t+(3*q[j]-a[j]-3*r[j]+s[j])*t**3));};
  const curve=(p,k)=>[...Array.from({length:(p.length-1)*k},(_,i)=>cat(p,Math.floor(i/k),i%k/k)),p.at(-1)];
  const limb=(pts,c,m,n=pick(14,6,5,4),k=pick(4,2,1,1))=>{const run=curve(pts,k);
   grid(g,run.map((p,i)=>{const a=run[Math.max(0,i-1)],b=run[Math.min(run.length-1,i+1)],at=turned(z(p),[b[0]-a[0],b[1]-a[1],b[2]-a[2]]);return range(n,t=>at(Math.max(.0005,p[3]),0,t*2*Math.PI));}),c,m,false);};
  // A moulding of half width w and height h along a line on some surface at(u, v, lift).
  const bead=(at,pts,w,h,c,m,n)=>{const N=pts.length;face((hero?[[-1,0],[-.80,h],[.80,h],[1,0]]:[[-1,h*.8],[1,h*.8]]).map(([k,l])=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(N-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/s*w*k,p[1]+(b[0]-a[0])/s*w*k,l+.0012);})),c,m,n);};

  // ==== the frame, axles, springs ====
  twin(()=>{
   limb([[.180,.330,.34,.030],[.200,.310,.70,.036],[.280,.260,1.10,.038],[.330,.235,1.50,.038],[.340,.240,2.40,.038],[.330,.420,2.76,.036],[.330,.470,3.10,.034],[.330,.460,3.50,.030]],coal,satin,pick(9,6,4,4));
   if(hi){limb([[.360,.560,A+.05,.022],[.470,.330,A+.02,.022]],...bright,pick(9,6,4,4),1);limb([[.420,.640,Z+.14,.026],[.450,.360,Z+.08,.026]],...bright,pick(9,6,4,4),1);}
   if(close)for(let j=0;j<7;j++)drum([.374+j*.013,.530-j*.028,A+.046-j*.004],'y',[[.036,-.006],[.040,0],[.036,.006]],...dull,14);
   if(hi)limb([[.300,.240,1.25,.028],[.400,.180,1.60,.030],[.420,.175,2.40,.030],[.420,.240,2.70,.030],[.300,.330,3.30,.030],[.170,.340,3.59,.030],[.160,.340,3.67,.030]],...bright,pick(12,8,5,4));
  });
  rod([[-.72,G.rF,A],[-.42,G.rF-.02,A],[-.26,.300,A],[.26,.300,A],[.42,G.rF-.02,A],[.72,G.rF,A]],.026,...bright,pick(10,7,5,4));rod([[-.72,G.rR,Z],[.72,G.rR,Z]],.050,kit.grey,METAL,pick(12,8,5,4));drum([0,G.rR,Z],'z',[[.0005,-.16],[.060,-.15],[.140,-.05],[.140,.05],[.0005,.12]],...bright,pick(20,12,7,5));
  if(hi){limb([[-.44,.420,A-.01,.014],[0,.300,A-.012,.020],[.44,.420,A-.01,.014]],coal,satin,pick(8,6,4,4));rod([[0,.330,1.40],[0,.340,Z-.14]],.034,coal,gloss,pick(10,8,5,4));}
  crate([-.62,.62,.182,.215,1.42,2.46],ink,satin);
  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.026,.0010],[q-.028,.0055],[q-.042,.0055],[q-.044,.0010]],[.66,.030,.016],enamel);}

  // ==== the skin: a strip from the deck over the crest, down the side to its rolled edge ====
  const X0=.600,SPLIT=.640;
  // from the crest line down: a crease, a hollow panel, the roll of the edge [out, share of the drop, further down]
  const FALL=[[.990,.16,0],[.968,.24,0],[.945,.40,0],[.930,.62,0],[.928,.82,0],[.936,.93,0],[.955,.965,0],[.962,.985,-.008],[.955,1,-.022],[.935,1,-.028],[.915,1,-.018]].filter((_,i)=>close||(hi?i%2===0:i===3||i===8));
  const half=(d,x)=>z([x,across(d,x),d]);
  const line=(a,b,n)=>K(n,a,b);
  const spine=[...line(WING,SPLIT,pick(9,6,3,2)),...line(SPLIT,1.55,pick(12,8,4,3)).slice(1),...line(1.55,2.42,pick(8,5,2,1)).slice(1),...line(2.42,2.98,pick(12,8,4,3)).slice(1),...line(2.98,END,pick(9,6,3,2)).slice(1)];
  const from=g.n,inner=d=>d<SPLIT?mix(.360,X0,smooth((d-WING)/(SPLIT-WING))):X0;
  twin(()=>{
   const ks=K(pick(9,6,4,2),0,1),drop=d=>{const X=OUT(d),y0=across(d,X),y1=EDGE(d);return FALL.map(([q,s,e])=>z([X*mix(1,q,unit((y0-y1)/.20)),mix(y0,y1,s)+e*unit((y0-y1)/.08),d]));};
   const row=d=>[...ks.map(t=>half(d,mix(inner(d),OUT(d),t**.8))),...drop(d)];
   const rows=spine.map(row);face(rows,...P,[.7,1,0]);
   // its inner side
   if(hi){const under=spine.map(d=>[...ks.map(t=>{const x=mix(inner(d),OUT(d),t**.8);return z([x*.985,across(d,x)-.022,d]);}),...drop(d).map(p=>[p[0]-.022,p[1]+.004,p[2]])]);face(under,ink,satin,[-.7,-1,0]);}
   // both ends of the wing, closed
   for(const [k,n] of [[0,F],[rows.length-1,B]]){const r=rows[k];face([r,r.map(p=>[p[0],p[1]-.008,p[2]+(k?.008:-.008)]),r.map(p=>[p[0]*.99,p[1]-.030,p[2]+(k?.002:-.002)])],...P,n);}
   // the well's inner wall, the bulkheads in front of and behind the cabin's tub
   face([.780,.60,.420].map((y,i)=>K(4,2.60,3.46).map(d=>z([.560-.02*i,Math.min(y,DECK(d)-.05),d]))),ink,satin,O);
   face([[.0,.72],[.0,.215]].map(([x,y],i)=>K(4,0,1).map(t=>z([mix(x,.690,t),mix(y,i?.215:.69,t),2.560-.05*i]))),shut,PAINT,B);
   face([[0,.700],[0,.215]].map(([x,y],i)=>K(4,0,1).map(t=>z([mix(x,.690,t),i?.215:mix(y,.66,t),1.420]))),shut,PAINT,F);
   face([.62,.40].map(y=>K(3,.50,1.42).map(d=>z([.420,y,d]))),ink,satin,O);
  });

  // ==== the deck: round the bay, round the cabin's opening, back to the tail ====
  const tile=(o,[d0,d1],n,m,up=0)=>{ // a panel with a rounded opening, mirrored about the middle
   const c0=Math.atan2(d0-o[0],X0),c1=Math.atan2(d1-o[0],X0),as=[...K(n,-Math.PI/2,c0),...K(n*2,c0,c1).slice(1),...K(n,c1,Math.PI/2).slice(1)];
   const out=a=>{const s=Math.sin(a),c=Math.max(1e-9,Math.cos(a)),k=Math.min(X0/c,s>0?(d1-o[0])/Math.max(1e-9,s):(o[0]-d0)/Math.max(1e-9,-s));return [c<1e-6?0:c*k,o[0]+s*k];};
   // (the opening's own angle for a ray at a, so that corner looks to corner)
   const hit=a=>{const [x,d]=out(a),b=Math.atan2(((Math.abs(d-o[0])/o[1]))**(1/(o[3]||.56)),(x/o[2])**(1/(o[3]||.56)));return Math.abs(Math.abs(a)-Math.PI/2)<1e-6?a:Math.sign(a)*b;};
   face(K(m,0,1).map(t=>as.map(a=>{const p=out(a),q=ring(o,hit(a),1+up),x=mix(p[0],q[0],t),d=mix(p[1],q[1],t);return z([x,across(d,x),d]);})),...P,U);return as.map(hit);};
  // One surface in several pieces: near it, their slope is taken from the surface itself, so that no seam shows.
  const level=(a,near=.0015,part=()=>1)=>{for(let i=a;i<g.n;i++){
   const o=i*17,x=Math.abs(g.v[o]),d=g.v[o+2]-dz(0),w=part(d);if(!w||g.v[o+4]<.2||x>OUT(d)*.97||Math.abs(g.v[o+1]-across(d,x))>near)continue;
   const e=.012,l=Math.max(0,x-e),n=[-(across(d,x+e)-across(d,l))/(x+e-l)*(Math.sign(g.v[o])||1),1,-(across(d+e,x)-across(d-e,x))/(2*e)],q=Math.hypot(...n),m=n.map((v,k)=>mix(g.v[o+3+k],v/q,w)),t=Math.hypot(...m);
   for(let k=0;k<3;k++)g.v[o+3+k]=m[k]/t;}};
  twin(()=>{
   const eng=tile(BAY,[SPLIT,1.505],pick(5,3,2,1),pick(5,3,2,1)),cab=tile(OVAL,[1.505,2.96],pick(6,4,2,1),pick(6,4,2,1),.115);
   face(K(pick(8,5,2,1),2.96,END).map(d=>K(pick(8,5,3,2),0,X0).map(x=>half(d,x))),...P,U);
   level(from);
   // the bay's rolled lip and its walls
   const E=eng,lipB=(k,h)=>E.map(a=>{const [x,d]=ring(BAY,a,k);return z([x,across(d,x)+h,d]);});
   face([[1.0,0],[.985,.006],[.965,.004],[.955,-.010],[.955,-.16]].filter((_,i)=>hi||i%2===0).map(([k,h])=>lipB(k,h)),...P,[-1,.4,0]);
   if(hi)face([-.02,-.30].map(h=>lipB(.955,h)),ink,satin,[-1,0,0]);
   // the raised collar the bubble sits on
   const Q=K(pick(34,20,10,6),-Math.PI/2,Math.PI/2),col=(k,h)=>Q.map(a=>{const [x,d]=ring(OVAL,a,k),y=across(d,x),r=RIMY(d);return z([x,mix(y,r,h),d]);});
   face([[1.165,-.02],[1.130,.10],[1.100,.42],[1.070,.80],[1.045,.96],[1.015,1],[.985,.94],[.970,.60],[.965,-.30]].filter((_,i)=>close||(hi?i%2===0:[0,4,8].includes(i))).map(([k,h])=>col(k,h)),...P,[0,1,0]);
   if(hi)bead((x,d,l)=>{const y=across(d,x);return z([x,y+l,d]);},K(10,1.62,2.86).map(d=>[OUT(d)*.905,d]),.006,.005,...P,U);
   // the back edge, rolled under, and the cast panel below it
   const xs=K(pick(12,7,4,3),0,.640),lip=(y,e)=>xs.map(x=>{const p=across(END,x);return z([x,p+y,END+e-.020*(x/.64)**2]);});
   face([lip(0,0),lip(-.010,.012),lip(-.030,.014),lip(-.046,.004),lip(-.048,-.040)].filter((_,i)=>hi||i%2===0),...P,B);
   if(hi)face([[-.040,-.055],[-.075,-.070]].map(([y,e])=>K(5,0,.560).map(x=>z([x,y<-.05?.670:across(END,x)+y,END+e]))),ink,satin,B);
   const back=(x,y,l)=>z([x,y,END-.040-.050*(.74-y)/.32+l]),W=y=>mix(.440,.560,smooth((y-.410)/.33));
   face([.700,.60,.470,.425].map(y=>K(pick(8,5,3,2),0,1).map(t=>back(t*W(y),y,0))),...dull,B);
   face([0,-.10].map(l=>[.700,.60,.470,.425].map(y=>back(W(y),y,l))),...dull,O);face([0,-.10].map(l=>K(3,0,W(.425)).map(x=>back(x,.425,l))),...dull,D);
   if(hi)bead(back,[[0,.690],[.38,.690],[.465,.682],[.487,.655],[.455,.520],[.420,.480],[.36,.472],[0,.472]],.010,.010,...bright,B);
   // four lit slots in bright frames, two stubs of exhaust
   for(const y of [.640,.560]){const o=(k,l)=>range(pick(20,12,8,5),t=>{const a=t*2*Math.PI;return back(.330+(.072+k)*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.45,y+(.018+k)*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.7,l);}),mid=range(pick(20,12,8,5),()=>back(.330,y,.016));if(hi)face([o(.014,0),o(.012,.014),o(.002,.014),o(0,.004)],...bright,B);face([o(0,.012),mid],scarlet,LIGHT,B);}
   if(hi)drum([.160,.340,3.662],'z',[[.030,-.02],[.036,0],[.032,.010],[.026,.004],[.024,-.05],[.0005,-.05]],...bright,pick(18,12,7,5));
  });
  tag(ctx,.575,z([0,.575,END-.040-.050*(.74-.575)/.32+.012])[2],1,'BB 61',[.86,.86,.82],[.05,.05,.06],.250,.085);

  // ==== the beak, from the bay down to a wide low mouth ====
  const BW=d=>flow([[.030,.262],[.055,.300],[.12,.330],[.21,.312],[.30,.250],[.42,.232],[.70,.250]],d),BT=d=>flow([[.030,.462],[.08,.492],[.20,.530],[.34,.572],[.50,.614],[.64,.647],[.70,.655]],d),BB=d=>flow([[.030,.400],[.12,.386],[.30,.400],[.45,.450],[.70,.540]],d);
  const beak=g.n,melt=d=>smooth((d-.44)/.18);
  twin(()=>{
   const ds=K(pick(16,10,5,3),.030,.700),sec=d=>{const w=BW(d),t=BT(d),b=BB(d),r=.020*smooth((d-.05)/.3),f=1-smooth((d-.46)/.18);return [[0,t+(.012+r*.4)*f],[.08,t+.010*f],[w*.55,t],[w*.82,t-.004*f],[w*.95,t-.002-.016*f],[w,t-.012-.028*f*Math.min(1,(t-b)/.08)],[w*.985,mix(t,b,.75)],[w*.90,b],[w*.5,b-.004],[0,b-.006]].filter((_,i)=>hi||i%3===0).map(([x,y])=>z([x,y,d]));};
   face(ds.map(sec),...P,[.4,1,0]);
   const s0=sec(.030),m=s0.map(p=>[p[0]*.86,mix(p[1],.430,.40),p[2]+.004]),n=m.map(p=>[p[0]*.97,mix(p[1],.430,.10),p[2]+.070]);
   face([s0,s0.map(p=>[p[0]*.96,mix(p[1],.430,.18),p[2]-.012]),m],...P,F);face([m,n],ink,satin,F);face([n,n.map(p=>[p[0]*.5,.430,p[2]])],deep,grille,F);
   if(hi)for(const y of [.418,.436])limb([[0,y,.040,.0055],[.12,y,.042,.0055],[.205,y,.052,.0055]],...bright,pick(8,6,4,4),1);
   if(close)for(let j=0;j<5;j++)rod([[.022+j*.042,.404,.044],[.022+j*.042,.452,.044]],.0040,...bright,5);
   if(hi)limb([[.0005,BT(.10)+.014,.10,.004],[.0005,BT(.3)+.020,.30,.009],[.0005,BT(.56)+.018,.56,.004]],...P,pick(8,6,4,4));
   // two lamps a side, each in its own scooped pod that runs back under the wing, a small fin over them
   for(const [x,y,d,r] of [[.385,.500,.195,.066],[.520,.528,.240,.066]]){
    drum([x,y,d],'z',hi?[[r-.010,.012],[r+.004,-.004],[r+.012,.004],[r+.016,.040],[r+.012,.160],[r-.006,.300],[r-.040,.420],[.0005,.440]]:[[r+.008,0],[r+.012,.16],[.0005,.42]],...P,pick(28,18,9,6));
    drum([x,y,d],'z',hi?[[r-.008,.010],[r-.012,.002],[r-.018,.010]]:[[r-.006,.004],[r-.02,.006]],...bright,pick(28,18,9,6));drum([x,y,d],'z',[[r-.014,.010],[r-.036,-.002],[.0005,-.006]],[.84,.86,.88],LENS,pick(24,14,8,6));}
   limb([[.300,.480,.300,.040],[.420,.500,.330,.048],[.560,.545,.360,.040],[.640,.590,.400,.030]],...P,pick(12,8,5,4));
   if(hi)limb([[.435,.602,.105,.004],[.435,.608,.170,.016],[.440,.622,.290,.026],[.450,.655,.440,.030],[.470,.690,.600,.010]],...P,pick(12,8,5,4));
   // from the beak's flank across to the wing
   face([.300,.42,.54,.660].map(d=>K(5,0,1).map(t=>{const a=[BW(d)-.02,BT(d)-.030],b=[inner(d)+.01,across(d,inner(d)+.01)-.006];return z([mix(a[0],b[0],t),mix(mix(a[1],b[1],t),across(d,mix(a[0],b[0],t))-.004,smooth((d-.50)/.13))-.030*Math.sin(Math.PI*t)*(1-smooth((d-.45)/.19)),d]);})),...P,U);
   level(beak,.035,melt);
  });

  // ==== the engine in the open: a V8 with a blower and two carburettors ====
  {const D0=.755,D1=1.255,h=-.215;
   if(hi)form(0,[[.560,.36,.330,.560],[.570,.40,.320,.585],[.610,.40,.320,.590],[.620,.36,.330,.575]],ink,satin,{e:5,seg:18});
   form(0,[[D0,.260,.330,.640],[D0+.03,.320,.310,.670],[D1-.02,.320,.310,.670],[D1+.02,.260,.330,.640]],coal,gloss,{e:5,seg:18});form(0,[[D1,.300,.330,.620],[1.36,.280,.300,.560],[1.45,.220,.280,.520]],...dull,{e:3});
   twin(()=>{
    const lean=(x,y,d)=>z([.140+x*.80+y*.60,.900+h-x*.60+y*.80,d]),slab=(a,b,c,e,d0,d1,col,m)=>{const q=[[a,c],[a,e],[b,e],[b,c],[a,c]];face([d0,d1].map(d=>q.map(([x,y])=>lean(x,y,d))),col,m,[.6,.8,0]);for(const [d,n] of [[d0,F],[d1,B]])face([[q[0],q[1]],[q[3],q[2]]].map(r=>r.map(([x,y])=>lean(x,y,d))),col,m,n);};
    slab(-.070,.070,-.10,.050,D0+.02,D1-.01,...dull);slab(-.056,.062,.050,.105,D0+.03,D1-.02,...bright);if(close)for(let j=0;j<5;j++)slab(-.044+j*.022,-.035+j*.022,.105,.114,D0+.05,D1-.04,...bright);
    for(let j=0;j<4;j++){const d=D0+.065+j*.120;if(hi)limb([[.225,.600,d,.021],[.300,.570,d,.022],[.335,.480,d+.04,.023],[.330,.360,d+.12,.023]],...bright,pick(12,7,5,4),pick(4,2,1,1));if(close)limb([[.195,.765,d,.0060],[.185,.825,d+.01,.0060],[.120,.850,d+.03,.0060],[.090,.820,D1-.03,.0060]],scarlet,rubber,5,hero?3:2);}
    limb([[.330,.350,D0+.12,.034],[.325,.330,D1-.02,.040],[.300,.260,D1+.14,.036]],...bright,pick(14,8,5,4));
   });
   form(0,[[D0+.03,.180,.700,.790],[D0+.05,.210,.695,.800],[D1-.07,.210,.695,.800],[D1-.05,.180,.700,.790]],...dull,{e:6});
   form(0,[[D0+.01,.160,.800,.930],[D0+.03,.205,.792,.955],[D1-.08,.205,.792,.955],[D1-.06,.160,.800,.930]],...gold,{e:3,seg:22});
   if(close)for(let j=0;j<8;j++)form(0,[[D0+.055+j*.045,.211,.800,.963],[D0+.067+j*.045,.211,.800,.963]],...gold,{e:3,seg:18,sub:1});
   crate([-.085,.085,.955,.975,D0+.06,D1-.12],...bright,.005);
   for(const d of [D0+.125,D0+.285]){crate([-.055,.055,.975,1.025,d-.050,d+.050],...gold,.012);drum([0,1.025,d],'y',[[.040,0],[.046,.012],[.046,.050],[.036,.052],[.032,.015],[.0005,.012]],...bright,pick(22,12,7,5));if(hi)twin(()=>drum([.060,1.000,d],'x',[[.022,-.01],[.022,.012],[.0005,.014]],...bright,pick(12,8,5,4)));}
   for(const [y,r] of [[.450,.086],[.870,.066]])drum([0,y,D0-.030],'z',[[.0005,-.030],[r*.6,-.030],[r,-.022],[r,.026],[r*.6,.030]],...bright,pick(24,14,8,6));
   if(hi)face([-.020,.022].map(o=>range(pick(36,22,12,8),t=>{const a=t*2*Math.PI,up=Math.cos(a)>0,R=up?.070:.090;return z([R*Math.sin(a),(up?.870:.450)+R*Math.cos(a),D0-.030+o]);})),ink,rubber,[0,0,0]);}

  // ==== the cabin: a cream tub, two pleated buckets, a stick in the middle that steers ====
  twin(()=>{
   const Q=K(pick(26,16,8,5),-Math.PI/2,Math.PI/2),wall=(k,y)=>Q.map(a=>{const [x,d]=ring(OVAL,a,k);return z([x,y===undefined?RIMY(d)-.02:y,d]);});
   face([wall(.968),wall(.955,.70),wall(.930,.42),wall(.880,.245)],cream,hide,[-1,.2,0]);face([wall(.885,.246),wall(.001,.246)],shade,hide,U);
  });
  if(hi)for(const x of [-.265,.265]){
   form(x,[[2.010,.36,.250,.430],[2.040,.43,.245,.485],[2.360,.43,.245,.440],[2.420,.38,.250,.430]],cream,hide,{e:5,seg:20});
   const bk=(d,w,b,t)=>[d,w,b,t];form(x,[bk(2.390,.34,.400,.850),bk(2.420,.42,.390,.915),bk(2.500,.43,.390,.930),bk(2.560,.36,.400,.890)],cream,hide,{e:4,seg:20});
   if(close)for(let j=-2;j<=2;j++){limb([[x+j*.070,.470,2.030,.010],[x+j*.070,.478,2.180,.012],[x+j*.070,.446,2.380,.010]],cream,hide,6,hero?2:1);limb([[x+j*.066,.480,2.392,.010],[x+j*.066,.680,2.398,.013],[x+j*.060,.880,2.408,.010]],cream,hide,6,hero?2:1);}
  }
  if(hi){form(0,[[1.740,.09,.250,.500],[1.790,.12,.245,.540],[2.300,.13,.245,.440],[2.420,.11,.250,.420]],cream,hide,{e:4,seg:16});
   form(0,[[1.690,.72,.560,.760],[1.700,.78,.540,.785],[1.770,.78,.540,.785],[1.790,.70,.570,.760]],cream,hide,{e:4,seg:20});
   const v=g.n;limb([[0,.500,2.000,.016],[0,.640,1.985,.012],[0,.780,1.990,.012],[0,.800,1.995,.024],[0,.840,2.001,.026],[0,.866,2.003,.004]],...bright,pick(12,8,5,4));limb([[-.090,.800,2.000,.010],[0,.806,1.995,.012],[.090,.800,2.000,.010]],ink,gloss,pick(10,7,5,4),1);
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=0;g.v[k+14]=.500;g.v[k+15]=dz(2.000);g.v[k+16]=3;}
   if(close)for(const x of [-.20,-.08,.08,.20])drum([x,.690,1.795],'z',[[.0005,.012],[.026,.012],[.034,.014],[.038,-.01]],...bright,14);}

  const mark=g.n;
  // ==== everything from here on is the bubble and the band it stands on ====
  twin(()=>{
   const Q=K(pick(44,24,12,7),-Math.PI/2,Math.PI/2),band=(k,h)=>Q.map(a=>{const [x,d]=ring(OVAL,a,k);return z([x,RIMY(d)+h,d]);});
   face([band(1.040,.004),band(1.046,.014),band(1.036,.026),band(1.012,.030),band(.985,.026),band(.978,.010),band(.990,.002),band(1.040,.004)].filter((_,i)=>hi||i%2===0),...P,[0,1,0]);
   if(hi)face([band(1.010,.0305),band(1.000,.035),band(.990,.030)],...bright,U);
   const vs=K(pick(16,9,5,3),0,1),dome=(a,b,l=0)=>{const k=Math.max(0,Math.cos(b))**.86,[x,d]=ring([...OVAL,mix(.56,.92,unit(b/1.3))],a),m=OVAL[0]+.035*Math.sin(b),r=RIMY(d);return z([x*k*(.992-l),mix(r+.022,1.305-l*.5,Math.max(0,Math.sin(b))**.90),m+(d-OVAL[0])*k*(.992-l)]);};
   face(vs.map(t=>Q.map(a=>dome(a,Math.min(Math.PI/2-.0001,t*Math.PI/2)))),sky,GLASS,U);
   if(hi){drum([.085,RIMY(1.67)+.004,PIN[0]],'x',[[.0005,-.045],[.014,-.043],[.014,.043],[.0005,.045]],...bright,pick(12,8,5,4));form(.085,[[PIN[0]-.004,.05,.846,.868],[1.700,.05,.850,.880]],...bright,{e:5});}
  });
  if(hi)drum([0,RIMY(2.78)+.020,2.800],'z',[[.0005,-.01],[.020,-.01],[.022,.012],[.012,.020],[.0005,.021]],...bright,pick(16,10,6,5));
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers12y(){
 return {
 // The bubble tips forward about a hinge at its front edge, as on the car itself (the casting's is fixed).
 bandit({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[1];g.v[o+15]=G.z0+PIN[0];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12Y,wheels:WHEELS12Y,features:features12y,openers:openers12y};
