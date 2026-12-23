// A two-door hardtop of 1966 stood high for the drag strip, without a bonnet over its blown eight: one of the
// 2023 Red Line Club releases, in the form of road26.js.
// From the maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// The bay between the wings: where it begins and ends, half its width.
const BAY=[.060,1.270],bay=d=>.585+.045*smooth((d-.1)/.9);
const SEAM=[[1.430,.990],[1.414,.900],[1.410,.500],[1.430,.418],[2.650,.418],[2.690,.450],[2.704,.600],[2.710,.990]];

export const SHAPES23C={
 snova:{
  fan:32,thin:true,front:.655,length:4.505,fairing:.10,crisp:.012,clearance:.026,ownDoors:true,
  shoulder:[.075,.060],sill:.290,flare:[0,.5,.6],
  arches:[[.378,.012,.110,.965],[.470,-.240,.092,.812]],
  body:[[0,.916,.922,.852],[.04,.944,.948,.876],[.12,.960,.966,.892],[.35,.976,.982,.902],[.65,.988,.992,.905],[1.0,.998,.998,.906],[1.38,1.006,1.000,.906],[1.9,1.006,.998,.904],[2.7,1.002,.994,.904],[3.2,.998,.990,.905],
   [3.6,.990,.982,.904],[4.0,.972,.964,.900],[4.30,.948,.946,.890],[4.46,.922,.928,.880],[4.505,.896,.908,.868]],
  nose:[[.400,.060],[.560,.020],[.700,0],[.800,.014],[.870,.036],[.922,.060]],
  tail:[[.420,.050],[.600,.010],[.750,0],[.860,.006],[.908,.012]],
  sweep:[.050,.030],
  roof:[[1.46,1.092],[1.58,1.204],[1.70,1.300],[1.81,1.346],[2.00,1.368],[2.40,0],[2.92,1.370],[3.10,1.344],[3.24,1.292],[3.40,1.204],[3.56,1.108],[3.68,1.034]],pull:.070,
  cabin:{a:1.370,b:1.800,c:3.180,d:3.740,base:.752,roof:.600,door:2.700,quarter:3.170,taper:.40,crown:.035,round:.075,blend:.24,margin:[.930,.900],trim:.026,header:.056,chrome:true,frit:1.030,lean:-.03},
  seat:2.36,trimming:['#c4cad2','#8790a0',true],cuts:[[0,.04,.10,.17,.25,.34,.43,.52,.61,.70,.79,.89,1],[0,.10,.22,.38,.55,.70,.86,1]],
  lid:{start:BAY[0],end:BAY[1],half:bay,open:.46},
  bonnet(d,x,{w,yc,yh,t,f}){
   // ahead of the bay only the wings stand up; a fine blade along the top of each wing
   if(d<BAY[0]+.001&&x<.560)return .800;
   return yc+(yh-yc)*f*f+.004*Math.exp(-(((x-w+.105)/.018)**2));
  },
  sideWidth(d,y,{w,t,axles}){
   // drawn in above and below the line at its waist, a shallow hollow under it, out again at the sill
   const h=y-.728,line=h>0?-.026*smooth(h/.20):-.016*smooth(-h/.07)-.030*smooth((.52-y)/.26);
   let o=0;axles.forEach(([a,r],k)=>{const cy=k?.160:r+.012,R=k?.470:.378,q=Math.hypot(d-a,y-cy)-R;o=Math.max(o,.014*smooth((.052-q)/.045));});
   return w+line+o*smooth((.70-y)/.10);
  },
  hem:(d,open)=>Math.max(open,mix(.410,0,smooth((d-.27)/.03)),mix(0,mix(.418,.440,unit((d-3.86)/.6)),smooth((d-3.835)/.03))),
  floor:d=>d<.655?.400:mix(.280,.410,smooth((d-3.55)/.35)),
 },
};

