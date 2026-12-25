// The surfers' pickup that the Red Line Club made of a beach bus, in its purple of 2011, in the form of road12r.js: a one-piece
// screen on a round cab, a long bed with two boards lying in it, their fins past the tail, flowers along the sills. The floor of
// the bed tips up with the boards, over the flat four in the tail and what is stowed ahead of it. From photographs of the casting
// and published dimensions; no scans, third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
// The length; the bed: its two ends and half its width; the floor's pin [height, distance].
const L0=3.980,BED=[1.700,3.835,.745],PIN=[1.060,1.740],DECK=1.060,F=.360;

export const SHAPES11L={
 surfpickup:{
  thin:true,front:.880,length:L0,fairing:.12,crisp:.016,clearance:.050,ownDoors:true,eye:.12,
  shoulder:[.040,.034],sill:.360,flare:[0,.5,.6],sidewall:[.004,.004],
  arches:[[.455,.012,0,1],[.470,.012,0,1]],
  body:[[0,1.225,1.216,.720],[.05,1.246,1.238,.776],[.14,1.262,1.254,.820],[.34,1.276,1.268,.850],[.80,1.286,1.278,.862],[1.50,1.294,1.286,.866],[1.66,1.330,1.324,.868],[1.74,1.352,1.346,.868],[3.40,1.352,1.346,.866],[3.72,1.350,1.344,.856],[3.90,1.344,1.338,.830],[L0,1.334,1.328,.800]],
  nose:[[.360,.060],[.440,.024],[.540,.004],[.660,0],[.860,.012],[1.040,.036],[1.216,.072]],
  tail:[[.360,.060],[.440,.028],[.540,.008],[.680,0],[1.040,.004],[1.200,.014],[1.330,.032]],
  sweep:[.180,.120],
  roof:[[.150,1.390],[.230,1.500],[.330,1.610],[.430,1.690],[.540,1.732],[.720,1.752],[1.000,1.758],[1.300,1.756],[1.500,1.746],[1.590,1.722],[1.640,1.660],[1.664,1.560],[1.680,1.420]],pull:.032,
  cabin:{a:.090,b:.510,c:1.520,d:1.690,base:.800,roof:.690,door:1.360,quarter:1.390,low:.30,crown:.070,round:.110,blend:.26,margin:[.930,.620],trim:.030,frit:1.330,pull:[.150,.060,-.030,-.050]},
  lid:{open:.500,start:BED[0],end:BED[1],half:()=>BED[2],c:'#000000',m:[.8,0,0]},
  seat:1.120,trimming:['#1c1a22','#5a3c86'],
  cuts:[[0,.035,.08,.13,.19,.26,.33,.40,.47,.54,.61,.68,.74,.80,.86,.93,1],[0,.09,.19,.31,.44,.57,.68,.79,.89,1]],
  bonnet:(d,x,{yc,yh,f})=>yc+(yh-yc)*f*f,
  sideWidth(d,y,{w,t,top,axles}){
   // broad brows round the wheels; a round moulding under the window that turns down across the nose; a swage along the bed's rim
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.022*smooth((.110-q)/.035)*smooth((top-.10-y)/.10));});
   const cab=1-smooth((d-1.46)/.10);
   return w-.022+.012*Math.sin(Math.PI*Math.min(1,t*1.1))-.026*t**4+.012*smooth((y-1.290)/.020)*(1-cab)*(1-smooth((d-3.45)/.25))+o;
  },
  hem:(d,open)=>Math.max(open,d<.30?mix(.400,.360,d/.30):d>3.6?mix(.360,.400,smooth((d-3.6)/.3)):.360),floor:d=>d>3.6?.395:.350,
 },
};
const mag={count:5,width:.0360,lip:.026,twist:0,caliper:'#1c1d20',dish:.020,polished:true,bright:true,hub:true,taper:[.80,1.05,1.45,1.90],cap:'#b8bcc0'};
export const WHEELS11L={
 // five plated spokes with a slot between, in deep rims
 surfpickup:{...mag,dish:.028,front:{...mag,dish:.014}},
};

