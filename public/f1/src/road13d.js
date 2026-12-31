// The short-tailed endurance coupe of 1970, one of the 2013 Red Line Club releases, in the form of road25c.js: twin lamps
// on the slope of the wings, a narrow cabin with a ladder roof, two upswept tail fins with a trough between them, a flat
// twelve under a level fan. From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {overWing} from './roadconv-kit.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.18,.25,.32,.40,.48,.56,.64,.72,.80,.88,.94,1],[0,.08,.17,.30,.44,.58,.72,.84,.93,1]];
const SPLIT=2.300;

export const SHAPES13D={
 k917:{
  front:1.040,length:4.250,fairing:.13,crisp:.012,clearance:.030,fan:30,well:.62,ownDoors:true,valley:true,dish:true,eye:.225,rhd:true,
  shoulder:[.16,.12],sill:.095,flare:[0,.5,.6],arches:[null,[.376,0,0,.70]],columns:22,crease:{half:d=>mix(.400,.420,smooth((d-2.30)/.30)),share:.50},
  shoulderAt:d=>{const m=smooth((d-1.40)/.30)*(1-smooth((d-2.35)/.40)),e=smooth(d/.40),r=smooth((d-3.05)/.70);return [mix(.110,mix(.200,.090,m),e)*mix(1,.36,r),mix(.080,mix(.170,.070,m),e)*mix(1,.30,r)];},
  body:[[0,.270,.262,.690],[.05,.302,.322,.790],[.15,.352,.414,.878],[.32,.420,.532,.938],[.56,.488,.652,.970],[.80,.540,.724,.984],[1.06,.582,.752,.986],[1.30,.612,.736,.970],[1.55,.634,.692,.950],[2.05,.640,.668,.944],[2.30,.640,.688,.948],
   [2.55,.650,.720,.958],[2.85,.664,.752,.974],[3.15,.682,.782,.986],[3.45,.694,.808,.990],[3.75,.704,.832,.986],[4.00,.716,.858,.974],[4.150,.728,.884,.964],[4.250,.738,.900,.956]],
  nose:[[.080,.050],[.110,.020],[.170,.004],[.230,0],[.262,.006]],
  tail:[[.640,.030],[.735,.020],[.790,.004],[.860,0],[.896,.004]],
  sweep:[.170,.012],relief:(u,y,dir)=>dir>0?-.125*(1-smooth((u-.405)/.045)):0,
  roof:[[1.200,.650],[1.290,.716],[1.390,.782],[1.500,.846],[1.610,.894],[1.720,0],[2.100,.921],[2.290,.912],[2.480,.886],[2.700,.842],[2.940,.786],[3.140,.735]],pull:.110,
  cabin:{a:1.130,b:1.700,c:2.290,d:3.200,base:.520,roof:.345,door:2.090,quarter:2.110,crown:.018,round:.130,blend:.22,margin:[.900,.620],trim:.014,header:.050,pillarless:true,own:true,frit:.60,pull:[.400,.110,-.010,-.020],heel:.712,
   plan:d=>.115*smooth((d-2.30)/.75),outline:[[1.715,.700,.700],[1.735,.688,.724],[1.800,.684,.800],[1.838,.684,.838],[1.870,.684,.852],[2.045,.684,.864],[2.088,.690,.856],[2.106,.720,.826],[2.110,.760,.760]]},
  seat:1.86,trimming:['#1b1c20','#2a2c31'],cuts:FINE,
  bonnet(d,x,{yc,yh,w}){
   // ahead: a low flat lid between two round wings. Behind the doors the metal rises to the sides of the roof and runs back almost level as two
   // broad fins, with a trough between their upright inner walls
   const k=smooth((d-.05)/.4),r=smooth((d-2.14)/.34),q=smooth((d-3.60)/.62),fore=mix(yc,yh,smooth((x-mix(.24,.340,k))/mix(.40,.270,k)));if(r<=0)return fore;
   const hi=mix(mix(.900,.850,smooth((d-2.35)/1.05)),.902,q*q),in0=mix(.400,.420,smooth((d-2.30)/.30)),rx=k917Shoulder(d)[0],u=unit((x-in0)/(w-rx-in0)),fin=x<in0?mix(yc,hi,smooth((x-in0+.036)/.036)):mix(hi,yh,mix(u**1.25,u,.4));
   return mix(fore,fin,r);
  },
  sideWidth(d,y,{w,t,axles}){
   const mid=smooth((d-1.42)/.24)*(1-smooth((d-2.45)/.35));
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-(r+.030);o=Math.max(o,.012*smooth((.09-q)/.09));});
   return w+.008*Math.sin(Math.PI*Math.min(1,t*1.1))-.040*t**2.6-mid*.014*bump(y-.52,.11)+mid*.014*smooth((.235-y)/.012)+o;
  },
  // behind the rear wheel the skin is no more than a shelf, high over the gearbox
  hem:(d,open)=>Math.max(open,mix(0,mix(.650,.735,smooth((d-3.45)/.75)),smooth((d-3.34)/.05))),
  floor:d=>mix(mix(.080,.070,smooth((d-.2)/.4)),mix(.600,.690,smooth((d-3.5)/.7)),smooth((d-3.33)/.06)),
 },
};
const k917Shoulder=SHAPES13D.k917.shoulderAt;
export const WHEELS13D={
 // black, five short fat spokes round a copper-coloured nut
 k917:{count:5,width:.0420,lip:.020,twist:0,caliper:'#33363a',dish:.030,hub:true,cap:'#c79a86',taper:[1.0,.90,1.10,1.50]},
};

