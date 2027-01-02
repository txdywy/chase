// A low two-door estate on the coupe of 1966, one of the 2011 Red Line Club releases, in the form of road11.js: a long flat roof
// on a slanted middle post, lettering on the glass of the load bay, a nose that stands forward between stacked lamps, turned
// steel discs for wheels. From photographs of the casting and the drawings on its card; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.650,.710,unit(d/1.4)),LID=1.440,L0=5.080;
const SEAM=[[1.580,.780],[1.520,.720],[1.510,.230],[1.530,.196],[2.770,.196],[2.796,.224],[2.810,.500],[2.810,.790]];

export const SHAPES11D={
 gtowagon:square({
  thin:true,front:.860,length:L0,fairing:.12,crisp:.012,clearance:.030,ownDoors:true,eye:.10,
  shoulder:[.090,.070],sill:.150,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.34);return [.090-.045*e-.035*b,.070-.040*e-.025*b];},
  arches:[[.342,.010,0,1],[.342,.010,0,1]],
  body:[[0,.690,.706,.868],[.05,.712,.728,.890],[.20,.740,.748,.914],[.50,.766,.768,.932],[1.00,.784,.784,.940],[1.45,.796,.794,.940],[2.10,.796,.796,.934],[2.60,.794,.798,.928],[3.00,.806,.806,.930],[3.40,.834,.824,.940],[3.80,.844,.834,.944],[4.30,.838,.832,.938],[4.70,.826,.824,.922],[4.95,.812,.812,.900],[L0,.802,.800,.880]],
  nose:[[.180,.150],[.260,.090],[.340,.050],[.440,.026],[.560,.012],[.680,0],[.720,.010]],
  tail:[[.200,.140],[.300,.060],[.400,.020],[.500,.004],[.620,0],[.740,.006],[.800,.022]],
  sweep:[.045,.060],
  roof:[[1.540,.850],[1.700,.968],[1.860,1.082],[1.990,1.166],[2.120,1.212],[2.300,1.230],[2.550,1.241],[2.850,1.247],[3.200,1.248],[3.600,1.243],[4.000,1.233],[4.300,1.221],[4.480,1.206],[4.580,1.174],[4.680,1.060],[4.800,.930],[4.880,.836]],pull:.070,
  cabin:{a:1.490,b:2.050,c:4.520,d:4.880,base:.780,roof:.610,door:2.810,quarter:4.560,drop:.030,crown:.034,round:.100,blend:.20,margin:[.930,.880],trim:.012,header:.060,pillarless:true,frit:.780,pull:[.10,.070,-.008,-.012]},
  seat:2.46,trimming:['#d8d2c4','#b9b2a2'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a ridge down the middle that runs into the nose, and a scoop low on the lid with its mouth forward
   const k=smooth((d-.400)/.030)*(1-smooth((d-.520)/.560)),lie=1-smooth((d-1.45)/.12);
   return yc+(yh-yc)*f*f+lie*(.014*(1-smooth((x-.030)/.150))+k*.046*(1-smooth((x-.115)/.050)));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a crease that dips along the door and rises over the hip, the flank rolling under below it; soft lips on the openings
   const c=.640+.050*smooth((d-2.7)/.8)-.020*bump(d-2.5,.6);
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.060-q)/.050)*smooth((top-.010-y)/.10));});
   return w-.010-.026*unit((y-c)/.17)**1.6-.012*smooth((c-y)/.10)-.040*smooth((.40-y)/.22)+o;
  },
  hem:(d,open)=>Math.max(open,d<.46?mix(.215,.160,smooth(d/.44)):d>4.40?mix(.160,.250,smooth((d-4.40)/.60)):.152),floor:d=>d<.46?.215:d>4.5?.250:.160,
 },{columns:16,nose:[.800,.806,.890],face:[[.10,.95,.460,.700,-.028]]}),
};
export const WHEELS11D={
 // a turned steel disc with four rings on it and a small dark cap
 gtowagon:{polished:true,count:5,ribs:[.88,.68,.48],lip:.030,twist:0,dish:.010,caliper:'#1c1d20',cap:'#2a2c30',capRadius:.030},
};

