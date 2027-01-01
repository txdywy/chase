// The coupes of one maker's group, a shell for each: the Plymouth of 1969 with the big engine, drawn with the tools of roadchevelle.js and
// a set of fittings that they share (window, shut lines, handles, pipes). Measured off side elevations of the full-size cars laid over a grid
// in metres and off photographs of the castings; what those do not show follows the published dimensions. No badges.
import {coupeBay} from './road13.js?v=5';
import {backlight,base,blade,boxes,daylight,dense,draw,lamp,lips,mirror,seams,windscreen} from './roadchevelle.js?v=2';
export const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
export const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
export const EDGED=[[0,-.2],[.04,.62],[.40,.84],[.50,.98],[.62,1],[.90,.92],[.97,.60],[1,-.2]],DEEP=[.006,.007,.008],INK=[.012,.013,.015],RUBY=[.74,.030,.022],AMBER=[.95,.30,.02];
// Rows with some of their columns raised.
export const over=(h,l,...k)=>l.map(r=>r.map((v,i)=>k.includes(i)?+(v+h).toFixed(4):v));

// Rows along the flank that follow a pressed line at every station: two above it, two below, the rest shared out; over a wheel they close up on its edge.
export const folds=line=>(d,y1,y0,hero)=>{const c=Math.min(line(d),y1-.05),k=[c+.045,c+.014,c-.012,c-.048],l=hero?[y1,mix(y1,k[0],.36),mix(y1,k[0],.70),...k,...[.18,.38,.58,.80,1].map(t=>mix(k[3],y0,t))]:[y1,mix(y1,k[0],.5),...k,...[.30,.65,1].map(t=>mix(k[3],y0,t))],n=l.length-1,s=Math.min(.007,(y1-y0)/n*.98);
 return l.map((y,i)=>Math.min(y1-i*s*.5,Math.max(y,y0+(n-i)*s)));};
// What stands on every such body. h: how much higher it rides than the figures; glass: outline of the side window; posts: bright bars in it; trim: [colour, material] of
// the lines round the windows; lid: where the bonnet ends, edge(d): half its width, nose: its front corners; boot: [from, to, half width]; door: its shut line;
// bare: a racer's shell in one piece, without shut lines and handles; handle: [from, to, height]; mirror: [distance, across, height]; pipe: [across, height, from, to, radius]; back: how the rear window lies; floor: how low (0: none)
export const dress=(ctx,kit,{h=0,glass,posts,trim,lid,edge,nose=[.112,.62],boot,door,handle,mirror:m,pipe,back,floor=.200,line:w=.0110,plain,bare})=>{
 const {g,close,hi,far,paint,PAINT,bonnet,side,dz,line,twin,blob}=ctx,{C,CHROME,steel,seal,tint}=kit,satin=C(.42,.1,.35),chrome=[steel,CHROME];
 twin(()=>{
  daylight(ctx,glass.map(([d,y,r])=>[d,y+h,r]),{c:trim[0],m:trim[1],w,posts:posts||[]});if(far||bare)return;
  line(bonnet,[...(hi?[[nose[0],0],[nose[0]+.004,.40],[nose[0]+.025,nose[1]]]:[]),...range(close?12:4,t=>{const d=mix(nose[0]+.060,lid-.03,t);return [d,edge(d)+.012];}),[lid,edge(lid)-.04],[lid+.004,0]],.0060,DEEP,seal,.004);
  if(hi&&boot)line(bonnet,dense([[boot[0],0],[boot[0],boot[2]-.03],[boot[0]+.10,boot[2]],[boot[1]-.03,boot[2]-.01],[boot[1],boot[2]-.08],[boot[1],0]],.14),.0044,tint(paint,.14),seal,.004);
  if(hi)seams(ctx,door.map(([d,y])=>[d,y+h]),side);
  {const [a,b,y]=handle;blob(side,[[a,y+h-.014,y+h+.014],[a+.012,y+h-.020,y+h+.020],[b-.012,y+h-.020,y+h+.020],[b,y+h-.014,y+h+.014]],...(plain?[paint,PAINT]:chrome),.011,{n:8,across:3,r0:.010,r1:.010});if(close)blob(side,[[a+.025,y+h-.013,y+h+.001],[b-.027,y+h-.013,y+h+.001]],DEEP,satin,.015,{n:5,across:2,r0:.005,r1:.005});}
  if(hi&&m)mirror(ctx,m[0],m[1],m[2]+h,.85);
  if(hi&&pipe){const [x,y,a,b,r=.032]=pipe;g.tube([[x,y+h,dz(a)],[x,y+h,dz(b)]],r,r,{sides:close?10:6,c:steel,m:CHROME});g.lathe([x,y+h,dz(b+.001)],[[r-.006,0],[.0005,0]],{axis:'z',segs:8,c:DEEP,m:satin});}
 });
 windscreen(ctx,...trim);if(back)backlight(ctx,{t0:.10,t1:.90,u0:.80,u1:.82,r:.10,c:trim[0],m:trim[1],...back});
 if(!far&&floor)g.box(0,floor+h,-.05,1.36,.04,2.0,INK,satin);
};

