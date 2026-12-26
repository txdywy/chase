// The taxi of London, made since 1958 and drawn here as the casting of 2004 that the 2005 Red Line Club had in gold: a narrow bonnet between two
// long wings, round lamps on their ends, an upright grille, four doors whose handles meet in the middle and a sign over the screen. The
// bonnet opens in the game only. In the form of road05f.js. From photographs of the casting and published dimensions; no scans,
// third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.18,.26,.35,.44,.53,.62,.71,.81,.90,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.300,.600,smooth((d+.10)/1.5)),LID=1.380,L0=4.560;
const SEAM=[[1.560,1.020],[1.530,.960],[1.500,.700],[1.420,.420],[1.440,.330],[2.330,.330],[2.346,.360],[2.350,1.040]];

export const SHAPES05F={
 londoncab:{
  thin:true,front:.740,length:L0,fairing:.12,crisp:.014,clearance:.040,ownDoors:true,eye:.20,
  shoulder:[.130,.110],sill:.290,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.4)/.9);return [.130-.030*e+.040*b,.110-.020*e+.040*b];},
  arches:[[.376,.006,0,1],[.376,.006,0,1]],
  body:[[0,.940,.820,.690],[.04,.962,.852,.740],[.12,.978,.880,.790],[.30,.996,.902,.826],[.60,1.024,.916,.846],[1.00,1.062,.940,.858],[1.40,1.094,1.020,.866],[1.70,1.090,1.050,.870],[2.30,1.080,1.052,.872],[3.00,1.074,1.050,.870],[3.50,1.066,1.030,.862],[3.85,1.030,.980,.846],[4.15,.950,.890,.818],[4.36,.860,.800,.782],[4.48,.790,.735,.744],[L0,.740,.690,.700]],
  nose:[[.290,.120],[.360,.060],[.460,.026],[.600,.014],[.740,.004],[.860,0],[.950,.012]],
  tail:[[.290,.110],[.380,.040],[.480,.012],[.580,0],[.660,.004],[.730,.020]],
  sweep:[.110,.120],
  roof:[[1.420,1.130],[1.530,1.290],[1.640,1.440],[1.740,1.560],[1.850,1.630],[2.050,1.680],[2.450,1.716],[2.850,1.712],[3.150,1.676],[3.340,1.600],[3.500,1.470],[3.640,1.310],[3.760,1.150],[3.830,1.050]],pull:.060,
  cabin:{a:1.380,b:1.780,c:3.280,d:3.830,base:.740,roof:.590,door:2.350,quarter:3.420,drop:.180,crown:.050,round:.120,blend:.20,margin:[.920,.700],oval:.10,trim:.016,header:.100,pillarless:true,frit:.980,pull:[.080,.070,.004,.010]},
  crease:{share:.55,half:d=>mix(EDGE(d)+.004,.420,smooth((d-1.6)/1.6))},seat:2.06,trimming:['#1a1a1c','#5a4630'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a crowned lid, narrow at the grille and broad at the screen, standing over two long rounded wings
   const e=EDGE(d),old=yc+(yh-yc)*f*f,lid=yc-.030*(x/e)**2,wing=yh+.012-.050*smooth((e+.16-x)/.12);
   return mix(mix(lid,wing,smooth((x-e-.004)/.060)),old,smooth((d-1.36)/.12));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.020*smooth((.080-q)/.060)*smooth((top-.010-y)/.09));});
   // a full side with a soft fold where the wing runs back over the door; it draws in at the foot
   const c=mix(.860,.790,smooth((d-.6)/1.8));
   return w-.020-.024*smooth((y-c)/.030)*smooth((d-1.0)/.4)*(1-smooth((d-3.5)/.5))-.050*smooth((.46-y)/.16)+o;
  },
  hem:(d,open)=>Math.max(open,d<.40?mix(.330,.300,smooth(d/.40)):d>4.10?mix(.290,.360,smooth((d-4.10)/.40)):.290),floor:d=>d<.4?.330:d>4.1?.370:.280,
 },
};
export const WHEELS05F={
 // five black spokes behind a bright lip
 londoncab:{count:5,width:.0420,lip:.030,twist:0,caliper:'#1c1d20',dish:.026,polished:true,taper:[.90,.95,1.10,1.40],cap:'#c8ccd0',capRadius:.040},
};

