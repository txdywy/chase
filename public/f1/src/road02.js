// The half-ton pick-up of 1958 and 1959 with the smooth-sided bed, one shell for the club's car and those of the 100% series. A crowned lid
// that stands proud between the wings, whose round ends hang over the pairs of lamps; a screen that wraps round to an upright post; a tall
// cab, level on top, with glass round its hind corners; a bed apart from it, lower than the cab's waist, with a long bullet let on to each
// side that ends in a round lamp. Laid over photographs of the castings; from published dimensions. No scans, no meshes, no marks.
import {tailor,shell} from './road100-tailor.js?v=2';
import {glassline,post,screens,bar,slats} from './roadrlc-kit.js?v=2';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';

export const LID=1.120,EDGE=d=>mix(.560,.690,smooth(d/1.00)),BED=2.545,L=4.720;
const POD=.735,VALLEY=d=>mix(.900,.985,smooth(d/1.05));
export const SHAPE={...shell,front:.780,length:L,crown:-.020,sill:.270,arches:[[.420,-.010,0,1],[.418,-.070,0,1]],
 shoulderAt(d){const e=1-smooth(d/.20),b=smooth((d-2.42)/.12);return [.150-.030*e-.100*b,.125-.030*e-.080*b];},
 body:[[0,1.020,.938,.905],[.04,1.052,.962,.932],[.10,1.080,.976,.950],[.22,1.104,.988,.962],[.45,1.126,1.000,.970],[.80,1.146,1.014,.974],[1.10,1.156,1.026,.974],[1.40,1.140,1.050,.970],[1.80,1.106,1.062,.968],[2.40,1.080,1.060,.966],[2.52,1.000,.990,.964],[2.60,.985,.985,.962],[4.40,.985,.985,.962],[4.60,.983,.981,.958],[4.68,.977,.973,.948],[L,.960,.956,.932]],
 nose:[[.280,.070],[.340,.040],[.460,.030],[.500,.034],[.680,.022],[.740,.004],[.860,0],[.940,.014]],tail:[[.290,.060],[.350,.030],[.500,.014],[.720,.004],[.880,0],[.950,.006]],sweep:[.050,.022],
 // (the wings' ends reach over the pairs of lamps, the lid's front edge hangs over the crate)
 relief(a,y,dir){return dir<0?-.034+.038*smooth((a-.56)/.06)*smooth((y-.71)/.03)+.018*smooth((a-.56)/.06)*smooth((y-.850)/.03)+.022*(1-smooth((a-.52)/.06))*smooth((y-.80)/.05)-.014*smooth((y-.49)/.02)*(1-smooth((y-.70)/.03)):.020*smooth((a-.90)/.05)*Math.exp(-(((y-POD)/.055)**2));},
 roof:[[1.210,1.170],[1.260,1.268],[1.320,1.376],[1.385,1.482],[1.440,1.556],[1.500,1.596],[1.600,1.618],[1.800,1.634],[2.050,1.640],[2.280,1.636],[2.400,1.624],[2.462,1.588],[2.492,1.500],[2.522,1.300],[2.550,1.060]],pull:.030,
 cabin:{a:1.170,b:1.480,c:2.420,d:2.565,base:.846,roof:.735,door:2.330,quarter:2.352,wrapBack:2.424,heel:1.030,screenInset:[[0,1],[0,.86]],drop:.050,crown:.038,round:.115,blend:.12,margin:[.920,.900],wrap:1.470,trim:.012,header:.085,pillarless:true,pull:[.110,.060,-.030,-.020]},
 seat:1.98,trimming:['#1d2320','#2c3430'],columns:16,crease:{half:d=>d>BED-.05?.700:EDGE(d),share:.70},
 bonnet(d,x,{w,yc,yh}){
  if(d>BED+.02)return yh+.003;
  // the lid, its steep edge, the gutter beside it and the round top of the wing; all of it dies away on the way to the cab
  const X=EDGE(d),lie=1-smooth((d-LID)/.16),q=smooth((d+.02)/.16),top=yc-.022*(x/X)**2+q*lie*(.014*bump(x-X+.120,.060)-.012*(1-smooth((x-.22)/.10))),v=Math.min(yh-.006,VALLEY(d)+.004),u=unit((x-X)/.050);
  const wing=mix(v,yh,smooth((x-X-.045)/Math.max(.05,w-.150-X-.045))),hard=x<=X?top:mix(top-.024*smooth(u*4),wing,smooth(u));
  const f=smooth((x-.30)/.50),soft=mix(yc,yh,f);return mix(soft,hard,lie);
 },
 // (a ledge along the cab and the wings, and along the bed a bullet from a point behind the cab to the lamp in its end; a rolled lip round each wheel)
 sideWidth(d,y,{w,axles}){
  let o=0;axles.forEach(([a,r],i)=>{const q=Math.hypot(d-a,Math.max(0,y-r+(i?.070:.010)))-.420;o=Math.max(o,.014*smooth((.070-q)/.055)*smooth((.84-y)/.06));});
  const cab=smooth((d-.10)/.2)*(1-smooth((d-2.44)/.04)),bed=smooth((d-2.60)/.06),h=mix(.012,.052,smooth((d-2.80)/.50)),v=(y-POD)/h,p=.034*smooth((d-2.76)/.34);
  return w-.006-cab*(.014*bump(y-.800,.024)+.010*smooth((.79-y)/.05))-bed*(.030*smooth((.93-y)/.16)-p*(Math.abs(v)<1?Math.sqrt(1-v*v):0))-.024*smooth((.46-y)/.18)+o;},
 cuts:(d,y1,y0,hero)=>{const f=(hero?[.892,.834,.790,.768,.735,.702,.680,.630]:[.834,.790,.735,.680]).map((y,i,a)=>Math.min(y1-.010*(i+1),y)),low=f.at(-1);return [y1,...f,...(hero?[.25,.5,.75,1]:[.4,.75,1]).map(t=>mix(low,Math.min(y0,low),t))];},
 hem:(d,open)=>Math.max(open,d<.30?mix(.330,.300,d/.3):d>4.15?mix(.290,.350,smooth((d-4.15)/.30)):.285),floor:d=>d<.4?.320:d>4.3?.350:.260};

