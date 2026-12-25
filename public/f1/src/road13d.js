// The short-tailed endurance coupe of 1970, one of the 2013 Red Line Club releases, in the form of road25c.js: twin lamps
// on the slope of the wings, a narrow cabin with a ladder roof, two upswept tail fins with a trough between them, a flat
// twelve under a level fan. From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.18,.25,.32,.40,.48,.56,.64,.72,.80,.88,.94,1],[0,.08,.17,.30,.44,.58,.72,.84,.93,1]];
const SPLIT=2.300;

export const SHAPES13D={
 k917:{
  front:1.040,length:4.250,fairing:.13,crisp:.012,clearance:.030,fan:32,well:.62,ownDoors:true,valley:true,eye:.205,rhd:true,
  shoulder:[.16,.12],sill:.095,flare:[0,.5,.6],arches:[null,[.376,0,0,.70]],
  shoulderAt:d=>{const m=smooth((d-1.40)/.30)*(1-smooth((d-2.35)/.40)),e=smooth(d/.40),r=smooth((d-3.45)/.45);return [mix(.050,mix(.200,.090,m),e)*mix(1,.40,r),mix(.030,mix(.165,.070,m),e)*mix(1,.30,r)];},
  body:[[0,.300,.290,.690],[.05,.340,.342,.778],[.15,.390,.446,.866],[.32,.448,.568,.930],[.56,.510,.672,.968],[.80,.556,.730,.984],[1.06,.592,.744,.984],[1.30,.622,.722,.968],[1.55,.648,.698,.950],[2.05,.664,.694,.944],[2.40,.668,.714,.952],
   [2.75,.662,.752,.972],[3.05,.656,.786,.986],[3.35,.656,.802,.990],[3.65,.664,.808,.990],[3.95,.690,.816,.980],[4.15,.724,.828,.966],[4.250,.744,.834,.956]],
  nose:[[.080,.060],[.110,.028],[.170,.010],[.250,0],[.286,.002]],
  tail:[[.560,.050],[.660,.034],[.740,.014],[.790,0],[.830,.004]],
  sweep:[.200,.030],
  roof:[[1.13,.632],[1.24,.716],[1.36,.794],[1.50,.870],[1.64,.914],[1.90,0],[2.24,.926],[2.50,.892],[2.84,.832],[3.14,.774]],pull:.120,
  cabin:{a:1.120,b:1.640,c:2.270,d:3.260,base:.640,roof:.430,door:2.090,quarter:2.100,crown:.020,round:.090,blend:.22,margin:[.950,.560],trim:.014,header:.050,drop:.04,pillarless:true,own:true,frit:.76,pull:[.260,.150,-.020,-.060]},
  seat:1.86,trimming:['#1b1c20','#2a2c31'],cuts:FINE,
  bonnet(d,x,{yc,yh}){
   // a low flat centre between the wings; behind the cabin a trough between two fins
   // (the fins keep clear of the cabin's back corners and close in once they are past it)
   const k=smooth((d-.05)/.4),r=smooth((d-2.45)/.45),q=smooth((d-3.22)/.60);
   return mix(yc,yh,smooth((x-mix(.20,mix(.42,mix(.40,.33,q),r),k))/mix(.40,mix(.30,mix(.35,.31,q),r),k)));
  },
  sideWidth(d,y,{w,t,axles}){
   const mid=smooth((d-1.42)/.24)*(1-smooth((d-2.45)/.35));
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-(r+.030);o=Math.max(o,.012*smooth((.09-q)/.09));});
   return w+.008*Math.sin(Math.PI*Math.min(1,t*1.1))-.044*t**2.6-mid*.014*bump(y-.52,.11)+mid*.014*smooth((.235-y)/.012)+o;
  },
  // behind the rear wheel the skin is no more than a shelf, high over the gearbox
  hem:(d,open)=>Math.max(open,mix(0,mix(.650,.670,unit((d-3.5)/.7)),smooth((d-3.34)/.05))),
  floor:d=>mix(mix(.080,.070,smooth((d-.2)/.4)),.600,smooth((d-3.33)/.06)),
 },
};
export const WHEELS13D={
 // black, five short fat spokes round a copper-coloured nut
 k917:{count:5,width:.0420,lip:.020,twist:0,caliper:'#33363a',dish:.030,hub:true,cap:'#c79a86',taper:[1.0,.90,1.10,1.50]},
};

