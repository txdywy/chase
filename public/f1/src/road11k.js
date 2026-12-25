// The breakdown truck that a toy maker drew in the 1970s, black, in the form its Red Line Club members voted for in 2011: a square
// cab with a row of lamps on the roof, a box each side ahead of a low bed, an orange jib with its strap and cradle hung behind. In
// the form of road14b.js, from photographs of the casting and the drawing on its card; it copies no real truck. No scans,
// third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
// The rear edge of the bonnet; the bed: its two ends, half width and floor; the pin of the jib [height, distance].
const LID=1.100,BED=[2.480,4.560,.780,.760],L0=4.700,PIN=[1.330,2.900];
const EDGE=d=>mix(.760,.800,smooth((d-.05)/1.0));
// The boxes ahead of the bed, seen from the side.
const BOX=[[2.450,1.292],[2.990,1.292],[3.150,1.080]];

export const SHAPES11K={
 wrecker:{
  thin:true,front:.780,length:L0,fairing:.10,crisp:.010,clearance:.050,ownDoors:true,eye:.10,
  well:.760,shoulder:[.060,.050],sill:.400,flare:[0,.5,.6],sidewall:[.004,.004],
  arches:[[.425,.012,0,1],[.425,.012,0,1]],
  body:[[0,1.030,1.000,.930],[.05,1.052,1.022,.946],[.15,1.064,1.034,.956],[.40,1.080,1.046,.964],[.80,1.096,1.060,.968],[1.10,1.106,1.070,.970],[1.40,1.104,1.078,.970],[2.30,1.092,1.082,.970],[2.42,1.084,1.084,.970],[4.40,1.080,1.080,.966],[4.60,1.076,1.076,.960],[L0,1.070,1.070,.950]],
  nose:[[.420,.090],[.520,.040],[.600,.014],[.700,.004],[.960,0],[1.010,.010]],
  tail:[[.420,.060],[.500,.030],[.580,.008],[.660,0],[1.020,0],[1.060,.008]],
  sweep:[.030,.020],
  roof:[[1.240,1.170],[1.360,1.330],[1.470,1.480],[1.540,1.590],[1.600,1.660],[1.660,1.700],[1.740,1.718],[1.900,1.726],[2.100,1.728],[2.280,1.722],[2.340,1.706],[2.372,1.660],[2.392,1.560],[2.412,1.350],[2.430,1.180]],pull:.034,
  cabin:{a:1.180,b:1.600,c:2.350,d:2.440,base:.860,roof:.720,door:2.270,quarter:2.325,crown:.026,round:.040,blend:.20,margin:[.930,.700],trim:.016,drop:.080,header:.070,pillarless:true,frit:1.060,pull:[.085,.050,-.010,-.012],low:.520},
  lid:{open:BED[3]-.006,start:BED[0],end:BED[1],half:()=>BED[2],c:'#000000',m:[.8,0,0]},
  seat:1.960,trimming:['#a03c08','#6c2806'],
  bonnet(d,x,{yc,yh,t,f}){
   if(d>2.40)return yh;
   // flat, with a broad raised panel down the middle that narrows a little ahead
   const on=smooth((d-.05)/.10)*(1-smooth((d-1.00)/.10));
   return yc+(yh-yc)*f*f+on*.018*(1-smooth((x-mix(.360,.430,d))/.035));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a rounded shoulder over a flat flank, tucked in at the sill; broad soft brows round the wheels
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.032*smooth((.125-q)/.040)*smooth((top-.080-y)/.08));});
   return w-.010-.012*smooth((y-.930)/.10)+.006*bump(y-.900,.030)-.030*smooth((.56-y)/.16)+o;
  },
  hem:(d,open)=>Math.max(open,d<.36?.460:d>4.10?mix(.420,.470,smooth((d-4.10)/.40)):.400),floor:d=>d<.36?.480:d>4.10?.480:.410,
 },
};
export const WHEELS11K={
 // five broad plated blades over dark slots
 wrecker:{count:5,width:.0400,lip:.034,twist:0,caliper:'#1c1d20',dish:.030,polished:true,bright:true,hub:true,taper:[.70,1.05,1.55,2.10],cap:'#d9dcdf'},
};