// ---- the glass of the cab ----
const cab=(t,Q)=>{const {twin,hi,close,line,chrome,range,grid,g,rail,screen,paint,PAINT,hero}=t,{P,T,belt}=Q,W=1.470,B=2.300,c=[paint,PAINT];
 twin(()=>{const w=hi?.0100:.020;post(t,Q,W+.006,W+.020,.026,c);if(hi)line(P,[[W-.022,belt(W)],[W-.008,rail(W)[1]-.03]],.0070,...chrome,.010);
  // the door's window: square corners a little eased, a small front light parted by an upright bar
  line(P,[[W+.046,belt(W)],[W+.060,T(W+.06)-.020],[W+.080,T(W+.08)],...range(close?6:3,v=>{const d=mix(W+.14,B-.06,v);return [d,T(d)];}),[B-.020,T(B)-.012],[B-.004,T(B)-.040],[B+.006,mix(T(B),belt(B),.5)],[B+.004,belt(B)+.016],[B-.014,belt(B)],[mix(W,B,.5),belt(mix(W,B,.5))],[W+.046,belt(W)]],w,...chrome,.010);
  if(hi)line(P,[[W+.215,belt(W+.2)],[W+.210,T(W+.2)]],.0080,...chrome,.010);
  grid(g,range(close?9:4,v=>{const y=mix(belt(B)-.02,rail(B+.02)[1]-.008,v);return range(3,u=>P(mix(B+.018,2.418,u),y,.004));}),...c,true);
  if(hi){line(P,range(close?14:7,v=>{const d=mix(W-.01,2.46,v);return [d,rail(d)[1]-.020];}),.0075,...c,.010);line(P,[[2.422,belt(2.4)],[2.420,T(2.42)-.01]],.0070,...chrome,.008);
   // the bright foot and head of the hind window, on round the corner
   for(const v of [.06,.86])g.tube([...range(8,u=>screen(2,v,u)),].map(p=>[p[0]+.004,p[1]+.004,p[2]+.004]),.0075,.0060,{sides:hero?6:4,c:chrome[0],m:chrome[1]});}});};

