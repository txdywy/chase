// The car-based pick-up of 1968, a shell of its own beside the one of 1970 (roadelcamino.js): wings whose edge leans forward over a flat dark face
// that holds four round lamps from corner to corner, a round flank with a hip that climbs behind the door, a low cab whose posts run down in
// a long curve on to the rails, a flat cover on the bed. From photographs of the casting and of the full-size truck and published dimensions.
// No scans, no marks.
import {coupeBay} from './road13.js?v=5';
import {parts26} from './road26f.js?v=4';
import {dense,blade,lamp,seams,mirror,draw,daylight,backlight,windscreen,base,boxes,lips} from './roadchevelle.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const L=5.120,LID=1.500,EDGE=d=>mix(.660,.710,unit(d/1.45)),BED=[3.700,4.990,.690];
const FACE=boxes([0,.975,.535,.735,-.034,.03,.016]);
export const SHAPE={
 ...base,front:.880,length:L,fairing:.11,eye:.12,rake:0,well:.640,
 shoulder:[.110,.080],sill:.200,
 shoulderAt(d){const e=1-smooth(d/.26),b=1-smooth((L-d)/.30);return [.110-.060*e-.056*b,.080-.046*e-.042*b];},
 arches:[[.374,-.010,.01,.99],[.374,-.030,.01,.99]],
 body:[[0,.812,.802,.896],[.05,.834,.822,.912],[.16,.854,.842,.926],[.45,.878,.862,.940],[.88,.900,.880,.950],[1.35,.918,.890,.944],[1.75,.926,.896,.932],[2.20,.928,.902,.926],[2.60,.932,.916,.928],[2.90,.944,.940,.938],[3.20,.962,.966,.952],[3.55,.976,.982,.964],[3.90,.978,.982,.966],[4.30,.968,.970,.958],[4.70,.950,.950,.940],[4.90,.934,.932,.926],[5.05,.914,.912,.910],[L,.880,.878,.890]],
 nose:[[.280,.170],[.350,.122],[.430,.092],[.520,.078],[.620,.058],[.720,.030],[.775,.008],[.802,0]],
 tail:[[.300,.150],[.370,.080],[.450,.040],[.560,.022],[.700,.010],[.820,0],[.878,.012]],
 sweep:[.050,.050],
 relief(a,y,dir){return dir<0?FACE(a,y):-.010*smooth((y-.56)/.02)*smooth((.83-y)/.02)*smooth((.84-a)/.03);},
 roof:[[1.600,.972],[1.760,1.080],[1.910,1.186],[2.030,1.258],[2.150,1.296],[2.320,1.316],[2.520,1.322],[2.700,1.316],[2.800,1.300],[2.870,1.262],[2.940,1.170],[3.010,1.060],[3.070,.985]],pull:.050,
 cabin:{a:1.560,b:2.070,c:2.820,d:3.095,base:.785,roof:.610,door:2.700,quarter:2.830,drop:.100,crown:.028,round:.090,blend:.18,margin:[.930,.860],trim:.012,header:.050,pillarless:true,frit:.80},
 seat:2.36,trimming:['#1b1b1e','#101012'],
 bonnet(d,x,{yc,yh,f}){
  // two long swellings, high at the glass, that die away toward the nose; behind the cab a flat cover between two rails that stand over it
  if(d>3.02)return yh+(yc-yh)*(1-f)-.016*smooth((d-3.30)/.30)*(1-smooth((x-.690)/.030));
  const on=smooth((d-.20)/.9)*(1-smooth((d-LID+.10)/.09));
  return yc+(yh-yc)*f*f+on*.036*(1-smooth(Math.abs((Math.abs(x)-.290)/.130)-.30));
 },
 sideWidth(d,y,{w,top,axles}){
  // a round flank under a soft edge that climbs with the hip, drawn in over the door and at the foot
  const e=.700+.090*smooth((d-2.4)/.9),door=smooth((d-1.20)/.35)*(1-smooth((d-2.60)/.50));
  return w-.010-.034*unit((y-e)/.24)**1.7-.012*smooth((e-y)/.06)-.008*door*bump(y-.56,.14)-.054*smooth((.44-y)/.24)+lips(axles,d,y,top-.02,.016,.090,-.02,.012);
 },
 hem:(d,open)=>Math.max(open,d<.42?mix(.325,.235,smooth(d/.36)):d>4.35?mix(.215,.340,smooth((d-4.35)/.55)):.205),floor:d=>d<.42?.305:d>4.4?.325:.196,
};
// The two posts: a skin that leaves the roof at z0, falls steeply, and lies down on the rail of the bed at z1.
const sail=(ctx,z0,z1,thick)=>{
 const {g,far,hero,close,hi,bonnet,rail,pane,dz,paint,PAINT,twin,kit}=ctx,m=far?4:hero?18:close?11:7,q=hero?6:hi?3:2,top=rail(z0)[1]+.002,foot=d=>bonnet(d,.76)[1]-.020,last=bonnet(z1,.80)[1];
 twin(()=>kit.grid(g,range(m,t=>{const d=mix(z0,z1,t),y=mix(last+.002,top,(1-t)**1.85),a=foot(d),e=pane(d,y)[0]+.007+.030*t,k=thick;
  return [...range(q,u=>{const v=mix(Math.min(a,y-.004),y-.010,u);return [pane(d,v)[0]+.007+.030*t*u,v,dz(d)];}),[e-.012,y,dz(d)],[e-k*.5,y+.004*(1-t),dz(d)],[e-k+.012,y-.002,dz(d)],[e-k,y-.014,dz(d)],[e-k-.004,Math.min(a,y-.016)-.02,dz(d)]];}),paint,PAINT));
};
const parts=draw((ctx,kit,{hoop,tag})=>{
 const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,tint}=kit;
 const satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],ruby=[.74,.030,.022],n=hero?20:close?14:6,shut=tint(paint,.14);
 twin(()=>{
  // the dark face in one bright edge from corner to corner: fine bars with a bright one among them, a pair of lamps at each end
  blob(prow,[[-.02,.548,.724],[.820,.548,.724],[.866,.560,.712]],deep,grille,.004,{n,across:4,r0:0,r1:.020,rim:!hi?null:[.0100,...chrome,.020]});
  if(hi){for(let j=0;j<(close?8:4);j++){const y=mix(.564,.708,j/(close?7:3));line(prow,[[0,y],[.240,y],[.470,y]],close?.0034:.006,[.30,.31,.32],METAL,.010);}
   if(close)for(let j=0;j<8;j++)line(prow,[[.030+j*.060,.556],[.030+j*.060,.716]],.0020,[.16,.17,.18],METAL,.008);
   line(prow,[[0,.636],[.240,.636],[.476,.636]],.0095,...chrome,.020);line(prow,[[.486,.552],[.486,.720]],.0070,...chrome,.018);}
  for(const x of [.578,.758])lamp(ctx,prow,x,.636,.073,.010,{ring:1.12});
  // the edge of the wings in a bright line, a slim bumper with a lamp let into each half, the slot under it
  if(hi)line(prow,range(close?8:4,t=>[t*.880,.768]),.0070,...chrome,.006);
  blade(ctx,prow,[[-.02,.402,.520,.096],[.200,.402,.520,.094],[.440,.404,.520,.088],[.660,.406,.520,.078],[.830,.410,.518,.064],[.920,.416,.514,.046],[.985,.428,.504,.022],[1.020,.438,.496,.004]],...chrome);
  if(hi)blob(prow,[[.560,.440,.482],[.572,.434,.488],[.730,.436,.488],[.742,.442,.482]],amber,LENS,.086,{n:6,across:2,r0:.008,r1:.008,rim:[.0050,...chrome,.090]});
  if(hi)blob(prow,[[-.02,.312,.372],[.560,.312,.372],[.600,.322,.362]],deep,grille,.004,{n:6,across:2,r0:0,r1:.012});
  // the tail: a drop gate with a dark band in a bright edge, a tall lamp in the end of each wing over a plain bumper
  blade(ctx,stern,[[-.02,.388,.520,.056],[.300,.388,.520,.056],[.620,.389,.520,.054],[.810,.393,.518,.048],[.900,.400,.512,.036],[.985,.414,.498,.012]],...chrome);
  if(hi)blob(stern,[[-.02,.620,.742],[.720,.620,.742],[.744,.632,.730]],coal,satin,.004,{n:close?12:5,across:3,r0:0,r1:.016,rim:[.008,...chrome,.012]});
  blob(stern,[[.828,.556,.754],[.838,.546,.764],[.900,.548,.762],[.930,.558,.750]],ruby,LIGHT,.010,{n:close?10:5,across:3,r0:.012,r1:.012,rim:!hi?null:[.0090,...chrome,.018]});
  if(hi){line(stern,[[.832,.655],[.926,.655]],.0050,...chrome,.018);line(stern,dense([[.790,.545],[.790,.862]],.10),.0070,deep,seal,.004);}
  // the window: a small light ahead of a bright post, an upright hind edge with a wide round corner
  daylight(ctx,[[1.800,.942],[2.090,1.232,.07],[2.420,1.262],[2.690,1.240,.13],[2.806,1.060,.08],[2.796,.962,.04],[2.450,.945],[2.150,.940]],{c:steel,m:CHROME,w:.0110,posts:[[2.030,2.085]]});
  if(far)return;
  line(bonnet,[...(hi?[[.110,0],[.115,.40],[.140,.620]]:[]),...range(close?12:4,t=>{const d=mix(.170,LID-.03,t);return [d,EDGE(d)+.012];}),[LID,.670],[LID+.004,0]],.0060,deep,seal,.004);
  if(hi)for(let j=0;j<(close?9:7);j++){const x=.030+j*(close?.0720:.092);line(bonnet,[[1.522,x],[1.548,x]],.0080,deep,seal,.003);}
  if(hi)line(bonnet,dense([[BED[0],0],[BED[0],BED[2]-.02],[BED[0]+.02,BED[2]],[BED[1],BED[2]],[BED[1]+.02,BED[2]-.03],[BED[1]+.02,0]],.14),.0070,deep,seal,.004);
  if(hi)line(bonnet,range(close?9:4,t=>[mix(BED[0]+.02,BED[1]+.03,t),BED[2]+.070]),.0080,...chrome,.004);
  if(close)for(const d of [4.04,4.38,4.72])line(bonnet,[[d,0],[d,.640]],.0045,shut,seal,.003);
  // the door, its handle, a lamp at each end of the flank, the sill
  if(hi)seams(ctx,[[1.640,.870],[1.590,.790],[1.570,.420],[1.590,.270],[2.750,.270],[2.790,.300],[2.804,.560],[2.784,.820],[2.764,.900]],side);
  blob(side,[[2.560,.808,.830],[2.574,.802,.836],[2.690,.804,.838],[2.704,.810,.832]],...chrome,.012,{n:8,across:3,r0:.010,r1:.010});
  if(hi)for(const [a,b,c] of [[.200,.330,amber],[4.830,4.960,ruby]])blob(side,[[a,.500,.532],[a+.010,.494,.538],[b-.010,.494,.538],[b,.500,.532]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
  if(hi)line(side,dense([[1.300,.226],[2.3,.224],[3.400,.226]],close?.2:.4),.0100,...chrome,.004);
  if(hi)mirror(ctx,1.720,.885,.990,.85);
  if(hi)g.tube([[.560,.272,dz(L-.60)],[.560,.272,dz(L-.10)]],.031,.031,{sides:close?10:6,c:steel,m:CHROME});if(hi)g.lathe([.560,.272,dz(L-.099)],[[.026,0],[.0005,0]],{axis:'z',segs:8,c:deep,m:satin});
 });
 windscreen(ctx,steel,CHROME);backlight(ctx,{t0:.10,t1:.90,u0:.84,u1:.86,r:.06,c:steel,m:CHROME});sail(ctx,2.780,3.800,.080);
 if(!far)g.box(0,.186,-.05,1.36,.05,2.0,ink,satin);
 // a thin red line on the tyre, a bright lip and a round cap
 if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.050,.0010],[R-.052,.0060],[R-.078,.0060],[R-.080,.0010]],[.80,.030,.028],enamel,hero?30:close?20:10);
  hoop(ctx,k,[[.232,-.004],[.229,.010],[.214,.012],[.204,.002]],...chrome,hero?30:close?20:10);hoop(ctx,k,[[.062,.004],[.056,.026],[.030,.034],[.0005,.036]],...chrome,hero?24:close?16:8);}
 if(hero)tag(ctx,.455,stern(0,.455,.064)[2],1,'CAM 68',[.012,.012,.013],[.86,.86,.84],.240,.074);
});
// deep wells: five broad plated spokes over them
const wheel={count:5,width:.0300,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,cap:'#d9dcdf'};
// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:{camino68:SHAPE},wheels:{camino68:wheel},features:kit=>{const tools=parts26(kit);return {camino68:ctx=>parts(ctx,kit,tools)};},
 openers:(kit,api)=>({camino68:coupeBay(kit,api,{LID,EDGE,half:.620,high:.900,lip:9,D:.010,Y:-.044,start:.110,shelf:-.030})})};
