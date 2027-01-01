// The Audi R8 LMS of 2015 on, as it races in GT3: a six-sided net from lamp to lamp, wings cut open over the wheels, the dark blade behind each door
// that widens to the top, a tail that is one black band with two pipes in it, a plane hung from two necks. Drawn from the published dimensions and
// from views square on; no scans, no third-party meshes, no badges.
import {dress,shell,fit,flank,hemOf,curve,mix,unit,smooth,bump,DARK,HOLE} from './roadmid.js?v=1';

const R8={L:4.350,front:.960,wb:2.650},L=R8.L,clearGlass=[.92,.94,.97];
const fold=d=>.725+.012*unit((d-1.3)/1.8);
const roll=flank({c:curve([[.4,.600],[.96,.700],[1.6,.780],[2.6,.800],[3.6,.790],[4.3,.690]]),soft:()=>1.0,roll:.040,tuck:.035,add:(d,y)=>{const k=smooth((d-1.36)/.30)*(1-smooth((d-2.85)/.40)),f=fold(d);
 // one crease from lamp to blade, the door hollow under it, a second edge above the sill
 return -k*.044*smooth((f-y)/.035)*(1-smooth((f-y-.10)/.36))-k*.010*bump(y-.300,.035)-.030*smooth((d-2.62)/.10)*(1-smooth((d-3.02)/.14))*smooth((y-.330)/.06)*(1-smooth((y-.720)/.05));},lip:.020});
export const r8Shape=fit({...shell,front:R8.front,length:L,sill:.120,fairing:.080,crisp:.007,columns:18,fan:30,well:.56,clearance:.030,
 stations:hero=>hero?[2.60,2.68,2.76,2.90,3.00,3.08,3.16]:[2.66,2.84,3.04],
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-3.90)/.40),k=smooth((d-1.3)/.4)*(1-smooth((d-2.8)/.5));return [.150-.080*e-.060*k-.050*b,.100-.055*e-.045*k-.040*b];},arches:[[.358,.016,0,1],[.390,.016,0,1]],
 body:[[0,.550,.550,.660],[.05,.586,.584,.740],[.13,.626,.620,.822],[.26,.676,.676,.902],[.42,.726,.736,.956],[.60,.768,.782,.982],[.80,.802,.808,.990],[.96,.822,.818,.990],[1.20,.840,.820,.982],[1.50,.856,.834,.956],[1.90,.866,.850,.946],[2.40,.880,.866,.950],[2.80,.896,.886,.966],[3.20,.910,.910,.986],[3.61,.916,.916,.990],[3.90,.914,.906,.984],[4.10,.906,.892,.956],[4.25,.896,.882,.910],[4.350,.886,.872,.850]],
 nose:[[.132,.030],[.200,.050],[.300,.048],[.420,.020],[.500,0],[.545,.006]],tail:[[.170,.100],[.260,.060],[.400,.030],[.480,0],[.530,.030],[.640,.058],[.800,.072],[.850,.050],[.880,.040]],sweep:[.360,.200],
 roof:[[1.16,.940],[1.36,1.038],[1.56,1.140],[1.78,1.218],[2.00,1.258],[2.26,1.272],[2.56,1.256],[2.86,1.212],[3.16,1.140],[3.50,1.050],[3.80,.972],[3.96,.936]],
 cabin:{a:.980,b:1.680,c:2.820,d:4.020,base:.760,roof:.520,door:2.560,quarter:2.660,pillarless:true,closed:true,heel:.912,crown:.028,round:.08,pull:[.350,.110,0,0],blend:.14,margin:[.955,.70],trim:.012,header:.055,frit:.90,
  plan:d=>.030*smooth((1.35-d)/.3)+.050*smooth((d-2.6)/.6)+.130*smooth((d-3.15)/.70),
  outline:[[1.400,.846,.854],[1.520,.850,.944],[1.680,.856,1.040],[1.860,.862,1.118],[2.100,.870,1.160],[2.400,.880,1.162],[2.700,.892,1.136],[2.940,.900,1.080],[3.110,.906,1.006],[3.190,.910,.930]]},
 seat:2.180,dash:[.92,.16,.08],eye:.20,
 cuts:(d,y1,y0,hero)=>{const f=Math.max(y0+(y1-y0)*.3,Math.min(y1-(y1-y0)*.16,fold(d)+.004)),r=(a,b,n)=>Array.from({length:n},(_,i)=>mix(a,b,i/n));return [...r(y1,f,hero?4:2),...r(f,f-Math.min(.045,(f-y0)*.3),hero?2:1),...r(f-Math.min(.045,(f-y0)*.3),y0,hero?8:6),y0];},
 bonnet(d,x,{yc,yh,w}){
  if(d<1.7){const k=smooth((1.6-d)/.4)*smooth((d-.12)/.35),e=mix(.360,.620,unit((d-.1)/1.0));return mix(yc,yh,smooth((x-e)/.24))+k*(.010*bump(x-e+.03,.05)-.010*bump(x-e-.10,.06));}
  return mix(yc,yh,smooth((x-.640)/.200));},
 sideWidth:(d,y,o)=>roll(d,y,o),hem:hemOf(L,.122,.132,.210),floor:d=>d<.4?.130:d>3.7?mix(.120,.190,smooth((d-3.7)/.4)):.120,
},[.332,.330])(R8.wb);

