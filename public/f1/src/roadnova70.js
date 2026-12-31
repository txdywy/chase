// The compact coupe of 1970: a plain wedge of a body under a roof that runs down in one long slope to a short boot, a small rounded window behind a
// broad bright post, one round lamp in each end of a wide grille, slim bumpers. Drawn with the tools of roadchevelle.js, measured off the
// photograph of the casting and the published dimensions of the full-size car. No badges.
import {coupeBay} from './road13.js?v=4';
import {base,blade,boxes,backlight,daylight,dense,draw,lamp,lips,mirror,seams,windscreen} from './roadchevelle.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const EDGED=[[0,-.2],[.04,.62],[.40,.84],[.50,.98],[.62,1],[.90,.92],[.97,.60],[1,-.2]];
const L=4.720,LID=1.430,EDGE=d=>mix(.620,.690,unit(d/1.4)),FACE=boxes([0,.935,.560,.738,-.032,.03,.016]);
export const shapeNova={
 ...base,front:.850,length:L,fairing:.10,eye:.10,
 shoulder:[.095,.070],sill:.178,
 shoulderAt(d){const e=1-smooth(d/.26),b=1-smooth((L-d)/.28);return [.095-.040*e-.035*b,.070-.030*e-.026*b];},
 arches:[[.378,-.020,0,1],[.378,-.024,0,1]],
 body:[[0,.778,.764,.848],[.05,.808,.794,.874],[.18,.838,.820,.896],[.45,.866,.842,.912],[.85,.888,.858,.924],[1.30,.902,.866,.920],[1.60,.908,.870,.914],[2.10,.908,.870,.910],[2.70,.910,.882,.912],[3.10,.916,.902,.920],[3.45,.922,.920,.928],[3.80,.920,.924,.928],[4.15,.908,.908,.916],[4.45,.888,.884,.896],[4.62,.862,.856,.872],[L,.822,.816,.846]],
 nose:[[.250,.140],[.310,.090],[.390,.044],[.480,.016],[.560,.006],[.660,0],[.740,.002],[.778,.012]],
 tail:[[.290,.160],[.360,.080],[.440,.036],[.540,.014],[.660,.004],[.760,0],[.822,.010]],sweep:[.070,.065],
 relief(a,y,dir){return dir<0?FACE(a,y):0;},
 roof:[[1.610,.952],[1.750,1.062],[1.880,1.160],[1.980,1.218],[2.090,1.254],[2.280,1.278],[2.560,1.290],[2.820,1.288],[2.990,1.276],[3.160,1.248],[3.360,1.200],[3.600,1.130],[3.840,1.052],[4.030,.988],[4.150,.948]],pull:.050,
 cabin:{a:1.540,b:2.020,c:3.110,d:4.190,base:.765,roof:.600,door:2.920,quarter:3.480,drop:.260,crown:.028,round:.085,blend:.18,margin:[.930,.840],trim:.012,header:.052,pillarless:true,frit:.90},
 seat:2.420,trimming:['#1c1d1f','#2b2c2f'],
 bonnet(d,x,{yc,yh,f}){
  // a broad flat swelling with an edge on each side that opens towards the cowl
  const lie=1-smooth((d-LID+.08)/.08),w=mix(.330,.420,unit(d/1.3));return yc+(yh-yc)*f*f+lie*.016*(1-smooth((x-w)/.040))*smooth((d-.06)/.16);
 },
 sideWidth(d,y,{w,top,axles}){
  // a line pressed along the whole flank below the shoulder, flat under it, a step above the sill
  const c=y-.672;return w-.008-(c>0?.030*unit(c/.17)**1.7:.010*smooth(-c/.05))-.018*smooth((.52-y)/.20)-.020*smooth((.262-y)/.030)-.006*bump(d-2.2,.7)*bump(y-.50,.14)+lips(axles,d,y,top-.02,.014,.085,-.020,.010);
 },
 hem:(d,open)=>Math.max(open,d<.46?mix(.300,.215,smooth(d/.42)):d>4.04?mix(.205,.330,smooth((d-4.04)/.56)):.182),floor:d=>d<.46?.290:d>4.1?.320:.170,
};
export const partsNova=draw((ctx,kit)=>{
 const {g,hero,close,hi,far,paint,PAINT,bonnet,side,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille,seal,tint}=kit;
 const satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],chrome=[steel,CHROME],ruby=[.74,.030,.022],amber=[.95,.30,.02],n=hero?20:close?14:6;
 twin(()=>{
  // a grille of small squares from wing to wing, a round lamp in a bright ring at each end of it
  blob(prow,[[-.02,.572,.726],[.780,.572,.726],[.826,.582,.716]],deep,grille,.005,{n,across:4,r0:0,r1:.014,rim:!hi?null:[.0100,...chrome,.012]});
  if(hi){for(let j=0;j<(close?6:3);j++){const y=mix(.590,.708,j/(close?5:2));line(prow,[[0,y],[.300,y],[.600,y]],close?.0036:.007,[.52,.53,.55],METAL,.010);}
   if(close)for(let j=0;j<20;j++)line(prow,[[.015+j*.030,.576],[.015+j*.030,.722]],.0026,[.46,.47,.49],METAL,.009);
   blob(prow,[[-.050,.624,.672],[-.040,.618,.678],[.040,.618,.678],[.050,.624,.672]],ink,satin,.016,{n:5,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.018]});}
  lamp(ctx,prow,.716,.649,.080,.012,{ring:1.12});
  blade(ctx,prow,[[-.02,.392,.528,.070],[.120,.392,.528,.069],[.300,.393,.528,.064],[.560,.395,.528,.056],[.760,.398,.527,.047],[.860,.403,.524,.036],[.950,.412,.518,.021],[1.030,.424,.508,.006]],...chrome,EDGED);
  if(hi)blob(prow,[[.560,.424,.462],[.570,.418,.468],[.720,.421,.470],[.730,.427,.464]],amber,LENS,.054,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.056]});
  if(hi)blob(prow,[[-.02,.306,.368],[.480,.306,.368],[.510,.316,.360]],deep,grille,.004,{n:close?8:4,across:2,r0:0,r1:.012});
  // ---- the tail: a wide low lamp a side, clear at its inner end; a slim bumper ----
  blade(ctx,stern,[[-.02,.396,.530,.060],[.300,.396,.530,.060],[.600,.398,.530,.056],[.780,.402,.529,.047],[.870,.408,.526,.034],[.950,.418,.519,.014],[1.000,.428,.510,.004]],...chrome,EDGED);
  blob(stern,[[.430,.590,.676],[.442,.582,.684],[.752,.584,.686],[.766,.592,.678]],ruby,LIGHT,.008,{n:close?12:5,across:3,r0:.006,r1:.008,rim:!hi?null:[.0085,...chrome,.014]});
  if(hi)blob(stern,[[.446,.598,.668],[.454,.594,.672],[.530,.594,.672],[.538,.598,.668]],[.84,.85,.87],LENS,.011,{n:5,across:2,r0:.004,r1:.004,rim:[.0040,...chrome,.015]});
  if(hi)line(stern,[[.546,.634],[.650,.634],[.760,.635]],.0036,...chrome,.015);
  if(hi)for(const [a,b,y,c] of [[.190,.320,.520,amber],[4.480,4.600,.606,ruby]])blob(side,[[a,y-.018,y+.018],[a+.008,y-.022,y+.022],[b-.008,y-.022,y+.022],[b,y-.018,y+.018]],c,LENS,.007,{n:6,across:2,r0:.005,r1:.005,rim:[.0045,...chrome,.008]});
  // ---- the windows: a small vent in front, a broad post, a short pane that rounds off behind ----
  daylight(ctx,[[1.780,.898],[2.050,1.194,.035],[2.350,1.216],[2.800,1.216],[3.110,1.190,.10],[3.400,1.040,.05],[3.395,.960,.05],[3.260,.908,.05],[2.700,.900],[2.200,.898]],{c:chrome[0],m:chrome[1],w:.0120});
  if(far)return;
  {const at=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];};line(at,[[2.940,.906],[2.925,1.06],[2.905,1.214]],.0360,...chrome,.0072,true);if(hi)line(at,[[2.030,.904],[2.090,1.06],[2.135,1.198]],.0100,...chrome,.0072,true);if(close)line(at,[[2.975,.910],[2.958,1.06],[2.938,1.210]],.0032,ink,satin,.0084,true);}
  // ---- shut lines, louvres in two bright panels on the lid, handle, mirror, pipe ----
  line(bonnet,[...(hi?[[.080,0],[.084,.40],[.110,.590]]:[]),...range(close?12:4,t=>{const d=mix(.150,LID-.03,t);return [d,EDGE(d)+.012];}),[LID,.650],[LID+.004,0]],.0060,deep,seal,.004);
  if(hi)for(const y of [.470,.660])for(const [a,b] of [[1.490,1.520]])blob((x,d,l)=>bonnet(d,x,l),[[y-.150,a,b],[y-.140,a-.006,b+.006],[y-.010,a-.006,b+.006],[y,a,b]],deep,satin,.004,{n:5,across:2,r0:.004,r1:.004});
  if(hi)line(bonnet,dense([[4.205,0],[4.205,.600],[4.300,.640],[4.610,.630],[4.640,.560],[4.640,0]],.14),.0044,tint(paint,.14),seal,.004);
  if(hi)seams(ctx,[[1.690,.880],[1.640,.760],[1.625,.560],[1.640,.300],[1.665,.268],[2.900,.268],[2.940,.300],[2.952,.560],[2.930,.760],[2.925,.880]],side);
  blob(side,[[2.700,.768,.798],[2.712,.762,.804],[2.870,.762,.804],[2.882,.768,.798]],...chrome,.012,{n:8,across:3,r0:.010,r1:.010});
  // (four slim gills behind the front wheel)
  if(hi)for(let j=0;j<(close?4:2);j++){const d=1.420+j*(close?.034:.068);line(side,[[d,.475],[d,.580]],.0055,tint(paint,.20),seal,.004);}
  if(hi)mirror(ctx,1.830,.880,.960,.82);
  if(hi){g.tube([[.480,.290,dz(4.20)],[.480,.290,dz(4.66)]],.030,.030,{sides:close?10:6,c:steel,m:CHROME});g.lathe([.480,.290,dz(4.661)],[[.024,0],[.0005,0]],{axis:'z',segs:8,c:deep,m:satin});}
 });
 windscreen(ctx,...chrome);backlight(ctx,{t0:.09,t1:.92,u0:.82,u1:.80,r:.07,c:chrome[0],m:chrome[1]});
 if(!far)g.box(0,.172,-.05,1.32,.04,1.9,ink,satin);
});
// the two louvred panels on the lid, which rise with it
export const louvres=(ctx,{grid,range,CHROME,METAL,steel,pair})=>{const {g,bonnet,dz,close,hi}=ctx,on=(d,x,l)=>{const p=bonnet(d,x);return [p[0],p[1]+l,p[2]];};if(hi===false)return;
 pair(g,()=>{grid(g,range(3,t=>[.185,.200,.300,.315].map((x,i)=>on(mix(.700,1.060,t),x,i%3?.008:.001))),steel,CHROME,false);if(close!==false)for(let j=0;j<3;j++)grid(g,range(3,t=>[0,1].map(u=>on(mix(.725,1.035,t),.212+j*.030+u*.016,.0095))),[.02,.021,.024],METAL,false);});};
export const bayNova=(kit,api)=>coupeBay(kit,api,{LID,EDGE,half:.600,high:.900,lip:9,D:.000,Y:-.050,start:.082,shelf:-.055});
export const LIDN=LID;
