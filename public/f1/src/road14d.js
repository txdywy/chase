// The fastback of 1970 made into a taxi, as the 2014 Red Line Club cast it: two barred mouths in a bright face, a pair of
// scooped strakes on the bonnet, side glass that ends in a curl, a lit sign across the roof. In the form of road16b.js. From
// photographs of the casting and published dimensions; no scans, third-party meshes or badges, and its words are invented.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Half the width of the bonnet, and its rear edge; the crease that runs from the front wing up over the hip.
const EDGE=d=>mix(.620,.700,unit(d/1.3)),LID=1.450,LINE=d=>mix(.690,.720,unit((d-.3)/2.2))+.110*smooth((d-2.65)/.70)-.060*smooth((d-3.95)/.85);
const SEAM=[[1.740,.890],[1.716,.820],[1.706,.560],[1.728,.345],[1.752,.325],[2.790,.325],[2.816,.350],[2.825,.980]];
const L0=4.900;

export const SHAPES14D={
 maxitaxi:square({
  thin:true,front:.800,length:L0,fairing:.10,crisp:.012,clearance:.036,ownDoors:true,eye:.06,
  shoulder:[.080,.066],sill:.290,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.28),b=1-smooth((L0-d)/.42);return [.080-.044*e-.034*b,.066-.034*e-.026*b];},
  arches:[[.392,.012,0,1],[.448,.014,0,1]],
  body:[[0,.842,.812,.862],[.05,.866,.830,.888],[.15,.884,.845,.910],[.40,.906,.862,.930],[.85,.938,.886,.942],[1.30,.962,.906,.942],[1.60,.974,.918,.940],[2.20,.954,.926,.936],[2.70,.948,.932,.938],[3.05,.962,.950,.948],[3.40,.990,.976,.962],[3.75,1.010,.990,.968],[4.10,1.004,.976,.958],[4.45,.976,.944,.938],[4.75,.926,.892,.908],[L0,.876,.842,.876]],
  nose:[[.400,.130],[.460,.060],[.520,.030],[.600,.012],[.700,0],[.780,.004],[.830,.014]],
  tail:[[.380,.130],[.450,.066],[.520,.036],[.600,.022],[.700,.008],[.790,0],[.850,.012]],
  sweep:[.080,.050],
  roof:[[1.690,1.030],[1.850,1.140],[1.990,1.230],[2.120,1.306],[2.280,1.350],[2.600,1.372],[2.900,1.374],[3.200,1.356],[3.440,1.312],[3.700,1.236],[3.940,1.154],[4.160,1.068],[4.320,.996]],pull:.060,
  cabin:{a:1.600,b:2.110,c:3.330,d:4.290,base:.800,roof:.650,door:2.620,quarter:3.360,drop:.330,low:.215,crown:.034,round:.085,blend:.24,margin:[.930,.820],trim:.012,header:.070,pillarless:true,frit:.990},
  seat:2.52,trimming:['#17181b','#0f1012'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid lies proud of a groove beside each wing; a low fold down the front of it
   const on=smooth((d-.02)/.04)*(1-smooth((d-LID)/.060)),X=EDGE(d);
   return yc+(yh-yc)*f*f+on*.012*(1-smooth((x-X+.030)/.060))+on*.008*(1-smooth(x/.070));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.100-q)/.080)*smooth((top-.010-y)/.09));});
   const c=y-LINE(d),k=smooth((d-.35)/.5)*(1-smooth((d-4.4)/.4));
   return w-.008-.022*smooth(c/.17)-.054*smooth((.58-y)/.30)+k*.010*bump(c,.040)-k*.008*bump(c+.110,.060)+o;
  },
  hem:(d,open)=>Math.max(open,d<.50?mix(.420,.350,smooth(d/.45)):d>4.02?mix(.340,.470,smooth((d-4.06)/.65)):.290),floor:d=>d<.46?.370:d>4.30?.440:.265,
 },{nose:[.850,.838,.905],sweep:[.050,.045],face:[[0,.95,.520,.770,-.028]]}),
};
export const WHEELS14D={
 // five bright wedges, broad at the lip, over a dark well
 maxitaxi:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features14d(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,letters}=clubTools(kit),{dense,blade}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 maxitaxi(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // The painted lip of the nose, drawn right across; that of the boot.
  {const m=hero?30:close?18:hi?14:6;grid(g,range(m,t=>{const x=mix(-.800,.800,t),q=bonnet(.060,x,.002),w=.55*bump(x,.16);return [q,[x,q[1]-.010,prow(x,.830,.012+.026*w)[2]],[x,q[1]-.026,prow(x,.815,.022+.032*w)[2]],[x,.800,prow(x,.800,.022+.030*w)[2]],[x,.790,prow(x,.790,-.004)[2]]];}),paint,PAINT);}
  grid(g,range(close?22:hi?14:6,t=>{const x=mix(-.800,.800,t),q=bonnet(L0-.065,x,.003);return [q,[x,q[1]-.010,stern(x,.838,.010)[2]],[x,.812,stern(x,.812,.018)[2]],[x,.786,stern(x,.786,.014)[2]],[x,.778,stern(x,.778,-.01)[2]]];}),paint,PAINT,true);
  // A painted keel between the two mouths.
  grid(g,range(hi?5:3,t=>[-.078,-.060,-.024,0,.024,.060,.078].map(x=>{const y=mix(.806,.540,t);return prow(x*mix(1,.80,t),y,Math.abs(x)>.07?0:.044-.24*Math.abs(x));})),paint,PAINT,false);
  twin(()=>{
   // A bright face either side of it: a dark mouth of upright bars, two lamps outside that.
   blob(prow,[[.074,.548,.788],[.480,.548,.790],[.800,.552,.786],[.852,.572,.766]],...chrome,.008,{n:hero?18:close?12:6,across:close?5:3,r0:.020,r1:.034,rim:far?null:[.010,...chrome,.002]});
   blob(prow,[[.094,.572,.766],[.440,.572,.768],[.462,.584,.756]],deep,satin,.014,{n:hero?14:close?9:5,across:close?4:2,r0:.016,r1:.020,rim:far?null:[.008,...chrome,.026]});
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.112+j*(close?.0300:.060);line(prow,[[x,.580],[x,.760]],close?.0050:.008,...chrome,.022);}
   if(!far)for(const [x,r] of [[.560,.066],[.728,.066]])disc(prow,x,.670,.014,close?[[r+.010,r+.004,.010,...chrome],[r+.004,r,.012,...chrome],[r,r*.66,.010,[.80,.83,.86],LENS],[r*.66,r*.30,.020,[.80,.83,.86],LENS],[r*.30,.0005,.026,[.80,.83,.86],LENS]]:[[r,.0005,.012,[.80,.83,.86],LENS]]);
   // Bumper: a plated blade that dips under the mouth and climbs round the corner to the wheel.
   beam(ctx,prow,0,1.330,n,(far?[[.548,.010],[.480,.070],[.380,-.02]]:[[.556,.004],[.550,.046],[.530,.068],[.482,.072],[.440,.056],[.402,.028],[.380,-.03]]),...chrome,(u,[y,l])=>{const dip=1-smooth((u-.20)/.36),k=smooth((u-.88)/.36);return [y-dip*(.040*unit((y-.372)/.18)+.004)-.030*k*unit((y-.40)/.15),l>0?(l+.030*dip)*mix(1,.42,k)*(.25+.75*smooth((1.34-u)/.05)):l];});
   grid(g,(far?[.40,.33]:[.390,.355,.325]).map((y,k)=>range(6,t=>{const p=prow(mix(0,.780,t),.430,.004);return [p[0],y,p[2]+.012+.026*k];})),far?ink:steel,far?satin:CHROME,true);
   blob(prow,[[.520,.448,.496],[.700,.448,.496]],amber,LENS,.066,{n:8,across:3,r0:.010,r1:.008,rim:far?null:[.005,...chrome,.004]});
   blob(side,[[4.560,.640,.674],[4.580,.634,.680],[4.690,.634,.680],[4.708,.640,.674]],red,LIGHT,.010,{n:8,across:3,r0:.010,r1:.008,rim:far?null:[.005,...chrome,.004]});
   // Tail: a deep plated bumper up to the painted lip; two upright red lamps let into each end.
   blob(stern,[[-.02,.690,.780],[.770,.690,.780]],tint(paint,.80),PAINT,.004,{n:10,across:3,r0:0,r1:.010});
   beam(ctx,stern,0,1.150,n,(far?[[.700,.004],[.600,.070],[.440,-.02]]:[[.708,-.01],[.704,.040],[.688,.064],[.620,.072],[.540,.064],[.480,.044],[.448,.022],[.434,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.82)/.24);return [y+.016*k,l>0?l*mix(1,.45,k)*(.25+.75*smooth((1.16-u)/.05)):l];});
   for(const x of [.500,.610,.720])blob(stern,[[x,.500,.676],[x+.066,.500,.676]],[.74,.030,.022],LIGHT,.070,{n:hero?6:4,across:close?6:3,r0:.014,r1:.014,rim:far?null:[.008,...chrome,.080]});
   // The painted post behind the side glass: it closes in from above and below to a point; a bright line round the opening.
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.045,a=2.700,b=3.330,tip=1.045,m=close?14:hi?8:3,up=d=>tip+(T(d)-tip)*Math.sqrt(Math.max(0,1-((d-a)/(b-a))**2)),lo=d=>.955+(tip-.955)*smooth((d-2.95)/(b-2.95))**1.4,D=range(m,t=>mix(a,b+.060,1-(1-t)**2));
    grid(g,D.map(d=>range(close?4:2,t=>P(d,mix(d>b?tip:up(d),rail(d)[1]-.006,t),.0062))),paint,PAINT);grid(g,D.map(d=>range(2,t=>P(d,mix(.935,d>b?tip:lo(d),t),.0062))),paint,PAINT);
    if(!far)line(P,[[1.800,.955],[1.930,1.115],[2.040,T(2.040)-.018],[2.130,T(2.130)],...range(close?6:3,t=>{const d=mix(2.20,a,t);return [d,T(d)];}),...range(close?12:5,t=>{const d=mix(a,b,Math.sin(t*Math.PI/2));return [d,up(d)];}),...range(close?8:3,t=>{const d=mix(b,1.800,t);return [d,lo(d)];})],.0075,...chrome,.0085);}
   if(far)return;
   // ---- bonnet: its shut line, the scoop with a mouth each side of its middle, cowl ----
   line(bonnet,[...range(close?12:hi?10:4,t=>{const d=mix(.050,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.665],[LID+.004,0]],.0085,deep,seal,.003);
   {const D=close?[.440,.47,.54,.70,.90,1.10,1.28,1.395]:[.440,.60,1.0,1.395],X=d=>mix(.300,.355,unit((d-.44)/.95)),W=d=>mix(.120,.086,unit((d-.44)/.95)),h=d=>.056*(1-.62*smooth((d-.52)/.80))*(1-smooth((d-1.30)/.12)*.8);
    grid(g,D.map(d=>[[-1.14,-.02],[-1,.55],[-.86,1],[0,1.05],[.86,1],[1,.55],[1.14,-.02]].map(([k,v])=>bonnet(d,X(d)+k*W(d),h(d)*v+.0015))),paint,PAINT);
    const M=[-.90,-.45,0,.45,.90];
    grid(g,[.84,.06].map(k=>M.map(x=>bonnet(.434,X(.44)+x*W(.44),h(.44)*k+.002))),deep,satin,true);grid(g,[1.05,.84].map(k=>M.map(x=>bonnet(.432,X(.44)+x*W(.44),h(.44)*k+.002))),paint,PAINT,true);}
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.030+j*(close?.0540:.108);line(bonnet,[[1.488,x],[1.526,x+.003]],.0085,deep,seal,.003);}
   if(close)rod([[.28,.990,1.560],[.34,1.010,1.650],[.08,1.044,1.710]],.0050,ink,satin,5);
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.970);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- flank: door, handle, boot lid, sill ----
   if(hi)line(side,dense(SEAM,close?.14:.18),.0050,shut,seal,.003);
   blob(side,[[2.580,.862,.882],[2.605,.858,.886],[2.725,.858,.886],[2.746,.864,.880]],...chrome,.014,{n:10,across:3,r0:.010,r1:.008});
   if(hi)line(bonnet,dense([[4.420,.700],[4.840,.680]],.14),.0050,shut,seal,.003);
   if(hi){rod([[.880,.935,2.030],[.950,.982,2.020]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(2.010+v),x:.965,w:.120*k,top:1.000+.040*k,bot:1.000-.040*k,e:2.2})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)line(side,range(close?16:8,t=>[mix(1.280,3.120,t),.302]),.0110,...chrome,.006);
   if(hi)drum([.560,.340,4.640],'z',[[.0005,-.30],[.040,-.30],[.040,.14],[.034,.144],[.030,.10],[.0005,.09]],...chrome,close?16:8);
  });
  // The sign: a white tube across the roof on a painted saddle, a red dome at each end, a word on both its faces.
  {const d=2.400,y=1.500,R=.092,sh=hero?26:close?16:hi?10:6;g.loft([[-.150,.36],[-.110,.44],[.110,.44],[.150,.36]].map(([o,w])=>({z:dz(d+o),x:0,w,bot:1.330,top:1.435-.030*Math.abs(o)/.15,e:4})),{seg:close?18:8,sub:close?2:1,c:paint,m:PAINT});
   drum([0,y,d],'x',[[R,-.150],[R,.150]],[.86,.86,.84],enamel,sh);for(const k of [-1,1])drum([0,y,d],'x',(k<0?[[.0005,-.262],[.045,-.254],[.078,-.226],[R+.004,-.180],[R+.004,-.148]]:[[R+.004,.148],[R+.004,.180],[.078,.226],[.045,.254],[.0005,.262]]),[.86,.045,.020],LIGHT,sh);
   if(hi)for(const k of [-1,1])letters(g,(u,v,l)=>[k*u,y+.012+v,dz(d)+k*(Math.sqrt(Math.max(0,(R)**2-(v+.012)**2))+l)],'CITY',0,0,.225,.078,[.80,.050,.020],enamel,{lift:.004,pen:.20,gap:1.3});}
  if(!far){
   box(0,.262,2.20,1.34,.030,1.86,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.76,r,d],[.76,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);if(hi)for(const x of [-.50,.50])rod([[x,.300,1.55],[x,.285,2.40],[x,.330,3.00]],.034,...chrome,8);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.560,stern(0,.560,.080)[2],1,'CAB 0442',[.012,.012,.013],[.90,.72,.16],.260,.078);
 },
 };
}

export function openers14d(kit,{doors}){
 return {
 // Two long doors.
 maxitaxi(ctx,parts){doors(ctx,parts,{seam:SEAM,post:2.030,hinge:[8,.900,.62,1.746],wide:[.460,.890],tub:{w:.77,y0:.305,d0:1.590,d1:3.300,cushion:.18,ty:.06,rug:[.016,.016,.018]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES14D,wheels:WHEELS14D,features:features14d,openers:openers14d};
