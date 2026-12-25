// The car-based pick-up of 1980, low on five-spoke wheels, in its form for the 2009 Red Line Club: a cab whose sides run back over the
// rails to a point, a slim pane behind the door, a bed under a tight black cover, a bonnet that climbs to an open mouth before the glass.
// In the form of road10o.js. From photographs of the casting, the drawings on its card and published dimensions; no scans, third-party
// meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.690,.730,unit(d/1.4)),LID=1.440,L0=5.020;
// The bed's cover: its two ends, half its width, how round its front corners are.
const BED=[3.110,4.880,.735,.260];
const SEAM=[[1.560,.880],[1.500,.840],[1.480,.270],[1.500,.232],[2.780,.232],[2.808,.262],[2.830,.560],[2.810,.900]];
// The bonnet's middle: where it starts to climb, how high, half its width.
const RISE=[.300,.078,.400];

export const SHAPES09M={
 camino80:{
  thin:true,front:.840,length:L0,fairing:.12,crisp:.012,clearance:.034,ownDoors:true,eye:.14,
  shoulder:[.050,.042],sill:.225,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.22);return [.050-.022*e,.042-.018*e];},
  arches:[[.390,.010,0,1],[.410,.010,0,1]],
  body:[[0,.812,.808,.868],[.05,.826,.820,.880],[.20,.842,.834,.890],[.50,.858,.848,.900],[1.00,.876,.862,.906],[1.45,.886,.872,.908],[2.00,.888,.880,.910],[2.60,.890,.886,.910],[3.05,.896,.892,.910],[3.60,.900,.896,.908],[4.20,.902,.898,.904],[4.70,.900,.896,.896],[4.92,.896,.892,.886],[L0,.888,.884,.872]],
  nose:[[.250,.100],[.330,.050],[.430,.040],[.540,.030],[.680,.012],[.780,0],[.830,.008]],
  tail:[[.290,.130],[.380,.060],[.480,.030],[.600,.014],[.780,0],[.900,.004]],
  sweep:[.030,.030],
  roof:[[1.560,.950],[1.700,1.056],[1.860,1.166],[2.020,1.258],[2.160,1.314],[2.320,1.338],[2.520,1.344],[2.700,1.338],[2.840,1.312],[2.900,1.260],[2.950,1.150],[3.000,.990]],pull:.060,
  cabin:{a:1.500,b:2.080,c:2.870,d:3.040,base:.780,roof:.610,door:2.760,quarter:2.840,drop:.050,crown:.026,round:.070,blend:.20,margin:[.930,.840],trim:.010,header:.060,pillarless:true,frit:.950},
  columns:10,seat:2.44,trimming:['#4a1420','#34101a'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   if(d>3.04)return yh-.004*(1-f);
   const lie=1-smooth((d-LID)/.030),k=smooth((d-RISE[0])/1.10);
   return yc+(yh-yc)*f**mix(2.4,8,smooth((d-2.6)/.4))+lie*k*RISE[1]*(1-smooth((x-RISE[2]+.05*(1-k))/.060));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // flat sides under one soft edge, a crease low down between the wheels; a flat lip round each opening
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.016*smooth((.075-q)/.030)*smooth((top-.080-y)/.08));});
   return w-.008-.020*unit((y-.780)/.10)**1.6-.018*smooth((.70-y)/.30)-.010*smooth((.400-y)/.020)-.030*smooth((.36-y)/.16)+o;
  },
  hem:(d,open)=>Math.max(open,d<.40?mix(.270,.220,smooth(d/.40)):d>4.35?mix(.220,.300,smooth((d-4.35)/.55)):.214),floor:d=>d<.4?.280:d>4.5?.310:.214,
 },
};
export const WHEELS09M={
 // five plated spokes in a deep polished dish
 camino80:{polished:true,count:5,width:.0360,lip:.030,twist:0,dish:.036,taper:[.80,1.0,1.15,1.35],caliper:'#1c1d20',cap:'#4a4d52'},
};

