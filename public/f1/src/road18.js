// A lifted late-seventies half-ton pick-up of the 2018 Red Line Club releases, in the form of road26.js: a regular
// cab under a cream roof, a winch in a chromed push bar, a bed full of snow and a reindeer standing in it. From
// photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.04,.09,.15,.22,.30,.39,.48,.57,.66,.75,.84,.92,1],[0,.10,.22,.36,.50,.65,.82,1]];
// The bonnet's rear edge; the bed: its two ends, half width and floor; the moulding along the flank.
const LID=1.340,BED=[2.790,4.865,.880,1.020],MOULD=1.235;
// Half the width of the bonnet, and the slope of the cab's back.
const EDGE=d=>mix(.770,.815,smooth((d-.05)/1.2)),BACK=y=>2.652-.082*unit((y-1.60)/.42);

export const SHAPES18={
 texas:{
  front:.745,length:4.960,fairing:.12,crisp:.012,clearance:.034,ownDoors:true,eye:.32,
  well:.640,shoulder:[.055,.050],sill:.730,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.520,.165,.030,.956],[.520,.165,.030,.956]],
  body:[[0,1.452,1.395,.945],[.05,1.476,1.412,.962],[.15,1.492,1.424,.974],[.40,1.514,1.444,.984],[.80,1.536,1.466,.988],[1.15,1.550,1.484,.990],[1.38,1.556,1.498,.988],[1.55,1.556,1.506,.986],[2.50,1.556,1.514,.986],[2.66,1.540,1.522,.986],[2.73,1.528,1.528,.986],[4.70,1.528,1.528,.980],[4.90,1.523,1.523,.972],[4.960,1.515,1.515,.960]],
  nose:[[.780,.080],[.840,.045],[.920,.024],[1.000,.014],[1.100,.008],[1.300,.004],[1.360,0],[1.380,.004],[1.394,.012]],
  tail:[[.860,.080],[.920,.045],[.980,.018],[1.040,.006],[1.100,0],[1.460,0],[1.505,.010]],
  sweep:[.045,.032],
  roof:[[1.560,1.680],[1.650,1.830],[1.730,1.955],[1.795,2.030],[1.880,2.070],[2.040,2.090],[2.300,2.098],[2.420,2.092],[2.505,2.070],[2.565,2.000],[2.605,1.870],[2.640,1.670]],pull:.040,
  cabin:{a:1.480,b:1.850,c:2.530,d:2.655,base:.880,roof:.760,door:2.300,quarter:2.420,crown:.032,paint:'#e9e2cd',low:.870,round:.050,blend:.20,margin:[.930,.640],trim:.016,drop:.090,header:.080,pillarless:true,frit:1.480,pull:[.085,.050,-.010,-.012]},
  lid:{open:BED[3]-.006,start:BED[0],end:BED[1],half:()=>BED[2],c:'#000000',m:[.8,0,0]},
  seat:2.14,trimming:['#241a16','#7a1a20'],cuts:FINE,fold:true,
  bonnet(d,x,{yc,yh,t,f}){
   if(d>2.72)return yh;
   // a broad raised middle, a shallow channel to each side of it
   const on=smooth((d-.05)/.12)*(1-smooth((d-1.22)/.12));
   return yc+(yh-yc)*f*f+on*(.018*(1-smooth((x-.500)/.050))-.008*bump(x-.590,.030));
  },
  sideWidth(d,y,{w}){
   // a flank hollowed between two creases, the moulding in the hollow, tucked in at the sill
   return w-.004+.008*bump(y-1.40,.05)-.014*bump(y-MOULD,.07)+.004*bump(y-1.08,.08)-.012*smooth((1.00-y)/.26)-.016*smooth((.83-y)/.09);
  },
  ledge:y=>[.022,.050,.085,.125,.170,.220].map(v=>y-v),
  hem:(d,open)=>Math.max(open,d<.36?.790:d>4.30?mix(.790,.860,smooth((d-4.30)/.35)):.730),floor:d=>d<.36?.830:d>4.30?.880:.750,
 },
};

