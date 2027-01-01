// Three trucks of the id series, each on a body of its own: the flat-sided Bronco R, the Unimog with its cab over the front wheels, the
// four-door Ranger Raptor.
import {sheets} from './roadconv-kit.js?v=2';
import {bench,smoke,CLEAR,CAB,unit,smooth,mix,bump} from './roadbench.js?v=1';
import {STRIDE,lin} from './mesh.js?v=5';
const CUTS=[[0,.03,.08,.15,.24,.34,.45,.56,.67,.78,.88,1],[0,.08,.20,.36,.54,.74,.90,1]];
const lean={...CLEAR,fan:24,columns:13,thin:true,cuts:CUTS,flare:[0,.5,.6]};
const ringOf=(a,b,c,d,r)=>[[a+r,c],[b-r,c],[b-.3*r,c+.3*r],[b,c+r],[b,d-r],[b-.3*r,d-.3*r],[b-r,d],[a+r,d],[a+.3*r,d-.3*r],[a,d-r],[a,c+r],[a+.3*r,c+.3*r],[a+r,c]];
// the tyre blocks of a spare wheel, its axis across (x) or along (z) the car
const spare=(ctx,kit,b,at,axis,R,w,{ring,rim})=>{
 const {g,hero,close,hi}=ctx,{tyre,RUBBER,grid}=kit,h=w/2,n=hero?36:close?18:hi?14:9;
 b.drum(at,axis,[[R*.60,-h+.01],[R-.030,-h],[R-.004,-h+.022],[R,-h+.05],[R,h-.05],[R-.004,h-.022],[R-.030,h],[R*.60,h-.01]],tyre,RUBBER,n);
 for(const s of [-1,1]){const p=[[R*.62,h-.012],[R*.60,h+.002],[R*.56,h],[R*.52,h-.05],[.05,h-.07],[.0005,h-.06]].map(([r,l])=>[r,s*l]);b.drum(at,axis,s>0?p:p.reverse(),rim,b.satin,n);if(ring&&hi)b.drum(at,axis,(s>0?[[R*.625,h-.004],[R*.60,h+.006],[R*.575,h-.002]]:[[R*.575,-h+.002],[R*.60,-h-.006],[R*.625,-h+.004]]),ring,b.cast,n);}
 if(!close)return;
 const N=hero?22:10;for(let j=0;j<N;j++)for(const s of [-1,1]){const a=(j+(s>0?.5:0))*2*Math.PI/N,c=Math.cos(a),e=Math.sin(a),o=(u,v,q)=>{const y=(R+q)*c-u*e,l=(R+q)*e+u*c;return axis==='x'?[at[0]+v,at[1]+y,ctx.dz(at[2])+l]:[at[0]+y,at[1]+l,ctx.dz(at[2])+v];};
  const f=[[-1,-1],[1,-1],[1,1],[-1,1]],P=f.map(([p,q])=>o(p*R*.13,s*w*.23+q*w*.19,-.004)),T=f.map(([p,q])=>o(p*R*.10,s*w*.23+q*w*.16,.013));
  grid(g,axis==='x'?[[T[0],T[1]],[T[3],T[2]]]:[[T[0],T[1]],[T[3],T[2]]],tyre,RUBBER);f.forEach((_,i)=>{const k=(i+1)%4;grid(g,[[P[i],T[i]],[P[k],T[k]]],tyre,RUBBER);});}
};

