// The long custom coupe with no rear wheels to be seen, a holiday car of 2010, in the form of road10o.js: a wide mouth of teeth under a
// lip, a low roof that runs on into the tail in one line, flanks that close to an edge behind, frost over the nose. From photographs
// of the casting; the car itself was only ever a toy, so its size is scaled from its wheels. No scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.625,.695,unit(d/1.3)),LID=1.560,L0=5.350;
const SEAM=[[1.690,.955],[1.560,.740],[1.505,.560],[1.500,.420],[1.560,.270],[1.660,.196],[3.170,.196],[3.196,.226],[3.204,.560],[3.206,.925]];
const HEM=[[0,.300],[.25,.270],[1.0,.185],[1.6,.172],[3.4,.180],[3.95,.200],[4.50,.265],[4.95,.370],[5.35,.520]];
const along=(rows,d)=>{for(let k=1;k<rows.length;k++)if(d<=rows[k][0]){const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));}return rows[rows.length-1][1];};

export const SHAPES10R={
 gangster:{
  thin:true,front:.643,length:L0,fairing:.12,crisp:.010,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.090,.080],sill:.180,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=smooth((d-2.9)/.8),b=smooth((d-4.7)/.6);return [.090-.040*e-.030*b,.080-.040*e-.026*b];},
  arches:[[.436,.004,0,1],[.200,-.350,.34,.66]],
  body:[[0,.735,.690,.850],[.05,.772,.730,.880],[.18,.842,.806,.915],[.40,.930,.888,.945],[.65,1.010,.940,.960],[1.00,1.080,.964,.965],[1.40,1.130,.968,.968],[1.70,1.152,.962,.972],[2.10,1.150,.940,.978],[2.45,1.120,.900,.986],[2.75,1.110,.892,.994],[3.05,1.100,.922,1.000],[3.40,1.085,.968,1.000],[3.80,1.050,.984,.992],[4.20,.990,.950,.972],[4.60,.895,.872,.940],[4.95,.782,.768,.900],[5.20,.680,.672,.862],[L0,.608,.604,.830]],
  nose:[[.310,.180],[.360,.105],[.410,.050],[.460,.014],[.520,0],[.600,.008],[.660,.030],[.720,.080],[.780,.170]],
  tail:[[.520,.012],[.545,0],[.580,0],[.610,.014]],
  sweep:[.170,.060],
  roof:[[1.700,1.176],[1.800,1.216],[1.920,1.252],[2.060,1.276],[2.240,1.294],[2.460,1.304],[2.720,1.300],[3.000,1.276],[3.300,1.232],[3.620,1.168],[3.820,1.112],[4.020,1.044],[4.120,1.000]],pull:.060,
  cabin:{a:1.640,b:2.040,c:3.560,d:4.180,base:.790,roof:.600,door:3.180,quarter:3.270,drop:.80,slant:true,crown:.036,round:.100,blend:.30,margin:[.900,.760],trim:.010,header:.150,pillarless:true,frit:.930},
  columns:10,seat:2.62,trimming:['#e6e1d2','#b4ae9c'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the middle stands over the wings like the back of a whale, with a crease down each side of it
   const on=smooth((d-.05)/.3)*(1-smooth((d-LID-.05)/.10));
   return yc+(yh-yc)*f**2.4+on*.008*(1-smooth((x-mix(.360,.560,unit(d/1.4)))/.050));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // full flanks with one fine edge from the front wheel to the tail, drawn in under it, a lip round the front wheel
   const [a,r]=axles[0],q=Math.hypot(d-a,Math.max(0,y-r))-r,o=.018*smooth((.085-q)/.070)*smooth((top-.010-y)/.09),on=smooth((d-1.35)/.15);
   return w-.004-.040*unit((y-.60)/(top-.60))**1.8+.010*on*bump(y-.480,.020)-.070*smooth((.440-y)/.27)+o;
  },
  hem:(d,open)=>Math.max(open,along(HEM,d)),floor:d=>along(HEM,d)+.004,
 },
};
export const WHEELS10R={
 // a plain turned disc with one step near its rim
 gangster:{polished:true,ribs:[.92,.80,.24],width:.0400,lip:.026,twist:0,dish:.014,cap:'#8d9094',caliper:'#1c1d20'},
};

