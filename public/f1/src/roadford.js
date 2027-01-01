// Two Fords of the rally forest for the id series, each on a body of its own: the first Escort with its bubble arches, and the RS200.
import {sheets} from './roadconv-kit.js?v=2';
import {bench,CLEAR,CAB,unit,smooth,mix,bump} from './roadbench.js?v=1';
import {lin} from './mesh.js?v=5';
const CUTS=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.09,.20,.33,.48,.64,.82,1]];
const lean={...CLEAR,cuts:CUTS,columns:14,fan:28};

// ---- Escort of 1970: an upright little saloon, short nose, a waist that hops over the rear wheel, a dog-bone of a face with two lamps in its ends ----
export const ESC={...lean,length:3.920,front:.570,sill:.240,shoulder:[.070,.055],sidewall:[.012,.010],clearance:.034,crisp:.012,
 shoulderAt(d){const h=smooth((d-2.30)/.45)*smooth((3.92-d)/.35),e=1-smooth(d/.22),z=1-smooth((3.92-d)/.20);return [.070+.040*h-.030*e-.020*z,.055+.040*h-.024*e-.016*z];},
 body:[[0,.735,.722,.704],[.04,.768,.750,.738],[.14,.812,.784,.754],[.30,.846,.808,.756],[.57,.878,.834,.764],[.90,.906,.856,.766],[1.15,.926,.872,.764],[1.50,.930,.886,.762],[2.00,.934,.892,.764],[2.40,.944,.898,.772],[2.75,.952,.908,.784],[3.00,.954,.912,.790],[3.30,.944,.902,.782],[3.60,.918,.882,.764],[3.80,.890,.860,.738],[3.920,.866,.834,.700]],
 nose:[[.300,.034],[.340,.014],[.420,.012],[.560,.004],[.650,0],[.700,.006],[.722,.018]],
 tail:[[.350,.110],[.400,.056],[.480,.016],[.600,.002],[.700,0],[.800,.014],[.866,.040]],
 sweep:[.040,.100],pull:.040,
 roof:[[1.26,1.018],[1.38,1.126],[1.50,1.226],[1.62,1.292],[1.76,1.322],[2.00,1.334],[2.30,1.334],[2.56,1.322],[2.74,1.290],[2.88,1.212],[3.02,1.106],[3.14,1.022]],
 cabin:{...CAB,a:1.150,b:1.660,c:2.700,d:3.260,base:.665,roof:.550,door:2.215,quarter:2.940,crown:.022,round:.050,blend:.22,margin:[.930,.905],trim:.018,frit:.88,
  outline:[[1.390,.918,.918],[1.420,.918,.980],[1.520,.919,1.106],[1.620,.920,1.204],[1.720,.921,1.252],[1.860,.922,1.266],[2.180,.924,1.268],[2.440,.926,1.256],[2.580,.927,1.226],[2.700,.929,1.156],[2.820,.932,1.054],[2.900,.940,.990],[2.940,.956,.960]]},
 seat:2.00,rhd:true,trimming:['#1a1c1c','#2f3030'],
 bonnet(d,x,{yc,yh,t,f}){return yc+(yh-yc)*f*f+.006*smooth((d-.05)/.15)*(1-smooth((d-1.06)/.06))*(1-smooth((x-.52)/.04));},
 sideWidth(d,y,{w,t,axles,top}){let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)*(k&&d<a?.86:1),Math.max(0,y-r))-r;o=Math.max(o,.066*smooth((.185-q)/.080)*mix(.66,1,smooth((q+.03)/.10))*smooth((top+.04-y)/.09));});
  const c=y-mix(.705,.735,unit(d/3.9));return w+.004*Math.sin(Math.PI*Math.min(1,t*1.1))-.030*t**2.4+(c>0?.006*Math.exp(-c/.03):.006*bump(c,.05))+o;},
 hem:(d,open)=>Math.max(open,d<.26?.300:d>3.35?mix(.240,.350,smooth((d-3.38)/.35)):.240),floor:d=>d<.26?.290:d>3.3?mix(.240,.340,smooth((d-3.3)/.4)):.240,
};
// lamps: colour of the four long-range lamps' cases; grille: the bars in the car's colour or black; plate: words on it
export const escort=({pod='#8f9295',plate,badge}={})=>(ctx,kit)=>{
 const b=bench(ctx,kit),lay=sheets(ctx,kit),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,twin,blob,dz,hi,close,hero,far,line}=ctx,{LENS,LIGHT,CHROME,METAL,steel,range,grid,seal}=kit,K=b.ink,Q=b.satin,D=b.dense,P=lin(pod),z0=y=>front(.3,y,0)[2]-dz(0);
 twin(()=>{
  // The dog-bone: round ends about the lamps, a narrower grille between them, a bright line round it all.
  const bone=[[-.02,.548,.676],[.270,.548,.676],[.360,.530,.694],[.440,.500,.716],[.540,.490,.724],[.620,.514,.706],[.655,.570,.652]];
  blob(prow,bone,paint.map(v=>v*.55),PAINT,.004,{n:26,across:5,r0:0,r1:.020,rim:[.0085,steel,CHROME,.008]});
  if(hi)for(let j=0;j<(close?6:3);j++){const y=close?.562+j*.0195:.572+j*.036;line(front,[[0,y],[.340,y]],.0085,K,Q,.007);}
  const l=(x,y,r,o,q={})=>{const s=b.turned([x,y,dz(o)],[0,.02,-1]),n=close?(hero?30:20):hi?10:7;
   b.spin(g,s,q.pod?[[r*.62,-.110],[r*.96,-.078],[r*1.10,-.020],[r*1.10,.006],[r,.012]]:[[r*1.12,-.05],[r*1.12,.004],[r*1.02,.014]],n,q.pod?P:steel,q.pod?METAL:CHROME);b.spin(g,s,[[r,.006],[r*.70,.020],[r*.35,.028],[.0005,.030]],n,[.82,.83,.82],LENS);};
  l(.520,.606,.082,z0(.606)+.012);
  // Four long-range lamps: a big one over a small one on each side of the middle.
  l(.250,.590,.108,-.105,{pod:1});l(.262,.395,.078,-.090,{pod:1});if(!far){b.rod([[.255,.470,-.040],[.255,.440,.060]],.018,P,METAL);b.rod([[.150,.350,-.020],[.520,.350,.020]],.013,K,Q);}
  // Quarter bumpers, orange lamps above them.
  const bar=(f,u0,u1,y,k)=>grid(g,range(hero?14:close?8:3,t=>{const u=mix(u0,u1,t),e=smooth(t/.12)*smooth((1-t)/.10);return [[.036,.004],[.028,.030],[0,.042],[-.026,.030],[-.034,.004]].map(([v,q])=>f(u,y+v*(.6+.4*e),q*(.35+.65*e)));}),steel,CHROME,k);
  bar(prow,.420,.890,.392);bar(stern,.420,1.010,.500,true);
  if(hi)lay(prow,[[.560,.438],[.690,.440]],[[.560,.470],[.690,.472]],b.amber,LENS,.008,{n:4,across:2,rim:[.004,steel,CHROME]});
  // The bubble arches: a rolled edge, screws along the foot.
  if(!far)for(const [a,r] of ctx.axles){line(side,range(close?22:8,t=>{const th=Math.PI*mix(.03,.97,t),R=r+.188;return [a-Math.cos(th)*R,r+Math.sin(th)*R];}),.0042,b.shut,seal,.002);}
  b.seam(side,[[1.160,.880],[1.150,.760],[1.150,.330],[1.180,.290],[2.160,.290],[2.205,.330],[2.215,.600],[2.215,.905]]);
  if(!far){lay(side,[[2.040,.796],[2.160,.796]],[[2.040,.818],[2.160,.822]],steel,CHROME,.012,{n:4,across:2});
   if(hi)line(side,D([[1.420,.914],[2.900,.926]],.12),.0080,steel,CHROME,.006,true);}
  b.mirror([.880,.985,1.440],.130,.066,[.705,.920,1.470],{c:P,m:METAL});
  // Tail: a flat lamp each side, amber outboard of red, a white square inboard.
  lay(stern,[[.400,.610],[.720,.614]],[[.400,.710],[.720,.710]],K,b.gloss,.004,{n:7,across:3,rim:[.0075,steel,CHROME]});
  for(const [x0,x1,c,m] of [[.410,.470,[.74,.75,.76],LENS],[.476,.620,b.ruby,LIGHT],[.626,.710,b.amber,LENS]])lay(stern,[[x0,.622],[x1,.624]],[[x0,.700],[x1,.700]],c,m,.011,{n:4,across:2});
  if(far)return;
  b.seam(bonnet,D([[.050,0],[.054,.500],[.090,.560],[.60,.620],[1.060,.640],[1.090,.600],[1.092,0]],.12));
  if(hi){for(const x of [.500])b.stud(g,(u,v,q)=>bonnet(.170+u,x+v,q),0,0,.018,K,Q,8);if(close)for(let j=0;j<10;j++)line(bonnet,[[1.120,.060+j*.050],[1.150,.060+j*.050]],.012,K,Q,.003);}
  b.seam(bonnet,D([[3.280,0],[3.280,.580],[3.320,.620],[3.700,.600],[3.840,.570]],.12));b.seam(stern,D([[0,.560],[.380,.560],[.390,.800]],.08));
 });
 b.wipers(1.140,.56);if(!far)b.tip(.400,.310,3.930,.034);b.tray(3.10,3.80,.250,.350,.55);
 if(plate&&!far)b.plate(.640,plate,'#17181b','#e9ebee',{w:.330,h:.095,out:.010});
 if(badge&&hi)b.plate(.480,badge,'#e9ebee','#17181b',{w:.300,h:.075,out:.010});
 void rear;
};

