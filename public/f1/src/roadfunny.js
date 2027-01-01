// The shells of the lift-body drag cars of one maker: the coupe of roadmopar.js drawn out low over a frame, a coupe of the same platform with a split
// grille between two single lamps, a long fastback of 1969 with its hind window sunk between two sails. Measured off side pictures of the castings laid
// over a grid in metres, checked against drawings of the full-size cars; the lamps and the edges follow photographs. No badges.
import {base,blade,boxes,dense,draw,lamp,lips} from './roadchevelle.js?v=2';
import {bump,dress,folds,mix,over,partsCH,range,shapeCH,smooth,unit} from './roadmopar.js?v=1';
const EDGED=[[0,-.2],[.04,.62],[.40,.84],[.50,.98],[.62,1],[.90,.92],[.97,.60],[1,-.2]],DEEP=[.006,.007,.008],INK=[.012,.013,.015],RUBY=[.74,.030,.022],AMBER=[.95,.30,.02];
// What all of them have in common: front wheels far forward, flanks down to the road, an open tail, one seat in the middle.
const RACER={...base,front:.620,fairing:.06,clearance:.030,eye:.10,central:true,fan:20,columns:12,sill:.110,arches:[[.345,.010,0,1],[.435,.012,0,1]],seat:3.020,trimming:['#22252a','#2c2f34'],
 hem:(d,open)=>Math.max(open,d<.40?mix(.150,.112,d/.4):d>3.95?mix(.250,.420,smooth((d-4.00)/.65)):.110),floor:d=>d>3.95?.420:.105};
// The frame and the engine take up much of what a car may weigh: seen from the road the fittings of the shell are drawn one step plainer.
const light=(fn,full)=>(ctx,kit,tools)=>{const {close,hi}=ctx;ctx.close=ctx.hero;ctx.hi=full?hi:close;fn(ctx,kit,tools);ctx.close=close;ctx.hi=hi;};
const CAGE={solo:true,pillarless:true,frit:.93};

// ==== the wide coupe of 1970 with its mouth from wing to wing ====
export const shapeCHF={...shapeCH,...RACER,
 nose:[[.120,.122],[.200,.104],[.320,.082],[.440,.062],[.540,.042],...shapeCH.nose.slice(5)],
 tail:[[.380,.150],[.470,.096],[.540,.066],...shapeCH.tail.slice(4)],
 cabin:{...shapeCH.cabin,...CAGE},
};
export const partsCHF=light((ctx,kit)=>partsCH({bare:true,trim:[INK,kit.C(.42,.1,.35)]})(ctx,kit));

