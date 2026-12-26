// The hardtop of 1955 with short ends on tall tyres, a convention car of 2002: wings that jut out over the lamps, a whole front of plate, a flat
// deck between two fins and a pipe under each door. From photographs of the casting and published dimensions; no scans, third-party
// meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.560,.690,unit(d/1.4)),LID=1.400,L0=4.700;
const SEAM=[[1.720,1.110],[1.672,1.020],[1.660,.420],[1.685,.372],[2.960,.372],[2.990,.400],[3.000,.760],[3.000,1.120]];

export const SHAPES02I={
 chevy55:{
  thin:true,front:.790,length:L0,fairing:.12,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.090,.070],sill:.330,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=smooth((d-3.4)/.7);return [.088-.036*e-.054*b,.068-.030*e-.040*b];},
  arches:[[.428,.018,0,1],[.500,.020,0,1]],
  body:[[0,.990,1.010,.830],[.05,1.012,1.030,.856],[.20,1.046,1.056,.884],[.50,1.082,1.082,.900],[1.00,1.120,1.106,.910],[1.40,1.140,1.120,.914],[2.10,1.140,1.124,.914],[2.70,1.134,1.120,.914],[3.10,1.130,1.112,.918],[3.40,1.128,1.112,.922],[3.70,1.116,1.122,.920],[4.10,1.082,1.134,.910],[4.40,1.040,1.138,.898],[4.62,1.004,1.136,.884],[L0,.988,1.130,.876]],
  nose:[[.360,.130],[.430,.080],[.520,.072],[.640,.070],[.760,.068],[.880,.066],[.940,.044],[.975,.008],[1.004,0],[1.026,.014]],
  tail:[[.380,.160],[.460,.080],[.560,.056],[.680,.044],[.840,.026],[.980,.010],[1.080,0],[1.140,.004]],
  sweep:[.055,.040],
  roof:[[1.400,1.140],[1.500,1.272],[1.590,1.410],[1.670,1.512],[1.790,1.572],[2.000,1.604],[2.300,1.622],[2.600,1.622],[2.850,1.602],[3.050,1.560],[3.200,1.496],[3.340,1.392],[3.470,1.262],[3.590,1.120]],pull:.060,
  cabin:{a:1.350,b:1.700,c:3.120,d:3.640,base:.780,roof:.620,door:3.000,quarter:3.400,drop:.110,crown:.040,round:.130,blend:.20,margin:[.930,.880],trim:.012,header:.060,pillarless:true,frit:1.120},
  seat:2.44,trimming:['#e8e6de','#5a7f94'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid stands over the wings with a hard step along each edge and a low spine; behind, a flat deck let in between the fins
   const lie=1-smooth((d-1.30)/.12),k=smooth((d-3.4)/.4),flat=mix(f*f,smooth((x-.640)/.110),k);
   return yc+(yh-yc)*flat+lie*smooth((d-.03)/.15)*(.026*(1-smooth((x-EDGE(d)+.030)/.050))+.010*bump(x,.10))-lie*.014*bump(x-EDGE(d)-.060,.050);
  },
  sideWidth(d,y,{w,t,top,axles}){
   // full round flanks, a crease that runs back from the lamp and falls away under the side window, then the fin's flat upper face
   const c=mix(.930,.850,smooth((d-1.0)/1.6))+.150*smooth((d-3.0)/1.3);
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.080-q)/.070)*smooth((top-.020-y)/.12));});
   return w-.010-.022*unit((y-c)/.20)**1.7*(1-.6*smooth((d-3.4)/.8))-.010*smooth((c-y)/.05)*(1-smooth((c-.16-y)/.16))-.052*smooth((.56-y)/.24)+o;
  },
  hem:(d,open)=>Math.max(open,d<.42?mix(.400,.350,smooth(d/.40)):d>4.10?mix(.350,.440,smooth((d-4.10)/.55)):.336),floor:d=>d<.42?.390:d>4.2?.430:.320,
 },
};
export const WHEELS02I={
 // five plated windows' width of spoke in a deep dish
 chevy55:{polished:true,count:5,width:.0340,lip:.034,twist:0,dish:.030,taper:[1.0,.92,.95,1.30],caliper:'#1c1d20',cap:'#e0e3e6'},
};