// ==== the Plymouth, 1969 ====
// A flat lid between square-edged wings, an upright face with two lamps a side in a bright square frame and a lower grille between them; a fold under the
// shoulder that ends at the door, a hip that begins behind it; a level roof that breaks sharply down to a long boot, a window that runs out to a
// low point; a tall lamp let into the end of each hind wing and a dark band between them.
const hG=.030;
export const FG=.835,LG=5.040,LIDG=1.470,EDGEG=d=>mix(.630,.690,unit(d/1.45));
export const shapeG={
 ...base,front:FG,length:LG,fairing:.09,eye:.10,sidewall:[.010,.014],
 shoulder:[.070,.055],sill:.225+hG,
 shoulderAt(d){const e=1-smooth(d/.22),b=1-smooth((LG-d)/.24);return [.070-.026*e-.020*b,.055-.022*e-.012*b];},
 arches:[[.398,-.012,0,1],[.392,-.034,.015,.985]],
 body:over(hG,[[0,.796,.800,0.890],[.04,.826,.832,0.908],[.14,.852,.852,0.924],[.45,.876,.866,0.942],[.84,.894,.876,0.952],[1.20,.906,.882,0.948],[1.50,.914,.886,0.940],[2.00,.908,.890,0.932],[2.55,.904,.894,0.932],[2.90,.908,.908,0.940],[3.25,.914,.932,0.954],[3.65,.916,.942,0.962],[4.05,.902,.928,0.958],[4.45,.880,.900,0.944],[4.78,.856,.868,0.924],[4.96,.836,.846,0.904],[LG,.806,.814,0.890]],1,2),
 nose:over(hG,[[.260,.250],[.320,.170],[.400,.110],[.480,.076],[.545,.050],[.585,.014],[.640,.004],[.760,0],[.800,.004]],0),
 tail:over(hG,[[.310,.200],[.360,.120],[.430,.078],[.500,.054],[.600,.034],[.700,.014],[.780,.002],[.810,0]],0),
 sweep:[.045,.050],
 relief(a,v,dir){return dir<0?FACEG(a,v-hG):0;},
 roof:over(hG,[[1.600,.964],[1.740,1.066],[1.880,1.164],[1.985,1.232],[2.070,1.272],[2.180,1.293],[2.420,1.306],[2.750,1.305],[3.000,1.294],[3.200,1.276],[3.340,1.256],[3.440,1.222],[3.600,1.126],[3.740,1.048],[3.860,.988],[3.970,.944],[4.040,.920]],1),pull:.045,
 cabin:{a:1.520,b:2.040,c:3.400,d:4.060,base:.790,roof:.625,door:2.810,quarter:3.420,drop:.260,crown:.026,round:.058,blend:.12,margin:[.935,.860],trim:.012,header:.046,pillarless:true,frit:.90},
 seat:2.440,
 bonnet(d,x,{yc,yh,f}){
  // (the lid is level from edge to edge, a hair higher than the wings, with a faint ridge along its middle)
  const lie=1-smooth((d-LIDG+.03)/.05),w=EDGEG(d);return yc+(yh-yc)*f*f+lie*smooth((d-.06)/.2)*(.012*(1-smooth((x-w+.05)/.06))+.006*(1-smooth(x/.16)));
 },
 sideWidth(d,v,{w,top,axles}){
  const y=v-hG,fold=(1-smooth((d-2.45)/.6))*smooth((d-.10)/.9),hip=smooth((d-2.80)/.5)*(1-.6*smooth((d-4.3)/.6));
  return w-.010-.020*unit((y-.70)/.20)**1.5+fold*(.007*bump(y-.782,.022)-.006*smooth((y-.790)/.03))+hip*.004*bump(y-.82,.06)-.010*smooth((.72-y)/.30)-.040*smooth((.44-y)/.22)-.010*bump(d-2.25,.70)*bump(y-.52,.22)+lips(axles,d,v,top-.02,.014,.100,-.012,.012);
 },
 cuts:folds(d=>.782+hG),
 hem:(d,open)=>Math.max(open,hG+(d<.46?mix(.320,.285,smooth(d/.42)):d>4.10?mix(.300,.345,smooth((d-4.10)/.70)):.225)),floor:d=>hG+(d<.46?.310:d>4.1?.340:.210),
};
const FACEG=boxes([0,.965,.572,.790,-.018,.025,.012]);
const GLASSG=[[1.735,.904],[2.090,1.208,.04],[2.440,1.226],[2.840,1.218,.10],[3.405,1.010,.05],[3.440,.950,.045],[3.180,.922,.10],[2.700,.904],[2.200,.900]];
// o: trim [colour, material] of the lines round the windows
export const partsG=(o={})=>draw((ctx,kit)=>{
 const {hero,close,hi,line,twin,blob,prow,stern,side}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille}=kit,satin=C(.42,.1,.35),chrome=[steel,CHROME],n=hero?20:close?14:6,h=hG;
 const U=l=>l.map(([x,a,b,...r])=>[x,a+h,b+h,...r]),P=l=>l.map(([x,y])=>[x,y+h]);
 twin(()=>{
  // ---- the grille: fine bars in a bright edge, lower than the lamps beside it ----
  blob(prow,U([[-.02,.590,.744],[.430,.590,.748],[.446,.596,.744]]),DEEP,grille,.004,{n,across:4,r0:0,r1:.006,rim:!hi?null:[.0095,...chrome,.012]});
  if(hi)for(let j=0;j<(close?8:3);j++){const y=mix(.604,.734,j/(close?7:2));line(prow,P([[0,y],[.220,y],[.436,y]]),close?.0034:.006,[.30,.31,.33],METAL,.009);}
  if(close)for(let j=0;j<11;j++)line(prow,P([[.020+j*.040,.594],[.020+j*.040,.742]]),.0022,[.24,.25,.27],METAL,.008);
  // ---- two lamps a side, each in a bright square, in one frame ----
  blob(prow,U([[.462,.576,.786],[.474,.570,.792],[.862,.572,.790],[.882,.584,.780]]),...(hi?chrome:[[.45,.46,.48],METAL]),.006,{n:close?16:6,across:3,r0:.012,r1:.020});
  for(const x of [.572,.762]){if(hi)blob(prow,U([[x-.085,.592,.772],[x+.085,.592,.772]]),[.045,.047,.050],satin,.009,{n:hero?16:close?12:6,across:3,r0:.022,r1:.022,rim:[.0040,...chrome,.014]});lamp(ctx,prow,x,.682+h,.069,.012,{ring:1.09});}
  // ---- a bumper that is deep in the middle and hollow beneath, with the lamps of the corner under it ----
  blade(ctx,prow,U([[-.02,.392,.536,.128],[.260,.392,.536,.126],[.470,.400,.536,.120],[.560,.414,.534,.114],[.760,.424,.534,.100],[.880,.430,.532,.082],[.965,.440,.526,.054],[1.040,.452,.514,.022],[1.090,.464,.506,.006]]),...chrome,EDGED);
  if(hi)blob(prow,U([[-.02,.424,.468],[.400,.424,.468],[.440,.432,.460]]),DEEP,satin,.122,{n:8,across:2,r0:0,r1:.012});
  if(hi)blob(prow,U([[.600,.338,.372],[.612,.332,.378],[.760,.334,.378],[.772,.340,.372]]),AMBER,LENS,.010,{n:6,across:2,r0:.008,r1:.008,rim:[.0045,...chrome,.012]});
  // ---- a tall lamp let into the end of each wing, a dark band between them ----
  blob(stern,U([[.700,.524,.722],[.712,.514,.734],[.884,.518,.736],[.902,.532,.722]]),INK,satin,.004,{n:close?12:5,across:4,r0:.026,r1:.034,rim:!hi?null:[.0085,...chrome,.012]});
  for(const y of far4(hi))blob(stern,U([[.722,y-.029,y+.029],[.878,y-.027,y+.031]]),RUBY,LIGHT,.012,{n:close?8:4,across:2,r0:.010,r1:.012});
  if(hi)blob(stern,U([[-.02,.588,.684],[.610,.588,.684],[.626,.596,.676]]),INK,satin,.004,{n,across:3,r0:0,r1:.006,rim:[.0055,...chrome,.007]});
  blade(ctx,stern,U([[-.02,.372,.486,.112],[.300,.372,.486,.112],[.640,.374,.486,.108],[.800,.378,.485,.094],[.900,.386,.482,.072],[.980,.398,.474,.040],[1.050,.412,.462,.010]]),...chrome,EDGED);
  if(hi)for(const [a,b,c] of [[.240,.355,AMBER],[4.820,4.925,RUBY]])blob(side,U([[a,.452,.486],[a+.006,.448,.490],[b-.006,.448,.490],[b,.452,.486]]),c,LENS,.007,{n:6,across:2,r0:.004,r1:.004,rim:[.0050,...chrome,.008]});
 });
 dress(ctx,kit,{h,glass:GLASSG,posts:[[2.090,2.125]],trim:o.trim||chrome,lid:LIDG,edge:EDGEG,nose:[.060,.60],boot:[4.070,4.965,.660],
  door:[[1.560,.890],[1.545,.700],[1.530,.480],[1.540,.262],[1.575,.240],[2.800,.240],[2.836,.270],[2.840,.560],[2.836,.900]],handle:[2.620,2.790,.790],mirror:[1.740,.905,.945],pipe:[.520,.300,4.45,4.99,.034],back:{r:.09,u0:.84,u1:.86},floor:.215});
});
const far4=hi=>hi?[.558,.625,.692]:[.625];
export const bayG=(kit,api)=>coupeBay(kit,api,{LID:LIDG,EDGE:EDGEG,half:.615,high:.900+hG,lip:9,chin:.09,D:.030,Y:hG-.035,start:.062,shelf:-.045,floor:.310+hG});
export const HIGHG=.900+hG;