export function features11l(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),wax=C(.12,.04,.92),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022],yellow=[.86,.46,.012],tang=[.86,.20,.012];
 return {
 surfpickup(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,side,screen,rail,pane,bonnet,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.16),A=S.front,Z=A+G.WB,pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,wall=[tint(paint,.55),PAINT],[b0,b1,bw]=BED;
  const disc=(f,x,y,l,rings)=>{const n=pick(26,16,10,6);for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  const at=(f,u,y,l)=>{const p=f(u,y,l);return [p[0],p[1],p[2]-dz(0)];};
  twin(()=>{
   // ---- face: a pressed moulding that dips from the screen to the bumper, round lamps, a broad plated bumper ----
   if(!far)line(front,range(pick(18,12,6,2),t=>[.740*t,mix(.700,1.215,smooth(t)**.80)]),.0110,tint(paint,.75),PAINT,.009,true);
   disc(prow,.545,.845,.010,!hi?[[.096,.0005,.012,clear,LENS]]:close?[[.112,.100,.006,...chrome],[.100,.086,.024,...chrome],[.086,.050,.016,clear,LENS],[.050,.0005,.028,clear,LENS]]:[[.108,.086,.018,...chrome],[.086,.0005,.018,clear,LENS]]);
   if(hi)disc(prow,.560,1.040,.004,[[.036,.028,.012,...chrome],[.028,.0005,.022,amber,LENS]]);
   for(const [f,flip] of [[prow,true],[stern,false]])grid(g,range(pick(14,9,5,2),t=>(far?[[.430,.01],[.485,.050],[.540,.01]]:[[.426,-.01],[.432,.034],[.450,.050],[.485,.056],[.520,.050],[.538,.034],[.544,-.01]]).map(([y,l])=>f(.985*t,y,l*(.4+.6*smooth((1.02-t)/.12))))),...chrome,flip);
   if(hi)for(const [f,s] of [[prow,1],[stern,-1]])for(const x of [.330]){const p=at(f,x,.500,.058);g.loft([[-.020,.6],[-.012,.95],[.012,1],[.020,.7]].map(([v,k])=>({z:p[2]+dz(0)+v,x:p[0],w:.060*k,bot:.500-.095*k,top:.500+.095*k,e:3})),{seg:close?12:6,sub:1,c:steel,m:CHROME});}
   // ---- tail: round lamps, the engine's own lid with its handle, slots in the corners ----
   disc(stern,.640,.850,.006,!hi?[[.056,.0005,.010,ruby,LIGHT]]:[[.064,.054,.012,...chrome],[.054,.022,.012,ruby,LIGHT],[.022,.0005,.018,ruby,LIGHT]]);
   if(far)return;
   if(hi)line(stern,dense([[0,1.000],[.400,1.000],[.440,.960],[.450,.640],[.420,.600],[0,.600]],.10),.0050,shut,seal,.004);
   if(hi)blob(stern,[[-.01,.950,.972],[.050,.952,.970]],...chrome,.014,{n:4,across:2,r0:0,r1:.008});
   line(stern,[[.790,1.080],[0,1.080]],.0050,shut,seal,.004);
   if(hi)drum([.300,.430,4.000],'z',[[.0005,-.30],[.036,-.30],[.036,.07],[.031,.074],[.028,.03],[.0005,.02]],...chrome,pick(20,14,9,6));
   // ---- glass: a bright bead round the screen, wipers, a bead and a quarter light at the side ----
   if(hi)g.tube([...range(8,t=>{const p=screen(0,mix(.03,.97,t),.950);return [p[0]+.003,p[1]+.004,p[2]-.004];}),...range(8,t=>{const p=screen(0,.985,mix(.94,0,t));return [p[0],p[1]+.004,p[2]-.004];})],.0085,.0060,{sides:pick(6,5,4,4),c:tint(paint,.8),m:PAINT});
   if(close)g.tube(range(5,t=>{const p=screen(0,mix(.030,.30,t),mix(.16,.58,t));return [p[0],p[1]+.012,p[2]-.012];}),.0052,.0042,{sides:5,c:ink,m:satin});
   if(hi)g.tube(dense([[.330,1.344],[.420,1.500],[.540,1.650],[.700,1.664],[1.290,1.660],[1.330,1.630],[1.338,1.344],[1.310,1.326],[.350,1.326],[.330,1.344]],close?.10:.3).map(([d,y])=>{const p=pane(d,Math.min(y,rail(d)[1]-.02));return [p[0]+.005,p[1],p[2]];}),.0090,.006,{sides:pick(6,5,4,4),c:tint(paint,.8),m:PAINT});
   if(hi)g.tube([[.590,1.330],[.596,1.480],[.604,1.640]].map(([d,y])=>{const p=pane(d,y);return [p[0]+.004,p[1],p[2]];}),.0065,.005,{sides:4,c:ink,m:satin});
   // ---- flank: the cab door ahead of its wheel's arch, handle, the joint of the bed; the rim's lip ----
   if(hi){line(side,dense([[1.392,1.290],[1.392,.880],[1.350,.800]],.12),.0050,shut,seal,.004);line(side,dense([[.330,1.250],[.320,1.060],[.350,.860]],.12),.0045,shut,seal,.003);line(side,dense([[1.640,1.320],[1.640,.370]],.12),.0050,shut,seal,.004);line(side,dense([[3.640,1.330],[3.640,.970]],.10),.0050,shut,seal,.004);
    if(close)for(let j=0;j<5;j++){const y=1.110+j*.030;blob(side,[[3.680,y,y+.010],[3.840,y,y+.010]],deep,grille,.004,{n:4,across:2,r0:.004,r1:.004});}}
   // the two mouldings of the cab, the lower one turned down at the nose
   for(const l of [[[1.385,1.222],[.60,1.218],[.220,1.196]],[[1.385,.985],[.620,.985],[.360,.965],[.180,.915]]])line(side,close?dense(l,.10):l,.0130,tint(paint,.85),PAINT,.013);
   // painted sheet over the edges of the side glass: along the roof, down the back post
   {const P=(d,y)=>{const q=pane(d,y);return [q[0]+.004,q[1],q[2]];},T=d=>rail(d)[1]-.004,m=pick(14,8,4,2);
    grid(g,range(m,t=>{const d=mix(.560,1.400,t);return range(3,u=>P(d,mix(Math.min(1.656,T(d)-.004),T(d),u)));}),paint,PAINT);
    grid(g,range(3,t=>{const d=mix(1.332,1.402,t);return range(5,u=>P(d,mix(1.318,T(d),u)));}),paint,PAINT);}
   blob(side,[[1.200,1.120,1.140],[1.216,1.116,1.144],[1.320,1.116,1.144],[1.334,1.122,1.138]],...chrome,.018,{n:8,across:3,r0:.008,r1:.008});
   if(hi){rod([[.800,1.300,.420],[.900,1.360,.410],[.930,1.430,.410]],.008,...chrome,5);drum([.935,1.470,.410],'z',[[.0005,-.022],[.040,-.016],[.052,0],[.052,.010],[.0005,.011]],...chrome,pick(18,14,7,6));}
  });
  // ---- the bed's own walls down to its floor, in the body's colour ----
  const e0=b0+.006,e1=b1-.006;
  twin(()=>{
   grid(g,range(pick(10,6,3,1),t=>{const d=mix(e0,e1,t);return [[bw+.004,1.350,dz(d)],[bw-.016,1.322,dz(d)],[bw-.018,DECK-.02,dz(d)]];}),...wall);
   if(hi)for(let j=1;j<4;j++){const d=mix(e0,e1,j/4);grid(g,[[-.050,0],[-.034,-.012],[.034,-.012],[.050,0]].map(([o,l])=>[1.300,DECK].map(y=>[bw-.018+l,y,dz(d+o)])),...wall);}
  });
  for(const [d,f] of [[e0,false],[e1,true]])grid(g,range(4,u=>[DECK-.02,1.350].map(y=>[mix(-bw,bw,u),y,dz(d)])),...wall,!f);
  if(!far){box(0,.360,2.02,1.30,.030,1.50,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.036,coal,gloss,close?12:6);if(close)drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,20);}
  if(close)for(const k of [0,1])for(const s of [-1,1]){const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=s*((k?G.trackR:G.trackF)/2+.1265);
   letters(g,(u,v,l)=>{const a=-s*u/(R-.060),r=R-.060+v;return [X+s*l,R+r*Math.cos(a),z+r*Math.sin(a)];},'GOOD SURF',0,0,.420,.046,[.86,.86,.84],enamel,{lift:.004,pen:.18,gap:1.6});}
  if(hero)tag(ctx,.700,stern(0,.700,.012)[2],1,'SURF 11',[.012,.012,.013],[.86,.86,.84],.260,.080);
  // ==== everything from here on tips up: the ribbed floor, the two boards on their pads ====
  ctx.frame=[g.n,0];
  const ribs=pick(18,14,7,2),W=bw-.024;
  grid(g,[e0+.030,e1-.012].map(d=>range(ribs*2,t=>{const i=Math.round(t*ribs*2);return [mix(-W,W,t),DECK+(i%2?.012:0),dz(d)];})),tint(paint,.50),PAINT,true);
  if(hi)grid(g,[e0+.030,e1-.012].map(d=>range(4,t=>[mix(-W,W,t),DECK-.030,dz(d)])),coal,satin);
  if(hi)for(const d of [2.10,2.85,3.55])box(0,DECK-.045,d,W*1.9,.030,.050,coal,satin);
  if(hi)for(const d of [2.20,3.40])twin(()=>box(.370,DECK+.050,d,.500,.080,.070,ink,satin));
  const D0=1.780,D1=4.170;
  for(const s of [-1,1]){
   // a long board: blunt round nose behind the cab, a slim tail, a little lift at both ends, a stringer, a fin that stands up
   const half=t=>.225*Math.pow(Math.max(0,1-Math.abs(mix(-1,1,t)+.06)**3.0/(mix(-1,1,t)>-.06?1.20:.83)),.56)+.0008,lift=t=>.040*unit((.22-t)/.22)**2+.045*unit((t-.70)/.30)**2,y0=t=>mix(1.120,1.345,smooth(t*1.05)**.9)+lift(t),n=pick(34,20,10,5),c=v=>v<.5?yellow:tang;
   const ts=range(n,t=>.5-.5*Math.cos(Math.PI*t)),X=s*.370,sec=pick(8,6,4,2);
   const ring=t=>{const h=half(t),k=.034*unit(h/.10)**.5+.0006;return range(sec*2,u=>{const a=2*Math.PI*u,cx=Math.cos(a),sy=Math.sin(a);return [X+h*Math.sign(cx)*Math.abs(cx)**.8,y0(t)+k*Math.sign(sy)*Math.abs(sy)**.8,dz(mix(D0,D1,t))];});};
   const cut=ts.findIndex(t=>t>=.45);
   grid(g,ts.slice(0,cut+1).map(ring),tang,wax,true);grid(g,ts.slice(cut).map(ring),yellow,wax,true);
   if(hi){grid(g,ts.map(t=>[-.008,.008].map(o=>[X+Math.min(half(t),Math.abs(o))*Math.sign(o),y0(t)+.036*unit(half(t)/.10)**.5+.0012,dz(mix(D0,D1,t))])),[.80,.76,.62],wax,true);
    for(const q of [.40,.45])grid(g,[q,q+.022].map(t=>range(6,u=>[X+mix(-.93,.93,u)*half(t),y0(t)+.034*(1-Math.abs(mix(-.93,.93,u))**3*.45)+.004,dz(mix(D0,D1,t))])),q<.42?yellow:[.80,.76,.62],wax,true);}
   // the fin
   const fin=[[3.870,.030],[3.930,.180],[3.965,.265],[4.055,.265],[4.110,.150],[4.150,.030]],m=(fin.length/2);
   for(const q of [-1,1])grid(g,[0,1,2].map(i=>[fin[i],fin[5-i]].map(([d,h])=>[X+q*(.014-.006*i/2),y0((d-D0)/(D1-D0))*0+1.385+h,dz(d)])),yellow,wax,q<0);
   grid(g,fin.map(([d,h])=>[-.010,.010].map(o=>[X+o,1.386+h,dz(d)])),yellow,wax);
   if(hi)for(const d of [2.45,3.30]){const t=(d-D0)/(D1-D0);g.tube(range(8,u=>{const a=Math.PI*u;return [X+(half(t)+.012)*Math.cos(a),y0(t)-.02+.062*Math.sin(a)**.4,dz(d)];}),.008,.004,{sides:4,c:ink,m:satin});}
  }
  ctx.frame[1]=g.n;
 },
 };
}

