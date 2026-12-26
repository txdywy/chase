// Convention cars, set t: artwork and trim, from photographs of each car.
import {studio,redline,several} from './roadconv-kit.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {TRIM as SETC} from './roadconv-c.js?v=2';
import {alike,recoat,sift} from './road100-fine.js?v=1';
import {STRIDE,lin} from './mesh.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
// Everything of the donor's own goes: the car draws its details itself.
const bare=()=>true;
// Glass of another colour; k: how dark (.25 as made, .95 closed).
const smoke=(col,k)=>(ctx,{GLASS})=>{const {g}=ctx,c=lin(col);for(let i=0;i<g.v.length;i+=STRIDE)if(g.v[i+9]===GLASS[0]&&g.v[i+11]===GLASS[2]){for(let j=0;j<3;j++)g.v[i+6+j]=c[j];g.v[i+11]=k;}};
// The donors' engine rooms had hoses and boxes in the pink of their own paint: here they are plain black.
const sober=(ctx,{seal})=>recoat(ctx,0,(p,[r,g,b])=>p[2]<1.7&&r>.20&&g<r*.45&&b>r*.18&&b<r*.95,[.016,.017,.020],seal);
const SCRIPT="'Brush Script MT','Segoe Script','Snell Roundhand',cursive,serif";
// The tongue of fire that stands in for the maker's sign: our own, root at x0, tips at x1, between the heights lo and hi.
const tongue=(s,x0,x1,lo,hi,body,edge,w=.010,text,ink)=>{
 const X=u=>mix(x0,x1,u),Y=v=>mix(lo,hi,v),path=(m,l,b)=>{m(X(0),Y(.30));
  for(const q of [[.02,.80,.22,1.02,.46,.84],[.62,.72,.78,.74,1,1],[.88,.80,.80,.64,.70,.56],[.76,.58,.84,.58,.93,.50],[.84,.44,.76,.40,.66,.38],[.72,.32,.78,.20,.90,.14],[.72,.06,.58,.10,.44,.06],[.28,.00,.08,.02,0,.30]])b(X(q[0]),Y(q[1]),X(q[2]),Y(q[3]),X(q[4]),Y(q[5]));};
 if(edge)s.trace(path,{line:edge,w:w*2});s.trace(path,{fill:body});
 if(text)s.cut(text,X(.34),Y(.48),(hi-lo)*.42,ink,null,0,{slant:1,squash:.9});
};
// An egg-shaped body: centre [x, y, d], radii, tilt back about the x axis.
const egg=(ctx,kit,[x,y,d],[rx,ry,rd],tilt,c,m,from=-.1)=>{const {g,dz,hero,close}=ctx,{range,grid}=kit,n=hero?22:close?14:8,k=hero?8:close?6:3,co=Math.cos(tilt),sn=Math.sin(tilt);
 grid(g,range(k,t=>{const a=mix(from,Math.PI/2,t),r=Math.max(.002,Math.cos(a)),h=Math.sin(a)*ry;return range(n,q=>{const w=-q*2*Math.PI,u=r*rd*Math.cos(w);return [x+r*rx*Math.sin(w),y+h*co+u*sn,dz(d+u*co-h*sn)];});}),c,m);};

// ---- the long-nosed fastback of 1970: narrow and clean with plated bumpers, or on wide wings with a deeper chin ----
const ZED={front:.870,wb:2.305,half:2.4,y:1};
const lowered=k=>r=>r.map(([d,a,b,w])=>[d,a-k,b-k,w]);
const ZBODY=[[0,.700,.625,.680],[.04,.718,.650,.708],[.16,.748,.700,.744],[.36,.790,.762,.766],[.87,.842,.816,.782],[1.27,.876,.848,.786],[1.62,.900,.864,.786],[2.17,.898,.864,.784],[2.77,.892,.872,.784],[3.175,.898,.880,.784],[3.50,.888,.870,.772],[3.80,.862,.848,.752],[4.00,.846,.834,.726],[4.08,.834,.822,.704]];
const zshape=wide=>({front:.870,length:4.080,sill:.200,lid:undefined,clearance:wide?.030:.040,trimming:wide?['#151619','#c9481c',true]:['#17181b','#2a2b2f',true],body:ZBODY,
 nose:[[.200,.030],[.250,.030],[.300,.050],[.360,.046],[.440,.030],[.480,.012],[.560,0],[.620,.004],[.680,.020]],
 tail:[[.330,.090],[.370,.055],[.44,.026],[.52,.010],[.60,.004],[.72,0],[.800,-.014],[.830,-.018]],
 roof:[[1.90,1.026],[2.03,1.116],[2.15,1.184],[2.28,1.216],[2.50,0],[2.86,1.158],[3.12,1.086],[3.38,1.002],[3.60,.930],[3.74,.890]],
 cabin:{a:1.700,b:2.240,c:3.060,d:3.880,door:2.700,quarter:3.280,taper:.27,pillarless:true,frit:.872,chrome:true,trim:.016},
 bonnet(d,x,{yc,yh,t,f}){const y=yc+(yh-yc)*f*f,power=.014*smooth((d-.16)/.35)*(1-smooth((d-1.30)/.25))*(1-smooth((x-.255)/.060)),u=(x-.565)/.125,v=(d-.17)/.21,scoop=-.034*smooth(1.15-Math.hypot(u,v))*smooth(d/.08);
  // (a small lip pressed up along the tail)
  return y+power+scoop+.004*Math.sin(t*Math.PI)+.030*smooth((d-3.90)/.15);},
 sideWidth(d,y,{w,t,axles}){
  const h=y-.612,crease=(h>0?.010*Math.exp(-h/.10):.010*bump(h,.060)),[,b]=axles,hip=.026*smooth((.55-Math.abs(d-b[0]-.05))/.40)*smooth((y-.40)/.25);let o=0;
  if(wide)axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.06,Math.max(0,y-r))-r;o=Math.max(o,(k?.070:.056)*smooth((.225-q)/.190));});
  else axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.018*smooth((.130-q)/.10));});
  return w-.012+crease+hip+o+.010*Math.sin(Math.PI*Math.min(1,t*1.1))-.036*t**3;
 },
 hem:(d,open)=>Math.max(open,d<.34?.200:d>3.45?mix(.205,.330,smooth((d-3.50)/.3)):.200),floor:d=>d<.34?.195:d>3.4?mix(.190,.320,smooth((d-3.50)/.3)):.190,
});
const zed=({wide=false,signals=true,lamp='#c4c7cb',tail='#d8dadc',plate=['240 Z17','#16205e','#f08a28']}={})=>(ctx,kit)=>{
 const {g,G,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,line,patch,twin,blob,band,prow,stern,pane}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,black,rubber,seal,grille,range,tint,grid}=kit,{blade,dense,ringOf}=forms26(kit),{tag}=parts26(kit),{rod,drum,box,tip}=clubTools(kit).shop(ctx);
 const satin=C(.42,.1,.35),silver=[.56,.57,.59],cast=C(.24,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],amber=lin('#f07d10'),scarlet=lin('#d8261c'),light=Math.max(...paint)>.55,shut=light?[.46,.49,.55]:tint(paint,wide?3:.22);
 const grey=wide?[.05,.052,.058]:shut;
 twin(()=>{
  // The upper mouth between the lamps, thin bars in it; the wide mesh mouth under the bumper.
  blob(front,[[-.02,.548,.640],[.400,.548,.636],[.452,.562,.622]],deep,grille,.004,{n:14,across:4,r0:0,r1:.018,rim:[.006,ink,satin,.006]});
  if(hi)for(const y of [.575,.605])band(front,0,.420,y,y+.006,[.03,.031,.034],satin,.012,close?6:3);
  blob(front,[[-.02,.300,.432],[.410,.300,.432],[.452,.316,.426]],deep,grille,.004,{n:14,across:4,r0:0,r1:.016,rim:[.006,ink,satin,.006]});
  if(close)for(let j=0;j<13;j+=hero?1:2)for(const s of [-1,1]){const x=.018+j*.034,a=front(x-s*.026,.308,.010),b=front(x+s*.026,.426,.010);if(x<.43)g.tube([a,b],.0030,.0030,{sides:4,c:[.10,.10,.105],m:METAL,up:[0,0,1]});}
  // Signals under the bumper, wrapped round the corner.
  if(!signals);else if(!wide){blob(prow,[[.500,.356,.426],[.80,.358,.426],[1.02,.360,.424]],amber,LENS,.006,{n:14,across:3,r0:.008,r1:.014});}
  else blob(prow,[[.560,.372,.418],[.80,.374,.418],[.99,.378,.416]],amber,LENS,.006,{n:12,across:3,r0:.008,r1:.012});
  const y=.470,sec=far?[[y-.034,0],[y,.044],[y+.034,0]]:[[y-.036,-.012],[y-.032,.024],[y-.016,.042],[y+.010,.045],[y+.028,.030],[y+.034,-.012]];
  if(wide)blade(ctx,prow,0,far?[[.445,0],[.470,.018],[.495,0]]:[[.448,-.01],[.452,.012],[.470,.018],[.488,.012],[.492,-.01]],paint,PAINT,{end:1.02});
  else blade(ctx,prow,0,sec,silver,cast,{end:1.05});
  // The chin, turned out at its foot.
  grid(g,range(hero?26:close?14:hi?8:3,t=>{const u=1.03*t,k=smooth((1.06-u)/.12),q=wide?1.25:1;return [[.290,.004],[.262,.012*k*q],[.224,.036*k*q],[.205,.050*k*q],[.196,.046*k*q],[.204,-.03]].map(([v,l])=>prow(u,v,l));}),paint,PAINT);
  if(close&&!wide)blob(prow,[[.500,.268,.330],[.565,.268,.330]],tint(paint,.72),PAINT,.004,{n:8,across:3,r0:.03,r1:.03});
  // Lamps: a long silver cover lying in the hollow of the wing.
  if(wide){egg(ctx,kit,[.565,.652,.185],[.098,.048,.135],.30,[.62,.64,.67],LENS);egg(ctx,kit,[.565,.660,.170],[.060,.050,.070],.30,[.86,.87,.88],LENS,.2);}
  else egg(ctx,kit,[.565,.654,.190],[.106,.060,.158],.32,lin(lamp),C(.25,.72,.5));
  if(far)return;
  // Lid, cowl, doors.
  line(bonnet,dense([[.045,0],[.050,.420],[.20,.410],[.36,.500],[.60,.575],[1.455,.612]],.2),.0040,shut,seal,.002);line(bonnet,[[1.495,0],[1.495,.55],[1.465,.612]],.0036,shut,seal,.002);
  if(close)for(let j=0;j<7;j++)line(bonnet,[[1.532,.075+j*.022],[1.590,.075+j*.022]],.0060,wide?ink:tint(paint,.35),seal,.003);
  if(close)line(bonnet,[[1.09,.330],[1.43,.330],[1.43,.500],[1.09,.500],[1.09,.330]],.0030,shut,seal,.002);
  if(hi)blob((x,z,l)=>bonnet(1.05+z,x,l),[[.180,-.030,.030],[.232,-.012,.024]],deep,grille,.012,{n:8,across:3,r0:.02,r1:.02});
  const door=[[1.900,.856],[1.830,.800],[1.775,.715],[1.745,.610],[1.735,.300],[1.765,.262],[2.615,.258],[2.660,.285],[2.710,.440],[2.760,.620],[2.792,.780],[2.800,.856]];
  if(hi)line(side,close?dense(door,.10):door,light?.0085:.0045,shut,seal,.003);
  patch(side,[[2.530,.672,.690],[2.550,.664,.698],[2.660,.664,.698],[2.678,.672,.690]],wide?ink:steel,wide?satin:CHROME,.013,3,3);
  if(hi&&signals)blob(side,[[.520,.654,.684],[.590,.654,.684]],amber,LENS,.006,{n:8,across:2,r0:.006,r1:.006,rim:[.004,silver,cast,.008]});
  if(hi&&signals)blob(side,[[3.860,.666,.700],[3.950,.666,.700]],scarlet,LENS,.006,{n:8,across:2,r0:.006,r1:.006,rim:[.004,silver,cast,.008]});
  // Round vent in the sail panel, a bright line round the side glass.
  if(close){const p=(a,b,l)=>{const q=pane(3.340+a,.955+b);return [q[0]+l,q[1],q[2]];};grid(g,range(16,t=>[[.0005,.012],[.020,.010],[.026,.001]].map(([r,l])=>p(r*Math.cos(-t*2*Math.PI),r*Math.sin(-t*2*Math.PI),l))),wide?ink:steel,wide?satin:CHROME);}
 });
 // (the flap of the tank is on the right alone)
 if(hi&&!wide)line(side,dense(ringOf(3.590,3.755,.690,.780,.022),.04),.0060,shut,seal,.004);
 twin(()=>{
  // Tail: a dark panel in a bright frame, lamps of red over silver over amber.
  blob(stern,[[-.02,.540,.694],[.600,.540,.694],[.755,.552,.686]],ink,satin,.004,{n:16,across:3,r0:0,r1:.030,rim:[.008,wide?ink:silver,wide?satin:cast,.007]});
  blob(stern,[[.360,.560,.676],[.715,.564,.674]],lin(tail),cast,.010,{n:10,across:3,r0:.012,r1:.016});
  blob(stern,[[.376,.634,.666],[.704,.634,.664]],scarlet,LIGHT,.015,{n:10,across:3,r0:.006,r1:.012});
  blob(stern,[[.440,.572,.600],[.704,.574,.600]],wide||tail==='#f2f2f0'?scarlet:amber,wide||tail==='#f2f2f0'?LIGHT:LENS,.015,{n:8,across:3,r0:.006,r1:.010});
  if(wide)blade(ctx,stern,0,far?[[.43,0],[.452,.016],[.475,0]]:[[.430,-.01],[.434,.010],[.452,.016],[.470,.010],[.474,-.01]],tint(paint,1.02),PAINT,{end:1.08,back:true});
  else{const y=.415,sec=far?[[y-.036,0],[y,.046],[y+.036,0]]:[[y-.038,-.012],[y-.034,.026],[y-.014,.044],[y+.012,.046],[y+.032,.026],[y+.036,-.012]];blade(ctx,stern,0,sec,silver,cast,{end:1.16,back:true});}
  if(far)return;
  line(rear,dense([[0,.712],[.60,.712],[.70,.722]]),.0036,shut,seal,.004);
 });
 if(!far){
  if(plate)tag(ctx,.612,rear(0,.612,.016)[2],1,plate[0],lin(plate[1]),lin(plate[2]),.250,.100);
  // Twin pipes on the left, the engine and floor between the wheels.
  for(const x of [-.560,-.330]){tip(x,.325,4.000,.040,[.66,.67,.69],METAL);if(hi)drum([x,.325,4.002],'z',[[.042,0],[.032,.004],[.030,-.03]],steel,CHROME);if(hi)drum([x,.325,3.80],'z',[[.036,-.12],[.044,.0],[.044,.12]],[.30,.31,.33],METAL,hero?14:8);}
  box(0,.200,2.00,1.05,.030,1.55,ink,satin);if(hi)box(.10,.185,1.55,.28,.060,.62,[.05,.051,.055],METAL);
 }
};
const ZTEXT=(s,ink,text)=>s.rear(()=>s.cut(text,0,.782,.030,ink,null,0,{slant:1,squash:1.0}));