const parts=t=>{const {g,hi,close,far,prow,stern,side,line,blob,twin,mouth,joint,dense,silver,ink,satin,gloss,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,deep,grille,mirror,rod,box,drum,grid,paint,PAINT,shut,seal,A,Z,G,handle}=t,{steel,METAL}=t.kit,Q=glassline(t,.058,.846);
 // ---- the cover over the bed: two panels in a raised frame, ribs between them ----
 if(!far){for(const x of [-.870,-.200,.200,.870])line(bonnet,[[BED+.090,x],[4.560,x]],.0060,shut,seal,.004);for(const d of [BED+.090,4.560])line(bonnet,range(close?9:5,v=>[d,mix(-.870,.870,v)]),.0060,shut,seal,.004);
  if(hi)for(let j=-3;j<4;j++)grid(g,range(close?12:5,v=>{const d=mix(BED+.105,4.545,v);return [-.017,-.011,.011,.017].map((q,i)=>{const p=bonnet(d,Math.abs(j*.052+q),i===0||i===3?.001:.011);return [j*.052+q,p[1],p[2]];});}),paint,PAINT);}
 // ---- the face: two pairs of lamps under the wings' brows, a wide crate below with a lamp at each end, a heavy bar over it ----
 twin(()=>{if(hi)blob(prow,[[.580,.722,.860],[.594,.708,.872],[.850,.712,.868],[.866,.726,.850]],...silver,.004,{n:10,across:3,r0:.03,r1:.03,rim:[.009,...chrome,.012]});for(const x of [.652,.796])disc(prow,x,.790,.010,!hi?[[.062,.0005,.010,clear,LENS]]:[[.070,.062,.004,...chrome],[.062,.056,.020,...chrome],[.056,.028,.012,clear,LENS],[.028,.0005,.020,clear,LENS]]);
  if(hi)grid(g,range(close?12:7,v=>{const u=mix(.565,.892,v),k=smooth((v-.0)/.12)*smooth((1-v)/.10);return [[.862,-.004],[.866,.044*k],[.884,.054*k],[.930,.016*k],[.952,-.004]].map(([y,l])=>prow(u,y,l));}),paint,PAINT,true);});
 mouth(prow,[[-.02,.500,.684],[.500,.500,.684],[.800,.502,.682],[.850,.520,.664]],.020,[deep,grille],.006);
 twin(()=>{for(let j=0;j<(close?5:hi?3:1);j++){const y=close?mix(.528,.660,j/4):hi?mix(.535,.655,j/2):.595;bar(t,prow,[y,.011,.034,.630],()=>[0,0,1]);}if(hi)for(const x of close?[.09,.20,.31,.42,.53]:[.20,.42])line(prow,[[x,.508],[x,.592],[x,.678]],.0056,...silver,.018);
  blob(prow,[[.660,.544,.640],[.676,.530,.654],[.800,.532,.652],[.820,.546,.638]],[.98,.34,.02],LENS,.026,{n:hi?10:4,across:hi?4:2,r0:.012,r1:.012,rim:far?null:[.010,...chrome,.034]});
  // (the long plate in the lid's edge)
  blob(prow,[[-.02,.880,.924],[.300,.880,.924],[.380,.892,.918]],ink,satin,.006,{n:close?12:5,across:2,r0:0,r1:.02,rim:!hi?null:[.0085,...chrome,.012]});});
 bar(t,prow,[.392,.078,.080,.985],u=>[.006*smooth((u-.6)/.3),-.040*smooth((u-.76)/.24),1]);bar(t,stern,[.400,.062,.072,.975],u=>[-.040*(1-smooth((u-.16)/.16)),-.036*smooth((u-.76)/.24),mix(.62,1,smooth((u-.14)/.18))]);
 // ---- the tail: a round lamp at the end of each bullet, a drop gate, a bright clasp ----
 twin(()=>disc(stern,.905,POD,.010,far?[[.056,.0005,.016,ruby,LIGHT]]:[[.066,.058,.004,...chrome],[.058,.040,.034,...chrome],[.040,.020,.030,ruby,LIGHT],[.020,.0005,.038,ruby,LIGHT]]));
 cab(t,Q);if(far)return;
 joint(bonnet,[[LID+.012,.710],[LID+.014,0]],.0075);joint(bonnet,[[.030,0],[.034,.400]],.0050);slats(t,1.150,.60);
 joint(side,[[1.440,1.040],[1.406,.980],[1.396,.860],[1.396,.350],[1.418,.324],[2.392,.324],[2.414,.350],[2.414,.980],[2.404,1.040]]);joint(side,[[LID+.03,.990],[1.128,.800],[1.128,.700]],.0045);if(hi)twin(()=>line(side,dense([[BED,.290],[BED,.944]],.14),.0130,deep,seal,.003));handle(2.226,.955);
 if(hi)twin(()=>{line(stern,dense([[.795,.460],[.795,.950]],.08),.0070,shut,seal,.004);line(stern,dense([[0,.560],[.795,.560]],.08),.0060,shut,seal,.004);line(stern,dense([[0,.600],[.690,.600],[.710,.620],[.710,.770],[.690,.790],[0,.790]],.08),.0080,t.tint(paint,.60),PAINT,.003);for(const y of [.872,.892])blob(stern,[[.640,y-.006,y+.006],[.660,y-.010,y+.010],[.850,y-.010,y+.010],[.866,y-.006,y+.006]],...chrome,.014,{n:8,across:3,r0:.006,r1:.006});blob(stern,[[-.034,.330,.470],[-.020,.318,.484],[.020,.318,.484],[.034,.330,.470]],...chrome,.074,{n:6,across:3,r0:.010,r1:.010});drum([.560,.250,4.600],'z',[[.0005,-.40],[.030,-.40],[.030,.10],[.025,.104],[.022,.06],[.0005,.05]],...chrome,close?16:8);});
 screens(t,{back:0});if(t.S.mirrors)mirror(1.520,1.020,1.200);box(0,.262,2.30,1.34,.030,2.00,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,t.coal,gloss,close?12:6);drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);};

export const apache=(name,o={})=>tailor(name,{wheel:{count:5,width:.0330,lip:.028,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.80,1.05,1.45,2.00],cap:'#d9dcdf'},lid:{LID,EDGE,half:.520,high:1.156,lip:9,D:-.170,Y:.130,start:.060,shelf:-.040},shape:{...SHAPE,...o},parts});
