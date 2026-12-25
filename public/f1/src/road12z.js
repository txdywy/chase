// A show-winning roadster on a 1920s frame as the collector's replica of 2012 has it: a tub with a rolled, quilted edge, running
// boards that rise into flat-topped wings, an open V8 behind an upright shell. Its boot lid lifts (the casting's is fixed).
// From photographs of the casting, and published dimensions; no scans, third-party meshes or badges.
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

// Distances run back from the lamps. Hubs; the ends of the wings and of the deck; the last of the back tyres.
const A=.420,Z=2.960,TIP=.105,FIN=3.200,TAIL=3.095,END=3.300;
// The wings and running boards: how high their outer edge is, how deep its lip, where the flat top ends, where they meet the body.
const TOP=d=>flow([[TIP,.742],[.16,.764],[.30,.775],[.47,.766],[.57,.730],[.75,.622],[.95,.503],[1.10,.443],[1.20,.428],[2.34,.440],[2.44,.492],[2.53,.650],[2.63,.795],[2.76,.885],[2.92,.925],[FIN,.935]],d);
const LIP=d=>flow([[TIP,.040],[.60,.048],[1.02,.075],[1.20,.118],[2.32,.118],[2.52,.070],[2.80,.050],[FIN,.042]],d);
const FLAT=d=>flow([[TIP,.700],[.50,.690],[.80,.670],[1.10,.655],[2.36,.655],[2.60,.610],[2.85,.545],[FIN,.535]],d);
const MEET=d=>flow([[TIP,.625],[.30,.560],[.50,.470],[.70,.360],[.80,.305],[.90,.365],[1.00,.440],[1.10,.460],[2.36,.462],[2.70,.500],[FIN,.505]],d);
const RISE=d=>flow([[TIP,.752],[.30,.800],[.50,.812],[.80,.765],[1.00,.690],[1.20,.640],[2.20,.625],[2.45,.660],[2.70,.735],[2.85,.745],[FIN,.745]],d);
const SWELL=d=>smooth((d-.95)/.30)*(1-smooth((d-2.36)/.30)),EDGE=.845;
// The tub: the line of its top edge, how far back it reaches at each height, half its width.
const RIM=d=>flow([[1.00,1.122],[1.08,1.107],[1.55,1.115],[1.75,1.155],[2.00,1.235],[2.17,1.307]],d);
const BACK=y=>flow([[.60,2.000],[.75,2.095],[.92,2.165],[1.07,2.195],[1.20,2.192],[1.32,2.170]],y),WIDE=y=>mix(.462,.500,smooth((y-.60)/.45));
// The deck behind it, and the box of its lid.
const DECK=d=>flow([[2.00,.800],[2.30,.796],[TAIL,.756]],d),SIDE=d=>flow([[1.88,.450],[2.00,.470],[2.20,.496],[2.50,.505]],d),LID=[2.275,3.055,.312],HIGH=d=>flow([[2.27,.168],[2.60,.165],[3.06,.146]],d),PIN=[2.262,.972];

