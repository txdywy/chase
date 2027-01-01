// A long fastback of 1972 out of the Red Line Club's 2016 series, in the form of road26.js: an oval mouth pushed out
// between paired lamps, hips that climb behind the doors, a scoop on the bonnet. From photographs of the casting and
// published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {backlight,daylight,windscreen} from './roadchevelle.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Half the width of the bonnet, and its rear edge; the crease that runs from the front wing up over the hip.
const EDGE=d=>mix(.600,.690,unit(d/1.3)),LID=1.630,LINE=d=>mix(.700,.735,unit((d-.3)/2.3))+.095*smooth((d-2.75)/.75)-.050*smooth((d-4.0)/1.0);
const SEAM=[[1.745,.890],[1.722,.820],[1.712,.560],[1.735,.345],[1.760,.325],[3.130,.325],[3.156,.350],[3.165,.960]];
const L0=5.120;

export const SHAPES16B={
 torino:{
  thin:true,front:.970,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.06,
  shoulder:[.085,.070],sill:.285,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.28),b=1-smooth((L0-d)/.42);return [.085-.045*e-.035*b,.070-.036*e-.028*b];},
  arches:[[.400,.014,0,1],[.430,.014,0,1]],
  body:[[0,.772,.742,.872],[.05,.790,.754,.900],[.15,.810,.768,.920],[.40,.836,.794,.942],[.85,.868,.828,.958],[1.30,.898,.858,.956],[1.70,.918,.882,.948],[2.20,.916,.890,.938],[2.70,.918,.902,.940],[3.05,.934,.922,.950],[3.40,.962,.948,.962],[3.80,.984,.964,.970],[4.20,.980,.954,.962],[4.60,.956,.924,.946],[4.90,.922,.890,.922],[L0,.876,.850,.894]],
  nose:[[.300,.280],[.360,.170],[.420,.084],[.470,.022],[.520,0],[.600,.008],[.680,.026],[.740,.048],[.772,.070]],
  tail:[[.340,.190],[.430,.096],[.500,.050],[.580,.026],[.680,.008],[.780,0],[.850,.014]],
  sweep:[.115,.040],
  roof:[[1.920,1.010],[2.080,1.104],[2.250,1.194],[2.420,1.262],[2.640,1.306],[2.900,1.318],[3.150,1.310],[3.420,1.280],[3.720,1.218],[4.020,1.140],[4.300,1.060],[4.500,1.004],[4.680,.958]],pull:.060,
  cabin:{a:1.820,b:2.420,c:3.360,d:4.700,base:.800,roof:.630,door:2.830,quarter:3.560,taper:.300,crown:.036,round:.090,blend:.24,margin:[.930,.800],trim:.012,header:.056,pillarless:true,frit:.930},
  seat:2.72,trimming:['#d9d2b4','#beb694'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid lies proud of a groove beside each wing and comes to a fold in the middle of the nose
   const on=smooth((d-.02)/.04)*(1-smooth((d-LID)/.060)),X=EDGE(d);
   return yc+(yh-yc)*f*f+on*.012*(1-smooth((x-X+.030)/.060))+on*.010*(1-smooth(x/.090))*(1-smooth((d-.55)/.30));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.080-q)/.060)*smooth((top-.010-y)/.09));});
   const c=y-LINE(d),k=smooth((d-.35)/.5)*(1-smooth((d-4.6)/.4));
   return w-.008-.022*smooth(c/.17)-.060*smooth((.60-y)/.30)+k*.011*bump(c,.032)-k*.010*bump(c+.095,.050)+o;
  },
  hem:(d,open)=>Math.max(open,d<.62?mix(.430,.300,smooth(d/.45)):d>4.25?mix(.335,.430,smooth((d-4.30)/.65)):.285),floor:d=>d<.56?mix(.450,.330,smooth((d-.20)/.24)):d>4.55?.420:.260,
 },
};
export const WHEELS16B={
 // five bright wedges, broad at the lip, over a dark well
 torino:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features16b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense,blade}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 torino(ctx){
  ctx.kit=kit;const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // The painted lip of the nose, drawn right across; that of the boot.
  {const m=hero?30:close?18:hi?14:6;grid(g,range(m,t=>{const x=mix(-.800,.800,t),q=bonnet(.080,x,.002),w=1-smooth((Math.abs(x)-.30)/.26);return [q,[x,q[1]-.008,dz(.050)-.018*w],[x,q[1]-.024,dz(.030)-.026*w+.10*(x/.8)**2*(1-w)],[x,.760+.012*w,prow(x,.760,.010+.014*w)[2]],[x,.744+.016*w,prow(x,.744,.002+.010*w)[2]]];}),paint,PAINT);}
  grid(g,range(close?22:hi?14:6,t=>{const x=mix(-.800,.800,t),q=bonnet(5.055,x,.003);return [q,[x,q[1]-.010,stern(x,.842,.008)[2]],[x,.832,stern(x,.832,.014)[2]],[x,.818,stern(x,.818,.012)[2]],[x,.806,stern(x,.806,-.01)[2]]];}),paint,PAINT,true);
  // The mouth: a tall oval in a bright ring that runs from the bonnet down into the bumper, a mesh deep inside.
  {const Y=.602,HH=.152,WW=.448,oval=(k,l,e=3)=>range(hero?56:close?34:hi?18:12,t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a),x=WW*k*Math.sign(c)*Math.abs(c)**(2/e),y=Y+HH*k*Math.sign(s)*Math.abs(s)**(2/e);return prow(x,y,l+.010*(1-(x/WW)**2));});
   grid(g,[oval(1.03,-.004),oval(1.02,.030),oval(.99,.038),oval(.95,.036),oval(.93,.026),oval(.925,.004)],...chrome,false);
   {const e=oval(.94,.006),m=oval(.5,.012),c=prow(0,Y,.018);grid(g,[e,m,e.map(()=>c)],deep,satin,false);}
   if(hi){for(let j=1;j<(close?8:4);j++){const y=mix(Y-HH*.94,Y+HH*.94,j/(close?8:4)),w=WW*.92*(1-Math.abs((y-Y)/(HH*.95))**3)**(1/3);line(prow,range(8,t=>[mix(-w,w,t),y]),close?.0042:.007,[.20,.21,.23],METAL,.030);}
    for(let i=0;i<(hero?15:close?11:5);i++){const N=hero?15:close?11:5,x=mix(-.385,.385,i/(N-1)),h=HH*.93*(1-Math.abs(x/(WW*.95))**3)**(1/3);line(prow,[[x,Y-h],[x,Y],[x,Y+h]],.0032,[.13,.135,.145],METAL,.026);}}}
  twin(()=>{
   daylight(ctx,[[2.020,.938],[2.400,1.212,.03],[2.560,1.240],[2.980,1.240],[3.240,1.196,.12],[3.500,1.056,.05],[3.440,.990,.05],[3.050,.948],[2.500,.932]],{c:chrome[0],m:chrome[1],w:.0125,posts:[[2.850,2.790]]});
   // Two lamps a side in one bright bezel that runs out to the wing.
   blob(prow,[[.492,.590,.728],[.530,.584,.734],[.800,.584,.734],[.852,.592,.722]],...chrome,.008,{n:hero?18:close?12:6,across:close?5:3,r0:.030,r1:.030,rim:far?null:[.010,...chrome,.002]});
   if(!far)for(const [x,r] of [[.594,.062],[.752,.062]])disc(prow,x,.659,.012,close?[[r+.010,r+.004,.010,...chrome],[r+.004,r,.012,...chrome],[r,r*.66,.010,[.80,.83,.86],LENS],[r*.66,r*.30,.020,[.80,.83,.86],LENS],[r*.30,.0005,.026,[.80,.83,.86],LENS]]:[[r,.0005,.012,[.80,.83,.86],LENS]]);
   // Bumper: a plated blade that dips under the mouth and climbs round the corner to the wheel.
   beam(ctx,prow,0,1.240,n,(far?[[.568,.006],[.490,.056],[.396,-.02]]:[[.572,.002],[.568,.030],[.550,.050],[.500,.056],[.450,.046],[.412,.022],[.396,-.03]]),...chrome,(u,[y,l])=>{const dip=1-smooth((u-.395)/.12),k=smooth((u-.88)/.36);return [y-dip*.118*unit((y-.385)/.185)+.012*k,l>0?(l+.014*dip)*mix(1,.42,k)*(.25+.75*smooth((1.25-u)/.05)):l];});
   if(hi)blob(prow,[[.590,.478,.518],[.604,.474,.522],[.736,.474,.522],[.750,.478,.518]],amber,LENS,.058,{n:8,across:2,r0:.008,r1:.008,rim:far?null:[.005,...chrome,.062]});
   blob(side,[[.265,.608,.642],[.285,.602,.648],[.400,.602,.648],[.418,.608,.642]],amber,LENS,.010,{n:8,across:3,r0:.010,r1:.008,rim:far?null:[.005,...chrome,.004]});
   blob(side,[[4.660,.700,.734],[4.680,.694,.740],[4.800,.694,.740],[4.818,.700,.734]],red,LIGHT,.010,{n:8,across:3,r0:.010,r1:.008,rim:far?null:[.005,...chrome,.004]});
   // Tail: one broad plated band across the whole width and round the corners, a red lamp let into each end of it.
   beam(ctx,stern,0,1.130,n,(far?[[.812,.004],[.680,.050],[.514,-.02]]:[[.814,-.01],[.812,.026],[.798,.044],[.770,.040],[.600,.044],[.556,.048],[.528,.026],[.514,-.03]]),...chrome,(u,[y,l])=>[y,l>0?l*mix(1,.55,smooth((u-.88)/.14))*(.25+.75*smooth((1.14-u)/.05)):l]);
   blob(stern,[[.452,.626,.742],[.468,.620,.748],[.756,.620,.748],[.776,.628,.740]],[.74,.030,.022],LIGHT,.050,{n:hero?14:close?9:4,across:close?4:2,r0:.012,r1:.012,rim:far?null:[.014,...chrome,.062]});
   if(close)line(stern,[[.614,.628],[.614,.740]],.0070,...chrome,.060);
   if(far)return;
   // ---- bonnet: its shut line, the scoop with a mouth each side of its middle, cowl ----
   line(bonnet,[...range(close?12:hi?10:4,t=>{const d=mix(.050,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.665],[LID+.004,0]],.0085,deep,seal,.003);
   {const Wd=d=>mix(.330,.372,unit((d-.94)/.6)),h=d=>.058*(1-smooth((d-1.11)/.50)),D=close?[.960,1.02,1.11,1.21,1.31,1.42,1.52,1.605]:[.960,1.16,1.36,1.605],front=x=>.960-.030*smooth((x-.03)/.28);
    grid(g,D.map(d=>{const W=Wd(d),H=h(d);return [[0,.80],[.030,.84],[.070,1],[W-.060,1],[W-.022,.90],[W,.40],[W+.018,-.02]].map(([x,k])=>bonnet(d===.96?front(x):d,x,H*k+.0015));}),paint,PAINT);
    const M=[.045,.10,.20,.285,.318];
    grid(g,[.94,.10].map(k=>M.map((x,i)=>bonnet(front(x)+(k<.5?.030:-.002),x,h(.96)*k*(i===0||i===4?.86:1)+.002))),deep,satin,true);
    grid(g,[.99,.82].map(k=>M.map(x=>bonnet(front(x)-.006,x,h(.96)*k+.002))),paint,PAINT,true);
    if(close)grid(g,[[-.05,.0015],[0,.010],[.05,.0015]].map(([o,l])=>range(8,t=>bonnet(mix(.130,.930,t),mix(.190,.300,t)+o*.5,l))),paint,PAINT);}
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.030+j*(close?.0540:.108);line(bonnet,[[1.690,x],[1.730,x+.003]],.0085,deep,seal,.003);}
   if(close)rod([[.28,.944,1.780],[.34,.968,1.880],[.08,1.004,1.940]],.0050,ink,satin,5);
   // ---- flank: door, handle, boot lid, sill ----
   if(hi)line(side,dense(SEAM,close?.14:.18),.0050,shut,seal,.003);
   blob(side,[[2.930,.842,.862],[2.955,.838,.866],[3.075,.838,.866],[3.096,.844,.860]],...chrome,.014,{n:10,across:3,r0:.010,r1:.008});
   if(hi)line(bonnet,dense([[4.700,.700],[5.030,.690]],.14),.0050,shut,seal,.003);
   if(hi){rod([[.880,.915,2.140],[.950,.962,2.130]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(2.120+v),x:.965,w:.120*k,top:.980+.040*k,bot:.980-.040*k,e:2.2})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)line(side,range(close?16:8,t=>[mix(1.460,3.420,t),.296]),.0110,...chrome,.006);
   if(hi)drum([.560,.330,4.900],'z',[[.0005,-.30],[.040,-.30],[.040,.14],[.034,.144],[.030,.10],[.0005,.09]],...chrome,close?16:8);
  });
  windscreen(ctx,...chrome,.0110);backlight(ctx,{t0:.10,t1:.84,u0:.82,u1:.86,r:.08,apron:5,c:chrome[0],m:chrome[1]});
  if(!far){
   box(0,.262,2.40,1.34,.030,1.86,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.76,r,d],[.76,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);if(hi)for(const x of [-.50,.50])rod([[x,.300,1.70],[x,.285,2.70],[x,.330,3.40]],.034,...chrome,8);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.655,stern(0,.655,.056)[2],1,'TORERO 72',[.012,.012,.013],[.90,.72,.16],.260,.078);
 },
 };
}

export function openers16b(kit,{doors}){
 return {
 // Two long doors.
 torino(ctx,parts){doors(ctx,parts,{seam:SEAM,post:2.180,hinge:[8,.900,.62,1.752],wide:[.460,.890],tub:{w:.77,y0:.300,d0:1.600,d1:3.500,cushion:.18,ty:.06,rug:[.050,.046,.034]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES16B,wheels:WHEELS16B,features:features16b,openers:openers16b};
