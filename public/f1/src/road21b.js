// A long-travel off-road pick-up of 2017 in desert camouflage, one of the 2021 Red Line Club releases, in the
// form of road26.js: an extended cab, black flares over knobbly tyres, a ribbed black bed. From the maker's
// photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.06,.14,.25,.38,.52,.66,.79,.91,1],[0,.14,.33,.55,.78,1]];
// The bonnet's rear edge; the bed: its two ends, half width and floor; where the tailgate turns.
const LID=1.140,BED=[3.440,5.020,.850,1.090],GATE=1.070;
// Half the width of the bonnet, broadening from the grille to the scuttle.
const EDGE=d=>mix(.800,.862,smooth((d-.10)/1.0));

export const SHAPES21B={
 raptor:{
  front:.732,length:5.110,fairing:.12,crisp:.012,clearance:.034,ownDoors:true,thin:true,fan:24,columns:13,eye:.32,
  well:.640,shoulder:[.060,.055],sill:.805,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.530,.285,.005,.995],[.530,.285,.005,.995]],
  body:[[0,1.500,1.440,.955],[.04,1.548,1.490,.972],[.10,1.578,1.520,.984],[.25,1.618,1.552,.996],[.43,1.650,1.576,1.004],[.63,1.676,1.606,1.008],[.90,1.694,1.642,1.008],[1.13,1.704,1.670,1.006],[1.24,1.700,1.672,1.004],[1.40,1.690,1.625,1.002],[1.66,1.680,1.592,1.000],[2.10,1.680,1.602,1.000],[2.70,1.680,1.630,1.000],[3.22,1.670,1.648,1.000],[3.36,1.656,1.656,1.000],[4.60,1.648,1.648,.998],[5.00,1.643,1.643,.990],[5.110,1.636,1.636,.976]],
  nose:[[.880,.060],[.940,.030],[1.02,.012],[1.12,.003],[1.20,0],[1.38,0],[1.42,.006],[1.44,.016]],
  tail:[[.900,.070],[.960,.030],[1.04,.008],[1.12,0],[1.48,0],[1.56,.004],[1.62,.014]],
  sweep:[.105,.035],
  roof:[[1.27,1.710],[1.42,1.838],[1.56,1.955],[1.70,2.060],[1.84,2.132],[2.06,2.166],[2.68,0],[3.02,2.172],[3.16,2.158],[3.235,2.112],[3.285,1.980],[3.320,1.800],[3.345,1.656]],pull:.050,
  cabin:{a:1.186,b:1.840,c:3.190,d:3.350,base:.895,roof:.700,door:2.590,quarter:3.160,crown:.034,round:.060,blend:.24,margin:[.945,.760],trim:.026,drop:.055,header:.100,pillarless:true,frit:1.640,pull:[.120,.060,-.012,-.014]},
  lid:{open:BED[3]-.006,start:BED[0],end:BED[1],half:()=>BED[2],c:'#000000',m:[.8,0,0]},
  seat:2.28,trimming:['#17181a','#6b4a2a'],cuts:FINE,fold:true,
  bonnet(d,x,{yc,yh,t,f}){
   if(d>3.30)return yh;
   // the middle stands proud between two flat falling panels, a step at each of its edges
   const on=smooth((d-.05)/.14)*(1-smooth((d-1.04)/.10)),k=mix(.330,.400,unit(d/1.1));
   return yc+(yh-yc)*f*f+on*(.018*(1-smooth((x-k)/.036))-.010*bump(x-.700,.030));
  },
  sideWidth(d,y,{w}){
   // a swelling over each wheel, a waist line and a tuck towards the sill
   const hub=bump(d-.732,.52)+bump(d-4.141,.52);
   return w-.006+hub*.022*smooth((1.62-y)/.10)-.030*smooth((y-1.46)/.20)**2+.006*bump(y-1.40,.05)-.020*smooth((1.06-y)/.24)*(1-unit(hub));
  },
  hem:(d,open)=>Math.max(open,d<.30?.900:d>4.70?mix(.860,.960,smooth((d-4.72)/.30)):.805),floor:d=>d<.30?.930:d>4.70?.985:.825,
 },
};

export const WHEELS21B={
 // a deep black disc with eight holes in it, set inside a clamped ring
 raptor:{matt:true,unpolished:true,count:8,lip:.040,holes:[.182,.0340,1.15],caliper:'#33363a',dish:.095,hub:false},
};

const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);