// A plated band round an opening whose edge is a line of [x, y, half width of the band]; h: how proud it stands.
export const loop=(ctx,f,pts,h)=>{
 const {g,close,hi,prow,kit}=ctx,{grid,steel,CHROME}=kit,m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
 const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
 grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),steel,CHROME,f===prow);
};

// ==== the Dodge Charger, 1971 ====
// Two openings in one loop of plate under a lid that rises to a power bulge and turns up at the cowl; a belt that dips along the door and climbs over a high
// hip; a long roof whose hind posts run out over the wings, a window that ends in a forward leaning curve; three lamps a side in a second loop.
export const FD=1.010,LD=5.110,LIDD=1.600,EDGED71=d=>mix(.690,.745,unit(d/1.6));
const FACED=boxes([.040,.885,.482,.722,-.045,.022,.016]),RUMPD=boxes([0,.905,.524,.772,-.040,.022,.016]);
export const shapeD={
 ...base,front:FD,length:LD,fairing:.10,eye:.10,sidewall:[.004,.004],clearance:.044,
 shoulder:[.110,.080],sill:.235,
 shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((LD-d)/.30);return [.110-.055*e-.050*b,.080-.042*e-.038*b];},
 arches:[[.404,.000,0,1],[.404,-.006,0,1]],
 body:[[0,.740,.738,.876],[.05,.774,.768,.896],[.20,.824,.810,.922],[.50,.880,.846,.950],[1.01,.926,.878,.976],[1.40,.944,.888,.972],[1.70,.944,.886,.964],[2.20,.926,.880,.956],[2.60,.924,.892,.956],[3.00,.940,.926,.968],[3.40,.962,.968,.986],[3.80,.968,.984,.994],[4.10,.958,.968,.986],[4.50,.926,.924,.960],[4.85,.896,.880,.926],[5.03,.884,.862,.902],[LD,.866,.846,.880]],
 nose:[[.285,.270],[.340,.180],[.400,.096],[.450,.040],[.520,.014],[.620,0],[.700,.002],[.740,.010]],
 tail:[[.330,.190],[.390,.110],[.450,.056],[.520,.026],[.620,.012],[.740,0],[.800,.002],[.866,.016]],
 sweep:[.070,.060],
 relief(a,y,dir){return dir<0?FACED(a,y):RUMPD(a,y);},
 roof:[[1.720,.990],[1.860,1.078],[2.000,1.168],[2.120,1.238],[2.230,1.282],[2.390,1.306],[2.700,1.320],[3.000,1.320],[3.300,1.310],[3.480,1.296],[3.620,1.272],[3.750,1.224],[3.900,1.154],[4.050,1.088],[4.200,1.030],[4.320,.990]],pull:.060,
 cabin:{a:1.640,b:2.200,c:3.590,d:4.340,base:.800,roof:.615,door:3.060,quarter:3.480,drop:.300,crown:.028,round:.080,blend:.17,margin:[.930,.760],trim:.010,header:.048,pillarless:true,frit:.90},
 seat:2.680,trimming:['#17181b','#24262b'],
 bonnet(d,x,{yc,yh,f}){
  // the bulge: blunt in front, broad at the cowl, where the edge of the lid stands up over the vents
  const X=mix(.300,.430,unit((d-.2)/1.3)),lie=1-smooth((d-LIDD+.01)/.030);
  return yc+(yh-yc)*f*f+lie*(.030*(1-smooth((x-X+.030)/.090))*smooth((d-.16)/.34)+.012*smooth((d-1.30)/.28))+.008*bump(x-.880,.06)*smooth((d-.1)/.2)*(1-smooth((d-1.7)/.4));
 },
 cuts:folds(d=>d<2.6?.735:.735+.075*smooth((d-2.6)/.8)),
 sideWidth(d,y,{w,top,axles}){
  // the flank: full at the hips, drawn in along the door, two slots pressed behind the shut line of the front wing
  const slot=[1.820,1.930].reduce((v,c)=>v+smooth((.036-Math.abs(d-c-.04*(.60-y)))/.018)*smooth((y-.455)/.03)*smooth((.775-y)/.03),0),hip=smooth((d-2.85)/.55)*(1-smooth((d-4.35)/.6));
  return w-.010-.052*smooth((.48-y)/.24)-.024*unit((y-.70)/.20)**1.7*(1-.4*hip)-.018*bump(d-2.45,.62)*bump(y-.56,.24)-.013*slot+.006*hip*bump(y-.82,.06)+lips(axles,d,y,top-.02,.018,.110,-.004,.008);
 },
 hem:(d,open)=>Math.max(open,d<.56?mix(.330,.270,smooth(d/.50)):d>4.34?mix(.270,.375,smooth((d-4.34)/.70)):.235),floor:d=>d<.56?.320:d>4.35?.375:.225,
};
const GLASSD=[[1.955,.922],[2.390,1.218,.06],[2.760,1.240],[3.160,1.230],[3.400,1.204,.028],[3.335,1.130],[3.235,1.052],[3.110,.986,.07],[2.920,.950,.10],[2.400,.922]];
// o: trim [colour, material] of the lines round the windows; bare: a racer's shell in one piece, its lamps drawn by the car that wears it
export const partsD=(o={})=>draw((ctx,kit)=>{
 const {hero,close,hi,line,twin,blob,prow,stern,side,bonnet,paint,PAINT}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille}=kit,satin=C(.42,.1,.35),chrome=[steel,CHROME],n=hero?20:close?14:6;
 const thin=P=>(hi?dense(P,close?.09:.2):P.filter((_,i)=>i%2===0||i===P.length-1));
 twin(()=>{
  // ---- the nose: an opening of fine bars on each side of a rib, all in one loop of plate ----
  blob(prow,[[.044,.496,.706],[.830,.496,.706],[.880,.512,.690]],DEEP,satin,.003,{n,across:5,r0:.030,r1:.050});
  if(hi)for(let j=1;j<(hero?12:close?8:4);j++){const y=mix(.500,.704,j/(hero?12:close?8:4));line(prow,[[.066,y],[.300,y],[.560,y],[.850,y]],close?.0034:.006,[.32,.33,.35],METAL,.010);}
  if(hi)line(prow,[[.470,.506],[.470,.696]],.0060,...chrome,.012);
  loop(ctx,prow,thin([[.044,.590],[.044,.670],[.058,.708],[.110,.720],[.460,.720],[.800,.716],[.872,.690],[.898,.620],[.890,.540],[.846,.492],[.760,.476],[.460,.470],[.110,.474],[.058,.490],[.044,.530],[.044,.590]]).map(([x,y])=>[x,y,mix(.024,.038,smooth((.62-y)/.13))]),.046);
  if(hi)blob(prow,[[.560,.382,.428],[.574,.376,.434],[.770,.380,.434],[.786,.388,.428]],[.92,.90,.86],LENS,.008,{n:8,across:2,r0:.010,r1:.010,rim:[.005,...chrome,.010]});
  if(hi)blob(prow,[[-.02,.350,.420],[.440,.350,.420],[.470,.360,.412]],DEEP,grille,.003,{n:close?10:5,across:3,r0:0,r1:.012});
  // ---- the tail: three lamps a side on a dark panel in the second loop, whose foot is the bumper ----
  blob(stern,[[-.02,.556,.752],[.800,.556,.752],[.856,.572,.738]],INK,satin,.003,{n,across:4,r0:0,r1:.040});
  if(!o.bare)for(const [a,b] of [[.180,.370],[.398,.588],[.616,.800]])blob(stern,[[a,.604,.706],[a+.018,.596,.714],[b-.018,.596,.714],[b,.604,.706]],RUBY,LIGHT,.012,{n:close?8:4,across:close?4:2,r0:.012,r1:.012,rim:!hi?null:[.0070,...chrome,.018]});
  loop(ctx,stern,thin([[0,.764],[.460,.764],[.780,.758],[.862,.734],[.884,.660],[.876,.590],[.840,.536],[.760,.516],[.460,.512],[0,.512]]).map(([x,y])=>[x,y,mix(.014,.042,smooth((.72-y)/.18))]),.040);
  if(hi&&!o.bare)for(const [a,b,c] of [[.300,.440,AMBER],[4.780,4.910,RUBY]])for(const y of [.634,.672])blob(side,[[a,y-.013,y+.013],[b,y-.013,y+.013]],c,LENS,.008,{n:5,across:2,r0:.004,r1:.004});
  // ---- slots of the doors, louvres in the bulge, vents at the cowl ----
  if(hi&&!o.bare)for(const c of [1.820,1.930])line(side,[[c+.005,.480],[c,.610],[c-.007,.750]],.0110,DEEP,satin,.002);
  if(hi&&!o.bare)for(let j=0;j<5;j++){line(bonnet,[[.760+j*.085,0],[.760+j*.085,.120],[.760+j*.085,.235]],.0170,DEEP,satin,.003);if(close)line(bonnet,[[.785+j*.085,0],[.785+j*.085,.120],[.785+j*.085,.235]],.0065,INK,satin,.014);}
  if(hi&&!o.bare)line(bonnet,[[LIDD+.036,0],[LIDD+.036,.300],[LIDD+.040,.560]],.0230,DEEP,satin,.002);
 });
 dress(ctx,kit,{bare:o.bare,glass:GLASSD,posts:o.bare?[]:[[2.995,3.000]],trim:o.trim||(o.bare?[paint,PAINT]:chrome),lid:LIDD,edge:EDGED71,nose:[.100,.62],boot:[4.400,5.040,.690],
  door:[[1.720,.880],[1.672,.760],[1.660,.560],[1.672,.300],[1.705,.272],[3.010,.272],[3.040,.300],[3.056,.560],[3.050,.930]],handle:[2.800,2.960,.800],mirror:[1.860,.940,.965],pipe:[.560,.300,4.55,5.07,.034],back:{r:.10,u0:.86,u1:.92,t0:.10,t1:.92},floor:.225});
});
export const bayD=(kit,api)=>coupeBay(kit,api,{LID:LIDD,EDGE:EDGED71,half:.660,high:.930,lip:9,chin:.09,D:.120,Y:-.010,start:.100,shelf:-.080,floor:.330});

