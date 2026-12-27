// Original 1971 HK 6187 blue Bye Focal, two zinc engines with injector
// stacks, clear hinged injection-molded dual-lens hood and original
// white / black glasses-logo stickers. Not the 2007 RLC release.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {lin} from './mesh.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
// The opening under the clear lid: its two ends, half its width, its floor.
const L0=4.660,BAY=[.340,2.000],HW=.600,DEEP=.330;
const SEAM=[[2.130,.870],[2.090,.800],[2.070,.250],[2.092,.214],[3.030,.214],[3.056,.250],[3.080,.560],[3.076,.905]];
// How far the lid stands off the bonnet: a long lens in front, a taller one with steep sides behind it.
const lens=(d,x)=>{const k=(u,w)=>smooth(u/w),box=(a,b,w,r)=>k(d-a,r)*k(b-d,r)*k(w-x,.045);return .014+.046*box(.440,1.080,.420,.060)*mix(.55,1,unit((d-.44)/.64))+.088*box(1.160,1.900,mix(.400,.470,unit((d-1.16)/.7)),.050);};

export const SHAPES07E={
 'vintage-6187-hk-blue-clear':{
  thin:true,front:.900,length:L0,fairing:.12,crisp:.012,clearance:.036,ownDoors:true,eye:.10,eliteCompactLOD:true,
  shoulder:[.080,.056],sill:.200,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.36);return [.080-.040*e-.030*b,.056-.028*e-.022*b];},
  arches:[[.366,-.004,0,1],[.392,-.004,0,1]],
  body:[[0,.756,.752,.846],[.05,.774,.772,.872],[.20,.794,.792,.900],[.50,.814,.812,.920],[1.00,.840,.838,.930],[1.60,.866,.862,.930],[2.00,.880,.872,.926],[2.50,.888,.880,.922],[3.00,.896,.902,.930],[3.40,.910,.938,.950],[3.75,.918,.954,.956],[4.10,.912,.944,.944],[4.40,.896,.922,.920],[4.55,.884,.906,.900],[L0,.872,.892,.876]],
  nose:[[.300,.130],[.370,.080],[.450,.046],[.540,.034],[.640,.014],[.730,0],[.770,.006]],
  tail:[[.330,.160],[.410,.096],[.480,.060],[.580,.046],[.700,.022],[.830,.002],[.880,0]],
  sweep:[.080,.060],
  roof:[[2.150,.950],[2.290,1.040],[2.430,1.128],[2.550,1.196],[2.680,1.244],[2.860,1.274],[3.060,1.284],[3.240,1.272],[3.420,1.232],[3.600,1.160],[3.760,1.076],[3.890,.994],[3.960,.944]],pull:.070,
  cabin:{a:2.090,b:2.590,c:3.180,d:3.990,base:.780,roof:.580,door:3.080,quarter:3.330,drop:.60,slant:true,crown:.034,round:.110,blend:.26,margin:[.920,.760],trim:.010,header:.080,frit:.905,pillarless:true,sideOpen:true,periodSeat:true,glassTint:'#83afb9'},
  lid:{open:DEEP+.006,start:BAY[0],end:BAY[1],half:()=>HW,c:'#000000',m:[.8,0,0]},
  seat:2.98,trimming:['#222423','#141716',true],cuts:FINE,
  bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f**3;},
  sideWidth(d,y,{w,t,top,axles}){
   // a crease that runs straight from the lamps and climbs over the hind wheel; a full flank under it, drawn in at the foot
   const c=.690+.090*smooth((d-2.7)/.8);let o=0;axles.forEach(([a,r])=>{const e=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.016*smooth((.075-e)/.060)*smooth((top-.010-y)/.10));});
   return w-.008-.060*smooth((.46-y)/.24)-.034*unit((y-c)/.20)**1.5-.012*smooth((c-y)/.060)+.018*bump(d-3.70,.46)*bump(y-.800,.13)+o;
  },
  hem:(d,open)=>Math.max(open,d<.46?mix(.310,.214,smooth(d/.44)):d>4.05?mix(.214,.340,smooth((d-4.05)/.50)):.204),floor:d=>d<.46?.280:d>4.2?.330:.204,
 },
};
export const WHEELS07E={
 // five plated spokes that flare to the rim, a deep dish
 'vintage-6187-hk-blue-clear':{polished:true,count:5,width:.039,lip:.026,twist:0,dish:.027,bright:true,hub:true,taper:[.62,.95,1.45,2.05],caliper:'#1c1d20',cap:'#d6d8d1',tone:'#c5c7c1'},
};

