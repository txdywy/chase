// Two hardtops of 1957 for the 100% series, each on a shell of its own: the Oldsmobile with its oval mouth in a ring of plate, a screen that runs
// round the corners, a hind window in three pieces and lamps in the round ends of the hind wings; and the Plymouth whose wings grow from behind
// the door into tall fins that lean outward over a low boot, under a thin wide roof. Drawn with the tools of roadchevelle.js. Measured off a
// square side view of each and photographs of the castings; no scans, no third-party meshes, no marks.
import {coupeBay} from './road13.js?v=4';
import {base,blade,daylight,dense,draw,lamp,lips,seams} from './roadchevelle.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const along=(pts,d)=>{if(d<=pts[0][0])return pts[0][1];for(let i=1;i<pts.length;i++)if(d<=pts[i][0])return mix(pts[i-1][1],pts[i][1],unit((d-pts[i-1][0])/(pts[i][0]-pts[i-1][0])));return pts.at(-1)[1];};
// a line on the panes, a line on the screens (k: 0 the front one, 2 the hind one), an oval ring on a face
const onPane=ctx=>(d,y,l)=>{const q=ctx.pane(d,Math.min(y,ctx.rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];};
const onGlass=(ctx,k)=>(t,u,l)=>{const p=ctx.screen(k,t,u);return [p[0],p[1]+l*.9,p[2]+(k?l:-l)*.5];};
const oval=(ctx,face,x,y,rings)=>{const {g,close,hero,hi,kit}=ctx,n=close?hero?22:14:hi?10:6;for(const [a0,b0,a1,b1,l0,l1,c,m] of rings)kit.grid(g,range(n,t=>[[a0,b0,l0],[a1,b1,l1]].map(([a,b,l])=>face(x+a*Math.cos(t*2*Math.PI),y+b*Math.sin(t*2*Math.PI),l))),c,m,face!==ctx.prow);};

// ==== the Oldsmobile ====
const LO=5.220,LIDO=1.340,EDGEO=d=>mix(.560,.670,unit(d/1.3));
export const SPEAR=[[2.880,.968],[2.950,.945],[3.310,.668],[3.440,.646],[4.300,.640],[5.150,.652]];
export const shapeOlds57={
 ...base,front:.830,length:LO,fairing:.10,eye:.16,
 shoulder:[.110,.085],sill:.250,dish:true,columns:18,
 shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-3.3)/.9);return [.110-.030*e-.054*b,.085-.020*e-.040*b];},
 arches:[[.388,-.080,.03,.97],[.372,-.095,.03,.97]],
 body:[[0,.876,.902,.850],[.05,.912,.940,.880],[.20,.944,.968,.916],[.50,.968,.988,.944],[.83,.982,.998,.956],[1.40,.998,1.002,.960],[2.00,1.002,.998,.952],[2.80,.998,.998,.952],[3.30,.998,1.006,.962],[3.93,.990,1.016,.970],[4.40,.964,1.020,.964],[4.85,.926,1.022,.944],[5.10,.892,1.018,.920],[LO,.862,1.008,.896]],
 nose:[[.330,.090],[.400,.060],[.520,.050],[.660,.044],[.760,.026],[.830,.006],[.872,-.012],[.902,-.004]],
 tail:[[.392,.105],[.470,.070],[.600,.050],[.760,.034],[.880,.016],[.960,-.004],[1.008,.004]],sweep:[.080,.050],
 roof:[[1.550,1.056],[1.680,1.182],[1.790,1.290],[1.880,1.366],[2.000,1.410],[2.200,1.434],[2.500,1.446],[2.800,1.446],[3.080,1.434],[3.300,1.402],[3.490,1.336],[3.660,1.236],[3.800,1.134],[3.900,1.052]],pull:.045,
 cabin:{a:1.480,b:1.920,c:3.300,d:3.950,base:.800,roof:.625,door:2.860,quarter:3.430,drop:.200,crown:.036,round:.110,blend:.20,margin:[.930,.700],trim:.012,header:.052,pillarless:true,frit:1.000,wrap:1.860,wrapBack:3.460},
 seat:2.420,trimming:['#17181a','#26272a'],
 bonnet(d,x,{yc,yh,f}){
  // the lid with a raised middle, the wings rounded beside it; behind the cabin the boot lies between two round ridges
  const lie=1-smooth((d-LIDO+.02)/.12),k=smooth((d-3.5)/.8);return yc+(yh-yc)*mix(f*f,smooth((x-.600)/.200),k)+lie*smooth((d-.05)/.2)*(.018*(1-smooth((x-.470)/.090))-.012*bump(x-.640,.055));
 },
 sideWidth(d,y,{w,top,axles}){
  const c=.800,hip=.012*smooth((d-3.0)/.5)*smooth((.86-y)/.14);
  return w-.012-.026*unit((y-c)/.20)**1.7*(1-.5*smooth((d-3.4)/.8))-.010*smooth((c-y)/.06)*(1-smooth((c-.18-y)/.16))+hip-.056*smooth((.46-y)/.22)+lips(axles,d,y,top-.02,.012,.080,-.085,.040);
 },
 hem:(d,open)=>Math.max(open,d<.44?mix(.340,.270,smooth(d/.40)):d>4.37?mix(.290,.400,smooth((d-4.37)/.70)):.252),floor:d=>d<.44?.330:d>4.4?.390:.240,
};
// o: nothing yet differs between the editions but paint and wheels
export const partsOlds57=draw((ctx,kit)=>{
 const {g,hero,close,hi,far,paint,PAINT,bonnet,side,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille,seal,tint}=kit;
 const satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],chrome=[steel,CHROME],silver=[[.80,.81,.83],C(.30,.62,.40)],ruby=[.74,.030,.022],n=hero?20:close?14:6,glass=onPane(ctx),shut=tint(paint,.16);
 twin(()=>{
  // ---- the mouth, a wide oval with a crate in it, in a ring of plate that grows into the bumper below ----
  blob(prow,[[-.02,.452,.704],[.520,.454,.702],[.680,.474,.684],[.770,.520,.640]],deep,grille,.002,{n,across:4,r0:0,r1:.050});
  if(hi){const f=u=>1-.55*smooth((u-.55)/.22);for(let j=0;j<(close?6:3);j++){const y0=mix(.482,.676,j/(close?5:2));line(prow,range(close?10:4,t=>{const x=.750*t;return [x,mix(.578,y0,f(x))];}),close?.0062:.010,...chrome,.012);}
   for(let j=0;j<(close?13:6);j++){const x=close?.030+j*.058:.05+j*.12,k=f(x);line(prow,[[x,mix(.578,.462,k)],[x,mix(.578,.694,k)]],.0050,...chrome,.010);}}
  blade(ctx,prow,[[-.02,.694,.752,.052],[.300,.694,.752,.052],[.560,.690,.750,.050],[.700,.672,.738,.050],[.800,.632,.716,.050],[.860,.570,.690,.048],[.900,.500,.650,.040],[.935,.460,.600,.020]],...chrome);
  blade(ctx,prow,[[-.02,.296,.468,.112],[.300,.296,.468,.110],[.560,.294,.472,.106],[.720,.288,.488,.104],[.840,.280,.512,.098],[.930,.276,.520,.080],[1.010,.278,.514,.052],[1.120,.286,.500,.030],[1.260,.300,.480,.014],[1.300,.310,.468,-.002]],...chrome);
  if(hi)oval(ctx,prow,.846,.590,[[.058,.050,.046,.038,.058,.066,...chrome],[.046,.038,.0005,.0005,.062,.070,[.86,.87,.88],LENS]]);
  // the lamps, deep under the brow of the wing; a plain bright bar on the lip of the bonnet
  lamp(ctx,prow,.742,.824,.080,.014,{ring:1.22});
  if(hi)line(prow,[[0,.822],[.140,.822],[.330,.818]],.0100,...chrome,.012);
  // (a stub of a rocket on each wing)
  if(hi)g.loft([[.050,.10],[.090,.8],[.160,1],[.260,.7],[.350,.08]].map(([d,k])=>({x:.752,z:dz(d),w:.044*k,top:bonnet(d,.752)[1]+.004+.032*k,bot:bonnet(d,.752)[1]-.012,e:2.2})),{seg:close?12:6,sub:close?2:1,c:chrome[0],m:chrome[1]});
  // ---- the tail: a deep bumper that ends in a stout pod under each wing; an upright oval lamp in the end of the wing ----
  blade(ctx,stern,[[-.02,.420,.590,.070],[.300,.420,.590,.070],[.560,.420,.594,.074],[.700,.414,.612,.092],[.800,.408,.628,.110],[.890,.408,.628,.100],[.960,.412,.622,.074],[1.060,.420,.612,.050],[1.200,.434,.600,.030],[1.270,.450,.584,.006]],...chrome);
  oval(ctx,stern,.806,.818,far?[[.062,.130,.0005,.0005,.010,.024,ruby,LIGHT]]:[[.076,.150,.060,.128,-.002,.022,...chrome],[.060,.128,.0005,.0005,.016,.032,ruby,LIGHT]]);
  if(hi)oval(ctx,stern,.806,.742,[[.030,.034,.0005,.0005,.030,.036,[.86,.87,.88],LENS]]);
  if(hi)line(stern,dense([[0,.850],[.540,.850],[.600,.800],[.610,.660],[0,.640]],.12),.0044,shut,seal,.003);
  // ---- the windows: the screen runs round to a post that leans back at its foot; a vent, the door's pane, the pane behind it that ends in a point ----
  daylight(ctx,[[1.890,1.306,.03],[2.300,1.334],[2.860,1.334],[3.120,1.300,.16],[3.330,1.160,.06],[3.400,1.030,.03],[3.300,1.022],[2.080,1.024,.02]],{c:silver[0],m:silver[1],w:.0150,foot:2.060});
  if(!far){
   line(glass,[[1.868,1.334],[1.940,1.180],[2.050,1.020]],.0230,...silver,.0105,true);
   line(glass,[[2.885,1.026],[2.880,1.180],[2.872,1.330]],.0230,...silver,.0100,true);if(close)line(glass,[[2.904,1.032],[2.899,1.180],[2.891,1.328]],.0032,ink,satin,.0112,true);
   if(hi){line(glass,[[2.260,1.028],[2.245,1.180],[2.225,1.330]],.0130,...silver,.0100,true);line(glass,[[1.520,1.018],[1.700,1.018],[2.060,1.018]],.0130,...silver,.0100);}
   // the frame of the screen, and that of the hind window with the two bars that part it
   const f=onGlass(ctx,0),r=onGlass(ctx,2);
   if(hi){line(f,range(close?8:4,t=>[.985,.985*t]),.0085,...silver,.006);line(f,range(close?8:4,t=>[.020,.985*t]),.0085,...silver,.006);
    line(r,range(close?7:3,t=>[.075,.86*t]),.0100,...silver,.006);line(r,range(close?7:3,t=>[.955,.96*t]),.0100,...silver,.006);}
   line(r,range(close?6:3,t=>[mix(.075,.955,t),mix(.600,.700,t)]),.0170,...silver,.010,true);
   // (the hind post: paint that ends in a slant on the window and in another on the flank, where the small side pieces of the glass begin)
   const N=close?6:3,edge=u=>mix(.090,.480,smooth((u-.60)/.40)*.55+.45*unit((u-.60)/.40));
   kit.grid(g,range(N,q=>{const u=mix(.600,1,q);return range(close?4:2,t=>r(edge(u)*t,u,.0045));}),paint,PAINT,false);
   const top=3.640,foot=3.520,lead=t=>mix(foot,top,t),Y=(d,t)=>mix(1.000,Math.min(1.300,ctx.rail(d)[1]-.004),t);
   kit.grid(g,range(close?6:3,t=>range(close?3:1,q=>{const d=mix(3.440,lead(t),q);return glass(d,Y(d,t),.0045);})),paint,PAINT,false);
   line(glass,range(close?5:2,t=>[lead(t),Y(lead(t),t)]),.0130,...silver,.0085,true);
   if(hi)line(r,range(close?5:3,q=>{const u=mix(.600,.990,q);return [edge(u),u];}),.0110,...silver,.0085,true);
   // the spear: down from the waist behind the door, then level to the tail, with two dark flutes
   line(side,dense(SPEAR,close?.12:.3),.0260,...silver,.009,true);if(close)for(const q of [-.009,.009])line(side,dense(SPEAR.map(([d,y])=>[d+q*.6,y+q]),.12),.0030,ink,satin,.0115,true);
  }
  if(far)return;
  // ---- shut lines, handle, pipes ----
  if(hi)seams(ctx,[[1.660,.990],[1.630,.900],[1.615,.340],[1.640,.306],[2.790,.306],[2.830,.340],[2.850,.660],[2.850,.990]],side);
  line(bonnet,[...(hi?[[.080,0],[.082,.35],[.110,.530]]:[]),...range(close?12:4,t=>{const d=mix(.140,LIDO-.03,t);return [d,EDGEO(d)+.012];}),[LIDO,.630],[LIDO+.004,0]],.0060,deep,seal,.004);
  if(hi)line(bonnet,dense([[4.020,0],[4.020,.520],[4.090,.580],[5.060,.560],[5.120,.480],[5.140,0]],.14),.0044,shut,seal,.004);
  if(hi)line(bonnet,close?[[.170,0],[.125,.150],[.095,.300]]:[[.170,0],[.095,.300]],.0100,...chrome,.010,true);
  blob(side,[[2.620,.912,.940],[2.634,.904,.948],[2.800,.904,.948],[2.814,.912,.940]],...silver,.014,{n:8,across:3,r0:.010,r1:.010});
  if(hi)for(const x of [.420,.490]){g.tube([[x,.300,dz(4.60)],[x,.300,dz(5.24)]],.030,.030,{sides:close?10:6,c:steel,m:CHROME});g.lathe([x,.300,dz(5.241)],[[.024,0],[.0005,0]],{axis:'z',segs:8,c:deep,m:satin});}
 });
 if(!far)g.box(0,.242,-.05,1.46,.04,2.1,ink,satin);void METAL;void PAINT;
});
export const bayOlds57=(kit,api)=>coupeBay(kit,api,{LID:LIDO,EDGE:EDGEO,half:.540,high:.990,lip:9,D:-.060,Y:.010,start:.082,shelf:-.020});

