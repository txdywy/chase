// The plain two-door sedan of 1964 with the big racing eight, as a 2014 Red Line Club casting, in the form of road16c.js:
// one grille from lamp to lamp, a broad scoop on the bonnet, thin window posts and a bright spear along the flank.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Half the width of the bonnet, and its rear edge.
const EDGE=d=>mix(.665,.735,unit(d/1.4)),LID=1.510;
const SEAM=[[1.730,.880],[1.692,.850],[1.685,.420],[1.705,.300],[2.935,.300],[2.960,.323],[2.966,.960]];
const L0=5.400;

export const SHAPES14={
 dodge330:square({
  thin:true,front:1.000,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.056,.046],sill:.262,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.22),b=1-smooth((L0-d)/.30);return [.056-.026*e-.022*b,.046-.018*e-.014*b];},
  arches:[[.368,.012,0,1],[.410,.012,0,1]],
  body:[[0,.800,.770,.900],[.05,.834,.796,.914],[.16,.866,.822,.926],[.40,.906,.850,.938],[.90,.946,.880,.946],[1.35,.966,.898,.948],[1.70,.962,.906,.948],[2.30,.950,.910,.948],[3.00,.952,.914,.948],[3.60,.964,.918,.948],[4.15,.986,.922,.947],[4.60,.984,.916,.943],[5.05,.958,.898,.934],[5.32,.926,.878,.918],[L0,.900,.858,.902]],
  nose:[[.380,.130],[.440,.080],[.500,.052],[.580,.040],[.660,.026],[.740,.006],[.800,0]],
  tail:[[.380,.110],[.450,.070],[.520,.060],[.600,.052],[.700,.034],[.800,.010],[.880,0]],
  sweep:[.050,.020],
  roof:[[1.690,1.006],[1.860,1.160],[2.010,1.286],[2.130,1.370],[2.270,1.410],[2.600,1.428],[3.000,1.434],[3.400,1.432],[3.600,1.422],[3.690,1.394],[3.790,1.310],[3.950,1.170],[4.120,1.036]],pull:.050,
  cabin:{a:1.600,b:2.170,c:3.610,d:4.150,base:.790,roof:.660,door:2.956,quarter:3.560,taper:.300,slant:true,crown:.022,round:.070,blend:.20,margin:[.930,.840],trim:.012,header:.080,frit:.990},
  seat:2.72,trimming:['#17181b','#101114'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid stands proud of a groove beside each wing, a fold down the front of it; two ribs run down a boot raised in the middle
   const on=smooth((d-.02)/.04)*(1-smooth((d-LID)/.060)),X=EDGE(d),k=smooth((d-4.40)/.10)*(1-smooth((d-5.22)/.14));
   return yc+(yh-yc)*f*f+on*.011*(1-smooth((x-X+.030)/.060))+on*.010*(1-smooth(x/.060))*(1-smooth((d-.60)/.20))+k*(.012*(1-smooth((x-.225)/.050))+.007*bump(x-.215,.020));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.012*smooth((.070-q)/.050)*smooth((top-.010-y)/.09));});
   // a step under the shoulder where the bright spear runs, a flat side, a tuck at the foot
   const c=y-.800,k=smooth((d-.18)/.3)*(1-smooth((d-5.20)/.2));
   return w-.006-.012*smooth(c/.10)-.036*smooth((.50-y)/.24)+k*.010*bump(c,.024)-k*.009*bump(c+.052,.034)+o;
  },
  hem:(d,open)=>Math.max(open,d<.60?mix(.400,.300,smooth(d/.55)):d>4.45?mix(.300,.410,smooth((d-4.45)/.70)):.262),floor:d=>d<.60?.340:d>4.8?.410:.240,
 },{nose:[.836,.812,.918],face:[[0,.95,.540,.740,-.024]]}),
};
export const WHEELS14={
 // five bright wedges, broad at the lip, over a dark well
 dodge330:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.45,.80,1.45,2.30],cap:'#d9dcdf'},
};

