// Convention cars, set m: artwork and trim, from photographs of each car: beetles with an engine in the bonnet, buses with windows, pick-ups with a wing.
import {STRIDE} from './mesh.js?v=5';
import {studio,redline,branded,glazed,several} from './roadconv-kit.js?v=2';
import {clubTools} from './roadclub.js?v=5';
import {bare,rims} from './roadhouse.js?v=2';
import {alike,recoat,sift} from './road100-fine.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// ---- the bus with windows: the panel bus's casting raised by a row of panes, with four lights let into each edge of its roof ----
const RAISE=.115,WR=-.037;
// (openings of the body: [centre, half width, height], a flat top on slanting sides; the foot of the sheet metal)
const HEM=d=>{let y=d<.40?.430:d<.52?mix(.430,.225,(d-.40)/.12):d>3.92?.385:d>2.86?mix(.225,.385,smooth((d-2.86)/.2)):.225;for(const [a,w,t,n] of [[.700,.365,.765,3.6],[3.365,.565,.505,7]]){const u=Math.abs(d-a)/w;if(u<1)y=Math.max(y,y+(t-y)*(1-u**n)**(1/2.6));}return y;};
const PANES=[[.345,.930,1.270,1.500,.105],[1.015,1.628,1.270,1.500],[1.712,2.345,1.270,1.500],[2.430,3.055,1.270,1.500],[3.145,3.770,1.270,1.500]];
const SLOTS=[[.46,.88],[1.00,1.58],[1.70,2.29],[2.41,3.00]];
// A smooth curve through [distance, value] points, without overshoot.
const chain=(l,d)=>{
 if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];
 let i=1;while(d>l[i][0])i++;
 const S=j=>(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]),M=j=>j<1?S(1):j>=l.length-1?S(l.length-1):S(j)*S(j+1)<=0?0:2*S(j)*S(j+1)/(S(j)+S(j+1)),h=l[i][0]-l[i-1][0],t=(d-l[i-1][0])/h,a=t*t*(3-2*t);
 return l[i-1][1]*(1-a)+l[i][1]*a+h*(t*(1-t)**2*M(i-1)-t*t*(1-t)*M(i));
};
const LID=(d,k)=>{const w=.842*Math.min(1,Math.max(0,1-Math.max(0,(1.05-(d-.115))/1.05)**3.1))**.42,c=chain([[.115,.020],[.20,.070],[.38,.125],[.70,.165],[1.30,.185],[2.4,.180],[3.44,.165]],d);return [w*Math.sin(k*Math.PI/2),1.425-.012*(1-smooth(d/.9))+.014+c*Math.max(0,Math.cos(k*Math.PI/2))**.62+RAISE,d];};
const BUSBODY={rake:WR,hem:HEM,arches:[[.36,.10,0,1],[.545,-.545,0,1]],nose:[[.225,.085],[.330,.050],[.430,.016],[.540,0],[.700,.004],[.880,.020],[1.020,.040],[1.142,.062]],
 roof:[[.110,1.330],[.170,1.440],[.250,1.505],[.420,1.529],[1.0,1.529],[2.0,1.529],[3.70,1.529],[3.90,1.524],[3.98,1.500],[4.030,1.330]],
 cabin:{closed:false,quarter:3.860,drop:.040,pull:[.215,.110,-.045,-.090],margin:[.930,.760],low:.60}};
// belt: the colour over the waist, foot: under it (for the V of the face), line: the stripe between them; bolt, pipe: of the running board and the side pipe
const windows=({top,vee=null,line=null,pillar=top,bolt=null,pipe=null,waist=null,bezel=null,thick=.014,mat})=>(ctx,kit,tools,first)=>{
 const {g,G,S,hero,close,hi,far,paint,PAINT,pane,side,front,screen,dz,twin,line:draw}=ctx,{range,grid,C,CHROME,METAL,steel,seal,enamel}=kit,{rod,box,drum}=clubTools(kit).shop(ctx);
 const P=(d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];},M=[PAINT[0],PAINT[1],.065,PAINT[3]],pc=kit.lin(pillar),pm=mat||[C(.16,.05,.89)[0],C(.16,.05,.89)[1],.065,C(.16,.05,.89)[3]];
 // everything that belongs to the cap goes up; it has left the front screen's post behind (busless)
 for(let k=first*STRIDE;k<g.v.length;k+=STRIDE)if(g.v[k+1]>1.374&&g.v[k+2]-G.z0>.09)g.v[k+1]+=RAISE;
 twin(()=>{
  const n=(a,b)=>range(Math.max(1,Math.round((b-a)/(hero?.10:close?.18:.5))),t=>mix(a,b,t));
  const sheet=(ds,ys)=>grid(g,ds.map(d=>ys.map(y=>P(d,y,.006))),pc,pm,true);
  const lo=1.150,hiY=1.534,y0=PANES[0][2],y1=PANES[0][3];
  // round the panes: sill, header, posts, the corner behind the last
  const e=y=>mix(.272,.392,unit((y-1.165)/.36));
  grid(g,range(4,t=>mix(lo,y0,t)).map(y=>[e(y)+.012,.42,.93,...n(1.015,3.925)].map(d=>P(d,y,.006))),pc,pm);
  grid(g,[y1,1.517,hiY].map(y=>[e(y)+.012,.47,.93,...n(1.015,3.925)].map(d=>P(d,y,.006))),pc,pm);
  grid(g,range(hi?5:2,t=>mix(y0,y1,t)).map(y=>[e(y)+.012,PANES[0][0]+PANES[0][4]*(y-y0)/(y1-y0)].map(d=>P(d,y,.006))),pc,pm);
  PANES.forEach((p,i)=>sheet([p[1],PANES[i+1]?PANES[i+1][0]:3.875],[y0,(y0+y1)/2,y1]));
  if(waist)grid(g,waist.slice(1).map(y=>[e(y)+.012,.42,.93,...n(1.015,3.925)].map(d=>P(d,y,.0075))),kit.lin(waist[0]),pm);
  // each pane in a rolled frame with round corners
  if(hi)for(const [a,b,u,v,lean=0] of PANES){
   const r=.030,q=[[a+r,u],[b-r,u],[b,u+r],[b,v-r],[b-r,v],[a+lean+r,v],[a+lean-.004,v-r],[a+.006,u+r],[a+r,u]];
   g.tube(q.map(([d,y])=>P(d,y,.007)),.0125,.0105,{sides:hero?7:close?5:4,c:bezel?kit.lin(bezel):pc,m:pm,up:[1,0,0]});
   if(close)for(const [d,y,s,t] of [[a,u,1,1],[b,u,-1,1],[b,v,-1,-1],[a+lean,v,1,-1]])grid(g,[[d,y],[d+s*r,y]].map(([p,w],i)=>[P(p,w,.0062),P(d,y+t*r*(i?0:1),.0062)]),pc,pm,s*t>0);
  }
  // the four lights in the edge of the roof, each in a raised frame
  for(const [a,b] of SLOTS){
   const at=(d,k,l)=>{const p=LID(d,k),e=.01,q=LID(d,k+e),s=LID(d,k-e),x=q[0]-s[0],y=q[1]-s[1],h=Math.hypot(x,y);return [p[0]-y/h*l,p[1]+x/h*l,dz(d)];};
   const ds=range(hero?7:close?5:hi?3:1,t=>mix(a,b,t)),k0=.735,k1=.885;
   grid(g,ds.map(d=>range(hi?4:1,t=>at(d,mix(k0,k1,t),.003))),[.006,.007,.010],C(.30,.02,.30));
   if(hi){const r=.022,z=[[a+r,k0],[b-r,k0],[b,k0+.03],[b,k1-.03],[b-r,k1],[a+r,k1],[a,k1-.03],[a,k0+.03],[a+r,k0]];
    g.tube(z.flatMap((p,i)=>i&&Math.abs(p[0]-z[i-1][0])>.2?range(4,t=>[mix(z[i-1][0],p[0],t),p[1]]).slice(1):[p]).map(([d,k])=>at(d,k,.003)),.0085,.0065,{sides:close?5:4,c:ctx.S.cap||paint,m:PAINT,up:[1,0,0]});}
  }
  // the shut line of the cab door from the roof to the arch, hinges
  if(hi){draw(side,[[.975,1.140],[.978,.900],[.985,.770]],.0050,tint(paint,.16),seal,.003);draw((d,y,l)=>P(d,y,.0085),[[.972,1.170],[.972,1.515]],.0045,tint(pc,.16),seal,0);}
  // the face: another colour over the V, and the line along it
  if(vee){const V=x=>mix(.545,1.085,smooth(x/.80)**.74);
   grid(g,range(hero?22:close?14:hi?8:4,t=>{const x=.752*t;return range(far?1:hero?8:4,u=>front(x,mix(V(x),1.139,u),.0035));}),kit.lin(vee),pm,true);
   if(line&&hi)g.tube(range(hero?20:10,t=>front(.750*t,V(.750*t),.006)),thick,.010,{sides:hero?6:4,c:kit.lin(line),m:C(.2,.05,.8)});}
  // the side pipe: thin ahead, a fat round end by the hind wheel
  {const c=pipe?kit.lin(pipe):steel,m=pipe?enamel:METAL,q=close?(hero?16:12):hi?8:5;
   grid(g,range(hi?12:4,t=>{const d=mix(1.560,2.840,t),r=mix(.046,.074,smooth(t*1.1))*Math.min(1,.55+t*6);return range(q,u=>{const a=u*2*Math.PI;return [.770+r*.72*Math.cos(a),.160+r*Math.sin(a)+.012*t,dz(d)];});}),c,m);
   drum([.770,.172,2.840],'z',[[.074,0],[.070,.020],[.045,.036],[.0005,.040]],c,pipe?enamel:CHROME,q);drum([.770,.160,1.560],'z',[[.0005,-.012],[.024,-.008],[.026,0]],c,m,q);}
  if(hi&&bolt!==false){// bolts of the running board
   for(let j=0;j<5;j++){const d=1.16+j*.385,o=side(d,.325,.030);drum([o[0],o[1],d],'x',[[.013,0],[.012,.006],[.0005,.009]],bolt?kit.lin(bolt):paint,bolt?enamel:PAINT,close?10:6);}}
 });
 if(far)return;
 // the post in the split screen
 grid(g,range(8,t=>[-.016,.016].map(u=>{const p=screen(0,mix(.02,.98,t),u);return [p[0],p[1]+.005,p[2]-.005];})),pc,pm);
 if(!close)return;
 // the engine that shows in the third window: a ribbed blower with two round air horns
 g.loft([[1.66,.32],[1.70,.38],[2.40,.38],[2.44,.32]].map(([d,w])=>({x:0,z:dz(d),w,bot:.90,top:1.215,e:4.5})),{seg:14,sub:1,c:steel,m:CHROME});
 for(let j=0;j<7;j++)box(0,1.140,1.76+j*.095,.410,.170,.014);
 for(const d of [1.88,2.20]){box(0,1.245,d,.24,.050,.20);drum([0,1.26,d],'y',[[.090,0],[.096,.090],[.080,.130],[.045,.140],[.0005,.140]]);}
 twin(()=>rod([[.30,1.10,1.72],[.34,1.13,2.05],[.30,1.10,2.40]],.045,[.55,.02,.03],enamel));
};
const tint=(c,k)=>c.map(v=>v*k);
// What of the panel bus is left out: the post and wipers of the lower screen, its shut line, chrome bolts, handle
const busless=(p,c)=>{
 const [a,b,e]=p,all=f=>f(a)&&f(b)&&f(e);
 if(all(([x,y,d])=>x<.0165&&y>1.14&&d<.50&&d>.06))return true;
 if(all(([x,y,d])=>y>1.15&&y<1.374&&d<.50))return true;
 if(all(([x,y,d])=>d>1.105&&d<1.150&&y>.20&&y<1.16&&x>.6)&&c[0]+c[1]+c[2]<.9)return true;
 if(all(([x,y,d])=>d>1.0&&d<1.12&&y>.97&&y<1.02&&x>.7))return true;
 if(all(([x,y,d])=>x>.60&&y<.30&&d>1.68&&d<2.95)&&c[5]>.5)return true;
 if(all(([x,y,d])=>x>.78&&y>.28&&y<.32&&d>1.33&&d<2.60)&&c[5]>.5)return true;
 return false;};