export function features10r(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 gangster(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: a wide mouth of plated teeth in a bright lip, a slim lamp at each end of it, a chin in the body's colour ----
   const M=[[-.02,.392,.672],[.200,.394,.670],[.420,.404,.664],[.600,.426,.652],[.730,.462,.632],[.800,.506,.600]],LO=x=>along(M.map(q=>[q[0],q[1]]),x),HI=x=>along(M.map(q=>[q[0],q[2]]),x);
   blob(prow,M,coal,satin,.002,{n:n+6,across:7,r0:0,r1:.040,rim:!hi?null:[.011,...chrome,.018]});
   if(!hi)blob(prow,M.map(([x,a,b])=>[x*.96,a+.02,b-.02]),[.42,.43,.45],METAL,.010,{n:5,across:3,r0:0,r1:.03});
   if(hi)for(let j=0;j<(close?24:10);j++){const x=.016+j*(close?.0320:.078);if(x<.750)line(prow,range(close?6:2,t=>[x,mix(LO(x)+.010,HI(x)-.010,t)]),close?.0120:.026,...chrome,.014);}
   if(close)for(const t of [.34,.67])line(prow,range(12,u=>{const x=u*.750;return [x,mix(LO(x),HI(x),t)];}),.0060,...chrome,.022);
   if(hi)blob(prow,[[-.02,.420,.655],[.020,.424,.652],[.034,.450,.630]],...chrome,.028,{n:5,across:5,r0:0,r1:.020});
   blob(prow,[[.560,.690,.704],[.600,.682,.718],[.740,.656,.692],[.800,.632,.654]],clear,LENS,.010,{n:close?10:5,across:close?4:3,r0:.010,r1:.012,rim:!hi?null:[.006,...chrome,.012]});
   if(hi)blob(prow,[[-.02,.330,.356],[.420,.332,.358],[.480,.340,.354]],deep,grille,.003,{n:close?10:5,across:2,r0:0,r1:.010});
   // ---- tail: one thin red blade along the edge from corner to corner ----
   blob(stern,[[.150,.550,.578],[.170,.546,.582],[.700,.546,.582],[.740,.554,.576]],ruby,LIGHT,.010,{n:close?14:6,across:close?4:3,r0:.010,r1:.012,rim:!hi?null:[.005,...chrome,.006]});
   // ---- the side window: a low slit, pointed behind, with a bright line round it ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.140,B=d=>.970+.050*smooth((d-2.75)/.5);
    line(P,[[1.860,B(1.86)],[1.930,1.060],[1.985,T(2.04)-.030],[2.100,T(2.10)-.004],...range(close?10:4,t=>{const d=mix(2.24,3.200,t);return [d,Math.min(T(d),mix(B(d)-.012,rail(d)[1],(3.270-d)/.80)+.004)];}),[3.262,B(3.262)-.002],[3.120,B(3.12)],[2.900,B(2.9)],[2.400,B(2.4)],[1.860,B(1.86)]],!hi?.015:.0090,...chrome,.007);
    if(hi)line(P,[[2.780,B(2.78)],[2.770,1.06],[2.760,mix(B(2.76),rail(2.76)[1],.60)]],.0120,ink,satin,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.150,0],[.150,.560]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.180,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.640],[LID+.004,0]],.0060,deep,seal,.009);
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.590,x],[1.622,x]],.0070,deep,seal,.003);}
   if(hi)line(bonnet,dense([[4.240,0],[4.240,.560],[4.300,.620],[5.180,.560],[5.240,.500],[5.240,0]],.14),.0044,shut,seal,.004);
   // ---- flank: the round-fronted door, the fine bright edge from the front wheel to the tail, lamps at the ends ----
   if(hi)line(side,dense(SEAM,close?.10:.2),.0048,shut,seal,.004);
   line(side,range(close?26:hi?12:5,t=>{const d=mix(1.420,5.180,t);return [d,mix(.480,.560,smooth((d-4.2)/1.0))];}),hi?.0070:.012,...chrome,.004);
   if(hi)line(side,range(close?16:8,t=>{const d=mix(1.300,4.300,t);return [d,along(HEM,d)+.030];}),.0080,...chrome,.004);
   if(hi)for(const [a,b,c,y] of [[5.020,5.120,ruby,.610]])blob(side,[[a,y-.008,y+.008],[a+.010,y-.011,y+.011],[b-.010,y-.011,y+.011],[b,y-.008,y+.008]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0040,...chrome,.010]});
   if(hi)blob(side,[[3.060,.780,.796],[3.074,.776,.800],[3.150,.776,.800],[3.164,.780,.796]],...chrome,.010,{n:8,across:3,r0:.010,r1:.010});
   if(hi)for(const x of [.360,.450])drum([x,.250,4.420],'z',[[.0005,-.40],[.030,-.40],[.030,.10],[.025,.104],[.022,.06],[.0005,.05]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.206,2.480,1.50,.028,2.60,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hero)tag(ctx,.563,stern(0,.563,.010)[2],1,'FROST 10',[.012,.012,.013],[.86,.86,.84],.200,.050);
 },
 };
}

export function openers10r(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 gangster:coupeBay(kit,api,{LID,EDGE,half:.600,high:.930,lip:9,D:.140,Y:-.030,start:.160,shelf:-.140}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10R,wheels:WHEELS10R,features:features10r,openers:openers10r};