export function features07e(kit){
 const {C,GLASS,glass,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 const desk=ctx=>{
  const {g,hero,close,hi}=ctx,disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip,c=chrome)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...c,flip);};
  const slim=(L,a,b)=>hi?dense(L,close?.07:.2).map(([x,y],i,q)=>[x,y,mix(a,b,smooth((i/(q.length-1)-.75)/.25))]):L.filter((_,i)=>i%2===0);
  return {disc,loop,slim};
 };
 return {
 'vintage-6187-hk-blue-clear'(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{disc,loop,slim}=desk(ctx),{rod,box,drum}=shop(ctx),shut=tint(paint,.14),A=S.front,Z=A+G.WB,P=[paint,PAINT],z=(x,y,d)=>[x,y,dz(d)],[d0,d1]=BAY,cast=C(.30,.86,.40),alloy=[[.60,.61,.63],cast],bay=[paint.map(v=>v*.75),PAINT];
  twin(()=>{
   // ---- nose: a plated face as wide as the car, a dark mouth and two small lamps each side in it, a bumper with a guard ----
   blob(prow,[[-.02,.530,.690],[.780,.530,.690],[.842,.544,.678]],...chrome,.008,{n:close?14:7,across:close?6:3,r0:0,r1:.024,rim:!hi?null:[.010,...chrome,.016]});
   blob(prow,[[-.02,.556,.666],[.400,.556,.666],[.424,.566,.656]],deep,grille,.012,{n:close?10:5,across:3,r0:0,r1:.014});
   if(close)for(let j=0;j<5;j++)line(prow,[[0,.572+j*.0196],[.20,.572+j*.0196],[.410,.572+j*.0196]],.0040,...chrome,.016);
   for(const [x,y] of [[.510,.612],[.690,.612]]){disc(prow,x,y,.012,!hi?[[.062,.0005,.012,clear,LENS]]:close?[[.070,.058,.018,...chrome],[.058,.030,.010,clear,LENS],[.030,.0005,.018,clear,LENS]]:[[.070,.058,.014,...chrome],[.058,.0005,.014,clear,LENS]]);if(hero)for(const q of [-.020,0,.020])line(prow,[[x+q,y-.042],[x+q,y+.042]],.0020,[.62,.64,.66],METAL,.024);}
   {const L=[[0,.462,.040],[.300,.462,.040],[.600,.462,.040],[.780,.466,.038],[.860,.474,.032],[.915,.484,.026]];loop(prow,slim(L,.040,.026),.062,false);}
   if(hi)blob(prow,[[.330,.388,.536],[.342,.378,.546],[.372,.378,.546],[.384,.388,.536]],...chrome,.066,{n:4,across:close?5:3,r0:.010,r1:.010});
   blob(prow,[[-.02,.338,.390],[.280,.338,.390],[.310,.346,.382]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.014});
   // ---- tail: one long lamp a side in a dark band with a bright edge, a bumper ----
   blob(stern,[[-.02,.606,.760],[.750,.606,.760],[.800,.622,.746]],coal,satin,.003,{n:close?14:6,across:3,r0:0,r1:.026,rim:!hi?null:[.008,...chrome,.012]});
   blob(stern,[[.200,.636,.730],[.214,.628,.738],[.736,.628,.738],[.764,.642,.724]],ruby,C(.49,.03,.22),.010,{n:close?10:5,across:close?4:3,r0:.010,r1:.020,rim:!hi?null:[.0070,...chrome,.018]});
   if(hi)for(const x of [.380,.560])line(stern,[[x,.630],[x,.736]],.0060,coal,satin,.018);
   {const L=[[0,.470,.042],[.300,.470,.042],[.600,.470,.042],[.760,.472,.040],[.850,.478,.034],[.905,.488,.028]];loop(stern,slim(L,.042,.028),.054,true);}
   // ---- the side window, pointed behind, a bright line round it ----
   {const W=(d,y,l)=>{const p=pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];},T=d=>rail(d)[1]-.034,B=.918;
    line(W,[[2.260,B],[2.380,1.000],[2.500,T(2.5)-.012],[2.600,T(2.6)],...range(close?8:3,t=>{const d=mix(2.68,3.060,t);return [d,T(d)];}),[3.180,T(3.18)-.016],[3.290,1.090],[3.350,1.010],[3.360,.966],[3.310,B+.026],[3.080,B+.004],[2.700,B-.004],[2.260,B]],!hi?.018:.011,...chrome,.007);}
   if(!far){
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- seams, slots at the cowl, wipers, a filler on the hind deck, door, handle, sill, mirror ----
   if(hi)line(bonnet,dense([[4.060,0],[4.060,.600],[4.110,.660],[4.560,.660]],.14),.0044,shut,seal,.004);
   if(hi)for(let j=0;j<(close?9:7);j++){const x=.030+j*(close?.0740:.094);line(bonnet,[[2.040,x],[2.068,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.910,2.120],[.32,.950,2.220],[.06,.990,2.290]],.0050,ink,satin,5);
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.900,.770,.796],[2.914,.764,.802],[3.010,.764,.802],[3.024,.770,.796]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});
   for(const [a,b,c] of [[.170,.300,amber],[4.400,4.520,ruby]])if(hi)blob(side,[[a,.560,.592],[a+.010,.554,.598],[b-.010,.554,.598],[b,.560,.592]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   // (side pipes with slots cut across them)
   if(hi)for(let j=0;j<4;j++)rod([[.75,.29,2.03+j*.077],[.84,.26,2.075+j*.077],[.875,.255,2.10+j*.077]],.019,...chrome,close?9:6);

   }
   // ==== the bay: painted walls, a dark floor ====
   const top=(x,d)=>bonnet(d,x)[1]-.002,n=hero?10:close?6:hi?4:2;
   grid(g,range(n,t=>{const d=mix(d0,d1,t);return [z(HW-.002,top(HW,d),d),z(HW-.040,.640,d),z(HW-.060,DEEP,d)];}),...bay,false);
   grid(g,[d0,d1].map(d=>[z(0,DEEP,d),z(HW-.060,DEEP,d)]),ink,satin);
   for(const [d,s] of [[d0,1],[d1,-1]])grid(g,[0,.5,1].map(t=>[z(HW*t,top(HW*t,d),d),z((HW-.060)*t,DEEP,d+s*.030)]),...bay,s>0);
   // ==== two engines in line: a finned rocker cover to each head, a bright tray between, two rows of short stacks ====
   for(const c of [.800,1.480]){
    const form=(x,rows,k,m,e=4,seg=12)=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(c+d),w,bot:b+.055,top:t+.055,e})),{seg:close?seg+4:hi?seg:6,sub:1,c:k,m});
    form(.290,[[-.280,.20,.400,.660],[-.268,.23,.390,.690],[.268,.23,.390,.690],[.280,.20,.400,.660]],...alloy,5);
    if(hi)for(let j=0;j<(close?4:2);j++){const x=.215+j*(close?.048:.13);form(x,[[-.262,.020,.660,.712],[-.250,.024,.660,.722],[.250,.024,.660,.722],[.262,.020,.660,.712]],...chrome,4,6);}
    if(hi)for(let j=0;j<4;j++){const d=-.198+j*.132;drum([.105,.715,c+d],'y',close?[[.036,0],[.030,.020],[.028,.075],[.040,.100],[.036,.102],[.024,.070]]:[[.034,0],[.030,.07],[.040,.10],[.0005,.08]],...chrome,hero?16:close?10:6);if(close)drum([.105,.715,c+d],'y',[[.026,.066],[.0005,.066]],ink,satin,8);
     
     if(close)rod([[.395,.560,c+d-.02],[.470,.500,c+d-.01],[.500,.400,c+d+.05]],.024,...chrome,7);}
    if(!hi)form(.090,[[-.24,.12,.60,.73],[.24,.12,.60,.73]],...chrome,3);
   }
   if(hi)rod([[.505,.392,.62],[.512,.386,1.86]],.034,...chrome,close?9:6);
   if(hi)for(const d of [.440,1.880])rod([[.555,.760,d],[.470,.700,d]],.012,...chrome,6);
  });
  if(!far){
   box(0,.655,1.140,.120,.060,1.260,...alloy);box(0,.480,1.140,.40,.26,1.30,ink,satin);
   if(close){box(0,.689,1.140,.050,.024,1.200,...chrome);for(const c of [.800,1.480])for(const q of [-.13,.13])drum([0,.699,c+q],'y',[[.022,0],[.020,.016],[.0005,.020]],...chrome,8);
    drum([0,.560,.440],'z',[[.0005,-.022],[.120,-.020],[.130,-.010],[.130,.010]],...chrome,22);for(const [x,y,r] of [[-.200,.610,.050],[.200,.610,.050]])drum([x,y,.444],'z',[[.0005,-.020],[r,-.018],[r,.012]],...chrome,14);rod([[-.200,.662,.446],[.200,.662,.446]],.008,ink,satin,5);rod([[-.23,.570,.446],[-.05,.450,.446]],.008,ink,satin,5);rod([[.23,.570,.446],[.05,.450,.446]],.008,ink,satin,5);}
   drum([.620,bonnet(4.300,.620)[1]-.006,4.300],'y',[[.050,0],[.048,.012],[.034,.020],[.030,.046],[.020,.050],[.0005,.052]],...chrome,close?18:8);
   box(0,.200,2.500,1.36,.030,1.80,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  // a thin red line on the tyre
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[R-.018,.001],[R-.020,.004],[R-.033,.004],[R-.035,.001]]:[[R-.020,.003],[R-.033,.003]],[.72,.016,.020],enamel,hero?30:close?20:10);}
  

  // Original BYE FOCAL factory/loose sticker pair, each as an opaque
  // vector side panel with the black glasses between the words.
  const {letters}=clubTools(kit),label=lin('#f1eddf'),black=lin('#212423'),mat=C(.53,.03,.22);
  for(const sg of[-1,1]){const at=(u,v,l)=>{const p=side(2.65-sg*u,v,l);return[sg*p[0],p[1],p[2]];};
   for(const [a,b]of[[-.91,-.31],[.31,.91]])grid(g,range(hero?20:close?14:hi?8:4,u=>[.475,.652].map(y=>at(mix(a,b,u),y,.019))),label,mat,sg<0);
   letters(g,at,'BYE',-.61,.563,.53,.135,black,mat,{lift:.026,pen:.16,flip:sg<0});letters(g,at,'FOCAL',.61,.563,.54,.135,black,mat,{lift:.026,pen:.16,flip:sg<0});
   for(const x of[-.151,.151]){grid(g,range(hero?30:close?20:hi?13:8,u=>{const a=2*Math.PI*u;return[at(x+.151*Math.cos(a),.56+.112*Math.sin(a),.021),at(x,.56,.021)];}),label,mat,sg<0);grid(g,range(hero?30:close?20:hi?13:8,u=>{const a=2*Math.PI*u;return[at(x+.133*Math.cos(a),.56+.096*Math.sin(a),.027),at(x,.56,.027)];}),black,mat,sg<0);}
   grid(g,range(8,u=>[.553,.577].map(y=>at(mix(-.052,.052,u),y,.028))),black,mat,sg<0);
  }
  // ==== the lid: clear, two lenses moulded in it, a bead round its edge, a bright strap at the hinge ====
  const mark=g.n,pane2=[GLASS[0],.085,.30,.75],aqua=lin('#a0aaa8'),at=(d,x,l=0)=>{const p=bonnet(d,Math.min(x,HW));return z(x,p[1]+lens(d,x)+l,d);},a=d0-.012,b=d1-.030,w=HW+.012;
  const ds=hero?[a,.38,.42,...range(18,t=>mix(.44,1.08,t)),1.11,1.14,...range(20,t=>mix(1.16,1.90,t)),1.93,b]:close?[a,.44,.50,.75,1.02,1.08,1.16,1.21,1.45,1.70,1.85,1.90,b]:hi?[a,.44,.50,1.02,1.08,1.16,1.21,1.85,1.90,b]:[a,1.12,1.2,1.88,b];
  const xs=hero?[...range(8,t=>.34*t),.36,.375,.39,.405,.42,.435,.45,.47,.50,.53,.56,w]:close?[0,.20,.375,.42,.47,.54,w]:hi?[0,.375,.42,.47,w]:[0,.40,w];
  twin(()=>{grid(g,ds.map(d=>xs.map(x=>at(d,x))),aqua,pane2);
   // (the edges of the two lenses catch the light)
   if(hi)for(const [p,q,w0,w1] of [[.440,1.080,.420,.420],[1.160,1.900,.400,.470]])for(const o of [.022,.052])rod([[0,0,p],[w0*.6,0,p],[w0,0,p],[mix(w0,w1,.5),0,(p+q)/2],[w1,0,q],[w1*.6,0,q],[0,0,q]].map(([x,,d],i)=>{const e=[d<(p+q)/2-.01?d+o:d>(p+q)/2+.01?d-o:d,Math.max(0,x-(i>1&&i<5?o*.8:0))];return [e[1],at(...e)[1]+.001,e[0]];}),.0035,lin('#b4c7c2'),pane2,4);
   if(hi){rod([[0,at(a,0)[1]+.002,a],[w*.6,at(a,w*.6)[1]+.002,a],[w,at(a,w)[1]+.002,a],[w,at(1.1,w)[1]+.002,1.1],[w,at(b,w)[1]+.002,b]],.0070,aqua,pane2,5);
    // (a dark rubber bead under its long edges)
    rod(range(close?16:5,t=>{const d=mix(a+.03,b-.05,t);return [w-.012,at(d,w)[1]-.007,d];}),.0055,[.010,.011,.013],satin,close?6:4);
    grid(g,[b-.050,b,b+.020].map(d=>[0,.30,w-.05,w-.02].map(x=>{const p=at(d,x,.006);return p;})),...chrome);
    for(const x of [.500])drum([x,at(.46,x)[1],.460],'y',[[.030,-.002],[.028,.010],[.0005,.012]],...chrome,close?14:6);}});
  if(hi)disc((x,y,l)=>{const p=at(1.560+y,Math.abs(x),l);return [x,p[1],p[2]];},0,0,.002,[[.150,.142,.006,aqua,pane2],[.142,.132,.006,aqua,pane2]]);
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers07e(){
 return {
 // The clear lid turns up at the cowl.
 'vintage-6187-hk-blue-clear'({g,G,bonnet,frame:[a,b]}){const y=bonnet(BAY[1],0)[1]+.010;for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=y;g.v[o+15]=G.z0+BAY[1]-.010;g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES07E,wheels:WHEELS07E,features:features07e,openers:openers07e};