// ==== the Dodge Challenger, 1970 ====
// A wide low car: a dark mouth from wing to wing under a lid with a lip, two round lamps in each end of it; one edge along the flank that hops up behind
// the door and runs out over the hip; a short round-backed roof whose window closes in a soft point, one long lamp from side to side over the hind bumper.
export const FCH=.900,LCH=4.750,LIDCH=1.500,EDGECH=d=>mix(.655,.700,unit(d/1.45));
const FACECH=boxes([0,.935,.604,.778,-.034,.030,.014]),RUMPCH=boxes([0,.880,.676,.812,-.028,.030,.014]);
const LINECH=d=>.742+.092*smooth((d-2.93)/.46)-.062*smooth((d-3.60)/1.05);
export const shapeCH={
 ...base,front:FCH,length:LCH,fairing:.09,eye:.10,sidewall:[.004,.004],
 shoulder:[.105,.075],sill:.235,
 shoulderAt(d){const e=1-smooth(d/.28),b=1-smooth((LCH-d)/.28);return [.105-.055*e-.045*b,.075-.042*e-.030*b];},
 arches:[[.398,.000,0,1],[.398,.002,0,1]],
 body:[[0,.772,.752,.888],[.05,.800,.782,.904],[.16,.830,.812,.922],[.45,.866,.842,.944],[.90,.896,.862,.956],[1.35,.916,.872,.954],[1.65,.924,.876,.948],[2.10,.910,.876,.940],[2.55,.908,.888,.940],[2.85,.914,.910,.948],[3.15,.934,.950,.960],[3.45,.954,.984,.968],[3.75,.964,.988,.970],[4.05,.950,.966,.962],[4.35,.928,.938,.944],[4.60,.906,.912,.918],[LCH,.884,.888,.898]],
 nose:[[.260,.300],[.320,.220],[.400,.130],[.470,.076],[.540,.046],[.590,.032],[.604,.028],[.618,.025],[.650,.018],[.700,.008],[.746,.002],[.763,.001],[.776,0]],
 tail:[[.340,.230],[.400,.150],[.470,.096],[.540,.066],[.640,.050],[.676,.044],[.692,.041],[.740,.032],[.796,.017],[.813,.012],[.850,.004],[.885,0]],
 sweep:[.050,.045],
 relief(a,y,dir){return dir<0?FACECH(a,y):RUMPCH(a,y);},
 roof:[[1.710,.972],[1.850,1.068],[1.980,1.154],[2.085,1.216],[2.190,1.248],[2.340,1.264],[2.600,1.272],[2.900,1.266],[3.100,1.250],[3.260,1.222],[3.400,1.180],[3.540,1.122],[3.680,1.058],[3.800,1.008],[3.880,.980]],pull:.055,
 cabin:{a:1.630,b:2.150,c:3.180,d:3.900,base:.795,roof:.595,door:2.960,quarter:3.200,drop:.260,crown:.026,round:.085,blend:.18,margin:[.930,.820],trim:.012,header:.046,pillarless:true,frit:.90},
 seat:2.560,trimming:['#1d1b1a','#111010'],
 bonnet(d,x,{yc,yh,f}){
  const lie=1-smooth((d-LIDCH+.03)/.05),w=mix(.300,.460,unit((d-.1)/1.3));return yc+(yh-yc)*f*f+lie*.016*(1-smooth((x-w)/.060))*smooth((d-.10)/.40);
 },
 cuts:folds(LINECH),
 sideWidth(d,y,{w,top,axles}){
  const c=y-LINECH(d),k=1-.55*smooth((d-3.5)/.9);
  return w-.010-.030*unit(c/.20)**1.3+k*(.010*bump(c+.004,.016)-.016*smooth(-(c+.004)/.060))-.018*unit(-c/.40)**1.5-.038*smooth((.43-y)/.22)-.008*bump(d-2.25,.70)*bump(y-.55,.20)+lips(axles,d,y,top-.03,.020,.110,-.002,.008);
 },
 hem:(d,open)=>Math.max(open,d<.50?mix(.330,.270,smooth(d/.46)):d>4.05?mix(.285,.400,smooth((d-4.05)/.60)):.240),floor:d=>d<.50?.320:d>4.1?.385:.230,
};
const GLASSCH=[[1.840,.906],[2.200,1.176,.06],[2.480,1.198],[2.840,1.194,.14],[3.080,1.110,.12],[3.262,.980,.030],[3.080,.930,.08],[2.700,.904],[2.300,.898]];
// o: trim [colour, material] of the lines round the windows; pipe: false leaves the hind pipes out; bare: the shell of a racer, without shut lines, side lamps and floor
export const partsCH=(o={})=>draw((ctx,kit)=>{
 const {hero,close,hi,line,twin,blob,prow,stern,side,paint,PAINT}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille}=kit,satin=C(.42,.1,.35),chrome=[steel,CHROME],n=hero?20:close?14:6;
 twin(()=>{
  // ---- the mouth in a slim bright edge: a grille in a frame of its own, two lamps beside it ----
  blob(prow,[[-.02,.616,.764],[.800,.616,.764],[.886,.628,.754]],DEEP,satin,.005,{n:n+4,across:5,r0:0,r1:.030,rim:!hi?null:[.0070,...chrome,.012]});
  if(hi){for(let j=0;j<(close?8:4);j++){const y=mix(.642,.738,j/(close?7:3));line(prow,[[0,y],[.240,y],[.452,y]],close?.0036:.006,[.16,.165,.175],METAL,.010);}
   if(close)for(let j=0;j<11;j++)line(prow,[[.020+j*.041,.638],[.020+j*.041,.742]],.0024,[.13,.135,.145],METAL,.009);
   line(prow,dense([[0,.630],[.440,.630],[.466,.642],[.466,.738],[.440,.750],[0,.750]],.12),.0055,...chrome,.014);}
  for(const x of [.572,.768])lamp(ctx,prow,x,.690,.066,.016,{ring:1.10});
  // ---- the bumper under it, amber lamps and a slot below ----
  blade(ctx,prow,[[-.02,.492,.608,.076],[.300,.492,.608,.076],[.600,.496,.609,.072],[.780,.502,.609,.062],[.880,.510,.606,.048],[.960,.522,.606,.026],[1.030,.536,.596,.006]],...chrome,EDGED);
  lamp(ctx,prow,.650,.424,.040,.004,{glass:[.95,.42,.06]});
  if(hi)blob(prow,[[-.02,.392,.446],[.380,.392,.446],[.410,.400,.438]],DEEP,grille,.003,{n:close?10:5,across:3,r0:0,r1:.014});
  // ---- the tail: one lamp from side to side in a dark frame, a plate in its middle; the bumper right beneath it ----
  blob(stern,[[-.02,.690,.806],[.790,.692,.804],[.852,.706,.792]],INK,satin,.004,{n,across:3,r0:0,r1:.024,rim:!hi?null:[.0070,...chrome,.010]});
  blob(stern,[[.180,.708,.788],[.192,.704,.792],[.780,.706,.790],[.820,.716,.780]],RUBY,LIGHT,.010,{n:close?14:5,across:close?4:2,r0:.006,r1:.020});
  if(hi)blob(stern,[[-.02,.704,.792],[.168,.704,.792]],[.58,.59,.61],METAL,.010,{n:5,across:2,r0:0,r1:.004,rim:[.004,...chrome,.013]});
  blade(ctx,stern,[[-.02,.540,.668,.112],[.300,.540,.668,.112],[.620,.542,.668,.106],[.790,.546,.670,.092],[.880,.552,.672,.068],[.960,.564,.670,.034],[1.030,.580,.656,.008]],...chrome,EDGED);
  if(hi)line(stern,dense([[0,.872],[.460,.872],[.800,.868],[.860,.846]],.12),.0060,...chrome,.004);
  // ---- lamps let into the wings, slanted at one end ----
  if(hi&&!o.bare)for(const [a,b,y,c] of [[.215,.385,.606,AMBER],[4.330,4.500,.664,RUBY]])blob(side,[[a,y-.022,y+.022],[b-.022,y-.022,y+.022],[b,y-.004,y+.022]],c,LENS,.007,{n:6,across:2,r0:.004,r1:.002,rim:[.0052,...chrome,.009]});
 });
 dress(ctx,kit,{bare:o.bare,glass:GLASSCH,posts:o.bare?[]:[[2.860,2.830]],trim:o.trim||chrome,lid:LIDCH,edge:EDGECH,nose:[.050,.62],boot:[3.940,4.680,.670],
  door:[[1.650,.880],[1.596,.760],[1.590,.560],[1.636,.310],[1.670,.286],[2.960,.286],[2.990,.310],[3.024,.560],[3.020,.760],[2.990,.930]],handle:[2.790,2.930,.800],mirror:[1.840,.925,.960],pipe:o.pipe===false?null:[.560,.330,4.20,4.72,.034],back:{r:.10,u0:.86,u1:.86},floor:o.bare?0:.225});
});
export const bayCH=(kit,api)=>coupeBay(kit,api,{LID:LIDCH,EDGE:EDGECH,half:.630,high:.902,lip:9,chin:.13,D:.060,Y:-.036,start:.052,shelf:-.055,floor:.320});
// A dome that stands through a hole in the lid: the dark cover of the big engines, blunt in front, running out behind.
export const dome=(d0,d1,w,h,ink=[.013,.014,.016])=>(ctx,{C,range,grid})=>{
 const {g,bonnet,dz,hero,close,hi}=ctx,mat=C(.42,.1,.35),n=close?hero?18:12:hi?7:4,m=close?hero?16:10:hi?8:4,b=(d,x)=>bonnet(d,Math.abs(x))[1];
 const nose=u=>Math.sqrt(Math.max(0,1-(1-Math.min(1,u/.26))**2)),at=(v,t)=>{const u=v**1.5,a=Math.PI*t,x=-w*(.62+.38*nose(u))*(1-.14*u)*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.72,d=mix(d0,d1,u);return [x,b(d,x)-.004+h*nose(u)*(1-.72*smooth((u-.50)/.50))*Math.sin(a)**.55,dz(d)];};
 grid(g,range(n,u=>range(m,t=>at(u,t))),ink,mat,true);
 // (the edge of the hole it stands in)
 if(hi)for(const s of [-1,1])g.tube([[d0-.060,0],[d0-.060,w*.55],[d0+.02,w+.050],[d1-.04,w+.040],[d1+.050,w*.60],[d1+.050,0]].map(([d,x])=>[s*x,b(d,x)+.001,dz(d)]),.006,.003,{sides:close?6:4,c:DEEP,m:mat,up:[0,1,0]});
};

