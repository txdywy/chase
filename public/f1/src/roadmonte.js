// The personal coupe of 1970, a shell of its own: the longest bonnet of its maker behind an upright square grille that stands forward of the lamps,
// one big round lamp a side in a painted panel, wings that swell and fade into the door, a hip that starts sharply behind it, a short roof that
// runs straight down over a broad post on to a level boot, tall thin lamps let through the ends of a deep hind bumper. Laid over square photographs
// of the full-size car and photographs of the castings. Drawn with the tools of roadchevelle.js. No scans, no marks.
import {coupeBay} from './road13.js?v=5';
import {base,backlight,blade,boxes,daylight,dense,draw,lamp,lips,mirror,seams,windscreen} from './roadchevelle.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
export const L=5.102,LID=1.690,EDGE=d=>mix(.560,.720,unit(d/1.6));
const PROW=boxes([0,.485,.500,1.2,.052,.030,.020]);
// where the hip starts: far forward under the window, further back lower down
const hip=(d,y)=>smooth((d-(3.000-.300*smooth((y-.660)/.24)))/.150);
export const SHAPE={
 ...base,front:.905,length:L,fairing:.11,eye:.10,rake:0,
 shoulder:[.120,.090],sill:.240,
 shoulderAt(d){const e=1-smooth(d/.32),b=1-smooth((L-d)/.34);return [.120-.056*e-.050*b,.090-.044*e-.040*b];},
 arches:[[.392,-.055,.02,.98],[.392,-.085,.03,.97]],
 body:[[0,.800,.812,.872],[.05,.824,.842,.894],[.16,.842,.862,.914],[.42,.862,.878,.932],[.90,.890,.896,.944],[1.40,.914,.908,.944],[1.75,.924,.914,.938],[2.30,.920,.914,.936],[2.75,.918,.922,.940],[3.05,.934,.944,.954],[3.40,.956,.966,.968],[3.80,.966,.968,.968],[4.20,.956,.954,.956],[4.60,.934,.930,.936],[4.90,.908,.902,.914],[5.04,.884,.880,.898],[L,.850,.848,.880]],
 nose:[[.290,.150],[.350,.085],[.430,.050],[.520,.040],[.600,.034],[.700,.022],[.770,.008],[.805,0],[.845,.004]],
 tail:[[.330,.140],[.390,.070],[.460,.028],[.600,.008],[.720,0],[.810,.004],[.850,.022]],
 sweep:[.060,.050],
 relief(a,y,dir){return dir<0?PROW(a,y):-.008*smooth((y-.700)/.02)*smooth((.800-y)/.02)*smooth((.80-a)/.03);},
 roof:[[1.840,.972],[1.980,1.086],[2.100,1.200],[2.200,1.268],[2.310,1.310],[2.500,1.332],[2.720,1.342],[2.950,1.338],[3.200,1.322],[3.420,1.294],[3.590,1.256],[3.740,1.204],[3.900,1.138],[4.060,1.068],[4.200,1.012],[4.300,.976]],pull:.055,
 cabin:{a:1.780,b:2.240,c:3.420,d:4.250,base:.785,roof:.610,door:3.010,quarter:3.330,drop:.110,crown:.028,round:.100,blend:.20,margin:[.930,.860],trim:.012,header:.052,pillarless:true,frit:.92},
 columns:14,seat:2.680,trimming:['#c9c6bc','#8f8c84'],
 bonnet(d,x,{yc,yh,f}){
  // a long lid whose middle stands up in a flat ridge, a hollow beside it, a round crest on each wing
  const on=1-smooth((d-LID+.03)/.09),w=mix(.330,.400,unit(d/1.6)),e=EDGE(d);
  return yc+(yh-yc)*f*f+on*(.016*(1-smooth((x-w)/.060))-.012*bump(x-e+.030,.050)+.010*(1-unit(x/.05))*smooth((d-.02)/.1))+.006*bump(x-.800,.055)*(1-smooth((d-1.8)/.4));
 },
 sideWidth(d,y,{w,top,axles}){
  // the front wing swells above the middle and fades out in the door; the hip stands proud from a sharp curved edge behind it
  const f=(1-smooth((d-1.15)/1.55)),h=hip(d,y)*(1-smooth((d-4.55)/.5)),c=mix(.700,.560,smooth((d-.9)/2.0));
  return w-.010-.026*(1-f)*(1-h)-.024*unit((y-.780)/.15)**1.7+.020*h-.016*smooth((c-y)/.05)*(1-smooth((c-.14-y)/.16))*(1-h)*(1-.5*f)-.050*smooth((.44-y)/.20)+lips(axles,d,y,top-.02,.014,.090,-.06,.030);
 },
 hem:(d,open)=>Math.max(open,d<.46?mix(.335,.262,smooth(d/.42)):d>4.42?mix(.262,.375,smooth((d-4.42)/.55)):.244),floor:d=>d<.46?.325:d>4.5?.365:.234,
};
// o: plate (the text of a plain number plate), hoops (a pale line on the tyres)
export const parts=(o={})=>draw((ctx,kit,tools)=>{
 const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,tint}=kit;
 const satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],coal=[.022,.023,.026],chrome=[steel,CHROME],ruby=[.74,.030,.022],amber=[.98,.30,.02],n=hero?20:close?14:6,shut=tint(paint,.14);
 twin(()=>{
  // the grille, a fine square mesh in a bright square frame that stands ahead of the rest of the face
  blob(prow,[[-.02,.556,.768],[.440,.556,.768],[.452,.562,.762]],coal,satin,.004,{n,across:4,r0:0,r1:.004,rim:[hi?.0130:.018,...chrome,.018]});
  if(hi)for(let j=0;j<(close?11:4);j++){const y=mix(.570,.754,j/(close?10:3));line(prow,range(close?5:2,t=>[t*.446,y]),close?.0032:.007,...chrome,.012);}
  if(hi)for(let j=0;j<(close?20:7);j++){const x=.012+j*.430/(close?19:6);line(prow,[[x,.558],[x,.766]],close?.0026:.006,...chrome,.011);}
  if(hi)blob(prow,[[-.02,.632,.698],[.012,.632,.698],[.018,.644,.688]],[.50,.03,.03],satin,.018,{n:3,across:3,r0:0,r1:.006,rim:[.004,...chrome,.022]});
  // one round lamp a side in a bright bezel with round corners, over a thin bright line
  if(hi)blob(prow,[[.542,.562,.786],[.552,.556,.792],[.768,.556,.792],[.778,.562,.786]],...chrome,.004,{n:hero?18:close?12:6,across:3,r0:.060,r1:.060});
  if(hi)blob(prow,[[.558,.574,.774],[.570,.568,.780],[.750,.568,.780],[.762,.574,.774]],[.10,.105,.11],METAL,.009,{n:hero?18:close?12:6,across:3,r0:.070,r1:.070});
  lamp(ctx,prow,.660,.674,.090,.010,{ring:1.08});
  if(hi)line(prow,[[.500,.532],[.700,.532],[.850,.532]],.0070,...chrome,.010);
  // the bumper, deep and level, two uprights on it, a round amber lamp let in under each headlamp
  blade(ctx,prow,[[-.02,.300,.512,.104],[.200,.300,.512,.102],[.440,.302,.512,.098],[.640,.304,.512,.088],[.800,.308,.512,.074],[.890,.314,.510,.054],[.960,.326,.506,.030],[1.010,.342,.498,.006]],...chrome);
  if(hi){const m=close?16:8;for(const [a,b,c,q,l] of [[.050,.040,...chrome,.096],[.040,.0005,amber,LENS,.092]])kit.grid(g,range(m,t=>[a,b].map(k=>prow(.640+k*Math.cos(t*2*Math.PI),.408+k*Math.sin(t*2*Math.PI),l))),c,q);}
  if(hi)blob(prow,[[-.02,.262,.296],[.560,.262,.296],[.600,.268,.290]],deep,grille,.004,{n:6,across:2,r0:0,r1:.012});
  // the tail: a deep bumper that climbs the corners, tall thin lamps let through its ends, a bright line above it
  blade(ctx,stern,[[-.02,.430,.668,.066],[.300,.430,.668,.066],[.620,.432,.668,.064],[.770,.436,.668,.054],[.800,.438,.668,.022],[.870,.444,.664,.022],[.950,.456,.656,.022],[1.000,.470,.644,.002]],...chrome);
  blob(stern,[[.776,.546,.790],[.784,.538,.800],[.846,.540,.798],[.854,.548,.788]],...chrome,.017,{n:close?6:3,across:close?7:3,r0:.012,r1:.012});
  blob(stern,[[.790,.562,.776],[.796,.556,.784],[.834,.557,.783],[.840,.563,.775]],ruby,LIGHT,.024,{n:close?5:3,across:close?7:3,r0:.006,r1:.006});
  if(hi){line(stern,[[0,.690],[.400,.690],[.790,.690]],.0080,...chrome,.006);line(stern,dense([[0,.756],[.680,.756]],.14),.0040,shut,seal,.004);
   blob(stern,[[-.02,.476,.588],[.150,.476,.588],[.160,.486,.578]],ink,satin,.068,{n:5,across:3,r0:0,r1:.008});
   blob(stern,[[.330,.548,.588],[.338,.542,.594],[.420,.542,.594],[.428,.548,.588]],[.82,.83,.84],LENS,.068,{n:4,across:2,r0:.006,r1:.006});}
  // the window: a raked front post, a level head, a short straight hind edge that leans a little back at its foot
  daylight(ctx,[[1.905,.934],[2.255,1.236,.05],[2.500,1.284],[2.900,1.290],[3.225,1.262,.035],[3.318,.996,.030],[3.306,.966,.02],[3.080,.944],[2.600,.932]],{c:steel,m:CHROME,w:.0120});
  if(far)return;
  line(bonnet,[...(hi?[[.110,0],[.110,.420],[.130,.520]]:[]),...range(close?12:4,t=>{const d=mix(.170,LID-.03,t);return [d,EDGE(d)+.012];}),[LID,.680],[LID+.004,0]],.0060,deep,seal,.004);
  if(hi)line(bonnet,dense([[4.330,0],[4.330,.660],[4.380,.700],[5.020,.660],[5.060,.600],[5.066,0]],.14),.0044,shut,seal,.004);
  if(hi)for(let j=0;j<(close?12:6);j++){const x=.030+j*(close?.050:.1);line(bonnet,[[1.730,x],[1.775,x]],.0080,deep,seal,.003);}
  if(hi)seams(ctx,[[1.830,.880],[1.782,.800],[1.752,.560],[1.752,.290],[1.780,.256],[2.990,.256],[3.022,.290],[3.030,.560],[3.034,.930]],side);
  blob(side,[[2.780,.846,.868],[2.794,.840,.874],[2.950,.840,.874],[2.964,.846,.868]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
  // side lamps at the ends and the bright strip along the foot, broken by the wheels
  const foot=[[[.340,.318],[.520,.300]],[[1.345,.284],[2.300,.280],[3.410,.284]],[[4.290,.330],[4.660,.350],[4.980,.372]]];
  if(hi)for(const p of foot)line(side,dense(p,close?.16:.4),.0110,...chrome,.006,true);
  if(hi)for(const [a,b,y,c] of [[.330,.470,.345,amber],[4.560,4.760,.386,ruby]])blob(side,[[a,y-.010,y+.010],[a+.008,y-.013,y+.013],[b-.008,y-.013,y+.013],[b,y-.010,y+.010]],c,LENS,.007,{n:6,across:2,r0:.004,r1:.004,rim:[.0045,...chrome,.010]});
  if(hi)mirror(ctx,2.070,.880,1.000,.85);
  if(hi){g.tube([[.560,.300,dz(4.40)],[.560,.300,dz(5.02)]],.032,.032,{sides:close?10:6,c:steel,m:CHROME});g.lathe([.560,.300,dz(5.021)],[[.026,0],[.0005,0]],{axis:'z',segs:8,c:deep,m:satin});}
 });
 windscreen(ctx,...chrome);backlight(ctx,{t0:.10,t1:.92,u0:.82,u1:.88,r:.08,apron:5,rise:.010,c:steel,m:CHROME});
 if(!far)g.box(0,.236,-.05,1.40,.04,2.0,ink,satin);
 if(!far&&o.hoops)for(const k of [0,1]){const R=k?G.rR:G.rF,x=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2;tools?.hoop?.(ctx,k,[[R-.024,.0010],[R-.026,.0060],[R-.040,.0060],[R-.042,.0010]],[.80,.80,.78],enamel);}
 if(hero&&o.plate)tools?.tag?.(ctx,.532,stern(0,.532,.072)[2],1,o.plate,[.012,.012,.013],[.86,.86,.84],.250,.078);
});
export const bayMonte=(kit,api)=>coupeBay(kit,api,{LID,EDGE,half:.560,high:.892,lip:9,D:.180,Y:-.050,start:.090,shelf:-.050});
