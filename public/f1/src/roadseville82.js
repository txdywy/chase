// The saloon of 1982 with the bustle behind, a shell of its own: a flat bonnet that runs to an upright grille standing ahead of the lamps, a formal roof
// with a sharp header and a fast hind window, then a short level deck that breaks and falls in one straight slope to a low tail. Laid over a side
// photograph of the full-size car and photographs of three more; published dimensions. No scans, no marks.
import {parts26} from './road26f.js?v=4';
import {backlight,base,blade,boxes,daylight,dense,draw,mirror,seams,windscreen} from './roadchevelle.js?v=2';
import {lin} from './mesh.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const L=5.070,PROW=boxes([0,.440,.420,1.2,.040,.034,.020]);
// where the slope of the tail begins, and the line of the wing along the car
const LINE=[[.100,.822],[.940,.858],[1.700,.872],[2.700,.880],[3.600,.892],[4.050,.930],[4.400,.952],[4.560,.944],[4.660,.890],[4.800,.768],[4.930,.655],[5.010,.592]];
export const SHAPE={
 ...base,front:.940,length:L,fairing:.10,eye:.12,rake:0,crisp:.010,well:.60,
 shoulder:[.046,.040],sill:.200,shoulderAt:()=>[.046,.040],
 arches:[[.372,-.010,.01,.99],[.372,-.020,.01,.99]],
 body:[[0,.842,.808,.872],[.05,.862,.832,.888],[.20,.880,.850,.898],[.60,.902,.868,.904],[1.20,.932,.886,.906],[1.70,.958,.900,.906],[2.70,.965,.908,.906],[3.60,.972,.920,.906],[3.85,.985,.938,.906],[4.10,1.012,.966,.905],[4.35,1.026,.982,.903],[4.52,1.026,.982,.901],[4.60,1.006,.960,.900],[4.70,.936,.890,.898],[4.85,.806,.762,.894],[4.97,.700,.660,.888],[L,.620,.588,.874]],
 nose:[[.220,.120],[.300,.070],[.400,.050],[.560,.036],[.780,.030],[.840,.044]],tail:[[.220,.110],[.300,.050],[.400,.024],[.560,.010],[.620,0]],
 sweep:[.040,.040],relief(a,y,dir){return dir<0?PROW(a,y):0;},
 roof:[[1.700,1.040],[1.840,1.128],[2.000,1.228],[2.140,1.312],[2.230,1.356],[2.360,1.380],[2.700,1.392],[3.150,1.394],[3.500,1.388],[3.660,1.374],[3.750,1.338],[3.880,1.262],[4.040,1.170],[4.200,1.088],[4.290,1.044]],pull:.040,
 cabin:{a:1.640,b:2.180,c:3.690,d:4.230,base:.790,roof:.680,door:2.760,quarter:3.560,drop:.100,crown:.022,round:.070,blend:.18,margin:[.940,.900],trim:.012,header:.046,pillarless:true,frit:.92},
 columns:14,seat:2.460,trimming:['#c09a73','#a87d54',true],
 bonnet(d,x,{yc,yh,f}){ // a flat lid with a raised middle as wide as the grille; the deck behind has the same panel, a little sunk at its edges
  const on=1-smooth((d-1.52)/.10),back=smooth((d-4.24)/.10);
  return mix(yc,yh,unit(Math.abs(f))**3.2)+on*(.018*(1-smooth((x-.390)/.050))-.004*bump(x,.012))-back*.006*bump(x-.700,.014);
 },
 sideWidth(d,y,{w,t}){return w-.008-.012*unit((y-.640)/.24)**1.6+.010*bump(y-.600,.050)-.014*smooth((.560-y)/.05)-.026*smooth((.42-y)/.20);},
 hem:(d,o)=>Math.max(.192,o),floor:()=>.200,
};
export const WHEEL={count:10,width:.020,lip:.018,dish:.037,twist:0,wall:[.04,.012],cap:'#efbc54'};
const gold=lin('#f2be4f'),wine=lin('#81142a'),ink=lin('#101216'),ice=lin('#f4f3e6'),red=lin('#be2228'),amber=lin('#eea12b');
const parts=draw((ctx,kit)=>{
 const {g,G,close,hi,far,bonnet,side,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,RUBBER,steel,grid}=kit;
 const satin=C(.37,.08,.35),polish=C(.21,.78,.42),plate=C(.18,.95,.2),lens=C(.19,.1,.9),chrome=[steel,CHROME],A=SHAPE.front,Z=A+G.WB;
 const panel=(f,x,X,y,Y,c,m,l,r=.005)=>blob(f,[[x,y,Y],[X,y,Y]],c,m,l,{n:close?8:4,across:3,r0:r,r1:r});
 // the grille: tall fine flutes in a gold frame, a deeper bar over them; the thin line along the bonnet, the ornament
 panel(prow,-.388,.388,.430,.846,gold,polish,.010);panel(prow,-.366,.366,.450,.800,ink,satin,.016);
 if(hi)for(let i=1;i<8;i++)line(prow,[[-.362,.450+i*.0437],[0,.450+i*.0437],[.362,.450+i*.0437]],.005,gold,plate,.020);
 if(!far)line(bonnet,dense([[.085,0],[1.500,0]],.3),.008,...chrome,.006);
 if(hi){const y=bonnet(.14,0)[1];g.tube([[0,y-.004,dz(.14)],[0,y+.062,dz(.14)]],.008,.008,{sides:close?8:5,c:gold,m:polish});g.tube(range(close?16:8,t=>[.029*Math.sin(t*6.283),y+.090+.028*Math.cos(t*6.283),dz(.14)]),.005,.005,{sides:close?6:4,c:gold,m:polish});}
 twin(()=>{
  for(let j=0;j<15;j+=close?1:3){const x=.012+j*.0245;line(prow,[[x,.452],[x,.798]],close?.0085:.014,gold,polish,.024);}
  // two square lamps a side in one gold frame, the amber lamp under them
  panel(prow,.436,.866,.552,.806,gold,polish,.004);if(!far)panel(prow,.450,.852,.608,.794,ink,satin,.010);
  for(const x of [.462,.660]){if(hi)panel(prow,x,x+.180,.622,.782,...chrome,.014,.013);panel(prow,x+.010,x+.170,.632,.772,ice,LENS,.020,.012);if(close)for(let j=1;j<7;j++)line(prow,[[x+j*.0255,.644],[x+j*.0255,.760]],.0035,...chrome,.027);}
  if(hi)panel(prow,.456,.846,.560,.598,amber,lens,.010);
  // the bumpers: a level blade that turns the corner, a dark strip along it, two uprights in gold; the gold apron under it
  const sec=[[0,-.1],[.06,.72],[.30,1],[.70,1],[.94,.72],[1,-.1]];
  for(const [f,y0,y1,k] of [[prow,.318,.428,1],[stern,.330,.440,.86]]){
   blade(ctx,f,[[-.02,y0,y1,.088*k],[.420,y0,y1,.088*k],[.720,y0,y1,.084*k],[.850,y0,y1,.070*k],[.905,y0+.004,y1-.004,.034]],...chrome,sec);
   if(!far)line(f,hi?dense([[0,(y0+y1)/2],[.840,(y0+y1)/2]],.2):[[0,(y0+y1)/2],[.84,(y0+y1)/2]],.016,ink,RUBBER,.088*k);
   panel(f,0,.840,.222,y0+.014,gold,polish,.008);if(hi)panel(f,.290,.330,y0+.002,y1-.002,gold,polish,.091*k);
  }
  // gold along the sills between the wheels, two thin bright lines, one along the flank and one that follows the wing down the tail
  const fr=.440,rr=.440;
  for(const [p,q] of [[.090,A-fr],[A+fr,Z-rr],[Z+rr,4.960]]){const n=Math.max(1,Math.ceil((q-p)*(close?8:3)));
   grid(g,range(n,u=>{const e=mix(p,q,u);return [side(e,.208,.003),side(e,.330,.005)];}),gold,polish);
   if(hi)line(side,range(n,u=>[mix(p,q,u),.332]),.010,gold,plate,.010);if(hi)line(side,range(n,u=>[mix(p,q,u),.606]),.014,...chrome,.006);}
  if(!far)line(side,hi?dense(LINE,close?.16:.3):LINE,.012,...chrome,.006);
  // (the plated edges of the wheel openings)
  if(hi)for(const [c,[R,lift]] of [[A,SHAPE.arches[0]],[Z,SHAPE.arches[1]]]){const h=(c===A?G.rF:G.rR)+lift;line(side,range(close?22:12,t=>{const a=mix(.03,.97,t)*Math.PI;return [c-Math.cos(a)*(R+.012),Math.max(.336,h+Math.sin(a)*(R+.012))];}),.012,...chrome,.012);}
  // four doors, their handles
  if(hi){seams(ctx,[[1.800,.900],[1.770,.860],[1.760,.350]],side);seams(ctx,[[2.790,.905],[2.786,.600],[2.786,.350]],side);seams(ctx,[[3.740,.930],[3.700,.830],[3.560,.730],[3.440,.600],[3.390,.480],[3.370,.350]],side);
   for(const e of [2.560,3.480]){panel(side,e,e+.155,.792,.828,ink,satin,.005);panel(side,e+.005,e+.150,.806,.829,...chrome,.012);}}
  // the tail: long low lamps in gold frames, the lid of the boot from the deck down the slope
  panel(stern,.560,.838,.468,.568,gold,plate,.006);panel(stern,.574,.826,.478,.558,red,LIGHT,.012);if(hi)for(const x of [.658,.742])line(stern,[[x,.478],[x,.558]],.007,...chrome,.020);
  if(hi){line(bonnet,dense([[4.300,0],[4.300,.640],[4.340,.690],[5.000,.690],[5.040,.660]],.12),.0050,wine,satin,.004);for(const x of [.204,.246])line(bonnet,[[4.690,x],[4.930,x]],.006,wine,satin,.006);}
  // the glass: a narrow post between the doors, a fixed light behind the hind door, a sharp corner at the back
  daylight(ctx,[[1.900,.948],[2.275,1.262,.030],[2.800,1.276],[3.330,1.270,.030],[3.590,.955,.020],[2.800,.940]],{c:steel,m:CHROME,w:.0105});
  if(hi){const P=(d,y,l)=>{const q=ctx.pane(d,Math.min(y,ctx.rail(d)[1]-.003));return [q[0]+l,q[1],q[2]];};
   grid(g,range(close?5:3,v=>[-1,1].map(s=>P(mix(2.790,2.745,v)+s*.030,mix(.940,1.276,v),.0085))),ink,satin,true);for(const s of [-1,1])line(P,[[2.790+s*.032,.942],[2.745+s*.032,1.274]],.0065,...chrome,.0100);
   line(P,[[3.330,.952],[3.170,1.272]],.0095,...chrome,.0085);}
  if(hi)mirror(ctx,1.960,.920,1.000,.85);
  if(hi)g.tube([[.560,.250,dz(4.40)],[.560,.250,dz(4.98)]],.026,.026,{sides:close?9:5,c:steel,m:CHROME});
 });
 panel(stern,-.196,.196,.470,.572,wine,satin,.006);
 windscreen(ctx,...chrome);backlight(ctx,{t0:.09,t1:.88,u0:.84,u1:.86,r:.07,apron:4,rise:.008,c:steel,m:CHROME});
 if(!far)g.box(0,.196,-.05,1.40,.04,2.0,ink,satin);
});
export const seville=kit=>{const tools=parts26(kit);return ctx=>parts(ctx,kit,tools);};