// ==== the coupe with the split grille, 1970 to 1972 ====
// A lid that falls to a low lip, a dark mouth beneath it set back between two single lamps and parted by a post, a bar of bumper that wraps the corners over a
// deep apron; a soft edge high on the flank that climbs over the hind wheel; a short roof with a window that ends in a round point; a black panel across the tail
// with a square lamp in each end of it. h: how much higher (lower) it stands than the first casting
export const LCU=4.760;
const LINECU=d=>.700+.040*smooth(d/1.6)+.078*smooth((d-2.80)/.62)-.050*smooth((d-3.70)/1.0);
const FACECU=boxes([0,.735,.545,.672,-.044,.030,.012]),RUMPCU=boxes([0,.880,.660,.826,-.024,.030,.014]);
export const shapeCU=(h=0)=>({...RACER,length:LCU,
 shoulder:[.105,.078],
 shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((LCU-d)/.28);return [.105-.052*e-.040*b,.078-.044*e-.030*b];},
 body:over(h,[[0,.704,.690,.850],[.05,.734,.718,.874],[.16,.764,.748,.900],[.45,.806,.788,.926],[.90,.850,.826,.944],[1.35,.880,.848,.946],[1.65,.892,.854,.940],[2.10,.886,.858,.932],[2.55,.888,.870,.932],[2.85,.898,.892,.940],[3.15,.918,.930,.954],[3.45,.938,.964,.966],[3.75,.948,.972,.970],[4.05,.942,.956,.962],[4.35,.928,.936,.944],[4.60,.914,.918,.918],[LCU,.896,.894,.896]],1,2),
 nose:over(h,[[.120,.122],[.200,.100],[.320,.074],[.420,.052],[.480,.042],[.532,.036],[.546,.034],[.560,.032],[.610,.022],[.656,.008],[.672,.005],[.690,.000],[.712,.002]],0),
 tail:over(h,[[.380,.150],[.470,.100],[.560,.066],[.640,.050],[.662,.046],[.678,.043],[.740,.032],[.808,.018],[.826,.014],[.860,.004],[.896,0]],0),
 sweep:[.055,.045],
 relief(a,y,dir){return dir<0?FACECU(a,y-h):RUMPCU(a,y-h);},
 roof:over(h,[[1.710,.942],[1.850,1.044],[1.980,1.140],[2.085,1.212],[2.190,1.252],[2.340,1.272],[2.600,1.280],[2.900,1.274],[3.100,1.256],[3.260,1.224],[3.400,1.178],[3.540,1.118],[3.680,1.052],[3.800,1.000],[3.880,.970]],1),pull:.055,
 cabin:{a:1.630,b:2.150,c:3.180,d:3.900,base:.785,roof:.590,door:2.960,quarter:3.200,drop:.260,crown:.028,round:.090,blend:.18,margin:[.930,.800],trim:.012,header:.046,...CAGE},
 bonnet(d,x,{yc,yh,f}){
  // a broad raised middle that narrows a little to the nose
  const lie=1-smooth((d-1.52)/.10),w=mix(.330,.430,unit(d/1.4));return yc+(yh-yc)*f*f+lie*.014*(1-smooth((x-w)/.070))*smooth((d-.05)/.35);
 },
 cuts:folds(d=>LINECU(d)+h),
 sideWidth(d,v,{w,top,axles}){
  const y=v-h,c=y-LINECU(d),k=.55+.45*smooth((d-2.6)/.7)*(1-.6*smooth((d-3.9)/.8));
  return w-.010-.026*unit(c/.20)**1.4+k*(.007*bump(c+.004,.020)-.012*smooth(-(c+.004)/.070))-.022*unit(-c/.40)**1.5-.034*smooth((.43-y)/.26)-.010*bump(d-2.25,.70)*bump(y-.55,.20)+lips(axles,d,v,top-.03,.020,.110,-.002,.008);
 },
});
const GLASSCU=[[1.850,.878],[2.200,1.176,.07],[2.500,1.204],[2.860,1.196,.14],[3.090,1.108,.14],[3.225,.985,.05],[3.100,.912,.10],[2.700,.880],[2.300,.872]];
// o: h as above; trim [colour, material] of the lines round the windows; bar: the same of the bumpers and of the edge of the mouth (else plate); lamps: 'bars' for bright bars over
// the hind lamps, else a pair of panes; tail: false leaves the hind panel to the car; full: a car without the frame, drawn in full at a middle distance
export const partsCU=(o={})=>light(draw((ctx,kit)=>{
 const {hero,close,hi,far,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille}=kit,satin=C(.42,.1,.35),chrome=[steel,CHROME],bar=o.bar||chrome,n=hero?20:close?14:6,h=o.h||0;
 const U=l=>l.map(([x,a,b,...r])=>[x,a+h,b+h,...r]),P=l=>l.map(([x,y])=>[x,y+h]);
 twin(()=>{
  // ---- the mouth, one half of it, in a slim bright edge; level bars; a lamp in a round housing beside it ----
  blob(prow,U([[.020,.556,.662],[.660,.556,.662],[.706,.564,.654]]),DEEP,satin,.004,{n,across:5,r0:.012,r1:.024,rim:!hi?null:[.0070,...bar,.012]});
  if(hi)blob(prow,U([[-.02,.534,.560],[.690,.534,.560],[.712,.538,.556]]),DEEP,satin,.0035,{n:n+4,across:4,r0:0,r1:.006});
  if(hi)for(let j=0;j<(close?6:3);j++){const y=mix(.576,.644,j/(close?5:2));line(prow,P([[.034,y],[.300,y],[.560,y],[.686,y]]),close?.0034:.006,[.10,.104,.112],METAL,.009);}
  if(hi){const y=.609;blob(prow,U([[.240,y-.020,y+.020],[.470,y-.020,y+.020]]),INK,satin,.014,{n:8,across:2,r0:.012,r1:.012,rim:[.0036,[.24,.25,.27],METAL,.016]});}
  blob(prow,U([[-.02,.548,.668],[.014,.550,.666]]),...bar,.012,{n:4,across:close?4:2,r0:0,r1:.004});
  blob(prow,U([[.744,.538,.678],[.762,.532,.684],[.902,.534,.682],[.924,.544,.672]]),INK,satin,.003,{n:close?12:5,across:4,r0:.040,r1:.044});
  lamp(ctx,prow,.834,.608+h,.066,.012,{ring:1.13});
  // ---- the bumper, round the corners; the lamps of the apron under it ----
  blade(ctx,prow,U([[-.02,.452,.542,.062],[.300,.452,.542,.062],[.640,.454,.542,.058],[.800,.458,.542,.050],[.900,.464,.540,.036],[.970,.474,.536,.020],[1.030,.486,.528,.006]]),...bar,EDGED);
  if(hi)blob(prow,U([[.600,.356,.396],[.612,.350,.402],[.732,.352,.402],[.746,.360,.396]]),AMBER,LENS,.005,{n:8,across:2,r0:.010,r1:.010});
  blob(prow,U([[-.02,.236,.312],[.460,.236,.312],[.500,.246,.304]]),DEEP,grille,.003,{n:close?10:5,across:3,r0:0,r1:.018});
  // ---- the tail: a black panel, a square lamp in each end of it ----
  blob(stern,U([[-.02,.672,.816],[.800,.674,.814],[.868,.690,.800]]),INK,satin,.004,{n,across:3,r0:0,r1:.026,rim:!hi?null:[.0070,...chrome,.009]});
  if(o.tail!==false){for(const [a,b] of o.lamps==='bars'?[[.590,.846]]:[[.576,.704],[.722,.846]])blob(stern,U([[a,.692,.798],[a+.010,.688,.802],[b-.010,.688,.802],[b,.694,.796]]),RUBY,LIGHT,.017,{n:close?8:4,across:close?3:2,r0:.006,r1:.010,rim:!hi?null:[.0050,...chrome,.018]});
   if(hi&&o.lamps==='bars'){for(const y of [.724,.766])line(stern,P([[.594,y],[.842,y]]),.0046,...chrome,.0225);line(stern,P([[.718,.692],[.718,.798]]),.0046,...chrome,.0225);}}
  blade(ctx,stern,U([[-.02,.520,.640,.078],[.300,.520,.640,.078],[.640,.522,.640,.074],[.800,.526,.640,.062],[.890,.532,.638,.044],[.960,.544,.634,.022],[1.030,.558,.622,.006]]),...bar,EDGED);
  if(hi)line(stern,P(dense([[0,.878],[.460,.878],[.800,.874],[.870,.852]],.12)),.0050,...bar,.004);
 });
 dress(ctx,kit,{h,bare:true,glass:GLASSCU,trim:o.trim||[INK,satin],back:{r:.10,u0:.86,u1:.86},floor:0});
}),o.full);

