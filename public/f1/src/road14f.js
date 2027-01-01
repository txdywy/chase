// The two-seat coupe of 1968 as the castings of the next year drew it, one of the 2014 Red Line Club releases, in the form
// of road14f.js: a dark grille from lamp to lamp in a bright face, slotted swellings on the bonnet, a rear window sunk
// between two sails. From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {bigBlock} from './road22.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Half the width of the bonnet, and its rear edge.
const EDGE=d=>mix(.690,.640,unit(d/1.3)),LID=1.350,L0=4.510;

const SEAM14F=[[1.520,.900],[1.502,.840],[1.507,.372],[1.527,.350],[2.660,.350],[2.690,.380],[2.735,.560],[2.748,.920]];

export const SHAPES14F={
 customamx:{
  thin:true,front:.870,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.06,
  shoulder:[.070,.060],sill:.310,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((L0-d)/.40);return [.070-.038*e-.028*b,.060-.030*e-.022*b];},
  arches:[[.395,.012,0,1],[.410,.012,0,1]],
  body:[[0,.804,.786,.836],[.05,.822,.796,.856],[.15,.842,.808,.872],[.40,.872,.832,.888],[.85,.912,.862,.902],[1.30,.944,.890,.906],[1.60,.950,.902,.904],[2.10,.936,.906,.900],[2.55,.938,.920,.900],[2.85,.952,.938,.904],[3.15,.968,.952,.910],[3.45,.970,.952,.912],[3.75,.956,.938,.906],[4.05,.932,.914,.894],[4.30,.904,.888,.878],[L0,.868,.850,.852]],
  nose:[[.420,.130],[.470,.085],[.520,.054],[.620,.022],[.700,0],[.752,.002],[.782,.010]],
  tail:[[.400,.105],[.450,.048],[.510,.022],[.600,.006],[.660,0],[.740,.006],[.810,.016],[.862,.030]],
  sweep:[.150,.040],
  roof:[[1.560,1.020],[1.720,1.140],[1.850,1.226],[1.970,1.280],[2.180,1.306],[2.480,1.314],[2.780,1.304],[3.000,1.280],[3.250,1.232],[3.500,1.168],[3.750,1.092],[3.980,1.016],[4.140,.962],[4.240,.924]],pull:.050,
  cabin:{a:1.475,b:1.930,c:3.020,d:4.230,base:.752,roof:.590,door:2.600,quarter:3.120,taper:.480,slant:true,crown:.032,round:.080,blend:.20,margin:[.930,.800],trim:.012,frit:.965},
  seat:2.26,trimming:['#33363b','#22252a'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid lies proud of a groove beside each wing, a faint ridge down its middle
   const on=smooth((d-.02)/.04)*(1-smooth((d-LID)/.060)),X=EDGE(d);
   // a long swelling each side that starts at a slotted mouth and dies away towards the cowl; the tail deck dips between the sails
   const r=smooth((d-.36)/.05)*(1-smooth((d-.52)/.84)),m=mix(.330,.300,unit((d-.4)/.7)),deck=smooth((d-3.95)/.20)*(1-smooth((d-4.42)/.06));
   return yc+(yh-yc)*f*f+on*.012*(1-smooth((x-X+.030)/.060))+on*.006*(1-smooth(x/.055))+r*.040*(1-smooth((Math.abs(x-m)-.085)/.075))-deck*.012*(1-smooth((x-.50)/.10));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.078-q)/.058)*smooth((top-.010-y)/.09));});
   // flat flanks with one crease along the middle, a tuck at the foot
   const c=y-mix(.690,.735,unit((d-1)/2.4)),k=smooth((d-.7)/.5)*(1-smooth((d-4.0)/.4));
   return w-.008-.026*unit((y-.70)/.25)**2-.044*smooth((.56-y)/.24)+k*.009*bump(c,.024)-k*.006*bump(c+.060,.040)+o;
  },
  hem:(d,open)=>Math.max(open,d<.56?mix(.440,.365,smooth(d/.50)):d>3.72?mix(.350,.430,smooth((d-3.80)/.65)):.310),floor:d=>d<.50?.400:d>4.00?.430:.285,
 },
};