export const WHEELS23C={
 // steel racing discs in a deep bright dish; narrow ones with small slots in front
 snova:{matt:false,bright:true,count:10,lip:.040,holes:[.112,.0150,1.2],caliper:'#33363a',dish:.040,hub:true,front:{bright:true,count:8,lip:.016,holes:[.128,.0140,1.4],caliper:'#33363a',dish:.012,cap:'#c9ccd0'}},
};

export function features23c(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {spin,turned,shop}=clubTools(kit),{blade,dense}=forms26(kit),{hoop,branded}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),frost=C(.30,.80,.22),deep=[.004,.005,.007],ink=[.010,.011,.013],nickel=[.74,.71,.64],bright=[.62,.65,.68],orange=[.80,.17,.012],alloy=[.44,.45,.47],pewter=[.17,.175,.21];
 return {
 snova(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,patch,line,twin,blob,prow,stern,screen}=ctx,{rod,drum,box,tip}=shop(ctx),{rF,rR}=G,shut=tint(paint,.15);
  const form=(x,rows,c,m,{e=4,seg=14,sub=1}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:far?6:hero?seg:close?10:hi?6:4,sub:close?sub:1,c,m});
  twin(()=>{
   // ---- nose: a black panel between two bright lamp housings ----
   blob(prow,[[-.02,.590,.852],[.560,.590,.852],[.625,.600,.846]],[.012,.013,.015],gloss,.004,{n:10,across:4,r0:0,r1:.012});
   blob(prow,[[.632,.598,.900],[.690,.590,.912],[.800,.590,.912],[.868,.602,.900]],steel,CHROME,.012,{n:close?14:8,across:close?6:3,r0:.024,r1:.028});
   {const q=prow(.752,.755,.020),at=turned([.752,.755,q[2]],[.05,.02,-1]),n=close?(hero?36:22):hi?10:6;
    if(hi)spin(g,at,[[.108,-.012],[.106,.012],[.098,.022],[.092,.010]],n,steel,CHROME);
    spin(g,at,[[.093,.008],[.070,.022],[.040,.030],[.0004,.033]],n,[.76,.78,.80],LENS);
    if(hero)spin(g,at,[[.036,.0305],[.030,.0335]],n,bright,LENS);}
   // Bumper: a deep bright pressing, its ends turned round the wings, three slots in it.
   const F=[[.402,-.02],[.408,.040],[.430,.062],[.500,.070],[.552,.078],[.574,.062],[.580,-.02]];
   blade(ctx,prow,0,far?[[.405,0],[.50,.072],[.578,0]]:F,steel,CHROME,{end:1.08,tuck:.034});
   if(close)for(const [a,b] of [[-.02,.180],[.255,.440],[.490,.590]])blob(prow,[[a,.448,.522],[b,.448,.522]],[.030,.031,.034],satin,.073,{n:8,across:3,r0:a<0?0:.018,r1:.018,rim:[.005,steel,CHROME,.078]});
   if(far)return;
   // ---- sides ----
   if(hi)line(side,close?dense(SEAM,.10):SEAM,.0042,shut,seal,.003);
   if(hi)line(side,[[1.395,.980],[1.392,.300]],.0036,shut,seal,.003);
   patch(side,[[2.480,.902,.912],[2.495,.890,.922],[2.610,.890,.922],[2.632,.896,.916]],steel,CHROME,.018,3,3);if(hi)drum([side(2.625,.862,.004)[0],.862,2.625],'x',[[.015,-.004],[.015,.006],[.0005,.007]],steel,CHROME,10);
   // (a dull metal sill from wheel to wheel)
   grid(g,range(hi?12:4,t=>{const d=mix(1.030,2.955,t);return [[.392,.002],[.386,.016],[.350,.020],[.300,.012],[.288,-.03]].map(([y,l])=>side(d,y,l));}),pewter,C(.38,.70,.25));
   blob(side,[[.150,.780,.806],[.232,.780,.806]],orange,LENS,.006,{n:6,across:2,r0:.006,r1:.006,rim:[.004,steel,CHROME,.006]});
   // the black vents across the foot of the screen
   if(close)for(let j=0;j<15;j++){const x=.030+j*(close?.040:.095);line(bonnet,[[1.306,x],[1.352,x]],.0105,shut,seal,.004);if(close)line(bonnet,[[1.306,x+.020],[1.352,x+.020]],.0060,paint,PAINT,.007);}
   // bright frames round both screens, two short blades
   if(hi){const m=close?9:4,tube=(k,q,w)=>g.tube(q.map(([t,u])=>{const p=screen(k,t,u);return [p[0],p[1]+.004,p[2]+(k?.003:-.003)];}),w,w,{sides:hero?6:4,c:[.70,.71,.72],m:frost});
    tube(0,[...range(4,t=>[.030,t*.94]),...range(m,t=>[mix(.04,.97,t),.965]),...range(m,t=>[.985,.965*(1-t)]).slice(1)],.0135);
    tube(2,[...range(m,t=>[.020,t*.94]),...range(m,t=>[mix(.05,.95,t),.950]).slice(1),...range(m,t=>[.970,.94*(1-t)]).slice(1)],.0135);}
   if(close){const p=(t,h)=>{const q=screen(0,mix(.06,.20,t),mix(.06,.62,t));return [q[0],q[1]+h,q[2]-.008];};g.tube([p(0,.012),p(.5,.016),p(1,.012)],.0050,.0045,{sides:4,c:ink,m:satin,up:[0,1,0]});}
   // ---- tail: upright lamps in bright frames, bumper with deep ends ----
   blob(stern,[[.808,.640,.892],[.866,.640,.892]],[.60,.050,.030],LIGHT,.010,{n:8,across:4,r0:.012,r1:.016,rim:[.011,steel,CHROME,.014]});
   if(close)blob(stern,[[.814,.745,.775],[.860,.745,.775]],[.80,.80,.80],LENS,.016,{n:6,across:2,r0:.004,r1:.004});
   blade(ctx,stern,0,(hi?[[.452,-.02],[.458,.040],[.480,.062],[.535,.070],[.550,.066],[.560,.082],[.600,.084],[.616,.064],[.622,-.02]]:[[.456,0],[.54,.075],[.620,0]]),steel,CHROME,{end:1.08,back:true,tuck:.030});
   if(close)blob(stern,[[.700,.440,.632],[.790,.440,.632]],steel,CHROME,.082,{n:8,across:4,r0:.022,r1:.022});
   line(bonnet,[[3.800,0],[3.800,.660],[3.830,.700],[4.440,.690]],.0036,shut,seal,.003);line(stern,dense([[0,.876],[.690,.876]],.12),.0036,shut,seal,.003);
   // ---- under it: rails, straight axle on leaf springs, shocks, ladder bars ----
   if(!hi)return;
   rod([[0,rF,S.front],[G.trackF/2-.08,rF,S.front]],.030,dark,satin);rod([[.40,.385,.10],[.40,rF+.040,.50],[.40,rF+.035,.80],[.40,.420,1.22]],.018,ink,satin);
   rod([[.52,rF+.02,.60],[.50,.62,.52]],.024,ink,satin);if(close)for(let j=0;j<6;j++)drum([.512-.003*j,.36+j*.032,.590-j*.010],'y',[[.030,-.006],[.036,0],[.030,.006]],ink,satin,10);
   box(.400,.360,2.00,.075,.085,2.50,dark,satin);rod([[.46,rR-.09,3.36],[.44,.300,2.45]],.018,grey,METAL);
   // headers: four pipes a side down out of the bay into a cone
   for(let j=0;j<(close?4:2);j++)rod([[.30,.720,.56+j*.150],[.44,.690,.60+j*.140],[.470,.520,.78+j*.080],[.450,.360,1.02+j*.030]],.024,nickel,METAL,close?10:5);
   rod([[.450,.365,1.03],[.445,.335,1.24],[.440,.330,1.46]],.048,nickel,METAL,close?14:7);
  });
  // The tank: a polished bottle in two orange straps, set across the nose; a silver box on the tail.
  drum([0,.700,-.012],'x',[[.0005,-.235],[.040,-.226],[.070,-.196],[.080,-.150],[.080,.150],[.070,.196],[.040,.226],[.0005,.235]],steel,CHROME);
  if(hi)for(const x of [-.105,.105])drum([x,.700,-.012],'x',[[.0810,-.013],[.0860,-.010],[.0860,.010],[.0810,.013]],orange,enamel);
  {const z=stern(0,.76,0)[2]-dz(0);form(0,[[z-.02,.285,.650,.892],[z+.062,.280,.655,.888],[z+.084,.250,.675,.870]],[.56,.57,.59],frost,{e:5,seg:18});if(close)rod([[-.09,.800,z+.086],[0,.768,z+.092],[.09,.800,z+.086]],.0045,[.30,.31,.33],METAL,4);}
  // ---- the engine, wholly in the open: block, blower on a tall manifold, two carburettors under scoops ----
  box(0,.690,.86,.42,.34,.70,dark,satin);form(0,[[.520,.30,.800,.945],[.545,.34,.790,.955],[1.110,.34,.790,.955],[1.135,.30,.800,.945]],nickel,METAL,{e:5,seg:16});
  form(0,[[.560,.270,.945,1.130],[.585,.315,.935,1.142],[1.080,.315,.935,1.142],[1.105,.270,.945,1.130]],nickel,CHROME,{e:4,seg:hero?24:16});
  if(hi)for(let j=0;j<(close?9:4);j++)box(0,1.040,.620+j*(close?.0525:.140),.338,.185,.014,nickel,CHROME);
  for(const d of [.705,.955]){
   box(0,1.165,d,.215,.055,.205,nickel,CHROME);
   form(0,[[d-.105,.150,1.185,1.275],[d-.095,.175,1.182,1.288],[d+.085,.175,1.182,1.288],[d+.095,.150,1.185,1.275]],nickel,CHROME,{e:5,seg:14});
   if(!far){form(0,[[d-.060,.105,1.285,1.345],[d-.052,.122,1.283,1.356],[d+.050,.122,1.283,1.356],[d+.058,.105,1.285,1.345]],nickel,CHROME,{e:5,seg:14});if(hi)drum([0,1.356,d],'y',[[.034,-.004],[.034,.004],[.026,.004],[.024,-.02]],ink,satin,close?14:8);
    if(close)for(const s of [-1,1]){for(const q of [-.055,.045])drum([s*.090,1.235,d+q],'x',[[.013,-s*.004],[.013,s*.010],[.0005,s*.012]],steel,CHROME,8);rod([[s*.110,1.215,d-.05],[s*.122,1.200,d],[s*.110,1.215,d+.05]],.0055,[.52,.05,.03],rubber,4);}}
  }
  if(!far){
   twin(()=>{
    // valve covers lying far over on their banks, orange breathers, leads
    const v=g.n;g.loft([[.560,.130],[.580,.160],[1.090,.160],[1.110,.130]].map(([d,w])=>({z:dz(d),x:0,w,top:.050,bot:-.050,e:3.6})),{seg:close?16:8,sub:1,c:nickel,m:CHROME});if(close)for(let j=0;j<5;j++)g.box(-.045+j*.0225,.052,dz(.835),.007,.010,.44,nickel,CHROME);
    const a=-.68,co=Math.cos(a),sn=Math.sin(a);for(let i=v;i<g.n;i++){const o=i*17,x=g.v[o],y=g.v[o+1],nx=g.v[o+3],ny=g.v[o+4];g.v[o]=.335+x*co-y*sn;g.v[o+1]=.880+x*sn+y*co;g.v[o+3]=nx*co-ny*sn;g.v[o+4]=nx*sn+ny*co;}
    for(const d of [.66,1.01])spin(g,turned([.368,.918,dz(d)],[.63,.78,0]),[[.026,-.004],[.026,.030],[.020,.038],[.0005,.040]],close?14:7,orange,enamel);
    if(close)for(let j=0;j<4;j++)rod([[.405,.840,.62+j*.145],[.330,.985,.68+j*.120],[.150,.960,1.150]],.0062,ink,rubber,4);
   });
   // belt drive on the nose, guards of bolts round it, idler, crank pulley
   drum([0,1.030,.520],'z',[[.0005,-.050],[.046,-.050],[.074,-.045],[.074,.030]],nickel,CHROME);drum([0,.690,.500],'z',[[.0005,-.026],[.060,-.026],[.092,-.022],[.092,.045]],nickel,CHROME);if(hi)drum([.095,.860,.505],'z',[[.0005,-.020],[.034,-.020],[.036,.030]],nickel,CHROME,12);
   twin(()=>grid(g,[[.077,1.034],[.095,.690]].map(([x,y])=>[[x,y,dz(.474)],[x,y,dz(.540)]]),black,rubber));
   if(hero)twin(()=>{for(let j=0;j<8;j++){const t=j/7;drum([mix(.128,.165,t),mix(1.105,.770,t),.545],'z',[[.013,.01],[.013,-.010],[.0005,-.012]],nickel,CHROME,7);}});
   drum([0,1.030,.468],'z',[[.030,.01],[.030,-.006],[.018,-.010],[.0005,-.010]],[.03,.03,.034],satin,14);
   // a flat silver tank ahead of it, magneto behind, hoses, bright bolts along the walls of the bay
   form(0,[[.205,.42,.830,.878],[.225,.47,.822,.890],[.345,.47,.822,.890],[.365,.42,.830,.878]],alloy,frost,{e:5,seg:18});if(hi)drum([.085,.889,.285],'y',[[.026,-.004],[.026,.014],[.0005,.018]],orange,enamel,12);
   box(0,.690,.285,.62,.250,.060,ink,grille);if(close)rod([[-.170,.850,.350],[-.200,.840,.450],[-.130,.800,.540]],.026,ink,rubber,10);
   drum([0,.985,1.165],'y',[[.044,-.10],[.050,0],[.050,.046],[.034,.066],[.0005,.068]],[.55,.05,.02],enamel,16);
   if(hi)twin(()=>{grid(g,range(5,t=>{const d=mix(.100,1.240,t),x=bay(d)-.016;return [[x,bonnet(d,x)[1]-.030],[x-.030,.860],[x-.130,.780],[x-.150,.560]].map(([u,y])=>[u,y,dz(d)]);}),ink,satin,true);form(.500,[[1.050,.12,.800,.925],[1.065,.15,.795,.935],[1.180,.15,.795,.935],[1.195,.12,.800,.925]],ink,satin,{e:5});});
   // rear axle with a bright cover, twin pipes
   rod([[-.62,rR,S.front+G.WB],[.62,rR,S.front+G.WB]],.045,dark,satin);drum([0,rR,S.front+G.WB+.06],'z',[[.150,-.12],[.150,.02],[.110,.075],[.0005,.095]],steel,METAL);
   for(const x of [-.200,.200])tip(x,.372,4.400,.036);
  }
  // Raised letters on the slicks; a turned step in each rim.
  if(close){branded(ctx,1,'CHASER',.300,.054,.46,1.95);if(hero)branded(ctx,1,'CHASER',.300,.054,.46,-1.95);}
  if(close)hoop(ctx,1,[[.168,-.034],[.158,-.040],[.150,-.044]],bright,METAL);
 },
 };
}

export function openers23c(kit,{doors}){
 return {
 // Two long doors on a pale cabin.
 snova(ctx,parts){
  doors(ctx,parts,{seam:SEAM,post:1.620,hinge:[8,.900,.70,1.430],wide:[.450,.940],
   tub:{w:.74,y0:.400,d0:1.300,d1:3.050,cushion:.22,ty:.10,rug:[.05,.055,.065]}});
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES23C,wheels:WHEELS23C,features:features23c,openers:openers23c};
