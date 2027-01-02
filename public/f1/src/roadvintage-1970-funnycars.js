// The 1970 original enamel Snake and Mongoose (not the later Signature/RLC
// castings). Independently measured Plymouth shells, sticker-sheet graphics,
// cap redlines, cast zinc motor/base and the original black hinged body prop.
import{clubTools}from'./roadclub.js?v=5';
import{parts26}from'./road26f.js?v=4';
import{square}from'./muscle-lines.js?v=1';
import{STRIDE,lin}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
const SNAKE='vintage-6409-hk-yellow',GOOSE='vintage-6410-hk-red';
const unit=t=>Math.max(0,Math.min(1,t)),sm=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,B=(a,r)=>Math.exp(-((a/r)**2));
const cream=lin('#e9e0b5'),blue=lin('#486b99'),pale=lin('#e9ebc9'),red=lin('#d9472c'),ink=lin('#202322'),zinc=lin('#c4c7c0'),window=lin('#83afb9');
const common={thin:true,eliteCompactLOD:true,front:.80,eye:.16,central:true,ownDoors:true,fairing:.06,crisp:.012,clearance:.025,fan:24,columns:14,sill:.245,flare:[0,.5,.64],shoulder:[.069,.047],sidewall:[.004,.004],arches:[[.297,.008,0,1],[.358,.012,0,1]],cuts:[[0,.04,.10,.16,.24,.35,.46,.58,.70,.82,.92,1],[0,.12,.25,.40,.56,.72,.87,1]],trimming:['#202322','#343635'],floor:()=>.245,hem:(d,h)=>Math.max(h,.245),sideWidth(d,y,{w,t,top,axles}){let flare=0;for(const[a,r]of axles)flare=Math.max(flare,.016*sm((.16-(Math.hypot(d-a,Math.max(0,y-r))-r))/.13)*sm((top+.006-y)/.07));return w-.020*t*t-.028*sm((.46-y)/.25)+flare;},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.010*B(d-.86,.75)*B(x,.42);}};
const cab=(a,b,c,d,base,roof,door,quarter)=>({a,b,c,d,base,roof,door,quarter,solo:true,pillarless:true,sideOpen:true,glassTint:'#83afb9',trim:.012,crown:.020,round:.025,blend:.20,margin:[.92,.73],drop:.12,pull:[.10,.04,-.035,-.055]});
const snake=square({...common,length:4.72,body:[
 [0,.700,.694,.831],[.075,.733,.726,.881],[.22,.747,.752,.920],[.48,.758,.764,.928],[.80,.776,.781,.932],[1.10,.785,.796,.934],[1.42,.781,.796,.918],[1.70,.779,.795,.891],[1.98,.777,.798,.895],[2.28,.783,.808,.899],[2.64,.800,.819,.910],[2.94,.817,.830,.920],[3.25,.836,.852,.930],[3.55,.850,.864,.944],[3.85,.844,.855,.943],[4.12,.826,.838,.927],[4.42,.805,.809,.898],[4.72,.777,.780,.864]],
 nose:[[.245,.07],[.345,.018],[.455,.012],[.56,.012],[.66,.025],[.735,.065]],tail:[[.26,.07],[.37,.019],[.49,.003],[.64,.012],[.78,.042]],sweep:[.055,.046],
 roof:[[1.68,.83],[1.80,.94],[1.98,1.075],[2.18,1.235],[2.36,1.288],[2.62,1.302],[2.86,1.29],[3.05,1.26],[3.26,1.178],[3.48,1.067],[3.70,.925],[3.76,.853]],
 cabin:cab(1.62,2.18,3.07,3.77,.735,.565,2.94,3.23),seat:2.87}, {face:[[0,.93,.435,.655,-.027]],nose:[.741,.741,.895],tail:[.80,.80,.895],run:.56,back:.55,lip:.011});
