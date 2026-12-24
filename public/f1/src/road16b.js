// A long fastback of 1972 out of the Red Line Club's 2016 series, in the form of road26.js: an oval mouth pushed out
// between paired lamps, hips that climb behind the doors, a scoop on the bonnet. From photographs of the casting and
// published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Half the width of the bonnet, and its rear edge; the crease that runs from the front wing up over the hip.
const EDGE=d=>mix(.600,.690,unit(d/1.3)),LID=1.470,LINE=d=>mix(.700,.735,unit((d-.3)/2.3))+.095*smooth((d-2.75)/.75)-.050*smooth((d-4.0)/1.0);
const SEAM=[[1.745,.890],[1.722,.820],[1.712,.560],[1.735,.345],[1.760,.325],[3.130,.325],[3.156,.350],[3.165,.960]];
const L0=5.120;

export const SHAPES16B={
 torino:{
  thin:true,front:.970,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.06,
  shoulder:[.085,.070],sill:.285,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.28),b=1-smooth((L0-d)/.42);return [.085-.045*e-.035*b,.070-.036*e-.028*b];},
  arches:[[.400,.014,0,1],[.430,.014,0,1]],
  body:[[0,.742,.716,.872],[.05,.768,.732,.900],[.15,.792,.752,.920],[.40,.822,.784,.942],[.85,.862,.824,.958],[1.30,.896,.858,.956],[1.70,.920,.886,.948],[2.20,.918,.896,.938],[2.70,.922,.908,.940],[3.05,.946,.936,.950],[3.40,.986,.974,.964],[3.80,1.008,.988,.972],[4.20,.998,.972,.964],[4.60,.970,.938,.946],[4.90,.934,.902,.922],[L0,.888,.862,.894]],
  nose:[[.380,.150],[.440,.070],[.500,.030],[.580,.008],[.650,0],[.700,.004],[.735,.014]],
  tail:[[.360,.130],[.430,.062],[.500,.034],[.580,.020],[.680,.006],[.780,0],[.850,.012]],
  sweep:[.115,.040],
  roof:[[1.720,1.016],[1.950,1.126],[2.150,1.210],[2.350,1.272],[2.600,1.308],[2.900,1.318],[3.200,1.310],[3.500,1.278],[3.800,1.218],[4.100,1.142],[4.400,1.056],[4.560,1.008]],pull:.060,
  cabin:{a:1.620,b:2.330,c:3.420,d:4.540,base:.800,roof:.640,door:2.960,quarter:3.560,drop:.330,crown:.036,round:.090,blend:.24,margin:[.930,.800],trim:.012,header:.070,pillarless:true,frit:.990},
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
  hem:(d,open)=>Math.max(open,d<.62?mix(.440,.345,smooth(d/.55)):d>4.25?mix(.335,.430,smooth((d-4.30)/.65)):.285),floor:d=>d<.56?.370:d>4.55?.420:.260,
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
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // The painted lip of the nose, drawn right across; that of the boot.
  {const m=hero?30:close?18:hi?14:6;grid(g,range(m,t=>{const x=mix(-.800,.800,t),q=bonnet(.060,x,.002),w=1-smooth((Math.abs(x)-.28)/.34);return [q,[x,q[1]-.010,dz(.022)-.030*w],[x,q[1]-.026,dz(-.006)-.052*w+.10*(x/.8)**2*(1-w)],[x,.722+.024*w,prow(x,.722,.012+.072*w)[2]],[x,.712+.028*w,prow(x,.712,.004+.050*w)[2]]];}),paint,PAINT);}
  grid(g,range(close?22:hi?14:6,t=>{const x=mix(-.800,.800,t),q=bonnet(5.055,x,.003);return [q,[x,q[1]-.010,stern(x,.852,.008)[2]],[x,.832,stern(x,.832,.014)[2]],[x,.812,stern(x,.812,.012)[2]],[x,.806,stern(x,.806,-.01)[2]]];}),paint,PAINT,true);
  // The mouth: a broad oval that stands out ahead of the lamps, a bright ring, a mesh deep inside.
  {const oval=(k,l,e=2.7)=>range(hero?56:close?34:hi?18:12,t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a),x=.455*k*Math.sign(c)*Math.abs(c)**(2/e),y=.608+.128*k*Math.sign(s)*Math.abs(s)**(2/e);return prow(x,y,l+.020*(1-(x/.455)**2));});
   grid(g,[oval(1.10,-.02),oval(1.09,.030),oval(1.045,.058)],paint,PAINT,false);
   grid(g,[oval(1.05,.056),oval(1.02,.074),oval(.975,.076),oval(.945,.064),oval(.935,.020)],...chrome,false);
   {const e=oval(.94,.022),c=prow(0,.608,.022);grid(g,[e,e.map(()=>c)],deep,satin,false);}
   if(hi){for(let j=1;j<(close?7:4);j++){const y=mix(.490,.726,j/(close?7:4)),w=.425*(1-Math.abs((y-.608)/.122)**2.7)**(1/2.7);line(prow,range(8,t=>[mix(-w,w,t),y]),close?.0042:.007,[.36,.37,.39],METAL,.044);}
    for(let i=0;i<(hero?17:close?11:5);i++){const x=mix(-.385,.385,i/((hero?17:close?11:5)-1)),h=.120*(1-Math.abs(x/.430)**2.7)**(1/2.7);line(prow,[[x,.608-h],[x,.608+h]],.0036,[.36,.37,.39],METAL,.050);}}}
  twin(()=>{
   // Two lamps a side in one bright bezel that runs out to the wing.
   blob(prow,[[.500,.566,.690],[.560,.556,.708],[.800,.560,.706],[.866,.580,.690]],...chrome,.008,{n:hero?18:close?12:6,across:close?5:3,r0:.030,r1:.030,rim:far?null:[.010,...chrome,.002]});
   if(!far)for(const [x,r] of [[.604,.060],[.760,.060]])disc(prow,x,.632,.012,close?[[r+.010,r+.004,.010,...chrome],[r+.004,r,.012,...chrome],[r,r*.66,.010,[.80,.83,.86],LENS],[r*.66,r*.30,.020,[.80,.83,.86],LENS],[r*.30,.0005,.026,[.80,.83,.86],LENS]]:[[r,.0005,.012,[.80,.83,.86],LENS]]);
   // Bumper: a plated blade that dips under the mouth and climbs round the corner to the wheel.
   beam(ctx,prow,0,1.330,n,(far?[[.548,.010],[.480,.064],[.372,-.02]]:[[.556,.004],[.550,.040],[.530,.062],[.482,.066],[.436,.050],[.396,.024],[.372,-.03]]),...chrome,(u,[y,l])=>{const dip=1-smooth((u-.30)/.24),k=smooth((u-.88)/.36);return [y-dip*(.078*unit((y-.372)/.18)+.004)-.030*k*unit((y-.40)/.15),l>0?(l+.030*dip)*mix(1,.42,k)*(.25+.75*smooth((1.34-u)/.05)):l];});
   grid(g,(far?[.40,.33]:[.390,.355,.325]).map((y,k)=>range(6,t=>{const p=prow(mix(0,.780,t),.420,.004);return [p[0],y,p[2]+.012+.026*k];})),far?ink:steel,far?satin:CHROME,true);
   blob(side,[[.265,.548,.582],[.285,.542,.588],[.400,.542,.588],[.418,.548,.582]],amber,LENS,.010,{n:8,across:3,r0:.010,r1:.008,rim:far?null:[.005,...chrome,.004]});
   blob(side,[[4.660,.700,.734],[4.680,.694,.740],[4.800,.694,.740],[4.818,.700,.734]],red,LIGHT,.010,{n:8,across:3,r0:.010,r1:.008,rim:far?null:[.005,...chrome,.004]});
   // Tail: one bright panel, a red lamp of three bars at each end.
   blob(stern,[[-.02,.588,.796],[.800,.588,.796],[.846,.600,.784]],...chrome,.006,{n:hero?18:close?12:hi?10:5,across:close?4:hi?3:2,r0:0,r1:.022});
   blob(stern,[[.400,.690,.776],[.770,.690,.776],[.812,.700,.766]],[.74,.030,.022],LIGHT,.018,{n:hero?14:close?9:4,across:close?4:2,r0:.010,r1:.014,rim:far?null:[.010,...chrome,.026]});
   if(close)for(const y of [.719,.747])line(stern,[[.408,y],[.796,y]],.0040,...chrome,.030);
   beam(ctx,stern,0,1.090,n,(far?[[.584,.004],[.510,.058],[.414,-.02]]:[[.590,-.01],[.586,.034],[.568,.056],[.510,.062],[.456,.042],[.428,.022],[.414,-.03]]),...chrome,(u,[y,l])=>[y,l>0?l*mix(1,.55,smooth((u-.88)/.14))*(.25+.75*smooth((1.10-u)/.05)):l]);
   if(far)return;
   // ---- bonnet: its shut line, the scoop with a mouth each side of its middle, cowl ----
   line(bonnet,[...range(close?12:hi?10:4,t=>{const d=mix(.050,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.665],[LID+.004,0]],.0085,deep,seal,.003);
   {const Wd=d=>mix(.330,.372,unit((d-.78)/.6)),h=d=>.058*(1-smooth((d-.95)/.50)),D=close?[.800,.86,.95,1.05,1.15,1.26,1.36,1.445]:[.800,1.0,1.2,1.445],front=x=>.800-.030*smooth((x-.03)/.28);
    grid(g,D.map(d=>{const W=Wd(d),H=h(d);return [[0,.80],[.030,.84],[.070,1],[W-.060,1],[W-.022,.90],[W,.40],[W+.018,-.02]].map(([x,k])=>bonnet(d===.8?front(x):d,x,H*k+.0015));}),paint,PAINT);
    const M=[.045,.10,.20,.285,.318];
    grid(g,[.94,.10].map(k=>M.map((x,i)=>bonnet(front(x)+(k<.5?.030:-.002),x,h(.8)*k*(i===0||i===4?.86:1)+.002))),deep,satin,true);
    grid(g,[.99,.82].map(k=>M.map(x=>bonnet(front(x)-.006,x,h(.8)*k+.002))),paint,PAINT,true);
    if(close)grid(g,[[-.05,.0015],[0,.010],[.05,.0015]].map(([o,l])=>range(8,t=>bonnet(mix(.110,.780,t),mix(.190,.300,t)+o*.5,l))),paint,PAINT);}
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.030+j*(close?.0540:.108);line(bonnet,[[1.510,x],[1.550,x+.003]],.0085,deep,seal,.003);}
   if(close)rod([[.28,.940,1.600],[.34,.968,1.690],[.08,1.004,1.750]],.0050,ink,satin,5);
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.970);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- flank: door, handle, boot lid, sill ----
   if(hi)line(side,dense(SEAM,close?.14:.18),.0050,shut,seal,.003);
   blob(side,[[2.930,.842,.862],[2.955,.838,.866],[3.075,.838,.866],[3.096,.844,.860]],...chrome,.014,{n:10,across:3,r0:.010,r1:.008});
   if(hi)line(bonnet,dense([[4.560,.700],[5.030,.690]],.14),.0050,shut,seal,.003);
   if(hi){rod([[.880,.915,2.030],[.950,.962,2.020]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(2.010+v),x:.965,w:.120*k,top:.980+.040*k,bot:.980-.040*k,e:2.2})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)line(side,range(close?16:8,t=>[mix(1.460,3.420,t),.296]),.0110,...chrome,.006);
   if(hi)drum([.560,.330,4.900],'z',[[.0005,-.30],[.040,-.30],[.040,.14],[.034,.144],[.030,.10],[.0005,.09]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.262,2.40,1.34,.030,1.86,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.76,r,d],[.76,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);if(hi)for(const x of [-.50,.50])rod([[x,.300,1.70],[x,.285,2.70],[x,.330,3.40]],.034,...chrome,8);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.655,stern(0,.655,.018)[2],1,'TORERO 72',[.012,.012,.013],[.90,.72,.16],.260,.078);
 },
 };
}

export function openers16b(kit,{doors}){
 return {
 // Two long doors.
 torino(ctx,parts){doors(ctx,parts,{seam:SEAM,post:2.040,hinge:[8,.900,.62,1.752],wide:[.460,.890],tub:{w:.77,y0:.300,d0:1.600,d1:3.500,cushion:.18,ty:.06,rug:[.050,.046,.034]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES16B,wheels:WHEELS16B,features:features16b,openers:openers16b};
