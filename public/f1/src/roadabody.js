// Two more coupes of the A-body beside those of roadchevelle.js, whose tools they are drawn with: the Oldsmobile of 1969 and the Buick of 1970/71.
// Both have the long roof that runs down to a short boot, a hip over the hind wheel and a side window that closes in a round tip high on the post;
// nose, flank and tail are each car's own. Measured off photographs of the castings and off side elevations of the full-size cars. No badges.
import {coupeBay} from './road13.js?v=5';
import {base,blade,boxes,backlight,daylight,dense,draw,lamp,lips,mirror,seams,windscreen} from './roadchevelle.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const EDGED=[[0,-.2],[.04,.62],[.40,.84],[.50,.98],[.62,1],[.90,.92],[.97,.60],[1,-.2]];
export const LIDA=1.560,EDGEA=d=>mix(.650,.725,unit(d/1.5));
const over=(h,l,...k)=>l.map(r=>r.map((v,i)=>k.includes(i)?+(v+h).toFixed(4):v));
// How high both ride: this much above the full-size car, as the castings do.
const h=.045;

// What both share. L: length; o: what is the car's own.
const shell=(L,o)=>({
 ...base,front:.985,length:L,fairing:.10,eye:.10,
 shoulder:[.105,.080],sill:.200+h,
 shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L-d)/.32);return [.105-.045*e-.035*b,.080-.034*e-.030*b];},
 arches:[[.390,-.012,0,1],[.396,-.014,0,1]],
 roof:over(h,[[1.720,.930],[1.870,1.050],[2.010,1.156],[2.110,1.214],[2.230,1.252],[2.430,1.274],[2.700,1.286],[2.950,1.283],[3.150,1.266],[3.350,1.230],[3.550,1.176],[3.750,1.108],[3.930,1.040],[4.080,.984],[4.190,.944]],1),pull:.055,
 cabin:{a:1.640,b:2.140,c:3.340,d:4.230,base:.790,roof:.605,door:2.900,quarter:3.500,drop:.260,crown:.028,round:.100,blend:.20,margin:[.930,.850],trim:.012,header:.052,pillarless:true,frit:.90},
 seat:2.560,
 hem:(d,open)=>Math.max(open,h+(d<.56?mix(.330,.235,smooth(d/.50)):d>4.260?mix(.235,.370,smooth((d-4.260)/.60)):.205)),floor:d=>h+(d<.56?.330:d>4.3?.360:.190),
 ...o,
});
const frame=(ctx,pts,c,m,w)=>daylight(ctx,pts.map(([d,y,r])=>[d,y+h,r]),{c,m,w});
// everything both cars have: windows, shut lines, handle, mirror, tail pipes, floor
const common=(ctx,kit,{seat,pipes=.520,glass,trim})=>{
 const {g,close,hi,far,paint,bonnet,side,dz,line,twin,blob}=ctx,{C,CHROME,steel,seal,tint}=kit,satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015];
 twin(()=>{
  frame(ctx,glass,...trim,.0110);if(far)return;
  line(bonnet,[...(hi?[[.110,0],[.112,.40],[.135,.615]]:[]),...range(close?12:4,t=>{const d=mix(.170,LIDA-.03,t);return [d,EDGEA(d)+.012];}),[LIDA,.680],[LIDA+.004,0]],.0060,deep,seal,.004);
  if(hi)for(let j=0;j<(close?12:6);j++){const x=.030+j*(close?.054:.108);line(bonnet,[[1.592,x],[1.624,x]],.0076,deep,seal,.003);}
  if(hi)line(bonnet,dense([[4.290,0],[4.292,.640],[4.400,.665],[4.930,.655],[4.960,.580],[4.960,0]],.14),.0044,tint(paint,.14),seal,.004);
  if(hi)seams(ctx,[[1.775,.850],[1.740,.760],[1.725,.580],[1.745,.250],[1.775,.225],[2.990,.228],[3.030,.260],[3.042,.560],[3.020,.740],[2.990,.855]].map(([d,y])=>[d,y+h]),side);
  blob(side,[[2.780,.760,.792],[2.792,.753,.798],[2.955,.753,.798],[2.967,.760,.792]].map(([d,a,b])=>[d,a+h,b+h]),steel,CHROME,.011,{n:8,across:3,r0:.010,r1:.010});if(close)blob(side,[[2.805,.762,.776],[2.940,.762,.776]].map(([d,a,b])=>[d,a+h,b+h]),deep,satin,.015,{n:5,across:2,r0:.005,r1:.005});
  if(hi)mirror(ctx,1.930,.905,.930+h,.85);
  if(hi){g.tube([[pipes,.300+h,dz(4.55)],[pipes,.300+h,dz(5.01)]],.032,.032,{sides:close?10:6,c:steel,m:CHROME});g.lathe([pipes,.300+h,dz(5.011)],[[.026,0],[.0005,0]],{axis:'z',segs:8,c:deep,m:satin});}
 });
 windscreen(ctx,...trim);backlight(ctx,{t0:.10,t1:.90,u0:.80,u1:.82,r:.12,c:trim[0],m:trim[1]});
 if(!far)g.box(0,.190+h,.10,1.40,.04,2.0,ink,satin);
};

