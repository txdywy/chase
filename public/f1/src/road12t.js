// The milkman's van, one of the 2012 collector editions, in the form of road12o.js: a tall round-fronted box on a short wheelbase, a
// snub bonnet over an upright plated grille, lamps in pods, full round wings that stand proud of the flanks, and long-pointed scallops.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// The foot of the glass, the skin's end, the tail doors [half width, foot, top], the shut line of the side door.
const BELT=1.140,L0=3.990,GATE=[.600,.440,1.540];
const SEAM=[[1.020,1.080],[1.010,1.000],[1.010,.330],[1.030,.300],[2.020,.300],[2.040,.330],[2.040,1.000],[2.040,1.080]];

export const SHAPES12T={
 milkvan:{
  thin:true,front:.570,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,
  shoulder:[.090,.075],sill:.230,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.40),b=1-smooth((L0-d)/.16),k=smooth((d-.60)/.50);return [mix(.130,.050,k)-.020*e-.020*b,mix(.110,.055,k)-.020*b];},
  arches:[[.420,.004,0,1],[.446,.000,0,1]],
  body:[[0,.880,.700,.760],[.03,.930,.744,.820],[.08,.980,.794,.866],[.18,1.040,.854,.904],[.34,1.092,.910,.926],[.50,1.126,.940,.930],[.64,1.150,.956,.924],[.76,1.170,.976,.902],[.88,1.184,1.002,.868],[1.00,1.180,1.026,.832],[1.12,1.168,1.046,.808],[1.30,1.156,1.056,.800],[1.60,1.150,1.056,.800],[2.00,1.140,1.050,.800],[3.00,1.140,1.050,.806],[3.70,1.138,1.050,.804],[3.88,1.136,1.056,.798],[3.95,1.132,1.062,.788],[L0,1.118,1.066,.768]],
  nose:[[.240,.080],[.330,.026],[.440,.004],[.560,0],[.680,.014],[.780,.040],[.880,.080]],
  tail:[[.250,.020],[.330,.004],[.450,0],[.700,.002],[.900,.006],[1.060,.012]],
  sweep:[.100,.012],
  roof:[[.880,1.160],[.950,1.330],[1.030,1.460],[1.130,1.560],[1.270,1.624],[1.500,1.662],[1.900,1.690],[2.600,1.706],[3.300,1.702],[3.660,1.692],[3.780,1.670],[3.846,1.606],[3.884,1.460],[3.918,1.270],[3.944,1.110]],pull:.040,
  cabin:{a:.860,b:1.150,c:3.720,d:3.962,base:.742,roof:.660,door:2.030,quarter:2.060,drop:.030,closed:true,flat:true,low:.30,crown:.040,round:.110,blend:.20,margin:[.930,.900],trim:.014,header:.105,pillarless:true,pull:[.070,.040,-.006,-.006]},
  seat:1.66,trimming:['#1d2320','#2c3430'],cuts:FINE,columns:26,
  bonnet(d,x,{w,yc,yh}){
   // a round lid that falls off to the wings, with a low fold down its middle
   const X=mix(mix(.36,.62,unit(d/.9)),.88,smooth((d-.60)/.46)),k=1-smooth((x-X+.150)/.280);
   return yh+(yc-yh)*k-.026*Math.min(1,x/X)**2*k+.006*bump(x,.030)*(1-smooth((d-.80)/.1));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // wings: a full round arch round each wheel, proud of the flank, rolled over at its outer edge
   const b=Math.min(w,mix(.780,.806,unit((d-1)/2))),W=.930,arc=axles.map(([a,r],i)=>smooth(((i?.650:.690)-Math.hypot(d-a,Math.max(0,y-r)))/.170));
   const held=(w-b)/(W-b)*(1-smooth((d-.52)/.40)*smooth((top-.030-y)/.170)),o=(W-b)*(1-(1-held)*(1-Math.max(...arc)*(d<.52?0:1)));
   w=b;
   const k=smooth((d-.95)/.2)*(1-smooth((d-3.88)/.08));
   return w+o-.006-k*.010*bump(y-1.000,.022)*(1-unit(o/.05))-.020*smooth((.36-y)/.14)*(1-unit(o/.08));
  },
  hem:(d,open)=>Math.max(open,d<.30?mix(.290,.240,d/.3):d>3.6?mix(.230,.250,smooth((d-3.6)/.3)):.230),floor:d=>d<.4?.280:.225,
 },
};
export const WHEELS12T={
 // bright five-spoke wheels, the spokes narrow at the hub
 milkvan:{count:5,width:.0310,lip:.026,twist:0,caliper:'#1c1d20',dish:.030,polished:true,hub:true,taper:[1.35,1.05,1.0,1.35],cap:'#d9dcdf'},
};

