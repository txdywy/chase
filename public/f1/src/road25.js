// Ferraris of other years' Red Line Club releases, in the form of road26.js: the track-day version of
// a Le Mans prototype under a lift-off engine cover, and the 1967 endurance coupe in plated metal.
// From the maker's and collectors' photographs; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {curve,parts26} from './road26f.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
const poly=(pts,ease=t=>t)=>x=>{let i=1;while(i<pts.length-1&&pts[i][0]<x)i++;const [a,b]=[pts[i-1],pts[i]];return mix(a[1],b[1],ease(unit((x-a[0])/(b[0]-a[0]))));};

export const SHAPES25={
 // Flat pods between two pairs of tall wings, a bubble for one in the middle, a fin down its back.
 f499:{
  front:.942,length:4.980,crown:-.120,columns:12,fairing:.14,crisp:.014,clearance:.030,fan:36,well:.67,ownDoors:true,eye:.16,
  shoulder:[.16,.13],sill:.220,flare:[0,.5,.6],
  shoulderAt:d=>{const m=smooth((d-1.30)/.35)*(1-smooth((d-3.05)/.45)),e=smooth(d/.40),r=smooth((d-4.35)/.35);return [mix(.070,mix(.170,.055,m),e)*mix(1,.40,r),mix(.050,mix(.140,.045,m),e)*mix(1,.32,r)];},
  body:[[0,.415,.400,.935],[.08,.448,.462,.960],[.25,.497,.608,.985],[.45,.546,.722,.996],[.70,.603,.804,1.0],[.942,.655,.832,1.0],[1.20,.702,.808,.996],[1.45,.712,.738,.984],[1.70,.706,.676,.974],[2.0,.694,.652,.970],[2.9,.692,.650,.972],
   [3.15,.702,.668,.980],[3.45,.718,.748,.990],[3.75,.728,.834,1.0],[4.0,.718,.848,1.0],[4.25,.694,.796,1.0],[4.55,.658,.722,.988],[4.80,.640,.672,.974],[4.980,.634,.648,.965]],
  nose:[[.270,.110],[.330,.050],[.375,.014],[.415,0]],
  tail:[[.545,.050],[.590,.014],[.640,0]],
  sweep:[.300,.030],
  roof:[[1.30,.775],[1.45,.892],[1.60,.988],[1.78,1.050],[2.00,1.078],[2.25,0],[2.55,1.066],[2.80,1.026],[3.10,.956],[3.40,.884],[3.70,.818],[4.00,.758]],pull:.120,
  cabin:{a:1.200,b:1.730,c:2.620,d:4.160,base:.455,roof:.335,door:2.440,quarter:2.500,crown:.036,round:.150,blend:.24,margin:[.930,.40],trim:.030,header:.075,drop:.10,pillars:true,pillarless:true,closed:true,solo:true,frit:.775,pull:[.360,.240,-.020,-.060]},
  seat:2.16,trimming:['#1b1c20','#c3101a',true],cuts:FINE,
  bonnet(d,x,{yc,yh}){
   const f=smooth((1.75-d)/.45),r=smooth((d-3.0)/.5);
   return mix(yc,yh,smooth((x-.44)/.27))-.030*bump(x-.43,.075)*f*smooth((d-.20)/.35)-.028*bump(x-.50,.10)*r*smooth((4.75-d)/.3)+.008*bump(x,.05)*f*smooth((d-.05)/.2);
  },
  sideWidth(d,y,{w,t,axles}){
   const mid=smooth((d-1.38)/.22)*(1-smooth((d-3.30)/.35));
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-(r+.030);o=Math.max(o,.010*bump(q-.020,.050));});
   return w+.007*Math.sin(Math.PI*Math.min(1,t*1.15))-mid*(.016*smooth(t/.6))-.028*t**3*(1-mid)+o;
  },
  hem:(d,open)=>Math.max(open,mix(0,.270,smooth((.44-d)/.06)),mix(0,.545,smooth((d-4.640)/.09))),
  floor:d=>mix(.080,.460,smooth((d-4.2)/.45)),
 },
 // Peaked wings about a low nose, a round glasshouse, and a tail that turns up where it is cut off.
 p4:{
  front:.905,length:4.165,fairing:.14,crisp:.016,clearance:.034,fan:36,well:.61,ownDoors:true,valley:true,eye:.20,
  shoulder:[.18,.14],sill:.155,flare:[0,.5,.6],
  shoulderAt:d=>{const m=smooth((d-1.30)/.35)*(1-smooth((d-2.45)/.40)),e=smooth(d/.35),r=smooth((d-3.55)/.45);return [mix(.070,mix(.185,.110,m),e)*mix(1,.62,r),mix(.055,mix(.150,.085,m),e)*mix(1,.55,r)];},
  body:[[0,.330,.322,.690],[.07,.366,.378,.752],[.20,.412,.488,.822],[.40,.468,.628,.874],[.65,.530,.760,.900],[.905,.582,.812,.905],[1.12,.612,.786,.898],[1.35,.645,.712,.880],[1.60,.660,.674,.868],[2.10,.672,.662,.860],[2.40,.684,.682,.868],
   [2.70,.704,.756,.888],[3.00,.718,.852,.905],[3.26,.720,.884,.908],[3.55,.714,.860,.902],[3.82,.712,.800,.886],[4.02,.730,.786,.872],[4.165,.758,.792,.862]],
  nose:[[.155,.120],[.205,.062],[.262,.020],[.300,.002],[.322,0]],
  tail:[[.300,.110],[.42,.060],[.55,.026],[.68,.008],[.745,0]],
  sweep:[.170,.035],
  roof:[[1.30,.768],[1.44,.862],[1.60,.930],[1.80,.968],[2.02,0],[2.30,.966],[2.60,.914],[2.95,.846],[3.25,.794]],pull:.130,
  cabin:{a:1.160,b:1.790,c:2.300,d:3.560,base:.585,roof:.445,door:2.340,quarter:2.300,crown:.028,round:.150,blend:.26,margin:[.950,.760],oval:.22,trim:.014,header:.070,drop:.05,chrome:true,pillarless:true,own:true,frit:.70,pull:[.420,.300,-.020,-.060]},
  seat:2.02,trimming:['#aeb3ba','#5a5f66',true],cuts:FINE,
  bonnet(d,x,{yc,yh}){
   const f=smooth((1.65-d)/.4),r=smooth((d-2.45)/.4);
   const k=smooth((d-.75)/.3);
   return mix(yc,yh,smooth((x-mix(.30,.49,k))/mix(.34,.25,k)))-.016*bump(x-.36,.09)*Math.max(f*smooth((d-.2)/.2),0)-.010*bump(x-.50,.09)*r*smooth((3.9-d)/.3);
  },
  sideWidth(d,y,{w,t,axles}){
   const mid=smooth((d-1.30)/.28)*(1-smooth((d-2.40)/.35));
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-(r+.034);o=Math.max(o,.013*smooth((.09-q)/.09));});
   return w+.014*Math.sin(Math.PI*Math.min(1,t*1.1))-.052*t**2.4-mid*.018*bump(y-.50,.11)+o;
  },
  hem:(d,open)=>Math.max(open,mix(0,.300,smooth((d-3.95)/.12))),
  floor:d=>mix(mix(.150,.090,smooth((d-.2)/.4)),.300,smooth((d-3.7)/.4)),
 },
};
export const WHEELS25={
 f499:{count:10,width:.0098,lip:.012,twist:0,caliper:'#33363a',dish:.040,hub:true,taper:[1.0,.92,1.05,1.7]},
 p4:{count:5,width:.030,lip:.018,twist:0,caliper:'#33363a',dish:.022,polished:true,hub:true,taper:[1.0,1.25,1.85,2.0]},
};

