// A lowered panel van of 1964, the 2016 Red Line Club holiday car, in the form of road26.js: a gold body scalloped in
// white, a tall blind load bay, one door in the tail that swings up to show the snowmobile it carries. From photographs
// of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// The bonnet's half width and rear edge, the foot of the glass, the skin's end, the tail door [half width, foot, top].
const EDGE=d=>mix(.690,.760,unit(d/1.05)),LID=1.075,BELT=1.150,L0=4.694,GATE=[.660,.500,1.655];
const SEAM=[[1.450,1.140],[1.372,1.075],[1.345,1.000],[1.345,.330],[1.372,.298],[2.460,.298],[2.488,.330],[2.488,1.030],[2.440,1.140]];

export const SHAPES16E={
 gmc64:{
  thin:true,front:.650,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,
  shoulder:[.090,.075],sill:.225,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((L0-d)/.20);return [.090-.040*e-.040*b,.075-.030*e-.030*b];},
  arches:[[.372,.010,0,1],[.384,.010,0,1]],
  body:[[0,.962,.940,.900],[.04,.990,.960,.922],[.12,1.018,.982,.938],[.30,1.050,1.004,.950],[.60,1.088,1.030,.957],[.90,1.122,1.054,.960],[1.20,1.146,1.074,.960],[1.50,1.152,1.084,.960],[2.50,1.152,1.088,.960],[4.20,1.150,1.088,.960],[4.52,1.146,1.080,.956],[4.64,1.130,1.062,.944],[L0,1.090,1.030,.922]],
  nose:[[.220,.070],[.300,.030],[.420,.012],[.500,.020],[.560,.030],[.800,.030],[.860,.012],[.900,0],[.960,.004]],
  tail:[[.240,.060],[.330,.024],[.450,.008],[.700,0],[.950,.002],[1.040,.014],[1.100,.040]],
  sweep:[.050,.020],
  roof:[[1.400,1.200],[1.480,1.360],[1.560,1.510],[1.630,1.610],[1.720,1.672],[1.900,1.706],[2.300,1.732],[2.900,1.746],[3.600,1.748],[4.120,1.740],[4.250,1.722],[4.310,1.680],[4.405,1.540],[4.530,1.330],[4.625,1.180]],pull:.040,
  cabin:{a:1.340,b:1.680,c:4.270,d:4.660,base:.850,roof:.715,door:2.250,quarter:2.300,drop:.050,closed:true,flat:true,low:.30,crown:.034,round:.075,blend:.20,margin:[.930,.900],trim:.014,header:.105,pillarless:true,pull:[.060,.040,-.006,-.006]},
  seat:2.05,trimming:['#d8d2c6','#a8a298'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   if(d>1.30)return yc+(yh-yc)*f*f;
   // a wide flat lid in a groove beside each wing, a fold down its middle, its front edge turned up over two long slots
   const on=smooth((d-.02)/.05)*(1-smooth((d-LID)/.050)),X=EDGE(d);
   return yc+(yh-yc)*f**2.6+on*(.006*bump(x,.030)-.010*bump(x-X,.020))+on*.010*(1-smooth((d-.30)/.20))*(1-smooth((x-.600)/.06));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a round shoulder, a hollow below it, a hard crease where the colours part, a flat door
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.010*smooth((.065-q)/.045)*smooth((.752-y)/.05));});
   const k=smooth((d-.12)/.2)*(1-smooth((d-4.50)/.12));
   return w-.010-k*.024*bump(y-.880,.055)+k*.009*bump(y-.800,.045)-k*.010*smooth((.790-y)/.06)-.034*smooth((.42-y)/.20)+o;
  },
  hem:(d,open)=>Math.max(open,d<.30?mix(.250,.235,d/.3):d>4.1?mix(.230,.290,smooth((d-4.1)/.5)):.225),floor:d=>d<.4?.260:d>4.2?.310:.215,
 },
};
export const WHEELS16E={
 // ten fine bright spokes in pairs
 gmc64:{count:10,width:.0150,lip:.022,twist:0,caliper:'#33363a',dish:.016,polished:true,hub:true,taper:[.90,.95,1.10,1.40],cap:'#d9dcdf'},
};

