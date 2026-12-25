// The step-side pick-up of 1956, a collector car of 2014, on the cab of road03b.js brought down over its wheels: black wings that stand clear of the
// body at both ends, one bright bar from lamp to lamp, a tube of a scoop on the bonnet, an open bed with plated gear in it.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.10,.24,.42,.60,.78,.90,1]];
// The lid: its half width and rear edge. The skin's end; the bed [front, tail, half width, floor]; the scoop [mouth, end].
const EDGE=d=>mix(.500,.735,unit(d/1.24)),LID=1.265,L0=4.600,BED=[2.590,4.540,.660,.560],SCOOP=[.560,1.020];
const SEAM=[[1.500,1.030],[1.452,.960],[1.440,.850],[1.440,.300],[1.460,.274],[2.340,.274],[2.362,.300],[2.362,.960],[2.350,1.040]];
// WING: how far the front one still stands out of the body, 0 to 1.
const WING=d=>1-smooth((d-1.240)/.070);

export const SHAPES14J={
 truck56:{
  thin:true,front:.800,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,
  shoulder:[.090,.075],sill:.190,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=smooth((d-2.45)/.05),k=smooth((d-1.2)/.4);return [.090+.020*k-.040*e-.080*b,.075+.035*k-.030*e-.082*b];},
  arches:[[.372,-.010,0,1],[.400,-.020,.02,.98]],
  body:[[0,.842,.768,.890],[.04,.874,.790,.922],[.10,.914,.808,.946],[.20,.974,.820,.962],[.35,1.040,.826,.974],[.60,1.102,.832,.978],[.95,1.144,.842,.978],[1.12,1.158,.862,.978],[1.26,1.164,.908,.978],[1.42,1.160,.982,.978],[1.65,1.134,1.024,.978],[2.40,1.108,1.028,.978],[2.490,1.080,1.026,.978],[2.520,1.054,1.050,.730],[4.40,1.050,1.046,.730],[L0,1.046,1.042,.726]],
  nose:[[.190,.080],[.250,.036],[.340,.006],[.440,0],[.600,.010],[.720,.026],[.790,.046],[.850,.070]],
  tail:[[.240,.030],[.340,.006],[.500,0],[.900,0],[1.040,.006]],
  sweep:[.060,.026],
  roof:[[1.440,1.146],[1.490,1.250],[1.552,1.390],[1.612,1.508],[1.690,1.586],[1.840,1.634],[2.050,1.654],[2.220,1.648],[2.330,1.616],[2.390,1.550],[2.436,1.380],[2.480,1.110]],pull:.040,
  lid:{open:BED[3]-.006,start:BED[0],end:BED[1],half:d=>d<2.3?EDGE(d)+mix(-.032,.014,unit(d/.4)):BED[2],c:'#000000',m:[.8,0,0]},
  cabin:{a:1.400,b:1.680,c:2.340,d:2.500,base:.838,roof:.700,door:2.300,quarter:2.330,drop:.050,flat:true,low:.30,crown:.034,round:.100,blend:.20,margin:[.930,.900],trim:.014,header:.105,pillarless:true,pull:[.080,.050,-.010,-.012]},
  seat:2.02,trimming:['#1a1a1c','#6a2c10'],cuts:FINE,
  bonnet(d,x,{w,yc,yh}){
   if(d>2.50)return yh+.003;
   // a high lid with round shoulders standing well above the wings, a low flat fold down its middle
   const X=EDGE(d)+mix(.050,.095,unit(d/.4)),k=1-smooth((x-X+.075)/Math.min(.180,Math.max(.06,w-.060-X+.075)));
   return yh+(yc-yh)*k-.022*Math.min(1,x/X)**2*k;
  },
  sideWidth(d,y,{w,t,top,axles}){
   // the body between the wings lies well inside them; a crease under the glass; a rolled lip round the arches
   let o=0;for(const [a,r] of axles){const q=Math.hypot(d-a,Math.max(0,y-.310))-r-.005;o=Math.max(o,.012*smooth((.075-q)/.050)*smooth((.74-y)/.06));}
   if(d>2.505)return w;
   const f=WING(d),k=smooth((d-1.30)/.2)*(1-smooth((d-2.36)/.12));
   return w-.008-.118*(1-f)*(1-.75*smooth((y-.850)/.10))+(1-f)*k*(.006*bump(y-.955,.030)-.008*bump(y-.910,.024))-.040*smooth((.34-y)/.14)*f-.012*smooth((.46-y)/.2)*(1-f)+o*f;
  },
  hem:(d,open)=>Math.max(open,d<1.40?.205:d>2.50?mix(.260,.300,smooth((d-4.2)/.4)):.255),floor:d=>.235,
 },
};
export const WHEELS14J={
 // a red disc of eight wedges behind a bright lip
 truck56:{matt:true,count:8,width:.0300,lip:.026,twist:0,caliper:'#1c1d20',dish:.026,hub:true,taper:[.80,.95,1.10,1.30],cap:'#8a1410'},
};