export function features25(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,black,dark,amber,grey,steel,red,glass,enamel,seal,grille,range,tint,grid,lin}=kit;
 const {spin,turned,shop,stud}=clubTools(kit),{dense}=forms26(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),matte=C(.60,.04,.12),deep=[.004,.005,.007],ink=[.012,.013,.015],soot=[.020,.021,.024],scarlet=[.42,.010,.012],milk=[.84,.85,.86];
 // A flat plate standing on edge: its outline as strips of [d, low, high], x across, th thick.
 const plate=({g,dz,hi},x,strips,th,c,m)=>{
  for(const s of [-1,1])grid(g,strips.map(([d,a,b])=>[a,b].map(y=>[x+s*th/2,y,dz(d)])),c,m,s>0);
  if(!hi)return;
  for(const k of [1,2])grid(g,strips.map(r=>[-1,1].map(s=>[x+s*th/2,r[k],dz(r[0])])),c,m,k===1);
  for(const [r,f] of [[strips[0],false],[strips.at(-1),true]])grid(g,[r[1],r[2]].map(y=>[-1,1].map(s=>[x+s*th/2,y,dz(r[0])])),c,m,f);
 };
 return {
 f499(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,bonnet,side,dz,band,line,twin,blob,prow,stern,screen,pane}=ctx,{rod,drum,box}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),flat=(d,y,l)=>side(d,y,l),deck=(x,d,l)=>bonnet(d,x,l);
  const loft=(rows,c,m,e=3)=>g.loft(rows.map(([d,x,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?18:close?12:8,sub:close?2:1,c,m});
  const roofAt=(d,x)=>{const c=S.cabin,k=d<c.b?0:d<c.c?1:2,D=[c.a,c.b,c.c,c.d];if(d>c.d-.03)return bonnet(d,x)[1];return screen(k,(d-D[k])/(D[k+1]-D[k]),0)[1]-.034*(x/.4)**2;};
  twin(()=>{
   // Splitter: a thin tray that waves up towards the middle, its corners cut off.
   const plan=curve([[0,-.040],[.35,-.044],[.66,-.052],[.80,-.022],[.965,.110],[.985,.260],[.985,.470]],far?5:hero?22:close?13:6);
   const lift=x=>.030*smooth((.62-x)/.45)-.016*bump(x-.62,.14)+.020*smooth((x-.80)/.18);
   grid(g,plan.map(([x,d],i)=>{const a=plan[Math.max(0,i-1)],b=plan[Math.min(plan.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,nd=(b[0]-a[0])/l,h=lift(x);
    return [[.150+h,.17],[.122+h,.09],[.108+h,.008],[.100+h,0],[.080+h,.004],[.066+h*.5,.030],[.060,.17]].map(([y,o])=>[Math.max(0,x+nx*o),y,dz(d+nd*o)]);}),ink,matte);
   // The black mouth over it, set back under the beak, with its struts.
   grid(g,range(far?2:close?10:5,t=>{const x=.905*t,z=prow(x,.300,0)[2];return [[x,.330,z+.012],[x,.300,z+.030],[x,.215,z+.055],[x,.110,z+.040]];}),deep,matte,true);
   if(hi)for(const x of [.095,.360,.640]){const z=prow(x,.300,0)[2]-dz(0);g.loft([[z-.035,.020,.120,.150],[z+.030,.026,.115,.300],[z+.070,.026,.115,.300]].map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e:4})),{seg:6,sub:1,c:ink,m:satin});}
   // Corner behind the splitter, up to the wheel.
   if(!far)grid(g,range(3,t=>{const d=mix(.20,.545,t);return [[.235+.03*(1-t),-.002],[.150,.004],[.066,.004]].map(([y,l])=>side(d,Math.max(y,.225),l).map((v,k)=>k===1?y:v));}),ink,matte,true);
   // A bar of white light along the edge of the nose, a black cluster of white dots under it.
   blob(prow,[[.690,.280,.372],[.790,.262,.405],[.880,.258,.436],[.930,.275,.425]],ink,gloss,.004,{n:close?18:10,across:4,r0:.018,r1:.018,rim:[.005,shut,PAINT,.004]});
   if(!far){
    const n=close?[5,4]:[3,2];
    for(let i=0;i<n[0];i++)for(let j=0;j<n[1];j++){const x=mix(.725,.895,i/(n[0]-1)),y=mix(.288,mix(.350,.400,i/(n[0]-1)),j/(n[1]-1)),r=close?.0115:.016,k=hero?8:close?5:4;
     grid(g,range(k,t=>[1,.0004].map(q=>prow(x+r*q*Math.cos(t*2*Math.PI)*(i>2?1.25:1),y+r*.92*q*Math.sin(t*2*Math.PI),.006+.004*(1-q)))),milk,enamel);}
   }
   blob(deck,[[.430,.026,.064],[.600,.050,.102],[.780,.100,.168],[.900,.168,.246]],milk,enamel,.012,{n:close?18:8,across:close?4:3,r0:.012,r1:.020,rim:[.004,shut,PAINT,.004]});
   // Black panel ahead of the screen, wells over the wheels with a smooth ramp in the front of each.
   blob(deck,[[-.02,.770,1.260],[.150,.770,1.300],[.172,.782,1.330]],ink,satin,.004,{n:8,across:close?6:3,r0:0,r1:.008});
   blob(deck,[[.545,.590,1.120],[.600,.505,1.145],[.720,.440,1.150],[.830,.485,1.140],[.880,.600,1.110]],deep,matte,.007,{n:close?26:12,across:close?8:3,r0:.03,r1:.03,rim:[.009,soft,PAINT,.007]});
   blob(deck,[[.640,3.560,4.330],[.700,3.500,4.345],[.780,3.480,4.345],[.835,3.560,4.330]],deep,matte,.007,{n:close?20:8,across:close?8:3,r0:.02,r1:.02,rim:[.009,soft,PAINT,.007]});
   if(far)return;
   blob(deck,[[.600,.565,.830],[.720,.490,.850],[.830,.545,.830]],ink,satin,.016,{n:close?14:8,across:4,r0:.05,r1:.05});
   // (the crowns of the tyres stand up into them)
   if(close)for(const [x0,x1,d,r] of [[.625,.865,.942,.355],[.655,.822,4.09,.355]])grid(g,range(close?8:4,t=>{const a=mix(-.42,.42,t),h=bonnet(d+r*Math.sin(a),(x0+x1)/2)[1]+.012-.075*(a/.42)**2;return [[x0,h-.03],[x0+.02,h],[x1-.02,h],[x1,h-.03]].map(([x,y])=>[x,y,dz(d+r*Math.sin(a))]);}),soot,matte);
   // Long slot down the outside of the front wing, creases of the nose, seams of the pods.
   line(bonnet,curve([[.370,.930],[.62,.946],[.95,.952],[1.24,.938]],hero?16:8),.0085,deep,seal,.004);
   line(bonnet,curve([[.055,.250],[.34,.262],[.66,.300],[.770,.330]],hero?14:7),.0040,shut,seal,.004);
   line(bonnet,curve([[.770,.180],[.740,.36],[.690,.46]],8),.0040,shut,seal,.004);
   line(bonnet,[[1.560,.480],[1.560,.930]],.0040,shut,seal,.003);line(bonnet,[[2.215,.480],[2.215,.930]],.0040,shut,seal,.003);
   if(hi)blob(deck,[[.300,.780,1.010],[.390,.760,1.020]],soft,PAINT,.002,{n:8,across:3,r0:.02,r1:.02,rim:[.005,tint(paint,.7),PAINT,.004]});
   if(hi)line(side,dense([[1.470,.640],[1.490,.260]],.1),.0040,shut,seal,.003);
   // Black channel from the wheel towards the screen, mirror pods over it.
   line(bonnet,curve([[1.200,.500],[1.225,.660],[1.290,.830]],hero?12:6),.0110,ink,satin,.004);
   grid(g,range(close?6:3,t=>[[1.425,.700,1.530],[1.450,.660,1.545],[1.500,.590,1.560],[1.535,.500,1.575]].map(([a,y,b])=>side(mix(a,b,t),y,.006))),ink,satin,true);
   rod(curve([[.900,.690,1.500],[.905,.780,1.480],[.890,.835,1.460]],close?6:3),.014,ink,satin,close?7:4);
   loft([[1.395,.880,.120,.812,.850],[1.420,.880,.205,.792,.872],[1.500,.880,.215,.788,.874],[1.560,.880,.200,.795,.862]],ink,satin,3);
   if(hi)grid(g,[.804,.860].map(y=>[.795,.965].map(x=>[x,y,dz(1.566)])),[.40,.42,.44],CHROME);
   // Number panel, latch and filler, the step in the side where the cover meets the pod.
   if(hi){line(side,dense([[1.600,.262],[1.965,.262],[1.965,.440],[1.600,.440],[1.600,.262]],.12),.0036,shut,seal,.003);
    for(const [d,y] of [[1.530,.420],[3.250,.450]]){const p=side(d,y);drum([p[0],y,d],'x',[[.036,-.01],[.034,.005],[.024,.005],[.022,.001],[.0005,.001]],soft,PAINT,close?18:8);}}
   line(bonnet,[[2.985,.440],[2.985,.945]],.0070,deep,seal,.004);line(side,dense([[2.985,.625],[2.985,.560],[3.060,.520],[3.560,.520]],.1),.0060,deep,seal,.004);
   if(hi)grid(g,[2.955,3.045].map(d=>[.700,.735].map(x=>deck(x,d,.012))),ink,satin);
   // Edge that parts the pods from the bubble; a small fin on each haunch.
   line(bonnet,curve([[3.02,.460],[3.30,.500],[3.62,.545],[3.90,.560]],hero?16:8),.0040,shut,seal,.004);
   if(hi)g.loft([[3.540,.010,.010],[3.62,.028,.045],[3.80,.030,.050],[3.88,.012,.016]].map(([d,w,h])=>({x:.430,z:dz(d),w,bot:roofAt(d,.40)-.03,top:roofAt(d,.40)+h,e:2.4})),{seg:hero?10:7,sub:1,c:paint,m:PAINT});
  });
  // The scuttle seen through the glass is black.
  if(hi)grid(g,range(close?10:5,t=>{const d=mix(1.235,2.60,t);return range(close?6:4,u=>{const x=mix(-1,1,u)*.440*Math.sqrt(unit((d-1.16)/.42));return [x,bonnet(d,x)[1]+.006,dz(d)];});}),ink,matte);
  // Seam, lamp and wiper down the middle; rails and the camera housing on the roof.
  if(!far){
   line((x,y,l)=>{const p=screen(1,x,y);return [p[0],p[1]+l,p[2]];},range(6,t=>[mix(.02,.50,t),0]),.0070,deep,seal,.005);
   if(hi){rod([[0,.725,1.16],[0,.800,1.285],[.012,.930,1.470]],.0085,ink,satin,close?7:4);box(0,.722,1.10,.040,.024,.150,ink,satin);line(bonnet,[[.030,0],[.420,0],[.760,0]],.0060,deep,seal,.005);}
  }
  twin(()=>{if(far)return;
   g.loft([[2.120,.010,.008],[2.180,.036,.050],[2.420,.044,.062],[2.560,.044,.060],[2.660,.040,.040]].map(([d,w,h])=>({x:.236+.02*(d-2.1),z:dz(d),w,bot:roofAt(d,.24)-.03,top:roofAt(d,.24)+h*.62,e:2.8})),{seg:close?12:7,sub:close?2:1,c:ink,m:satin});
  });
  loft([[2.470,0,.250,1.030,1.110],[2.500,0,.290,1.020,1.128],[2.760,0,.300,1.000,1.140],[2.810,0,.270,1.000,1.120]],ink,satin,4);
  if(!far){loft([[2.520,0,.150,1.110,1.146],[2.555,0,.170,1.110,1.170],[2.720,0,.170,1.110,1.176],[2.750,0,.130,1.110,1.150]],ink,gloss,3.6);
   box(0,1.188,2.640,.200,.014,.050,ink,satin);drum([0,1.200,2.640],'y',[[.018,-.02],[.014,.022],[.0005,.026]],ink,satin,close?10:6);
   if(hi)box(0,1.150,2.516,.070,.020,.010,milk,LENS);}
  // The spine: black, broad behind the camera, drawn out into a fin that sweeps up at its end.
  const top=poly([[2.815,1.128],[2.95,1.118],[3.30,1.066],[3.70,1.018],[3.86,1.012],[3.98,1.046],[4.10,1.104],[4.165,1.130]],smooth),half=poly([[2.815,.165],[3.10,.160],[3.50,.120],[3.95,.062],[4.165,.045]],smooth);
  {
   const n=far?5:hero?22:close?12:8,m=far?4:hero?12:close?8:6;
   grid(g,range(n,t=>{const d=mix(2.815,4.165,t),w=half(d),thin=mix(3.2,9,smooth((d-3.0)/.8));return range(m,u=>{
    // a sharp blade standing on a flared foot
    const a=mix(-1,1,u),b=Math.sign(a)*Math.abs(a)**1.35,x=w*b,base=roofAt(d,x)-.010,k=smooth((d-2.95)/.55),q=1-Math.abs(b),h=mix((1-Math.abs(b)**3)**.6,mix(.30*q**.8,1,smooth((q-.72)/.20)),k);
    return [x,mix(base,top(d),h),dz(d)];});}),ink,satin);
   if(hi){const d=4.165,row=range(m,u=>{const a=mix(-1,1,u),b=Math.sign(a)*Math.abs(a)**1.35,q=1-Math.abs(b),h=mix(.30*q**.8,1,smooth((q-.72)/.20));return [half(d)*b,mix(roofAt(d,0)-.02,top(d),h),dz(d)];});grid(g,[row,row.map(([x,,z])=>[x,roofAt(d,0)-.02,z])],ink,satin);}
  }
  twin(()=>{if(hi)blob((x,d,l)=>[x,roofAt(d,x)+l,dz(d)],[[.060,3.72,4.14],[.120,3.86,4.13],[.165,3.98,4.12]],ink,satin,.012,{n:8,across:3,r0:0,r1:.02});});
  line((x,y,l)=>{const p=bonnet(4.180,x);return [p[0],p[1]+l+.002,p[2]];},range(6,t=>[mix(-.60,.60,t),0]),.0080,deep,seal,.004);
  // ---- what the cover leaves behind it ----
  ctx.frame=g.i.length;
  // Trough of the tail, with a black plate standing in the middle and the wing over it.
  twin(()=>blob(deck,[[-.02,4.215,4.700],[.340,4.225,4.700],[.500,4.280,4.690],[.560,4.350,4.660]],ink,gloss,.004,{n:close?14:8,across:close?5:2,r0:0,r1:.04,rim:[.006,soft,PAINT,.004]}));
  plate(ctx,0,[[4.225,.690,1.105],[4.30,.685,1.140],[4.62,.640,1.118],[4.90,.630,1.050],[4.985,.630,.980]],.018,ink,matte);
  twin(()=>{
   // End plates: whole above, three slanting windows between bars below.
   const X=.945,T=.020,low=poly([[4.030,.835],[4.20,.780],[4.56,.690],[4.80,.668],[4.92,.780],[5.010,.930]]),high=poly([[4.030,.850],[4.12,.905],[4.36,1.150],[4.42,1.178],[4.96,1.172],[5.010,1.150]]);
   const cut=.895;
   if(far)plate(ctx,X,[[4.030,.835,.850],[4.36,.740,1.150],[4.80,.668,1.174],[5.010,.930,1.150]],T,ink,satin);
   else{
    plate(ctx,X,range(close?12:7,t=>{const d=mix(4.095,5.010,t);return [d,Math.max(low(d),Math.min(cut,high(d)-.004)),high(d)];}),T,ink,satin);
    // bars lean back as they rise; [d at the top, d at the foot, half width]
    const bar=(a,b,y0)=>{for(const s of [-1,1])grid(g,[[a[0],cut+.002],[b[0],y0[0]]].map(([d,y],i)=>[[X+s*T/2,y,dz(d)],[X+s*T/2,i?y0[1]:cut+.002,dz(i?b[1]:a[1])]]),ink,satin,s<0);
     if(hi)for(const k of [0,1])grid(g,[-1,1].map(s=>[[X+s*T/2,cut,dz(a[k])],[X+s*T/2,y0[k],dz(b[k])]]),ink,satin,!!k);};
    bar([4.095,4.290],[4.030,4.250],[.835,.775]);bar([4.420,4.475],[4.350,4.410],[.745,.732]);bar([4.610,4.665],[4.530,4.590],[.712,.700]);bar([4.810,5.000],[4.730,4.900],[.690,.770]);
    plate(ctx,X,range(close?8:4,t=>{const d=mix(4.030,4.900,t);return [d,low(d),low(d)+mix(.012,.050,smooth((d-4.03)/.12))];}),T,ink,satin);
   }
   // White band along the outside of each.
   if(!far)grid(g,range(4,t=>{const d=mix(4.385,5.000,t);return [1.062,1.118].map(y=>[X+T/2+.003,y+.01*(1-t),dz(d-.02*(1.118-y)/.05)]);}),milk,enamel,true);
  });
  // The wing in two elements between the plates, with its hinges.
  const foil=(d,y,l,h,a,c,m)=>{
   const sec=close?[[1,0],[.7,.016],[.35,.030],[.08,.020],[0,0],[.08,-.010],[.35,-.012],[.7,-.006],[1,0]]:[[1,0],[.35,.028],[0,0],[.35,-.012],[1,0]];
   grid(g,range(far?1:4,t=>{const x=mix(-.935,.935,t);return sec.map(([u,o])=>[x,y+o*h+u*l*a,dz(d+u*l)]);}),c,m);
  };
  foil(4.700,.995,.170,1,.10,ink,gloss);foil(4.845,1.020,.160,.9,.30,paint,PAINT);
  if(hi)for(const x of [-.62,-.33,.33,.62])box(x,1.040,4.850,.012,.036,.110,ink,satin);
  // Light line along the edge of the tail, two marks in the middle, the black cavern beneath.
  for(const s of [-1,1])grid(g,range(far?2:close?14:6,t=>[.622,.640].map(y=>{const p=stern(.955*t,y,.006);return [s*p[0],p[1],p[2]];})),[.90,.12,.02],enamel,s<0);
  twin(()=>{
   grid(g,range(far?2:close?8:4,t=>{const x=.880*t;return [[.565,4.900],[.480,4.640],[.300,4.560]].map(([y,d])=>[x,y,dz(d)]);}),deep,grille,true);
   // Black boxes behind the wheels, down to the floor; the tray between them rises in a vee.
   loft([[4.500,.900,.130,.160,.520],[4.560,.905,.170,.145,.600],[4.800,.905,.170,.150,.585],[4.940,.905,.160,.180,.550],[4.965,.905,.120,.210,.520]],ink,matte,6);
   const lift=poly([[4.35,.080],[4.60,.120],[4.80,.200],[4.955,.300]],smooth);
   grid(g,range(far?2:close?10:5,t=>{const x=.830*t,k=.085*smooth((t-.20)/.55)*(1-smooth((t-.80)/.20))-.060*bump(t,.20);return [...range(close?5:2,u=>{const d=mix(4.35,4.955,u);return [x,lift(d)+k*u,dz(d)];}),[x,.332+k,dz(4.955)],[x,.345+k,dz(4.72)]];}),deep,grille,true);
   if(hi)for(const x of [.26,.52])grid(g,range(3,u=>{const d=mix(4.45,4.930,u);return [[x,lift(d)+.06*u,dz(d)],[x,.100+.05*u,dz(d)]];}),ink,satin);
   if(!far)grid(g,[[0,.350],[.110,.335],[.200,.318]].map(([x,y])=>[[x,y,dz(4.962)],[x,y-.105*(1-x/.205),dz(4.962)]]),[.78,.14,.04],enamel,true);
   if(hi){grid(g,[.030,.044].map(x=>[.470,.560].map(y=>[x,y,dz(4.905)])),red,LIGHT,true);}
  });
  // Sills: black, stepped, with a flat ledge the length of the pods.
  twin(()=>{
   const topY=poly([[1.340,.300],[1.500,.292],[1.560,.232],[2.20,.250],[2.60,.312],[3.10,.318],[3.45,.255],[3.640,.215]],smooth);
   const rows=range(far?3:hero?18:close?12:6,t=>{const d=mix(1.330,3.660,t),y=topY(d),x=side(d,Math.max(y,.225))[0];return [[x-.010,y+.012],[x+.004,y+.004],[x+.004,mix(y,.150,.55)],[.985,.142],[1.000,.128],[1.000,.074],[.93,.060]].map(([a,b])=>[a,b,dz(d)]);});
   grid(g,rows,ink,matte,true);for(const [r,f] of [[rows[0],false],[rows.at(-1),true]])grid(g,[r,r.map(([,y,z])=>[.74,y,z])],ink,matte,f);
   if(hi){loft([[2.420,.972,.040,.165,.215],[2.450,.978,.056,.160,.235],[2.640,.978,.056,.160,.235],[2.700,.970,.036,.160,.200]],ink,satin,5);loft([[2.900,.975,.050,.150,.250],[3.100,.975,.050,.150,.250]],ink,satin,7);}
   // the black corner behind the front wheel
   if(!far)grid(g,range(3,t=>{const d=mix(1.335,1.480,t);return [[.330,.004],[.200,.010],[.070,.012]].map(([y,l])=>side(d,Math.max(y,.235),l).map((v,k)=>k===1?y:v));}),ink,matte,true);
  });
  if(!far)box(0,.070,2.50,1.60,.020,2.30,ink,satin);
  if(close)hoop(ctx,0,[[.230,-.002],[.226,.004],[.216,.004],[.210,-.010]],soot,satin);if(close)hoop(ctx,1,[[.230,-.002],[.226,.004],[.216,.004],[.210,-.010]],soot,satin);
  if(!close)return;
  // ---- one seat, a square wheel, a bar across the shoulders ----
  const y0=.700,form=(x,rows,c,m,e=3.2)=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?14:8,sub:hero?2:1,c,m}),hide=C(.66,.03,.05),x=-.02;
  form(x,[[2.090,.300,y0,.900],[2.130,.360,y0,.955],[2.230,.340,y0,.945]],soot,hide);form(x,[[2.100,.180,.900,.985],[2.140,.220,.890,1.010],[2.200,.200,.900,.998]],soot,hide);
  form(x,[[2.060,.180,y0,.880],[2.085,.220,y0,.890]],scarlet,hide);
  if(hero)for(const q of [-.055,.055])grid(g,[[.900,2.052],[.720,2.030]].map(([y,d])=>[-.018,.018].map(o=>[x+q+o,y,dz(d)])),milk,hide);
  form(0,[[1.480,.60,y0,.752],[1.600,.66,y0,.800],[1.680,.60,y0,.770]],ink,hide);
  const v=g.n,o=[x,.815,dz(1.780)],at=turned(o,[0,.30,1]),ring=curve([[.125,.055],[.135,0],[.110,-.070],[0,-.078],[-.110,-.070],[-.135,0],[-.125,.055],[0,.066],[.125,.055]],hero?28:14);
  g.tube(ring.map(([a,b])=>at(Math.hypot(a,b),0,Math.atan2(b,a))),.012,.012,{sides:hero?7:4,c:soot,m:hide,up:[0,0,1]});grid(g,[-.045,.045].map(b=>[-.090,.090].map(a=>at(Math.hypot(a,b),.004,Math.atan2(b,a)))),ink,satin);
  if(hero)for(const [a,b,c] of [[-.07,.03,scarlet],[.07,.03,[.03,.30,.08]],[-.07,-.02,amber],[.07,-.02,[.05,.18,.60]]])grid(g,range(6,t=>[1,.05].map(q=>at(Math.hypot(a+.009*q*Math.cos(t*2*Math.PI),b+.009*q*Math.sin(t*2*Math.PI)),.008,Math.atan2(b+.009*q*Math.sin(t*2*Math.PI),a+.009*q*Math.cos(t*2*Math.PI))))),c,enamel);
  for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=o[2];g.v[k+16]=3;}
  rod([[-.36,.72,2.36],[-.27,.98,2.36],[.27,.98,2.36],[.36,.72,2.36]],.018,ink,satin,hero?9:5);
 },
 p4(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,line,twin,blob,prow,stern,screen,pane}=ctx,{rod,drum,box}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),flat=(d,y,l)=>side(d,y,l),deck=(x,d,l)=>bonnet(d,x,l);
  twin(()=>{
   // A letterbox under the lip of the nose, the chin below it.
   blob(prow,[[-.02,.190,.262],[.500,.190,.262],[.585,.200,.252]],deep,grille,.004,{n:14,across:3,r0:0,r1:.03,rim:[.007,soft,PAINT,.005]});
   if(close)for(const y of [.212,.236])band(front,0,.55,y,y+.005,soot,satin,.008,6);
   // Lamps under long clear covers on the crest of the wings.
   blob(deck,[[.590,.190,.340],[.660,.120,.450],[.735,.125,.462],[.800,.190,.400]],[.016,.018,.022],gloss,.004,{n:close?20:10,across:close?5:3,r0:.03,r1:.03,rim:[.006,shut,PAINT,.004]});
   if(!far)for(const [x,d,r] of [[.690,.235,.054],[.708,.345,.046]])grid(g,range(close?18:8,t=>[1,.6,.0004].map(q=>{const a=t*2*Math.PI;return deck(x+r*q*Math.cos(a),d+r*.92*q*Math.sin(a),.007+.012*(1-q*q));})),[.74,.76,.78],LENS);
   // The radiator breathes out through a deep step across the nose.
   blob(deck,[[-.02,.560,.660],[.220,.560,.655],[.330,.545,.625]],deep,grille,.004,{n:12,across:3,r0:0,r1:.03,rim:[.008,soft,PAINT,.007]});
   if(far)return;
   if(close)for(const d of [.585,.612,.638])line(bonnet,[[d,0],[d,.21]],.0040,soot,satin,.007);
   line(bonnet,curve([[.690,.330],[.86,.345],[1.02,.330],[1.12,.300]],8),.0040,shut,seal,.004);line(bonnet,[[1.105,0],[1.105,.30]],.0040,shut,seal,.004);
   line(bonnet,dense([[1.225,.560],[1.250,.720]],.08),.0040,shut,seal,.004);line(side,dense([[1.250,.690],[1.330,.480],[1.345,.180]],.1),.0044,shut,seal,.003);
   // Rivets round the screen, catches, fuel cap.
   if(close)for(const [x,d] of [[.16,1.115],[.34,1.165],[.48,1.250]])stud(g,(u,v,l)=>deck(x+u,d+v,l),0,0,.009,steel,METAL);
   if(hi){const p=bonnet(1.230,.560);drum([.560,p[1],1.215],'y',[[.034,-.02],[.034,.010],[.026,.017],[.0005,.019]],steel,CHROME,close?18:8);}
   // Door with the long scoop pressed into it, which feeds the brakes.
   const door=[[1.380,.655],[1.360,.420],[1.400,.205],[2.140,.205],[2.290,.300],[2.330,.640]];if(hi)line(side,close?dense(door,.12):door,.0040,shut,seal,.003);
   blob(flat,[[1.900,.545,.568],[2.060,.490,.592],[2.190,.440,.602],[2.265,.455,.585]],tint(paint,.30),PAINT,.002,{n:close?16:8,across:4,r0:.05,r1:.05,rim:[.006,tint(paint,.75),PAINT,.004]});
   blob(flat,[[2.130,.470,.590],[2.200,.462,.590],[2.250,.480,.572]],deep,grille,.004,{n:10,across:3,r0:.04,r1:.03});
   if(close){for(const [d,y] of [[2.390,.330],[2.440,.330],[2.490,.330]])stud(g,side,d,y,.0070,steel,METAL);for(const [d,y] of [[1.250,.345],[1.290,.345]])stud(g,side,d,y,.0070,steel,METAL);}
   if(hi)line(side,dense([[1.440,.262],[2.120,.262]],.14),.0036,soft,PAINT,.004);
   // Inlet at the shoulder behind the door; a triangle of louvres low down ahead of the wheel.
   blob(deck,[[.655,2.420,2.560],[.720,2.400,2.600],[.770,2.440,2.570]],deep,grille,.004,{n:8,across:3,r0:.02,r1:.02,rim:[.006,soft,PAINT,.005]});
   if(hi)for(let j=0;j<3;j++)line(side,dense([[2.500,.262+j*.034],[2.660+j*.010,.262+j*.034]],.1),.0060,deep,seal,.004);
   // Louvres behind the rear wheel.
   if(hi)for(let j=0;j<(close?6:3);j++){const y=.400+j*(close?.040:.080);line(side,dense([[3.850-.05*(y-.40)/.2,y],[4.060,y]],.12),.0085,deep,seal,.004);if(close)line(side,dense([[3.850-.05*(y-.40)/.2,y+.012],[4.060,y+.012]],.12),.0050,tint(paint,.85),PAINT,.008);}
   // Where the tail parts from the cabin.
   line(side,dense([[2.360,.650],[2.400,.500],[2.420,.180]],.1),.0060,deep,seal,.004);line(bonnet,[[2.345,.660],[2.360,.770]],.0060,deep,seal,.004);
   // Handles at the back of the engine glass.
   if(hi)for(const d of [3.660]){const p=bonnet(d,.440);rod([[.400,p[1]-.01,d],[.400,p[1]+.022,d],[.480,p[1]+.024,d+.02],[.480,p[1]-.01,d+.02]],.009,steel,CHROME,close?6:4);}
   // Tail: a dark square opening between two round red lamps a side, hidden under the turned-up lip.
   blob(stern,[[-.02,.420,.700],[.480,.420,.700],[.540,.430,.690]],deep,grille,.004,{n:14,across:4,r0:0,r1:.03,rim:[.009,soft,PAINT,.007]});
   for(const [x,c,m] of [[.752,red,LIGHT],[.645,[.70,.24,.02],LENS]]){const p=stern(x,.600,0),at=turned([x,.600,p[2]+.004],[0,.02,1]);
    spin(g,at,[[.046,-.01],[.047,.010],[.042,.014],[.038,.008]],close?22:8,steel,CHROME);spin(g,at,[[.039,.008],[.024,.020],[.0005,.024]],close?18:8,c,m);}
   if(!far)g.tube(range(close?10:5,t=>{const p=rear(.840*t,.752,.004);return p;}),.010,.010,{sides:close?6:4,c:tint(paint,.8),m:PAINT,up:[0,1,0]});
  });
  // Seams of the roof, and the frame round the clear tail.
  if(hi){line((x,y,l)=>{const p=screen(1,x,y);return [p[0],p[1]+l,p[2]];},range(8,t=>[.80,mix(-.92,.92,t)]),.0050,shut,seal,.004);
   twin(()=>{const e=range(hero?20:10,t=>{const p=screen(2,mix(.02,.97,t),S.cabin.margin[1]);return [p[0],p[1]+.004,p[2]];});g.tube(e,.0085,.0085,{sides:hero?6:4,c:tint(paint,.85),m:PAINT,up:[0,1,0]});});}
  // ---- frame ----
  ctx.frame=g.i.length;
  twin(()=>{
   // Fins that close the tail off below, a pipe cluster between them.
   if(!far){loft4([[3.880,.700,.030,.180,.340],[4.120,.700,.030,.165,.420],[4.160,.700,.026,.200,.420]]);
    for(const [x,y] of [[.150,.330],[.250,.330]]){drum([x,y,4.120],'z',[[.036,-.30],[.036,.030],[.029,.030],[.029,-.06]],steel,METAL,hero?18:close?12:7);drum([x,y,4.100],'z',[[.029,0],[.0005,-.002]],deep,grille,hero?14:7);}}
  });
  function loft4(rows){g.loft(rows.map(([d,x,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e:4})),{seg:close?12:7,sub:1,c:tint(paint,.8),m:PAINT});}
  if(!far){box(0,.100,2.10,1.40,.020,2.20,ink,satin);drum([0,.390,4.100],'z',[[.0005,.0],[.060,-.002],[.070,-.20]],ink,satin,close?14:7);}
  // Red line round each tyre.
  for(const k of [0,1])hoop(ctx,k,[[.262,.0010],[.260,.0060],[.250,.0060],[.248,.0010]],[.62,.018,.020],enamel);
  // The engine seen through the glass on the meshes that do not open; the opener models it in full.
  if(close&&!hero){box(0,.640,2.95,.46,.10,.62,steel,CHROME);for(let j=0;j<6;j++)for(const s of [-1,1])drum([s*.070,.700,2.72+j*.090],'y',[[.026,-.03],[.032,.026],[.0005,.020]],steel,CHROME,8);}
  if(hero){const e=[[.150,.735,3.42],[-.150,.735,3.42]];rod([[-.200,.700,3.44],[.200,.700,3.44]],.060,ink,satin,12);for(const [x,y,d] of e)rod([[x,y,d],[x,y-.02,d+.10]],.030,ink,satin,8);}
 },
 };
}