export function features09m(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 camino80(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  const amber=[.98,.36,.02],vinyl=[.012,.0125,.014],cloth=C(.62,.02,.22);
  // ---- the bed's cover: a tight sheet with round corners at the cab, a rolled edge, press studs, three bows under it ----
  {const [a,b,w,r]=BED,X=d=>d<a+r?w-r+Math.sqrt(Math.max(0,r*r-(a+r-d)**2)):w,bow=d=>[3.55,4.00,4.45].reduce((m,q)=>Math.max(m,Math.exp(-(((d-q)/.035)**2))),0);
   const ds=[...range(hero?9:close?6:hi?4:2,t=>a+r*(1-Math.cos(t*Math.PI/2))),...range(hero?42:close?26:hi?12:2,t=>mix(a+r,b,t)).slice(1)],m=hero?14:close?8:hi?6:3;
   const top=(d,x,l)=>{const p=bonnet(d,Math.abs(x),l);return [x,p[1],dz(d)];};
   grid(g,ds.map(d=>range(m,t=>{const u=mix(-1,1,t);return top(d,u*(X(d)-.010),.016+.012*bow(d)*(1-u**8));})),vinyl,cloth);
   twin(()=>{const edge=[...ds.map(d=>[d,X(d)]),...range(close?6:2,t=>[b,w*(1-t)]).slice(1)],at=l=>edge.map(([d,x])=>[d,x,l]);
    if(!far)rod(edge.map(([d,x])=>{const p=top(d,x,.006);return [p[0],p[1],d];}),.0125,vinyl,cloth,close?7:4);
    if(close)for(let j=0;j<12;j++){const d=mix(a+r+.02,b-.06,j/11),p=top(d,w-.028,.018);drum([p[0],p[1],d],'y',[[.0085,-.004],[.0075,.004],[.0005,.006]],...chrome,hero?10:6);}});}
  twin(()=>{
   // ---- the cab's sides run back over the rails of the bed to a point ----
   {const T=close?[0,.10,.22,.36,.52,.68,.84,1]:[0,.35,.7,1],d0=2.800,d1=3.400,Y0=rail(d0)[1]-.004,base=d=>bonnet(d,.79)[1]-.006,X=y=>mix(.806,.612,unit((y-.90)/.42));
    const row=t=>{const d=mix(d0,d1,t),b=base(d),y=Math.max(b+.010,mix(Y0,.915,t**.95)),w=.056*(1-.5*t);return [[X(b)+.004,b,dz(d+.012*t)],[X(y)+.004,y-.010,dz(d)],[X(y)-.006,y,dz(d)],[X(y)-w,y,dz(d)],[X(y)-w-.006,y-.010,dz(d)],[X(b)-w-.02,b,dz(d+.012*t)]];};
    // (a slim pane of its own in each, whose back edge leans with the roof)
    if(!far){const sail=(d,y,l)=>[X(y)+.004+l,y,dz(d)],m=close?6:2,back=t=>[mix(3.120,2.862,t),mix(.930,1.205,t)];
     grid(g,range(m,t=>{const [d,y]=back(t);return [sail(2.838,y,.005),sail(d,y,.005)];}),[.035,.055,.065],GLASS);
     line(sail,dense([[2.838,.930],[3.120,.930],[2.862,1.205],[2.838,1.205],[2.838,.930]],.09),.0085,...chrome,.008);}
    grid(g,T.map(row),paint,PAINT,true);grid(g,[1,1.02].map(t=>row(1).map(p=>t>1?[row(1)[2][0]-.01,row(1)[0][1],p[2]-.004]:p)),paint,PAINT,true);}
   // ---- nose: a grille of fine bars between two square lamps, amber lamps round the corners, a deep plated bumper ----
   blob(prow,[[-.02,.560,.760],[.420,.560,.760],[.436,.568,.752]],ink,satin,.004,{n,across:5,r0:0,r1:.008,rim:!hi?null:[.010,...chrome,.018]});
   if(hi)for(let j=0;j<(hero?6:close?4:3);j++){const y=mix(.588,.732,j/(hero?5:close?3:2));line(prow,range(hero?6:3,t=>[t*.425,y]),close?.0050:.007,...chrome,.014);}
   if(close)for(let j=0;j<(hero?10:6);j++){const x=(j+.5)*(hero?.0425:.071);line(prow,[[x,.566],[x,.754]],.0026,[.30,.31,.33],METAL,.012);}
   blob(prow,[[.462,.560,.760],[.474,.552,.768],[.718,.552,.768],[.730,.560,.760]],...chrome,.010,{n:hero?12:close?8:4,across:3,r0:.012,r1:.012});
   blob(prow,[[.484,.576,.744],[.494,.568,.752],[.698,.568,.752],[.708,.576,.744]],[.80,.83,.86],LENS,.018,{n:hero?12:close?8:4,across:close?5:3,r0:.010,r1:.010});
   if(hero)for(let j=1;j<7;j++){const x=mix(.490,.702,j/7);line(prow,[[x,.574],[x,.746]],.0018,[.55,.57,.60],LENS,.022);}
   blob(prow,[[.748,.562,.758],[.758,.554,.766],[.815,.554,.766],[.822,.560,.760]],amber,LENS,.010,{n:close?6:3,across:3,r0:.008,r1:.004,rim:!hi?null:[.006,...chrome,.012]});
   blob(side,[[.050,.562,.758],[.060,.554,.766],[.128,.556,.764],[.165,.566,.750]],amber,LENS,.009,{n:close?7:3,across:close?4:3,r0:.006,r1:.012,rim:!hi?null:[.006,...chrome,.011]});
   const blade=(f,rows,D)=>grid(g,rows.map(([y,l])=>range(hero?22:close?14:hi?8:4,t=>{const u=t*1.19,k=smooth((u-.80)/.36);return f(u,y,l>0?l*mix(1,.45,k)*(.25+.75*smooth((1.20-u)/.05)):l);})),...chrome,f===prow);
   blade(prow,far?[[.525,.010],[.420,.075],[.280,-.02]]:[[.536,.000],[.532,.050],[.516,.072],[.440,.080],[.426,.066],[.410,.080],[.330,.068],[.290,.040],[.275,-.03]]);
   if(hi)blob(prow,[[.480,.340,.396],[.490,.334,.402],[.640,.334,.402],[.650,.340,.396]],amber,LENS,.074,{n:close?7:3,across:3,r0:.008,r1:.008});
   if(hi)blob(prow,[[-.02,.330,.400],[.150,.330,.400],[.156,.336,.394]],ink,satin,.076,{n:4,across:3,r0:0,r1:.004,rim:[.004,...chrome,.080]});
   // ---- tail: a flat gate with a pressed panel, a lamp that turns the corner each side, the bumper ----
   blade(stern,far?[[.510,.004],[.420,.075],[.300,-.02]]:[[.522,-.01],[.518,.050],[.502,.072],[.430,.080],[.416,.066],[.400,.080],[.340,.060],[.300,.030],[.290,-.03]]);
   blob(stern,[[.690,.556,.716],[.700,.548,.724],[.800,.548,.724],[.812,.554,.718]],ruby,LIGHT,.010,{n:close?8:3,across:close?4:3,r0:.008,r1:.006,rim:!hi?null:[.006,...chrome,.013]});
   blob(side,[[4.872,.560,.712],[4.884,.550,.722],[4.950,.548,.724],[4.960,.554,.718]],ruby,LIGHT,.009,{n:close?6:3,across:3,r0:.008,r1:.004,rim:!hi?null:[.006,...chrome,.012]});
   if(hi)blob(stern,[[.690,.590,.622],[.700,.588,.624],[.800,.588,.624],[.810,.590,.622]],[.92,.92,.90],LIGHT,.015,{n:4,across:3,r0:.004,r1:.004});
   if(hi)line(stern,[[0,.536],[.660,.536],[.672,.550],[.676,.850]],.0055,shut,seal,.004);
   if(close)line(stern,[[0,.600],[.560,.600],[.576,.616],[.576,.780],[.560,.796],[0,.796]],.0100,tint(paint,.62),PAINT,.004);
   if(hi)blob(stern,[[-.02,.812,.842],[.090,.812,.842],[.096,.818,.836]],...chrome,.010,{n:5,across:3,r0:0,r1:.008});
   // ---- the side glass: a bright line round the door's pane and the slim one behind it, whose back edge leans with the roof ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.034,B=d=>.912,m=close?7:3;
    line(P,[[1.740,B(1)],[1.850,1.010],[1.970,1.100],[2.090,T(2.09)-.016],[2.180,T(2.18)],...range(m,t=>{const d=mix(2.26,2.640,t);return [d,T(d)];}),[2.690,T(2.69)-.010],[2.740,1.200],[2.700,B(1)],[2.200,B(1)],[1.740,B(1)]],!hi?.016:.0095,...chrome,.008);
    if(hi)line(P,[[2.735,B(1)],[2.775,1.196],[2.790,1.216],[2.806,1.196],[2.812,B(1)],[2.735,B(1)]],.0075,...chrome,.009);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, the mouth at the end of its climbing middle, wipers ----
   line(bonnet,[...(hi?[[.060,0],[.060,.600]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.080,LID-.035,t);return [d,EDGE(d)+.012];}),[LID+.004,.700],[LID+.012,.480]],.0062,deep,seal,.004);
   grid(g,[.006,RISE[1]-.010].map(h=>range(close?6:3,t=>{const x=t*(RISE[2]-.030),p=bonnet(LID+.060,x);return [x,p[1]+h,dz(LID+.012-.008*unit(h/.05))];})),deep,satin);
   if(close)rod([[.26,.930,1.560],[.32,.966,1.650],[.06,1.004,1.720]],.0050,ink,satin,5);
   // ---- flank: door, handle, mirror ----
   if(hi)line(side,dense(SEAM,close?.14:.20),.0050,shut.map(v=>v+.10),seal,.004);
   blob(side,[[2.560,.740,.800],[2.574,.734,.806],[2.730,.734,.806],[2.744,.740,.800]],...chrome,.010,{n:8,across:3,r0:.012,r1:.012});if(hi)blob(side,[[2.590,.744,.774],[2.600,.742,.776],[2.704,.742,.776],[2.714,.744,.774]],ink,satin,.015,{n:5,across:3,r0:.008,r1:.008});
   if(hi){rod([[.800,.900,1.740],[.870,.912,1.725],[.910,.936,1.710]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.695+v),x:.930,w:.150*k,top:.966+.046*k,bot:.966-.046*k,e:3.4})),{seg:close?16:8,sub:close?2:1,c:paint,m:PAINT});}
   if(hi)drum([.560,.250,4.840],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  // (the filler's square door, on one flank only)
  if(hi){const P=(d,y,l)=>{const p=side(d,y,l);return [-p[0],p[1],p[2]];},b=[[4.530,.560],[4.690,.560],[4.690,.700],[4.530,.700],[4.530,.560]];g.tube(dense(b,.05).map(([d,y])=>P(d,y,.004)),.0065,.0050,{sides:close?6:4,c:steel,m:CHROME});g.tube(dense(b.map(([d,y])=>[4.610+(d-4.610)*.74,.630+(y-.630)*.74]),.05).map(([d,y])=>P(d,y,.003)),.0045,.0035,{sides:4,c:shut,m:seal});}
  if(!far){
   box(0,.226,2.360,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.460,stern(0,.460,.090)[2],1,'HAUL 80',[.012,.012,.013],[.86,.86,.84],.250,.074);
 },
 };
}

export function openers09m(kit,api){
 return {
 // The lid turns up at the cowl, its climbing middle with it, over a painted bay.
 camino80:coupeBay(kit,api,{LID,EDGE,half:.640,high:.876,lip:9,D:-.020,Y:-.060,start:.066,shelf:-.034,floor:.260}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09M,wheels:WHEELS09M,features:features09m,openers:openers09m};