export function features21b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,RUBBER,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop,letters,stud}=clubTools(kit),{dense}=forms26(kit),{turning,hoop,block}=parts26(kit);
 const satin=C(.42,.1,.35),film=C(.50,.04,.20),gloss=C(.18,.05,.85),resin=C(.58,.02,.10),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.020,.021,.023],amber=[.95,.46,.03],white=[.95,.96,.97],lampRed=[.62,.030,.012],lampOrange=[.90,.16,.015],ring=[.60,.13,.02],bright=C(.24,.85,.35);
 const beam=(ctx,f,a,b,n,sec,c,m,k=()=>1)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t),q=k(u);return sec.map(([y,l])=>f(u,y,l>0?l*q:l));}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 raptor(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.12),n=hero?20:close?12:hi?8:4,A=S.front,Z=A+G.WB,[b0,b1,bw,bf]=BED;
  const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];},pick=(s,...keep)=>s.filter((_,i)=>close||keep.includes(i));
  // The gate is black through and through.
  for(let i=0;i<g.n;i++){const o=i*17;if(g.v[o+2]-G.z0>4.99&&Math.abs(g.v[o])<.80&&g.v[o+1]>1.05){for(let k=0;k<3;k++)g.v[o+6+k]=ink[k];for(let k=0;k<4;k++)g.v[o+9+k]=film[k];}}
  twin(()=>{
   // Face: a black mask from lamp to lamp, an eight-sided grille of honeycomb with a bar for the name across it.
   blob(front,[[-.02,1.130,1.500],[.580,1.130,1.500],[.612,1.150,1.485]],ink,resin,.008,{n:close?12:6,across:4,r0:0,r1:.010});
   blob(front,[[-.02,1.158,1.476],[.500,1.158,1.476],[.570,1.250,1.400]],deep,grille,.014,{n:close?14:7,across:3,r0:0,r1:.018,rim:[.024,ink,film,.026]});
   if(hero){const w=.0360,h=.0180,s=.0310;for(let j=0;j<5;j++){const y=1.174+j*.0610+(j>2?.004:0);
     const inside=(x,v)=>x<.560-.55*Math.max(0,1.262-v)-.70*Math.max(0,v-1.400);
     for(const [y0,o] of [[y,0],[y+h+s*.42,1]]){const pts=range(32,t=>{const i=Math.round(t*32);return [i*w/2,y0+((i+o)%2?h/2:-h/2)];}).filter(p=>inside(p[0],p[1]));if(pts.length>1)grid(g,pts.map(([x,v])=>[-.0026,.0026].map(k=>front(x,v+k,.028))),[.034,.035,.038],film);}
     for(let i=0;i<16;i++){const x=(i+.5)*w;if(inside(x,y+.013))grid(g,[y+h*.4,y+h*.62+s*.42].map(v=>[-.0024,.0024].map(k=>front(x+k,v,.028))),[.034,.035,.038],film,true);}}}
   else for(let j=0;j<(hi?6:3);j++){const y=1.180+j*(hi?.054:.110);line(front,[[0,y],[.500,y]],hi?.010:.016,coal,film,.024);}
   blob(front,[[-.02,1.288,1.392],[.480,1.288,1.392],[.512,1.306,1.374]],ink,film,.032,{n:close?10:5,across:3,r0:0,r1:.014,rim:far?null:[.006,coal,film,.034]});
   if(close)for(const [a,b] of [[.02,.150],[.170,.300]])blob(front,[[a,1.178,1.196],[b,1.178,1.196]],ink,film,.034,{n:6,across:2,r0:.008,r1:.008});
   // Lamps: a dark box running round the corner, an amber line on three sides of it, three white squares.
   blob(prow,[[.622,1.178,1.494],[.900,1.196,1.494],[.975,1.330,1.490],[1.040,1.440,1.482]],ink,gloss,.007,{n:close?14:6,across:4,r0:.010,r1:.010,rim:far?null:[.006,coal,film,.008]});
   line(prow,far?[[.650,1.474],[.985,1.466]]:[[.640,1.474],[.800,1.474],[.985,1.466],[.930,1.372],[.890,1.310],[.872,1.224],[.660,1.210]],.0085,amber,enamel,.013);
   if(!far)for(const [x,y,w,h] of !hi?[]:[[.748,1.424,.040,.024],[.762,1.340,.038,.032],[.756,1.262,.036,.020]])blob(prow,[[x-w,y-h,y+h],[x+w,y-h,y+h]],white,LENS,.016,{n:close?6:3,across:3,r0:.006,r1:.006});
   // Bumper: a heavy moulded beam standing off the nose, its lower edge stepping up towards the wheels.
   const low=u=>mix(.872,.955,smooth((u-.58)/.32)),ys=u=>smooth((1.30-u)/.10);
   const sec=pick([[1.132,-.02],[1.130,.040],[1.116,.066],[1.060,.072],[1.040,.060],[.960,.062],[.900,.056],[.872,.030],[.872,-.05]],0,1,3,6,7,8);
   grid(g,range(n,t=>{const u=mix(0,1.300,t),b=low(u);return sec.map(([y,l])=>prow(u,b+(y-.872)*(1.132-b)/.260,l>0?l*(.35+.65*ys(u)):l));}),ink,film,false);
   blob(front,[[-.02,.915,1.030],[.215,.915,1.030],[.238,.925,1.020]],deep,grille,.062,{n:8,across:3,r0:0,r1:.008,rim:far?null:[.010,ink,film,.072]});
   if(hero)for(let j=0;j<4;j++)grid(g,range(12,t=>{const i=Math.round(t*12);return [-.0022,.0022].map(k=>front(i*.0185,.930+j*.028+(i%2?.007:-.007)+k,.070));}),[.034,.035,.038],film);
   if(hi)blob(prow,[[.640,1.040,1.090],[.900,.990,1.096],[.985,1.010,1.090]],deep,gloss,.066,{n:10,across:3,r0:.010,r1:.014,rim:[.010,ink,film,.080]});
   beam(ctx,front,0,.520,far?2:close?8:4,pick([[.892,.0],[.890,.052],[.872,.062],[.812,.044],[.770,.010],[.768,-.06]],0,1,3,5),coal,film,u=>.4+.6*smooth((.53-u)/.05));
   // Tail: a black gate with a sunken bar for the name, tall lamps in the corner posts, a stepped bumper.
   if(far)blob(rear,[[-.02,1.075,1.600],[.785,1.075,1.600]],ink,film,.006,{n:3,across:2,r0:0,r1:.01});
   else{
    grid(g,range(close?10:5,t=>{const x=mix(0,.782,t);return [[1.072,.002],[1.076,.012],[1.270,.014],[1.284,.022],[1.300,.010],[1.430,.010],[1.446,.024],[1.470,.026],[1.560,.018],[1.618,.020],[1.634,.010],[1.640,-.012]].map(([y,l])=>rear(x,y,l));}),ink,film);
    blob(rear,[[-.02,1.302,1.428],[.690,1.302,1.428],[.726,1.330,1.428]],deep,film,.012,{n:close?12:6,across:3,r0:0,r1:.018,rim:[.007,coal,film,.024]});
    if(close)for(let i=0;i<11;i++){const x=i*.068;line((x,y,l)=>[x,y,dz(b1+.006)-l],[[x,1.150],[x,1.570]],.020,coal,film,.002);}
   }
   blob(stern,[[.826,1.168,1.490],[.945,1.168,1.492],[1.030,1.180,1.480]],lampRed,LIGHT,.010,{n:close?10:4,across:4,r0:.012,r1:.016,rim:far?null:[.007,shut,PAINT,.006]});
   if(hi){line(stern,[[.840,1.448],[.975,1.448],[.962,1.392],[.940,1.350],[.940,1.225],[1.010,1.210]],.0120,lampOrange,enamel,.016);blob(stern,[[.870,1.262,1.330],[.905,1.262,1.330]],white,LENS,.015,{n:4,across:2,r0:.004,r1:.004});}
   const rs=pick([[1.034,-.03],[1.032,.060],[1.016,.082],[.960,.088],[.920,.080],[.862,.066],[.852,.040],[.850,-.05]],0,1,3,5,7);
   grid(g,range(n,t=>{const u=mix(0,1.260,t),b=mix(.800,.862,smooth((u-.300)/.080));return rs.map(([y,l])=>stern(u,b+(y-.850)*(1.034-b)/.184,l>0?l*(.35+.65*smooth((1.27-u)/.06)):l));}),ink,film);
   if(close){blob(stern,[[-.02,.850,.965],[.115,.850,.965],[.128,.862,.955]],deep,film,.086,{n:5,across:2,r0:0,r1:.008,rim:[.007,coal,film,.092]});blob(stern,[[.165,.930,.980],[.200,.930,.980]],deep,gloss,.086,{n:4,across:2,r0:.012,r1:.012,rim:[.005,coal,film,.092]});}
   // Broad black flares round the openings.
   for(const a of [A,Z]){const m=far||!hi?6:hero?26:close?15:9,sec=pick([[.612,-.004],[.606,.028],[.588,.050],[.560,.058],[.530,.052],[.522,.040],[.518,-.040]],0,1,3,5,6),f=a===A?[.030,1.004]:[-.004,1.060];
    grid(g,range(m,t=>{const q=mix(f[0],f[1],t)*Math.PI,k=.45+.55*smooth(Math.min(t,1-t)/.10);return sec.map(([r,l])=>{const y=.800+r*Math.sin(q),d=Math.max(.015,a-r*Math.cos(q));const p=side(d,Math.max(.830,y),l>0?l*k:l);return [p[0],y,p[2]];});}),ink,resin,true);}
   // Steps along the sill: a black tray with three ribbed pads.
   if(far){box(1.000,.745,2.250,.120,.080,1.880,ink,film);return;}
   g.loft([[1.310,.50,.90],[1.345,.95,1],[1.420,1,1],[3.080,1,1],[3.155,.95,1],[3.190,.50,.90]].map(([d,k,h])=>({z:dz(d),x:1.000,w:.150*k,top:.796-.012*(1-h)*10,bot:.700,e:3.6})),{seg:close?14:8,sub:1,c:ink,m:film});
   if(close)for(const [a,b] of [[1.42,1.96],[2.00,2.54],[2.58,3.08]])for(let j=0;j<(hero?9:5);j++)grid(g,[-1,1].map(k=>[.955,1.045].map(x=>[x,.7985,dz(mix(a,b,(j+.5)/(hero?9:5))+k*.007)])),[.055,.056,.060],film,true);
   // Panel lines: bonnet, doors, the gap behind the cab.
   line(bonnet,[[.052,0],[.052,.400],[.060,.620],[.092,.760],...range(hi?8:3,t=>{const d=mix(.150,LID-.02,t);return [d,EDGE(d)+.005];}),[LID,.820],[LID+.004,0]],.0060,shut,seal,.003);
   const door1=[[1.408,1.590],[1.400,1.200],[1.418,.850],[1.440,.832],[2.566,.832],[2.580,.850],[2.580,1.612]],door2=[[2.596,1.612],[2.596,.850],[2.610,.832],[3.225,.832],[3.245,.850],[3.252,1.640]];
   if(hi)for(const q of [door1,door2])line(side,close?dense(q,.20):q,.0052,shut,seal,.004);
   line(side,close?dense([[3.334,.815],[3.334,1.640]],.12):[[3.334,.815],[3.334,1.640]],.0105,deep,seal,.004);line(bonnet,[[3.395,0],[3.395,.930]],.0100,deep,seal,.002);
   // Pressed line along the bed, the filler, handles, the vent behind the front wheel.
   blob(side,range(close?16:8,t=>{const a=t*Math.PI,h=.074*Math.sin(a);return [3.510-.074*Math.cos(a),1.392-h,1.392+h];}),ink,film,.009,{n:close?16:8,across:3,r0:0,r1:0});
   if(hi)line(side,range(18,t=>[3.510+.082*Math.cos(t*2*Math.PI),1.392+.082*Math.sin(t*2*Math.PI)]),.0055,shut,seal,.004);
   blob(side,[[2.345,1.432,1.448],[2.375,1.410,1.470],[2.500,1.410,1.470],[2.535,1.430,1.450]],ink,film,.012,{n:12,across:4,r0:.018,r1:.018,rim:[.006,shut,seal,.005]});
   if(hi)line(side,[[2.375,1.440],[2.505,1.440]],.0150,coal,film,.022);
   blob(side,[[1.085,1.545,1.572],[1.115,1.480,1.575],[1.200,1.430,1.560],[1.262,1.440,1.500]],ink,film,.012,{n:12,across:4,r0:.014,r1:.014,rim:[.007,shut,PAINT,.010]});
   if(close)for(const o of [0,.045,.090])line(side,[[1.112+o,1.545-o*.62],[1.140+o,1.485-o*.42]],.0090,coal,film,.022);
   // The black posts and frames of the side windows.
   const top=d=>rail(d)[1]-.094,sheet=(a,b,y0,y1,l=.007,c=ink,m=film)=>grid(g,range(close?4:1,u=>{const d=mix(a,b,u);return range(close?5:2,t=>P(d,mix(y0,y1(d),t),l));}),c,m);
   sheet(2.520,2.665,1.600,d=>top(d)+.012);
   if(close)for(const d of [2.565,2.620])line((d,y,l)=>P(d,y,l),[[d,1.640],[d,2.040]],.0060,deep,seal,.0085);
   grid(g,range(close?6:2,t=>{const d=mix(1.440,1.672,t),y=mix(1.602,1.818,t);return [1.592,mix(1.592,y,.5),y].map(v=>P(d,v,.0075));}),ink,film);
   if(hi){const frame=(pts,w)=>g.tube(pts.map(([d,y])=>P(d,y,.006)),w,.0080,{sides:4,c:ink,m:film,up:[1,0,0]});
    frame([[1.440,1.606],[1.676,1.600],[2.100,1.612],[2.530,1.630]],.0140);
    frame([...range(close?6:3,t=>{const d=mix(1.480,1.860,t);return [d,mix(1.640,2.012,t**.96)];}),[2.000,top(2.000)],[2.260,top(2.260)],[2.530,top(2.530)]],.0140);
    frame([[2.655,1.648],[3.070,1.660],[3.125,1.675],[3.156,1.720],[3.160,1.850],[3.148,1.960],[3.120,2.030],[3.070,top(3.070)-.004],[2.860,top(2.860)],[2.655,top(2.655)]],.0160);}
   // The stub of the mirror on the corner of the glass.
   g.loft([[-.030,.50],[-.016,.90],[.010,1],[.026,.90]].map(([v,k])=>({z:dz(1.610+v),x:1.030,w:.110*k,top:1.690+.052*k,bot:1.690-.052*k,e:3.4})),{seg:close?14:8,sub:close?2:1,c:ink,m:film});
   // Bonnet: a black panel to each side, slatted outlets in the middle and beside it.
   grid(g,range(hero?16:close?9:4,t=>{const d=mix(.075,1.100,t);return range(close?5:2,u=>{const a=mix(.372,.425,t),b=mix(.640,.560,t);return bonnet(d,mix(a,b,u),.0042);});}),ink,film,true);
   blob((x,d,l)=>bonnet(d,x,l),[[-.02,.700,.945],[.215,.700,.945],[.255,.740,.945]],ink,film,.0050,{n:close?8:4,across:4,r0:0,r1:.010,rim:[.006,shut,seal,.004]});
   if(hi)for(let j=0;j<(close?5:3);j++){const d=.735+j*(close?.044:.080);grid(g,range(close?5:2,u=>[[-.012,.006],[.002,.022],[.014,.006]].map(([k,l])=>bonnet(d+k,.205*u,l))),coal,film,true);}
   if(close)for(let j=0;j<5;j++){const d=.560+j*.040;grid(g,range(3,u=>[[-.010,.004],[.002,.017],[.012,.004]].map(([k,l])=>bonnet(d+k,mix(.455,.565,u),l))),coal,film,true);}
   if(close)for(let j=0;j<7;j++){const x=.060+j*.110;grid(g,[-1,1].map(k=>[1.170,1.196].map(d=>bonnet(d,x+k*.028,.005))),deep,seal,true);}
   // Roof: the raised black panel of the sunroof, a rib to each side.
   grid(g,(close?[.100,.112,.18,.26,.34,.352]:[.112,.340]).map((t,i,a)=>[0,.22,.44,.60,.615].map((u,k)=>{const q=screen(1,t,u);return [q[0],q[1]+((i===0||i===a.length-1||k===4)&&close?.002:.010),q[2]];})),ink,gloss,true);
   // Springs in red, dampers beside them.
   for(const a of [A,Z]){if(hi){const m=hero?26:close?11:8;rod(range(m,t=>{const q=t*2*Math.PI*(close?3.5:2);return [.600+.066*Math.cos(q),mix(.560,.880,t),a+(a===A?.02:.16)+.066*Math.sin(q)];}),.0135,[.62,.020,.016],enamel,hero?5:4);rod([[.600,.540,a+(a===A?.02:.16)],[.600,.900,a+(a===A?.02:.16)]],.030,[.60,.61,.62],C(.30,.80,.20),close?10:6);}}
   // Exhausts: one stout pipe to each side under the bumper.
   drum([.700,.782,5.030],'z',[[.056,-.34],[.058,.030],[.066,.036],[.066,.060],[.058,.064],[.052,.052],[.050,-.05]],coal,film,hero?22:close?14:7);if(hi)drum([.700,.782,5.030],'z',[[.052,-.01],[.0005,-.012]],black,grille,10);
  });
  if(hi){letters(g,(x,y,l)=>front(-x,y,l),'DUNE',0,1.340,.860,.072,[.095,.097,.102],film,{lift:.042,pen:.24,gap:1.30});
   letters(g,(x,y,l)=>rear(x,y,l),'DUNE',0,1.366,1.160,.082,[.085,.087,.092],film,{lift:.024,pen:.24,gap:1.30,flip:true});
   if(hero)letters(g,(x,y,l)=>rear(x,y,l),'SANDFOX',.600,1.215,.300,.044,[.74,.75,.76],satin,{lift:.017,pen:.20,flip:true});
   // The name in pale letters along the top of the windscreen.
   if(close)letters(g,(x,y,l)=>{const q=screen(0,.885+y/.90,-x/.75);return [q[0],q[1]+l*.8,q[2]-l*.6];},'SANDFOX',0,0,1.020,.125,[.80,.60,.34],satin,{lift:.007,pen:.24,gap:1.32});}
  // ---- the open bed: ribbed floor and walls, a wheel box to each side ----
  const edge=d=>bonnet(d,bw)[2]-dz(0),d0=edge(b0)+.004,d1=edge(b1)-.004,wall=[ink,film],lip=1.6425;
  twin(()=>{
   const m=far||!hi?1:close?13:7;
   if(m<2)grid(g,[d0,d1].map(d=>[[0,bf,dz(d)],[bw-.004,bf,dz(d)]]),...wall);
   else{const xs=[];for(let j=0;j<m;j++){const a=j/m*(bw-.004),w=(bw-.004)/m;xs.push([a,j%2?.012:0],[a+w*.80,j%2?.012:0]);}xs.push([bw-.004,0]);grid(g,[d0,d1].map(d=>xs.map(([x,h])=>[x,bf+h,dz(d)])),...wall);}
   grid(g,range(far?1:hi?6:2,t=>{const d=mix(d0,d1,t),y=bonnet(d,bw)[1];return [[bw-.020,bf,dz(d)],[bw-.018,1.610,dz(d)],[bw+.004,y+.004,dz(d)]];}),...wall);
   grid(g,range(far?1:close?8:3,t=>{const d=mix(d0-.030,d1+.050,t);return [.848,.862,.930,.944].map((x,i)=>bonnet(d,x,i===1||i===2?.012:.001));}),...wall,true);
   grid(g,[0,bw].map(x=>[[x,bf,dz(d0)],[x,1.655,dz(d0)]]),...wall);
   if(far)return;
   if(close)for(let j=0;j<9;j++){const x=.050+j*.092;grid(g,[-1,-.6,.6,1].map((k,i)=>[bf+.04,1.600].map(y=>[x+k*.024,y,dz(d0+(i===1||i===2?.016:.001))])),...wall);}
   if(close)for(let j=0;j<11;j++){const d=d0+.10+j*.135;if(Math.abs(d-Z)>.44)grid(g,[-1,-.6,.6,1].map((k,i)=>[bf+.04,1.590].map(y=>[bw-.020-(i===1||i===2?.014:.001),y,dz(d+k*.030)])),...wall,true);}
   const R=.430,N=hero?20:close?12:7,arch=(r,x)=>range(N,t=>{const a=Math.PI*t;return [x,bf+.002+Math.sin(a)**.75*r*.62,dz(Z-Math.cos(a)*r)];});
   const rows=[arch(R,bw),arch(R,.640),arch(R-.014,.606),arch(R-.050,.590)];grid(g,rows,...wall,true);grid(g,[rows[3],rows[3].map(([x,,z])=>[x-.002,bf+.002,z])],...wall);
  });
  grid(g,range(3,u=>[bf-.02,1.640].map(y=>[mix(-.786,.786,u),y,dz(d1)])),...wall);
  if(far)return;
  // ---- underneath: rails, arms, a live rear axle, shafts and the transfer box ----
  const y=G.rF;
  twin(()=>{
   rod([[.42,.800,.10],[.42,.780,A+.5],[.44,.740,1.60],[.44,.740,Z-.80],[.46,.850,Z-.30],[.46,.880,5.00]],.044,ink,satin,close?8:4);
   if(hi)grid(g,range(close?10:4,t=>{const d=mix(Z-.62,Z+.62,t),h=y+.050+.170*(2*t-1)**2;return [[.485,h],[.560,h],[.560,h-.036],[.485,h-.036],[.485,h]].map(([x,v])=>[x,v,dz(d)]);}),coal,satin);
   rod([[.36,.620,A-.18],[.74,y-.070,A],[.36,.620,A+.22]],.026,ink,satin,close?8:4);rod([[.42,.850,A-.10],[.72,y+.150,A],[.42,.850,A+.14]],.020,ink,satin,close?8:4);
  });
  rod([[-.76,y,A],[.76,y,A]],.030,coal,satin,close?10:5);rod([[-.76,y,Z],[.76,y,Z]],.052,ink,satin,close?12:6);
  if(hi){box(0,y+.02,A,.30,.18,.24,ink,satin);drum([0,y,Z],'z',[[.0005,-.17],[.090,-.15],[.146,-.06],[.156,.02],[.110,.10],[.0005,.13]],ink,satin,hero?20:close?12:7);box(0,.700,2.20,.38,.18,.62,ink,satin);
   rod([[-.12,y+.03,A+.12],[-.10,.680,1.95]],.030,ink,satin,8);rod([[0,y+.02,Z-.15],[0,.680,2.45]],.036,ink,satin,8);
   // the skid plate under the nose
   grid(g,range(5,t=>{const d=mix(.050,.620,t);return [-.36,.36].map(x=>[x,mix(.800,.640,smooth(t*1.3)),dz(d)]);}),[.20,.205,.21],satin,true);}
  // ---- the clamped rings, their bolts, the blocks of the tread ----
  for(const k of [0,1])hoop(ctx,k,[[.262,-.012],[.268,.004],[.276,.009],[.306,.009],[.314,.001]],ring,bright,hero?34:close?16:10);
  if(close)for(const k of [0,1])for(const s of [-1,1])turning(ctx,k,s,()=>{const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=s*(k?G.trackR:G.trackF)/2,h=(k?G.wR:G.wF)/2,N=hero?13:0;
   for(let j=0;j<N;j++){const at=(a,x)=>(u,v,w)=>{const c=Math.cos(a),e=Math.sin(a),v1=(R-.014+w)*c-u*e,l=(R-.014+w)*e+u*c;return [X+x+v,R+v1,z+l];};
    for(const q of [-1,1])block(g,at(j*2*Math.PI/N+(q>0?.20:0),q*(h-.040)),.105,.080,.016);
    block(g,at(j*2*Math.PI/N+.10,(j%2?1:-1)*.036),.110,.068,.016);
    // lugs down the shoulder
    {const a=(j+.5)*2*Math.PI/N,c=Math.cos(a),e=Math.sin(a);block(g,(u,v,w)=>{const r=R-.050+v,y=r*c-u*e,l=r*e+u*c;return [X+s*(h-.010+w),R+y,z+l];},.070,.062,.012);}}
   const M=hero?20:8;for(let j=0;j<M;j++){const a=(j+.5)*2*Math.PI/M;stud(g,(x,v,l)=>[X+s*(h+.009+l),R+.291*Math.cos(a)+x,z+.291*Math.sin(a)+v],0,0,.0088,[.95,.40,.08],METAL,hero?5:4);}});
 },
 };
}