export function features14j(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 const form26=({g,dz,hero,close,hi},x,rows,c,m)=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e:5})),{seg:hero?18:close?12:hi?8:6,sub:1,c,m});
 return {
 truck56(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  twin(()=>{
   // ---- face: a long slot between the lamps with one bright bar in it that swells to a point in the middle ----
   blob(prow,[[-.02,.500,.632],[.560,.500,.632],[.640,.516,.622]],deep,satin,.003,{n:hero?18:close?12:6,across:close?5:3,r0:0,r1:.030,rim:!hi?null:[.008,...chrome,.012]});
   beam(ctx,prow,0,.650,far?3:n,far?[[.590,.004],[.566,.050],[.540,.004]]:[[.602,-.004],[.598,.034],[.582,.050],[.556,.050],[.540,.034],[.536,-.004]],...chrome,(u,[y,l])=>{const k=1-smooth(u/.17);return [y+(y<.57?-.030*k:.006*k),l>0?l+.026*k:l];});
   if(hi)for(const y of [.518,.618])line(prow,[[0,y],[.306,y],[.600,y]],.0042,[.50,.52,.55],METAL,.012);
   // Lamps in the ends of the wings under a painted brow, small round lamps below them.
   disc(prow,.762,.600,.010,!hi?[[.098,.0005,.012,clear,LENS]]:close?[[.112,.100,.004,ink,satin],[.100,.086,.018,...chrome],[.086,.050,.014,clear,LENS],[.050,.0005,.028,clear,LENS]]:[[.106,.088,.014,...chrome],[.088,.0005,.016,clear,LENS]]);
   if(hi)disc(prow,.762,.430,.010,[[.044,.034,.010,...chrome],[.034,.0005,.020,[.95,.40,.04],LENS]]);
   // A painted chin rolls under in front; behind, a plain bright bumper.
   beam(ctx,stern,0,.760,n,(far?[[.392,.004],[.330,.070],[.262,-.02]]:[[.392,-.01],[.388,.050],[.372,.068],[.334,.074],[.300,.066],[.282,.048],[.266,.028],[.262,-.03]]),...chrome,(u,[y,l])=>[y,l>0?l*(.25+.75*smooth((.77-u)/.05)):l]);
   // ---- tail: a drop gate, a round lamp in the back of each wing ----
   drum([.856,.600,4.560],'z',[[.056,-.05],[.058,.006],[.052,.016],[.044,.014]],...chrome,close?20:hi?10:6);drum([.856,.600,4.560],'z',[[.045,.012],[.030,.024],[.0005,.028]],ruby,LIGHT,close?18:hi?10:6);
   if(far)return;
   // ---- bonnet: its shut line, a vent across the cowl, wipers, the frame of the glass ----
   line(bonnet,[[.165,0],[.165,.430],[.172,.480],[.188,.515],...range(close?12:hi?9:4,t=>{const d=mix(.230,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.700],[LID+.004,0]],.0068,deep,seal,.004);
   // a plated tube for a scoop on a flat foot, let into the lid
   if(hi){const [a,b]=SCOOP,q=d=>bonnet(d,0)[1];if(close)grid(g,range(3,t=>[0,.055,.070].map((x,i)=>{const d=mix(a+.05,b-.06,t);return [x,q(d)+(i===2?-.004:.022),dz(d)];})),...chrome);}   if(close)for(let j=0;j<(hero?13:7);j++){const x=.030+j*(hero?.0500:.100);line(bonnet,[[1.310,x],[1.338,x]],.0085,deep,seal,.003);}
   if(close)rod([[.26,1.172,1.420],[.32,1.204,1.462],[.06,1.256,1.492]],.0050,ink,satin,5);
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.970);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- flank: door, side glass in a bright frame, handle, the filler flap, the line of the wing ----
   if(hi){line(side,dense(SEAM.slice(1,-1),close?.14:.40),.0050,shut,seal,.003);if(close)line(side,dense([[1.280,.960],[1.276,.850],[1.286,.600],[1.286,.250]],.12),.0045,shut,seal,.003);}
   {const at=(d,y,l=0)=>{const p=pane(d,Math.min(y,rail(d)[1]-.02));return [p[0]+l,p[1],p[2]];};
    if(hi)g.tube(dense([[1.640,1.130],[1.660,1.270],[1.710,1.430],[1.760,1.470],[2.200,1.478],[2.240,1.450],[2.250,1.140],[2.226,1.116],[1.660,1.114],[1.640,1.130]],close?.12:.3).map(([d,y])=>at(d,y,.004)),.0085,.006,{sides:close?6:4,c:steel,m:CHROME});}
   blob(side,[[2.170,.880,.900],[2.192,.876,.904],[2.310,.876,.904],[2.326,.882,.898]],...chrome,.020,{n:10,across:3,r0:.010,r1:.008});
   // (the painted post and sill round the door glass, over the edges of the pane)
   if(hi){const at=(d,y)=>{const p=pane(d,Math.min(y,rail(d)[1]-.012));return [p[0]+.003,p[1],p[2]];},edge=y=>y<1.270?mix(1.642,1.662,unit((y-1.130)/.140)):mix(1.662,1.730,(y-1.270)/.190),lead=y=>1.436+.440*(y-1.146);
    grid(g,range(close?10:5,t=>{const y=mix(1.060,1.470,t);return range(3,u=>at(mix(lead(y)+.006,edge(y),u),y));}),paint,PAINT);
    grid(g,range(close?10:5,t=>{const d=mix(1.520,2.340,t);return [1.045,1.080,1.122].map(y=>at(d,y));}),paint,PAINT,true);
    grid(g,range(4,t=>[2.244,2.330].map(d=>at(d,mix(1.060,1.500,t)))),paint,PAINT);}
   // paint over the ends of the pane: the door's top and rear edge
   if(hi){const at=(d,y)=>{const p=pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+.003,p[1],p[2]];};
    grid(g,range(close?10:5,t=>{const d=mix(1.700,2.350,t);return [0,.5,1].map(u=>at(d,mix(1.476,1.620,u)));}),paint,PAINT,true);
    }
   // plated steps between the wings
   g.loft([[1.390,.100,.190,.244],[1.410,.150,.184,.254],[2.830,.150,.184,.254],[2.850,.100,.190,.244]].map(([d,w,b,t])=>({x:.872,z:dz(d),w,bot:b,top:t,e:6})),{seg:close?16:hi?8:5,sub:1,c:coal,m:satin});
   if(close)for(let j=0;j<4;j++)g.box(.830+j*.028,.256,dz(2.12),.010,.004,1.36,...chrome);
   // ---- the gate's lines and clasps; two pipes that end before the hind wing ----
   if(hi){line(stern,dense([[0,.420],[.640,.420],[.660,.440],[.660,1.030]],.1),.0060,shut,seal,.004);line(stern,dense([[0,.520],[.520,.520],[.550,.550],[.550,.900],[.520,.930],[0,.930]],.1),.0100,tint(paint,1.6),PAINT,.004);}
   if(hi)blob(stern,[[.664,.960,.984],[.676,.956,.988],[.716,.956,.988],[.726,.962,.982]],...chrome,.012,{n:5,across:3,r0:.008,r1:.008});
   if(hi)drum([.560,.200,4.300],'z',[[.0005,-.30],[.032,-.30],[.032,.12],[.027,.124],[.024,.08],[.0005,.07]],...chrome,close?16:8);
  });
  // ---- the rear wings, and the end of the front ones behind the wheel: a round crest, a flat side, a hem that follows the arch ----
  const shell=(d0,d1,crest,out,arch,floor)=>twin(()=>{const m=hero?32:close?14:hi?8:6,q=hero?8:close?5:hi?3:2,ends=[0,.012,.04,.09,.16],T=[...ends,...range(m-8,t=>mix(.22,.78,t)),...ends.map(t=>1-t).reverse()].filter((_,i,a)=>close||i%2===0||i===a.length-1);
   const rows=T.map(t=>{const d=mix(d0,d1,t),y1=crest(d),x1=out(d),c=arch&&Math.abs(d-arch[0])<arch[2]?arch[1]+Math.sqrt(arch[2]**2-(d-arch[0])**2):0,y0=Math.max(floor,c);
    const p=[...range(q,u=>{const a=u*Math.PI/2;return [mix(d>2?.715:.790,x1,Math.sin(a)),y1-.085*(1-Math.cos(a))];}),...[.35,.72,1].map(u=>[x1-.010*u*u,mix(y1-.085,y0,u)]),[x1-.050,y0+.004]];return p.map(([x,y])=>[x,y,dz(d)]);});
   grid(g,rows,paint,PAINT);
  });
  const round=(d,a,b)=>{const u=unit((d-a)/.110),v=unit((b-d)/.075);return Math.sqrt(1-(1-u)**2)*(.35+.65*Math.sqrt(1-(1-v)**2));};
  shell(2.800,4.590,d=>.872-.110*(1-Math.sqrt(1-(1-unit((d-2.80)/.16))**2))-.026*smooth((d-3.50)/.7)-.120*smooth((d-4.20)/.38)**2,d=>mix(.780,.976,round(d,2.800,4.604)),[Z,G.rR-.020,.400],.270);
  shell(1.224,1.412,d=>.846-.150*(1-Math.sqrt(1-unit((d-1.224)/.188)**4)),d=>mix(.838,.975,Math.sqrt(1-unit((d-1.224)/.188)**3)),null,.210);
  if(!far){
   box(0,.225,2.10,1.50,.030,1.70,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
  }
  // ==== the open bed: painted walls, slats of dark wood under bright strips; a tank, two rams and a cross tube of plated gear ====
  {const [b0,b1,bw,bf]=BED,top=1.050,wood=[.20,.060,.012],wall=[paint,PAINT];
   for(const x of [-1,1])grid(g,[b0,b1].map(d=>[bf-.004,top].map(y=>[x*bw,y,dz(d)])),...wall,x>0);grid(g,[-bw,bw].map(x=>[bf-.004,top].map(y=>[x,y,dz(b0)])),...wall,true);grid(g,[-bw,bw].map(x=>[bf-.004,top].map(y=>[x,y,dz(b1)])),...wall,false);
   grid(g,[b0,b1].map(d=>[-bw,bw].map(x=>[x,bf,dz(d)])),wood,satin,true);
   if(hi)for(let j=-3;j<4;j++)rod([[j*.176,bf+.004,b0+.02],[j*.176,bf+.004,b1-.02]],.010,...chrome,close?6:4);
   if(close)for(let j=-3;j<3;j++)for(const q of [.05,.09,.13])box(j*.176+q,bf+.0015,(b0+b1)/2,.003,.002,b1-b0-.04,[.10,.030,.008],satin);
   // the rim rolled over the rails
   twin(()=>grid(g,range(hi?8:2,t=>{const d=mix(b0-.02,b1+.02,t);return [[bw-.004,top-.02],[bw-.006,top+.010],[bw+.020,top+.018],[.728,top+.006]].map(([x,y])=>[x,y,dz(d)]);}),paint,PAINT,true));
   if(!far){const k=close?18:hi?9:6;rod([[-.560,.790,2.800],[.560,.790,2.800]],.120,steel,METAL,k);if(hi)for(const x of [-.40,0,.40])rod([[x-.02,.790,2.800],[x+.02,.790,2.800]],.128,ink,satin,k);
    twin(()=>{rod([[.300,.640,3.000],[.300,.700,3.900]],.060,...chrome,k);rod([[.300,.700,3.900],[.300,.720,4.240]],.030,...chrome,k);if(hi)for(let j=0;j<6;j++)rod([[.300,.646+j*.0066,3.090+j*.10],[.300,.647+j*.0066,3.105+j*.10]],.066,[.52,.53,.55],METAL,k);
     box(.300,.690,4.280,.120,.260,.050,...chrome);rod([[.300,.640,2.990],[.440,.700,2.920],[.440,.790,2.850]],.014,ink,satin,close?7:4);});
    rod([[-.560,.700,4.280],[.560,.700,4.280]],.030,...chrome,k);
    form26(ctx,0,[[3.120,.200,bf,.740],[3.140,.230,bf,.760],[3.640,.230,bf,.760],[3.660,.200,bf,.740]],[.55,.030,.016],gloss);if(hi)rod([[0,.760,3.200],[0,.800,3.200]],.040,...chrome,close?12:7);}}
  // the scoop itself, clear of the lid
  {const [a,b]=SCOOP,y=bonnet((a+b)/2,0)[1]+.082,q=(y-bonnet(a,0)[1]);drum([0,y,a],'z',[[.0005,.060],[.056,.060],[.060,.004],[.068,-.002],[.074,.006],[.074,b-a-.060],[.060,b-a-.020],[.0005,b-a]],...chrome,hero?28:close?18:hi?10:6);if(hi)drum([0,y,a],'z',[[.0005,.058],[.057,.058]],deep,grille,close?18:10);}
  // One fine red line on each tyre.
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.036,.0010],[R-.038,.0060],[R-.054,.0060],[R-.056,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.334,stern(0,.334,.078)[2],1,'STEP 56',[.012,.012,.013],[.86,.86,.84],.230,.074);
 },
 };
}

export function openers14j(kit,api){
 return {
 // The lid turns up at the cowl and takes the scoop with it.
 truck56:coupeBay(kit,api,{LID,EDGE,half:.520,high:1.156,lip:9,D:.000,Y:.080,start:.165,nose:.060,shelf:-.060,floor:.330,also:(x,y,d,{bonnet})=>Math.abs(x)<.11&&d>SCOOP[0]-.03&&d<SCOOP[1]+.03&&y>bonnet(d,0)[1]-.012}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES14J,wheels:WHEELS14J,features:features14j,openers:openers14j};
