// The Custom Otto of the employees' 2008 holiday (P3114), hot pink under a black roof. A long wedge of a nose whose upper lip hangs over a dark mouth,
// flanks with a sharp edge under the windows, one long side window in a thin pink frame, and the black of the roof running on over the
// sail panels and the deck, narrowing, to the tail. Read off photographs of this car and of its two sisters; no scans, third-party meshes
// or badges. (The casting copies no real car: its size and figures are estimates, and so is the tail, which no photograph shows squarely.)
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
import {square} from './muscle-lines.js?v=1';
import {bare,rims} from './roadhouse.js?v=2';
const key='employee-2008-p3114';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.30,.40,.50,.60,.70,.80,.90,1],[0,.07,.15,.26,.42,.60,.78,.90,1]];
const L0=4.790,LID=1.480,BASE=.735,EDGE=d=>mix(.640,.715,unit((d-.3)/1.1)),GROOVE=.286;
// How much the cabin is drawn in towards the tail; half the width of the black that carries on from it over the deck; its height.
const PLAN=d=>.270*smooth((d-3.00)/1.40),SPINE=d=>BASE+.018-PLAN(d)-.070*smooth((d-4.10)/.66);
const HEEL=1.046,TAIL=4.752;
// The side window: [station, foot, head].
const GLASS=[[1.850,.990,.994],[1.960,.988,1.090],[2.080,.988,1.190],[2.200,.988,1.272],[2.280,.988,1.292],[2.700,.990,1.296],[2.900,1.008,1.284],[3.020,1.034,1.262],[3.110,1.066,1.226],[3.160,1.096,1.188],[3.180,1.136,1.142]];

const shape=square({
 thin:true,front:.930,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
 shoulder:[.095,.050],sill:.200,flare:[0,.5,.6],sidewall:[.004,.004],
 shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.30);return [.095-.050*e-.030*b,.050-.022*e-.012*b];},
 arches:[[.405,.012,0,1],[.425,.012,0,1]],
 body:[[0,.772,.738,.846],[.06,.790,.752,.862],[.18,.818,.774,.884],[.40,.852,.806,.906],[.70,.892,.842,.930],[1.00,.922,.874,.940],[1.40,.950,.908,.942],[1.80,.966,.940,.936],[2.30,.968,.952,.932],[2.80,.968,.964,.938],[3.20,.982,.998,.956],[3.60,1.000,1.026,.972],[4.00,.990,1.010,.968],[4.40,.950,.952,.940],[4.66,.908,.902,.902],[L0,.884,.872,.872]],
 nose:[[.392,.050],[.440,.036],[.520,.026],[.600,.016],[.680,.008],[.738,0]],
 tail:[[.462,.110],[.510,.072],[.570,.044],[.640,.026],[.740,.010],[.830,0],[.880,.006]],
 sweep:[.062,.045],
 roof:[[1.700,1.040],[1.860,1.152],[2.020,1.250],[2.140,1.302],[2.280,1.336],[2.520,1.352],[2.820,1.350],[3.140,1.322],[3.460,1.262],[3.800,1.176],[4.040,1.106],[4.160,1.070]],pull:.080,
 cabin:{a:1.630,b:2.110,c:3.300,d:4.240,base:BASE,roof:.585,door:2.600,quarter:3.180,outline:GLASS,singlePane:true,waist:true,crown:.020,round:.090,blend:.24,heel:HEEL,margin:[.930,.740],screenInset:[[0,1],[.070,.560]],trim:.010,frit:.920,paint:'#0c0d10',cap:'#0c0d10',plan:PLAN,cover:.500},
 seat:2.62,trimming:['#17181b','#24262b'],cuts:FINE,
 bonnet(d,x,{yc,yh,t,f}){return yc+(yh-yc)*f*f;},
 sideWidth(d,y,{w,top,axles}){
  let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,(k?.014:.010)*smooth((.090-q)/.070)*smooth((top-.030-y)/.09));});
  // the edge that runs from the corner of the nose to the tail: above it the flank leans in, below it lies a shallow hollow; the sill is tucked under
  const c=y-(top-.052),k=smooth((d-.02)/.5)*(1-smooth((d-4.30)/.45));
  return w-.004+(c>0?-c*mix(.25,.85,k):-k*.016*bump(c+.115,.085))-.045*smooth((.40-y)/.22)-.012*bump(d-2.45,.62)*bump(y-.52,.14)+o;
 },
 hem:(d,open)=>Math.max(open,d<.56?mix(.392,.214,smooth(d/.56)):d>4.02?mix(.206,.470,unit((d-4.02)/.64)):.200),floor:d=>d<.56?mix(.392,.214,smooth(d/.56))-.006:d>4.02?mix(.206,.470,unit((d-4.02)/.64))-.006:.195,
},{face:[[0,.87,.470,.700,-.072,.035,.022]]});

