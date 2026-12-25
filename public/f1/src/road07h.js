// The long coach of 1963, half of a car show's pair of 2007: a wide face with four lamps side by side, low fins that end in bright
// pods, a tall house with a closed quarter and a bar shaped like a bone on it, curtains behind the long window. In the form of road07h.js.
// From a photograph of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.690,.740,unit(d/1.5)),LID=1.640,L0=6.270;
// The seams of the front door and of the one behind it; where the closed quarter begins; the foot of the glass, its top under the rail.
const SEAMS=[[[1.960,1.030],[1.925,.960],[1.915,.360],[1.935,.322],[3.060,.322],[3.085,.350],[3.090,1.030]],[[4.280,1.030],[4.276,.350],[4.250,.322],[3.120,.322]]],WALL=4.420,BELT=d=>1.066-.012*smooth((d-3)/2.4);

export const SHAPES07H={
 coach63:{
  thin:true,front:.900,length:L0,fairing:.12,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.090,.070],sill:.270,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=smooth((d-3.3)/.9);return [.090-.040*e-.058*b,.070-.036*e-.044*b];},
  arches:[[.400,.012,0,1],[.410,.012,0,1]],
  body:[[0,.905,.930,.900],[.05,.918,.944,.940],[.20,.940,.962,.972],[.50,.966,.988,.990],[1.00,.996,1.010,1.000],[1.50,1.020,1.030,1.004],[2.10,1.036,1.040,1.004],[3.00,1.036,1.042,1.004],[4.00,1.032,1.042,1.004],[4.80,1.020,1.042,1.000],[5.40,.996,1.040,.988],[5.80,.964,1.034,.970],[6.10,.930,1.022,.950],[L0,.900,1.006,.936]],
  nose:[[.320,.150],[.400,.070],[.480,.030],[.600,.012],[.720,.004],[.820,0],[.900,.010],[.930,.024]],
  tail:[[.340,.150],[.430,.080],[.520,.044],[.640,.026],[.800,.012],[.900,.004],[.970,0],[1.010,.010]],
  sweep:[.060,.050],
  roof:[[1.720,1.120],[1.850,1.262],[1.980,1.400],[2.110,1.516],[2.250,1.580],[2.550,1.616],[3.200,1.634],[4.000,1.638],[4.800,1.628],[5.200,1.608],[5.450,1.568],[5.650,1.470],[5.800,1.320],[5.920,1.140],[5.970,1.050]],pull:.060,
  cabin:{a:1.640,b:2.150,c:5.350,d:6.030,base:.850,roof:.700,door:3.100,quarter:4.350,drop:.060,crown:.036,round:.100,blend:.20,margin:[.940,.860],trim:.010,header:.090,pillarless:true,closed:true,frit:1.045},
  columns:10,seat:2.66,trimming:['#5a1aa8','#1c1024'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a lid with a broad step along each side and a blade down its middle
   const lie=1-smooth((d-1.60)/.12),flat=f*f;
   return yc+(yh-yc)*flat+lie*smooth((d-.03)/.15)*(.018*(1-smooth((x-.560)/.070))+.012*bump(x,.050));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // flat sides that fold in under a crease low on the flank, and a second fold that rises into the fin
   const c=mix(.700,.660,smooth((d-1)/3));
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.080-q)/.070)*smooth((top-.020-y)/.12));});
   return w-.010-.030*unit((y-c)/.36)**1.6-.014*smooth((c-y)/.030)-.050*smooth((.52-y)/.24)+o;
  },
  hem:(d,open)=>Math.max(open,d<.42?mix(.350,.285,smooth(d/.40)):d>5.30?mix(.285,.390,smooth((d-5.30)/.80)):.275),floor:d=>d<.42?.340:d>5.5?.380:.270,
 },
};
export const WHEELS07H={
 // a plain dish in the colour of the seats, a ring of small windows, a bright cap
 coach63:{count:12,width:.0560,lip:.036,twist:0,dish:.018,taper:[1.10,1.0,.95,1.05],caliper:'#1c1d20',cap:'#e0e3e6'},
};

