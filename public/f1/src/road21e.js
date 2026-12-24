// The double-bubble crime fighter of the 1966 television series as the 2021 Red Line Club cast it: steel blue
// outlined in red, long fins, a turbine in the tail. From the maker's photographs and published dimensions; no
// scans or third-party meshes, and a lightning flash of our own where the casting wears its emblem.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,bent,facing,rounded} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const table=rows=>d=>{let k=1;while(k<rows.length-1&&d>rows[k][0])k++;const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));};

const AXLE=1.075,BASE=3.138,TAIL=5.740,NOSE=.232,STERN=5.437;
// The lower edge of the body with its two flat-topped openings [distance from the nose, height].
const HEM=[[.090,.500],[.545,.500],...bent([[.560,.505],[.735,.775],[1.020,.826],[1.260,.775],[1.500,.505]],.13,3),[1.520,.500],[3.740,.500],...bent([[3.755,.505],[3.965,.775],[4.213,.830],[4.520,.765],[4.725,.505]],.13,3),[4.745,.500],[TAIL,.500]],hem=table(HEM);
// The top edge of the flank (wing, door, fin): its height, how far out it stands; the deck between the two.
const crest=table([[.124,.935],[.325,.965],[1.0,.972],[1.80,.955],[2.246,.950],[3.02,1.002],[4.30,1.064],[5.590,1.126]]);
const reach=table([[.124,.800],[.60,.800],[1.80,.800],[2.60,.806],[3.60,.838],[4.60,.888],[5.590,.945]]);
const deck=table([[.20,.880],[.45,.915],[1.0,.950],[1.80,.985],[3.60,.990],[4.60,.965],[5.35,.945]]);
const slope=table([[.2,.20],[1.8,.17],[2.6,.17],[3.4,.30],[4.4,.50],[5.35,.56]]);
const waist=table([[0,.846],[.5,.846],[.590,.893],[.655,.876],[.70,.858],[2,.858]]);
const side=(d,h)=>h<=.70?waist(h):mix(.858,reach(d),unit((h-.70)/(crest(d)-.70)));
const ground=(d,x)=>deck(d)+(crest(d)-deck(d))*(1-unit((reach(d)-x)/slope(d)))**2;
// The leaning front edge of the wing, the notched back edge of the fin.
const prow=h=>mix(NOSE,.124,unit((h-.65)/.285)),stern=table([[.70,5.437],[.78,5.445],[.86,5.505],[.98,5.558],[1.126,5.590]]);
const lean=(d,h)=>d<.62?mix(prow(h),.62,(d-NOSE)/(.62-NOSE)):d>4.95?mix(4.95,stern(h),(d-4.95)/(STERN-4.95)):d;
const HOOD=[.440,1.735],hood=d=>mix(.285,.500,smooth((d-HOOD[0])/(HOOD[1]-HOOD[0]))),COCK=[1.840,3.615],RIM=.600,HINGE=[0,.985,1.720];
// Our own flash, in three four-cornered pieces.
const FLASH=[[[-.10,.70],[.34,.70],[.10,.12],[-.34,-.04]],[[-.34,-.04],[.10,.12],[.36,.12],[-.02,-.06]],[[-.02,-.06],[.36,.12],[-.14,-.72],[-.18,-.72]]];
const BUBBLE=.335,ROUND=.238;

export const SHAPES21E={
 tvbat:{
  // (the skin of the shared body is dropped again in features21e: every panel of this one is its own)
  front:AXLE,length:TAIL,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.235,
  shoulder:[.050,.045],sill:.380,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.10,.2,0,1],[.10,.2,0,1]],
  body:[[0,.900,.890,.820],[1.80,.985,.970,.850],[3.60,.990,.980,.850],[TAIL,.950,.940,.850]],
  nose:[[.40,.01],[.60,0],[.86,.004]],tail:[[.40,.01],[.60,0],[.90,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.843,.55],top:[2.370,.50,1.365],bow:0,bare:true},a:1.843,b:2.370,c:3.02,d:3.40,base:.600,roof:.560,door:3.05,quarter:3.05,frit:.5},
  seat:2.90,trimming:['#2a6fb8','#101114'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.380),floor:()=>.390,
 },
};
export const WHEELS21E={
 // the old redline wheel: six broad blades in a plain polished rim
 tvbat:{count:6,width:.040,lip:.014,twist:0,polished:true,dish:.016,hub:true,caliper:'#33363a',taper:[.42,.80,1.15,1.50]},
};