const features=kit=>{
 const {C,LIGHT,CHROME,METAL,steel,enamel,seal,range,tint,grid}=kit,{shop}=clubTools(kit),{hoop,tag,turning}=parts26(kit),rim=rims('redline',{cap:'#8b8e92',c:'#e2e5e8'});
 const gloss=C(.16,.05,.89),satin=C(.42,.1,.35),chrome=[steel,CHROME],cover=[.0037,.0040,.0052],ink=[.010,.011,.013],deep=[.004,.005,.007];
 const beam=(ctx,f,a,b,n,sec,c,m,form)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=form(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.stern));
 return {[key](ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.22),body=[paint,PAINT],n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  // the black deck: it takes up the line of the backlight, narrows, and sinks into the edge of the tail
  const TOP=d=>mix(HEEL+.032,bonnet(TAIL,0)[1]+.004,unit((d-4.120)/(TAIL-4.120))),ridge=(d,x,l=0)=>{const w=SPINE(d),k=unit(Math.abs(x)/w),y=TOP(d)-.012*k*k;return [x,mix(y,bonnet(d,x)[1]-.012,smooth((k-.90)/.10))+l,dz(d)];};
  twin(()=>{
   grid(g,range(close?14:hi?8:4,t=>{const d=mix(4.060,TAIL+.004,t);return [...range(close?5:3,u=>u*.88),.92,.95,.975,1].map(k=>ridge(d,k*SPINE(d)));}),cover,gloss);
   // ---- nose: the mouth under the lip, upright bars, a body-coloured bar in the middle, the plated floor of the mouth ----
   blob(prow,[[-.02,.492,.686],[.640,.492,.686],[.740,.504,.686],[.786,.530,.680]],ink,satin,.003,{n,across:5,r0:0,r1:.020,rim:far?null:[.006,...chrome,.010]});
   if(hi){const N=hero?22:close?14:8;for(let j=0;j<N;j++){const x=.040+(j+.5)*.700/N;line(prow,[[x,.500],[x,.680]],hero?.0032:close?.0045:.008,[.085,.088,.094],METAL,.010);}
    beam(ctx,prow,0,.030,2,[[.486,.004],[.500,.030],[.680,.022],[.692,.004]],...body,(u,s)=>s);}
   beam(ctx,prow,0,.745,n,[[.524,.002],[.520,.022],[.504,.030],[.494,.024],[.488,.002]],...chrome,(u,[y,l])=>[y+.022*smooth((u-.62)/.125),l]);
   // ---- tail: two long lamps in a dark panel, the plated lip under them ----
   blob(stern,[[-.02,.636,.800],[.700,.638,.800],[.780,.654,.792]],ink,satin,.003,{n,across:3,r0:0,r1:.016,rim:null});
   blob(stern,[[.200,.660,.776],[.226,.656,.780],[.706,.658,.780],[.744,.670,.770]],[.52,.018,.016],LIGHT,.010,{n:hero?14:close?10:5,across:close?5:2,r0:.012,r1:.012,rim:null});
   if(hi)for(const x of [.335,.470,.605])line(stern,[[x,.660],[x,.776]],.0050,ink,satin,.016);
   beam(ctx,stern,0,1.050,n,far?[[.590,.004],[.545,.060],[.500,-.01]]:[[.596,-.006],[.590,.040],[.576,.060],[.548,.066],[.520,.056],[.506,.030],[.500,-.01]],...chrome,(u,[y,l])=>{const k=smooth((u-.60)/.40);return [y+.010*k,l>0?l*mix(1,.55,k)*(.25+.75*smooth((1.05-u)/.05)):l];});
   // ---- four short plated pipes out of the sill behind the front wheel ----
   if(!hi)box(.900,.240,1.640,.090,.066,.420,...chrome);else for(let j=0;j<4;j++){const d=1.455+j*.112;rod([[.760,.300,d-.030],[.850,.256,d],[.915,.238,d+.012],[.962,.234,d+.018]],.037,...chrome,close?14:8);if(close)drum([.964,.234,d+.018],'x',[[.031,.002],[.027,-.012],[.0005,-.014]],ink,satin,12);}
   // the dark trim that lies on the body between the seats and the glass
   grid(g,range(close?16:hi?8:5,t=>{const d=mix(1.700,4.160,t),w=BASE-PLAN(d)-.016;return [.470,mix(.470,w,.5),Math.max(.472,w)].map(x=>bonnet(d,x,.005));}),ink,satin);
   if(far)return;
   // ---- the frames of the glass, thin and pink ----
   {const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];},low=GLASS.map(([d,a])=>[d,a]),top=GLASS.map(([d,,b])=>[d,b]).reverse();line(P,[...low,...top,low[0]],hi?.0085:.014,...body,.006);
    const W=(u,t,l)=>{const q=screen(0,t,u);return [q[0],q[1]+l*.8,q[2]-l*.6];};if(hi)line(W,[...range(6,t=>[.945*t,.985]),...range(8,t=>[.945,.985-.955*t])],.0075,...body,.006);}
   // ---- bonnet: the groove across the nose, the lid, a low scoop in the body's colour, the ribs of the cowl ----
   line(bonnet,range(close?10:hi?6:3,t=>[GROOVE-.014*t*t*t,.740*t]),.0110,deep,seal,.005);
   line(bonnet,[...range(close?10:hi?8:4,t=>{const d=mix(.320,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.680]],.0055,deep,seal,.004);line(bonnet,range(close?10:hi?6:3,t=>[LID+.004*t,.700*(1-t)]),.0130,deep,seal,.006);
   {const D=close?[.700,.708,.730,.80,.92,1.06,1.20,1.32,1.40]:[.700,.730,1.06,1.40],W=d=>mix(.315,.285,unit((d-.70)/.70)),H=d=>.046*smooth((d-.694)/.036)*(1-smooth((d-.98)/.42));
    grid(g,D.map(d=>[[0,1],[.5,1],[.90,.99],[.96,.90],[1,.45],[1.03,-.05]].map(([k,h])=>bonnet(d,k*W(d),h*H(d)+.001))),...body);}
   if(hi)for(let j=0;j<(close?15:8);j++){const x=.026+j*(close?.0440:.084);line(bonnet,[[1.522,x],[1.580,x]],.0075,shut,seal,.003);}
   // ---- deck: two pairs of ribs behind the backlight, in the black ----
   if(hi)for(const d of [3.930,3.985])line((a,x,l)=>{const q=screen(2,(a-3.300)/.940,x/Math.max(.1,BASE-PLAN(a)));return [q[0],q[1]+l,q[2]];},[[d,.090],[d-.020,.330]],.0110,[.020,.021,.024],gloss,.007);
   // ---- flank: two slanting door lines and a low one, the step over the sill ----
   if(hi){line(side,[[1.700,.915],[1.716,.860],[1.724,.560],[1.744,.310],[1.790,.285],[2.700,.285],[2.745,.315],[2.790,.560],[2.812,.880],[2.800,.940]].flatMap(([d,y],i,a)=>i&&close?[[mix(a[i-1][0],d,.5),mix(a[i-1][1],y,.5)],[d,y]]:[[d,y]]),.0048,shut,seal,.004);}
  });
  if(!far){
   // the plated base: what shows of it under the nose and under the tail
   box(0,.270,.520,1.02,.090,.28,steel,METAL);box(0,.345,4.300,1.10,.080,.34,steel,METAL);
   box(0,.196,2.360,1.30,.030,1.75,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.032,ink,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.030,.0010],[R-.032,.0060],[R-.052,.0060],[R-.054,.0010]],[.72,.016,.020],enamel);}
  rim(ctx,kit,{turning,hoop});
  if(hero)tag(ctx,.718,stern(0,.718,.014)[2],1,'OTTO',[.012,.012,.013],[.86,.86,.84],.250,.080);
 }};
};
// The lid turns up at the cowl, behind the sharp nose that stays where it is.
export const pack={shapes:{[key]:shape},wheels:{[key]:{...bare}},features,openers:(kit,api)=>({[key]:coupeBay(kit,api,{LID,EDGE,half:.640,high:.908,lip:9,D:.165,Y:-.040,start:.305,shelf:-.090})})};
