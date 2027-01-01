// The black turbocharged coupe of 1987 in its form for the 2013 Red Line Club: a square house with a slim pane behind the door, four lamps
// round an upright grille, a narrow bulge in the bonnet, a lip on the deck; the whole front tips forward as on the casting. In the form
// of road09m.js. From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const CLIP=1.495,L0=4.760;
const SEAM=[[1.545,.940],[1.515,.880],[1.508,.270],[1.528,.232],[2.780,.232],[2.812,.262],[2.820,.560],[2.820,.955]];
// The bonnet's middle: where it starts to climb, how high, half its width.
const RISE=[.560,.064,.215];

export const SHAPES13Z={
 regal87:square({
  thin:true,front:.830,length:L0,fairing:.12,crisp:.012,clearance:.034,ownDoors:true,eye:.14,
  shoulder:[.050,.042],sill:.225,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.22);return [.050-.022*e,.042-.018*e];},
  arches:[[.380,.012,0,1],[.386,.012,0,1]],
  body:[[0,.806,.800,.866],[.05,.820,.812,.880],[.20,.842,.830,.892],[.50,.874,.858,.902],[1.00,.920,.898,.910],[1.45,.946,.922,.910],[2.00,.952,.934,.910],[2.60,.954,.940,.910],[3.05,.956,.944,.910],[3.55,.962,.950,.908],[4.00,.962,.946,.902],[4.40,.956,.938,.892],[4.66,.948,.928,.880],[L0,.940,.918,.866]],
  nose:[[.230,.090],[.300,.040],[.420,.026],[.540,.020],[.680,.006],[.770,0],[.815,.008]],
  tail:[[.270,.120],[.360,.050],[.480,.024],[.600,.010],[.780,0],[.920,.012]],
  sweep:[.030,.030],
  roof:[[1.480,.985],[1.600,1.076],[1.720,1.166],[1.840,1.252],[1.920,1.298],[2.000,1.318],[2.200,1.330],[2.500,1.336],[2.800,1.334],[3.040,1.328],[3.200,1.314],[3.270,1.292],[3.340,1.224],[3.430,1.118],[3.520,1.012],[3.560,.970]],pull:.060,
  cabin:{a:1.450,b:1.920,c:3.230,d:3.600,base:.800,roof:.640,door:2.800,quarter:2.900,drop:.070,crown:.024,round:.050,blend:.12,margin:[.930,.850],trim:.010,header:.060,frit:.960},
  columns:10,seat:2.40,trimming:['#1b1c1f','#2c2e33'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a narrow bulge that climbs to the glass; a low lip across the end of the deck
   const lie=1-smooth((d-1.410)/.050),k=smooth((d-RISE[0])/.60);
   return yc+(yh-yc)*f**2.4+lie*k*RISE[1]*(1-smooth((x-RISE[2]+.03)/.050))+(d>4.3?.046*smooth((d-4.500)/.130)*(1-smooth((x-.70)/.12)):0);
  },
  sideWidth(d,y,{w,t,top,axles}){
   // flat sides under one soft edge, a crease low down between the wheels; a flat lip round each opening
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.030*smooth((.085-q)/.034)*smooth((top-.040-y)/.10));});
   return w-.008-.020*unit((y-.780)/.10)**1.6-.018*smooth((.70-y)/.30)-.010*smooth((.400-y)/.020)-.030*smooth((.36-y)/.16)+o;
  },
  hem:(d,open)=>Math.max(open,d<.40?mix(.250,.214,smooth(d/.40)):d>4.10?mix(.214,.280,smooth((d-4.10)/.55)):.208),floor:d=>d<.4?.260:d>4.2?.290:.208,
 },{nose:[.826,.822,.882],face:[[0,.96,.540,.740,-.022]]}),
};
export const WHEELS13Z={
 // ten black spokes in a bright dish
 regal87:{polished:true,count:10,width:.0200,lip:.030,twist:0,dish:.030,taper:[.90,1.0,1.10,1.25],caliper:'#1c1d20',cap:'#1a1b1e'},
};