// ---- what opens ----
export function openers25(kit,{tools,carve,above,beside,hull,each,lacquer}){
 const {C,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,range,grid,pair}=kit,{coil}=parts26(kit);
 const satin=C(.42,.1,.35),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.012,.013,.015],crinkle=C(.62,.2,.12),yellow=[.82,.56,.02],scarlet=[.42,.010,.012],milk=[.80,.80,.78],resin=C(.34,.03,.60);
 return {
 // The engine cover comes away as on the casting: it lifts straight off, fin and all, tilting a little.
 // Use the true detachable-cover vertical-lift studio pose, not a fictitious far-away hinge.
 f499(ctx,parts){
  const {g,G,S,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[21,0,.660,3.5],ax=S.front+G.WB,{rR}=G,half=G.trackR/2-G.wR/2;
  const lid=beside(hull([[2.985,.520],[4.180,.520],[4.180,2],[2.985,2]])),on=([x,y,d])=>d>2.96&&d<4.21&&y>.50;
  const spine=([x,y,d])=>Math.abs(x)<.20&&y>1.0&&d>2.81&&d<3.05;
  carve(ctx,[
   // (the floor of the closed car gives way to the bay)
   {pick:([x,y,d],t)=>t<parts.cabin&&d>3.02&&d<4.15&&Math.abs(x)<.70&&y<.50},
   {pick:(c,t)=>t<parts.interior&&on(c),cut:lid,hinge,back:r=>lacquer(r)?[.012,ctx.paint.map(v=>v*.55),ctx.PAINT]:null},
   {pick:(c,t)=>t>=parts.features&&t<ctx.frame&&on(c),cut:lid,hinge},
  ],kit);
  // Bulkhead and the walls of the bay in body colour, black floor.
  const wall=[[.950,.300],[.955,.560],[.930,.640],[.44,.672],[.36,.80],[.26,.94],[0,1.000]];
  grid(g,[...wall,...wall.slice(0,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[[x,y,dz(2.988)],[x*.96,Math.min(y,.12),dz(2.995)]]),ink,satin,true);
  grid(g,range(8,t=>{const x=mix(-.60,.60,t);return [[x,.690,dz(4.186)],[x,.20,dz(4.190)]];}),ctx.paint,ctx.PAINT);
  box(0,.110,3.58,1.20,.020,1.18,ink,satin);
  pair(g,()=>{
   // pods either side: ducts to the coolers, then the inner wings
   grid(g,range(8,t=>{const d=mix(2.995,3.66,t);return [[.948,.545,dz(d)],[.900,.545,dz(d)],[.880,.130,dz(d)]];}),ctx.paint,ctx.PAINT);
   grid(g,range(8,t=>{const d=mix(3.60,4.185,t);return [[.640,.66,dz(d)],[.625,.130,dz(d)]];}),ink,satin,true);
   form(.660,[[3.02,.36,.13,.40],[3.10,.40,.13,.44],[3.42,.36,.13,.42],[3.52,.24,.13,.34]],ink,satin,{e:5,seg:16});each(6,3.10,3.42,d=>box(.660,.436,d,.34,.008,.012,grey,satin));
   // white coolant lines bending out from the airbox, red ribbed hoses across to the wheels
   pipe([[.200,.560,3.06],[.330,.560,3.12],[.440,.500,3.22],[.560,.470,3.24]],.017,milk,resin,10);drum([.330,.575,3.12],'y',[[.034,-.02],[.034,.012],[.026,.020],[.0005,.022]],steel,CHROME,18);
   const hose=[];for(let i=0;i<=60;i++){const t=i/60,a=.4+t*2.0;hose.push([.560+.120*Math.sin(a),.470+.02*Math.sin(a*2),3.52+.150*(-Math.cos(a))]);}
   g.tube(hose.map(([x,y,d])=>[x,y,dz(d)]),.038,.038,{sides:10,c:scarlet,m:rubber,up:[0,1,0]});each(12,0,1,(t)=>{const [x,y,d]=hose[Math.round(t*60)];drum([x,y,d],'y',[[.044,-.020],[.047,0],[.044,.020]],scarlet,rubber,12);});
   // wishbones, push-rods, red dampers lying across the gearbox
   const hub=half-.02;
   for(const [y0,y1] of [[.230,rR-.12],[.440,rR+.13]])for(const d of [ax-.42,ax+.02])rod([[.180,y0,d],[hub,y1,ax]],.015,ink,satin,8);
   rod([[hub,rR-.08,ax-.02],[.250,.585,ax-.12]],.014,ink,satin,8);rod([[hub-.10,rR,ax],[.16,rR,ax]],.022,dark,cast,10);
   rod([[.130,.600,ax-.11],[.480,.600,ax-.13]],.030,scarlet,enamel,12);rod([[.480,.600,ax-.13],[.590,.600,ax-.13]],.014,steel,CHROME,8);coil(ctx,[.330,.540,ax-.25],.110,.034,5,.007,scarlet,enamel);
   rod([[.340,.640,3.02],[.170,.560,3.60]],.016,ink,satin,8);
  });
  // Airbox: a black hump falling away along the middle.
  form(0,[[2.992,.36,.55,.985],[3.06,.37,.54,.960],[3.25,.34,.52,.860],[3.42,.28,.50,.740],[3.50,.22,.50,.660]],ink,crinkle,{e:3,seg:20});
  // Engine in a yellow cover with bright ribs, gearbox behind it.
  box(0,.330,3.42,.40,.34,.74,dark,cast);
  form(0,[[3.480,.22,.52,.655],[3.520,.29,.50,.690],[3.700,.27,.50,.680],[3.760,.20,.52,.640]],yellow,enamel,{e:4,seg:18});
  pair(g,()=>pipe([[.120,.680,3.50],[.125,.715,3.44],[.110,.700,3.34],[.095,.640,3.30]],.022,yellow,enamel,10));
  box(0,.694,3.61,.150,.014,.170,steel,CHROME);each(6,3.545,3.675,d=>box(0,.705,d,.150,.012,.010,steel,CHROME));
  form(0,[[3.740,.20,.30,.585],[3.80,.22,.29,.620],[3.92,.19,.29,.600],[4.16,.16,.28,.500]],alloy,cast,{e:3.2,seg:18});each(4,3.84,4.08,d=>form(0,[[d-.007,.225,.285,mix(.625,.520,(d-3.84)/.24)],[d+.007,.225,.285,mix(.622,.516,(d-3.84)/.24)]],alloy,cast,{e:3.2,seg:12,sub:1}));
  drum([0,.622,3.86],'y',[[.050,-.03],[.050,.014],[.040,.024],[.0005,.026]],steel,CHROME,20);drum([.075,.600,4.00],'y',[[.020,-.03],[.020,.020],[.0005,.022]],steel,CHROME,12);
  pipe([[-.10,.600,3.70],[-.18,.640,3.60],[-.20,.660,3.40],[-.15,.640,3.22]],.009,ink,rubber,6);pipe([[.10,.560,3.86],[.20,.560,3.72],[.22,.560,3.50]],.009,[.03,.10,.40],rubber,6);
 },
 // The whole tail goes back on hinges at its lower edge and bares a twelve with its trumpets.
 p4(ctx,parts){
  const {g,G,S,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.330,4.060],ax=S.front+G.WB,{rR}=G,half=G.trackR/2-G.wR/2;
  const tail=beside(hull([[2.425,-.4],[2.420,.180],[2.400,.500],[2.360,.650],[2.345,.72],[2.345,2],[5.5,2],[5.5,-.4]])),far=([x,y,d])=>d>2.33;
  carve(ctx,[
   {pick:([x,y,d],t)=>t<parts.cabin&&d>2.43&&Math.abs(x)<.64&&y<.33},
   // (nor is there sheet metal under the glass)
   {pick:([x,y,d],t)=>t<parts.cabin&&d>2.47&&d<3.52&&Math.abs(x)<.50&&y>.60,cut:above([[.42,2.50],[.42,3.46],[-.42,3.46],[-.42,2.50]]),rest:hinge},
   {pick:(c,t)=>t<parts.interior&&far(c),cut:tail,hinge,back:r=>lacquer(r)?[.012,ctx.paint.map(v=>v*.45),ctx.PAINT]:null},
   {pick:([x,y,d],t)=>t>=parts.features&&t<ctx.frame&&far([x,y,d]),cut:tail,hinge},
  ],kit);
  // Bulkhead with a small window, floor, tubes.
  const wall=[[.850,.200],[.850,.560],[.790,.630],[.560,.640],[.490,.800],[.420,.905],[0,.945]];
  grid(g,[...wall,...wall.slice(0,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[[x,y,dz(2.375)],[x*.94,.12,dz(2.440)]]),ctx.paint,ctx.PAINT,true);
  grid(g,range(8,t=>[.800,.890].map(y=>[mix(-.34,.34,t),y,dz(2.375+.075*(.945-y)/.82+.008)])),black,grille,true);
  box(0,.100,3.05,1.12,.020,1.36,ink,satin);
  const chrome=[steel,CHROME];
  pair(g,()=>{
   for(const p of [[[.44,.60,2.44],[.36,.52,3.62]],[[.44,.15,2.46],[.36,.18,3.70]],[[.44,.15,2.46],[.40,.56,3.02]],[[.36,.18,3.70],[.40,.56,3.02]],[[.36,.52,3.62],[.36,.18,3.70]]])rod(p,.016,...chrome,8);
   // cam covers, plugs, trumpets, bundle of pipes
   form(.165,[[2.56,.14,.500,.590],[2.60,.180,.490,.620],[3.18,.180,.490,.620],[3.22,.14,.500,.590]],[.40,.018,.018],crinkle,{e:3.4,seg:16});
   each(6,2.66,3.14,d=>{drum([.165,.622,d],'y',[[.013,-.004],[.011,.008],[.0005,.009]],...chrome,7);
    drum([.062,.655,d],'y',[[.027,-.07],[.027,.020],[.030,.036],[.038,.046],[.034,.050],[.026,.038],[.022,.010]],...chrome,16);drum([.062,.655,d],'y',[[.023,.012],[.0005,.010]],black,grille,10);
    pipe([[.240,.520,d],[.320,.490,d],[.360,.430,mix(d,3.20,.3)],[.350,.380,3.30]],.021,milk,resin,9);pipe([[.210,.618,d],[.140,.640,d+.01],[.110,.590,3.24]],.0050,ink,rubber,4);});
   pipe([[.350,.380,3.22],[.360,.390,3.46],[.300,.360,3.70],[.200,.330,3.86]],.044,milk,resin,14);
   const hub=half-.02;
   for(const [y0,y1] of [[.190,rR-.13],[.450,rR+.14]])for(const d of [ax-.42,ax+.16])rod([[.340,y0,d],[hub,y1,ax]],.013,...chrome,8);
   rod([[hub-.10,rR,ax],[.16,rR,ax]],.024,dark,cast,10);drum([hub-.04,rR,ax],'x',[[.0005,-.04],[.120,-.036],[.120,.012],[.0005,.016]],alloy,METAL,22);
   rod([[hub-.05,rR+.10,ax+.05],[.390,.630,ax+.02]],.019,scarlet,enamel,10);coil(ctx,[(hub+.340)/2,rR+.12,ax+.03],.160,.040,6,.007,...chrome);
   form(.66,[[2.47,.26,.12,.42],[2.86,.22,.12,.40]],[.50,.51,.53],METAL,{e:4,seg:12});cap(.66,.432,2.60,.034,...chrome);
  });
  box(0,.340,2.90,.36,.32,.66,dark,cast);form(0,[[2.58,.11,.50,.600],[3.18,.11,.50,.600]],alloy,cast,{e:4,seg:10,sub:1});
  form(0,[[3.20,.30,.170,.500],[3.32,.26,.170,.490],[3.62,.22,.180,.440],[3.86,.17,.200,.390]],alloy,cast,{e:3.4,seg:18});each(4,3.40,3.70,d=>form(0,[[d-.007,.270,.172,.488-.12*(d-3.32)],[d+.007,.270,.172,.486-.12*(d-3.32)]],alloy,cast,{e:3.4,seg:12,sub:1}));
  pair(g,()=>drum([.085,.560,3.270],'z',[[.0005,-.05],[.046,-.046],[.046,.030],[.0005,.040]],ink,enamel,16));pipe([[-.09,.42,3.62],[-.24,.48,3.56],[-.28,.54,3.34]],.012,ink,rubber,7);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES25,wheels:WHEELS25,features:features25,openers:openers25};