export function features11d(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022],milk=[.80,.78,.71];
 return {
 gtowagon(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?18:hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: a dark grille either side of the painted beak, two lamps one over the other in a plated end, a bumper that wraps ----
   {const P=[[.080,.470,.642],[.110,.462,.650],[.560,.466,.646],[.592,.476,.636]];
    blob(prow,P,coal,satin,.003,{n,across:4,r0:.020,r1:.012,rim:!hi?null:[.012,...chrome,.018]});
    if(hi)for(let j=0;j<(close?7:4);j++){const y=mix(.482,.630,j/(close?6:3));line(prow,[[.095,y],[.330,y],[.578,y]],close?.0034:.006,[.40,.41,.43],METAL,.010);}
    if(hi)blob(prow,[[.430,.530,.580],[.440,.526,.584],[.520,.526,.584],[.530,.530,.580]],amber,LENS,.014,{n:close?6:3,across:2,r0:.008,r1:.008,rim:[.005,...chrome,.018]});}
   blob(prow,[[.620,.400,.672],[.636,.392,.682],[.860,.392,.680],[.950,.404,.668]],...chrome,.012,{n:close?14:6,across:close?5:3,r0:.014,r1:.030,rim:!hi?null:[.008,...chrome,.006]});
   for(const [y,q] of [[.612,.058],[.472,.058]])disc(prow,.742,y,.016,!hi?[[q,.0005,.006,clear,LENS]]:close?[[q+.012,q+.004,.002,...chrome],[q+.004,q-.004,.014,ink,satin],[q-.004,q*.5,.008,clear,LENS],[q*.5,.0005,.016,clear,LENS]]:[[q+.008,q-.004,.010,ink,satin],[q-.004,.0005,.010,clear,LENS]]);
   {const P=[[0,.372,.040],[.200,.370,.040],[.420,.364,.042],[.620,.362,.042],[.780,.364,.042],[.900,.372,.038],[1.020,.384,.030]];loop(prow,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.041,.028,smooth((i/(a.length-1)-.75)/.25))]):P.filter((_,i)=>i%2===0),.044,false);}
   if(hi)blob(prow,[[-.02,.250,.316],[.480,.250,.316],[.510,.258,.308]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.010});
   // ---- tail: a wrapped bumper, slatted lamps across the gate's ends, the gate's shut line, a lip over the glass ----
   {const P=[[0,.400,.052],[.300,.400,.052],[.600,.400,.052],[.800,.402,.052],[.900,.406,.048],[1.000,.414,.036]];loop(stern,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.052,.036,smooth((i/(a.length-1)-.75)/.25))]):P.filter((_,i)=>i%2===0),.046,true);}
   blob(stern,[[.420,.548,.650],[.434,.540,.658],[.800,.540,.658],[.840,.552,.648]],ruby,LIGHT,.006,{n:close?10:5,across:3,r0:.010,r1:.014,rim:!hi?null:[.010,...chrome,.012]});
   if(hi)for(let j=0;j<(close?4:2);j++){const y=mix(.564,.634,j/(close?3:1));line(stern,[[.432,y],[.620,y],[.822,y]],.0060,paint,PAINT,.014);}
   if(hi)line(stern,dense([[.690,.766],[.690,.680],[.390,.670],[.390,.480],[0,.480]],.1),.0054,deep,seal,.004);
   if(hi)blob(stern,[[-.150,.520,.640],[-.140,.516,.644],[.140,.516,.644],[.150,.520,.640]],ink,satin,.003,{n:close?8:4,across:3,r0:.004,r1:.004});
   // ---- the side glass: one bright line round the door's, one round the load bay's, a slanted painted post between them ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.022,B=d=>.814+.030*smooth((d-2.9)/.6),slant=(y,d)=>d-.300*unit((y-.830)/.36);
    const back=(d,o)=>range(hi?5:2,t=>{const y=mix(B(d)+.010,T(d-.3),t);return [slant(y,d)+o,y];}),w=!hi?.016:.0085,m=close?8:3;
    grid(g,range(hi?6:3,t=>{const y=mix(B(3.55)-.020,T(3.3)+.030,t);return range(hi?4:2,u=>P(slant(y,mix(3.480,3.650,u)),y,.004));}),paint,PAINT,true);
    line(P,[[1.800,B(1.8)],[1.960,.958],[2.110,1.090],[2.200,T(2.2)],...range(m,t=>{const d=mix(2.32,3.140,t);return [d,T(d)];}),...back(3.470,0).reverse(),[2.700,B(2.7)],[1.800,B(1.8)]],w,...chrome,.007);
    line(P,[...back(3.660,0),...range(m,t=>{const d=mix(3.40,4.36,t);return [d,T(d)];}),[4.440,T(4.44)-.020],[4.540,1.040],[4.620,.930],[4.650,B(4.6)+.024],[4.600,B(4.6)],[4.100,B(4.1)],[3.660,B(3.66)]],w,...chrome,.007);
    if(close)letters(g,(u,v,l)=>P(4.13-u,v,l+.004),'CARGO CLUB',0,1.030,.560,.072,milk,enamel,{pen:.16});}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, the scoop's mouth, slots at the cowl, wipers ----
   line(bonnet,[...(hi?[[.090,0],[.090,.560]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.110,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.680],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)for(const s of [0,1])line(bonnet,[[.400+s*.014,0],[.400+s*.014,.104]],.0110,deep,satin,.003);
   if(hi)for(let j=0;j<(close?11:7);j++){const x=.030+j*(close?.0620:.096);line(bonnet,[[1.465,x],[1.495,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.835,1.530],[.32,.872,1.620],[.06,.912,1.700]],.0050,ink,satin,5);
   if(hi){const W=.560,e=x=>1.224-.010*(x/W)**2,X=range(close?6:3,t=>t*W); // (the lip at the end of the roof, with its underside and its ends)
    grid(g,[[4.400,0],[4.560,-.010],[4.640,-.016],[4.644,-.026],[4.590,-.034],[4.400,-.040]].map(([d,h])=>X.map(x=>[x,e(x)+h,dz(d)])),paint,PAINT);
    grid(g,[[[4.400,0],[4.560,-.010],[4.640,-.016]],[[4.400,-.040],[4.590,-.034],[4.644,-.026]]].map(r=>r.map(([d,h])=>[W,e(W)+h,dz(d)])),paint,PAINT);}
   // ---- flank: door, the flush handle in its cup, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.14:.20),.0050,shut,seal,.004);
   blob(side,[[2.590,.672,.704],[2.604,.668,.708],[2.740,.668,.708],[2.754,.672,.704]],...chrome,.012,{n:8,across:3,r0:.010,r1:.010});
   for(const [a,b,c] of [[4.800,4.920,ruby]])if(hi)blob(side,[[a,.560,.590],[a+.010,.556,.594],[b-.010,.556,.594],[b,.560,.590]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   if(hi)line(side,[[1.260,.176],[2.4,.174],[3.380,.176]],.0100,...chrome,.004);
   if(hi){rod([[.800,.780,1.800],[.880,.790,1.785],[.935,.820,1.770]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.755+v),x:.945,w:.110*k,top:.836+.040*k,bot:.836-.040*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.220,4.880],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.165,2.360,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}

  if(hero)tag(ctx,.420,stern(0,.420,.018)[2],1,'HAUL 66',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers11d(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 gtowagon:coupeBay(kit,api,{LID,EDGE,half:.650,high:.774,lip:9,D:-.030,Y:-.150,start:.116,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES11D,wheels:WHEELS11D,features:features11d,openers:openers11d};