// Points of the outside by (distance from the nose, height) and, on the tail, (across, height), over the crease too.
const outside=ctx=>{
 const {side,rear,pane,screen}=ctx;
 const wall=(d,y,l=0)=>{if(y<=BELT)return side(d,y,l);const p=pane(d,Math.min(y,ctx.rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];};
 const back=(x,y,l=0)=>{
  if(y<=BELT-.006)return rear(x,y,l);
  let lo=0,hi=1;for(let k=0;k<16;k++){const m=(lo+hi)/2;if(screen(2,m,0)[1]>y)lo=m;else hi=m;}
  const w=screen(2,lo,1)[0],p=screen(2,lo,Math.min(1,Math.abs(x)/w));return [x,p[1],p[2]+l];
 };
 return {wall,back};
};

export function features16e(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense,blade}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 gmc64(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  const {wall,back}=outside(ctx);
  // The lip of the bonnet, drawn right across over the grille.
  {const m=hero?26:close?16:hi?12:6;grid(g,range(m,t=>{const x=mix(-.850,.850,t),q=bonnet(.050,x,.002);return [q,[x,q[1]-.012,prow(x,.940,.014)[2]],[x,q[1]-.032,prow(x,.920,.022)[2]],[x,.886,prow(x,.886,.018)[2]],[x,.874,prow(x,.874,-.01)[2]]];}),paint,PAINT);}
  twin(()=>{
   // Face: one long mouth in a bright frame, paired lamps in an oval at each end, a bar across the middle.
   blob(prow,[[-.02,.560,.822],[.780,.560,.822],[.866,.580,.802]],coal,satin,.004,{n:hero?18:close?12:6,across:close?5:3,r0:0,r1:.030,rim:far?null:[.012,...chrome,.030]});
   blob(prow,[[.424,.584,.798],[.480,.576,.806],[.780,.576,.806],[.842,.590,.792]],...chrome,.014,{n:hero?16:close?11:5,across:3,r0:.050,r1:.050});
   if(!far)for(const [x,r] of [[.546,.070],[.728,.070]])disc(prow,x,.691,.018,close?[[r+.010,r+.004,.012,...chrome],[r+.004,r,.014,...chrome],[r,r*.66,.010,[.80,.83,.86],LENS],[r*.66,r*.30,.020,[.80,.83,.86],LENS],[r*.30,.0005,.026,[.80,.83,.86],LENS]]:[[r,.0005,.012,[.80,.83,.86],LENS]]);
   blob(prow,[[-.02,.644,.738],[.360,.644,.738],[.396,.660,.722]],...chrome,.016,{n:10,across:3,r0:0,r1:.024});
   if(hi)blob(prow,[[-.02,.662,.720],[.340,.662,.720],[.366,.672,.710]],ink,gloss,.024,{n:8,across:2,r0:0,r1:.014});
   if(close)for(const y of [.590,.616,.766,.792])line(prow,[[0,y],[.410,y]],.0060,...chrome,.012);
   // Bumpers: plain bright blades that turn the corner.
   beam(ctx,prow,0,1.220,n,(far?[[.452,.004],[.380,.070],[.232,-.02]]:[[.458,-.01],[.454,.050],[.436,.070],[.384,.074],[.330,.070],[.280,.052],[.244,.030],[.232,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.88)/.32);return [y,l>0?l*mix(1,.50,k)*(.25+.75*smooth((1.23-u)/.05)):l];});
   beam(ctx,stern,0,1.200,n,(far?[[.452,.004],[.390,.070],[.262,-.02]]:[[.458,-.01],[.454,.050],[.436,.070],[.390,.074],[.340,.066],[.300,.048],[.272,.028],[.262,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.88)/.32);return [y,l>0?l*mix(1,.50,k)*(.25+.75*smooth((1.21-u)/.05)):l];});
   blob(prow,[[.480,.490,.530],[.700,.490,.530],[.724,.496,.524]],amber,LENS,.010,{n:8,across:3,r0:.008,r1:.010,rim:far?null:[.005,...chrome,.012]});
   // Tail lamps high in the corners.
   blob(stern,[[.760,.800,.930],[.866,.800,.930],[.886,.810,.920]],[.74,.030,.022],LIGHT,.016,{n:10,across:close?4:2,r0:.012,r1:.012,rim:far?null:[.010,...chrome,.024]});
   if(!far)blob(back,[[-.02,1.265,1.560],[.380,1.265,1.560],[.440,1.290,1.530]],[.018,.022,.028],gloss,.004,{n:hero?16:close?10:6,across:close?5:3,r0:0,r1:.040,rim:[.012,ink,satin,.012]});
   if(far)return;
   // ---- bonnet: its line, two long slots under its front edge, cowl ----
   line(bonnet,[...range(close?12:hi?10:4,t=>{const d=mix(.050,LID-.030,t);return [d,EDGE(d)];}),[LID,.720],[LID+.004,0]],.0070,deep,seal,.003);
   {const f=(x,y,l)=>prow(x,y,l);blob(f,[[.070,.892,.914],[.100,.888,.920],[.480,.888,.920],[.510,.892,.914]],deep,satin,.024,{n:12,across:3,r0:.008,r1:.008});blob(f,[[.590,.892,.914],[.610,.888,.920],[.770,.888,.920],[.790,.892,.914]],deep,satin,.024,{n:8,across:3,r0:.008,r1:.008});}
   if(hi)for(let j=0;j<(close?13:6);j++){const x=.030+j*(close?.0560:.120);line(bonnet,[[1.215,x],[1.250,x+.003]],.0085,deep,seal,.003);}
   if(close)rod([[.28,1.166,1.300],[.36,1.196,1.390],[.05,1.236,1.440]],.0050,ink,satin,5);
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.970);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- flank: door, handle, the line of the wing, the gutter along the roof, a mirror ----
   if(hi){line(side,dense(SEAM.slice(1,-1),close?.14:.18),.0050,shut,seal,.003);line(side,dense([[1.100,.790],[1.082,.850],[1.090,1.020]],.10),.0050,shut,seal,.003);}
   blob(side,[[2.230,.940,.962],[2.255,.936,.966],[2.400,.936,.966],[2.420,.942,.960]],...chrome,.018,{n:10,across:3,r0:.010,r1:.008});
   if(hi)g.tube(range(close?18:8,t=>{const d=mix(1.700,4.240,t),p=rail(d);return [p[0]+.004,p[1]-.012,p[2]];}),.010,.007,{sides:close?6:4,c:paint,m:PAINT,up:[0,0,1]});
   if(hi)g.tube([[1.555,1.175],[1.660,1.390],[1.745,1.566],[1.900,1.598],[2.180,1.614],[2.262,1.560],[2.300,1.175],[1.555,1.175]].map(([d,y])=>{const p=pane(d,Math.min(y,rail(d)[1]-.02));return [p[0]+.004,p[1],p[2]];}),.0085,.006,{sides:close?6:4,c:steel,m:CHROME});
   if(hi){rod([[.905,1.090,1.700],[.985,1.170,1.680]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.670+v),x:.998,w:.130*k,top:1.196+.054*k,bot:1.196-.054*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   // ---- the tail door's own line, its handle ----
   {const [w,y0,y1]=GATE;line(back,dense([[0,y0],[w-.03,y0],[w,y0+.03],[w,y1-.05],[w-.05,y1],[0,y1]],.06),.0060,shut,seal,.005);}
   blob(back,[[-.02,1.030,1.056],[.090,1.030,1.056],[.110,1.036,1.050]],...chrome,.022,{n:8,across:3,r0:0,r1:.008});
   if(hi)for(const x of [.30])drum([x,1.690,4.325],'x',[[.0005,-.06],[.013,-.06],[.013,.06],[.0005,.06]],paint,PAINT,8);
   if(hi)drum([.600,.215,4.560],'z',[[.0005,-.30],[.034,-.30],[.034,.14],[.029,.144],[.026,.10],[.0005,.09]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.225,2.10,1.34,.030,1.86,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.76,r,d],[.76,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.800,back(0,.800,.010)[2],1,'SNOW DAY',[.012,.012,.013],[.90,.52,.12],.280,.110);
 },
 };
}

// A little snowmobile of the seventies, nose towards the tail door: [half width across the skis], its nose at `d`, on a floor at `y`.
function sled(kit,ctx,{box,form,rod},d,y,paint,PAINT){
 const {C,CHROME,METAL,steel,rubber,enamel,range,grid}=kit,{dz}=ctx,g=ctx.g,white=[.84,.83,.80],red=[.62,.010,.020],chrome=[steel,CHROME],hide=C(.42,.05,.35);
 const at=(x,h,u)=>[x,y+h,d-u],F=(rows,c,m,e=3.4)=>g.loft(rows.map(([u,w,b,t])=>({x:0,z:dz(d-u),w:w*2,bot:y+b,top:y+t,e})),{seg:26,sub:2,c,m});
 F([[.140,.05,.200,.250],[.200,.150,.150,.300],[.360,.205,.130,.350],[.700,.225,.120,.370],[1.300,.215,.150,.370],[1.540,.190,.190,.360],[1.570,.150,.230,.340]],white,enamel);
 F([[.120,.04,.262,.290],[.190,.150,.262,.350],[.340,.200,.270,.440],[.520,.215,.280,.520],[.660,.205,.300,.560],[.690,.180,.330,.540]],paint,PAINT,2.8);
 F([[.700,.175,.340,.430],[.760,.200,.340,.460],[1.200,.200,.345,.460],[1.480,.200,.345,.475],[1.540,.170,.350,.450]],red,hide,4);
 F([[1.440,.150,.440,.560],[1.500,.195,.420,.660],[1.580,.195,.400,.680],[1.620,.150,.420,.640]],red,hide,3);
 // side pods in the body's colour, a red line above the white
 for(const s of [-1,1]){grid(g,range(12,t=>{const u=mix(.780,1.500,t),e=Math.sqrt(Math.max(0,1-(2*t-1)**6));return [.230,.265,.300,.335].map((h,k)=>at(s*(.228-.004*Math.abs(k-1.5)),mix(.285,h,e),u)).map(p=>[p[0],p[1],dz(p[2])]);}),paint,PAINT,s<0);
  // skis with their tips turned up, struts, a footboard
  rod([at(s*.300,.150,-.060),at(s*.300,.080,.000),at(s*.300,.030,.110),at(s*.300,.022,.420),at(s*.300,.030,.760)],.022,...chrome,8);
  rod([at(s*.180,.240,.300),at(s*.300,.040,.360)],.014,...chrome,6);rod([at(s*.180,.240,.460),at(s*.300,.040,.400)],.014,...chrome,6);
  box(s*.250,y+.175,d-1.10,.070,.014,.70,steel,METAL);
  rod([at(s*.030,.520,.640),at(s*.060,.690,.700),at(s*.230,.720,.740)],.011,...chrome,7);rod([at(s*.170,.708,.728),at(s*.260,.724,.745)],.018,[.012,.012,.013],rubber,8);}
 // the track and its lugs
 F([[.660,.150,.060,.140],[.720,.160,.016,.180],[1.560,.160,.016,.180],[1.640,.150,.060,.140]],[.012,.012,.013],rubber,3);
 for(let j=0;j<11;j++)box(0,y+.012,d-.740-j*.080,.310,.020,.022,[.020,.020,.022],rubber);
 // a low clear screen, two lamps
 grid(g,range(8,t=>{const a=mix(-1.15,1.15,t);return [0,.5,1].map(k=>{const p=at(Math.sin(a)*mix(.190,.150,k),mix(.500,.720,k)-.05*(1-Math.cos(a))*(1-k),.470+.18*(1-Math.cos(a))+.140*k);return [p[0],p[1],dz(p[2])];});}),[.50,.53,.55],C(.10,.20,.90),true);
 for(const s of [-1,1])g.lathe([s*.080,y+.330,dz(d-.200)],[[.040,-.03],[.042,.020],[.034,.028],[.0005,.034]],{axis:'z',segs:16,c:[.80,.82,.84],m:CHROME});
}

export function openers16e(kit,{tools,moving,carve,lacquer}){
 const {C,CHROME,METAL,steel,black,rubber,range,grid}=kit;
 const satin=C(.42,.1,.35),cloth=C(.70,.03,.10),sheen=C(.38,.30,.30),cream=[.70,.67,.60],ink=[.010,.011,.013],wood=[.40,.20,.075],chrome=[steel,CHROME];
 return {
 // One door in the tail, hung from the roof; a planked load bay behind it with a snowmobile on board.
 gmc64(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,form,rod}=tools(ctx),{wall,back}=outside(ctx),[w,h0,h1]=GATE;
  const T=.034,lining=[cream,sheen],hinge=[7,0,h1+.020,4.330],skin=r=>lacquer(r)&&r[5]>.60?[T,...lining]:null;
  // The deck that closes the body under a glazed cabin has no place in a van.
  carve(ctx,[{pick:([x,y,d],t)=>t<parts.cabin&&y>BELT-.10&&Math.abs(x)<.780&&d>1.62&&d<4.60}],kit);
  carve(ctx,[{pick:([x,y,d])=>d>4.20&&Math.abs(x)<w+.25&&y>h0-.3&&y<h1+.12&&Math.abs(dz(d)-back(x,y)[2])<.110,cut:[[1,0,0,w],[-1,0,0,w],[0,1,0,h1],[0,-1,0,-h0]],hinge,back:skin,jamb:([x,y,d])=>[x,y,d-.050]}],kit);
  const F=.490,Z0=2.420,Z1=4.500,at=(x,y,d)=>[x,y,dz(d)],inner=(d,y)=>wall(d,y)[0]-.045,lid=y=>back(0,y)[2]-T;
  moving(ctx,hinge,()=>{
   // the inside of the door: a pressed panel, a strut each side, a pull
   grid(g,range(6,t=>range(8,u=>{const y=mix(.560,1.180,t),x=mix(-w+.070,w-.070,u),e=Math.min(1,8*t,8*(1-t),8*u,8*(1-u));return [x,y,back(x,y)[2]-T-.004-.014*e];})),cream,sheen,true);
   grid(g,[0,1].map(u=>range(5,t=>{const x=mix(-.420,.420,t),y=mix(1.290,1.540,u);return [x,y,back(x,y)[2]-T-.004];})),[.018,.022,.028],satin,true);
   for(const s of [-1,1])rod([[s*(w-.040),1.300,4.420],[s*(w-.040),.980,4.560]],.012,...chrome,7);
   box(0,.620,4.610,.20,.024,.026,...chrome);
  });
  // floor of planks with bright strips, boxes over the wheels, a bright threshold
  for(let j=0;j<9;j++){const x=-.720+j*.160;grid(g,range(2,t=>[.004,.156].map(o=>at(x+o,F,mix(Z0,Z1,t)))),wood.map(v=>v*(j%2?1:.82)),sheen,true);if(j)box(x,F+.001,(Z0+Z1)/2,.008,.006,Z1-Z0,steel,METAL);}
  grid(g,range(4,u=>{const x=mix(-w,w,u);return [at(x,F,Z1),at(x,h0,4.600),[x,h0-.001,back(x,h0)[2]-.004]];}),steel,METAL,true);
  for(const s of [-1,1])form(s*.640,[[3.110,.20,F,.70],[3.200,.24,F,.84],[3.930,.24,F,.84],[4.020,.20,F,.70]],cream,sheen,{e:5,seg:14});
  // walls ribbed below and flat above, the roof with its hoops, a partition behind the cab
  for(const s of [-1,1]){const m=52;
   grid(g,range(m,t=>{const d=mix(Z0,Z1-.02,t),r=(Math.round(t*m)%2)*.010;return [F,.760,1.040].map(y=>at(s*(Math.min(.760,inner(d,y))-r),y,d));}),cream.map(v=>v*.72),sheen,s>0);
   grid(g,range(14,t=>{const d=mix(Z0,Z1-.02,t);return range(5,v=>{const y=mix(1.040,Math.max(1.05,Math.min(1.660,ctx.rail(d)[1]-.060)),v);return at(s*Math.min(.780,(y<BELT?.760:inner(d,y))),y,d);});}),cream,sheen,s>0);
   box(s*.745,1.044,(Z0+Z1)/2,.016,.022,Z1-Z0-.04,...chrome);
   grid(g,range(8,t=>{const y=mix(h0,h1-.02,t);return [w,mix(w,.76,.5),.760].map(x=>{const q=Math.min(x,(y<BELT?.76:inner(4.30,y))+.01);return [s*q,y,back(Math.min(q,w),y)[2]-.052];});}),cream,sheen,s<0);}
  const D1=4.270;grid(g,range(10,t=>range(6,u=>{const d=mix(Z0,D1,t),x=mix(-.680,.680,u);return at(x,ctx.rail(d)[1]-.045-.010*(x/.68)**2,d);})),cream,cloth,true);
  for(const d of [2.90,3.35,3.80])rod(range(8,u=>{const x=mix(-.660,.660,u);return [x,ctx.rail(d)[1]-.058-.012*(x/.66)**2,d];}),.012,...chrome,6);
  grid(g,range(5,u=>[F,1.02,1.62].map(y=>at(mix(-.740,.740,u)*(y>1.2?.92:1),Math.min(y,ctx.rail(Z0)[1]-.045),Z0))),cream.map(v=>v*.5),sheen);
  // two ramps for skis along the floor, and the snowmobile between straps
  for(const s of [-1,1])box(s*.300,F+.010,3.60,.110,.014,1.72,steel,METAL);
  sled(kit,ctx,{box,form,rod},4.380,F+.016,paint,PAINT);
  rod([[-.560,F+.01,3.42],[-.230,F+.42,3.42],[.230,F+.42,3.42],[.560,F+.01,3.42]],.008,ink,rubber,5);
  // cab: floor
  grid(g,range(3,u=>[1.300,Z0].map(d=>at(mix(-.660,.660,u),.420,d))),black,rubber);void satin;
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES16E,wheels:WHEELS16E,features:features16e,openers:openers16e};