export function features02i(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022],milk=[.80,.78,.71],white=[.887,.879,.855];
 return {
 chevy55(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  const pill=(f,x0,x1,y0,y1,c,l,rim,q=.010)=>blob(f,[[x0,y0+q,y1-q],[x0+q,y0,y1],[x1-q,y0,y1],[x1,y0+q,y1-q]],...c,l,{n:close?8:4,across:close?3:2,r0:q,r1:q,rim:hi&&rim?rim:null});
  twin(()=>{
   // ---- nose: plate from lamp to lamp with a mesh let into it, a round lamp under the brow of each wing, a deep bumper that wraps the corners ----
   grid(g,range(close?10:5,t=>{const y=mix(.560,.930,t);return range(close?14:hi?8:4,u=>prow(u*(.850-.03*unit((y-.88)/.05)),y,.006));}),...chrome);
   blob(prow,[[-.02,.650,.888],[.460,.650,.888],[.520,.672,.866]],coal,satin,.010,{n,across:4,r0:0,r1:.040,rim:!hi?null:[.014,...chrome,.026]});
   if(hi)for(let j=0;j<(close?9:5);j++){const y=mix(.672,.868,j/(close?8:4));line(prow,[[0,y],[.300,y],[.505,y]],close?.0042:.006,...chrome,.020);}
   if(close)for(let j=0;j<16;j++){const x=.017+j*.0325;line(prow,[[x,.660],[x,.880]],.0036,...chrome,.018);}
   disc(prow,.700,.850,.012,!hi?[[.090,.0005,.010,clear,LENS]]:[[.104,.094,.006,paint,PAINT],[.094,.084,.022,...chrome],[.084,.040,.014,clear,LENS],[.040,.0005,.024,clear,LENS]]);
   if(hi)pill(prow,.610,.800,.660,.712,[[.86,.50,.14],LENS],.018,[.007,...chrome,.022]);
   {const P=[[0,.540,.074],[.200,.540,.074],[.420,.538,.076],[.600,.538,.078],[.760,.544,.076],[.860,.556,.066],[.930,.570,.050]];loop(prow,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.076,.050,smooth((i/(a.length-1)-.75)/.25))]):P.filter((_,i)=>i%2===0),.066,false);}
   if(hi){const p=prow(.440,.560,.066);g.loft([[-.044,.5],[-.026,.9],[.030,1],[.044,.8]].map(([v,k])=>({z:p[2]-v,x:.440,w:.070*k,bot:.560-.092*k,top:.560+.100*k,e:2.6})),{seg:close?14:8,sub:1,c:steel,m:CHROME});}
   // ---- tail: a bumper with turned-up ends, a round red lamp under each fin in a bright pod, the lid's shut line ----
   {const P=[[0,.580,.066],[.300,.580,.066],[.560,.580,.066],[.740,.584,.066],[.860,.592,.060],[.940,.602,.046]];loop(stern,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.066,.046,smooth((i/(a.length-1)-.75)/.25))]):P.filter((_,i)=>i%2===0),.062,true);}
   blob(stern,[[.740,.800,1.060],[.756,.780,1.086],[.820,.780,1.090],[.838,.800,1.070]],...chrome,.008,{n:close?10:5,across:close?6:3,r0:.018,r1:.020});
   disc(stern,.790,.990,.018,!hi?[[.056,.0005,.006,ruby,LIGHT]]:[[.060,.050,.004,...chrome],[.050,.024,.014,ruby,LIGHT],[.024,.0005,.022,ruby,LIGHT]]);
   if(hi)disc(stern,.790,.850,.014,[[.042,.034,.004,...chrome],[.034,.0005,.008,milk,LENS]]);
   if(hi)line(stern,[[.640,.980],[.640,.730],[.590,.700],[0,.700]],.0054,shut,seal,.004);
   if(hi)blob(stern,[[-.170,.760,.840],[-.160,.754,.846],[.160,.754,.846],[.170,.760,.840]],ink,satin,.003,{n:close?8:4,across:3,r0:.004,r1:.004});
   // ---- a bright line round the side window, the vent's post in it ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,B=1.152;
    line(P,[[1.640,B],[1.700,1.270],[1.760,T(1.76)-.020],[1.840,T(1.84)],...range(close?8:3,t=>{const d=mix(1.95,2.900,t);return [d,T(d)];}),[3.030,T(3.03)-.006],[3.130,T(3.13)-.030],[3.220,1.350],[3.280,1.250],[3.290,B],[2.500,B-.002],[1.640,B]],!hi?.018:.0095,...chrome,.007);
    if(hi)for(const [b,t] of [[2.010,2.000]])line(P,[[b,B],[t,T(t)]],.0080,...chrome,.006);
    if(hi)line(P,[[2.930,B],[2.900,T(2.90)]],.0056,...chrome,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, two plated darts on its ribs, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.090,0],[.090,.520]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.110,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.700],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)g.loft([[.060,.10],[.090,.7],[.180,1],[.300,.6],[.460,.10]].map(([d,k])=>({x:0,z:dz(d),w:.040*k,top:bonnet(d,0)[1]+.002+.034*k,bot:bonnet(d,0)[1]-.012,e:2.2})),{seg:close?12:6,sub:close?2:1,c:steel,m:CHROME});
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.330+.090,x],[1.330+.112,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,1.166,1.390],[.32,1.200,1.440],[.06,1.262,1.510]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[3.700,0],[3.700,.560],[3.740,.610],[4.660,.610]],.14),.0044,shut,seal,.004);
   // ---- flank: door, the flush handle in its cup, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.780,.990,1.022],[2.794,.986,1.026],[2.930,.986,1.026],[2.944,.990,1.022]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});

   // (a pipe along under each door, two into one at a clamp)
   rod([[.800,.330,1.290],[.880,.318,1.400],[.895,.314,1.900],[.895,.318,2.300]],hi?.040:.050,...chrome,close?14:hi?8:5);rod([[.895,.318,2.260],[.895,.330,2.900],[.885,.350,3.200],[.860,.360,3.230]],hi?.048:.050,...chrome,close?14:hi?8:5);
   if(hi){rod([[.840,.290,1.500],[.850,.278,1.800],[.880,.300,2.260]],.030,...chrome,close?12:6);drum([.895,.318,2.290],'z',[[.0005,-.034],[.066,-.030],[.072,0],[.066,.030],[.0005,.034]],...chrome,close?18:9);drum([.930,.300,2.290],'x',[[.0005,-.020],[.018,-.018],[.018,.030],[.0005,.034]],...chrome,close?10:6);}
   if(hi){rod([[.800,1.110,1.720],[.880,1.130,1.710],[.925,1.160,1.700]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.690+v),x:.935,w:.108*k,top:1.180+.046*k,bot:1.180-.046*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.370,4.480],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.336,2.240,1.40,.030,1.70,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}

  if(hero)tag(ctx,.800,stern(0,.800,.018)[2],1,'BEL 55',[.012,.012,.013],[.86,.86,.84],.270,.074);
 },
 };
}

export function openers02i(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 chevy55:coupeBay(kit,api,{LID,EDGE,half:.560,high:1.130,lip:9,D:.010,Y:.150,start:.116,shelf:-.020,floor:.72}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES02I,wheels:WHEELS02I,features:features02i,openers:openers02i};