export function features14(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense,blade}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 const white=[.80,.80,.78];
 return {
 dodge330(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // The painted lips of the bonnet and the boot, drawn right across.
  {const m=hero?30:close?18:hi?14:6;grid(g,range(m,t=>{const x=mix(-.850,.850,t),q=bonnet(.060,x,.002);return [q,[x,q[1]-.012,prow(x,.80,.026)[2]],[x,q[1]-.026,prow(x,.79,.036)[2]],[x,.752,prow(x,.752,.034)[2]],[x,.742,prow(x,.742,-.01)[2]]];}),paint,PAINT);}
  grid(g,range(close?22:hi?14:6,t=>{const x=mix(-.850,.850,t),q=bonnet(L0-.065,x,.003);return [q,[x,q[1]-.010,stern(x,.860,.016)[2]],[x,.838,stern(x,.838,.026)[2]],[x,.800,stern(x,.800,.022)[2]],[x,.790,stern(x,.790,-.01)[2]]];}),paint,PAINT,true);
  twin(()=>{
   // One mouth from side to side in a bright frame: short uprights in two rows, two lamps at each end.
   blob(prow,[[-.02,.604,.736],[.480,.604,.738],[.830,.606,.738],[.880,.622,.724]],coal,satin,.004,{n:hero?18:close?12:6,across:close?5:3,r0:0,r1:.030,rim:null});
   for(const y of [.602,.738])line(prow,[[0,y],[.300,y],[.600,y],[.850,y]],.009,...chrome,.034);line(prow,[[.846,.606],[.884,.640],[.884,.704],[.846,.736]],.009,...chrome,.034);
   if(hi){const N=close?14:7;for(let j=0;j<N;j++){const x=(j+.5)*.500/N;line(prow,[[x,.612],[x,.660]],close?.0060:.009,...chrome,.022);line(prow,[[x,.680],[x,.730]],close?.0060:.009,...chrome,.022);}line(prow,[[0,.670],[.250,.670],[.505,.670]],.0070,...chrome,.028);}
   if(!far)for(const x of [.592,.766])disc(prow,x,.670,.016,close?[[.074,.068,.012,...chrome],[.068,.064,.016,...chrome],[.064,.042,.010,[.80,.83,.86],LENS],[.042,.019,.020,[.80,.83,.86],LENS],[.019,.0005,.026,[.80,.83,.86],LENS]]:[[.064,.0005,.012,[.80,.83,.86],LENS]]);
   // Bumper: a tall plated blade right across that wraps back to the wheel, with a slot let into it.
   beam(ctx,prow,0,1.250,n,(far?[[.566,.010],[.500,.070],[.380,-.02]]:[[.574,.000],[.570,.044],[.556,.066],[.520,.072],[.492,.060],[.470,.054],[.430,.050],[.400,.028],[.382,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.86)/.34);return [y-.030*k*unit((y-.40)/.20),l>0?l*mix(1,.42,k)*(.25+.75*smooth((1.26-u)/.05)):l];});
   if(hi)line(prow,[[0,.474],[.40,.474],[.80,.474]],.006,[.16,.165,.17],METAL,.060);
   blob(prow,[[.610,.424,.456],[.640,.420,.460],[.740,.420,.460],[.764,.428,.452]],amber,LENS,.054,{n:10,across:3,r0:.012,r1:.012,rim:far?null:[.006,...chrome,.054]});
   // Tail: two small red lamps in bright frames on each side, a painted panel between them; a deep bumper that wraps round.
   for(const [a,b] of [[.470,.610],[.650,.790]])blob(stern,[[a,.640,.724],[b-.012,.640,.724],[b,.646,.718]],[.74,.030,.022],LIGHT,.012,{n:hero?10:close?7:4,across:close?4:2,r0:.012,r1:.012,rim:far?null:[.010,...chrome,.020]});
   if(close)for(const x of [.540,.720])disc(stern,x,.682,.022,[[.020,.016,.004,...chrome],[.016,.0005,.006,[.80,.83,.86],LENS]]);
   beam(ctx,stern,0,1.200,n,(far?[[.584,.004],[.520,.070],[.420,-.02]]:[[.592,-.01],[.588,.044],[.572,.066],[.530,.072],[.500,.060],[.462,.050],[.430,.030],[.416,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.86)/.30);return [y+.020*k*unit((.57-y)/.2),l>0?l*mix(1,.42,k)*(.25+.75*smooth((1.21-u)/.05)):l];});
   if(!far)blob(stern,[[.560,.458,.494],[.690,.458,.494],[.712,.462,.490]],[.80,.83,.86],LENS,.058,{n:10,across:4,r0:.010,r1:.012,rim:[.006,...chrome,.054]});
   // A thin bright moulding over the side windows, from the foot of the screen to that of the quarter light; painted posts.
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.038,B=.945;
    line(P,[[1.800,B],[1.920,1.085],[2.030,T(2.030)-.012],[2.100,T(2.100)],...range(close?8:3,t=>{const d=mix(2.18,3.400,t);return [d,T(d)];}),[3.470,T(3.470)-.040],[3.540,1.130],[3.600,B]],far?.020:.013,...chrome,.009);
    line(P,[[2.966,B],[2.966,T(2.966)]],far?.030:.034,paint,PAINT,.0075);line(P,[[2.150,B],[2.110,T(2.110)-.01]],.018,paint,PAINT,.0075);
    if(hi)line(P,[[2.966,B],[2.966,T(2.966)]],.004,[.05,.05,.05],seal,.010);}
   // The spear: along the shoulder from the lamp to the tail; at the front it turns down and runs back to the wheel.
   line(side,[[.640,.655],[.330,.668],[.205,.682],[.165,.720],[.175,.775],[.230,.797],...range(close?18:7,t=>[mix(.34,5.20,t),.800+.006*Math.sin(t*Math.PI)])],far?.012:.0085,...chrome,.006);
   if(far)return;
   // ---- bonnet: shut line, a broad low scoop with an open mouth, cowl ----
   line(bonnet,[...range(close?12:hi?10:4,t=>{const d=mix(.050,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.700],[LID+.004,0]],.0075,deep,seal,.003);
   {const h=d=>.074*(1-.55*smooth((d-.75)/.70)),W=.335,D=close?[.612,.64,.72,.90,1.10,1.30,1.405]:[.612,.90,1.405],top=x=>.88+.12*smooth((W-x)/.10)+.05*(bump(x-.115,.016)+0);
    grid(g,D.map(d=>[...(close?[0,.06,.099,.115,.131,.20,.27]:[0,.27]).map(x=>bonnet(d,x,h(d)*top(x)+.002)),bonnet(d,W-.012,h(d)*.86+.002),bonnet(d,W,h(d)*.70+.002),bonnet(d,W+.012,-.004)]),paint,PAINT);
    const M=[0,.10,.20,.29,.322];
    grid(g,[.80,.04].map(k=>M.map(x=>bonnet(.606,x,h(.61)*k+.002))),deep,satin,true);
    grid(g,[1.0,.80].map(k=>[...M,W+.004].map(x=>bonnet(.604,x,h(.61)*k*(x>.33?.80:1)+.002))),paint,PAINT,true);
    if(hi)for(const x of [.115,.225])line(bonnet,[[.603,x-.0005],[.603,x+.0005]],.006,...chrome,.034);
    grid(g,[1,0].map(k=>[0,.14,.27,W].map(x=>bonnet(1.405+.012*(1-k),x,h(1.405)*k*.9+.002))),paint,PAINT);}
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.030+j*(close?.0560:.112);line(bonnet,[[1.545,x],[1.580,x+.003]],.0085,deep,seal,.003);}
   if(close)rod([[.24,.982,1.560],[.32,1.008,1.660],[.05,1.046,1.730]],.0050,ink,satin,5);
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.970);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- flank: door, handle, boot lid, sill ----
   if(hi)line(side,dense(SEAM,close?.14:.18),.0050,shut,seal,.003);
   blob(side,[[2.700,.856,.878],[2.725,.852,.882],[2.860,.852,.882],[2.880,.858,.876]],...chrome,.016,{n:10,across:3,r0:.010,r1:.008});
   if(close)disc((x,y,l)=>side(x,y,l),2.850,.760,.004,[[.016,.012,.004,...chrome],[.012,.0005,.007,...chrome]]);
   if(hi)line(bonnet,dense([[4.290,0],[4.290,.680],[4.330,.735],[L0-.04,.715]],.14),.0050,shut,seal,.003);
   if(hi){rod([[.895,.915,2.060],[.965,.960,2.050]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(2.040+v),x:.980,w:.120*k,top:.978+.050*k,bot:.978-.050*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)drum([.520,.330,5.080],'z',[[.0005,-.30],[.034,-.30],[.034,.14],[.029,.144],[.026,.10],[.0005,.09]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.246,2.52,1.34,.030,1.90,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);if(hi)for(const x of [-.46,.46])rod([[x,.290,1.75],[x,.270,2.75],[x,.320,3.50]],.030,...chrome,8);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  // the plate hangs under the front bumper's middle; the rear one sits in the panel
  if(hero){tag(ctx,.500,prow(0,.500,.076)[2],-1,'HOT 330',[.012,.012,.013],[.90,.72,.16],.250,.074);tag(ctx,.690,stern(0,.690,.014)[2],1,'HOT 330',[.012,.012,.013],[.90,.72,.16],.270,.084);};
 },
 };
}

export function openers14(kit,{doors}){
 return {
 // Two long doors.
 dodge330(ctx,parts){doors(ctx,parts,{seam:SEAM,post:2.060,hinge:[8,.920,.60,1.690],wide:[.440,.890],tub:{w:.77,y0:.280,d0:1.590,d1:3.600,cushion:.18,ty:.06,rug:[.050,.012,.016]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES14,wheels:WHEELS14,features:features14,openers:openers14};
