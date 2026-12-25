// The low two-door hardtop drawn from a Buick of 1951, a convention car of 2005: a rounded roof on a bright drip rail, three oval ports in each
// front wing, a broad band that falls down the flank to a covered hind wheel, a long swelling hind wing with a panel pressed in it, a tall red
// lamp in the end of each tail. In the form of road05.js. From photographs of the casting and published dimensions; no scans, third-party
// meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.280,.620,smooth((d+.05)/1.45)),LID=1.480,L0=5.340;
const SEAM=[[1.985,.985],[1.950,.880],[1.930,.300],[1.960,.250],[3.330,.250],[3.360,.285],[3.372,.560],[3.392,.800],[3.380,.985]];
const HEM=[[0,.275],[.30,.225],[.50,.205],[1.4,.190],[3.6,.190],[4.4,.205],[5.0,.240],[5.34,.270]];
// The sweep on the flank: [distance, height of its middle, half its width].
const SWEEP=[[.420,.655,.012],[.90,.630,.018],[1.40,.600,.024],[1.90,.566,.030],[2.40,.530,.036],[2.84,.482,.042],[3.16,.420,.050],[3.42,.340,.056],[3.58,.268,.054],[3.66,.215,.044]];
// The panel pressed in the hind wing: a line that runs round it.
const PANEL=[[3.560,.440],[3.700,.565],[3.920,.640],[4.260,.668],[4.700,.660],[5.020,.640],[5.090,.600],[5.060,.560],[4.900,.530]];
const along=(rows,d)=>{for(let k=1;k<rows.length;k++)if(d<=rows[k][0]){const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));}return rows[rows.length-1][1];};

export const SHAPES05={
 sofine51:{
  thin:true,front:.900,length:L0,fairing:.12,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.170,.130],sill:.190,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.50),b=smooth((d-1.0)/.7);return [.180-.040*e-.085*b,.140-.020*e-.060*b];},
  arches:[[.390,.004,0,1],[.200,-.350,.34,.66]],
  body:[[0,.836,.770,.750],[.04,.880,.812,.805],[.12,.924,.852,.858],[.30,.962,.892,.900],[.60,.994,.920,.928],[1.00,1.020,.944,.942],[1.50,1.036,.958,.948],[2.20,1.030,.950,.948],[2.90,1.020,.944,.950],[3.30,1.014,.960,.958],[3.70,1.006,.978,.966],[4.10,.996,.980,.966],[4.60,.970,.956,.950],[5.00,.918,.912,.920],[5.24,.862,.868,.886],[L0,.832,.840,.860]],
  nose:[[.250,.150],[.330,.080],[.430,.030],[.540,.006],[.630,0],[.720,.010],[.790,.028]],
  tail:[[.250,.130],[.330,.060],[.430,.022],[.560,.002],[.660,0],[.760,.010],[.840,.030]],
  sweep:[.150,.120],
  roof:[[1.720,1.060],[1.840,1.166],[1.970,1.274],[2.110,1.366],[2.260,1.420],[2.500,1.458],[2.850,1.480],[3.250,1.478],[3.600,1.450],[3.860,1.396],[4.040,1.322],[4.200,1.226],[4.360,1.118],[4.460,1.052]],pull:.060,
  cabin:{a:1.660,b:2.150,c:3.880,d:4.500,base:.760,roof:.580,door:3.290,quarter:4.060,drop:.30,crown:.046,round:.115,blend:.24,margin:[.920,.860],trim:.012,header:.074,pillarless:true,frit:1.040},
  columns:12,seat:2.86,trimming:['#c9c8c0','#7c7f82'],cuts:FINE,
  bonnet(d,x,{yc,yh,f}){
   // a lid that stands proud between two hollows and draws in towards the nose
   const on=smooth((d-.06)/.24)*(1-smooth((d-LID)/.10)),e=x-EDGE(d);
   return yc+(yh-yc)*f*f+on*(.012*(1-smooth((e+.110)/.130))-.012*bump(e-.030,.095));
  },
  sideWidth(d,y,{w,t,top,axles}){
   const [f]=axles,q=Math.hypot(d-f[0],Math.max(0,y-f[1]))-f[1],o=.012*smooth((.070-q)/.050)*smooth((top-.010-y)/.09);
   // the front wing's line falls across the door; the hind wing stands out from a round shoulder ahead of the wheel and runs to the lamps
   const line=mix(.905,.700,smooth((d-.30)/2.60)),fall=.016*smooth((line+.060-y)/.150)*(1-smooth((d-2.20)/.80))*smooth((d-.12)/.30);
   const hip=.030*smooth((d-3.40-.34*Math.max(0,.80-y))/.26)*smooth((.930-y)/.100);
   const inside=smooth((d-3.66-.5*Math.max(0,.52-y))/.12)*smooth((5.06-d)/.10)*smooth((.640-y)/.05);
   return w-.016+fall+hip+.012*inside+.004*Math.sin(Math.PI*Math.min(1,t*1.15))-.060*t**3+o;
  },
  hem:(d,open)=>Math.max(open,along(HEM,d)),floor:d=>along(HEM,d)+.004,
 },
};
export const WHEELS05={
 // bright wheels with a deep ring of slots and a small cap, a broad whitewall round them
 sofine51:{count:10,width:.0300,lip:.026,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.90,1.0,1.10,1.55],cap:'#d9dcdf',wall:[.008,.080]},
};