// ==== the two-seat AMC, 1969 ====
// A lid whose lip juts out over a dark grille that lies far back between two single lamps; a short cabin with a slanting blind post, a back that falls in one
// line from the roof to the tail between two low sails; swollen wings over both wheels, a slim lamp across the tail over a wrapped bumper.
export const FA=.940,LA=4.440,LIDA2=1.370,EDGEA2=d=>mix(.600,.650,unit(d/1.3));
const FACEA=boxes([0,.800,.632,.752,-.030,.026,.012]),LINEA=d=>.700+.068*smooth((d-2.30)/.90);
export const shapeA={
 ...base,front:FA,length:LA,fairing:.09,eye:.08,sidewall:[.004,.004],
 shoulder:[.095,.070],sill:.262,
 shoulderAt(d){const e=1-smooth(d/.26),b=1-smooth((LA-d)/.34);return [.095-.045*e-.035*b,.070-.036*e-.030*b];},
 arches:[[.386,-.002,0,1],[.392,-.008,0,1]],
 body:[[0,.802,.778,.806],[.05,.832,.806,.826],[.15,.864,.836,.848],[.35,.894,.862,.874],[.94,.922,.886,.900],[1.30,.940,.898,.902],[1.60,.946,.908,.896],[2.10,.934,.914,.892],[2.60,.930,.920,.894],[3.00,.934,.932,.904],[3.40,.944,.946,.912],[3.80,.946,.940,.908],[4.10,.938,.926,.892],[4.26,.922,.910,.874],[4.36,.898,.886,.860],[LA,.856,.850,.844]],
 nose:[[.340,.330],[.400,.240],[.460,.180],[.530,.136],[.600,.112],[.630,.104],[.646,.100],[.700,.096],[.736,.090],[.752,.076],[.768,.016],[.784,.002],[.802,0]],
 tail:[[.350,.270],[.410,.170],[.470,.090],[.540,.040],[.610,.014],[.690,.002],[.770,0],[.846,.026]],
 sweep:[.120,.075],
 relief(a,y,dir){return dir<0?FACEA(a,y)+.030*(1-smooth(a/.75))*smooth((y-.42)/.10):0;},
 roof:[[1.490,1.004],[1.630,1.086],[1.770,1.168],[1.890,1.234],[1.990,1.274],[2.110,1.294],[2.400,1.304],[2.700,1.300],[2.900,1.286],[3.060,1.258],[3.300,1.198],[3.600,1.120],[3.900,1.042],[4.130,.982],[4.260,.946],[4.330,.920]],pull:.050,
 cabin:{a:1.410,b:1.950,c:3.000,d:4.310,base:.755,roof:.590,door:2.640,quarter:3.020,taper:.300,crown:.026,round:.080,blend:.17,margin:[.930,.800],trim:.012,header:.046,pillarless:true,frit:.995},
 seat:2.210,trimming:['#33363b','#22252a'],
 bonnet(d,x,{yc,yh,f}){
  const lie=1-smooth((d-LIDA2+.03)/.05),w=EDGEA2(d);return yc+(yh-yc)*f*f+lie*smooth((d-.02)/.05)*(.010*(1-smooth((x-w+.04)/.05))+.010*(1-smooth((x-mix(.20,.34,unit(d/1.3)))/.06)));
 },
 cuts:folds(LINEA),
 sideWidth(d,y,{w,top,axles}){
  // swollen over the wheels, drawn in along the door; an edge that comes up from the door and runs out over the hind wheel
  const c=y-LINEA(d),k=.35+.65*smooth((d-2.35)/.60)*(1-.5*smooth((d-4.0)/.4)),z=bump(d-2.10,.62);
  return w-.010-.026*unit(c/.20)**1.5+k*(.010*bump(c+.004,.018)-.014*smooth(-(c+.004)/.070))-.026*z*bump(y-.60,.24)-.044*smooth((.46-y)/.20)+lips(axles,d,y,top-.02,.022,.130,.000,.006);
 },
 hem:(d,open)=>Math.max(open,d<.60?mix(.360,.315,smooth(d/.50)):d>3.80?mix(.320,.410,smooth((d-3.80)/.55)):.262),floor:d=>d<.60?.350:d>3.85?.385:.250,
};
const GLASSA=[[1.660,.948],[2.030,1.216,.05],[2.330,1.232],[2.680,1.214,.10],[3.020,1.000,.022],[3.000,.958,.02],[2.600,.944],[2.100,.944]];
// o: trim [colour, material] of the lines round the windows; bar: the same of the bumpers (else plate)
export const partsA=(o={})=>draw((ctx,kit)=>{
 const {g,hero,close,hi,far,line,twin,blob,prow,stern,side,pane,screen,paint,PAINT}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille,grid}=kit,satin=C(.42,.1,.35),chrome=[steel,CHROME],bar=o.bar||chrome,n=hero?20:close?14:6;
 twin(()=>{
  // ---- the grille, far back under the lip, its bars level; a round lamp in a dark housing at each end ----
  blob(prow,[[-.02,.640,.744],[.540,.640,.744],[.560,.648,.736]],DEEP,grille,.003,{n,across:4,r0:0,r1:.010,rim:!hi?null:[.0060,...chrome,.008]});
  if(hi)for(let j=0;j<(close?8:4);j++){const y=mix(.650,.734,j/(close?7:3));line(prow,[[0,y],[.280,y],[.552,y]],close?.0034:.006,[.30,.31,.33],METAL,.008);}
  blob(prow,[[.590,.606,.764],[.606,.598,.770],[.772,.602,.766],[.794,.614,.752]],INK,satin,.006,{n:close?14:6,across:4,r0:.030,r1:.034,rim:!hi?null:[.0080,...chrome,.016]});
  lamp(ctx,prow,.692,.684,.072,.014,{ring:1.08});
  // ---- the bumper: its upper edge runs out to a point in the middle, its face leans back under it and wraps the corners ----
  blade(ctx,prow,[[-.02,.410,.620,.112],[.200,.412,.620,.110],[.420,.418,.616,.102],[.560,.424,.602,.092],[.700,.428,.592,.082],[.820,.432,.596,.070],[.910,.438,.602,.052],[.980,.448,.598,.026],[1.040,.466,.584,.004]],...bar,[[0,-.2],[.04,.10],[.30,.42],[.60,.74],[.86,.98],[.95,1],[.99,.70],[1,-.2]]);
  if(hi)lamp(ctx,prow,.660,.522,.044,.058,{glass:[.92,.90,.86],ring:1.16});
  if(hi)blob(prow,[[-.02,.350,.396],[.520,.352,.396],[.560,.360,.390]],INK,satin,.004,{n:6,across:2,r0:0,r1:.012});
  // ---- the tail: a slim lamp from side to side, round the corner, over the bumper ----
  blob(stern,[[-.02,.694,.764],[.770,.694,.764],[.862,.700,.758]],RUBY,LIGHT,.006,{n,across:3,r0:0,r1:.010,rim:!hi?null:[.0075,...chrome,.012]});
  if(hi)for(const x of [.440,.790])line(stern,[[x,.696],[x,.762]],.0044,...chrome,.013);
  if(hi)blob(stern,[[.340,.702,.756],[.432,.702,.756]],[.80,.81,.82],LENS,.010,{n:4,across:2,r0:.004,r1:.004});
  blade(ctx,stern,[[-.02,.496,.670,.052],[.300,.496,.670,.052],[.600,.498,.670,.050],[.760,.502,.670,.044],[.860,.508,.668,.034],[.940,.518,.664,.018],[1.010,.532,.654,.004]],...bar,EDGED);
  if(hi){const y=.655;blob(side,[[.300,y-.026,y+.026],[.420,y-.026,y+.026]],o.marker||AMBER,LENS,.006,{n:5,across:2,r0:.003,r1:.003,rim:[.0055,...chrome,.008]});}
  if(hi)line(side,[[1.370,.292],[2.100,.290],[2.980,.292]],.0110,...chrome,.004);
  // ---- the sails on each side of the hind window: low walls that die away into the roof and the tail ----
  if(!far)grid(g,range(close?18:hi?9:5,t=>{const v=mix(.02,.96,t),h=.030*smooth(v/.22)*(1-smooth((v-.62)/.32));return [[.862,-.004],[.880,1],[.955,.80],[1,0]].map(([u,k])=>{const p=screen(2,v,u);return [p[0],p[1]+(k<0?k:h*k+.004),p[2]];});}),paint,PAINT,false);
  // (a plain ring on the blind post)
  if(hi){const at=(t,l)=>{const p=pane(3.330+.066*Math.cos(t),1.020+.066*Math.sin(t));return [p[0]+l,p[1],p[2]];};grid(g,range(close?24:12,t=>[-.0045,.0045].map(k=>{const a=t*2*Math.PI,p=at(a,.007);return [p[0],p[1]+k*Math.sin(a),p[2]+k*Math.cos(a)];})),...chrome,true);}
 });
 dress(ctx,kit,{glass:GLASSA,posts:[[2.660,2.660],[2.720,2.690]],trim:o.trim||chrome,lid:LIDA2,edge:EDGEA2,nose:[.075,.56],boot:null,
  door:[[1.560,.900],[1.510,.790],[1.500,.560],[1.530,.330],[1.560,.306],[2.680,.306],[2.712,.330],[2.744,.560],[2.744,.780],[2.720,.920]],handle:[2.520,2.650,.790],mirror:[1.620,.870,.965],pipe:[.480,.330,3.90,4.42,.030],back:{t0:.060,t1:.490,u0:.84,u1:.86,r:.08,apron:14},floor:.255});
});
export const bayA2=(kit,api)=>coupeBay(kit,api,{LID:LIDA2,EDGE:EDGEA2,half:.570,high:.920,lip:9,chin:.200,D:.070,Y:.000,start:.058,shelf:-.055,floor:.390});