// lip, sill, wing: the colours of those parts; blade: false where the panel behind the door is in the body's paint
export const r8=({lip,sill,wing,blade=true}={})=>dress(t=>{
 const {hi,close,far,prow,stern,nose,side,line,twin,joint,silver,satin,gloss,bonnet,ruby,LIGHT,chrome,LENS,paint,PAINT,g,range,black,CF,lay,oval,board,bars,back,kit,tint,shut,drum,rod,dz}=t,net=[[.16,.163,.17],kit.METAL],pit=[[.018,.019,.022],gloss],hue=(c,m)=>c?[kit.lin(c),m]:null,LIP=hue(lip,gloss)||CF,SILL=hue(sill,gloss)||CF,W=wing||[paint,PAINT];
 // ---- the net with its six sides, bright at the rim; a mouth at each corner with two planes across it ----
 lay(prow,[[-.480,.430],[-.370,.176],[.370,.176],[.480,.430]],[[-.480,.446],[-.390,.528],[.390,.528],[.480,.446]],HOLE,kit.grille,.013,{n:18,across:8,rim:[.0110,[.20,.205,.215],satin]});
 if(close)for(let j=0;j<7;j++){const y=.210+j*.044,w=(y<.44?mix(.375,.470,(y-.176)/.264):.470-(y-.44)*.9)-.012;line(prow,range(8,u=>[mix(-w,w,u),y]),.0036,...net,.021);}
 if(close)twin(()=>{for(let i=0;i<8;i++){const x=.030+i*.052;line(prow,[[x-.026,.190],[x+.012,.340],[x-.014,.510]].map(([a,y])=>[a,y]).filter(([a,y])=>a<(y<.44?mix(.36,.455,(y-.176)/.264):.40)),.0032,...net,.021);}});
 twin(()=>{lay(prow,[[.560,.186],[.740,.180],[.960,.190]],[[.640,.414],[.780,.436],[.985,.440]],HOLE,kit.grille,.011,{n:11,across:8,rim:[.0070,...black]});
  if(hi)for(const y of [.250,.335])board(prow,.880,1.130,[[y,.002],[y-.004,.050],[y-.012,.054],[y-.016,.002]],LIP,.10,hi?7:4);
  board(prow,0,1.14,[[.142,.002],[.132,.046],[.120,.066],[.106,.062],[.110,-.05]],LIP,.10,far?4:hi?22:10);
  // the lamps: a wedge that opens outward, a bent line of light along its foot
  // (past the corner of the bumper they run on along the wing)
  const eye=(x,y,l)=>x<=.655?nose(x,y,l):prow(x,y,l);
  lay(eye,[[.502,.502],[.655,.474],[.880,.484],[1.040,.546]],[[.506,.514],[.655,.556],[.880,.606],[1.050,.640]],...pit,.012,{n:22,across:8,rim:[.0060,...black]});
  if(hi){line(eye,[[.530,.508],[.660,.490],[.780,.490],[.900,.504],[1.000,.546],[1.020,.606]],.0090,clearGlass,LENS,.022,true);for(const [x,y] of [[.750,.540],[.860,.556]])oval(eye,x,y,.036,.026,.15,.018,[[1,.70,.004,...chrome],[.70,.0005,.006,clearGlass,LENS]]);}
  else line(eye,[[.540,.516],[.700,.512],[.880,.530],[1.000,.560]],.0150,clearGlass,LENS,.018);
  // air out through the lid, slats over the wheel
  lay(bonnet,[[.470,.230],[.640,.235],[.760,.275]],[[.455,.330],[.640,.395],[.800,.405]],HOLE,kit.grille,.008,{n:7,across:5,rim:[.0055,...black]});
  if(hi)for(let i=0;i<6;i++){const d=.780+i*.068;line(bonnet,[[d,.725],[d,.790],[d+.004,.850]],.0140,HOLE,satin,.004);}});
 if(!far){joint(bonnet,[[.110,0],[.125,.300],[.210,.450],[.540,.640],[.980,.715]],.0048);twin(()=>joint(side,[[.560,.560],[.640,.566]],.0040));}
 // ---- the door between two seams; the blade behind it; a dart of a duct low down ----
 joint(side,[[1.385,.830],[1.372,.700],[1.385,.300],[1.410,.196]],.0050);joint(side,[[2.735,.870],[2.690,.745],[2.500,.300],[2.420,.196],[1.410,.190]],.0050);
 twin(()=>{const lo=[[2.522,.322],[2.720,.346],[2.910,.396],[3.020,.500],[3.105,.640]],up=[[2.532,.342],[2.606,.540],[2.690,.738],[2.900,.754],[3.120,.756]];
  if(blade){lay(side,lo,up,...pit,.013,{n:14,across:11,rim:[.0060,...black]});if(hi)line(side,[[2.560,.400],[2.690,.440],[2.860,.500],[2.990,.580]],.0075,...CF,.020);}
  else if(!far)joint(side,[...lo,...[...up].reverse(),lo[0]],.0060);
  lay(side,[[2.840,.238],[2.960,.206],[3.080,.180]],[[2.850,.246],[2.960,.268],[3.090,.300]],HOLE,satin,.008,{n:5,across:4,rim:[.0055,...black]});
  if(hi){line(side,[[2.370,.760],[2.560,.770]],.0085,shut,kit.METAL,.005);line(side,[[1.440,.290],[2.000,.306],[2.500,.330]],.0045,tint(paint,.60),PAINT,.004);}
  board(side,1.360,3.240,[[.176,.002],[.160,.040],[.140,.056],[.120,.050],[.124,-.04]],SILL,.05);});
 // ---- glass: black round the doors, the dark panel behind them; a long pane over the engine ----
 t.hips(3.210);t.paneEdge(.0105,black);if(hi)twin(()=>line((d,y,l)=>{const p=t.pane(d,y);return [p[0]+l,p[1],p[2]];},[[2.640,.892],[2.690,1.128]],.030,...black,.005));
 t.patch([[2.690,.896],[2.950,.906],[3.170,.914]],[[2.730,1.124],[2.950,1.070],[3.176,.946]],...pit,.004,{n:8,across:5});
 back(.030,.800,v=>.700,[.026,.028,.034],LENS,.005,10);if(hi){const f=t.onBack();twin(()=>g.tube([f(0,.022,.006),f(.705,.026,.006),f(.705,.800,.006),f(0,.812,.006)],.0070,.0050,{sides:4,c:DARK,m:satin}));if(close)twin(()=>g.tube(range(6,u=>f(.470,mix(.04,.79,u),.008)),.0075,.0055,{sides:4,c:DARK,m:satin}));}
 // ---- the tail: lamps on the upper edge of one black band, two pipes in it, the great diffuser below, louvres at the corners ----
 twin(()=>{lay(stern,[[0,.502],[.500,.502],[.860,.520]],[[0,.690],[.500,.690],[.866,.700]],HOLE,kit.grille,.010,{n:18,across:7,rim:[.0065,...black]});
  lay(stern,[[.370,.722],[.520,.696],[.866,.704]],[[.380,.732],[.480,.812],[.866,.806]],...pit,.012,{n:12,across:6,rim:[.0060,...black]});
  line(stern,[[.420,.732],[.540,.712],[.700,.714],[.855,.722]],hi?.0140:.018,ruby,LIGHT,.028,true);line(stern,[[.480,.796],[.600,.794],[.720,.792],[.855,.788]],hi?.0140:.018,ruby,LIGHT,.028,true);if(close)for(const x of [.560,.640,.720,.800])line(stern,[[x-.012,.724],[x+.004,.780]],.0055,ruby,LIGHT,.028,true);
  line(stern,[[0,.486],[.300,.486],[.600,.488],[.870,.500]],.0085,...(lip?LIP:CF),.012);
  lay(stern,[[0,.176],[.420,.178],[.570,.184]],[[0,.360],[.420,.360],[.590,.340]],...pit,.012,{n:12,across:7,rim:[.0065,...black]});
  if(hi)for(let i=0;i<5;i++)line(stern,[[.690,.236+i*.048],[.840,.244+i*.048]],.0110,HOLE,satin,.006);
  board(stern,0,.880,[[.176,.002],[.164,.050],[.148,.062],[.132,.052],[.136,-.06]],lip?LIP:CF,.10);});
 if(!far)for(const s of [-1,1])drum([s*.300,.592,L-.036],'z',[[.0005,-.05],[.056,-.05],[.056,.026],[.047,.032],[.0005,-.02]],...silver,close?20:9);
 if(!far)for(const s of [-1,1])drum([s*.300,.592,L-.036],'z',[[.048,.026],[.0005,.028]],...black,close?18:8);
 t.fins([.14,.30,.46],{d0:3.92,d1:L-.030,y0:.150,y1:.340,lean:.05});
 // ---- the plane: hung from two necks that rise out of the deck and bend over its front edge ----
 t.blade({d:4.300,y:1.205,w:.960,ch:.330,lift:.036,th:.030,c:W,tips:[W,-.155,.075,.345]});
 twin(()=>{if(far){rod([[.480,.900,3.940],[.480,1.240,4.140]],.034,...W,4);return;}
  g.plateX(.480,[[3.900,.885],[4.060,.885],[4.072,1.060],[4.120,1.190],[4.190,1.262],[4.300,1.272],[4.290,1.306],[4.170,1.306],[4.080,1.254],[4.010,1.120]].map(([d,y])=>[dz(d),y]),.034,...W);});
 // ---- mirrors on two struts ----
 t.mirrorAt([1.620,1.010,.930],[1.560,.850,.800],{w:.180,h:.066,r:.016,long:.110,e:3.2,foot:black});
 if(far)return;t.cowl(.016);t.under([],3.70);t.wipe();
},true);