export function features21e(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,black,steel,rubber,enamel,grille,seal,tint,grid}=kit;
 const {shop,stud,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plate=C(.24,.88,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.020,.021,.023],line=[.90,.045,.010],RED=C(.24,.02,.70),sky=[.055,.270,.640],clear=[.80,.82,.84],white=[.86,.86,.85],bright=[[.74,.74,.75],plate],smoke=[.030,.034,.040],cloth=[.035,.150,.400];
 return {
 tvbat(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],face=facing(g,grid);
  undress(g);
  const z=p=>[p[0],p[1],dz(p[2])],n=close?(hero?5:3):hi?2:1,F=[0,0,-1],O=[1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0];
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:5,sub:hero?2:1,c,m});
  const cut=(a,b,q)=>range(Math.max(1,Math.round((b-a)/q*(hero?1.5:close?1:hi?.55:.12))),t=>mix(a,b,t));
  const wall=(d,h,l=0)=>z([side(d,h)+l,h,lean(d,h)]),roof=(d,x,l=0)=>z([x,ground(d,x)+l,d]);
  // A red outline: a flattened bead along a path of points, standing out along n.
  const bead=(pts,w,h,dir,across,c=line,m=RED)=>{const T=pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],t=b.map((v,k)=>v-a[k]),q=Math.hypot(...t)||1;return t.map(v=>v/q);});
   face(pts.map((p,i)=>{const t=T[i],N=typeof dir==='function'?dir(p,i):dir,s=across||[t[1]*N[2]-t[2]*N[1],t[2]*N[0]-t[0]*N[2],t[0]*N[1]-t[1]*N[0]],q=Math.hypot(...s)||1;return (close?[[-1,-.002],[-.72,.75],[0,1],[.72,.75],[1,-.002]]:[[-1,0],[0,1],[1,0]]).map(([u,l])=>p.map((v,k)=>v+s[k]/q*u*w/2+N[k]*l*h));}),c,m,typeof dir==='function'?dir(pts[pts.length>>1],pts.length>>1):dir);};
  twin(()=>{
   // ---- flank: from the outlined hem up to the crest; ahead of it the end of the lip, behind it the lower fin ----
   const marks=far?[NOSE,.56,.74,1.26,1.50,3.76,3.97,4.52,4.72,STERN]:HEM.map(p=>p[0]).filter((d,i,a)=>d>NOSE+.02&&d<STERN-.02&&(close||!(i%2)));
   const Ds=[...new Set([NOSE,...marks,...(far?[]:[.40,...cut(1.52,3.74,.28),4.95,5.12,5.28]),STERN])].sort((a,b)=>a-b).filter((d,i,a)=>!i||d-a[i-1]>.004);
   face(Ds.map(d=>{const a=hem(d),b=crest(lean(d,crest(d)));return (hi?[a,Math.max(a+.008,.585),Math.max(a+.016,.66),Math.max(a+.024,.70),mix(Math.max(a+.024,.70),b,.5),b-.016]:[a,Math.max(a+.01,.62),b-.016]).map(h=>wall(d,h));}),...P,O);
   const low=(d,h,l=0)=>{const t=d<1?unit((d-.090)/.142):unit((TAIL-.02-d)/.28);return z([(d<1?mix(.868,side(d,h),t):side(d,h)-.012*(1-t))+l,h,d]);};
   face((hi?[.095,.130,.180,NOSE]:[.095,NOSE]).map(d=>[.500,.585,.650,.690].map(h=>low(d,Math.min(h,mix(.665,.690,unit((d-.09)/.14)))))),...P,O);
   face((hi?[STERN,5.53,5.62,5.700]:[STERN,5.70]).map(d=>[.500,.585,.66,.705].map(h=>low(d,h))),...P,O);
   // ---- the crest rolls over into the deck ----
   const across=(d,to)=>{const w=reach(d),s=Math.min(slope(d),w-to-.02);return [[w,crest(d)-.016],[w-.003,crest(d)-.004],[w-.012,crest(d)],...(hi?[.12,.30,.55,.80,1]:[.4,1]).map(t=>w-.012-s*t).map(x=>[x,ground(d,x)]),[to,ground(d,to)]];};
   const skew=(d,h)=>d<.62||d>4.95?lean(d,h):d;
   const strip=(list,to)=>face(list.map(d=>across(d,to(d)).map(([x,h])=>z([x,h,d>4.95?mix(d,skew(d,h),smooth((x-.30)/.35)):d<.62?mix(d,lean(d,.935),smooth((x-.44)/.10)):d]))),...P,U);
   strip([NOSE,.33,HOOD[0]],()=>.470);
   strip([HOOD[0],...cut(.62,1.60,.25),HOOD[1]],hood);strip([HOOD[1],1.79,COCK[0]],()=>RIM);
   strip([COCK[0],...cut(2.05,3.45,.23),COCK[1]],()=>RIM);strip([COCK[1],...cut(3.80,4.95,.23),5.12,5.25,STERN-.09],()=>0);
   // cowl ahead of the bubbles, coaming round the cockpit
   face([HOOD[1],1.79,COCK[0]].map((d,i)=>[0,.25,hood(HOOD[1]),RIM].map((x,k)=>z([x,ground(d,x)+(i===2?.004:0),d]))),...P,U);
   if(hi)face([COCK[0],...cut(2.05,3.45,.23),COCK[1]].map(d=>[[RIM,0],[RIM-.008,.018],[RIM-.030,.022],[RIM-.046,.012],[RIM-.05,-.30]].map(([x,l])=>z([x,ground(d,RIM)+l,d]))),...P,U);
   if(hi)face([[0,0],[.014,.018],[.036,.020],[.05,-.05]].map(([o,l])=>[0,.3,RIM].map(x=>z([x,ground(COCK[1],x)+l,COCK[1]-o]))),...P,U);
   // ---- the bonnet's own seam, a gutter round the bay ----
   const drop=[.440,.62,.90,1.20,1.50,HOOD[1]];
   if(hi)face(drop.map(d=>[0,-.050].map(l=>z([hood(d),ground(d,hood(d))+l,d]))),coal,satin,[-1,0,0]);
   // ==== nose ====
   // the bulge under the bonnet's front edge: a blunt wedge, its beak on the middle line
   const beak=x=>.215+.165*(x/.470)**1.3,nib=[0,.12,.24,.36,.470],front=x=>ground(HOOD[0],Math.min(x,.46));
   if(hi)face([[1,0],[.55,-.006],[.22,-.028],[.05,-.070],[0,-.115],[.03,-.170]].map(([k,l])=>nib.map(x=>z([x,front(x)+l,mix(beak(x),HOOD[0],k)]))),...P,[0,.6,-1]);
   else face([[1,0],[0,-.03],[0,-.17]].map(([k,l])=>[0,.24,.470].map(x=>z([x,front(x)+l,mix(beak(x),HOOD[0],k)]))),...P,[0,.6,-1]);
   face([beak(.47),.46,.62].map(d=>[.72,.80,.915].map(h=>z([.470,Math.min(h,ground(Math.max(d,.44),.47)),d]))),...P,O);
   // shelf over the grille, back into the lamp well
   const tip=x=>.028+.062*(x/.868)**1.6,shelf=x=>.722-.030*(x/.868)**2;
   face([0,.25,.6,1].map(t=>[0,.20,.45,.66,.80,.862].map(x=>z([x,shelf(x)+.022*t,mix(tip(x)+.012,x<.46?.40:.560,t)]))),...P,U);
   face([.70,.80,1].map(h=>[.470,.64,.800].map(x=>z([x,h===1?ground(.545,x)-.024:h,.545]))),deep,satin,F);
   face([.235,.40,.56].map(d=>[.70,.82,.93].map(h=>z([side(d,h)-.014,h,lean(d,h)+.004]))),coal,satin,[-1,0,0]);
   face([.24,.40,.56].map(d=>[.475,.62,.775].map(x=>z([x,ground(d,x)-.030,d]))),coal,satin,D);
   if(hi)for(const x of [.555,.690]){const at=turned(z([x,.822,.500]),[0,0,-1]);spin(g,at,[[.066,-.02],[.066,.012],[.058,.016],[.055,.006]],close?20:9,...bright);spin(g,at,[[.056,.004],[.040,.016],[.020,.022],[.0005,.024]],close?18:8,clear,LENS);}else face([.77,.87].map(h=>[.51,.74].map(x=>z([x,h,.500]))),clear,LENS,F);
   // the red eyebrow round the lamp well
   if(!far)bead(bent([[.486,.735,.300],[.482,.840,.240],[.500,ground(.25,.50)+.004,.205],[.560,ground(.25,.56)+.004,.140],[.660,ground(.25,.66)+.004,.122],[.775,.940,.120],[.808,.905,.130],[.852,.735,.205],[.866,.672,.232]].map(p=>p),.045,close?3:1).map(z),.040,.018,[.12,.1,-1]);
   // grille: two dark mouths in a red frame that meets in a V
   const lip=(x,h,l=0)=>z([x,h,tip(x)-l+.10*Math.max(0,h-.60)]);
   face([.505,.60,1].map(h=>[0,.30,.60,.815,.862].map(x=>z([x,h===1?shelf(x)-.008:h,tip(x)+.085]))),deep,grille,F);
   if(close)for(let j=0;j<7;j++)face([0,1].map(k=>range(5,t=>{const x=mix(.095,.82,t);return z([x,.525+j*.026+(k?.008:0),tip(x)+(k?.052:.050)]);})),coal,satin,[0,.3,-1]);
   if(close)for(let j=0;j<22;j++)face([.52,.70].map(h=>[0,.007].map(o=>z([.10+j*.0335+o,h,tip(.1+j*.0335)+.048]))),coal,satin,F);
   const top=x=>.704-.020*(x/.86)**2;
   {const ring=bent([[0,.500],[.40,.502],[.800,.512],[.872,.575],[.866,.650],[.800,.692],[.45,.700],[.16,.704],[.020,.560]],.05,close?3:1);bead(ring.map(([x,h])=>lip(x,h,.004)),far?.05:.044,.026,[0,.05,-1]);}
   // moustache: the red line runs out along the bulge from the beak
   if(hi)bead([.02,.10,.18,.26,.315].map(x=>z([x,front(x)-.030,mix(beak(x),HOOD[0],.22)-.002])),.026,.014,[0,.8,-.6]);
   // chin
   face([[.500,.050],[.400,.110],[.330,.230],[.300,.560]].map(([h,o])=>[0,.45,.76,.835].map(x=>z([x,h,tip(x)+o+(x>.8?.05:0)]))),ink,satin,[0,-.4,-1]);
   face([.095,.30,.56].map(d=>[mix(.42,.305,unit((d-.09)/.4)),.500].map(h=>z([.838,h,d]))),ink,satin,O);
   // ==== red outline along the hem, then along the crest ====
   const outline=[[.095,.500],...HEM.slice(1,-1).filter((_,i)=>close||!(i%2)),[5.700,.500]];
   if(far)for(const [a,b] of [[1.52,3.74],[4.75,5.69]])face([a,b].map(d=>[.500,.558].map(h=>z([side(d,h)+.006,h,d]))),line,RED,O);
   else bead(outline.map(([d,h],i,a)=>{const p=a[Math.max(0,i-1)],q=a[Math.min(a.length-1,i+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,o=.026,D0=d-(q[1]-p[1])/l*o,h0=h+(q[0]-p[0])/l*o;return z([(d<.232?mix(.868,.872,unit((d-.09)/.14)):side(d,h0)),h0,D0]);}),.052,.016,O);
   const brow=cut(2.262,5.40,.35);
   bead([...brow.map(d=>z([reach(d)+.001,crest(d)-.012,d>4.95?lean(d,crest(d)):d])),z([reach(5.59)-.004,crest(5.59)-.012,5.588])],.034,.016,[.8,.6,0]);
   // ==== tail ====
   // fins end in dark hollows with a red edge; under them a shelf and the lower mouths round the turbine
   const fin=[[.930,1.100,5.580],[.870,.960,5.530],[.800,.800,5.450],[.780,.765,5.430]],inn=[[.915,1.085,5.578],[.660,.975,5.460],[.420,.930,5.385],[.345,.770,5.360]];
   face([0,.33,.66,1].map(t=>{const a=table(fin.map((p,i)=>[i/3,p[0]]))(t),b=table(fin.map((p,i)=>[i/3,p[1]]))(t),c=table(fin.map((p,i)=>[i/3,p[2]]))(t),[x,h,d]=[0,1,2].map(k=>table(inn.map((p,i)=>[i/3,p[k]]))(t));return [[a,b,c-.03],[mix(a,x,.5),mix(b,h,.5),mix(c,d,.5)-.05],[x,h,d-.03]].map(z);}),ink,satin,B);
   if(!far){bead(bent([[.770,.752,5.436],[.812,.830,5.480],[.880,.980,5.548],[.928,1.112,5.592],[.880,1.092,5.576],[.760,1.022,5.510],[.620,.972,5.440],[.450,.945,5.385],[.360,.935,5.360],[.345,.870,5.372],[.345,.800,5.390]],.04,close?3:1).map(z),.044,.020,[0,.12,1]);}
   face([0,.5,1].map(t=>[0,.15,.42,.70,.775,.835,.858].map(x=>z([x,mix(.800-.095*(x/.858)**2,table([[0,.790],[.42,.768],[.70,.731],[.775,.708],[.835,.655],[.858,.600]])(x),t),mix(5.34,table([[0,5.62],[.42,5.660],[.858,5.722]])(x),t)]))),...P,U);
   face([[.945,5.347],[.900,5.362],[.780,5.360]].map(([h,d])=>[0,.18,.345].map(x=>z([x,h+(x<.2?.010:0),d]))),...P,B);
   if(hi)for(let j=0;j<4;j++){const y=.928-j*.030;bead([z([0,y+.012,5.366]),z([.16,y+.004,5.366]),z([.318,y-.006,5.366])],.015,.010,B);}
   // lower mouth
   const jaw=[[.150,.792,5.640],[.420,.772,5.665],[.700,.735,5.695],[.775,.712,5.705],[.838,.625,5.722],[.862,.585,5.728],[.800,.545,5.720],[.700,.522,5.712],[.420,.512,5.690]];
   face([.500,.60,.70,.752].map(h=>[.10,.40,.62,.79].map(x=>z([Math.min(x,h>.72?.56:h<.55?.76:.80),h,5.600]))),coal,satin,B);
   if(close)for(let j=0;j<6;j++)for(let k=0;k<7;k++){const x=.440+k*.052+(j%2)*.026,h=.555+j*.030;if(x>.80-Math.abs(h-.625)*.6)continue;const q=rounded([x-.022,x+.022,h-.011,h+.011],.010,1);face([1,.4].map(s=>[...q,q[0]].map(([a,b])=>z([x+(a-x)*s,h+(b-h)*s,5.602+(s<1?.012:0)]))),ink,gloss,B);}
   bead((far?jaw.filter((_,i)=>i%2===0):bent(jaw,.04,close?3:1)).map(z),far?.05:.062,.024,[0,.05,1]);
   // folded parachute packs beside the turbine
   form(.292,[[5.560,.20,.545,.770],[5.600,.245,.525,.785],[5.660,.245,.530,.780],[5.700,.19,.560,.745]],ink,satin,{e:4,seg:16});
   if(close)for(const [a,b] of [[[.225,.755],[.300,.620]],[[.360,.755],[.300,.620]],[[.300,.620],[.375,.540]]])rod([[a[0],a[1],5.690],[(a[0]+b[0])/2,(a[1]+b[1])/2,5.712],[b[0],b[1],5.700]],.020,coal,satin,7);
   // dark belly under the hem, wheel wells
   for(const [a,b,f] of [[1.500,3.755,()=>.240],[4.730,5.690,d=>mix(.250,.470,((d-4.73)/.96)**1.6)]]){
    const list=hi?range(close?6:3,t=>mix(a,b,t)):[a,b];face(list.map(d=>[f(d),mix(f(d),.5,.12),.500].map((h,i)=>z([i?.836:.812,h,d]))),ink,satin,O);face(list.map(d=>[0,.812].map(x=>z([x,f(d),d]))),ink,satin,D);}
   for(const [a,b] of [[.545,1.510],[3.745,4.735]]){const list=HEM.filter(p=>p[0]>=a&&p[0]<=b).filter((_,i,l)=>close||!(i%3)||i===l.length-1);face(list.map(([d,h])=>[.850,.560].map(x=>z([x,h+.012,d]))),coal,satin,D);face(list.map(([d,h])=>[.24,h+.012].map(y=>z([.562,y,d]))),deep,hide,O);for(const [e,f] of [[a,B],[b,F]])face([.24,.51].map(y=>[.55,.835].map(x=>z([x,y,e]))),deep,hide,f);}
   if(hi)for(const s of [AXLE,AXLE+BASE])drum([.62,G.rF,s],'x',[[.050,-.60],[.050,-.02],[.110,.02],[.110,.08]],ink,gloss,close?14:6);
   // ==== seams, pinstripes, the flash on the door ====
   if(close){
    for(const d of [2.110,3.055])face([-.005,.005].map(o=>[.565,.70,.84,crest(d)-.03].map(h=>z([side(d,h)+.0022,h,d+o]))),[.55,.58,.62],plate,O);
    face([.245,.255].map(h=>[2.13,2.6,3.04].map(d=>z([.8385,h+.02,d]))),[.20,.21,.23],satin,O);for(const d of [2.125,3.045])face([-.004,.004].map(o=>[.265,.50].map(h=>z([.8385,h,d+o]))),[.20,.21,.23],satin,O);
    const bolt=(at,k,c,l,dir)=>{for(const T of FLASH)face([[T[0],T[1]],[T[3],T[2]]].map(r=>r.map(([u,v])=>at(u*k,v*k,l))),c,RED,dir);};
    const door=(u,v,l)=>z([side(2.58,.735+v)+l,.735+v,2.58+u]);bolt(door,.150,white,.0030,O);bolt(door,.122,line,.0045,O);
    // rocket deck: outline, chevrons
    const box2=[[0,4.060],[.300,4.060],[.345,4.110],[.345,5.250],[0,5.250]];
    bead(box2.slice(0,4).map(([x,d])=>roof(d,x,.001)),.0085,.0035,U,null,white,enamel);
   }
   if(hi)for(let j=0;j<4;j++){const d=4.860+j*.115;face([[-.026,.001],[-.020,.012],[.020,.012],[.026,.001]].map(([o,l])=>[0,.12,.26].map(x=>roof(d+x*.42+o,x,l))),line,RED,U);}
   // ==== bubbles: two smoked domes ahead of a hoop, two behind one ====
   const arcs=close?(hero?16:10):hi?6:3,dome=(e,f,base,H,p,t,a)=>{const k=1-t**p,w=ROUND*Math.sqrt(1-t**2.3);return z([BUBBLE+w*Math.cos(a),base+.004+H*k*Math.sin(a)**.92,mix(e,f,t)]);};
   for(const [e,f,base,H,p,dir] of [[2.372,1.850,.985,.372,1.42,[0,1,-.6]],[3.020,3.605,1.000,.358,1.50,[0,1,.6]]])face((close?[0,.12,.28,.45,.62,.78,.90,.97,.999]:hi?[0,.3,.6,.85,.999]:[0,.6,.999]).map(t=>range(arcs,q=>dome(e,f,base,H,p,t,q*Math.PI))),smoke,GLASS,dir);
   for(const [d,base,H] of [[2.375,.985,.380],[3.018,1.000,.366]]){
    const m=[...range(arcs,q=>{const a=q*Math.PI*.80;return [BUBBLE+(ROUND+.006)*Math.cos(a),base+.004+(H+.006)*Math.sin(a)**.92,d];}),[.105,base+H*.60,d],[0,base+H*.58,d]];
    g.tube(m.map(z),.0200,.0260,{sides:close?8:4,c:sky,m:enamel,up:[0,0,1]});
   }
   // the cowl the domes stand on, cut to their plan
   for(const [e,f,base,k] of [[2.372,COCK[0]-.02,.985,1.850],[3.020,COCK[1],1.000,3.605]]){
    const T=close?[0,.2,.4,.6,.75,.86,.94,.985,1]:hi?[0,.4,.75,.94,1]:[0,.7,1],w=t=>ROUND*Math.sqrt(Math.max(0,1-t**2.3));
    face(T.map(t=>{const d=mix(e,t===1?k:k,t);return [[RIM-.02,ground(d,RIM)+.004],[mix(RIM-.02,BUBBLE+w(t),.5),mix(ground(d,RIM),base,.6)+.006],[BUBBLE+w(t),base+.004]].map(([x,h])=>z([x,h,d]));}),...P,U);
    face(T.map(t=>{const d=mix(e,k,t);return [[Math.max(.09,BUBBLE-w(t)),base+.004],[.09,base+.004]].map(([x,h])=>z([x,h,d]));}),...P,U);
    face([k,f].map(d=>[0,.3,RIM].map(x=>z([x,base+.003,d]))),...P,U);
   }
   // the dark spine between the domes, front and back, and the bar that joins the hoops
   face((hi?[0,.3,.6,.85,1]:[0,1]).map(t=>[[0,.225],[.07,.215],[.115,.12],[.130,0]].map(([x,h])=>z([x*mix(1,1.5,t),.985+(h)*(1-t**1.4)+.004,mix(2.372,1.850,t)]))),coal,satin,U);
   face((hi?[0,.3,.6,.85,1]:[0,1]).map(t=>[[0,.215],[.07,.205],[.115,.12],[.130,0]].map(([x,h])=>z([x*mix(1,1.4,t),1.000+(h)*(1-t**1.4)+.004,mix(3.020,3.605,t)]))),coal,satin,U);
   face([[.036,1.200],[.066,1.204],[.074,1.222],[.060,1.236],[0,1.244]].map(([x,h])=>[2.360,2.69,3.03].map(d=>z([x,h,d]))),ink,satin,[.4,1,0]);
   face([2.36,3.03].map(d=>[0,.066].map(x=>z([x,1.202,d]))),ink,satin,D);
   if(hi)form(.112,[[2.760,.022,1.215,1.250],[2.790,.036,1.215,1.330],[2.830,.038,1.215,1.425],[2.862,.036,1.215,1.425],[2.885,.026,1.215,1.320]],ink,satin,{e:3,seg:12});
   // ==== cockpit ====
   if(hi){
    face([2.02,2.7,3.50].map(d=>[0,.545].map(x=>z([x,.420,d]))),deep,hide,U);face([1.86,2.6,3.60].map(d=>[.42,.70,.985].map(h=>z([.550,h,d]))),deep,hide,[-1,0,0]);
    const s=.310;form(s,[[2.420,.36,.500,.600],[2.450,.41,.480,.655],[2.820,.41,.480,.630],[2.900,.38,.500,.620]],cloth,hide,{e:3.4,seg:18});
    form(s,[[2.850,.36,.560,.900],[2.880,.41,.540,.985],[2.970,.42,.540,1.020],[3.030,.38,.560,1.000]],cloth,hide,{e:3.6,seg:18});
    if(close)for(let j=-2;j<3;j++)rod([[s+j*.062,.655,2.50],[s+j*.062,.645,2.80],[s+j*.060,.800,2.870],[s+j*.058,.975,2.892]],.0065,tint(cloth,.4),hide,5);
    face([3.045,3.30,3.58].map(d=>[0,.545].map(x=>z([x,mix(.90,.985,(d-3.045)/.54),d]))),deep,hide,U);
    face([[.60,2.15],[.88,2.10],[.935,2.12],[.955,2.05],[.960,1.88]].map(([h,d])=>[0,.30,.545].map(x=>z([x,h,d]))),coal,satin,[0,.6,1]);
    face([[.42,2.15],[.60,2.15]].map(([h,d])=>[0,.545].map(x=>z([x,h,d]))),deep,hide,B);
    form(0,[[2.120,.15,.42,.900],[2.300,.16,.42,.740],[2.850,.16,.42,.700],[2.900,.14,.42,.690]],coal,satin,{e:6,seg:12});
   }
   // bay: a dark tub round the motor
   if(hero){face([.46,1.1,1.735].map(d=>[.400,.72,.90].map(h=>z([hood(d)+.004,h,d]))),coal,satin,[-1,0,0]);face([.46,1.735].map(d=>[0,.52].map(x=>z([x,.400,d]))),deep,satin,U);face([.40,.94].map(h=>[0,.51].map(x=>z([x,h,1.738]))),coal,satin,F);face([.40,.84].map(h=>[0,.33].map(x=>z([x,h,.462]))),coal,satin,B);}
  });
  // the beak: one red bar from the lip over the shelf and up the bulge to the bonnet
  {const path=[[.022,.505],[.014,.600],[.018,.695],[.034,.735],[.075,.748],[.150,.752],[.196,.766],[.211,.810],[.216,.850],[.236,.884],[.290,.905],[.365,.915],[.436,.914]],p=far?path.filter((_,i)=>[0,2,3,6,9,12].includes(i)):path;
   face(p.map(([d,h],i)=>{const e=p[Math.max(0,i-1)],f=p[Math.min(p.length-1,i+1)],l=Math.hypot(f[0]-e[0],f[1]-e[1]),ny=(f[0]-e[0])/l,nd=-(f[1]-e[1])/l,w=mix(.030,.046,smooth((d-.18)/.12))*(i===p.length-1?.5:1),q=i===p.length-1?.35:1;
    return (close?[[-1.2,-.010],[-.9,.012],[-.5,.022],[.5,.022],[.9,.012],[1.2,-.010]]:[[-1.1,-.006],[0,.024],[1.1,-.006]]).map(([u,o])=>z([u*w,h+ny*o*q,d+nd*o*q]));}),line,RED,[0,.7,-1]);}
  // ---- turbine, rockets, siren ----
  drum([0,.675,5.560],'z',[[.150,-.12],[.150,.020],...(close?[]:[[.146,.12]])],...bright,hero?36:close?22:hi?12:7);
  if(close){const N=hero?22:14;for(let j=0;j<N;j++){const a=j*2*Math.PI/N,p=(u,r,d)=>[r*Math.cos(a+u),.675+r*Math.sin(a+u),dz(d)],w=Math.PI/N*.78;face([[5.575,.146],[5.582,.158],[5.662,.158],[5.676,.146]].map(([d,r])=>[-w,-w*.55,w*.55,w].map((u,i)=>p(u,r-(i%3?0:.016),d))),...bright,[Math.cos(a),Math.sin(a),0]);}}
  if(hi)drum([0,.675,5.560],'z',[[.142,.02],[.142,.116],[.128,.124],[.104,.120],[.096,.100],[.090,.010],[.0005,.004]],...bright,hero?36:close?22:12);
  drum([0,.675,5.560],'z',[[.095,.060],[.0005,.050]],deep,satin,hi?18:7);
  if(close)for(let j=0;j<10;j++){const a=j*Math.PI/5;face([.026,.090].map(r=>[-.10,.10].map(u=>[r*Math.cos(a+u*2.4),.675+r*Math.sin(a+u*2.4),dz(5.624+u*.10)])),[.10,.10,.11],plate,B);}
  face([.30,.42,.50].map(h=>[-.40,0,.40].map(x=>z([x,h,mix(5.600,5.640,(h-.3)/.2)]))),ink,satin,B);
  for(const [x,h] of [[-.082,-.045],[0,.018],[.082,-.045]]){const at=t=>[x,mix(1.000,1.375+h,t),mix(3.945,4.170,t)];
   g.tube([0,.80,.92,.98,1].map(t=>z(at(t))),1,1,{sides:close?14:6,c:ink,m:gloss,up:[1,0,0],scale:[.046,.046,.042,.028,.004]});
   if(close)rod([at(.30),at(.34)],.0495,coal,satin,14);}
  if(hi)form(0,[[3.850,.20,.985,1.010],[3.880,.27,.985,1.050],[4.000,.27,.985,1.050],[4.030,.22,.985,1.010]],...P,{e:5,seg:14});
  if(hi){const N=close?(hero?40:24):10;g.lathe([0,1.240,dz(2.675)],[[.098,0],[.100,.014],[.092,.020]],{axis:'y',segs:N,c:ink,m:satin});
   grid(g,(close?[0,.25,.55,.78,.92,1]:[0,.6,1]).map(t=>range(N,q=>{const a=q*2*Math.PI,r=.088*(1-.32*t)*Math.sqrt(1-t**5*.999)*(1+(close?.055:0)*Math.cos(a*10)*(1-t**3));return [r*Math.cos(a),1.258+.275*t,dz(2.675)+r*Math.sin(a)];})),line,LIGHT);}
  else g.lathe([0,1.235,dz(2.675)],[[.090,0],[.066,.24],[.0005,.295]],{axis:'y',segs:6,c:line,m:LIGHT});
  // redlines
  for(const k of [0,1])hoop(ctx,k,[[.317,.0015],[.317,.0065],[.330,.0060],[.330,.0005]],line,RED,close?(hero?48:28):14);
  // ---- steering wheel, dials ----
  if(hi){
   const v=g.n,wx=-.310,wy=.985,wd=2.300,at=turned([wx,wy,dz(wd)],[0,.34,1]),N=hero?36:close?18:9;
   g.tube(range(N,t=>at(.165,0,t*2*Math.PI)),.0110,.0110,{sides:close?6:4,c:ink,m:gloss,up:[0,0,1]});
   for(const a of [Math.PI*.04,Math.PI*.96,-Math.PI/2])grid(g,[.02,.160].map(r=>[-.012,.012].map(w=>at(Math.hypot(r,w),.002,a+Math.atan2(w,r)))),steel,METAL);
   spin(g,at,[[.040,-.010],[.038,.012],[.0005,.018]],close?14:6,line,RED);
   for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
   if(close)rod([[wx,wy-.01,wd-.02],[wx,.90,2.10]],.018,ink,satin,8);
   if(close)for(const [x,y,r] of [[-.42,.930,.032],[-.34,.940,.040],[-.24,.930,.032],[.14,.935,.026],[.24,.935,.040],[.36,.935,.026]]){const q=turned(z([x,y,2.125]),[0,.12,1]);spin(g,q,[[r*1.14,-.006],[r*1.12,.006],[r,.008]],14,...bright);spin(g,q,[[r,.004],[.0005,.005]],12,[.55,.60,.62],enamel);}
  }
  // ---- the motor: a big-inch V8 under a round cleaner ----
  if(hero){
   const gold=[.36,.25,.07],GOLD=C(.34,.55,.35);
   form(0,[[.700,.34,.430,.660],[.725,.40,.410,.680],[1.520,.40,.410,.680],[1.545,.36,.430,.660]],coal,satin,{e:6,seg:18});
   for(const s of [-1,1]){const at=(d,u,h)=>[s*(.185+.62*u-.35*h),.660+.42*u*-1+.62*h+.04,dz(d)];
    grid(g,[[-.105,0],[-.105,.085],[-.080,.110],[.060,.110],[.090,.085],[.090,0]].map(([u,h])=>[.760,.790,1.13,1.470,1.500].map((d,i)=>at(d,u,i===0||i===4?Math.min(h,.07):h))),gold,GOLD,s>0);
    for(const d of [.762,1.498])grid(g,[[-.105,0],[-.080,.085],[.060,.085],[.090,0]].map(([u,h])=>[at(d,u,0),at(d,u,h)]),gold,GOLD,(d<1)===(s>0));
    for(let j=0;j<4;j++){rod(bent([[s*.290,.600,.835+j*.195],[s*.370,.600,.835+j*.195],[s*.410,.520,.900+j*.185],[s*.420,.450,1.05+j*.12]],.06),.024,[.62,.60,.55],plate,9);
     rod(bent([[s*.300,.690,.860+j*.175],[s*.360,.760,.880+j*.170],[s*.180,.815,1.02+j*.09],[0,.780,1.44]],.09),.0075,j%2?line:ink,enamel,5);}}
   form(0,[[.800,.20,.640,.760],[.850,.26,.640,.785],[1.390,.26,.640,.785],[1.430,.20,.640,.760]],...bright,{e:4,seg:16});
   drum([0,.845,1.080],'y',[[.0005,-.055],[.205,-.050],[.215,-.040],[.215,.012],[.205,.020],[.150,.028],[.0005,.030]],...bright,40);drum([0,.845,1.080],'y',[[.216,-.030],[.219,-.024],[.219,-.004],[.216,.002]],line,enamel,40);drum([0,.876,1.080],'y',[[.018,-.004],[.018,.008],[.0005,.012]],...bright,10);
   for(let j=0;j<24;j++){const a=j*Math.PI/12;grid(g,[-.024,-.004].map(y=>[-.030,.030].map(u=>[.2195*Math.cos(a+u),.845+y,dz(1.080)+.2195*Math.sin(a+u)])),ink,satin);}
   form(0,[[.500,.52,.450,.800],[.512,.56,.440,.812],[.580,.56,.440,.812],[.592,.52,.450,.800]],ink,satin,{e:8,seg:14});drum([0,.822,.546],'y',[[.034,-.01],[.034,.010],[.028,.016],[.0005,.018]],...bright,14);
   for(let j=0;j<6;j++){const a=j*Math.PI/3;for(const k of [0,1])grid(g,[.035,.165].map(r=>[-.030,.030].map(w=>[r*Math.cos(a)-w*Math.sin(a),.610+r*Math.sin(a)+w*Math.cos(a),dz(.640+w*.4)])),[.55,.56,.57],plate,!!k);}
   for(const [x,y,r] of [[0,.610,.060],[.215,.700,.045],[-.215,.710,.050],[0,.460,.080]])drum([x,y,.690],'z',[[.0005,-.022],[r,-.020],[r-.010,-.006],[r-.010,.006],[r,.020],[.02,.030]],...bright,18);
   rod(bent([[.150,.790,.585],[.150,.830,.660],[.060,.790,.800]],.06),.024,ink,satin,9);rod(bent([[-.200,.480,.585],[-.200,.480,.680],[-.120,.560,.740]],.06),.024,ink,satin,9);
   form(.395,[[1.500,.12,.600,.780],[1.515,.14,.590,.790],[1.660,.14,.590,.790],[1.675,.12,.600,.780]],ink,satin,{e:7,seg:12});for(const d of [1.550,1.625])drum([.395,.795,d],'y',[[.012,-.006],[.012,.012],[.0005,.014]],line,enamel,8);
   drum([-.385,.700,1.580],'y',[[.0005,-.09],[.062,-.088],[.066,-.07],[.066,.06],[.050,.075],[.0005,.078]],...bright,18);
  }
  // ==== the bonnet, a panel of its own ====
  const from=g.n;
  twin(()=>{
   const L=[HOOD[0],...cut(.62,1.60,hero?.09:.25),HOOD[1]-.006],R=hero?[0,.10,.20,.30,.40,.50,.60,.70,.80,.89,.96,1]:hi?[0,.25,.5,.75,.95,1]:[0,.5,1];
   face(L.map(d=>R.map(t=>{const x=(hood(d)-(hi?.005:0))*t;return z([x,ground(d,x)+.012*(1-t*t)*smooth((d-.44)/.3),d]);})),...P,U);
   if(hero){face(L.map(d=>[[1,0],[1,-.028],[.90,-.030],[.88,-.014],[0,-.012]].map(([t,l])=>{const x=(hood(d)-.005)*t;return z([x,ground(d,x)+l+.010*(1-t*t)*smooth((d-.44)/.3)-.002,d]);})),coal,satin,D);
    for(const d of [HOOD[0],HOOD[1]-.006])face([0,-.028].map(l=>R.map(t=>roof(d,(hood(d)-.005)*t,l))),coal,satin,d<1?F:B);
    // pressed stiffeners under the panel: a rib down the side, three across, a diagonal in each bay, and the striker
    const skin=(d,t)=>{const x=(hood(d)-.005)*t;return [x,ground(d,x)-.018,d];},A=HOOD[0]+.05,Z=HOOD[1]-.06,M=mix(A,Z,.5),stiff=(d0,t0,d1,t1)=>rod(range(8,q=>skin(mix(d0,d1,q),mix(t0,t1,q))),.012,coal,satin,8);
    stiff(A,.84,Z,.84);for(const d of [A,M,Z])stiff(d,0,d,.84);stiff(A,.02,M,.84);stiff(M,.84,Z,.02);
    rod([[0,ground(A,0)-.020,A],[0,ground(A,0)-.075,A+.004]],.010,...bright,10);}
   if(close){
    bead([[0,1.700],[hood(1.70)-.030,1.700],...[1.45,1.15,.85,.60,.475].map(d=>[hood(d)-.026,d])].map(([x,d])=>roof(d,x,.012*(1-(x/hood(d))**2))),.0085,.0035,U,null,white,enamel);
   }
  });
  if(close){const at=(u,v,l)=>{const d=.900+v*1.45,x=u;return roof(d,x,.012*(1-(x/hood(d))**2)*smooth((d-.44)/.3)+l);};
   for(const [k,c,l] of [[.260,white,.0022],[.215,line,.0040]])for(const T of FLASH)face([0,.5,1].map(t=>[0,.5,1].map(s=>{const a=[0,1].map(i=>mix(T[0][i],T[1][i],s)),b=[0,1].map(i=>mix(T[3][i],T[2][i],s));return at(-mix(a[0],b[0],t)*k,mix(a[1],b[1],t)*k,l);})),c,RED,U);}
  ctx.frame=[from,g.n];
 },
 };
}

export function openers21e(){
 return {
 // The bonnet lifts at the nose, about its back edge.
 tvbat({g,G,frame:[a,b]}){
  for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=HINGE[1];g.v[o+15]=G.z0+HINGE[2];g.v[o+16]=7.5;}
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES21E,wheels:WHEELS21E,features:features21e,openers:openers21e};