export function features05f(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 londoncab(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum,lamp}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB,pill=(f,x0,x1,y0,y1,c,l,rim,q=.010)=>blob(f,[[x0,y0+q,y1-q],[x0+q,y0,y1],[x1-q,y0,y1],[x1,y0+q,y1-q]],...c,l,{n:close?8:4,across:close?3:2,r0:q,r1:q,rim:hi&&rim?rim:null});
  twin(()=>{
   // ---- nose: an upright plated grille of small squares, a round lamp in the end of each wing over an orange one, a black bumper with a plate ----
   blob(prow,[[-.02,.420,.918],[.200,.420,.918],[.246,.440,.900]],...chrome,.030,{n:close?10:5,across:close?6:4,r0:0,r1:.026,rim:!hi?null:[.012,paint,PAINT,.010]});
   blob(prow,[[-.02,.444,.892],[.190,.444,.892],[.222,.460,.878]],deep,grille,.036,{n:close?8:4,across:4,r0:0,r1:.016});
   if(hi)for(let j=0;j<(close?15:7);j++){const y=.456+j*(close?.0300:.070);line(prow,[[0,y],[.216,y]],.0058,...chrome,.042);}
   if(hi)for(let j=0;j<(close?7:4);j++){const x=.016+j*(close?.0320:.064);line(prow,[[x,.448],[x,.888]],.0056,...chrome,.044);}
   {const x=.560,y=.746,p=prow(x,y,0);lamp([x,y,p[2]-dz(0)-.004],[.10,.04,-1],.092,{ring:steel,c:[.80,.80,.78],out:.034,bucket:.06});}
   if(hi){const p=prow(.560,.590,0);drum([.560,.590,p[2]-dz(0)-.006],'z',[[.0005,-.030],[.026,-.026],[.032,-.010],[.036,.006]],amber,LENS,close?16:8);}
   beam(ctx,prow,0,1.110,n,!hi?[[.440,.010],[.390,.090],[.330,.0]]:[[.442,.000],[.438,.060],[.424,.086],[.390,.092],[.356,.086],[.340,.060],[.336,.000]],ink,gloss,(u,[y,l])=>{const k=smooth((u-.72)/.36);return [y+.006*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.12-u)/.05)):l];});
   if(hi)blob(prow,[[.330,.316,.472],[.342,.306,.484],[.372,.306,.484],[.384,.316,.472]],ink,satin,.104,{n:8,across:6,r0:.014,r1:.014,rim:[.008,ink,satin,.092]});
   if(hi)pill(prow,-.02,.200,.340,.424,[ink,satin],.096,[.005,ink,satin,.092],.006);
   // ---- tail: a small upright lamp group on each wing, the lid, the bumper ----
   pill(stern,.600,.690,.500,.690,chrome,.014,null,.014);pill(stern,.612,.678,.590,.678,[ruby,LIGHT],.024,null,.012);if(hi){pill(stern,.612,.678,.512,.544,[clear,LENS],.022,null,.008);pill(stern,.612,.678,.550,.584,[amber,LIGHT],.022,null,.008);}
   beam(ctx,stern,0,1.110,n,!hi?[[.440,.010],[.390,.090],[.330,.0]]:[[.442,.000],[.438,.060],[.424,.086],[.390,.092],[.356,.086],[.340,.060],[.336,.000]],ink,gloss,(u,[y,l])=>{const k=smooth((u-.72)/.36);return [y+.006*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.12-u)/.05)):l];});
   if(hi)blob(stern,[[.330,.316,.472],[.342,.306,.484],[.372,.306,.484],[.384,.316,.472]],ink,satin,.104,{n:8,across:6,r0:.014,r1:.014,rim:[.008,ink,satin,.092]});
   // ---- windows: three to a side, let into a painted frame ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,m=close?7:3;
    const sheet=(a,b,y0,y1,k=.004)=>grid(g,range(hi?6:3,t=>range(hi?4:1,u=>{const y=mix(y0,y1,t),v=q=>typeof q==='number'?q:q(y),d=mix(v(a),v(b),u);return P(d,Math.min(y,T(d)+.028),k);})),paint,PAINT,true);
    const tilt=y=>1.640+.240*unit((y-1.120)/.42),back=y=>3.500-.190*unit((y-1.120)/.42);
    sheet(2.290,2.410,1.060,1.740);sheet(2.980,3.080,1.060,1.740);sheet(back,y=>3.800-.40*unit((y-1.06)/.56),1.060,1.660);
    grid(g,range(hi?14:6,t=>{const d=mix(1.50,3.74,t);return [1.000,1.070,1.126].map(y=>P(d,y,.0045));}),paint,PAINT,true);
    const w=!hi?.012:.0065,box4=(f,h)=>line(P,[...range(hi?4:2,t=>{const y=mix(1.136,T(2.0)-.05,t);return [f(y),y];}),...range(m,t=>{const d=mix(f(1.60)+.05,h(1.60)-.05,t);return [d,T(d)];}),...range(hi?4:2,t=>{const y=mix(T(3.0)-.05,1.136,t);return [h(y),y];}),[mix(f(1.13),h(1.13),.5),1.130],[f(1.136),1.136]],w,ink,satin,.008);
    box4(tilt,()=>2.290);box4(()=>2.410,()=>2.980);box4(()=>3.080,back);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0080,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)g.tube([...range(8,t=>{const p=screen(2,mix(.05,.93,t),.900);return [p[0]+.002,p[1]+.005,p[2]];})],.0070,.0060,{sides:4,c:steel,m:CHROME});
   // ---- bonnet: shut line, a bright spear on its crest, slots at the cowl, wipers ----
   line(bonnet,[...(hi?range(4,t=>[.110,t*(EDGE(.12)-.030)]):[]),...range(close?14:hi?9:4,t=>{const d=mix(.130,LID-.035,t);return [d,EDGE(d)+.004];}),[LID,EDGE(LID)-.020],[LID+.004,0]],.0062,deep,seal,.005);
   if(hi)for(let j=0;j<(close?9:5);j++){const x=.040+j*(close?.050:.09);line(bonnet,[[1.392,x],[1.410,x]],.0080,deep,seal,.003);}
   if(close)rod([[.24,1.112,1.430],[.30,1.180,1.500],[.04,1.260,1.560]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[3.880,0],[3.880,.500],[3.930,.560],[4.300,.540],[4.460,.500]],.14),.0044,shut,seal,.004);
   // ---- flank: four doors, handles that meet at the middle post, a filler, the foot of the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0055,shut,seal,.004);
   if(hi)line(side,dense([[2.370,1.040],[2.370,.360],[2.386,.330],[2.880,.330],[2.930,.440],[3.040,.640],[3.080,.800],[3.090,1.030]],close?.10:.18),.0055,shut,seal,.004);
   for(const d of [2.130,2.450]){blob(side,[[d,.876,.904],[d+.020,.872,.908],[d+.120,.872,.908],[d+.140,.876,.904]],...chrome,.020,{n:8,across:3,r0:.008,r1:.008});}
   line(side,[[1.240,.316],[2.10,.316],[3.120,.316]],.0100,ink,satin,.004);
   if(hi){rod([[.780,1.090,1.640],[.880,1.130,1.620]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.610+v),x:.920,w:.110*k,top:1.160+.060*k,bot:1.160-.060*k,e:2.4})),{seg:close?16:8,sub:close?2:1,c:ink,m:gloss});}
   if(hi)drum([.420,.300,4.420],'z',[[.0005,-.30],[.026,-.30],[.026,.12],[.021,.124],[.018,.08],[.0005,.07]],steel,METAL,close?16:8);
  });
  // the sign over the screen
  let h0=0;{const y=q=>{let lo=0,up=1;for(let k=0;k<14;k++){const m=(lo+up)/2;if(screen(1,m,0)[2]-dz(0)<q)lo=m;else up=m;}return screen(1,lo,0)[1];},h=y(1.980);h0=h+.048;
   g.loft([[1.850,.60],[1.870,1],[2.060,1],[2.120,.50]].map(([d,k])=>({z:dz(d),w:.190*(.8+.2*k),bot:h-.060,top:h+.010+.090*k,e:3.4})),{seg:close?18:8,sub:1,c:paint,m:PAINT});
   if(!far){box(0,h+.048,1.846,.300,.072,.012,ink,satin);box(0,h+.048,1.840,.284,.058,.010,[.98,.52,.05],LIGHT);}}
  if(!far){
   box(0,.290,2.200,1.30,.030,1.90,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hero)tag(ctx,h0,dz(1.833),-1,'TAXI',[.98,.52,.05],[.02,.02,.02],.240,.060);
  if(hero)tag(ctx,.560,stern(0,.560,.016)[2],1,'CAB 1958',[.012,.012,.013],[.86,.86,.84],.270,.080);
 },
 };
}

