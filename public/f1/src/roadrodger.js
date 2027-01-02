// The short, tall coupe of the fantasy line with a blower through its lid, after a full-size coupe of the early seventies: a flat lid with a sharp
// front edge over a loop of plate with two lamps in each end, a small side window with a rounded rear end before a broad sail with five louvres,
// hips that rise higher than the lid, a turned-up tail over a panel of plate, and a body that rides high between large hind wheels. Measured off a
// square side view and two three-quarter views of the casting. No badges.
import {base,blade,backlight,boxes,daylight,draw,lamp,lips,seams,windscreen} from './roadchevelle.js?v=2';
import {clubTools} from './roadclub.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const DEEP=[.006,.007,.008],INK=[.012,.013,.015];
export const FR=.910,LR=4.760;
const FACE=boxes([0,.930,.500,.735,-.050,.030,.016]),RUMP=boxes([0,.900,.640,.900,-.030,.030,.016]);
export const shapeR={
 ...base,front:FR,length:LR,fairing:.10,eye:.12,sidewall:[.020,.048],clearance:.050,
 shoulder:[.110,.080],sill:.330,
 shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((LR-d)/.30);return [.110-.060*e-.050*b,.080-.046*e-.036*b];},
 arches:[[.432,.012,0,1],[.500,.010,0,1]],
 body:[[0,.800,.786,.880],[.05,.836,.816,.902],[.18,.878,.850,.924],[.45,.918,.886,.950],[.91,.950,.920,.964],[1.35,.966,.946,.950],[1.70,.974,.966,.934],[1.95,.984,.990,.926],[2.35,1.004,1.018,.918],[2.75,1.034,1.050,.922],[3.10,1.070,1.092,.944],[3.45,1.098,1.134,.974],[3.90,1.112,1.152,.982],[4.25,1.106,1.128,.962],[4.52,1.090,1.100,.926],[4.70,1.074,1.080,.898],[LR,1.056,1.058,.880]],
 nose:[[.420,.130],[.470,.060],[.520,.034],[.600,.026],[.690,.020],[.740,.004],[.780,0]],
 tail:[[.430,.250],[.480,.170],[.560,.100],[.640,.062],[.760,.040],[.880,.022],[.960,0],[1.040,.004]],sweep:[.075,.045],
 relief(a,y,dir){return dir<0?FACE(a,y):RUMP(a,y);},
 roof:[[2.040,1.092],[2.160,1.196],[2.270,1.286],[2.360,1.336],[2.480,1.362],[2.640,1.374],[2.820,1.372],[3.020,1.350],[3.240,1.306],[3.460,1.254],[3.700,1.200],[3.920,1.156],[4.060,1.130]],pull:.070,
 cabin:{a:1.900,b:2.400,c:3.080,d:4.080,base:.780,roof:.580,door:2.980,quarter:3.200,crown:.030,round:.090,blend:.20,margin:[.920,.660],trim:.012,header:.055,solo:true,pillarless:true,frit:.90,taper:.18},
 bonnet(d,x,{yc,yh,f}){
  // the flat lid, a little higher than the wings, in front of the engine and beside it
  const on=smooth((d-.10)/.16)*(1-smooth((d-1.62)/.12));return yc+(yh-yc)*f*f+on*(.020*(1-smooth((x-.560)/.060))-.008*bump(x-.660,.05));
 },
 sideWidth(d,y,{w,top,axles}){
  const mid=smooth((d-1.30)/.40)*(1-smooth((d-3.00)/.45)),c=y-mix(.70,.80,unit((d-1)/2.6));
  return w-.010-.036*unit(c/.24)**1.6-.022*unit(-c/.34)-.022*mid*bump(y-.62,.20)+lips(axles,d,y,top-.03,.026,.110,0,.012);
 },
 hem:(d,open)=>Math.max(open,d<.60?mix(.430,.350,smooth(d/.55)):d<1.45?.350:d>4.05?mix(.390,.450,smooth((d-4.05)/.45)):.330),floor:d=>d<.60?.390:d>4.05?.440:.315,
 seat:2.66,trimming:['#17191b','#303239'],
};
const GLASS=[[2.255,1.036],[2.385,1.178,.05],[2.560,1.296,.08],[2.900,1.300],[2.985,1.268,.07],[3.030,1.130,.09],[2.930,1.060,.10],[2.600,1.038]];
// o: grille, lens; the blower and the wheels stay with the edition
export const partsR=(o={})=>draw((ctx,kit)=>{
 const {g,hero,close,hi,far,paint,PAINT,bonnet,side,pane,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille,seal,tint,grid}=kit,{rod,drum}=clubTools(kit).shop(ctx);
 const satin=C(.42,.1,.35),chrome=[steel,CHROME],ruby=[.74,.030,.022],n=hero?22:close?15:4;
 twin(()=>{
  // ---- the loop of plate under the edge of the lid: a dark middle with a bar across it, two lamps in each end, a deep bumper ----
  blob(prow,[[0,.506,.728],[.500,.508,.728],[.860,.514,.726],[.922,.530,.712]],...chrome,.004,{n:n+4,across:hi?5:2,r0:0,r1:.024});
  blob(prow,[[-.02,.560,.704],[.352,.562,.704],[.382,.572,.694]],DEEP,grille,.012,{n,across:hi?4:2,r0:0,r1:.018,rim:!hi?null:[.0080,...chrome,.018]});
  if(close){line(prow,[[0,.634],[.200,.634],[.374,.634]],.0110,...chrome,.022);for(let j=0;j<9;j++){const x=.036+j*.040;line(prow,[[x,.566],[x,.698]],.0032,[.30,.31,.33],METAL,.016);}}
  blob(prow,[[.424,.560,.704],[.440,.552,.710],[.850,.556,.708],[.874,.566,.698]],INK,satin,.010,{n,across:3,r0:.012,r1:.020});
  for(const x of [.532,.734])lamp(ctx,prow,x,.632,.070,.016,{ring:1.16,...o.lens&&{glass:o.lens}});
  blade(ctx,prow,[[-.02,.424,.538,.082],[.200,.424,.538,.082],[.480,.426,.538,.076],[.700,.430,.538,.064],[.830,.438,.536,.048],[.930,.450,.530,.026],[1.040,.468,.516,.006]],...chrome);
  if(hi)blob(side,[[.215,.560,.590],[.226,.552,.598],[.330,.552,.598],[.342,.560,.590]],[.95,.42,.05],LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.009]});
  // ---- the tail: a panel of plate with a long hollow in it under the lip, the lamps in that hollow, a deep rolled bumper ----
  blob(stern,[[0,.640,.900],[.500,.642,.900],[.840,.650,.898],[.896,.668,.884]],...chrome,.004,{n:n+4,across:hi?5:2,r0:0,r1:.024});
  blob(stern,[[-.02,.704,.850],[.780,.708,.850],[.812,.718,.840]],INK,satin,.012,{n,across:hi?4:2,r0:0,r1:.018,rim:!hi?null:[.0080,...chrome,.018]});
  blob(stern,[[.170,.742,.816],[.184,.736,.822],[.760,.738,.822],[.776,.744,.816]],ruby,LIGHT,.018,{n:close?14:6,across:3,r0:.010,r1:.012});
  if(close)for(let j=1;j<9;j++){const x=mix(.170,.776,j/9);line(stern,[[x,.738],[x,.820]],.0050,...chrome,.022);}
  blade(ctx,stern,[[-.02,.460,.640,.070],[.300,.460,.640,.070],[.600,.464,.638,.064],[.780,.474,.634,.052],[.880,.490,.626,.034],[.970,.512,.606,.014],[1.050,.534,.584,.004]],...chrome);
  // ---- the small window with its rounded rear end, and the five louvres in the sail behind it ----
  daylight(ctx,GLASS,{c:steel,m:CHROME,w:.0110});
  if(hi)for(let k=0;k<5;k++){const d=3.120+k*.082,y0=1.150+k*.010,y1=1.262-k*.010,at=(e,y,l)=>{const q=pane(e,y);return [q[0]+l,q[1],q[2]];};
   grid(g,range(close?4:2,t=>{const y=mix(y0,y1,t),e=d+.050*(1-t);return [[0,.002],[.014,.020],[.040,.012],[.052,.002]].map(([q,l])=>at(e+q,y,l+.003));}),paint,PAINT,true);
   grid(g,range(2,t=>{const y=mix(y0,y1,t),e=d+.050*(1-t);return [at(e+.052,y,.006),at(e+.076,y,.006)];}),DEEP,satin,true);}
  if(far)return;
  // ---- shut lines, handle, the pipes behind the front wheel ----
  if(hi)seams(ctx,[[1.985,.960],[1.955,.820],[1.945,.580],[1.955,.400],[1.985,.366],[3.000,.372],[3.030,.400],[3.062,.560],[3.070,.780],[3.060,1.020]],side);
  if(close)seams(ctx,[[.300,.690],[1.10,.700],[1.560,.690]],(x,y,l)=>bonnet(x,y-.10,l),.0036);
  blob(side,[[2.790,.930,.956],[2.800,.924,.962],[2.940,.924,.962],[2.950,.930,.956]],...chrome,.012,{n:7,across:2,r0:.009,r1:.009});
  if(hi)line(side,[[1.440,.352],[2.200,.342],[3.180,.342]],.0160,...chrome,.004);
  for(let k=0;k<(hi?4:2);k++){const d=1.780+k*(hi?.122:.300);rod([[.690,.400,d-.080],[.800,.290,d-.045],[.880,.220,d-.010],[.976,.196,d]],.045,...chrome,close?10:5);if(close)drum([.977,.196,d],'x',[[.036,.001],[.001,.001]],DEEP,satin,close?12:6);}
 });
 // the turned-up lip of the tail
 {const n=hero?20:close?12:hi?7:3,x1=.900,at=x=>{const h=.050*(1-.55*smooth((x-.760)/.140)),y=d=>bonnet(d,x)[1],z=bonnet(LR-.012,x)[2],e=dz(LR)-dz(LR-.012);return [[LR-.300,-.002],[LR-.170,h*.24],[LR-.060,h*.80],[LR-.012,h]].map(([d,l])=>[x,y(d)+l,bonnet(d,x)[2]]).concat([[x,y(LR-.012)+h-.006,z+e+.012],[x,y(LR-.012)-.070,z+e+.004]]);};
  twin(()=>{grid(g,range(n,t=>at(x1*t)),paint,PAINT);const p=at(x1),q=p.reduce((a,v)=>a.map((k,i)=>k+v[i]/p.length),[0,0,0]);grid(g,[p,p.map(()=>q)],paint,PAINT);});}
 windscreen(ctx,...chrome);backlight(ctx,{apron:8,t0:.16,t1:.84,u0:.84,u1:.74,r:.07,c:steel,m:CHROME});
 if(!far)g.box(0,.300,-.05,1.30,.05,2.0,INK,satin);
});
