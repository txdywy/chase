// The big personal coupe of 1969 for the 100% series, a shell of its own: a very long lid with a raised spine over one deep piece of plate that is
// the whole face, two dark meshes in it that meet in a shallow V, a waist that dips behind the door and springs over the hind wheel, a side window
// that runs out to a point, a fast roof whose broad flanks flow into round haunches, a full-width band of plate behind with two long lamps in it.
// Laid over photographs of the full-size car and of the castings. Drawn with the tools of roadchevelle.js. No scans, no marks.
import {base,backlight,blade,daylight,dense,draw,lips,mirror,seams,windscreen} from './roadchevelle.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
export const L=5.290,LID=1.830,EDGE=d=>mix(.640,.690,unit(d/1.7));
const hip=(d,y)=>smooth((d-(3.170-.260*smooth((y-.600)/.26)))/.260);
export const SHAPE={
 ...base,front:1.000,length:L,fairing:.12,eye:.10,rake:0,
 shoulder:[.130,.090],sill:.225,
 shoulderAt(d){const e=1-smooth(d/.40),k=smooth((d-2.9)/.7),b=1-smooth((L-d)/.40);return [.130-.050*e+.060*k-.050*b,.090-.040*e+.040*k-.045*b];},
 arches:[[.362,-.020,0,1],[.362,-.030,0,1]],
 body:[[0,.742,.744,.884],[.05,.772,.770,.906],[.20,.808,.800,.926],[.50,.848,.836,.944],[1.00,.886,.866,.958],[1.50,.912,.882,.960],[1.90,.920,.882,.950],[2.40,.900,.874,.942],[2.90,.884,.868,.944],[3.20,.882,.878,.956],[3.50,.892,.906,.974],[3.80,.904,.926,.986],[4.10,.906,.928,.988],[4.40,.896,.914,.980],[4.75,.866,.882,.960],[5.00,.830,.846,.936],[5.18,.792,.808,.908],[L,.752,.766,.880]],
 nose:[[.250,.190],[.310,.130],[.380,.080],[.470,.040],[.600,.016],[.690,.004],[.735,0],[.770,.006]],
 tail:[[.290,.230],[.360,.140],[.430,.070],[.520,.022],[.620,.004],[.700,0],[.770,.018]],
 sweep:[.150,.080],
 relief(a,y,dir){return dir<0?.056*(1-unit(a/.60)):.030*(1-unit(a/.75));},
 roof:[[1.930,.950],[2.080,1.050],[2.220,1.146],[2.350,1.230],[2.470,1.288],[2.620,1.320],[2.850,1.334],[3.100,1.330],[3.320,1.312],[3.520,1.278],[3.720,1.222],[3.920,1.150],[4.100,1.078],[4.260,1.010],[4.400,.950],[4.460,.924]],pull:.060,
 cabin:{a:1.880,b:2.420,c:3.500,d:4.420,base:.800,roof:.600,door:3.180,quarter:3.700,drop:.300,crown:.034,round:.130,blend:.22,margin:[.930,.800],trim:.012,header:.052,pillarless:true,frit:.95},
 columns:14,seat:2.760,
 bonnet(d,x,{yc,yh,f}){
  // a spine down the middle, a flat raised lid with an edge each side, a round wing; behind, the boot lies between two round haunches
  const on=1-smooth((d-LID+.02)/.10),e=EDGE(d),k=smooth((d-3.6)/.7);
  return yc+(yh-yc)*mix(f*f,smooth((x-.560)/.280),k)+on*smooth((d-.02)/.2)*(.014*(1-unit(x/.10))+.012*(1-smooth((x-mix(.330,.420,unit(d/1.7)))/.050))-.012*bump(x-e+.010,.045)+.006*bump(x-.830,.060));
 },
 sideWidth(d,y,{w,top,axles}){
  // full and round, drawn in through the door, out again in a haunch that starts behind it
  const h=hip(d,y)*(1-smooth((d-4.75)/.6)),door=smooth((d-1.45)/.6)*(1-h);
  return w-.012-.018*door*smooth((.86-y)/.16)-.026*unit((y-.690)/.20)**1.7*(1-.6*h)+.016*h*smooth((y-.42)/.16)-.012*smooth((.56-y)/.06)*(1-h)-.052*smooth((.42-y)/.20)+lips(axles,d,y,top-.02,.013,.080,-.02,.022);
 },
 hem:(d,open)=>Math.max(open,d<.56?mix(.330,.250,smooth(d/.50)):d>4.52?mix(.240,.350,smooth((d-4.52)/.65)):.228),floor:d=>d<.56?.320:d>4.6?.340:.218,
};
const GILT='#dcb85e';
// o: gilded (the plate of both ends is gold), cover (the colour of a covered roof)
export const parts=(o={})=>draw((ctx,kit)=>{
 const {g,hero,close,hi,far,paint,PAINT,bonnet,side,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille,seal,tint,lin}=kit;
 const satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],chrome=[steel,CHROME],plate=o.gilded?[lin(GILT),CHROME]:chrome,rib=o.gilded?plate:[[.34,.35,.36],METAL],ruby=[.74,.030,.022],n=hero?20:close?14:6,shut=tint(paint,.14);
 const FULL=[[0,-.6],[.03,.10],[.12,.42],[.30,.78],[.55,.96],[.80,1],[.95,.90],[1,-.1]],BACK=[[0,-.5],[.04,.20],[.20,.62],[.48,.96],[.60,1],[.90,.96],[.97,.70],[1,-.1]];
 twin(()=>{
  // the face: one deep piece of plate from corner to corner, its foot swept back
  blade(ctx,prow,[[-.02,.290,.716,.046],[.150,.290,.716,.046],[.300,.292,.714,.046],[.480,.300,.710,.046],[.680,.306,.706,.045],[.830,.310,.702,.040],[.910,.314,.698,.034],[.965,.322,.690,.016],[1.000,.334,.680,-.002]],...plate,FULL);
  // a dark line between it and the lip of the lid
  if(hi)line(prow,dense([[0,.722],[.560,.719],[.860,.710]],.12),.0060,deep,satin,.010);
  // the meshes, a pair of lamps outside them, two slots and a blank plate below
  blob(prow,[[.052,.500,.664],[.060,.492,.672],[.500,.498,.668],[.522,.512,.660]],deep,grille,.043,{n,across:4,r0:.006,r1:.014,rim:!hi?null:[.0090,...plate,.053]});
  if(hi){for(let j=0;j<(close?4:3);j++){const y=mix(.524,.644,j/(close?3:2));line(prow,[[.062,y],[.280,y],[.510,y+.002]],close?.0056:.008,...(o.gilded?plate:chrome),.052);}if(close)for(let j=0;j<20;j++)line(prow,[[.074+j*.0225,.502],[.074+j*.0225,.664]],.0030,...rib,.048);}
  blob(prow,[[.600,.512,.652],[.612,.504,.660],[.800,.506,.654],[.814,.516,.646]],[.30,.31,.33],LENS,.043,{n:close?12:5,across:3,r0:.010,r1:.010,rim:!hi?null:[.0085,...plate,.052]});
  if(hi)for(const y of [.545,.582,.619])line(prow,[[.612,y],[.804,y]],.0052,[.78,.80,.82],METAL,.050);
  if(hi)blob(prow,[[.225,.396,.432],[.236,.390,.438],[.505,.398,.442],[.518,.404,.436]],deep,satin,.042,{n:close?10:5,across:2,r0:.006,r1:.006});
  if(hi)blob(prow,[[-.02,.330,.440],[.150,.330,.440],[.162,.340,.432]],...plate,.054,{n:5,across:3,r0:0,r1:.008});
  // the tail: a band that stands out in the middle of its height, a long red lamp each side of a plain block, the foot tucked under
  blade(ctx,stern,[[-.02,.330,.676,.046],[.250,.330,.676,.046],[.550,.332,.674,.045],[.760,.336,.670,.042],[.860,.342,.666,.035],[.930,.352,.658,.022],[.975,.366,.646,.002]],...plate,BACK);
  if(hi)line(stern,dense([[0,.684],[.500,.682],[.800,.676]],.12),.0060,deep,satin,.010);
  blob(stern,[[.150,.556,.628],[.160,.548,.636],[.720,.552,.630],[.738,.560,.622]],ruby,LIGHT,.051,{n:close?16:6,across:3,r0:.008,r1:.008,rim:!hi?null:[.0080,...plate,.057]});
  if(hi){line(stern,[[.166,.592],[.440,.592],[.724,.591]],.0044,...plate,.058);blob(stern,[[.330,.430,.448],[.340,.424,.454],[.560,.426,.454],[.572,.432,.448]],ink,satin,.043,{n:6,across:2,r0:.004,r1:.004});}
  // the window: one light from the front post back to a point over the hind wheel, parted by a slanted dark line
  daylight(ctx,[[2.020,.906],[2.480,1.240,.05],[2.750,1.278],[3.100,1.278],[3.300,1.250,.10],[3.560,1.070,.10],[3.690,.950,.025],[3.560,.926,.05],[3.200,.902],[2.600,.896]],{c:steel,m:CHROME,w:.0100});
  if(!far){const at=(d,y,l)=>{const q=ctx.pane(d,Math.min(y,ctx.rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];};line(at,[[3.225,.908],[3.205,1.08],[3.180,1.264]],.0130,ink,satin,.0062);if(hi)line(at,[[3.242,.910],[3.222,1.08],[3.197,1.262]],.0040,...chrome,.0086);}
  if(far)return;
  line(bonnet,[...(hi?[[.052,0],[.052,.480],[.070,.600]]:[]),...range(close?12:4,t=>{const d=mix(.120,LID-.03,t);return [d,EDGE(d)+.012];}),[LID,.640],[LID+.004,0]],.0058,deep,seal,.004);
  if(hi)line(bonnet,range(close?14:5,t=>[mix(.060,LID-.02,t),0]),.0050,...chrome,.004);
  if(hi)line(bonnet,dense([[4.580,0],[4.580,.560],[4.640,.610],[5.130,.560],[5.196,.500],[5.204,0]],.14),.0044,shut,seal,.004);
  if(hi)seams(ctx,[[2.010,.850],[1.980,.760],[1.962,.520],[1.962,.280],[1.990,.246],[3.200,.246],[3.236,.280],[3.244,.560],[3.236,.880]],side);
  blob(side,[[3.020,.788,.812],[3.034,.782,.818],[3.176,.784,.820],[3.190,.790,.814]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
  // the bright foot, broken by the wheels, and a round red lamp low on the haunch, a small oblong one on the wing
  if(hi){for(const p of [[[1.400,.262],[2.500,.258],[3.620,.262]],[[4.440,.290],[4.800,.326],[5.120,.366]]])line(side,dense(p,close?.16:.4),.0090,...chrome,.006,true);
   blob(side,[[.360,.500,.530],[.368,.496,.534],[.440,.496,.534],[.448,.500,.530]],[.95,.72,.40],LENS,.007,{n:5,across:2,r0:.004,r1:.004,rim:[.0045,...chrome,.010]});
   const m=close?16:9;for(const [a,b,c,q,l] of [[.038,.028,...chrome,.010],[.028,.0005,ruby,LENS,.008]])kit.grid(g,range(m,t=>[a,b].map(k=>side(5.040+k*Math.cos(t*2*Math.PI),.536+k*Math.sin(t*2*Math.PI),l))),c,q);
   mirror(ctx,2.200,.890,.980,.85);}
 });
 windscreen(ctx,...chrome,.0080);backlight(ctx,{t0:.06,t1:.92,u0:.82,u1:.86,r:.07,apron:5,rise:.010,c:steel,m:CHROME,w:.0085});
 void PAINT;
});