export function features07h(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 coach63(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: an egg-crate grille in two tiers from side to side, two round lamps abreast at each end, a deep bumper with pods ----
   blob(prow,[[-.02,.536,.850],[.440,.536,.850],[.460,.536,.690],[.880,.546,.690],[.905,.556,.680]],deep,satin,.003,{n,across:4,r0:0,r1:.010});
   if(hi)for(const [y0,y1,w] of [[.552,.676,.880],[.716,.838,.420]]){for(let j=0;j<(close?5:2);j++){const y=mix(y0,y1,j/(close?4:1));line(prow,[[0,y],[w*.5,y],[w,y]],close?.0042:.0065,...chrome,.012);}const m=Math.round(w*(hero?26:close?22:10));for(let j=0;j<=m;j++)line(prow,[[w*j/m,y0-.006],[w*j/m,y1+.006]],close?.0034:.006,...chrome,.009);}
   loop(prow,[[0,.696,.016],[.400,.696,.016],[.700,.696,.016],[.905,.696,.014]],.034,false);line(prow,[[0,.856],[.440,.856]],.0100,...chrome,.012);
   for(const x of [.560,.782])disc(prow,x,.796,.006,!hi?[[.084,.0005,.010,clear,LENS]]:[[.100,.090,.010,...chrome],[.090,.078,.024,...chrome],[.078,.040,.012,clear,LENS],[.040,.0005,.022,clear,LENS]]);
   {const P=[[0,.450,.060],[.300,.450,.060],[.560,.452,.062],[.760,.458,.066],[.900,.466,.062],[1.000,.480,.046]];loop(prow,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.064,.044,smooth((i/(a.length-1)-.78)/.22))]):P.filter((_,i)=>i%2===0),.062,false);}
   if(hi){blob(prow,[[.640,.420,.506],[.654,.414,.512],[.846,.418,.514],[.860,.426,.508]],...chrome,.060,{n:close?8:4,across:4,r0:.012,r1:.012});blob(prow,[[.662,.436,.494],[.672,.432,.498],[.828,.434,.500],[.838,.440,.496]],amber,LENS,.072,{n:close?6:3,across:3,r0:.010,r1:.010});}
   if(hi)blob(prow,[[-.02,.350,.380],[.520,.350,.380],[.560,.356,.376]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.010});
   // ---- tail: tall bright pods under the fins with a narrow lamp in each, a bumper between them, the wide door ----
   {const P=[[0,.500,.056],[.300,.500,.056],[.600,.500,.056],[.800,.502,.056],[.960,.510,.046]];loop(stern,hi?dense(P,close?.07:.2):P.filter((_,i)=>i%2===0),.060,true);}
   blob(stern,[[.770,.560,.960],[.790,.540,.985],[.880,.540,.985],[.904,.560,.960]],...chrome,.012,{n:close?8:4,across:close?6:3,r0:.020,r1:.020});
   blob(stern,[[.800,.660,.950],[.810,.650,.960],[.862,.650,.960],[.874,.660,.950]],ruby,LIGHT,.030,{n:close?6:3,across:close?5:3,r0:.010,r1:.010});if(hi)blob(stern,[[.800,.575,.630],[.810,.570,.636],[.862,.570,.636],[.874,.575,.630]],clear,LENS,.030,{n:5,across:3,r0:.008,r1:.008});
   if(hi)line(stern,[[0,.590],[.690,.590],[.720,.620],[.720,.930]],.0050,shut,seal,.004);if(hi)line(stern,[[.0,.860],[.640,.860]],.0090,...chrome,.010);
   if(hi)blob(stern,[[-.150,.640,.720],[-.140,.636,.724],[.140,.636,.724],[.150,.640,.720]],ink,satin,.003,{n:close?8:4,across:3,r0:.004,r1:.004});
   // ---- the side glass in white frames, a small vent ahead; purple curtains with three little dancers of bone; the closed quarter ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.090,B=BELT,ivory=[.78,.76,.70],N=hi?6:3,at=(b,t,v,o)=>P(mix(b,t,v)+o,mix(B(b)-.015,T(t)+.03,v),.006);
    const post=(b,t,w,c=ivory,m=enamel)=>grid(g,range(N,v=>[-.5,.5].map(u=>at(b,t,v,u*w))),c,m,true);
    post(3.105,3.105,.110);post(4.330,4.330,.170);
    // (the quarter: paint from the last post to where the roof comes down)
    grid(g,range(close?14:hi?8:4,t=>{const d=mix(WALL-.02,5.880,t);return range(close?6:3,v=>P(d,mix(B(d)-.02,rail(d)[1]-.006,v),.007));}),paint,PAINT,true);
    if(hi)for(let j=0;j<4;j++)line(P,[[4.276+j*.036,B(4.3)+.01],[4.276+j*.036,T(4.3)-.01]],.0050,ink,satin,.010);
    const frame=(L,w)=>line(P,L,w,ivory,enamel,.010);
    frame([[2.030,B(2)],[2.060,1.180],[2.130,1.310],[2.220,T(2.25)-.030],[2.340,T(2.34)],...range(close?6:3,t=>{const d=mix(2.5,3.05,t);return [d,T(d)];}),[3.052,B(3.05)],[2.500,B(2.5)],[2.030,B(2)]],hi?.0140:.020);
    frame([[3.160,B(3.2)],...range(close?6:3,t=>{const d=mix(3.160,4.245,t);return [d,T(d)];}),[4.245,B(4.2)],[3.700,B(3.7)],[3.160,B(3.2)]],hi?.0140:.020);
    if(hi)frame([[2.420,B(2.4)],[2.420,T(2.42)]],.0100);
    // the curtains, drawn just inside the glass so that their folds show
    grid(g,range(hero?42:close?34:hi?14:4,t=>{const d=mix(3.170,4.240,t),o=.004+.003*Math.cos(t*Math.PI*28);return range(3,v=>P(d,mix(B(d),T(d),v),o));}),[.115,.018,.240],C(.62,.03,.10),true);
    if(hi)for(const d0 of [3.430,3.705,3.980]){const bone=[.80,.78,.70],o=(x,y)=>[d0+x,1.262+y],bl=(L,w=.0080)=>line(P,L.map(p=>o(...p)),w,bone,satin,.012),n=close?14:8,oval=(x,y,a,b,l,c)=>grid(g,range(n,t=>[1,.0005].map(k=>P(d0+x+a*k*Math.cos(t*2*Math.PI),1.262+y+b*k*Math.sin(t*2*Math.PI),l))),c,satin);
     oval(0,.150,.052,.050,.015,bone);oval(0,.108,.030,.024,.0155,bone);for(const s of [-1,1])oval(s*.021,.146,.014,.015,.018,[.030,.004,.060]);
     bl([[0,.090],[0,-.060]],.0060);for(const [y,w] of [[.062,.046],[.036,.050],[.010,.044],[-.016,.032]])bl([[-w,y-.008],[0,y],[w,y-.008]],.0052);bl([[-.034,-.066],[.034,-.066]],.0090);
     bl([[-.046,.062],[-.092,.020],[-.066,-.040]],.0062);bl([[.046,.062],[.094,.092],[.110,.150]],.0062);bl([[-.024,-.066],[-.050,-.115],[-.030,-.165]],.0066);bl([[.024,-.066],[.056,-.105],[.034,-.165]],.0066);}
    // the bar on the quarter, a long bone with two knuckles at each end
    {const p=[4.620,1.470],q=[5.480,1.300],m=(k,v)=>{const e=[q[0]-p[0],q[1]-p[1]],s=Math.hypot(...e);return [mix(p[0],q[0],k)-e[1]/s*v,mix(p[1],q[1],k)+e[0]/s*v];},X=(k,v,l)=>P(...m(k,v),l),n=hero?14:close?10:6;
     grid(g,range(hero?18:close?14:hi?8:3,k=>{const w=.017+.012*Math.exp(-(((k)/.07)**2))+.012*Math.exp(-(((1-k)/.07)**2));return range(n,a=>X(k,w*Math.cos(a*2*Math.PI),.034+w*Math.sin(a*2*Math.PI)));}),[.82,.80,.73],enamel);
     if(hi)for(const k of [-.012,1.012])for(const v of [-.024,.024]){const o=X(k,v,.034);g.loft([[-1,.1],[-.7,.72],[0,1],[.7,.72],[1,.1]].map(([a,e])=>({x:o[0],z:o[2]+a*.032,w:.032*e,top:o[1]+.030*e,bot:o[1]-.030*e,e:2.1})),{seg:close?14:8,sub:1,c:[.82,.80,.73],m:enamel});}}}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, two plated darts on its ribs, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.090,0],[.090,.600]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.110,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.720],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0520:.104);line(bonnet,[[1.676,x],[1.706,x]],.0080,deep,seal,.003);}
   if(close)rod([[.30,1.088,1.720],[.38,1.140,1.800],[.08,1.200,1.870]],.0050,ink,satin,5);
   // ---- flank: door, the flush handle in its cup, lamps at the ends, the sill ----
   if(hi)for(const L of SEAMS)line(side,dense(L,close?.10:.18),.0050,shut,seal,.004);
   for(const d of [2.860,4.030])blob(side,[[d,.930,.956],[d+.014,.926,.960],[d+.150,.926,.960],[d+.164,.930,.956]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
   line(side,[[1.420,.300],[2.8,.298],[4.320,.300]],.0180,...chrome,.006);
   if(hi){rod([[.880,1.034,2.000],[.960,1.044,1.985],[1.010,1.074,1.970]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.955+v),x:1.018,w:.104*k,top:1.090+.046*k,bot:1.090-.046*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.560])drum([x,.330,5.960],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.286,2.860,1.50,.030,2.70,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}

  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.034,.0010],[R-.036,.0060],[R-.062,.0060],[R-.064,.0010]],[.80,.79,.75],enamel);}
  if(hero)tag(ctx,.680,stern(0,.680,.014)[2],1,'LAST 63',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers07h(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 coach63:coupeBay(kit,api,{LID,EDGE,half:.690,high:1.022,lip:9,D:.130,Y:.060,start:.116,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES07H,wheels:WHEELS07H,features:features07h,openers:openers07h};
