// The lidless racing coupe of 1970 that the Red Line Club brought back in 2009: the long-nosed body of road18c.js without its bonnet over the
// blown eight of road17.js, a plated blade under its chin, a plated board across the tail that stands up into a wing. From photographs of
// the casting of 1970 and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {bay17} from './road17.js?v=1';
import {any,bare,glazed,grooves,mirrors,redrawn,rims,several} from './roadhouse.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Half the width of the bonnet, and its rear edge.
const EDGE=d=>mix(.690,.655,unit(d/1.3)),LID=1.390;
// The open well: its two ends, half its width. The shut lines of the door.
const BAY=[.110,1.330],half=d=>mix(.655,.640,unit(d/1.2)),SEAM=[[1.790,.905],[1.772,.840],[1.777,.372],[1.797,.352],[2.888,.352],[2.910,.376],[2.918,.925]];
// The low crease of the flank from wheel to wheel, and how far the hips behind the door have risen.
const FOOT=d=>mix(.440,.475,unit((d-1.1)/2.2)),HIP=d=>smooth((d-2.80)/.55)*(1-smooth((d-3.95)/.75));

export const SHAPES09T={
 nitty:{
  thin:true,front:.860,length:4.780,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.060,.050],sill:.320,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((4.780-d)/.40);return [.060-.030*e-.020*b,.050-.022*e-.016*b];},
  arches:[[.398,.014,0,1],[.436,.014,0,1]],lid:{start:BAY[0],end:BAY[1],half,open:.40},
  body:[[0,.862,.846,.868],[.05,.880,.856,.884],[.15,.896,.868,.896],[.40,.920,.884,.906],[.80,.944,.904,.910],[1.20,.960,.920,.908],[1.45,.966,.930,.906],[1.75,.956,.930,.902],[2.20,.942,.926,.900],[2.70,.944,.930,.904],[2.95,.962,.948,.910],[3.20,.990,.974,.916],[3.50,1.008,.984,.918],[3.75,1.010,.976,.914],[4.05,.996,.954,.906],[4.35,.964,.920,.894],[4.60,.926,.886,.880],[4.780,.892,.862,.866]],
  nose:[[.430,.115],[.480,.055],[.530,.024],[.640,.010],[.740,0],[.800,.002],[.842,.010]],
  tail:[[.400,.105],[.450,.048],[.510,.022],[.600,.006],[.660,0],[.740,.010],[.810,.022],[.856,.034]],
  sweep:[.030,.035],
  roof:[[1.700,1.090],[1.820,1.202],[1.920,1.276],[2.015,1.322],[2.230,1.344],[2.600,1.348],[2.900,1.340],[3.100,1.316],[3.260,1.270],[3.420,1.196],[3.560,1.108],[3.650,1.035]],pull:.055,
  cabin:{a:1.570,b:1.985,c:3.240,d:3.700,base:.755,roof:.605,door:2.640,quarter:2.990,drop:.300,crown:.034,round:.075,blend:.20,margin:[.930,.790],trim:.012,header:.085,pillarless:true,frit:.950,pull:[.150,.060,-.030,-.050]},
  seat:2.42,trimming:['#e6dfb8','#cfc694'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   return yc+(yh-yc)*f*f-.010*bump(d-3.88,.14)*(1-smooth((x-.52)/.25));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.016*smooth((.075-q)/.055)*smooth((top-.010-y)/.09));});
   // a slight fall from the crest, a hollow over the low crease between the wheels, the sill tucked in below it
   const mid=smooth((d-1.05)/.45)*(1-smooth((d-3.00)/.40)),c=y-FOOT(d);
   return w-.008-.010*smooth((top-y)/.50)-HIP(d)*.014*smooth((y-.84)/.12)-mid*(c>0?.012*bump(c-.075,.070):.052*smooth(-c/.13))-(1-mid)*.024*smooth((.56-y)/.18)+o;
  },
  hem:(d,open)=>Math.max(open,d<.56?mix(.470,.375,smooth(d/.50)):d>3.80?mix(.360,.430,smooth((d-3.90)/.75)):.320),floor:d=>d<.50?.400:d>4.15?.430:.290,
 },
};