// ---- RS200: a short round-eyed nose on tall wheels, a screen from the family saloon, a roof that ends in a two-mouthed scoop, buttresses down to a high arched tail ----
export const RS2={...lean,length:3.880,front:.640,sill:.180,shoulder:[.110,.085],sidewall:[.014,.014],clearance:.042,crisp:.010,eye:.17,
 shoulderAt(d){const m=smooth((d-1.05)/.35)*(1-smooth((d-2.45)/.45)),e=1-smooth(d/.26),z=1-smooth((3.88-d)/.24);return [mix(.130,.060,m)-.060*e-.050*z,mix(.110,.046,m)-.060*e-.036*z];},
 body:[[0,.540,.545,.750],[.05,.590,.602,.812],[.12,.636,.652,.852],[.25,.700,.706,.884],[.40,.766,.748,.900],[.64,.828,.782,.906],[.90,.862,.786,.890],[1.10,.878,.780,.876],[1.35,.880,.768,.868],[1.70,.860,.766,.868],[2.20,.862,.784,.874],[2.60,.880,.808,.888],[2.95,.900,.846,.908],[3.19,.914,.870,.914],[3.45,.924,.886,.906],[3.68,.924,.892,.882],[3.80,.914,.884,.850],[3.880,.900,.868,.800]],
 nose:[[.185,.030],[.230,.006],[.360,0],[.440,.006],[.500,.022],[.545,.050]],
 tail:[[.280,.090],[.330,.050],[.430,.014],[.560,0],[.700,.004],[.800,.012],[.900,.030]],
 sweep:[.110,.110],pull:.080,
 roof:[[1.20,.944],[1.34,1.030],[1.48,1.116],[1.62,1.182],[1.76,1.206],[2.00,1.212],[2.26,1.208],[2.50,1.186],[2.76,1.132],[3.05,1.052],[3.34,.978],[3.54,.936]],
 cabin:{...CAB,a:1.060,b:1.660,c:2.340,d:3.660,base:.715,roof:.560,door:2.240,quarter:2.340,crown:.026,round:.060,blend:.20,margin:[.935,.740],trim:.018,pillarless:true,frit:.90,
  outline:[[1.250,.716,.716],[1.290,.717,.756],[1.440,.722,.868],[1.580,.727,.966],[1.700,.732,1.032],[1.820,.736,1.062],[2.000,.742,1.070],[2.220,.750,1.072],[2.290,.753,1.062],[2.325,.755,1.024],[2.340,.757,.764]]},
 seat:1.86,trimming:['#e07b24','#6a3512',true],
 bonnet(d,x,{yc,yh,t}){return mix(yc,yh,smooth((t-.36)/.60));},
 sideWidth(d,y,{w,t,top,axles}){let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r-.030;o=Math.max(o,(k?.040:.036)*smooth((.170-q)/.150)*smooth((top+.02-y)/.12));o+=.006*bump(q-.014,.016)*smooth((y-.18)/.1);});
  const m=smooth((d-1.05)/.12)*(1-smooth((d-2.70)/.12));return w-.026*t**2.4-.018*m*bump(t-.35,.22)+.026*m*smooth((.300-y)/.030)+o;},
 hem:(d,open)=>Math.max(open,d>3.55?mix(.210,.280,smooth((d-3.55)/.25)):.180),floor:d=>d>3.4?mix(.180,.270,smooth((d-3.4)/.4)):.180,
};
export const rs200=({glass}={})=>(ctx,kit)=>{
 const b=bench(ctx,kit),lay=sheets(ctx,kit),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,nose,twin,blob,dz,hi,close,hero,far,line,screen,pane}=ctx,{LENS,LIGHT,CHROME,METAL,steel,grille,range,grid,seal}=kit,K=b.ink,Q=b.satin,D=b.dense;
 // a sheet on the side of the cabin
 const flank=(rows,c,m,l=.004)=>grid(g,rows.map(([d,y0,y1])=>range(close?4:1,t=>{const q=pane(d,mix(y0,y1,t));return [q[0]+l,q[1],q[2]];})),c,m,true);
 twin(()=>{
  // Two lamps on each side set back in one black slot under the lid; below, a wide mouth with a round lamp at either end, a deep bumper.
  lay(nose,[[.300,.556],[.560,.554],[.770,.566]],[[.310,.654],[.560,.662],[.780,.652]],K,Q,.004,{n:12,across:4,rim:[.008,b.soft,PAINT]});
  for(const [x,y,r] of [[.400,.606,.048],[.545,.608,.052],[.690,.606,.044]]){const n=close?(hero?28:18):hi?10:6,p=nose(x,y,.010),at=b.turned([x,y,p[2]],[.10,.10,-1]);b.spin(g,at,[[r*1.10,-.03],[r*1.08,.004],[r,.010]],n,steel,CHROME);b.spin(g,at,[[r,.004],[r*.6,.016],[.0005,.022]],n,[.84,.85,.84],LENS);}
  lay(front,[[0,.296],[.480,.296],[.560,.320]],[[0,.424],[.480,.424],[.570,.404]],b.deep,grille,.006,{n:12,across:4,rim:[.008,b.soft,PAINT]});
  if(hi)for(const y of [.330,.360,.392])line(front,[[0,y],[.480,y]],.0060,[.06,.062,.068],Q,.012);
  b.ring(front,.500,.362,.050,.014,[[.84,1.05,0,steel,CHROME],[.0005,.86,.005,[.84,.85,.84],LENS]]);
  lay(prow,[[.640,.330],[.820,.332]],[[.640,.372],[.820,.374]],b.amber,LENS,.007,{n:5,across:2,rim:[.004,K,seal]});
  b.ledge(prow,1.04,[[.214,.002],[.204,.020],[.176,.030],[.158,.024],[.162,-.04]],K,Q);
  // The lid's two long nostrils, black to the foot of the screen.
  if(!far){lay(bonnet,[[.330,.110],[.420,.100]],[[.345,.420],[.440,.440]],b.deep,grille,.005,{n:4,across:4,rim:[.006,b.soft,PAINT]});
   lay(bonnet,[[.900,.080],[1.060,.080]],[[.900,.560],[1.070,.600]],K,Q,.004,{n:3,across:6});if(hi)for(let j=0;j<3;j++)grid(g,[[.925+j*.046,.004],[.945+j*.046,.020],[.962+j*.046,.006]].map(([d,l])=>range(3,u=>bonnet(d,mix(.10,.54,u),l))),[.05,.052,.058],Q);
   b.seam(bonnet,D([[.180,0],[.200,.460],[.300,.600],[.60,.660],[.98,.690]],.1));}
  // Door: its glass in a black frame; behind it the dark slot that feeds the engine, then the painted buttress.
  b.seam(side,[[1.190,.770],[1.120,.690],[1.090,.560],[1.090,.300],[2.360,.300],[2.400,.420],[2.410,.780]]);
  if(hi)blob(side,[[2.180,.690,.716],[2.320,.690,.718]],K,Q,.005,{n:6,across:2,r0:.010,r1:.010});
  flank([[2.370,.790,1.066],[2.420,.792,1.082],[2.500,.796,1.054],[2.560,.798,.960],[2.590,.800,.880]],K,Q,.004);
  if(hi)for(const y of [.86,.93,1.00])flank([[2.385,y,y+.012],[2.520-(y-.86)*.3,y,y+.012]],[.055,.057,.062],Q,.012);
  if(close)line(side,D([[1.150,.292],[2.740,.292]],.12),.0060,b.shut,seal,.004);
  b.mirror([.900,.880,1.380],.140,.052,[.740,.800,1.420]);
  // Tail lamps on the corner, a mesh between them, the bumper cut up in the middle over two pipes.
  lay(stern,[[.500,.560],[.780,.560],[.960,.580]],[[.500,.706],[.780,.710],[.960,.700]],K,b.gloss,.006,{n:12,across:4,rim:[.007,b.soft,PAINT]});
  lay(stern,[[.515,.574],[.760,.574]],[[.515,.694],[.760,.696]],b.ruby,LIGHT,.012,{n:6,across:3});lay(stern,[[.772,.576],[.945,.594]],[[.772,.696],[.945,.688]],b.amber,LENS,.012,{n:5,across:3});
  if(far)return;
  lay(rear,[[0,.500],[.460,.500]],[[0,.706],[.460,.706]],b.deep,grille,.006,{n:8,across:5,rim:[.007,b.soft,PAINT]});if(hi)for(let j=0;j<(close?6:3);j++)line(rear,[[0,.526+j*.030*(close?1:2)],[.446,.526+j*.030*(close?1:2)]],.0075,[.07,.072,.078],Q,.014);
  b.seam(stern,[[0,.462],[1.02,.466]],.0044);lay(rear,[[0,.284],[.360,.284]],[[0,.372],[.300,.372]],K,Q,.010,{n:8,across:3});
  b.tip(.110,.330,3.890,.040);
  // Louvres across the glass that covers the engine.
  if(hi)for(let j=0;j<6;j++){const t=.20+j*.115;grid(g,[[t,.003],[t+.012,.022],[t+.052,.018],[t+.060,.004]].map(([v,l])=>range(hero?7:3,u=>{const p=screen(2,Math.min(.98,v),mix(.10,.66,u));return [p[0],p[1]+l,p[2]];})),glass?lin(glass).map(v=>v*.55):K,glass?LENS:Q);}
 });
 b.wipers(1.080,.60);b.tray(3.20,3.80,.190,.270,.60);
 // The scoop on the roof: a hump with two black mouths that look forward.
 g.loft([[2.250,.760,1.150,1.250],[2.300,.830,1.140,1.292],[2.440,.850,1.120,1.306],[2.620,.820,1.080,1.284],[2.780,.760,1.040,1.222],[2.900,.680,1.000,1.140]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4.4})),{seg:hero?24:close?16:8,sub:close?2:1,c:paint,m:PAINT});
 twin(()=>g.plateZ(dz(2.246),[[.040,1.198],[.352,1.196],[.340,1.262],[.050,1.272]],.012,K,grille));
 // The tail: a blade arched from flank to flank, held by two fins that grow out of the hips.
 twin(()=>g.plateX(.735,[[2.980,.850],[3.300,.905],[3.560,1.000],[3.680,1.078],[3.830,1.086],[3.880,1.060],[3.876,.900],[3.700,.880],[3.300,.862]].map(([d,v])=>[dz(d),v]),.050,paint,PAINT));
 grid(g,range(far?4:hero?24:close?14:6,t=>{const x=mix(-.752,.752,t),a=Math.abs(x)/.752,y=1.128-.050*a*a;return [[3.470,y-.052],[3.500,y-.030],[3.640,y],[3.800,y+.012],[3.884,y+.004],[3.890,y-.018],[3.800,y-.030],[3.600,y-.050],[3.470,y-.052]].map(([d,v])=>[x,v,dz(d)]);}),paint,PAINT,true);
 void METAL;
};
