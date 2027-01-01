// Three show and record cars of the 100% series, each like nothing else: the tank of an aeroplane's wing on four thin wheels, Jeffries' ray with its
// glass bubble, and Roth's Outlaw. Drawn from photographs of the castings; no scans, no third-party meshes, no makers' marks.
import {donorPack} from './road100-donor.js?v=3';
import {bare,steers} from './road100-bare.js?v=1';
import {v8,slab,coil} from './road100-engine.js?v=1';
import {mix,unit,smooth} from './road100-trim.js?v=1';

const helm=(t,o,ax,r,w=.010,c=[t.ink,t.gloss])=>{const {ctx,spin,turned,z,pick,chrome}=t,{g}=ctx,at=turned(z(o),ax),v=g.n;spin(g,(q,l,a)=>at(q,l,a),Array.from({length:pick(7,5,4,4)+1},(_,i,)=>{const a=i/pick(7,5,4,4)*2*Math.PI;return [r+w*Math.cos(a),w*Math.sin(a)];}),pick(30,20,12,8),...c);
 for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.012,-.008,a),at(r,0,a)],.006,.006,{sides:pick(6,5,4,4),c:chrome[0],m:chrome[1],up:[0,1,0]});}spin(g,at,[[.026,-.010],[.024,.004],[.0005,.008]],pick(12,9,6,5),...c);const p=z(o);steers(g,v,[p[0],p[1],p[2]]);};

