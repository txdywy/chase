// The hardtop of 1967 under flames, a collectors' car of 2009, in the form of road10o.js: two lamps one over the other at each side of
// a split grille, a scoop low on the lid, a hip that kicks up behind the door, a back window laid between two long buttresses.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.650,.710,unit(d/1.4)),LID=1.400,L0=5.010,UP=.150;
const SEAM=[[1.530,.900],[1.490,.840],[1.480,.330],[1.500,.292],[2.700,.292],[2.728,.322],[2.740,.600],[2.740,.930]];

export const SHAPES09G={
 goat67:square({
  thin:true,front:.790,length:L0,fairing:.12,crisp:.012,clearance:.034,ownDoors:true,eye:.10,
  shoulder:[.084,.066],sill:.270,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.34);return [.084-.040*e-.030*b,.066-.034*e-.022*b];},
  arches:[[.410,.010,0,1],[.430,.010,0,1]],
  body:[[0,.836,.852,.868],[.05,.856,.872,.890],[.20,.880,.890,.914],[.50,.902,.906,.932],[1.00,.918,.920,.942],[1.45,.930,.932,.944],[2.00,.934,.934,.940],[2.50,.934,.938,.936],[2.80,.946,.950,.940],[3.10,.974,.974,.954],[3.50,.990,.988,.962],[3.90,.980,.976,.954],[4.30,.956,.950,.938],[4.70,.924,.918,.914],[4.90,.900,.896,.894],[L0,.880,.876,.876]],
  nose:[[.330,.150],[.410,.090],[.490,.050],[.590,.026],[.710,.012],[.830,0],[.870,.010]],
  tail:[[.350,.140],[.450,.060],[.550,.020],[.650,.004],[.770,0],[.870,.010]],
  sweep:[.045,.055],
  roof:[[1.500,1.030],[1.640,1.134],[1.780,1.232],[1.920,1.300],[2.100,1.338],[2.350,1.352],[2.640,1.352],[2.920,1.336],[3.160,1.300],[3.380,1.238],[3.600,1.154],[3.800,1.070],[3.960,1.004]],pull:.080,
  cabin:{a:1.450,b:1.910,c:3.160,d:4.020,base:.780,roof:.610,door:2.700,quarter:3.120,drop:.330,crown:.034,round:.095,blend:.22,margin:[.930,.780],trim:.010,header:.070,pillarless:true,frit:.950},
  columns:10,seat:2.36,trimming:['#d9d4c6','#bab3a4'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a ridge down the middle that runs into the nose, and a scoop low on the lid with its mouth forward
   const k=smooth((d-.500)/.030)*(1-smooth((d-.620)/.500)),lie=1-smooth((d-LID)/.10);
   return yc+(yh-yc)*f*f+lie*(.014*(1-smooth((x-.030)/.150))+k*.044*(1-smooth((x-.115)/.050)));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a crease that dips along the door and rises over the hip, the flank rolling under below it; soft lips on the openings
   const c=.770+.060*smooth((d-2.6)/.7)-.020*bump(d-2.3,.6);
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.070-q)/.055)*smooth((top-.010-y)/.10));});
   return w-.008-.026*unit((y-c)/.17)**1.6-.012*smooth((c-y)/.10)-.042*smooth((.52-y)/.24)+o;
  },
  hem:(d,open)=>Math.max(open,d<.42?mix(.340,.280,smooth(d/.42)):d>4.30?mix(.280,.370,smooth((d-4.30)/.60)):.270),floor:d=>d<.42?.340:d>4.45?.370:.270,
 },{face:[[.10,.96,.480,.770,-.028]]}),
};
export const WHEELS09G={
 // five plated spokes in a deep polished dish
 goat67:{polished:true,count:5,width:.0320,lip:.030,twist:0,dish:.040,taper:[.90,1.0,1.10,1.30],caliper:'#1c1d20',cap:'#a4a8ac'},
};

