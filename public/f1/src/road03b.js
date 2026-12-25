// The panel van of 1956, a club car of 2003, in the form of road12o.js: wings that stand clear of the body at both ends, a tall blind box
// with a pressed panel in its side, a blown eight through a high bonnet, plated steps between the wings.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {tower10} from './road10b.js?v=2';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.10,.24,.42,.60,.78,.90,1]];
// The lid: its half width and rear edge. The foot of the glass, the skin's end, the tail doors [half width, foot, top].
const EDGE=d=>mix(.500,.735,unit(d/1.30)),LID=1.340,BELT=1.262,L0=4.720,GATE=[.655,.470,1.690],HOLE=[.480,1.225],HALF=.225;
const SEAM=[[1.610,1.200],[1.555,1.120],[1.530,1.000],[1.530,.440],[1.550,.414],[2.470,.414],[2.492,.440],[2.492,1.120],[2.478,1.200]];
// The eight under its hats, as tower10 takes it. WING: how far the front one still stands out of the body, 0 to 1.
const MILL={hole:HOLE,half:HALF,K:1.24,up:.930,mid:.870,well:false};
const WING=d=>1-smooth((d-1.300)/.070);

export const SHAPES03B={
 panel56:{
  thin:true,front:.860,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,
  shoulder:[.090,.075],sill:.300,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((L0-d)/.20),k=smooth((d-1.2)/.4);return [.090+.020*k-.040*e-.040*b,.075+.035*k-.030*e-.040*b];},
  arches:[[.420,-.030,.02,.98],[.424,-.060,.045,.955]],
  body:[[0,.985,.905,.890],[.04,1.018,.930,.922],[.10,1.062,.948,.946],[.20,1.132,.958,.962],[.35,1.206,.962,.974],[.60,1.276,.964,.978],[.95,1.318,.970,.978],[1.15,1.330,.988,.978],[1.32,1.336,1.036,.978],[1.50,1.332,1.118,.978],[1.75,1.296,1.164,.978],[2.60,1.270,1.168,.978],[4.20,1.264,1.166,.978],[4.48,1.250,1.156,.974],[4.63,1.222,1.134,.962],[L0,1.172,1.092,.940]],
  nose:[[.300,.070],[.360,.030],[.460,.004],[.560,0],[.740,.010],[.860,.026],[.930,.046],[.990,.070]],
  tail:[[.300,.040],[.360,.010],[.450,0],[.620,.012],[.800,.036],[.950,.066],[1.050,.094],[1.160,.128]],
  sweep:[.060,.026],
  roof:[[1.530,1.312],[1.575,1.410],[1.640,1.545],[1.700,1.664],[1.780,1.732],[1.930,1.776],[2.230,1.802],[2.800,1.818],[3.500,1.818],[4.000,1.806],[4.160,1.784],[4.230,1.736],[4.300,1.625],[4.400,1.440],[4.500,1.250]],pull:.040,
  lid:{start:HOLE[0],end:HOLE[1],half:()=>HALF,open:.66},
  cabin:{a:1.500,b:1.740,c:4.180,d:4.540,base:.838,roof:.708,door:2.430,quarter:2.470,drop:.050,closed:true,flat:true,low:.30,crown:.034,round:.090,blend:.20,margin:[.930,.900],trim:.014,header:.105,pillarless:true,pull:[.080,.050,-.006,-.006]},
  seat:2.15,trimming:['#1c1e26','#2a2e3a'],cuts:FINE,
  bonnet(d,x,{w,yc,yh}){
   // a high lid with round shoulders standing well above the wings, a low flat fold down its middle
   const X=EDGE(d)+mix(.050,.095,unit(d/.4)),k=1-smooth((x-X+.075)/Math.min(.180,Math.max(.06,w-.060-X+.075)));
   return yh+(yc-yh)*k-.022*Math.min(1,x/X)**2*k;
  },
  sideWidth(d,y,{w,t,top,axles}){
   // the body between the wings lies well inside them; a crease under the glass; a rolled lip round the arches
   let o=0;for(const [a,r] of axles){const q=Math.hypot(d-a,Math.max(0,y-.330))-r-.005;o=Math.max(o,.012*smooth((.075-q)/.050)*smooth((.86-y)/.06));}
   const f=WING(d),k=smooth((d-1.36)/.2)*(1-smooth((d-4.52)/.12));
   return w-.008-.118*(1-f)*(1-.75*smooth((y-.985)/.10))+(1-f)*k*(.006*bump(y-1.090,.030)-.008*bump(y-1.045,.024))-.040*smooth((.44-y)/.16)*f-.012*smooth((.60-y)/.2)*(1-f)+o*f;
  },
  hem:(d,open)=>Math.max(open,d<1.44?.310:d>2.86?mix(.310,.345,smooth((d-4.3)/.4)):.405),floor:d=>.330,
 },
};
export const WHEELS03B={
 // bright five-spoke wheels, the spokes widening towards the rim
 panel56:{count:5,width:.0330,lip:.028,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.80,1.05,1.45,2.00],cap:'#d9dcdf'},
};