export function features13z(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 regal87(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  const amber=[.98,.36,.02],vinyl=[.012,.0125,.014],cloth=C(.62,.02,.22);
  twin(()=>{
   // ---- nose: an upright grille of close bars, two square lamps each side of it, lamps round the corners, a deep painted bumper with a strip ----
   blob(prow,[[-.02,.536,.764],[.400,.536,.764],[.414,.546,.754]],ink,satin,.004,{n,across:5,r0:0,r1:.008,rim:!hi?null:[.012,...chrome,.020]});
   if(hi)for(let j=0;j<(hero?15:close?10:5);j++){const x=(j+.5)*(hero?.0268:close?.0402:.080);line(prow,[[x,.544],[x,.756]],.0046,[.05,.052,.056],METAL,.014);}
   if(hi)line(prow,[[0,.542],[0,.758]],.0060,...chrome,.016);
   blob(prow,[[.438,.572,.746],[.450,.562,.756],[.760,.562,.756],[.772,.572,.746]],ink,gloss,.008,{n:hero?12:close?8:4,across:3,r0:.012,r1:.012,rim:!hi?null:[.006,...chrome,.012]});
   for(const x of [.450,.612]){blob(prow,[[x,.586,.734],[x+.010,.576,.744],[x+.140,.576,.744],[x+.150,.586,.734]],...chrome,.012,{n:close?8:4,across:3,r0:.010,r1:.010});blob(prow,[[x+.012,.596,.724],[x+.020,.588,.732],[x+.130,.588,.732],[x+.138,.596,.724]],clear,LENS,.020,{n:close?8:4,across:close?5:3,r0:.008,r1:.008});
    if(hero)for(let j=1;j<6;j++)line(prow,[[x+j*.025,.592],[x+j*.025,.728]],.0016,[.55,.57,.60],LENS,.024);}
   blob(prow,[[.786,.580,.740],[.794,.570,.750],[.836,.570,.750],[.844,.578,.742]],amber,LENS,.010,{n:close?6:3,across:3,r0:.008,r1:.004});
   blob(side,[[.044,.580,.740],[.054,.570,.750],[.170,.572,.748],[.200,.584,.736]],amber,LENS,.008,{n:close?7:3,across:close?4:3,r0:.006,r1:.012,rim:!hi?null:[.005,ink,satin,.010]});
   const blade=(f,rows,D,c=[paint,PAINT])=>grid(g,rows.map(([y,l])=>range(hero?22:close?14:hi?8:4,t=>{const u=t*1.19,k=smooth((u-.80)/.36);return f(u,y,l>0?l*mix(1,.45,k)*(.25+.75*smooth((1.20-u)/.05)):l);})),...c,f===prow);
   blade(prow,far?[[.510,.010],[.400,.075],[.260,-.02]]:[[.520,.000],[.516,.050],[.500,.074],[.400,.080],[.330,.074],[.270,.050],[.255,-.03]]);
   if(hi)blade(prow,[[.440,.070],[.438,.092],[.396,.092],[.394,.070]],0,[ink,satin]);
   if(hi)blob(prow,[[.500,.300,.352],[.510,.294,.358],[.690,.294,.358],[.700,.300,.352]],amber,LENS,.076,{n:close?7:3,across:3,r0:.008,r1:.008});
   if(hi)blob(prow,[[-.02,.290,.362],[.360,.290,.362],[.370,.296,.356]],deep,grille,.076,{n:6,across:3,r0:0,r1:.006});
   // ---- tail: a wide lamp in level ribs each side of the plate, the painted bumper with its strip ----
   blade(stern,far?[[.510,.004],[.506,.070],[.262,.070],[.250,-.02]]:[[.522,-.01],[.519,.064],[.490,.076],[.400,.078],[.310,.072],[.256,.066],[.250,-.03]]);
   if(hi)blade(stern,[[.440,.068],[.438,.090],[.396,.090],[.394,.068]],0,[ink,satin]);
   blob(stern,[[.250,.586,.756],[.262,.576,.766],[.790,.576,.766],[.804,.584,.758]],ruby,LIGHT,.010,{n:close?14:hi?6:3,across:close?4:3,r0:.008,r1:.006,rim:!hi?null:[.007,ink,satin,.013]});
   if(hi)for(let j=1;j<4;j++)line(stern,dense([[.258,.576+j*.0475],[.798,.576+j*.0475]],.14),.0040,ink,satin,.014);
   if(hi)blob(stern,[[.262,.584,.660],[.270,.580,.664],[.350,.580,.664],[.358,.584,.660]],[.92,.92,.90],LIGHT,.016,{n:4,across:3,r0:.004,r1:.004});
   blob(side,[[4.560,.586,.756],[4.572,.576,.766],[4.690,.576,.766],[4.700,.584,.758]],ruby,LIGHT,.008,{n:close?6:3,across:3,r0:.008,r1:.004,rim:!hi?null:[.005,ink,satin,.010]});
   if(hi)line(bonnet,dense([[3.640,0],[3.640,.560],[3.680,.640],[4.480,.660]],.14),.0044,shut,seal,.004);
   // ---- the side glass: a dark line round the door's pane and the slim upright one behind it, a post in the body's colour between ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.034,B=.976,m=close?7:3,R=(a,b,w,c,l)=>grid(g,range(close?6:2,t=>[-1,-.7,.7,1].map((k,i)=>P(mix(a,b,t)+k*w,mix(B-.01,T(b)+.02,t),i%3?l:-.004))),...c,true);
    R(2.800,2.790,.046,[paint,PAINT],.008);
    // (the solid quarter behind the slim pane)
    grid(g,range(close?7:3,t=>{const a=mix(3.030,3.012,t),y=mix(B-.012,T(3.05)+.016,t);return range(close?5:2,u=>P(mix(a,mix(3.60,3.262,t),u),y,.006));}),paint,PAINT,true);
    line(P,[[1.640,B],[1.760,1.070],[1.880,1.164],[1.980,T(1.98)-.010],[2.060,T(2.06)],...range(m,t=>{const d=mix(2.18,2.660,t);return [d,T(d)];}),[2.738,T(2.72)-.006],[2.750,B],[2.200,B],[1.640,B]],!hi?.014:.0085,ink,satin,.009);
    if(hi)line(P,[[2.854,B],[2.846,T(2.85)-.006],[2.860,T(2.86)],[2.990,T(2.99)],[3.004,T(3.0)-.012],[3.016,B],[2.854,B]],.0080,ink,satin,.011);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: where the front parts from the body, the lid's own line, the step at the back of the bulge, wipers ----
   line(bonnet,dense([[CLIP,0],[CLIP,.900]],.12),.0062,deep,seal,.004);line(side,[[CLIP,.880],[CLIP,.560],[CLIP-.004,.230]],.0060,deep,seal,.004);
   if(hi)line(bonnet,dense([[.050,0],[.050,.660],[.090,.690],[1.40,.730],[CLIP-.02,.740]],.14),.0042,shut,seal,.004);
   if(hi)grid(g,range(close?5:2,t=>{const x=t*.180,p=bonnet(1.430,x);return [.004,.046].map(h=>[x,bonnet(1.49,x)[1]+h*.5,dz(1.442)]);}),deep,satin);
   if(close)rod([[.26,.985,1.490],[.32,1.020,1.570],[.06,1.066,1.640]],.0050,ink,satin,5);
   // ---- flank: door, handle, mirror ----
   if(hi)line(side,dense(SEAM,close?.14:.20),.0050,shut.map(v=>v+.012),seal,.004);
   blob(side,[[2.560,.740,.800],[2.574,.734,.806],[2.730,.734,.806],[2.744,.740,.800]],paint,PAINT,.010,{n:8,across:3,r0:.012,r1:.012});if(hi)blob(side,[[2.590,.744,.774],[2.600,.742,.776],[2.704,.742,.776],[2.714,.744,.774]],ink,satin,.015,{n:5,across:3,r0:.008,r1:.008});
   if(hi){rod([[.800,.945,1.690],[.870,.957,1.680],[.905,.976,1.670]],.009,ink,satin);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.660+v),x:.930,w:.150*k,top:1.006+.046*k,bot:1.006-.046*k,e:3.4})),{seg:close?16:8,sub:close?2:1,c:paint,m:PAINT});}
   if(hi)drum([.560,.240,4.560],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  ctx.frame=g.i.length; // (what is laid on up to here at the front goes with the clip; the axles and the floor stay)
  if(!far){
   box(0,.226,2.360,1.40,.030,1.95,ink,satin);if(hi)for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.664,stern(0,.664,.018)[2],1,'TURBO 6',[.012,.012,.013],[.86,.86,.84],.250,.074);
 },
 };
}