// ---- the coupe of 1999: the lid free of carbon, the wing in the car's colour ----
const R34={front:.855,wb:2.76,half:2.576,y:1};
const S34=SETC['cv-jcp38'];
const shape34=c=>({...S34.shape,cabin:{quarter:3.420,taper:.44,slant:true},trimming:c.trimming,lid:{...S34.shape.lid,c:c.lid,m:c.m||[.23,.045,1]}});
const gtr=({plate,ink,lid,slots='#0a0b0a'})=>(ctx,kit,tools,first)=>{
 const {g,G,hi,close,hero,far,paint,PAINT,bonnet,side,front,rear,line,twin,blob,prow}=ctx,{C,black,steel,CHROME,METAL,grille,seal,range,grid,LENS}=kit,{tag}=parts26(kit),{box,tip}=clubTools(kit).shop(ctx);
 // the wing: its legs brought in, all of it in paint
 for(let k=first*STRIDE;k<g.v.length;k+=STRIDE){const d=g.v[k+2]-G.z0;if(g.v[k+1]>1.0&&d>4.05){const h=unit((g.v[k+1]-1.0)/.225);if(Math.abs(g.v[k])<.48&&h<1)g.v[k+2]-=.120*(1-h);for(let j=0;j<3;j++)g.v[k+6+j]=paint[j];for(let j=0;j<4;j++)g.v[k+9+j]=PAINT[j];}}
 // (the lamps have dark bowls)
 recoat(ctx,first,(p,c)=>alike(c,[.33,.35,.38]),[.022,.024,.028],LENS);
 if(!close)sift(ctx,first,p=>p.every(([x,y,d])=>y<.27&&x>.35&&d>4.45)); // (the pipe)
 if(far)return;
 const L=lid?lin(lid):paint,LM=lid?C(.42,.04,.30):PAINT,ruby=lin('#c81e28'),mesh=lin(slots);
 twin(()=>{
  // The raised panel of the lid and its row of louvres.
  for(let j=0;j<4;j++){const d=.420+j*.125,w=.270+.012*j;
   if(!close)grid(g,[d,d+.050].map(z=>[-.002,w].map(x=>bonnet(z,x,.005))),mesh,C(.90,.01,.02));
   else{blob(bonnet,[[d,-.002,w-.010],[d+.022,-.002,w],[d+.050,-.002,w-.006]],mesh,grille,.0035,{n:hero?6:4,across:hero?4:2,r0:.004,r1:.004});
    grid(g,[[d-.030,.002],[d+.004,.017],[d+.030,.007]].map(([z,l])=>range(hero?8:3,u=>bonnet(z,mix(0,w-.006,u),l))),L,LM);}}
  if(close)line(bonnet,[[.330,0],[.330,.285],[.400,.300],[.960,.335],[.985,.320],[.985,0]],.0030,L.map(v=>v*.45),seal,.003);
  // Side lamp and the small shield on the wing, the handle in paint, the flap of the tank.
  if(hi){blob(side,[[1.300,.716,.754],[1.375,.720,.756]],[.86,.86,.84],LENS,.007,{n:6,across:2,r0:.010,r1:.010,rim:close?[.005,black,seal,.007]:undefined});if(close)blob(side,[[1.320,.728,.744],[1.356,.730,.745]],ruby,LENS,.010,{n:4,across:2,r0:.004,r1:.004});
   if(close)blob(side,[[1.355,.476,.520],[1.379,.468,.522],[1.402,.478,.522]],[.10,.02,.03],seal,.005,{n:6,across:2,r0:.006,r1:.006,rim:[.004,steel,METAL,.007]});
   blob(side,[[2.560,.848,.880],[2.735,.848,.880]],paint.map(v=>v*.32),seal,.004,{n:close?8:2,across:close?2:1,r0:.010,r1:.010});if(close)blob(side,[[2.572,.858,.882],[2.722,.858,.882]],paint,PAINT,.012,{n:hero?8:4,across:2,r0:.008,r1:.008});}
 });
 if(close)line(side,[[3.885,.800],[4.085,.800],[4.100,.815],[4.100,.915],[4.085,.930],[3.885,.930],[3.872,.915],[3.872,.815],[3.885,.800]],.0040,paint.map(v=>v*.22),seal,.004);
 // The letters on the grille made plain: a red bar under a silver one. The plate in its recess.
 blob(front,[[-.02,.566,.640],[.372,.566,.640],[.396,.574,.634]],[.012,.012,.014],grille,.011,{n:10,across:2,r0:0,r1:.010});if(close)for(let j=0;j<3;j++)line(front,[[0,.582+j*.021],[.380,.582+j*.021]],.0035,[.07,.07,.075],seal,.014);
 if(close)for(const [y,c] of [[.618,[.70,.71,.73]],[.592,ruby]])blob(front,[[-.034,y-.010,y+.010],[.034,y-.010,y+.010]],c,METAL,.018,{n:4,across:2,r0:.003,r1:.003});
 if(!close)return;tag(ctx,.400,rear(0,.400,.016)[2],1,plate,lin('#101216'),lin(ink),.290,.135);
 tip(-.47,.208,4.655,.066,[.70,.71,.73],METAL);if(close)box(0,.190,2.20,1.20,.020,2.2,[.012,.012,.014],C(.42,.1,.35));
};