export function features03b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 const tower=tower10(kit);
 return {
 panel56(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,rear,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // Points of the tail over the crease of the body: (across, height).
  const back=(x,y,l=0)=>{if(y<=BELT-.070)return rear(x,y,l);let lo=0,hi=1;for(let k=0;k<16;k++){const m=(lo+hi)/2;if(screen(2,m,0)[1]>y)lo=m;else hi=m;}const w=screen(2,lo,1)[0],p=screen(2,lo,Math.min(1,Math.abs(x)/w));return [x,p[1],p[2]+l];};
  twin(()=>{
   // ---- face: a wide mouth with round upper corners in a bright frame, barred both ways ----
   blob(prow,[[-.02,.520,.776],[.540,.520,.776],[.590,.532,.764],[.614,.560,.736]],deep,satin,.003,{n:hero?18:close?12:6,across:close?5:3,r0:0,r1:.030});
   {const P=[[0,.790],[.300,.790],[.540,.790],[.594,.774],[.622,.734],[.626,.650],[.622,.564],[.594,.524],[.540,.508],[.300,.508],[0,.508]];
    line(prow,hi?dense(P,close?.07:.30):P.filter((_,i)=>i%2===0),hi?.022:.030,...chrome,.012);if(close)line(prow,dense(P,.07),.012,...chrome,.022);
    if(hi)beam(ctx,prow,0,.612,close?8:4,[[.690,-.004],[.686,.030],[.668,.042],[.640,.042],[.620,.030],[.616,-.004]],...chrome);}
   const half=()=>.612;
   if(hi)for(let j=1;j<(hero?6:close?5:3);j++){const y=mix(.520,.776,j/(hero?6:close?5:3));line(prow,[[0,y],[.306,y],[.600,y]],close?.0042:.007,[.50,.52,.55],METAL,.012);}
   if(hi)for(let j=0;j<(hero?9:close?7:3);j++){const x=(hero?.034:close?.043:.10)+j*(hero?.067:close?.086:.20);line(prow,[[x,.524],[x,.648],[x,.772]],close?.0036:.006,[.50,.52,.55],METAL,.010);}
   // Lamps in the ends of the wings under a painted brow, small round lamps below them.
   disc(prow,.756,.760,.010,!hi?[[.098,.0005,.012,clear,LENS]]:close?[[.112,.100,.004,ink,satin],[.100,.086,.018,...chrome],[.086,.050,.014,clear,LENS],[.050,.0005,.028,clear,LENS]]:[[.106,.088,.014,...chrome],[.088,.0005,.016,clear,LENS]]);
   if(hi)disc(prow,.756,.545,.010,[[.044,.034,.010,...chrome],[.034,.0005,.020,[.95,.40,.04],LENS]]);
   // Plain bright bumpers that turn the corner.
   beam(ctx,prow,0,1.200,n,(far?[[.452,.004],[.380,.070],[.262,-.02]]:[[.452,-.01],[.448,.050],[.432,.070],[.390,.076],[.340,.070],[.300,.052],[.272,.030],[.262,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.86)/.32);return [y,l>0?l*mix(1,.50,k)*(.25+.75*smooth((1.21-u)/.05)):l];});
   beam(ctx,stern,0,1.180,n,(far?[[.452,.004],[.390,.070],[.292,-.02]]:[[.452,-.01],[.448,.050],[.432,.068],[.394,.074],[.350,.066],[.320,.048],[.302,.028],[.292,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.86)/.32);return [y,l>0?l*mix(1,.50,k)*(.25+.75*smooth((1.19-u)/.05)):l];});
   // ---- tail: two doors with a window across them, tall lamps at the corners ----
   drum([.886,.700,4.700],'z',[[.062,-.05],[.064,.006],[.058,.016],[.050,.014]],...chrome,close?20:hi?10:6);drum([.886,.700,4.700],'z',[[.051,.012],[.034,.024],[.0005,.028]],ruby,LIGHT,close?18:hi?10:6);
   blob(back,[[-.02,1.340,1.560],[.330,1.340,1.560],[.372,1.360,1.540]],[.018,.022,.028],gloss,.004,{n:hero?16:close?10:5,across:close?5:3,r0:0,r1:.030,rim:far?null:[.012,ink,satin,.012]});
   if(far)return;
   // ---- bonnet: its shut line, a vent across the cowl, wipers, the frame of the glass ----
   line(bonnet,[[.205,0],[.205,.480],...range(close?12:hi?9:4,t=>{const d=mix(.235,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.700],[LID+.004,0]],.0068,deep,seal,.004);
   if(hi){const [a,b]=HOLE,r=.040,edge=[[a,0],[a,HALF-r],[a+.012,HALF-.012],[a+r,HALF],[b-r,HALF],[b-.012,HALF-.012],[b,HALF-r],[b,0]];line(bonnet,dense(edge,close?.08:.2).map(([d,x])=>[d+(d<.7?-.006:.006),x+(x>HALF-.05?.006:0)]),.0120,ink,satin,.005);}
   if(close)for(let j=0;j<(hero?13:7);j++){const x=.030+j*(hero?.0500:.100);line(bonnet,[[1.400,x],[1.430,x]],.0085,deep,seal,.003);}
   if(close)rod([[.26,1.345,1.505],[.32,1.375,1.545],[.06,1.425,1.575]],.0050,ink,satin,5);
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.970);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- flank: door, side glass in a bright frame, handle, the filler flap, the line of the wing ----
   if(hi){line(side,dense(SEAM.slice(1,-1),close?.14:.40),.0050,shut,seal,.003);if(close)line(side,dense([[1.346,1.110],[1.340,.980],[1.350,.700],[1.350,.330]],.12),.0045,shut,seal,.003);}
   {const at=(d,y,l=0)=>{const p=pane(d,Math.min(y,rail(d)[1]-.02));return [p[0]+l,p[1],p[2]];};
    if(hi)g.tube(dense([[1.796,1.290],[1.812,1.450],[1.846,1.602],[1.882,1.632],[2.352,1.646],[2.392,1.616],[2.396,1.300],[2.372,1.276],[1.816,1.274],[1.796,1.290]],close?.12:.3).map(([d,y])=>at(d,y,.004)),.0085,.006,{sides:close?6:4,c:steel,m:CHROME});}
   blob(side,[[2.300,1.030,1.050],[2.322,1.026,1.054],[2.440,1.026,1.054],[2.456,1.032,1.048]],...chrome,.020,{n:10,across:3,r0:.010,r1:.008});
   // (the painted post and sill round the door glass, over the edges of the pane)
   if(hi){const at=(d,y)=>{const p=pane(d,Math.min(y,rail(d)[1]-.012));return [p[0]+.003,p[1],p[2]];},edge=y=>y<1.450?mix(1.798,1.814,unit((y-1.290)/.160)):mix(1.814,1.850,(y-1.450)/.152),lead=y=>1.532+.500*(y-1.312);
    grid(g,range(close?10:5,t=>{const y=mix(1.215,1.634,t);return range(3,u=>at(mix(lead(y)+.006,edge(y),u),y));}),paint,PAINT);
    grid(g,range(close?10:5,t=>{const d=mix(1.620,2.460,t);return [1.200,1.235,1.282].map(y=>at(d,y));}),paint,PAINT,true);
    grid(g,range(4,t=>[2.390,2.452].map(d=>at(d,mix(1.215,1.652,t)))),paint,PAINT);}
   if(close)line(side,[[2.600,.960],[2.600,1.090],[2.618,1.106],[2.770,1.106],[2.788,1.090],[2.788,.960],[2.770,.944],[2.618,.944],[2.600,.960]],.0045,shut,seal,.003);
   // paint over the ends of the pane: the door's top and rear edge
   if(hi){const at=(d,y)=>{const p=pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+.003,p[1],p[2]];};
    grid(g,range(close?10:5,t=>{const d=mix(1.760,2.500,t);return [0,.5,1].map(u=>at(d,mix(1.640,1.760,u)));}),paint,PAINT,true);
    grid(g,range(4,t=>[2.440,2.500].map(d=>at(d,mix(1.200,1.700,t)))),paint,PAINT);grid(g,range(close?10:5,t=>{const d=mix(1.560,2.500,t);return [1.170,1.215].map(y=>at(d,y));}),paint,PAINT,true);}
   // the panel pressed in the side of the box
   if(hi){const at=(d,y,l=0)=>{const p=pane(d,Math.min(y,rail(d)[1]-.02));return [p[0]+l,p[1],p[2]];},P=dense([[2.560,1.330],[2.560,1.620],[2.600,1.662],[4.060,1.652],[4.110,1.610],[4.230,1.350],[4.200,1.306],[2.590,1.300],[2.560,1.330]],close?.08:.2);line(at,P,.0110,paint,PAINT,.007);if(close)line(at,P.map(([d,y])=>[mix(d,3.35,.012),mix(y,1.48,.05)]),.0040,shut,seal,.002);}
   // plated steps between the wings
   g.loft([[1.450,.100,.300,.372],[1.475,.150,.292,.384],[2.900,.150,.292,.384],[2.930,.100,.300,.372]].map(([d,w,b,t])=>({x:.872,z:dz(d),w,bot:b,top:t,e:6})),{seg:close?16:hi?8:5,sub:1,c:steel,m:CHROME});
   if(close)for(let j=0;j<4;j++)g.box(.830+j*.028,.386,dz(2.19),.010,.004,1.36,ink,satin);
   // ---- the tail doors' lines, hinges and handle ----
   {const [w,y0,y1]=GATE;line(back,dense([[0,y0],[w-.03,y0],[w,y0+.03],[w,1.12],[w-.020,1.25],[w-.060,y1-.05],[w-.11,y1],[0,y1]],hero?.08:.2),.0060,shut,seal,.005);line(back,dense([[0,y0],[0,1.29]],hero?.08:.3),.0060,shut,seal,.005);if(hi)line(back,[[0,1.54],[0,y1]],.0060,shut,seal,.005);}
   if(hi)for(const y of [.660,1.060])blob(back,[[.640,y-.014,y+.014],[.700,y-.014,y+.014]],paint,PAINT,.016,{n:5,across:3,r0:.006,r1:.006});
   if(hi)drum([.560,.270,4.560],'z',[[.0005,-.30],[.034,-.30],[.034,.14],[.029,.144],[.026,.10],[.0005,.09]],...chrome,close?16:8);
  });
  // ---- the rear wings, and the end of the front ones behind the wheel: a round crest, a flat side, a hem that follows the arch ----
  const shell=(d0,d1,crest,out,arch,floor)=>twin(()=>{const m=hero?32:close?14:hi?8:6,q=hero?8:close?5:hi?3:2,ends=[0,.012,.04,.09,.16],T=[...ends,...range(m-8,t=>mix(.22,.78,t)),...ends.map(t=>1-t).reverse()].filter((_,i,a)=>close||i%2===0||i===a.length-1);
   const rows=T.map(t=>{const d=mix(d0,d1,t),y1=crest(d),x1=out(d),c=arch&&Math.abs(d-arch[0])<arch[2]?arch[1]+Math.sqrt(arch[2]**2-(d-arch[0])**2):0,y0=Math.max(floor,c);
    const p=[...range(q,u=>{const a=u*Math.PI/2;return [mix(.790,x1,Math.sin(a)),y1-.085*(1-Math.cos(a))];}),...[.35,.72,1].map(u=>[x1-.010*u*u,mix(y1-.085,y0,u)]),[x1-.050,y0+.004]];return p.map(([x,y])=>[x,y,dz(d)]);});
   grid(g,rows,paint,PAINT);
  });
  const round=(d,a,b)=>{const u=unit((d-a)/.110),v=unit((b-d)/.075);return Math.sqrt(1-(1-u)**2)*(.35+.65*Math.sqrt(1-(1-v)**2));};
  shell(2.870,4.708,d=>.958-.110*(1-Math.sqrt(1-(1-unit((d-2.87)/.16))**2))-.030*smooth((d-3.60)/.7)-.110*smooth((d-4.34)/.36)**2,d=>mix(.838,.976,round(d,2.870,4.722)),[Z,G.rR-.060,.424],.345);
  shell(1.284,1.482,d=>.972-.150*(1-Math.sqrt(1-unit((d-1.284)/.198)**4)),d=>mix(.838,.975,Math.sqrt(1-unit((d-1.284)/.198)**3)),null,.312);
  if(!far){
   if(hi)blob(back,[[.030,.960,.988],[.046,.956,.992],[.170,.956,.992],[.186,.962,.986]],...chrome,.024,{n:8,across:3,r0:.008,r1:.008});
   box(0,.330,2.24,1.50,.030,1.70,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
  }
  if(!hero)tower(ctx,MILL); // (up close the opener stands it in the bay, once the lid has been cut free)
  // One red line on each tyre.
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.036,.0010],[R-.038,.0060],[R-.054,.0060],[R-.056,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.560,stern(0,.560,.018)[2],1,'PANEL 56',[.012,.012,.013],[.86,.86,.84],.260,.084);
 },
 };
}

export function openers03b(kit,api){
 return {
 // The high lid turns up at the cowl round the blower, which stays where it is.
 panel56:coupeBay(kit,api,{LID,EDGE,half:.520,high:1.334,lip:9,D:.050,Y:.160,start:.205,nose:.090,shelf:-.060,floor:.420,plant:ctx=>tower10(kit)({...ctx,twin:f=>kit.pair(ctx.g,f)},MILL)}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES03B,wheels:WHEELS03B,features:features03b,openers:openers03b};