// ==== the lakester: two halves of a drop tank on a tube frame, a low clear cowl open behind the driver's head ====
const TA=.760,TZ=TA+2.830;
const tank=white=>bare('tank'+white,{front:TA,length:3.780,seat:1.760,cabin:[1.150,2.300],central:true},t=>{
 const {ctx,kit,rod,drum,form,face,z,flat,pick,K,lin,hull,P,bright,chrome,ink,satin,gloss,hide,plain,coal}=t,{g,hi,close,far,twin}=ctx;
 const top=[[0,.575],[.040,.622],[.120,.660],[.300,.712],[.600,.782],[1.000,.880],[1.300,.950],[1.560,1.000],[1.800,1.030],[2.050,1.030],[2.350,.990],[2.700,.915],[3.050,.830],[3.400,.752],[3.700,.690],[3.780,.660]],
  low=[[0,.480],[.040,.425],[.120,.372],[.300,.318],[.600,.292],[1.000,.258],[1.300,.246],[1.560,.242],[1.800,.244],[2.050,.252],[2.350,.274],[2.700,.318],[3.050,.382],[3.400,.460],[3.700,.548],[3.780,.590]],
  wide=[.040,.150,.235,.318,.352,.424,.452,.464,.462,.448,.410,.342,.258,.166,.074,.022],belt=[.530,.535,.540,.545,.550,.556,.560,.562,.564,.568,.574,.584,.596,.608,.620,.625];
 // (its section: nearly round, with the flange that joins the two halves at the widest place)
 const a=n=>[0,.17,.34,.50,.66,.80,.90,1].map(u=>u*Math.PI/2).map(q=>[Math.sin(q),Math.cos(q)]),secs=top.map(([d,y],i)=>{const w=wide[i],b=belt[i],l=low[i][1],p=2/2.25,A=a();return [d,...A.map(([s,c])=>[w*s**p,b+(y-b)*c**p]),...A.toReversed().slice(1).map(([s,c])=>[w*s**p,b-(b-l)*c**p])];});
 const {at,raw}=hull(secs),[h0,h1]=[1.420,1.830],hk=.135,D=pick(44,28,16,7),S=pick(20,13,8,5),ds=(a,b)=>K(Math.max(1,Math.round(D*(b-a)/3.78)),a,b);
 const nose=[0,.010,.022,.040,.070,.110,.160];
 twin(()=>{const skin=(l,k0)=>face(l.map(d=>K(S,k0,1).map(s=>at(d,s))),...P,[1,.12,0]);skin([...(hi?nose:[0,.06]),...ds(.220,h0)],0);skin(ds(h1,3.780),0);skin(ds(h0,h1),hk);
  // the edge of the cockpit
  if(hi)rod([[h0,0],[h0,hk*.6],[h0+.020,hk*.94],[h0+.07,hk],...K(4,h0+.12,h1-.06).map(d=>[d,hk]),[h1-.015,hk*.9],[h1,hk*.55],[h1,0]].map(([d,s])=>flat(at(d,s,.002))),.012,...P,pick(7,5,4,4));
  // the flange along the seam, the joints between nose, bonnet and tail
  if(!far)rod([...(hi?[0,.012,.030,.060,.110,.170]:[0,.10]),...ds(.240,3.720)].map(d=>flat(at(d,.5,.003))),.0135,...P,pick(6,5,4,4));
  if(close){for(const d of [1.900,2.960])rod(K(10,.02,.49).map(s=>flat(at(d,s,.0004))),.0036,ink,satin,4);rod(K(10,1.900,2.960).map(d=>flat(at(d,.300,.0004))),.0034,ink,satin,4);
   for(let j=0;j<11;j++)for(const [d0,s0] of [[1.960+j*.040,.415],[2.540+j*.038,.415]])rod([flat(at(d0,s0,.003)),flat(at(d0,s0+.055,.004))],.0060,...P,4);}
  // a blister on the belly with a short pipe in its end
  if(!far)g.loft([[1.980,.02,.02],[2.060,.090,.075],[2.250,.130,.105],[2.450,.120,.095],[2.520,.080,.070]].map(([d,w,h])=>({x:.330,z:z([0,0,d])[2],w,bot:.345-h/2,top:.345+h/2,e:2.3})),{seg:pick(16,10,7,5),sub:pick(3,2,1,1),c:P[0],m:P[1]});
  if(hi)drum([.330,.345,2.520],'z',[[.030,-.02],[.030,.045],[.024,.045],[.0005,.015]],...bright,pick(14,10,6,4));
  // the front axle: a tube, a second one below it, and plates between them pierced with round holes
  rod([[.160,.372,TA],[.700,.300,TA]],.034,...bright,pick(12,8,6,4));rod([[.180,.292,TA-.020],[.620,.262,TA-.020]],.024,...bright,pick(10,7,5,4));
  if(hi){g.loft([[TA-.050,.300,.050],[TA+.020,.300,.050]].map(([d,w,h])=>({x:.440,z:z([0,0,d])[2],w,bot:.330-h,top:.330+h,e:7})),{seg:10,sub:1,c:bright[0],m:bright[1]});for(let j=0;j<(close?4:2);j++)drum([.330+j*(close?.072:.18),.330,TA-.052],'z',[[.022,-.004],[.020,.001],[.0005,.002]],[.004,.005,.007],satin,pick(12,8,6,4));}
  drum([.690,.300,TA],'x',[[.0005,-.05],[.036,-.045],[.046,-.020],[.046,.010],[.030,.016],[.030,.070],[.0005,.072]],...bright,pick(18,12,7,5));
  // the arm that runs back from it, flat, with three long holes; a drop link and a lever
  if(!far){const b=(x0,x1,d0,d1,y)=>face([[x0,d0],[x1,d1]].map(([x,d])=>[y-.036,y-.030,y+.030,y+.036].map((v,i)=>z([x+(i%3?.012:0),v,d]))),...bright,[1,0,0]);b(.560,.440,TA+.03,1.520,.350);rod([[.560,.386,TA+.03],[.440,.386,1.520]],.013,...bright,pick(7,5,4,4));rod([[.560,.314,TA+.03],[.440,.314,1.520]],.013,...bright,pick(7,5,4,4));
   if(close)for(const u of [.30,.50,.70])rod([-.05,.05].map(q=>[mix(.560,.440,u+q)+.014,.350,mix(TA+.03,1.520,u+q)]),.017,[.004,.005,.007],satin,6);drum([.440,.350,1.530],'x',[[.0005,-.02],[.034,-.018],[.034,.020],[.0005,.024]],...bright,pick(12,8,6,4));}
  if(hi){rod([[.300,.560,TA+.13],[.480,.520,TA+.10],[.560,.400,TA+.04]],.020,...bright,pick(9,7,5,4));rod([[.330,.500,TA-.02],[.420,.440,TA-.04],[.540,.360,TA-.05]],.016,...bright,pick(8,6,5,4));}
  // the rear axle: a fat tube each side, a rib below it, a flange at the wheel
  rod([[.080,.480,TZ],[.300,.430,TZ],[.600,.336,TZ]],.052,...bright,pick(14,10,6,4));if(hi)rod([[.120,.390,TZ+.01],[.580,.276,TZ+.01]],.020,...bright,pick(8,6,4,4));if(close)for(const x of [.260,.400])drum([x,mix(.440,.350,(x-.25)/.35)-.045,TZ+.030],'z',[[.018,-.03],[.018,.018],[.0005,.022]],...bright,9);
  drum([.600,.336,TZ],'x',[[.0005,-.03],[.080,-.028],[.090,-.015],[.090,.010],[.040,.016],[.040,.080],[.0005,.082]],...bright,pick(20,12,7,5));
  if(!far)rod([[.300,.450,2.560],[.420,.440,2.720],[.500,.420,TZ-.12]],.024,...bright,pick(10,7,5,4));});
 // the post at the very end
 rod([[0,.800,3.735],[0,.620,3.790],[0,.545,3.785]],.020,...bright,pick(10,8,5,4));
 // inside: a dark tub, a brown pad behind the head, a small wheel
 if(!far){const n=pick(8,5,3,2),q=pick(8,5,3,2);face(K(n,h0-.01,h1+.01).map(d=>K(q,-1,1).map(u=>{const p=raw(d,hk);return z([u*p[0],p[1]-.300*Math.sqrt(Math.max(0,1-u*u)),d]);})),ink,plain,[0,1,0]);
  const brown=[lin('#8a4a26'),hide];form(0,[[1.690,.280,.800,1.060],[1.720,.340,.780,1.120],[1.800,.340,.800,1.125],[1.860,.260,.840,1.070]],...brown,{e:3,seg:20});form(0,[[1.480,.340,.640,.730],[1.500,.400,.630,.750],[1.740,.400,.640,.740],[1.760,.340,.650,.720]],...brown,{e:4,seg:16});
  if(close)for(const x of [-.07,0,.07])rod([[x,.86,1.692],[x,1.10,1.712]],.005,brown[0].map(v=>v*.5),hide,4);}
 helm(t,[0,.965,1.500],[0,.36,.93],.085,.0085);if(!far)rod([[0,.960,1.490],[0,.860,1.300]],.010,coal,gloss,6);
 // the cowl of clear plastic: a wedge that rises from the bonnet and ends over the driver's head
 {const c0=1.080,c1=1.790,W=v=>.232*unit(v*1.02)**.55,H=v=>.265*Math.sin(Math.min(1,v*1.02)*Math.PI*.44)**.95,pt=(u,v)=>{const d=mix(c0,c1,v),a=u*Math.PI/2,x=W(v)*Math.sin(a),b=raw(d,0)[1]-.055*(x/.3)**2-.012;return z([x,b+H(v)*Math.max(0,Math.cos(a))**.9,d+.05*Math.abs(u)**2*v]);},n=pick(24,18,10,5),m=pick(16,13,7,4);
  const l=K(n,-1,1),e=K(m,.02,1);twin(()=>face(e.map(v=>K(n>>1,0,1).map(u=>pt(u,v))),kit.glass,kit.GLASS,[.6,1,-.5]));void l;
  if(hi){const s=[...K(12,-1,1)].map(u=>flat(pt(u,1)));rod(s,.0045,[.80,.82,.84],kit.LENS,5);twin(()=>rod(K(8,.04,1).map(v=>flat(pt(1,v))),.0045,[.80,.82,.84],kit.LENS,5));}}
 void chrome;},{ribs:[.42],count:5,tone:'#e6e7e6',cap:'#c9cccd',width:.03,lip:.010,polished:true,twist:0,dish:.008});