export function features13d(kit){
 const {C,LIGHT,LENS,CHROME,METAL,dark,steel,red,enamel,grille,seal,range,tint,grid}=kit;
 const {spin,turned,shop}=clubTools(kit),{dense}=forms26(kit),{branded}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],clear=[.80,.83,.86],orange=[1,.19,.018],chrome=[steel,CHROME],trimmed=C(.26,.15,.70);
 return {

 k917(ctx,opt={}){
  const {g,G,S,hero,close,hi,far,paint,PAINT,rear,bonnet,side,dz,line,twin,blob,prow,stern,screen,pane}=ctx,{rod,drum,box}=shop(ctx),wing=overWing(ctx),{band=true,letters=true,boxes}=opt;
  const shut=tint(paint,.15),edge=tint(paint,.9),deck=(x,d,l)=>bonnet(d,x,l),n=hero?22:close?14:hi?8:4,ax=S.front+G.WB;
  const disc=(f,x,y,r,l,rings,ry=r)=>{const m=close?(hero?24:16):hi?10:5;for(const [r0,r1,q,c,k] of rings)grid(g,range(m,t=>[r0,r1].map(v=>f(x+r*v*Math.cos(t*2*Math.PI),y+ry*v*Math.sin(t*2*Math.PI),l+q))),c,k);};
  // (the finish darkens the deck under a cabin, as far as a plain oblong reaches: the fins stand in the open)
  for(let i=0;i<g.n;i++){const o=i*17,d=g.v[o+2]-G.z0;if(Math.abs(g.v[o+12]-1.02)<.004&&(d>2.12&&Math.abs(g.v[o])>.375||d>3.14))g.v[o+12]=1;}
  // The chin is orange right across, up to a level line, and so is a strip along each sill.
  if(band)for(let i=0;i<g.n;i++){const o=i*17,y=g.v[o+1],d=g.v[o+2]-G.z0;if(y<.225&&d<.62&&[0,1,2].every(k=>Math.abs(g.v[o+6+k]-paint[k])<1e-5)){for(let k=0;k<3;k++)g.v[o+6+k]=orange[k];for(let k=0;k<4;k++)g.v[o+9+k]=trimmed[k];}}
  twin(()=>{
   const lipC=band?[orange,trimmed]:[edge,PAINT];
   if(band){
   grid(g,range(close?5:2,t=>range(n,u=>prow(mix(0,1.10,u),mix(.262,.100,t),.0070))),orange,trimmed);
   grid(g,range(close?5:2,t=>range(far?2:hi?7:4,u=>side(mix(.055,S.front-Math.sqrt(Math.max(.001,(G.rF+.030)**2-(mix(.262,.100,t)-G.rF)**2)),u),mix(.262,.100,t),.0070))),orange,trimmed);
   {const D=y=>[S.front+Math.sqrt((G.rF+.030)**2-(y-G.rF)**2)+.01,ax-Math.sqrt((G.rR+.030)**2-(y-G.rR)**2)-.01];
    grid(g,[.205,.150,.100].map(y=>range(far?2:hi?14:6,u=>{const [a,b]=D(y);return side(mix(a,b,u),y,.0040);})),orange,trimmed);
    if(hi)line(side,dense(D(.216).map(d=>[d,.216]),.14),.0060,deep,seal,.004);}
   }
   // Three slots side by side in the lip of the nose, upright walls between them.
   blob(prow,[[-.02,.150,.226],[.255,.150,.226],[.275,.154,.222]],deep,grille,.012,{n:close?10:4,across:3,r0:0,r1:.012,rim:far?null:[.007,...lipC,.013]});
   blob(prow,[[.318,.152,.226],[.332,.150,.228],[.440,.156,.226],[.492,.172,.216]],deep,grille,.012,{n:close?10:4,across:3,r0:.012,r1:.040,rim:far?null:[.007,...lipC,.013]});
   if(hi)for(let j=1;j<(close?4:3);j++){const y=mix(.150,.226,j/(close?4:3));line(prow,[[0,y],[.250,y]],.0030,[.16,.165,.17],METAL,.016);}
   // The tall lamp covers: rounded panes that climb each wing from the lip almost to its crest, two round lamps one above the other behind them.
   const eye=[[.085,.640,.775],[.110,.610,.815],[.200,.592,.872],[.340,.588,.906],[.480,.596,.916],[.590,.612,.900],[.622,.640,.868]];
   blob(wing,eye,[.20,.21,.225],C(.10,.35,.90),.011,{n:close?24:10,across:close?8:4,r0:.030,r1:.050,rim:far?null:[.0085,ink,seal,.010]});
   for(const [d,x,r] of far?[[.33,.75,.090]]:[[.190,.735,.062],[.400,.752,.078]])disc((a,b,l)=>wing(b,a,l),x,d,r,.015,close?[[.88,1,.002,...chrome],[.56,.90,.001,[.80,.82,.84],LENS],[.0005,.57,.007,[.93,.94,.95],LENS]]:[[.0005,1,0,clear,LENS]],r*1.12);
   if(band&&hi)line(wing,dense([[.120,.560],[.300,.545],[.480,.552],[.640,.590]],.06),.0130,orange,trimmed,.006);
   if(far)return;
   // Louvres on the crest of each wing, over the wheel.
   if(hi)for(let j=0;j<(close?8:4);j++){const d=.930+j*(close?.0340:.070);line(deck,[[.640,d],[.840,d+.006]],.0085,deep,seal,.004);}
   // The lid in the nose, narrower towards the lip, with a step along its front.
   line(bonnet,dense([[.120,0],[.124,.270],[.150,.300],[.700,.372],[.745,.345],[.752,0]],.08),.0050,shut,seal,.003);line(bonnet,dense([[.300,0],[.300,.262]],.12),.0038,shut,seal,.003);
   line(side,dense([[1.440,.650],[1.436,.420],[1.420,.110]],.1),.0046,shut,seal,.003);
   // Door: it runs up into the roof; two bright ribs behind it; a flush catch.
   const door=[[1.545,.655],[1.530,.600],[1.545,.250],[2.030,.250],[2.075,.300],[2.090,.655]];if(hi)line(side,close?dense(door,.12):door,.0050,shut,seal,.003);
   for(const d of [2.150,2.222])line(side,dense([[d,.255],[d,.655]],.1),.0060,edge,PAINT,.007);
   blob(side,[[1.985,.600,.616],[2.060,.600,.618]],...chrome,.010,{n:6,across:2,r0:.007,r1:.007});
   // Where the tail parts from the cabin; a cut for the brakes in the haunch.
   line(side,dense([[SPLIT,.660],[SPLIT,.110]],.1),.0062,deep,seal,.004);line(bonnet,dense([[SPLIT,.560],[SPLIT,.860]],.1),.0062,deep,seal,.004);
   blob(side,[[2.450,.596,.650],[2.560,.576,.664],[2.690,.584,.654]],deep,grille,.004,{n:close?12:6,across:3,r0:.030,r1:.024,rim:[.007,edge,PAINT,.007]});
   // The deck between them ends a hand's breadth sooner, in a low panel.
   if(!far)grid(g,[.736,.728,.690,.645].map((y,i)=>range(close?6:3,u=>{const p=bonnet(4.250,mix(0,.398,u));return [p[0],y,p[2]+(i?.004:-.004)];})),paint,PAINT,false);
   // The two fins are cut off square: a thin turned edge along each top, two round red lamps in each end.
   g.tube(range(hero?16:close?10:5,t=>{const x=mix(.424,.930,t),p=bonnet(4.236,x,.002);return p;}),.0100,.0100,{sides:close?6:4,c:edge,m:PAINT,up:[0,1,0]});
   // (boxes: square lamps on a dark frame under each fin instead)
   if(boxes){box(.700,.690,4.150,.400,.130,.090,ink,satin);box(.760,.678,4.198,.150,.070,.010,red,LIGHT);box(.660,.678,4.198,.036,.070,.010,orange,LENS);rod([[.500,.660,4.05],[.380,.340,3.90]],.030,ink,satin,close?6:4);rod([[.880,.660,4.05],[.700,.400,3.86]],.030,ink,satin,close?6:4);}
   else for(const [x,y] of [[.800,.812],[.655,.812]]){const p=rear(x,y,0),at=turned([x,y,p[2]+.002],[0,.02,1]);if(hi)spin(g,at,[[.050,-.01],[.051,.010],[.045,.014],[.041,.008]],close?20:10,ink,gloss);spin(g,at,[[.042,.008],[.030,.018],[.0005,.022]],close?16:8,red,LIGHT);}
  });
  // Painted metal between the deck and the glass, ahead of the screen and behind the engine cover.
  if(!far)for(const [k,t0,d0,back] of [[0,.030,1.075,false],[2,.965,3.330,true]]){
   const m=hero?20:close?12:8,W=k?1.04:.99;
   grid(g,(q=>back?q.reverse():q)([0,.35,.7,1].map(v=>range(m,t=>{const u=mix(-W,W,t),p=screen(k,t0,u),x=p[0]*mix(1.04,1,v),D=d0+(k?-.03:.10)*Math.abs(u)**2,b=bonnet(D,Math.abs(x)),z=mix(D,p[2]-G.z0,v);return [x,mix(b[1]+.003,p[1]+.005,k?v**1.6:v**1.25),dz(z)];}))),paint,PAINT);
   if(hi)line(k?(d,x)=>{const p=screen(2,.955,x);return [p[0],p[1]+.007,p[2]];}:(d,x)=>{const p=screen(0,.040,x);return [p[0],p[1]+.007,p[2]];},range(m,t=>[0,mix(-1,1,t)*(k?.55:.93)]),.0060,deep,seal,.001);
  }
  if(hi){
   // Two ladders of slats let into the roof where the tall engine's heat gets out, the doors cut well into it.
   const top=(u,t,l)=>{const p=screen(1,t,u);return [p[0],p[1]+l,p[2]];};
   twin(()=>{line(top,[[.95,.06],[.62,.08],[.56,.14],[.56,.66],[.64,.74],[.95,.76]],.0046,shut,seal,.004);
    const e=range(hero?18:9,t=>{const p=screen(2,mix(.05,.94,t),.545);return [p[0],p[1]+.005,p[2]];});g.tube(e,.0085,.0085,{sides:hero?6:4,c:edge,m:PAINT,up:[0,1,0]});
    const w=[[1.720,.745],[1.930,.745],[1.920,.850],[1.750,.850],[1.720,.745]].map(([d,y])=>{const p=pane(d,y);return [p[0]+.006,p[1],p[2]];});g.tube(w,.0050,.0050,{sides:4,c:[.10,.105,.11],m:satin,up:[0,1,0]});});
   // Bars of clear plastic across the engine cover.
   for(let j=0;j<(close?7:4);j++){const t=mix(.10,.88,j/(close?6:3));g.tube(range(close?6:3,u=>{const p=screen(2,t,mix(-.53,.53,u));return [p[0],p[1]+.008,p[2]];}),.0120,.0045,{sides:close?6:4,c:[.52,.55,.58],m:LENS,up:[0,1,0]});}
   // One wiper standing across the screen.
   const a=screen(0,.06,.02),b=screen(0,.78,-.20);g.tube([a,b].map(([x,y,z])=>[x,y+.012,z-.008]),.0050,.0050,{sides:4,c:ink,m:satin,up:[0,1,0]});
  }
  // ---- frame ----
  ctx.frame=g.i.length;
  if(!far){
   box(0,.085,2.00,1.40,.020,2.10,ink,satin);
   // Open at the back: tubes, the ribbed gearbox in the middle, two short pipes either side of it, a cooler above.
   g.loft([[3.40,.36,.140,.430],[3.60,.32,.150,.440],[3.86,.27,.170,.410],[3.94,.20,.200,.360]].map(([d,w,b,t])=>({x:0,z:dz(d),w,bot:b,top:t,e:3.6})),{seg:close?16:8,sub:1,c:[.13,.135,.14],m:satin});
   if(hi)for(let j=0;j<(close?6:3);j++){const d=3.50+j*(close?.066:.130);box(0,.290,d,.36-.10*(d-3.5),.290-.12*(d-3.5),.012,[.20,.205,.21],METAL);}
   twin(()=>{for(const [x,y] of [[.300,.300],[.395,.330]])drum([x,y,3.960],'z',[[.036,-.60],[.037,.020],[.030,.022],[.029,-.14]],[.24,.235,.23],METAL,hero?20:close?12:7);
    for(const p of [[[.40,.580,3.36],[.330,.560,4.02]],[[.36,.180,3.36],[.330,.560,4.02]],[[.330,.560,4.02],[0,.570,4.05]],[[.36,.180,3.36],[.200,.220,3.90]],[[.200,.220,3.90],[.330,.560,4.02]]])rod(p,.014,[.52,.53,.54],METAL,close?8:5);});
   if(hi){box(0,.470,4.00,.300,.110,.050,ink,grille);for(let j=0;j<(close?6:3);j++)box(0,.424+j*(close?.018:.040),4.028,.290,.007,.006,[.36,.37,.385],METAL);}
  }
  // White letters round each tyre; the word is made up.
  if(hero&&letters){branded(ctx,0,'VELTRIX',G.rF-.056,.030,.62,-.9);branded(ctx,1,'VELTRIX',G.rR-.060,.032,.60,-.9);}
  // The fan seen through the engine cover on the meshes that do not open; the opener models the engine in full.
  if(close&&!hero){box(0,.500,2.86,.60,.12,.86,dark,satin);drum([0,.660,2.84],'y',[[.165,-.05],[.172,.010],[.158,.014],[.150,-.004],[.0005,0]],[.40,.41,.43],METAL,18);}
 },
 };
}