// ==== the long fastback, 1969 ====
// One dark mouth from corner to corner far back under a thin lip, parted by a post, the doors of its lamps shut; a waist pinched at the door under a line that
// kicks up over the hip; two hollows in the door; a roof that runs on in two sails to a turned-up tail, two long lamps in a dark panel under it.
export const LCG=4.950;
const LINECG=d=>.640+.028*bump(d-.7,.7)+.120*smooth((d-2.60)/.80)-.040*smooth((d-3.9)/1.0);
const FACECG=boxes([0,.955,.444,.624,-.056,.024,.014]),RUMPCG=boxes([0,.900,.686,.832,-.028,.030,.014]);
export const shapeCG={...RACER,length:LCG,
 shoulder:[.110,.078],
 shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((LCG-d)/.26);return [.110-.066*e-.050*b,.078-.046*e-.034*b];},
 body:[[0,.668,.664,.884],[.05,.692,.688,.900],[.16,.724,.720,.914],[.45,.778,.770,.932],[.80,.828,.812,.942],[1.30,.880,.852,.936],[1.70,.908,.868,.924],[2.10,.908,.868,.914],[2.60,.902,.876,.918],[3.00,.912,.910,.940],[3.40,.932,.950,.962],[3.80,.946,.968,.972],[4.15,.950,.964,.964],[4.50,.950,.956,.944],[4.80,.952,.950,.918],[LCG,.944,.938,.898]],
 nose:[[.120,.122],[.200,.108],[.300,.086],[.380,.064],[.430,.050],[.444,.047],[.460,.044],[.520,.030],[.590,.014],[.610,.010],[.626,.007],[.650,.001],[.668,.002]],
 tail:[[.380,.170],[.470,.118],[.560,.082],[.660,.056],[.688,.050],[.704,.046],[.760,.034],[.814,.020],[.832,.016],[.880,.006],[.944,0]],
 sweep:[.055,.045],
 relief(a,y,dir){return dir<0?FACECG(a,y):RUMPCG(a,y);},
 roof:[[1.790,.964],[1.930,1.060],[2.060,1.152],[2.170,1.222],[2.280,1.260],[2.440,1.280],[2.700,1.290],[2.950,1.284],[3.140,1.264],[3.280,1.224],[3.420,1.164],[3.560,1.098],[3.700,1.034],[3.830,.986],[3.940,.962]],pull:.055,
 cabin:{a:1.700,b:2.220,c:3.140,d:3.960,base:.780,roof:.590,door:2.960,quarter:3.440,drop:.280,crown:.026,round:.090,blend:.18,margin:[.930,.780],trim:.012,header:.046,...CAGE},
 bonnet(d,x,{yc,yh,f}){
  // a flat lid with a long hollow scooped along each side of it, pointed ahead
  const w=.300+.030*(d-1),on=smooth((d-.66)/.30)*(1-smooth((d-1.52)/.05));
  return yc+(yh-yc)*f*f-on*.016*bump(x-w,.050)+.010*smooth((d-.05)/.25)*(1-smooth((d-1.54)/.10))*(1-smooth((x-.52)/.06));
 },
 cuts:folds(LINECG),
 sideWidth(d,y,{w,top,axles}){
  const c=y-LINECG(d),hip=smooth((d-2.70)/.55)*(1-.5*smooth((d-4.1)/.7)),hol=q=>bump(d-q-(y-.52)*.32,.060)*smooth((y-.34)/.06)*(1-smooth((y-.62)/.07));
  return w-.010-.030*unit(c/.22)**1.4+(.35+.65*hip)*(.008*bump(c+.004,.020)-.014*smooth(-(c+.004)/.080))-.020*unit(-c/.40)**1.5-.036*smooth((.44-y)/.28)-.020*bump(d-2.30,.62)*bump(y-.56,.20)-.013*(hol(2.12)+hol(2.38))+lips(axles,d,y,top-.03,.020,.110,-.002,.008);
 },
};
const GLASSCG=[[1.960,.902],[2.300,1.190,.07],[2.560,1.216],[2.940,1.208,.12],[3.200,1.120,.10],[3.440,.990,.030],[3.300,.944,.08],[2.900,.904],[2.400,.892]];
// o: trim [colour, material] of the lines round the windows
export const partsCG=(o={})=>light(draw((ctx,kit)=>{
 const {g,hero,close,hi,far,line,twin,blob,prow,stern,bonnet,rail,pane,dz,paint,PAINT,S}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille,grid,lin}=kit,satin=C(.42,.1,.35),chrome=[steel,CHROME],n=hero?20:close?14:6;
 const roof=S.cabin.paint?[lin(S.cabin.paint),C(.2,.02,.85)]:[paint,PAINT];
 twin(()=>{
  // ---- the mouth: fine bars, the doors of the lamps at its ends, a post in the middle ----
  blob(prow,[[-.02,.462,.612],[.840,.462,.612],[.896,.476,.600]],DEEP,satin,.009,{n:n+4,across:5,r0:0,r1:.026,rim:!hi?null:[.0075,...chrome,.014]});
  if(hi)for(let j=0;j<(close?8:4);j++){const y=mix(.480,.596,j/(close?7:3));line(prow,[[.030,y],[.240,y],[.484,y]],close?.0032:.006,[.085,.088,.094],METAL,.013);}
  if(hi){for(const x of [.500,.866])line(prow,[[x,.472],[x,.600]],.0040,[.20,.205,.215],METAL,.015);if(close)for(let j=0;j<9;j++){const y=mix(.476,.594,j/8);line(prow,[[.510,y],[.690,y],[.856,y]],.0050,[.060,.062,.066],satin,.014);}}
  blob(prow,[[-.02,.462,.608],[.016,.464,.606]],...chrome,.017,{n:4,across:close?4:2,r0:0,r1:.004});
  // ---- a flat blade of bumper right under it, a slot and lamps in the apron ----
  blade(ctx,prow,[[-.02,.352,.446,.084],[.300,.352,.446,.084],[.640,.354,.446,.080],[.800,.358,.446,.070],[.900,.366,.444,.050],[.970,.376,.440,.028],[1.030,.388,.430,.006]],...chrome,EDGED);
  if(hi)blob(prow,[[.560,.244,.300],[.576,.238,.306],[.744,.242,.306],[.760,.250,.300]],AMBER,LENS,.008,{n:8,across:2,r0:.012,r1:.012,rim:[.0050,...chrome,.011]});
  blob(prow,[[-.02,.206,.280],[.440,.206,.280],[.480,.216,.272]],DEEP,grille,.003,{n:close?10:5,across:3,r0:0,r1:.018});
  // ---- the tail: a long lamp each side in one dark panel, the bumper under it ----
  blob(stern,[[-.02,.700,.822],[.820,.702,.820],[.884,.716,.806]],INK,satin,.004,{n,across:3,r0:0,r1:.026,rim:!hi?null:[.0070,...chrome,.010]});
  blob(stern,[[.190,.722,.800],[.210,.716,.806],[.800,.718,.804],[.846,.728,.794]],RUBY,LIGHT,.017,{n:close?14:5,across:close?4:2,r0:.014,r1:.022,rim:!hi?null:[.0060,...chrome,.018]});
  blade(ctx,stern,[[-.02,.540,.664,.106],[.300,.540,.664,.106],[.640,.542,.664,.100],[.800,.546,.664,.084],[.890,.554,.664,.060],[.960,.566,.660,.030],[1.030,.582,.646,.008]],...chrome,EDGED);
  if(far)return;
  // ---- a sail each side that carries the line of the roof out to the tail, the window sunk between them ----
  // (ahead of the post its foot runs along the head of the side window)
  const d0=3.080,d1=4.600,R=rail(d0),end=bonnet(d1,.800),head=d=>d<3.20?mix(1.195,1.145,(d-3.08)/.12):mix(1.145,1.018,(d-3.20)/.24),ds=[...(hero?[3.080,3.140,3.200,3.280,3.360,3.440]:hi?[3.080,3.200,3.440]:[3.080,3.440]),...range(hero?14:close?6:hi?5:3,t=>mix(3.500,d1,t))];
  const rows=ds.map(d=>{const t=(d-d0)/(d1-d0),s=smooth(t/.10),x=mix(R[0],.800,unit((t-.02)/.98)**.90),y=mix(R[1]+.004,end[1]+.006,t**1.12)+.012*Math.sin(Math.PI*t),b=d<3.45?pane(d,head(d)):bonnet(d,.868),X=b[0]+(d<3.45?.006:0),Y=d<3.45?head(d):b[1]-.006,q=bonnet(d,Math.max(0,x-.120));
   return {out:[[X,Y],[mix(X,x,.34)+.010*s,mix(Y,y,.40)],[mix(X,x,.72)+.010*s,mix(Y,y,.78)],[x+.012*s,y-.012],[x-.006,y]],inn:[[x-.006,y],[x-.030*s-.004,y-.008],[x-.046*s-.006,mix(y,q[1],.5)],[x-.070*s-.006,q[1]-.012]],z:dz(d)};});
  grid(g,rows.map(r=>r.out.map(([x,y])=>[x,y,r.z])),...roof,true);grid(g,rows.map(r=>r.inn.map(([x,y])=>[x,y,r.z])),...roof,true);
 });
 dress(ctx,kit,{bare:true,glass:GLASSCG,trim:o.trim||[INK,C(.46,.1,.35)],back:{t0:.10,t1:.92,r:.08,u0:.80,u1:.80},floor:0});
}));