// ---- Bronco R: flat sides and a flat lid, an upright screen, a long hard top that hangs over at the back, wide cut-outs, a stub of a tail ----
export const BRR={...lean,front:.600,length:3.900,crown:.008,fairing:.060,crisp:.010,clearance:.040,eye:.20,shoulder:[.040,.040],sill:.545,sidewall:[.004,.004],
 arches:[[.488,.090,.02,.985],[.505,.075,.015,.985]],
 shoulderAt(d){const e=1-smooth(d/.18);return [.040-.010*e,.040-.010*e];},
 body:[[0,1.060,1.050,.905],[.05,1.100,1.092,.930],[.14,1.132,1.124,.945],[.30,1.160,1.150,.955],[.60,1.196,1.184,.962],[.95,1.232,1.216,.965],[1.30,1.262,1.246,.965],[1.50,1.270,1.256,.965],[2.40,1.276,1.264,.965],[3.20,1.280,1.268,.965],[3.80,1.280,1.268,.960],[3.900,1.268,1.256,.948]],
 nose:[[.600,.050],[.660,.020],[.760,.004],[.860,0],[1.000,.004],[1.030,.014]],
 tail:[[.640,.050],[.720,.014],[.860,0],[1.180,0],[1.236,.010]],
 sweep:[.055,.035],
 roof:[[1.400,1.360],[1.480,1.470],[1.555,1.580],[1.625,1.660],[1.720,1.706],[1.900,1.726],[2.400,1.744],[2.900,1.748],[3.400,1.740],[3.680,1.722],[3.790,1.690],[3.850,1.500]],pull:.030,
 cabin:{...CAB,a:1.290,b:1.660,c:3.760,d:3.880,base:.905,roof:.800,door:2.360,quarter:2.420,crown:.030,round:.035,blend:.12,margin:[.930,.84],trim:.014,pillarless:true,flat:true,frit:1.250,
  outline:[[1.420,1.262,1.262],[1.455,1.262,1.310],[1.520,1.263,1.400],[1.590,1.264,1.496],[1.650,1.265,1.552],[1.720,1.266,1.574],[1.950,1.268,1.578],[2.250,1.270,1.580],[2.330,1.271,1.572],[2.375,1.272,1.546],[2.390,1.290,1.500],[2.400,1.300,1.310]]},
 seat:1.98,trimming:['#1a1e20','#23313f'],
 // the lid: a broad flat step in the middle, a ridge along each wing
 bonnet(d,x,{yc,yh,t,f}){const on=smooth((d-.10)/.12)*(1-smooth((d-1.20)/.10));return yc+(yh-yc)*f*f+on*(.018*(1-smooth((x-mix(.43,.54,unit(d/1.2)))/.040))+.016*bump(t-.93,.08));},
 sideWidth(d,y,{w,t,axles}){let o=0;for(const [a,r] of axles){const q=Math.hypot(d-a,Math.max(0,y-r-.075))-.505;o=Math.max(o,.052*smooth((.170-q)/.040)*smooth((1.14-y)/.05));}
  const c=y-1.115;return w-.010*t**3+(c>0?.012*Math.exp(-c/.03):.012*bump(c,.030))-.012*bump(y-.800,.10)*smooth((d-1.15)/.1)*(1-smooth((d-2.75)/.1))+.020*smooth((.62-y)/.05)+o;},
 hem:(d,open)=>Math.max(open,d<.12?.640:d>3.72?mix(.560,.680,smooth((d-3.72)/.10)):.545),floor:()=>.560,
};
export const broncoR=(ctx,kit)=>{
 smoke('#20262c',.22)(ctx,kit);
 // the doors stand open to the air, the hatch is dark
 for(let i=0;i<ctx.g.v.length;i+=STRIDE)if(ctx.g.v[i+9]===kit.GLASS[0]){const z=ctx.g.v[i+2]-ctx.dz(0);if(z>3.6)ctx.g.v[i+11]=.95;}
 const b=bench(ctx,kit),lay=sheets(ctx,kit),{g,G,S,paint,PAINT,front,rear,side,bonnet,prow,stern,twin,blob,dz,hi,close,hero,far,line,pane,rail}=ctx,{LENS,LIGHT,CHROME,METAL,steel,grille,range,grid,seal}=kit,K=b.ink,Q=b.satin,D=b.dense,blue=lin('#1f63b4'),W=[.84,.86,.87],A=S.front,Z=A+G.WB;
 const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];},tube=(pts,r=.026,c=blue)=>b.rod(pts,r,c,b.gloss,hero?9:close?7:4);
 twin(()=>{
  // Face: one black slot from side to side, a round lamp at each end, a bar between them.
  blob(prow,[[-.02,.800,1.010],[.760,.800,1.010],[.860,.815,1.000]],K,Q,.006,{n:hi?14:5,across:4,r0:0,r1:.030,rim:far?null:[.010,b.soft,PAINT,.010]});
  if(close)for(const y of [.822,.850,.954,.980])line(front,[[0,y],[.560,y]],.0060,[.07,.072,.076],Q,.014);
  b.ring(front,.690,.905,.092,.014,[[.86,1.04,0,K,b.gloss],[.64,.88,.008,W,LENS],[.0005,.62,.012,[.10,.11,.12],LENS]]);
  lay(front,[[0,.890],[.592,.890]],[[0,.920],[.592,.920]],W,LENS,.020,{n:5,across:2});
  // A bare tube across the nose, its ends drawn back, a plate under it.
  tube([[0,.655,-.075],[.480,.655,-.070],[.640,.665,-.030],[.700,.700,.060]],.036,K);tube([[0,.560,-.020],[.420,.560,-.010],[.560,.610,.040]],.026,K);if(hi)tube([[.300,.655,-.070],[.300,.560,-.015]],.018,K);
  // The hard top: a slab with a lip all round, over the side and out over the tail.
  const top=d=>rail(d)[1],lip=d=>mix(1.590,1.600,unit((d-1.6)/2));
  grid(g,range(hero?22:close?14:4,t=>{const d=mix(1.600,3.950,t),s=smooth(t/.06),e=smooth((1-t)/.04),q=Math.min(d,3.70),y=lip(d),x=P(q,y,0)[0];return [[-.01,-.004],[.030,.000],[.042,.030],[.036,.074],[.004,.108],[-.050,.122]].map(([o,h])=>[x+o*(.4+.6*s)-(1-e)*.05,y+h*(.55+.45*s)-(1-e)*.03,dz(d)]);}),paint,PAINT);
  if(!far){const y=lip(3.90);grid(g,[[-.004,3.76],[.006,3.94],[.032,3.985],[.066,3.975],[.100,3.90],[.118,3.70]].map(([h,q])=>range(hi?6:3,u=>[mix(0,P(3.70,y,0)[0]-.012,u),y+h+(1-u*u)*.020*smooth(h/.1),dz(q-.03*u**6)])),paint,PAINT,true);}
  // No glass in the doors; the blue cage behind the opening.
  tube([[.780,1.120,1.360],[.745,1.560,1.700],[.720,1.600,1.900],[.720,1.610,3.300]]);tube([[.790,.900,2.330],[.735,1.560,2.330]]);tube([[.775,1.200,1.760],[.740,1.545,1.690]],.022);if(hi){tube([[.790,1.240,2.330],[.780,1.240,1.500]],.020);tube([[.735,1.560,2.380],[.780,1.000,3.200]],.022);}
  // The frame round the opening and the blind panel behind it.
  if(hi){const fr=[[1.440,1.266],[1.580,1.480],[1.650,1.560],[1.740,1.580],[2.300,1.584],[2.372,1.560],[2.396,1.500],[2.400,1.300],[2.370,1.268],[1.440,1.266]];g.tube((close?D(fr,.10):fr).map(([d,y])=>P(d,y,.004)),.010,.009,{sides:4,c:K,m:Q});
   line(P,close?D(ringOf(2.500,3.060,1.310,1.540,.030),.10):ringOf(2.500,3.060,1.310,1.540,.030),.0050,b.shut,seal,.004);}
  if(far)return;
  // Door, the notch in the wing, the edge of the lid, catches.
  b.seam(side,[[1.330,1.250],[1.330,.900],[1.360,.660],[1.400,.600],[2.300,.600],[2.340,.640],[2.400,.900],[2.405,1.255]],.0050);
  blob(side,[[1.020,1.010,1.050],[1.060,.985,1.075],[1.190,.960,1.050],[1.215,.985,1.020]],K,grille,.006,{n:7,across:3,r0:.010,r1:.010});
  if(hi)blob(side,[[2.170,1.130,1.170],[2.300,1.130,1.170]],K,Q,.006,{n:6,across:2,r0:.010,r1:.010});
  b.seam(bonnet,D([[.110,0],[.110,.600],[.150,.800],[.60,.840],[1.220,.850],[1.250,0]],.14));
  if(hi)for(const s of [0,1,2])line(bonnet,[[1.140+s*.030,.100],[1.120+s*.030,.470]],.0080,K,Q,.004);
  // Tail: a tall narrow lamp by the corner, the black hatch.
  lay(stern,[[.700,.980],[.830,.980]],[[.700,1.200],[.830,1.200]],K,b.gloss,.006,{n:5,across:4,rim:[.006,b.soft,PAINT]});lay(stern,[[.712,.992],[.818,.992]],[[.712,1.188],[.818,1.188]],b.ruby,LIGHT,.012,{n:4,across:3});lay(stern,[[.712,1.070],[.818,1.070]],[[.712,1.108],[.818,1.108]],W,LENS,.016,{n:3,across:2});
  b.seam(stern,[[0,.740],[.630,.740],[.640,1.230]]);
  // Under the doors a long black step between the wheels.
  g.loft([[1.200,.60,.70],[1.250,1,1],[2.580,1,1],[2.640,.60,.70]].map(([d,k,h])=>({z:dz(d),x:.900,w:.210*k,top:.500,bot:.500-.150*h,e:3.6})),{seg:close?12:6,sub:1,c:K,m:Q});
  if(close)for(const y of [.395,.430])b.rod([[1.004,y,1.270],[1.004,y,2.560]],.007,[.06,.062,.066],Q,4);
  // Behind: a sloped frame of blue tube about the plate, black struts to it.
  tube([[.560,1.240,3.890],[.600,1.090,4.200],[.620,.960,4.440],[.590,.860,4.500],[.560,.720,4.460],[.520,.620,4.160],[.500,.600,3.900]],.034);
  tube([[.620,.960,4.440],[.300,.965,4.480],[0,.965,4.485]],.034);tube([[.560,.735,4.465],[.280,.735,4.500],[0,.735,4.505]],.034);tube([[.610,.900,3.900],[.605,.930,4.440]],.024);if(hi)tube([[.250,.965,4.480],[.220,.735,4.500]],.020);
 });
 if(far)return;
 // the plate between the tubes, the spare that stands behind the hatch under the overhang
 grid(g,[[.950,4.440],[.750,4.462]].map(([y,d])=>[-.52,0,.52].map(x=>[x,y,dz(d)])),K,Q);grid(g,[[1.200,3.900],[.980,4.400]].map(([y,d])=>[-.50,.50].map(x=>[x,y,dz(d)])),K,Q,true);
 spare(ctx,kit,b,[0,1.270,4.060],'z',.345,.230,{rim:K,ring:null});
 b.box(0,1.230,3.920,.200,.200,.060,K,Q);
 // rails, axles, dampers
 twin(()=>{b.rod([[.46,.500,.10],[.46,.480,1.90],[.46,.500,3.86]],.046,K,Q,close?8:4);b.rod([[.40,.470,1.30],[.60,G.rF,A]],.026,K,Q,close?7:4);b.rod([[.42,.470,2.30],[.60,G.rR,Z]],.026,K,Q,close?7:4);
  if(hi)for(const d of [A,Z])b.rod([[.60,.470,d+.10],[.560,.900,d+.16]],.032,blue,b.gloss,close?8:5);});
 b.rod([[-.70,G.rF,A],[.70,G.rF,A]],.040,K,Q,close?8:4);b.rod([[-.70,G.rR,Z],[.70,G.rR,Z]],.052,K,Q,close?8:4);if(hi)b.box(0,.520,2.00,.80,.030,2.50,K,Q);
 if(close)b.letters(g,(u,v,l)=>front(-u,v,l),'BRONCO',0,.950,.480,.050,W,Q,{lift:.024,pen:.20});
 void rear;
};