const BUS={front:.73,wb:2.66,rake:WR,half:2.25,y:.52},SPOKED={wheel:{count:5,width:.0500,lip:.026,twist:0,dish:.070,polished:true,bright:true,hub:true,taper:[.80,.95,1.25,1.75],cap:'#a4a6aa',front:{count:5,width:.0360,lip:.020,twist:0,dish:.016,polished:true,bright:true,hub:true,taper:[.86,1.0,1.40,2.00],cap:'#a4a6aa'}}};
// ---- outlines taken off the photographs: loops of steps, two signs a number, in units of 2.5 mm ----
const AL='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_';
const loops=s=>s.split(' ').map(q=>{let x=0,y=0;const o=[],n=i=>(AL.indexOf(q[i])<<6|AL.indexOf(q[i+1]))-2048;for(let i=0;i<q.length;i+=4){x+=n(i);y+=n(i+2);o.push([x*.0025,y*.0025]);}return o;});
// Lays the loops down in one colour: soft through the open bends, sharp at the points.
const ink=(t,s,{fill,line,w=.012,dx=0,dy=0}={})=>{
 const {c,X,Y,metre:M}=t;c.beginPath();
 for(const o of typeof s==='string'?loops(s):s){
  const n=o.length,p=i=>o[(i+n)%n],m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],to=([x,y])=>[X(x+dx),Y(y+dy)];
  c.moveTo(...to(m(p(-1),p(0))));
  for(let i=0;i<n;i++){const [a,b,q]=[p(i-1),p(i),p(i+1)],u=[b[0]-a[0],b[1]-a[1]],v=[q[0]-b[0],q[1]-b[1]],k=(u[0]*v[0]+u[1]*v[1])/(Math.hypot(...u)*Math.hypot(...v)||1);
   if(k<.55){c.lineTo(...to(b));c.lineTo(...to(m(b,q)));}else c.quadraticCurveTo(...to(b),...to(m(b,q)));}
  c.closePath();
 }
 if(line){c.strokeStyle=line;c.lineWidth=w*M;c.lineJoin='round';c.stroke();}
 if(fill){c.fillStyle=fill;c.fill('evenodd');}
};
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
// along the flank: a line of words that climbs towards the tail, on either side
const climb=(k,text,x,y,size,a,b,w,o={})=>k.cut(text,x,y,size,a,b,w,{...o,turn:(k.flipped()?1:-1)*(o.up||0)});
const across={turn:-Math.PI/2};
const ART={
 // White under midnight blue. Black bolts with red edges run back from the nose and narrow to a point at the tail.
 v0519(t){
  const k=studio(t,BUS),{flank,plan,fill,line,trace,cut}=k,K='#0f1015',R='#e02a22',W='#f6f5f1',G='#a9acb2';
  const path=(p,c,w)=>trace((m,l)=>{m(...p[0]);for(const q of p.slice(1))l(...q);},{line:c,w,join:'miter'});
  const nose=[[.052,.735],[.085,.880],[.170,.985],[.290,1.062],[.467,1.092]];
  flank(()=>{
   // the black field, its lower edge
   fill(K,...nose,[1.69,1.113],[1.546,1.034],[2.70,1.088],[2.604,1.034],[3.93,1.078],[3.80,.988],[1.07,.293],[1.0,.293],[1.0,.80],[.40,.80],[.30,.748],[.090,.700]);
   // red over white along each strand, a grey line that follows below
   const A=[...nose,[1.690,1.106],[1.546,1.036],[2.700,1.084],[2.604,1.034],[3.930,1.078]];
   const A2=[[.060,.700],[.100,.830],[.190,.945],[.310,1.025],[.467,1.046],[1.450,1.050],[1.214,.953],[2.500,1.036],[2.310,.953],[3.40,1.040]];
   const B=[[.075,.760],[.130,.860],[.250,.925],[.446,.940],[1.050,.955],[.852,.828],[2.140,.932],[1.950,.815],[3.790,1.002]];
   const B2=[[.070,.690],[.150,.810],[.270,.872],[.500,.888],[.830,.900],[.674,.795],[.95,.750],[1.930,.866],[1.630,.708],[3.00,.918]];
   const C=[[1.0,.645],[1.480,.682],[1.330,.574],[3.300,.888],[3.790,.990]];
   const C2=[[1.0,.590],[1.307,.622],[1.060,.470],[2.60,.760]];
   for(const p of [A2,B2,C2]){path(p,K,.040);path(p,G,.020);path(p,W,.010);}
   path(A,R,.022);
   for(const p of [B,C]){path(p,R,.040);path(p,W,.015);}
   path([[1.0,.274],[3.80,.986],[3.93,1.026]],R,.020);
   // the small bolt by the sill
   fill(K,[1.68,.262],[2.24,.452],[2.20,.397],[2.96,.612],[2.10,.262]);path([[1.95,.235],[2.96,.612]],R,.012);
   const D=[[1.62,.268],[2.240,.452],[2.195,.392],[2.990,.622]];path([[1.76,.262],[2.140,.392],[2.010,.302],[2.62,.492]],G,.022);path([[1.76,.262],[2.140,.392],[2.010,.302],[2.62,.492]],W,.011);path(D,R,.017);
   climb(k,'Collectors Convention',2.435,.574,.074,K,null,0,{slant:1,up:.236,squash:1.40,font:'800'});
  });
  plan(()=>{const T=across;
   // bolts of light from the front to the wing, the number of the show between them
   for(const s of [-1,1]){const p=[[.30,s*.30],[1.02,s*.44],[.92,s*.33],[1.82,s*.50],[1.70,s*.38],[3.30,s*.60]],q=p.map(([x,y])=>[x+.05,y-s*.060]);path(p,W,.050);path(p,R,.030);path(q,G,.024);path(q,W,.011);}
   const x=1.30;fill('#c9ccd3',[x-.44,-.36],[x+.10,-.36],[x+.20,-.24],[x+.20,.24],[x+.10,.36],[x-.44,.36],[x-.52,.22],[x-.52,-.22]);fill('#1a2c66',[x-.42,-.33],[x+.09,-.33],[x+.17,-.22],[x+.17,.22],[x+.09,.33],[x-.42,.33],[x-.49,.20],[x-.49,-.20]);
   cut('25',x-.20,0,.34,'#e9ebf0',K,.022,T);cut('th',x-.33,.29,.11,R,W,.010,{...T,slant:1});cut('Collectors Convention',x+.035,0,.058,W,R,.011,{...T,slant:1,squash:.92});cut('LOS ANGELES, CA · OCTOBER 5-9 2011',x+.125,0,.027,'#f0d24a',null,0,{...T,squash:.92});
  });
 },
 // Blue metalflake, roof white. A red banner with a double line round it, thin flames behind it to the tail; INDIANAPOLIS on the sill.
 dmj06(t){
  const k=studio(t,BUS),{flank,plan,rear,fill,line,trace,curve,cut}=k,R='#c41f24',M='#7c1626',W='#e9e9ee',Y='#f2c81c',B='#1450b4';
  flank(()=>{
   fill(W,...rect(.02,1.590,3.14,2.3));
   const go=(p,w=.017)=>{trace(curve(p),{line:M,w:w+.026});},on=(p,w=.017)=>trace(curve(p),{line:W,w});
   const L=[[[2.60,.80],[2.84,.835],[3.02,.820],[3.16,.850],[3.30,.940],[3.42,1.032],[3.50,1.060],[3.86,1.040]],[[2.72,1.06],[2.84,.985],[2.90,.930],[2.97,.940],[3.03,1.020]],[[3.03,1.020],[3.0,.930],[3.05,.860],[3.12,.842]],[[3.32,.840],[3.42,.930],[3.52,.975],[3.68,.955]],[[3.52,.970],[3.50,.900],[3.545,.850]],[[3.32,.840],[3.42,.800],[3.50,.730],[3.58,.715],[3.70,.750]],[[3.28,.750],[3.38,.740],[3.47,.660],[3.53,.602],[3.60,.595],[3.68,.615]],[[3.68,.610],[3.655,.560],[3.70,.530]],[[3.47,.660],[3.55,.565],[3.66,.530]],[[2.80,1.12],[2.90,1.07],[2.93,1.05],[2.905,1.10],[2.95,1.165],[3.08,1.130]],[[3.13,1.100],[3.22,1.070],[3.30,1.070]],[[1.86,1.105],[1.97,1.120],[2.08,1.155],[2.06,1.115],[2.14,1.085]],[[.56,1.135],[.42,1.150],[.33,1.120],[.27,1.020],[.23,1.0]],[[.30,.640],[.22,.560],[.12,.560],[.08,.62]],[[1.08,.575],[1.16,.530],[1.24,.455],[1.27,.535],[1.36,.515]],[[2.02,.470],[2.22,.400],[2.36,.420],[2.30,.455],[2.50,.545]]];
   for(const p of [[[2.92,1.04],[3.10,1.020],[3.24,1.035]],[[3.80,1.045],[3.90,1.050],[3.99,1.075]],[[3.68,.955],[3.80,.910],[3.90,.950],[3.99,.990]],[[3.54,.875],[3.70,.880],[3.84,.860]],[[3.70,.750],[3.78,.780],[3.94,.745]],[[3.68,.615],[3.80,.620],[3.96,.550]],[[2.85,.715],[3.02,.760]],[[3.10,.720],[3.22,.750],[3.30,.748]],[[3.10,1.140],[3.30,1.110],[3.46,1.140]],[[3.70,.530],[3.84,.560],[3.95,.530]]])go(p,-.002);
   for(const p of L)go(p);for(const p of L)on(p);
   for(const p of [[[2.70,.835],[2.86,.900],[2.96,.905],[3.03,.845]],[[3.355,.850],[3.455,.915],[3.440,.850]]])trace(curve(p,true),{fill:'#c9cedb',line:M,w:.010});
   // the banner
   const F=[[.215,.700],[.235,.880],[.370,1.010],[.620,1.075],[1.05,1.090],[1.55,1.050],[2.00,1.030],[2.34,1.060],[2.62,1.140],[2.56,1.030],[2.80,1.060],[2.66,.945],[2.56,.880],[2.86,.850],[2.70,.760],[2.44,.640],[2.05,.545],[1.60,.520],[1.18,.575],[.90,.680],[.52,.775],[.32,.760]];
   trace(curve(F,true),{line:M,w:.100});trace(curve(F,true),{line:W,w:.074});trace(curve(F,true),{line:M,w:.044});trace(curve(F,true),{line:W,w:.022});trace(curve(F,true),{fill:R});
   for(const p of [[[1.98,.965],[2.24,.985],[2.46,1.060]],[[2.00,.895],[2.32,.905],[2.62,.985]],[[1.96,.660],[2.24,.690],[2.60,.800]]]){trace(curve(p),{line:M,w:.050});trace(curve(p),{line:W,w:.016});}
   cut('16th ANNUAL',1.35,.815,.235,Y,'#8a1218',.014,{squash:.96});
   cut('DRAG BUS',3.13,.675,.056,W,null,0,{squash:1.12});cut('SINCE 1996',3.13,.605,.038,'#b0202a',null,0,{squash:1.1});
   // the sill
   fill(W,...rect(1.14,.292,1.46,.342));fill(W,...rect(2.44,.292,2.74,.342));cut('INDIANAPOLIS',1.95,.316,.066,'#f0a41c',null,0,{slant:1,squash:1.45});
  });
  plan(()=>{
   fill(W,...rect(-1,-1,3.46,1));fill(W,[3.40,-.66],[4.05,-.50],[4.05,.50],[3.40,.66]);
   // a blue panel down the roof with the board of the show
   fill(B,...rect(.95,-.44,3.36,.44));for(const s of [-1,1])line(M,.022,[.95,s*.452],[3.36,s*.452]);
   const x=1.90,T=across;for(const [o,c] of [[.04,'#0e2f74'],[.022,W],[0,'#1c56b8']])fill(c,[x-.62-o,-.17-o],[x-.62-o,.17+o],[x-.44,.20+o],[x-.36-o,.42+o],[x+.36,.42+o],[x+.52+o,0],[x+.36,-.42-o],[x-.36-o,-.42-o],[x-.44,-.20-o]);
   fill(W,...rect(x-.34,-.52,x-.02,.52));fill(R,...rect(x-.32,-.50,x-.04,.50));cut('16',x-.50,0,.17,R,W,.012,T);cut('ANNUAL',x-.18,0,.150,W,null,0,{...T,squash:.92});cut('Collectors',x+.08,0,.105,W,null,0,{...T,slant:1});cut('NATIONALS',x+.22,0,.075,W,null,0,T);cut('INDIANAPOLIS, IN',x+.33,0,.040,W,null,0,T);
  });
  rear(()=>{});
 },
 // Red-orange. A white belt and white sills with grey bolts, silver scrolls with a pale edge over their own shadow.
 blr36(t){
  const k=studio(t,BUS),{flank,plan,fill,line,trace,curve,cut}=k,W='#f3f0f1',S='#bfb2c2',E='#f4dbe4',D='#a81713';
  const hand=[[[.600,1.005],[.450,.955],[.300,.885],[.200,.800],[.155,.710],[.160,.640],[.188,.560],[.235,.620],[.255,.680],[.200,.690],[.215,.760],[.280,.825],[.365,.903],[.500,.965]],
   [[1.018,1.004],[.900,.995],[.700,.957],[.550,.900],[.430,.848],[.370,.800],[.460,.805],[.590,.830],[.700,.868],[.770,.892],[.680,.886],[.600,.892],[.750,.937],[.900,.972],[1.018,.985]],
   [[3.44,.605],[3.44,.775],[3.480,.852],[3.560,.912],[3.650,.985],[3.750,1.005],[3.870,.985],[3.790,.975],[3.700,.965],[3.620,.900],[3.540,.805],[3.500,.752],[3.560,.790],[3.660,.845],[3.770,.862],[3.830,.835],[3.862,.785],[3.840,.740],[3.770,.712],[3.670,.735],[3.730,.680],[3.800,.665],[3.870,.705],[3.888,.800],[3.862,.872],[3.780,.890],[3.660,.872],[3.560,.822],[3.500,.780],[3.520,.735],[3.480,.735]],
   [[3.640,.900],[3.720,.930],[3.820,.918],[3.885,.870],[3.918,.795],[3.915,.735],[3.890,.800],[3.850,.880],[3.760,.905]],
   [[3.570,1.135],[3.605,1.080],[3.600,.985],[3.648,1.020],[3.655,1.070],[3.625,1.120]],[[3.710,1.040],[3.780,1.070],[3.900,1.095],[3.850,1.060],[3.870,1.020],[3.790,1.045]],
   [[3.44,1.095],[3.44,1.142],[3.500,1.105],[3.540,1.0],[3.520,.925],[3.410,.848],[3.460,.920],[3.475,1.020]]];
  const all=o=>{for(const h of hand)trace(curve(h.map(([x,y])=>[x+(o.dx||0),y+(o.dy||0)]),true),{...o,join:'round'});ink(t,PHOTO.blr36,o);};
  flank(()=>{
   all({fill:D,dx:.009,dy:-.012});all({fill:S});all({line:E,w:.0085});
   // white: sills, round the openings, below the waist
   fill(W,[1.0,.440],[2.72,.440],[2.80,.530],[2.86,.600],[3.80,.600],[3.90,.560],[3.96,.45],[3.96,0],[1.0,0]);line(W,.030,[.30,.40],[.36,.700],[.44,.800],[.96,.800],[1.045,.700],[1.09,.40]);
   for(let j=0;j<5;j++)k.disc('#8a8b92',1.105+j*.402,.362+.004*j,.016);
   fill(W,...rect(-.2,1.128,4.4,1.262));fill(W,...rect(-.2,1.585,3.02,2.3));
  });
  k.rear(()=>fill(W,...rect(-1,1.128,1,1.262)));
  plan(()=>{const T=across;
   fill(W,...rect(-1,-1,3.42,1));fill('#a9a6ad',[.50,-.40],[3.42,-.46],[3.42,.46],[.50,.40]);
   // the shield of the show
   const x=1.45,sh=o=>[[x-.78-o,0],[x-.70-o,.20],[x-.72-o,.44+o],[x+.30,.44+o],[x+.52,.30+o],[x+.64+o,0],[x+.52,-.30-o],[x+.30,-.44-o],[x-.72-o,-.44-o],[x-.70-o,-.20]];
   fill('#6f6c74',...sh(.05));fill('#e9e8ec',...sh(.02));fill('#24479c',...sh(0));fill('#d8d7dc',...rect(x-.44,-.42,x+.18,.42));for(let i=0;i<5;i++)for(let j=0;j<7;j++)if((i+j)%2)fill('#a7a6ad',...rect(x-.44+i*.124,-.42+j*.12,x-.316+i*.124,-.30+j*.12));
   cut('14th Annual',x-.585,0,.056,W,'#15264f',.010,T);fill('#c3202a',...rect(x-.43,-.50,x-.25,.50));cut('ANNUAL SHOW',x-.34,0,.092,W,null,0,{...T,squash:.94});cut('Collectors',x-.13,0,.115,'#c3202a',W,.014,{...T,slant:1});cut('NATIONALS',x+.06,0,.105,'#c3202a',W,.014,{...T,squash:.92});cut('Oak Brook, Illinois',x+.27,0,.058,W,'#15264f',.008,T);cut('April 2-6, 2014',x+.40,0,.050,W,null,0,T);
  });
 },
 // Cream under deep red, a white line round the waist. Flames like antlers from the nose to the tail over their own pink shadow.
 v0508(t){
  const k=studio(t,BUS),{flank,plan,fill,line,trace,curve,cut,blend}=k,P=PHOTO.v0508,W='#efece6';
  flank(()=>{
   ink(t,P[0],{fill:'#e2a07a'});ink(t,P[1],{line:'#9c1c26',w:.006});ink(t,P[1],{fill:blend(0,1.12,0,.28,'#c4222b','#d42c2e',[.6,'#e23a2c'],[1,'#cc262a'])});ink(t,P[2],{fill:'#f2563c'});ink(t,P[3],{fill:'#f7cf9c'});
  });
  plan(()=>{const T=across,V='#cbb27a',R='#8c1a24';
   // thin flames from the emblem back to the wing
   for(const s of [-1,1])k.fire(null,[[[[.95,s*.05],[1.6,s*.10],[2.2,s*.06],[2.9,s*.10],[3.55,s*.14]],.13],[[[.95,s*.14],[1.5,s*.24],[2.1,s*.17],[2.8,s*.27],[3.75,s*.33]],.14],[[[.95,s*.26],[1.45,s*.38],[2.0,s*.30],[2.6,s*.40],[3.40,s*.46]],.13],[[[.55,s*.42],[1.2,s*.52],[1.8,s*.47],[2.4,s*.56],[3.0,s*.58]],.12]],[{line:V,w:.026},{fill:R}]);
   for(const s of [-1,1])for(const p of [[[1.35,s*.18],[1.62,s*.20],[1.80,s*.12],[1.66,s*.06]],[[2.05,s*.30],[2.36,s*.34],[2.52,s*.24],[2.32,s*.17]]])trace(curve(p),{line:V,w:.014});
   const x=.86,O=o=>[[x-.40-o,-.34-o],[x-.34-o,0],[x-.40-o,.34+o],[x-.02,.44+o],[x+.12,.52+o],[x+.36+o,.42+o],[x+.42+o,0],[x+.36+o,-.42-o],[x+.12,-.52-o],[x-.02,-.44-o]];
   fill('#dcd9dd',...O(.035));fill('#1b1c22',...O(.012));fill(W,...O(0));cut('11',x+.27,0,.20,'#b99a4c','#1b1c22',.014,{...T,slant:1});cut('ANNUAL',x+.12,0,.062,'#b3202a',null,0,T);fill('#b3202a',...rect(x-.09,-.44,x+.07,.44));cut('CINCINNATI',x-.01,0,.090,W,null,0,{...T,squash:.92});cut('COLLECTORS',x-.165,0,.080,'#1b1c22',null,0,{...T,squash:.88});cut('NATIONALS',x-.285,0,.074,'#1b1c22',null,0,{...T,squash:.88});cut('APRIL 13-17 2011',x-.365,0,.036,'#b3202a',null,0,T);
  });
 },
};
// ---- the pick-up of the conventions: lower in the cab than the club's, nose down, on big hind wheels half under the sheet; on its cover a long low dome that ends short of the wing ----
const TR=-.040,sheet=d=>{let y=d<.22?mix(.380,.330,d/.22):d<.95?mix(.330,.225,smooth((d-.22)/.3)):d>3.62?mix(.225,.290,smooth((d-3.62)/.2)):.225;for(const [a,w,t,n] of [[.565,.420,.800,3.2],[3.225,.500,.392,6]]){const u=Math.abs(d-a)/w;if(u<1)y=Math.max(y,y+(t-y)*(1-u**n)**(1/2.2));}return y;};
const DOME=[1.075,2.735],DOMEW=d=>chain([[1.075,.560],[1.50,.548],[1.90,.500],[2.25,.400],[2.50,.270],[2.66,.130],[2.735,.012]],d),DOMEH=d=>chain([[1.075,1.418],[1.40,1.462],[1.80,1.478],[2.20,1.452],[2.45,1.400],[2.62,1.335],[2.70,1.290],[2.735,1.264]],d);
const TRUCKBODY={ownArchTrim:true,rake:TR,hem:sheet,well:()=>.45,floor:d=>Math.max(sheet(d)-.012,.215),arches:[[.36,.12,0,1],[.47,-.47,0,1]],
 roof:[[.120,1.300],[.200,1.440],[.285,1.535],[.400,1.560],[.560,1.576],[.760,1.576],[.920,1.558],[1.010,1.495],[1.055,1.390],[1.085,1.290]]};
// Left out: the club car's fairing with the joint round it, its shut lines and slots, both bumpers, and (line: false) the red lines of its tyres.
const clubless=o=>(p,c)=>{
 const all=f=>p.every(f),dark=c[0]+c[1]+c[2]<.55;
 if(all(([x,y,d])=>d>1.02&&d<2.84&&x<.645&&y>1.25)&&!all(([,y])=>Math.abs(y-1.262)<.0006)&&!all(([x,y,d])=>d>2.38&&x>.455&&y<1.28))return true;
 if(dark&&all(([x,y])=>x>.70&&y>.50&&y<1.215)&&(all(([,,d])=>d>.94&&d<1.045)||all(([,y,d])=>d>3.59&&d<3.86&&y<.74)||all(([,,d])=>d>3.68&&d<3.72)||all(([,y])=>Math.abs(y-.735)<.006)))return true;
 if(c[5]>.8&&all(([,y,d])=>y>.29&&y<.37&&(d<.36||d>3.72)))return true;
 return !!o.plainTyre&&c[0]>.70&&c[0]<.74&&c[1]<.03&&all(([x])=>x>.6);};
