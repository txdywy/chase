// The Mercury of 1965 stood up as a gasser, one of the 2012 Red Line Club releases, in the form of road12e.js: a white roof, a
// white band along the flank, a blown eight through the bonnet under three mouths, a straight axle on leaf springs. From
// photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {sidewall} from './road26b.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const L0=4.960,RF=.440,LF=.170,RR=.412,LR=.012;
const SEAM=[[1.520,1.180],[1.500,1.080],[1.496,.640],[1.514,.602],[2.700,.588],[2.724,.616],[2.740,.800],[2.742,1.170]];

export const SHAPES12K={
 cyclone65:{
  thin:true,front:.740,length:L0,fairing:.12,crisp:.012,clearance:.050,ownDoors:true,eye:.40,
  shoulder:[.090,.070],sill:.560,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.30);return [.090-.050*e-.040*b,.070-.040*e-.030*b];},
  arches:[[RF,LF,.150,.975],[RR,LR,.155,.850]],
  body:[[0,1.196,1.190,.868],[.05,1.212,1.206,.882],[.20,1.230,1.222,.900],[.50,1.252,1.236,.914],[1.00,1.276,1.250,.924],[1.60,1.290,1.256,.926],[2.10,1.272,1.248,.924],[2.70,1.252,1.236,.924],[3.20,1.236,1.222,.924],[3.60,1.216,1.202,.922],[4.00,1.186,1.176,.916],[4.40,1.150,1.142,.906],[4.75,1.114,1.108,.888],[L0,1.086,1.082,.872]],
  nose:[[.700,.130],[.780,.080],[.880,.050],[1.000,.030],[1.100,.012],[1.170,0],[1.210,.014]],
  tail:[[.540,.080],[.620,.044],[.720,.022],[.860,.008],[1.000,0],[1.090,.010]],
  sweep:[.050,.050],
  roof:[[1.560,1.310],[1.700,1.432],[1.850,1.552],[1.970,1.622],[2.110,1.646],[2.420,1.654],[2.740,1.650],[2.950,1.622],[3.150,1.552],[3.360,1.448],[3.580,1.344],[3.760,1.262],[3.840,1.226]],pull:.080,
  cabin:{a:1.560,b:2.010,c:3.060,d:3.840,base:.780,roof:.600,door:2.736,quarter:3.180,drop:.200,crown:.026,round:.120,blend:.24,margin:[.940,.840],trim:.010,header:.080,frit:1.200,paint:'#e9e9e4',cap:'#e9e9e4'},
  seat:2.42,trimming:['#17181b','#24262b'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a soft spine down the bonnet, a slightly dished deck
   return yc+(yh-yc)*f*f+.010*(1-smooth((x-.30)/.10))*smooth((d-.02)/.2)*(1-smooth((d-1.40)/.2))-.010*bump(x-.30,.3)*smooth((d-4.0)/.3)*(1-smooth((d-4.8)/.1));
  },
  sideWidth(d,y,{w,t,top}){
   let o=0;for(const [a,cy,R] of [[.740,.390+LF,RF],[3.636,.370+LR,RR]]){const q=Math.hypot(d-a,Math.max(0,y-cy))-R;o=Math.max(o,.016*bump(q,.075)*smooth((top-.010-y)/.09));}
   // a slab side with a crease under the waist, drawn in at the foot
   return w-.004-.034*smooth((.72-y)/.18)+.008*bump(y-(top-.14),.05)-.016*unit((y-top+.10)/.10)**2+o;
  },
  hem:(d,open)=>Math.max(open,d<.50?.760:d<3.6?mix(.600,.560,unit((d-1.2)/2.2)):mix(.560,.600,smooth((d-4.2)/.6))),floor:d=>d<.60?.740:d<3.6?.560:.580,
 },
};
export const WHEELS12K={
 // five polished wedges, narrow at the hub and broad at the rim, over a dark well
 cyclone65:{count:5,width:.0300,lip:.026,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.80,1.15,1.75,2.40],cap:'#d9dcdf'},
};