// ==== the Dodge Dart hardtop, 1968 ====
// A small slab-sided car on a long wheelbase: a level belt with a shallow edge under it, an upright cabin whose hind posts run down straight and wide to a
// long boot, a window that ends in a long low point; fenders that drop to the lamps, a grille that comes forward in the middle, a bumper that wraps up like a wedge.
export const FT=.835,LT=4.900,LIDT8=1.390,EDGET8=d=>mix(.590,.640,unit(d/1.35));
const FACET=boxes([0,.965,.560,.762,-.040,.022,.012]),RUMPT=boxes([0,.930,.606,.800,-.030,.026,.014]),LINET=d=>mix(.765,.800,unit((d-.5)/3.6));
export const shapeT={
 ...base,front:FT,length:LT,fairing:.08,eye:.10,sidewall:[.004,.004],
 shoulder:[.062,.050],sill:.245,
 shoulderAt(d){const e=1-smooth(d/.22),b=1-smooth((LT-d)/.22);return [.062-.024*e-.018*b,.050-.022*e-.014*b];},
 arches:[[.374,.004,0,1],[.392,.004,0,1]],
 body:[[0,.800,.736,.838],[.05,.828,.768,.850],[.16,.850,.796,.860],[.40,.872,.828,.870],[.84,.892,.858,.876],[1.25,.906,.876,.878],[1.55,.912,.880,.876],[2.10,.906,.884,.874],[2.75,.908,.892,.876],[3.20,.918,.908,.880],[3.60,.938,.924,.882],[4.00,.950,.930,.878],[4.40,.944,.920,.868],[4.72,.924,.898,.850],[LT,.892,.868,.832]],
 nose:[[.330,.160],[.380,.108],[.440,.070],[.520,.040],[.556,.029],[.574,.024],[.590,.021],[.660,.010],[.730,.001],[.746,0],[.764,.002],[.800,.008]],
 tail:[[.340,.240],[.400,.170],[.470,.106],[.550,.064],[.604,.046],[.620,.041],[.700,.021],[.786,.003],[.802,0],[.892,.006]],
 sweep:[.026,.030],
 relief(a,y,dir){return dir<0?FACET(a,y)+.040*(1-smooth((a-.30)/.24))*smooth((y-.50)/.06):RUMPT(a,y);},
 roof:[[1.590,.976],[1.720,1.074],[1.840,1.168],[1.920,1.226],[2.010,1.266],[2.120,1.284],[2.400,1.300],[2.750,1.302],[3.050,1.290],[3.220,1.270],[3.330,1.236],[3.470,1.170],[3.620,1.094],[3.760,1.024],[3.860,.980]],pull:.042,
 cabin:{a:1.520,b:1.970,c:3.260,d:3.880,base:.750,roof:.585,door:2.740,quarter:3.300,drop:.300,crown:.024,round:.060,blend:.13,margin:[.930,.800],trim:.010,header:.044,pillarless:true,frit:.90,paint:'#c9ccd0'},
 seat:2.400,trimming:['#17181b','#24262b'],well:d=>d<2?.594:.530,
 bonnet(d,x,{yc,yh,f}){
  // the lid lies proud of the wings and runs out over the middle of the grille
  const lie=1-smooth((d-LIDT8+.03)/.05),w=EDGET8(d);return yc+(yh-yc)*f*f+lie*.010*(1-smooth((x-w+.03)/.05))*smooth((d-.02)/.08);
 },
 cuts:folds(LINET),
 sideWidth(d,y,{w,top,axles}){
  const c=y-LINET(d);
  return w-.006-.022*unit(c/.18)**1.5+.005*bump(c,.016)-.008*smooth(-(c+.002)/.050)-.006*unit(-c/.40)-.042*smooth((.44-y)/.22)+lips(axles,d,y,top-.02,.012,.070,.000,.010);
 },
 hem:(d,open)=>Math.max(open,d<.50?mix(.370,.300,smooth(d/.44)):d>4.05?mix(.290,.400,smooth((d-4.05)/.70)):.250),floor:d=>d<.50?.340:d>4.1?.385:.235,
};
const GLASST=[[1.660,.920],[1.985,1.212,.035],[2.300,1.228],[2.840,1.224,.07],[3.360,.940,.018],[3.320,.918,.01],[2.700,.912],[2.200,.912]];
// o: trim [colour, material] of the lines round the windows
export const partsT8=(o={})=>draw((ctx,kit)=>{
 const {hero,close,hi,far,line,twin,blob,prow,stern,side}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille}=kit,satin=C(.42,.1,.35),chrome=[steel,CHROME],n=hero?20:close?14:6;
 twin(()=>{
  // ---- the grille from wing to wing in one bright frame: level bars, a broad bright one along the middle, a big lamp at each end and a small one beside it ----
  blob(prow,[[-.02,.572,.750],[.780,.572,.746],[.812,.584,.734]],DEEP,grille,.004,{n:n+4,across:4,r0:0,r1:.016,rim:!hi?null:[.0095,...chrome,.012]});
  if(hi){for(let j=0;j<(close?8:4);j++){const y=mix(.588,.734,j/(close?7:3));line(prow,[[0,y],[.300,y],[.560,y]],close?.0040:.007,[.50,.51,.53],METAL,.010);}
   blob(prow,[[-.02,.652,.672],[.560,.652,.672]],...chrome,.016,{n:close?10:5,across:2,r0:0,r1:.004});line(prow,[[.255,.578],[.255,.744]],.0050,[.50,.51,.53],METAL,.012);}
  lamp(ctx,prow,.708,.660,.080,.012,{ring:1.10});if(hi)lamp(ctx,prow,.566,.686,.040,.010,{glass:[.94,.90,.82]});
  // ---- the bumper: deep, square, its ends folded back along the wing and up like a wedge ----
  blade(ctx,prow,[[-.02,.420,.560,.050],[.300,.420,.560,.050],[.460,.424,.558,.066],[.640,.428,.556,.066],[.770,.432,.556,.060],[.840,.440,.560,.046],[.900,.452,.566,.024],[.960,.470,.560,.004]],...chrome,EDGED);
  if(hi)blob(prow,[[.500,.366,.402],[.512,.360,.408],[.680,.362,.408],[.692,.368,.402]],AMBER,LENS,.008,{n:8,across:2,r0:.008,r1:.008,rim:[.005,...chrome,.010]});
  if(hi)blob(prow,[[-.02,.352,.400],[.400,.352,.400],[.420,.358,.394]],DEEP,grille,.003,{n:close?10:5,across:2,r0:0,r1:.008});
  // ---- the tail: a hollow panel in a bright frame, a long lamp in each half with a clear part inside, the bumper like the front one ----
  blob(stern,[[-.02,.622,.786],[.750,.622,.786],[.782,.634,.774]],INK,satin,.004,{n,across:3,r0:0,r1:.016,rim:!hi?null:[.0085,...chrome,.012]});
  blob(stern,[[.300,.650,.760],[.312,.644,.766],[.732,.644,.766],[.756,.654,.756]],RUBY,LIGHT,.010,{n:close?12:6,across:close?4:2,r0:.008,r1:.012,rim:!hi?null:[.0055,...chrome,.015]});
  if(hi){line(stern,[[.316,.705],[.520,.705],[.746,.705]],.0052,...chrome,.015);blob(stern,[[.312,.662,.748],[.392,.662,.748]],[.80,.82,.84],LENS,.014,{n:4,across:2,r0:.005,r1:.005});}
  blade(ctx,stern,[[-.02,.440,.580,.056],[.300,.440,.580,.056],[.600,.442,.580,.056],[.750,.446,.582,.052],[.820,.456,.590,.040],[.880,.472,.600,.020],[.945,.494,.598,.004]],...chrome,EDGED);
  // ---- round lamps in the ends of the wings, a bright lip round each opening and a line along the sill ----
  if(hi)for(const [d,y,c] of [[.165,.664,AMBER],[4.770,.724,RUBY]]){const at=(u,v,l)=>side(d+u,y+v,l);kit.grid(ctx.g,range(close?16:8,t=>[.024,.036].map(r=>at(r*Math.cos(t*2*Math.PI),r*Math.sin(t*2*Math.PI),r<.03?.010:.003))),...chrome,true);kit.grid(ctx.g,range(close?16:8,t=>[.0005,.025].map(r=>at(r*Math.cos(t*2*Math.PI),r*Math.sin(t*2*Math.PI),.009))),c,LENS,true);}
  if(!far){const {G}=ctx,A=ctx.S.front;for(const [d,r,q] of [[A,G.rF,.378],[A+G.WB,G.rR,.396]])if(hi)line(side,range(close?14:8,t=>{const a=Math.PI*(1-t);return [d+q*Math.cos(a),r+.004+q*Math.sin(a)];}),.0065,...chrome,.005);
   if(hi)line(side,[[1.240,.266],[2.2,.264],[3.230,.266]],.0090,...chrome,.004);}
 });
 dress(ctx,kit,{glass:GLASST,posts:[[1.965,1.990],[2.640,2.610]],trim:o.trim||chrome,lid:LIDT8,edge:EDGET8,nose:[.095,.55],boot:[3.930,4.820,.640],
  door:[[1.520,.860],[1.452,.780],[1.448,.560],[1.462,.320],[1.490,.294],[2.700,.294],[2.730,.318],[2.744,.560],[2.744,.890]],handle:[2.540,2.700,.790],mirror:[1.660,.860,.950],pipe:[.500,.310,4.36,4.86,.032],back:{r:.07,u0:.82,u1:.80,t0:.10,t1:.90},floor:.232});
});
export const bayT8=(kit,api)=>coupeBay(kit,api,{LID:LIDT8,EDGE:EDGET8,half:.560,high:.900,lip:9,chin:.09,D:.040,Y:-.034,start:.080,shelf:-.055,floor:.330,also:(x,y,d,{bonnet})=>Math.abs(x)<.45&&d>.545&&d<1.255&&y>bonnet(d,Math.abs(x))[1]+.001});