export const SHAPES12Z={
 hotheap:{
  // (the skin of the shared body is dropped again in features12z: every panel of this one is its own)
  front:A,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.06,
  shoulder:[.050,.045],sill:.250,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.10,.2,0,1],[.10,.2,0,1]],
  body:[[0,.700,.690,.460],[.80,.800,.790,.480],[1.60,.860,.850,.480],[2.60,.860,.850,.480],[END,.850,.840,.480]],
  nose:[[.34,.01],[.50,0],[.70,.004]],tail:[[.40,.10],[.60,.02],[.80,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.060,.45],top:[1.030,.45,1.440],bow:0,bare:true},a:1.040,b:1.080,c:2.10,d:2.20,base:.560,roof:.450,door:1.90,quarter:1.90,frit:.5},
  seat:1.760,trimming:['#e6e0cc','#cbc4ae'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.260),floor:()=>.260,
 },
};
export const WHEELS12Z={
 // the first redline wheel: five wedges in a bright face
 hotheap:{count:5,width:.0400,lip:.026,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf',
  front:{count:5,width:.0340,lip:.022,twist:0,caliper:'#1c1d20',dish:.010,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'}},
};

export function features12z(kit){
 const {C,GLASS,LIGHT,METAL,LENS,rubber,grille,enamel,tint,grid}=kit;
 const {shop,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.10),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const cream=[.72,.69,.60],shade=[.50,.47,.40],sky=[.085,.150,.175],bright=[[.78,.78,.79],plated],dull=[[.52,.53,.55],brushed],gold=[[.80,.56,.20],plated],scarlet=[.62,.014,.012];
 return {
 hotheap(ctx){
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

  // ==== the frame, axles, pipes ====
  twin(()=>{
   form(.395,[[.10,.055,.300,.385],[.13,.070,.290,.395],[2.95,.070,.290,.395],[TAIL-.02,.055,.300,.385]],coal,satin,{e:6,seg:8,sub:1});
   // four pipes a side, out from the engine, down and back under the running board
   if(hi)for(let j=0;j<4;j++){const d=.300+j*.110;limb([[.215,.640,d,.021],[.290,.600,d+.020,.022],[.350,.470,d+.100,.022],[.440,.325,.700+j*.055,.022],[.620,.272,.930+j*.070,.022],[.862,.262,1.130+j*.085,.022]],...bright,pick(12,7,5,4),pick(5,3,2,1));
    if(close)drum([.852,.2623,1.121+j*.085],'x',[[.0225,-.02],[.026,-.004],[.0255,.010],[.018,.010],[.016,-.02],[.0005,-.022]],...bright,pick(14,10,6,5));}
   for(const [d,y] of [[A,G.rF],[Z,G.rR]])if(hi)limb([[.40,.360,d+(d===A?.10:-.16),.020],[.46,y+.02,d+(d===A?.05:-.08),.020],[.52,y,d,.024]],...bright,pick(9,6,4,4),2);
  });
  rod([[-.76,G.rF,A],[.76,G.rF,A]],.030,...bright,pick(12,8,5,4));rod([[-.74,G.rR,Z],[.74,G.rR,Z]],.046,kit.grey,METAL,pick(12,8,5,4));drum([0,G.rR,Z-.02],'z',[[.0005,-.16],[.060,-.15],[.130,-.05],[.130,.05],[.0005,.10]],...bright,pick(20,12,7,5));
  crate([-.44,.44,.262,.300,.78,2.86],ink,satin);
  if(hi)rod([[0,.345,1.10],[0,.350,Z-.14]],.034,coal,gloss,pick(10,8,5,4));
  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.040,.0010],[q-.042,.0055],[q-.054,.0055],[q-.056,.0010]],[.66,.030,.016],enamel);}

  // ==== the skin: wings and running boards in one ribbon, from the tip of the front one to the tip of the back one ====
  const line=(a,b,n)=>K(n,a,b),join=(...l)=>l.flatMap((p,i)=>i?p.slice(1):p);
  const along=join(line(TIP,.44,pick(7,4,2,1)),line(.44,.62,pick(6,4,2,1)),line(.62,1.02,pick(6,4,2,1)),line(1.02,1.22,pick(6,4,2,1)),line(1.22,2.32,pick(5,3,1,1)),line(2.32,2.64,pick(12,8,4,3)),line(2.64,2.92,pick(7,4,2,1)),line(2.92,FIN,pick(4,2,1,1)));
  const round=pick(4,2,1,1),step=pick(9,6,3,2);
  // (from the hem of the lip up over its rolled edge, across the flat, up the swell to the body)
  const ribbon=(d,o=0)=>{const y=TOP(d),l=LIP(d),f=FLAT(d),m=MEET(d),h=RISE(d),b=SWELL(d),r=Math.min(.020,l*.45),e=EDGE-o;
   const roll=K(round,0,Math.PI/2).map(a=>[e-r+r*Math.cos(a),y-r+r*Math.sin(a)-o]);
   return [[e-.006,y-l+(o?.004:0)],[e,y-l+.008],...roll,[mix(e,f,.5),y+.003-o],[f,y+.002-o],...K(step,0,1).slice(1).map(t=>{const a=t*Math.PI/2,p=[mix(f,m,t),mix(y,h,t)],q=[f+(m-f)*(1-Math.cos(a)),y+(h-y)*Math.sin(a)];return [mix(p[0],q[0],b)-o*.6,mix(p[1],q[1],b)-o];})].map(([x,v])=>z([x,v,d]));};
  twin(()=>{
   const rows=along.map(d=>ribbon(d));face(rows,...P,[.6,1,0]);
   if(hi)face(along.map(d=>ribbon(d,.016)),ink,satin,[-.6,-1,0]);
   for(const [k,n,s] of [[0,F,-1],[rows.length-1,B,1]]){const r=rows[k],q=l=>r.map(([x,y,v],i)=>[x-.004*l,y-.010*l*(i>1?1:.2),v+s*(l<2?.007*l:.012)]);face([r,q(.5),q(1),q(2.4)],...P,n);}
   if(close){const w=[.735,.765,.795].map(x=>K(3,1.24,2.30).map(d=>[x,d]));for(const p of w)bead((x,d,l)=>z([x,TOP(d)+.0025+l,d]),p,.005,.005,...bright,U);} // (treads on the running board)
   // the drop from the front wing to the frame, the walls inside the back wheels
   face([0,1].map(t=>join(line(TIP+.02,.50,pick(5,3,2,1)),line(.50,.98,pick(6,4,2,1))).map(d=>z([MEET(d)-.012*t,mix(RISE(d),mix(RISE(d)-.10,.385,smooth((d-.35)/.45)),t),d]))),...P,I);
   if(hi)face([0,1].map(t=>K(6,TIP+.02,.98).map(d=>z([MEET(d)+.010,mix(RISE(d)-.02,mix(RISE(d)-.10,.385,smooth((d-.35)/.45)),t),d]))),ink,satin,O);
   face([.740,.560,.390].map((y,i)=>K(4,2.42,TAIL-.01).map(d=>z([[.503,.480,.440][i],y,d]))),ink,satin,O);
  });

  // ==== the cowl: narrow at the engine, as wide as the tub where the screen stands ====
  const COWL=d=>flow([[.795,.780],[.84,.880],[.90,1.000],[.94,1.055],[1.00,1.105],[1.06,1.122]],d),BROAD=d=>flow([[.795,.318],[.90,.392],[1.00,.462],[1.06,.470]],d);
  twin(()=>{
   const ds=join(line(.795,.90,pick(7,4,2,1)),line(.90,1.06,pick(7,4,2,1)));
   face(ds.map(d=>{const y=COWL(d),w=BROAD(d),r=Math.min(.035,(y-.64)*.3),W=w*mix(.86,1,smooth((d-.80)/.2));return [[0,y+.004],[W*.5,y+.003],[W-r,y],...K(round,0,Math.PI/2).slice(1).map(a=>[W-r+r*Math.sin(a),y-r+r*Math.cos(a)]),[w+.004,mix(y,.62,.6)],[w+.004,.560]].map(([x,v])=>z([x,v,d]));}),...P,[.3,1,-.6]);
   face([[.0,.790],[.0,.385]].map(([x,y])=>K(3,0,.265).map(v=>z([v,y,.800+(y<.5?.02:0)]))),...P,F);
   // the tub's side, round the corner and across its back
   const rnd=.30,plan=[...K(pick(9,6,3,2),0,.999).map(t=>[0,t]),...K(pick(16,10,5,3),0,Math.PI/2).map(a=>[1,a])];
   const wall=(q,y,o=0)=>{const R=BACK(y)-o,W=WIDE(y)-o,D=R-rnd;return q[0]?[W*Math.max(0,Math.cos(q[1]))**.42,D+rnd*Math.max(0,Math.sin(q[1]))**.42]:[mix(BROAD(1.02)-o,W,smooth(q[1]*2.4)),mix(1.02,D,q[1])];};
   const crest=(q,o=0)=>{let y=1.12;for(let i=0;i<6;i++)y=RIM(wall(q,y,o)[1]);return y;};
   face(K(pick(9,6,3,2),0,1).map(t=>plan.map(q=>{const y=mix(.600,crest(q),t),[x,d]=wall(q,y);return z([x,y,d]);})),...P,[.7,0,.6]);
   if(close)for(const [d0,d1] of [[1.200,1.760]]){const at=(x,y,l)=>z([wall([0,unit((x-1.02)/(BACK(y)-rnd-1.02))],y)[0]+l,y,x]);bead(at,[[d0,1.080],[d0+.015,.760],[d0+.050,.700],[d1-.06,.700],[d1,.760],[d1+.01,1.120]],.0028,.0016,...[shut,PAINT],O);bead(at,[[d1-.09,1.020],[d1-.02,1.022]],.008,.012,...bright,O);} // (the line of a door, its handle)

   // ==== the upholstery: buttoned walls, a fat pleated roll along the top edge ====
   const tuft=(u,v)=>{const p=Math.abs(((u+v)%1+1)%1-.5)*2,q=Math.abs(((u-v)%1+1)%1-.5)*2;return 1-.5*(p*p+q*q);},N=pick(84,40,9,5),inside=join(line(0,.999,Math.round(N*.45)).map(t=>[0,t]),[[1,0],...line(0,Math.PI/2,Math.round(N*.55)).map(a=>[1,a])]);
   const long=[0];inside.forEach((q,i)=>{if(i){const a=wall(inside[i-1],1),b=wall(q,1);long.push(long.at(-1)+Math.hypot(a[0]-b[0],a[1]-b[1]));}});
   face(K(pick(22,11,3,2),0,1).map(t=>inside.map((q,i)=>{const y=mix(.500,crest(q,.02)+.02,t),l=hi?.034*tuft(long[i]/.170+.5,y/.200)*(1-t**8):0,[x,d]=wall(q,Math.max(.62,y),.052+l-.03*(1-t)-.034*smooth((t-.86)/.14));return z([Math.max(0,x),y,d]);})),cream,hide,[-1,.2,-.6]);
   const run=inside.map((q,i)=>{const h=crest(q),k=smooth((h-1.10)/.21),[x,d]=wall(q,h,-.004),p=hero||close?.82+.24*Math.abs(Math.sin(long[i]/.105*Math.PI))**.6:1;return {x:q[0]&&q[1]>1.5707?0:x,d,h,r:[mix(.036,.062,k)*p,mix(.040,.070,k)*p]};});
   face(run.map((p,i)=>{const a=run[Math.max(0,i-1)],b=run[Math.min(run.length-1,i+1)],l=Math.hypot(b.x-a.x,b.d-a.d)||1,n=i===run.length-1?[0,1]:[(b.d-a.d)/l,-(b.x-a.x)/l];return range(pick(16,10,6,4),t=>{const w=t*2*Math.PI,s=Math.cos(w)*p.r[0]-.012;return z([Math.max(0,p.x+n[0]*s),p.h+p.r[1]*.62+Math.sin(w)*p.r[1],p.d+n[1]*s]);});}),cream,hide,[0,0,0]);
   if(hi)drum([run[0].x-.012,run[0].h+run[0].r[1]*.62,run[0].d],'z',[[.0005,-.012],[.024,-.010],[.036,.002]],cream,hide,pick(16,10,6,4));
  });
  crate([-.40,.40,.500,.520,1.00,2.06],ink,rubber);
  // the bench, buttoned like the walls; the dash with four dials; two pedals; a tall lever
  {const N=pick(40,20,6,3),M=pick(20,10,3,2),tuft=(u,v)=>{const p=Math.abs(((u+v)%1+1)%1-.5)*2,q=Math.abs(((u-v)%1+1)%1-.5)*2;return 1-.5*(p*p+q*q);},puff=(x,s)=>.030*(1-unit(Math.abs(x)/.42)**8)*(1-Math.abs(s*2-1)**6)+(hi?.032*tuft(x/.168,s*2.6):0);
   face(K(M,0,1).map(s=>K(N,-.42,.42).map(x=>z([x,.735+puff(x,s)-.03*s,mix(1.590,2.040,s)]))),cream,hide,U);face([.752,.52].map(y=>K(N,-.42,.42).map(x=>z([x,y,1.592+(y<.6?.03:0)]))),cream,hide,F);
   face(K(M,0,1).map(s=>K(N,-.42,.42).map(x=>{const p=puff(x,s);return z([x,mix(.700,1.260,s)+p*.3,mix(1.985,2.090,s)-p]);})),cream,hide,[0,.2,-1]);}
  form(0,[[1.055,.86,.930,1.085],[1.065,.90,.915,1.100],[1.100,.90,.915,1.100],[1.112,.86,.930,1.085]],...P,{e:6,seg:18});
  if(close)for(const x of [-.30,-.18,.10,.22])drum([x,1.010,1.108],'z',[[.0005,.012],[.026,.012],[.034,.014],[.038,-.01]],...bright,14);
  if(hi){limb([[0,.515,1.420,.014],[0,.70,1.440,.010],[0,.905,1.490,.009],[0,.930,1.497,.022],[0,.952,1.503,.024],[0,.974,1.509,.004]],...bright,pick(10,7,5,4));
   if(close)for(const x of [-.30,-.18])crate([x-.03,x+.03,.560,.640,1.115,1.130],...bright,.006);
   const v=g.n,c=[-.225,1.050,1.330],e=[0,.62,.785],w=[0,.785,-.62],o=(r,l,a)=>z([c[0]+Math.cos(a)*r,c[1]+w[1]*Math.sin(a)*r+e[1]*l,c[2]+w[2]*Math.sin(a)*r+e[2]*l]);
   grid(g,range(pick(36,22,12,8),t=>range(pick(8,6,4,4),s=>{const q=s*2*Math.PI;return o(.150+.013*Math.cos(q),.013*Math.sin(q),t*2*Math.PI);})),cream,gloss,false);
   for(let k=0;k<4;k++){const a=k*Math.PI/2+.4,m=a+.30;face([.030,.146].map(r=>[a-.12,a+.12].map(q=>o(r,.002,r<.1?a+(q-a)*3:q))),...bright,U);if(!close)continue;}
   limb([[c[0],c[1]-.38,c[2]-.29,.014],[c[0]+.0001,c[1]-.02,c[2]-.02,.014],[c[0]+.0002,c[1]+e[1]*.012,c[2]+e[2]*.012,.034],[c[0]+.0003,c[1]+e[1]*.024,c[2]+e[2]*.024,.004]],...bright,pick(12,8,5,4));
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=c[0];g.v[k+14]=c[1];g.v[k+15]=dz(c[2]);g.v[k+16]=3;}}
  // the flat screen: tinted glass in a dark frame on two bright feet
  {const at=(x,t,l=0)=>z([x,mix(1.128,1.440,t),mix(1.062,1.036,t)+l]);
   face(K(pick(4,3,1,1),0,1).map(t=>K(pick(14,12,2,1),-.450,.450).map(x=>at(x,t))),sky,GLASS,F);
   const w=.462,q=.012,loop=(a,b)=>[[-w+a,0+b],[w-a,0+b],[w-a,1-b],[-w+a,1-b],[-w+a,0+b]];
   face([[loop(0,-.03),-.010],[loop(q,.012),-.010]].map(([l,e])=>l.map(([x,t])=>at(x,t,e))),coal,gloss,F);face([[loop(q,.012),.010],[loop(0,-.03),.010]].map(([l,e])=>l.map(([x,t])=>at(x,t,e))),coal,gloss,B);
   if(hi){face([-.010,.010].map(e=>loop(0,-.03).map(([x,t])=>at(x,t,e))),coal,gloss,[0,0,0]);face([-.010,.010].map(e=>loop(q,.012).map(([x,t])=>at(x,t,e))),coal,gloss,[0,0,0]);twin(()=>{form(.440,[[1.030,.030,1.090,1.170],[1.045,.040,1.085,1.185],[1.075,.040,1.085,1.185],[1.090,.030,1.090,1.170]],...bright,{e:5,seg:10});});}}

  // ==== the deck behind the tub: a flat shelf with a hole under the lid, its back rolled under ====
  twin(()=>{
   const [a,b,w]=LID,o=.014,at=(t,d,x0=0)=>{const x=mix(x0,SIDE(d),t);return z([x,DECK(d)-.012*smooth((x-SIDE(d)+.06)/.06),d]);};
   face(line(1.88,a+o,pick(8,5,2,2)).map(d=>K(pick(8,5,2,1),0,1).map(t=>at(t,d))),...P,U);face(line(a+o,b-o,pick(8,5,2,1)).map(d=>K(pick(4,3,2,1),0,1).map(t=>at(t,d,w-o))),...P,U);face(line(b-o,TAIL-.03,2).map(d=>K(pick(8,5,2,1),0,1).map(t=>at(t,d))),...P,U);
   face([[-.03,0],[-.016,-.004],[-.005,-.014],[0,-.030],[0,-.215],[-.012,-.225]].filter((_,i)=>hi||i%2===0||i===5).map(([e,h])=>K(pick(8,5,2,1),0,.505).map(x=>z([x,DECK(TAIL)+h-.012*smooth((x-.44)/.06),TAIL+e]))),...P,B);
   face([0,.4,1].map(t=>line(1.88,2.90,pick(12,7,3,2)).map(d=>z([SIDE(d)+.004*t,mix(DECK(d)-.012,.560,t),d]))),...P,O);
   // the opening: a rolled edge, trimmed walls, a pleated floor
   const hole=(k,y)=>[[0,a+o+k],[w-o-k,a+o+k],[w-o-k,b-o-k],[0,b-o-k]].map(([x,d])=>z([x,(y??DECK(d)),d]));
   for(let i=0;i<3;i++){const s=(k,y)=>{const h=hole(k,y);return [h[i],h[i+1]];};face([s(0),s(.004,DECK(2.7)-.05),s(.004,.530)],i?cream:cream,hide,[F,I,F][i].map((v,k)=>i===0&&k===2?1:v));}
   face(line(a,b,pick(2,2,1,1)).map(d=>K(pick(36,18,4,2),0,w).map(x=>z([x,.532+(hi?.012*Math.abs(Math.sin(x/.052*Math.PI)):0),d]))),shade,hide,U);
  });
  // what is in it: a spun fuel tank with its cap, a battery, two hoses
  if(hi){rod([[-.255,.665,2.460],[.255,.665,2.460]],.105,...bright,pick(28,16,8,6));for(const s of [-1,1])drum([s*.255,.665,2.460],'x',[[.105,0],[.095,s*.018],[.060,s*.034],[.0005,s*.040]],...bright,pick(28,16,8,6));
   for(const x of [-.150,.150])rod(range(pick(24,14,8,6),t=>{const q=t*2*Math.PI;return [x,.665+Math.cos(q)*.110,2.460+Math.sin(q)*.110];}),.006,scarlet,gloss,5);
   drum([0,.770,2.460],'y',[[.034,-.01],[.034,.010],[.028,.016],[.0005,.018]],...bright,pick(18,12,6,5));
   crate([.040,.240,.545,.700,2.660,2.800],ink,gloss,.010);if(close)for(const x of [.080,.200])drum([x,.700,2.730],'y',[[.014,-.01],[.014,.018],[.0005,.020]],...bright,10);
   crate([-.240,-.030,.545,.640,2.680,2.880],scarlet,gloss,.014);if(close)rod([[-.200,.640,2.780],[-.200,.672,2.780],[-.070,.672,2.780],[-.070,.640,2.780]],.007,...bright,6);
   if(close)limb([[.080,.722,2.730,.008],[.060,.760,2.700,.008],[-.080,.740,2.640,.008],[-.140,.700,2.580,.008]],ink,rubber,6,4);}

  // ==== the bright panel below the deck: a bowed spring across it, two lamps ====
  {const at=(x,y,l)=>z([x,y,TAIL-.055-.040*(.57-y)/.3+l]),W=y=>mix(.400,.470,smooth((y-.270)/.29));
   face([.580,.42,.272].map(y=>K(pick(10,6,3,2),-W(y),W(y)).map(x=>at(x,y,0))),...dull,B);twin(()=>face([0,-.08].map(l=>[.580,.42,.272].map(y=>at(W(y),y,l))),...dull,O));face([0,-.08].map(l=>K(3,-W(.272),W(.272)).map(x=>at(x,.272,l))),...dull,D);
   if(hi){for(let j=0;j<3;j++){const s=1-j*.22;bead(at,K(pick(18,10,5,3),-.34*s,.34*s).map(x=>[x,.385+j*.017-.075*(x/.34)**2]),.0075,.012,...bright,B);}crate([-.030,.030,.392,.450,TAIL-.075,TAIL-.030],...bright,.006);}
   twin(()=>{if(hi)drum(at(.375,.495,0).map((v,i)=>i===2?TAIL-.063:v),'z',[[.0005,-.05],[.040,-.03],[.046,.030],[.052,.038],[.046,.044],[.040,.036]],...bright,pick(22,14,8,6));drum([.375,.495,TAIL-.063],'z',[[.044,.034],[.030,.046],[.0005,.050]],scarlet,LIGHT,pick(20,12,8,6));});}
  tag(ctx,.326,z([0,.326,TAIL-.055-.040*(.57-.326)/.3+.016])[2],1,'HH 68',[.86,.86,.82],[.05,.05,.06],.220,.075);

  // ==== the front: a tall shell with a dark core, a bright plate below it, spring, dampers, two drum lamps ====
  const OUTER=[[0,.988],[.120,.984],[.165,.972],[.250,.900],[.292,.862],[.300,.840],[.300,.470],[.292,.446],[0,.440]],CORE=[[0,.842],[.090,.842],[.150,.838],[.188,.812],[.206,.790],[.210,.770],[.210,.480],[.204,.466],[0,.462]];
  twin(()=>{
   const s=(l,k,e)=>l.map(([x,y])=>z([x*(1-k),mix(y,.68,k),.050+e]));
   face([s(OUTER,0,.110),s(OUTER,0,.020),s(OUTER,.016,.006),s(OUTER,.040,0),s(CORE,-.10,-.002),s(CORE,-.03,.004),s(CORE,0,.014),s(CORE,0,.050)].filter((_,i)=>hi||[0,3,6].includes(i)),...bright,F);
   face([s(CORE,0,.034),s(CORE,.999,.034)],deep,grille,F);if(close)for(let j=0;j<9;j++)limb([[.012+j*.0225,.470,.078,.0022],[.012+j*.0225,.65,.080,.0022],[.012+j*.0225,.822-.05*smooth((j-6)/2),.083,.0022]],...dull,4,1);
   face([s(OUTER,0,.110),s(OUTER,.999,.110)],ink,satin,B);
   // the plate
   const q=(x,y,l)=>z([x,y,.090+l]);face([[.500,.300],[.470,.440],[.250,.452],[.225,.460]].map(([y,w])=>K(4,0,w).map(x=>q(x,y,0))),...dull,F);face([0,.05].map(l=>[[.470,.440],[.250,.452],[.225,.460]].map(([y,x])=>q(x,y,l))),...dull,O);face([0,.05].map(l=>K(3,0,.460).map(x=>q(x,.225,l))),...dull,D);
   if(hi){for(let j=0;j<3;j++){const k=1-j*.2;bead(q,K(pick(12,7,4,2),0,.330*k).map(x=>[x,.305+j*.016+.115*(x/.33)**2]),.0075,.012,...bright,F);}
    rod([[0,.232,.085],[.440,.232,.085]],.014,...bright,pick(10,7,5,4));rod([[.405,.236,.076],[.405,.300,.074]],.012,...bright,pick(9,6,5,4));
    if(close)for(let j=0;j<7;j++)drum([.405,.305+j*.0165,.070],'y',[[.020,-.0055],[.026,0],[.020,.0055]],...bright,pick(16,10,6,5));rod([[.405,.418,.074],[.405,.470,.076]],.010,...bright,pick(9,6,5,4));}
   // the lamps
   const L=[.378,.715,0];if(hi)drum(L,'z',[[.086,.016],[.092,.004],[.102,.006],[.106,.016],[.100,.026],[.096,.030],[.094,.070],[.074,.110],[.0005,.130]],...bright,pick(32,20,10,6));else drum(L,'z',[[.100,.004],[.100,.06],[.0005,.13]],...bright,6);
   drum(L,'z',[[.090,.016],[.060,.003],[.0005,-.001]],[.84,.86,.88],LENS,pick(28,18,9,6));if(close)drum([.378,.715,-.004],'z',[[.0005,-.004],[.018,-.002],[.022,.006]],...bright,12);
   if(hi){rod([[.376,.625,.060],[.376,.560,.090],[.290,.540,.100]],.014,...bright,pick(9,6,5,4));}
  });
  if(hi){drum([0,.985,.075],'y',[[.034,-.01],[.036,.008],[.030,.016],[.012,.022],[.010,.040],[.0005,.044]],...bright,pick(20,12,7,5));}
  crate([-.260,.260,.460,.880,.120,.158],ink,satin,.006);

  // ==== the engine in the open: a V8 with one big scoop on top ====
  {const D0=.265,D1=.715,h=-.100;
   form(0,[[D0,.250,.380,.700],[D0+.03,.300,.360,.740],[D1-.02,.300,.360,.740],[D1+.02,.250,.380,.700]],coal,gloss,{e:5,seg:18});form(0,[[D1,.300,.380,.680],[.86,.280,.340,.620],[1.02,.220,.320,.560]],...dull,{e:3});
   twin(()=>{
    const lean=(x,y,d)=>z([.130+x*.80+y*.60,.880+h-x*.60+y*.80,d]),slab=(a,b,c,e,d0,d1,col,m)=>{const q=[[a,c],[a,e],[b,e],[b,c],[a,c]];face([d0,d1].map(d=>q.map(([x,y])=>lean(x,y,d))),col,m,[.6,.8,0]);for(const [d,n] of [[d0,F],[d1,B]])face([[q[0],q[1]],[q[3],q[2]]].map(r=>r.map(([x,y])=>lean(x,y,d))),col,m,n);};
    slab(-.070,.070,-.10,.040,D0+.02,D1-.01,coal,gloss);slab(-.058,.060,.040,.092,D0+.03,D1-.02,...bright);if(close){for(let j=0;j<5;j++)slab(-.044+j*.022,-.035+j*.022,.092,.101,D0+.05,D1-.04,...bright);for(const d of [D0+.10,D1-.09])drum(lean(.001,.104,d).map((v,i)=>i===2?d:v),'y',[[.012,-.01],[.012,.010],[.0005,.014]],...bright,10);}
    for(let j=0;j<4;j++){const d=D0+.055+j*.110;if(close)limb([[.200,.760,d,.0060],[.215,.830,d+.01,.0060],[.150,.930,d+.03,.0060],[.050,.920,D1-.05,.0060]],scarlet,rubber,5,hero?3:2);}
   });
   form(0,[[D0+.03,.190,.700,.850],[D0+.05,.220,.695,.862],[D1-.07,.220,.695,.862],[D1-.05,.190,.700,.850]],...dull,{e:6});
   crate([-.075,.075,.850,.925,D0+.13,D1-.15],...gold,.010);
   // the scoop, open to the front
   form(0,[[D0+.050,.250,.918,1.090],[D0+.075,.262,.912,1.108],[D0+.200,.262,.912,1.118],[D1-.110,.240,.915,1.080],[D1-.070,.190,.922,1.010]],...bright,{e:7,seg:24});if(hi)form(0,[[D0+.046,.210,.945,1.066],[D0+.052,.216,.940,1.072]],deep,grille,{e:7,seg:20,sub:1});
   if(close)for(let j=-2;j<=2;j++)limb([[j*.042,1.113,D0+.090,.004],[j*.042,1.123,D0+.200,.005],[j*.040,1.088,D1-.112,.004]],...bright,5,2);
   drum([0,.905,D1-.055],'y',[[.050,-.06],[.052,.020],[.044,.032],[.0005,.034]],scarlet,gloss,pick(18,12,7,5));
   for(const [x,y,r] of [[0,.500,.075],[0,.800,.055],[-.165,.700,.045]])drum([x,y,D0-.030],'z',[[.0005,-.022],[r*.6,-.022],[r,-.018],[r,.020],[r*.6,.024]],...bright,pick(22,14,8,6));
   if(hi)for(let k=0;k<5;k++){const a=k*Math.PI*2/5,p=(r,q,e)=>z([Math.sin(a+q)*r,.690+Math.cos(a+q)*r,.200+e]);face([[.030,-.5,.012,.5,-.012],[.165,-.20,.014,.20,-.014]].map(([r,q,e,s,f])=>[p(r,q,e),p(r,s,f)]),...bright,F);face([[.030,-.5,.014,.5,-.010],[.165,-.20,.016,.20,-.012]].map(([r,q,e,s,f])=>[p(r,q,e),p(r,s,f)]),...bright,B);}
   if(hi)drum([0,.690,.200],'z',[[.0005,-.018],[.034,-.014],[.034,.040],[.0005,.042]],...bright,pick(16,10,6,5));
   if(hi)limb([[.02,.840,D0,.024],[.05,.850,D0-.04,.024],[.10,.852,.150,.024]],ink,rubber,pick(10,7,5,4));}

  const mark=g.n;
  // ==== everything from here on is the lid of the deck ====
  {const [a,b,w]=LID,ends=[[a,0,.022],[a+.003,.55,.010],[a+.014,.86,.003],[a+.040,1,0]],back=[[b-.070,1,0],[b-.034,.965,.002],[b-.012,.86,.006],[b-.002,.55,.012],[b,0,.022]],mid=K(pick(12,7,3,2),a+.08,b-.12).map(d=>[d,1,0]);
   const rows=[...ends,...mid,...back].filter((_,i,l)=>hi||i===0||i===l.length-1||i%2===0),half=([d,k,n],o=0)=>{const H=HIGH(d)*k-o,W=w-n-o,Y=DECK(d)+.006,r=Math.min(.030,H*.4),sh=Math.max(0,H);
    return [[0,sh+.010*k],[W*.45,sh+.008*k],[W-r-.02,sh],...K(round,0,Math.PI/2).map(q=>[W-.012-r+r*Math.sin(q),sh-r+r*Math.cos(q)]),[W-.004,sh*.35],[W,0]].map(([x,y])=>z([x,Y+Math.max(0,y),d]));};
   twin(()=>{face(rows.map(r=>half(r)),...P,[.4,1,0]);
    if(hi){face(rows.map(r=>half(r,.012)),shade,hide,[-.4,-1,0]);
     // the raised step round its top, a hinge
     const at=(x,d,l)=>z([x,DECK(d)+.006+HIGH(d)+.010*(1-unit(x/.29))+l,d]);bead(at,[[0,a+.075],[.225,a+.075],[.238,a+.090],[.232,b-.115],[.215,b-.100],[0,b-.100]],.006,.005,...P,U);
     form(.180,[[PIN[0]-.004,.044,PIN[1]-.012,PIN[1]+.010],[PIN[0]+.030,.044,PIN[1]-.006,PIN[1]+.012],[PIN[0]+.075,.036,PIN[1]-.004,PIN[1]+.010]],...bright,{e:5,seg:10});drum([.180,PIN[1],PIN[0]],'x',[[.0005,-.028],[.012,-.027],[.012,.027],[.0005,.028]],...bright,pick(12,8,5,4));
     // pleats in the lining
     if(close)for(let j=0;j<5;j++)limb([[.026+j*.050,DECK(a)+.150,a+.05,.010],[.0261+j*.050,DECK(2.65)+.148,2.65,.013],[.026+j*.050,DECK(b)+.120,b-.06,.010]],cream,hide,6,2);}
   });
   if(hi){drum([0,.830,b-.002],'z',[[.012,-.02],[.012,.020],[.0005,.022]],...bright,pick(12,8,5,4));form(0,[[b+.012,.090,.818,.842],[b+.018,.100,.814,.846],[b+.026,.090,.818,.842]],...bright,{e:2.4,seg:14});}}
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers12z(){
 return {
 // The boot lid lifts about hinges at its front edge, behind the tub.
 hotheap({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[1];g.v[o+15]=G.z0+PIN[0];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12Z,wheels:WHEELS12Z,features:features12z,openers:openers12z};
