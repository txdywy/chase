// The hardtop Eldorado of 1957 for the 100% series, a shell of its own: level wings that hood the lamps over a lower lid, a grille between two bullets
// on a bumper that swoops down to its corners, a screen that runs round to a post leaning back at its foot, a flat roof on broad posts with a hind
// window that wraps, a rump that rounds down between two shark's fins set well in, pods of plate under them that run forward round the hind wheels.
// The kit t is that of road100-tailor.js. From photographs of the casting and of the full-size car; no scans, no marks.
import {blade as strip,daylight,lamp,mirror,rounded} from './roadchevelle.js?v=2';
import {shell,lipOver} from './road100-tailor.js?v=2';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';
export const LC=1.560,EC=d=>mix(.560,.680,unit(d/1.5));
const L=5.520;
export const shape=(trimming)=>({...shell,front:1.000,length:L,fairing:.10,crisp:.010,eye:.12,columns:12,dish:true,
 shoulder:[.120,.090],shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-3.5)/1.0);return [.120-.046*e+.070*b,.090-.034*e+.090*b];},
 body:[[0,.880,.930,.856],[.05,.904,.950,.888],[.20,.930,.968,.924],[.50,.954,.982,.950],[1.00,.978,.992,.964],[1.56,.998,1.000,.964],[2.20,1.002,.998,.958],[2.90,1.000,.998,.956],[3.40,1.000,1.002,.966],[3.80,1.004,1.006,.976],[4.30,1.000,1.000,.976],[4.70,.982,.968,.960],[5.00,.946,.920,.934],[5.28,.880,.848,.900],[L,.800,.780,.856]],
 nose:[[.270,.150],[.340,.090],[.430,.056],[.560,.050],[.680,.052],[.790,.040],[.870,.010],[.910,-.004],[.930,.006]],tail:[[.300,.210],[.380,.130],[.470,.070],[.560,.030],[.660,.004],[.740,0],[.790,.026]],sweep:[.070,.070],
 arches:[[.404,-.010,0,1],[.396,-.030,0,1]],
 roof:[[1.700,1.064],[1.830,1.176],[1.960,1.292],[2.060,1.366],[2.200,1.412],[2.460,1.440],[2.800,1.450],[3.120,1.444],[3.380,1.420],[3.580,1.370],[3.750,1.290],[3.900,1.184],[4.010,1.090],[4.080,1.020]],pull:.045,
 cabin:{a:1.630,b:2.080,c:3.440,d:4.130,base:.800,roof:.640,door:3.200,quarter:3.590,drop:.200,crown:.034,round:.110,blend:.20,margin:[.930,.700],trim:.012,header:.050,pillarless:true,frit:1.000,wrap:2.080,wrapBack:3.620},
 seat:2.640,trimming,
 bonnet(d,x,{yc,yh,f}){
  // a broad lid with an edge each side, lower than the wings in front; behind the roof a round rump
  const lie=1-smooth((d-LC+.02)/.12),k=smooth((d-3.7)/.8);
  return yc+(yh-yc)*mix(smooth((x-.520)/.260),f**4,Math.max(k,1-lie))+lie*smooth((d-.05)/.2)*(.014*(1-smooth((x-EC(d)+.040)/.050))-.016*bump(x-EC(d)-.030,.045)+.008*(1-unit(x/.05)));
 },
 sideWidth(d,y,{w,t,top,axles}){
  const c=mix(.800,.740,smooth((d-1.2)/1.8)),h=smooth((d-(3.260-.200*smooth((y-.55)/.35)))/.42)*(1-.6*smooth((d-4.8)/.6));
  return w-.012-.026*unit((y-c)/.20)**1.7*(1-.6*smooth((d-3.4)/.8))-.012*smooth((c-y)/.06)*(1-smooth((c-.18-y)/.16))*(1-h)-.012*(1-h)*smooth((d-1.5)/.5)+.014*h-.060*smooth((.48-y)/.24)-.004*t+lipOver(axles,d,y,top,.012);
 },
 hem:(d,open)=>Math.max(open,d<.56?mix(.350,.280,smooth(d/.50)):d>4.74?mix(.300,.400,smooth((d-4.74)/.74)):.262),floor:d=>d<.56?.340:d>4.8?.390:.254});