export function openers13d(kit,{tools,each,carve,above,beside,hull,lacquer}){
 const {C,CHROME,METAL,black,dark,steel,rubber,enamel,grille,range,grid,pair}=kit,{coil}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.012,.013,.015],silver=C(.30,.88,.20),resin=[.50,.36,.13],pale=[.60,.60,.58],chrome=[steel,CHROME];
 return {
 k917(ctx,parts){
  const {g,G,S,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.640,4.130],ax=S.front+G.WB,{rR}=G,half=G.trackR/2-G.wR/2,E=SPLIT;
  const tail=beside(hull([[E,-.4],[E,2],[5.5,2],[5.5,-.4]])),far=([x,y,d])=>d>E-.02;
  carve(ctx,[
   {pick:([x,y,d],t)=>t<parts.cabin&&d>E+.01&&Math.abs(x)<.66&&(y<.33||Math.abs(x)>.55&&Math.abs(x)<.66&&Math.hypot(d-ax,y-rR)<rR+.030)},
   // (nor is there sheet metal under the glass)
   {pick:([x,y,d],t)=>t<parts.cabin&&d>E+.03&&d<3.24&&Math.abs(x)<.50&&y>.56,cut:above([[.36,2.40],[.33,3.14],[-.33,3.14],[-.36,2.40]]),rest:hinge},
   {pick:(c,t)=>t<parts.interior&&far(c),cut:tail,hinge,back:r=>lacquer(r)?[.012,ctx.paint.map(v=>v*.45+.004),ctx.PAINT]:null},
   {pick:(c,t)=>t>=parts.features&&t<ctx.frame&&far(c),cut:tail,hinge},
  ],kit);
  // Bulkhead with a small window, belly pan, a frame of thin tubes.
  const wall=[[.930,.110],[.930,.560],[.880,.650],[.600,.700],[.520,.820],[.410,.905],[0,.920]];
  grid(g,[...wall,...wall.slice(0,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[[x,y,dz(E+.006)],[x*.94,.11,dz(E+.030)]]),[.42,.43,.45],METAL,true);
  grid(g,range(6,t=>[.770,.870].map(y=>[mix(-.28,.28,t),y,dz(E+.012+.024*(.920-y)/.8)])),black,grille,true);
  box(0,.095,2.90,1.20,.020,1.16,ink,satin);
  pair(g,()=>{
   for(const p of [[[.46,.64,2.34],[.40,.580,3.36]],[[.50,.16,2.34],[.36,.180,3.36]],[[.50,.16,2.34],[.47,.61,2.86]],[[.36,.180,3.36],[.47,.61,2.86]],[[.40,.580,3.36],[.36,.180,3.36]]])rod(p,.014,[.52,.53,.54],METAL,8);
   // Six finned barrels a side lying flat, a long cam cover outside them, plugs and leads, a trumpet to each over the top.
   each(6,2.480,3.180,d=>{each(5,.205,.325,x=>form(x,[[d-.052,.008,.300,.448],[d+.052,.008,.300,.448]],alloy,silver,{e:3,seg:8,sub:1}));
    drum([.200,.560,d],'y',[[.030,-.10],[.030,.052],[.036,.074],[.046,.086],[.043,.090],[.032,.076],[.026,.040]],pale,silver,14);drum([.200,.560,d],'y',[[.027,.044],[.0005,.040]],black,grille,9);
    pipe([[.350,.330,d],[.430,.290,d+.01],[.450,.230,mix(d,2.95,.35)],[.400,.200,3.10]],.022,pale,enamel,9);pipe([[.420,.452,d],[.330,.520,d+.02],[.110,.560,mix(d,3.24,.4)],[.070,.560,3.250]],.0052,ink,rubber,6);});
   form(.390,[[2.420,.10,.300,.440],[2.440,.13,.290,.456],[3.220,.13,.290,.456],[3.240,.10,.300,.440]],[.12,.125,.13],satin,{e:3.4,seg:16});each(7,2.48,3.18,d=>drum([.456,.374,d],'x',[[.010,-.004],[.010,.006],[.0005,.008]],steel,METAL,6));
   pipe([[.400,.200,3.05],[.360,.230,3.26],[.345,.300,3.42]],.044,pale,enamel,12);
   // the plastic air box between fan and trumpets
   form(.105,[[2.500,.05,.520,.600],[2.540,.09,.510,.618],[3.140,.09,.510,.618],[3.180,.05,.520,.600]],resin,gloss,{e:3,seg:14});
   const hub=half-.02;
   for(const [y0,y1] of [[.180,rR-.13],[.470,rR+.14]])for(const d of [ax-.42,ax+.14])rod([[.340,y0,d],[hub,y1,ax]],.013,...chrome,8);
   rod([[hub-.10,rR,ax],[.16,rR,ax]],.026,dark,cast,10);drum([hub-.04,rR,ax],'x',[[.0005,-.04],[.120,-.036],[.120,.012],[.0005,.016]],alloy,METAL,22);
   rod([[hub-.05,rR+.10,ax+.05],[.410,.620,ax+.02]],.019,[.80,.58,.03],enamel,10);coil(ctx,[(hub+.360)/2,rR+.12,ax+.03],.150,.038,6,.007,...chrome);
   form(.700,[[2.34,.26,.12,.44],[2.72,.22,.12,.42]],[.46,.47,.49],METAL,{e:4,seg:12});cap(.700,.452,2.50,.034,...chrome);
  });
  // Crankcase, the level fan in its ring with a dozen blades, the oil tank and its hoses.
  form(0,[[2.400,.36,.240,.500],[2.430,.40,.220,.520],[3.230,.40,.220,.520],[3.260,.36,.240,.500]],alloy,cast,{e:3.6,seg:18});
  drum([0,.640,2.840],'y',[[.150,-.10],[.168,-.050],[.176,.020],[.170,.030],[.158,.024],[.154,-.030]],resin,gloss,34);drum([0,.640,2.840],'y',[[.155,-.026],[.0005,-.030]],black,grille,20);
  each(12,0,Math.PI*11/6,a=>grid(g,[.040,.150].map(r=>[-1,1].map(s=>{const b=a+s*(r<.1?.26:.13);return [r*Math.cos(b),.640+s*.012,dz(2.840)+r*Math.sin(b)];})),alloy,silver,true));
  drum([0,.640,2.840],'y',[[.050,-.03],[.050,.012],[.040,.024],[.016,.030],[.0005,.032]],alloy,METAL,20);
  form(0,[[3.260,.34,.150,.500],[3.340,.36,.140,.460],[3.420,.36,.140,.430]],alloy,cast,{e:3.4,seg:16});pair(g,()=>drum([.075,.560,3.280],'y',[[.040,-.06],[.040,.030],[.030,.044],[.0005,.046]],[.55,.10,.03],enamel,16));
  form(-.460,[[2.350,.15,.52,.680],[2.365,.18,.51,.694],[2.460,.18,.51,.694],[2.475,.15,.52,.680]],alloy,METAL,{e:4,seg:14});cap(-.460,.702,2.412,.026,...chrome);pipe([[-.460,.560,2.47],[-.520,.500,2.70],[-.500,.440,3.10],[-.200,.460,3.34]],.016,ink,rubber,10);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES13D,wheels:WHEELS13D,features:features13d,openers:openers13d};
