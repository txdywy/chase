// Nitty Gritty Kitty, the original of 1970 (Hong Kong, 6405), on a body of its own: a long-nosed coupe of 1968 without a bonnet, a bare cast
// V8 with a tall injector in a bay painted with the body, a grille of fine bars in two halves over a deep cast pan, a cast tail as wide as
// the car that rises into a spoiler, blue glass at both ends and none in the doors, two white stripes that lie to the left of the middle
// and a round number. Nothing opens. Measured on photographs of the casting; no scans, no marks.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {lin} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {pressed} from './roadvintage-redline.js?v=1';
import {plate,soft,house,rib,redlines,without,cast,RED} from './roadvintage-1970-kit.js?v=1';
const key='vintage-6405-hk-copper-1',F=.850,WB=2.87,Z=F+WB,L=4.66,BAY=[.170,1.325,.625];
const white=lin('#f0eee4'),ink=lin('#242529'),blue=lin('#83aebf'),cream=lin('#e0d9b9'),red=lin('#c8392c'),deep=[.016,.016,.015];
const shape={...shell,ownDoors:true,front:F,length:L,sill:.365,well:.56,clearance:.03,fairing:.08,crisp:.014,flare:[0,.5,.6],columns:20,dish:true,eye:.14,sidewall:[.002,.004],
 arches:[[.432,.012,.055,.985],[.452,.014,.01,.905]],
 body:[[0,.772,.796,.838],[.10,.800,.822,.852],[.35,.850,.872,.868],[.84,.905,.918,.877],[1.32,.944,.948,.877],[1.61,.968,.968,.875],[2.20,.986,.986,.873],[2.90,1.004,1.004,.877],[3.40,1.036,1.032,.884],[3.83,1.054,1.046,.885],[4.20,1.046,1.036,.880],[4.50,1.022,1.016,.868],[L,1.002,1.002,.856]],
 nose:[[.56,.060],[.66,.030],[.74,.006],[.80,0]],tail:[[.56,.070],[.70,.030],[.90,.010],[1.00,0]],sweep:[.040,.020],
 shoulder:[.080,.060],shoulderAt:d=>{const e=1-smooth(d/.35),b=smooth((d-4.2)/.45);return [.080-.030*e-.020*b,.056-.018*e-.016*b];},
 cabin:{a:1.60,b:2.02,c:3.45,d:3.90,base:.775,roof:.64,door:2.91,quarter:3.23,sideOpen:true,periodSeat:true,open:{opaqueCowl:true},solo:true},seat:2.42,trimming:['#e0d9b9','#c7bea2',true],
 lid:{start:BAY[0],end:BAY[1],half:()=>BAY[2],open:.40,c:'#1c1c1c',m:[.6,.03,.1]},
 bonnet(d,x,{yc,yh,w}){const u=unit((x-.66)/.10);return mix(yc+.010*(1-(x/.66)**2),yh,smooth(u));},
 sideWidth(d,y,{w,top,axles}){const c=mix(.452,.500,unit((d-1.2)/2));return w-.006-.016*smooth((y-.86)/.16)-.010*bump(y-.66,.10)*smooth((d-1.2)/.3)*(1-smooth((d-3.1)/.3))-.030*smooth((c-y)/.030)+lipOver(axles,d,y,top,.016);},
 hem:(d,o)=>Math.max(o,d<.44?mix(.60,.43,smooth((d-.05)/.28)):d>4.12?mix(.530,.585,unit((d-4.12)/.5)):mix(.370,.415,unit((d-1.25)/2))),floor:d=>d<.5?.44:d>4.1?.56:.345};
const HEAD=1.300,FOOT=.965,X=(d,y)=>.780-.140*(y-FOOT)/(HEAD-FOOT)-.020*smooth((d-3.2)/.7),front=(x,y)=>{const t=(y-FOOT)/(HEAD-FOOT);return mix(1.600,1.985,t)+mix(.075,.050,t)*(x/.70)**2;},
 back=(x,y)=>{const t=(y-FOOT)/(HEAD-FOOT);return mix(3.960,3.470,t+.35*t*(1-t))-.060*(x/.70)**2;};