export const WHEELS18={
 // ten narrow spokes in a deep plated rim, a gilt ring outside it
 texas:{count:10,width:.0150,lip:.030,twist:0,caliper:'#33363a',dish:.060,polished:true,bright:true,hub:true,taper:[1.15,.90,1.00,1.60],cap:'#b9babc'},
};

export function features18(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{tag,turning,hoop,block}=parts26(kit);
 const satin=C(.42,.1,.35),film=C(.46,.05,.25),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.016,.017,.019],amber=[.80,.34,.02],clear=[.78,.80,.82],silver=C(.30,.80,.20),chrome=[steel,CHROME],lampRed=[.52,.012,.014];
 const cream=[.80,.75,.62],snow=[.86,.89,.93],soft=C(.80,.02,.05),hide=[.30,.125,.035],horn=[.115,.042,.015],fur=C(.62,.02,.12),gilt=[.86,.50,.05];
 const disc=(ctx,f,x,y,r,l,rings)=>{const {g,close,hero,hi}=ctx,n=close?(hero?20:12):hi?10:5;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
 const beam=(ctx,f,a,b,n,sec,c,m,k=()=>1)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t),q=k(u);return sec.map(([y,l])=>f(u,y,l>0?l*q:l));}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 // The reindeer: one skin from rump to muzzle, four legs in the snow, antlers with three tines each.
 const deer=(ctx,at,foot)=>{
  const {g,dz,hero,close,hi,far,twin}=ctx,{rod,drum}=shop(ctx);
  const skin=[[4.000,.02,1.900,1.930],[3.975,.16,1.790,1.990],[3.900,.27,1.700,2.030],[3.750,.32,1.660,2.045],[3.600,.32,1.655,2.035],[3.470,.31,1.665,2.060],[3.370,.27,1.720,2.150],[3.290,.22,1.840,2.280],[3.220,.20,1.985,2.400],[3.150,.23,2.085,2.455],[3.070,.22,2.105,2.440],[2.990,.165,2.115,2.350],[2.910,.145,2.120,2.290],[2.865,.070,2.150,2.250]].reverse();
  g.loft(skin.filter((_,i)=>hi||i%3===1||i===13||!i).map(([d,w,b,t])=>({z:dz(d+at),x:0,w,top:t,bot:b,e:2})),{seg:hero?20:close?12:hi?9:6,sub:hero?2:1,c:hide,m:fur});
  const ball=(x,y,d,r,c,m,n)=>drum([x,y,d+at],'z',range(close?6:3,t=>{const a=t*Math.PI;return [Math.max(.0005,r*Math.sin(a)),-r*Math.cos(a)];}),c,m,n||(hero?14:close?10:6));
  ball(0,2.232,2.850,.050,[.90,.20,.03],enamel);
  twin(()=>{
   for(const [d,x,k] of [[3.450,.095,-.02],[3.860,.090,.03]])if(hi){rod([[x,1.760,d+at],[x+.012,1.570,d+k+at],[x+.012,foot-.03,d+at]],.036,hide,fur,close?7:4);if(close)drum([x+.012,foot,d+at],'y',[[.040,-.02],[.042,.055],[.034,.075]],horn,fur,close?10:6);}else rod([[x,1.760,d+at],[x,foot-.03,d+at]],.036,hide,fur,4);
   const horns=[[[.050,2.430,3.150],[.115,2.590,3.230],[.205,2.740,3.230],[.235,2.950,3.130]],[[.150,2.650,3.235],[.110,2.760,3.170],[.115,2.850,3.130]],[[.205,2.740,3.230],[.290,2.830,3.260],[.300,2.930,3.230]],[[.070,2.490,3.180],[.075,2.560,3.080],[.095,2.640,3.040]]];
   for(const [i,h] of horns.entries())if(hi||!i)rod(h.map(([x,y,d])=>[x,y,d+at]),i?.017:.022,horn,fur,close?6:3);
   if(far)return;
   g.loft([[-.050,.25],[-.020,.95],[.020,1],[.060,.30]].map(([v,k])=>({z:dz(3.180+at+v*.6),x:.175,w:.150*k,top:2.410+.050*k,bot:2.410-.045*k,e:2})),{seg:close?12:6,sub:close?2:1,c:hide,m:fur});
   if(hi){ball(.070,2.375,3.010,.052,[.90,.90,.88],enamel);ball(.078,2.378,2.972,.024,[.015,.010,.008],gloss);}
  });
  if(hi){g.loft([[-.02,.3],[.02,1],[.07,.8],[.10,.2]].map(([v,k])=>({z:dz(3.975+at+v),x:0,w:.080*k,top:1.980+v*.8+.03*k,bot:1.960+v*.8-.03*k,e:2})),{seg:close?10:6,sub:1,c:[.62,.42,.24],m:fur});}
 };
 return {
 texas(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.15),n=hero?20:close?10:hi?6:4,A=S.front,Z=A+G.WB,[b0,b1,bw,bf]=BED,roofing=[cream,gloss];
  const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};
  // The linings of the openings end with the wings at the nose and the tail.
  for(let i=0;i<g.n;i++){const o=i*17,d=g.v[o+2]-G.z0,y=g.v[o+1];if(g.v[o+16]<.5&&Math.abs(g.v[o])>.86&&y>.55&&(d<.36||d>4.18))g.v[o+1]=Math.max(y,S.hem(d,0));}
  twin(()=>{
   // Face: a plated frame, two wide cells of grille on each side of a middle post, an oblong lamp at the end.
   blob(front,[[-.02,1.050,1.352],[.880,1.050,1.352],[.900,1.066,1.336]],steel,CHROME,.008,{n:close?12:5,across:3,r0:0,r1:.012,rim:[.008,shut,PAINT,.006]});
   blob(front,[[-.02,1.076,1.326],[.560,1.076,1.326],[.578,1.090,1.312]],deep,grille,.014,{n:close?12:5,across:3,r0:0,r1:.012,rim:far?null:[.010,...chrome,.024]});
   if(!far){
    for(let j=1;j<(close?5:3);j++){const y=mix(1.076,1.326,j/(close?5:3));grid(g,range(close?3:1,t=>{const x=.565*t;return [[y-.006,.016],[y-.003,.030],[y+.003,.030],[y+.006,.016]].map(([v,l])=>front(x,v,l));}),[.30,.31,.33],silver);}
    if(close)for(let i=1;i<12;i++){const x=i*.047;grid(g,[1.080,1.322].map(y=>[-.0026,.0026].map(k=>front(x+k,y,.026))),[.22,.23,.25],silver,true);}
    grid(g,[1.076,1.326].map(y=>[[.262,.016],[.268,.034],[.298,.034],[.304,.016]].map(([x,l])=>front(x,y,l))),...chrome,true);
   }
   blob(front,[[.632,1.108,1.300],[.850,1.108,1.300]],clear,LENS,.016,{n:close?8:3,across:close?5:2,r0:.014,r1:.014,rim:far?null:[.014,...chrome,.030]});
   if(close)for(let i=1;i<6;i++)line(front,[[.632+i*.036,1.118],[.632+i*.036,1.290]],.0030,[.55,.57,.60],LENS,.019);
   // Side lamps let into the corner of the wing.
   blob(prow,[[.910,1.300,1.342],[1.000,1.300,1.342]],amber,LENS,.012,{n:4,across:2,r0:.006,r1:.006,rim:far?null:[.006,...chrome,.012]});
   // Bumpers: plated channels.
   const pick=s=>s.filter((_,i)=>close||[0,1,3,5,6].includes(i));
   beam(ctx,prow,0,1.080,n,pick([[1.018,-.012],[1.014,.066],[1.000,.084],[.924,.092],[.850,.084],[.836,.066],[.832,-.012]]),...chrome,u=>.30+.70*smooth((1.085-u)/.05));
   beam(ctx,stern,0,1.020,n,pick([[1.030,-.012],[1.026,.068],[1.012,.084],[.950,.092],[.888,.084],[.874,.066],[.870,-.012]]),...chrome,u=>.30+.70*smooth((1.025-u)/.05));
   // The push bar: a stout hoop on two uprights, round the winch.
   const z=-.135;
   rod([[0,1.300,z],[.300,1.300,z],[.345,1.285,z],[.370,1.240,z],[.374,1.100,z],[.374,.880,z],[.360,.820,z+.03],[.330,.790,z+.09]],.026,...chrome);
   rod([[.374,1.150,z],[.500,1.150,z+.02],[.640,1.130,z+.05],[.690,1.040,z+.07],[.690,.960,z+.09]],.022,...chrome);
   if(!far){rod([[0,.862,z],[.374,.862,z]],.018,...chrome);for(const y of [1.240,.940])rod([[.372,y,z],[.372,y-.02,.02]],.018,...chrome);}
   // Tail: a tall lamp in each post.
   blob(stern,[[.850,1.180,1.420],[.945,1.180,1.420]],lampRed,LIGHT,.016,{n:close?8:3,across:close?4:2,r0:.012,r1:.012,rim:far?null:[.012,...chrome,.020]});
   if(close)blob(stern,[[.866,1.200,1.250],[.930,1.200,1.250]],clear,LENS,.022,{n:4,across:2,r0:.006,r1:.006});
   // The cream roof: its edge down to the gutter, the corner of the cab, the panel round the back window.
   grid(g,range(close?12:hi?6:2,t=>{const d=mix(1.800,2.500,t),q=rail(d);return [[.005,.004],[.012,-.010],[.012,-.040],[.004,-.048]].map(([l,h])=>[q[0]+l,q[1]+h,q[2]]);}),...roofing,true);
   const corner=y=>Math.min(1,unit((y-1.50)/.02));
   grid(g,range(close?8:hi?4:2,u=>range(close?8:hi?4:2,t=>{const d=mix(2.330,2.610,u),y=mix(1.500,rail(Math.min(2.60,d))[1]-.004,t),q=pane(Math.min(d,2.60),y);return [q[0]+.009*corner(y),y,Math.min(q[2],dz(Math.min(d,BACK(y))))];})),...roofing);
   grid(g,range(close?8:hi?4:2,t=>[.605,.72,.86,1].map(u=>{const q=screen(2,mix(.06,.985,t),u);return [q[0],q[1]+.002,q[2]+.007];})),...roofing,true);
   if(hi)for(const t of [.10,.90])grid(g,range(close?5:2,u=>[-.055,.055].map(k=>{const q=screen(2,t+k,u*.61);return [q[0],q[1]+.002,q[2]+.008];})),...roofing);
   // A pressed lip round each opening.
   for(const a of [A,Z]){const f=a===A?[.100,1.050]:[-.050,.880],m=far?6:hero?23:close?12:hi?7:5,sec=[[.592,-.004],[.580,.018],[.560,.030],[.538,.032],[.523,.026],[.519,-.030]].filter((_,i)=>close||[0,1,3,5].includes(i));
    grid(g,range(m,t=>{const q=mix(f[0],f[1],t)*Math.PI,k=.35+.65*smooth(Math.min(t,1-t)/.10);return sec.map(([r,l])=>{const y=.600+r*Math.sin(q),d=Math.max(.012,a-r*Math.cos(q));return side(d,Math.max(.732,y),l>0?l*k:l);});}),paint,PAINT,true);}
   // The moulding: a bright bead with a gilt line over it, broken at the door.
   for(const [a,b] of [[.070,1.492],[1.512,2.468],[2.486,2.690],[2.716,4.900]]){const m=far?1:close?Math.ceil((b-a)*5):2;grid(g,range(m,t=>{const d=mix(a,b,t);return [[-.014,.002],[-.008,.012],[.008,.012],[.014,.002]].map(([h,l])=>side(d,MOULD+h,l));}),...chrome);if(!far)grid(g,range(m,t=>{const d=mix(a,b,t);return [.016,.028].map(h=>side(d,MOULD+h,.0035));}),gilt,enamel);}
   if(far)return;
   // Panel lines: bonnet, door, the gap behind the cab.
   line(bonnet,[[.060,0],[.060,.560],[.072,.740],...range(hi?8:3,t=>{const d=mix(.110,LID-.02,t);return [d,EDGE(d)+.004];}),[LID,.780],[LID+.004,0]],.0060,shut,seal,.004);
   const door=[[1.520,1.505],[1.502,1.420],[1.502,.775],[1.518,.758],[2.464,.758],[2.478,.775],[2.478,1.510]];
   if(hi)line(side,close?dense(door,.12):door,.0052,shut,seal,.004);
   line(side,close?dense([[2.703,.735],[2.703,1.515]],.12):[[2.703,.735],[2.703,1.515]],.0085,deep,seal,.004);line(bonnet,[[2.715,0],[2.715,.930]],.0085,deep,seal,.002);
   if(close)line(side,dense([[.105,1.415],[1.480,1.470]],.16),.0040,shut,seal,.004);
   blob(side,[[2.280,1.366,1.394],[2.300,1.360,1.400],[2.420,1.362,1.398],[2.442,1.366,1.392]],...chrome,.026,{n:10,across:3,r0:.010,r1:.010});if(hi)disc(ctx,side,2.405,1.318,.014,.010,[[.0005,1,0,...chrome]]);
   // The lamp and name plate behind the front wheel arch's top.
   blob(side,[[.210,1.340,1.376],[.420,1.342,1.378]],...chrome,.010,{n:8,across:3,r0:.008,r1:.014,rim:[.005,shut,seal,.004]});blob(side,[[.218,1.346,1.370],[.300,1.347,1.371]],amber,LENS,.014,{n:5,across:2,r0:.006,r1:.004});
   // Frames of the side windows, in the roof's cream; the post of the quarter light.
   const top=d=>rail(d)[1]-.050,sheet=(a,b,y0,y1,l=.007)=>grid(g,range(close?4:1,u=>{const d=mix(a,b,u);return range(close?5:2,t=>P(d,mix(y0,y1(d),t),l));}),...roofing);
   grid(g,range(close?10:4,t=>{const d=mix(1.590,2.335,t);return [1.500,1.548].map(y=>P(d,y,.007));}),...roofing,true);
   grid(g,range(close?10:4,t=>{const d=mix(1.850,2.335,t);return [top(d)-.040,top(d)+.010].map(y=>P(d,y,.0065));}),...roofing,true);
   sheet(2.270,2.340,1.520,top);
   if(hi){g.tube(range(close?8:4,t=>{const d=mix(1.610,1.840,t);return P(d,mix(1.555,rail(1.84)[1]-.075,t**.94),.006);}),.0200,.0090,{sides:close?6:4,c:cream,m:gloss,up:[1,0,0]});
    const y=top(2.27)-.040;grid(g,range(close?5:2,t=>{const q=t*Math.PI/2,d=mix(2.190,2.272,Math.sin(q)),v=y-.090*(1-Math.cos(q));return [P(d,y+.004,.0068),P(2.272,v,.0068)];}),...roofing);
    g.tube([[1.850,1.545],[1.855,1.750],[1.870,1.970]].map(([d,v])=>P(d,v,.005)),.0080,.0080,{sides:close?6:4,c:steel,m:CHROME,up:[0,1,0]});}
   // Mirrors on their arms.
   rod([[.985,1.420,1.700],[1.110,1.560,1.690],[1.115,1.630,1.690]],.010,...chrome);if(close)rod([[.985,1.520,1.820],[1.110,1.620,1.700]],.008,...chrome);
   g.loft([[-.026,.55],[-.014,.92],[.006,1],[.016,.95]].map(([v,k])=>({z:dz(1.690+v),x:1.118,w:.140*k,top:1.700+.090*k,bot:1.700-.090*k,e:3.4})),{seg:close?14:8,sub:1,c:steel,m:CHROME});
   // Slots of the cowl, the wipers.
   if(close)for(let j=0;j<8;j++){const x=.060+j*.085;grid(g,[-1,1].map(k=>[1.385,1.425].map(d=>bonnet(d,x+k*.026,.004))),deep,seal,true);}
   // Tailgate: a sunken panel, its seams and the hinge at each end.
   blob(rear,[[-.02,1.130,1.420],[.680,1.130,1.420],[.700,1.144,1.406]],tint(paint,.80),PAINT,.004,{n:close?12:4,across:3,r0:0,r1:.018,rim:[.012,shut,PAINT,.003]});
   line(stern,[[.790,1.060],[.790,1.505]],.0065,deep,seal,.004);if(hi)line(rear,[[0,1.070],[.785,1.070]],.0060,deep,seal,.004);
  });
  // The winch: a drum of cable between two housings, the hook hung on the bumper.
  drum([0,.970,-.080],'x',[[.0005,-.300],[.070,-.298],[.078,-.285],[.078,-.205],[.062,-.200],[.062,.200],[.078,.205],[.078,.285],[.070,.298],[.0005,.300]],[.36,.37,.39],silver,hero?24:close?14:8);
  if(hi)for(let j=0;j<(hero?15:close?8:4);j++){const q=hero?15:close?8:4,x=mix(-.182,.182,(j+.5)/q);drum([x,.970,-.080],'x',[[.0600,-.180/q],[.0720,0],[.0600,.180/q]],[.52,.53,.55],METAL,hero?18:close?9:6);}
  if(close){rod([[.060,.920,-.145],[.080,.860,-.165],[.075,.800,-.160]],.009,[.52,.53,.55],METAL,6);rod([[.075,.800,-.160],[.105,.775,-.162],[.100,.735,-.162],[.065,.735,-.162]],.012,red,enamel,7);}
  // ---- the bed: plain painted walls with snow drifted between them ----
  const edge=d=>bonnet(d,bw)[2]-dz(0),d0=edge(b0)+.004,d1=edge(b1)-.004,wall=[tint(paint,.55),PAINT];
  const drift=(x,d)=>1.365+.030*Math.sin(d*5.1+x*3.3)*Math.cos(x*4.7-d*2.2)+.022*Math.sin(d*11+x*7.5)+.050*smooth((Math.abs(x)-.55)/.33)+.040*smooth((d-4.35)/.45)+.045*smooth((3.05-d)/.25);
  const nx=far?2:hero?18:close?9:hi?6:4,nd=far?3:hero?24:close?11:7;
  grid(g,range(nd,t=>{const d=mix(d0,d1,t);return range(nx,u=>{const x=mix(-bw+.012,bw-.012,u);return [x,drift(x,d),dz(d)];});}),snow,soft,true);
  twin(()=>{
   grid(g,range(far?1:hi?6:2,t=>{const d=mix(d0,d1,t);return [[bw-.018,bf,dz(d)],[bw-.016,1.500,dz(d)],[bw+.004,1.5275,dz(d)]];}),...wall);
   grid(g,[0,bw].map(x=>[[x,bf,dz(d0)],[x,1.5265,dz(d0)]]),...wall);
  });
  grid(g,range(3,u=>[bf-.02,1.5265].map(y=>[mix(-bw,bw,u),y,dz(d1)])),...wall);
  deer(ctx,.200,1.360);
  if(far)return;
  if(close)letters(g,(x,y,l)=>rear(x,y,l),'NORTHWIND',0,1.276,1.060,.120,cream,enamel,{lift:.006,pen:.18});
  if(close)letters(g,(x,y,l)=>front(-x,y,l),'CHASER',0,1.378,.900,.030,...chrome,{lift:.004,pen:.24,gap:2.2});
  if(hero)tag(ctx,.950,rear(0,.950,.094)[2],1,'SLEIGH 8',[.10,.012,.014],[.90,.88,.80],.260,.106);
  // ---- underneath: frame, leaf springs, two live axles, shafts to the transfer box ----
  const y=G.rF;
  twin(()=>{
   rod([[.40,.765,.12],[.40,.750,A+.5],[.42,.690,1.60],[.42,.690,Z-.80],[.44,.770,Z-.30],[.44,.790,4.80]],.040,ink,satin,close?8:4);
   for(const a of [A,Z]){const f=a-.56,b=a+.56;if(hi)grid(g,range(close?8:3,t=>{const d=mix(f,b,t),h=y+.070+.160*(2*t-1)**2;return [[.485,h],[.585,h],[.585,h-.040],[.485,h-.040],[.485,h]].map(([x,v])=>[x,v,dz(d)]);}),coal,satin);
    if(close){rod([[.60,y+.02,a+.05],[.54,.860,a+.18]],.030,[.60,.60,.58],enamel,10);box(.535,y+.02,a,.120,.120,.150,ink,satin);}}
   drum([.560,.760,4.900],'z',[[.036,-.42],[.038,.030],[.030,.030],[.030,-.04]],...chrome,close?14:7);
  });
  for(const [k,a] of [A,Z].entries()){const x=k?0:-.22;rod([[-.74,y,a],[.74,y,a]],.048,ink,satin,close?12:6);if(hi)drum([x,y,a],'z',[[.0005,-.15],[.085,-.14],[.140,-.06],[.150,.02],[.100,.10],[.0005,.13]],ink,satin,hero?18:close?10:6);
   if(hi){const s=k?1:-1,at=[x,y,a+s*.02];drum(at,'z',(s<0?[[.0005,-.165],[.090,-.150],[.146,-.070],[.152,-.050]]:[[.152,.050],[.146,.070],[.090,.150],[.0005,.165]]),[.60,.61,.63],silver,hero?18:close?10:6);}}
  if(hi){box(0,.720,1.900,.36,.20,.56,ink,satin);rod([[-.20,y+.03,A+.12],[-.14,.680,1.66]],.032,ink,satin,8);rod([[0,y+.03,Z-.15],[0,.670,2.16]],.036,ink,satin,8);}
  // The gilt rings and the blocks of the tread.
  for(const k of [0,1])hoop(ctx,k,[[.246,-.008],[.250,.006],[.274,.008],[.280,-.004]],gilt,C(.28,.60,.40),hero?30:close?18:9);
  if(hero)for(const k of [0,1])for(const s of [-1,1])turning(ctx,k,s,()=>{const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=s*(k?G.trackR:G.trackF)/2;
   for(let j=0;j<12;j++)for(const q of [-1,1]){const a=j*Math.PI/6+(q>0?.24:0),c=Math.cos(a),e=Math.sin(a);block(g,(u,v,w)=>{const v1=(R-.012+w)*c-u*e,l=(R-.012+w)*e+u*c;return [X+q*.108+v,R+v1,z+l];},.108,.136,.018);}});
 },
 };
}