// Turns the normals of what lies on top of the cover to the light, where the artwork looks for them.
const upright=(g,from,c)=>{for(let k=from*STRIDE;k<g.v.length;k+=STRIDE)if(g.v[k+4]<0&&alike(g.v.slice(k+6,k+9),c))for(let j=3;j<6;j++)g.v[k+j]*=-1;};
// cover, dome: [colour, plated | true: takes the artwork]
const pickup=o=>(ctx,kit,tools,first)=>{
 const {g,G,hero,close,hi,far,paint,PAINT,side,dz,twin,line}=ctx,{range,grid,C,CHROME,METAL,steel,seal,grille,enamel,lin}=kit,{rod}=clubTools(kit).shop(ctx),[a]=ctx.frame;
 const skin=([c,m])=>[lin(c),m==='plated'?[CHROME[0],.12,1,0]:PAINT],[cc,cm]=skin(o.cover),[hc,hm]=skin(o.dome||o.cover);
 upright(g,a,[.78,.78,.72]);recoat(ctx,a,(p,c)=>alike(c,[.78,.78,.72]),cc,cm);if(o.under)recoat(ctx,a,(p,c)=>alike(c,[.30,.30,.28]),lin(o.under),PAINT);
 twin(()=>{
  // shut lines of the cab and the bed, the crease half way down, three sets of slots
  if(hi){const ink=tint(o.shut?lin(o.shut):paint,.18);for(const d of [.848,.945])line(side,[[d,1.200],[d,1.0],[d,.800]],.0050,ink,seal,.004);line(side,[[3.800,1.190],[3.800,1.0],[3.800,.790]],.0050,ink,seal,.004);line(side,range(8,t=>[mix(.960,3.900,t),.768]),.0026,ink,seal,.003);
   for(let k=0;k<3;k++)for(let j=0;j<(close?3:1);j++){const s=2.700+k*.362,y=.735-j*.032;line(side,[[s,y],[s+.290,y]],.0042,o.slot?lin(o.slot):ink,seal,.0035);}}
 });
 const b=g.n;
 twin(()=>{
  const n=hero?22:close?13:hi?7:4,q=hero?14:close?9:hi?6:3,T=1.262,at=(d,k)=>[DOMEW(d)*Math.sin(k*Math.PI/2),T-.004+Math.max(.001,DOMEH(d)-T+.004)*Math.max(0,1-Math.sin(k*Math.PI/2)**3)**.55,dz(d)];
  const ds=range(n,t=>mix(DOME[0],DOME[1],t<.8?t*1.05:mix(.84,1,(t-.8)*5)));
  grid(g,ds.map(d=>range(q,k=>at(d,k))),hc,hm,true);
  // its upright front, a hook on each side of it
  grid(g,range(q,k=>at(DOME[0],k)).map(p=>[p,[p[0],T-.004,p[2]]]),hc,hm,true);
  if(hi)rod([[.640,1.262,1.150],[.640,1.330,1.150],[.640,1.345,1.120],[.640,1.340,1.060]],.013,steel,CHROME,close?7:4);
 });
 upright(g,b,lin(o.dome?.[0]||o.cover[0]));
 // all of it goes up with the cover
 if(hero){for(const [i,j] of [[a,ctx.frame[1]],[b,g.n]])for(let k=i;k<j;k++){const s=k*STRIDE;g.v[s+13]=0;g.v[s+14]=1.225;g.v[s+15]=G.z0+1.120;g.v[s+16]=7.5;}}ctx.frame=[0,0];
};
const TRUCK={front:.600,wb:2.62,rake:TR,half:2.6,y:.80};
const RIDE={count:5,width:.0360,lip:.024,twist:0,caliper:undefined,dish:.050,polished:true,bright:true,hub:true,taper:[.90,1.05,1.40,1.95],cap:'#a4a6aa',front:{count:5,width:.0360,lip:.020,twist:0,dish:.014,polished:true,bright:true,hub:true,taper:[.86,1.0,1.40,2.00],cap:'#a4a6aa'}};

const flagged=(k,x,y,r,tilt=.16)=>{ // a star of ten facets, lit from one side
 const p=i=>{const a=i*Math.PI/5+tilt,q=i%2?r*.36:r;return [x+q*Math.sin(a),y+q*Math.cos(a)];};
 k.fill('#5b6880',...Array.from({length:10},(_,i)=>{const [a,b]=p(i);return [x+(a-x)*1.10,y+(b-y)*1.10];}));
 for(let i=0;i<10;i++)k.fill(i%2?'#8490a6':'#dfe4ec',[x,y],p(i),p(i+1));
};
Object.assign(ART,{
 // White below a blue belt with a red line. The cover blue at its edges, white down the middle, with the board of the show on its wing.
 h1526(t){
  const k=studio(t,TRUCK),{flank,plan,rear,fill,line,cut,curve,trace}=k,B='#1a55b8',W='#f2f2ef',N='#22378c',R='#c8242c',serif={font:'600',face:"Georgia, 'Times New Roman', serif"};
  flank(()=>{
   fill(B,...rect(-1,1.102,5,1.62));
   trace(curve([[-.02,.985],[.10,1.022],[.40,1.032],[2.0,1.036],[4.1,1.036]]),{line:R,w:.013});
   cut('Charity',2.41,.895,.150,N,null,0,{...serif,squash:1.10});
   {const x=1.94,y=.885;fill('#f2a62a',...Array.from({length:10},(_,i)=>{const a=i*Math.PI/5+.22,r=i%2?.060:.125;return [x+r*Math.sin(a),y+r*Math.cos(a)];}));}
   cut("Children's Hospital Fund",1.84,.668,.086,N,null,0,{...serif,squash:1.0});fill(N,...rect(1.07,.594,2.62,.606));
   fill('#21489c',...rect(1.10,.380,1.61,.580));cut('2004',1.355,.496,.112,W,null,0,serif);fill(W,...rect(1.16,.412,1.55,.422));
  });
  rear(()=>{fill(B,...rect(-1,1.100,1,1.30));line(R,.013,[-1,1.034],[1,1.034]);});
  plan(()=>{const T=across;
   fill(W,...rect(-.2,-.62,1.062,.62));fill(B,...rect(1.062,-1,5,1));
   fill(W,[1.06,-.60],[1.9,-.56],[2.35,-.45],[2.72,-.42],[3.05,-.46],[4.45,-.52],[4.45,.52],[3.05,.46],[2.72,.42],[2.35,.45],[1.9,.56],[1.06,.60]);
   for(let s=-1;s<2;s+=2)for(let j=0;j<4;j++)fill('#27313f',...rect(2.40+j*.14,s*.470,2.438+j*.14,s*.640));
   // the board: a dark plate with a lit road, the year in red, the place under it
   const x=3.72;fill('#b8222a',...rect(x-.33,-.42,x+.30,.42));fill('#1d1f27',...rect(x-.31,-.40,x+.28,.40));fill('#d9a441',[x-.10,-.36],[x+.14,-.18],[x+.14,.18],[x-.10,.36]);fill('#2c4f9c',...rect(x+.14,-.36,x+.24,.36));
   cut('18th',x+.02,0,.15,W,'#1d1f27',.012,{...T,slant:1});cut('COLLECTORS CONVENTION',x-.17,0,.046,W,null,0,{...T,squash:.92});cut('IRVINE, CA · OCT 6-10 2004',x-.25,0,.034,'#f0c860',null,0,{...T,squash:.92});
  });
 },
 // Pearl white under a blue cab, belt and cover. Four red stripes wave back and end in torn flames; steel stars over them.
 x0566(t){
  const k=studio(t,TRUCK),{flank,plan,rear,fill,line,trace,curve}=k,B='#1a4fb4',R='#e0282e',W='#f4f3ee';
  const wave=(a,b)=>trace(curve([...a,...b],true),{fill:R});
  flank(()=>{
   fill(B,[-1,.985],[.02,1.035],[.30,1.068],[5,1.075],[5,1.7],[-1,1.7]);
   // the nose is red, white licks cut into it
   fill(R,[-1,.30],[-1,.985],[.02,1.035],[.34,1.045],[.22,.950],[.09,.835],[.28,.860],[.16,.760],[.05,.660],[.20,.715],[.10,.610],[.03,.520],[.21,.585],[.12,.500],[.02,.420],[.17,.455],[.08,.390],[-.02,.330]);
   for(const p of [[[-.05,.80],[.06,.90],[.20,.99],[.05,.88]],[[-.06,.62],[.04,.73],[.14,.80],[.03,.70]],[[-.05,.46],[.03,.57],[.12,.63],[.02,.53]]])trace(curve(p,true),{fill:W});
   wave([[.47,.895],[.62,.965],[.79,.997],[.95,1.004],[1.15,.985],[1.40,.945],[1.60,.930],[1.80,.938],[2.05,.980],[2.24,1.008],[2.45,1.010],[2.70,.990],[2.95,.955],[3.20,.930],[3.40,.945],[3.60,.985],[3.80,1.002],[3.96,.998]],[[3.86,.972],[3.96,.958],[3.84,.945],[3.93,.915],[3.78,.905],[3.55,.912],[3.30,.890],[3.05,.872],[2.80,.872],[2.55,.900],[2.30,.925],[2.05,.925],[1.80,.890],[1.55,.852],[1.30,.852],[1.05,.885],[.85,.912],[.65,.912]]);
   wave([[.49,.768],[.65,.808],[.83,.815],[1.05,.790],[1.25,.752],[1.45,.735],[1.65,.745],[1.85,.785],[2.05,.820],[2.25,.826],[2.45,.808],[2.70,.768],[2.95,.752],[3.20,.772],[3.45,.808],[3.65,.818],[3.84,.808]],[[3.74,.790],[3.83,.775],[3.72,.762],[3.80,.735],[3.60,.722],[3.35,.722],[3.10,.690],[2.85,.665],[2.65,.678],[2.40,.728],[2.15,.750],[1.90,.735],[1.65,.695],[1.45,.672],[1.25,.660],[1.05,.690],[.85,.728],[.65,.752]]);
   wave([[.80,.585],[1.0,.576],[1.20,.565],[1.40,.570],[1.60,.600],[1.80,.636],[2.0,.650],[2.20,.640],[2.45,.606],[2.70,.574],[2.92,.572],[3.12,.602],[3.32,.638],[3.52,.640],[3.72,.622]],[[3.60,.606],[3.71,.592],[3.58,.580],[3.66,.552],[3.45,.545],[3.25,.560],[3.05,.532],[2.85,.494],[2.60,.490],[2.35,.512],[2.10,.545],[1.85,.566],[1.60,.552],[1.35,.512],[1.10,.484],[.80,.492]]);
   wave([[.84,.402],[1.05,.396],[1.25,.400],[1.45,.430],[1.65,.460],[1.85,.466],[2.05,.456],[2.30,.424],[2.55,.398],[2.75,.408],[2.95,.448],[3.15,.468],[3.40,.446]],[[3.28,.430],[3.38,.412],[3.26,.405],[3.33,.378],[3.10,.378],[2.90,.372],[2.70,.334],[2.50,.318],[2.25,.330],[2.0,.364],[1.75,.386],[1.50,.386],[1.25,.356],[1.05,.318],[.84,.306]]);
   for(const [x,y,r] of [[.927,.843,.155],[1.333,.767,.135],[1.690,.673,.160],[2.127,.823,.145],[2.573,.777,.165],[3.007,.817,.210],[3.453,.690,.235],[2.407,.450,.215],[1.890,.377,.130],[1.170,.350,.110],[3.893,.567,.140],[.317,.877,.090]])flagged(k,x,y,r);
   for(const [x,y] of [[.653,.860],[1.577,.943],[1.807,.873],[1.110,.673],[1.010,.493],[1.470,.490],[2.083,.507],[1.513,.280],[2.610,.280],[2.740,.943],[2.743,.657],[3.337,.947],[3.090,.473],[3.703,.477],[.050,.683],[.047,.510]])flagged(k,x,y,.054);
  });
  rear(()=>fill(B,...rect(-1,1.075,1,1.30)));
  plan(()=>{fill(B,...rect(-1,-1,5,1));
   for(const s of [-1,1]){line(R,.022,[1.12,s*.715],[3.05,s*.715],[4.40,s*.700]);line(W,.012,[1.12,s*.690],[3.05,s*.690],[4.40,s*.672]);
    trace(curve([[1.10,s*.36],[1.7,s*.33],[2.2,s*.22],[2.62,s*.03]]),{line:R,w:.018});trace(curve([[1.10,s*.33],[1.7,s*.30],[2.2,s*.19],[2.55,s*.02]]),{line:W,w:.010});
    line(R,.018,[.20,s*.30],[1.02,s*.36]);line(W,.010,[.20,s*.27],[1.02,s*.33]);}
  });
 },
 // Candy red. A black flame from the nose down across the door, silver lines round it, fire between its tongues; the cover black.
 p2189(t){
  const k=studio(t,TRUCK),{flank,plan,fill,line,trace,curve,disc,c,X,Y,M}=k,P=PHOTO.p2189,S='#cfc6d0',K='#0b0b0d';
  // a glow that fades into the candy
  const glow=(x,y,r,a='#ffb03a',b='rgba(232,84,24,.75)')=>{c.save();c.translate(X(x),Y(y));c.scale(1,t.scaleY());const g=c.createRadialGradient(0,0,0,0,0,r*M);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(1,'rgba(200,40,24,0)');c.fillStyle=g;c.fillRect(-r*M,-r*M,2*r*M,2*r*M);c.restore();};
  flank(()=>{
   for(const [x,y,r] of [[1.34,.77,.17],[1.55,.83,.11],[1.22,.95,.11],[2.11,.50,.17],[2.12,.33,.22],[1.32,.31,.15],[1.75,.29,.15],[1.09,.58,.10],[1.09,.37,.09],[2.20,.83,.13],[2.45,.78,.09],[2.71,.88,.10],[2.90,.80,.10],[2.52,.33,.10],[3.42,.53,.11],[2.90,.53,.09],[3.14,.44,.08],[2.35,.73,.08],[2.08,.78,.08]])glow(x,y,r);
   ink(t,P[0],{fill:'#ee7a22'});ink(t,P[1],{fill:'#fcc648'});
   // the nose, where the photograph holds a reflection: from the other picture
   glow(.080,.50,.075);trace(curve([[.066,.60],[.080,.66],[.100,.60],[.086,.50],[.094,.40],[.078,.37],[.070,.46]],true),{fill:'#fcc648'});
   ink(t,P[2],{fill:K,line:K,w:.004});trace(curve([[.40,.975],[.30,.940],[.21,.870],[.150,.785],[.115,.700],[.105,.655],[.145,.690],[.215,.760],[.30,.822],[.40,.848],[.40,.91]],true),{fill:K});
   ink(t,P[3],{fill:S});
   for(const p of [[[.36,.990],[.26,.950],[.17,.875],[.110,.780],[.080,.670],[.092,.620],[.135,.655],[.21,.735],[.30,.805],[.36,.835]],[[.40,1.030],[.28,1.008],[.16,.945],[.07,.850],[.02,.740]],[[.36,.820],[.27,.760],[.19,.670],[.13,.560],[.11,.440],[.14,.370]],[[.055,.36],[.052,.55],[.072,.70],[.115,.62],[.105,.52],[.115,.42]],[[3.74,.985],[3.84,.965],[3.98,.975]],[[3.72,.900],[3.84,.880],[3.98,.900]],[[3.72,.560],[3.84,.600],[3.98,.690]],[[3.70,.480],[3.82,.440],[3.90,.330]]])trace(curve(p),{line:S,w:.0125});
   trace(curve([[.02,1.075],[.10,1.060],[.40,1.075],[2.0,1.072],[3.95,1.072]]),{line:'#3a1014',w:.012});
  });
  plan(()=>fill(K,...rect(1.07,-1,5,1)));
 },
 // Black in the middle of a fire: white heat along the sills that turns yellow, orange and red between black tongues. All above the belt is plated.
 l7864(t){
  const k=studio(t,TRUCK),{flank,plan,rear,fill,line,blend}=k,P=PHOTO.l7864,CH='#c9cfd5';
  const burn=o=>{ink(t,P[0],{fill:'#8a1626',...o});ink(t,P[1],{fill:'#e4281f',...o});ink(t,P[2],{fill:'#fb8a22',...o});ink(t,P[3],{fill:blend(0,.66,0,.24,'#ffd83c','#fff08a',[.75,'#fffbe0'],[1,'#fffdf4']),...o});};
  flank(()=>{
   fill(CH,...rect(-1,1.085,5,1.7));
   fill('#ffef9a',...rect(2.68,.0,3.72,.49));burn({});fill('#fffdf4',...rect(.93,.0,2.76,.290));fill('#ffef9a',...rect(3.64,.0,5,.33));fill('#ffef9a',...rect(-1,.0,.20,.43));
   fill('#0b0b0d',...rect(-1,.0,.040,1.085));fill(blend(0,.80,0,.26,'rgba(138,22,38,0)','#c81f22',[.42,'#f0551f'],[.62,'#fb9a26'],[1,'#fff08a']),...rect(-1,.0,.040,.80));
  });
  rear(()=>{fill(CH,...rect(-1,1.085,1,1.3));burn({dx:-1.90});});
  plan(()=>fill(CH,...rect(-1,-1,5,1)));
 },
});
// ---- the beetle of 1968: mirrors, handles and lamps are the full-size car's; on most of these an injected eight stands in the bonnet in place of the blower ----
const bugless=o=>(p,c)=>{
 const all=f=>p.every(f),plated=c[4]<.6&&c[5]>=.85,near=(v,a)=>Math.abs(v-a)<.004;
 if(all(([x,y,d])=>x>.59&&y>1.03&&y<1.21&&d>.98&&d<1.08)&&(plated||c[5]>.9))return true;
 if(all(([x,y,d])=>x>.60&&y>.86&&y<.945&&d>1.70&&d<1.87)&&plated)return true;
 if(all(([x,y,d])=>x>.60&&y>.48&&y<.89&&d>1.08&&d<1.116)&&!all(([x])=>x<.655)&&o.hinges===false)return true;
 if(o.lined===false&&near(c[0],.72)&&near(c[1],.03)&&near(c[2],.02))return true;
 if(!o.blown&&all(([x,y,d])=>x<.50&&d>.27&&d<1.04)&&all(([x,y,d])=>y>.70)&&!(c[5]<.5&&c[4]>.10&&c[4]<.12&&c[6]>.5)&&!painted(c,o)&&!(near(c[0],.83)&&near(c[2],.82))&&!(c[4]>.8&&c[0]<.03&&all(([,y])=>y<1.0)))return true;
 return false;};