export const WHEELS09T={
 // five bright wedges, broad at the lip, over a dark well
 nitty:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features09t(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,seal,range,tint,grid}=kit,bay=bay17(kit);
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 nitty(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?26:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  // (drawn right across, so that no seam shows in the middle)
  {const m=hero?30:close?18:hi?14:6,fall=x=>1-smooth((Math.abs(x)-.600)/.080);
   grid(g,range(m,t=>{const x=mix(-.676,.676,t),q=bonnet(.060,x,.002),k=.35+.65*fall(x);return [q,[x,q[1]-.010,dz(.020)],[x,q[1]-.020,dz(-.010*k)],[x,.844,dz(-.026*k)],[x,.830,dz(-.028*k)],[x,.819,dz(-.016*k)],[x,.815,dz(.014)]];}),paint,PAINT);}
  // One small bright plate at the outer end of the grille's right half, and the block for a number on the bumper.
  if(hi)grid(g,[[.752,.030],[.746,.038],[.674,.038],[.668,.030]].map(([y,l])=>[.596,.604,.736,.744].map((x,i)=>prow(x,y,i%3?l:.030))),...chrome,true);
  if(!far)grid(g,[[.514,.056],[.506,.074],[.388,.066],[.376,.030]].map(([y,l])=>[-.158,-.150,.150,.158].map((x,i)=>prow(x,y,i%3?l:l-.030))),...chrome,true);
  if(hi)grid(g,[[.778,.022],[.770,.034],[.650,.034],[.642,.022]].map(([y,l])=>[-.118,-.108,.108,.118].map((x,i)=>stern(x,y,i%3?l:.020))),...chrome,true);
  // The painted lip of the boot over the tail's panel.
  grid(g,range(close?22:hi?14:6,t=>{const x=mix(-.790,.790,t),q=bonnet(4.720,x,.003);return [q,[x,q[1]-.012,stern(x,.852,.006)[2]],[x,.838,stern(x,.838,.012)[2]],[x,.820,stern(x,.820,.012)[2]],[x,.816,stern(x,.816,-.01)[2]]];}),paint,PAINT,true);
  twin(()=>{

   // Face: a grille of fine upright bars in two halves, each in a slim bright frame, the painted nose between them.
   const NOSE=y=>mix(.028,.062,smooth((y-.55)/.24));
   blob(prow,[[.046,.560,.794],[.300,.554,.798],[.790,.554,.798],[.806,.560,.792]],...chrome,.010,{n:hero?20:close?13:hi?9:5,across:close?6:3,r0:.020,r1:.040,rim:far?null:[.010,...chrome,.004]});
   blob(prow,[[.066,.580,.774],[.300,.574,.778],[.776,.574,.778],[.786,.580,.772]],ink,satin,.020,{n:hero?20:close?13:hi?9:4,across:close?6:3,r0:.016,r1:.034,rim:far?null:[.010,...chrome,.030]});
   if(hi)for(let i=0;i<(hero?26:close?17:8);i++){const x=.095+i*(hero?.0272:close?.0410:.086);grid(g,[.584,.768].map(y=>[-.0026,.0026].map(k=>prow(x+k,y,.0250))),[.060,.062,.068],satin,true);}
   if(close)for(const y of [.598,.755])line(prow,[[.080,y],[.774,y]],.0055,...chrome,.029);
   grid(g,range(close?8:4,t=>{const y=mix(.536,.812,t),w=NOSE(y);return [[0,.050],[w*.45,.046],[w*.85,.032],[w,.004]].map(([x,l])=>prow(x,y,l));}),paint,PAINT);
   if(hi)line(prow,range(6,t=>{const y=mix(.548,.798,t);return [NOSE(y)+.006,y];}),.0110,...chrome,.030);
   // The bumper: a deep plated pan, proud along its upper edge, a boss under the nose, climbing round the corner.
   beam(ctx,prow,0,1.180,n,(far?[[.552,.010],[.470,.052],[.346,-.02]]:[[.556,.010],[.550,.040],[.534,.056],[.498,.056],[.478,.042],[.410,.034],[.362,.014],[.346,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.86)/.26);return [mix(y,.346+(y-.346)*1.12,k),l>0?(l+.012*(1-smooth((u-.070)/.050)))*mix(1,.42,k)*(.25+.75*smooth((1.19-u)/.05)):l];});
   if(far)grid(g,[.400,.350].map(y=>range(4,t=>{const p=prow(mix(0,.800,t),.42,0);return [p[0],y,p[2]+.02];})),ink,satin,true);
   else grid(g,[.352,.338,.322].map((y,k)=>range(6,t=>{const p=prow(mix(0,.770,t),.420,.010);return [p[0],y,p[2]+.010+.022*k];})),...chrome,true);
   // The blade under the chin.
   beam(ctx,prow,0,1.060,n,(far?[[.352,.010],[.318,.080],[.306,.0]]:[[.356,.004],[.342,.062],[.330,.084],[.318,.086],[.308,.060],[.310,-.01]]),...chrome,(u,[y,l])=>[y,l>0?l*mix(1,.62,smooth((u-.70)/.30))*(.25+.75*smooth((1.07-u)/.05)):l]);
   // Tail: bright from corner to corner, a broad red lamp of upright ribs in each half, a block between them.
   blob(stern,[[-.02,.590,.850],[.820,.590,.850],[.862,.600,.846]],...chrome,.014,{n:hero?18:close?12:hi?10:5,across:close?4:hi?3:2,r0:0,r1:.022});
   blob(stern,[[.150,.648,.782],[.735,.648,.782],[.782,.660,.770]],[.62,.030,.020],LIGHT,.020,{n:hero?16:close?10:4,across:close?4:2,r0:.012,r1:.020,rim:far?null:[.010,...chrome,.022]});
   if(hi)for(let i=0;i<(hero?21:close?13:7);i++){const x=.172+i*(hero?.0292:close?.0480:.092);grid(g,[.654,.776].map(y=>[[-.0050,.018],[-.0025,.030],[.0025,.030],[.0050,.018]].map(([k,l])=>stern(x+k,y,l))),[.36,.018,.014],LIGHT);}
   // Rear bumper: one slim blade, wrapped round the corner.
   beam(ctx,stern,0,1.040,n,(far?[[.612,.004],[.520,.060],[.400,-.02]]:[[.616,-.01],[.612,.034],[.596,.056],[.552,.064],[.480,.050],[.424,.026],[.402,-.03]]),...chrome,(u,[y,l])=>[y,l>0?l*mix(1,.55,smooth((u-.86)/.14))*(.25+.75*smooth((1.05-u)/.05)):l]);
   if(far)return;
   // ---- bonnet: its shut line, the bulge, cowl ----
   if(hi){for(let j=0;j<(close?10:5);j++){const x=.030+j*(close?.062:.124);line(bonnet,[[1.435,x],[1.470,x+.004]],.0100,deep,seal,.003);}}
   if(close)rod([[.28,.968,1.560],[.33,1.000,1.640],[.08,1.036,1.690]],.0050,ink,satin,5);
   // Bright bead round the windscreen's glass and along the edge of the covered roof.
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.940);return [p[0]+.002,p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.920,0,t));return [p[0],p[1]+.006,p[2]];})],.008,.0065,{sides:hero?6:4,c:tint(paint,.7),m:PAINT});
   // ---- flank: door, handle, the raised middle of the boot ----
   if(hi)line(side,dense(SEAM,close?.14:.18),.0050,shut,seal,.003);
   blob(side,[[2.680,.826,.846],[2.705,.822,.850],[2.825,.822,.850],[2.846,.828,.844]],...chrome,.014,{n:10,across:3,r0:.010,r1:.008});
   if(hi)line(bonnet,dense([[3.800,0],[3.800,.610],[3.840,.660],[4.690,.670]],.14),.0050,shut,seal,.003);
   // Mirror on the door.
   if(hi){rod([[.840,.925,1.900],[.915,.966,1.890]],.009,...chrome);g.loft([[-.045,.30],[-.030,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.885+v),x:.930,w:.120*k,top:.982+.042*k,bot:.982-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   // The plated chassis shows under the flank; four pipes dive out of it behind the front wheel.
   box(.795,.298,2.270,.130,.050,1.860,...chrome);
   for(let j=0;j<(hi?4:3);j++){const d=1.420+j*(hi?.088:.130);rod([[.690,.325,d-.06],[.825,.292,d],[.890,.254,d+.050]],.032,...chrome,close?9:hi?7:5);if(close)drum([.893,.252,d+.052],'x',[[.031,-.004],[.018,.008],[.0005,.010]],...chrome,9);}
   if(hi){box(.670,.392,4.420,.280,.030,.560,...chrome);}
  });
  if(!far){
   // ---- what hangs under it: a plated pan, axles, sump, final drive on its springs, the long shaft ----
   box(0,.282,2.27,1.34,.030,1.80,...chrome);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.74,r,d],[.74,r,d]],.032,...chrome,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);rod([[0,G.rR,Z-.14],[0,.258,2.45],[0,.265,1.50]],.030,...chrome,close?10:6);
   if(hi){box(0,.300,1.080,.40,.150,.62,...chrome);for(const x of [-.44,.44])rod([[x,.420,Z-.60],[x,.300,Z-.05],[x,.300,Z+.05],[x,.430,Z+.62]],.022,...chrome,6);}
  }
  // The well with the wheels' boxes and the blown engine in it.
  bay(ctx,BAY,half,{D:.020,Y:.040,tall:true});
  // The shield of the tail: a lip that stands across the deck, falls back over the panel and runs down beside the lamps to the bumper.
  {const m=hero?26:close?16:hi?8:4,P=[[4.500,.860],[4.506,.940],[4.516,1.030],[4.532,1.078],[4.552,1.086],[4.574,1.070],[4.640,1.000],[4.720,.940],[4.800,.900],[4.842,.880],[4.850,.858],[4.838,.830],[4.780,.822]].filter((_,i)=>hi||i%2===0),
    W=y=>mix(.872,.800,smooth((y-.90)/.17)),at=u=>P.map(([d,y])=>[u*W(y),y-.030*Math.abs(u)**7*unit((y-.95)/.1),dz(d-.040*u**4)]);
   grid(g,range(m,t=>at(mix(-1,1,t))),...chrome,true);
   if(hi)for(const s of [-1,1]){const r=at(s),c=[r[0][0],.880,dz(4.640)];grid(g,[r,r.map(()=>c)],...chrome,s>0);}}
  // Red line round each tyre, the plates.
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.710,stern(0,.710,.037)[2],1,'GRITTY 1',[.012,.012,.013],[.86,.86,.84],.200,.080);
 },
 };
}

export function openers09t(kit,{doors}){
 return {
 // Doors, both (the casting's are fixed).
 nitty(ctx,parts){doors(ctx,parts,{seam:SEAM,post:1.890,hinge:[8,.880,.62,1.795],wide:[.430,.840],tub:{w:.74,y0:.345,d0:1.500,d1:3.220,cushion:.18,ty:.08,rug:[.060,.054,.040]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const donor={shapes:SHAPES09T,wheels:WHEELS09T,features:features09t,openers:openers09t};
// The car again with plated wheels of five drops in the manner of 1968, dyed glass, no mirrors, its nose a little down.
export const pack=redrawn(donor,'nitty',{
 shape:{rake:-.014,arches:[[.392,-.004,0,1],[.424,.004,0,1]]},
 wheel:bare,drop:any(mirrors(1.76,2.02)),
 after:several(rims('redline',{light:true}),glazed('#4c4a40',.85),grooves(.46)),
});
