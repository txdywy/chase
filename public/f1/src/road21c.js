// A 1944 quarter-ton four-by-four built up as a rock crawler, one of the 2021 Red Line Club releases: a bare
// tub on long springs over live axles, a tube cage, a windscreen that folds forward onto the bonnet. From the
// maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,bent} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A height read off the side view: [distance from the grille, height] corners joined by straight lines.
const table=rows=>d=>{let k=1;while(k<rows.length-1&&d>rows[k][0])k++;const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));};

// The tub: its upper edge with the cut-out for the door, its lower one with the opening for the rear wheel, half its width.
const TOP=[[.790,1.440],[.982,1.424],[1.060,1.410],[1.090,1.360],[1.118,1.270],[1.150,1.195],[1.205,1.146],[1.270,1.134],[1.480,1.134],[1.560,1.160],[1.632,1.232],[1.690,1.318],[1.740,1.375],[1.800,1.402],[1.860,1.408],[2.717,1.408]];
const FOOT=[[.790,1.284],[.920,.892],[.990,.846],[1.755,.846],[1.763,.950],[1.800,1.040],[1.855,1.125],[1.950,1.210],[2.070,1.262],[2.180,1.272],[2.290,1.258],[2.400,1.200],[2.500,1.095],[2.570,1.000],[2.600,.970],[2.717,.970]];
const top=table(TOP),foot=table(FOOT),HALF=.700,TAIL=2.717;
const half=d=>d<1.02?mix(.520,.660,smooth((d-.76)/.26)):mix(.660,HALF,smooth((d-1.02)/.30));
// The windscreen's foot and head [distance, height], and the line it folds about.
const SILL=[1.012,1.436],HEAD=[1.222,2.014],FOLD=[1.000,1.452];

export const SHAPES21C={
 mb44:{
  // (the skin of the shared body is dropped again in features21c: every panel of this one is its own)
  front:.193,length:TAIL,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.62,
  shoulder:[.050,.045],sill:.850,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,1.440,1.430,.430],[.80,1.450,1.430,.520],[1.05,1.420,1.410,.660],[1.30,1.410,1.408,.700],[2.717,1.408,1.408,.700]],
  nose:[[1.00,.01],[1.20,0],[1.40,.004]],tail:[[.96,.01],[1.15,0],[1.40,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[SILL[0],.50],top:[HEAD[0],.50,HEAD[1]],bow:0,bare:true},a:1.012,b:1.260,c:2.10,d:2.62,base:.660,roof:.600,door:1.60,quarter:2.10,frit:.5},
  seat:1.80,trimming:['#b9722a','#17181a'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.850),floor:()=>.860,
 },
};

export const WHEELS21C={
 // a deep black disc with five broad slots and a bright hub
 mb44:{matt:true,unpolished:true,count:5,lip:.030,holes:[.166,.0330,1.90],caliper:'#33363a',dish:.045,cap:'#d6d9dc'},
};