export const WHEELS14F={
 // five bright wedges, broad at the lip, over a dark well
 customamx:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);

export function features14f(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense,blade}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 customamx(ctx){
  const us=ctx.S.amx6267;
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,pane,rail,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?21:close?14:hi?12:4,A=S.front,Z=A+G.WB,pearl=[.82,.85,.88];
  const disc=(f,x,y,r,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // The rolled lip of the bonnet, drawn right across so that no seam shows in the middle.
  {const m=hero?24:close?18:hi?14:6,fall=x=>1-smooth((Math.abs(x)-.600)/.080);
   grid(g,range(m,t=>{const x=mix(-.676,.676,t),q=bonnet(.060,x,.002),k=.35+.65*fall(x);return [q,[x,q[1]-.010,dz(.020)],[x,q[1]-.020,dz(-.010*k)],[x,.786,dz(-.024*k)],[x,.772,dz(-.026*k)],[x,.761,dz(-.014*k)],[x,.757,dz(.014)]];}),paint,PAINT);}
  // The painted lip of the boot over the tail's panel.
  grid(g,range(close?22:hi?14:6,t=>{const x=mix(-.780,.780,t),q=bonnet(4.450,x,.003);return [q,[x,q[1]-.012,stern(x,.850,.006)[2]],[x,.838,stern(x,.838,.014)[2]],[x,.820,stern(x,.820,.014)[2]],[x,.814,stern(x,.814,-.01)[2]]];}),paint,PAINT,true);
  twin(()=>{
   // Face: one bright frame from corner to corner, a dark grille of fine bars right across it, a round lamp in a square
   // bright box at each end.
   if(us){
    // 6267 cast face. Roll each horizontal rib into the recessed zinc web.
    const rows=hi?6:3,span=hero?15:close?10:6;
    grid(g,range(span,t=>{
     const x=.594*t,lip=.028*smooth((t-.90)/.1),section=[[.531,.013],[.545,.037],[.556,.035]];
     for(let j=0;j<rows;j++){
      const y=.56+.17*j/rows;
      section.push([y,.016],[y+.105/rows,.016],[y+.135/rows,.032],[y+.16/rows,.032]);
     }
     section.push([.735,.036],[.747,.034],[.752,.010]);
     return section.map(([y,l])=>prow(x,y,l+lip*.25));
    }),[.39,.405,.418],METAL,true);
    blob(prow,[[.588,.532,.751],[.791,.532,.751],[.831,.548,.735]],...chrome,.018,{n:span,across:4,r0:0,r1:.022});
    disc(prow,.703,.644,.086,.024,[[.89,1.09,.005,[.19,.20,.21],METAL],[.76,.91,.014,...chrome],[.42,.78,.018,steel,METAL],[.0005,.43,.022,...chrome]]);
   }else{
   blob(prow,[[-.02,.530,.752],[.790,.530,.752],[.834,.544,.738]],...chrome,.008,{n:hero?24:close?15:hi?9:5,across:close?5:3,r0:0,r1:.030});
   blob(prow,[[-.02,.556,.734],[.560,.556,.734],[.588,.564,.726]],deep,satin,.016,{n:hero?20:close?13:hi?8:4,across:close?5:3,r0:0,r1:.014,rim:far?null:[.008,...chrome,.026]});
   if(hi)for(let j=1;j<(hero?10:6);j++){const y=mix(.556,.734,j/(hero?10:6)),mid=hero?j===5:j===3;line(prow,[[0,y],[.300,y],[.582,y]],mid?.0055:close?.0030:.006,...(mid?chrome:[[.14,.145,.15],METAL]),.024);}
   if(close)for(let i=0;i<(hero?15:9);i++){const x=.020+i*(hero?.0385:.0640);grid(g,[.560,.730].map(y=>[-.0014,.0014].map(k=>prow(x+k,y,.0225))),[.075,.077,.080],satin,true);}
   blob(prow,[[.606,.552,.740],[.622,.548,.744],[.790,.548,.744],[.806,.552,.740]],deep,satin,.012,{n:hero?14:close?10:5,across:close?6:3,r0:.006,r1:.006,rim:far?null:[.011,...chrome,.034]});
   if(far)disc(prow,.706,.646,.074,.038,[[.0005,1,0,pearl,LENS]]);
   else{disc(prow,.706,.646,.080,.032,[[.92,1.06,.004,deep,satin],[.80,.98,.012,...chrome],[.46,.84,.012,pearl,LENS],[.0005,.48,.020,[.90,.92,.95],LENS]]);}
   }
   // Bumper: a plated blade under the grille, its ends turned up beside the lamps; a round lamp let into each.
   beam(ctx,prow,0,1.120,n,(far?[[.532,.010],[.470,.060],[.372,-.02]]:[[.536,-.010],[.533,.030],[.520,.056],[.488,.066],[.440,.058],[.400,.034],[.384,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.80)/.16);return [y+(y>.50?.040*k*(1-smooth((u-1.02)/.09)):0),l>0?l*mix(1,.42,smooth((u-.84)/.26))*(.25+.75*smooth((1.13-u)/.05)):l];});
   if(!far&&!us)disc(prow,.655,.458,.040,.058,[[.86,1.10,.006,...chrome],[.0005,.90,.010,[.90,.52,.16],LENS]]);
   grid(g,(far?[.400,.345]:[.396,.376,.350,.334]).map((y,k)=>range(close?8:5,t=>{const p=prow(mix(0,.800,t),.420,.006);return [p[0],y,p[2]+(far?.02:[.0,.004,.020,.050][k])];})),...(far?chrome:[ink,satin]),true);
   // Tail: a bright panel from corner to corner, a ribbed lamp in each end of it, a dark plain field between.
   if(us){
    // One tampo pass over a raised transverse land with rolled ends.
    grid(g,range(n,t=>{
     const x=.803*t,k=smooth((x-.749)/.054);
     return [[.604,.003],[.622,.016],[.77,.016],[.795,.004]].map(([y,l])=>stern(x,y+( .70-y)*.24*k,l));
    }),...chrome);
    const strip=range(n,t=>{
     const x=.785*t,k=smooth((x-.736)/.049);
     return [[.631,.019],[.64,.024],[.749,.024],[.763,.019]].map(([y,l])=>stern(x,y+(.697-y)*.23*k,l));
    });
    grid(g,strip.map(row=>row.slice(1,3)),[.94,.132,.012],enamel);
    for(const i of [0,2])grid(g,strip.map(row=>row.slice(i,i+2)),[.94,.132,.012],LIGHT);
   }else{
   blob(stern,[[-.02,.600,.808],[.770,.600,.808],[.816,.616,.794]],...chrome,.006,{n:hero?18:close?12:hi?10:5,across:close?4:hi?3:2,r0:0,r1:.024});
   blob(stern,[[-.02,.628,.782],[.360,.628,.782]],[.050,.052,.056],satin,.014,{n:hero?12:close?8:4,across:close?4:2,r0:0,r1:.006});
   blob(stern,[[.392,.628,.782],[.750,.628,.782],[.788,.640,.772]],[.62,.026,.018],LIGHT,.018,{n:hero?16:close?11:hi?8:4,across:close?5:2,r0:.010,r1:.016,rim:far?null:[.008,...chrome,.022]});
   if(hi)for(const x of close?[.460,.530,.600,.670,.740]:[.51,.64])grid(g,[.632,.778].map(y=>[-.004,.004].map(k=>stern(x+k,y,.0225))),...chrome);
   }
   beam(ctx,stern,0,1.040,n,(far?[[.596,.004],[.510,.060],[.400,-.02]]:[[.600,-.01],[.596,.034],[.580,.056],[.540,.064],[.476,.050],[.424,.026],[.402,-.03]]),...chrome,(u,[y,l])=>[y+.030*smooth((u-.72)/.20),l>0?l*mix(1,.55,smooth((u-.86)/.14))*(.25+.75*smooth((1.05-u)/.05)):l]);
   if(far)return;
   // ---- bonnet: its shut line, the slots in the two swellings, cowl ----
   line(bonnet,[...range(close?12:hi?10:4,t=>{const d=mix(.045,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.600],[LID+.004,0]],.0085,deep,seal,.003);
   if(hi)for(let j=0;j<(close?6:3);j++){const x=.250+j*(close?.0320:.064),q=.392+.020*Math.abs(j/(close?5:2)-.5);line(bonnet,[[q,x],[q+.080,x-.006]],.0085,deep,seal,.004);}
   if(hi){for(let j=0;j<(close?10:5);j++){const x=.030+j*(close?.058:.116);line(bonnet,[[1.388,x],[1.440,x+.004]],.0100,deep,seal,.003);}}
   if(close)rod([[.28,.994,1.450],[.33,1.020,1.520],[.08,1.050,1.565]],.0050,ink,satin,5);
   // The painted end of the fastback, from the tail deck's front edge down.
   grid(g,range(close?6:3,q=>range(close?8:4,u=>{const p=screen(2,Math.min(.985,mix(.925,1.05,q)),u*.985);return q>.99?bonnet(p[2]-dz(0)+.050,p[0],.0015):[p[0],p[1]+.005,p[2]+.003];})),paint,PAINT);
   if(hi){const w=.0080;g.tube([...range(6,t=>{const p=screen(0,mix(0,.97,t),.975);return [p[0]+.002,p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.955,0,t));return [p[0],p[1]+.006,p[2]];})],w,w*.8,{sides:hero?6:4,c:steel,m:CHROME});}
   // The rear window lies sunk between two sails that run on from the roof to the tail; painted deck below the glass.
   const E=us?.708:.560,V=t=>mix(.800,.850,t/E),glassed=(t,u,l)=>{const p=screen(2,t,u);return [p[0],p[1]+l,p[2]+l*.5];},sail=t=>.0070+.030*smooth(t/.14)*(1-smooth((t-.78)/.22));
   grid(g,range(close?14:4,q=>{const t=mix(0,.985,q),v=V(Math.min(t,E))+.10*smooth((t-E)/.4);return [[0,.004],[.10,.70],[.24,1],[.60,1],[.86,.62],[1,.10]].map(([k,h])=>glassed(t,mix(v,.995,k),.0055+h*sail(t)));}),paint,PAINT);
   grid(g,range(close?6:2,q=>[0,.4,.8,1].map(k=>{const t=mix(E,.985,q);return glassed(t,k*(V(E)+.10*smooth((t-E)/.4)+.005),.0060);})),paint,PAINT);
   grid(g,range(2,q=>[0,.5,1].map(k=>{const t=mix(0,.055,q);return glassed(t,k*(V(t)+.01),.0065);})),paint,PAINT);
   if(hi)g.tube([...range(4,u=>glassed(E,u*V(E),.005)),...range(8,q=>{const t=mix(E,.060,q);return glassed(t,V(t),.005);}).slice(1),...range(4,u=>glassed(.058,V(.05)*(1-u),.005)).slice(1)],.0080,.0055,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- flank: door, handle, filler on the wing, the boot ----
   if(hi)line(side,dense(SEAM14F,close?.14:.18),.0050,shut,seal,.003);
   if(!us)blob(side,[[2.500,.822,.842],[2.525,.818,.846],[2.640,.818,.846],[2.660,.824,.840]],...chrome,.014,{n:10,across:3,r0:.010,r1:.008});
   if(hi)line(bonnet,dense([[4.215,0],[4.215,.560],[4.250,.610],[4.440,.620]],.14),.0050,shut,seal,.003);
   if(!us&&hi){rod([[.830,.905,1.670],[.905,.948,1.660]],.009,...chrome);g.loft([[-.045,.30],[-.030,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.655+v),x:.920,w:.120*k,top:.964+.042*k,bot:.964-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   // The post between the door's glass and the small window behind it; the plated chassis shows under the flank.
   if(hi)line(pane,range(6,t=>[mix(2.590,2.640,t),mix(.955,1.205,t)]),.0100,ink,seal,.007);
   box(.780,.290,2.110,.130,.050,1.640,...chrome);
   // a round plate on the foot of each sail
   if(!us&&close)disc(side,3.265,.892,.044,.003,[[.88,1,.004,...chrome],[.0005,.90,.002,ink,enamel],[.0005,.42,.005,...chrome]]);
   if(hi){box(.670,.392,4.160,.280,.030,.520,...chrome);}
  });
  if(!far){
   // ---- what hangs under it: a plated pan, axles, sump, final drive on its springs, the long shaft ----
   box(0,.276,2.10,1.32,.030,1.64,...chrome);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.032,...chrome,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);rod([[0,G.rR,Z-.14],[0,.254,2.40],[0,.260,1.48]],.030,...chrome,close?10:6);
   if(hi){box(0,.296,1.060,.40,.150,.62,...chrome);for(const x of [-.44,.44])rod([[x,.420,Z-.60],[x,.300,Z-.05],[x,.300,Z+.05],[x,.430,Z+.62]],.022,...chrome,6);}
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.700,stern(0,.700,.018)[2],1,'PONY 68',[.012,.012,.013],[.86,.86,.84],.180,.066);
 },
 };
}

export function openers14f(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,steel,red,black,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),silver=C(.30,.88,.20),ink=[.012,.013,.015],chrome=[steel,CHROME];
 return {
 // The lid turns up at the cowl, over an engine and a bay in the car's own colour with bright fittings.
 customamx(ctx,parts){
  const {g,dz,bonnet,paint,PAINT}=ctx,hinge=[7,0,.945,LID],X=d=>EDGE(d)+.010,D=-.020,Y=-.010,body=paint.map(v=>v*.62);
  lid(ctx,parts,{carry:([x,y,d])=>d<.090&&Math.abs(x)<.678&&y>.7545&&(y>.782||d<-.004||d<.0085)&&(d<.0085||y>bonnet(.060,Math.abs(x))[1]-.029||d>.014&&y>bonnet(.060,Math.abs(x))[1]-.055)||Math.abs(x)<.46&&Math.abs(x)>.20&&d>.37&&d<.52&&y>bonnet(d,Math.abs(x))[1]+.0002,outline:[...edgeOf(ctx,[[.040,0],[.040,.35],[.040,.635]]),...range(7,t=>{const d=mix(.060,LID-.03,t);return [X(d),d];}),[.600,LID],[0,LID+.004]],hinge,floor:.38,narrow:.62,from:.130,lining:[body,PAINT],
   ribs:[[.020,[[.05,.20],[.46,.22],[.52,.32],[.52,1.12],[.44,1.24],[.05,1.25]]],[.016,[[.08,.32],[.46,1.20]]],[.016,[[.46,.32],[.08,1.20]]]]});
  moving(ctx,hinge,()=>pair(g,()=>tools(ctx).box(.470,.872,1.255,.028,.05,.13,paint,PAINT)));
  // (the engine and what stands round it, set where this longer bay wants them)
  const T=tools(ctx),at=p=>[p[0],p[1]+Y,p[2]+D];
  const box=(x,y,d,...r)=>T.box(x,y+Y,d+D,...r),rod=(p,...r)=>T.rod(p.map(at),...r),pipe=(p,...r)=>T.pipe(p.map(at),...r),drum=(p,...r)=>T.drum(at(p),...r),cap=(x,y,d,...r)=>T.cap(x,y+Y,d+D,...r),form=(x,rows,...r)=>T.form(x,rows.map(([d,w,a,b])=>[d+D,w,a+Y,b+Y]),...r);
  pair(g,()=>{
   grid(g,range(8,t=>{const d=mix(.12,1.29,t),y=Math.min(.830,bonnet(d,.62)[1]-.045);return [[X(d)-.004,bonnet(d,X(d)-.004)[1]-.016],[X(d)-.018,y],[.620,y-.012],[.580,y-.110],[.550,.370]].map(([x,v])=>[x,v,dz(d)]);}),body,PAINT,true);
   form(.530,[[.520,.10,.38,.640],[.610,.22,.38,.745],[.810,.26,.38,.780],[1.000,.22,.38,.755],[1.080,.10,.38,.650]],body,PAINT,{e:2.6,seg:20});drum([.530,.770,.810],'y',[[.040,0],[.040,.012],[.016,.016],[.012,.032],[.0005,.034]],...chrome,16);
   rod([[.530,.800,.810],[.290,.820,1.330]],.0105,...chrome,8);
  });
  // Slotted shelf over the grille, cooler and fan.
  grid(g,range(8,u=>[[.030,.750],[.090,.756],[.210,.752],[.220,.700]].map(([d,y])=>[mix(-.660,.660,u),y,dz(d+.02)])),body,PAINT);
  for(let j=-5;j<6;j++)T.box(j*.115,.757,.145,.070,.006,.050,ink,satin);
  box(0,.540,.280,.80,.340,.060,ink,grille);form(0,[[.242,.66,.690,.752],[.260,.72,.686,.764],[.310,.72,.686,.764],[.328,.66,.690,.752]],...chrome,{e:4,seg:16});cap(.180,.768,.285,.028,...chrome);
  drum([0,.560,.362],'z',[[.215,-.03],[.215,.03],[.205,.05],[.196,.03]],ink,satin,30);each(7,0,2*Math.PI*6/7,a=>grid(g,[.036,.100,.180].map(r=>[[r*Math.cos(a-.12),.560+Y+r*Math.sin(a-.12),dz(.376+D)],[r*Math.cos(a+.16),.560+Y+r*Math.sin(a+.16),dz(.402+D)]]),steel,CHROME,true));
  for(const [x,y,r] of [[0,.560,.070],[-.200,.670,.050],[.190,.640,.052],[0,.420,.078]])drum([x,y,.478],'z',[[.0005,-.024],[r*.8,-.022],[r,-.014],[r,.014]],...chrome,18);pipe([[-.200,.724,.473],[0,.632,.473],[.190,.694,.473],[.244,.630,.473],[.080,.410,.473],[-.080,.410,.473],[-.252,.660,.473],[-.200,.724,.473]],.008,ink,rubber,28);drum([-.200,.670,.550],'z',[[.060,-.05],[.066,-.04],[.066,.06],[.054,.07]],...chrome,16);
  bigBlock(kit,ctx,T,each,-.065+D,.018+Y);
  // (the block and the pan of the filter are painted too)
  box(0,.500,.835,.44,.22,.62,body,PAINT);drum([0,.852,.815],'y',[[.178,-.002],[.186,.004],[.150,.010],[.060,.014],[.0005,.014]],body,PAINT,30);
  // The snorkel of the filter, plated loops of the exhaust, hoses, battery, washer bottle, servo.
  form(0,[[.520,.09,.800,.842],[.535,.11,.796,.848],[.660,.11,.796,.848]],...chrome,{e:4,seg:14});
  pair(g,()=>pipe([[.330,.660,.560],[.400,.740,.560],[.440,.720,.700],[.440,.560,.820]],.034,...chrome,12));
  pipe([[.080,.720,.580],[.130,.770,.470],[.200,.735,.340]],.028,...chrome,12);
  box(.460,.660,.380,.18,.180,.22,ink,satin);for(const d of [.320,.440])cap(.460,.757,d,.013,d<.38?red:black,enamel);form(-.460,[[.300,.13,.54,.700],[.320,.16,.53,.722],[.460,.16,.53,.730],[.480,.13,.54,.712]],[.70,.71,.72],satin,{e:3,seg:14});cap(-.460,.732,.390,.024,red);
  drum([-.360,.770,1.250],'z',[[.092,-.05],[.098,0],[.092,.04]],...chrome,22);form(-.360,[[1.050,.07,.740,.800],[1.065,.09,.734,.812],[1.180,.09,.734,.812],[1.195,.07,.740,.800]],...chrome,{e:4,seg:12});
  T.box(0,.670,1.302,1.10,.330,.018,body,PAINT);form(.260,[[1.235,.20,.72,.820],[1.250,.24,.71,.836],[1.330,.24,.71,.836]],...chrome,{e:4.5,seg:12});
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES14F,wheels:WHEELS14F,features:features14f,openers:openers14f};
