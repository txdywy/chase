// The two-door estate of 1955 the way the first castings drew it, a reward of the 2009 Red Line Club, in the form of road10o.js: a plated
// roof with ribs across it and an opening over the front seats, posts that lean forward, great open arches, thick white walls,
// a pipe along each sill. From photographs of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.560,.640,unit(d/1.5)),LID=1.500,L0=4.960;
const SEAM=[[1.690,1.010],[1.664,.900],[1.664,.450],[1.700,.410],[2.660,.410],[2.700,.450],[2.706,.760],[2.700,1.020]];
const PLATE='#c6cace';

export const SHAPES09C={
 nomad:{
  thin:true,front:.800,length:L0,fairing:.12,crisp:.012,clearance:.040,ownDoors:true,eye:.05,
  shoulder:[.080,.055],sill:.330,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.30);return [.080-.030*e-.026*b,.055-.016*e-.012*b];},
  arches:[[.452,.040,0,1],[.500,.018,0,1]],
  body:[[0,.905,.950,.800],[.05,.935,.982,.830],[.20,.958,1.002,.862],[.60,.988,1.018,.890],[1.10,1.018,1.034,.905],[1.55,1.046,1.044,.912],[2.20,1.042,1.044,.916],[3.00,1.034,1.046,.920],[3.80,1.022,1.052,.920],[4.30,1.024,1.052,.908],[4.70,.985,1.046,.888],[4.90,.934,1.034,.872],[L0,.916,1.014,.856]],
  nose:[[.420,.090],[.500,.050],[.600,.026],[.700,.012],[.820,.002],[.900,0],[.960,.012]],
  tail:[[.430,.090],[.520,.046],[.620,.018],[.740,.004],[.860,0],[1.000,.018]],
  sweep:[.050,.050],
  roof:[[1.600,1.150],[1.690,1.262],[1.780,1.372],[1.870,1.448],[2.000,1.486],[2.250,1.508],[2.700,1.520],[3.200,1.518],[3.700,1.500],[3.920,1.478],[4.040,1.424],[4.150,1.310],[4.260,1.186],[4.340,1.096]],pull:.060,
  cabin:{a:1.500,b:1.900,c:3.980,d:4.400,base:.770,roof:.640,door:2.700,quarter:4.150,drop:.160,crown:.030,round:.090,blend:.18,margin:[.940,.860],trim:.010,header:.090,pillarless:true,paint:PLATE,frit:1.040},
  columns:10,seat:2.45,trimming:['#d9cba8','#a8987a'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid lies between two wings that stand over it, with a pair of long low bulges on it
   const on=smooth((d-.08)/.2)*(1-smooth((d-LID+.02)/.10));
   return yc+(yh-yc)*f**1.6+on*(.012*bump(x-.240,.070)*smooth((d-.35)/.35)+.006*bump(x,.05));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a full shoulder over a step that runs the length of the car, plain flanks below it, a soft lip round each great opening
   let o=0;axles.forEach(([a,r],k)=>{const R=k?.500:.452,c=r+(k?.018:.040),q=Math.hypot(d-a,Math.max(0,y-c))-R;o=Math.max(o,.014*smooth((.070-q)/.055)*smooth((.930-y)/.05));});
   return w-.004-.016*unit((y-.950)/(top-.950))**1.5-.012*smooth((.905-y)/.020)-.040*smooth((.62-y)/.28)+o;
  },
  hem:(d,open)=>Math.max(open,d<.50?.430:d>4.30?mix(.360,.470,smooth((d-4.3)/.5)):.330),floor:d=>d<.50?.430:d>4.3?.470:.330,
 },
};
export const WHEELS09C={
 // five bright wedges, broad at the lip, over a dark well
 nomad:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features09c(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 nomad(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  // the roof is plated: what the shared cabin painted silver is made bright
  {const c=kit.lin(PLATE);for(let i=0;i<g.n;i++){const o=i*17;if(Math.abs(g.v[o+6]-c[0])+Math.abs(g.v[o+7]-c[1])+Math.abs(g.v[o+8]-c[2])<.004)for(let k=0;k<4;k++)g.v[o+9+k]=CHROME[k];}}
  twin(()=>{
   // ---- nose: a grille of small squares in a bright loop, a lamp under a hood in each wing, a bumper with tall guards ----
   blob(prow,[[-.02,.630,.872],[.500,.630,.872],[.590,.650,.850]],...chrome,.004,{n,across:5,r0:0,r1:.060,rim:!hi?null:[.012,...chrome,.020]});
   blob(prow,[[-.02,.648,.854],[.496,.648,.854],[.572,.666,.834]],deep,satin,.008,{n,across:4,r0:0,r1:.050});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=mix(.672,.830,j/(close?5:2));line(prow,range(close?8:4,t=>[t*.560,y]),.0058,...chrome,.018);}
   if(hi)for(let j=0;j<(close?16:7);j++){const x=.018+j*(close?.0360:.082);line(prow,[[x,.654],[x,.848]],.0050,...chrome,.016);}
   disc(prow,.694,.800,.010,!hi?[[.084,.0005,.006,clear,LENS]]:close?[[.100,.090,.004,paint,PAINT],[.090,.082,.018,...chrome],[.082,.074,.022,...chrome],[.074,.038,.012,clear,LENS],[.038,.0005,.020,clear,LENS]]:[[.094,.078,.012,...chrome],[.078,.0005,.012,clear,LENS]]);
   if(hi)blob(prow,[[.640,.640,.676],[.656,.632,.684],[.748,.632,.684],[.764,.640,.676]],clear,LENS,.010,{n:8,across:3,r0:.012,r1:.012,rim:[.007,...chrome,.016]});
   {const P=[[0,.548,.066],[.200,.548,.066],[.440,.548,.066],[.640,.548,.066],[.760,.551,.060],[.840,.558,.048],[.900,.566,.036]];loop(prow,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.066,.036,smooth((i/(a.length-1)-.8)/.2))]):P.filter((_,i)=>i%2===0),.060,false);}
   if(hi){const p=prow(.460,.560,.060);g.loft([[-.036,.6],[-.020,1],[.030,1],[.040,.8]].map(([v,k])=>({z:p[2]-v,x:.460,w:.064*k,bot:.560-.080*k,top:.560+.090*k,e:2.4})),{seg:close?14:8,sub:1,c:steel,m:CHROME});}
   // ---- tail: a tall lamp in the end of each wing, a gate with bright strips down it, a bumper that wraps the corners ----
   blob(stern,[[.716,.760,.940],[.732,.744,.956],[.780,.744,.956],[.794,.760,.940]],...chrome,.004,{n:close?8:4,across:close?6:3,r0:.016,r1:.016});
   blob(stern,[[.728,.840,.932],[.738,.832,.940],[.774,.832,.940],[.782,.840,.932]],ruby,LIGHT,.018,{n:close?6:3,across:close?5:3,r0:.010,r1:.010});if(hi)blob(stern,[[.730,.770,.812],[.740,.764,.818],[.772,.764,.818],[.780,.770,.812]],clear,LENS,.016,{n:5,across:3,r0:.008,r1:.008});
   if(hi)for(const x of [0,.160,.320,.480])line(stern,[[x,.640],[x,.900]],.0110,...chrome,.012);
   if(hi)line(stern,[[0,.620],[.600,.620],[.640,.680],[.640,.900]],.0050,shut,seal,.004);
   {const P=[[0,.520,.062],[.220,.520,.062],[.480,.520,.062],[.680,.520,.062],[.800,.523,.058],[.870,.530,.048],[.920,.538,.036]];loop(stern,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.062,.036,smooth((i/(a.length-1)-.8)/.2))]):P.filter((_,i)=>i%2===0),.060,true);}
   // ---- the side glass: three panes between plated posts that lean forward ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.088,B=d=>1.066+.012*smooth((d-2.6)/1);
    const N=hi?6:3,post=(b,t,w)=>grid(g,range(N,v=>range(2,u=>P(mix(b,t,v)+(u-.5)*w,mix(B(b)-.02,T(t)+.05,v),.007))),...chrome,true);
    post(2.740,2.625,.080);post(3.545,3.420,.070);if(hi)for(const [b,t] of [[2.740,2.625],[3.545,3.420]])for(const o of [-.036,.036])line(P,[[b+o,B(b)],[t+o,T(t)]],.0050,ink,satin,.012);
    line(P,[[1.790,B(1.79)],[1.810,1.200],[1.840,1.300],[1.880,T(1.88)-.012],[1.960,T(1.96)],...range(close?9:3,t=>{const d=mix(2.06,3.920,t);return [d,T(d)];}),[4.010,T(4.01)-.020],[4.070,1.230],[4.130,1.140],[4.160,B(4.16)],[3.500,B(3.5)],[2.800,B(2.8)],[2.200,B(2.2)],[1.790,B(1.79)]],!hi?.018:.0110,...chrome,.009);}
   // ---- the roof: ribs across it behind the front seats, an open hatch with a bright edge over them ----
   if(hi){const R=(d,u,l)=>{const p=screen(1,unit((d-1.900)/(3.980-1.900)),u);return [p[0],p[1]+l,p[2]];};
    for(let j=0;j<(close?10:5);j++){const d=2.700+j*(close?.128:.256);g.tube(range(close?9:5,t=>R(d,t*.93,.002)),.0100,.0090,{sides:close?5:3,c:steel,m:CHROME});}
    grid(g,range(close?6:3,t=>range(close?6:3,u=>R(mix(2.040,2.440,t),u*.620,.0055))),[.030,.027,.022],satin,true);
    g.tube([R(2.030,0,.006),R(2.030,.40,.006),R(2.040,.60,.006),R(2.080,.640,.006),R(2.240,.645,.006),R(2.400,.640,.006),R(2.442,.60,.006),R(2.452,.40,.006),R(2.452,0,.006)],.0100,.0090,{sides:close?6:4,c:steel,m:CHROME});}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0090,.0075,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)g.tube([...range(7,t=>{const p=screen(2,mix(.04,.94,t),.950);return [p[0]+.002,p[1]+.005,p[2]+.004];}),...range(6,t=>{const p=screen(2,.96,mix(.93,0,t));return [p[0],p[1]+.006,p[2]+.004];})],.0090,.0075,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, four slots at the end of each bulge, slots at the cowl, wipers ----
   line(bonnet,[...(hi?[[.070,0],[.070,.460]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.096,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.600],[LID+.004,0]],.0060,deep,seal,.004);
   if(hi)for(let j=0;j<4;j++)line(bonnet,[[1.080+j*.070,.180],[1.080+j*.070,.300]],.0110,deep,seal,.004);
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.030+j*(close?.0460:.092);line(bonnet,[[1.526,x],[1.562,x]],.0075,deep,seal,.003);}
   if(close)rod([[.24,1.070,1.560],[.30,1.110,1.640],[.05,1.150,1.690]],.0050,ink,satin,5);
   // ---- flank: door, handle, the bright strip along the step, pipes along the sill ----
   if(hi)line(side,dense(SEAM,close?.12:.2),.0050,shut,seal,.004);
   blob(side,[[2.530,.960,.980],[2.544,.956,.984],[2.670,.956,.984],[2.684,.960,.980]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
   if(hi)line(side,range(close?20:9,t=>[mix(.300,4.700,t),.912]),.0050,...chrome,.005);
   for(const [y,x,r] of [[.310,.880,.034],[.262,.850,.030]])rod([[x-.10,y+.03,1.330],[x-.02,y,1.400],[x,y,1.480],[x,y,3.080],[x-.02,y,3.160]],r,...chrome,close?12:hi?8:5);
   if(hi){rod([[.800,1.050,1.800],[.880,1.065,1.785],[.940,1.090,1.770]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.011,1],[.022,.96]].map(([v,k])=>({z:dz(1.758+v),x:.950,w:.104*k,top:1.108+.042*k,bot:1.108-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
  });
  if(!far){
   box(0,.340,2.400,.62,.030,1.62,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.018,.0010],[R-.022,.0070],[R-.110,.0070],[R-.114,.0010]],[.84,.83,.79],enamel);}
  if(hero)tag(ctx,.560,stern(0,.520,.064)[2],1,'ROAM 55',[.012,.012,.013],[.86,.86,.84],.260,.080);
 },
 };
}

export function openers09c(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 nomad:coupeBay(kit,api,{LID,EDGE,half:.540,high:1.028,lip:9,D:.080,Y:.085,start:.080,shelf:-.060,floor:.460}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09C,wheels:WHEELS09C,features:features09c,openers:openers09c};