export function openers05f(kit,api){
 // A long six with its valves at the side: a finned light head, twelve leads' worth of plugs, two carburettors under their own
 // round filters on the left, one long exhaust.
 const six=(ctx,{box,rod,pipe,drum,form},{ink,chrome,satin,silver})=>{
  const {steel,METAL,red,rubber,enamel}=kit,pale=[.62,.63,.64],oxide=[.42,.030,.022];
  form(.020,[[.520,.20,.44,.720],[.550,.27,.40,.745],[1.150,.27,.40,.745],[1.180,.20,.44,.720]],oxide,enamel,{e:5,seg:18});
  form(.020,[[.535,.22,.742,.790],[.550,.27,.740,.800],[1.150,.27,.740,.800],[1.165,.22,.742,.790]],pale,METAL,{e:6,seg:18});
  for(let j=0;j<14;j++)box(.020,.806,.575+j*.0425,.236,.016,.012,pale,METAL);
  for(let j=0;j<6;j++){const d=.590+j*.104;drum([.060,.812,d],'y',[[.016,0],[.016,.030],[.010,.034],[.010,.052],[.0005,.054]],[.80,.80,.78],enamel,10);pipe([[.060,.864,d],[.090,.900,d+.01],[.150,.880,mix(d,.880,.5)],[.185,.820,.880]],.0075,red,rubber,10);}
  drum([.190,.780,.880],'y',[[.046,-.08],[.050,-.06],[.050,.02],[.040,.034],[.0005,.036]],ink,satin,18);
  // two carburettors on a pair of short pipes, each under a round red filter
  for(const d of [.720,1.000]){form(-.180,[[d-.050,.15,.660,.720],[d-.040,.19,.655,.726],[d+.040,.19,.655,.726],[d+.050,.15,.660,.720]],silver?pale:pale,METAL,{e:4,seg:12});drum([-.250,.720,d],'y',[[.040,0],[.040,.05],[.030,.06],[.034,.09]],pale,METAL,16);drum([-.250,.815,d],'y',[[.0005,-.006],[.070,-.006],[.098,.004],[.102,.030],[.098,.056],[.070,.070],[.0005,.074]],oxide,enamel,26);drum([-.250,.890,d],'y',[[.016,0],[.016,.012],[.0005,.016]],...chrome,12);}
  // manifold and down pipe, fan drive, generator, filler
  form(-.160,[[.560,.06,.560,.620],[.590,.09,.550,.632],[1.120,.09,.550,.632],[1.150,.06,.560,.620]],[.20,.16,.13],satin,{e:4,seg:12});pipe([[-.170,.580,1.120],[-.240,.520,1.180],[-.250,.380,1.220]],.032,[.20,.16,.13],satin,12);
  for(const [x,y,q] of [[.020,.560,.070],[.210,.640,.048],[.020,.420,.080]])drum([x,y,.500],'z',[[.0005,-.024],[q*.8,-.022],[q,-.014],[q,.014]],...chrome,18);pipe([[.090,.560,.495],[.258,.640,.495],[.210,.690,.495],[-.050,.570,.495],[-.060,.420,.495],[.020,.340,.495],[.100,.420,.495],[.090,.560,.495]],.008,ink,rubber,28);
  drum([.210,.640,.620],'z',[[.054,-.10],[.060,-.09],[.060,.08],[.048,.09]],ink,satin,18);drum([.120,.800,1.120],'y',[[.030,0],[.030,.014],[.0005,.018]],...chrome,14);
  pipe([[.020,.790,.545],[.020,.830,.480],[.020,.780,.380]],.030,ink,rubber,12);
 };
 return {
 // The lid turns up at the cowl.
 londoncab:coupeBay(kit,api,{LID,EDGE,half:.300,high:1.080,lip:9,D:.000,Y:.100,start:.110,shelf:-.170,plant:six,floor:.420}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES05F,wheels:WHEELS05F,features:features05f,openers:openers05f};
