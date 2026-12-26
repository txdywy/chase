// The square-shouldered coupe of 1969 with a stripe round its tail, a convention car of the 2010 Red Line Club, in the form of
// road10o.js: a dark face with four round lamps, a black lid with a flat scoop, two false scoops ahead of each rear wheel, a
// window that runs to a point. From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {square} from './muscle-lines.js?v=1';
import {any,bare,glazed,grooves,mirrors,pipes,redrawn,rims,several} from './roadhouse.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.690,.720,unit(d/1.4)),LID=1.440,L0=5.200;
const SEAM=[[1.560,.900],[1.540,.840],[1.536,.300],[1.560,.262],[2.880,.262],[2.908,.290],[2.920,.560],[2.920,.930]];

export const SHAPES10P={
 superbee:square({
  thin:true,front:.890,length:L0,fairing:.12,crisp:.012,clearance:.042,ownDoors:true,eye:.10,
  shoulder:[.070,.060],sill:.235,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.34);return [.070-.030*e-.020*b,.060-.026*e-.018*b];},
  arches:[[.400,.010,0,1],[.420,.010,0,1]],
  body:[[0,.800,.786,.900],[.05,.822,.802,.920],[.20,.842,.822,.940],[.50,.858,.846,.956],[1.00,.874,.872,.966],[1.50,.892,.896,.970],[2.00,.898,.898,.968],[2.50,.900,.900,.968],[2.90,.914,.920,.974],[3.30,.944,.946,.984],[3.70,.956,.956,.986],[4.10,.950,.944,.978],[4.50,.930,.920,.962],[4.90,.904,.890,.940],[5.10,.884,.866,.924],[L0,.862,.844,.904]],
  nose:[[.320,.140],[.400,.080],[.480,.040],[.560,.018],[.680,.006],[.780,0],[.830,.010]],
  tail:[[.330,.120],[.420,.060],[.520,.020],[.620,0],[.740,.004],[.860,.030]],
  sweep:[.050,.040],
  roof:[[1.720,1.010],[1.840,1.106],[1.980,1.206],[2.120,1.278],[2.300,1.314],[2.560,1.330],[2.840,1.330],[3.120,1.314],[3.360,1.280],[3.560,1.222],[3.760,1.138],[3.940,1.050],[4.060,.984]],pull:.080,
  cabin:{a:1.640,b:2.110,c:3.340,d:4.110,base:.790,roof:.600,door:2.780,quarter:3.360,drop:.420,crown:.030,round:.090,blend:.22,margin:[.930,.800],trim:.010,header:.080,pillarless:true,frit:.930},
  columns:10,seat:2.46,trimming:['#1b1c1f','#101114'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a lid with a broad raised middle that narrows to the nose
   const on=smooth((d-.06)/.25)*(1-smooth((d-LID+.02)/.08));
   return yc+(yh-yc)*f*f+on*.016*(1-smooth((x-mix(.330,.480,unit(d/1.3)))/.060))-.008*bump(d-4.30,.20)*(1-smooth((x-.55)/.2));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // flat flanks with a hard shoulder that falls in the doors and climbs over the hips, a hollow under it, the foot drawn in
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.070-q)/.055)*smooth((top-.010-y)/.09));});
   return w-.004-.022*unit((y-(top-.110))/.12)**1.6-.012*bump(y-.700,.060)*smooth((d-1.0)/.5)*(1-smooth((d-3.0)/.4))-.052*smooth((.46-y)/.23)+o;
  },
  hem:(d,open)=>Math.max(open,d<.50?mix(.330,.250,smooth(d/.48)):d>4.60?mix(.250,.360,smooth((d-4.60)/.55)):.235),floor:d=>d<.50?.320:d>4.7?.355:.235,
 },{nose:[.826,.826,.930],tail:[.868,.866,.925],face:[[0,.96,.540,.745,-.028]]}),
};
export const WHEELS10P={
 // five plated spokes in a deep polished dish
 superbee:{polished:true,count:5,width:.0320,lip:.030,twist:0,dish:.032,taper:[.90,1.0,1.10,1.30],caliper:'#1c1d20',cap:'#8f9397'},
};