export const parts=t=>{
 t.ctx.kit=t.kit;
 const {ctx,hi,close,hero,far,prow,stern,side,line,blob,twin,disc,blade,joint,trim,sheet,under,handle,whitewall,drum,chrome,silver,satin,deep,grille,bonnet,range,grid,g,dz,ruby,LIGHT,LENS,pane,rail,screen,paint,PAINT,G,Z,ink}=t;
 twin(()=>{
  // ---- the face: a fine gilded net between a thin bright rail and the lower blade of the bumper ----
  blob(prow,[[-.02,.360,.668],[.500,.360,.668],[.600,.380,.640],[.640,.420,.600]],deep,grille,.004,{n:close?16:7,across:4,r0:0,r1:.020});
  if(hi){const c=[[.62,.58,.44],[4,.30,.80,.30]];for(let j=0;j<(close?9:4);j++){const y=mix(.380,.650,j/(close?8:3));line(prow,[[0,y],[.300,y],[.590,y]],close?.0040:.008,...c,.014);}for(let j=0;j<(hero?16:6);j++){const x=.016+j*.560/(hero?15:5);line(prow,[[x,.364],[x,.664]],close?.0036:.008,...c,.012);}}
  strip(ctx,prow,[[-.02,.650,.698,.054],[.250,.650,.698,.056],[.440,.652,.700,.064],[.540,.640,.690,.070]],...chrome);
  strip(ctx,prow,[[-.02,.296,.366,.074],[.300,.296,.366,.076],[.520,.298,.372,.082],[.640,.300,.380,.084]],...chrome);
  // the corner of the bumper swoops down from the bullet and runs round on to the flank
  strip(ctx,prow,[[.470,.600,.660,.080],[.560,.500,.654,.108],[.650,.400,.620,.118],[.740,.330,.574,.116],[.840,.308,.556,.104],[.910,.306,.550,.080],[.980,.310,.544,.046],[1.100,.318,.534,.022],[1.330,.332,.516,-.002]],...chrome,[[0,-.2],[.04,.70],[.30,.92],[.48,.80],[.60,.86],[.84,1],[.95,.60],[1,-.2]]);
  {const p=prow(.530,.668,.050),q=p[2]-dz(0);drum([.530,.668,q],'z',[[.074,.05],[.076,-.02],[.070,-.075],[.052,-.125],[.028,-.160],[.0005,-.176]],...chrome,hero?22:close?14:7);}
  if(hi)for(const x of [.700,.800])disc(prow,x,.372,.106,[[.036,.028,.002,...chrome],[.028,.0005,.008,[.82,.83,.84],LENS]]);
  // lamps under the hoods of the wings
  lamp(ctx,prow,.762,.806,.086,.000,{ring:1.22});
 });
 // ---- the tail: a pod of plate at each corner with two round ports, a red lamp at the root of each fin, a framed recess between ----
 twin(()=>{
  strip(ctx,stern,[[.440,.440,.560,.030],[.480,.380,.606,.062],[.600,.366,.626,.076],[.760,.364,.634,.074],[.860,.366,.630,.058],[.930,.374,.620,.028],[1.000,.386,.606,.004]],...chrome,[[0,-.3],[.05,.60],[.35,.92],[.62,1],[.88,.94],[.96,.55],[1,-.2]]);
  for(const [x,c,m] of [[.610,[.80,.81,.82],LENS],[.780,ink,satin]])disc(stern,x,.500,.066,!hi?[[.046,.0005,.010,c,m]]:[[.062,.046,.008,...chrome],[.046,.040,.022,...chrome],[.040,.0005,.008,c,m]]);
  disc(stern,.770,.712,.006,!hi?[[.044,.0005,.012,ruby,LIGHT]]:[[.056,.044,.004,...chrome],[.044,.040,.022,...chrome],[.040,.0005,.020,ruby,LIGHT]]);
  if(hi)blob(stern,[[-.02,.440,.580],[.200,.440,.580],[.214,.452,.568]],ink,satin,.004,{n:5,across:3,r0:0,r1:.012,rim:[.0090,...chrome,.012]});
  if(hi)line(stern,[[0,.700],[.110,.728]],.0070,...chrome,.006);
 });
 blade([[4.360,.985],[4.640,1.016],[4.920,1.066],[5.160,1.124],[5.380,1.196],[5.400,1.180],[5.350,1.060],[5.290,.940],[5.250,.860],[5.160,.800],[4.700,.900]],.760,.050,.066);
 if(close)twin(()=>g.tube([[5.396,1.186],[5.352,1.070],[5.296,.945],[5.270,.880]].map(([d,y])=>[.760+.050*unit((y-.80)/.396),y,dz(d)]),.009,.008,{sides:5,c:chrome[0],m:chrome[1],up:[1,0,0]}));
 // ---- the skirt of plate: from the arch of the hind wheel to the pod, a bright line round the arch ----
 {const R=.408,y0=G.rR-.030,arch=range(close?16:hi?8:4,u=>{const a=mix(.04,Math.PI-.10,u);return [Z-R*Math.cos(a),y0+R*Math.sin(a)];});
  sheet(Z+R-.006,5.440,d=>Math.max(.300,ctx.S.hem(d,0))+.004,d=>d<Z+.62?mix(.470,.600,smooth((d-Z-R)/.21)):mix(.600,.622,unit((d-Z-.62)/.6)),silver,.005);
  trim([[Z-R-.004,.310],...arch,[Z+.64,.606],[5.440,.626]],.0185,silver,.008);trim([[1.440,.284],[2.400,.280],[Z-R-.03,.282]],.0110,silver,.005);}
 // ---- glass: the frame of the screen, the post, the window with its top corner drawn back, the wide hind post, the corners of the hind window ----
 twin(()=>{
  const S=silver,at=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},on=k=>(q,u,l)=>{const p=screen(k,q,u);return [p[0],p[1]+l*.9,p[2]+(k?l:-l)*.5];},f=on(0),r=on(2);
  daylight(ctx,[[2.120,1.342,.03],[2.500,1.366],[3.200,1.362],[3.500,1.330,.05],[3.545,1.270,.06],[3.350,1.052,.05],[3.260,1.026,.02],[2.230,1.026,.02]],{c:S[0],m:S[1],w:.0160,foot:2.225});
  if(far)return;
  line(at,[[2.075,1.366],[2.130,1.200],[2.205,1.024]],.0250,...S,.0105,true);if(hi)line(at,[[1.690,1.022],[1.900,1.022],[2.205,1.024]],.0130,...S,.0100);
  if(hi)line(at,[[2.380,1.028],[2.365,1.180],[2.330,1.360]],.0090,...S,.0090,true);
  if(hi){line(f,range(close?8:4,q=>[.985,.985*q]),.0130,...S,.006);line(f,range(close?8:4,q=>[.020,.985*q]),.0110,...S,.006);line(r,range(close?7:3,q=>[.075,.86*q]),.0110,...S,.006);line(r,range(close?7:3,q=>[.955,.96*q]),.0110,...S,.006);}
  const N=close?6:3,edge=u=>mix(.090,.560,smooth((u-.62)/.38)*.55+.45*unit((u-.62)/.38));
  grid(g,range(N,q=>{const u=mix(.620,1,q);return range(close?4:2,v=>r(edge(u)*v,u,.0045));}),paint,PAINT,false);
  const top=3.800,foot=3.860,lead=v=>mix(foot,top,v),Y=(d,v)=>mix(1.002,Math.min(1.330,rail(d)[1]-.004),v);
  grid(g,range(close?6:3,v=>range(close?3:1,q=>{const d=mix(3.600,lead(v),q);return at(d,Y(d,v),.0045);})),paint,PAINT,false);
  if(hi)line(at,range(close?5:2,v=>[lead(v),Y(lead(v),v)]),.0120,...S,.0085,true);if(hi)line(r,range(close?5:3,q=>{const u=mix(.620,.990,q);return [edge(u),u];}),.0110,...S,.0085,true);
 });
 joint(side,[[2.010,.980],[1.960,.880],[1.950,.350],[1.975,.316],[3.170,.316],[3.200,.350],[3.220,.700],[3.230,1.000]]);
 if(far)return;
 joint(bonnet,[[.075,0],[.075,EC(.1)-.03],[.130,EC(.13)],[.60,EC(.60)],[LC-.03,EC(LC)],[LC,.620],[LC+.004,0]],.0056);joint(bonnet,[[4.200,0],[4.200,.560],[4.260,.620],[5.060,.560],[5.160,.500],[5.180,0]],.0044);
 // (a bright bar along the back of the lid with a few studs)
 if(hi)twin(()=>{line(bonnet,[[1.600,0],[1.600,.300],[1.600,.560]],.0110,...silver,.008);if(close)for(const x of [.10,.30,.50])line(bonnet,[[1.590,x-.012],[1.590,x+.012]],.0100,...chrome,.018);});
 if(hi)line(bonnet,[[.110,-.080],[.150,0],[.110,.080]],.0080,...chrome,.006);
 if(hi)twin(()=>mirror(ctx,2.060,.900,1.110,.85));
 handle(2.980,.880,silver);under();whitewall(.012,.078);void rounded;
};