// ---- Unimog 1300L: the cab stands over the front wheels behind a short lid that falls to the grille, everything rides clear above the
// tyres, the sides of the bed run down in one slope from the roof, two spare wheels stand at the back ----
export const UMG={...lean,front:.750,length:4.620,crown:.006,fairing:.060,crisp:.010,clearance:.060,eye:.30,shoulder:[.030,.030],sill:.975,sidewall:[.004,.004],well:.62,
 arches:[[.560,.015,.33,.67],[.560,.015,.36,.64]],
 shoulderAt(d){const e=1-smooth(d/.20);return [.030+.030*e,.030+.050*e];},
 body:[[0,1.080,1.050,.800],[.05,1.140,1.110,.850],[.14,1.205,1.176,.885],[.30,1.292,1.262,.905],[.48,1.372,1.342,.918],[.62,1.420,1.394,.925],[.80,1.430,1.420,.930],[1.70,1.432,1.424,.932],[1.80,1.440,1.440,.934],[1.835,1.790,1.790,.936],[2.18,1.806,1.806,.940],[2.31,1.712,1.712,.940],[2.70,1.594,1.594,.940],[3.20,1.450,1.450,.940],[3.72,1.306,1.306,.936],[3.79,1.276,1.276,.934],[3.85,1.090,1.090,.930],[4.51,1.070,1.070,.905],[4.620,1.062,1.062,.885]],
 nose:[[.850,.026],[.885,.008],[.940,0],[1.000,.004],[1.030,.014]],
 tail:[[1.000,.020],[1.020,.004],[1.040,0],[1.055,.006]],
 sweep:[.060,.020],
 roof:[[.590,1.440],[.640,1.600],[.690,1.740],[.745,1.822],[.840,1.862],[1.000,0],[1.700,1.878],[1.800,1.868],[1.850,1.820],[1.880,1.480]],pull:.020,
 cabin:{...CAB,a:.560,b:.790,c:1.840,d:1.895,base:.885,roof:.830,door:1.450,quarter:1.500,crown:.022,round:.034,blend:.10,margin:[.930,.80],trim:.014,pillarless:true,flat:true,frit:1.430,
  outline:[[.700,1.432,1.432],[.725,1.432,1.560],[.760,1.433,1.690],[.800,1.433,1.742],[.860,1.433,1.752],[1.150,1.434,1.756],[1.400,1.435,1.756],[1.450,1.435,1.744],[1.480,1.438,1.700],[1.490,1.450,1.470]]},
 lid:{open:1.005,start:1.900,end:4.580,half:d=>d>3.80?.840:.885,c:'#0b0b0c',m:[.8,0,0]},
 seat:1.22,trimming:['#181a1c','#27292b'],
 bonnet(d,x,{yc,yh,t}){return d>1.79?yh:mix(yc,yh,smooth((t-.70)/.30))+.010*bump(d-.34,.26)*(1-smooth((x-.50)/.05));},
 sideWidth(d,y,{w,t}){const c=y-1.300;return w-.006*t*t+(d<1.78?(c>0?.008*Math.exp(-c/.03):.008*bump(c,.03)):0);},
 hem:(d,open)=>Math.max(open,d<.16?mix(.860,.900,d/.16):d<1.84?.945:.985),floor:()=>1.000,
};
export const unimog=(ctx,kit)=>{
 smoke('#a11914',.86)(ctx,kit);
 const b=bench(ctx,kit),lay=sheets(ctx,kit),{g,G,S,paint,PAINT,front,side,bonnet,prow,stern,screen,twin,blob,dz,hi,close,hero,far,line,pane}=ctx,{LENS,LIGHT,CHROME,METAL,grille,range,grid,seal}=kit,K=b.ink,Q=b.satin,D=b.dense,red=lin('#a3161c'),RM=b.gloss,W=[.86,.87,.86],A=S.front,Z=A+G.WB;
 const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};
 // The bed: its floor and walls in the colour of the body, ribs across the tail board.
 {const first=ctx.lidStart??0,v=g.v,o=paint;for(let i=first*STRIDE;i<v.length;i+=STRIDE){const d=v[i+2]-dz(0);if(d>1.88&&d<4.60&&v[i+1]>1.0&&v[i+6]<.03&&v[i+7]<.03&&v[i+9]!==kit.GLASS[0]&&Math.abs(v[i])<.90){v[i+6]=o[0]*.55;v[i+7]=o[1]*.55;v[i+8]=o[2]*.55;v[i+10]=.6;v[i+11]=0;v[i+12]=.2;}}}
 twin(()=>{
  // Face: a black grille with bars between two round lamps, amber over the corner.
  blob(prow,[[-.02,.890,1.050],[.420,.890,1.050],[.460,.905,1.035]],K,grille,.006,{n:hi?12:4,across:3,r0:0,r1:.020,rim:far?null:[.008,b.soft,PAINT,.010]});
  if(hi)for(let j=0;j<(close?5:3);j++){const y=.912+j*(close?.029:.058);line(front,[[0,y],[.440,y]],.0060,[.10,.102,.106],Q,.016);}
  b.ring(front,.620,.970,.074,.012,[[.88,1.12,0,K,Q],[.62,.90,.008,W,LENS],[.0005,.64,.012,[.70,.71,.70],LENS]]);
  if(hi)lay(prow,[[.760,.930],[.850,.932]],[[.760,1.000],[.850,1.000]],b.amber,LENS,.008,{n:3,across:2,rim:[.004,K,seal]});
  // The winch frame in red, black horns beside it.
  g.loft([[-.170,.70,.60],[-.140,1,1],[.060,1,1],[.120,.80,.80]].map(([d,k,h])=>({z:dz(d),x:.200,w:.420*k,top:.780+.070*h,bot:.780-.110*h,e:3.6})),{seg:close?14:6,sub:close?2:1,c:red,m:RM});
  if(hi){b.drum([.160,.905,-.050],'x',[[.034,-.150],[.074,-.140],[.074,-.128],[.046,-.124],[.046,.124],[.074,.128],[.074,.140],[.034,.150]],red,RM,close?16:9);b.rod([[.350,.840,-.120],[.350,.960,-.060],[.350,.960,.020]],.022,red,RM);}
  g.loft([[-.090,.80,.70],[-.050,1,1],[.110,1,1],[.200,.80,.70]].map(([d,k,h])=>({z:dz(d),x:.700,w:.460*k,top:.850,bot:.850-.170*h,e:3.4})),{seg:close?12:6,sub:1,c:K,m:Q});
  // Fenders: black hoops that stand clear of the body.
  for(const [a,R0,t0,t1] of [[A,.545,.02,.93]]){const m=far?6:hero?26:close?16:9;grid(g,range(m,t=>{const q=mix(t0,t1,t)*Math.PI;return [[.030,-.10],[.034,.050],[.024,.084],[.004,.090],[-.012,.080],[-.016,-.10]].map(([o,l])=>{const y=.440+(R0+o)*Math.sin(q),d=a-(R0+o)*Math.cos(q);return [.930+l,y,dz(d)];});}),K,Q,true);}
  // Under the bed: a red step in front of the tank, black boxes above it.
  g.loft([[1.330,.90,.80],[1.360,1,1],[2.780,1,1],[2.810,.90,.80]].map(([d,k,h])=>({z:dz(d),x:.780,w:.330*k,top:.640,bot:.640-.250*h,e:4})),{seg:close?12:6,sub:1,c:red,m:RM});
  if(hi)b.rod([[.955,.420,1.340],[.955,.420,2.800]],.040,red,RM,close?9:5);
  b.box(.700,.800,1.560,.360,.300,.330,K,Q);b.box(.740,.800,2.220,.340,.280,.780,K,Q);b.box(.620,.860,2.780,.360,.200,.300,K,Q);
  if(hero)for(let j=0;j<6;j++)b.box(.915,.800,1.900+j*.125,.016,.230,.030,[.05,.052,.056],Q);
  if(far)return;
  // Cab: a black surround to the high square window, a bar across it, the door, the louvred box behind.
  {const fr=[[.720,1.436],[.765,1.690],[.815,1.746],[1.400,1.758],[1.470,1.738],[1.488,1.690],[1.488,1.440],[.720,1.436]];g.tube((hero?D(fr,.12):fr).map(([d,y])=>P(d,y,.004)),.012,.009,{sides:4,c:K,m:Q});}
  line(P,[[1.180,1.440],[1.190,1.752]],.016,K,seal,.006);
  b.seam(side,[[.560,1.360],[.560,1.160],[.690,.990],[1.480,.990],[1.520,1.040],[1.520,1.420]],.0055);if(hi)line(P,[[1.520,1.445],[1.520,1.740],[1.480,1.790],[.860,1.790]],.0055,b.shut,seal,.004);
  if(hi)blob(side,[[1.330,1.280,1.310],[1.450,1.280,1.310]],K,Q,.012,{n:6,across:2,r0:.010,r1:.010});
  if(hi)line(side,close?D([[1.700,.990],[1.700,1.410]],.10):[[1.700,.990],[1.700,1.410]],.0060,b.shut,seal,.004);
  blob(side,[[1.780,1.110,1.290],[1.820,1.100,1.300],[2.050,1.100,1.250],[2.090,1.110,1.230]],K,grille,.006,{n:7,across:3,r0:.008,r1:.008,rim:[.007,b.soft,PAINT]});if(hi)for(const y of [1.135,1.170,1.205])line(side,[[1.800,y],[2.070,y]],.0060,[.09,.092,.096],Q,.014);
  b.seam(bonnet,D([[.120,0],[.120,.500],[.200,.600],[.520,.640],[.545,0]],.12));if(close)for(let j=0;j<4;j++)line(bonnet,[[.440+j*.022,.10],[.440+j*.022,.42]],.0060,K,Q,.003);
  // Ribs along the roof, from the screen to the back.
  if(hi)for(let j=0;j<(close?6:4);j++){const x=close?.06+j*.165:.12+j*.24;grid(g,range(close?6:3,t=>[-.020,-.010,.010,.020].map((o,i)=>{const q=screen(1,mix(.06,.94,t),x+o);return [q[0],q[1]+(i===1||i===2?.014:.001),q[2]];})),paint,PAINT,true);}
  b.mirror([1.040,1.560,.690],.075,.150,[.900,1.440,.660],{c:K,m:Q});b.rod([[.900,1.720,.760],[1.030,1.690,.735]],.010,K,Q);
  // Lamps on the end of the tail board.
  lay(stern,[[.560,1.010],[.760,1.010]],[[.560,1.046],[.760,1.046]],b.ruby,LIGHT,.010,{n:4,across:2,rim:[.004,K,seal]});
 });
 // the tail board's own beam in red, the frame
 g.loft([[3.960,.80,.8],[4.000,1,1],[4.560,1,.8],[4.620,.94,.5]].map(([d,k,h])=>({z:dz(d),x:0,w:1.500*k,top:.990,bot:.990-.200*h,e:4})),{seg:close?14:6,sub:1,c:red,m:RM});
 if(!far){
  for(const s of [-1,1])b.rod([[s*.40,.700,-.05],[s*.40,.720,1.90],[s*.40,.780,4.40]],.060,K,Q,close?8:4);
  b.rod([[-.72,G.rF,A],[.72,G.rF,A]],.062,K,Q,close?10:5);b.rod([[-.72,G.rR,Z],[.72,G.rR,Z]],.062,K,Q,close?10:5);if(hi)for(const [d,r] of [[A,G.rF],[Z,G.rR]])b.drum([0,r,d],'z',[[.0005,-.16],[.10,-.13],[.15,-.03],[.15,.04],[.10,.12],[.0005,.15]],K,Q,close?16:8);
  // In the bed: the engine's black box, the stack of its air filter, ribs on the tail board.
  b.box(0,1.180,2.420,.900,.340,.640,K,Q);b.drum([.360,1.180,2.080],'y',[[.105,0],[.105,.420],[.130,.424],[.130,.520],[.090,.545],[.0005,.550]],K,Q,close?20:9);if(hi){b.box(-.20,1.390,2.400,.360,.090,.440,[.03,.031,.034],b.gloss);b.box(.30,1.110,3.000,.420,.200,.360,K,Q);b.box(-.32,1.110,3.060,.360,.200,.300,K,Q);}
  if(hero)for(let j=0;j<12;j++)b.box(-.770+j*.140,1.010,4.260,.050,.016,.480,paint.map(v=>v*.8),PAINT);
 }
 // The two spare wheels, one beside the other.
 for(const s of [-1,1])spare(ctx,kit,b,[s*.300,1.440,4.190],'x',.445,.420,{rim:K,ring:null});
};

