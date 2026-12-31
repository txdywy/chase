// Rocket-Bye-Baby, a dream car that a toy maker drew in 1971, the party car of the 2010 Red Line Club convention: a pointed wedge
// under a kite of glass, wings like tunnels over the wheels, a long flattened rocket on a pylon behind the cockpit, two pipes at the
// tail. The glass tips up. From photographs of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing} from './road21forms.js?v=1';
import {glazed} from './roadconv-kit.js?v=2';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [distance, value] points.
const flow=l=>d=>{
 if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];
 let i=1;while(d>l[i][0])i++;
 const S=j=>(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]),M=j=>j<1?S(1):j>=l.length-1?S(l.length-1):S(j)*S(j+1)<=0?0:2*S(j)*S(j+1)/(S(j)+S(j+1));
 const h=l[i][0]-l[i-1][0],t=(d-l[i-1][0])/h,a=t*t*(3-2*t);
 return l[i-1][1]*(1-a)+l[i][1]*a+h*(t*(1-t)**2*M(i-1)-t*t*(1-t)*M(i));
};

// Distances run back from the point of the nose. Axles, length, hub, wheel openings; the glass's ends; where the tail turns down; the pin [height, distance].
const A=1.225,Z=3.438,L=4.345,HUB=.367,OPEN=.500,G0=.300,G1=1.870,END=4.160,PIN=[1.050,1.880];
// Half the width; the spine; the crease of the flank; the wings over the wheels; the lower edge of the paint; the foot of the metal pan.
const W=flow([[0,.018],[.10,.150],[.25,.330],[.50,.590],[.75,.812],[.95,.935],[1.20,.970],[1.50,.950],[1.80,.872],[2.20,.842],[2.80,.842],[3.10,.880],[3.44,.905],[3.80,.888],[4.05,.820],[END,.785]]);
const TOP=flow([[0,.652],[.26,.780],[.47,.880],[.80,1.008],[1.12,1.062],[1.45,1.070],[1.87,1.058],[2.30,1.062],[2.70,1.078],[3.30,1.080],[3.80,1.068],[END,1.040]]);
const EDGE=flow([[0,.640],[.30,.655],[.70,.602],[1.00,.590],[2.00,.600],[2.80,.600],[3.98,.560],[END,.545]]);
const WING=flow([[.60,.20],[.70,.500],[.79,.710],[.90,.838],[1.06,.922],[1.22,.946],[1.38,.926],[1.576,.830],[1.74,.700],[1.88,.560],[2.05,.200],[2.65,.200],[2.82,.560],[2.94,.690],[3.10,.830],[3.27,.910],[3.46,.942],[3.70,.905],[3.86,.790],[3.96,.620],[4.06,.250]]);
const SKIRT=flow([[0,.602],[.30,.552],[.70,.490],[1.00,.505],[END,.505]]),PAN=flow([[0,.590],[.35,.400],[.73,.228],[1.00,.220],[3.95,.232],[4.10,.262],[END,.300]]);
const soft=(a,b,k=.060)=>{const h=unit(.5+.5*(a-b)/k);return mix(b,a,h)+k*h*(1-h);};
// The skin over the car at a share u of its half width; the glass keeps to the hump between the wings.
const hump=(d,u)=>TOP(d)-(TOP(d)-EDGE(d))*Math.abs(u)**1.8,roof=(d,u)=>soft(hump(d,u),WING(d));
const crest=d=>Math.max(EDGE(d),WING(d));
const kite=flow([[G0,0],[.55,.335],[.79,.655],[.845,.690],[.895,.625],[1.00,.530],[1.10,.482],[1.30,.442],[1.60,.418],[G1,.402]]);
const arch=d=>{for(const c of [A,Z]){const q=OPEN**2-(d-c)**2;if(q>0)return Math.min(HUB+Math.sqrt(q),crest(d)-.034);}return 0;};