const mongoose=square({...common,length:4.63,front:.77,arches:[[.297,.008,0,1],[.354,.012,0,1]],body:[
 [0,.685,.675,.795],[.065,.718,.712,.859],[.20,.741,.746,.908],[.48,.762,.773,.914],[.77,.775,.791,.920],[1.07,.776,.792,.923],[1.40,.774,.795,.921],[1.69,.771,.794,.907],[2.01,.778,.794,.916],[2.30,.790,.808,.925],[2.60,.803,.823,.930],[2.90,.819,.841,.935],[3.22,.835,.853,.938],[3.50,.845,.858,.939],[3.78,.839,.850,.925],[4.06,.813,.824,.902],[4.34,.779,.797,.872],[4.63,.753,.762,.820]],
 nose:[[.245,.075],[.35,.019],[.47,.007],[.56,.014],[.66,.030],[.74,.07]],tail:[[.255,.084],[.36,.022],[.49,0],[.61,.014],[.72,.036]],sweep:[.059,.056],
 roof:[[1.62,.82],[1.76,.96],[1.98,1.12],[2.17,1.245],[2.39,1.29],[2.66,1.292],[2.91,1.259],[3.14,1.194],[3.42,1.067],[3.69,.934],[3.88,.843]],
 cabin:cab(1.61,2.17,2.91,3.89,.743,.55,2.92,3.18),seat:2.83}, {face:[[0,.89,.435,.650,-.032]],nose:[.725,.725,.880],tail:[.764,.771,.855],run:.54,back:.54,lip:.013});