export function openers18(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,black,grey,steel,red,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),cast=C(.36,.75,.1),alloy=[.60,.61,.63],ink=[.012,.013,.015],silver=C(.28,.88,.20),blue=[.020,.110,.36],gold=[.62,.30,.05];
 const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);
 return {
 // The bonnet turns up at the scuttle over a big blue V8 under one round plated filter.
 texas(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,1.520,LID];
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.060,0],[.060,.560],[.072,.740]]),...range(6,t=>{const d=mix(.110,LID-.02,t);return [EDGE(d)+.003,d];}),[.780,LID],[0,LID+.004]],hinge,floor:.88,narrow:.74,from:.120,
   ribs:[[.024,[[.05,.17],[.56,.19],[.68,.32],[.71,1.14],[.60,1.24],[.05,1.25]]],[.020,[[.10,.26],[.60,1.12]]],[.020,[[.10,1.12],[.60,.26]]]]});
  moving(ctx,hinge,()=>pair(g,()=>rod([[.660,1.490,1.270],[.665,1.410,1.170],[.650,1.330,1.130]],.022,ink,satin,8)));
  grid(g,range(4,u=>[.90,1.455].map(y=>[mix(-.74,.74,u),y,dz(1.315)])),ink,satin);
  pair(g,()=>{form(.610,[[.160,.18,.94,1.210],[.220,.26,.94,1.280],[1.200,.26,.94,1.330],[1.270,.18,.94,1.280]],ink,satin,{e:3.2,seg:14});for(const d of [.420,.580])drum([.600,1.298,d],'y',[[.018,-.01],[.018,.012],[.0005,.014]],alloy,silver,10);});
  // Radiator with its shroud and cap.
  box(0,1.150,.190,1.00,.340,.050,ink,grille);form(0,[[.162,1.06,1.306,1.334],[.176,1.10,1.302,1.342],[.222,1.10,1.302,1.342],[.236,1.06,1.306,1.334]],ink,satin,{e:5,seg:16,sub:1});drum([-.12,1.342,.200],'y',[[.034,0],[.034,.010],[.0005,.013]],alloy,METAL,16);
  // Block and heads, plated covers with a breather each, the plugs and their leads, headers.
  box(0,1.040,.780,.46,.28,.72,blue,gloss);
  pair(g,()=>{
   form(.290,[[.430,.17,1.140,1.226],[.455,.21,1.130,1.252],[1.110,.21,1.130,1.262],[1.135,.17,1.140,1.236]],steel,CHROME,{e:3.4,seg:16});
   each(4,.500,1.060,d=>{pipe([[.380,1.080,d],[.460,1.060,d+.01],[.480,.960,d+.03]],.030,grey,METAL,8);pipe([[.360,1.140,d+.03],[.420,1.200,d+.03],[.330,1.285,mix(d,.9,.3)],[.140,1.260,1.080]],.008,red,rubber,7);});
   each(3,.520,1.040,d=>drum([.290,1.258,d],'y',[[.010,0],[.010,.010],[.0005,.012]],alloy,METAL,8));
  });
  drum([.300,1.262,.560],'y',[[.030,-.01],[.030,.040],[.042,.046],[.042,.064],[.0005,.068]],steel,CHROME,16);
  // Manifold, carburettor, the round filter with its wing nut.
  form(0,[[.470,.22,1.130,1.200],[.500,.30,1.120,1.224],[1.060,.30,1.120,1.232],[1.090,.22,1.130,1.206]],alloy,cast,{e:3.6,seg:14});box(0,1.262,.760,.170,.060,.200,gold,silver);
  drum([0,1.320,.760],'y',[[.0005,-.034],[.220,-.032],[.236,-.024],[.236,-.018],[.226,-.014],[.226,.030],[.236,.034],[.236,.042],[.216,.050],[.050,.058],[.0005,.060]],steel,CHROME,32);drum([0,1.380,.760],'y',[[.014,-.004],[.014,.014],[.0005,.018]],alloy,METAL,10);
  drum([0,1.270,1.110],'y',[[.050,-.05],[.050,.020],[.040,.044],[.0005,.048]],ink,satin,18);each(8,0,2*Math.PI*7/8,a=>drum([.032*Math.cos(a),1.316,1.110+.032*Math.sin(a)],'y',[[.007,-.006],[.007,.012],[.0005,.013]],ink,rubber,6));
  // Fan, belts, dynamo and hoses.
  drum([0,1.140,.330],'z',[[.0005,-.030],[.045,-.028],[.050,.020],[.0005,.022]],steel,METAL,16);each(6,0,2*Math.PI*5/6,q=>grid(g,[.04,.160].map(r=>[-.20,.20].map(k=>[r*Math.cos(q+k),1.140+r*Math.sin(q+k),dz(.320+k*.09)])),[.66,.66,.64],enamel,true));
  for(const [x,y,r] of [[0,1.140,.060],[0,.990,.078],[.220,1.190,.040]])drum([x,y,.380],'z',[[.0005,-.024],[r*.8,-.022],[r,-.014],[r,.014]],steel,CHROME,20);
  drum([.220,1.190,.450],'z',[[.0005,-.056],[.050,-.050],[.064,-.034],[.064,.034],[.050,.050],[.0005,.056]],alloy,silver,20);pipe([[.060,1.250,.480],[.110,1.330,.380],[.130,1.320,.240]],.028,ink,rubber,12);
  // Battery, washer bottle, brake servo.
  form(-.560,[[.260,.17,1.230,1.350],[.278,.20,1.220,1.364],[.430,.20,1.220,1.368],[.448,.17,1.230,1.354]],ink,satin,{e:5,seg:14});for(const d of [.310,.396])cap(-.560,1.370,d,.012,d<.34?red:grey,enamel);
  form(.560,[[.270,.13,1.240,1.360],[.285,.16,1.230,1.376],[.400,.16,1.230,1.380],[.415,.13,1.240,1.364]],[.72,.74,.74],satin,{e:3.4,seg:14});cap(.560,1.384,.340,.026,[.05,.20,.60]);
  drum([-.500,1.360,1.240],'z',[[.080,-.04],[.088,0],[.080,.03]],steel,CHROME,24);drum([-.500,1.360,1.160],'z',[[.030,-.08],[.030,.05]],alloy,METAL,12);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES18,wheels:WHEELS18,features:features18,openers:openers18};