// ==== the Plymouth ====
const LF=5.010,LIDF=1.300,EDGEF=d=>mix(.600,.690,unit(d/1.3));
// the top edge of the fin along the car, and how far the boot lies below it
const FIN=[[2.900,.944],[3.200,.954],[3.500,.974],[3.800,1.012],[4.100,1.060],[4.400,1.100],[4.700,1.126],[LF,1.140]];
const INNER=d=>mix(.880,.800,smooth((d-3.4)/1.0));
export const shapeFury={
 ...base,front:.780,length:LF,fairing:.09,eye:.14,
 shoulder:[.100,.080],sill:.215,dish:true,columns:18,crease:{half:d=>INNER(d)-.050,share:.68},
 shoulderAt(d){const e=1-smooth(d/.26),b=smooth((d-3.0)/1.0);return [.100-.036*e-.076*b,.080-.026*e-.056*b];},
 arches:[[.362,-.075,.03,.97],[.384,-.105,.04,.96]],
 body:[[0,.776,.800,.890],[.05,.812,.838,.916],[.18,.842,.866,.942],[.45,.868,.888,.960],[.78,.888,.902,.970],[1.20,.910,.916,.972],[1.50,.926,.924,.966],[2.00,.930,.928,.960],[2.60,.930,.936,.960],...[2.900,3.200,3.500,3.800,4.100,4.400,4.700].map(d=>[d,along([[2.9,.928],[3.5,.924],[4.0,.908],[4.4,.880],[4.7,.846]],d),along(FIN,d),along([[2.9,.964],[3.5,.976],[3.8,.982],[4.4,.980],[4.7,.968]],d)]),[4.900,.812,1.136,.952],[LF,.782,1.140,.934]],
 nose:[[.230,.170],[.290,.110],[.380,.070],[.500,.050],[.600,.044],[.700,.030],[.760,.006],[.800,-.010]],
 tail:[[.410,.084],[.450,.066],[.560,.050],[.700,.036],[.860,.022],[1.000,.004],[1.140,-.016]],sweep:[.070,.040],
 roof:[[1.480,.986],[1.600,1.104],[1.710,1.216],[1.800,1.292],[1.910,1.340],[2.100,1.366],[2.400,1.380],[2.700,1.380],[2.960,1.366],[3.160,1.332],[3.340,1.268],[3.500,1.180],[3.640,1.084],[3.740,1.006]],pull:.040,
 cabin:{a:1.400,b:1.840,c:3.120,d:3.800,base:.800,roof:.650,door:2.560,quarter:3.560,drop:.300,crown:.034,round:.090,blend:.18,margin:[.940,.930],trim:.010,header:.036,pillarless:true,frit:.92,wrap:1.780},
 seat:2.360,trimming:['#ecd5cf','#d9bcb6',true],
 bonnet(d,x,{yc,yh,f}){
  // a lid with a raised middle; behind the door the boot stays low and each fin stands up from it
  const lie=1-smooth((d-LIDF+.02)/.12),k=smooth((d-2.9)/.5),q=INNER(d);
  return yc+(yh-yc)*mix(f*f,smooth((x-q+.055)/.110),k)+lie*smooth((d-.05)/.2)*(.018*(1-smooth((x-.360)/.110))-.008*bump(x-.620,.060));
 },
 sideWidth(d,y,{w,top,axles}){
  // round under the shoulder in front; the fin leans outward
  const k=smooth((d-3.0)/1.1),c=.760;
  return w-.012-.030*(1-k)*unit((y-c)/.17)**1.7+k*.046*smooth((y-.80)/.34)-.008*smooth((c-.06-y)/.10)-.054*smooth((.42-y)/.20)+lips(axles,d,y,Math.min(top,.94)-.02,.010,.070,-.090,.045);
 },
 hem:(d,open)=>Math.max(open,d<.42?mix(.236,.225,smooth(d/.38)):d>4.24?mix(.280,.420,smooth((d-4.24)/.62)):.217),floor:d=>d<.42?.226:d>4.3?.410:.205,
};
export const partsFury=draw((ctx,kit)=>{
 const {g,hero,close,hi,far,paint,bonnet,side,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,steel,grille,seal,tint}=kit;
 const satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],chrome=[steel,CHROME],silver=[[.80,.81,.83],C(.30,.62,.40)],ruby=[.74,.030,.022],n=hero?20:close?14:6,glass=onPane(ctx),shut=tint(paint,.16);
 twin(()=>{
  // ---- the nose: level bars between two pairs of lamps under brows, a bumper that dips in the middle, upright slats under it ----
  blob(prow,[[-.02,.560,.706],[.500,.560,.706],[.560,.568,.700]],deep,grille,.004,{n,across:4,r0:0,r1:.014,rim:!hi?null:[.0100,...chrome,.014]});
  if(hi)for(let j=0;j<(close?7:4);j++){const y=mix(.576,.690,j/(close?6:3));line(prow,[[0,y],[.280,y],[.545,y]],close?.0060:.010,...chrome,.011);}
  if(hi)blob(prow,[[.570,.560,.720],[.584,.554,.728],[.886,.558,.734],[.905,.572,.722]],...silver,.004,{n:close?12:6,across:3,r0:.020,r1:.030,rim:[.0080,...chrome,.016]});
  lamp(ctx,prow,.796,.650,.076,.014,{ring:1.16});lamp(ctx,prow,.646,.648,.052,.012,{ring:1.18});
  blade(ctx,prow,[[-.02,.400,.530,.092],[.180,.400,.530,.092],[.260,.396,.536,.094],[.560,.390,.544,.094],[.760,.350,.548,.092],[.880,.318,.548,.082],[.980,.310,.544,.060],[1.100,.314,.534,.034],[1.240,.326,.516,.016],[1.280,.340,.500,-.002]],...chrome);
  blob(prow,[[-.02,.252,.384],[.620,.252,.384],[.700,.264,.370]],deep,grille,.004,{n:close?10:5,across:3,r0:0,r1:.020});
  if(hi)for(let j=0;j<(close?16:8);j++){const x=.020+j*(close?.042:.084);line(prow,[[x,.262],[x,.378]],close?.0085:.014,...chrome,.014);}
  // ---- the tail: a panel of ribbed plate in the end of each fin with a red lamp and a round clear one, a plain bumper with stout ends ----
  blob(stern,[[.858,.660,1.050],[.872,.644,1.078],[.940,.650,1.098],[.962,.668,1.094]],...(hi?silver:chrome),.004,{n:close?7:4,across:close?8:4,r0:.004,r1:.004,rim:!hi?null:[.0070,...chrome,.010]});
  blob(stern,[[.876,.820,1.040],[.886,.810,1.052],[.930,.812,1.060],[.942,.824,1.050]],ruby,LIGHT,.010,{n:close?7:4,across:close?5:3,r0:.006,r1:.006,rim:!hi?null:[.0060,...chrome,.016]});
  if(hi)oval(ctx,stern,.900,.726,[[.044,.052,.034,.042,.006,.026,...chrome],[.034,.042,.0005,.0005,.022,.034,[.84,.85,.87],LENS]]);
  blade(ctx,stern,[[-.02,.424,.560,.070],[.400,.424,.560,.070],[.600,.424,.564,.076],[.740,.410,.590,.096],[.860,.402,.602,.108],[.960,.404,.600,.086],[1.060,.412,.592,.056],[1.200,.426,.578,.026],[1.260,.440,.562,-.002]],...chrome);
  if(hi)line(stern,dense([[0,.758],[.560,.758],[.640,.700],[.640,.600],[0,.590]],.12),.0044,shut,seal,.003);
  if(close)line(stern,[[.0,.690],[.055,.672],[.130,.700]],.0080,...chrome,.008);
  // ---- the windows, in a thin bright arch: a broad front post at the edge of a round screen, one opening without a middle post ----
  daylight(ctx,[[1.830,1.262,.03],[2.200,1.294],[2.640,1.296],[2.960,1.270,.20],[3.300,1.110,.10],[3.500,.968,.012],[2.700,.950],[1.890,.948,.02]],{c:silver[0],m:silver[1],w:.0170,foot:1.875});
  if(!far){
   line(glass,[[1.796,1.284],[1.818,1.110],[1.850,.944]],.0290,...silver,.0105,true);
   if(hi)line(glass,[[1.440,.940],[1.640,.942],[1.850,.944]],.0110,...silver,.0100);
   const f=onGlass(ctx,0),r=onGlass(ctx,2);
   if(hi){line(f,range(close?8:4,t=>[.985,.985*t]),.0110,...silver,.006);line(f,range(close?8:4,t=>[.020,.985*t]),.0085,...silver,.006);
    line(r,dense([[.080,0],[.080,.880],[.120,.930],[.500,.930],[.900,.930],[.945,.880],[.945,0]],close?.12:.4),.0100,...silver,.007);}
   // the broad moulding: two lines that part towards the tail
   const up=[[.110,.640],[1.500,.676],[3.000,.716],[4.700,.770]],lo=[[.110,.610],[1.500,.624],[3.000,.644],[4.990,.672]];
   // (ribbed plate between them, that climbs the end of the fin)
   const rise=d=>d<4.700?along(up,d):d<4.850?mix(.770,1.085,unit((d-4.700)/.150)**1.15):mix(1.085,1.112,(d-4.85)/.145);
   kit.grid(g,[...range(close?16:hi?8:4,t=>mix(.110,4.700,t)),4.740,4.780,4.815,4.850,4.925,4.995].map(d=>range(close?4:1,q=>side(d,mix(along(lo,d),rise(d),q),.0035))),...(far?chrome:silver),true);
   if(hi){for(const l of [up,lo])line(side,dense(l,close?.16:.4),.0085,...chrome,.008,true);if(close)for(const k of [.33,.67])line(side,dense(up.map(([d,y])=>[d,mix(along(lo,d),y,k)]),.18),.0030,[.30,.31,.33],satin,.007,true);
    line(side,[[4.700,.770],[4.760,.880],[4.850,1.090]],.0085,...chrome,.008,true);
    if(close)for(const y of [.850,.930,1.010])line(side,[[mix(4.740,4.850,(y-.85)/.24)+.02,y],[4.985,y+.010]],.0050,[.30,.31,.33],satin,.007,true);
    // (the bright edge along the top of the fin)
    line((d,x,l)=>{const p=side(d,along(FIN,d)-.030,l);return [p[0]-.012,p[1]+.030,p[2]];},range(close?16:6,t=>[mix(3.500,LF-.01,t),0]),.0080,...silver,.004);}
  }
  if(far)return;
  if(hi)seams(ctx,[[1.560,.920],[1.535,.840],[1.520,.310],[1.548,.274],[2.660,.274],[2.695,.310],[2.710,.560],[2.705,.930]],side);
  line(bonnet,[...(hi?[[.080,0],[.082,.35],[.110,.570]]:[]),...range(close?12:4,t=>{const d=mix(.140,LIDF-.03,t);return [d,EDGEF(d)+.012];}),[LIDF,.640],[LIDF+.004,0]],.0060,deep,seal,.004);
  if(hi)for(let j=0;j<(close?9:5);j++){const x=.040+j*(close?.066:.120);line(bonnet,[[1.332,x],[1.366,x]],.0090,deep,seal,.003);}
  if(hi)line(bonnet,dense([[3.880,0],[3.880,.600],[3.960,.660],[4.860,.620],[4.920,.540],[4.930,0]],.14),.0044,shut,seal,.004);
  blob(side,[[2.460,.812,.840],[2.474,.804,.848],[2.620,.804,.848],[2.634,.812,.840]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
  if(hi)for(const x of [.440,.520]){g.tube([[x,.300,dz(4.30)],[x,.300,dz(4.98)]],.030,.030,{sides:close?10:6,c:steel,m:CHROME});g.lathe([x,.300,dz(4.981)],[[.024,0],[.0005,0]],{axis:'z',segs:8,c:deep,m:satin});}
 });
 if(!far)g.box(0,.206,-.05,1.44,.04,2.1,ink,satin);
});
export const bayFury=(kit,api)=>coupeBay(kit,api,{LID:LIDF,EDGE:EDGEF,half:.580,high:.912,lip:9,D:-.100,Y:-.050,start:.082,shelf:-.030});
export const HINGEF=[7,0,.912,LIDF];