const roofY=(x,d)=>mix(1.366,1.392,smooth((d-2.05)/.45))-.024*smooth((d-2.95)/.50)+.016*(1-(x/.55)**2);
const pack0=tailor(key,{shape,wheel:{...pressed},parts:t=>{
 const {ctx,g,G,kit,close,hi,far,dz,twin,grid,range,pick,bonnet,side,prow,line,rod,box,drum,paint,PAINT,C,tint,dense}=t,BARE=[cast,C(.34,.72,.30)],zinc=[lin('#b4b6b2'),C(.36,.76,.28)],shut=[tint(paint,.22),C(PAINT[1],.30,PAINT[3])],inside=[tint(paint,.62),PAINT],plastic=C(.50,.03,.27),W0=[cream,plastic],mat=C(.50,.03,.27);
 without(ctx,(x,y,d,f)=>f===0&&x<.77&&d>1.68&&d<3.72&&y>.93); // (no deck under the roof)
 const loft=(x,rows,c,m,e=3.4,s=1)=>g.loft(rows.map(([d,w,bot,top,cx])=>({x:cx??x,z:dz(d),w,bot,top,e})),{seg:pick(16,11,7,5),sub:s,c,m});
 // ---- the cab ----
 house(t,{X,foot:FOOT,head:HEAD,front,back,panes:[[[1.868,1.006,.020],[3.120,1.006,.035],[3.235,1.040,.05],[3.215,1.110,.06],[3.090,1.284,.075],[2.160,1.284,.055]]],
  screen:[[0,1.292],[.570,1.288,.045],[.690,1.010,.050],[0,.992]],rear:[[0,1.290],[.555,1.286,.050],[.640,1.085,.060],[0,1.066]],top:roofY,r:.150,glass:[blue,[K.GLASS,.08,.95,.85]],deep:.035});
 // (the ledge behind the rear window that rolls down into the sides of the boot)
 if(hi)twin(()=>line(bonnet,dense([[3.985,0],[3.985,.560],[4.030,.610],[4.560,.600]],.12),.0052,...shut,.003));
 // ---- the bay: painted walls, inner wings over the wheels, battery, canister, a cooler ----
 const B=(x,d)=>bonnet(d,x)[1];
 if(!far){for(const s of [-1,1])grid(g,range(pick(10,7,3,1),u=>{const d=mix(BAY[0],BAY[1],u),x=BAY[2];return [[s*x,B(x,d)+.001,dz(d)],[s*(x-.006),B(x,d)-.02,dz(d)],[s*(x-.014),.46,dz(d)]];}),...inside,s>0);
  for(const [d,f] of [[BAY[0]+.002,false],[BAY[1]-.002,true]])grid(g,range(4,u=>{const x=mix(-BAY[2],BAY[2],u);return [[x,B(Math.abs(x),d)+.001,dz(d)],[x,.46,dz(d+(f?-.01:.01))]];}),...inside,f);
  box(0,.452,(BAY[0]+BAY[1])/2,1.22,.02,BAY[1]-BAY[0]-.02,tint(paint,.40),PAINT);
  twin(()=>loft(.545,[[F-.37,.10,.44,.52],[F-.30,.15,.44,.72],[F-.17,.16,.44,.835],[F,.165,.44,.868],[F+.17,.16,.44,.850],[F+.30,.15,.44,.745],[F+.38,.10,.44,.54]],...inside,2.8,close?2:1));
  if(hi){box(-.375,.66,.285,.200,.24,.125,...inside);if(close)for(const d of [.25,.32])for(let j=0;j<3;j++)box(-.440+j*.065,.785,d,.022,.016,.022,...inside);
   box(0,.64,.235,.36,.24,.05,...inside);if(close)for(let j=0;j<5;j++)box(-.14+j*.07,.765,.235,.02,.014,.056,...inside);
   drum([.375,.70,.290],'y',[[.0005,-.24],[.075,-.24],[.080,-.02],[.070,.03],[.030,.045],[.028,.065],[.0005,.068]],...inside,pick(16,11,7,5));
   drum([.34,.80,1.245],'z',[[.0005,-.09],[.040,-.085],[.045,0],[.085,.01],[.090,.05],[.0005,.07]],...inside,pick(14,10,6,5));box(-.36,.72,1.285,.30,.10,.06,...inside);}}
 // ---- the engine, all of it one bare casting ----
 {const c=BARE;box(0,.610,.740,.42,.32,.60,...c);box(0,.770,.760,.34,.06,.60,...c);
  twin(()=>{loft(.225,[[.445,.10,.790,.862],[.465,.135,.775,.886],[1.015,.135,.775,.886],[1.035,.10,.790,.862]],...c,4.5);loft(.235,[[.46,.16,.62,.79],[1.02,.16,.62,.79]],...c,6);
   for(let j=0;j<4;j++){const d=.525+j*.142;if(hi)drum([.288,.842,d],'x',[[.022,-.02],[.022,.008],[.012,.014],[.0005,.015]],...c,pick(9,7,5,4));
    if(!far)rod([[.28,.74,d-.02],[.375,.725,d+.01],[.425,.640,d+.05],[.430,.53,d+.06]],.032,...c,pick(9,7,4,3));}});
  // (the injector: a tall tapered box with a step behind it, a round face in front, a lid with a tongue)
  const tower=rows=>{const a=rows.map(([y,x,d0,d1])=>[[-x,y,d0],[x,y,d0],[x,y,d1],[-x,y,d1]].map(([x,y,d])=>[x,y,dz(d)]));for(let k=0;k<4;k++)grid(g,a.map(r=>[r[k],r[(k+1)%4]]),...c,true);grid(g,[[a.at(-1)[0],a.at(-1)[1]],[a.at(-1)[3],a.at(-1)[2]]],...c,true);};
  tower([[.76,.175,.475,1.00],[.86,.170,.475,.985],[.935,.160,.478,.965],[.955,.150,.485,.955]]);
  tower([[.93,.150,.495,.915],[1.050,.132,.505,.905],[1.085,.128,.510,.890]]);tower([[1.05,.126,.508,.870],[1.185,.100,.530,.850],[1.212,.088,.550,.830]]);
  if(hi){drum([0,1.025,.505],'z',[[.078,.03],[.078,-.016],[.066,-.024],[.060,-.014],[.0005,-.012]],...c,pick(20,14,9,6));loft(0,[[.560,.10,1.20,1.224],[.60,.115,1.20,1.228],[.70,.065,1.20,1.228],[.80,.045,1.20,1.224]],...c,3);
   if(close)for(let j=0;j<4;j++)twin(()=>box(.150,1.000,.58+j*.085,.018,.14,.022,...c));
   rod([[-.20,.70,.445],[-.19,.76,.415],[0,.775,.405],[.19,.76,.415],[.20,.70,.445]],.022,...c,pick(8,6,5,4));for(const [x,y,r] of [[0,.62,.070],[-.15,.70,.048],[.15,.70,.048]])drum([x,y,.440],'z',[[r,.04],[r,-.016],[r*.7,-.022],[.0005,-.020]],...c,pick(14,10,7,5));
   twin(()=>rod([[.15,.72,.43],[.09,.90,.47],[.07,1.00,.50]],.012,...c,5));
   drum([0,.955,.945],'y',[[.045,-.10],[.045,.02],[.036,.040],[.0005,.045]],...c,pick(12,9,6,5));}
  loft(0,[[1.02,.34,.52,.80],[1.07,.33,.52,.795],[1.22,.20,.54,.745],[1.27,.18,.55,.735]],...c,3.4);}
 // ---- the front: a dark cast grille in two halves behind bright frames, a shield between them, the pan under it ----
 const bars=[lin('#8b8b84'),C(.40,.66,.20)];
 twin(()=>{
  const lo=.598,up=x=>.785-.016*(x/.80)**2;
  grid(g,range(pick(16,10,6,3),u=>{const x=.822*u;return [lo-.03,lo,mix(lo,up(x),.5),up(x),up(x)+.012].map((y,i)=>prow(x,y,i&&i<4?.004:.012));}),deep,C(.6,.1,.1),true);
  if(!far)for(let j=0,n=pick(32,24,9,0);j<n;j++){
   const x=.090+(j+.5)*.715/n,w=.715/n*.39;
   const section=close?[[-1,.005],[-.76,.016],[-.41,.020],[.41,.020],[.76,.016],[1,.005]]:[[-1,.005],[0,.020],[1,.005]];
   grid(g,[.612,up(x)-.010].map(y=>section.map(([u,l])=>prow(x+u*w,y,l))),...bars,false);
  }
  const ring=[[.075,.604],[.060,.776],[.30,.780],[.79,.768],[.815,.700],[.800,.606],[.45,.600],[.075,.604]];
  if(hi)rib({g,grid,range},prow,dense(ring,close?.06:.14),.0085,.022,...BARE,true,close?4:2);
  // (the shield: broad above, narrow below)
  grid(g,range(pick(6,4,2,1),v=>{const y=mix(.590,.792,v),w=mix(.040,.066,smooth((v-.3)/.6));return [[0,.040],[w*.5,.040],[w*.85,.030],[w,.006]].map(([x,l])=>prow(x,y,l));}),...BARE,true);
  if(close)plate(ctx,{at:(x,y,l)=>prow(x,y,.041+l),out:()=>[0,0,-1],outline:[[0,.640],[.022,.640],[.026,.735],[0,.735]],holes:[],c:bars[0],m:bars[1],deep:0});
  // the pan: a shelf under the grille, a blade with a block for a number in the middle, a lower lip that droops to the middle; at the corner it stands up beside the wing and runs back in a point
  const P=(u,v)=>{const s=Math.min(1,u/.86),w=mix(.895,.800,smooth((v-.25)/.75)),x=w*s,foot=.285+.085*s**2.6,head=mix(.598,.628,smooth((s-.80)/.2)),y=mix(head,foot,v),p=prow(Math.min(x,.82),.62,0)[2]-dz(0),sec=v<.12?mix(.020,.095,smooth(v/.12)):v<.46?.095-.006*smooth((v-.12)/.1):mix(.089,.020,smooth((v-.46)/.54)**1.4),mid=(1-smooth((x-.160)/.012))*smooth((v-.14)/.04)*(1-smooth((v-.52)/.04))*.016,groove=-.012*smooth((x-.19)/.03)*(1-smooth((s-.90)/.08))*bump(v-.30,.10);
    const b=unit((u-.86)/.14);return [x+.018*Math.sin(b*Math.PI),y,dz(p-sec*(1-b)**.6-mid-groove+b*mix(.085,.300,smooth(v))*.9)];};
  grid(g,range(pick(40,24,11,6),u=>range(pick(22,13,6,3),v=>P(u,v))),...zinc,true);});
 // ---- the tail: one casting from side to side, widest at the lamps, its upper half drawn forward and up into the spoiler ----
 const T=(x,y,l=0)=>{const d=y<.79?mix(4.690,4.795,smooth((y-.595)/.195)):y<.985?4.795+.008*bump(y-.89,.1):mix(4.795,4.590,unit((y-.985)/.215)**1.35)+.020*smooth((y-.985)/.020);return [x,y,dz(d+l-.050*(x/.90)**4)];},wide=y=>y<.86?mix(.790,.912,smooth((y-.595)/.265)):y<1.0?.912:mix(.912,.795,smooth((y-1.0)/.19)),head=x=>1.198-.008*(x/.8)**2;
 const ys=[.595,.603,.63,.67,.71,.75,.782,.79,.84,.89,.94,.978,.986,.992,1.004,1.03,1.07,1.11,1.15,1.185,1.195],rows=hi?ys:ys.filter((_,i)=>i%3===0||i===20);
 twin(()=>{grid(g,rows.map((y,i)=>{const r=i===0?.02:i===rows.length-1?-.004:0;return range(pick(14,9,5,3),u=>{const x=wide(y)*(u**.8);return T(x,y+(i===rows.length-1?.004:0),r*-1-(u>.999?.012:0));});}),...zinc,true);
  // (its edge, and the back of it over the boot)
  grid(g,rows.map(y=>[T(wide(y),y,-.012),T(wide(y)-.004,y,-.060),T(wide(y)-.03,Math.max(y,.60),-.110)]),...zinc,true);
  grid(g,range(pick(10,7,4,2),u=>{const x=.792*u;return [T(x,1.198,.004),T(x,1.206,-.014),T(x,1.190,-.034),T(x,1.02,-.110)];}),...zinc,false);
  const R=(x,y,l)=>{const p=T(x,y,l);return p;};
  plate(ctx,{at:(x,y,l)=>R(x,y,l+.005),out:()=>[0,0,1],outline:soft([[.150,.800],[.850,.806],[.858,.890],[.845,.966],[.150,.970]],.016,hi?3:0),c:red,m:C(.34,.05,.62),deep:0,len:.16});
  // Carry the cast ribs around the tail curvature, leaving red in the valleys.
  if(!far)for(let j=0,n=pick(25,21,7,0);j<n;j++){
   const x=.162+(j+.5)*.676/n,w=.676/n*.37;
   const section=close?[[-1,.003],[-.89,.012],[-.55,.018],[.55,.018],[.89,.012],[1,.003]]:[[-1,.003],[0,.018],[1,.003]];
   grid(g,(close?[.812,.821,.884,.949,.958]:[.812,.958]).map(y=>
    section.map(([u,l])=>R(x+w*u,y,(y===.812||y===.958)&&close?.004:l))),...zinc,true);
  }
  if(hi){const f=(x,y,l)=>R(x,y,l);rib({g,grid,range},f,[[.0,.996],[.45,.996],[.86,.992]],.008,.014,...zinc,false,3);rib({g,grid,range},f,[[.0,.776],[.45,.776],[.84,.776]],.006,.012,...zinc,false,3);rib({g,grid,range},f,[[.0,.655],[.45,.655],[.80,.655]],.005,.008,...zinc,false,3);
   rib({g,grid,range},f,[[0,.958],[.118,.958],[.124,.950],[.124,.826],[.118,.818],[0,.818]],.006,.014,...zinc,false,3);}});
 // ---- underneath ----
 box(0,.352,2.25,1.36,.034,1.72,...zinc);box(0,.560,4.25,1.10,.05,.50,...zinc);box(0,.420,.36,1.02,.05,.36,...zinc);
 for(const [d,r] of [[F,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.030,...zinc,pick(10,8,5,4));
 if(!far)twin(()=>{for(let j=0;j<pick(5,5,3,0);j++)rod([[.66,.385,1.42+j*.07],[.79,.352,1.445+j*.07],[.83,.318,1.475+j*.07]],.024,...zinc,pick(8,6,4,3));box(.64,.405,1.33,.30,.07,.14,...zinc);box(.64,.450,Z-.54,.30,.07,.14,...zinc);});
 if(hi){rod([[0,.335,1.35],[0,.340,Z-.18]],.030,...zinc,8);drum([0,.385,Z],'z',[[.0005,-.16],[.06,-.14],[.115,-.05],[.120,.03],[.08,.10],[.0005,.12]],...zinc,pick(16,12,8,6));}
 // ---- the flank: door gaps that bow with it, the fold over the sill ----
 twin(()=>{if(!hi)return;line(side,[[1.772,.930],[1.755,.80],[1.752,.66],[1.770,.52],[1.786,.455]],.0055,...shut,.003);line(side,[[2.868,.945],[2.895,.86],[2.918,.74],[2.912,.60],[2.890,.480]],.0055,...shut,.003);
  for(const [a,b] of [[1.300,2.190],[2.640,3.240]])line(side,range(pick(7,5,3,2),u=>{const d=mix(a,b,u);return [d,mix(.452,.500,unit((d-1.2)/2))+.002];}),.0045,...shut,.003);});
 // ---- white printing: two stripes left of the middle, over scuttle, roof and boot; a round field with a 1 on each door ----
 for(const [x0,x1] of [[-.306,-.156],[-.146,.004]]){const n=pick(3,2,1,1);
  grid(g,range(pick(6,4,2,1),u=>{const d=mix(1.350,1.560,u);return range(n,v=>{const x=mix(x0,x1,v),p=bonnet(d,x);return [p[0],p[1]+.005,p[2]];});}),white,mat);
  const d0=front(-.15,HEAD)+.050,d1=back(-.15,HEAD)-.060;grid(g,range(pick(22,13,6,3),u=>{const d=mix(d0,d1,u);return range(n,v=>{const x=mix(x0,x1,v);return [x,roofY(x,d)+.005,dz(d)];});}),white,mat);
  grid(g,range(pick(14,9,4,2),u=>{const d=mix(4.000,4.585,u);return range(n,v=>{const x=mix(x0,x1,v),p=bonnet(d,x);return [p[0],p[1]+.006,p[2]];});}),white,mat);}
 const one=[[-.062,-.155],[.072,-.155],[.072,-.118],[.040,-.110],[.040,.150],[-.006,.150],[-.082,.108],[-.082,.070],[-.040,.078],[-.030,.066],[-.030,-.110],[-.062,-.118]];
 for(const s of [-1,1]){const at=(u,v,l)=>{const y=.672+v,p=side(2.415-s*u,Math.max(y,.507),l);return [s*p[0],y,p[2]]; /* (it hangs straight down over the fold) */},n=pick(40,26,14,10),o=()=>[s,0,0];
  plate(ctx,{at:(u,v,l)=>at(u,v,.004+l),out:o,outline:range(n,a=>[.258*Math.cos(a*2*Math.PI),.242*Math.sin(a*2*Math.PI)]).slice(0,-1),c:white,m:mat,deep:0,len:pick(.045,.06,.12,.3)});
  plate(ctx,{at:(u,v,l)=>at(u*1.05,v,.008+l),out:o,outline:one,c:ink,m:mat,deep:0,len:pick(.045,.06,.12,.3)});}
 // ---- one piece of cream plastic inside ----
 box(0,.50,2.60,1.10,.04,1.70,...W0);box(0,.950,1.86,1.34,.14,.18,...W0);box(0,.955,3.66,1.34,.04,.42,...W0);
 grid(g,range(pick(8,5,3,2),u=>{const q=2*u-1;return [[q*.70,.988,dz(1.665+.075*q*q)],[q*.70,1.024,dz(1.82)],[q*.70,1.028,dz(1.89)],[q*.70,.90,dz(1.90)]];}),...W0,true);
 twin(()=>{grid(g,range(pick(6,4,2,1),u=>{const d=mix(1.80,3.80,u);return [[.742,.985,dz(d)],[.735,.90,dz(d)]];}),...W0);
  loft(.33,[[2.10,.42,.50,.68],[2.22,.48,.50,.72],[2.46,.48,.50,.72],[2.52,.44,.52,.68]],...W0,3.2);loft(.33,[[2.44,.42,.62,1.02],[2.53,.48,.58,1.10],[2.62,.46,.58,1.11],[2.68,.38,.62,1.05]],...W0,3.2);
  loft(.275,[[2.94,.50,.50,.68],[3.06,.54,.50,.72],[3.34,.54,.50,.72]],...W0,3.2);loft(.275,[[3.30,.50,.62,1.02],[3.40,.54,.58,1.08],[3.50,.52,.58,1.08]],...W0,3.2);
  if(close)for(let j=0;j<5;j++){const x=.18+j*.075;rod([[x,.722,2.14],[x,.726,2.44]],.008,...W0,4);rod([[x,.724,2.98],[x,.726,3.30]],.008,...W0,4);}});
 {const x=-.33,y=1.03,d=2.03,a=g.n,R=.150;if(!far){rod([[x,.95,1.84],[x,y,d]],.020,...W0,6);g.tube(range(pick(26,18,12,8),u=>[x+R*Math.cos(u*2*Math.PI),y+R*.90*Math.sin(u*2*Math.PI),dz(d-.32*R*Math.sin(u*2*Math.PI))]),.017,.017,{sides:pick(7,5,4,3),c:cream,m:plastic});
  for(const q of [0,Math.PI,1.5*Math.PI])rod([[x,y,d],[x+R*Math.cos(q),y+R*.9*Math.sin(q),d-.32*R*Math.sin(q)]],.014,...W0,4);for(let i=a;i<g.n;i++){const k=i*17;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}}
 redlines(ctx,kit,[1.0,1.06],RED);
}});
export const pack={...pack0,openers:()=>({})};
