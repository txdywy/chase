// JMG42, MoMA 1965 Porsche 911 Coupé, exact Champagne yellow physical model.
// The narrow 1965 SWB shell, round integrated front fenders, slim bumpers,
// glasshouse, steel hubcaps and flat rear cooling grille are reconstructed
// from Mattel's front, side and rear views. Fixed deck lids (not an invented opening feature).
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit,wipers}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{lin}from'./mesh.js?v=5';
const key='designer-jmg42',L=4.165,F=.83,WB=2.211,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,sill:.195,clearance:.032,fairing:.092,crisp:.011,shoulder:[.15,.11],well:.55,arches:[[.344,.013,0,1],[.349,.013,0,1]],
 body:[[0,.488,.526,.475],[.055,.543,.561,.535],[.15,.592,.612,.665],[.31,.632,.677,.777],[.49,.662,.735,.803],[.67,.696,.763,.801],[.83,.723,.783,.797],[1.04,.739,.779,.739],[1.24,.754,.774,.694],[1.48,.764,.779,.670],[1.70,.773,.783,.662],[1.96,.781,.786,.667],[2.22,.789,.787,.673],[2.47,.794,.790,.695],[2.73,.799,.789,.734],[3.04,.797,.791,.794],[3.25,.780,.776,.779],[3.48,.746,.747,.718],[3.67,.707,.705,.647],[3.87,.651,.652,.575],[4.05,.569,.571,.510],[4.165,.515,.523,.447]],
 nose:[[.20,.037],[.28,.016],[.38,.006],[.47,.018],[.55,.034]],tail:[[.2,.04],[.29,.017],[.40,.005],[.49,.018]],sweep:[.122,.135],
 roof:[[1.30,.745],[1.46,.876],[1.62,1.058],[1.78,1.179],[1.99,1.251],[2.20,1.286],[2.45,1.281],[2.66,1.244],[2.84,1.166],[3.02,1.044],[3.23,.908],[3.43,.753]],
 cabin:{a:1.30,b:1.94,c:2.61,d:3.43,base:.649,roof:.53,door:2.44,quarter:2.89,round:.091,crown:.040,blend:.21,margin:[.94,.88],trim:.013,header:.055,drop:.06,screenInset:[[.05,.93],[.14,.83]],glassTint:'#536876',low:.23,periodSeat:true},seat:2.20,trimming:['#202327','#785538',true],columns:15,
 shoulderAt:d=>[.080+.085*bump(d-F,.45)+.074*bump(d-Z,.50),.065+.085*bump(d-F,.48)+.065*bump(d-Z,.52)],
 bonnet(d,x,{yc,yh,f}){let y=mix(yc,yh,smooth(f));return y+.112*bump(d-.56,.74)*bump(x-.60,.22)-.044*bump(d-.65,.63)*bump(x,.41);},
 sideWidth(d,y,{w,t,top,axles}){return Math.min(.811,w-.017*t*t-.025*smooth((.35-y)/.18)+.010*bump(d-F,.43)+.010*bump(d-Z,.46)+lipOver(axles,d,y,top,.008));},hem:(d,o)=>Math.max(.195,o),floor:()=>.195,eye:.12},[.321,.325])(WB);
