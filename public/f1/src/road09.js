// The hatchback with its tail cut off, the members' choice of the 2009 Red Line Club, in the form of road10o.js: a blown eight with a
// three-mouthed scoop through its bonnet, big wheels at the corners, a roof that ends in one straight slope, pipes along the sills.
// From photographs of the casting and the drawing on its card; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {tower10} from './road10b.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const L0=3.640,HOLE=[.500,1.250],HALF=.350;
const SEAM=[[1.560,.990],[1.520,.860],[1.446,.520],[1.470,.480],[2.440,.480],[2.476,.510],[2.480,.760],[2.450,1.020]];

export const SHAPES09={
 gremlin:{
  thin:true,front:.690,length:L0,fairing:.09,crisp:.010,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.080,.070],sill:.440,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.26),b=1-smooth((L0-d)/.40);return [.080-.030*e,.070-.024*e-.016*b];},
  arches:[[.432,-.004,0,1],[.446,-.004,0,1]],
  body:[[0,.905,.895,.812],[.05,.925,.915,.836],[.20,.945,.935,.858],[.60,.965,.955,.876],[1.00,.985,.975,.884],[1.45,1.005,.990,.888],[1.90,1.010,1.000,.892],[2.40,1.015,1.012,.900],[2.80,1.022,1.036,.910],[3.10,1.024,1.052,.914],[3.28,1.022,1.040,.908],[3.38,1.000,1.000,.902],[3.46,.930,.926,.894],[3.54,.838,.832,.884],[3.61,.752,.746,.872],[L0,.712,.706,.866]],
  nose:[[.500,.120],[.560,.070],[.620,.030],[.700,.006],[.800,0],[.880,.004]],
  tail:[[.430,.110],[.500,.050],[.560,.016],[.620,0],[.700,.004]],
  sweep:[.040,.050],
  roof:[[1.600,1.110],[1.720,1.222],[1.830,1.306],[1.930,1.352],[2.080,1.374],[2.340,1.384],[2.640,1.380],[2.900,1.366],[3.050,1.346],[3.140,1.310],[3.230,1.206],[3.330,1.080]],pull:.050,
  cabin:{a:1.500,b:1.930,c:3.080,d:3.400,base:.770,roof:.600,door:2.350,quarter:2.850,drop:.070,crown:.026,round:.080,blend:.14,margin:[.930,.840],trim:.010,header:.090,frit:.960},
  columns:10,seat:2.34,trimming:['#d8d2c2','#a59f90'],cuts:FINE,
  lid:{start:HOLE[0],end:HOLE[1],half:()=>HALF,open:.42},
  bonnet:(d,x,{yc,yh,t,f})=>yc+(yh-yc)*f*f+.012*(1-smooth((x-.470)/.060))*smooth((d-.05)/.15)*(1-smooth((d-1.40)/.10)),
  sideWidth(d,y,{w,t,top,axles}){
   // flat flanks with a line along the belt, a wide lip round each wheel, a hip that swells behind the door
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,(k?.046:.038)*smooth((.130-q)/.095)*smooth((top-.010-y)/.07));});
   return w-.014-.018*unit((y-(top-.090))/.10)**1.6+.006*bump(y-.800,.030)-.040*smooth((.62-y)/.16)+o;
  },
  hem:(d,open)=>Math.max(open,d<.30?.540:d>3.20?mix(.480,.560,smooth((d-3.2)/.3)):.465),floor:d=>d<.30?.548:d>3.20?.566:.450,
 },
};
export const WHEELS09={
 // five bright wedges, broad at the lip, over a dark well
 gremlin:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features09(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit),tower=tower10(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 gremlin(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  tower(ctx,{hole:HOLE,half:HALF,K:1.10,up:.845,mid:.875,foot:.640,scoop:[.60,.040,.030]});
  twin(()=>{
   // ---- nose: a plated face with a grille of small squares in it and one round lamp a side; a deep plated bumper ----
   blob(prow,[[-.02,.630,.880],[.720,.630,.880],[.782,.642,.868]],...chrome,.008,{n,across:5,r0:0,r1:.018,rim:!hi?null:[.010,...chrome,.016]});
   blob(prow,[[-.02,.672,.842],[.470,.672,.842],[.510,.686,.828]],deep,satin,.014,{n,across:4,r0:0,r1:.020,rim:!hi?null:[.008,ink,gloss,.020]});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=mix(.690,.826,j/(close?5:2));line(prow,range(close?8:4,t=>[t*.492,y]),.0040,[.42,.43,.45],METAL,.022);}
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.022+j*(close?.0410:.084);line(prow,[[x,.680],[x,.836]],.0034,[.42,.43,.45],METAL,.020);}
   disc(prow,.632,.757,.016,!hi?[[.088,.0005,.006,clear,LENS]]:close?[[.098,.090,.006,...chrome],[.090,.080,.018,...chrome],[.080,.040,.010,clear,LENS],[.040,.0005,.018,clear,LENS]]:[[.094,.080,.012,...chrome],[.080,.0005,.012,clear,LENS]]);
   {const P=[[0,.560,.060],[.220,.560,.060],[.460,.560,.060],[.680,.560,.060],[.790,.562,.056],[.860,.568,.046],[.900,.576,.034]];loop(prow,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.060,.034,smooth((i/(a.length-1)-.8)/.2))]):P.filter((_,i)=>i%2===0),.060,false);}
   blob((d,y,l)=>side(d,y,l),[[.040,.650,.850],[.052,.640,.860],[.084,.640,.860],[.096,.650,.850]],[.92,.20,.03],LENS,.008,{n:close?6:4,across:close?6:3,r0:.010,r1:.010,rim:!hi?null:[.006,...chrome,.012]});
   // ---- tail: a lamp a side let into the foot of the slope, the round filler between them, a deep bumper ----
   blob(stern,[[.470,.610,.690],[.484,.602,.698],[.756,.602,.698],[.770,.610,.690]],ruby,LIGHT,.012,{n:close?8:4,across:close?5:3,r0:.012,r1:.012,rim:!hi?null:[.007,...chrome,.018]});
   if(hi)blob(stern,[[.500,.632,.668],[.508,.628,.672],[.572,.628,.672],[.580,.632,.668]],clear,LENS,.022,{n:5,across:3,r0:.006,r1:.006});
   if(hi)disc(stern,0,.650,.010,[[.048,.040,.004,...chrome],[.040,.010,.012,...chrome],[.010,.0005,.016,ink,satin]]);
   {const P=[[0,.530,.056],[.240,.530,.056],[.500,.530,.056],[.720,.530,.056],[.830,.533,.052],[.890,.540,.042],[.925,.548,.032]];loop(stern,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.056,.032,smooth((i/(a.length-1)-.8)/.2))]):P.filter((_,i)=>i%2===0),.060,true);}
   // ---- the side window: its rear edge leans back as it climbs; the post stands behind the door's glass ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.082,B=d=>1.034+.018*smooth((d-2.2)/.6);
    grid(g,range(hi?7:4,t=>{const y=mix(1.010,T(2.80)+.030,t),e=mix(2.660,2.800,unit((y-1.02)/.27));return [e,mix(e,2.880,.5),2.880].map(d=>P(d,y,.0045));}),paint,PAINT,true);
    line(P,[[1.700,B(1.70)],[1.800,1.150],[1.890,T(1.89)-.030],[1.960,T(1.96)],...range(close?7:3,t=>{const d=mix(2.04,2.760,t);return [d,T(d)];}),[2.796,T(2.79)-.014],[2.740,1.170],[2.690,1.080],[2.660,B(2.66)],[2.300,B(2.3)],[1.700,B(1.70)]],!hi?.016:.0085,...chrome,.009);
    grid(g,range(hi?5:3,t=>range(2,u=>P(mix(2.340,2.310,t)+(u-.5)*.044,mix(B(2.33),T(2.33),t),.006))),ink,satin,true);if(hi)for(const o of [-.026,.026])line(P,[[2.340+o,B(2.33)],[2.310+o,T(2.31)]],.0050,...chrome,.008);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)g.tube([...range(7,t=>{const p=screen(2,mix(.04,.94,t),.950);return [p[0]+.002,p[1]+.005,p[2]+.004];}),...range(6,t=>{const p=screen(2,.96,mix(.93,0,t));return [p[0],p[1]+.006,p[2]+.004];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: its shut line, slots at the cowl, wipers, pins ----
   line(bonnet,[[.060,0],[.060,.520],...range(6,t=>[mix(.080,1.390,t),mix(.560,.660,t)]),[1.420,.600],[1.430,0]],.0060,deep,seal,.004);
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.030+j*(close?.0440:.088);line(bonnet,[[1.448,x],[1.486,x]],.0075,deep,seal,.003);}
   if(hi)drum([.460,bonnet(.180,.460)[1]+.004,.180],'y',[[.018,-.004],[.018,.004],[.008,.008],[.0005,.009]],...chrome,close?14:7);
   if(close)rod([[.22,1.020,1.500],[.30,1.060,1.560],[.06,1.105,1.620]],.0050,ink,satin,5);
   // ---- flank: door, square handle, filler, plated pipes along the sill with a flat shield over them ----
   line(side,dense(SEAM,close?.10:.18),.0055,shut,seal,.004);
   if(hi)blob(side,[[2.270,.836,.884],[2.280,.830,.890],[2.370,.830,.890],[2.380,.836,.884]],shut,satin,.003,{n:6,across:3,r0:.008,r1:.008,rim:[.0055,...chrome,.008]});if(hi)line(side,[[2.290,.860],[2.360,.860]],.0090,...chrome,.012);
   for(const [y,x,r] of [[.390,.880,.038],[.330,.900,.038]])rod([[x-.10,y+.03,1.200],[x-.02,y,1.290],[x,y,1.380],[x,y,2.440],[x-.03,y,2.520]],r,...chrome,close?12:hi?8:5);
   {const X=(y)=>.952-.05*Math.abs(y-.36)*4;grid(g,range(hi?9:3,t=>{const d=mix(1.330,2.470,t),k=hi&&t>.03&&t<.97?.010*(Math.round(t*8)%2):0;return [[.905,.440],[.945,.424],[.956-k,.400],[.956-k,.330],[.940,.300],[.900,.290]].map(([x,y])=>[x,y,dz(d)]);}),...chrome);}
   if(hi){rod([[.790,1.030,1.690],[.880,1.050,1.675],[.930,1.075,1.665]],.009,...chrome);g.loft([[-.045,.30],[-.030,.78],[.010,1],[.020,.96]].map(([v,k])=>({z:dz(1.655+v),x:.945,w:.100*k,top:1.092+.042*k,bot:1.092-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)drum([.360,.440,3.560],'z',[[.0005,-.30],[.034,-.30],[.034,.14],[.029,.144],[.026,.10],[.0005,.09]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.430,2.000,1.30,.040,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.040,.0010],[R-.042,.0060],[R-.062,.0060],[R-.064,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.530,stern(0,.530,.064)[2],1,'MISCHIEF',[.012,.012,.013],[.86,.86,.84],.230,.070);
 },
 };
}

export function openers09(kit,api){
 return {
 // Two doors (the casting's are fixed).
 gremlin(ctx,parts){api.doors(ctx,parts,{seam:SEAM,post:1.720,hinge:[8,.880,.70,1.500],wide:[.520,.880],shelf:.20,top:8.9,tub:{w:.68,y0:.490,d0:1.340,d1:2.720,cushion:.16,ty:.07,rug:[.050,.046,.040]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09,wheels:WHEELS09,features:features09,openers:openers09};