export function openers13z(kit,{tools,carve,beside,each,lacquer}){
 const {C,CHROME,METAL,black,dark,lamp,grey,steel,red,rubber,enamel,grille,seal,range,grid,pair,lin}=kit;
 const satin=C(.42,.1,.35),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.010,.011,.013];
 return {
 // The whole front clip tips forward off a bare frame and a small block with one big air cleaner.
 regal87(ctx,parts){
  const {g,G,S}=ctx,dz=d=>ctx.dz(d+.090),{box,rod,pipe,form,drum,cap}=tools({...ctx,dz}),hinge=[7,0,.300,.060],blue=lin('#17181b');
  const clip=beside([[-.5,-.3],[CLIP,-.3],[CLIP,1.2],[-.5,1.2]]),ahead=([x,y,d])=>d<CLIP+.06;
  carve(ctx,[
   {pick:([x,y,d],t)=>t<parts.cabin&&d<CLIP-.02&&Math.abs(x)<.70&&y<.36},
   {pick:(c,t)=>t<parts.cabin&&ahead(c),cut:clip,hinge,back:r=>lacquer(r)?[.012,ctx.paint.map(v=>v*.5),ctx.PAINT]:null},
   {pick:([x,y,d],t)=>t>=parts.features&&t<ctx.frame&&ahead([x,y,d])&&!(d>CLIP+.008),cut:clip,hinge},
  ],kit);
  // Firewall, the frame rails and inner wings of the bay in satin black, a ribbed radiator across the front.
  const wall=[[.84,.22],[.87,.60],[.84,.850],[.40,.876],[0,.884]];
  grid(g,[...wall,...wall.slice(0,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[[x,y,dz(1.425)],[x*.96,.20,dz(1.440)]]),black,satin,true);
  pair(g,()=>{
   form(.430,[[.17,.090,.250,.350],[.40,.090,.230,.330],[1.42,.090,.220,.330]],black,satin,{e:5,seg:8,sub:1});
   // (over each wheel, open towards it)
   grid(g,range(16,t=>{const d=mix(.200,1.400,t),k=bump(d-.659,.34);return [[.400,.340],[.410,mix(.52,.62,k)],[.440,mix(.60,.690,k)],[.545,mix(.62,.700,k)],[.560,mix(.60,.685,k)]].map(([x,y])=>[x,y,dz(d)]);}),black,satin,true);
   form(.480,[[.560,.10,.60,.730],[.60,.17,.60,.745],[.73,.17,.60,.745],[.77,.10,.60,.730]],dark,satin,{e:2.6,seg:12});drum([.480,.748,.665],'y',[[.040,0],[.040,.008],[.012,.018],[.0005,.030]],steel,METAL,14);
   rod([[.18,.302,.659],[G.trackF/2-.06,.302,.659]],.026,dark,cast,8);rod([[.43,.300,.93],[G.trackF/2-.09,.262,.68]],.016,grey,METAL,8);
   drum([G.trackF/2-.055,.302,.659],'x',[[.0005,-.022],[.135,-.018],[.135,.010],[.0005,.014]],grey,METAL,24);
   // headers down to the collectors
   each(4,.72,1.12,d=>pipe([[.205,.520,d],[.285,.515,d+.01],[.320,.420,mix(d,1.10,.35)],[.300,.300,1.22]],.021,steel,CHROME,8));
   pipe([[.300,.300,1.18],[.300,.225,1.34],[.260,.200,1.46]],.034,grey,METAL,10);
   form(.175,[[.66,.09,.545,.640],[.69,.120,.535,.650],[1.15,.120,.535,.650],[1.18,.09,.545,.640]],steel,CHROME,{e:4,seg:12});
   each(4,.73,1.11,d=>drum([.240,.560,d],'x',[[.012,-.03],[.012,.020],[.0005,.022]],lamp,enamel,7));
   form(.460,[[1.08,.12,.50,.700],[1.12,.17,.50,.715],[1.30,.17,.50,.715],[1.34,.12,.50,.700]],ink,satin,{e:5,seg:10,sub:1});
  });
  box(0,.470,.205,1.02,.42,.060,black,satin);box(0,.480,.172,.90,.34,.020,ink,grille);each(24,-.43,.43,x=>box(x,.480,.158,.010,.340,.010,[.30,.31,.32],METAL));box(0,.690,.200,1.08,.030,.110,black,satin);cap(.20,.708,.205,.028,steel,CHROME);
  box(0,.300,.155,1.14,.070,.070,black,satin);
  // Block, sump, belt side, the round air cleaner.
  box(0,.410,.92,.330,.260,.56,blue,enamel);box(0,.300,.94,.260,.10,.46,blue,enamel);
  form(0,[[.68,.150,.560,.668],[.72,.190,.555,.680],[1.10,.190,.555,.680],[1.14,.150,.560,.668]],alloy,METAL,{e:4,seg:14});
  drum([0,.690,.900],'y',[[.060,-.03],[.060,.02],[.178,.024],[.184,.034],[.184,.072],[.176,.082],[.060,.090],[.020,.094],[.014,.110],[.0005,.112]],steel,CHROME,26);drum([0,.690,.900],'y',[[.1855,.040],[.1855,.066]],lin('#d8d6cf'),seal,26);
  drum([0,.470,.600],'z',[[.0005,-.034],[.070,-.032],[.074,-.010],[.066,0],[.074,.010],[.060,.030]],steel,METAL,22);
  drum([0,.350,.605],'z',[[.0005,-.030],[.082,-.028],[.086,.0],[.070,.02]],steel,METAL,22);drum([.165,.550,.600],'z',[[.0005,-.030],[.044,-.028],[.048,.060],[.030,.11]],alloy,METAL,16);
  for(let j=0;j<6;j++){const a=j*Math.PI/3,at=(r,b,z)=>[r*Math.cos(a+b),.475+r*Math.sin(a+b),dz(.540+z)];grid(g,[.03,.09,.155].map(r=>[at(r,-.18,-.014),at(r,.18,.014)]),steel,METAL,true);}
  rod([[-.10,.40,.592],[.17,.60,.592],[.19,.52,.592],[.07,.30,.592]],.008,ink,rubber,5);
  drum([.070,.660,1.185],'y',[[.048,-.04],[.052,.02],[.044,.050],[.0005,.054]],lin('#a01820'),enamel,18);
  each(8,0,1,(t,j)=>{const a=j*Math.PI/4,s=j<4?1:-1,d=.73+(j%4)*.127;pipe([[.070+.034*Math.cos(a),.712,1.185+.034*Math.sin(a)],[s*.10,.740,mix(1.17,d,.25)],[s*.250,.565,d]],.0055,red,rubber,4);});
  pipe([[-.02,.668,.70],[-.05,.690,.56],[-.10,.672,.36],[-.12,.655,.24]],.024,ink,rubber,10);
  pipe([[.14,.300,.24],[.17,.300,.44],[.12,.360,.62]],.024,ink,rubber,10);
  drum([-.300,.770,1.395],'z',[[.105,-.05],[.112,0],[.100,.03]],ink,enamel,22);drum([-.300,.770,1.335],'z',[[.030,-.10],[.030,.01]],alloy,METAL,12);
  form(0,[[1.18,.30,.24,.46],[1.42,.24,.22,.42]],alloy,cast,{e:3,seg:14});
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES13Z,wheels:WHEELS13Z,features:features13z,openers:openers13z};
