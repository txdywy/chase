// JMG42, MoMA 1965 Porsche 911 Coupé, exact Champagne yellow physical model.
// The narrow 1965 SWB shell, round integrated front fenders, slim bumpers,
// glasshouse, steel hubcaps and flat rear cooling grille are reconstructed
// from Mattel's front, side and rear views. Fixed deck lids (not an invented opening feature).
import{tailor,shell,lipOver}from'./road100-tailor.js?v=2';
import{fit,wipers}from'./road100-sport.js?v=2';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{lin}from'./mesh.js?v=5';
const key='designer-jmg42',L=4.165,F=.83,WB=2.211,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,fan:28,front:F,length:L,ownDoors:true,sill:.195,clearance:.032,fairing:.092,crisp:.011,shoulder:[.15,.11],well:.55,arches:[[.344,.013,0,1],[.349,.013,0,1]],
 body:[[0,.488,.526,.475],[.055,.543,.561,.535],[.15,.592,.612,.665],[.31,.632,.677,.777],[.49,.662,.735,.803],[.67,.696,.763,.801],[.83,.723,.783,.797],[1.04,.739,.779,.739],[1.24,.754,.774,.694],[1.48,.764,.779,.670],[1.70,.773,.783,.662],[1.96,.781,.786,.667],[2.22,.789,.787,.673],[2.47,.794,.790,.695],[2.73,.799,.789,.734],[3.04,.797,.791,.794],[3.25,.780,.776,.779],[3.48,.768,.747,.739],[3.67,.714,.705,.710],[3.87,.651,.652,.674],[4.05,.569,.571,.606],[4.165,.515,.523,.447]],
 nose:[[.20,.037],[.28,.016],[.38,.006],[.47,.018],[.55,.034]],tail:[[.2,.04],[.29,.017],[.40,.005],[.49,.018]],sweep:[.122,.135],
 roof:[[1.295,.772],[1.42,.904],[1.61,1.072],[1.81,1.218],[1.92,1.257],[2.14,1.282],[2.39,1.278],[2.62,1.252],[2.81,1.194],[3.02,1.095],[3.23,.988],[3.51,.756]],
 cabin:{a:1.295,b:1.89,c:2.62,d:3.51,base:.658,roof:.562,door:2.58,quarter:3.205,round:.072,crown:.036,blend:.21,margin:[.92,.84],trim:.011,header:.055,drop:.06,screenInset:[[.065,.905],[.135,.76]],glassTint:'#736659',low:.23,periodSeat:true,chrome:true,lean:.122,sidePaintBelow:true,
 sideProfile:[[1.41,.841,.843],[1.48,.848,.913],[1.71,.853,1.112],[1.83,.854,1.183],[1.95,.855,1.201],[2.21,.855,1.211],[2.45,.856,1.195],[2.552,.856,1.173],[2.61,.856,1.154],[2.765,.857,1.11],[2.953,.855,1.037],[3.12,.852,.957],[3.19,.856,.902],[3.205,.865,.868]]},seat:2.20,trimming:['#202327','#785538',true],columns:15,
 shoulderAt:d=>[.080+.085*bump(d-F,.45)+.074*bump(d-Z,.50),.065+.085*bump(d-F,.48)+.065*bump(d-Z,.52)],
 bonnet(d,x,{yc,yh,f}){let y=mix(yc,yh,smooth(f));return y+.074*bump(d-.45,.69)*bump(x-.60,.18)-.020*bump(d-.65,.63)*bump(x,.41);},
 sideWidth(d,y,{w,t,top,axles}){return Math.min(.811,w-.017*t*t-.025*smooth((.35-y)/.18)+.010*bump(d-F,.43)+.010*bump(d-Z,.46)+lipOver(axles,d,y,top,.008));},hem:(d,o)=>Math.max(.195,o),floor:()=>.195,eye:.12},[.321,.325])(WB);
