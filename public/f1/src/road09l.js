// The small fastback coupe of 1971 as a street racer, in its form for the 2009 Red Line Club: eight trumpets under a flat hat through a black
// bonnet, a back window that runs down to a lip on the tail, white below a line along the flank, short pipes behind the front wheels.
// In the form of road10o.js. From photographs of the casting, the drawings on its card and published dimensions; no scans, third-party
// meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {tower10} from './road10b.js?v=3';
import {coupeBay} from './road13.js?v=5';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.640,.690,unit(d/1.4)),LID=1.430,L0=4.760,HOLE=[.560,1.200],HALF=.310;
// The eight under its trumpets, as tower10 takes it, and the flat hat over them.
const MILL={hole:HOLE,half:HALF,K:1.16,up:.600,mid:.870,horns:true,well:false};
const hat=(g,dz,{hi,close},steel,CHROME,dark)=>{
 g.loft([[.560,.44,1.206,1.300],[.572,.47,1.200,1.312],[.640,.47,1.194,1.318],[1.060,.42,1.194,1.300],[1.180,.36,1.196,1.262],[1.200,.33,1.200,1.250]].map(([d,w,b,t])=>({x:0,z:dz(d),w,bot:b,top:t,e:6})),{seg:close?24:hi?14:6,sub:1,c:steel,m:CHROME});
 g.loft([[.5585,.40,1.222,1.290],[.5600,.40,1.222,1.290]].map(([d,w,b,t])=>({x:0,z:dz(d),w,bot:b,top:t,e:6})),{seg:close?20:8,sub:1,c:dark,m:[.84,0,.15,0]});
};
const SEAM=[[1.460,.930],[1.410,.880],[1.395,.360],[1.415,.322],[2.640,.322],[2.668,.352],[2.690,.620],[2.690,.950]];

export const SHAPES09L={
 duster:square({
  thin:true,front:.830,length:L0,fairing:.12,crisp:.012,clearance:.034,ownDoors:true,eye:.10,
  shoulder:[.090,.070],sill:.310,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.34);return [.090-.046*e-.040*b,.070-.036*e-.030*b];},
  arches:[[.430,.012,0,1],[.460,.012,0,1]],
  body:[[0,.846,.858,.838],[.05,.866,.878,.852],[.20,.890,.896,.868],[.50,.914,.914,.880],[1.00,.934,.930,.890],[1.45,.944,.940,.896],[2.00,.948,.946,.898],[2.60,.952,.954,.900],[3.00,.968,.974,.908],[3.40,.990,.996,.914],[3.80,1.008,1.008,.912],[4.20,1.010,1.008,.900],[4.50,1.004,1.000,.886],[4.68,1.000,.996,.876],[L0,.990,.988,.866]],
  nose:[[.340,.180],[.420,.110],[.520,.060],[.640,.024],[.760,.006],[.840,0],[.880,.010]],
  tail:[[.360,.190],[.460,.090],[.580,.040],[.720,.014],[.880,0],[.980,.006]],
  sweep:[.060,.060],
  roof:[[1.470,1.030],[1.620,1.144],[1.780,1.254],[1.930,1.334],[2.110,1.382],[2.350,1.400],[2.600,1.400],[2.860,1.384],[3.120,1.346],[3.380,1.286],[3.640,1.212],[3.900,1.124],[4.080,1.056]],pull:.080,
  cabin:{a:1.430,b:1.900,c:3.060,d:4.140,base:.750,roof:.580,door:2.670,quarter:3.120,drop:.330,crown:.036,round:.100,blend:.22,margin:[.930,.760],trim:.010,header:.070,pillarless:true,frit:.950},
  columns:10,seat:2.32,trimming:['#26272c','#17181b'],cuts:FINE,
  lid:{start:HOLE[0],end:HOLE[1],half:()=>HALF,open:.42},
  bonnet(d,x,{yc,yh,t,f}){
   // a low flat ridge down the bonnet; a lip that turns up along the end of the boot
   const lie=1-smooth((d-LID)/.10);
   return yc+(yh-yc)*f*f+lie*.016*(1-smooth((x-.340)/.060))+.056*smooth((d-4.520)/.150)*(1-.35*f**6);
  },
  sideWidth(d,y,{w,t,top,axles}){
   // plain sides, broadest at a soft line below the windows, swelling over the rear wheel; a rolled lip round each opening
   const c=.790+.050*smooth((d-2.7)/.7);
   let o=0;axles.forEach(([a,r],i)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,(i?.026:.020)*smooth((.090-q)/.070)*smooth((top-.010-y)/.10));});
   return w-.010-.026*unit((y-c)/.17)**1.6-.014*smooth((c-y)/.12)-.040*smooth((.50-y)/.22)+o;
  },
  hem:(d,open)=>Math.max(open,d<.42?mix(.360,.310,smooth(d/.42)):d>4.05?mix(.310,.390,smooth((d-4.05)/.60)):.300),floor:d=>d<.42?.360:d>4.2?.390:.300,
 },{nose:[.858,.866,.880],tail:[.955,.950,.878],sweep:[.050,.050],face:[[0,.96,.520,.770,-.028]]}),
};
export const WHEELS09L={
 // five plated spokes in a deep polished dish
 duster:{polished:true,count:5,width:.0400,lip:.034,twist:0,dish:.040,taper:[.80,1.0,1.15,1.40],caliper:'#1c1d20',cap:'#c4c8cc'},
};