export function openers11l(kit,{tools,each}){
 const {C,CHROME,METAL,steel,black,rubber,resin,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.010,.011,.013],coal=[.030,.031,.035],scarlet=[.62,.014,.012],tan=[.30,.17,.06],chrome=[steel,CHROME];
 return {
 // The floor tips up about its front edge, off the air-cooled four in the tail, a spare wheel, tins and a bag.
 surfpickup(ctx){
  const {g,G,S,dz,paint}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),{rR}=G,ax=S.front+G.WB,W=.735,[D0,D1]=[1.720,3.822],[a,b]=ctx.frame,body=[.36,.36,.38],bay=2.720;
  for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}
  const at=(x,y,d)=>[x,y,dz(d)],top=DECK-.022;
  // the locker under the floor: walls, tubs over the wheels, a bulkhead ahead of the engine, sheet either side of it
  pair(g,()=>{
   grid(g,range(24,t=>{const d=mix(D0,D1,t),q=Math.abs(d-ax),R=rR+.115,f=q<R?rR+Math.sqrt(R*R-q*q):F;return [top,mix(top,f,.5),Math.min(top-.02,f)].map(y=>at(W,y,d));}),body,enamel,true);
   grid(g,range(16,t=>{const q=mix(-1.45,1.45,t),r=rR+.066;return [.500,W+.002].map(x=>at(x,rR+r*Math.cos(q),ax+r*Math.sin(q)));}),coal,satin,true);
   grid(g,range(16,t=>{const q=mix(-1.45,1.45,t),r=rR+.066;return [F,rR+r*Math.cos(q)].map(y=>at(.500,y,ax+r*Math.sin(q)));}),coal,satin);
   rod([[.700,top-.030,D0+.02],[.700,top-.030,D1-.02]],.016,...chrome,8);
   rod([[.560,.560,3.80],[.560,top-.05,3.80]],.020,coal,satin,8);
  });
  for(const [d,f] of [[D0,false],[bay,false],[D1,true]])grid(g,[top-(d===bay?.05:0),.80,F].map(y=>[-1,0,1].map(s=>at(s*W,y,d))),d===bay?coal:body,enamel,f);
  grid(g,range(4,t=>[-1,0,1].map(s=>at(s*W,F,mix(D0,D1,t)))),coal,satin,true);
  for(let j=0;j<7;j++)box(-.60+j*.20,F+.012,2.22,.100,.020,.94,tan,satin);
  // ---- the spare on its side, two jerry cans, a rolled mat, a box of wax ----
  drum([-.330,F+.110,2.210],'y',[[.190,-.090],[.320,-.088],[.352,-.040],[.352,.040],[.320,.088],[.215,.092],[.205,.060]],ink,rubber,36);drum([-.330,F+.110,2.210],'y',[[.206,.060],[.196,.076],[.150,.040],[.080,.050],[.070,.078],[.0005,.082]],...chrome,30);
  each(5,0,1.2566*4,q=>drum([-.330+.115*Math.cos(q),F+.158,2.210+.115*Math.sin(q)],'y',[[.030,-.004],[.024,.001],[.0005,.001]],ink,satin,10));
  for(const [d,c] of [[1.900,scarlet],[2.100,[.70,.38,.02]]]){form(.350,[[d-.080,.300,F+.02,F+.42],[d-.070,.330,F+.02,F+.44],[d+.070,.330,F+.02,F+.44],[d+.080,.300,F+.02,F+.42]],c,enamel,{e:7,seg:16});for(const s of [-1,0,1])rod([[.350+s*.070,F+.44,d],[.350+s*.070,F+.475,d]],.010,c,enamel,6);rod([[.270,F+.478,d],[.430,F+.478,d]],.013,c,enamel,8);cap(.480,F+.450,d,.026,...chrome);}
  drum([.200,F+.090,2.420],'x',[[.0005,-.02],[.095,-.02],[.100,0],[.100,.42],[.095,.44],[.0005,.44]],[.02,.30,.32],resin,24);for(const x of [.28,.52])drum([x,F+.090,2.420],'x',[[.103,-.012],[.103,.012]],tan,rubber,24);
  box(.390,F+.060,2.610,.30,.10,.12,[.70,.62,.42],resin);
  // ---- the four: crankcase, cylinders under black tin, the upright fan, carburettors, belt, silencer ----
  const y=.640,e=3.470;
  form(0,[[2.980,.22,.36,.60],[3.10,.30,.34,.66],[3.24,.30,.34,.70],[3.70,.28,.36,.72],[3.74,.24,.40,.68]],alloy,cast,{e:3.6,seg:20});
  pair(g,()=>{
   form(.300,[[e-.22,.28,y-.10,y+.05],[e-.19,.32,y-.11,y+.08],[e+.17,.32,y-.11,y+.08],[e+.20,.28,y-.10,y+.05]],ink,C(.16,.05,.89),{e:4,seg:16});
   form(.468,[[e-.19,.08,y-.09,y+.04],[e+.17,.08,y-.09,y+.04]],...chrome,{e:3.4,seg:12});
   each(2,e-.10,e+.08,d=>pipe([[.300,y+.080,d],[.300,y+.150,mix(d,e,.4)],[.290,y+.190,e]],.022,steel,METAL,10));
   drum([.290,y+.210,e],'y',[[.040,-.05],[.044,0],[.066,.010],[.070,.020],[.070,.060],[.062,.068],[.0005,.070]],...chrome,24);
   each(2,e-.10,e+.08,d=>pipe([[.440,y-.06,d],[.420,y-.17,d+.03],[.300,y-.20,3.72]],.024,coal,resin,10));
   pipe([[.070,.905,e-.05],[.170,.880,e-.05],[.250,.720,e-.10]],.030,ink,rubber,9);
  });
  drum([0,y+.210,e-.060],'z',[[.0005,-.075],[.142,-.070],[.164,-.050],[.164,.050],[.142,.070],[.112,.072]],scarlet,enamel,36);drum([0,y+.210,e+.010],'z',[[.104,-.03],[.104,.020],[.040,.030],[.0005,.032]],...chrome,26);
  drum([0,y+.190,e+.090],'z',[[.0005,-.05],[.058,-.048],[.058,.050],[.0005,.052]],alloy,METAL,20);drum([0,y+.190,e+.165],'z',[[.0005,-.012],[.066,-.012],[.066,.010],[.0005,.012]],...chrome,24);drum([0,y-.040,3.770],'z',[[.0005,-.014],[.086,-.014],[.086,.010],[.0005,.012]],...chrome,26);
  pipe([[-.42,.420,3.780],[0,.410,3.800],[.42,.420,3.780]],.052,...chrome,16);
  cap(-.130,y+.160,3.640,.024,...chrome);box(.110,y+.340,e-.02,.060,.050,.050,scarlet,enamel);
  rod([[0,.480,3.02],[0,rR+.02,2.86]],.050,alloy,cast,12);pair(g,()=>rod([[.10,rR,ax],[.62,rR,ax]],.030,...chrome,10));
  // battery and a fuel tank ahead of it, each strapped down
  form(0,[[2.750,.70,.52,.800],[2.780,.76,.50,.820],[2.960,.76,.50,.820],[2.990,.70,.52,.800]],coal,enamel,{e:6,seg:18});cap(.240,.832,2.870,.040,...chrome);for(const x of [-.20,.08])box(x,.826,2.870,.040,.010,.240,...chrome);
  box(-.390,.560,3.150,.170,.180,.200,ink,satin);for(const x of [-.43,-.35])cap(x,.656,3.150,.013,x<-.4?scarlet:black,enamel);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES11L,wheels:WHEELS11L,features:features11l,openers:openers11l};