// ==== the Oldsmobile, 1969 ====
// A nose that comes to a beak in the middle, a slim grille in each half with two lamps beside it in one bright frame; a flank that is round under a soft
// shoulder; upright lamps, two slots a side, in a tail that slopes forward under the lid.
const LO=5.060;
export const shapeOlds=shell(LO,{
 body:over(h,[[0,.742,.728,.876],[.05,.772,.758,.904],[.18,.802,.788,.930],[.50,.832,.815,.950],[.985,.858,.838,.962],[1.45,.874,.846,.954],[1.75,.880,.846,.942],[2.30,.874,.844,.934],[2.80,.876,.856,.938],[3.15,.884,.882,.952],[3.50,.900,.918,.970],[3.85,.908,.936,.976],[4.15,.900,.930,.970],[4.50,.874,.900,.952],[4.78,.842,.860,.928],[4.96,.808,.822,.904],[LO,.768,.778,.880]],1,2),
 nose:over(h,[[.270,.160],[.330,.110],[.420,.056],[.520,.030],[.600,.022],[.680,.010],[.720,0],[.742,.002]],0),
 tail:over(h,[[.362,.104],[.390,.080],[.450,.044],[.540,.034],[.640,.022],[.720,.006],[.768,0]],0),
 sweep:[.120,.085],
 relief(a,v,dir){const y=v-h;return dir<0?NOSE(a,y)+.030*(1-smooth((a-.02)/.11))*smooth((y-.42)/.10):-.010*smooth((y-.540)/.02)*smooth((.700-y)/.02)*smooth((.82-a)/.04);},
 bonnet(d,x,{yc,yh,f}){
  // a long shallow swelling, pointed in front, wide at the cowl
  const lie=1-smooth((d-LIDA+.08)/.08),w=mix(.110,.400,smooth(d/1.3));return yc+(yh-yc)*f*f+lie*.024*(1-smooth((x-w)/.055))*smooth((d-.03)/.16);
 },
 sideWidth(d,v,{w,top,axles}){
  const y=v-h;return w-.010-.026*unit((y-.670)/.170)**1.8-.054*smooth((.46-y)/.26)-.016*bump(d-2.35,.62)*bump(y-.52,.20)+lips(axles,d,v,top-.01,.018,.105,-.012,.012);
 },
});
const NOSE=boxes([.150,.610,.560,.716,-.024,.03,.016],[.610,.985,.556,.720,-.012,.03,.016]);
// o: ring: [colour, material] of the lines round the windows
export const partsOlds=(o={})=>draw((ctx,kit)=>{
 const {hero,close,hi,line,twin,blob,prow,stern,side}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille}=kit,satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],chrome=[steel,CHROME],ruby=[.74,.030,.022],amber=[.95,.30,.02],n=hero?20:close?14:6;
 const U=l=>l.map(([x,a,b,...r])=>[x,a+h,b+h,...r]),P=l=>l.map(([x,y])=>[x,y+h]);
 twin(()=>{
  // a grille of fine level bars in each half, beside it two lamps on a bright plate
  blob(prow,U([[.128,.572,.704],[.148,.560,.712],[.520,.560,.714],[.536,.564,.710]]),deep,grille,.004,{n,across:4,r0:.004,r1:.004,rim:!hi?null:[.0085,...chrome,.012]});
  if(hi)for(let j=0;j<(close?9:4);j++){const y=mix(.572,.702,j/(close?8:3));line(prow,P([[.146,y],[.330,y],[.530,y]]),close?.0042:.009,[.60,.61,.63],METAL,.009);}
  blob(prow,U([[.546,.556,.716],[.560,.552,.720],[.840,.554,.718],[.900,.562,.708]]),...(hi?chrome:[[.45,.46,.48],METAL]),.004,{n:close?14:6,across:3,r0:.006,r1:.012,rim:!hi?null:[.0070,...chrome,.012]});
  for(const x of [.624,.800])lamp(ctx,prow,x,.636+h,.069,.010);
  if(hi)line(prow,P([[.712,.560],[.712,.712]]),.0044,[.30,.31,.33],METAL,.010);
  // the bumper dips under the middle, where it holds a plate, and climbs a little to the lamps
  blade(ctx,prow,U([[-.02,.360,.530,.072],[.110,.360,.530,.071],[.190,.378,.534,.068],[.420,.386,.540,.062],[.640,.392,.544,.054],[.820,.396,.546,.046],[.920,.400,.544,.036],[1.010,.412,.538,.022],[1.090,.430,.526,.006]]),...chrome,EDGED);
  if(hi)blob(prow,U([[-.02,.384,.470],[.128,.384,.470],[.136,.390,.464]]),ink,satin,.074,{n:5,across:2,r0:0,r1:.006,rim:[.005,...chrome,.078]});
  if(hi)blob(prow,U([[.200,.416,.452],[.208,.411,.457],[.392,.413,.459],[.400,.418,.454]]),deep,grille,.064,{n:6,across:2,r0:.006,r1:.006});
  if(hi)blob(prow,U([[.600,.412,.452],[.610,.407,.457],[.760,.411,.459],[.772,.417,.453]]),amber,LENS,.052,{n:6,across:2,r0:.008,r1:.008,rim:[.0045,...chrome,.054]});
  // ---- the tail: upright lamps, two slots a side, over a bumper that wraps the corners ----
  blade(ctx,stern,U([[-.02,.372,.524,.060],[.300,.372,.524,.060],[.640,.376,.526,.058],[.800,.382,.528,.050],[.900,.390,.528,.038],[.990,.402,.520,.016],[1.040,.412,.510,.004]]),...chrome,EDGED);
  if(hi)blob(stern,U([[-.02,.400,.488],[.150,.400,.488],[.160,.408,.480]]),ink,satin,.062,{n:5,across:2,r0:0,r1:.006,rim:[.005,...chrome,.065]});
  for(const x of [.560,.690])blob(stern,U([[x,.556,.728],[x+.012,.546,.738],[x+.082,.546,.738],[x+.094,.556,.728]]),ruby,LIGHT,.012,{n:close?9:5,across:3,r0:.006,r1:.006,rim:!hi?null:[.0085,...chrome,.018]});
  if(close)for(const x of [.560,.690])line(stern,P([[x+.047,.552],[x+.047,.732]]),.0030,...chrome,.018);
  if(hi)line(stern,P([[0,.640],[.300,.640],[.548,.640]]),.0050,...chrome,.004);
  if(hi)for(const [a,b,c] of [[.180,.310,amber],[4.640,4.690,ruby]])blob(side,U([[a,c===ruby?.600:.528,c===ruby?.710:.562],[a+.008,c===ruby?.592:.524,c===ruby?.718:.566],[b-.008,c===ruby?.592:.524,c===ruby?.718:.566],[b,c===ruby?.600:.528,c===ruby?.710:.562]]),c,LENS,.007,{n:6,across:2,r0:.005,r1:.005,rim:[.0045,...chrome,.008]});
 });
 common(ctx,kit,{glass:GLASSO,trim:o.ring||chrome});
});
const GLASSO=[[1.870,.876],[2.170,1.190,.06],[2.480,1.218],[2.860,1.214],[3.180,1.182,.14],[3.425,1.115,.08],[3.410,1.020,.10],[3.140,.896,.16],[2.760,.872],[2.300,.872]];