export function features11k(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.016,.017,.019],amber=[.94,.34,.02],clear=[.80,.83,.86],silver=C(.30,.80,.20),chrome=[steel,CHROME],ruby=[.66,.020,.016],orange=[.82,.150,.012];
 const beam=(ctx,f,a,b,n,sec,c,m,k=()=>1)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t),q=k(u);return sec.map(([y,l])=>f(u,y,l>0?l*q:l));}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 wrecker(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.30).map((v,i)=>paint[i]<.02?.075:v),n=hero?20:close?10:hi?7:4,A=S.front,Z=A+G.WB,[b0,b1,bw,bf]=BED;
  const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];},form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:6,sub:1,c,m});
  // The linings of the openings end with the wings at the nose and the tail.
  for(let i=0;i<g.n;i++){const o=i*17,d=g.v[o+2]-G.z0,y=g.v[o+1];if(g.v[o+16]<.5&&Math.abs(g.v[o])>.70&&Math.abs(g.v[o])<1&&y>.30&&(d<A-.34||d>Z+.34))g.v[o+1]=Math.max(y,S.hem(d,0));}
  twin(()=>{
   // Face: a plated frame from side to side, bright bars across a dark opening, a square lamp at each end, an amber one inside it.
   blob(front,[[-.02,.690,1.000],[.850,.690,1.000],[.874,.706,.986]],...chrome,.006,{n:close?12:5,across:3,r0:0,r1:.014});
   blob(front,[[-.02,.716,.974],[.590,.716,.974],[.604,.726,.964]],deep,grille,.012,{n:close?12:5,across:3,r0:0,r1:.010,rim:far?null:[.008,...chrome,.020]});
   if(!far)for(let j=1;j<(close?8:4);j++){const y=mix(.716,.974,j/(close?8:4)),w=close?.0075:.012;grid(g,range(close?3:1,t=>{const x=.590*t;return [[y-w,.014],[y-w*.6,.026],[y+w*.6,.026],[y+w,.014]].map(([v,l])=>front(x,v,l));}),...chrome);}
   if(hi)blob(front,[[.400,.846,.904],[.540,.846,.904]],amber,LENS,.032,{n:4,across:2,r0:.006,r1:.006,rim:[.006,...chrome,.034]});
   blob(front,[[.632,.732,.958],[.836,.732,.958]],[.36,.37,.39],METAL,.010,{n:close?6:3,across:2,r0:.010,r1:.010,rim:far?null:[.010,...chrome,.028]});
   {const m=hero?26:close?18:hi?9:5,o=[.734,.845],r=.088,ring=(a,b,la,lb,c,q)=>grid(g,range(m,t=>[[a,la],[b,lb]].map(([k,l])=>front(o[0]+k*Math.cos(t*2*Math.PI),o[1]+k*Math.sin(t*2*Math.PI),l))),c,q);
    if(hi){ring(r+.010,r,.012,.030,...chrome);ring(r,r-.010,.030,.024,...chrome);}ring(r-.008,r*.5,.024,.032,clear,LENS);ring(r*.5,.0005,.032,.035,clear,LENS);}
   // Bumpers: a plated channel, a block standing up on it each side.
   const pick=s=>s.filter((_,i)=>close||[0,1,3,5,6].includes(i));
   beam(ctx,prow,0,1.060,n,pick([[.640,-.012],[.636,.066],[.622,.090],[.570,.100],[.512,.090],[.498,.066],[.494,-.012]]),...chrome,u=>.30+.70*smooth((1.075-u)/.07));
   beam(ctx,stern,0,1.040,n,pick([[.600,-.012],[.596,.068],[.582,.088],[.530,.096],[.482,.088],[.468,.066],[.464,-.012]]),...chrome,u=>.30+.70*smooth((1.045-u)/.05));
   if(!far){box(.470,.590,-.108,.110,.150,.070,...chrome);if(close)box(.470,.590,-.146,.080,.110,.010,ink,rubber);}
   if(hi)blob(side,[[4.440,.560,.610],[4.600,.560,.610]],amber,LENS,.008,{n:5,across:2,r0:.010,r1:.010,rim:[.006,...chrome,.012]});
   blob(stern,[[.800,.700,.960],[.890,.700,.960]],ruby,LIGHT,.014,{n:close?7:3,across:close?4:2,r0:.012,r1:.012,rim:far?null:[.010,...chrome,.018]});
   if(close)blob(stern,[[.816,.716,.766],[.874,.716,.766]],clear,LENS,.020,{n:4,across:2,r0:.006,r1:.006});
   // ---- the boxes ahead of the bed: their sides carry the skin of the body up, a shut line round a locker door ----
   {const ds=close?[2.450,2.60,2.75,2.90,2.990,3.040,3.090,3.150]:[2.450,2.990,3.150],top=d=>d<=2.990?1.292:mix(1.292,1.082,unit((d-2.990)/.160)),X=.948,I=.780;
    grid(g,ds.map(d=>{const h=top(d);return [[side(d,1.010)[0]+.002,1.010,dz(d)],[X+.004,mix(1.02,h,.30),dz(d)],[X,Math.max(1.03,h-.026),dz(d)],[X-.022,h,dz(d)],[I+.016,h,dz(d)]];}),paint,PAINT,true);grid(g,ds.map(d=>{const h=top(d);return [[I+.016,h,dz(d)],[I,Math.max(1.03,h-.016),dz(d)],[I,.900,dz(d)]];}),coal,gloss,true);
    grid(g,[[I,1.0],[I,1.276],[I+.016,1.292],[X-.022,1.292],[X,1.266],[X+.004,1.0]].map(([x,y])=>[[x,y,dz(2.450)],[x,1.0,dz(2.450)]]),paint,PAINT,true);}
   if(hi){const D=[[2.560,.560],[2.560,.840],[2.860,.840],[2.860,.560],[2.560,.560]];line(side,close?dense(D,.1):D,.0050,shut,seal,.004);line(side,[[2.810,.650],[2.810,.720]],.0150,...chrome,.010);}
   line(bonnet,range(close?8:2,t=>[mix(3.160,b1,t),.800]),.0100,tint(paint,2.2),PAINT,.006);
   if(far)return;
   // Panel lines: bonnet, door, the gap behind the cab; a handle.
   line(bonnet,[[.050,0],[.050,.560],[.062,.740],...range(hi?8:3,t=>{const d=mix(.100,LID-.02,t);return [d,EDGE(d)+.004];}),[LID,.770],[LID+.004,0]],.0060,shut,seal,.004);
   const door=[[1.250,1.070],[1.236,1.000],[1.236,.480],[1.252,.462],[2.330,.462],[2.348,.480],[2.348,1.080]];
   if(hi)line(side,close?dense(door,.12):door,.0052,shut,seal,.004);
   line(side,close?dense([[2.436,.410],[2.436,1.070]],.12):[[2.436,.410],[2.436,1.070]],.0085,deep,seal,.004);
   blob(side,[[2.150,.984,1.012],[2.170,.978,1.018],[2.290,.980,1.016],[2.310,.984,1.010]],...chrome,.020,{n:8,across:3,r0:.010,r1:.010});
   // Painted frames round the side windows, a bright bead inside them, a quarter light.
   const top=d=>rail(d)[1]-.052,sheet=(a,b,y0,y1,l=.007)=>grid(g,range(close?4:1,u=>{const d=mix(a,b,u);return range(close?5:2,t=>P(d,mix(y0,y1(d),t),l));}),paint,PAINT);
   grid(g,range(close?10:4,t=>{const d=mix(1.280,2.320,t);return [1.080,1.122].map(y=>P(d,y,.007));}),paint,PAINT,true);sheet(2.240,2.326,1.080,top);
   if(hi){const y=top(2.15)-.020;line(P,[[1.340,1.136],[1.440,1.270],[1.560,1.440],[1.650,y-.040],[1.700,y-.004],...range(4,t=>[mix(1.78,2.150,t),y]),[2.196,y-.016],[2.222,y-.060],...range(3,t=>[2.230,mix(1.500,1.200,t)]),[2.220,1.148],[2.180,1.132],...range(4,t=>[mix(2.080,1.420,t),1.130]),[1.340,1.136]],.0100,...chrome,.010);
    g.tube([[1.640,1.132],[1.646,1.300],[1.662,1.520]].map(([d,v])=>P(d,v,.005)),.0080,.0080,{sides:close?6:4,c:ink,m:satin,up:[0,1,0]});
    g.tube([...range(6,t=>{const p=screen(0,mix(0,.97,t),.985);return [p[0]+.002,p[1]+.005,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.97,0,t));return [p[0],p[1]+.005,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});}
   // Mirrors on their arms, slots at the cowl, wipers.
   rod([[.955,1.000,1.420],[1.060,1.120,1.410],[1.065,1.170,1.410]],.010,...chrome);
   g.loft([[-.026,.55],[-.014,.92],[.006,1],[.016,.95]].map(([v,k])=>({z:dz(1.410+v),x:1.066,w:.124*k,top:1.230+.080*k,bot:1.230-.080*k,e:3.4})),{seg:close?14:8,sub:1,c:steel,m:CHROME});
   if(close)for(let j=0;j<9;j++){const x=.050+j*.080;grid(g,[-1,1].map(k=>[1.124,1.158].map(d=>bonnet(d,x+k*.026,.004))),deep,seal,true);}
   if(close)rod([[.24,1.118,1.170],[.32,1.180,1.250],[.04,1.240,1.310]],.0055,ink,satin,5);
   // Tailgate seams; a pipe under the door that dives ahead of the back wheel.
   line(stern,[[.770,.640],[.770,1.050]],.0065,shut,seal,.004);if(hi)line(rear,[[0,.650],[.765,.650]],.0060,shut,seal,.004);
   rod([[.800,.400,1.180],[.930,.360,1.300],[.962,.360,1.400],[.962,.360,2.700],[.940,.340,2.800],[.920,.290,2.900]],.044,...chrome,hero?14:close?9:5);
  });
  // ---- on the roof: five small lamps along the front, a plated bar with a red lamp at each end ----
  {const R=(x,d)=>{const y=S.roof.reduce((a,p,i,l)=>i&&d>=l[i-1][0]&&d<=p[0]?mix(l[i-1][1],p[1],(d-l[i-1][0])/(p[0]-l[i-1][0])):a,1.72);return y+.026*(1-(x/.7)**2)-.030*Math.abs(x/.7)**5;};
   if(hi)for(const x of [-.50,-.25,0,.25,.50])g.loft([[-.050,.5],[-.030,1],[.020,.9],[.050,.4]].map(([v,k])=>({z:dz(1.760+v),x,w:.076*k,top:R(x,1.760)+.012+.022*k,bot:R(x,1.760)-.020,e:2.4})),{seg:close?12:6,sub:1,c:amber,m:LENS});
   const y=1.850,d=2.080;twin(()=>{rod([[0,y,d],[.250,y,d]],.052,...chrome,close?18:hi?9:5);drum([.250,y,d],'x',[[.052,0],[.062,.006],[.062,.026],[.054,.032],...(hi?[[.054,.034]]:[])],...chrome,close?20:hi?8:5);drum([.284,y,d],'x',[[.053,0],[.054,.110],[.044,.140],[.0005,.150]],ruby,LIGHT,close?20:hi?8:5);if(hi)box(.170,1.780,d,.050,.080,.070,...chrome);});}
  // ---- the bed: painted walls, a tread plate floor, the winch and its frame ----
  const edge=d=>bonnet(d,bw)[2]-dz(0),d0=edge(b0)+.004,d1=edge(b1)-.004,wall=[coal,gloss];
  twin(()=>{
   const top=1.079,rib=far||!hi?1:close?9:4;grid(g,[d0,d1].map(d=>range(rib*2,t=>{const i=Math.round(t*rib*2);return [t*(bw-.012),bf+(i%2?.008:0),dz(d)];})),[.20,.205,.215],silver,true);
   grid(g,range(far?1:hi?6:2,t=>{const d=mix(d0,d1,t);return [[bw-.018,bf,dz(d)],[bw-.016,top-.028,dz(d)],[bw+.004,top,dz(d)]];}),...wall);
   grid(g,[0,bw].map(x=>[[x,bf,dz(d0)],[x,top-.001,dz(d0)]]),...wall);
   // the frame that carries the jib: two plates, a post in front, stays running back to the floor
   for(const s of [.120,.250])form(s,[[2.700,.020,bf,bf+.300],[2.790,.020,bf,PIN[0]+.030],[2.850,.020,bf,PIN[0]+.090],[2.950,.020,bf,PIN[0]+.090],[3.010,.020,bf,PIN[0]+.030],[3.180,.020,bf,bf+.220]],orange,enamel,{e:8,seg:8});
   if(hi)rod([[.250,1.250,2.960],[.520,bf+.03,3.700]],.022,orange,enamel,close?8:5);
   if(far)return;
   form(.560,[[2.560,.260,bf,bf+.300],[2.575,.280,bf,bf+.312],[2.905,.280,bf,bf+.312],[2.920,.260,bf,bf+.300]],coal,gloss,{e:8,seg:12});if(close)box(.560,bf+.220,2.926,.060,.050,.012,...chrome);
  });
  grid(g,range(3,u=>[bf-.02,1.078].map(y=>[mix(-bw,bw,u),y,dz(d1)])),...wall);
  if(!far){
   // the winch: a drum wound with wire between two cheeks, its motor
   drum([-.105,bf+.200,3.080],'x',[[.0005,0],[.120,0],[.120,.014],[.070,.014],...(close?range(9,t=>[.070+(Math.round(t*9)%2?.006:0),mix(.024,.186,t)]):[[.074,.10]]),[.070,.196],[.120,.196],[.120,.210],[.0005,.210]],[.42,.43,.45],METAL,close?22:10);
   if(hi){drum([.270,bf+.200,3.080],'x',[[.0005,.0],[.066,.0],[.070,.02],[.070,.170],[.0005,.176]],...chrome,close?18:9);rod([[-.28,PIN[0],PIN[1]],[.28,PIN[0],PIN[1]]],.030,...chrome,close?14:7);}
   if(close)for(const x of [-.55,.55])drum([x,bf+.090,3.480],'y',[[.150,-.09],[.170,-.06],[.170,.06],[.150,.09],[.095,.09],[.090,.02],[.0005,.02]],ink,rubber,22);
  }
  if(hero)tag(ctx,.532,rear(0,.532,.106)[2],1,'TOW 74',[.70,.18,.02],[.05,.05,.05],.240,.072);
  // ---- underneath: frame, axles, shaft, tank ----
  if(!far){
   box(0,.440,2.250,1.40,.030,2.10,ink,satin);
   for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.74,r,d],[.74,r,d]],.040,coal,satin,close?12:6);
   if(hi){rod([[0,G.rR+.02,Z-.15],[0,.440,1.90]],.036,ink,satin,8);drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
   twin(()=>rod([[.42,.470,.20],[.42,.450,1.40],[.42,.450,3.00],[.44,.520,Z],[.44,.500,4.50]],.036,ink,satin,close?8:4));}
  // Pale lettering round each tyre.
  if(close)for(const k of [0,1])for(const s of [-1,1]){const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=s*((k?G.trackR:G.trackF)/2+(k?G.wR||.245:G.wF||.245)/2);
   for(const [w,turn] of [['GOOD CLUB',0]])letters(g,(u,v,l)=>{const a=turn-s*u/(R-.056),r=R-.056+v;return [X+s*(l-.002),R+r*Math.cos(a),z+r*Math.sin(a)];},w,0,0,.420,.040,[.86,.86,.84],enamel,{lift:.004,pen:.20,gap:1.6});}
  // ---- the jib (what is written from here on goes up) ----
  const a=g.n,[py,pd]=PIN,T=[2.060,4.660],V=[orange,enamel];
  const jib=(t,o=0)=>[mix(py,T[0],t)+o*.92,mix(pd,T[1],t)-o*.39];
  twin(()=>{
   // two arms that lean together, holes along them, ties between
   grid(g,range(hero?22:close?14:hi?6:1,t=>{const x=mix(.185,.090,t),h=mix(.092,.062,t);return [[x-.022,-h],[x-.022,h],[x+.022,h],[x+.022,-h],[x-.022,-h]].map(([u,o])=>{const [y,d]=jib(t,o);return [u,y,dz(d)];});}),...V);
   grid(g,[-1,1].map(o=>[-.022,.022].map(k=>{const [y,d]=jib(0,o*.092);return [.185+k,y,dz(d)];})),...V,true);
   if(close)for(let i=1;i<8;i++){const t=i/8.4,[y,d]=jib(t),x=mix(.185,.090,t)+.0225;drum([x,y,d],'x',[[.024,0],[.018,.002],[.0005,.002]],deep,satin,12);}
   // the strap and the cradle under it
   const h=close?[2.06,1.80,1.50,1.20,.98]:[2.06,.98];grid(g,h.map(y=>[[.058,-.012],[.075,.0],[.075,.030],[.058,.042]].map(([x,k])=>[x,y,dz(4.720+k+(2.06-y)*.040)])),...V);
   grid(g,h.map(y=>[[0,-.012],[.058,-.012]].map(([x,k])=>[x,y,dz(4.720+k+(2.06-y)*.040)])),...V,true);grid(g,h.map(y=>[[0,.042],[.058,.042]].map(([x,k])=>[x,y,dz(4.720+k+(2.06-y)*.040)])),...V);
   rod([[0,.960,4.790],[.380,.960,4.790],[.440,.900,4.830],[.440,.620,4.960],[.400,.560,5.060]],.034,...V,close?12:hi?7:4);
   if(hi)rod([[0,.600,4.990],[.440,.600,4.980]],.030,...V,close?10:5);if(hi){rod([[.230,.940,4.800],[.230,.610,4.980]],.024,...V,7);drum([.400,.570,5.070],'z',[[.0005,-.02],[.052,-.018],[.052,.020],[.0005,.024]],ink,rubber,close?16:8);}
   if(hi)rod([[.060,1.020,4.780],[.300,.940,4.800]],.0100,...chrome,5);
  });
  for(const t of hi?[.30,.62]:[.5]){const [y,d]=jib(t),x=mix(.185,.090,t);rod([[-x,y,d],[x,y,d]],.024,...V,close?9:5);}
  // the sheave at the tip, the wire from the winch
  drum([-.070,T[0],T[1]],'x',[[.0005,0],[.080,0],[.086,.010],[.066,.050],[.066,.090],[.086,.130],[.080,.140],[.0005,.140]],...V,close?26:hi?12:6);
  if(hi)rod([[-.120,T[0],T[1]],[.120,T[0],T[1]]],.026,...chrome,close?12:7);
  if(hi)rod([jib(.04,.10),jib(.99,.090)].map(([y,d])=>[0,y,d]),.0090,[.50,.51,.52],METAL,close?7:5);
  if(hi)twin(()=>drum([.207,PIN[0],PIN[1]],'x',[[.062,-.01],[.062,.012],[.044,.024],[.0005,.026]],...chrome,close?18:8));
  ctx.frame=[a,g.n];
 },
 };
}

export function openers11k(){
 return {
 // The jib goes up about its pin, strap and cradle with it.
 wrecker({g,G,frame:[a,b]}){
  for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=10.5;}
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES11K,wheels:WHEELS11K,features:features11k,openers:openers11k};