// ---- the open two-seater of 1999 under its hard top, with the tuner's lip, skirts and tray ----
const S2K={front:.890,wb:2.40,half:2.4,y:1};
const sshape={front:.890,length:4.160,body:[[0,.465,.475,.725],[.05,.505,.512,.777],[.14,.558,.575,.819],[.28,.605,.636,.851],[.50,.662,.711,.875],[.70,.721,.765,.888],[.89,.748,.790,.891],[1.12,.785,.800,.875],[1.50,.832,.816,.850],[1.90,.852,.834,.842],[2.40,.868,.846,.850],[2.80,.892,.866,.874],[3.15,.915,.891,.896],[3.42,.934,.904,.900],[3.66,.942,.902,.889],[3.88,.936,.896,.867],[4.01,.924,.886,.844],[4.12,.897,.864,.812],[4.160,.883,.846,.789]]};
const sdrop=(p,c)=>p.every(([x,y,d])=>x<.30&&y>.44&&y<.67&&d>4.00)||p.every(([x,y,d])=>x>.38&&x<.52&&y<.30&&d>4.02)||(p.every(([x,y,d])=>x>.45&&y>.165&&y<.45&&d>3.50));
const s2k=({lamp,roof,wing,canard,sash,plate,ink,ground,shut='#d8261c'})=>(ctx,kit,tools,first)=>{
 const {g,G,hero,hi,close,far,paint,PAINT,front,rear,bonnet,side,screen,line,twin,blob,prow,stern,dz}=ctx,{C,black,steel,CHROME,METAL,LENS,LIGHT,grille,seal,range,grid}=kit,{tag}=parts26(kit),{letters}=clubTools(kit),{drum}=clubTools(kit).shop(ctx),{dense,blade}=forms26(kit);
 const satin=C(.42,.1,.35),matt=C(.50,.04,.20),ink0=[.010,.011,.013],P=c=>alike(c,paint);
 if(roof)recoat(ctx,first,(p,c)=>P(c)&&p[1]>1.10&&p[2]>1.9&&p[2]<3.05,lin(roof),matt);
 for(let k=first*STRIDE;k<g.v.length;k+=STRIDE)if(g.v[k+1]>.79&&g.v[k+2]-G.z0>3.60&&P([g.v[k+6],g.v[k+7],g.v[k+8]]))g.v[k+2]-=.115;
 recoat(ctx,first,(p,c)=>alike(c,[.80,.13,.02])&&p[2]<1.6,lamp?lin(lamp):paint.map(v=>v*1.6),LENS);
 if(wing)recoat(ctx,first,(p,c)=>P(c)&&p[2]>3.45&&p[1]>.79,lin(wing),C(.16,.05,.89));
 if(canard)recoat(ctx,first,(p,c)=>P(c)&&p[2]<.65&&p[1]<.30,ink0,satin);
 recoat(ctx,first,(p,c)=>c[0]>c[1]*4&&p[0]>.505&&p[0]<.615&&p[1]>.67&&p[1]<.79&&p[2]>3.8,[.95,.34,.02],LIGHT);
 if(far)return;
 twin(()=>{
  // The blade over the corner of the bumper, leaning back up the wing.
  if(canard)grid(g,range(hero?14:close?8:4,t=>{const d=mix(.175,.455,t),y=mix(.315,.520,t**.8),k=Math.sin(Math.PI*mix(.12,.95,t))**.5;return [[-.020,.002],[-.012,.040*k],[.004,.046*k],[.020,.034*k],[.026,.002]].map(([v,l])=>side(d,y+v,l));}),ink0,satin);
  if(canard)grid(g,range(close?8:3,t=>{const d=mix(3.640,4.100,t);return [[.300,.002],[.294,.012],[.200,.016],[.180,.010],[.184,-.03]].map(([y,l])=>side(d,y,l));}),ink0,satin);
  if(canard)blade(ctx,stern,0,[[.322,-.012],[.318,.016],[.300,.026],[.210,.026],[.186,.014],[.190,-.03]],ink0,satin,{end:1.14,back:true});
  // Bright rings of the two big pipes let into the black tray.
  blob(rear,[[-.02,.185,.345],[.660,.185,.345],[.740,.205,.330]],ink0,satin,.030,{n:10,across:3,r0:0,r1:.03});
 });
 for(const x of [-.470,.470]){const z=rear(x,.262,.034)[2]-G.z0;drum([x,.262,z],'z',[[.066,-.02],[.066,.012],[.056,.016],[.050,.006]],steel,CHROME);drum([x,.262,z],'z',[[.051,.006],[.0005,.004]],[.34,.34,.35],METAL);}
 // The brake lamp under the wing, a plain ring in the place of the badge.
 if(hi)twin(()=>blob(rear,[[-.02,.815,.835],[.230,.822,.832]],lin(shut),LIGHT,.010,{n:8,across:2,r0:0,r1:.004}));
 if(close)for(const [f,y] of [[rear,.705],[front,.530]])grid(g,range(20,t=>[.030,.040].map(q=>f(q*1.15*Math.cos(t*2*Math.PI),y+q*Math.sin(t*2*Math.PI),.010))),f===rear&&paint[0]>paint[1]*3?[.25,.01,.02]:ink0,CHROME);
 tag(ctx,.430,rear(0,.430,.018)[2],1,plate,lin(ground),lin(ink),.300,.130);
 // The dark band along the head of the windscreen.
 if(sash){const on=(t,u,l)=>{const p=screen(0,t,Math.abs(u));return [Math.sign(u||1)*p[0],p[1]+l,p[2]-l*.6];};
  grid(g,range(close?4:2,t=>range(hero?16:8,u=>on(mix(.800,.968,t),mix(-.93,.93,u),.006))),ink0,satin);if(close)letters(g,(x,y,l)=>on(.884+y,-x,.006+l),sash,0,0,.86,.080,[.84,.85,.86],seal,{pen:.22,gap:1.3});}

};

// ---- the small saloon of 1968, as made for the show of 2017: new bumpers, plate and wheels ----
const F510={front:.606,wb:2.59,half:2.4,y:1},S510=SETC['cv-fcm58'];
const plain=(...a)=>S510.after(a[0],a[1],{...a[2],branded(){}},a[3]);
const five=({plate,ground,ink,arches,sills})=>(ctx,kit,tools,first)=>{
 const {g,G,hi,far,rear,side,line,twin,paint,PAINT}=ctx,{C,seal,tint}=kit,{arch,dense}=forms26(kit),{tag}=parts26(kit),chalk=lin('#f2f0ee'),enamel=C(.2,.02,.85);
 // (the thin line round the doors takes the shade of the paint)
 recoat(ctx,first,(p,c)=>alike(c,lin('#8a5a18')),tint(paint,arches?.25:3.5),seal);
 if(!ctx.close)sift(ctx,0,ps=>ps.every(([x,y,d])=>x<.30&&y<.30&&d>4.10)); // (the pipe is too small to see from afar)
 recoat(ctx,first,(p,c)=>alike(c,[.80,.50,.06])&&p[1]<.86&&p[2]>3.3,tint(paint,arches?.25:3.5),seal);
 if(arches)recoat(ctx,first,(p,c,m)=>p[1]>.922&&p[2]>2.20&&p[2]<2.38&&p[0]>.45&&c[0]<.05&&m[1]>.3,chalk,enamel);
 if(arches)twin(()=>{for(const k of [0,1])arch(ctx,k,ctx.close?[[-.008,-.030],[-.008,.030],[.002,.042],[.026,.047],[.062,.042],[.088,.026],[.096,-.004]]:[[-.008,-.030],[.018,.047],[.096,-.004]],k?.205:.195,.200,chalk,enamel);});
 if(far)return;
 if(ctx.close&&plate)tag(ctx,.644,rear(0,.644,.040)[2],1,plate,lin(ground),lin(ink),.310,.116);

};