export function features05(kit){
 const {C,lin,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 sofine51(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum,lamp}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
  twin(()=>{
   // ---- nose: a wide mouth with a bright lip and nine teeth on a bar; lamps sunk in the wings ----
   blob(prow,[[-.02,.440,.690],[.420,.442,.684],[.540,.452,.660],[.600,.490,.610]],coal,satin,.003,{n,across:4,r0:0,r1:.050,rim:[.016,...chrome,.020]});
   if(hi)for(const x of [.045,.135,.225,.315,.405,.495])blob(prow,[[x-.026,.400,.640],[x-.018,.370,.668],[x+.018,.370,.668],[x+.026,.400,.640]],...chrome,.052,{n:close?8:4,across:close?7:3,r0:.016,r1:.016,rim:[.006,...chrome,.034]});
   if(hi)line(prow,[[0,.730],[0,.800]],.0130,...chrome,.012);
   {const x=.655,y=.690,p=prow(x,y,0);lamp([x,y,p[2]-dz(0)-.004],[.16,.04,-1],.090,{ring:steel,c:[.80,.80,.78],out:.028,bucket:.05});}
   beam(ctx,prow,0,1.110,n,!hi?[[.384,.010],[.322,.084],[.262,.0]]:[[.388,.000],[.384,.046],[.366,.074],[.324,.086],[.288,.074],[.266,.046],[.262,.000]],...chrome,(u,[y,l])=>{const k=smooth((u-.72)/.36);return [y+.010*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.12-u)/.05)):l];});
   // ---- tail: a tall red lamp in the end of each wing in a bright hood, slots between them, a bumper with two guards ----
   blob(stern,range(close?8:hi?5:3,t=>{const a=Math.PI*(1-t),q=Math.max(.16,Math.sin(a));return [.800+.046*Math.cos(a),.745-.120*q,.745+.120*q];}),ruby,LIGHT,.034,{n:close?12:hi?6:4,across:close?8:3,r0:.030,r1:.030,rim:!hi?null:[.012,...chrome,.030]});
   if(hi)for(const y of [.500,.535])line(stern,[[0,y],[.560,y]],.0085,...chrome,.010);
   if(hi)for(const [f,l] of [[prow,.080],[stern,.062]])blob(f,[[.330,.270,.440],[.344,.254,.462],[.392,.254,.462],[.406,.270,.440]],...chrome,l,{n:close?8:4,across:close?6:3,r0:.020,r1:.020});
   beam(ctx,stern,0,1.060,n,!hi?[[.360,.010],[.310,.064],[.262,.0]]:[[.364,.000],[.360,.036],[.344,.060],[.312,.068],[.282,.060],[.264,.036],[.260,.000]],...chrome,(u,[y,l])=>{const k=smooth((u-.66)/.40);return [y+.006*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.07-u)/.05)):l];});
   // ---- the bright drip rail and window frames; a post that leans forward between the two panes ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.075,B=1.052,N=close?8:hi?5:3,tone=[[.52,.53,.54],gloss];
    const R=[[3.990,T(3.86)-.060],[4.060,1.200],[4.080,1.130],[4.050,1.075],[3.980,B]];
    const whole=[[2.020,B],[2.050,1.130],[2.110,1.215],[2.190,T(2.2)-.010],...range(N,t=>{const d=mix(2.30,3.80,t);return [d,T(d)];}),...R,...range(close?9:4,t=>[mix(3.86,2.02,t),B])];
    line(P,whole,hi?.017:.020,...tone,.016);if(hi)line(P,whole,.006,...chrome,.0225);
    line(P,range(hi?4:2,t=>[mix(3.310,3.200,t),mix(B,T(3.2),t)]),.020,...tone,.018);if(hi)line(P,[[2.360,B],[2.390,T(2.39)]],.007,...chrome,.014);
    line(P,[[2.02,1.150],[2.10,1.280],[2.20,T(2.2)+.040],...range(N,t=>{const d=mix(2.32,3.80,t);return [d,T(d)+.040];}),[3.96,T(3.86)-.010],[4.080,1.235],[4.180,1.130],[4.230,1.060]],hi?.014:.018,...tone,.018);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.136,0],[.140,.120],[.160,.230]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.200,LID-.030,t);return [d,EDGE(d)+.012];}),[LID,.580],[LID+.004,0]],.0062,deep,seal,.006);
   if(hi)line(bonnet,dense([[4.600,0],[4.600,.560],[4.640,.610],[5.160,.560],[5.200,.500],[5.205,0]],.14),.0044,shut,seal,.004);
   if(hi)for(const d of [1.560,1.580,1.600])line(bonnet,[[d,.180],[d,.420]],.0045,deep,seal,.003);
   // ---- flank: the round-fronted door, the fine bright edge from the front wheel to the tail, lamps at the ends ----
   if(hi)line(side,dense(SEAM,close?.10:.2),.0048,shut,seal,.004);
   // the sweep: a round-faced band that widens as it falls to the foot of the hind wing
   {const at=d=>{let i=1;while(i<SWEEP.length-1&&SWEEP[i][0]<d)i++;const [a,b]=[SWEEP[i-1],SWEEP[i]],t=unit((d-a[0])/(b[0]-a[0]));return [mix(a[1],b[1],t),mix(a[2],b[2],t)];},D=hi?range(close?26:13,t=>mix(.420,3.66,1-(1-t)**1.5)):SWEEP.filter((_,i)=>i%2===0).map(q=>q[0]);
    const nrm=d=>{const [y0]=at(d-.03),[y1]=at(d+.03),q=Math.hypot(.06,y1-y0);return [(y0-y1)/q,.06/q];};
    grid(g,D.map(d=>{const [y,w]=at(d),[nx,ny]=nrm(d);return (hi?[[-1,-.004],[-.86,.010],[0,.018],[.86,.010],[1,-.004]]:[[-1,.004],[0,.016],[1,.004]]).map(([k,l])=>side(d+nx*w*k,y+ny*w*k,l));}),[.27,.275,.28],gloss);}
   if(hi)line(side,range(close?10:5,t=>[mix(3.80,5.26,t),along(HEM,mix(3.80,5.26,t))+.022]),.0080,...chrome,.004);
   // the skirt over the hind wheel, a lamp on each post
   if(hi)line(side,dense(PANEL,close?.07:.14),.0050,shut,seal,.004);
   // three oval ports in each front wing, each with four slats
   if(hi)for(const d of [1.200,1.440,1.680]){const y=mix(.742,.722,(d-1.2)/.48),O=range(close?20:10,t=>{const a=t*2*Math.PI;return [d+.072*Math.cos(a),y+.032*Math.sin(a)];});
    grid(g,O.map(([a,b])=>[side(a,b,.010),side(d,y,.012)]),deep,seal,true);line(side,O,.0095,...chrome,.016);for(const k of [-.036,-.012,.012,.036])line(side,[[d+k-.006,y-.026],[d+k+.006,y+.026]],.0052,...chrome,.018);}
   if(hi){const p=side(2.080,.985,0);rod([[p[0]-.03,1.000,2.060],[p[0]+.050,1.060,2.070]],.009,...chrome,6);g.loft([[-.050,.30],[-.034,.80],[.010,1],[.044,.70],[.060,.20]].map(([v,k])=>({z:dz(2.070+v),x:p[0]+.060,w:.092*k,top:1.095+.044*k,bot:1.095-.044*k,e:2.1})),{seg:close?14:8,sub:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.360,.450])drum([x,.225,4.800],'z',[[.0005,-.40],[.030,-.40],[.030,.10],[.025,.104],[.022,.06],[.0005,.05]],...chrome,close?16:8);
  });
  // (the brow over the grille takes its picture from above, like the lid behind it)
  for(let i=0;i<g.n;i++){const k=i*17,[nx,ny,nz]=[g.v[k+3],g.v[k+4],g.v[k+5]];if(g.v[k+9]===PAINT[0]&&nz<-.5&&ny<.44&&ny>-.7&&g.v[k+1]>.34&&g.v[k+2]<dz(.25)&&Math.abs(g.v[k])<.80){const q=Math.sqrt((1-.44**2)/(nx*nx+nz*nz));g.v[k+3]=nx*q;g.v[k+4]=.44;g.v[k+5]=nz*q;}}
  if(!far){
   box(0,.200,2.520,1.44,.028,2.50,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hero)tag(ctx,.440,stern(0,.440,.014)[2],1,'LIMELITE',[.012,.012,.013],[.86,.86,.84],.200,.052);
 },
 };
}

export function openers05(kit,api){
 return {
 // The narrow lid turns up at the cowl, over a painted bay.
 sofine51:coupeBay(kit,api,{LID,EDGE,half:.280,high:1.000,lip:9,D:.080,Y:.050,start:.140,shelf:-.070}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES05,wheels:WHEELS05,features:features05,openers:openers05};
