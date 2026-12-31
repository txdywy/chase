// The hardtop of 1967 under flames, a collectors' car of 2009, in the form of road10o.js: two lamps one over the other at each side of
// a split grille, a scoop low on the lid, a hip that kicks up behind the door, a back window laid between two long buttresses.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.650,.710,unit(d/1.4)),LID=1.400,L0=5.010;
const SEAM=[[1.530,.888],[1.490,.835],[1.480,.330],[1.500,.292],[2.740,.292],[2.768,.322],[2.780,.600],[2.780,.890]];

// The body of 1967: long level wings that end in upright pods, a belt that sinks along the door and kicks up behind it into a full hip, a
// roof that runs down in two sails with the back window set in between them.
export const SHAPES09G={
 goat67:{
  thin:true,front:.790,length:L0,fairing:.12,crisp:.012,clearance:.034,ownDoors:true,eye:.10,
  shoulder:[.090,.070],sill:.270,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.34);return [.090-.046*e-.030*b,.070-.040*e-.022*b];},
  arches:[[.410,.010,0,1],[.430,.010,0,1]],
  body:[[0,.846,.850,.868],[.05,.866,.870,.888],[.20,.888,.888,.912],[.50,.912,.902,.932],[1.00,.932,.912,.940],[1.45,.942,.918,.936],[1.90,.936,.914,.920],[2.35,.930,.910,.910],[2.70,.936,.922,.918],[3.00,.950,.952,.940],[3.30,.966,.976,.960],[3.70,.968,.976,.966],[4.10,.956,.958,.956],[4.50,.928,.926,.934],[4.80,.896,.892,.906],[4.92,.876,.872,.892],[L0,.856,.850,.876]],
  nose:[[.340,.160],[.410,.105],[.490,.066],[.590,.042],[.710,.020],[.830,0],[.870,.010]],
  tail:[[.370,.150],[.450,.080],[.550,.036],[.650,.014],[.770,0],[.850,.006]],
  sweep:[.050,.055],
  // the beak in the middle, the two grilles set back beside it, the pods of the lamps
  relief(a,y,dir){if(dir>0)return 0;
   return .042*(1-smooth(a/.15))*smooth((y-.40)/.16)-.055*smooth((a-.10)/.05)*smooth((.735-a)/.05)*smooth((y-.565)/.03)*smooth((.826-y)/.025);},
  roof:[[1.530,1.030],[1.660,1.126],[1.800,1.217],[1.960,1.287],[2.140,1.318],[2.420,1.330],[2.750,1.314],[3.020,1.272],[3.280,1.202],[3.530,1.110],[3.760,1.020],[3.920,.970]],pull:.080,
  cabin:{a:1.450,b:1.960,c:3.120,d:4.060,base:.780,roof:.610,door:2.760,quarter:3.270,drop:.360,slant:true,crown:.034,round:.095,blend:.22,margin:[.930,.780],trim:.010,header:.060,pillarless:true,frit:.950},
  columns:16,seat:2.36,trimming:['#d9d4c6','#bab3a4'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a ridge down the middle that runs into the beak, a scoop low on the lid with its mouth forward, a hollow between the lid and the ridge of each wing
   const k=smooth((d-.500)/.030)*(1-smooth((d-.620)/.500)),lie=1-smooth((d-LID)/.10),boot=smooth((d-4.05)/.2);
   return yc+(yh-yc)*f*f+lie*(.016*(1-smooth((x-.030)/.150))*smooth(d/.12)+k*.044*(1-smooth((x-.115)/.050)))+(lie+boot)*.010*bump(x-.800,.050);
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a crease that dips along the door and rises over the hip, the flank rolling under below it; soft lips on the openings
   const c=.760+.075*smooth((d-2.55)/.7)-.030*bump(d-2.3,.6)-.030*smooth((d-3.9)/1.0);
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.070-q)/.055)*smooth((top-.010-y)/.10));});
   return w-.004-.030*unit((y-c)/.17)**1.6-.016*smooth((c-y)/.10)-.042*smooth((.52-y)/.24)+o;
  },
  hem:(d,open)=>Math.max(open,d<.42?mix(.340,.280,smooth(d/.42)):d>4.30?mix(.280,.370,smooth((d-4.30)/.60)):.270),floor:d=>d<.42?.340:d>4.45?.370:.270,
 },
};
// The back window laid down between the sails: what lies inside them (glass, seals) comes forward to stand on the deck at `foot`, and what joins it to
// the sails becomes their inner wall. Returns the surface of the glass, (t, share of its half width) -> point.
export function sunk(ctx,foot,GLASS){
 const {g,G,S,screen,bonnet,dz,paint,PAINT}=ctx,{c,d,margin,pull:own,round:r}=S.cabin,pull=own||[r,r*.68,-r*.64,-r],m=margin[1],k=(foot-c)/(d-c),low=bonnet(foot,0)[1]-.006;
 const at=(t,u)=>{const p=screen(2,t,u),y0=screen(2,0,u)[1],b=t**1.12,z=dz(c+(d-c)*k*t+mix(pull[2],pull[3],t)*u*u*mix(1,.35,t));return [p[0],mix(y0,low-.008*u*u,b)+.050*Math.sin(Math.PI*t)*(1-.5*u*u),z];};
 const edge=m+.0275;
 for(let i=0;i<g.n;i++){const o=i*17,X=Math.abs(g.v[o]),Y=g.v[o+1],D=g.v[o+2]-G.z0;if(D<c-.12||D>d+.12)continue;
  // (the deck between the sails is out in the light: without the mark of what lies under a roof)
  if(g.v[o+12]>1.01&&D>foot-.03){g.v[o+12]=1;continue;}
  if(D>d+.02||Y<low-.10)continue;
  let t=unit((D-c)/(d-c)),u=0;for(let j=0;j<14;j++){u=X/screen(2,t,1)[0];t=unit((D-mix(pull[2],pull[3],t)*u*u-c)/(d-c));}
  if(u>edge+.004)continue;const p=screen(2,t,u),h=Y-p[1];if(Math.abs(h)>.012)continue;
  const strip=g.v[o+6]<.02&&g.v[o+9]!==GLASS&&u>m-.004&&h<.002;
  if(u<=m+.004){const q=at(t,Math.min(1,u)),a=at(Math.min(1,t+.01),u),b=at(Math.max(0,t-.01),u),ty=a[1]-b[1],tz=a[2]-b[2],l=Math.hypot(ty,tz)||1;g.v[o+1]=q[1]+h;g.v[o+2]=q[2];const nx=.5*g.v[o+3],q1=Math.hypot(nx,1);g.v[o+3]=nx/q1;g.v[o+4]=tz/l/q1;g.v[o+5]=-ty/l/q1;}
  if(strip){for(let j=0;j<3;j++)g.v[o+6+j]=paint[j];PAINT.forEach((w,j)=>g.v[o+9+j]=w);const s=g.v[o]<0?1:-1;g.v[o+3]=s*.8072;g.v[o+4]=.5550;g.v[o+5]=.2018;}
 }
 return at;
}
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
  const nose=prow,tail=stern,amber=[.98,.36,.02],back=sunk(ctx,3.740,kit.GLASS[0]);
  // (a lamp turned about the car's axis: a plated ring, a dark step, the lens)
  const eye=(x,y,r)=>{const d=prow(x,y,0)[2]-G.z0,m=hero?28:close?20:hi?10:6,L=(p,c,q)=>drum([x,y,d],'z',p.map(([a,b])=>[a*r,b]),c,q,m);
   if(!hi){L([[1.05,.02],[.98,-.012],[.0005,-.014]],clear,LENS);return;}
   L([[1.22,.004],[1.13,-.012]],deep,satin);L([[1.14,-.010],[1.10,-.022],[1.02,-.024],[.95,-.006]],...chrome);L([[.96,-.006],[.84,.004]],deep,satin);L(close?[[.85,.002],[.60,-.009],[.30,-.014],[.0005,-.016]]:[[.85,.002],[.0005,-.014]],clear,LENS);};
  twin(()=>{
   // ---- nose: a dark grille set back on either side of the painted beak, two lamps one over the other in a plated pod, a heavy bumper that wraps ----
   {const P=[[.138,.606,.800],[.160,.596,.808],[.560,.600,.806],[.622,.606,.800]];
    blob(nose,P,deep,grille,.004,{n,across:5,r0:.012,r1:.010,rim:!hi?null:[.0105,...chrome,.012]});
    if(hi)for(let j=0;j<(close?9:4);j++){const y=mix(.614,.790,j/(close?8:3));line(nose,[[.120,y],[.360,y],[.608,y]],close?.0030:.006,[.30,.31,.33],METAL,.012);}
    if(close)for(let j=0;j<(hero?13:6);j++){const x=mix(.140,.600,j/(hero?12:5));line(nose,[[x,.604],[x,.800]],.0024,[.24,.25,.27],METAL,.010);}
    if(hi){const y=.698;drum([.500,y,prow(.500,y,0)[2]-G.z0],'z',[[.050,.02],[.050,-.022],[.042,-.026],[.036,-.020]],...chrome,close?20:9);drum([.500,y,prow(.500,y,0)[2]-G.z0],'z',[[.038,-.018],[.0005,-.024]],[.92,.62,.26],LENS,close?16:8);}}
   blob(nose,[[.652,.556,.826],[.662,.546,.836],[.800,.546,.834],[.880,.548,.828],[.945,.560,.812]],...chrome,.010,{n:close?16:6,across:close?5:3,r0:.012,r1:.030,rim:!hi?null:[.009,...chrome,.012]});
   for(const y of [.758,.622])eye(.758,y,.062);
   {const P=[[0,.498,.046],[.120,.492,.050],[.420,.486,.052],[.640,.480,.056],[.800,.478,.058],[.930,.480,.052],[1.080,.488,.036]];loop(nose,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.054,.036,smooth((i/(a.length-1)-.78)/.22))]):P.filter((_,i)=>i%2===0),.056,false);}
   if(hi)blob(nose,[[-.02,.360,.412],[.560,.360,.412],[.600,.368,.404]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.010});
   // ---- tail: four thin red lines let into the panel on each side, one over the other; a deep bumper that turns up at the corners, the lid's shut line ----
   {const P=[[0,.516,.056],[.300,.516,.056],[.600,.516,.056],[.800,.518,.056],[.920,.522,.050],[1.060,.532,.036]];loop(tail,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.056,.038,smooth((i/(a.length-1)-.78)/.22))]):P.filter((_,i)=>i%2===0),.060,true);}
   for(let j=0;j<4;j++){const y=.664+j*.036;blob(tail,[[.300,y-.012,y+.012],[.560,y-.012,y+.012],[.826,y-.012,y+.012]],ruby,LIGHT,.005,{n:close?8:4,across:2,r0:.006,r1:.006,rim:!close?null:[.0042,deep,satin,.006]});}
   if(hi)line(tail,dense([[.700,.846],[.700,.826],[0,.826]],.14),.0050,shut,seal,.004);
   if(hi)blob(tail,[[-.02,.600,.632],[.60,.600,.632],[.84,.602,.630]],[.40,.41,.43],METAL,.004,{n:close?8:4,across:2,r0:0,r1:.006});
   // ---- the side glass: one bright line round it, a slim post behind the door's ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.024,B=d=>.912+.010*smooth((d-2.5)/.3)+.050*smooth((d-2.75)/.5),m=close?9:3;
    line(P,[[1.680,B(1.68)],[1.780,1.030],[1.890,1.130],[2.000,T(2.0)-.012],[2.100,T(2.10)],...range(m,t=>{const d=mix(2.18,2.880,t);return [d,T(d)];}),[2.950,T(2.95)-.018],[3.040,1.170],[3.150,1.075],[3.262,B(3.262)+.004],[3.100,B(3.1)],[2.900,B(2.9)],[2.500,B(2.5)],[2.100,B(2.1)],[1.680,B(1.68)]],!hi?.016:.0105,...chrome,.008);
    if(hi)line(P,[[2.785,B(2.78)],[2.765,T(2.76)-.004]],.0085,...chrome,.008);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)g.tube([...range(4,t=>{const p=back(.02,mix(0,.76,t));return [p[0],p[1]+.006,p[2]];}),...range(7,t=>{const p=back(mix(.05,.95,t),.772);return [p[0],p[1]+.006,p[2]];}),...range(6,t=>{const p=back(.99,mix(.76,0,t));return [p[0],p[1]+.008,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, the scoop's mouth, slots at the cowl, wipers; the boot's lid ----
   line(bonnet,[...(hi?[[.080,0],[.080,.560]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.100,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.680],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)for(const s of [0,1])line(bonnet,[[.500+s*.014,0],[.500+s*.014,.104]],.0110,deep,satin,.003);
   if(hi)for(let j=0;j<(close?11:7);j++){const x=.030+j*(close?.0600:.094);line(bonnet,[[1.420,x],[1.448,x]],.0080,deep,seal,.003);}
   if(hi)line(bonnet,dense([[4.100,0],[4.100,.640],[4.140,.684],[4.930,.690]],.14),.0050,shut,seal,.003);
   // ---- flank: door, handle, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.14:.20),.0050,shut,seal,.004);
   blob(side,[[2.600,.812,.832],[2.614,.808,.836],[2.720,.808,.836],[2.734,.812,.832]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
   if(hi)line(side,[[1.240,.296],[2.4,.294],[3.220,.296]],.0120,...chrome,.005);
   if(hi){rod([[.800,.930,1.700],[.880,.942,1.685],[.935,.970,1.670]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.655+v),x:.945,w:.110*k,top:.986+.040*k,bot:.986-.040*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.480,.570])drum([x,.300,4.800],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.276,2.260,1.40,.030,1.85,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.034,.0010],[R-.036,.0060],[R-.050,.0060],[R-.052,.0010]],[.84,.83,.79],enamel);}
  if(hero)tag(ctx,.720,stern(0,.720,.012)[2],1,'GOAT 67',[.012,.012,.013],[.86,.86,.84],.250,.074);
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