// ---- the estate of 1971 ----
const W510={front:.690,wb:2.42,half:2.4,y:1};
const wdrop=p=>p.every(([x,y,d])=>x>.60&&x<.80&&y>.795&&y<.960&&d>.86&&d<1.06)||p.every(([x,y,d])=>x>.70&&y>.60&&y<.735&&d>3.86)||p.every(([x,y,d])=>x>.60&&y>.545&&y<.73&&d>3.9)||p.every(([x,y,d])=>x>.72&&y>.695&&y<.736);
const estate=(ctx,kit,tools,first)=>{
 const {g,hi,close,hero,far,paint,PAINT,front,prow,rear,bonnet,dz,line,twin,blob,stern,screen}=ctx,{C,LENS,LIGHT,METAL,CHROME,steel,seal,grille,range,grid}=kit,{tag}=parts26(kit),{rod}=clubTools(kit).shop(ctx);
 const ink=[.010,.011,.013],satin=C(.42,.1,.35),silver=[.52,.53,.54],cast=C(.34,.80,.20),milk=[.80,.80,.78];
 // black round the glass, cast silver in the bumpers
 recoat(ctx,first,(p,c,m)=>p[1]>.868&&m[0]===CHROME[0]&&Math.abs(m[2]-CHROME[2])<.01,ink,satin);
 recoat(ctx,first,(p,c,m)=>p[1]<.50&&(p[2]<.30||p[2]>3.9)&&m[0]===CHROME[0]&&Math.abs(m[2]-CHROME[2])<.01,silver,cast);
 recoat(ctx,first,(p,c)=>p[1]>.86&&p[2]>1.95&&p[2]<3.20&&p[0]>.45&&alike(c,paint),ink,satin);
 if(far)return;
 twin(()=>{
  // Tall lamps on the corners of the tail, white at the foot.
  blob(stern,[[.640,.470,.800],[.726,.470,.800]],milk,LENS,.010,{n:6,across:4,r0:.008,r1:.012});blob(stern,[[.648,.540,.788],[.718,.540,.788]],lin('#d4242c'),LIGHT,.015,{n:6,across:4,r0:.006,r1:.008});
  // The silver face: lamps in milk glass, the dark grille between them.
  blob(prow,[[.392,.508,.646],[.80,.508,.646],[.846,.522,.634]],silver,cast,.0125,{n:12,across:4,r0:.010,r1:.018});
  blob(prow,[[-.02,.500,.522],[.40,.500,.522]],silver,cast,.012,{n:6,across:2,r0:0,r1:.004});blob(prow,[[-.02,.632,.654],[.40,.632,.654]],silver,cast,.012,{n:6,across:2,r0:0,r1:.004});
  for(const x of [.505,.710]){const n=close?(hero?28:18):10;for(const [a,b,l,c,m] of [[.076,.062,.020,silver,cast],[.062,.034,.019,milk,LENS],[.034,.0005,.026,milk,LENS]])grid(g,range(n,t=>[a,b].map(k=>prow(x+k*Math.cos(t*2*Math.PI),.577+k*Math.sin(t*2*Math.PI),l))),c,m);}
  // Mirrors of the car's colour on the tips of the wings.
  {const f=[.660,bonnet(.300,.660)[1]-.004,.300],o=[.664,f[1]+.078,.290];rod([f,[.662,f[1]+.030,.296],o],.012,paint,PAINT);g.loft([[-.052,.06],[-.036,.62],[-.004,1],[.030,1.03],[.036,.94]].map(([v,k])=>({z:dz(o[2]+v),x:o[0],w:.094*k,top:o[1]+.042*k,bot:o[1]-.046*k,e:2.2})),{seg:close?14:8,sub:close?2:1,c:paint,m:PAINT});
   if(hi)grid(g,range(12,t=>[[.034,.0365],[.0005,.038]].map(([k,l])=>[o[0]+k*Math.cos(t*2*Math.PI),o[1]-.002+k*Math.sin(t*2*Math.PI),dz(o[2]+l)])),steel,CHROME);}
  // A thick black frame to the windscreen and the glass of the gate.
  for(const k of [0,2]){const e=.955,p=(t,u)=>{const q=screen(k,t,u);return [q[0],q[1]+.005,q[2]+(k?.004:0)];};g.tube([...range(7,t=>p(mix(.04,.95,t),e)),...range(7,t=>p(.965,mix(e-.02,0,t)))],.0135,.0095,{sides:hero?6:4,c:ink,m:satin});g.tube(range(6,t=>p(.035,mix(e,0,t))),.0135,.0095,{sides:hero?6:4,c:ink,m:satin});}
 });
 tag(ctx,.610,rear(0,.610,.020)[2],1,'BLUE 32',lin('#16265c'),lin('#e8d23a'),.270,.110);

};