// ==== the Buick, 1970 and 1971 ====
// A blunt nose under a lid whose edge points forward, a wide grille of three rows between two lamps a side in squares of the body's colour; the crease
// of the flank falls from the front wing to the hind wheel; a deep hind bumper that holds a long lamp in each half.
const LB=5.040;
export const shapeBuick=shell(LB,{
 body:over(h,[[0,.758,.742,.892],[.05,.794,.776,.916],[.16,.822,.804,.936],[.45,.846,.826,.952],[.985,.868,.846,.962],[1.45,.882,.852,.954],[1.75,.886,.850,.944],[2.30,.880,.848,.936],[2.80,.882,.862,.940],[3.15,.890,.888,.954],[3.50,.906,.920,.968],[3.85,.914,.936,.972],[4.20,.908,.930,.966],[4.55,.892,.908,.950],[4.80,.874,.884,.932],[4.95,.852,.858,.914],[LB,.816,.818,.892]],1,2),
 nose:over(h,[[.270,.150],[.340,.096],[.420,.050],[.520,.022],[.600,.012],[.680,.004],[.730,0],[.758,.004]],0),
 tail:over(h,[[.362,.104],[.390,.080],[.450,.040],[.540,.018],[.640,.008],[.730,0],[.816,.012]],0),
 sweep:[.090,.075],
 relief(a,v,dir){const y=v-h;return dir<0?FACEB(a,y)+.034*(1-smooth(a/.62))*smooth((y-.40)/.08):0;},
 bonnet(d,x,{yc,yh,f}){
  const lie=1-smooth((d-LIDA+.08)/.08),w=mix(.420,.500,unit(d/1.4));return yc+(yh-yc)*f*f+lie*.018*(1-smooth((x-w)/.055))*smooth((d-.02)/.10);
 },
 sideWidth(d,v,{w,top,axles}){
  // the crease: high behind the lamps, low ahead of the hind wheel, gone behind it
  const y=v-h,c=y-mix(.755,.640,smooth((d-.5)/2.7)),k=smooth((d-.25)/.3)*(1-smooth((d-3.15)/.35));
  return w-.010-.026*unit((y-.690)/.160)**1.8-.052*smooth((.46-y)/.26)-k*.014*smooth(-c/.05)*smooth((y-.34)/.16)+k*.006*bump(c,.022)+lips(axles,d,v,top-.01,.018,.105,-.012,.012);
 },
});
const FACEB=boxes([0,.575,.548,.722,-.026,.03,.016]);
export const partsBuick=(o={})=>draw((ctx,kit)=>{
 const {g,hero,close,hi,line,twin,blob,prow,stern,side,paint,PAINT}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille,tint}=kit,satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],chrome=[steel,CHROME],ruby=[.74,.030,.022],amber=[.95,.30,.02],n=hero?20:close?14:6;
 const U=l=>l.map(([x,a,b,...r])=>[x,a+h,b+h,...r]),P=l=>l.map(([x,y])=>[x,y+h]);
 twin(()=>{
  // the grille: three rows of fine mesh between bright level bars, a bright edge
  blob(prow,U([[-.02,.556,.716],[.460,.556,.716],[.505,.566,.708]]),deep,grille,.004,{n,across:4,r0:0,r1:.010,rim:!hi?null:[.0110,...chrome,.014]});
  if(hi){for(const y of [.608,.664])line(prow,P([[0,y],[.250,y],[.494,y]]),.0070,...chrome,.013);
   for(let j=0;j<(close?9:3);j++){const y=mix(.566,.706,j/(close?8:2));line(prow,P([[0,y],[.250,y],[.492,y]]),close?.0036:.006,[.56,.57,.59],METAL,.009);}
   if(close)for(let j=0;j<17;j++)line(prow,P([[.014+j*.029,.562],[.014+j*.029,.712]]),.0026,[.50,.51,.53],METAL,.008);
   blob(prow,U([[-.012,.556,.716],[.012,.556,.716]]),...chrome,.016,{n:3,across:3,r0:0,r1:0});}
  // two lamps a side, each let into a square of paint
  for(const x of [.614,.794]){if(hi)blob(prow,U([[x-.080,.558,.716],[x+.080,.558,.716]]),tint(paint,.55),PAINT,.004,{n:hero?16:close?12:6,across:3,r0:.026,r1:.026,rim:[.0050,paint,PAINT,.012]});lamp(ctx,prow,x,.637+h,.066,.008);}
  // the bumper: deep in the middle, where it runs round a low mouth on each side of the plate, high under the lamps
  blade(ctx,prow,U([[-.02,.350,.528,.090],[.120,.350,.528,.088],[.300,.356,.530,.080],[.480,.366,.534,.070],[.600,.392,.540,.062],[.780,.404,.544,.052],[.900,.410,.542,.040],[1.000,.422,.536,.024],[1.080,.438,.526,.006]]),...chrome,EDGED);
  if(hi)blob(prow,U([[.150,.386,.446],[.160,.380,.452],[.440,.388,.454],[.452,.394,.448]]),deep,grille,.084,{n:8,across:2,r0:.006,r1:.006,rim:[.0050,...chrome,.087]});
  if(close)for(let j=0;j<9;j++)line(prow,P([[.172+j*.032,.386],[.172+j*.032,.450]]),.0026,[.56,.57,.59],METAL,.088);
  if(hi)blob(prow,U([[-.02,.384,.462],[.116,.384,.462],[.124,.390,.456]]),[.78,.79,.80],satin,.092,{n:5,across:2,r0:0,r1:.006,rim:[.005,...chrome,.095]});
  if(hi)blob(prow,U([[.640,.446,.476],[.650,.441,.481],[.790,.445,.483],[.800,.450,.478]]),amber,LENS,.060,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.062]});
  // ---- the tail: a deep bumper from wing to wing, a long lamp in each half ----
  blade(ctx,stern,U([[-.02,.386,.664,.056],[.300,.386,.664,.056],[.640,.390,.666,.055],[.800,.396,.668,.049],[.900,.406,.664,.037],[.985,.424,.652,.016],[1.040,.440,.636,.004]]),...chrome);
  blob(stern,U([[.268,.536,.602],[.280,.526,.610],[.780,.528,.612],[.800,.538,.602]]),ruby,LIGHT,.058,{n:close?14:6,across:3,r0:.006,r1:.008,rim:!hi?null:[.0095,...chrome,.064]});
  if(hi)line(stern,P([[.276,.568],[.500,.568],[.792,.570]]),.0040,...chrome,.064);
  if(hi)blob(stern,U([[-.02,.440,.590],[.190,.440,.590],[.206,.450,.580]]),[.66,.67,.69],CHROME,.052,{n:6,across:2,r0:0,r1:.010,rim:[.0065,...chrome,.060]});
  if(hi)for(const [a,b,c] of [[.200,.330,amber],[4.760,4.880,[.92,.90,.88]]])blob(side,U([[a,.520,.552],[a+.008,.516,.556],[b-.008,.516,.556],[b,.520,.552]]),c,LENS,.007,{n:6,across:2,r0:.005,r1:.005,rim:[.0045,...chrome,.008]});
  // a tall lip at the end of each wing beside the lid
  if(hi)line(side,P([[1.400,.236],[2.40,.234],[3.400,.236]]),.0190,...chrome,.004);
 });
 common(ctx,kit,{glass:GLASSB,trim:o.ring||chrome,pipes:.560});
});
const GLASSB=[[1.870,.880],[2.170,1.192,.06],[2.480,1.220],[2.900,1.216],[3.220,1.188,.12],[3.400,1.130,.09],[3.400,1.010,.11],[3.180,.900,.16],[2.760,.876],[2.300,.876]];
export const bayA=(kit,api)=>coupeBay(kit,api,{LID:LIDA,EDGE:EDGEA,half:.650,high:.870+h,lip:9,D:.120,Y:h-.075,start:.112,shelf:-.050,floor:.300+h});
export const LIFTA=h;
