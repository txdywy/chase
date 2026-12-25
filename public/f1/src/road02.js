// The half-ton pick-up of 1958, a collector car of 2002, in the form of road12o.js: a wide flat bonnet between two folds, four lamps in the ends of
// the wings, a flush bed under a hard cover with a ribbed strip down its middle, a flank that stands out below the colour line.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// The lid: its half width and rear edge. The foot of the glass, the skin's end, the tail doors [half width, foot, top].
const EDGE=d=>mix(.640,.750,unit(d/1.05)),LID=1.100,BED=2.545,L0=4.720;
const SEAM=[[1.430,1.060],[1.392,.980],[1.380,.860],[1.380,.350],[1.402,.324],[2.392,.324],[2.414,.350],[2.414,.980],[2.404,1.060]];

export const SHAPES02={
 apache58:{
  thin:true,front:.780,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,
  shoulder:[.090,.075],sill:.290,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=smooth((d-2.40)/.16),k=smooth((d-1.1)/.4);return [.090+.010*k-.040*e-.062*b,.075+.015*k-.030*e-.052*b];},
  arches:[[.412,.004,0,1],[.424,-.300,.095,.905]],
  body:[[0,.905,.880,.905],[.04,.948,.914,.930],[.10,1.000,.946,.948],[.22,1.050,.974,.960],[.45,1.088,.994,.968],[.80,1.112,1.006,.972],[1.10,1.124,1.012,.972],[1.40,1.122,1.024,.972],[1.80,1.090,1.030,.972],[2.40,1.050,1.028,.972],[2.52,.985,.978,.972],[2.60,.966,.966,.972],[4.40,.966,.966,.972],[4.60,.964,.962,.966],[4.68,.958,.954,.956],[L0,.940,.936,.940]],
  nose:[[.280,.080],[.340,.050],[.460,.040],[.500,.046],[.680,.040],[.716,.006],[.800,0],[.862,.006],[.900,.022]],
  tail:[[.290,.060],[.350,.040],[.500,.022],[.720,.006],[.860,0],[.930,.004]],
  sweep:[.060,.026],
  roof:[[1.300,1.110],[1.360,1.215],[1.430,1.340],[1.500,1.455],[1.560,1.540],[1.640,1.594],[1.780,1.628],[2.000,1.646],[2.220,1.640],[2.350,1.622],[2.430,1.590],[2.476,1.500],[2.510,1.290],[2.545,1.040]],pull:.040,
  cabin:{a:1.265,b:1.600,c:2.385,d:2.560,base:.862,roof:.700,door:2.330,quarter:2.366,drop:.050,flat:true,low:.30,crown:.044,round:.100,blend:.16,margin:[.940,.925],trim:.012,header:.105,pillarless:true,pull:[.080,.050,-.030,-.020]},
  seat:1.98,trimming:['#1d2320','#2c3430'],cuts:FINE,
  bonnet(d,x,{w,yc,yh}){
   if(d>BED+.02)return yh+.003;
   // a lid flat across the middle between two soft folds, falling to the round tops of the wings
   const X=EDGE(d)-mix(.030,0,unit(d/.4)),k=1-smooth((x-X+.100)/Math.min(.190,Math.max(.06,w-.060-X+.100))),q=smooth((d-.05)/.3)*(1-smooth((d-LID-.02)/.15));
   return yh+(yc-yh)*k+q*(.012*bump(x-.500,.075)-.010*(1-smooth((x-.24)/.10)));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a round ledge under the glass, a hollow below it, then a flat flank drawn in at the foot; a rolled lip round the arches
   let o=0;{const [a,r]=axles[0],q=Math.hypot(d-a,Math.max(0,y-r))-r;o=.010*smooth((.075-q)/.050)*smooth((.86-y)/.06);}
   {const q=Math.hypot(d-axles[1][0],Math.max(0,y-.060))-.424;o=Math.max(o,.008*smooth((.055-q)/.040));}
   const k=smooth((d-.14)/.2)*(1-smooth((d-2.36)/.05)),b=smooth((d-2.62)/.16);
   return w-.008-k*.010*bump(y-.782,.026)-b*.026*smooth((y-.690)/.100)-.012*smooth((.64-y)/.24)-.030*smooth((.42-y)/.16)+o;
  },
  hem:(d,open)=>Math.max(open,d<.30?mix(.330,.300,d/.3):d>4.2?mix(.290,.310,smooth((d-4.2)/.4)):.290),floor:d=>d<.4?.320:d>4.4?.330:.260,
 },
};
export const WHEELS02={
 // bright five-spoke wheels, the spokes widening towards the rim
 apache58:{count:5,width:.0330,lip:.028,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.80,1.05,1.45,2.00],cap:'#d9dcdf'},
};