export function features21c(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,RUBBER,black,dark,grey,steel,red,glass,rubber,enamel,grille,seal,tint,lin}=kit;
 // (here `flip` turns a panel over whose rows run the other way)
 const grid=(g,rows,c,m,flip)=>kit.grid(g,rows,c,m,!flip);
 const {shop,letters,stud,spin,turned}=clubTools(kit),{turning,branded,coil,block}=parts26(kit);
 const satin=C(.42,.1,.35),film=C(.50,.04,.20),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plate=C(.24,.88,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.020,.021,.023],pad=[.030,.032,.035],tan=[.50,.235,.050],wood=[.62,.42,.20],scarlet=[.56,.014,.012],amber=[.95,.26,.015],clear=[.80,.82,.84],chrome=[steel,CHROME],bright=[[.74,.74,.72],plate];
 return {
 mb44(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx);
  undress(g);
  // (the treads are drawn on below, so the tyre under them is a little smaller)
  if(close)for(let k=0;k<g.n;k++){const o=k*17,rear=g.v[o+16]<1.9,y=g.v[o+1]-(rear?G.rR:G.rF),z=g.v[o+2]-(rear?G.zr:G.zf),q=Math.hypot(y,z),m=(rear?G.rR:G.rF)-.026;if(q>m){g.v[o+1]+=y*(m/q-1);g.v[o+2]+=z*(m/q-1);}}
  const A=S.front,Z=A+G.WB,yA=G.rF,n=hero?3:close?2:1,shade=tint(paint,.55),P=[paint,PAINT];
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:6,sub:close?2:1,c,m});
  const pipe=(pts,r,c,m,sides,round=.09)=>rod(far?pts:bent(pts,round,close?4:2),r,c,m,sides);
  const sheet=(rows,c,m,flip)=>grid(g,rows,c,m,flip);
  // A flat bar or panel between two corners in a plane, given a thickness: at(u, v, lift).
  const slab=(at,u0,u1,v0,v1,h,c,m,k=1)=>{const e=Math.min(.006,h*.4,(u1-u0)*.3,(v1-v0)*.3);
   grid(g,range(k,t=>{const u=mix(u0,u1,t);return [[v0,0],[v0,h-e],[v0+e,h],...(k>1?[[(v0+v1)/2,h]]:[]),[v1-e,h],[v1,h-e],[v1,0]].map(([v,l])=>at(u,v,l));}),c,m);
   for(const [u,s] of [[u0,1],[u1,-1]])grid(g,[[at(u,v0,0),at(u,v1,0)],[at(u,v0,h-e),at(u,v1,h-e)],[at(u+s*e,v0+e,h),at(u+s*e,v1-e,h)]],c,m,s>0);};
  // ---- the bonnet, its sides and the scuttle ----
  const W=d=>mix(.432,.520,unit(d/.80)),H=d=>1.486-.030*(1-smooth(d/.035))-.006*unit(d/.82);
  const lid=(d,l=0)=>{const w=W(d)+l,h=H(d)+l;return [[0,h+.006],[w*.45,h+.004],[w-.085,h-.008],[w-.045,h-.020],[w-.016,h-.045],[w-.003,h-.082],[w,1.360],[w,1.300]].map(([x,y])=>[x,y,dz(d)]);};
  twin(()=>{
   sheet([0,.010,.035,...(hi?[.12,.32,.55]:[]),.775,.822,.828].map((d,i,a)=>i===a.length-1?lid(d,-.012):lid(d)),...P,true);
   if(hi){grid(g,range(close?10:4,t=>{const d=mix(.018,.815,t);return [-.0025,.0025].map(o=>{const q=W(d);return [q+.0012,1.396+o,dz(d)];});}),tint(paint,.12),seal,true);
    grid(g,[.826,.842].map(d=>lid(Math.min(.82,d)).map(p=>[p[0]*.985,p[1]-.010,dz(d)])),deep,seal,true);}
   // scuttle: out from the bonnet to the full width of the tub
   sheet([.836,.880,.940,.985,1.010].map(d=>{const w=half(d);return [[0,1.470-.05*smooth((d-.84)/.17)],[w*.5,1.468-.05*smooth((d-.84)/.17)],[w-.070,1.455-.04*smooth((d-.84)/.17)],[w-.022,1.440-.024*smooth((d-.84)/.17)],[w,top(Math.max(.79,d))-.026]].map(([x,y])=>[x,y,dz(d)]);}),...P,true);
   // latches, and the two rests the windscreen folds onto
   if(hi){drum([W(.150)+.004,1.372,.128],'x',[[.0005,.026],[.022,.024],[.026,.012],[.018,.004],[.018,-.01]],ink,gloss,close?14:7);box(W(.150)+.010,1.330,.128,.020,.050,.018,ink,satin);}
   form(.262,[[.232,.150,1.478,1.500],[.250,.200,1.478,1.538],[.262,.210,1.478,1.546],[.352,.210,1.478,1.546],[.366,.200,1.478,1.538],[.384,.150,1.478,1.500]],...P,{e:5});
   if(close)form(.262,[[.255,.150,1.540,1.552],[.262,.160,1.540,1.556],[.350,.160,1.540,1.556],[.358,.150,1.540,1.552]],shade,PAINT,{e:5,seg:10});
   if(hi)for(const x of [.06,.40])grid(g,range(close?6:2,t=>{const d=mix(.06,.80,t);return [[-.006,.004],[0,.012],[.006,.004]].map(([o,l])=>[x+o,H(d)+.004+l-(x>.3?.012:0),dz(d)]);}),...P,true);
   // ---- the grille: nine slots between flat bars, a lamp and a marker to each side ----
   const E=y=>mix(.378,.432,unit((y-1.02)/.40)),F=(x,y,l)=>[x,y,dz(-.004)-l];
   grid(g,[1.030,1.440].map(y=>[0,E(y)-.02].map(x=>[x,y,dz(.030)])),deep,grille);
   for(let j=0;j<(far?0:5);j++){const x=j*.0625+.03125,w=.0150;if(j<4)grid(g,[[-w,-.030],[-w,.004],[-w*.5,.010],[w*.5,.010],[w,.004],[w,-.030]].map(([o,l])=>[1.060,1.424].map(y=>F(x+o,y,l))),...P);}
   grid(g,[[1.018,-.03],[1.018,.006],[1.026,.011],[1.066,.011],[1.074,.004],[1.076,-.03]].map(([y,l])=>[0,.150,.300].map(x=>F(x,y,l))),...P,true);
   grid(g,[[1.412,-.03],[1.414,.004],[1.420,.011],[1.444,.011],[1.462,.004],[1.474,-.02]].map(([y,l])=>[0,.200,.300,.360].map(x=>F(x,y,l))),...P,true);
   grid(g,(close?[1.018,1.030,1.120,1.210,1.300,1.390,1.440,1.470]:[1.018,1.200,1.440,1.470]).map(y=>{const e=E(y)-(y>1.45?.012:0),q=y<1.02||y>1.46?.006:.011;return [[.266,-.03],[.267,.004],[.274,q],[e-.014,q],[e-.003,.002],[e,-.03],[e,-.09]].map(([x,l])=>F(x,y,l));}),...P,true);
   const lampAt=(x,y,r,rim,c,m,l=.012)=>{const at=turned(F(x,y,l),[0,0,-1]),k=close?(hero?28:18):hi?10:6;if(rim)spin(g,at,[[r*1.30,-.006],[r*1.28,.008],[r*1.06,.012],[r,.004]],k,...rim);spin(g,at,[[r,.004],[r*.80,.012],[r*.40,.018],[.0005,.020]],k,c,m);};
   lampAt(.344,1.334,.047,far?null:P,clear,LENS);lampAt(.334,1.204,.034,far?null:bright,amber,enamel);
   // ---- black wings: a flat shelf over the wheel, a leg down to the sill, a step along it ----
   const path=[[-.012,1.255,.030],[-.008,1.285,.018],[.020,1.306,0],[.660,1.306,0],[.700,1.292,0],[.905,.918,0],[.945,.884,0],[1.000,.872,0],[1.190,.870,0]],pts=far?path.filter((_,i)=>i!==1&&i!==4&&i!==6):path;
   grid(g,pts.map(([d,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nd=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,out=mix(.672,.752,smooth((d-.66)/.26)),cut=i<2?.050:0;
     return [[Math.min(.40+.24*smooth((d-.66)/.30),.66),0],[out-.045-cut,.002],[out-.018-cut,-.004],[out-.004-cut,-.018],[out-cut,-.036],[out-.006-cut,-.058],[out-.022-cut,-.058],[out-.030-cut,-.034]].map(([x,o])=>[x,y+ny*o,dz(d+nd*o*(i<2?.25:1))]);}),ink,film,true);
   // the black panel under the bonnet that closes the wheel well, the toe board behind it
   sheet([.030,.44,.80].map(d=>[[W(d)-.012,1.310],[.275,1.296],[.270,.930]].map(([x,y])=>[x,y,dz(d)])),coal,film,true);
   sheet([1.300,1.080,.846].map((y,i)=>[0,.40,.640].map(x=>[x,y,dz([.800,.880,.960][i])])),coal,film,true);
   sheet([.030,.500,.900].map(d=>[0,.300].map(x=>[x,.930,dz(d)])),coal,film);
   // ---- the tub: outer skin, a rolled edge with rivets along it, an inner skin, the tail panel ----
   const D=[...new Set([...TOP.map(r=>r[0]),...FOOT.map(r=>r[0]),...(close?[1.55,1.92,2.01,2.12,2.24,2.35,2.45]:[])])].sort((a,b)=>a-b).filter((d,i,a)=>far?!(i%3)||i===a.length-1||i===0:hi||!(i%2)||i===a.length-1);
   sheet(D.map(d=>{const x=half(d)-(d>2.70?.012:0),y0=foot(d),y1=top(d);return [y0,mix(y0,y1,.33),mix(y0,y1,.66),y1-.010].map(y=>[x,y,dz(d)]);}),...P,false);
   const lip=(rows,f)=>grid(g,rows.map(d=>f(d)),...P,true);
   lip(D,d=>{const x=half(d)-(d>2.70?.012:0),y=top(d);return [[x-.030,y-.02],[x-.030,y],[x-.022,y+.007],[x+.004,y+.007],[x+.010,y],[x+.009,y-.012],[x,y-.016]].map(([a,b])=>[a,b,dz(d)]);});
   sheet(D.filter(d=>d>=1.03).map(d=>{const x=half(d)-.030;return [Math.max(.880,Math.min(foot(d),1.0)),top(d)-.004].map(y=>[x,y,dz(d)]);}),shade,PAINT,true);
   if(close){const row=[...range(3,t=>mix(1.27,1.48,t)),...range(9,t=>mix(1.84,2.68,t))];for(const d of row)stud(g,(u,v,l)=>[half(d)+.010+l,top(d)-.004+v,dz(d)+u],0,0,.0085,...P,hero?7:5);}
   // rolled edge of the opening for the wheel
   if(hi)grid(g,FOOT.slice(3,15).map(([d,y])=>[[.700,y],[.708,y+.004],[.706,y+.018],[.699,y+.022]].map(([x,v])=>[x,v,dz(d+(v-y)*(d<2.15?-.6:.6))])),...P,false);
   // the well over the rear wheel and the box above it inside the tub
   sheet(FOOT.slice(3,14).map(([d,y])=>[[.698,y+.004],[.270,y+.004]].map(([x,v])=>[x,v,dz(d)])),coal,film,true);
   sheet([1.755,2.690].map(d=>[.86,1.290].map(y=>[.272,y,dz(d)])),coal,film);sheet([1.755,2.690].map(d=>[[.268,.94],[.268,1.290],[.430,1.292]].map(([x,y])=>[x,y,dz(d)])),coal,film,true);
   form(.545,[[1.780,.24,1.27,1.340],[1.800,.250,1.27,1.366],[2.660,.250,1.27,1.366],[2.690,.24,1.27,1.340]],...P,{e:9,seg:12});
   form(.440,[[2.120,.19,1.360,1.486],[2.134,.225,1.360,1.504],[2.150,.235,1.360,1.512],[2.300,.235,1.360,1.512],[2.316,.225,1.360,1.504],[2.330,.19,1.360,1.486]],...P,{e:5.5});
   // floor, tail panel with rounded corners, a bead round it
   sheet([1.000,1.400,1.760].map(d=>[0,.300,.662].map(x=>[x,.900,dz(d)])),coal,film);sheet([1.760,2.690].map(d=>[0,.268].map(x=>[x,.960,dz(d)])),coal,film);
   const back=y=>[[0,0],[.30,0],[.620,0],[.655,-.003],[.679,-.013],[.688,-.030]].map(([x,o])=>[x,y,dz(TAIL+.010+o)]);
   sheet([.966,1.060,1.150,1.300,1.404,1.414].map((y,i)=>i===5?back(y).map(p=>[p[0]*.995,p[1],p[2]-.010]):back(y)),...P,false);
   sheet([.980,1.400].map(y=>[0,.40,.66].map(x=>[x,y,dz(TAIL-.026)])),shade,PAINT,true);
   sheet([TAIL-.026,TAIL].map(d=>[0,.40,.672].map(x=>[x,1.414,dz(d)])),...P,true);
   sheet([.966,1.060].map(y=>[0,.1].map(x=>[x,.966,dz(TAIL+.01-(y-.966))])),...P,true);
   if(hi){grid(g,range(close?6:3,t=>[[-.004,.011],[.004,.019],[.012,.011]].map(([o,l])=>[mix(0,.648,t),1.386+o,dz(TAIL+l-.001)])),...P,true);
    for(const x of [.560])drum([x,1.300,TAIL+.012],'z',[[.030,-.006],[.032,.010],[.026,.016],[.0005,.018]],scarlet,LIGHT,close?16:8);}
   else drum([.560,1.300,TAIL+.012],'z',[[.030,0],[.0005,.014]],scarlet,LIGHT,6);
   // ---- the cage: a hoop behind the seats, a lower one at the dash, bars between them, two stays to the tail ----
   const T=.031,tube=(p,r=T)=>pipe(p,r,pad,film,hero?12:close?8:hi?5:4,.13);
   tube([[.585,1.36,2.075],[.590,2.076,2.092],[0,2.076,2.092]]);
   tube([[.560,1.120,1.160],[.560,1.560,1.150],[.515,1.988,1.300],[0,1.988,1.300]],.028);
   tube([[.345,1.998,1.310],[.355,2.076,2.080]],.027);
   tube([[.262,2.076,2.110],[.270,2.006,2.340],[.315,1.556,2.592],[.315,1.380,2.592]],.028);
   if(hi)for(const [x,y,d] of [[.585,1.404,2.075],[.315,1.400,2.592]])box(x,y,d,.105,.022,.105,coal,satin);
   // ---- two buckets with a dark harness ----
   const s=.300;
   form(s,[[1.420,.40,1.060,1.200],[1.450,.455,1.040,1.262],[1.600,.465,1.040,1.290],[1.780,.465,1.040,1.320],[1.850,.44,1.060,1.330]],tan,hide,{e:3.6,seg:20});
   form(s,[[1.800,.40,1.120,1.420],[1.838,.450,1.100,1.620],[1.885,.468,1.100,1.735],[1.950,.470,1.100,1.768],[2.005,.460,1.100,1.768],[2.036,.42,1.130,1.735]],tan,hide,{e:3.8,seg:22});
   if(hi)for(const k of [-1,1]){form(s+k*.205,[[1.470,.05,1.22,1.300],[1.520,.072,1.20,1.336],[1.820,.072,1.20,1.400],[1.860,.05,1.22,1.420]],tan,hide,{e:2.8,seg:12});
    const face=table([[1.300,1.796],[1.420,1.798],[1.620,1.836],[1.735,1.882],[1.768,1.945]]);grid(g,(close?[1.300,1.420,1.520,1.620,1.735,1.774]:[1.300,1.620,1.735]).map(y=>[-.028,.028].map(o=>[s+k*(.080+.012*(y-1.3))+o,y+.004,dz((y>1.77?1.965:face(y))-.012)])),ink,satin);
    grid(g,[1.500,1.640,1.780].map(d=>[-.026,.026].map(o=>[s+k*mix(.150,.060,(d-1.5)/.28)+o,1.312+(d-1.6)*.17,dz(d)])),ink,satin,true);}
   if(hi)form(s,[[1.700,.07,1.310,1.336],[1.712,.090,1.310,1.342],[1.760,.090,1.310,1.350],[1.772,.07,1.310,1.344]],...bright,{e:4,seg:10});
   if(close)for(const k of [-1,1])grid(g,[1.360,1.560,1.700].map(y=>[-.006,.006].map(o=>[s+k*.150+o,y,dz(table([[1.36,1.800],[1.56,1.826],[1.70,1.866]])(y)-.005)])),tint(tan,.35),hide);
   // ---- frame, axles, springs ----
   form(.330,[[-.140,.075,.770,.880],[1.000,.075,.770,.880],[1.700,.075,.770,.860],[2.640,.075,.830,.930]],ink,satin,{e:7,seg:8});
   for(const [k,a] of [[0,A],[1,Z]]){
    drum([.420,yA,a],'x',[[.056,-.45],[.058,-.10],[.090,-.085],[.092,-.055],[.074,-.045],[.074,-.005],[.084,.010],[.084,.050],[.052,.064],[.052,.14]].map(([r,x])=>[r,x]),...bright,hero?20:close?12:6);
    drum([.505,yA,a],'x',[[.0005,-.010],[.140,-.010],[.142,.010],[.0005,.012]],scarlet,enamel,hero?26:close?16:8);
    if(!hi)continue;
    // coil over damper, leaning in towards the frame
    const sd=k?.030:.105,y0=.560,y1=k?1.180:1.280,x0=.392,x1=.350;
    rod([[x0,y0-.06,a+sd],[mix(x0,x1,.5),mix(y0,y1,.5),a+sd]],.030,ink,satin,close?10:6);rod([[mix(x0,x1,.42),mix(y0,y1,.42),a+sd],[x1,y1,a+sd]],.050,...bright,close?14:7);
    const m=close?(hero?54:32):14;rod(range(m,t=>{const q=t*2*Math.PI*5.5,x=mix(x0,x1,t);return [x+.088*Math.cos(q),mix(y0+.01,y1-.03,t),a+sd+.088*Math.sin(q)];}),.0150,scarlet,enamel,close?6:3);
    drum([x0,y0-.01,a+sd],'y',[[.0005,-.02],[.098,-.016],[.100,.004],[.060,.014]],...bright,close?16:8);
    // steering knuckle and the arms that locate the axle
    form(.425,[[a-.075,.060,yA-.085,yA+.090],[a-.045,.090,yA-.110,yA+.130],[a+.045,.090,yA-.110,yA+.130],[a+.075,.060,yA-.085,yA+.090]],...bright,{e:3,seg:12});
    const u=k?[1.660,Z-.10]:[1.000,A+.10];rod([[.300,.760,u[0]],[.400,yA+.075,u[1]]],.027,...bright,close?10:5);rod([[.180,.740,u[0]],[.300,yA-.060,u[1]]],.024,...bright,close?10:5);
    if(close)for(const q of [0,1])drum([.300+.07*q,mix(.760,yA+.075,.18*q)+.01,mix(u[0],u[1],.18*q)],'x',[[.0005,-.030],[.040,-.030],[.040,.030],[.0005,.030]],ink,satin,12);
   }
   if(hi)rod([[.060,yA-.02,A-.085],[.430,yA-.02,A-.085]],.018,...bright,close?8:5);
   // ---- front bumper, a plated beam on two horns ----
   form(.305,[[-.246,.090,.905,.990],[-.236,.098,.900,.998],[.020,.098,.900,.998],[.030,.090,.905,.990]],...bright,{e:7,seg:10});
   sheet([[.918,-.010],[.916,.012],[.926,.022],[.976,.022],[.986,.012],[.984,-.010]].map(([y,l])=>[0,.150,.262].map(x=>[x,y,dz(-.205)-l])),coal,film,true);sheet([-.205,.02].map(d=>[0,.262].map(x=>[x,.985,dz(d)])),coal,film,true);
  });
  // ribbed housings in the middle of both axles
  for(const [k,a] of [[0,A],[1,Z]]){const s=k?1:-1;form(0,[[a-.130,.16,yA-.080,yA+.080],[a-.090,.27,yA-.125,yA+.120],[a+.090,.27,yA-.125,yA+.120],[a+.130,.16,yA-.080,yA+.080]],...bright,{e:2.3,seg:18});
   if(close)for(let j=-3;j<4;j++)grid(g,range(5,t=>{const q=mix(-1.1,1.1,t);return [-.0055,0,.0055].map((o,i)=>[j*.030+o,yA-.010+(.118+(i===1?.010:0))*Math.sin(q-.35)*.85,dz(a)+s*(.128+(i===1?.012:0))*Math.cos(q)]);}),...bright,s<0);
   if(hi)rod([[.04,yA+.04,a+(k?-.13:.13)],[.03,.760,k?1.760:1.050]],.026,...bright,close?10:5);}
  // a black pull let into the right flank
  if(hi)rod([[HALF+.006,1.318,1.880],[HALF+.016,1.324,1.905],[HALF+.016,1.324,2.000],[HALF+.006,1.318,2.025]],.017,ink,satin,close?10:5);
  if(hi)box(0,.790,1.360,.40,.150,.62,ink,satin);
  // ---- winch: a ribbed drum between two housings, a red solenoid on top ----
  if(!far){drum([0,1.070,-.090],'x',[[.0005,-.165],[.052,-.160],[.052,.160],[.0005,.165]],...bright,hero?22:close?14:8);if(close)for(let j=0;j<9;j++)drum([-.112+j*.028,1.070,-.090],'x',[[.050,-.009],[.063,-.003],[.063,.003],[.050,.009]],...bright,hero?20:12);
   twin(()=>{form(.200,[[-.170,.070,1.000,1.110],[-.155,.095,.995,1.138],[-.030,.095,.995,1.138],[-.015,.070,1.000,1.110]],...bright,{e:3,seg:14});});
   if(hi){drum([.030,1.142,-.060],'x',[[.0005,-.052],[.026,-.050],[.026,.050],[.0005,.052]],scarlet,enamel,12);drum([0,.950,-.232],'x',[[.0005,-.080],[.014,-.078],[.014,.078],[.0005,.080]],...bright,10);}
   if(close){g.tube(range(12,t=>{const q=-.4+t*4.6;return [.010,.905+.030*Math.cos(q),dz(-.236)-.030*Math.sin(q)*.6];}),.0070,.0070,{sides:6,c:scarlet,m:enamel,up:[1,0,0]});}}
  // ---- the driver's side: a long shovel with a wooden shaft in two clips, an axe under it ----
  if(hi){const X=.716,at=(d,y,l)=>[-(X+l),y,dz(d)];
   grid(g,[[.892,1.098,.004],[.920,1.090,.034],[.965,1.080,.060],[1.030,1.076,.066],[1.080,1.076,.060],[1.112,1.076,.030],[1.150,1.076,.016]].map(([d,y,w])=>[[-1,.004],[-.6,.020],[0,.012],[.6,.020],[1,.004]].map(([k,l])=>at(d,y+w*k,l+.006))),...bright);
   g.tube([[1.120,1.076],[1.400,1.062],[1.600,1.052]].map(([d,y])=>at(d,y,.022)),.0165,.0165,{sides:close?8:5,c:wood,m:satin,up:[0,1,0]});
   g.tube([[1.590,1.052],[1.625,1.085],[1.690,1.075],[1.672,1.005],[1.612,1.010],[1.590,1.052]].map(([d,y])=>at(d,y,.022)),.0125,.0125,{sides:close?6:4,c:steel,m:CHROME,up:[1,0,0]});
   g.tube([[.985,.996],[1.150,.976],[1.350,.984],[1.560,.968]].map(([d,y])=>at(d,y,.018)),.0145,.0135,{sides:close?8:5,c:wood,m:satin,up:[0,1,0]});
   grid(g,[[1.560,.030],[1.600,.034],[1.640,.052],[1.652,.054]].map(([d,w])=>[[-1,.006],[-.5,.024],[.5,.024],[1,.006]].map(([k,l])=>at(d,.968+w*k,l))),...bright);
   for(const d of [1.200,1.480])g.box(-(X+.020),1.020,dz(d),.052,.130,.026,ink,satin);}
  if(far)return;
  // ---- the dash with its dials, levers, the wheel; a red tool chest between the wheel boxes ----
  const face=(x,y,l=0)=>[x,y,dz(1.030+l)];
  grid(g,range(6,t=>{const x=mix(-.625,.625,t);return [[1.430,-.03],[1.436,.004],[1.424,.016],[1.235,.016],[1.222,0]].map(([y,l])=>face(x,y,l));}),ink,film,true);
  if(hi){for(const [x,y,q] of [[-.060,1.345,.040],[.060,1.345,.040],[0,1.275,.024],[-.140,1.330,.024],[.140,1.330,.024]]){const at=turned(face(x,y,.016),[0,.05,1]);spin(g,at,[[q*1.14,0],[q*1.12,.008],[q,.010]],hero?18:9,steel,CHROME);spin(g,at,[[q,.006],[.0005,.007]],hero?16:8,[.62,.61,.56],enamel);
    if(hero)grid(g,[.04,.80].map(k=>[-1,1].map(w=>at(q*k,.0095,2.2+w*(k<.1?.9:.04)))),scarlet,enamel);}
   for(const [x,y,d] of [[0,1.330,1.440],[.055,1.250,1.470],[.100,1.235,1.480]]){rod([[x*.8,.920,1.330],[x,y,d]],.0085,...chrome,close?8:5);drum([x,y+.014,d],'y',[[.0005,-.022],[.018,-.014],[.022,0],[.017,.014],[.0005,.022]],black,enamel,close?12:7);}}
  {const v=g.n,wx=-.300,wy=1.360,wd=1.325,at=turned([wx,wy,dz(wd)],[0,.24,1]),N=hero?36:close?18:10;
   g.tube(range(N,t=>at(.168,0,t*2*Math.PI)),.0120,.0120,{sides:hero?8:close?6:4,c:ink,m:gloss,up:[0,0,1]});
   for(const a of [-Math.PI/2,Math.PI/6,Math.PI*5/6])grid(g,[.024,.165].map(q=>[-.009,.009].map(w=>at(Math.hypot(q,w),.002,a+Math.atan2(w,q)))),steel,METAL);
   spin(g,at,[[.036,-.010],[.034,.012],[.0005,.018]],hi?14:6,ink,gloss);
   for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
   rod([[wx,wy-.010,wd-.030],[wx,1.180,.990]],.016,ink,satin,close?8:5);}
  form(0,[[2.180,.42,.960,1.300],[2.196,.46,.960,1.330],[2.500,.46,.960,1.330],[2.516,.42,.960,1.300]],scarlet,gloss,{e:7,seg:14});
  if(hi){for(const d of [2.270,2.430])box(0,1.332,d,.468,.006,.040,ink,satin);box(0,1.342,2.350,.140,.018,.030,...bright);}
  // ---- the windscreen, in its own plane: s along it from the foot, l out towards the nose ----
  const run=[HEAD[0]-SILL[0],HEAD[1]-SILL[1]],len=Math.hypot(...run),ud=run[0]/len,uy=run[1]/len,q=(x,s,l)=>[x,SILL[1]+uy*s*len+ud*l,dz(SILL[0]+ud*s*len-uy*l)];
  const from=g.n,both=(u0,u1,v0,v1,h,c,m,k=1)=>{const v=g.n,i=g.i.length;slab((u,s,l)=>q(u,s,l-.012),u0,u1,v0,v1,h,c,m,k);slab((u,s,l)=>q(u0+u1-u,s,-.012-l+.002),u0,u1,v0,v1,.004,c,m,k);return [v,i];};
  twin(()=>{
   both(.500,.546,.225,1,.026,...P,hero?6:1);both(0,.546,.945,1,.026,...P,hero?8:1);both(0,.546,.225,.408,.026,...P,hero?8:1);both(0,.013,.400,.950,.026,...P,hero?4:1);
   // arms down to the hinge on the scuttle
   grid(g,range(hi?4:1,t=>{const s=mix(.26,.012,t),x=mix(.546,.606,smooth(t*1.2));return [[x-.075+.03*t,-.010],[x-.075+.03*t,.010],[x-.066+.03*t,.014],[x-.009,.014],[x,.010],[x,-.010],[x-.075+.03*t,-.010]].map(([a,l])=>q(a,s,l));}),...P);
   if(hi)drum([.590,FOLD[1],FOLD[0]],'x',[[.0005,-.030],[.020,-.028],[.020,.028],[.0005,.030]],shade,PAINT,close?14:7);
   if(close){for(const s of [.27,.36,.96])for(const x of [.05,.18,.31,.44])stud(g,(u,v,l)=>q(x+u,s+v/len,.014+l),0,0,.0070,...P,7);
    for(const [a,b,c,d] of [[.016,.500,.408,.420],[.016,.500,.935,.947],[.016,.026,.408,.947],[.490,.500,.408,.947]])grid(g,[a,b].map(x=>[c,d].map(s=>q(x,s,.0155))),ink,seal);
    rod([[.255,1.86,1.150],[.255,1.86,1.120]],.012,ink,satin,8);
    g.tube([q(.255,.915,.018),q(.250,.60,.020),q(.250,.44,.018)],.0045,.0045,{sides:4,c:ink,m:satin,up:[1,0,0]});}
   grid(g,range(hero?6:4,t=>range(hero?6:4,u=>q(mix(.012,.502,u),mix(.405,.948,t),.002))),glass,GLASS,true);
  });
  ctx.frame=[from,g.n];
  // ---- treads: a rib round the middle, long bars to each side that turn down over the shoulder ----
  if(close)for(const k of [0,1])for(const s of [-1,1])turning(ctx,k,s,()=>{const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=s*(k?G.trackR:G.trackF)/2,h=(k?G.wR:G.wF)/2,N=hero?24:14;
   for(let j=0;j<N;j++)for(const q of [-1,1]){const a=j*2*Math.PI/N+(q>0?Math.PI/N:0),c=Math.cos(a),e=Math.sin(a);
    block(g,(u,v,w)=>{const v1=(R-.028+w)*c-u*e,l=(R-.028+w)*e+u*c;return [X+q*(.115+v),R+v1,z+l];},.186,.046,.030,.84);
    if(hero)block(g,(u,v,w)=>{const r=R-.046+v,v1=r*c-u*e,l=r*e+u*c;return [X+q*(h-.010+w),R+v1,z+l];},.084,.050,.018,.84);}
   g.lathe([X,R,z],[[R-.028,-.022],[R+.003,-.015],[R+.003,.015],[R-.028,.022]],{segs:hero?48:24,c:[.018,.018,.019],m:RUBBER});});
  if(hero)for(const k of [0,1])branded(ctx,k,'ROCKHOPPER',.318,.044,.560);
 },
 };
}

export function openers21c(kit){
 return {
 // The windscreen folds forward about its foot and comes to rest over the bonnet.
 mb44({g,G,frame:[a,b]}){
  for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=FOLD[1];g.v[o+15]=G.z0+FOLD[0];g.v[o+16]=10.5;}
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES21C,wheels:WHEELS21C,features:features21c,openers:openers21c};