// ---- the hardtop of 1972: black arches, lid and wing, no white anywhere ----
const HT={front:.608,wb:2.57,half:2.4,y:1},CHALK=[.80,.79,.76];
const htdrop=(p,c)=>alike(c.slice(0,3),lin('#d4308f'))||p.every(([x,y,d])=>x<.16&&d>3.98&&d<4.13&&y>.19&&y<.34);
const hardtop=(ctx,kit,tools,first)=>{
 const {g,G,hi,close,far,paint,PAINT,side,rear,line}=ctx,{C,METAL,CHROME,steel,seal,tint}=kit,{tag}=parts26(kit),{letters}=clubTools(kit),{tip}=clubTools(kit).shop(ctx);
 const coal=[.014,.015,.017],satin=C(.30,.05,.55),cast=C(.28,.75,.30),chalk=c=>alike(c,CHALK);
 recoat(ctx,first,(p,c)=>chalk(c)&&p[1]<.40&&p[2]>1.10&&p[2]<2.70&&p[0]<ctx.B(1.9).w+.030&&p[0]>.6,paint,PAINT);
 recoat(ctx,first,(p,c)=>chalk(c)&&p[2]<.30&&p[1]<.30,[.46,.47,.48],cast);
 recoat(ctx,first,(p,c)=>chalk(c),coal,satin);
 for(let k=first*STRIDE;k<g.v.length;k+=STRIDE)if(g.v[k+2]-G.z0>3.835&&g.v[k+1]>.785&&Math.abs(g.v[k])<.70&&alike([g.v[k+6],g.v[k+7],g.v[k+8]],paint)){for(let j=0;j<3;j++)g.v[k+6+j]=coal[j];for(let j=0;j<4;j++)g.v[k+9+j]=satin[j];}
 if(!close)sift(ctx,0,p=>p.every(([x,y,d])=>x<.02&&y<.80&&d<.20)||p.every(([x,y,d])=>x>.18&&x<.42&&y>.18&&y<.36&&d>3.90)); // (the badge of the grille, the pipe)
 if(far)return;
 if(close)line(side,[[1.090,.300],[2.70,.300]],.0050,tint(paint,.45),seal,.003);
 if(!close)return;tag(ctx,.560,rear(0,.560,.014)[2],1,'HT 36TH',lin('#101216'),lin('#e8d23a'),.250,.110);
 if(close)tag(ctx,.354,ctx.front(0,.354,.078)[2],-1,'SKY 72',lin('#101216'),lin('#e8d23a'),.220,.104);
 if(ctx.hero)tip(-.300,.262,4.140,.036,[.62,.63,.65],METAL);
 // the show's name along the wing
 if(ctx.hero)letters(g,(x,y,l)=>[x,.924+y*.22+l,G.z0+4.020-y],'36TH ANNUAL CONVENTION',0,0,1.05,.055,[.52,.53,.54],seal,{pen:.20,gap:1.35,lift:.010});

};
// ---- the coupe of 1993 in a tuner's clothes ----
const A80={front:.910,wb:2.55,half:2.480,y:1};
const adrop=(p,c)=>p.every(([x,y,d])=>d<.36&&y<.505)||p.every(([x,y,d])=>d>.30&&d<.50&&y>.40&&y<.48&&x>.75)||p.every(([x,y,d])=>x>.7&&d>2.80&&d<3.06&&y<.53&&y>.28)||p.every(([x,y,d])=>x>.7&&d>3.93&&d<4.13&&y>.48&&y<.57)||p.every(([x,y,d])=>y>.850&&d>3.76&&d<4.50&&!(y<.90&&d>4.33&&x<.14)&&!(y<.89&&x<.72&&d<4.34&&y<.885))||p.every(([x,y,d])=>x>.38&&x<.62&&y<.41&&d>3.80&&y>.19);
const tuner=(ctx,kit,tools,first)=>{
 const {g,G,hero,hi,close,far,paint,PAINT,front,rear,bonnet,side,dz,line,twin,blob,band,prow,stern}=ctx,{C,CARBON,METAL,CHROME,LENS,steel,seal,grille,range,grid,tint}=kit,{blade,dense}=forms26(kit),{tag}=parts26(kit),{tip}=clubTools(kit).shop(ctx);
 const deep=[.004,.005,.007],weave=[.060,.063,.072],shut=tint(paint,.35),satin=C(.42,.1,.35);
 recoat(ctx,first,(p,c)=>alike(c,[.34,.35,.37]),[.030,.033,.038],LENS);recoat(ctx,first,(p,c,m)=>p[2]<.45&&p[1]>.50&&alike(c,steel)&&Math.abs(m[1]-.42)<.01,[.020,.021,.024],satin);
 recoat(ctx,first,(p,c)=>p[0]>.7&&p[0]<.96&&p[1]>.36&&p[1]<.86&&p[2]>1.25&&p[2]<3.10&&Math.max(...c)<.045,tint(paint,.42),PAINT);
 twin(()=>{
  // One broad cooler across the nose, a lattice either side, no lamps in the bumper.
  blob(front,[[-.02,.240,.440],[.365,.240,.440],[.445,.262,.424]],deep,grille,.004,{n:14,across:4,r0:0,r1:.024,rim:[.010,shut,PAINT,.006]});
  blob(front,[[-.02,.254,.426],[.360,.254,.426],[.424,.274,.412]],[.26,.265,.28],METAL,.010,{n:12,across:3,r0:0,r1:.018});
  if(hi)for(let j=0;j<(close?9:4);j++){const y=.262+j*(close?.0178:.040);line(front,[[0,y],[.375,y]],.0062,[.05,.052,.058],satin,.015);}
  if(close)for(let j=0;j<19;j++)line(front,[[.010+j*.020,.260],[.010+j*.020,.420]],.0044,[.10,.104,.112],satin,.0155);
  blob(prow,[[.535,.254,.420],[.705,.262,.424],[.775,.284,.412]],deep,grille,.004,{n:10,across:4,r0:.020,r1:.020,rim:[.009,shut,PAINT,.006]});
  if(hi)for(let j=0;j<4;j++){const u=.565+j*.050;line(prow,[[u,.272],[u+.050,.330],[u,.412]],.0050,[.10,.103,.110],satin,.010);line(prow,[[u+.040,.272],[u-.010,.330],[u+.040,.412]],.0050,[.10,.103,.110],satin,.010);}
  // Carbon: the lip round the nose, the skirts, the corners of the tail.
  grid(g,range(hero?26:close?14:hi?8:3,t=>{const u=1.10*t,k=smooth((1.13-u)/.10);return [[.222,.004],[.212,.026*k],[.176,.040*k],[.146,.046*k],[.136,.036*k],[.142,-.03]].map(([v,l])=>prow(u,v,l));}),weave,CARBON);
  grid(g,range(hero?18:close?10:4,t=>{const d=mix(1.235,3.120,t),k=smooth(t/.03+.2)*smooth((1-t)/.03+.2);return [[.262,.002],[.250,.024*k],[.182,.034*k],[.164,.026*k],[.170,-.05]].map(([v,l])=>side(d,v,l));}),weave,CARBON);
  blade(ctx,stern,0,[[.372,-.012],[.364,.018],[.330,.032],[.300,.034],[.286,.022],[.292,-.04]],weave,CARBON,{end:1.05,back:true});
  grid(g,range(close?10:4,t=>{const d=mix(3.850,4.330,t);return [[.372,.002],[.364,.014],[.300,.022],[.284,.014],[.290,-.04]].map(([v,l])=>side(d,v+.020*unit((d-3.9)/.4)-.035*(1-t),l));}),weave,CARBON);
  if(far)return;
  // The step of the skirt running up into the rear wing, the seam of the bumper.
  line(side,dense([[2.70,.330],[2.86,.420],[2.915,.560],[3.055,.575]],.08),.0050,shut,seal,.004);
  // The wing on two upright legs.
  const y0=bonnet(4.10,.52)[1];
  g.loft([[3.985,.052,y0+.014,y0-.03],[4.02,.060,y0+.020,y0-.03],[4.20,.060,y0+.018,y0-.03],[4.235,.052,y0+.012,y0-.03]].map(([d,w,top,bot])=>({z:dz(d),x:.520,w,top,bot,e:4})),{seg:close?12:8,sub:1,c:paint,m:PAINT});
  g.plateX(.520,[[dz(4.030),y0],[dz(4.085),1.085],[dz(4.250),1.095],[dz(4.205),y0]],.046,paint,PAINT);
 });
 // (the blade: flat across, thicker and turned up at its ends)
 const st=far?[-.86,-.6,.6,.86]:[-.870,-.862,-.80,-.76,-.70,-.5,-.25,0,.25,.5,.70,.76,.80,.862,.870];
 grid(g,st.map(x=>{const e=smooth((Math.abs(x)-.66)/.12),c=Math.abs(x)>.865?.86:1,t=.018+.022*e,top=1.128+.018*e,q=v=>1.122+(v-1.122)*c,f=mix(4.065,4.050,e),b=mix(4.345,4.385,e);
  return [[f,q(top-.030)],[f+.012,q(top-.008)],[f+.10,q(top+.002)],[b-.08,q(top+.026)],[b-.006,q(top+.036)],[b,q(top+.024)],[b-.012,q(top-t+.002)],[f+.10,q(top-t-.034)],[f+.012,q(top-t-.026)],[f,q(top-.030)]].map(([d,y])=>[x,y,dz(d)]);}),paint,PAINT,true);
 if(!far)twin(()=>grid(g,[[4.050,1.116,1.096],[4.12,1.144,1.078],[4.28,1.160,1.090],[4.385,1.172,1.130]].map(([d,a,b])=>[[.870,a,dz(d)],[.870,b,dz(d)]]),paint,PAINT,true));
 if(far)return;
 if(hi)for(const f of [front])grid(g,range(18,t=>[.022,.031].map(q=>f(q*1.5*Math.cos(t*2*Math.PI),.500+q*Math.sin(t*2*Math.PI),.006))),[.05,.02,.03],CHROME);
 tag(ctx,.660,rear(0,.660,.014)[2],1,'ATL 24TH',lin('#101216'),lin('#f0a030'),.262,.120);
 tip(-.480,.300,4.440,.060,[.62,.63,.65],METAL);
};
// ---- the coupe of 2017: drawn anew, a square-shouldered shell with an upright tail ----
const R35={front:.925,wb:2.80,half:2.638,y:1};
const S35={length:4.700,front:.925,fan:undefined,columns:undefined,fairing:.10,crisp:.010,clearance:.026,ownDoors:true,sill:.165,shoulder:[.085,.070],sidewall:[.004,.004],
 body:[[0,.700,.660,.770],[.05,.742,.704,.815],[.14,.786,.752,.862],[.33,.842,.826,.905],[.62,.900,.900,.922],[.925,.940,.944,.926],[1.30,.978,.956,.918],[1.75,1.000,.966,.910],[2.22,1.000,.978,.910],[2.76,1.012,.996,.924],[3.26,1.034,1.020,.938],[3.72,1.056,1.044,.940],[4.05,1.072,1.052,.924],[4.35,1.076,1.040,.898],[4.58,1.060,1.008,.862],[4.700,1.030,.975,.830]],
 nose:[[.165,.036],[.200,.014],[.260,.004],[.360,0],[.500,.002],[.590,.014],[.660,.040],[.705,.070]],
 tail:[[.200,.110],[.260,.050],[.340,.018],[.440,.004],[.560,0],[.700,.012],[.860,.026],[.990,.046]],
 sweep:[.165,.100],pull:.060,
 roof:[[1.70,1.082],[1.90,1.210],[2.06,1.300],[2.20,1.344],[2.36,1.362],[2.62,1.364],[2.88,1.348],[3.14,1.306],[3.42,1.236],[3.70,1.156],[3.94,1.092]],
 cabin:{a:1.520,b:2.180,c:3.020,d:3.960,base:.752,roof:.590,door:2.960,quarter:3.420,taper:.32,slant:true,crown:.030,round:.058,blend:.22,margin:[.930,.840],trim:.014,pillarless:true,lean:-.05,header:.050},
 seat:2.45,trimming:['#17191c','#2a2c30'],
 bonnet(d,x,{yc,yh,t,f}){const k=smooth((d-.14)/.30)*(1-smooth((d-1.34)/.22));return yc+(yh-yc)*f*f+.004*Math.sin(t*Math.PI)+k*(.016*(1-smooth((x-mix(.250,.430,unit(d/1.3)))/.085)));},
 sideWidth(d,y,{w,t,axles}){
  let o=0;axles.forEach(([a,r],k)=>{const u=d-a,q=Math.hypot(u/(k&&u<0?1.35:1.12),Math.max(0,y-r))-r;o=Math.max(o,(k?.036:.030)*smooth((.250-q)/.200));o+=.006*bump(Math.hypot(u,Math.max(0,y-r))-r-.024,.018)*smooth((y-.2)/.1);});
  // the flank drawn in between the wheels, a crease rising to the rear lamp
  const waist=smooth((d-1.45)/.35)*(1-smooth((d-2.75)/.45)),c=y-mix(.760,.830,unit((d-1.4)/2.6));
  return w-.006-waist*.034*bump(y-.500,.170)+(c>0?.010*Math.exp(-c/.06):.010*bump(c,.040))-.026*t**4+o;
 },
 hem:(d,open)=>Math.max(open,d>3.9?mix(.165,.255,smooth((d-3.9)/.5)):.165),floor:d=>d>3.9?mix(.155,.245,smooth((d-3.9)/.5)):.155,
};
const r35=(ctx,kit)=>{
 const {g,G,hero,hi,close,far,paint,PAINT,front,rear,bonnet,side,dz,line,patch,twin,blob,band,prow,stern}=ctx,{C,LIGHT,LENS,METAL,CHROME,steel,seal,grille,range,grid,tint}=kit,{blade,dense}=forms26(kit),{tag}=parts26(kit),{tip,box}=clubTools(kit).shop(ctx),{spin,turned,letters}=clubTools(kit);
 const ink=[.012,.013,.015],deep=[.004,.005,.007],satin=C(.40,.08,.35),gloss=C(.16,.05,.89),silver=[.60,.62,.65],cast=C(.24,.80,.35),shut=tint(paint,2.0),ruby=lin('#d81f2a'),amber=lin('#f0843a');
 twin(()=>{
  // The mouth: a deep black opening, a plated V let into its upper half, the lower lip in paint.
  blob(front,[[-.02,.300,.628],[.300,.300,.628],[.420,.318,.618],[.500,.350,.590]],deep,grille,.005,{n:18,across:5,r0:0,r1:.030,rim:[.008,ink,gloss,.008]});
  if(hi)for(let j=0;j<(close?9:4);j++){const y=.322+j*(close?.032:.070);line(front,[[0,y],[mix(.33,.43,unit((y-.3)/.2)),y]],.0060,[.022,.023,.026],satin,.010);}
  blob(front,[[-.02,.452,.490],[.300,.452,.490],[.345,.462,.488]],paint.map(v=>v*.10),gloss,.016,{n:10,across:2,r0:0,r1:.010});
  if(!far)line(front,dense([[0,.482],[.265,.482],[.305,.496],[.385,.606],[.440,.616]],.05),.0210,silver,cast,.024);
  // Corner openings with a white line of lamps along their upper edge.
  blob(prow,[[.640,.330,.400],[.690,.304,.500],[.770,.300,.512],[.795,.340,.508]],ink,satin,.006,{n:12,across:4,r0:.012,r1:.012,rim:[.007,tint(paint,.45),PAINT,.008]});
  blob(prow,[[.694,.482,.506],[.785,.488,.510]],[.90,.91,.92],LENS,.014,{n:8,across:2,r0:.004,r1:.004});
  // The black splitter from wheel to wheel.
  grid(g,range(hero?26:close?14:hi?8:3,t=>{const u=1.14*t,k=smooth((1.17-u)/.10),c=.030*(1-smooth(u/.55));return [[.290-c,.003],[.276-c,.022*k],[.196,.046*k],[.156,.052*k],[.142,.040*k],[.150,-.03]].map(([v,l])=>prow(u,v,l));}),ink,satin);
  // Lamps: long dark slits running back up the wings, a bright bolt and two projectors inside.
  blob(bonnet,[[.150,.560,.640],[.190,.570,.735],[.300,.615,.790],[.430,.672,.812],[.560,.735,.818]],[.020,.022,.026],LENS,.006,{n:22,across:5,r0:.020,r1:.030,rim:[.006,ink,seal,.007]});
  if(hi){line(bonnet,dense([[.250,.660],[.330,.742],[.440,.788]],.05),.0060,[.88,.90,.92],LENS,.012);
   for(const [d,x,q] of [[.225,.640,.030],[.330,.700,.026]]){const n=close?20:10;grid(g,range(n,t=>[q,q*.62].map(k=>bonnet(d+k*Math.sin(t*2*Math.PI),x+k*Math.cos(t*2*Math.PI),.011))),steel,CHROME);grid(g,range(n,t=>[q*.62,.0005].map((k,i)=>bonnet(d+k*Math.sin(t*2*Math.PI),x+k*Math.cos(t*2*Math.PI),.012+i*.004))),[.70,.76,.82],LENS);}}
  if(far)return;
  // Two inlets in the lid, its seams.
  blob(bonnet,[[.760,.330,.352],[.840,.318,.420],[.900,.330,.432]],deep,grille,.004,{n:8,across:4,r0:.016,r1:.012,rim:[.006,tint(paint,.45),PAINT,.008]});
  line(bonnet,dense([[.135,0],[.140,.500],[.200,.560]],.1),.0040,shut,seal,.003);line(bonnet,dense([[.600,.735],[.900,.740],[1.300,.742],[1.440,.700],[1.470,.55],[1.480,0]],.12),.0040,shut,seal,.003);
  // The vent behind the front wheel: a bright blade, the crease falling from it to the sill.
  line(side,dense([[1.470,.806],[1.530,.795],[1.700,.795]],.05),.0200,silver,cast,.012);
  blob(side,[[1.610,.782,.808],[1.655,.782,.808]],ink,seal,.020,{n:4,across:2,r0:.004,r1:.004});
  blob(side,[[1.505,.735,.770],[1.560,.630,.770],[1.620,.525,.650],[1.690,.400,.510],[1.722,.352,.440]],ink,grille,.003,{n:14,across:3,r0:.01,r1:.02});line(side,dense([[1.500,.738],[1.560,.624],[1.620,.518],[1.712,.350]],.05),.0085,tint(paint,1.7),PAINT,.010);
  blob(side,[[.545,.632,.660],[.640,.640,.662]],amber,LENS,.006,{n:8,across:2,r0:.006,r1:.004,rim:[.004,ink,seal,.007]});
  // Door, handle, skirt.
  const door=[[1.745,.955],[1.730,.80],[1.740,.40],[1.770,.318],[2.690,.318],[2.790,.360],[2.880,.520],[2.990,.760],[3.030,.900],[3.030,.990]];
  if(hi)line(side,close?dense(door,.10):door,.0052,shut,seal,.004);
  patch(side,[[2.735,.862,.882],[2.760,.856,.890],[2.960,.860,.894],[2.985,.868,.886]],silver,cast,.012,3,3);
  // The bumper's seam, the flap of the lamp's edge.
  line(side,dense([[3.90,.560],[4.10,.566],[4.42,.566]],.1),.0040,shut,seal,.004);line(side,dense([[.40,.640],[.52,.612],[.62,.600]],.05),.0036,shut,seal,.004);
 });
 // Skirts.
 twin(()=>grid(g,range(hero?18:close?10:4,t=>{const d=mix(1.255,3.390,t),k=smooth(t/.03+.2)*smooth((1-t)/.03+.2);return [[.300,.002],[.288,.022*k],[.190,.040*k],[.150,.034*k],[.156,-.06]].map(([v,l])=>side(d,v,l));}),ink,satin));
 twin(()=>{
  // Four round lamps, the outer pair larger: a ring of light round a dark well.
  for(const [x,y,q,ax] of [[.640,.800,.100,.16],[.392,.806,.082,.05]]){
   const z=rear(x,y,0)[2],at=turned([x,y,z],[ax,.06,1]),n=close?(hero?34:20):hi?14:6;
   if(far){spin(g,at,[[q,.012],[.0005,.016]],n,ruby,LIGHT);continue;}
   spin(g,at,[[q*1.10,-.05],[q*1.10,.006],[q*1.02,.012]],n,ink,gloss);spin(g,at,[[q*1.02,.012],[q*.94,.020],[q*.60,.020],[q*.56,.010]],n,ruby,LIGHT);spin(g,at,[[q*.56,.010],[q*.30,.014],[.0005,.018]],n,[.22,.010,.014],LENS);
  }
  // The black tray: fins between two pairs of pipes.
  blob(rear,[[-.02,.215,.420],[.620,.215,.420],[.760,.240,.400]],ink,satin,.010,{n:16,across:4,r0:0,r1:.040,rim:[.006,tint(paint,.4),PAINT,.012]});
  blade(ctx,stern,0,[[.352,-.02],[.340,.016],[.250,.026],[.205,.022],[.196,-.03]],ink,satin,{end:1.14,back:true});
  if(!far){if(close)for(const x of [.420,.590])tip(x,.300,4.712,.062,[.62,.63,.66],METAL);if(hi)for(const x of [.09,.22])box(x,.230,4.60,.014,.090,.20,ink,satin);
   line(rear,dense([[0,.640],[.250,.640],[.285,.680],[.270,.960]],.08),.0040,shut,seal,.004);line(bonnet,dense([[4.03,0],[4.03,.640],[4.08,.690],[4.56,.680]],.1),.0040,shut,seal,.004);}
  // Two feet for the wing.
  const y0=bonnet(4.42,.540)[1];
  g.loft([[4.300,.090,y0+.010,y0-.03],[4.360,.080,y0+.085,y0-.03],[4.470,.076,y0+.110,y0-.03],[4.540,.070,y0+.112,y0+.02]].map(([d,w,top,bot])=>({z:dz(d),x:.560,w,top,bot,e:3.6})),{seg:close?14:8,sub:close?2:1,c:paint,m:PAINT});
 });
 // The wing: one swept blade, thinner in the middle, its ends drawn down.
 const Y=bonnet(4.42,.540)[1]+.112;
 grid(g,range(far?4:hero?28:close?16:8,t=>{const x=mix(-.800,.800,t),a=Math.abs(x)/.8,e=smooth((a-.80)/.20),y=Y+.022-.030*a*a-.030*e*e,f=4.320+.040*a*a,b=4.560-.040*a*a,h=.022+.010*e;
  return [[f,y-.012],[f+.020,y+.004],[f+.11,y+.012],[b-.07,y+.018],[b-.008,y+.026],[b,y+.014],[b-.010,y-h],[f+.11,y-h-.010],[f+.020,y-h+.002],[f,y-.012]].map(([d,v])=>[x,v,dz(d)]);}),paint,PAINT,true);
 if(!far)for(const q of [-1,1])grid(g,[[4.360,-.050,-.072],[4.43,-.038,-.084],[4.520,-.030,-.082]].map(([d,a,b])=>[[q*.800,Y+a,dz(d)],[q*.800,Y+b,dz(d)]]),paint,PAINT,q>0);
 if(far)return;
 // Plain red and silver bars in the place of the letters; the plate.
 if(hi)for(const [f,y,l] of [[front,.545,.026],[rear,.700,.010]])for(const [v,c] of [[y+.016,silver],[y-.012,ruby]]){const x0=f===rear?-.150:0;blob(f,[[x0-.036,v-.011,v+.011],[x0+.036,v-.011,v+.011]],c,METAL,l,{n:4,across:2,r0:.004,r1:.004});}
 tag(ctx,.520,rear(0,.520,.014)[2],1,'LA 40TH',lin('#101216'),lin('#8fb4ff'),.280,.120);
 if(hi)box(0,.150,2.35,1.30,.020,2.30,ink,satin);
};