// ==== the ray: a split nose, humps over the front wheels, an engine sunk in the bonnet, a glass bubble on the right-hand side, a wide tail that falls between the wheels ====
const RA=1.200,RZ=RA+2.280;
const ray=bare('ray',{front:RA,length:4.290,seat:2.980,cabin:[2.420,3.420]},t=>{
 const {ctx,kit,rod,drum,form,face,z,flat,pick,K,lin,hull,P,bright,ink,satin,gloss,hide,plain,coal}=t,{g,hi,close,far,twin}=ctx,I=[ink,satin];
 const secs=[
  [0,[0,.470],[.030,.470],[.052,.505],[.100,.508],[.128,.480],[.112,.448],[.050,.440],[0,.440]],
  [.12,[0,.500],[.034,.502],[.062,.542],[.128,.542],[.166,.500],[.146,.440],[.070,.424],[0,.422]],
  [.35,[0,.566],[.042,.570],[.085,.600],[.170,.594],[.232,.538],[.200,.440],[.100,.396],[0,.392]],
  [.70,[0,.662],[.060,.666],[.130,.682],[.260,.672],[.372,.585],[.330,.440],[.170,.355],[0,.350]],
  [1.00,[0,.728],[.080,.732],[.180,.738],[.360,.782],[.492,.725],[.400,.530],[.220,.340],[0,.320]],
  [1.20,[0,.758],[.090,.760],[.200,.764],[.390,.822],[.530,.770],[.430,.590],[.250,.330],[0,.300]],
  [1.45,[0,.782],[.090,.783],[.200,.785],[.390,.815],[.545,.745],[.460,.560],[.300,.312],[0,.290]],
  [1.75,[0,.800],[.090,.800],[.200,.800],[.380,.788],[.545,.680],[.530,.470],[.420,.300],[0,.280]],
  [2.20,[0,.826],[.100,.826],[.210,.822],[.390,.795],[.555,.660],[.545,.450],[.420,.290],[0,.270]],
  [2.60,[0,.885],[.110,.884],[.230,.874],[.410,.838],[.568,.690],[.535,.470],[.420,.300],[0,.270]],
  [2.92,[0,.950],[.120,.948],[.260,.936],[.450,.896],[.595,.800],[.500,.640],[.360,.350],[0,.280]],
  [3.20,[0,1.000],[.130,.998],[.290,.986],[.490,.950],[.632,.885],[.455,.745],[.320,.370],[0,.300]],
  [3.50,[0,.992],[.130,.990],[.300,.980],[.510,.948],[.655,.890],[.430,.780],[.300,.420],[0,.330]],
  [3.80,[0,.900],[.120,.898],[.280,.890],[.470,.866],[.600,.825],[.390,.735],[.270,.470],[0,.380]],
  [4.05,[0,.770],[.100,.768],[.220,.762],[.360,.745],[.450,.718],[.310,.650],[.210,.490],[0,.430]],
  [4.22,[0,.650],[.075,.648],[.150,.643],[.225,.632],[.270,.612],[.205,.575],[.130,.500],[0,.470]],
  [4.29,[0,.570],[.050,.569],[.095,.566],[.135,.560],[.155,.550],[.120,.530],[.070,.510],[0,.500]]];
 const {at,raw}=hull(secs),D=pick(56,34,18,9),S=pick(28,18,10,7),ds=(a,b)=>K(Math.max(1,Math.round(D*(b-a)/4.29)),a,b),B0=2.400,B1=3.430;
 // the hole under the bubble: it closes on the middle line at both ends and reaches further out on the right
 const q=d=>{const u=(d-B0)/(B1-B0)*2-1;return Math.max(0,1-Math.abs(u)**2.4)**.5;},edge=(d,s)=>(s>0?.425:.200)*q(d),find=(d,x)=>{let a=0,b=.5;for(let k=0;k<22;k++){const m=(a+b)/2;if(raw(d,m)[0]<x)a=m;else b=m;}return a;};
 // the engine bay in the bonnet
 const E0=1.500,E1=1.980,ew=.215;
 for(const s of [-1,1]){const at2=(d,u,l=0)=>{const p=at(d,u,l);return [s*p[0],p[1],p[2]];},skin=(l,k)=>face(l.map(d=>K(S,k(d),1).map(u=>at2(d,u))),...P,[s,.2,0]),none=()=>0;
  skin([...(hi?[0,.015,.040,.080]:[0,.08]),...ds(.130,E0)],none);skin(ds(E0,E1),d=>find(d,ew));skin(ds(E1,B0),none);
  const O=[0,.012,.035,.07,.12,.19,.28,.39,.5,.61,.72,.81,.88,.93,.965,.988,1].filter((v,i)=>hi||i%4===0).map(v=>mix(B0,B1,v));skin(O,d=>find(d,edge(d,s)));skin(ds(B1,4.290),none);
  if(hi){rod(O.map(d=>flat(at2(d,find(d,edge(d,s)),.003))),.012,...P,pick(7,5,4,4));
   rod([[E0,0],...[E0,E1].map(d=>[d,ew]),[E1,0]].map(([d,x])=>flat(at2(d,x?find(d,x):0,.004))),.016,...bright,pick(7,5,4,4));}
  // (the walls of the bay, the well under the bubble)
  if(!far){face([E0,E1].map(d=>[0,.30].map(h=>{const p=raw(d,find(d,ew));return z([s*ew,p[1]-h,d]);})),...I,[-s,0,0]);for(const [d,f] of [[E0,1],[E1,-1]])face([0,ew].map(x=>[0,.30].map(h=>z([s*x,raw(d,find(d,x))[1]-h,d]))),...I,[0,0,f]);}
  if(!far)face(O.map(d=>K(pick(5,4,2,1),0,1).map(v=>{const x=edge(d,s)*Math.cos(v*Math.PI/2)**.6,y=raw(d,find(d,edge(d,s)))[1];return z([s*x,mix(y,mix(y,.345,q(d)),Math.sin(v*Math.PI/2)**.7),d]);})),...I,[-s,1,0]);
  // the glass
  face(O.map(d=>K(pick(16,11,6,3),0,1).map(u=>{const e=edge(d,s),y0=raw(d,find(d,e))[1]+.004,p=(d-B0)/(B1-B0),h=.215*Math.sin(Math.PI*p**1.15)**.75*(1-.25*p),c=raw(d,0)[1],w=q(d)?Math.min(1,Math.abs(s*e*u/q(d)-.1125)/.3125):1;return z([s*e*u,mix(c,y0,u)+Math.max(h,0)*Math.max(0,1-w**2.3)**.62,d]);})),kit.glass,kit.GLASS,[s*.6,1,0]);}
 // the floor, a black bucket and a small wheel to its left
 if(hi){const n=pick(16,13,3,1);face(K(n,2.46,3.34).map(d=>K(7,-1,1).map(u=>z([.10+u*.26*q(d),.338,d]))),...I,[0,1,0]);const pad=[lin('#202226'),hide];
  form(.120,[[2.700,.300,.560,.660],[2.740,.350,.540,.690],[3.020,.350,.550,.680],[3.060,.300,.580,.660]],...pad,{e:4,seg:16});form(.120,[[3.020,.300,.600,.960],[3.050,.350,.580,1.000],[3.130,.330,.600,1.015],[3.180,.260,.640,.980]],...pad,{e:4,seg:18});
  if(close)for(const x of [.03,.09,.15,.21])rod([[x,.66,3.008],[x,.82,3.012],[x,.96,3.028]],.007,...pad,5);rod([[.120,.850,2.700],[.120,.760,2.560]],.012,...bright,6);}
 if(!far)helm(t,[.120,.860,2.710],[0,.42,.90],.105,.010);
 // the spine down the tail with its lamps, on the line of the bubble
 {const l=K(pick(12,8,5,3),3.440,4.225),x=.085;face(l.map(d=>[-.052,-.044,-.030,.030,.044,.052].map((o,i)=>{const p=raw(d,find(d,x+o)),h=[-.006,.012,.018,.018,.012,-.006][i];return z([x+o,p[1]+h,d]);})),...P,[0,1,.2]);
  if(!far){form(x,[[4.195,.096,.560,.668],[4.262,.096,.548,.650]],...bright,{e:7,seg:14});for(const [a,b] of [[-1,1],[1,1],[-1,-1],[1,-1]])if(hi)drum([x+a*.022,.598+b*.023,4.262],'z',[[.0135,-.004],[.0125,.004],[.0005,.005]],[.62,.014,.012],kit.LIGHT,pick(10,8,5,4));else if(a>0)drum([x,.598+b*.02,4.262],'z',[[.018,-.004],[.0005,.005]],[.62,.014,.012],kit.LIGHT,5);}}
 // the engine: a plated block on the bay's floor, a manifold, eight throats in two rows
 form(0,[[1.530,.330,.560,.800],[1.545,.360,.540,.815],[1.935,.360,.540,.815],[1.950,.330,.560,.800]],...bright,{e:6,seg:18});
 twin(()=>{slab(t,[.135,.830],-.70,[.110,.060],[1.520,1.960],bright,{seg:12});form(.062,[[1.535,.070,.800,.900],[1.550,.090,.800,.915],[1.930,.090,.800,.915],[1.945,.070,.800,.900]],...bright,{e:5,seg:12});
  if(close)for(let j=0;j<9;j++)drum([.172,.838,1.555+j*.046],'x',[[.010,-.01],[.010,.006],[.0005,.008]],...bright,6);
  for(let j=0;j<(hi?4:2);j++){const d=hi?1.590+j*.102:1.64+j*.2;drum([.068,.900,d],'y',[[.030,-.02],[.030,.040],[.038,.048],[.038,.072],[.026,.080],[.026,.140],[.036,.150],[.040,.168],[.034,.176],[.024,.165],[.022,.10],[.0005,.095]],...bright,pick(18,12,7,5));if(close)rod([[.030,.955,d],[.110,.955,d]],.012,...bright,6);}
  // bright strips on the bonnet, before the engine and behind it
  if(hi)for(const [a,b,l] of [[1.150,1.480,[.030,.060,.090]],[2.000,2.340,[.035,.070,.105]]])for(const x of l)rod(K(5,a,b).map(d=>flat(at(d,find(d,x),.003))),.0085,...bright,pick(6,5,4,4));
  // side pipes: a flat ribbed box with a bent pipe before it and an oval mouth
  form(.560,[[1.700,.100,.335,.420],[1.730,.132,.315,.440],[2.330,.132,.315,.440],[2.360,.100,.335,.420]],...bright,{e:5,seg:16});if(close)for(const y of [.340,.365,.390,.415])rod([[.628,y,1.750],[.628,y,2.310]],.009,...bright,5);
  rod([[.420,.560,1.440],[.500,.450,1.500],[.550,.385,1.600],[.560,.378,1.720]],.036,...bright,pick(12,8,5,4));if(hi)drum([.570,.378,2.400],'x',[[.0005,.020],[.020,.022],[.026,.045],[.040,.050],[.052,.044],[.056,.020],[.052,-.02],[.0005,-.022]],...bright,pick(18,12,7,5));
  // the front axle, its pods; the ribbed drums inside the rear wheels
  rod([[.300,.480,RA],[.640,.330,RA]],.026,...bright,pick(10,7,5,4));if(hi)rod([[.300,.360,RA-.06],[.640,.290,RA-.02]],.018,...bright,pick(8,6,4,4));drum([.590,.300,RA],'x',[[.0005,-.05],[.110,-.045],[.125,-.030],[.125,.020],[.0005,.030]],...bright,pick(22,14,8,5));
  rod([[.200,.420,RZ],[.660,.335,RZ]],.040,...bright,pick(12,8,5,4));drum([.500,.350,RZ],'x',[[.0005,-.10],[.120,-.095],[.135,-.080],[.150,-.060],[.150,.040],[.175,.045],[.175,.062],[.0005,.066]],...bright,pick(28,18,9,6));
  if(close)for(let j=0;j<18;j++)for(const x of [.450,.480,.510])drum([x,.350+.150*Math.cos(j/9*Math.PI),RZ+.150*Math.sin(j/9*Math.PI)],'y',[[.008,-.004],[.0005,.007]],[.30,.31,.33],satin,4);
  // the gap below the deck, the joint of the nose
  if(close){rod(K(16,2.950,4.200).map(d=>flat(at(d,.655,.001))),.005,...I,4);rod(K(10,.180,.980).map(d=>flat(at(d,.760,.001))),.0034,...I,4);rod(K(9,.30,.80).map(s=>flat(at(2.400,s,.0004))),.0032,...I,4);}});
 // a bright blister with a lamp on the left flank
 if(hi){const p=raw(2.460,.46);form(-p[0]+.004,[[2.400,.012,p[1]-.012,p[1]+.012],[2.430,.034,p[1]-.034,p[1]+.030],[2.490,.034,p[1]-.034,p[1]+.030],[2.530,.012,p[1]-.012,p[1]+.012]],...bright,{e:2.4,seg:14});}
 void coal;void gloss;void plain;},{count:5,tone:'#d9dbdc',cap:'#e4e5e6',width:.030,lip:.020,polished:true,twist:0,dish:.034,holes:[.085,.020,1.2]});