// ---- Ranger Raptor: a four-door cab under a long raked screen, a hump over every wheel, a broad black face between two lamps, a long open bed ----
export const RGR={...lean,front:.780,length:5.180,crown:.012,fairing:.080,crisp:.011,clearance:.040,eye:.26,shoulder:[.060,.050],sill:.540,sidewall:[.004,.004],well:.62,
 arches:[[.500,.065,.02,.985],[.500,.065,.015,.985]],
 shoulderAt(d){const e=1-smooth(d/.25);return [.060+.030*e,.050+.020*e];},
 body:[[0,1.060,1.020,.850],[.05,1.130,1.080,.885],[.14,1.196,1.142,.905],[.30,1.256,1.196,.920],[.55,1.305,1.240,.930],[.90,1.340,1.276,.936],[1.20,1.358,1.302,.936],[1.50,1.362,1.316,.934],[2.30,1.366,1.326,.934],[3.10,1.370,1.336,.936],[3.46,1.374,1.350,.938],[3.54,1.366,1.366,.940],[4.40,1.368,1.368,.940],[5.05,1.366,1.366,.936],[5.180,1.350,1.350,.915]],
 nose:[[.600,.060],[.660,.020],[.780,0],[.920,.002],[1.000,.016]],
 tail:[[.640,.050],[.700,.012],[.860,0],[1.240,0],[1.330,.012]],
 sweep:[.085,.030],
 roof:[[1.340,1.412],[1.520,1.528],[1.700,1.638],[1.880,1.736],[2.040,1.806],[2.240,1.846],[2.600,1.868],[3.000,0],[3.260,1.874],[3.380,1.858],[3.440,1.800],[3.490,1.600],[3.520,1.390]],pull:.030,
 cabin:{...CAB,a:1.240,b:2.060,c:3.390,d:3.530,base:.845,roof:.660,door:2.440,quarter:3.200,crown:.030,round:.055,blend:.18,margin:[.940,.80],trim:.020,pillarless:true,frit:1.372,
  outline:[[1.570,1.334,1.334],[1.610,1.335,1.392],[1.740,1.337,1.488],[1.880,1.339,1.584],[2.020,1.342,1.660],[2.200,1.345,1.712],[2.500,1.350,1.738],[2.900,1.355,1.742],[3.080,1.358,1.726],[3.150,1.360,1.690],[3.190,1.363,1.600],[3.200,1.380,1.420]]},
 lid:{open:.980,start:3.600,end:5.090,half:()=>.780,c:'#000000',m:[.8,0,0]},
 seat:2.16,trimming:['#202124','#333333'],
 bonnet(d,x,{yc,yh,t,f}){if(d>3.52)return yh;const on=smooth((d-.10)/.16)*(1-smooth((d-1.10)/.12));return yc+(yh-yc)*f*f+on*(.024*(1-smooth((x-mix(.40,.48,unit(d/1.1)))/.045))-.010*bump(x-.62,.05));},
 sideWidth(d,y,{w,t,top,axles}){let o=0;for(const [a,r] of axles){const q=Math.hypot((d-a)*.94,Math.max(0,y-r-.065))-.500;o=Math.max(o,.096*smooth((.250-q)/.210)*smooth((top+.03-y)/.12));}
  const c=y-1.200;return w+.004*Math.sin(Math.PI*Math.min(1,t*1.1))-.016*t**3+(c>0?.008*Math.exp(-c/.04):.008*bump(c,.040))-.014*bump(y-.760,.09)*smooth((d-1.45)/.2)*(1-smooth((d-3.30)/.2))+o;},
 hem:(d,open)=>Math.max(open,d<.14?.620:d>4.96?mix(.540,.660,smooth((d-4.96)/.16)):.540),floor:()=>.560,
};
export const ranger=(ctx,kit)=>{
 const b=bench(ctx,kit),lay=sheets(ctx,kit),{g,G,S,paint,PAINT,front,rear,side,bonnet,prow,stern,twin,blob,dz,hi,close,hero,far,line,pane}=ctx,{LENS,LIGHT,METAL,steel,grille,range,grid,seal}=kit,K=b.ink,Q=b.satin,D=b.dense,W=[.86,.87,.88],A=S.front,Z=A+G.WB,coal=[.030,.032,.035];
 const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};
 twin(()=>{
  // Face: a tall black grille with a heavy bar across it, a hooked line of light in the lamp beside it.
  blob(prow,[[-.02,.800,1.040],[.470,.800,1.040],[.560,.860,1.030]],b.deep,grille,.008,{n:hi?14:5,across:4,r0:0,r1:.030,rim:far?null:[.018,K,Q,.018]});
  if(hi)for(let j=0;j<(close?7:3);j++){const y=.820+j*(close?.034:.09);line(front,[[0,y],[.490,y]],.0060,[.05,.052,.056],Q,.014);}
  blob(prow,[[-.02,.895,.965],[.500,.900,.970],[.540,.912,.962]],K,Q,.024,{n:close?8:4,across:3,r0:0,r1:.014,rim:far?null:[.006,coal,Q,.028]});
  blob(prow,[[.590,.870,1.030],[.790,.880,1.046],[.900,.930,1.066],[.985,1.000,1.072]],K,b.gloss,.007,{n:hi?12:5,across:4,r0:.012,r1:.012,rim:far?null:[.006,b.soft,PAINT]});
  line(prow,far?[[.620,.900],[.780,.905]]:[[.640,1.016],[.612,.990],[.612,.910],[.640,.892],[.800,.902]],.015,W,LENS,.014);
  if(!far)b.ring(prow,.720,.968,.044,.012,[[.86,1.10,0,steel,b.cast],[.0005,.90,.008,[.82,.83,.84],LENS]]);if(hi)blob(prow,[[.840,.960,1.030],[.900,.975,1.046]],b.amber,LENS,.014,{n:4,across:3,r0:.008,r1:.008});
  // A heavy moulded bumper, its middle cut away over a pale plate, lamps in its corners.
  const ys=u=>smooth((1.24-u)/.10);
  grid(g,range(hero?18:close?11:hi?7:3,t=>{const u=mix(0,1.220,t),lo=mix(.690,.625,smooth((u-.34)/.16));return [[.812,-.02],[.808,.046],[.780,.062],[.725,.058],[lo+.02,.046],[lo,.014],[lo,-.05]].map(([y,l])=>prow(u,y,l>0?l*(.35+.65*ys(u)):l));}),K,Q);
  grid(g,range(hi?6:2,t=>[[.700,.050],[.640,.044],[.580,-.010],[.540,-.140]].map(([y,l])=>[.370*t,y,dz(.03-l)])),[.42,.43,.45],b.cast);
  if(hi)blob(prow,[[.660,.700,.765],[.830,.700,.765]],b.deep,b.gloss,.054,{n:6,across:3,r0:.012,r1:.012,rim:[.007,coal,Q,.060]});
  // Tail: tall lamps in the corner posts, a black bumper with a step.
  lay(stern,[[.735,.860],[.880,.860],[.930,.870]],[[.735,1.250],[.880,1.250],[.930,1.236]],K,b.gloss,.006,{n:6,across:5,rim:[.006,b.soft,PAINT]});
  lay(stern,[[.748,1.080],[.880,1.080]],[[.748,1.236],[.880,1.236]],b.ruby,LIGHT,.012,{n:4,across:4});lay(stern,[[.748,.876],[.880,.876]],[[.748,.975],[.880,.975]],b.ruby,LIGHT,.012,{n:4,across:3});lay(stern,[[.748,.988],[.880,.988]],[[.748,1.066],[.880,1.066]],W,LENS,.012,{n:4,across:2});
  grid(g,range(hero?16:close?10:hi?6:3,t=>{const u=mix(0,1.100,t),k=.4+.6*smooth((1.12-u)/.06);return [[.800,-.03],[.798,.064],[.776,.084],[.690,.078],[.640,.050],[.632,-.05]].map(([y,l])=>stern(u,y,l>0?l*k:l));}),K,Q);
  if(far)return;
  b.seam(stern,D([[0,.845],[.705,.845],[.715,1.300]],.12));if(hi){blob(rear,[[-.02,1.200,1.250],[.110,1.200,1.250]],K,Q,.008,{n:4,across:2,r0:0,r1:.010});line(rear,[[0,1.150],[.700,1.150]],.0060,b.shut,seal,.004);}
  // Doors, the gap behind the cab, handles, the slot in the front wing.
  const door1=[[1.500,1.310],[1.500,.700],[1.540,.590],[2.400,.590],[2.440,.640],[2.440,1.330]],door2=[[2.462,1.330],[2.462,.640],[2.480,.590],[3.080,.590],[3.180,.800],[3.250,1.340]];
  b.seam(side,door1,.0050);b.seam(side,door2,.0050);
  line(side,close?D([[3.535,.560],[3.535,1.345]],.12):[[3.535,.560],[3.535,1.345]],.0100,b.deep,seal,.004);line(bonnet,[[3.560,0],[3.560,.870]],.0090,b.deep,seal,.002);
  for(const d of [2.250,2.990])blob(side,[[d,1.165,1.195],[d+.020,1.155,1.205],[d+.140,1.155,1.205],[d+.160,1.165,1.195]],K,Q,.014,{n:7,across:3,r0:.010,r1:.010});
  if(hi)blob(side,[[1.330,1.090,1.170],[1.470,1.110,1.180]],K,grille,.007,{n:5,across:3,r0:.008,r1:.008,rim:[.006,b.soft,PAINT]});
  // The windows' black surround and the posts between the doors.
  const sheet=(a,z,y0,top,l=.006)=>grid(g,range(close?3:1,u=>{const d=mix(a,z,u);return range(close?4:2,t=>P(d,mix(y0,top(d),t),l));}),K,Q);
  sheet(2.400,2.510,1.352,()=>1.742);
  if(hi){const fr=[[1.590,1.338],[1.750,1.496],[1.890,1.592],[2.030,1.668],[2.210,1.720],[2.500,1.746],[2.900,1.750],[3.080,1.736],[3.160,1.700],[3.198,1.600],[3.196,1.380],[3.150,1.360],[2.500,1.350],[1.590,1.338]];g.tube((close?D(fr,.14):fr).map(([d,y])=>P(d,y,.004)),.012,.008,{sides:4,c:K,m:Q});line(P,[[3.030,1.360],[3.040,1.736]],.014,K,seal,.006);line(P,[[1.880,1.342],[1.880,1.580]],.012,K,seal,.006);}
  b.mirror([1.030,1.440,1.690],.130,.150,[.880,1.330,1.660],{c:K,m:Q});
  b.seam(bonnet,D([[.150,0],[.150,.520],[.200,.660],[.70,.740],[1.180,.770],[1.215,0]],.12));
  if(hi)blob((x,d,l)=>bonnet(d,x,l),[[.170,.830,.980],[.330,.830,.980]],K,grille,.004,{n:5,across:3,r0:.012,r1:.012,rim:[.005,b.shut,seal,.003]});
  line(bonnet,[[1.235,0],[1.235,.760]],.016,K,Q,.003);
  // Black caps along the bed, steps under the doors.
  grid(g,range(close?6:2,t=>{const d=mix(3.590,5.110,t);return [.782,.794,.850,.862].map((x,i)=>bonnet(d,x,i===1||i===2?.012:.001));}),K,Q,true);
  g.loft([[1.330,.70,.8],[1.380,1,1],[3.380,1,1],[3.430,.70,.8]].map(([d,k,h])=>({z:dz(d),x:.940,w:.190*k,top:.520,bot:.520-.095*h,e:3.6})),{seg:close?12:6,sub:1,c:K,m:Q});
  if(close)for(const [a,z] of [[1.55,2.30],[2.45,3.10]])for(let j=0;j<4;j++)grid(g,[a,z].map(d=>[-.006,.006].map(k=>[.900+j*.030+k,.5225,dz(d)])),[.055,.056,.060],Q,true);
  // the roof's rails
  if(hi)b.rod([[.590,1.862,2.260],[.585,1.888,2.340],[.580,1.894,3.140],[.585,1.878,3.240]],.014,K,Q,close?6:4);
  b.rod([[.44,.560,.12],[.44,.500,1.60],[.44,.500,3.20],[.46,.640,Z-.20],[.46,.640,5.10]],.044,K,Q,close?7:4);
  if(hi)for(const d of [A,Z])b.rod([[.58,.420,d+.06],[.56,.860,d+.10]],.034,[.60,.12,.03],b.gloss,close?8:5);
 });
 b.wipers(1.260,.60);if(far)return;
 // the bed's ribbed floor and the boxes over the wheels
 twin(()=>{if(hi)for(let j=0;j<6;j++)b.box(.066+j*.128,.990,4.345,.060,.018,1.440,coal,Q);const R=.440,N=close?10:5,a=(r,x)=>range(N,t=>{const q=Math.PI*t;return [x,.985+Math.sin(q)**.75*r*.52,dz(Z-Math.cos(q)*r)];});const rows=[a(R,.774),a(R,.600),a(R-.03,.575)];grid(g,rows,K,Q,true);grid(g,[rows[2],rows[2].map(([x,,z])=>[x-.002,.985,z])],K,Q);});
 b.rod([[-.74,G.rF,A],[.74,G.rF,A]],.034,K,Q,close?8:4);b.rod([[-.74,G.rR,Z],[.74,G.rR,Z]],.052,K,Q,close?8:4);if(hi){b.drum([0,G.rR,Z],'z',[[.0005,-.16],[.09,-.13],[.14,-.03],[.14,.04],[.10,.12],[.0005,.15]],K,Q,close?14:8);b.box(0,.560,2.40,.80,.040,2.20,K,Q);}
 b.tip(.560,.520,5.150,.040);
};