export function features09g(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 goat67(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  // (the face and the tail are those of the estate of road11d.js, which stands lower)
  const nose=(x,y,l)=>prow(x,y+UP,l),tail=(x,y,l)=>stern(x,y+UP,l),amber=[.98,.36,.02];
  twin(()=>{
   // ---- nose: a dark grille either side of the painted beak, two lamps one over the other in a plated end, a bumper that wraps ----
   {const P=[[.080,.470,.642],[.110,.462,.650],[.560,.466,.646],[.592,.476,.636]];
    blob(nose,P,coal,satin,.003,{n,across:4,r0:.020,r1:.012,rim:!hi?null:[.012,...chrome,.018]});
    if(hi)for(let j=0;j<(close?7:4);j++){const y=mix(.482,.630,j/(close?6:3));line(nose,[[.095,y],[.330,y],[.578,y]],close?.0034:.006,[.40,.41,.43],METAL,.010);}
    if(hi)blob(nose,[[.430,.530,.580],[.440,.526,.584],[.520,.526,.584],[.530,.530,.580]],amber,LENS,.014,{n:close?6:3,across:2,r0:.008,r1:.008,rim:[.005,...chrome,.018]});}
   blob(nose,[[.620,.400,.672],[.636,.392,.682],[.860,.392,.680],[.950,.404,.668]],...chrome,.012,{n:close?14:6,across:close?5:3,r0:.014,r1:.030,rim:!hi?null:[.008,...chrome,.006]});
   for(const [y,q] of [[.612,.058],[.472,.058]])disc(nose,.742,y,.016,!hi?[[q,.0005,.006,clear,LENS]]:close?[[q+.012,q+.004,.002,...chrome],[q+.004,q-.004,.014,ink,satin],[q-.004,q*.5,.008,clear,LENS],[q*.5,.0005,.016,clear,LENS]]:[[q+.008,q-.004,.010,ink,satin],[q-.004,.0005,.010,clear,LENS]]);
   {const P=[[0,.372,.040],[.200,.370,.040],[.420,.364,.042],[.620,.362,.042],[.780,.364,.042],[.900,.372,.038],[1.020,.384,.030]];loop(nose,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.041,.028,smooth((i/(a.length-1)-.75)/.25))]):P.filter((_,i)=>i%2===0),.044,false);}
   if(hi)blob(nose,[[-.02,.250,.316],[.480,.250,.316],[.510,.258,.308]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.010});
   // ---- tail: a wrapped bumper, slatted lamps across the gate's ends, the gate's shut line, a lip over the glass ----
   {const P=[[0,.400,.052],[.300,.400,.052],[.600,.400,.052],[.800,.402,.052],[.900,.406,.048],[1.000,.414,.036]];loop(tail,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.052,.036,smooth((i/(a.length-1)-.75)/.25))]):P.filter((_,i)=>i%2===0),.046,true);}
   blob(tail,[[.420,.548,.650],[.434,.540,.658],[.800,.540,.658],[.840,.552,.648]],ruby,LIGHT,.006,{n:close?10:5,across:3,r0:.010,r1:.014,rim:!hi?null:[.010,...chrome,.012]});
   if(hi)for(let j=0;j<(close?4:2);j++){const y=mix(.564,.634,j/(close?3:1));line(tail,[[.432,y],[.620,y],[.822,y]],.0060,paint,PAINT,.014);}
   if(hi)line(tail,dense([[.690,.766],[.690,.680],[.390,.670],[.390,.480],[0,.480]],.1),.0054,deep,seal,.004);
   if(hi)blob(tail,[[-.150,.520,.640],[-.140,.516,.644],[.140,.516,.644],[.150,.520,.640]],ink,satin,.003,{n:close?8:4,across:3,r0:.004,r1:.004});
   // ---- the side glass: one bright line round it, a slim post behind the door's ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.026,B=d=>.962+.020*smooth((d-2.7)/.4),m=close?9:3;
    line(P,[[1.690,B(1.69)],[1.780,1.060],[1.880,1.150],[1.970,T(1.97)-.010],[2.060,T(2.06)],...range(m,t=>{const d=mix(2.14,2.860,t);return [d,T(d)];}),[2.970,1.210],[3.050,1.130],[3.105,1.040],[3.110,B(3.1)+.006],[3.000,B(3.0)],[2.300,B(2.3)],[1.690,B(1.69)]],!hi?.016:.0095,...chrome,.008);
    if(hi)line(P,[[2.735,B(2.73)],[2.715,T(2.71)-.004]],.0070,...chrome,.008);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)g.tube([...range(7,t=>{const p=screen(2,mix(.04,.94,t),.950);return [p[0]+.002,p[1]+.005,p[2]+.004];}),...range(6,t=>{const p=screen(2,.96,mix(.93,0,t));return [p[0],p[1]+.006,p[2]+.004];})],.0080,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, the scoop's mouth, slots at the cowl, wipers; the boot's lid ----
   line(bonnet,[...(hi?[[.080,0],[.080,.560]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.100,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.680],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)for(const s of [0,1])line(bonnet,[[.500+s*.014,0],[.500+s*.014,.104]],.0110,deep,satin,.003);
   if(hi)for(let j=0;j<(close?11:7);j++){const x=.030+j*(close?.0600:.094);line(bonnet,[[1.420,x],[1.448,x]],.0080,deep,seal,.003);}
   if(hi)line(bonnet,dense([[4.080,0],[4.080,.620],[4.120,.664],[4.900,.640]],.14),.0050,shut,seal,.003);
   if(close)rod([[.26,.985,1.500],[.32,1.026,1.590],[.06,1.066,1.660]],.0050,ink,satin,5);
   // ---- flank: door, handle, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.14:.20),.0050,shut,seal,.004);
   blob(side,[[2.560,.830,.850],[2.574,.826,.854],[2.680,.826,.854],[2.694,.830,.850]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
   if(hi)line(side,[[1.240,.296],[2.4,.294],[3.220,.296]],.0120,...chrome,.005);
   if(hi){rod([[.800,.930,1.700],[.880,.942,1.685],[.935,.970,1.670]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.655+v),x:.945,w:.110*k,top:.986+.040*k,bot:.986-.040*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.480,.570])drum([x,.300,4.800],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.276,2.260,1.40,.030,1.85,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.034,.0010],[R-.036,.0060],[R-.050,.0060],[R-.052,.0010]],[.84,.83,.79],enamel);}
  if(hero)tag(ctx,.570,stern(0,.570,.020)[2],1,'GOAT 67',[.012,.012,.013],[.86,.86,.84],.250,.074);
 },
 };
}

export function openers09g(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 goat67:coupeBay(kit,api,{LID,EDGE,half:.650,high:.922,lip:9,D:-.050,Y:-.010,start:.106,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09G,wheels:WHEELS09G,features:features09g,openers:openers09g};