const wheels={count:5,twist:0,width:.039,lip:.027,dish:.026,bright:true,polished:true,hub:true,taper:[.62,.95,1.46,2.05],tone:'#c7c9c1',cap:'#d8d9d0',front:{count:5,twist:0,width:.030,lip:.022,dish:.016,bright:true,polished:true,hub:true,taper:[.62,.95,1.46,2.05],tone:'#c7c9c1',cap:'#d8d9d0'}};
const ANG=.53,AOPEN=.85;
const pin=S=>[.365,S.length-.16],rt=(y,z,a)=>[Math.cos(a)*y-Math.sin(a)*z,Math.sin(a)*y+Math.cos(a)*z];
// On the physical toy this black plastic A-frame pivots on a pin at the
// front base. When opened it props exactly against the underside of the nose;
// in the closed position its arms fold backward along the die-cast base.
export function propGeometry(S){const [py,pz]=pin(S),[ry,rz]=rt(.49-py,.18-pz,ANG),baseY=.335,baseD=.595,dy=ry+py-baseY,dd=rz+pz-baseD;return{y:baseY,d:baseD,span:Math.hypot(dy,dd),ratio:Math.atan2(dy,dd)/(AOPEN*2),topY:ry+py,topD:rz+pz};}
function chassis(ctx,kit){const{g,G,S,hero,close,hi,far,dz}=ctx,{box,rod,drum}=clubTools(kit).shop(ctx),{C,METAL,grid,range,pair}=kit,mat=C(.53,.04,.25),cast=METAL,n=hero?14:close?10:hi?7:4,P=propGeometry(S);
 const D=S.front+G.WB, engineD=1.60;
 // Exposed original molded chassis, not a scaled modern racing tube frame.
 g.loft([[.06,.54,.20,.33],[.27,.86,.18,.325],[.52,1.00,.175,.318],[.86,1.03,.17,.318],[1.17,.82,.18,.315],[1.45,.67,.19,.32],[2.14,.70,.19,.315],[2.53,.85,.18,.32],[3.07,.85,.18,.33],[D-.32,.78,.20,.36],[D,.96,.20,.37],[D+.23,.80,.20,.37],[S.length-.21,.54,.30,.39]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:4.6})),{seg:n,sub:1,c:zinc,m:cast});
 for(const[d,r]of[[S.front,G.rF],[D,G.rR]])rod([[-.65,r,d],[.65,r,d]],.032,zinc,cast,n);
 box(0,.265,D-.10,.30,.12,.38,zinc,cast);if(far)return;
 // Actual original one-piece chrome V8 includes sculpted pipes and fins.
 g.loft([[1.24,.30,.34,.56],[1.32,.51,.33,.68],[1.44,.62,.33,.735],[1.80,.60,.34,.72],[1.97,.48,.35,.60],[2.09,.30,.33,.49]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:4})),{seg:n,sub:1,c:zinc,m:cast});
 box(0,.741,engineD,.23,.090,.46,zinc,cast);box(0,.814,1.50,.24,.065,.24,zinc,cast);
 pair(g,()=>{box(.25,.64,engineD,.205,.14,.46,zinc,cast);for(let j=0;j<4;j++){const d=1.36+j*.13;if(hi)box(.253,.724,d,.20,.021,.065,zinc,cast);rod([[.29,.59,d],[.45,.49,d+.04],[.60,.343,d+.085],[.64,.32,d+.12]],.026,zinc,cast,n);}rod([[.59,.32,1.46],[.64,.32,1.92]],.040,zinc,cast,n);});
 const K0=2.55;
 box(0,.365,2.91,.64,.10,.80,ink,mat);box(0,.423,2.86,.33,.15,.42,ink,mat);box(0,.659,3.08,.31,.42,.10,ink,mat);
 pair(g,()=>{rod([[.34,.35,2.48],[.34,.75,2.49],[.24,1.04,2.66],[.18,1.07,3.07],[.30,.75,3.28],[.35,.37,3.69]],.031,ink,mat,n);rod([[.34,.38,2.49],[.34,.76,3.27]],.025,ink,mat,n);rod([[.24,1.04,2.66],[0,1.06,2.66]],.026,ink,mat,n);rod([[.34,.74,2.48],[0,.74,2.48]],.020,ink,mat,n);});
 if(close){const start=g.n;drum([0,.676,K0],'z',[[.10,-.025],[.13,-.015],[.13,.005],[.10,.015]],ink,mat,hero?28:20);for(let i=start;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=0;g.v[k+14]=.676;g.v[k+15]=dz(K0);g.v[k+16]=3;}rod([[0,.59,K0+.18],[0,.67,K0]],.025,ink,mat,n);}
 // Physical 1970 black molded front insert surrounds two rectangular
 // voids over the zinc base. Individual ribs and the center spine let
 // the underlying cast chassis show through rather than a solid modern plate.
 // It remains fixed when both the shell and original X-braced prop move.
 if(hi){
  box(0,.350,.205,.59,.046,.15,ink,mat);
  pair(g,()=>{box(.355,.350,.565,.14,.046,.70,ink,mat);box(.197,.350,.890,.35,.050,.14,ink,mat);});
  box(0,.350,.552,.19,.048,.69,ink,mat);
  box(0,.350,.575,.77,.038,.10,ink,mat);
  if(close){box(0,.376,.205,.45,.012,.07,ink,mat);for(const x of[-.355,.355])rod([[x,.377,.30],[x,.378,.82]],.012,ink,mat,6);}
 }else box(0,.344,.55,.66,.04,.70,ink,mat);
 // Front pivot bracket and cross-pin remain stationary with base.
 box(0,.317,P.d,.74,.085,.19,ink,mat);rod([[-.405,P.y,P.d],[.405,P.y,P.d]],.026,ink,mat,n);
 const start=g.n,at=(x,d,y=0)=>[x,P.y+y,P.d+d];for(const s of[-1,1])rod([at(s*.35,0),at(s*.35,P.span)],.029,ink,mat,n);
 rod([at(-.35,P.span),at(.35,P.span)],.027,ink,mat,n);
 rod([at(-.35,P.span*.16),at(.35,P.span*.59)],.020,ink,mat,n);rod([at(.35,P.span*.16),at(-.35,P.span*.59)],.020,ink,mat,n);
 if(hero)for(let i=start;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=0;g.v[k+14]=P.y;g.v[k+15]=dz(P.d);g.v[k+16]=10+P.ratio;}
}
function features(kit){const{C,grid,range}=kit,{letters,shop}=clubTools(kit),mat=C(.54,.025,.27),shade=C(.48,.02,.54);
 return Object.fromEntries([SNAKE,GOOSE].map(key=>[key,ctx=>{const{g,G,S,hero,hi,close,paint,PAINT,bonnet,side,screen,prow,stern,dz,line,twin,blob}=ctx,{box,rod}=shop(ctx),isSnake=key===SNAKE,pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
 // Original molded front and rear fascia. No modern headlight lenses,
 // chrome bumper or parachute, and no later sponsors.
 twin(()=>{
 // Two distinct molded faces, matching the Barracuda and Duster casts.
 // The original silver/gray headlamp markings are painted recesses,
 // not emitting road lights or modern clear lenses.
 const lamp=lin('#a4a69a'),shadow=paint.map(v=>v*.43),bodyShade=paint.map(v=>v*.62);
 if(isSnake){
  blob(prow,[[.015,.459,.637],[.46,.459,.637],[.557,.473,.62]],bodyShade,shade,.013,{n:pick(22,12,8,4),across:4,r0:.003,r1:.02});
  if(hi)for(let j=0;j<2;j++)line(prow,[[.031,.502+j*.067],[.52,.502+j*.067]],.008,shadow,mat,.022);
  blob(prow,[[.548,.459,.644],[.599,.444,.661],[.687,.449,.658],[.729,.473,.634]],shadow,mat,.016,{n:pick(22,14,8,6),across:4,r0:.045,r1:.043});
  blob(prow,[[.574,.475,.625],[.622,.462,.642],[.675,.475,.629],[.707,.504,.605]],lamp,mat,.026,{n:pick(22,14,8,6),across:4,r0:.040,r1:.036});
 }else{
  blob(prow,[[.018,.446,.651],[.54,.446,.651],[.725,.458,.638]],bodyShade,shade,.014,{n:pick(22,12,8,4),across:4,r0:.004,r1:.015});
  blob(prow,[[.035,.478,.616],[.466,.478,.616],[.512,.488,.608]],shadow,mat,.024,{n:pick(18,10,7,4),across:3,r0:.005,r1:.012});
  if(hi)line(prow,[[.052,.547],[.495,.547]],.009,paint.map(v=>v*.70),mat,.031);
  blob(prow,[[.546,.474,.621],[.704,.474,.621]],shadow,mat,.025,{n:pick(18,12,8,6),across:3,r0:.010,r1:.010});
  blob(prow,[[.574,.492,.606],[.660,.488,.610],[.689,.509,.585]],lamp,mat,.036,{n:pick(18,12,8,6),across:4,r0:.033,r1:.03});
 }
 const y=isSnake?.57:.54;blob(stern,[[.040,y-.071,y+.06],[.64,y-.071,y+.06],[.73,y-.05,y+.045]],paint.map(v=>v*.65),shade,.008,{n:pick(14,10,6,3),across:3,r0:.012,r1:.022});
 if(hi)for(const q of isSnake?[.24,.50]:[.19,.47])blob(stern,[[q-.08,y-.035,y+.032],[q+.08,y-.035,y+.032]],paint.map(v=>v*.37),mat,.013,{n:6,across:2,r0:.005,r1:.004});});
 if(hi){line(bonnet,[[.11,0],[.11,.64],[.30,.72],[S.cabin.a-.10,.71],[S.cabin.a-.055,.60]],.005,paint.map(v=>v*.48),mat,.007);twin(()=>line(side,[[1.73,.74],[1.74,.435],[2.85,.435],[2.91,.74]],.004,paint.map(v=>v*.62),mat,.004));}
 // Short original scoop sits immediately ahead of the windscreen, with
 // body-colored cast ridge and a dark inset opening.
 const A=S.cabin.a-.39;
 g.loft([[A,.19,0,.009],[A+.07,.26,-.012,.075],[A+.25,.28,-.012,.084],[A+.35,.24,-.009,.041],[A+.40,.19,-.008,.004]].map(([d,w,b,t])=>({x:0,z:dz(d),w,bot:bonnet(d,0)[1]+b,top:bonnet(d,0)[1]+t,e:4})),{seg:pick(20,14,8,5),sub:1,c:paint,m:PAINT});
 if(hi)grid(g,[[A+.04,.025],[A+.055,.056]].map(([d,h])=>[-.09,.09].map(x=>[x,bonnet(d,0)[1]+h,dz(d-.004)])),paint.map(v=>v*.40),mat,true);
 // Sticker-sheet top stripe: pale paper edging, blue field and white stars,
 // segmented across hood, roof and deck rather than crossing the windows.
 const star=(at,d,x,r)=>{const n=g.n,i=g.i.length;let c=g.add(at(d,x,.016),[0,1,0],pale,mat);for(let j=0;j<10;j++){const a=j*Math.PI/5-Math.PI/2,rr=j%2?r*.41:r;g.add(at(d+rr*Math.cos(a),x+rr*Math.sin(a),.016),[0,1,0],pale,mat);}for(let j=0;j<10;j++)g.tri(c,n+1+(j+1)%10,n+1+j);g.smooth(n,i);};
 const top=(d,x,l=0)=>bonnet(d,x,l+.009),roof=(u,x,l=0)=>{const p=screen(1,unit(u),Math.abs(x)/.565);return[Math.sign(x)*p[0],p[1]+l+.008,p[2]];};
 const stripe=(at,d0,d1,w,n,roofStrip=false)=>{grid(g,range(pick(30,18,10,4),u=>[-w,w].map(x=>at(mix(d0,d1,u),x,.006))),cream,mat,true);grid(g,range(pick(30,18,10,4),u=>[-w+.018,w-.018].map(x=>at(mix(d0,d1,u),x,.011))),blue,mat,true);
  if(hi)for(let j=0;j<n;j++){const d=mix(d0,d1,(j+.5)/n);if(roofStrip){const length=S.cabin.c-S.cabin.b,r=.066;const at2=(a,x,l)=>at(d+a/length,x,l);star(at2,0,0,r);}else star(at,d,0,.069);}
 };
 stripe(top,.17,A-.025,.158,5);stripe(roof,.025,.975,.157,4,true);stripe(top,S.cabin.d+.055,S.length-.115,.156,3);
 // Original applied side sticker with cream paper backing, red Hot Wheels
 // flame, driver's name and the cartoon snake/mongoose. Every decal follows
 // the actual body surface and mirrors independently so the words read.
 for(const s of[-1,1]){const origin=2.31,at=(x,y,l=0)=>{const p=side(origin-s*x,y,l);return[s*p[0],p[1],p[2]];};
 // at() reverses the longitudinal coordinate on the opposite door, so
 // both sets of graphics already have the same local winding.
 const rect=(x0,x1,y0,y1,color,l)=>grid(g,range(pick(32,20,10,4),u=>
  range(pick(8,5,3,1),v=>at(mix(x0,x1,u),mix(y0,y1,v),l))),color,mat,false);
 rect(-.69,.69,.405,.725,cream,.010);
 if(!hi)continue;
 const flip=true,logoX=isSnake?-.33:.34,nameX=isSnake?.29:-.294;
 const flame=[[-.29,.638,.685],[-.22,.621,.660],[-.14,.606,.688],[-.04,.595,.692],[.10,.606,.693],[.19,.628,.685],[.29,.666,.670]];
 grid(g,flame.flatMap(([x,a,b],i)=>i===flame.length-1?[[x,a,b]]:range(3,t=>[mix(x,flame[i+1][0],t),mix(a,flame[i+1][1],t),mix(b,flame[i+1][2],t)]).slice(0,-1)).map(([x,a,b])=>[at(logoX+x,a,.018),at(logoX+x,b,.018)]),red,mat,false);
 letters(g,at,'HOT WHEELS',logoX,.648,.49,.065,pale,mat,{lift:.026,pen:.17,gap:1.08,flip});
 letters(g,at,isSnake?'DON PRUDHOMME':'TOM MCEWEN',nameX,.673,.61,.075,blue,mat,{lift:.021,pen:.14,gap:1.11,flip});
  const band=(rows,c,l)=>grid(g,rows.map(([y,a,b])=>[at(a,y,l),at(b,y,l)]),c,mat,true);
 if(isSnake){
  letters(g,at,'THE SNAKE',.212,.555,.448,.072,lin('#8a7229'),mat,{lift:.021,pen:.15,gap:1.12,flip});
  // Project each horizontal slice of the coiled snake individually.
  // A single centre fan would fill the negative spaces between bends.

  band([[.431,.500,.594],[.442,.459,.642],[.458,.448,.651],[.475,.468,.640],
   [.483,.512,.591]],blue,.020);
  band([[.463,.558,.605],[.483,.570,.612],[.497,.545,.600],[.513,.505,.562],
   [.532,.484,.530],[.555,.493,.535],[.570,.516,.558],[.581,.536,.571]],blue,.021);
  band([[.566,.550,.599],[.581,.524,.625],[.599,.530,.639],[.617,.551,.610],
   [.623,.562,.584]],blue,.022);
  if(close){
   band([[.596,.593,.604],[.603,.589,.608],[.611,.594,.604]],pale,.026);
   band([[.449,.483,.579],[.454,.497,.610],[.458,.540,.613]],pale,.025);
   band([[.579,.614,.660],[.585,.620,.665]],red,.027);
  }
  continue;
 }
 // Keep the driver's name clear of the flame and the lower line clear
 // of the mascot. Separate the curling tail from the back and hind foot.
 letters(g,at,'THE MONGOOSE',-.058,.528,.678,.083,lin('#865029'),mat,{lift:.021,pen:.16,gap:1.11,flip});
 const fur=lin('#996343');
 band([[.441,-.610,-.475],[.452,-.599,-.453],[.468,-.582,-.481],
  [.498,-.574,-.478],[.531,-.553,-.479],[.562,-.525,-.466],
  [.579,-.520,-.470]],fur,.021);
 band([[.549,-.498,-.455],[.562,-.524,-.417],[.574,-.524,-.410],
  [.583,-.513,-.438],[.600,-.501,-.459],[.604,-.489,-.473]],fur,.022);
 band([[.454,-.575,-.546],[.467,-.613,-.568],[.491,-.637,-.607],
  [.524,-.642,-.619],[.551,-.628,-.610],[.563,-.608,-.602]],fur,.021);
 band([[.486,-.467,-.442],[.500,-.488,-.422],[.516,-.484,-.452],
  [.525,-.472,-.459]],fur,.022);
 if(close){
  band([[.571,-.431,-.411],[.581,-.427,-.403],[.586,-.420,-.410]],ink,.027);
  band([[.577,-.480,-.469],[.585,-.483,-.465],[.593,-.479,-.470]],ink,.027);
  band([[.468,-.507,-.490],[.490,-.524,-.486],[.514,-.514,-.487],
   [.544,-.490,-.480]],pale,.026);
  band([[.581,-.522,-.506],[.596,-.524,-.492],[.608,-.513,-.500]],fur,.025);
 }
 }
 const{hoop}=parts26(kit);for(let k=0;k<2;k++){const r=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[r-.020,.001],[r-.022,.004],[r-.036,.004],[r-.038,.001]]:[[r-.022,.003],[r-.036,.003]],[.72,.016,.020],kit.enamel,hi?undefined:10);}
 ctx.frame=g.i.length;
 if(!hero)chassis(ctx,kit);
 // The two original blue end windshield pieces only; the open side
 // apertures are deliberately clear of any transparent triangles.
 for(let k=0;k<g.v.length;k+=STRIDE)if(g.v[k+9]===K.GLASS){for(let j=0;j<3;j++)g.v[k+6+j]=window[j];g.v[k+11]=.59;}
 }]));
}
export const pack={shapes:{[SNAKE]:snake,[GOOSE]:mongoose},wheels:{[SNAKE]:wheels,[GOOSE]:wheels},features,openers:(kit,{carve})=>Object.fromEntries([SNAKE,GOOSE].map(key=>[key,(ctx,parts)=>{
 const{g,S,G}=ctx,hinge=[7,0,...pin(S)],inside=[.011,ctx.paint.map(v=>v*.60),ctx.PAINT];
 // Clear the deck through the roll cage. The surrounding ledges lift
 // with the shell, while the cage itself stays on the base.
 const cockpit={pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.72&&y>.70&&d>1.5&&d<S.cabin.d+.10,
  cut:[[1,0,0,.66],[-1,0,0,.66],[0,0,-1,-S.cabin.a-.04],[0,0,1,S.cabin.d-.04]],rest:hinge};
 carve(ctx,[cockpit,{pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.82&&y<S.floor(d)+.013&&d>.12&&d<S.length-.18},{pick:(c,t)=>t<parts.cabin,hinge,back:r=>r[12]>.84?inside:null},{pick:(c,t)=>t<parts.interior||t>=parts.features&&t<ctx.frame,hinge}],kit);
 for(let k=0;k<g.v.length;k+=STRIDE)if(g.v[k+16]===7.5)g.v[k+16]=7+ANG/(2*AOPEN);
 chassis(ctx,kit);
}]))};