export function features09l(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 const tower=tower10(kit);
 return {
 duster(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  const amber=[.98,.36,.02];
  if(!hero){tower(ctx,MILL);hat(g,dz,ctx,steel,CHROME,deep);} // (up close the opener stands them in the bay)
  twin(()=>{
   // ---- nose: one long dark opening with a plated edge, eleven bright bars and a post in its middle, a round lamp at each end ----
   blob(prow,[[-.02,.560,.800],[.640,.560,.800],[.790,.580,.800],[.800,.620,.790]],ink,satin,.006,{n,across:6,r0:0,r1:.030,rim:!hi?null:[.010,...chrome,.016]});
   if(hi)for(let j=0;j<(hero?9:close?6:3);j++){const y=mix(.592,.770,j/(hero?8:close?5:2));line(prow,range(hero?8:4,t=>[t*.545,y]),close?.0038:.007,[.34,.35,.37],METAL,.012);}
   if(hi)line(prow,[[0,.566],[0,.796]],.0130,...chrome,.020);
   disc(prow,.660,.682,.012,close?[[.098,.092,.004,...chrome],[.092,.080,.014,...chrome],[.080,.0005,.010,clear,LENS]]:hi?[[.098,.082,.004,...chrome],[.082,.0005,.010,clear,LENS]]:[[.090,.0005,.010,clear,LENS]]);
   if(hero)for(const x of [-.030,0,.030])line(prow,[[.660+x,.682-.066],[.660+x,.682+.066]],.0022,[.74,.76,.78],METAL,.016);
   // the blade below it, a slot and a small round lamp under that
   {const P=[[0,.500,.040],[.300,.500,.040],[.600,.498,.040],[.770,.494,.038],[.860,.488,.030]];loop(prow,hi?dense(P,hero?.07:.2).map(([x,y],i,a)=>[x,y,mix(.040,.028,smooth((i/(a.length-1)-.75)/.25))]):P.filter((_,i)=>i%2===0),.052,true);}
   if(hi)blob(prow,[[-.02,.385,.440],[.420,.385,.440],[.440,.395,.430]],deep,satin,.006,{n:close?8:4,across:3,r0:0,r1:.014});
   // ---- tail: a dark panel with two long lamps a side, a plated blade below ----
   blob(stern,[[-.02,.640,.860],[.700,.640,.860],[.740,.660,.850]],ink,satin,.004,{n,across:5,r0:0,r1:.020,rim:!hi?null:[.008,...chrome,.012]});
   for(const [y0,y1] of [[.668,.734],[.764,.830]]){blob(stern,[[.330,y0+.008,y1-.008],[.342,y0,y1],[.690,y0,y1],[.704,y0+.010,y1-.010]],ruby,LIGHT,.012,{n:close?9:3,across:close?5:3,r0:.012,r1:.012,rim:!hi?null:[.006,...chrome,.014]});
    if(hi)for(const x of [.450,.570])line(stern,[[x,y0],[x,y1]],.0050,...chrome,.018);}
   {const P=[[0,.560,.044],[.300,.560,.044],[.600,.558,.044],[.770,.553,.042],[.866,.546,.032]];loop(stern,hi?dense(P,hero?.07:.2).map(([x,y],i,a)=>[x,y,mix(.044,.030,smooth((i/(a.length-1)-.75)/.25))]):P.filter((_,i)=>i%2===0),.050,true);}
   if(hi)line(stern,[[0,.900],[.50,.900],[.700,.896]],.0050,shut,seal,.004);
   // ---- the side glass: one bright line round it, round behind; the door's own post ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.026,B=d=>.976+.030*smooth((d-2.7)/.4),m=close?9:3;
    line(P,[[1.650,B(1.65)],[1.740,1.076],[1.840,1.170],[1.940,T(1.94)-.012],[2.040,T(2.04)],...range(m,t=>{const d=mix(2.13,2.780,t);return [d,T(d)];}),[2.900,1.284],[3.000,1.226],[3.080,1.150],[3.110,1.080],[3.080,B(3.1)+.012],[2.980,B(2.98)],[2.300,B(2.3)],[1.650,B(1.65)]],!hi?.016:.0095,...chrome,.008);
    if(hi)line(P,[[2.690,B(2.69)],[2.675,T(2.67)-.004]],.0070,...chrome,.008);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)g.tube([...range(7,t=>{const p=screen(2,mix(.04,.94,t),.950);return [p[0]+.002,p[1]+.005,p[2]+.004];}),...range(6,t=>{const p=screen(2,.96,mix(.93,0,t));return [p[0],p[1]+.006,p[2]+.004];})],.0080,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, the edge of its opening, slots at the cowl, wipers; the boot's lid ----
   line(bonnet,[...(hi?[[.080,0],[.080,.560]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.100,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.670],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi){const [a,b]=HOLE,r=.040,edge=[[a,0],[a,HALF-r],[a+.012,HALF-.012],[a+r,HALF],[b-r,HALF],[b-.012,HALF-.012],[b,HALF-r],[b,0]];line(bonnet,dense(edge,.08).map(([d,x])=>[d+(d<.8?-.006:.006),x+(x>HALF-.05?.006:0)]),.0110,steel,CHROME,.005);}
   if(hi)line(bonnet,dense([[4.170,0],[4.170,.600],[4.200,.634],[4.490,.624],[4.490,0]],.14),.0050,shut,seal,.003);
   if(close)rod([[.26,1.000,1.500],[.32,1.036,1.580],[.06,1.076,1.640]],.0050,ink,satin,5);
   // ---- flank: door, handle, lamps at the ends, four slanted pipes out of a plate behind the front wheel ----
   if(hi)line(side,dense(SEAM,close?.14:.20),.0050,shut,seal,.004);
   blob(side,[[2.480,.840,.862],[2.494,.836,.866],[2.610,.836,.866],[2.624,.840,.862]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
   for(const [a,c] of [[.150,amber],[4.420,ruby]])blob(side,[[a,.530,.560],[a+.010,.524,.566],[a+.110,.524,.566],[a+.120,.530,.560]],c,c===amber?LENS:LIGHT,.008,{n:6,across:3,r0:.008,r1:.008});
   blob(side,[[1.390,.340,.446],[1.400,.330,.456],[1.880,.330,.456],[1.890,.340,.446]],ink,satin,.006,{n:close?10:4,across:4,r0:.014,r1:.014,rim:!hi?null:[.008,...chrome,.010]});
   for(let j=0;j<4;j++){const d=1.440+j*.112;rod([[.858,.434,d],[.884,.420,d+.030],[.902,.384,d+.080],[.904,.350,d+.120]],.0250,...chrome,hero?12:close?8:hi?6:4);if(close)drum([.9035,.3495,d+.1205],'x',[[.019,.010],[.0005,.012]],deep,satin,8);}
   if(hi){rod([[.770,.950,1.640],[.850,.962,1.625],[.900,.990,1.610]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.595+v),x:.910,w:.110*k,top:1.006+.040*k,bot:1.006-.040*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)drum([.500,.330,4.560],'z',[[.0005,-.40],[.034,-.40],[.034,.12],[.029,.124],[.026,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.310,2.200,1.36,.030,1.70,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.750,stern(0,.750,.020)[2],1,'KICKUP',[.012,.012,.013],[.86,.86,.84],.250,.074);
 },
 };
}

export function openers09l(kit,api){
 return {
 // The black lid turns up at the cowl and leaves the eight, its trumpets and their hat standing in the bay.
 duster:coupeBay(kit,api,{LID,EDGE,half:.600,high:.930,lip:9,D:-.030,Y:-.030,start:.086,shelf:-.030,floor:.330,plant:ctx=>{tower10(kit)({...ctx,twin:f=>kit.pair(ctx.g,f)},MILL);hat(ctx.g,ctx.dz,ctx,kit.steel,kit.CHROME,[.004,.005,.007]);}}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09L,wheels:WHEELS09L,features:features09l,openers:openers09l};