export function features02(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 apache58(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,rear,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // The hard cover over the bed: two smooth panels in a raised frame with a ribbed strip between them.
  if(!far){for(const x of [-.870,-.200,.200,.870])line((d,q,l)=>bonnet(d,q,l),[[BED+.090,x],[4.560,x]],.0060,shut,seal,.004);
   for(const d of [BED+.090,4.560])line(bonnet,range(close?9:5,t=>[d,mix(-.870,.870,t)]),.0060,shut,seal,.004);
   if(hi)for(let j=-3;j<4;j++)grid(g,range(close?12:5,t=>{const d=mix(BED+.105,4.545,t);return [-.017,-.011,.011,.017].map((q,i)=>{const p=bonnet(d,Math.abs(j*.052+q),i===0||i===3?.001:.011);return [j*.052+q,p[1],p[2]];});}),paint,PAINT);}
  twin(()=>{
   // ---- face: two round lamps side by side in the end of each wing, a full-width plated grille below, amber lamps in its ends ----
   for(const x of [.662,.806])disc(prow,x,.798,.008,!hi?[[.062,.0005,.010,clear,LENS]]:close?[[.070,.062,.004,ink,satin],[.062,.054,.016,...chrome],[.054,.030,.012,clear,LENS],[.030,.0005,.020,clear,LENS]]:[[.066,.054,.012,...chrome],[.054,.0005,.014,clear,LENS]]);
   blob(prow,[[-.02,.500,.690],[.500,.500,.690],[.840,.500,.690],[.866,.520,.670]],deep,satin,.004,{n:hero?20:close?14:7,across:close?5:3,r0:0,r1:.020,rim:[far?.020:.017,...chrome,.030]});
   for(let j=0;j<(close?5:hi?3:1);j++){const y=close?mix(.528,.662,j/4):hi?mix(.535,.655,j/2):.595;beam(ctx,prow,0,.640,far?3:n,[[y+.011,.006],[y+.007,.032],[y-.007,.032],[y-.011,.006]],...chrome);}
   if(hi)for(const x of close?[.10,.30,.50]:[.30])line(prow,[[x,.505],[x,.595],[x,.685]],.0050,[.40,.42,.45],METAL,.012);
   blob(prow,[[.660,.548,.640],[.676,.532,.656],[.800,.532,.656],[.820,.548,.640]],[.98,.34,.02],LENS,.026,{n:hi?10:4,across:hi?4:2,r0:.012,r1:.012,rim:far?null:[.010,...chrome,.034]});
   // The front bumper turns the corner; the hind one dips to a step in the middle.
   beam(ctx,prow,0,1.160,n,(far?[[.468,.004],[.400,.080],[.306,-.02]]:[[.470,-.01],[.466,.056],[.450,.080],[.412,.088],[.366,.080],[.334,.060],[.314,.032],[.304,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.80)/.34);return [y+.012*k,l>0?l*mix(1,.50,k)*(.25+.75*smooth((1.17-u)/.05)):l];});
   beam(ctx,stern,0,1.120,n,(far?[[.452,.004],[.400,.080],[.322,-.02]]:[[.454,-.01],[.450,.052],[.436,.074],[.402,.080],[.366,.072],[.342,.052],[.328,.030],[.320,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.78)/.32);return [y-.030*(1-smooth((u-.16)/.16)),l>0?l*mix(1,.50,k)*(.25+.75*smooth((1.13-u)/.05)):l];});
   // ---- tail: a drop gate, a round lamp in the end of each flank, a bright winged clasp above ----
   disc(stern,.862,.640,.004,far?[[.056,.0005,.016,ruby,LIGHT]]:[[.064,.056,.004,...chrome],[.056,.040,.020,...chrome],[.040,.020,.018,ruby,LIGHT],[.020,.0005,.026,ruby,LIGHT]]);
   if(far)return;
   // ---- bonnet: its shut line, a vent across the cowl, wipers, the frame of the glass ----
   line(bonnet,[[.064,0],[.064,.560],...range(close?12:hi?9:4,t=>{const d=mix(.090,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.700],[LID+.004,0]],.0068,deep,seal,.004);
   if(close)for(const x of [.24,.34])line(bonnet,range(9,t=>[mix(.14,LID-.06,t),x]),.0030,shut,seal,.002);
   if(hi)for(let j=0;j<(close?13:6);j++){const x=.030+j*(close?.0500:.108);line(bonnet,[[1.150,x],[1.182,x]],.0085,deep,seal,.003);}
   if(close)rod([[.26,1.140,1.255],[.32,1.180,1.320],[.06,1.236,1.355]],.0050,ink,satin,5);
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.970);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- flank: door, side glass in a bright frame, handle, the filler flap, the line of the wing ----
   if(hi){line(side,dense(SEAM.slice(1,-1),close?.14:.18),.0050,shut,seal,.003);if(close)line(side,dense([[LID+.02,.960],[1.108,.800],[1.108,.700]],.12),.0045,shut,seal,.003);}
   {const at=(d,y,l=0)=>{const p=pane(d,Math.min(y,rail(d)[1]-.02));return [p[0]+l,p[1],p[2]];};
    if(hi)g.tube(dense([[1.485,1.104],[1.530,1.250],[1.590,1.400],[1.640,1.470],[1.690,1.492],[2.250,1.508],[2.296,1.480],[2.312,1.300],[2.318,1.112],[2.294,1.090],[1.505,1.088],[1.485,1.104]],close?.12:.3).map(([d,y])=>at(d,y,.004)),.0085,.006,{sides:close?6:4,c:steel,m:CHROME});
    if(hi)g.tube([[1.690,1.092],[1.694,1.300],[1.700,1.490]].map(([d,y])=>at(d,y,.004)),.0065,.005,{sides:4,c:steel,m:CHROME});}
   blob(side,[[2.236,.925,.945],[2.258,.921,.949],[2.360,.921,.949],[2.376,.927,.943]],...chrome,.020,{n:10,across:3,r0:.010,r1:.008});
   // (the painted post and sill round the door glass, over the edges of the pane)
   if(hi){const at=(d,y)=>{const p=pane(d,Math.min(y,rail(d)[1]-.012));return [p[0]+.003,p[1],p[2]];},edge=y=>y<1.250?mix(1.485,1.530,(y-1.104)/.146):y<1.400?mix(1.530,1.590,(y-1.250)/.150):mix(1.590,1.650,(y-1.400)/.080),lead=y=>mix(1.395,1.555,smooth((y-1.10)/.40));
    grid(g,range(close?10:5,t=>{const y=mix(1.050,1.480,t);return range(3,u=>at(mix(lead(y)+.004,edge(y),u),y));}),paint,PAINT);
    grid(g,range(close?10:5,t=>{const d=mix(1.440,2.420,t);return [1.030,1.060,1.092].map(y=>at(d,y));}),paint,PAINT,true);
    grid(g,range(5,t=>[2.314,2.350,2.386].map(d=>at(d,mix(1.060,1.500,t)))),paint,PAINT);}
   // the hind window runs round the corner of the cab
   {const last=y=>{let a=2.40,b=2.56;for(let k=0;k<14;k++){const m=(a+b)/2;if(rail(m)[1]>y+.030)a=m;else b=m;}return a;};
    grid(g,range(close?9:5,t=>{const y=mix(1.120,1.480,t),b=last(y);return range(3,u=>{const p=pane(mix(2.396,b,u),y);return [p[0]+.004,p[1],p[2]];});}),[.018,.022,.028],gloss);
    g.tube([1.480,1.360,1.240,1.112].map(y=>{const p=pane(2.394,y);return [p[0]+.005,p[1],p[2]];}),.0060,.005,{sides:4,c:steel,m:CHROME});}
   // the gap between cab and bed
   line(side,dense([[BED,.300],[BED,.944]],.14),.0110,deep,seal,.003);
   // ---- the gate's lines, the clasps, a pipe under the hind corner ----
   line(stern,dense([[0,.480],[.735,.480],[.752,.500],[.752,.905],[.740,.925]],.08),.0070,shut,seal,.004);
   if(hi){line(stern,dense([[0,.560],[.670,.560],[.690,.580],[.690,.730],[.670,.750],[0,.750]],.08),.0100,tint(paint,.60),PAINT,.003);
    for(const y of [.850,.868])blob(stern,[[.610,y-.006,y+.006],[.630,y-.009,y+.009],[.780,y-.009,y+.009],[.800,y-.006,y+.006]],...chrome,.014,{n:8,across:3,r0:.006,r1:.006});}
   if(hi)drum([.560,.250,4.600],'z',[[.0005,-.40],[.030,-.40],[.030,.10],[.025,.104],[.022,.06],[.0005,.05]],...chrome,close?16:8);
  });
  if(!far){

   box(0,.262,2.30,1.34,.030,2.00,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
  }
  if(hero)tag(ctx,.420,stern(0,.420,.090)[2],1,'APC 58',[.012,.012,.013],[.90,.88,.80],.240,.080);
 },
 };
}

export function openers02(kit,api){
 return {
 // The high lid turns up at the cowl, over a painted bay.
 apache58:coupeBay(kit,api,{LID,EDGE,half:.600,high:1.122,lip:9,D:-.170,Y:.110,start:.064,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES02,wheels:WHEELS02,features:features02,openers:openers02};