const wheel={...five,count:12,width:.013,holes:[.125,.018],lip:.014,dish:.016,tone:'#b9bcbc',cap:'#e4e5e1',capRadius:.128,bright:true,polished:true,hub:true};
const metal=lin('#cdd0cd'),black=lin('#1a1c1a'),red=lin('#9c2c25'),amber=lin('#d88724'),white=lin('#f2f1e9');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,dz,hi,close,hero,prow,stern,side,bonnet,screen,twin,grid,range,line,mouth,beam,joint,rod,disc,blob,box,drum,paint,PAINT,clear,LENS,LIGHT,satin,gloss,ruby,C}=t,chrome=[metal,t.kit.METAL],dark=[black,satin],body=[paint,PAINT];
 twin(()=>{
  // Raised round headlamps are integrated into curved fender crowns.
  const lens=(x,d,l)=>bonnet(d,x,l);disc(lens,.544,.28,.013,[[.132,.117,.006,...chrome],[.117,.099,.019,...chrome],[.099,.050,.024,clear,LENS],[.050,.0005,.035,clear,LENS]],1.54);
  blob(prow,[[.40,.395,.447],[.59,.395,.452],[.654,.422,.459]],metal,chrome[1],.012,{n:hi?10:5,r0:.006,r1:.006});
  blob(prow,[[.42,.411,.437],[.53,.411,.438]],white,LENS,.024,{n:7,r0:.004,r1:.004});
  blob(prow,[[.545,.414,.442],[.64,.430,.451]],amber,LIGHT,.024,{n:7,r0:.004,r1:.005});
  blob(stern,[[.36,.444,.516],[.59,.443,.526],[.64,.46,.512]],metal,chrome[1],.012,{n:hi?10:5,r0:.005,r1:.005});
  blob(stern,[[.371,.453,.507],[.485,.453,.507]],ruby,LIGHT,.023,{n:7,r0:.004,r1:.004});
  blob(stern,[[.495,.453,.507],[.546,.453,.508]],white,LENS,.024,{n:6,r0:.004,r1:.004});
  blob(stern,[[.555,.453,.508],[.619,.46,.501]],amber,LIGHT,.024,{n:6,r0:.004,r1:.004});
  if(hi){const p=side(2.28,.701,.010);box(p[0]+.006,.703,2.28,.024,.028,.125,metal,chrome[1]);rod([[.69,.766,1.49],[.815,.84,1.48]],.012,...chrome,8);box(.83,.85,1.48,.10,.062,.105,metal,chrome[1]);
   const guard=(f,x,y,l)=>{const p=f(x,y,l);return[p[0],p[1],p[2]-G.z0];};rod([guard(stern,.42,.24,.041),guard(stern,.42,.34,.036),guard(stern,.42,.42,.018)],.020,...chrome,8);
   blob(prow,[[.19,.28,.327],[.32,.28,.327]],white,LENS,.019,{n:6,r0:.004,r1:.004});line(side,[[1.25,.278],[2.52,.278],[2.65,.294]],.009,black,satin,.011);}
 });
 beam(prow,.63,[[.257,-.004],[.278,.022],[.306,.030],[.338,.005]],u=>[.028*smooth((u-.44)/.19),0,1],chrome);beam(stern,.62,[[.255,-.003],[.277,.019],[.309,.027],[.337,.008]],u=>[.027*smooth((u-.42)/.2),0,1],chrome);
 if(hi){beam(prow,.62,[[.307,.016],[.318,.019],[.326,.014]],()=>[0,0,1],dark);beam(stern,.61,[[.303,.017],[.315,.020],[.324,.015]],()=>[0,0,1],dark);}
 joint(side,[[1.43,.711],[1.46,.38],[1.52,.257],[2.39,.257],[2.44,.373],[2.44,.743]],.0033,t.tint(paint,.47));
 if(hi){joint(bonnet,[[.16,0],[.23,.31],[.98,.38],[1.23,.33],[1.31,0]],.0038,t.tint(paint,.42));joint(bonnet,[[3.42,0],[3.46,.44],[3.93,.40],[4.02,0]],.0035,t.tint(paint,.42));
  // Rear ventilation grille: narrow dark horizontal cooling slats, flush on the sloped deck.
  grid(g,range(close?14:7,u=>{const d=mix(3.35,3.62,u),w=.36-.045*u;return range(8,v=>bonnet(d,mix(-w,w,v),.006));}),black,satin,true);
  for(let i=0;i<10;i++){let d=3.36+i*.027;line(bonnet,[[d,-.35],[d,.35]],.006,lin('#363a36'),satin,.013);}
  let p=bonnet(.16,0,.017);box(0,p[1]+.007,.16,.044,.014,.062,lin('#b99a4d'),gloss);
  const{letters}=clubTools(t.kit);letters(g,(x,y,l)=>bonnet(3.76+y,x,l),'911',.21,0,.082,.032,metal,chrome[1],{lift:.011,pen:.17});
  if(close)wipers(t,...dark);
  rod([[-.47,.28,3.85],[-.51,.28,4.145]],.019,...chrome,7);
 }
 t.lights({front:[1.31,1.95],back:[2.63,3.35],belt:.718,post:[[2.43,2.42,.009]],w:.0085,drop:.040,c:chrome});
}});