// ==== what the wide-bodied coupe of 2018 and 2023 shares with its picture-card version (road26d.js, roadnft-s6.js) ====
// A post in black gloss that parts off the quarter light, and the joint of the bolted-on wheel flares.
export const wide=(ctx,{C,seal,tint,grid},flares=true)=>{
 const {g,G,S,hi,close,far,twin,pane,rail,line,side,paint}=ctx;if(far)return;const gloss=C(.16,.05,.89),shut=tint(paint,.15),A=S.front,Z=A+G.WB;
 const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.022;
 twin(()=>{
  grid(g,range(close?7:3,t=>[2.796,2.812,2.852,2.868].map((d,i)=>P(d-.010*t,mix(.930,T(d),t),i%3?.011:.002))),INK,gloss,false);
  // (the front one runs out under the shoulder of the wing, so its joint shows on both sides only)
  if(hi&&flares)for(const [a,R,e,foot,runs] of [[A,G.rF,.114,.250,[[-.42,.92],[2.22,Math.PI+.42]]],[Z,G.rR,.136,.262,[[-.42,Math.PI+.42]]]])for(const [u0,u1] of runs)line(side,range(close?20:10,t=>{const u=mix(u0,u1,t),o=u<0?-u:u>Math.PI?u-Math.PI:0;return [a-(R+e)*Math.cos(Math.min(Math.PI,Math.max(0,u))),o?mix(R,foot,o/.42):R+(R+e)*Math.sin(u)];}),.0050,shut,seal,.006);
 });
};