const painted=(c,o)=>o.body.every((v,i)=>[1,.45,.5,.15].some(k=>Math.abs(c[i]-v*k)<.004));
const beetle=o=>(ctx,kit,tools,first)=>{
 const {g,G,hero,close,hi,far,paint,PAINT,dz,twin,pane,screen,rail}=ctx,{range,grid,C,CHROME,METAL,steel,seal,enamel,grille,lin}=kit,{rod,box,drum}=clubTools(kit).shop(ctx),W=[.83,.83,.82];
 const wing=o.wings?[lin(o.wings),C(.17,.03,.88)]:[paint,PAINT];
 // wings and lamps in one colour, as cast
 recoat(ctx,first,(p,c)=>alike(c,W),...wing);
 if(o.wings!==undefined||!o.lens)recoat(ctx,first,([x,y,d],c,m)=>d<.13&&x>.40&&y>.46&&y<.76,...wing);
 if(o.frames&&hi){const P=(d,y)=>{const p=pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+.012,p[1],p[2]];},c=lin(o.frames),m=C(.30,.55,.6),k={sides:hero?7:4,c,m,up:[1,0,0]};
  const round=(ps)=>{const n=ps.length,q=[];ps.forEach((p,i)=>{const a=ps[(i+n-1)%n],b=ps[(i+1)%n],cut=e=>{const l=Math.hypot(e[0]-p[0],e[1]-p[1]),t=Math.min(.45,p[2]/l);return [mix(p[0],e[0],t),mix(p[1],e[1],t)];},[u,v]=[cut(a),cut(b)];q.push(...range(hero?5:close?3:2,t=>[(1-t)**2*u[0]+2*t*(1-t)*p[0]+t*t*v[0],(1-t)**2*u[1]+2*t*(1-t)*p[1]+t*t*v[1]]));});q.push(q[0]);return q;};
  twin(()=>{for(const s of [[[1.175,1.072,.03],[1.888,1.072,.05],[1.888,1.424,.08],[1.396,1.410,.14]],[[1.964,1.076,.04],[2.484,1.088,.10],[2.610,1.168,.09],[2.386,1.358,.16],[1.964,1.422,.05]]])g.tube(round(s).map(([d,y])=>P(d,y)),.0125,.0095,k);
   g.tube([...range(close?8:4,t=>{const p=screen(0,mix(.02,.97,t),.875);return [p[0],p[1]+.006,p[2]-.006];}),...range(close?10:4,t=>{const p=screen(0,.985,mix(.86,0,t));return [p[0],p[1]+.007,p[2]-.004];})],.0120,.0100,{sides:hero?5:4,c,m});});}
 // (the louvres under the back window are for a close look)
 if(!hero&&!far)sift(ctx,ctx.frame,p=>p.every(([x,y,d])=>x<.38&&y>1.10&&y<1.215&&d>2.80&&d<3.10)&&p.every(([x],i)=>Math.abs(x-p[(i+1)%3][0])<.030));
 if(o.blown||far)return;
 // the engine: a bright block with its covers, an inlet log, eight stacks, a magneto ahead of them
 const Y=.93,form=(rows,e=4.5,seg=14)=>g.loft(rows.map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e})),{seg:hero?seg+6:close?seg:6,sub:1,c:steel,m:CHROME});
 form([[.375,.250,.66,Y+.035],[.390,.290,.65,Y+.060],[.900,.290,.72,Y+.070],[.920,.250,.73,Y+.050]]);
 form([[.415,.130,Y+.02,Y+.125],[.430,.165,Y+.02,Y+.145],[.870,.165,Y+.02,Y+.150],[.885,.130,Y+.02,Y+.130]],3.6);
 if(hi)for(let j=0;j<(close?6:3);j++)box(0,Y+.150,.470+j*(close?.072:.15),.120,.012,.016);
 drum([0,Y+.060,.360],'y',[[.050,-.12],[.056,-.02],[.056,.050],[.040,.068],[.0005,.070]],steel,CHROME,close?14:6);
 drum([0,Y-.060,.352],'z',[[.0005,-.034],[.070,-.032],[.078,-.022],[.078,.030]],steel,CHROME,close?16:6);
 twin(()=>{
  g.loft([[.400,.090],[.415,.115],[.880,.115],[.895,.090]].map(([d,w])=>({x:.205,z:dz(d),w,bot:Y-.055,top:Y+.028,e:3.4})),{seg:close?14:7,sub:1,c:steel,m:CHROME});
  for(let j=0;j<4;j++){const d=.468+j*.118,p=[.085,Y+.100,d],q=[.128,Y+.255,d-.010],u=hero?16:close?8:4;
   rod([p,q],.030,steel,CHROME,u);
   if(!close)continue;{drum(q,'y',[[.030,-.016],[.043,.004],[.045,.012],[.037,.014],[.031,.002]],steel,CHROME,u);drum([q[0],q[1]-.002,q[2]],'y',[[.031,0],[.0005,.001]],[.006,.007,.009],grille,u);}
   if(hero)rod([[.150,Y+.010,d+.03],[.205,Y+.075,d+.02],[.060,Y+.115,.395]],.0055,[.035,.037,.042],enamel,4);}
 });
};
const BUG={front:.518,wb:2.4,rake:-.032,half:2.4,y:.96};
const DISC5=rims('redline',{light:true,cap:'#c9ccd2',c:'#e4e6ea'}),MAG={wheel:{count:5,width:.0360,lip:.026,twist:0,dish:.026,polished:true,bright:true,hub:true,caliper:undefined,taper:[.72,.92,1.35,1.9],cap:'#a4a6aa'}};
Object.assign(ART,{
 // Pink over plate with white wings and nothing else.
 gdf80(){},
 // Blue metalflake, wings white. A banner of fire on each door over white bars edged in red; two white stripes from the nose to the tail, the board of the show on the roof.
 blr43(t){
  const k=studio(t,BUG),{flank,plan,rear,fill,line,trace,curve,cut}=k,W='#f3f3f1',R='#cf2026',B='#1548b0',K='#101114';
  const bar=(...p)=>{fill(W,...p);trace((m,l)=>{m(...p[0]);for(const q of p.slice(1))l(...q);l(...p[0]);},{line:R,w:.014,join:'miter'});};
  flank(()=>{
   // white sill, white under the belt, the bars between them
   bar([.92,.960],[1.10,.972],[1.40,.985],[1.46,.860],[1.36,.830],[1.30,.905],[1.16,.950]);bar([1.47,.986],[2.12,.992],[1.94,.955],[1.80,.900],[1.52,.860]);
   line(R,.014,[.80,.955],[1.45,.985],[2.12,.996],[2.72,1.012]);
   bar([1.0,.352],[1.0,.418],[1.42,.432],[1.39,.600],[1.57,.590],[1.62,.440],[1.71,.442],[1.67,.578],[1.85,.566],[1.90,.448],[2.42,.462],[2.42,.33]);
   const F=[[1.115,.400],[1.075,.500],[1.080,.610],[1.140,.720],[1.250,.800],[1.420,.838],[1.640,.850],[1.860,.870],[2.060,.915],[2.200,.985],[2.330,1.040],[2.440,1.055],[2.350,.985],[2.260,.905],[2.420,.930],[2.330,.850],[2.200,.790],[2.370,.790],[2.240,.700],[2.060,.615],[1.850,.565],[1.620,.565],[1.420,.590],[1.260,.590],[1.170,.540],[1.140,.470]];
   trace(curve(F.map(([x,y])=>[x+.016,y-.022]),true),{line:K,w:.026,fill:K});trace(curve(F,true),{line:'#d9dadd',w:.030});trace(curve(F,true),{fill:'#cb2027'});
   for(const p of [[[1.90,.890],[2.08,.930],[2.24,1.0]],[[2.00,.800],[2.16,.830],[2.30,.885]],[[2.02,.690],[2.14,.725],[2.26,.765]]])trace(curve(p),{line:'#e9a01f',w:.012});
   cut('28th ANNUAL',1.640,.714,.128,'#f6c92a','#7f1015',.010,{slant:1,squash:.88});
   cut('Racing',.985,.868,.062,W,null,0,{slant:1,turn:(t.flipped()?1:-1)*.10,font:'italic 600',face:"'Brush Script MT','Segoe Script','Snell Roundhand',cursive,serif"});
  });
  const pair2=(a,b,w0,w1)=>{for(const s of [-1,1])bar([a,s*.030],[a,s*w0],[b,s*w1],[b,s*.030]);};
  plan(()=>{const T=across;
   pair2(.045,.325,.120,.190);pair2(1.0,3.6,.190,.190);
   const x=2.33,O=o=>[[x-.30-o,-.20-o],[x-.30-o,.20+o],[x-.12,.34+o],[x+.14,.34+o],[x+.30+o,.16],[x+.30+o,-.16],[x+.14,-.34-o],[x-.12,-.34-o]];
   fill(K,...O(.030));fill(W,...O(.014));fill('#b81c22',...O(0));fill('#1b1d24',...rect(x-.05,-.33,x+.10,.33));fill('#f0a51c',...rect(x+.10,-.30,x+.13,.30));
   cut('28th',x-.175,0,.15,W,K,.012,{...T,slant:1});cut('COLLECTORS',x+.025,0,.080,'#f6c92a',null,0,{...T,squash:.92});cut('CONVENTION',x+.175,0,.054,W,null,0,T);cut('LOS ANGELES 2014',x+.245,0,.032,W,null,0,T);
  });
  rear(()=>{for(const s of [-1,1])bar([s*.060,.45],[s*.060,1.8],[s*.190,1.8],[s*.170,.45]);});
 },
 // Pink over plate. A black band from the bonnet to the hind wing with a number on a white disc, small plates of the trade.
 l2100(t){
  const k=studio(t,BUG),{flank,fill,line,trace,curve,cut,disc}=k,K='#0d0d10',W='#efeff3',R='#d0242c';
  flank(()=>{
   trace((m,l,b)=>{m(.60,.962);l(1.0,.968);l(1.6,.974);l(2.30,.980);l(2.72,.984);b(2.56,.955,2.46,.875,2.40,.745);l(1.03,.742);b(.98,.835,.86,.915,.60,.962);},{fill:K});
   fill(K,...rect(1.02,.712,2.39,.726));
   cut('VOLKSWAGEN',2.268,.935,.031,W,null,0,{squash:1.62,font:'700'});
   disc(W,1.885,.690,.228);
   cut('7',1.885,.678,.315,K,null,0,{slant:1,squash:1.02});
   // plates: a hexagon, a black tongue of fire, a sparking-plug box, a ring
   const hex=(o)=>[[1.095-.125-o,.862],[1.095-.075,.800-o],[1.095+.075,.800-o],[1.095+.125+o,.862],[1.095+.02,.925+o],[1.095-.02,.925+o]];
   fill('#7fa9d8',...hex(.010));fill('#e9f0f8',...hex(0));cut('SPEED',1.095,.862,.040,'#4b7fc0',null,0,{slant:1,squash:1.1});
   trace(curve([[1.07,.575],[1.10,.625],[1.18,.655],[1.30,.655],[1.38,.668],[1.44,.700],[1.41,.640],[1.36,.600],[1.27,.575],[1.17,.590]],true),{fill:K});cut('RACING',1.235,.622,.046,W,null,0,{slant:1,squash:.95});
   fill(W,...rect(1.12,.418,1.33,.532));fill(R,[1.13,.428],[1.225,.428],[1.225,.455],[1.13,.455]);fill(K,[1.225,.428],[1.32,.428],[1.32,.455],[1.225,.455]);fill(R,...rect(1.13,.497,1.225,.522));fill(K,...rect(1.225,.497,1.32,.522));cut('SPARK',1.225,.476,.032,K,null,0,{squash:1.15});
   disc(W,2.215,.490,.054);disc('#a8146a',2.215,.490,.044);disc(W,2.215,.490,.034);disc('#a8146a',2.215,.490,.024);
  });
 },
 // Green over plate. Along the sill a white line and two of lime with olive between; a thin olive line that turns up ahead of the door and runs back along the waist.
 h2935(t){
  const k=studio(t,BUG),{flank,plan,fill,line}=k,O='#76721a',L='#c6dc3c',W='#e9ece4';
  flank(()=>{
   fill(L,...rect(1.0,.395,2.46,.545));fill(O,...rect(1.0,.428,2.46,.518));fill(W,...rect(1.0,.566,2.46,.590));
   k.trace((m,l)=>{m(1.62,.664);l(1.04,.664);l(.865,.955);l(1.66,.965);},{line:O,w:.034,join:'miter'});
  });
  plan(()=>{for(const [a,b] of [[1.0,3.6]]){fill(L,...rect(a,-.150,b,.150));fill(O,...rect(a,-.122,b,.122));for(const s of [-1,1])line(W,.018,[a,s*.180],[b,s*.180]);}});
 },
});
const busTrim=(key,o,{shape,after=[]}={})=>({...SPOKED,shape:{...BUSBODY,...shape,cabin:{...BUSBODY.cabin,paint:o.top}},drop:busless,after:several(windows(o),...after),art:ART[key]});
const FAN=rims('fan',{light:true,cap:'#8f9196'});
const bugTrim=(key,o,{shape,after=[],wheel}={})=>{o.body=[1,3,5].map(i=>(parseInt(o.body.slice(i,i+2),16)/255)**2.2);return {wheel,shape:{rake:BUG.rake,...shape},drop:bugless(o),after:several(beetle(o),...after),art:ART[key]};};
const truckTrim=(key,o,{shape,after=[],wheel}={})=>({wheel:{...RIDE,...wheel},shape:{...TRUCKBODY,...shape},drop:clubless(o),after:several(pickup(o),...after),art:ART[key]});
export const TRIM={
 'cv-gdf80':bugTrim('gdf80',{body:'#c21a78',wings:'#eceae4',blown:true},{wheel:bare,after:[DISC5]}),
 'cv-blr43':bugTrim('blr43',{body:'#1548b0',wings:'#f3f3f1',lined:false,frames:'#c4c7cc'},{...MAG,shape:{trimming:['#a51b1f','#1b1c20',true]},after:[branded('RACE TEAM',[0,1],{h:.040}),glazed('#10141a',false)]}),
 'cv-l2100':bugTrim('l2100',{body:'#c4187c'},{wheel:bare,shape:{trimming:['#26272b','#3a3b40',true]},after:[(...a)=>(a[0].close?FAN:DISC5)(...a),glazed('#14100f')]}),
 'cv-h2935':bugTrim('h2935',{body:'#0a8a44',lined:false},{wheel:bare,shape:{trimming:['#8a6238','#5a4026',true]},after:[DISC5,redline([0,1],{at:.66,w:.026,c:'#c8142a'})]}),
 'cv-v0519':busTrim('v0519',{top:'#0b0f22',pipe:'#101116'},{shape:{cap:[.004,.006,.020],shelf:[.004,.006,.020],trimming:['#9c1236','#1b1c20',true]}}),
 'cv-dmj06':busTrim('dmj06',{top:'#1450b4',vee:null},{shape:{rivet:[.75,.76,.78]},after:[glazed('#0a0b0d')]}),
 'cv-blr36':busTrim('blr36',{top:'#ea3c1e',bolt:false,vee:'#ea3c1e',line:'#f3f0f1',thick:.030,waist:['#f3f0f1',1.155,1.256]},{shape:{rivet:[.42,.43,.45]},after:[glazed('#0a0b0d'),branded('OAK BROOK',[1],{h:.052})]}),
 'cv-v0508':busTrim('v0508',{top:'#6b1326',vee:'#6b1326',line:'#f0ece4',waist:['#f0ece4',1.176,1.200]},{shape:{cap:[.14,.006,.018],shelf:[.14,.006,.018],trimming:['#8c1a2c','#1b1c20',true]}}),
 'cv-h1526':truckTrim('h1526',{cover:['#1a55b8',true],dome:['#f2f2ef',true],under:'#1f8fd0',plainTyre:true,slot:'#8f9094'},{shape:{trimming:['#1b3f8c','#1b1c20']},after:[glazed('#0a1c5a')],wheel:{width:.0200,taper:[1.3,1,.9,.9],front:{count:5,width:.050,lip:.012,twist:0,dish:.010,polished:true,bright:true,holes:[.150,.030],cap:'#101114'}}}),
 'cv-x0566':truckTrim('x0566',{cover:['#1a4fb4',true],under:'#1a4fb4',plainTyre:true,slot:'#a3a7b0'},{shape:{cabin:{paint:'#1a4fb4'}},after:[branded('DRAG TRUCK',[0,1],{h:.036})]}),
 'cv-p2189':truckTrim('p2189',{cover:['#101113',true],under:'#101113'},{shape:{trimming:['#26272b','#1b1c20']},after:[glazed('#0a0b0d')]}),
 'cv-l7864':truckTrim('l7864',{cover:['#d6d9de','plated'],under:'#8b8d92'},{shape:{cabin:{paint:'#cfd3d8',plated:true},trimming:['#3a1c1c','#1b1c20']},after:[glazed('#1c0d0d')]}),
};
// What was traced: by car, from the bottom layer up.
const PHOTO={
 v0508:['I0D3x3w1wnvZw1v-vCw0vZv_w1v_wgvZw8w1wTvOwrvTwpvPxrwix0w6wEw0xqvVwavZw1vZvZv-u_vZvNvZw0v_wfvZwDw2wgvZwkw2w7v-v_v-uMvYvsvYvSv-vWvWvMv_vXvXw3vZw6w2wrvZw3v-w0vYwmvZwmw6w1vYw7w1w5w3w0w3w5w2wev_wivVwzwew1v-vYvZvrvKw4v-wsv_w5vYwjwawEwsw2v-vWvUwfwcw2v_w0vXvNvMvJvNw0vZw2w0wnw1wlwgw1vZvTvSv_vZxgw3wZw5wEwrv-vYvVvYvMvLwbv_w6w3w7v_w7w2waw0w2v-vZv-vPvWv8vTvLvRv_v-waw2w6v-wcw4w7v_wjw3wew4wav_w4vZvKvXvTw0vRvZv0vWvzvTvTw1v_w2w5w4vZw3w1w3w6w2wevZwiw4wbw6v_w3viv-vVw2vTvYv6v_vZvZw2vYwVw2w7v-w0vYvHvYvQw2v9vZvMvQvVv-w0vYwHw3wZwcw6v-vZvYuUvOvFv-vMw1vKvZvGvMw7v-wlw5wevYw9w2w5v-wmw5wpw0wHvYwgvYwgw0wovXw6vYwfw2w7vYwwvTw9w0wpw7w2v-v-v-vTv-vUvXwDvNw6vYv-v-vUw0vxwavXw3vNw3v-v-wdvWwtvUw3vZvZv_vwwavAw6uIvXuJw9v0vOvrvNvEw0vYw5vVvXvEw0vVvOvVvZvHvPvTvOvYv-vWvOvCvNvIvBvXvXvVw2v_w4vVvXvUw6vSvWvtw0tfw4vSw3vZw3w1w5vJw6vVw5w0w3wnw2wIwaw7w7vYw2vUvZvYw9w9w5wlv_wavZw8w5wcwiw4wgvYw8vKw3vDvYvYvZv-vWw1v_wlw4w3v_v-vYvUvXvTvZvvw2vQvZvdvDw5vVw8v_whw2w1vZv_vZvVv_vYvZvMw0vqw6vAvWvXvWvFvNwivXwkw4vZvWvQvXvPvZvNw1u_wmvew4vDw6vYv-w1vZwmvTw2vZv_v-vVv-vSw1w1vZwvvUvZv-vHw0vJw8vUw7vHwdvwwCvGwjv-w0vYw6v-wJw4w7wivXwqv-wsw2wzwbwbw6w1w3vnw7vww9vuw3vLv_vYw3w2w9vXwbvZv_v_vQvSw5vAwkvGw1tAvSvSw1vYw2vSvYvHv_vWvMvXvZw2vXvYvXvZvPvMvMvOvJv-vTvRvNvUvIv-v-v-w3w9wkv_w6wawcv-w6w1w7w6w4w5w9w6wbw0w2vZw0vEvuvZvPvVvWvOvtv-w6w3wbw7whw6w8w0wdw4wfwfwzwnwGwAwLvRvWvKvJv-w1wbwewlwjwQwvwkwawqw8wEw7w3v-vZvYvBvRw0v-wrw3wuv-wfw9wnw5w3v-w0vZvQvXw1vYwEvZwtwawww5wxw4wHw2wvvVw9v_w1w3waw1wCvWw1v-vVv_w4vXvZvYvgw2vOvYwlvYwNv-wZwixawawew1w3w1vQw2 HXCSv3vVu-vMvXvYw2vZwlvXwgv-wovVw5w3w8wbwaw8wkwcwhw6w3v-v_vZvFvLvTvRv_vUw3vYwfwcw6w1wgwbw8w1w2vZvVv-vQvRwow5w9w4wkwfwrwbw7w0vYvYw5vWvMvTw1vZw4v_wkw2wnv_w3v_vZv-vPv_whvZwlw1v_w3vWw1w0w1w2w0wIv_vXw4vNw5v8wfvHw1vIw5 G-AhvtvYvUvUvNvGvVvDw9vZwhw0wrw5wdw5wswwwgw9w8w1w0vYw4vXvOvRv-v-w2v-wBwkw1w2v-w2v9wa N7zOvqvSvxvOvCvLvSvNwcv_wkw5wjw5wqwcwewcwhwn LjAGvMvYvMvRvPvKvYvKwbv-wow5wkw8wowdv-w2vLvYvZw4waw5wgw4w2w1v_w3vFw2vHvXvYw1v_w5wcw5w4w3 EGC0vPvWvTvXw0vZw6v-w8w2wgvUw4vYv_v_vMw7vRw1wkvQw3vWwdvSwkv_wbwhwdwdw0w3vVw3 FnClvWvXvIvVvZvXwFvSw6w0w6vXw6w2wswjw0w2vww7 DrCevOvUvYvXw9vTwnv_www1wdw6w4w4vNw6vsw7 AyCivJvXvjvJvMvUvYvVwgw0wfw2wwwawlwjw4w7 ORAhv2vLvKvLv_v-w2v_wAwewaw1vrvNvTvWw5v_wew5wSwmw3w3v_w2vFvTvXw1wmw8wbwa EmCsvxvXv-v-w1v-wpvXwnvVw9w3wnwcvXw3 GnCavIvFwivWwbw6w1v_vXvVw1vYwbwbwbwgv_w3vTw3vUv_ GlBbvJvTvNvRv8vgvLvRvMvWvXvYwdw2wzwiwxwvwOwC AOCCvPv_vKvXvrvJvNvRwQwjwqw6w9w8 J7AKvKvXvyvJvQvZw0v-w8v-waw3wcw0wqwfw9wcv_w2 CpCFvevDvSvSv_vYw5v-wkwbwFwsw0w2 BnBJvEv_v_v-w5v-xavYwdvYw2w2vZw8 N7BpvXvZw7vYw5w2wcvRw8w1wnw7v-w3vPw3 Fdzfw5vPvUvVw1v_wQw2wlw5v_w1vAvZvLw1vTw3 MnBpw2v-wivZw2vZvYvYw6vTwiw0w7w3v-w4vRw0w4w4vKwa z6CrvIvOvBvCvTvPv_vYw4w1wAwAwcwew6w5 N_BcvIvWvYvZwbvYwcv_wkw4vTwa FZBIvRvNvZvUw2vWw9w4w5waw7w1w3w4v_w7 MvCCvkvUvnvQw5v-wuw9wMw9wbw4 SnzZvMv-vuw1vZv-wnvZwkw0wmw1w2w2v-w2 ybBcvHvOvTvSvZvWw3w0wgwfwgwc',
  'DRC-wqw1wav-vMvZv-v_w2v-wIv-w3w2vZw3wcw1wBvWw3v-uwvZvwvWvNvXvLvSvXvWv_vUw5vOw9vVwpv_wJw2w2vZvVv_w1vZw7v-w8w2whvTw4vZv_v-vPw6vQw3vNw2vRvZvUvXw0vXwevWw9w0w7vYwivYwrvYwjw0w5w4wbwfw0vYvYvYv_vXw0vZw2w0wewmw2wawrwnw6w1vLvIvZv_vLvDvZvQw2v-w6w1w5v-vTvVw0vYwMwsw3w6vUv-v_w0w1w3wrwrw8wfwgwhw8w3vHvGv_vXw3v_wmwqw1w6wdw8w8w2w5w0vYw0vLvOvOvKv_vRw4vZwfw4w9w5wvw7wjwdw3w0vZvYw1v-w5w1wcwdw5w2w1w3w9w3w7w0w0v-vSvZvTvSw2vXw7vZwjw2wsv-w4w1wIv-wvvYw4w1w5w3w9v_wCwawEw7x0w6wEw0x1vYwovZw0v-v1v-vWw1udvPvovUw3vYwcv-w4vVw9w0vZw6wbv-wjw4w3v-vYvWw3w0wew8w1w4w5v_waw5wgw0w8vZw0vYvUw1vUv_vWvZvZvYw3vYw6vZw6vWw7w1whvXwyvYwkw6w0vXw4w1w8w3w1w5wjw0w2vZvXw1vRvYv_vZw1vZwivWwaw1wwvZw1v_v-v-vXw1v_v-wfvZwHw0w1w2vYw1w7w2wlv_wCw1x1w5wkw0wbw2w4w2w9v_wmw2vVvZvAv-vIvWvUw2vRv-vlvZvHvYv5v-vuw0uWvtv4vJvKvZuNvHvsvOvXvYvsvKvHvHvYvQw2vUw8vYw5w0w4wbw3w0vXvTw1vZw4v-wgw1wkw5wjw5wqwcwewcwdwjw6w7w9w2w2w8w6w6wcw2w2v-vTvUvVvRw2vWw8v_wBwfw9w2waw5wew5wjwhw5w9w8w4w6w0w9w8wcw4w3v_w0v-vUvYvSvUw2vTwdv_whw5wfv-v_v-vFvZv-v-w2v-wXw7w3w2v-w3w3w0wow0wIvYwgvYwgw0wpvXw0v-vXv-vJw1vRv_vWw3vGw1vmw0vGvZvKw0vVv-vnvXvAvUvRvWvXw0vKvSvmvKvBvKvYvYvVv_vDvLvAvNvNvNv_vVvOvLw1vZvKvTvNw0w9w4wawbv_w5vYw3vUw0vEvTvnvVvYv-vUw2vNvYvkw0v9w9vowdw0w3wrw3vUvYw1vZw4v-wow3wkw5wiw9w0w1vVv_vDvWvSw0vXvZvWw2wlw3whw7w3w3w0w4vYw3vQw1w2w5w8w3waw0wkvXw8w5w9wcw7wnv_wbvVwcvQw8vUw3vEw0vOvZvXvWw5vYwjw3vZvVvYvZvQvZvyw2vSv-vfvEvYvWw1vYwbvYwcw0vUvXvTvZvRw0vPw3vEw3vMvWvivRvVvVw5vXw8vYwcw0w5w3w8v_wdw2w0vZvXvZvHvSvGw0v6wmvww2vsw6vSw3vYv_v-vZw2vVw6vUwkvRwcvYv-v-vQv_vUw4vQw2vOw8vmwOvQwavYvZw1wmvZwpw2wew4vYwnvYwlv_wqw3wkw5wuwdw8w6w6w2w5w6w0w3vow7vNw5vMw2vrwavHw3vIw0vAvYvGwfuvvYvRw5vUw1vqw3vIvZvtvPvQw0vXvSvIvPvJvJw0w6wowpw1w3w5w2w1w5w5w5w7v_w1w2v-w1w1w3w6v-w6w5w2w5vYw3v-v_w2v-vLvYvIvQvLvJw0vZv-w0w7wfw3w1v_w4w5w6w2w0w0w5w6w1v-w6w3w6wnwuwbwaw8wbwqwiw2v_vAvEvFvCvWvSvZw0w2v-w9w1w0vYw8w0wcw7w3w5w6w3w0w8w5w6vZw6w4v_w0w5w1w0w6v_v_w7w5w2w1w6wnwhwkwaw4w1w0w3vZw1w7w3wuw8wgw1vAvRvUvWvOvXvIvQvWvWvOvTvSvPv_vYvXvSw2vYwivYwAw4wkw5wgw7wiwgwpwvw6v-w3w4w4w0wcw8w3v_vZvYvUvWv_vYvXvWvXv-v-vSw6v-w3w5v_w5w2v_w1vZw4v_wywgwcw2wKwgwUw9 LjC0vCvUvyvOvWvXw4vWwgw0whw9w3v-v_vZvPvSw2v-wUwawQv_wcvZw0vZvov-vBvYvZv-w0vZw8v-w8w1w3v_v_v-vIw1vUvZvYw4vWw1vPvXvZvWvQv_vQvUvQvRvUvQvVvMw2vOw5vUwgvWwav-wow5wkw8wpwew8w9w3w9v-w4vPw6vLw0vGvXv-w2wcw8wmw8wnw4wHv_w5w5wovYwdw0wav-w5w1wdv_w6w3waw0wmw4w8w5w9v-wfw3wRwhv_w3vNw0vUw3uRw5vZv-w0vZwcvUv_v_vXv_vPw3vZw5vVw6vOw9uOwcvDw1vNw4 JxBmvxvUvIvVvtvTvUvYvYvVw2vZw6vZwiw1w8w3w6w1w8w4w3v_vUvTvFvQvGv_vkwcvsw0vxvWvSvVvMvHvUvMv_vGw4vWw7vWwgvYwhw0wrw5wdw5wrwvw6w5wbw5w7w2w2v_w0v-vSvWvWvTw1vWw5v_wDwlwgwcw8w2wpwewgwmw4w8wcw8wbw5w3v-vPvRv_vUw3v-wpwcw8w6w5w1wnwaw0w2vTv-vlw6 JnC5vsvYvqvTvlvMvHvRvVvVw7v_wQw9wtw8wsw5w4w3wbw1w9w5w9w0wnw7w7w3w9w2w5w3w0w2 B1BKvtvYvWv_w2vZw_v_x2vXwsvXwDvZwFvUwcw1vZw4vXw1uMwiv0w7 HbBNvuvLvuvGvAvHvsvwvDvLvDvQvyvTvUv_vZvZw3v-waw0wkw5wlw6wrwcwhwcwdwfwDwxwBwqwywkw6w7 HHzFvvvNvnvNvovUvMw0vMw7vTw7vVwcv-v-w0vSw6vSv-vWvuw0vXvZw6vZwhvZwGw0wyw4wEwcwswcw4w4wuwew1w1 CZCQvFvWvwvQvvvKvQvSv_vYw5vZw8w0wFwrwkw8w8w6wxw9wcw1w2w1v-w1 N3CHvYvZvyv_v8vRuFvAvzvQvZvXw9w1wiw6wKwgw6w3wmw6wow9wLw9wLw6w0w2 KtB8vSvXvSvZvovIvmvEvQvUw0vZw8w1wywkwSwtw8w6waw3w2w3 ONA5vBvTvpvMvMvSvYvVw6w1whwawswcw9w2wbw6wlw6w2w2v-w3 JJCqvZv-vtw0vUvZvSw0vUvZv_v_w2v-whw0wWw4waw1w1w2v-w2vUw2 KFzbvZvXv_vUw2vUw4vYwfvVwjw0w4w2vZw3vMw3vTw5vXw5vXwc P7B9v-v-vUv_vMvYvgvTvVvZw0v_wtw2www7wew4w5w3w7w1w1w3 IaBqvLvYvEvYvRvXw0vZw3v-w9w0whw4wmw9w6w1w2w3 MvBdw8w0w6vYw0vZvWvYvTw0vQw3vQv-vBw0vWvZvVw1w3w3wew3w7v_w4w5w4vZwbv_ QZC9w4w0v-vZvwvzv_vWvFw2wfw7 yZBtvyvXw0vZw3vZw7v-w9w6whw4v_w3 KjzPv_v_w3vYwdvWwfw0waw3w1w2v-w2vIv- N1zhvOvZvyvNw2v_waw2wuwcw6w3w0w2 M5AVw0v-wav-wBv-vZw3vOw3 MoBKw5w0wkvWw2vWwgvUw2vZvNw7vZw4vCwa',
  'GbB1w3w0v-vWvlvovLvEvUvIv_vKw4vQvXvUvAw0vTvVvpw6vRvZvYw8vDwbvrwqw0w3w4w2wevZwGw3w8vXw6w0wEw9wDwjwJwF CxCxw4w0v_v-vHvLvYvLvYvYvAvXvMw1vEw6wawkwaw6w5w1w2vZvWvTw1vVw4vZw5v_wbw4wwwm C-Bqwwv-wIvUwfw5wEvTw3vZvTvQvTvZv9wfv8wbvVw3 K1yzw4w1w1vVw8vNwyvXvTvYvOv-vEw3vsv-vMw3w1w4wrwa AlBGwxvXwxw0w6vZvYv_vev-vCvXvVw4vVvWvXw6vNvYvEw2vOvYvYw5w1w2w9w3wOw5w6w3wcvY EJzGvyvTvxv-vZvYwcvXwovXwiv-wbw2w7w4w0whvZw5 JdApw4w0v_vZvMvQuKvivIvWvPvUvRw0wfwaw8w1wlwgw9w1wiw7wuwowbw1 IzCiwbw0w3vXvYvYvovTvevKvWw1w2w6wrwbw9w6wuw9 JKBOw3vZvRvWvhvMv2vPwkw9w5w6w7w0w8w4 D1Cyw4w1w0v-vWvTvZvRw8vJvXvZvWv_vOw5vZwaw7we',
  'GHBxw3w0v_vZw3v_v_v-vivwvqvwvKvKvFvOvCvTw4w4v-w4vYvZv_w0w1w2wowbwjwcx1wSwdw9w4w1w3w3w8w6w1vZv_vZw1w0w6w4vYw3w1w1 zkCCw9w0w1v_vLvRvMvQw0vYvXvYw1vWvWw2v_vYvZvZw1vXvYvXv_vUvXvZvYvWvQvVvVw1v_w3vTw1w9wcwnwqwuwp LRBmw4w1w2v-w0vVvZvVv-v_vVw1vOvZvZv-w1v-w6w0w6w3wDw2wdvYw7w0w7w5v-w5w3w1w7vYw5w1w1vVv-v-vQw1vYvXvlw1vrvUv_w8w3w2vYw4vUw3vQw1v_w2wfw6w8vWw8w3wkv_w1w2vZw1vUv_vUw4w3w3 CYCPwqw1w2v_v_v_vGvYvKvWv-w1w1w2vZw2w0vYv-vZvBvRvpvBvXv_vTw3v_w3w6w5wwwkwRwkw4w0vXv-w1vYw7w3 yqBjw5v_v-vWvWvXvXw2v-v-w1vZvUv_vYvYv-vXvCvCvYwdw9wcw8w8w4w0wbw9w5w1vZv-w2v-w4w1w1w2v-w3wew4 KsB7w2w0v_vZvSv-vUvVvovIvfvyvVw0w0w2wcw9wIwpwCwjwaw2 OMA5w7w0w2v-v-vZvHvWvRvWvTv-vAvQvLvSvYv_v_w2w3w5wgw9 N3CGw4w0w5v_v_v-uYvSvcvOw4w4w3w0w1w2v_w1w1w1wow7wKw9wuw1 B0BKwDw0w2vYv-vWuNw3w7w4wnw2w9w0v_vZw4v-w8w0w2w1w0w2vRw1v-w1 JKCqwlvZw0v-vSv-v5vYvMw0v_w2w9w4w7w0w4vZw1w4w5w2wbw0w0vZw3v_wcw0w0w3 KEzaw3v_w5vQw5vXw9vXwgvZw2vZvZv-vJw0vNw7vYw4v_w8w0w7 D6BBwnvYw2v-vZv_w0vZw3v-w9w0w2w2vZw3w3w0wxvUw6v-w1vZvIw1vXw3w5w1v_w2vRw2vYw3vZv-v_v-w2vZv-v_vRw3vHw2vXw1v_w6 P7B9w6w0w0vZvVv_vXvZvJvWvsvVvIw0w1w2w6w2wKw8 M6BVwhv_wqvYw0vSvZv-vJw7vUv-vQw2v-w3 I9Bqw6w0w1v_v_vZvAvSvYw1w0w2vWvXvVv-v-w2w4w1v_w2vXvZvZw1v-vZvZw2w0w3wbw5wpw4w4vZw0w4 Grzaw3w0vZvZw0vZw4w3w7w1w2v_v-v_vxvTvEvYv-w1w0w2vYv_v-w3w2w4wgw0w4w2w5v_wbw4w3v_v_vYw7w1v-w4 HEzDw3w1w2v-vSvWvjvHv-w0w5w3w0w3v-w0vUv-v-vZvYw1 QBBJvZvYw4vZw0vZwcv-w0v-vlw0vOw3w0w2w5v_w5w4w8vYwiw0w2w6 MgCjw6w0w1vSw3vWvTw0vYw7vNw4w3w3 QkArw6w0w1vYvsvWvSw2w6w4 CsBGwkv_w0vRvKw1vZw6 JbzPw7w0w0vUvMvYvVw3w2w6 EfzTw3w0v_v_vTvXwbw2w2v_vYvZvEvWvSw0vZw2w3w3wiw3 yYBtw6w0w1v-v_v-vMvZvRvWvUw5w2w3 KjzOwjvXwjw2w3v-vPvXvPw0vPw6 N0zhw3w0w1v-vXvZvCvSvNvYw7w6wmwa EDz1wzv-vRv-w0v-w5v-vTv_vLw3vXw3 MpBHw6w0wivTw2vZvQv-vNw4w8w2vVw4 JKC5wnw0w2v-vEvUv-w2 M5AVwuw0wevZw3vZvrw2vSw2 HqBzw2v_w1vTvMvYvWw1w2w4w3w3 HbBNw3w0w0v-vXvXvGvRw3w3vXw1w3w3 HpCzw3w0vXvVvMvJvYv_w1w6w5w7 GwBzw5w1v-vYvHvPvYv_w0w4w5w4 PnBtwgv_w3v-vRvWvUv_v-w3 KdBiwlw0vXvYvNvXv-w1 Ljz9w7w0vWvSw6w3w0vTvXw3vVv_vYw3w7w1 Jlypw6w0v_v-vNvVvTv_w1w2vWw1 BaCuw2w0w0vUw7v_w0v-vXv_vXw5w0vVv-v-vYw0v-w1w0w3w1w1w3vZw1w3v_w3vZw0w0w3 IByhw7w0w1v-vVv-w9v_w2v_v-v_vOv-vVw3 FNBHw3w0w0v-vTvQv_vYvXvXw1w7w4w8 O6Bzwbw0v-vSvSw5v_w3 K0BVw5w0w2vZv_v_vRvXvTv_w2w4 KGz6v-v_w0vYw2vUw7vVw6w0vTw9'],
 blr36:'FTBVx6w0wCvZwMvSwsvSwfvRw8vUw1vSvXvOvNvMvQvWvQw6vWw1vGvWvRvRvYvUv_vWv-v-vFw5vLw2v-wlvQwdvOw2vOvXvTvWvZw1v_w2w7wbwkw6wdv_wAvTwtw0wfw5w9w8w1w5vZw7vJwcvFw6vkw7vjw4vxw1vev_vivXvCvVvMv_vivOvVvZw2vZwHvYwTvRwkvWwfvUw9vVv_vZvowbvow4vUv-vyw2vxvZvZw4vTwuw1w2wFwex2wewZwa C-Axwww0wvvWwivVwhvTwbvSw6vUw4vRw0vQvXvQvUvQvKvLw1vYw8v_wcw3wbvZwbw1w0w4vRwcw6wew2w2wwvHwovSwdv-xmv-wxw7wJwgw3v-vvvKw0v-w6v-v_v-qxw0v-wbvYwRw0w9w1w0w8v5w4vXwgw1wjw9wcwbwewnw4v-w3vXvZvSvWvOvRvQw5v_wgw7w3v-w0vWw7v_w2w3w1wav-wmvQwivTw9vKwavHw6vAw4vYv_v_vZv-w1v_wp KrBOx4vYwTvQwlvVwQvGwwvTwfv_w4v_w0v-vXv-vow0uKwpvOw1vYv_w4v-wqvVx4vDwzvTwLvWw6vZvzvZvxw3uTwovZv_w3vYwsvQvZv-vIw3vFw7vzwdv6wktLwvv_w1w0w2 RuBdw3w0w0vuvSvTvCvLvuvJvjvQubw0vyw8v8wnvZw4w2w1wjv-wsw1wdw4w8w0wjvXwFvWwxw0www4wgw3wHwfwkwa GGCBw5v-vQvWvPvYv_v-w4v_xgw8whw0wVvWwEw0wuw5v_vZvOvUvovPvzvWvQw0vAw7vhw5v1w0vsvZvuvYvKvZvQv_vqvWuYvMvqvQvYw1w0w6w4w2ytwGwzw6wIw5 J9Bxwdv-w9vZwwvWx7vJwFvPwyvOwwvTvSv_vjw4vzw8vqwkvEw4vZvZw0vLvXvTvVvWvOv_vSw3vGwevHvWvQvQvWv-vZw2w1w2wkwjwawgw0wdvWw8vUw7 KIAKw2w1w2vYw1vUvXvSvWvUvJvNvCvTvtvWvjw2vLw2vKw7vVw8w3w9w8w8w6w3w6w1wcvVwcvZwsw0w5w4w2waw9w5w9vUwevWwiv_wkw1wew8 O2D7wvw0wgvXwfvQw7vRw3vQw1vDvWvEvWvSvUvRvPvOvLvUvGw0vvwavWw4wyw5whw8wjwgw9wdw7wfw1wdvXwkvRwcvSw7vSw2vHv_vBvRvYv_wdwb GLAxw7v_w3vXvZvXvSvTvYvUw0vUw5vXwev-w8w4w2w9wdv_wjvYwxvMwrvYwgw0w6vZvCvWvevXvvw1vIw4vJw6vLwdvXwfw3wbw5w8wdw8 M2AdwdvUwgvMw7vMw3vPw2w0w3w3w0wavTwgw0w3w3v-wbvMw3vJvVvFvWvVw2vWt_w0v_w4vZw4vYwbw0wkw3w6w2v_w5vSw7vUwjvTw8v-wow0whw4wfw7wbw9w7wdw0wavXwdvLwj QNCGw2w1w8vYw8vTw4vVw5vLv_vQvYvNvTvKvPvMvRvRvLvTvBvSvrvXvyw0vPw2w0w2w8w1wIw3wnw6wqwawiwcwbwfw9wgw6wmw0wmvVwh L2Cewow0wuvXwlvSwevTw3vXvQw1vUw4vww6vnw6vtw0vvvZw1w3w9w3wow5 ErB1wcw0wBvUwbvXwfvTw9vRw4vNv_vSvUvKvZvZv-w1v-wgvYwcvOwjvRw9vPw8vAwb NDCJw2v_w1vNw8vRwgv-whw5w2v-v_v-vJvMvQvYvOw0vUw3vSw9vSwgw8waw4w2w5vSw5vXw1wc QaCWw4w1w2v-vNvJvTvEw0vNw5vSw7vUv_vZv-w0vQw4vRwcvXwhw0wew6wgw8w6 QBDfwmw0wnv-wdvYw2vZw0vBv-v_vMwevrwevMw1vNvZvCvRw4w6wgw9 LiA2wfw0w9vZw2v-v-v-vPw0vQvVvVvWvXvUv_vUw1vJvZv-vZw1vPwbvYwdw1w4w7wbwbwa NLzGw1v_vZvWvVvUvTvWvZvVvPvNw3wcwewk',
 x0566:'BACfwPw0wDvYxHvKwNvYw3v-w1vVwbvZw5w1wbvSw1w3vZw4w4w5w2vYw8w8w5v_w3w4wXw2v-vPvXv-vSv_w0vYw4w0vjvTvbvXv0w0vUwgv-w2v-vYvZw2vZvZv_w7vZvYvZvTw2vYvZv_unwfvPw3w1wovZw2v-vVv_w3vZw1vZw5vZv_vSvNvVvYw0vYvJw3v_w3vYw1vJw3vYvZw2vZvgw0vivVvZw1w6w4wbw3w0w2vMvWvXw1wBwfw-wg KJClwZv_xgvTv-v_w1vXvZvWw2v-v-vYvVw1v-v_w5vXw6v-w3vWw4w2w1vYw4v_vWvYw4vXw4w6w7w4w7w1w2w8w4vXvZwcwawbwSvUw4v-v-v-w3vZw0vXv-vUvXvSvEv-vSv-vTw1vZvYvyw4vVw3vRw0vCw4w1w3v_wovZw4vYv_w3vYv-vYvZw1v_w3v-w0vOvMvXv-w1v-vYv_uQwbuQw2v_w6vWwbw2w5vXw2vZv_v_v-w2vZw4v_v_vYvYv_v_w3v-v_vVvTv_vWvbvZvgvVvYw2vYv-vVw3vXw9wFw6wPwcwsw4whw1wyw6 y1Cjw6w1w3vZw7w1vSvXvYw1w1vYvVvYvVw0vVvYw1vYvZvZvtvGvAvFw1v-wywgw2v_v_v_w3v_w9w1w1vYw5vYv_vZvwvJvyvCvZw2vYvZvNvZvUw6vYvWv-w5w3w6vVv_w1vPw3vYw0vTvZvYvXw0v_wEw1w2w9w1w2w9v-w4vVv-vZw2w0w5w4w4w0waw3w4v_w4vXw8w3w6w9w7w0w3vZw0vZw5w9w9v-w4wgw5wjw1wlv_wJw7 IpA3x1w0xFvPv-vRvQvGvWvYv_vZvVv_uswgvXv-w3w4v-w2vYw0v_vYvZw0vnw5uUw2w0w5v-w4w1wgwEw5 QrA1wbv-w1vXvSvOvVvZw1vZviw1vdvWvfvRvlvQvhvVvnw0vxw3vYw9vXwqw2w8w3w0xGvOw-w0wIw7wMwe PKyZwzv_wkvYwgw2w5vZwdv-vZvZw6v_vXvZvNv-vRw3vXvZw1vTw6vZwdw5wbw0w1v-v_v_v-w2vYw0v_vZw2v-vZv-vNvVvtv-vDw5vBw3uHv_uYvSvpvRvWvZvyvYvWw0w7w3vXw1vZw3vZwdw2w6w6w4wOv-wEw2wEw9wEwcwAw7w0vWw6w1w5vWw5vZwfv_w3w7wew6w2w3 ByzHw5w1wHvVwMvYxnw0wNw6wrw5w8w0w1vYw7v_vZvZvVv-w2vYw2w0vuvVv-w4v-w1vZvZw2vZvtvVvgvUvdvWvCw1w4w4w1w8vZw0vYvZvYw3w2w3v_w0vTw3vZvZv-w3vZv-v-w3w4w4v-w1vXvVvUvWw4vYw0v-vSw2vYvZw5vYvVv_vZw1vYw4vNwv TnChwAv_w6vXw4w2w5v-w4w3wgv-v_vXvTvXv_vUw3vXvZvWw2v-vUvWvZw2vZvZvYw3vOw0vQw4vGw3vew4vtv_vTw1vuvYvVw1w2w4vYw4wJwdwLw9 GTyXwzw1w2v_v_v-w4vWv_vTvYvWvJvYvQvWvYw2vqw1v9v_vgvYvnvUvZw4vTw0vZw2vVw1vTw6x1w8wKwbw9w0w4w2w3v-w2w3wow4 HWyXwUvZw2v_w0vYw6v-w4w2v-w3w2w1xfvRwavZw5vSvXvYv-vUvZv-vVvNvuw3vKw4vbw7vQw3w4w3w2w5wawbw4w7w0w4vMw0vQvYvPw1vVw5 CdA-wdv_w_vSw6vXwnvUw9vUv_vVvYvQvZv-vqw2v-w2w2w2v_w4w2w6vZw0v_vXvYv_v_w3vYw1w4w3v-w2vSw3v-vZvYw1w2w6v-w2vZvZv-vVvYvYvQv-vZv-w0vZvGw3w1w3v_w3v-w2vYv_w2whw0vPw2v_w2w2v_wjw2w7 SkB9wDw0wIv-w8w2w3vZw4v-w9v-w4w1v_v_vUvZw3vZw2w1v_v-vNv-vTw3vVvZw0vVw4vZw7w0w8w2w1vZw6v_vVvWvRvYvwv-vkw3vWv-v-w0w0w4vTw5vXwaw0waw4w6v_w2 NeAPw_vUvYv-w4vYv_vNvVvVw1v-vRv-vyw0vZw2w1w2v-w6vZw0vZvZvYw3w1w2v-w1vRv-vWvXv-w3v-w0vZvVvPw1vPw3w1w2v_wbw5w7wiw7wqw4 ATB7wkv_v_vZw2vXvWvZvYvWvZvVw2vZwdw0wjw6w9w0wavQw3vSw5vYv_v_v6w9w9w1w1w2vQw2v-w2vVvZv-w7vXw4vOw1vQw3vCw3vbw1w3w3w2vZwew0w9w4vOw1wyw8w3v_w0vZw4v_w7w3w2w1v_w2wivZw3w2v_w3w2w1 JZBbwMw0wEvXw4vVw0vWvQvPuQv_vRw2w3w4vWwe IQBaw2w0w2vRv-vUvUvRv1w0vnvYvZw1w1w2v-w3w2w7v_w2w8w3wOwa E_AGwKw0w8vUw1vUvUvZvovWw3w2vPwew0w8 C9yrwqv_wmvHvZvZvXv-vWw1vKvYvQw1vZw4vVwkw0w2w4vVw2v_ P5BRwcw0wAvYwOw2w1vYv-vYw4v-vFvWvYw2w1vZvTvZw6w6vWw9vLw0vUvYvLvZvJw0vWw7 SHA1w4w0w2vYw5w3w1vXw3v_wjw0w0v_vYw0v_v-w3w0vWvXvQv-vSw3vrv_w1w7w5w1w2w5w7v_ T1zFw6w0v_vZvFvQvrv_w1wbwww1 QgASw3w1w6vXw0vZv-v_w4vZvevUw3w3vZw5w1w1 GnzJw7w0w4v-w0vWw2v-vZv_vov_ x0Azw4w0v_v-w5w0w1v-v-v-vCvNvXw3v_w5w2w2 x8zBw5w0vWvOvDv-w3w0w3w4vVw1',
 p2189:['JxA2w4w0w5vNwbvPwavWwgvZw4w2w4v-vWvBvCw2vMv-vNvNv-vMw2vTw7vTwfvSwrvTw2vZvLvXvRvVvXvTvZvQvww0vfwmvow8vAvVvQvTvUvQvcw1wrw6wkw8w7w7w7wmwgvUwmvXwMw1whwaw8wdw2wavZwgvXw6w1w6wow3wcw8w7w9w4wcw0wcvNwlw2w3 D-Blw7w0wavXwew0w9vSwjvXvLvIw0vVw6vOw9vRwlvOvWv_vtwdvhwsvQwcw0w3wfw9w6wc DZyjw2w1wlvDwnvMwEvPvuw0vtwgvMwevUw2vWw7w0w5 FLBmwmv_w8v_w2vZvMvQv-vWw2vMv-v-vFwhvLw6vPw1wiwa K4BCw3w0w2vZv-vXw1vNvPvTvWvPw6vUw6vZw1vXw5vVvLvWvZw3v_wavYw5w3w3w0w3vKw6v_w3 EaCawcw1w1v-vLvSvRvOvYvRvIw7vIw1wewcwuwe RAzuw9vZvWvPw1vRv-v-vowhw1w3wbw4 OgB9w5w0w3vYw1vOw4vYv-v-vMw2vwwe N6BJw1vZvYvYw0vUw7vHvxw4v_w4wbwd CJzVw4w0w3vZw4vPvLv_vWvWvVvPvUw2vYwewlw5 M0ymw2vZvSvKw1vSvMw5vRw7w8w7wfw5 LvBbw4w0wavQwavXw1vZvqv_w8wh K-xZvYvMvnwewiv_ CHytw3w0wgvKvTvPvSwfv-wc LbALw3v_vXvNw2vUvYv-vOw5v_w4w5w5 IRAWwgv_w3vYv_vWvQvUv-w7w2w8 PLySw6vVv-vZvIw1vVw5 O8zjwew1w3vWvZv-vDw2v-w1w2w2',
  'JuzXw5v_wevGwcvVwivYw1vKv-vZvFw3vIvZvQvSvXvTw1vIw4vVwcvNwivXw9vVvQvYvSvQvYvLvLv_uVwtw3w3wfv_wgw9w9waw5wfvVwrw2w2wbv-wdw6wiwhw3wev_wbvSwh E3Bdwov_w9vTw8v-w0vQvUvOw0vWw9vNv_vYvVw0vcwzv-w5w8w4w8w8 Hay3wlvVw1vZvGvTvMvIvuw1waw4wbw1wkwbw7wc FLBhwfw0w3v-vSvIvQw2vLw9w7w7 D-yew4v-wkvEwcvWw3vXvOw3vtwqv_w3 D-C3w5w1w1vZvQvOvZvVvFw7wdwa J_Bqw3v_w1vUvQvRvYvQvYv-vUw2v-w5 Rszpw8vYv_vSvYvZvKw6vWw4 ObB3w8v_v_vRvEw7w4w4 MYBxw4vZw2vNvYv-vPw2w0w3 LQybw4w0vYvPvWv_vWw4w1w5 LtB5w8v_w3vVvOvZv_w4',
  'A3C7wYv-wcv_wavYw6vVvWvWvcw2vVv-vNv_vTvYv-vZw6vZwow1wnv-wqvVwavWv_vTw2vYw4w4v_w5w2w2wgvXwjvZwtw0wHwcwnw1w8v_w5vWw0vVvYvVvTvXvGw0vGw6vOw2vMv_vYv_w1vYw5v-wcw0wlvXwcvYw4vYwLvtwAvHwIvKwqvXwnw0wsw4wBwbwPwowzwnw6w1w2w4wgw3w1vWvYvXvxvQvNvUvWvVv_vWvPvRvWvUw0vZw7w0wgwawaw3wqw0w6vXw8w3wmvXw9vXw7vWw3vPvXvTvOvUvGw2vSw4vVw1vYw3vHw6vMw0vKvZvzvPvxvXvww1vGw6vWw3vXw1vYw3vYw0w3vXwgvTw5v_wbvYwmvZwrw0wHw9wAw1wevYwbvXwdvRw6vUw3vNvXvSvXvYvRvYvsw1vSw2vOw5vQw8vKw8vSw1vov_vOw1vywavZv-w2vZwpvQwkvXwnw0w9vZwavXw4vUw0vWvWvVvSvXvBvWvsv-vMw1vHw6vVw3vXw1vNw9vHwkvVwavLwyvFwEvHwuvMwfv_vZw6vSwevLwivtwcvsw1vMv-vXvWvYvWvZvUw0vMw4vMwavSwgvWwmw1wcw5w6wcv-wgvMw8vKw3vZw3w8vUwwvLwAvYw1w0w4vNwkvIwlvJwdvlwjvnw9vEw3uXw3vUvZvMw0vVvZvRw0v-v-vSw0vXvYvVw0w9wcv_w2v-v-vWw0w0w4w6w3w1w6w4w1w1w8v-w3vYv_v-v_w2vXvUvWvYw2v-w4w3w5wHwewEw5wmw0 JnAGw6w1w4v-w1vQvXvSvQvUvNvZvcw3vMvXvYw0w9w6wiw5wiv_wfw2wfw8',
  'RMCmw3w1w4vZwuvVw5vZwbvYwgvZw9vXwovWw9w0w1v-w0vQvZv_vRw3vDw1v9whvPw2vCvVvVvUw0vYw3vZw6vZw5w2w7v_wiw7wew1wgvZw0vYvGv_vIvQvQvXvUv-vQw2vXw3vVw2vTw8vVv-v_vZw9vMwivSwdw1wfw5wgw8wdwawcw4wkw0wxvVwav_w2v-wdv-v_vRvjw7vHw0vVvZvNvQw2v-w4w4w2v_w0v-vTvSv-vYw5vXvUw2vZvZvVw0vWvYv-vZw6v_w0v-vYvYvUw2vNw0vHvTvYw6vUw1vWw2vPw2vYvZvUw2vNw1vZw3w4w5v_w3vKw2vyvWvUvXvQv_vYvYvew0vWw4vPw4vMw0vQvXvEw5vRvZv-w3vSw0vQvZvQvWvHvWvQw4vNwbvWw0vYw2vUvWv-vXw5vSwbvRwivWw6w3waw0wkw9w2vZvTvPvZw1vTvXvUv_vFw0vLw4vTw5vJw4vRw5vEw4vHw0vTvZvXvXvYvUw4vRwavSvTw1vXw5vXwcw0w7w5w9w6w6wcw5wpv_wovXw4vYwzvUw0w3vRwfv-w4w0w9w2w3wbwawcw0wbvVw4w0w1vZw5vWw8v_w3w1v_w2vWw0vZw6w1wcw8w8wew5wnw1wjv-w8vYwkvZwivUwgvZwivWwivZwkw0w6w3wew1wqw9wew3wvv-w0w2vYw1vvw2vlvRvNw1vYw4vYw0vVw5vXw8w0w4w6waw9w7wbv_w8v_w8vYw1v-w5v_vZw7w3wcw7w8w9w3w6w4wiw0wjvUwkvNwsvzwkvVwbw1w9w3w7w1w6w2w3w4wbw4w2w4wqwhvSv_vGvQvVv-vXvXvRv_vXvXvQw0vVw1vYw4vUw1vXw4vTwcvYw9w0w5w3w5w4w3w7w0wlvQwev_w0w2vYw0vSw6v-w8w2w8w5w4w3w6wjw4w4w3wnv-wovWw6vYw7w0w9vYw9w0vBw9vVw4vsw8vYw4vXw0vWw0vYvZvQw0vYv-vSv-vZvYvJvVvUvWvOvZvYv-vYw0vQw5vUw9vWw0vQvXvSw0vEvNvVw0vVvXvTv-vXvWvMvTvUv_vYvZvRv-vQvXvvw1vOw9vZw5w0w7w7w8w3w1w5w5w8w3wgw1wfv_w0w2vLw0vRw4vEw3vXvZvZvYvRvZvUvWvQvJvLvLvIvVvPw3vTwaw1wcvOv_vNvMvRvKvWvZvZw2w8w9w1waw7w2wbwgwiw9www7waw0w2v-v-v-vMvXvSvUvXvYv_vVw3vYwbvZw9w2wbw5wjwmw0w2wewewdwawjw2wBvXwyw2wpw6w3w3w9w1w7w4wcw2w6w3wvw2wav-w2vZvQv_vBvXvTvXvUv-vVvXvGvRvOvYvTw0vXv-vlw1vNvYvTvTw1vXw3v_w5vXwav-wiv_wcw4waw1wgw9w6w1w3w4wcw4w4w5w9w2wgwaw6w1wcw6wgw3wcw5w6w1wbv_w2vXvYvYw5vXwew0wgw9wkw7waw7wuw2 zvCpxYw0wjv-w7w2w4w0w2v-w3w2w4w0w7vWwov-wBw2wdw5w8w0w2v-v-v-vUv-vWvWvOvYv_vZvPv-vtv_vVv-vZvZv_vUw1vUw3vXw6v_v-v-vTw0vTw8v-w5w1wcw6w6wfw7vYw2vUv_vGw5viw3vMw4vUvZvBw2vvv-vUvYvGv_v-vZvSw0w0v-waw0wAw5wpv_whw2wvv_wxvVwdvQw0vVvSvRvTv_v_v_w3v-w8w1w2vXwovTwBv-wnw4wcw5w9w3w9w0w6w3wdw0w9vZw9vVw4vUvYvOvTvUvOvWvWw1w0v-wovHwnvOw9vVwAvKwav_w4vYwlvXwDvZwiw3wAw9w6w4w5w0wwwfwwwkwjwfw5w1wfw6w9vZw6vWvZvOvSvTwiw3wewbw4w7w4w3w8w4w8w0wavYw2vZv-vFvNvNvRvYvLvZvpw4vXv-wrvZwmvUwcvUw9vPw0vUvYvRvWvVvNvVvSv_vSw1vYw3vUv_vXw5vXw0vMw6vGw2vRv-wqv-wgvXwdvUwevQw6vOw0vNvYvRvXvZvNvVvnw2vMw2vDwdvKw6w0v-w9vTw0vKvZvWvVvXvYw0vTvXvAvWvsv_vEw3vEw8vFwdvSw9w0w2vQwcvOwqvZw1w1vPvYvRvOvSvTv_vKw2vLwbvSwavVwcvXwfvZwlw7wcw5w2waw0w8vZw8vWw2w0v_w7vQwpvBwAvSw6vWw8vGwdvGwavWw0vAw9vWw0vWw5vww1vuw2vYv_vtw0vYvZvXw2vOvZvuw1w9w2w3w2wGw7wiw1wIv_wGvYw6v-wkvZw9vYw7w0w2vZwnvUw8vYw1v-wbvXwfvSwcvPwqvvwgvxw9vvw0vVv-vZvZw3v_w4vUwfvQwcvVw4vSw0vXvVw0vQw7vEwavNwdvUwnvWw8w2wawav_wkvPwCvMwuvMwkv-w5w0w3wdvRwlvzwnvmwgvuwgvIwrvJw7v-w5vYwrvXwzw0wtw4wlw8w7wbvYwavQw8vQw3vVv-vIw2vMw4vKw9vYw3w1w2w8w0w3v-wgvXwev-wCw1wgv-wJvHwMv-w8w3w6w4w4waw0w9vZw8vSwbvKwcvFw5vRw1vwvXvTvZvNv-vXv-vEw0vAw4vFw9vUw7w3w1w3v-wwvSwBv_wtw5wvwdwww2wkvWwhvVwfvZwfw1wcwaw3w7w0w8vUwavRw6vJw5vVw0vYv-vWw5vIw0vKvYvMvSvYw0w0w4wmwkwkw6wtw0wfv-wew0wfw4wbw7w4w5w3wbv-w7vXw3vVv-vEvHvTvYvMv_vKw1vSvZvIvTv-w2w8w9wkw9wmw8w5w5w2w4vXw4vUv_vUvZvzvHvDvOvpvKvpvSvTv_vVv-vEv_vPw1vsw9vEwcvVw2viwtvIwhvEwgvmw7w0w3w3w2wbw2wcv-wsvVwow1w7w6w4w9vZw8vSw4vDv_vNvYvWvYvEvXvFw0vIw3vIw6v-v-w1vWv-v-v-w2w1w9vHwavyw5vuw0vZw4wgw6wjw1wNv_w6w4w0w3vWw6vNw5vDw3uTv_vovWvGvWvWv_vGvUvZvZw3vUw6vWv-vXvYw1v_v-w1vPw3v_vUv_v_wNw3w2vZw3w1w7w3w0w1v-w5w0w4w4w6v-wew3w6w4wsw7 TvzOw1vMvRvTvGvWvnw2vBv_vYvXv-vTw6vWwbv-wgw0w7w2wkw1wwvYwfvVv_vLvKw8vRw2vQv_vHvZvww0vGw2vswhvvw7vUw0vLvXvTvVv_vYw2vXwiv-w8w6wyw4whvYwcvSvVw3vHw3vNvZvLvWvAw0vTwav_w4w0w4w5w9vRw0vXvZvRv-vLw0vZv-vBw0vLw8vXw8v_w3w3w8w5w5vNw4vRvZvLw0vGvTvOvZvQvVvTw0w1w4waw3waw5w9w2w5w4wGw9wlw0wlvXwyvYwuw0wow8w2v_w0vZv-vYvuvRv8v_vVw3vWw0v-vZw1vYwfvVwdv_wIw1w6w5wow9wswew8w0wwwcwww3wyvVw8vYwmw0wpw4 JvCiwew1wgv-w2vZvuvYvZv-vXw0vSvXvSvZvJvRvtvCvQvXvSvWvqvTvjv-vIvXvYvWw3vXwgvZw0v-vYv_vVv_w0v-w8vXwcvZwpw0wew4w3w2v-w3vTw0vXw4w1w2w6w1wsv_waw1whvYw2vZvTvTvWv-vZvZvTvXvWvXvOvYv-v-vMvZvUvXvPv_vVvXvzv_vZw2wbw3wnw2wcw6waw2w6w4wswbwhwcw1w3vTw0vTvYv-vYvYw0vCvPvJvZvEw2vJw4vSw5vNwcvUw4vUvZvDw3vVvWw1vRvWw6v_w4w1w9w2w2wkw8wgw0wfvXwgvMw8vYwovYv_w4vQw8vYw7w1w5vZw4w0w3w8w9wjw5wJw2w4w2wqw4wtwew8w7vpvMvUv_vXw1vXvYvFv_vow5vVw4vTw2v_w2wqv-w8vZwKv_wdw5wfw2w4w3w8w2whwcw7w1w5w5wvwgwkw7 MPClwow0wev-w3vYv-v-vrw1vAvOvuvQvMvZvaw1vKvWvTvRv-vVw2vYw8vZw7w0w6w3wrwjwow3w6vZvWvYvRw0vTvYvUvUvTvOvZv_vTvTvWv_vDw1vVvYw2vWw4w2w3w0v_vYvYv-w4vYwvv-wcw3w2vZv_v-vSvYvIv-vRw3vLwfv_w6wawawdw2wiv_w3w3w1w2v-w1vUv-vPw1vWw9v_w7w1w6w3w6wcwbwkw7waw1w9v_v_w3vYw2vov-vUvXvVv_vXvXvWv-vZvVvBvzvNvSvNw1vYv_vVw3vZw9w1wevVvWvUvZvAvAvQw0v_w3w3w2w2v-waw7w8waw4w2wfwdwkwmw4w1w1w3w8w4w6w1w6w3wlw2w2vYvHvVvOvRvVvUvVvNw0vYw6vVw9v_whw8w9w9w1w4w9w8w1w5wAwswaw0w4w3wkw0wtvWwzw1w8w1w1w2wgw5w7w3w5w1w3w2w5w0w7w4 IQCqwGw1wgvYw0vZvzw1vBvZvLvYvYw0vuvPvSvWvovOvNv_vvw1v6wfvUw0vUw4vuw1vFvVvRvWvTvPw2vXv-vZvWw4w0w6w5waw9w9wfw8wcw2w8w3wqw0wnvWwkvZwvvTwFv-w3w1vZw2vHw0vow8vCw9vOw2v-w2w2w3wcw0wavZw7vZw8v_w4v-wlvYw7vYwvvZwxw6w7w3w4v_w6w4wbw2w9w5wew4 RxzCvQv_vUvYvMvZvSvXvWw0vGvPwew0wtvXwovRw4w0w7vXwsvVwhw0wxw5wnv_w6w2vHw3vHv_vRw1vWv-vOw0vQw2vUw7vZw6w0w9w5w8wdw5wPv_vyw4vTw3vIw4 MRztwdv_w2v-v-v-vFv-vCvSvCvKv-vZvQvVvEvTvsv-vWw3vUw0vLw9vNw3vIv-vVvUw0vTw4vWw7vXwfvXw5vZwkvYwbv-wnw2wdw5w8w0w8w5wfw4w4w4w8w1v_vYvVvXvMvYvYvYvQvYvNv-vYvZvXw1vOv_vDw2vXw4vIw6vQw9vWw9w1wew5w6w9w6w8w1wfv_wwvPwwv-wgw4w2w3w6w0wew8w1w2vWv_vQvVvMv_vXvZvSw2w4w5wiw2w2w2wcw3wEwmw8v_w3w4w4w1w3v_w5w3 MQAfw3w1w2vXvXvWw1vYvZv_v-vZw2v-w4w1w9v-v_v-vFv-v-vXvSvWvTvZvTvVvVw0vTvYvEw2vKvZw0vXwavVw5w0wlw7w1v-vXvWvUvYvXv_vYv-vQw0vJw7vTw7vVw2vUv-vUvRw8vTw7vZw5vVvQw3vRwbv_wdw2w4wdw8w7w1w8vZwevSw0w8w7w8wbw2wsw1w9w4vQv-vRw1vwwbvCvZvJvUvNw0vZw2wpw7w9w5wlw2waw0wivWwrvYwsw4w8w5w4w7w5w0w6w4w6wa PHBFvUvYvXw0vVvYvYvUw2vXwhv-wbw3wiv_wavXw5w0wjvNw3vZv_vYvXw2vVw6vXw0vYw4vQw3vPw1vFvXvMw0vRw4vTw6vRw2vTvYvWvTw2vYw9vVwbv_wdw1www9wqw2wkvYwdvTw5v_wbvXw7v_w4w3v_w3vZw0vGwjvEwovPw8 BgAHwhv-w6vWw4v_wavQwdvHw7vVw0vYvYv_vVw9v-w0w0vZw7vPw3vQw2vZwbvvw0vXw4vVw4vMw4vXw4vKw4vXw0vYw5vYw2vXw8vRwkvOw8w0w2w2vWw1vTw6w0w4w2w1wgvQwjvZvjw0vIwjvSwhv_w4vZw4vZwfvSwsv-w3vUwuvZw3vUwovPwpvPwgv-w1vYvXvZw5vVv-vYw4w0w9 NEz3wBw1wqvXwMvEvIw0v-w3vSw6vvwcvIw3vvvZvGvVvGvRv-v-vXv-vPvTvKvMvUvQw1vQw3v-wcw0w3w3w2w9w4w4w3w8w6w5w5w0w1vZvYvVv_vUw1vZw9v_vTvTvTw7vYvVvVw0vXvXvTw4v_w3vXw3vZw8w3w7wawgwcwbw2w0wbw9w5w2w3w4w8w3w4w3wbw3w4w4 AYB5wmv-wsvOw4vZwcvXw3vZw4v_wkvKwavMw1vTvZvUvWvXvXv_vXw1vZw4wdw5w2w8vUwdvQwdvxwivQw6vQw0w0w3vZw2vMw4 EZBPwtw0w4v-w2vZvzv_vSvYvTvVvYvTw2vWw3vZwaw0wgw8w6v_w1v_vZv-vLvUvQw0vSw6vZwcvWvZvMv_w3w5w9w3wgwd LgxXwbw1wmvPwivWw4vZwkv-w1v-vWvWvNw3vYw3vSw2vQw8vNw5vYw4vVw0vUvZw3vUw3vYw2v_wivQvRv_vXw3vUw8vTwbw2w7w4w4 HFxKwiv_wrvXwqvPvOw0vNw6vCw5vIw1vQvZvQvTvYw3w6w7wbw7 Dfy9w6w0wcvYwxvDwqvOvOv_vPw8vYw5vNw9vRw9vOw5vVw0vVvZvZvZw0vWv-v_v-w6w1w9 MrAZvSvZvWvYv_vYw4vWw3w2vXw4w2w2w5w0w2w3w8w0wCv-wevWwevYwjv-w3w2vQw6vMw2vZw2vTw2vQw5 K5xNwqv-w3vZwhvXw4vYwavZwbvVvJv_w0w3vWw5vOw4vUw5vFw1vTv-vWvWw1vUvWv_v-w4w1w9w9w7 MVz7w9w1vZvXvTvZvZvYvTvZvXvXvVv-vVvWvYw0vSvVvSvZvXvXvXw2w2w5 BYyaw2w1w5vXw0vNw7w1w5vRw8vTwbvXvCw0vPwD NVyJwKv_wbvZw2v-uRw0v-w1w4w1 EpCqwsw1wovYw2vYv2w2vZw2w1w2 D7B-w6w0w1v_vYvXvZw0vWvVvJvVvYvZvLvZvWw2wfw2w7w5w2v_w6w5waw3w4w5 DXCmwbv_vYvXvNv-vSvWvKvWv-v-vZw1w7w7w8w2w5w5wbw1w2w4 F4Aiw5w1wcvUw6w0wevXwkv-w4v-vWvZvsw6 MXytw3w0w1v-w3w0w3vYvWvSvXw2vXw4w0w4 QrAqwcv_w4v_w1v-vRvZvQw0vSw4'],
 l7864:['CRCzw6w1w2v-v_v_vRvUvQvYvOvQv-vYw3vWw6vZw7w0w8w3wtwmw9w4w3w0w1v-vFvDvOvRvJvUvGv-vOvWvOvNvTvKw0vNw6vWw7v-wew3w5w4w3w7w5w5w5wjw6w8w5w0w0vVw7vWwjw0w5w3wdwcw5wgwcwiwlwcwvw6wcw0w1vYvpvOvQvSvWvUw0vTw6vVw4v-waw4w9wewfvVw9w4wdwgwgw9waw3w9v_w8w2wew0vZv_vWvWvYw3vXw0vNvXvVvWvTvPvKvLvFvQvHw0vUvZvMw0vKv-vMvVvRvPvZvXw2vTw4vXw4v_wbw4w7wcw5w2wbvTw8v_w6w4w4v-v-vUvRvSvFvVvMw0vPvYvOvTvRvPw0vTw6vUwcvXwaw3w0w3w8w6w2w6w6w6w4v_w5vVw7w0w9w5w3w0w0vVvZvVvZw0vPvQvRvWvYvUw1vSwavWwjw4w2w4wbw5wlwnw1w8w9whw3wfw7wcw0w5wewpwkwgw6w4w4w0w7w6w0vYvZvYw1vUw5vYwaw2w9w7w0w4w4w5w0wiw3w4w2w1w9vXw5w2w6w4w8wfw5w1w3w2w0v-vYvXv_vRvNvEvKvKvKvQvYw0vVvYvOvQw0vSw6vYwbw0w9w5w3vZv-vWvQvRvKvVvWw0vRvUvZvWv_vTw9vTwcv-wgw1w8w7w5w1w4w7w7w6w1w2wewiw1w6w7waw1waw4w6w0w6w8wqw9wgwkwkw3w0w6w7wgw8w2v-w0vYvRvTv_vYvWvYvZvSw1vXw6vXwfw0wgwbw9wbw5wcw8w6w1w3w2v-w0vXvSvJvOvFvTvVvYw0vXvYvBvYvTvWv-vQw4vUw2v-wgv_wew1wjw8w9w7wkwnw1w7wcwiw0w4wlwlwgw8w5w0w8w5wlw5w0v-vTvZvXvXvVv_vNvRvUvSvZvVw6vQw8vYwfw0w8w4w8w8wkwow1w3w9w5w2w5w3v_vXvXvWvMvWvUvWvQvQvMvNvZvVvYvUw1vMv_vOvXvXvXv_vUw6vWwaw0w2vYvYvZvIv_vTvXw0vRw6vYw4v-wjw0wgw8w8w9w8wfw5w3w4w0v_vXvUvSvYvOvUvTvIvSvOv_vKw2vpwevEw0vUvYvXw0vOvSv-vSw6vWw4v-wfw1wcw5wjw4wSvUwfw0w4w3w2v-v_vZuXv-vYv-vRv-vGvSvKvZvKw1vJv-vMvTvYvZvXvTw0vRw5vYw9vZwbw1wbw6w6w8w7w5w4v_w2vUw5vZw9w0wbw6w3vZvYvUvXvYvUvYvEvWvYvYw0vSw4vXwav-wmw1wew8w7w8w4wcw4w2w5wew8w8w6w0w2vVw8vXwaw0w4w4w8w3w6w8w2w0w7w8whwdwCwlw0vVv-vXw0vSw4vZw8v_waw7w6wbw2wbw2wFw2w4w0wdw6wfw0w8w5w8w1w7w6w5w0w4wcwdwmwew6w0w4w6w6w2w3v-v_v-vWvZvUvRvXv-vMvMvXvSw0vTw4vUw7vXwcw0w4w4w2w6w4w6w3wgw5w5w0w4wbwfw8w5w3w3w9w3w6w4w4v-vNvVvRvQvVvOv_vQvZvZw0vTvXvRvMvHvMvPvZv_vVvTw0vTw9vTw8v_wdw5w9waw4w8w0w5w4w6w8wuw2w2w6wgw9wbwhwgwbw4wcw0wcw4w5w4w4w0w1w3w3w2wbw6w3v_vTvSvWw0vEvQvHvLvZvXw0vVw8vRw8vXwdw0wfwfwawlwgwjwaw9w8w1w2w3wiw2w2v-v-v-vSvYvUvXvUvSv-vXw4vXwjw2v_vVvYvWvSvSvFvUvDvMvAvZvYw1vOv-vVvXvVvUvYvRw3vQw6vYw5w0w7w4w8wcw3v-w5vSw5v-w7w2w8w6wdwhw6w2w0vXv-v_vOvFvQvOvRvWvBvVvUw2vgw1vIvYvYvYvSvZvTvPv_vWw5vSw9vYwew2w3w4w5w2w7w6wcw7w7w0wgw5wdw0w2v-vJvYvMvUvJvMvBvQvEw0vOw5vww4vJw0vRvYvVvWw0vXw3vXwbvXwbw0wmw9w6v_w0v-vSvXv-vXvUvVvUv_vZvZvPw0vWw3vHv_vWvUw1vVwavVwav_wew0w8w4w6w0w8w4w8w8wdw4w9w8wiw6wyw4w5vZv-vZvTv-vOvWvWw0vSvWvWvVw4vUw8vZwev-wew4wkwcwowpw4w9w4w3w5w9wgwdwbw5wow6wcw6wewdw8wcw4wfw4w1w2vZw0vWvOvAvQvTv_vYvxvMvSvSw2vYw7vXw8w0w7w2wiw9wfwcw5w8w7w5w1w2w6w6w6wawbwew6wew2w2w9wew0w6w5w5v_w3w8wdw1w7wcwkwdwgwiwjwcw7wbw2w3v-vXvTvIvMvVvRw0vXw3vXw6vZwbw2w6w4wewfwawgw8w8w2v_w0vYvYvXvYvMvYvYv_vVvPvLvPvTvQv_vDvRvMvRvTvRw1vXw4vZw5v-w3w0w9w7w4w5w4w0w1v-vRvMvUvJvUvQv_vTvYvZvWv-vSvSvSvVvVv_vZvYvQvYvWw0vZvZvUv_vJvUvSvWvUvUw2vUw4vXw7v_w7w1w9w4w8w7w4w0wgwgwxwdwfw9v_vWvXv-vXvWvZv_vXvWvWv-vXvYw9vUvUw1v-v-wevXw1v-v_v_vVvXvQw1vYw6v-v_w1vYw5vXw7w0w5v-wdw2w6w5w5w8vYw2vTv_v-w2wcw2w9waw5wcw0w5w3w3w8www5w8w3w9w4w3w2w4wfwawgw5wgwfw8wdw4vZvTvIvVvSvQvUvWw0vMvLvYvPw2vSw5vYw5v_w6w2w4w7w0w6w9wdwAwjw7waw3waw0wFw3wawgwiw3vZvVvMv-vXw2vVw4vYw7vZw8w3wawcw4wiw7wew0w8wkwkwfw5w4w4w8w3w3v_w0v_vNvIvKvNvXvUw2vPw8vWw8v_w9w1waw8wbwgw1wfwfwkwiwaw3vZvMvMvYvCvXvWv-vQvTvMvKvMvHvYvWvYvWw0vFvSvSvQv_vWw1vWw9vTw5v-wdw5wdwew4waw4w1w5w6wiw8w2vZvUvWvUvSw3vNw3vXw7v-wdw1w3w4w3w0wcwew8wnw0wiw4wfw0w9w4w6w0w4w7wawewewgw9wdwfw2v-vUvPvZv_vTvUv-vUvUvUvZvRw2vVw5vZw6w0w4w2w8w8w0w5w6w4wcwuwgwgw7w4w4w0w9w7w7w1w4w4w5w0w1vQvSvUvVv_vSvTv-vYw0vPw6vXwaw0w5w4w2w5w0w4w6vZw0vwvVv_w0vVvUw1v_v-w5vWwaw4w2v-wewgw3vZvZvXw0vXvYvWv-vWw2vWw3vZw8vYw8w3w9waw5wkw7wew0w8wkwkwqwcw4v_vNvHvKvNvXvUw1vQw5vXw4v-w8v_w9w1waw8wbwgw1wfwdwjwdw8w8w3w2vZvMvMvYvCvXvWv-vQvUvMvJvMvHvYvWvYvWw0vFvSvSvQv_vUw1vYw9vTw4v-w6w1w8w4w8w8w9wgw4w1w5w6wiw8w2vZvUvWvUvSw0vVw6vPw7v-wdw1wiwiw8wnw0wiw3w7w1whw4w6w0w4w4w2w0sEukw0vww_qVw1v-v_vLvsvVvTvNvuv-w0lqw0vYw5vNw1v-w2w0wow4w4w0w6vYwdw0whvhxwvUwcvEwOvuw1waw8w3w9w7wcwewdw8w4wpw7w9w0w2v-vZvXvUv_vPvRvZw0vNvLw0vUw4vWw4v-w8w1w6w6wawlwcvQwew2wawaw8wgw0w4w6w4w6w8wew8whw4 xYCCw9w1w3vYw0vXw2w0w2w3vZw2w1w3wsw0v_vZvUvUw6vXvSw1vYv-w0vWw5v-w5w2w3w5w9w0w4w4wbw3wcw0wvvWwgw3w1vZvXvYvMv-vQw1vOvZvWvZvYvYw2vVw7vUw7v-w2w0w4w4w8w2waw6wcw2w4w4wow9wgv_vWv-v-vZvQvZvMvKvVvYvXw0vYvYvCvUvAw0vUv-v-vYvVw1vZv-w0vZw7v_w3vZw4w0v_w3w2w1w4vWwjw0w4w3w5w0w5w7www8w6w5wdw4w0v-vVvVvNvWw0vUvYvZw1vYuqv_vqvLvgtDvmw8vYw3vZw8w1w2waw3w2w3w0wjv_w8vYw8w1w6v_wew2w1w7vSw6w0w5w2w0wbv_w9w0vUvYvXvRw5vYwsvYw3w0wEw3vTwawdw2w0w7vWw4w1w5w9v-wkw2w8w2v-w2w1w6w8wcw7wgw5wgwfw6wbw3w2w3vXvMvAvQvUvWw0vMvLvYvPw2vSw5vYw5v_w6w2w4w7w0w6w9wdwAwjw7waw3wa S2zXvLvYvWvYvWw0vOvUvUvTv-vUw2vUwavTw4v_wew0w7w3w8w7w2w5w4w3w8wfw3w1w2w3w5w5vZw7 RLAYvRvXvTvPvWvYv_vLw9vSwaw0wewaw6wgv_wav_v_v_w1w3w3v_w7 wyAOvRvQvRvIw0vVw5vYw6w1w8wbw0w8w5w8w0we SpAVvNvWvZvUw2w0w2w3w3w0v_vYw4vZw6wcw7w6 yhCzvQvMw1vTwbwhw8w3w2w3v_w1',
  'CiCew1vZvZv-w0vVw7vTwevYw0v-vUvZvKv_vTvYvYvYvUv_vRvQvRvIv_vIw2vYwcvTwaw0wcw5w5w9w8w8w0w6w4w8w3w3w3w0w9vVwdw0vNvIw2vOw6vVw9vZw5w2w3w3w7w4w4w7wgvVw0vXvQvWvWw0vYvZvQw1vTv_vIvTvPvQvYvUw0vOw4vWw9vXw4w1wbvZw8w4w4w3w6wbw6w1w4vYw6w1w4v-w0vZvXvYvRvYvWvXvUvPw2vSwavSwhw1w1w2w7w1w7w6w8w2waw9w9wcw4wcw8wdw7wqwdwswdwdw2w1waw8wevSw2vWvOvUvVvUv_vPw4vXwcvYw1vZvXvXvMvYvQvUvVvSw0vQw5vUw6vZw8v_wow1w8w4waw8w1w3w7w6wcwkw4w2w8wiw8wxw4wbw4w4w2w8wiwkw4w1v-vXw0vRw8vTwavXwcw4w4v-vZv-vYw1vYvYvVv-vEvYvSvPw0vTw9vPwcvZwdw0wiw6wkwcwnwrw0w4wcwlwewdw2v-w0vPw5vUw8vXw6v_w2vYvVvYvLw0vMvTvXvRw3vUvYvYvWv-vYvZv-vTw2vSw8vWw4v_wlw0v_vZvAw0vqwevQw1vWw4vYvYvGvXvUvYvUvTvZvVw1vTwavVwnw0w7w3w3v_v_v-vXvYvVw0vPvWvQw2vtvYvIvQvWvUv_vMw2vYw3w0w5vWwhv_wew5wawaw6v-w9vSvZv-vTw0vUvYvWvYvYvSw3v-w0vYw7vUwnv-wew2wdw9wcwgwawmw7w1w9vUw7v_wgw4w6w4w1vNwbvTw8vZw1v-v-v-vXw0vVw3vYv_vQw1vQvYvZvXv-vWw0vYw5vWwgvUwow0wow9w7w7wdw5wfw9wgw3w1v_vJvTv-vXw2vSwavUw5v-whw0wkw8wdw9wawbw7w4w1w4wfwiw2w6w8w8wfwbwhw4w6w0w0v-vMvTvWvVv-vXw2vYw8vTwev_vTvOw0vWw5vUwavYwfw0wfwbw1w0w6w7wdw9w5w2w2v_w0v-vZvYv_vQw5vVwdvZwdw2whwhw1w5w4w4w8wkw0waw4wdw4w5w4wfw6w5w3w7w4w1w1w3w3w2w4v_v_vZvXv-vVvRv-vMw2vQw5vYw7v-wcw5w6w9w2wbw8w7w5w4wlw8waw9w6w8w2wbw2wBw2w0w4vVw5vZwcw0w7w3w8w8wbwsw0w7w6w4w1vLw8vSwgvYwbw4waw8w8wfw5w4w1w4w2v_w0vYvYvKvTvQvMvOvSw0vWvYvEvWvIvQvUvTw0vNw2vXw6vTwcv-w8w2wcw8wawew5w2w2v-w1vQw9vVw9vZw7w0w7w3w8w4w1w3w7w6w8wgw6wiw0wiw2w5w0wcw4w7w2w8w8w8v-vQw3vVw5vXw9v-wcw4wgwiw1w8w8wgw0w4w3w1w4w4w1w3waw8w2w0w1v-vXvXvZvUw0vPw3vVwcvXwbw2w5w5w4w0w1vRvOvTvRv_vwvRvTvUvPvOv-vVw0vOw4vUw6vWwdvZwcw7w9w8w1w7w7wcwaw9w1v_v_vYw3vYw0vRwbvYw5w0w1vNw2wCw2w0w4vVw5vZwcw0w7w3w2w3w4w1w6wcw7wkw0w7w2w2w4w2v_vTw2vUw8vSwevYw5w0w8w4waw8w8wfw5w4w1w4w2v_w0vYvYvKvPvMvQvSvSw0vWvYvwvSvXvWvVv-vUvTw0vNw8vPw3v-w8v_w9w2wcw8wawew4w2w3v-w0vTw6vVwbvWw9w0wfw7w1w3wbwcw8wmw2wpw2w4w0wcw4w5w0sQukw0vww_qVw1v-v_vLvsvVvTvNvuv-w0lqw0vYw5vNw1v-w2w0wow4w4w0w6vYwdw0whuNyuvDw1w5w5wawkw8w6w4w7w6w0w0vZvQvKw0vWw3vUw7vWwfw0w9waw4w9w4w1w4vYw6v-waw2wcw8w4waw3w2w2w7wdwf y3CCw2w0w0v_w0uUw4vXw5w1vYw2vZw4w2w8w6w4w2w8w6w4w6wbwaw9wgw8w6v-v-vWvYv-w1vKwbvWwbv_w1vZvTvYvwv_vTvXvYvXw2vXw6v-w0vXvCv_vqvLvgtDvmw8vYw3vZw8w1w2waw3w2w3w0wjv_w8vYw8w1w6v_wew2w1w7vSwbw2w0wlw8w7w0wHw0w2v-w0vZvWvUvVv_vZvWvXvVvNv_w3vYw1w0wewdwkwav-w9w6w1wtw6w5w3w7w4w1w1w4w7w0v_vZvXv-vVvRv-vKw4vRw3vZw8v-wbw5w6w9w2wbw9w9wpwaw3w4w4w2w9wbw2w9 KQBuw4w0vYvZvZvWw0vRw5vTw7vSvYvZvVw0vOvWvUvQvZvUw0vQw4vVw8vYwcw0w9w8w4vYw8vZw7w1w1v-v_v-vUvUvYv-vQv-vZv-vNv-vzw0vFw3vKvYvKvUvRvOv_vVw1vSw6vWw8vYwbv-vOvWvOw0vEw5vYw3vxw2vLv_vQvVvZw1v_w3w7w4w5w7w8w4wdwcw9w3w7w5w4w0w5vRw7vXwcw0wcwbw7wiw2wIw2w5w4wrw6wew8wcw2w1w0v-w2vMw8vTw6vXwhv_vZvTvFvLvXvWvZvWw0vSw6vVw7vYwev_waw4wbwcw4w8w0w7w5w7w0w8wbwtwewl SvA5vUvYvKw0vAvSvWw0vTvVvVv-vUvUvZvXw0vSw3vUw4vWw7vYwbvYw9w0wbw5wcwcw3w7w7w8w7w0w5vVw7vZw2w3 MqA7w4vVw7vYw6w0w4vZvVvMvQvMw2vYv_v-vVv-vUvTvXv-vWvXvLvTvVw0vWvYvJvYw1w3wfwawhwhw1w5w7w6wgwmw5wc N8Brw6w0vWvWvYvUw0vVw5vTw9vXw9w1wcw7w1vVvNvTvwvRvEvKvZw0w2wawcwow3w1w9whw8w8w2w6 LXBHw6w0w3vOwavYw0vWvYvYvHvUvIvQvZw0w4w4w3wbw4w3wawl DKC2w0vZvYv-vPvOw0vMwbvPvZv-vuvYv_w2wawcw1w7w8w9w4w9wdwd ErBCw3w0w0v-vZw0vLvMvRvZvMw1wgwhwkvZ FlBnwgw1w0vZvZvYv-vWvTvTvXw0 zwBtw8w0v_vRvFw0w9w7 zQB_w2w0w0v-vVvWvYw0vPvUvXw0v-w2w3w3',
  'BlBew4v_vYvKw2vOwevNwmvWwnwcw6vZw1vWv_vXvVvZvPvQvWvQw0vKw4vSw9vSw7vXwcv_w4vOw9vOwfvWwcw1wgw5whwawgwgw9wew3w1wavPwavVwqvZw2vZv_vTw4vPwdvPwgv-w3vYw7vKwdvUw7w1w8vYw9w0wdw2wew6wdw9wfwqw6w2w9vVvZvWvVvXw0vMw7vUw1vYw8vYwhvYwmw0wkw4w6w7wew5w9vXw4vWwcvXwov-w4w3wfw2wnwfw5w7w6w2w4w7w6w4wdwkw5v-wbvQw5vKw4vWw7vYwnw0wgw8w7wbw9w5w3v_w0vVwavTwcvZwdw3wbwbw9v_waw4w8wew5wkw5w0wavYw8w0w4vZvquUlqw0vYw5vLw3w0wow4w4w0w6vYwew0wguUyfw2w2wgv-w9w4 UPA6w2w1w0vXw0tVukw0vww_vkw1wdwgw5w3wfvYw2w4w0wrwbwcw3w0wbvNwgvVwdw1wkwcwhvSwjv_wiw9whwk QXAPw4w1w6vXv-vIw4vIwavXw3vYv-vWvRvVvUvQw0vGw8vOw8vWsnw0w8w8w4wbw7wbwxwewdwew3w0wbvNwhvVwcw1wkwcwjvRwiw1wfw6wjwmw8wl y3BFw2w0w1vOw2v-w6w0vVw6w2w2wdvTwbw0v_vWvDv_vpvKvitGv_v-vVw1vtw7vYw3vZw8wbw5w2w4w0wgvXwiw1wkw1w1w7vSwbw2w0wlw8w8w2wDw5w0wbvXwfw0wfwiw9wiwuwd JoALw6w1w4vZw0vYvPvPv-w7',
  'B8AXw6w0w5vGwavRwhvUwjvZvXvSvYv-vYvQw0vTw4vMw6vTw7vWwhvWwavGwevTwdvZwgw1wcw4whw9wqwpwfvSwivXw6w1w1vRwcvHw9vWw8v_w6vYw6vOwjvPwfvXwxw3wtwiwbvKwcvUwevXqXw0vSw6vRw1v-w3w0wmw4w4w0w7vYwdw0wguZy6w1w2 UPzSw2w1w0vYw0u8ukw0vww_vvw1w9wawfv-w0wuw9w8w3w0whvNw6v-wiw2wlw9wcvVwhv_wew1wew8waw8 QXAbw6vYw7vQvPvOvYvSv_vMwdvEsLw0w9wmwzwhw8w7wjvNw6v-wiw2wlw9wjvUwow1wnwf y3Bvw6vVwow0v_vWvDv_vpvKvitHv_vZvxw6w5wivZwqw2w4w6w4w0wBw8w8w2wjw7w8wcw0w4v-vWvSw6w3wcw9v-w8w3w5w7w9wcw7w2w7 N8yJwew0w3v-vwv0sxw0wfw7wgwbwfwcwjwmw9vXw0vQw7vPwfvSwsw0wnwbwhvVwjv_wcw4wdwbw7w1w7w4wawn IpxVw5w0w7vVwbvVvaw0wkw7'],
};