export const TRIM={
 // Orange flake over plate with everything bolted on in black: arches, lid, wing, mirrors.
 'cv-hgk68':{shape:{cabin:{quarter:3.080,taper:.36,slant:true,pillarless:true},lid:{start:.050,end:1.080,half:d=>mix(.655,.668,unit(d)),c:'#17181b',m:[.34,.05,.50]},trimming:['#1b1c1f','#34363b']},wheel:{matt:true,count:8,width:.0215,lip:.020,twist:0,caliper:undefined,dish:.022,polished:true,hub:true,tone:'#141518',taper:[.92,.98,1.20,1.55]},
  drop:htdrop,bay:sober,after:several(hardtop,smoke('#17191b',.74)),art(t){
  const s=studio(t,HT),{flank,line,cut}=s,K='#15161a';
  flank(()=>{tongue(s,3.590,4.110,.560,.742,K,'#8d8f92',.004,'SKY 36','#d8d9da');
   cut('H/T',1.090,.640,.052,K,null,0,{slant:1,squash:1.3});line(K,.007,[1.010,.602],[1.170,.602]);});
 }},
 // Magenta with a black carbon lid; a white bar on the sill that ends in yellow, orange and red.
 'cv-hwf27':{shape:{cabin:{pillarless:true,quarter:3.260,taper:.42,oval:.34},trimming:['#17181b','#26282c']},wheel:{matt:false,count:8,width:.0225,lip:.026,twist:0,caliper:undefined,dish:.040,polished:true,bright:true,hub:true,tone:'#d9dbdd',cap:undefined,taper:[.80,.86,1.20,1.70]},
  drop:adrop,after:several(tuner,smoke('#1a1c1e',.80)),art(t){
  const s=studio(t,A80),{flank,plan,fill,line,trace}=s,K='#191b1f',W='#efeceb';
  flank(()=>{const y=[.322,.442],bar=(c,a,b)=>fill(c,[a,y[0]],[b,y[0]],[b+.100,y[1]],[a+.100,y[1]]);
   fill(W,[1.255,y[0]],[2.300,y[0]],[2.400,y[1]],[1.255,y[1]]);bar('#f2c21c',2.330,2.470);bar('#ee7a26',2.500,2.620);bar('#e2452a',2.650,2.750);
   tongue(s,1.300,1.640,.332,.432,'#d2264f',null);});
  plan(()=>{
   trace((m,l)=>{const P=[[.142,0],[.142,.262],[.165,.292],[.218,.328],[.246,.436],[.252,.592],[.320,.632],[.60,.662],[.95,.694],[1.25,.712],[1.470,.706],[1.498,.660],[1.504,0]];m(...P[0]);for(const p of P.slice(1))l(...p);for(const [d,x] of [...P].reverse())l(d,-x);},{fill:K});
   for(const q of [-1,1])line('#4a4d54',.006,[.300,q*.300],[.900,q*.380],[1.440,q*.520]);
   s.cut('ATLANTA 2024',.420,0,.036,'#5b5e65',null,0,{turn:-Math.PI/2,squash:1.0});
  });
 }},
 // Deep blue flake, black feet and black wheels; no line on it that is not a seam.
 'cv-jkc03':{open:false,shape:S35,wheel:{count:10,width:.0135,lip:.014,twist:0,caliper:undefined,dish:.030,matt:true,unpolished:true,hub:true,tone:'#101114',cap:'#9a9c9f',capRadius:.018,taper:[.90,.86,.96,1.20]},
  drop:bare,after:several(r35,smoke('#15171a',.74)),art(t){
  const s=studio(t,R35),K='#101216';
  // (the pillars of the windscreen are black, one with the glass)
  s.flank(()=>s.fill(K,[1.480,.985],[1.700,1.085],[2.020,1.300],[2.150,1.350],[2.330,1.350],[2.120,1.270],[1.760,1.030],[1.700,.975]));
  s.plan(()=>{for(const q of [-1,1])s.fill(K,[1.500,q*.60],[2.175,q*.50],[2.175,q*.640],[1.500,q*.800]);});
 }},
 // Two blues parted by an orange line; navy, white and orange bars behind the wheel with a banner of fire laid over them.
 'cv-fpn22':{shape:{trimming:['#2c6fb4','#4f9bd8',true]},wheel:{matt:false,count:5,width:.0400,lip:.022,twist:0,caliper:undefined,dish:.062,polished:true,bright:true,hub:true,tone:'#dcdee0',cap:undefined,taper:[.80,.74,.96,1.40]},
  drop:wdrop,after:several(estate,smoke('#6f7c84',.30)),art(t){
  const s=studio(t,W510),{flank,plan,rear,fill,line,trace,cut}=s,B='#63b1e4',N='#1b3f86',O='#ec6a34',W='#f3f1ec';
  const arc=(cx,cy,R,a,b,n=14)=>Array.from({length:n+1},(_,i)=>{const w=a+(b-a)*i/n;return [cx+R*Math.cos(w),cy+R*Math.sin(w)];});
  const field=()=>trace((m,l)=>{const P=[[1.105,.10],...arc(.690,.320,.415,-.10,.98),[1.085,.905],[4.30,.905],[4.30,.10],[3.560,.10],...arc(3.110,.320,.430,-.10,Math.PI+.10,24),[2.66,.10]];m(...P[0]);for(const p of P.slice(1))l(...p);l(...P[0]);},{fill:B});
  flank(()=>{
   field();
   fill(N,[1.235,.905],[1.430,.905],[1.690,.10],[1.450,.10]);fill(W,[1.430,.905],[1.475,.905],[1.745,.10],[1.690,.10]);fill(O,[1.475,.905],[1.660,.905],[1.930,.10],[1.745,.10]);
   line(O,.021,[1.475,.905],[4.30,.905]);
   // the banner: a white tongue with three tips, the word of the show in navy
   tongue(s,1.255,2.735,.395,.800,W,O,.012);
   cut('WAGON 510',1.840,.585,.150,N,null,0,{slant:1,squash:.92});
   // (the panel reads from its number on both sides)
   const at=x=>t.flipped()?7.540-x:x;
   cut('32',at(3.655),.655,.140,N,null,0,{squash:.78});cut('ND ANNUAL',at(3.845),.716,.034,O,null,0,{squash:.90});cut('COLLECTORS',at(3.845),.676,.040,N,null,0,{squash:.80});cut('CONVENTION',at(3.845),.634,.040,N,null,0,{squash:.80});
   cut('LOS ANGELES · OCT 3-7',3.770,.572,.029,O,null,0,{squash:1.0});
  });
  rear(()=>{fill(B,...rect(-1,0,1,.905));line(O,.021,[-1,.905],[1,.905]);});
  plan(()=>{fill(O,[.02,.130],[1.150,.130],[1.150,.290],[.02,.290]);fill(W,[.02,.290],[1.150,.290],[1.150,.375],[.02,.375]);
   fill(O,[1.45,.130],[3.90,.130],[3.90,.290],[1.45,.290]);fill(W,[1.45,.290],[3.90,.290],[3.90,.375],[1.45,.375]);});
 }},
 // Black from end to end: orange bars over the wing and across the lid, bright wheels with an orange line.
 'cv-glh75':{shape:{...S510.shape,cabin:{...S510.shape.cabin,chrome:true},trimming:['#141518','#1f2125']},wheel:{...S510.wheel,tone:'#dadcde',cap:'#8d8f92'},drop:S510.drop,bay:S510.bay,
  after:several(plain,five({plate:'NATS 20',ground:'#101216',ink:'#f0702a'}),redline([0,1],{c:'#ef7a1e',at:.46,w:.012})),art(t){
  const s=studio(t,F510),{flank,plan,fill,line,trace,curve,cut}=s,O='#ee4a1e',W='#e9e7e3',T={turn:-Math.PI/2};
  flank(()=>{
   fill(O,[.845,.930],[1.015,.930],[1.560,.200],[1.370,.200]);fill(O,[1.065,.930],[1.235,.930],[1.845,.200],[1.650,.200]);
   trace((m,l,b)=>{m(1.090,.905);l(1.400,.902);b(1.60,.898,1.76,.895,1.95,.892);b(1.72,.872,1.54,.835,1.400,.760);l(1.205,.765);},{fill:O});
   tongue(s,1.020,1.700,.515,.745,'#ee4a1e',W,.010,'TWENTY',W);
   fill('#e8432a',...rect(3.610,.605,3.870,.690));fill('#f2efe9',...rect(3.622,.616,3.858,.679));cut('TUNED',3.740,.648,.044,'#d2341f',null,0,{squash:1.05});
   cut('RACING',3.760,.545,.044,'#eceae6',null,0,{squash:1.15});
  });
  plan(()=>{
   for(const q of [-1,1]){fill(O,[.780,q*.800],[.950,q*.800],[1.170,q*.300],[1.170,q*.120],[1.060,q*.120],[1.020,q*.300]);
    fill(O,[1.000,q*.800],[1.200,q*.800],[1.255,q*.620],[1.080,q*.620]);trace((m,l)=>{m(1.05,q*.300);l(.240,q*.360);l(.240,q*.330);l(1.05,q*.200);},{fill:O});}
   cut('20TH ANNUAL',3.640,0,.090,O,null,0,{...T,squash:1.0});cut('COLLECTORS NATIONALS',3.770,0,.062,O,null,0,{...T,squash:.95});cut('CHARLOTTE, NC · APRIL 1-5, 2020',3.870,0,.034,O,null,0,{...T,squash:1.0});
  });
 
 }},
 // Pink over plate, the roof with its pillars and four round arches in white, a red hair line along the sill.
 'cv-fpn12':{open:false,shape:{...S510.shape,cabin:{...S510.shape.cabin,paint:'#f3f1ee',chrome:true},trimming:['#cfe6ea','#d9ecef',true]},wheel:{count:6,width:.0165,lip:.014,twist:0,caliper:undefined,dish:.008,polished:true,bright:true,hub:false,tone:'#d6d8da',cap:'#e0e0de',capRadius:.02,taper:[1.05,1.60,2.70,3.10]},drop:S510.drop,
  after:several(plain,five({plate:'PINK 18',ground:'#d8207f',ink:'#f6d9e8',arches:true}),smoke('#56c3d2',.60),redline([0,1],{at:.52,w:.018})),art(t){
  const s=studio(t,F510),{flank,fill,line,cut,rear}=s,W='#f4f2ef';
  flank(()=>{fill(W,[.95,.262],[2.90,.262],[2.90,.435],[.95,.435]);line('#d8262c',.022,[.95,.368],[2.90,.368]);
   cut('Night Club',3.770,.795,.056,'#1a1417',null,0,{font:'italic 700',face:SCRIPT,squash:1.12});});
  rear(()=>cut('FIVE · TEN',-.420,.815,.034,'#1a1417',null,0,{squash:1.1}));
 }},
 // Yellow under a black top; a crest on one side of the lid, dark bronze wheels in bright rims.
 'cv-dmj14':{shape:{...sshape,trimming:['#17181b','#2a2b2f'],cabin:{paint:'#17181b',matt:true}},wheel:{matt:true,count:8,width:.0230,lip:.030,twist:0,lace:undefined,caliper:undefined,dish:.044,polished:true,bright:true,hub:true,tone:'#4a3626',taper:[.86,.92,1.15,1.50]},
  drop:sdrop,bay:sober,after:several(s2k({lamp:'#f0ece0',roof:'#17181b',canard:true,sash:'STREET SPORT',plate:'S2K 30TH',ground:'#e9ebee',ink:'#1c2c6c'}),smoke('#0c0d0f',.86)),art(t){
  const s=studio(t,S2K),{flank,plan,fill,line,trace,curve,cut,disc}=s,K='#15161a',R='#c8242c',W='#f2efe8';
  flank(()=>{cut('S·2000',1.500,.620,.044,K,null,0,{slant:1,squash:1.60});});
  plan(()=>{
   // the crest: a red disc with a wing either side, the number of the show across it
   const X=.470,Y=-.330,at=q=>q.map(([a,b])=>[X-b,Y+a]);
   for(const q of [-1,1])trace((m,l)=>{const p=at([[q*.08,.085],[q*.225,.100],[q*.205,.060],[q*.185,.055],[q*.170,.020],[q*.150,.012],[q*.120,-.020],[q*.08,-.02]]);m(...p[0]);for(const k of p.slice(1))l(...k);l(...p[0]);},{fill:R,line:W,w:.005});
   trace(curve(at([[-.150,.02],[-.110,.090],[0,.118],[.110,.090],[.150,.02],[.110,-.070],[0,-.105],[-.110,-.070]]),true),{fill:R,line:K,w:.010});
   trace(curve(at([[-.134,.02],[-.098,.078],[0,.103],[.098,.078],[.134,.02],[.098,-.060],[0,-.090],[-.098,-.060]]),true),{line:W,w:.004});
   const T={turn:-Math.PI/2};cut('30',X-.030,Y,.095,W,K,.005,{...T,squash:1.15});cut('ANNUAL',X+.032,Y,.030,W,null,0,T);cut('COLLECTORS',X+.062,Y,.022,W,null,0,T);
  });
 
 }},
 // Red over plate; the middle of roof and lid black, a black wing, white rims round black wheels.
 'cv-hgk63':{shape:{...sshape,trimming:['#1a1b1e','#8c8474',true]},wheel:{matt:true,count:5,width:.0340,lip:.010,twist:0,lace:undefined,caliper:undefined,dish:.026,unpolished:true,hub:false,tone:'#101114',cap:'#8d8f92',capRadius:.022,wall:undefined,taper:[.86,.78,.92,1.35]},
  drop:sdrop,bay:sober,after:several(s2k({roof:'#121316',wing:'#0c0d0f',canard:true,plate:'S2K-22',ground:'#e9ebee',ink:'#1f3c8c'}),smoke('#3a3c3a',.52),(ctx,kit,{hoop})=>{for(const k of [0,1]){const rr=(k?ctx.spec.tyres.rimR:ctx.spec.tyres.rimF)*.0127;hoop(ctx,k,[[rr+.006,.0055],[rr+.002,.0085],[rr-.012,.0080],[rr-.016,.001]],[.86,.86,.85],kit.C(.30,.03,.5));}}),art(t){
  const s=studio(t,S2K),{flank,plan,fill,line,cut}=s,K='#101114',G='#8b8c8e';
  flank(()=>{tongue(s,3.760,3.950,.505,.560,'#d5d7da',null);});
  plan(()=>{
   // the roof between its two joints, the raised part of the lid with its slats
   fill(K,[2.10,-.345],[2.36,-.360],[3.02,-.360],[3.10,-.350],[3.10,.350],[3.02,.360],[2.36,.360],[2.10,.345]);
   for(const q of [-1,1])fill(K,[.620,0],[.620,q*.150],[.660,q*.185],[1.32,q*.330],[1.46,q*.370],[1.46,0]);
   for(const [d,w] of [[.745,.195],[.875,.225],[1.005,.252]])line(G,.010,[d,-w],[d,w]);for(const q of [-1,1])for(const d of [1.13])s.disc('#e6e6e4',d,q*.150,.010);
   const T={turn:-Math.PI/2};cut('22ND ANNUAL COLLECTORS NATIONALS',3.920,0,.036,'#8f9296',null,0,{...T,squash:.92});cut('CHARLOTTE, NC · MARCH 23-27, 2022',3.985,0,.030,'#8f9296',null,0,{...T,squash:.92});
  });
 }},
 // Yellow from nose to wing, nothing on it but the lines of the doors.
 'cv-gdf76':{shape:shape34({trimming:['#1b1d20','#3a3d42'],lid:'#f2d316'}),wheel:{count:6,width:.0440,lip:.030,twist:0,caliper:undefined,dish:.030,matt:true,unpolished:true,hub:true,tone:'#9a9ea1',cap:'#c9ccce',capRadius:.030,taper:[.52,.60,.98,1.28]},
  drop:S34.drop,after:several(gtr({plate:'LA 33RD',ink:'#f0a030'}),smoke('#0c0d0f',.82)),bay:S34.bay,art(t){
  const s=studio(t,R34),{plan,cut}=s,T={turn:-Math.PI/2};
  plan(()=>{cut('33RD ANNUAL COLLECTORS CONVENTION',4.300,0,.040,'#2a2712',null,0,{...T,squash:.94});cut('LOS ANGELES · OCTOBER 2-6, 2019',4.375,0,.032,'#2a2712',null,0,{...T,squash:.94});});
 }},
 // Pink over plate: a chalk-white lid, chalk along the sills under a hair line.
 'cv-hnl06':{shape:shape34({trimming:['#1b1d20','#d9d7d2'],lid:'#e6e4e0',m:[.42,.04,.30]}),wheel:{count:10,width:.0205,lip:.014,twist:0,caliper:undefined,dish:.016,enamel:true,unpolished:true,hub:true,tone:'#eceae6',cap:'#8d8f92',capRadius:.030,taper:[.78,.84,1.05,1.25]},
  drop:S34.drop,after:several(gtr({plate:'PINK 23',ink:'#f05aa8',lid:'#e6e4e0',slots:'#8f8d8a'}),smoke('#1a1618',.66)),bay:S34.bay,art(t){
  const s=studio(t,R34),{flank,fill,line}=s,W='#efedea';
  flank(()=>{fill(W,[1.10,.10],[3.40,.10],[3.40,.372],[1.10,.372]);line('#e0483a',.014,[1.10,.388],[3.40,.388]);line(W,.013,[1.10,.408],[3.40,.408]);});
 }},
 // White and plain: chrome round the glass, one name on the wing, one line on the tail.
 'cv-fcm59':{open:false,shape:zshape(false),wheel:{matt:true,count:8,width:.0205,lip:.026,twist:0,caliper:undefined,dish:.050,polished:true,bright:true,hub:true,tone:'#3f4247',taper:[.92,.98,1.20,1.55]},drop:bare,
  after:several(zed(),smoke('#0d0e10',.86)),art(t){
  const s=studio(t,ZED),{flank}=s;
  flank(()=>s.cut('240-Z',1.535,.412,.050,'#15161a',null,0,{slant:1,squash:1.90}));
  ZTEXT(s,'#15161a','COLLECTORS CONVENTION DINNER · 10-5-17');
 }},
 'cv-dmj16':{open:false,shape:{...zshape(false),trimming:['#e4e6e4','#e8e9e6',true]},wheel:{matt:false,count:6,width:.0165,lip:.014,twist:0,caliper:undefined,dish:.008,polished:true,bright:true,hub:false,tone:'#d6d8da',cap:'#e0e0de',capRadius:.02,taper:[1.05,1.60,2.70,3.10]},drop:bare,
  after:several(zed({tail:'#f2f2f0',plate:null,signals:false}),smoke('#4fc9d4',.62),redline([0,1],{at:.52,w:.018})),art(t){
  const s=studio(t,ZED),{flank,plan,rear,fill,line,trace}=s,W='#f4f2f0';
  flank(()=>{fill(W,[1.20,.185],[2.90,.185],[2.90,.292],[1.20,.292]);line(W,.011,[1.10,.312],[2.86,.312]);line(W,.011,[1.10,.338],[2.86,.338]);
   s.cut('Night Club',1.510,.246,.052,'#d8242e',null,0,{font:'italic 700',face:SCRIPT,squash:1.15});});
  const side=t.flipped&&t.flipped()?1:1;
  plan(()=>{fill(W,[0,.215],[4.3,.215],[4.3,.415],[0,.415]);line(W,.012,[0,.190],[4.3,.190]);line(W,.012,[0,.440],[4.3,.440]);});
 
 }},
 // Black: the pair of orange bars that lean over the wing, a spear running back under the glass.
 'cv-gxj10':{shape:zshape(true),wheel:{matt:false,count:8,width:.0230,lip:.024,twist:0,caliper:undefined,dish:.036,polished:true,bright:true,hub:true,tone:'#d6d8da',taper:[.92,.98,1.20,1.55]},drop:bare,
  after:several(zed({wide:true,plate:['Z CAR 35','#101114','#f08a28']}),smoke('#0c0d0f',.84),redline([0,1],{c:'#ef7a1e',at:.44,w:.012})),art(t){
  const s=studio(t,ZED),{flank,plan,fill,line,trace}=s,O='#f2541b';
  flank(()=>{
   fill(O,[1.385,.900],[1.510,.900],[1.768,.190],[1.640,.190]);fill(O,[1.550,.900],[1.675,.900],[1.928,.190],[1.800,.190]);
   trace((m,l,b)=>{m(1.560,.838);l(1.72,.836);b(1.85,.826,2.02,.822,2.26,.818);b(2.02,.802,1.84,.792,1.72,.778);l(1.60,.780);},{fill:O});
   tongue(s,1.490,1.860,.560,.685,'#f2541b','#e4e0dc',.006);
   s.cut('RACING',3.630,.690,.040,'#e8eaec',null,0,{slant:1,squash:1.0});
  });
  plan(()=>{for(const q of [-1,1]){fill(O,[1.15,q*.300],[1.42,q*.80],[1.54,q*.80],[1.27,q*.300]);fill(O,[1.31,q*.300],[1.58,q*.80],[1.70,q*.80],[1.43,q*.300]);
   line(O,.020,[.10,q*.262],[1.15,q*.300]);}});
 }},
};