// ==== the Outlaw: a tub that leans forward, a white shell behind the seat, a sheet of clear plastic, the nose alone on the frame before a bare engine ====
const OA=.420,OZ=OA+2.730;
const outlaw=bare('outlaw',{front:OA,length:3.880,seat:2.900,cabin:[1.950,3.400]},t=>{
 const {ctx,kit,rod,drum,form,face,z,flat,pick,K,lin,P,bright,ink,satin,gloss,hide,coal}=t,{hi,close,far,twin,g}=ctx,white=[lin('#efecf1'),kit.C(.30,.04,.25)],red=[lin('#c81f2b'),hide],I=[ink,satin];
 // stations round the tub from the middle of the firewall to the middle of the tail: at the top [x, d, y], at the foot [x, d, y], how far the shell rises above
 const T=[[0,1.790,1.060],[.250,1.790,1.060],[.400,1.795,1.055],[.468,1.835,1.045],[.495,1.950,1.020],[.525,2.300,.985],[.555,2.700,1.050],[.565,3.050,1.170],[.545,3.280,1.275],[.460,3.390,1.330],[.280,3.420,1.345],[0,3.425,1.345]],
  F=[[0,1.900,.470],[.230,1.900,.470],[.370,1.905,.468],[.436,1.945,.465],[.462,2.050,.460],[.490,2.380,.455],[.500,2.760,.490],[.485,3.140,.610],[.470,3.500,.650],[.420,3.660,.655],[.270,3.710,.655],[0,3.715,.655]],
  R=[0,0,0,0,0,.030,.080,.150,.225,.275,.295,.300],m=T.length-1,sm=(A,j)=>u=>{const i=Math.min(m-1,Math.floor(u)),f=u-i,p=k=>k<0?(j?A[-k][j]:-A[-k][j]):k>m?(j?A[2*m-k][j]:-A[2*m-k][j]):A[k][j],[a,b,c,e]=[p(i-1),p(i),p(i+1),p(i+2)];return .5*(2*b+(c-a)*f+(2*a-5*b+4*c-e)*f*f+(3*b-a-3*c+e)*f**3);},tf=[0,1,2].map(j=>sm(T,j)),ff=[0,1,2].map(j=>sm(F,j)),rise=u=>{const i=Math.min(m-1,Math.floor(u));return mix(R[i],R[i+1],u-i);};
 const skin=(u,v,l=0)=>{const A=tf.map(f=>f(u)),B=ff.map(f=>f(u)),back=smooth((u-7.5)/2),side=Math.max(0,1-Math.abs(u-6)/3.4),w=Math.sin(Math.PI*v);
   // (the tail falls straight, then kicks out to the bumper; the sides swell a little)
   const x=mix(A[0],B[0],mix(v,v**1.4,back))+(.030+l)*side*(l?1:w)+(l&&side<.05?0:0),d=mix(A[1],B[1],mix(v,v**2.6,back))+l*(u>8?1:u<3?-1:0);return z([x,mix(A[2],B[2],v),d]);};
 const V=pick(12,8,4,2),part=(a,b,n,dir)=>face(K(n,a,b).map(u=>K(V,0,1).map(v=>skin(u,v))),...P,dir);
 twin(()=>{part(0,2.6,pick(6,4,2,1),[0,0,-1]);part(2.6,8.4,pick(30,20,10,5),[1,0,0]);part(8.4,m,pick(12,8,4,2),[0,0,1]);
  // the roll over the edge, thin round the cowl in the body's colour, thick and white from the door on
  const U=(a,b,n)=>K(n,a,b),top=u=>{const p=tf.map(f=>f(u)),h=rise(u),k=smooth((u-6)/4);return [p[0]+.020*k,p[2]+h,p[1]+.060*k+h*.30];};
  if(hi)rod(U(0,4.2,pick(12,8,4,3)).map(u=>{const p=tf.map(f=>f(u));return [p[0],p[2]-.004,p[1]];}),.014,...P,pick(8,6,4,4));
  rod([...U(3.85,m,pick(34,22,10,6)).map(top).map((p,i)=>i?p:[p[0],p[1]-.015,p[2]]),[-.03,top(m)[1],top(m)[2]]],.046,...white,pick(14,9,6,4));
  // the shell: outside from the roll down to the paint, inside from the roll to the floor
  if(!far){face(U(4.0,m,pick(30,20,9,4)).map(u=>{const a=top(u),b=tf.map(f=>f(u));return K(pick(4,3,1,1),0,1).map(v=>z([mix(a[0]+.034,b[0]+.008,v),mix(a[1],b[2]-.015,v),mix(a[2]+.034*smooth((u-7)/3),b[1]+.010*smooth((u-7)/3),v)]));}),...white,[.8,0,.6]);
   face(U(4.0,m,pick(30,20,9,4)).map(u=>{const a=top(u);return K(pick(9,6,3,2),0,1).map(v=>{const k=smooth((u-7)/3),e=v**.8;const b=tf.map(f=>f(u)),y=mix(a[1],.560,e),q=smooth((b[2]+.10-y)/.10);return z([Math.max(0,a[0]-.036-.10*v**2*(a[0]>.2?1:0)),y,a[2]-.034*k-.50*k*v**1.3-.120*k*q*(1-v)]);});}),...white,[-.8,.3,-.6]);
   face(U(0,4.0,pick(8,6,3,2)).map(u=>[0,1].map(v=>{const p=tf.map(f=>f(u));return z([Math.max(0,p[0]-.020),mix(p[2]-.004,.560,v),p[1]+.035+.095*v]);})),...I,[-.4,0,.9]);
   face([1.880,2.950].map(d=>[0,.440].map(x=>z([x,.565,d]))),...I,[0,1,0]);}
  // the frame of bright rails, the axle at the front with its arms, the one behind
  rod([[.240,.440,.330],[.250,.420,.900],[.250,.400,1.800],[.270,.420,2.700],[.280,.500,3.250]],.034,...bright,pick(10,7,5,4));if(!far)rod([[0,.440,.330],[.240,.440,.330]],.026,...bright,pick(8,6,4,4));
  rod([[0,.330,OA],[.380,.325,OA],[.480,.357,OA],[.660,.357,OA]],.028,...bright,pick(12,8,5,4));rod([[.560,.350,OA+.03],[.330,.400,1.100]],.014,...bright,pick(7,5,4,4));if(hi){rod([[.560,.300,OA+.03],[.330,.350,1.080]],.012,...bright,5);rod([[0,.440,OA-.02],[.200,.420,OA-.01],[.420,.350,OA]],.020,...bright,pick(8,6,4,4));}
  if(hi){coil(t,[.330,.350,OA+.02],[.270,.640,OA+.14],.042,{turns:7});drum([.640,.357,OA],'x',[[.0005,-.05],[.090,-.045],[.100,-.030],[.100,.006],[.0005,.012]],...bright,pick(20,12,7,5));}
  rod([[0,.380,OZ],[.660,.380,OZ]],.046,...bright,pick(12,8,5,4));if(hi){drum([.610,.380,OZ],'x',[[.0005,-.05],[.110,-.045],[.120,-.030],[.120,.006],[.0005,.012]],...bright,pick(20,12,7,5));coil(t,[.480,.390,OZ-.06],[.400,.700,OZ-.02],.045,{turns:7});}
  // three pipes a side, one over the other, from the heads down and along the tub
  for(let j=0;j<(far?1:3);j++){const e=1.130+j*.170,y=.225+j*.088;rod([[.310,.560,e],[.430,.500,e+.020],[.540,y+.120,e+.150],[.585,y+.030,e+.290],[.590,y,e+.430],[.600,y+.012,2.540-j*.050],[.604,y+.018,2.660-j*.050]],far?.05:.036,...bright,pick(12,8,5,4));if(hi)drum([.604,y+.018,2.655-j*.050],'z',[[.036,-.03],[.043,-.022],[.043,.016],[.036,.022],[.030,.022],[.028,-.02],[.0005,-.022]],...bright,pick(14,10,6,4));}});
 // the engine and its six carburettors
 v8(t,{d:1.050,y:.560,k:.98,blower:false,scoop:'none',pipes:null,ribs:5});form(0,[[1.130,.230,.820,.890],[1.150,.260,.800,.910],[1.590,.260,.800,.910],[1.610,.230,.820,.890]],...bright,{e:5,seg:16});
 twin(()=>{for(let j=0;j<(far?1:3);j++)drum([.090,.900,far?1.37:1.200+j*.165],'y',[[.046,-.02],[.046,.050],[.034,.058],[.034,.090],[.046,.098],[.050,.150],[.044,.162],[.034,.160],[.030,.12],[.0005,.115]],...bright,pick(18,12,7,5));});
 // the nose: a tongue that stands up behind the axle and spreads forward into a wide lip
 {const N=pick(16,11,6,3),M=pick(9,6,4,2),C=[[0,1.035,1.225,.050],[.06,1.000,1.262,.105],[.14,.945,1.262,.132],[.28,.865,1.190,.122],[.45,.790,1.080,.140],[.62,.710,.985,.230],[.80,.610,.915,.360],[.93,.535,.870,.425],[1,.505,.835,.430]],c=j=>x=>{let i=0;while(i<C.length-2&&C[i+1][0]<x)i++;const [a,b]=[C[i],C[i+1]],f=(x-a[0])/(b[0]-a[0]),s=k=>k<1?(C[1][j]-C[0][j])/(C[1][0]-C[0][0]):k>C.length-2?(C[k][j]-C[k-1][j])/(C[k][0]-C[k-1][0]):(C[k+1][j]-C[k-1][j])/(C[k+1][0]-C[k-1][0]),h=b[0]-a[0];return a[j]*(2*f**3-3*f*f+1)+s(i)*h*(f**3-2*f*f+f)+b[j]*(3*f*f-2*f**3)+s(i+1)*h*(f**3-f*f);},fd=c(1),fy=c(2),fw=c(3);
  const pt=(v,u,k=0)=>{const w=fw(v),e=smooth((v-.4)/.6);return z([w*u,fy(v)-w*(.26+.20*e)*u**2.4-k*(1-.7*u),fd(v)+w*(.10+.38*e)*u*u+k*.6]);};
  twin(()=>{face(K(N,0,1).map(v=>K(M,0,1).map(u=>pt(v,u))),...P,[.1,.7,-.7]);face(K(N,0,1).map(v=>K(M,0,1).map(u=>pt(v,u,.055))),...P,[0,-.7,.7]);face(K(N,0,1).map(v=>[0,.055].map(k=>pt(v,1,k*1.0001))),...P,[1,0,0]);face(K(M,0,1).map(u=>[0,.055].map(k=>pt(1,u,k))),...P,[0,0,-1]);
   if(hi)rod([...K(N,0,1).map(v=>pt(v,1,.022)),...K(M,1,0).map(u=>pt(1,u,.022))].map(flat),.020,...P,pick(8,6,4,4));
   // two round lamps a side in pods under the lip
   if(!far)for(const [x,y,d,s] of [[.300,.700,.640,.080],[.215,.610,.690,.062]]){drum([x,y,d],'z',[[s*.80,-.004],[s,.012],[s*1.08,.050],[s*.95,.130],[s*.55,.200],[.0005,.220]],...P,pick(20,12,7,5));if(hi){drum([x,y,d],'z',[[s*.86,.004],[s*.84,-.010],[s*.74,-.012],[s*.72,.004]],...bright,pick(20,12,7,5));drum([x,y,d],'z',[[s*.73,-.002],[s*.5,-.010],[.0005,-.014]],[.80,.82,.84],gloss,pick(18,12,7,5));}}});
  // the shell behind it, the bright grille below it
  form(0,[[.690,.300,.560,.850],[.720,.360,.520,.930],[.800,.350,.520,1.050],[.900,.290,.520,1.170],[.985,.240,.520,1.235],[1.025,.200,.560,1.215]],...P,{e:3.4,seg:20});if(!far){form(0,[[.650,.270,.520,.780],[.705,.290,.500,.800]],...bright,{e:5,seg:16});if(close)for(let j=0;j<6;j++)rod([[-.120,.555+j*.040,.657],[.120,.555+j*.040,.657]],.0075,ink,satin,5);}}
 // the sheet of clear plastic: its two faces and its bright edge
 {const y0=1.030,y1=1.640,d0=1.905,d1=2.000,w=.455,n=pick(10,8,5,2),k=pick(8,6,4,2),f=(o,dir)=>face(K(k,0,1).map(v=>K(n,-1,1).map(u=>z([u*w,mix(y0,y1,v),mix(d0,d1,v)+o]))),kit.glass,kit.GLASS,dir);f(0,[0,.1,-1]);f(.034,[0,-.1,1]);
  if(hi)rod([[-w,y0,d0+.017],[-w,y1,d1+.017],[w,y1,d1+.017],[w,y0,d0+.017]],.0165,[.86,.84,.76],kit.C(.10,.0,.2),6);if(hi)twin(()=>rod([[w-.01,1.055,d0-.012],[w-.01,1.055,d0+.05]],.018,...bright,7));}
 // inside: a red seat of upright rolls whose heads step up and down, a cushion, a white wheel
 if(!far){const n=close?11:7;for(let j=0;j<n;j++){const u=(j-(n-1)/2)/((n-1)/2),x=u*.310,h=1.190+.150*(1-Math.abs(u))+.070*Math.cos(u*3*Math.PI),back=.05*u*u;rod([[x*.86,.720,2.830-back],[x*.92,.860,2.930-back],[x*.97,mix(.86,h,.55),3.060-back],[x,h,3.225-back]],hi?.041:.05,...red,pick(9,7,4,4));}
  form(0,[[2.440,.640,.580,.700],[2.480,.700,.570,.730],[2.840,.700,.570,.720],[2.880,.640,.580,.690]],...red,{e:4,seg:18});if(close)for(let j=-4;j<=4;j++)rod([[j*.075,.733,2.490],[j*.075,.726,2.830]],.007,red[0].map(v=>v*.55),hide,4);
  helm(t,[-.215,1.030,2.330],[0,.52,.85],.150,.0135,white);rod([[-.215,1.020,2.315],[-.215,.860,2.060]],.015,...bright,7);
  if(hi)twin(()=>drum([.330,.880,1.850],'z',[[.040,.0],[.040,.012],[.0005,.014]],...bright,12));}
 // the tail: an oval bumper that rings the lamps
 {const y=.715,d=3.830,n=pick(40,26,12,8),w=.400,h=.082,o=K(n,0,1).map(q=>{const a=q*2*Math.PI,p=v=>Math.sign(v)*Math.abs(v)**.62;return [w*p(Math.cos(a)),y+h*p(Math.sin(a)),d-.035*Math.abs(p(Math.cos(a)))**3];});rod(o,.023,...bright,pick(10,7,5,4));
  form(0,[[3.690,.700,.650,.780],[3.780,.700,.655,.775],[3.790,.660,.670,.760]],...P,{e:5,seg:18});twin(()=>{if(!far)rod([[.300,.560,3.560],[.300,.640,3.780]],.020,...bright,6);
   for(const [x,r,c,m] of [[.265,.050,[.62,.014,.012],kit.LIGHT],[.190,.050,[.62,.014,.012],kit.LIGHT],[.095,.036,[.80,.82,.84],gloss]])if(!far||r===.050){drum([x,y,3.790],'z',[[r,-.01],[r,.014],[r*.8,.020]],...bright,pick(16,10,6,4));drum([x,y,3.808],'z',[[r*.82,.0],[r*.5,.008],[.0005,.010]],c,m,pick(16,10,6,4));}});if(hi)drum([0,y,3.790],'z',[[.040,-.01],[.036,.020],[.0005,.024]],...bright,14);
  if(hi)twin(()=>rod([[0,1.185,3.442],[.147,1.185,3.440],[.147,1.036,3.452],[0,1.036,3.454]],.0085,...bright,6));}
 void g;void coal;},{count:3,holes:[.070,.008,1.0],wall:[.004,.098],dish:.030,width:.05,tone:'#dcdedd',front:{count:16,lace:true,wall:[.004,.040],width:.007,lip:.024,twist:0,dish:.008,polished:true,bright:true,cap:'#dbd9d5'}});

const one=(car,pack,key,wheel)=>({pack,car,wheel,cars:{[key]:{}}});
export const pack=donorPack([
 one('tank0',tank(0),'hundred-54520'),one('tank1',tank(1),'100-29215-belly'),one('ray',ray,'hundred-54536'),one('outlaw',outlaw,'100-54532'),
]);