const tone=(c,k)=>c.map(v=>v*k+.001);

export function openers21b(kit,{lid,tools,moving,each,carve}){
 const {C,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),film=C(.50,.04,.20),gloss=C(.18,.05,.85),cast=C(.36,.75,.1),alloy=[.42,.43,.45],ink=[.012,.013,.014],coal=[.024,.025,.027],silver=C(.30,.88,.20);
 return {
 // The bonnet turns up at the scuttle over a twin-turbocharged V6 in a black bay, the tailgate comes down.
 raptor(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,1.660,LID],gate=[7,0,GATE,5.090],body=tone(paint,.55);
  carve(ctx,[
   {pick:([x,y,d],t)=>t>=parts.features&&d>4.985&&Math.abs(x)<.800&&y>GATE&&y<1.70,hinge:gate},
   {pick:([x,y,d],t)=>t<parts.cabin&&d>4.96&&y>.99&&Math.abs(x)<.90,cut:[[1,0,0,.792],[-1,0,0,.792],[0,-1,0,-GATE],[0,0,-1,-5.010]],hinge:gate},
  ],kit);
  moving(ctx,gate,()=>{pair(g,()=>grid(g,[1.078,1.636].map(y=>[5.022,5.108].map(d=>[.7915,y,dz(d)])),ink,film));grid(g,[5.022,5.108].map(d=>range(3,u=>[mix(-.791,.791,u),1.6475,dz(d)])),ink,film,true);});
  pair(g,()=>grid(g,[1.060,1.640].map(y=>[5.016,5.108].map(d=>[.7940,y,dz(d)])),ink,film,true));grid(g,[4.990,5.108].map(d=>range(3,u=>[mix(-.795,.795,u),GATE-.004,dz(d)])),ink,film,true);
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.052,0],[.052,.400],[.060,.620],[.092,.760]]),...range(7,t=>{const d=mix(.150,LID-.02,t);return [EDGE(d)+.004,d];}),[.820,LID],[0,LID+.004]],hinge,floor:.86,narrow:.76,from:.130,lining:[tone(paint,.60),PAINT],
   ribs:[[.024,[[.05,.18],[.56,.20],[.68,.32],[.74,.96],[.62,1.04],[.05,1.05]]],[.020,[[.10,.26],[.62,.94]]],[.020,[[.10,.94],[.62,.28]]]]});
  moving(ctx,hinge,()=>pair(g,()=>box(.560,1.600,1.060,.060,.09,.13,paint,PAINT)));
  // Bulkhead and inner wings, the towers of the dampers, a brace between them.
  grid(g,range(4,u=>[.88,1.620].map(y=>[mix(-.78,.78,u),y,dz(1.122)])),ink,film);
  pair(g,()=>{
   grid(g,range(8,t=>{const d=mix(.150,1.110,t),y=ctx.bonnet(d,.78)[1]-.060;return [[.776,y],[.730,y-.014],[.690,y-.130],[.660,.900]].map(([x,v])=>[x,v,dz(d)]);}),ink,film,true);
   form(.600,[[.560,.14,.92,1.400],[.600,.21,.92,1.470],[.860,.21,.92,1.490],[.910,.14,.92,1.430]],ink,film,{e:3,seg:14});drum([.590,1.480,.730],'y',[[.050,0],[.050,.012],[.020,.016],[.013,.032],[.0005,.034]],steel,METAL,18);each(3,0,2*Math.PI*2/3,a=>drum([.590+.036*Math.cos(a),1.490,.730+.036*Math.sin(a)],'y',[[.007,0],[.007,.014],[.0005,.015]],alloy,METAL,6));
  });
  // Coolers behind the grille, the shroud over them.
  box(0,1.250,.185,1.06,.40,.055,ink,grille);form(0,[[.135,1.12,1.452,1.482],[.155,1.18,1.448,1.492],[.255,1.18,1.448,1.500],[.280,1.12,1.452,1.488]],ink,film,{e:5,seg:14});each(7,-.42,.42,x=>box(x,1.497,.205,.050,.006,.070,coal,satin));cap(.330,1.506,.235,.028,ink);
  // Heads and covers, the plenum with six runners, the throttle at its front.
  box(0,1.120,.700,.46,.30,.56,dark,cast);
  pair(g,()=>{form(.260,[[.470,.13,1.180,1.330],[.492,.17,1.170,1.352],[.930,.17,1.170,1.364],[.952,.13,1.180,1.344]],ink,film,{e:3.6,seg:14});each(3,.560,.860,d=>{box(.268,1.372,d,.060,.030,.080,coal,satin);pipe([[.268,1.390,d],[.310,1.398,d+.03],[.350,1.330,d+.05]],.0075,ink,rubber,6);});each(5,.510,.910,d=>drum([.330,1.345,d],'y',[[.008,0],[.008,.012],[.0005,.013]],steel,METAL,6));});
  form(0,[[.500,.24,1.340,1.430],[.525,.30,1.330,1.462],[.900,.30,1.330,1.476],[.925,.24,1.340,1.446]],coal,satin,{e:4,seg:14});each(6,.555,.875,d=>box(0,1.474+(d-.7)*.03,d,.230,.012,.026,ink,gloss));
  pair(g,()=>each(3,.590,.850,d=>pipe([[.130,1.420,d],[.190,1.410,d],[.235,1.340,d]],.034,coal,satin,10)));
  drum([0,1.395,.470],'z',[[.062,-.06],[.066,-.05],[.066,.03]],alloy,silver,20);box(.090,1.400,.455,.050,.060,.050,ink,gloss);
  // Boost pipes from the coolers up to the throttle, a turbocharger low at each side.
  pipe([[0,1.395,.420],[0,1.400,.350],[.160,1.390,.330],[.420,1.350,.350],[.480,1.240,.320]],.046,ink,rubber,16);pipe([[-.330,1.120,.480],[-.440,1.260,.400],[-.400,1.350,.340],[-.300,1.260,.250]],.040,alloy,silver,14);
  for(const [x,y,d] of [[.140,1.392,.330],[.440,1.340,.350],[-.420,1.330,.355]])drum([x,y,d],'x',[[.050,-.010],[.050,.010]],steel,METAL,16);
  pair(g,()=>{drum([.440,1.120,.560],'z',[[.0005,-.070],[.050,-.068],[.086,-.030],[.092,.010],[.070,.050],[.050,.060],[.050,.120]],[.36,.34,.32],cast,20);});
  // Air box with its duct, battery, fuse box, bottles, servo.
  form(-.530,[[.250,.26,1.180,1.420],[.275,.31,1.170,1.446],[.500,.31,1.170,1.462],[.525,.26,1.180,1.440]],ink,film,{e:4.6,seg:14});each(4,.310,.470,d=>box(-.530,1.460,d,.240,.012,.016,coal,satin));pipe([[-.400,1.360,.520],[-.330,1.340,.600],[-.360,1.200,.600]],.044,ink,rubber,12);
  box(.560,1.330,.400,.22,.200,.24,ink,film);box(.560,1.435,.400,.225,.018,.245,coal,satin);for(const d of [.320,.480])cap(.610,1.446,d,.014,d<.4?red:black,enamel);
  form(.560,[[.940,.20,1.260,1.460],[.955,.24,1.250,1.478],[1.080,.24,1.250,1.484],[1.095,.20,1.260,1.468]],ink,film,{e:5,seg:14});
  form(-.560,[[.930,.13,1.260,1.440],[.950,.16,1.250,1.462],[1.060,.16,1.250,1.466],[1.080,.13,1.260,1.446]],[.62,.63,.62],satin,{e:3,seg:14});cap(-.560,1.470,1.005,.030,ink);
  drum([-.360,1.450,1.070],'z',[[.105,-.06],[.112,0],[.105,.04]],ink,gloss,24);pipe([[-.360,1.450,1.010],[-.360,1.450,.930]],.026,alloy,METAL,10);form(-.360,[[.900,.05,1.480,1.530],[.912,.07,1.475,1.540],[1.000,.07,1.475,1.540],[1.012,.05,1.480,1.530]],[.62,.63,.62],satin,{e:3,seg:10});
  rod([[-.560,1.505,.780],[0,1.535,.960],[.560,1.505,.780]],.016,ink,gloss,6);
  for(const o of [0,.030])pipe([[.180+o,1.500,1.110],[.200+o,1.490,.980],[.360+o,1.420,.900]],.012,ink,rubber,9);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES21B,wheels:WHEELS21B,features:features21b,openers:openers21b};