export const SHAPES10N={
 rocketbye:{
  // (the skin of the shared body is dropped again in features10n: every panel of this one is its own)
  front:A,length:L,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.10,
  shoulder:[.030,.025],sill:.230,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.700,.690,.600],[1.25,.950,.900,.830],[2.40,.840,.800,.830],[L,.780,.740,.700]],
  nose:[[.30,.01],[.50,0],[.70,.004]],tail:[[.30,.01],[.50,0],[.80,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.000,.50],top:[1.150,.42,1.060],bow:0,bare:true},a:1.000,b:1.050,c:1.70,d:1.90,base:.500,roof:.400,door:1.50,quarter:1.70,frit:.5},
  seat:1.400,trimming:['#d8d4c4','#aca890'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.220),floor:()=>.220,
 },
};
export const WHEELS10N={
 // five slim plated wedges
 rocketbye:{count:5,width:.0360,lip:.024,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.60,.95,1.35,1.80],cap:'#b8bcc0'},
};

export function features10n(kit){
 const {C,GLASS,LIGHT,CHROME,METAL,glass,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.12),plated=C(.13,.92,.50),cast=C(.30,.86,.40);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],pale=[.72,.70,.60],shade=[.44,.42,.34],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME],alloy=[[.66,.67,.69],cast],ruby=[.74,.030,.022];
 return {
 rocketbye(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.14);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],N=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?Math.min(seg,20):hi?Math.min(seg,12):6,sub:1,c,m});
  // (the outer corners of the tail stand ahead of its middle)
  const back=(d,u)=>d-.170*u*u*smooth((d-3.95)/.22),at=(d,u,l=0)=>{const q=[u*W(d),roof(d,u),back(d,u)];if(!l)return z(q);const e=.012,a=roof(d+e,u)-roof(d-e,u),b=(roof(d,Math.min(1,u+e))-roof(d,u-e))/(W(d)*(Math.min(1,u+e)-u+e)),s=Math.hypot(1,a/(2*e),b);return z([q[0]-l*b/s,q[1]+l/s,q[2]-l*a/(2*e)/s]);};
  const cut=d=>d<=G0||d>G1+1e-6?0:kite(d)/W(d);

  // ==== the skin: the nose round the glass, the back of the car, the flanks ====
  // (rows close together where the wings rise)
  const rows=(a,b,n)=>[...new Set([...K(n,a,b),...[.70,.76,.82,.90,.98,1.06,1.22,1.38,1.52,1.64,1.74,1.84,2.70,2.82,2.90,2.98,3.10,3.27,3.46,3.70,3.80,3.88,3.94,4.00].filter((_,i)=>hi||i%3===1)].filter(d=>d>=a&&d<=b).map(d=>+d.toFixed(4)))].sort((p,q)=>p-q).filter((d,i,l)=>i===0||i===l.length-1||d-l[i-1]>(hero?.018:.030));
  const nu=pick(46,24,10,5);
  twin(()=>{
   const front=rows(0,G1,pick(64,30,9,5)),rear=rows(G1,END,pick(76,34,8,4));
   face(K(nu,0,1).map(t=>front.map(d=>at(d,mix(cut(d),1,t)))),...P,[.2,1,-.2]);
   face(K(nu,0,1).map(t=>rear.map(d=>at(d,t))),...P,[.2,1,0]);
   // the tail, leaning out to its foot, a dark mouth in it
   face(K(pick(8,5,3,2),0,1).map(t=>K(nu,0,1).map(u=>{const q=roof(END,u),y=mix(q,.505,t);return z([u*(W(END)-.030*t*t),y,back(END,u)+.170*Math.sin(t*1.45)*.98]);})),...P,B);
   // the flank under the crease, its lip over each wheel
   const side=(a,b,n)=>{const ds=K(n,a,b);face(K(pick(5,3,2,1),0,1).map(t=>ds.map(d=>{const y=mix(crest(d),Math.max(SKIRT(d),arch(d)),t);return z([W(d)-.012*t,y,back(d,1)]);})),...P,O);
    if(hi)face([[0,0],[.045,.004]].map(([x,y])=>ds.map(d=>z([W(d)-.012-x,Math.max(SKIRT(d),arch(d))+y,back(d,1)]))),...P,D);};
   const h=Math.sqrt(OPEN**2-(.505-HUB)**2);side(0,A-h,pick(10,6,3,2));side(A-h,A+h,pick(26,16,9,6));side(A+h,Z-h,pick(8,5,3,2));side(Z-h,Z+h,pick(26,16,9,6));side(Z+h,END,pick(5,3,2,1));
   face([0,1].map(t=>K(pick(5,3,1,1),0,1).map(k=>z([W(END)-.012*(1-t)-.030*0,mix(crest(END),.505,k),back(END,1)+t*.002]))),...P,O);
   // ---- the pan: a pointed chin, a sill between the wheels, a tray at the tail, all bare metal ----
   const pan=(a,b,n,end)=>{const ds=K(n,a,b);face([[0,0],[.012,.35],[.045,.75],[.110,1]].map(([x,t])=>ds.map(d=>z([Math.max(0,W(d)-.006-x*unit(d/.3)),mix(SKIRT(d),PAN(d),t),back(d,1)]))),...alloy,O);face([0,1].map(k=>ds.map(d=>z([Math.max(0,W(d)-.116*unit(d/.3))*k,PAN(d),back(d,k)]))),...alloy,D);
    for(const [d,n] of end)face([0,1].map(k=>[SKIRT(d),PAN(d)].map((y,j)=>z([k*(W(d)-(j?.116:.006)),y,back(d,k)]))),ink,satin,n);};
   pan(0,.720,pick(12,7,4,3),[[.720,B]]);pan(1.735,2.930,pick(6,4,2,1),[[1.735,F],[2.930,B]]);pan(3.945,END,pick(5,3,2,1),[[3.945,F]]);
   face([[.505,0,0],[.420,.004,0],[.330,.050,.02],[.300,.116,.05]].map(([y,x,s])=>K(nu,0,1).map(u=>z([u*(W(END)-.030-x*.8),y,back(END,u)+.172-s]))),...alloy,B);face([0,1].map(k=>K(4,0,1).map(u=>z([u*(W(END)-.12),.300,back(END,u)+k*.122]))),...alloy,D);
   // wells
   for(const c of [A,Z]){const as=K(pick(16,8,6,3),-1.40,1.40),r=OPEN+.010,x=.560;face([x,.93].map(q=>as.map(a=>z([Math.min(q,W(c+r*Math.sin(a))-.05),HUB+r*Math.cos(a),c+r*Math.sin(a)]))),ink,satin,D);face([0,1].map(k=>as.map(a=>z([x,k?HUB+r*Math.cos(a):.30,c+r*Math.sin(a)]))),ink,satin,O);}
   // ---- the plated shutter let into each side, in a dark joint ----
   {const pt=(d,t,l)=>at(d,mix(.545,.945,t),l),a=2.050,b=2.830;
    if(hi)face(K(pick(6,4,2,1),-.030,1.030).map(t=>K(pick(8,5,3,1),a-.018,b+.018).map(d=>pt(d,t,.0015))),deep,satin,[.7,.7,0]);
    face(K(pick(8,5,3,1),0,1).map(t=>K(pick(10,6,3,1),a,b).map(d=>pt(d,t,.010*(hi?1:.6)+(hi?.016*Math.sin(Math.PI*t)*Math.sin(Math.PI*(d-a)/(b-a))**.5:0)))),[.60,.61,.63],C(.20,.92,.50),[.7,.7,0]);
    if(close)for(const q of [.12,.88])face([-.006,.006].map(e=>K(7,a+.02,b-.02).map(d=>pt(d,q+e,.0125+.016*Math.sin(Math.PI*q)*Math.sin(Math.PI*(d-a)/(b-a))**.5))),shade,satin,[.7,.7,0]);
    if(hi)for(const [f,n] of [[t=>[mix(a,b,t),0],U],[t=>[mix(a,b,t),1],D],[t=>[a,t],F],[t=>[b,t],B]])face([0,.010].map(l=>K(5,0,1).map(t=>pt(...f(t),l))),...bright,n);}
   // seams: round the glass, over the nose
   if(hi)rod(K(pick(6,4,3,2),.012,G0-.02).map(d=>{const p=[0,TOP(d)-.001,d];return p;}),.004,shut,satin,4);
   if(hi)rod(K(pick(30,18,10,5),0,1).map(t=>{const d=mix(G0+.004,G1,t),u=cut(d);return [u*W(d),roof(d,u)-.002,d];}),.0060,deep,satin,5);
  });
  // the wall of the cockpit's hole
  twin(()=>face([0,.10,.40].map(h=>K(pick(26,14,8,4),G0+.01,G1).map(d=>z([Math.max(.002,kite(d)-.004-h*.05),roof(d,cut(d))-h*unit((d-G0)/.35),d]))),shut,PAINT,N));
  twin(()=>face([0,1].map(k=>K(5,0,1).map(t=>z([t*.402,k?.48:hump(G1,t*cut(G1-.001))-.002,G1]))),shut,PAINT,F));
  for(const [r,d,x] of [[G.rF,A,.80],[G.rR,Z,.80]])rod([[-x,r,d],[x,r,d]],.034,coal,gloss,pick(12,8,5,4));
  drum([0,G.rR,Z],'z',[[.0005,-.16],[.110,-.12],[.140,-.02],[.110,.07],[.0005,.13]],coal,gloss,pick(20,12,7,5));
  face([.80,2.4,3.9].map(d=>[-1,0,1].map(s=>z([s*.56,.262,d]))),ink,satin,D);
  if(hi)for(const s of [-1,1])for(let j=0;j<(close?9:4);j++)g.box(s*.26,.226,dz(4.00-j*(close?.035:.08)),.30,.010,.016,ink,satin);

  // ==== two pipes in the mouth of the tail ====
  if(hi)form(0,[[4.180,.70,.545,.780],[4.336,.70,.545,.780]],deep,satin,{e:6,seg:22});
  twin(()=>{drum([.205,.670,4.300],'z',hi?[[.074,-.08],[.074,.030],[.088,.036],[.092,.060],[.088,.080],[.066,.084],[.060,.030],[.0005,.028]]:[[.080,-.08],[.090,.080],[.0005,.05]],...chrome,pick(28,16,10,6));if(hi)drum([.205,.670,4.300],'z',[[.056,.034],[.0005,.040]],ruby,LIGHT,pick(18,12,8,5));
   if(hi){const p=at(4.02,.72,.010);form(p[0],[[3.985,.10,.700,.735],[3.995,.13,.692,.742],[4.085,.13,.690,.740],[4.10,.10,.698,.732]],ruby,LIGHT,{e:4,seg:12});}});
  if(hi)rod([[-.14,.670,4.340],[.14,.670,4.340]],.040,...chrome,pick(12,8,6,4));

  // ==== the rocket on its pylon ====
  {const e=2.2,n=pick(44,26,14,8),ell=(d,w,h,y)=>range(n,t=>{const a=t*4*Math.PI/2,c=Math.cos(a),s=Math.sin(a);return z([w/2*Math.sign(c)*Math.abs(c)**(2/e),y+h/2*Math.sign(s)*Math.abs(s)**(2/e),d]);});
   const wide=flow([[2.050,.560],[2.35,.618],[2.80,.654],[3.20,.640],[3.70,.560],[4.05,.470],[4.290,.405]]),tall=flow([[2.050,.262],[2.35,.298],[2.80,.324],[3.30,.326],[3.80,.300],[4.290,.250]]),Y=1.326;
   const ds=K(pick(22,12,7,4),2.050,4.290),run=ds.map(d=>ell(d,wide(d),tall(d),Y));
   // (face wants one direction for a whole net, so the shell is laid in two halves)
   const half=(net,k0,k1,c,m,dir)=>face(net.map(r=>r.slice(k0,k1+1)),c,m,dir),mid=n/2,shell=(net,c,m,s=1)=>{half(net,0,mid,c,m,[0,s,0]);half(net,mid,n,c,m,[0,-s,0]);};
   shell(run,...bright);
   // its mouth: a thick lip, a bright bowl with a small spike; its nozzle: a stepped ring with a round throat
   const ring=(d,k)=>ell(d,wide(d)*k-.0,tall(d)*k,Y);
   face([ring(2.050,1),ring(2.034,.985),ring(2.030,.94),ring(2.040,.88)],...bright,F);face([ring(2.040,.88),ring(2.110,.80),ring(2.170,.55),ring(2.185,.02)].filter((_,i)=>hi||i!==1),...alloy,F);
   face([ring(4.290,1),ring(4.304,.96),ring(4.300,.86),ring(4.270,.80)].filter((_,i)=>hi||i%3!==1),...bright,B);face([ring(4.270,.80),ring(4.262,.02)],...alloy,B);
   if(hi){drum([0,Y,2.150],'z',[[.022,.05],[.018,-.030],[.0005,-.060]],...bright,pick(16,10,6,4));drum([0,Y,4.262],'z',[[.082,-.01],[.082,.022],[.070,.030],[.064,.010],[.0005,.004]],...bright,pick(26,16,8,5));drum([0,Y,4.262],'z',[[.058,.012],[.0005,.016]],ruby,LIGHT,pick(18,12,8,5));}
   // two seams round it, a rib along each side
   if(close)for(const d of [2.62,3.62])shell([-.006,0,.006].map((o,i)=>ell(d+o,wide(d)+(i===1?-.004:.001),tall(d)+(i===1?-.004:.001),Y)),deep,satin);
   // the pylon grows out of the back of the car
   const py=(d0,d1,w,y,m)=>range(m,t=>{const a=t*4*Math.PI/2;return z([w/2*Math.cos(a),y,(d0+d1)/2+(d1-d0)/2*Math.sin(a)]);}),m=pick(30,18,10,6),L=[[2.560,3.560,.420,1.052],[2.640,3.490,.330,1.092],[2.670,3.460,.290,1.130],[2.660,3.470,.300,1.180],[2.700,3.440,.250,1.215]].map(([a,b,w,y])=>py(a,b,w,y,m));
   for(const [a,b,dir] of [[0,m/2|0,B],[m/2|0,m,F]])face(L.map(r=>r.slice(a,b+1)),...P,dir);
   if(hi){const q=py(2.655,3.475,.306,1.150,m),r=py(2.650,3.480,.312,1.158,m);for(const [a,b,dir] of [[0,m/2|0,B],[m/2|0,m,F]])face([q,r].map(l=>l.slice(a,b+1)),...bright,dir);}}

  // ==== inside: a ribbed deck of dials under the front of the glass, one deep seat between two consoles ====
  face([.80,1.3,G1].map(d=>[-1,0,1].map(s=>z([s*(Math.min(kite(d),.60)+.02),.470,d]))),shade,hide,U);
  twin(()=>{const ds=K(pick(8,5,3,2),G0+.05,.93);face(K(pick(6,4,2,1),0,1).map(t=>ds.map(d=>z([t*Math.max(.01,kite(d)-.010),mix(.640,.700,(d-G0)/.6)+.10*smooth((d-.4)/.5)*(1-t*t*.3)-.02,d]))),...P,U);
   face([.85,.47].map(y=>[0,.56].map(x=>z([x,y,.930]))),pale,hide,B);
   if(hi)for(const [x,d] of [[.10,.62],[.26,.72],[.10,.80],[.40,.82]])drum([x,.70+.10*smooth((d-.4)/.5),d],'y',[[.040,-.05],[.040,.020],[.030,.024],[.026,.010],[.0005,.010]],...(x<.2?chrome:bright),pick(18,12,7,5));
   if(hi)for(const d of [.70,.86])rod([[.02,.72+.08*smooth((d-.4)/.5),d],[.30,.71+.08*smooth((d-.4)/.5),d]],.010,...P,5);
   // consoles
   form(.320,[[.960,.12,.47,.720],[.985,.15,.46,.760],[1.560,.15,.46,.720],[1.600,.12,.47,.690]],pale,hide,{e:6,seg:18});
   if(hi)for(let j=0;j<4;j++){const d=1.05+j*.10;g.box(.320,.770-j*.007,dz(d),.070,.014,.050,j%2?ink:ruby,satin);}
   if(hi)rod([[.290,.760,1.44],[.285,.830,1.42]],.008,...chrome,6);});
  form(0,[[1.080,.36,.470,.600],[1.110,.42,.460,.640],[1.420,.42,.460,.590],[1.450,.38,.470,.580]],pale,hide,{e:7,seg:20});
  {const lean=y=>1.420+.34*(y-.55)/.40;for(const [o,f] of [[-.050,true],[.060,false]])face([0,.12,.45,.80,1].map(t=>K(pick(8,6,4,2),-1,1).map(k=>{const y=mix(.550,.950,t),e=(1-Math.abs(k)**8)*(1-Math.abs(2*t-1)**7);return z([k*.205,y,lean(y)+.01+(o-.01)*e]);})),pale,hide,f?F:B);
   if(close)for(const x of [-.10,-.033,.033,.10])rod([[x,.62,lean(.62)-.050],[x,.76,lean(.76)-.052],[x,.90,lean(.90)-.048]],.009,shade,hide,6);
   form(0,[[1.730,.18,.900,.985],[1.745,.22,.890,1.000],[1.790,.22,.890,1.005],[1.805,.18,.90,.990]],pale,hide,{e:5,seg:16});}
  {const o=[0,.800,1.060],ax=[0,.42,.907],to=turned(z(o),ax),v=g.n,r0=.130;
   spin(g,(r,_,a)=>to(r0+.010*Math.cos(r*2*Math.PI),.010*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,10,7),ink,gloss);
   if(hi)for(let j=0;j<3;j++){const a=j*2*Math.PI/3+Math.PI/2;g.tube([to(.012,-.010,a),to(r0,0,a)],.007,.007,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const j=i*17;g.v[j+13]=o[0];g.v[j+14]=o[1];g.v[j+15]=dz(o[2]);g.v[j+16]=3;}
   rod([[0,.795,1.050],[0,.730,.930]],.016,...chrome,pick(8,6,4,4));}

  const mark=g.n;
  // ==== the glass, in a painted rim ====
  {const pane=(d,t,l)=>{const u=cut(d)*t*.985,e=.012,s=Math.hypot(1,(TOP(d+e)-TOP(d-e))/(2*e));return z([u*W(d),hump(d,u)+.004+l,d-l*(TOP(d+e)-TOP(d-e))/(2*e)/s]);};
   const ds=[...new Set([...K(pick(24,15,8,4),G0+.006,G1-.004),.79,.845,.895,.94])].sort((a,b)=>a-b),ts=K(pick(14,9,5,3),0,1);
   twin(()=>{face(ts.map(t=>ds.map(d=>pane(d,t,0))),glass,GLASS,[.2,1,-.4]);
    if(close)face(ts.filter((_,i)=>i%2===0).map(t=>ds.map(d=>pane(d,t,-.012))),glass,GLASS,[-.2,-1,.4]);
    const un=p=>[p[0],p[1],p[2]-dz(0)],loop=K(pick(40,24,12,6),0,1).map(t=>un(pane(mix(G0+.004,G1-.004,t**1.25),1,.002)));
    rod(loop,.0125,...P,pick(9,7,5,4));if(hi)rod(loop.map(p=>[Math.max(0,p[0]-.014),p[1]-.012,p[2]+.004]),.0080,ink,satin,pick(7,5,4,4));
    rod(K(pick(6,4,2,1),0,1).map(t=>un(pane(G1-.004,t,.002))),.0140,...P,pick(9,7,5,4));
    if(hi)form(.150,[[1.800,.040,1.020,1.048],[1.812,.052,1.012,1.052],[1.880,.052,1.012,1.056],[1.890,.040,1.02,1.050]],...chrome,{e:4,seg:14});});
   // the small blue block behind the pilot's head
   if(hi)form(0,[[1.760,.150,1.062,1.086],[1.772,.180,1.058,1.094],[1.832,.180,1.056,1.092],[1.844,.150,1.058,1.082]],[.05,.26,.42],enamel,{e:5,seg:18});}
  ctx.frame=[mark,g.n];
  glazed('#c9d6dc')(ctx,kit); // (clear plastic)
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.048,.0010],[R-.050,.0060],[R-.070,.0060],[R-.072,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers10n(){
 return {
 // The glass tips up about its back edge.
 rocketbye({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10N,wheels:WHEELS10N,features:features10n,openers:openers10n};