export function features12k(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,black,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {letters,shop}=clubTools(kit),{blade,dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),iron=C(.42,.5,.2),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 cyclone65(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  const form=(x,rows,c,m,{e=4,seg=14}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:far?6:hero?seg:close?10:hi?6:4,sub:1,c,m});
  twin(()=>{
   // ---- nose: a wide dark grille of thin bars, two lamps one over the other at each end, a plated blade under them ----
   blob(prow,[[-.02,.960,1.150],[.640,.960,1.150],[.690,.968,1.142]],coal,satin,.004,{n,across:4,r0:0,r1:.020,rim:far?null:[.012,...chrome,.018]});
   if(hi)for(let j=1;j<(hero?9:close?7:4);j++){const y=mix(.960,1.150,j/(hero?9:close?7:4));line(prow,[[0,y],[.340,y],[.670,y]],close?.0026:.005,[.17,.175,.185],METAL,.012);}
   if(hi)line(prow,[[0,1.054],[.340,1.054],[.680,1.054]],.0100,...chrome,.018);
   if(close)for(const x of [.220,.450])line(prow,[[x,.966],[x,1.144]],.0050,...chrome,.015);
   blob(prow,[[.700,.930,1.170],[.722,.918,1.182],[.822,.918,1.182],[.844,.930,1.170]],...chrome,.006,{n:close?10:5,across:hi?4:2,r0:.020,r1:.020});
   for(const y of [.990,1.112])disc(prow,.772,y,.010,!hi?[[.054,.0005,.006,clear,LENS]]:close?[[.062,.056,.004,...chrome],[.056,.048,.014,...chrome],[.048,.026,.008,clear,LENS],[.026,.0005,.014,clear,LENS]]:[[.060,.048,.010,...chrome],[.048,.0005,.010,clear,LENS]]);
   blade(ctx,prow,0,far?[[.800,0],[.850,.060],[.900,0]]:[[.794,-.02],[.802,.034],[.822,.056],[.850,.064],[.876,.056],[.896,.034],[.902,-.02]],...chrome,{end:1.05,tuck:.030});
   if(hi)blob(prow,[[-.02,.724,.788],[.520,.724,.788],[.560,.732,.780]],deep,grille,.006,{n:close?10:5,across:3,r0:0,r1:.014});
   if(hi)blob(prow,[[.600,.736,.776],[.612,.732,.780],[.740,.732,.780],[.752,.736,.776]],[.98,.36,.02],LENS,.008,{n:7,across:2,r0:.008,r1:.008,rim:[.005,...chrome,.010]});
   // ---- tail: a plated panel with a long lamp at each end, a blade that turns the corner ----
   blob(stern,[[-.02,.840,1.010],[.600,.840,1.010],[.620,.844,1.006]],[.58,.59,.61],METAL,.006,{n,across:4,r0:0,r1:.008,rim:!hi?null:[.008,...chrome,.012]});
   if(hi)for(let j=1;j<(close?6:3);j++)line(stern,[[0,mix(.840,1.010,j/(close?6:3))],[.600,mix(.840,1.010,j/(close?6:3))]],.0030,ink,satin,.010);
   blob(stern,[[.640,.832,1.018],[.660,.824,1.026],[.826,.824,1.026],[.846,.832,1.018]],ruby,LIGHT,.014,{n:close?9:5,across:close?5:3,r0:.014,r1:.014,rim:!hi?null:[.010,...chrome,.020]});
   if(close)disc(stern,.743,.925,.022,[[.040,.034,.006,...chrome],[.034,.0005,.008,clear,LENS]]);
   blade(ctx,stern,0,far?[[.620,0],[.690,.056],[.760,0]]:[[.612,-.02],[.622,.034],[.650,.054],[.690,.062],[.730,.054],[.756,.034],[.764,-.02]],...chrome,{end:1.05,back:true,tuck:.030});
   // ---- bright edges: round the side glass, along the gutter, the waist ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.022,B=1.258;
    line(P,[[1.700,B+.010],[1.840,1.410],[1.970,T(1.97)-.022],[2.090,T(2.090)-.002],...range(close?7:3,t=>{const d=mix(2.24,2.900,t);return [d,T(d)];}),[3.040,T(3.04)-.030],[3.150,1.410],[3.230,1.300],[3.270,1.236],[2.700,B-.010],[1.700,B+.010]],!hi?.020:.013,...chrome,.007);
    if(hi)line(P,[[2.742,B-.010],[2.738,1.40],[2.732,T(2.732)]],.0070,...chrome,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet and deck: shut lines, two dark mouths at the front edge, slots at the cowl ----
   if(hi)line(bonnet,dense([[.070,0],[.070,.660],[.110,.700],[1.480,.760],[1.516,.700],[1.520,0]],.16),.0050,shut,seal,.004);
   if(hi)blob((x,d,l)=>{const p=bonnet(d,x,l);return p;},[[.140,.036,.120],[.150,.032,.124],[.330,.032,.124],[.340,.036,.120]],deep,satin,.0035,{n:5,across:2,r0:.006,r1:.006});
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.040+j*(close?.0500:.100);line(bonnet,[[1.542,x],[1.580,x]],.0080,deep,seal,.003);}
   if(hi)line(bonnet,dense([[3.900,0],[3.900,.680],[3.940,.730],[4.900,.700]],.16),.0044,shut,seal,.004);
   // ---- flank: door, handle, the sill, four pipes out of the wing behind the wheel ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.560,1.132,1.152],[2.574,1.126,1.158],[2.690,1.128,1.154],[2.704,1.132,1.150]],...chrome,.020,{n:8,across:3,r0:.006,r1:.006});
   if(hi)drum([side(2.660,1.090)[0]+.002,1.090,2.660],'x',[[.013,-.004],[.012,.006],[.0005,.008]],...chrome,close?12:6);
   if(hi)line(side,[[1.300,.612],[2.2,.590],[3.170,.576]],.0090,...chrome,.004);
   for(let j=0;j<(hi?4:2);j++){const k=hi?j:j*2;rod([[.360,1.020-.010*k,.780+k*.115],[.580,.960-.020*k,.860+k*.090],[.700,.780-.020*k,1.060+k*.050],[.780,.640,1.200+k*.022]],.024,...chrome,hero?9:close?7:hi?5:4);}
   rod([[.780,.650,1.200],[.806,.540,1.330],[.830,.470,1.450]],.050,...chrome,close?14:hi?9:6);
   if(hi)drum([.833,.462,1.466],'z',[[.0005,-.006],[.040,-.004]],deep,grille,close?12:8);
   // ---- the straight front axle on its leaves, the frame, ladder bars behind ----
   rod([[0,G.rF,A],[.660,G.rF,A]],.036,...chrome,close?12:6);
   rod([[.430,.560,A-.44],[.430,G.rF+.034,A-.16],[.430,G.rF+.028,A+.16],[.430,.550,A+.46]],.020,coal,iron,close?8:5);
   if(hi)rod([[.500,G.rF+.05,A+.03],[.520,.900,A+.12]],.026,...chrome,close?10:6);
   box(.430,.555,2.180,.080,.080,2.80,coal,iron);
   if(hi){rod([[.500,G.rR-.08,Z-.02],[.430,.500,2.300]],.018,...chrome,close?8:5);rod([[.500,G.rR+.08,Z-.02],[.430,.530,2.300]],.016,...chrome,close?8:5);}
   if(hi)grid(g,range(4,t=>{const d=mix(.10,1.42,t);return [[.640,1.190,dz(d)],[.620,.900,dz(d)],[.560,.700,dz(d)]];}),ink,rubber);
  });
  // ---- the blown eight: a dark opening in the bonnet, the ribbed case, its belt, three mouths side by side on top ----
  {const y0=bonnet(.95,0)[1];
   form(0,[[.660,.300,y0-.06,y0+.004],[.675,.330,y0-.06,y0+.007],[1.225,.330,y0-.06,y0+.009],[1.240,.300,y0-.06,y0+.006]],deep,satin,{e:7,seg:18});
   form(0,[[.700,.250,1.200,1.416],[.722,.296,1.200,1.432],[1.180,.296,1.200,1.432],[1.202,.250,1.200,1.416]],...chrome,{e:4,seg:hero?24:16});
   if(hi)for(let j=0;j<(close?7:4);j++){const d=.760+j*(close?.0635:.126);form(0,[[d-.014,.300,1.240,1.436],[d-.008,.326,1.230,1.448],[d+.008,.326,1.230,1.448],[d+.014,.300,1.240,1.436]],...chrome,{e:4,seg:hero?20:10});}
   drum([0,1.350,.650],'z',[[.0005,-.050],[.050,-.050],[.084,-.042],[.084,.040],[.060,.060]],...chrome,close?22:8);
   if(!far){twin(()=>grid(g,[[.087,1.352],[.092,1.200]].map(([x,y])=>[[x,y,dz(.612)],[x,y,dz(.684)]]),ink,rubber));if(hi)grid(g,range(8,t=>{const a=Math.PI*t;return [.612,.684].map(d=>[.087*Math.cos(a),1.352+.087*Math.sin(a),dz(d)]);}),ink,rubber);}
   form(0,[[.780,.200,1.428,1.500],[.795,.236,1.424,1.510],[1.130,.236,1.424,1.510],[1.145,.200,1.428,1.500]],...chrome,{e:5,seg:14});
   // (the scoop: broad, its front leaning back, a round mouth in each third with a red plate behind)
   form(0,[[.690,.420,1.520,1.650],[.706,.450,1.506,1.664],[.940,.440,1.502,1.660],[1.120,.380,1.504,1.632],[1.190,.300,1.510,1.596]],...chrome,{e:4.4,seg:hero?26:18});
   if(!far)for(const x of [-.138,0,.138]){const m=close?(hero?20:14):hi?9:6,ring=(r,d)=>range(m,t=>[x+r*1.06*Math.cos(t*2*Math.PI),1.585+r*Math.sin(t*2*Math.PI),dz(d)]);
    grid(g,[ring(.063,.690),ring(.060,.680),ring(.052,.682),ring(.050,.700)],...chrome,true);grid(g,[ring(.050,.688),ring(.0005,.688)],[.30,.012,.010],enamel,true);if(hi)rod([[x-.050,1.585,.684],[x+.050,1.585,.684]],.0050,...chrome,5);if(hi)drum([x,1.585,.686],'z',[[.0005,-.010],[.010,-.008],[.012,.002]],...chrome,8);}
   if(hi)twin(()=>{for(let j=0;j<(close?4:2);j++)rod([[.170,1.470,.840+j*(close?.09:.2)],[.300,1.420,.850+j*(close?.09:.2)],[.316,1.270,.850+j*(close?.09:.2)]],.0085,[.42,.02,.02],rubber,5);});}
  if(!far){
   box(0,.600,2.300,1.300,.030,2.30,ink,satin);rod([[-.70,G.rR,Z],[.70,G.rR,Z]],.040,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.17],[.110,-.13],[.145,-.02],[.120,.07],[.0005,.13]],steel,METAL,close?20:8);
   if(hi)box(0,.760,.960,.46,.36,.60,coal,satin);if(hi)form(0,[[.700,.24,.480,.640],[.730,.30,.460,.640],[1.250,.30,.480,.640],[1.280,.24,.520,.640]],...chrome,{e:3.6,seg:12});}
  // A made-up word round each tyre.
  if(close)for(const k of [0,1])sidewall(ctx,letters,'REDWOOD',k,{m:enamel,arc:1.15,h:.050,at:.034});
  if(hero)tag(ctx,.560,stern(0,.600,.020)[2],1,'GALE 65',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers12k(kit,{doors}){
 return {
 // Two long doors (the engine stands through the bonnet).
 cyclone65(ctx,parts){doors(ctx,parts,{seam:SEAM,post:1.780,hinge:[8,.900,.86,1.512],wide:[.720,1.160],tub:{w:.74,y0:.620,d0:1.400,d1:3.040,cushion:.18,ty:.10,rug:[.060,.010,.010]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12K,wheels:WHEELS12K,features:features12k,openers:openers12k};