// The skin of the box: the side below and above the crease, the tail likewise.
const outside=ctx=>{
 const {side,rear,pane,screen}=ctx;
 const wall=(d,y,l=0)=>{if(y<=BELT-.060)return side(d,y,l);const p=pane(d,Math.min(y,ctx.rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];};
 const back=(x,y,l=0)=>{
  if(y<=BELT-.070)return rear(x,y,l);
  let lo=0,hi=1;for(let k=0;k<16;k++){const m=(lo+hi)/2;if(screen(2,m,0)[1]>y)lo=m;else hi=m;}
  const w=screen(2,lo,1)[0],p=screen(2,lo,Math.min(1,Math.abs(x)/w));return [x,p[1],p[2]+l];
 };
 return {wall,back};
};

export function features12t(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 milkvan(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum,lamp}=shop(ctx),{back}=outside(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?16:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?14:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  twin(()=>{
   // ---- face: a tall plated shell with a round top, two slots across it, a wire mesh below ----
   blob(prow,[[-.02,.330,.872],[.170,.330,.866],[.232,.334,.836],[.262,.350,.770]],...chrome,.026,{n:hero?16:close?10:5,across:close?5:3,r0:0,r1:.020});
   for(const [y0,y1] of [[.756,.838],[.672,.738]])blob(prow,[[-.02,y0,y1],[.150,y0,y1-.002],[.196,y0,y1-.014],[.214,y0+.012,y1-.030]],deep,satin,.031,{n:close?8:4,across:3,r0:0,r1:.012});
   blob(prow,[[-.02,.364,.646],[.200,.364,.646],[.224,.376,.634]],deep,satin,.031,{n:close?8:4,across:close?4:2,r0:0,r1:.012});
   if(hi){const m=close?(hero?.052:.075):.14;for(let c=-.40;c<.40;c+=m)for(const s of [-1,1]){const at=x=>.505+s*(x-c)/.8,a=Math.max(0,Math.min(c-.110,c+.110)),b=Math.min(.214,c+.110);if(b-a>.012)line(prow,[[a,at(a)],[(a+b)/2,at((a+b)/2)],[b,at(b)]],close?.0030:.006,[.62,.64,.66],METAL,.036);}}
   // round lamps in pods on the inner slopes of the wings, small red lamps below them
   {const x=.520,y=.720,p=prow(x,y,0);if(!far){const L=[p[2]-dz(0)-.030],f=[[.020,.02],[.085,.03],[.112,.075],[.118,.130],[.108,.21],[.080,.30],[.030,.38]];
     g.loft(f.slice(1).map(([r,d])=>({x,z:p[2]-.085+d,w:2*r,bot:y-r*1.10,top:y+r,e:2})),{seg:close?20:10,sub:close?2:1,c:paint,m:PAINT});
     lamp([x,y,L[0]-.040],[.06,.02,-1],.086,{ring:steel,c:[.80,.80,.78],out:.024,bucket:.05});}
    else disc(prow,x,y,.060,[[.100,.0005,.0,clear,LENS]]);}
   if(hi)disc(prow,.520,.500,.006,[[.044,.034,.012,...chrome],[.034,.0005,.024,ruby,LENS]]);
   // ---- tail: long lamps low at the corners, a dark band with two windows in it ----
   blob(stern,[[.360,.330,.386],[.372,.322,.394],[.660,.322,.394],[.672,.330,.386]],ruby,LIGHT,.012,{n:8,across:close?4:2,r0:.010,r1:.010,rim:far?null:[.008,ink,satin,.014]});
   blob(back,[[.050,1.190,1.420],[.066,1.176,1.434],[.330,1.176,1.424],[.352,1.196,1.404]],[.030,.036,.042],gloss,.008,{n:hero?14:close?8:4,across:close?4:2,r0:.020,r1:.024,rim:far?null:[.010,...chrome,.014]});
   if(far)return;
   // ---- bonnet: its shut line, a vent each side of the cowl, wipers, the frame of the glass ----
   line(bonnet,[[.115,0],[.115,.180],[.150,.300],...range(close?10:hi?7:4,t=>{const d=mix(.220,.800,t);return [d,mix(.390,.600,smooth(t))];}),[.846,.560],[.852,0]],.0062,deep,seal,.004);
   if(close)rod([[.20,1.200,.860],[.26,1.230,.900],[.02,1.300,.950]],.0050,ink,satin,5);
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.970);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- flank: door, side glass in a bright frame, handle, the rubbing strips ----
   if(hi)line(side,dense(SEAM.slice(1,-1),close?.12:.18),.0050,shut,seal,.003);
   const G0=[[.985,1.176],[1.050,1.310],[1.135,1.440],[1.210,1.500],[1.780,1.530],[1.830,1.500],[1.985,1.200],[1.960,1.172],[1.010,1.164],[.985,1.176]],gl=(d,y,l=0)=>{const p=pane(d,Math.min(y,rail(d)[1]-.02));return [p[0]+l,p[1],p[2]];};
   if(hi)g.tube(dense(G0,close?.12:.14).map(([d,y])=>gl(d,y,.004)),.0085,.006,{sides:close?6:4,c:steel,m:CHROME});
   if(hi)g.tube([[1.330,1.166],[1.334,1.506]].map(([d,y])=>gl(d,y,.003)),.0070,.0070,{sides:4,c:steel,m:CHROME});
   blob(side,[[1.080,.900,.920],[1.100,.896,.924],[1.216,.896,.924],[1.232,.902,.918]],...chrome,.020,{n:10,across:3,r0:.010,r1:.008});
   // (the painted posts and sill round the door glass, over the edges of the pane)
   if(hi){const edge=y=>y<1.440?mix(.985,1.135,unit((y-1.176)/.264)):mix(1.135,1.260,(y-1.440)/.080),lead=y=>y<1.460?mix(.890,1.024,unit((y-1.18)/.28)):mix(1.024,1.110,(y-1.460)/.090),hind=y=>mix(1.996,1.836,unit((y-1.18)/.31));
    grid(g,range(close?10:5,t=>{const y=mix(1.100,1.520,t);return range(3,u=>gl(mix(lead(y)+.006,edge(y),u),y,.003));}),paint,PAINT);
    grid(g,range(close?10:5,t=>{const d=mix(.950,2.075,t);return [1.085,1.125,1.166].map(y=>gl(d,y,.003));}),paint,PAINT,true);
    grid(g,range(close?8:4,t=>{const y=mix(1.100,1.560,t);return [hind(y),2.085].map(d=>gl(d,y,.003));}),paint,PAINT);
    grid(g,range(close?8:4,t=>{const d=mix(1.180,2.070,t);return [mix(1.500,1.528,unit((d-1.21)/.57)),1.640].map(y=>gl(d,y,.003));}),paint,PAINT,true);}
   if(hi)line(side,range(close?20:12,t=>[mix(1.060,3.900,t),.990]),.0050,shut,seal,.004);
   // ---- the tail doors' lines, hinges ----
   {const [w,y0,y1]=GATE;line(back,dense([[0,y0],[w-.03,y0],[w,y0+.03],[w,y1-.06],[w-.05,y1],[0,y1]],.08),.0060,shut,seal,.005);line(back,dense([[0,y0],[0,y1]],.08),.0060,shut,seal,.005);}
   if(hi)blob(back,[[.030,.900,.928],[.046,.896,.932],[.150,.896,.932],[.166,.902,.926]],...chrome,.024,{n:8,across:3,r0:.008,r1:.008});
   if(hi)for(const y of [.600,.960])blob(back,[[.590,y-.014,y+.014],[.664,y-.014,y+.014]],...chrome,.016,{n:5,across:3,r0:.006,r1:.006});
   if(hi)drum([.420,.215,3.840],'z',[[.0005,-.30],[.030,-.30],[.030,.14],[.026,.144],[.023,.10],[.0005,.09]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.235,1.85,1.34,.030,1.60,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.090,-.12],[.110,-.02],[.090,.06],[.0005,.12]],steel,METAL,close?20:8);
  }
  // One fine yellow line on each tyre.
  if(!ctx.employeeDairyOriginal)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.030,.0010],[R-.032,.0060],[R-.044,.0060],[R-.046,.0010]],[.95,.70,.030],enamel);}
  if(hero&&!ctx.employeeDairyOriginal)tag(ctx,.360,stern(0,.360,.012)[2],1,'MILK 2',[.012,.012,.013],[.70,.86,.14],.240,.080);
 },
 };
}