const wheel={...five,count:12,width:.013,holes:[.125,.018],lip:.014,dish:.016,tone:'#b9bcbc',cap:'#e4e5e1',capRadius:.128,bright:true,polished:true,hub:true};
const metal=lin('#cdd0cd'),black=lin('#1a1c1a'),red=lin('#9c2c25'),amber=lin('#d88724'),white=lin('#f2f1e9');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,dz,hi,close,hero,prow,stern,side,bonnet,screen,twin,grid,range,line,mouth,beam,joint,rod,disc,blob,box,drum,paint,PAINT,clear,LENS,LIGHT,satin,gloss,ruby,C}=t,chrome=[metal,t.kit.METAL],dark=[black,satin],body=[paint,PAINT];
 twin(()=>{
  // Raised round headlamps are integrated into curved fender crowns.
  const lens=(x,y,l)=>[x,y,dz(.213+.54*(y-.642)-l)];
  const ring=(r,h,q)=>{const a=q*2*Math.PI;return lens(.629+r*Math.cos(a),.642+r*Math.sin(a),h);};
  grid(g,[[.118,.002],[.126,-.028],[.138,-.084],[.148,-.152],[.151,-.226],[.151,-.325]].map(([r,h])=>range(hero?32:close?20:10,u=>ring(r,h,u))),...body,true);
  disc(lens,.629,.642,.003,[[.118,.103,.008,...chrome],[.103,.09,.015,...chrome],[.09,.077,.014,...dark],[.077,.044,.021,lin('#838b91'),LENS],[.044,.001,.027,clear,LENS]],1);
  if(close)for(let i=-3;i<=3;i++){
   const x=i*.018,h=Math.sqrt(.069**2-x*x);
   line(lens,[[.629+x,.642-h],[.629+x,.642],[.629+x,.642+h]],.0017,white,LENS,.029);
  }
  blob(prow,[[.40,.395,.447],[.59,.395,.452],[.654,.422,.459]],metal,chrome[1],.012,{n:hi?10:5,r0:.006,r1:.006});
  blob(prow,[[.42,.411,.437],[.53,.411,.438]],white,LENS,.024,{n:7,r0:.004,r1:.004});
  blob(prow,[[.545,.414,.442],[.64,.430,.451]],amber,LIGHT,.024,{n:7,r0:.004,r1:.005});
  const rear=(x,y,l)=>[x,y,dz(4.149-.06*(x-.45)-.39*(x/.74)**8+l)];
  for(const [a,b,c,m] of [[.443,.532,ruby,LIGHT],[.533,.575,white,LENS],[.576,.718,amber,LIGHT]]){
   grid(g,range(close?10:4,u=>{const x=mix(a,b,u);return [[.421,0],[.428,.01],[.50,.01],[.506,0]].map(([y,l])=>rear(x,y,l));}),c,m,true);
  }
  // Black rubber insert in a polished wraparound bumper.
  for(const path of [
   [[0,.019],[.32,.025],[.50,.048],[.63,.121],[.721,.224],[.776,.374],[.789,.432]],
   [[.424,4.152],[.53,4.133],[.604,4.063],[.672,3.92],[.726,3.714],[.764,3.50],[.775,3.44]]
  ]){
   rod(path.map(([x,d])=>[x,.362,d]),.026,...chrome,close?10:6);
   if(hi)rod(path.map(([x,d])=>[x+.022*smooth((x-.5)/.21),.362,d+(d>2?1:-1)*.024*(1-smooth((x-.56)/.19))]),.013,...dark,6);
  }
  if(hi){
   const p=side(2.399,.717,.010);box(p[0]+.006,.717,2.399,.024,.026,.154,metal,chrome[1]);
   rod([[.656,.773,1.555],[.739,.84,1.531]],.012,...chrome,8);
   drum([.76,.868,1.53],'z',[[.001,-.035],[.046,-.019],[.058,0],[.055,.012],[.001,.012]],...chrome,close?18:9);
   rod([[.408,.231,4.114],[.408,.28,4.142],[.408,.409,4.141],[.408,.47,4.115]],.035,...chrome,8);
   blob(prow,[[.39,.252,.31],[.479,.252,.31]],white,LENS,.019,{n:6,r0:.01,r1:.01});
   line(side,[[1.25,.278],[1.6,.271],[2.15,.271],[2.52,.278],[2.65,.294]],.011,black,satin,.011);
  }
 });
 joint(side,[[1.43,.711],[1.46,.38],[1.52,.257],[2.41,.257],[2.49,.373],[2.58,.758]],.0033,t.tint(paint,.47));
 if(hi){joint(bonnet,[[.16,0],[.23,.31],[.98,.38],[1.23,.33],[1.31,0]],.0038,t.tint(paint,.42));joint(bonnet,[[3.51,0],[3.54,.51],[3.93,.40],[4.02,0]],.0035,t.tint(paint,.42));
  // Rear ventilation grille: narrow dark horizontal cooling slats, flush on the sloped deck.
  const slat=(u,lift)=>range(close?18:8,v=>bonnet(3.527+.21*u+.024*(2*v-1)**2,(.476-.036*u)*(2*v-1),lift));
  grid(g,range(8,u=>slat(u,.010)),black,satin,true);
  for(let i=0;i<8;i++){
   const u=(i+.5)/8;
   grid(g,[slat(u-.045,.011),slat(u-.019,.021),slat(u+.03,.021),slat(u+.048,.011)],lin('#383933'),satin,true);
  }
  let p=bonnet(.16,0,.017);box(0,p[1]+.007,.16,.044,.014,.062,lin('#b99a4d'),gloss);
  const{letters}=clubTools(t.kit);letters(g,(x,y,l)=>bonnet(3.87+y,x,l),'911',.24,0,.112,.044,black,satin,{lift:.011,pen:.17});
  blob(stern,[[-.367,.264,.419],[0,.264,.419],[.367,.264,.419]],t.tint(paint,.68),satin,.009,{n:12,r0:.017,r1:.017});
  line(stern,[[-.36,.421],[0,.421],[.36,.421]],.006,...dark,.013);
  if(close)wipers(t,...dark);
  rod([[-.47,.28,3.85],[-.51,.28,4.145]],.019,...chrome,7);
 }
 if(hi)twin(()=>{
  const pane=(d,y)=>[t.ctx.pane(d,y)[0]+.006,y,d];
  for(const section of [shape.cabin.sideProfile.slice(0,8),shape.cabin.sideProfile.slice(8)]){
   const edge=[...section.map(([d,l,h])=>[d,h]),...section.slice().reverse().map(([d,l])=>[d,l]),[section[0][0],section[0][2]]];
   rod(t.dense(edge,close?.06:.145).map(([d,y])=>pane(d+.107*smooth((y-.856)/.32)*smooth(1-Math.abs(d-2.58)/.40),y)),.009,...chrome,close?6:4);
  }
  rod([pane(1.73,.855),pane(1.834,1.179)],.009,...chrome,6);
 });
}});