export function features10p(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],lacquer=C(.40,.10,.89),clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 superbee(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  // the lid is satin black, but for its scoop (whole triangles change colour, so that nothing is mixed along its edge)
  {const mine=new Map(),lid=([x,y,d])=>d>.012&&d<LID&&Math.abs(x)<EDGE(d)+.012&&y>.70;
   for(let k=0;k<g.i.length;k+=3){const q=[0,1,2].map(j=>g.i[k+j]*17);if(!q.every(o=>Math.abs(g.v[o+6]-paint[0])+Math.abs(g.v[o+7]-paint[1])<.002&&g.v[o+4]>.55))continue;
    if(!lid([0,1,2].map(j=>q.reduce((a,o)=>a+g.v[o+j],0)/3-(j===2?G.z0:0))))continue;
    q.forEach((o,j)=>{if(!mine.has(o)){mine.set(o,g.n);const c=g.v.slice(o,o+17);for(let k=0;k<3;k++)c[6+k]=[.012,.013,.015][k];for(let k=0;k<4;k++)c[9+k]=lacquer[k];g.v.push(...c);g.n++;}g.i[k+j]=mine.get(o);});}}
  twin(()=>{
   // ---- nose: a dark face from wing to wing with two round lamps a side, a bar down its middle, a plated bumper under it ----
   blob(prow,[[-.02,.560,.752],[.780,.560,.752],[.850,.572,.742]],coal,satin,.003,{n,across:5,r0:0,r1:.030,rim:!hi?null:[.012,...chrome,.020]});
   if(hi)for(let j=0;j<(close?8:4);j++){const y=mix(.582,.732,j/(close?7:3));line(prow,range(close?8:4,t=>[t*.470,y]),close?.0034:.006,[.34,.35,.37],METAL,.012);}
   if(hi)line(prow,[[0,.562],[0,.752]],.016,...chrome,.026);
   for(const [x,r] of [[.580,.072],[.755,.072]])disc(prow,x,.656,.010,!hi?[[r,.0005,.006,clear,LENS]]:close?[[r+.010,r+.002,.004,...chrome],[r+.002,r-.008,.014,...chrome],[r-.008,r*.5,.006,clear,LENS],[r*.5,.0005,.014,clear,LENS]]:[[r+.006,r-.006,.010,...chrome],[r-.006,.0005,.010,clear,LENS]]);
   {const P=[[0,.470,.050],[.200,.470,.050],[.440,.470,.050],[.660,.470,.050],[.820,.472,.048],[.910,.480,.042],[.970,.490,.032]];loop(prow,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.050,.030,smooth((i/(a.length-1)-.8)/.2))]):P.filter((_,i)=>i%2===0),.052,false);}
   if(hi)for(const x of [.360])blob(prow,[[x-.030,.400,.545],[x-.020,.394,.552],[x+.020,.394,.552],[x+.030,.400,.545]],...chrome,.046,{n:6,across:4,r0:.010,r1:.010});
   if(hi)blob(prow,[[.560,.360,.400],[.570,.354,.406],[.690,.354,.406],[.700,.360,.400]],[.80,.78,.70],LENS,.008,{n:close?8:4,across:2,r0:.010,r1:.010,rim:[.005,...chrome,.012]});
   if(hi)blob(prow,[[-.02,.340,.404],[.480,.340,.404],[.510,.348,.396]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.010});
   // ---- tail: a long lamp in each half, each in a bright frame, a bumper that wraps the corners ----
   blob(stern,[[.200,.632,.760],[.216,.624,.768],[.800,.624,.768],[.850,.640,.752]],...chrome,.004,{n:close?14:6,across:close?5:3,r0:.014,r1:.020});
   for(const [a,b] of [[.222,.400],[.418,.596],[.614,.812]])blob(stern,[[a,.646,.746],[a+.010,.640,.752],[b-.010,.640,.752],[b,.646,.746]],ruby,LIGHT,.012,{n:close?8:4,across:close?5:3,r0:.012,r1:.012});
   {const P=[[0,.500,.046],[.220,.500,.046],[.480,.500,.046],[.700,.500,.046],[.830,.502,.044],[.910,.508,.038],[.960,.516,.030]];loop(stern,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.046,.030,smooth((i/(a.length-1)-.8)/.2))]):P.filter((_,i)=>i%2===0),.050,true);}
   if(hi)line(stern,dense([[.640,.840],[.640,.800],[.610,.790],[0,.790]],.12),.0046,shut,seal,.004);
   // ---- the side window: a slim bright line that runs to a point behind; an upright between the panes ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.020,B=d=>.926+.030*smooth((d-2.6)/.7);
    line(P,[[1.880,B(1.88)],[1.990,1.050],[2.110,T(2.11)-.010],[2.190,T(2.19)],...range(close?8:3,t=>{const d=mix(2.28,2.920,t);return [d,T(d)];}),[3.060,T(3.06)-.020],[3.200,1.170],[3.330,1.070],[3.430,B(3.43)+.008],[3.380,B(3.38)],[2.900,B(2.9)],[2.400,B(2.4)],[1.880,B(1.88)]],!hi?.017:.0095,...chrome,.007);
    grid(g,range(hi?5:3,t=>range(2,u=>P(mix(2.800,2.780,t)+(u-.5)*.060,mix(B(2.8),T(2.78),t),.005))),ink,satin,true);if(hi)for(const o of [-.034,.034])line(P,[[2.800+o,B(2.8)],[2.790+o,1.12],[2.780+o,T(2.78)]],.0055,...chrome,.007);
    if(hi)line(P,[[2.140,B(2.14)],[2.144,1.10],[2.150,T(2.15)]],.0060,...chrome,.006);}
   // ---- two false scoops ahead of the rear wheel ----
   for(const y of [.735,.590]){const rows=(close?[0,.06,.18,.4,.7,1]:hi?[0,.12,.5,1]:[0,.3,1]).map(t=>[mix(2.985,3.360,t),t===0?0:Math.sin(Math.PI*Math.min(1,t*4)/2)*(1-t)**.8]);
    grid(g,rows.map(([d,h])=>[[.046,0],[.034,.5],[.010,1],[-.012,.9],[-.030,.35],[-.036,0]].map(([v,k])=>side(d,y+v*mix(1,.55,(d-2.985)/.375),.001+.030*h*k))),paint,PAINT,true);
    if(hi)blob(side,[[2.976,y-.022,y+.026],[2.984,y-.028,y+.032],[3.004,y-.026,y+.030],[3.012,y-.018,y+.022]],deep,grille,.018,{n:4,across:3,r0:.006,r1:.006});}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, four bright pins, the flat scoop, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.046,0],[.046,.560]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.070,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.680],[LID+.004,0]],.0066,deep,seal,.004);
   if(hi)for(const [d,x] of [[.260,.600],[1.240,.610]]){const p=bonnet(d,x,0);drum([p[0],p[1],d],'y',[[.022,-.004],[.022,.004],[.008,.006],[.008,.020],[.0005,.022]],...chrome,close?12:7);}
   {const D0=.640,D1=1.270,X=d=>.325-.030*unit((d-D0)/(D1-D0)),H=d=>.046*(1-unit((d-D0-.10)/(D1-D0-.10))**2)+.012,top=(d,x)=>bonnet(d,x)[1],ds=(close?[0,.02,.06,.15,.3,.45,.6,.75,.9,.97,1]:hi?[0,.06,.3,.6,1]:[0,.5,1]).map(t=>mix(D0,D1,t));
    const sec=close?[[1.10,0],[1.03,.45],[1.0,.80],[.97,.94],[.90,1],[.60,1.02],[.30,1.03],[0,1.03]]:[[1.08,0],[.97,.94],[.6,1.02],[0,1.03]];
    grid(g,ds.map(d=>sec.map(([k,h])=>[X(d)*k,top(d,X(d)*k)-.004+((d>D1-.001?0:H(d))+.004)*h,dz(d)])),paint,PAINT,true);
    const ring=(k,l)=>sec.map(([x,h])=>[X(D0)*x*(x>1?1:k),top(D0,X(D0)*x)-.004+(H(D0)+.004)*(h?h*k:.12*(1-k)*8),dz(D0+l)]);
    grid(g,[ring(1,0),ring(.92,0),ring(.90,.030)],paint,PAINT,true);grid(g,[ring(.90,.030),sec.map(([x])=>[X(D0)*x*.8,top(D0,0)+.010,dz(D0+.03)])],deep,grille,true);}
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.480,x],[1.530,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.960,1.580],[.32,.995,1.680],[.06,1.030,1.760]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[4.200,0],[4.200,.640],[4.240,.690],[5.080,.660]],.14),.0044,shut,seal,.004);
   // ---- flank: door, handle, round lamps at the ends, a made-up script, the sill ----
   if(hi)line(side,dense(SEAM,close?.12:.2),.0048,shut,seal,.004);
   blob(side,[[2.700,.800,.822],[2.714,.796,.826],[2.850,.796,.826],[2.864,.800,.822]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
   if(hi)disc((x,y,l)=>side(x,y,l),.250,.610,.006,[[.030,.024,.006,...chrome],[.024,.0005,.008,amber,LENS]]);if(hi)blob(side,[[4.900,.600,.640],[4.912,.594,.646],[5.000,.594,.646],[5.012,.600,.640]],ruby,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   if(hi)line(side,[[1.360,.256],[2.4,.254],[3.360,.256]],.0095,...chrome,.004);
   if(hi){rod([[.810,.910,1.880],[.890,.925,1.865],[.950,.950,1.850]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.835+v),x:.960,w:.114*k,top:.970+.044*k,bot:.970-.044*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.300,5.040],'z',[[.0005,-.40],[.030,-.40],[.030,.10],[.025,.104],[.022,.06],[.0005,.05]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.236,2.420,1.44,.028,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hero)tag(ctx,.560,stern(0,.560,.010)[2],1,'BUZZ 69',[.012,.012,.013],[.86,.86,.84],.250,.078);
 },
 };
}

export function openers10p(kit,api){
 return {
 // The black lid turns up at the cowl with its scoop, over a painted bay.
 superbee:coupeBay(kit,api,{LID,EDGE,half:.640,high:.886,lip:9,D:.060,Y:-.060,start:.060,shelf:-.050,also:(x,y,d,{bonnet})=>Math.abs(x)<.37&&d>.62&&d<1.30&&y>bonnet(d,Math.abs(x))[1]-.0035||Math.abs(Math.abs(x)-.605)<.03&&(Math.abs(d-.26)<.03||Math.abs(d-1.24)<.03)&&y>.80}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const donor={shapes:SHAPES10P,wheels:WHEELS10P,features:features10p,openers:openers10p};
// The convention car of 2010 after its photographs: wide plated dishes on thin tyres, dark glass, no mirrors or pipes.
export const pack=redrawn(donor,'superbee',{
 shape:{arches:[[.402,-.010,0,1],[.424,-.016,0,1]],trimming:['#141517','#0f1012',true]},
 wheel:bare,drop:any(mirrors(1.72,1.95),pipes(4.4)),
 after:several(rims('deep',{cap:'#2b2d30'}),glazed('#1b2226',.85),grooves(.40)),
});