export function openers12t(kit,{tools,moving,carve,lacquer}){
 const {C,CHROME,METAL,steel,black,rubber,enamel,range,grid}=kit;
 const cloth=C(.70,.03,.10),sheen=C(.38,.30,.30),cream=[.70,.67,.60],white=[.80,.80,.77],wood=[.40,.20,.075],chrome=[steel,CHROME],glass=C(.10,.05,.95),sky=[.05,.22,.50];
 return {
 // Two doors in the tail swing out from its corners; behind them a planked floor, crates of bottles on racks and two churns.
 milkvan(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,form,rod,drum}=tools(ctx),{wall,back}=outside(ctx),[w,h0,h1]=GATE;
  const T=.030,lining=[cream,sheen],tails=[-1,1].map(s=>[8,s*(w+.008),1,L0-.020]),skin=r=>lacquer(r)&&r[5]>.3?[T,...lining]:null;
  // The flat deck at the height of the crease, which closes the body under a glazed cabin, has no place in a van.
  carve(ctx,[{pick:([x,y,d],t)=>t<parts.cabin&&y>BELT-.090&&Math.abs(x)<(d>3.84?w-.01:.725)&&d>1.10&&d<3.945}],kit);
  for(const j of [0,1])carve(ctx,[{pick:([x,y,d])=>d>3.55&&(j?x>0:x<0)&&Math.abs(x)<w+.10&&y>h0-.3&&y<h1+.12&&Math.abs(dz(d)-back(x,y)[2])<.060,cut:[[j?1:-1,0,0,w],[0,1,0,h1],[0,-1,0,-h0]],hinge:tails[j],back:skin,jamb:([x,y,d])=>Math.abs(x)<.002?null:[x,y,d-.050]}],kit);
  tails.forEach((hinge,j)=>moving(ctx,hinge,()=>{const s=j?1:-1;
   for(const [v0,v1] of [[.500,.860],[1.170,1.440]])grid(g,range(6,t=>range(6,u=>{const x=mix(.050,w-.050,t),y=mix(v0,v1,u),e=Math.min(1,6*t,6*(1-t),6*u,6*(1-u)),o=back(s*x,y);return [s*x,y,o[2]-T-.004-.014*e];})),v0<1?cream:[.030,.036,.042],v0<1?sheen:glass,s>0);
   box(s*.300,.960,back(.3,.96)[2]-dz(0)-T-.026,.44,.022,.026,...chrome);}));
  const F=.440,Z0=2.060,Z1=3.900,at=(x,y,d)=>[x,y,dz(d)],inner=(d,y)=>Math.min(.750,wall(d,y)[0]-.045);
  for(let j=0;j<10;j++){const x=-.630+j*.126;grid(g,range(2,t=>[.004,.122].map(o=>at(x+o,F,mix(Z0,Z1,t)))),wood.map(v=>v*(j%2?1:.82)),sheen,true);if(j)box(x,F+.001,(Z0+Z1)/2,.008,.006,Z1-Z0,steel,METAL);}
  grid(g,range(4,u=>{const x=mix(-w,w,u);return [at(x,F,Z1),[x,h0-.001,back(x,h0)[2]-.004]];}),steel,METAL,true);
  // walls ribbed below and flat above, the round frame of the doorway, the roof with its hoops, a partition behind the cab
  for(const s of [-1,1]){const m=44;
   grid(g,range(m,t=>{const d=mix(Z0,Z1-.02,t),r=(Math.round(t*m)%2)*.010;return [[.800,inner(d,.9)],[1.040,inner(d,1.0)]].map(([y,x])=>at(s*(x-r),y,d));}),cream.map(v=>v*.72),sheen,s>0);
   grid(g,range(4,t=>[[F,.626],[.796,.626],[.800,.740]].map(([y,x])=>at(s*x,y,mix(Z0,Z1-.02,t)))),black,rubber,s>0);
   grid(g,range(14,t=>{const d=mix(Z0,3.780,t);return range(5,v=>{const y=mix(1.040,Math.max(1.05,ctx.rail(d)[1]-.060),v);return at(s*inner(d,y),y,d);});}),cream,sheen,s>0);
   box(s*.738,1.044,(Z0+3.78)/2,.016,.022,3.78-Z0-.04,...chrome);
   grid(g,range(8,t=>{const y=mix(h0,h1-.02,t);return [w,mix(w,.72,.5),.735].map(x=>{const q=Math.min(x,inner(3.66,y)+.01);return [s*q,y,back(Math.min(q,w),y)[2]-.052];});}),cream,sheen,s<0);}
  grid(g,range(10,t=>range(6,u=>{const d=mix(Z0,3.700,t),x=mix(-.640,.640,u);return at(x,ctx.rail(d)[1]-.045-.010*(x/.64)**2,d);})),cream,cloth,true);
  for(const d of [2.40,2.90,3.40])rod(range(8,u=>{const x=mix(-.620,.620,u);return [x,ctx.rail(d)[1]-.058-.012*(x/.62)**2,d];}),.012,...chrome,6);
  grid(g,range(5,u=>[F,1.02,1.56].map(y=>at(mix(-.730,.730,u)*(y>1.2?.90:1),y,Z0))),cream.map(v=>v*.5),sheen);
  // racks along both walls: a shelf over the wheel boxes, crates of bottles on two levels
  const crate=(x,y,d,W,D,c)=>{for(const s of [-1,1]){box(x+s*(W/2-.008),y+.070,d,.016,.140,D,c,enamel);box(x,y+.070,d+s*(D/2-.008),W-.03,.140,.016,c,enamel);}box(x,y+.008,d,W,.016,D,c,enamel);
   for(let i=0;i<2;i++)for(let j=0;j<3;j++){const p=[x+(i-.5)*W*.46,y+.016,d+(j-1)*D*.30];drum(p,'y',[[.036,0],[.038,.020],[.038,.120],[.018,.170],[.018,.196]],white,glass,8);drum(p,'y',[[.022,.190],[.022,.206],[.0005,.210]],j%2?sky:steel,METAL,8);}};
  for(const s of [-1,1]){box(s*.560,.822,2.960,.36,.016,1.72,steel,METAL);for(const d of [2.14,2.96,3.74])rod([[s*.392,F,d],[s*.392,1.180,d]],.010,...chrome,6);rod([[s*.392,1.180,2.14],[s*.392,1.180,3.74]],.010,...chrome,6);
   for(let j=0;j<4;j++)crate(s*.560,.834,2.360+j*.390,.30,.35,j%2?sky:[.62,.020,.020]);}
  for(const [x,d] of [[-.180,3.340],[.190,3.480]]){drum([x,F+.004,d],'y',[[.0005,0],[.126,0],[.130,.020],[.130,.340],[.120,.380],[.080,.440],[.078,.480],[.098,.486],[.100,.520],[.0005,.530]],steel,METAL,26);drum([x,F+.004,d],'y',[[.134,.140],[.138,.150],[.134,.160]],steel,CHROME,26);
   for(const s of [-1,1])rod([[x+s*.078,F+.440,d],[x+s*.150,F+.450,d],[x+s*.150,F+.370,d],[x+s*.128,F+.350,d]],.010,...chrome,6);}
  crate(-.010,F+.004,2.700,.34,.40,sky);crate(-.010,F+.160,2.700,.34,.40,[.62,.020,.020]);
  // cab: floor
  grid(g,range(3,u=>[1.000,Z0].map(d=>at(mix(-.640,.640,u),.430,d))),black,rubber);void paint;void PAINT;
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12T,wheels:WHEELS12T,features:features12t,openers:openers12t};