export function features13d(kit){
 const {C,LIGHT,LENS,CHROME,METAL,dark,steel,red,enamel,grille,seal,range,tint,grid}=kit;
 const {spin,turned,shop}=clubTools(kit),{dense}=forms26(kit),{branded}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],clear=[.80,.83,.86],orange=[1,.19,.018],chrome=[steel,CHROME],trimmed=C(.26,.15,.70);
 return {
 k917(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,rear,bonnet,side,dz,line,twin,blob,prow,stern,screen,pane}=ctx,{rod,drum,box}=shop(ctx);
  const shut=tint(paint,.15),edge=tint(paint,.9),deck=(x,d,l)=>bonnet(d,x,l),n=hero?22:close?14:hi?8:4,ax=S.front+G.WB;
  const disc=(f,x,y,r,l,rings,ry=r)=>{const m=close?(hero?24:16):hi?10:5;for(const [r0,r1,q,c,k] of rings)grid(g,range(m,t=>[r0,r1].map(v=>f(x+r*v*Math.cos(t*2*Math.PI),y+ry*v*Math.sin(t*2*Math.PI),l+q))),c,k);};
  // (the dark hem under the cabin's back corners shows between the fins: it is painted there)
  for(let i=0;i<g.n;i++){const o=i*17,d=g.v[o+2]-G.z0;if(d>2.5&&d<3.6&&g.v[o+1]>.50&&g.v[o+1]<.82&&Math.abs(g.v[o])>.36&&Math.abs(g.v[o])<.70&&g.v[o+16]===0&&[0,1,2].every(k=>g.v[o+6+k]<.06)){for(let k=0;k<3;k++)g.v[o+6+k]=paint[k];for(let k=0;k<4;k++)g.v[o+9+k]=PAINT[k];}}
  // The chin is orange right across, up to a level line, and so is a strip along each sill.
  for(let i=0;i<g.n;i++){const o=i*17,y=g.v[o+1],d=g.v[o+2]-G.z0;if(y<.225&&d<.62&&[0,1,2].every(k=>Math.abs(g.v[o+6+k]-paint[k])<1e-5)){for(let k=0;k<3;k++)g.v[o+6+k]=orange[k];for(let k=0;k<4;k++)g.v[o+9+k]=trimmed[k];}}
  twin(()=>{
   grid(g,range(close?5:2,t=>range(n,u=>prow(mix(0,1.10,u),mix(.262,.100,t),.0070))),orange,trimmed);
   grid(g,range(close?5:2,t=>range(far?2:hi?7:4,u=>side(mix(.055,S.front-Math.sqrt(Math.max(.001,(G.rF+.030)**2-(mix(.262,.100,t)-G.rF)**2)),u),mix(.262,.100,t),.0070))),orange,trimmed);
   {const D=y=>[S.front+Math.sqrt((G.rF+.030)**2-(y-G.rF)**2)+.01,ax-Math.sqrt((G.rR+.030)**2-(y-G.rR)**2)-.01];
    grid(g,[.205,.150,.100].map(y=>range(far?2:hi?14:6,u=>{const [a,b]=D(y);return side(mix(a,b,u),y,.0040);})),orange,trimmed);
    if(hi)line(side,dense(D(.216).map(d=>[d,.216]),.14),.0060,deep,seal,.004);}
   // A wide mouth in the chin for the oil cooler, a round duct at each end of it.
   blob(prow,[[-.02,.128,.206],[.330,.128,.206],[.380,.138,.198]],deep,grille,.006,{n:close?12:5,across:3,r0:0,r1:.024,rim:far?null:[.007,orange,trimmed,.010]});
   if(hi)for(let j=1;j<(close?5:3);j++){const y=mix(.128,.206,j/(close?5:3));line(prow,[[0,y],[.350,y]],.0034,[.36,.37,.385],METAL,.011);}
   blob(prow,[[.500,.136,.206],[.600,.140,.206]],deep,grille,.006,{n:close?9:4,across:3,r0:.030,r1:.030,rim:far?null:[.006,orange,trimmed,.010]});
   // Two lamps in a row behind one clear cover that follows the slope of the wing.
   const eye=[[.560,.190,.392],[.640,.130,.430],[.750,.118,.452],[.826,.150,.424]];
   blob(deck,eye,[.012,.013,.016],gloss,.004,{n:close?18:8,across:close?6:3,r0:.024,r1:.050,rim:far?null:[.007,edge,PAINT,.006]});
   for(const [x,d,r] of far?[[.690,.29,.080]]:[[.640,.296,.056],[.752,.292,.056]])disc(deck,x,d,r,.008,close?[[.86,1,.002,...chrome],[.52,.88,.002,[.52,.55,.58],LENS],[.0005,.53,.007,[.70,.73,.76],LENS]]:[[.0005,1,0,clear,LENS]],r*1.15);
   // Orange flashes round the lamps, as on the casting; black ducts in the nose that let the air out again.
   if(hi){line(deck,dense([[.540,.180],[.545,.400],[.600,.452],[.750,.476]],.06),.0150,orange,trimmed,.006);}
   blob(deck,[[.070,.470,.640],[.300,.470,.640],[.350,.490,.625]],deep,grille,.005,{n:close?12:5,across:3,r0:.020,r1:.024,rim:far?null:[.008,edge,PAINT,.008]});
   if(hi)for(let j=0;j<(close?5:3);j++){const d=.500+j*(close?.029:.058);line(deck,dense([[.082,d],[.322,d]],.12),.0060,[.050,.052,.060],satin,.010);}
   if(far)return;
   // Louvres on the crest of each wing, over the wheel.
   blob(deck,[[.690,.900,1.140],[.830,.900,1.140]],shut,PAINT,.002,{n:close?7:4,across:4,r0:.014,r1:.014,rim:[.006,edge,PAINT,.006]});
   if(hi)for(let j=0;j<(close?8:4);j++){const d=.916+j*(close?.0290:.060);line(deck,[[.700,d],[.820,d]],.0080,deep,seal,.007);}
   line(bonnet,dense([[.700,0],[.712,.400]],.12),.0040,shut,seal,.003);
   line(side,dense([[1.440,.650],[1.436,.420],[1.420,.110]],.1),.0046,shut,seal,.003);
   // Door: it runs up into the roof; two bright ribs behind it; a flush catch.
   const door=[[1.545,.655],[1.530,.600],[1.545,.250],[2.030,.250],[2.075,.300],[2.090,.655]];if(hi)line(side,close?dense(door,.12):door,.0050,shut,seal,.003);
   for(const d of [2.150,2.222])line(side,dense([[d,.255],[d,.655]],.1),.0060,edge,PAINT,.007);
   blob(side,[[1.985,.600,.616],[2.060,.600,.618]],...chrome,.010,{n:6,across:2,r0:.007,r1:.007});
   // Where the tail parts from the cabin; a cut for the brakes in the haunch.
   line(side,dense([[SPLIT,.660],[SPLIT,.110]],.1),.0062,deep,seal,.004);line(bonnet,dense([[SPLIT,.560],[SPLIT,.860]],.1),.0062,deep,seal,.004);
   blob(side,[[2.450,.596,.650],[2.560,.576,.664],[2.690,.584,.654]],deep,grille,.004,{n:close?12:6,across:3,r0:.030,r1:.024,rim:[.007,edge,PAINT,.007]});
   // The fins end in a thin turned edge; two round red lamps under each, set in the open back.
   g.tube(range(hero?20:close?12:6,t=>{const x=mix(.02,.925,t),p=bonnet(4.236,x,.004);return p;}),.0110,.0110,{sides:close?6:4,c:edge,m:PAINT,up:[0,1,0]});
   for(const [x,y] of [[.800,.735],[.690,.722]]){const p=rear(x,y,0),at=turned([x,y,p[2]+.002],[0,.02,1]);if(hi)spin(g,at,[[.044,-.01],[.045,.010],[.039,.014],[.036,.008]],close?20:10,ink,gloss);spin(g,at,[[.037,.008],[.026,.018],[.0005,.022]],close?16:8,red,LIGHT);}
   if(hi)line(rear,dense([[0,.690],[.60,.694]],.12),.0100,deep,seal,.004);
  });
  // Two long scoops stand beside the engine cover, square mouths forward, falling away along the fins.
  twin(()=>{
   const row=[[2.330,.560,.074,.176],[2.350,.560,.082,.186],[2.480,.566,.080,.176],[2.680,.580,.070,.128],[2.900,.600,.054,.066],[3.080,.616,.034,.014]].filter((_,i)=>hi||i!==1&&i!==3),base=(d,x)=>bonnet(d,x)[1];
   grid(g,row.map(([d,x,w,h])=>[[-1.06,-.02],[-1,.55],[-.88,.88],[-.45,1],[.45,1],[.88,.88],[1,.55],[1.06,-.02]].map(([k,v])=>[x+k*w,base(d,x)+(v>0?v*h:-.010),dz(d)])),paint,PAINT,true);
   grid(g,[.90,.06].map(v=>[-.86,0,.86].map(k=>[.560+k*.074,base(2.33,.56)+v*.176,dz(2.3335)])),deep,grille,true);
   if(hi)g.tube([[-1.04,.0],[-1,.55],[-.88,.88],[-.45,1],[.45,1],[.88,.88],[1,.55],[1.04,0]].map(([k,v])=>[.560+k*.074,base(2.33,.56)+v*.176,dz(2.330)]),.0060,.0060,{sides:close?6:4,c:edge,m:PAINT,up:[0,0,1]});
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
  if(hero){branded(ctx,0,'VELTRIX',G.rF-.056,.030,.62,-.9);branded(ctx,1,'VELTRIX',G.rR-.060,.032,.60,-.9);}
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
