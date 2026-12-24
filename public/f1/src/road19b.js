// The Custom Volkswagen of the 2019 Red Line Club releases, in the form of road26.js: a Beetle stood up on its
// tyres, white wings, a blown V8 through its bonnet and a scoop with three mouths on top. From photographs of the
// casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {along,blownV8} from './road22d.js?v=1';
import {facing,rounded} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;

// Down the middle: the bonnet, and the back from the roof to the hem. Half the width of the body behind the bonnet,
// of the nose between the wings, of the bonnet at its shut line, and what the cabin loses in width to the tail.
const FLAT=1.010,LIDEND=.975;
const BONNET=along([[-.60,-1.0],[-.02,.270],[0,.340],[.02,.420],[.05,.520],[.10,.630],[.20,.775],[.40,.930],[.64,1.022],[.86,1.070],[1.06,1.094],[1.30,1.100]]);
const BACK=along([[2.25,1.555],[2.57,1.485],[2.77,1.375],[2.93,1.262],[3.10,1.100],[3.21,.970],[3.33,.815],[3.42,.705],[3.49,.625],[3.535,.578],[3.558,.555],[4.0,.10]]);
const CORE=along([[0,.250],[.955,.250],[1.005,.630],[1.10,.664],[1.30,.670],[2.40,.670],[2.62,.650],[2.85,.598],[3.10,.532],[3.30,.488],[3.45,.446],[3.558,.396]]);
const NOSE=along([[0,.135],[.03,.240],[.10,.335],[.25,.412],[.50,.474],[.75,.545],[.92,.612],[1.02,.652],[1.30,.668]]);
const LID=along([[0,.115],[.03,.215],[.10,.305],[.25,.372],[.50,.415],[.75,.455],[LIDEND,.500]]);
const plan=along([[2.00,0],[2.40,.026],[2.70,.078],[2.90,.128],[3.12,.200]]);
// The hole for the engine: its front edge, half width.
const HOLE=[.330,.222],gap=d=>{const t=unit((d-HOLE[0])/.130);return HOLE[1]*Math.sqrt(1-(1-t)**2);};
// Each wing: the line over its crown [station, height] from the bumper back, the edge of its opening from the same
// end, and how far out it stands.
const WING=[[[.030,.262],[.008,.340],[.012,.460],[.050,.580],[.125,.690],[.268,.790],[.480,.842],[.690,.810],[.877,.670],[.985,.470],[1.054,.232]],
 [[3.505,.500],[3.545,.560],[3.552,.640],[3.490,.735],[3.375,.850],[3.253,.945],[3.10,1.030],[2.93,1.080],[2.766,1.092],[2.60,1.040],[2.480,.925],[2.395,.740],[2.345,.540],[2.322,.356]]];
const OPEN=[[[.120,.258],[.185,.330],[.225,.460],[.290,.550],[.400,.610],[.518,.628],[.640,.608],[.750,.540],[.822,.430],[.850,.330],[.858,.232]],
 [[3.445,.508],[3.405,.555],[3.350,.625],[3.290,.690],[3.200,.752],[3.090,.796],[2.970,.818],[2.850,.812],[2.735,.775],[2.630,.705],[2.550,.605],[2.500,.490],[2.482,.420],[2.476,.356]]];
const WIDE=[along([[0,.580],[.04,.655],[.12,.720],[.25,.768],[.50,.796],[1.10,.780]]),along([[2.30,.772],[2.60,.798],[3.10,.798],[3.32,.770],[3.45,.715],[3.555,.640]])];
// The engine lid, seen from behind: [x, height] down one side.
const HATCH=[[0,1.062],[.130,1.056],[.260,1.034],[.365,.994],[.405,.962],[.398,.890],[.372,.790],[.330,.680],[.285,.610],[.250,.580],[0,.580]];

// (ahead of the screen the shared body lies low under panels of this car's own)
const skinAt=(d,x)=>{
 const w=CORE(d);x=Math.min(x,w-.05);
 if(d<1.9)return mix(mix(.345,.560,smooth((d-.06)/.2)),FLAT,smooth((d-.985)/.030));
 const y=mix(FLAT,BACK(d+.50*x*x+.05*(x/w)**6),smooth((d-3.045+.100*(x/.43)**2)/.045));
 return mix(y,Math.min(y,FLAT),smooth((x-.425)/.050)*(1-smooth((d-3.05)/.14)));
};
const hoodAt=(d,x)=>Math.max(.300,BONNET(d-x*x*(.92+.10*smooth(d/.5))));
export const SHAPES19B={
 customvw:{
  front:.518,length:3.558,crown:-.013,fairing:.05,crisp:.014,ownDoors:true,eye:.73,
  well:.30,sill:.375,flare:[0,.5,.6],sidewall:[0,0],shoulder:[.050,.045],
  arches:[[.008,-.200,0,1],[.008,-.200,0,1]],
  body:[0,.20,.518,.80,.95,.982,.992,1.002,1.012,1.022,1.10,1.25,2.00,2.70,2.90,2.955,2.98,3.005,3.03,3.055,3.08,3.105,3.14,3.18,3.26,3.34,3.42,3.48,3.525,3.558].map(d=>[d,skinAt(d,0),skinAt(d,9),CORE(d)]),
  nose:[[.420,.040],[.500,.030]],
  tail:[[.490,.040],[.505,.020],[.525,.006],[.540,0]],
  sweep:[.010,.050],
  roof:[[1.13,1.255],[1.25,1.370],[1.39,1.448],[1.60,1.488],[1.93,0],[2.29,1.480],[2.57,1.432],[2.77,1.345],[2.935,1.250]],pull:.060,
  cabin:{a:.990,b:1.370,c:2.250,d:3.105,heel:.885,plan,base:.648,cover:.430,roof:.530,door:1.930,quarter:2.675,crown:.090,round:.080,blend:.24,margin:[.850,.600],trim:.014,drop:.340,low:.130,header:.075,pillarless:true,closed:true,pull:[.110,.060,-.010,-.090]},
  seat:1.880,trimming:['#c4c1ba','#5c5a57',true],cuts:[[0,.5,1],[0,.20,.46,.74,1]],columns:16,fan:2,
  bonnet:(d,x)=>skinAt(d,x),
  sideWidth(d,y,{w}){return w-.012+.024*Math.exp(-(((y-.68)/.28)**2))-.014*smooth((y-.95)/.10);},
  hem:d=>d<.30?.300:d<.96?.340:.378+.110*smooth((d-3.05)/.30),floor:d=>d<.30?.305:d<.96?.345:.382+.110*smooth((d-3.05)/.30),
 },
};
export const WHEELS19B={
 // five broad plated spokes in a plated rim
 customvw:{count:5,width:.0420,lip:.020,twist:0,caliper:'#33363a',dish:.018,polished:true,bright:true,hub:true,taper:[.80,.95,1.20,1.50],cap:'#d9dcdf'},
};

export function features19b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,steel,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const tools=clubTools(kit),{dense}=forms26(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),film=C(.46,.05,.25),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.016,.017,.019],clear=[.80,.81,.82],chrome=[steel,CHROME],bright=[[.76,.76,.77],C(.17,.90,.45)],silver=[[.52,.53,.55],C(.30,.72,.35)],lampRed=[.62,.05,.012],white=[.83,.83,.82],WHITE=C(.17,.03,.88);
 return {
 customvw(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,rear,side,screen,pane,dz,line:draw,twin,blob}=ctx,{rod,box,drum}=tools.shop(ctx),face=facing(g,grid),shut=tint(paint,.15);
  const at=(x,y,d)=>[x,y,dz(d)],n1=close?(hero?28:12):hi?7:5,F=[0,0,-1],O=[1,0,0],U=[0,1,0],D=[0,-1,0];
  // ================= the bonnet: it tips forward about the foot of the nose =================
  const lift=(x,d,l=0)=>{const e=.004,p=hoodAt(d,x),s=(hoodAt(d+e,x)-hoodAt(d-e,x))/(2*e),t=(hoodAt(d,x+e)-hoodAt(d,Math.max(0,x-e)))/(x<e?e+x:2*e)*(x<e?0:1),k=Math.hypot(1,s,t);return at(x-t/k*l,p+l/k,d-s/k*l);};
  const nd=close?(hero?22:10):hi?7:3,front=range(nd,t=>mix(.004,HOLE[0],t**1.5)),after=range(close?(hero?26:10):hi?6:4,t=>mix(HOLE[0],LIDEND,t**1.4)),na=close?(hero?16:8):hi?4:3;
  // Two pressed ribs that run from the hole down into the nose, and a rolled rim round the hole.
  const press=(x,d)=>.009*Math.exp(-(((x-mix(.030,.135,smooth(d/.42)))/.016)**2))*smooth((d-.030)/.06)*(1-smooth((d-.52)/.12))+.006*Math.exp(-(((x-LID(d)*.86)/.022)**2))*smooth((d-.05)/.1);
  const sheet=(l,c,m,n)=>twin(()=>{
   face(front.map(d=>range(na,t=>{const x=LID(d)*t;return lift(x,d,l+(hi&&l>=0?press(x,d):0));})),c,m,n);
   face(after.map(d=>range(na,t=>{const x=mix(gap(d),LID(d),t);return lift(x,d,l+(hi&&l>=0?press(x,d):0));})),c,m,n);
  });
  sheet(0,paint,PAINT,[0,1,-.6]);
  if(hi){
   sheet(-.016,tint(paint,.45),PAINT,[0,-1,.6]);
   const m=close?(hero?22:12):6;
   twin(()=>{g.tube(range(m,t=>{const d=mix(HOLE[0],LIDEND,t**1.6);return lift(gap(d),d,-.004);}),.0110,.0110,{sides:close?7:4,c:paint,m:PAINT});
    // its outer edge, the stiffeners under it, the catch at the back
    face([0,-.016].map(l=>[...front,...after.slice(1)].map(d=>lift(LID(d),d,l))),paint,PAINT,O);
    if(close){g.tube(range(hero?14:6,t=>lift(mix(LID(.12),LID(.93),t)-.045,mix(.14,.93,t),-.030)),.014,.014,{sides:6,c:paint,m:PAINT});g.tube(range(6,t=>lift(mix(0,LID(.23)-.05,t),mix(.270,.215,t*t),-.030)),.014,.014,{sides:6,c:paint,m:PAINT});
     for(const d of [.32,.55,.78])drum([LID(d)-.045,hoodAt(d,LID(d)-.045)-.040,d],'y',[[.0005,-.012],[.013,-.010],[.013,.012]],...bright,8);}});
   if(close){g.tube([[.395,.002],[.412,.016],[.460,.021],[.506,.016],[.524,.002]].map(([y,l])=>{let a=-.02,b=.3;for(let k=0;k<18;k++){const q=(a+b)/2;if(hoodAt(q,0)<y)a=q;else b=q;}return lift(0,a,l);}),.010,.010,{sides:8,c:steel,m:CHROME,up:[1,0,0]});}
  }
  ctx.frame=g.i.length;
  // ================= what stays =================
  twin(()=>{
   // ---- the wings, white: a crown that rolls over into the side round the opening ----
   for(const k of [0,1]){
    const n=hero?44:close?16:hi?8:5,p=WING[k],q=OPEN[k],X=along(p.map((v,i)=>[i,v[0]])),Y=along(p.map((v,i)=>[i,v[1]])),A=along(q.map((v,i)=>[i,v[0]])),V=along(q.map((v,i)=>[i,v[1]])),m=p.length-1,r=q.length-1;
    const rows=range(n,t=>{
     const i=t*m,d=X(i),y=Y(i),e=.03,dd=X(Math.min(m,i+e))-X(Math.max(0,i-e)),dy=Y(Math.min(m,i+e))-Y(Math.max(0,i-e)),l=Math.hypot(dd,dy)||1,s=k?-1:1,nz=-dy/l*s,ny=dd/l*s;
     const xo=WIDE[k](d)-.045*(1-smooth(t/.09)),xi=k?CORE(d)-.045-.13*smooth((d-3.20)/.2):Math.max(.02,(d<.30?LID(Math.max(0,d))+.004:NOSE(d)-.030)),low=k?0:-.030*smooth((d-.12)/.2),curl=mix(.50,1,smooth(t/.10));
     const pts=[[0,low-.004],[.20,low*.3],[.42,0],[.62,-.004],[.78,-.020],[.90,-.052],[.97,-.092],[1,-.140]].filter((_,j)=>hi||j%2===0||j===7).map(([u,o])=>at(mix(xi,xo,u),y+ny*o*curl,d+nz*o*curl)),z=pts.at(-1),d2=A(t*r),y2=V(t*r);
     // (its inner edge comes down to the panel beside the bonnet)
     if(!k){const h=Math.min(0,hoodAt(Math.max(.004,d),xi)-.012-pts[0][1]);pts[0][1]+=h;if(hi)pts[1][1]+=h*.30;}
     return [...pts,...[.35,.70,1].filter((_,j)=>hi||j===2).map(v=>at(xo+.008*Math.sin(v*Math.PI)-.004*v,mix(z[1],y2,v),mix(z[2]-dz(0),d2,v))),at(xo-.026,y2+.004,d2),at(xo-.030,y2+.012,d2)];
    });
    grid(g,rows,white,WHITE,k===1);
    if(!far)grid(g,rows.map(v=>{const w=v.at(-1);return [w,[k?.44:.36,w[1]+.01,w[2]]];}),black,rubber,k===0);
   }
   // ---- the nose between wing and bonnet, the scuttle behind it, the skirt under it ----
   {const N=[...front.filter((_,i)=>i%2===0),...after.filter((_,i)=>i%2===0||i===after.length-1)].filter((d,i,a)=>!i||d>a[i-1]),E=d=>NOSE(d);
    face(N.map(d=>{const w=E(d),x0=LID(d)-.012;return [[x0,-.010],[LID(d)+.006,0],[mix(LID(d),w,.6),0],[w-.018,-.012],[w,-.060],[w+.004,-.30]].map(([x,o])=>at(x,Math.max(.27,hoodAt(d,Math.min(x,w-.01))+o),d));}),paint,PAINT,[.4,1,0]);
    // (behind the bonnet: up to the foot of the screen, and down the sides to the doors)
    const R=[LIDEND+.006,1.03,1.10,1.20,1.34],q=d=>Math.min(1,(d-LIDEND)/.10);
    face(R.map(d=>[0,.16,.32,LID(LIDEND),.58,E(d)-.040,E(d)-.012,E(d)+.002].map((x,i)=>at(x,hoodAt(d,Math.min(x,.55))-(i>6?.050:i>5?.016:0),d))),paint,PAINT,U);
    face([.90,.96,1.03,1.10,1.20].map(d=>[0,.33,.66,1].map(t=>{const w=E(d);return at(w+.002+.010*Math.sin(t*Math.PI),mix(hoodAt(d,.55)-.050,.390,t),d);})),paint,PAINT,O);
   }
   // white apron from wing to wing, a seam to each side of the bonnet's tip
   face([[.392,.020],[.384,-.004],[.360,-.014],[.310,-.014],[.268,.004],[.258,.090]].map(([y,d],i)=>[0,.10,.22,.36,.50,.590].map(x=>at(x,y+(i<3?.050*(x/.50)**2:0),d+.045*(x/.55)**4))),white,WHITE,F);
   if(close)draw((x,y,l)=>at(x,y,-.0135+.0007-l),[[.215,.275],[.205,.375]],.0040,[.05,.05,.05],seal,.004);
   // ---- the bay ----
   if(hi){
    const bay=[[.045,.395],[.20,.470],[.50,.485],[.75,.520],[.965,.580]];
    face(bay.map(([d,x])=>[[x,-.020],[x-.035,-.06],[x-.045,-.30]].map(([a,o])=>at(Math.min(a,NOSE(d)-.02),Math.max(.34,hoodAt(d,Math.min(a,NOSE(d)-.03))+o),d))),tint(paint,.5),PAINT,[-1,.4,0]);
    face([.05,.50,.965].map(d=>[0,.45].map(x=>at(x,.345,d))),ink,satin,U);
    face([1.030,.70,.345].map(y=>[0,.30,.56].map(x=>at(x,Math.min(y,hoodAt(LIDEND,x)-.012),.966))),tint(paint,.5),PAINT,F);
    face([.48,.345].map(y=>[0,.15,.29].map(x=>at(x,y,.110+.60*x*x))),tint(paint,.5),PAINT,[0,0,1]);
    if(close){
     // rails, turrets, the battery and a tank, hoses
     g.loft([[.10,.09],[.12,.10],[.95,.10]].map(([d,w])=>({x:.330,z:dz(d),w,bot:.350,top:.440,e:5})),{seg:10,sub:1,c:ink,m:gloss});
     drum([.440,.740,.560],'y',[[.095,-.32],[.090,-.02],[.070,.010],[.026,.014],[.020,.040],[.0005,.044]],...bright,hero?20:12);
    }
   }
   // ---- lamps: round clear lenses in bright rings, let into the crowns of the wings ----
   {const o=[.545,.610,.048],prof=far?[[.0005,-.040],[.105,-.02],[.112,.08]]:[[.112,-.006],[.120,.020],[.114,.080],[.094,.160],[.060,.240]];
    drum(o,'z',prof,far?clear:white,far?LENS:WHITE,n1);
    if(!far){drum(o,'z',[[.098,-.016],[.109,-.026],[.119,-.016],[.117,-.002]],...chrome,n1);drum(o,'z',[[.0005,-.050],[.050,-.045],[.084,-.034],[.101,-.016]],clear,LENS,n1);}
    if(close){drum(o,'z',[[.030,-.052],[.026,-.056],[.0005,-.058]],...bright,14);if(hero)for(const x of [-.066,-.033,0,.033,.066]){const h=Math.sqrt(.092**2-x*x);grid(g,[-1,-.5,0,.5,1].map(v=>[-.0022,.0022].map(w=>{const y=v*h,r=Math.min(1,Math.hypot(x,y)/.101);return at(o[0]+x+w,o[1]+y,o[2]-.051+.034*r**2.4);})),[.50,.51,.53],enamel);}}}
   // ---- tail lamps on the rear wings ----
   {const o=[.600,.790,3.380];drum(o,'z',far?[[.055,-.04],[.050,.05],[.0005,.065]]:[[.030,-.100],[.054,-.030],[.062,.030],[.061,.048],[.056,.056],[.048,.052]],far?lampRed:white,far?LIGHT:WHITE,n1);
    if(!far){drum(o,'z',[[.050,.050],[.052,.060],[.046,.064],[.042,.054]],...chrome,n1);drum(o,'z',[[.044,.056],[.030,.070],[.0005,.076]],lampRed,LIGHT,n1);}}
   // ---- under the sills: a plated tray, four short pipes that join one behind the front wheel ----
   if(!far){
    face([1.04,2.36].map(d=>[[.640,.376],[.646,.330],[.600,.318],[.40,.318]].map(([x,y])=>at(x,y,d))),...silver,[1,-.5,0]);
    rod([[.655,.318,1.560],[.660,.312,2.300],[.650,.318,2.420]],.034,...bright,hero?14:close?8:5);
    drum([.650,.318,2.420],'z',[[.034,-.02],[.034,.010],[.028,.010],[.028,-.02]],...bright,hero?14:close?8:5);
    if(hi)for(let j=0;j<4;j++){const d=1.110+j*.120;rod([[.480,.420,d-.02],[.620,.385,d],[.668,.330,d+.050],[.660,.315,d+.150]],.0260,...bright,hero?12:close?7:4);if(close)drum([.655,.318,d+.120],'z',[[.027,-.008],[.036,-.006],[.036,.006],[.027,.008]],...bright,12);}
   }
  });
  if(far)twin(()=>face([1.0,2.35].map(d=>[.40,.65].map(x=>at(x,.36,d))),ink,satin,D));
  // ---- the engine: block, blower, a scoop with three round mouths ----
  blownV8(kit,ctx,tools,{D:.610,Y:.985});
  {const form=(rows,c,m,e=4,caps)=>g.loft(rows.map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e})),{seg:far?8:hero?30:close?16:8,sub:1,c,m,...(caps?{caps}:{})});
   form([[.440,.190,1.130,1.192],[.455,.230,1.128,1.200],[.780,.230,1.128,1.200],[.795,.190,1.130,1.192]],...bright,5);
   if(hi)for(let j=0;j<(close?7:4);j++)box(0,1.164,.475+j*(close?.0475:.095),.246,.060,.012,...bright);
   form([[.352,.400,1.215,1.375],[.340,.424,1.200,1.390],[.352,.434,1.196,1.394],[.420,.410,1.198,1.394],[.560,.330,1.196,1.386],[.800,.280,1.198,1.352],[.830,.250,1.210,1.330]],...bright,4.6,[!hi,true]);
   if(hi){const o=[-.134,0,.134],Rr=.060;
    // the face of the scoop with its three mouths, a butterfly in each
    for(const x of o){const n=hero?26:close?13:6,sq=range(n,t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a),k=1/Math.max(Math.abs(c),Math.abs(s));return [x+c*k*.067,1.295+Math.max(-1,Math.min(1,s*k))*.078];}),ci=r=>range(n,t=>{const a=t*2*Math.PI;return [x+r*Math.cos(a),1.295+r*Math.sin(a)];});
     face([sq.map(([u,v])=>at(u,v,.350)),ci(Rr+.006).map(([u,v])=>at(u,v,.346)),ci(Rr+.003).map(([u,v])=>at(u,v,.336)),ci(Rr-.004).map(([u,v])=>at(u,v,.340)),ci(Rr-.006).map(([u,v])=>at(u,v,.420))],...bright,F);
     drum([x,1.295,.418],'z',[[Rr-.005,0],[.0005,.001]],deep,grille,n);
     if(close){box(x,1.295,.372,.112,.010,.010,...bright);drum([x,1.295,.372],'x',[[.0005,-.012],[.012,-.010],[.012,.010],[.0005,.012]],...bright,8);}}
    if(close){for(const x of [-.10,-.05,0,.05,.10])box(x,1.384-.0,.560,.010,.014,.230,...bright);twin(()=>rod([[.180,1.372,.440],[.210,1.200,.800],[.130,1.110,.880]],.0065,...bright,6));}}
  }
  if(hi){
   box(0,.480,.600,.26,.28,.52,ink,gloss);
   // the cooler in the nose, its fan, hoses
   g.loft([[.150,.40],[.162,.44],[.215,.44],[.227,.40]].map(([d,w])=>({x:0,z:dz(d),w,bot:.380,top:.640,e:7})),{seg:close?16:8,sub:1,c:steel,m:CHROME});face([.392,.628].map(y=>[-.205,.205].map(x=>at(x,y,.2290))),deep,grille,[0,0,1]);
   if(close){drum([0,.640,.188],'y',[[.030,-.01],[.030,.014],[.0005,.020]],...bright,14);
    for(let j=0;j<6;j++){const a=j*Math.PI/3;grid(g,[.03,.10].map(r=>[-.3,.3].map(t=>at(r*Math.cos(a+t),.500+r*Math.sin(a+t),.245+t*.03))),...silver,false);grid(g,[.03,.10].map(r=>[-.3,.3].map(t=>at(r*Math.cos(a+t),.500+r*Math.sin(a+t),.246+t*.03))),...silver,true);}drum([0,.500,.250],'z',[[.0005,-.02],[.034,-.018],[.034,.02],[.0005,.022]],...bright,12);
    rod([[-.120,.610,.220],[-.150,.700,.300],[-.110,.820,.380]],.022,ink,rubber,8);rod([[.140,.420,.220],[.190,.430,.330],[.120,.560,.370]],.022,ink,rubber,8);
    // a pair of round lamps that hang on the drive ahead of the blower
    for(const [x,y,r] of [[-.150,.900,.056],[.150,.860,.046]]){drum([x,y,.330],'z',[[r*.94,-.010],[r,-.016],[r*1.04,-.006],[r*.9,.040],[.0005,.072]],...bright,hero?22:12);drum([x,y,.330],'z',[[.0005,-.022],[r*.6,-.018],[r*.95,-.008]],...silver,hero?20:12);}
   }
   if(hero)twin(()=>{for(let j=0;j<4;j++){const d=.415+j*.128;rod([[.330,.850,d],[.390,.800,d+.01],[.400,.600,d+.04],[.360,.440,d+.10]],.021,...bright,9);}rod([[.10,1.02,.93],[.20,.99,.95],[.30,.80,.95]],.010,ink,rubber,6);});
  }
  // ---- the back ----
  const find=(f,y,a,b)=>{for(let k=0;k<18;k++){const m=(a+b)/2;if((f(m)-y)*(f(b)-y)>0)b=m;else a=m;}return (a+b)/2;};
  const skin=(f,y,x,a,b,l)=>{const d=find(q=>f(q,x),y,a,b),e=.004,s=(f(d+e,x)-f(d-e,x))/(2*e),t=(f(d,x+e)-f(d,x-e))/(2*e),k=Math.hypot(1,s,t);return at(x-t/k*l,y+l/k,d-s/k*l);};
  const tail=(x,y,l=0)=>y<.572?rear(x,y,l):skin(skinAt,y,x,3.105-.100*(x/.43)**2,3.557,l);
  const back=(x,y,l=0)=>{let t=0,u=0,p=[0,0,0];for(let k=0;k<8;k++){t=find(q=>screen(2,q,u)[1],y,0,1);p=screen(2,t,1);u=x/p[0];}p=screen(2,t,u);const q=screen(2,Math.min(1,t+.02),u),r=screen(2,Math.max(0,t-.02),u),dy=q[1]-r[1],dd=q[2]-r[2],k=Math.hypot(dy,dd);return [x,p[1]+dd/k*l,p[2]-dy/k*l];};
  twin(()=>{
   if(far)return;
   // ---- side: a thin bright strip, shuts, handle ----
   if(hi){const f=[[1.010,.992],[1.50,.990],[2.00,.990],[2.55,.984],[2.72,.976]];grid(g,(close?dense(f,.10):f).map(([d,y])=>[[-.007,.001],[-.004,.008],[.004,.008],[.007,.001]].map(([v,l])=>side(d,y+v,l))),paint,PAINT,true);}
   const door=[[1.110,1.004],[1.110,.60],[1.112,.420],[1.140,.396],[1.880,.396],[1.905,.420],[1.912,.60],[1.912,1.004]];
   draw(side,close?dense(door,.10):door,.0050,shut,seal,.003);
   if(close){const y=.900;for(const v of [.520,.850])drum(side(1.098,v,.008).map((q,k)=>k===2?1.098:q),'y',[[.0005,-.034],[.011,-.032],[.011,.032],[.0005,.034]],paint,PAINT,8);
    blob(side,[[1.775,y-.010,y+.010],[1.795,y-.014,y+.014],[1.840,y-.014,y+.014],[1.858,y-.010,y+.010]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});rod([[1.840,y],[1.800,y],[1.715,y-.002]].map(([d,v])=>{const p=side(d,v,.034);return [p[0],p[1],d];}),.0085,...chrome,8);rod([side(1.840,y,0),side(1.840,y,.034)].map(p=>[p[0],p[1],1.840]),.009,...chrome,8);}
   // the two panes of a side, each in a rolled frame; the rear one runs to a point
   if(hi){const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];},low=FLAT+.004;
    const pane2=(ps,rx,far1=.130)=>{const n=ps.length,q=[];ps.forEach((p,i)=>{const a=ps[(i+n-1)%n],b=ps[(i+1)%n],cut=o=>{const l=Math.hypot(o[0]-p[0],o[1]-p[1]),k=Math.min(.45,p[2]/l);return [mix(p[0],o[0],k),mix(p[1],o[1],k)];},[u,v]=[cut(a),cut(b)];q.push(...range(close?5:1,t=>[(1-t)**2*u[0]+2*t*(1-t)*p[0]+t*t*v[0],(1-t)**2*u[1]+2*t*(1-t)*p[1]+t*t*v[1]]));});q.push(q[0]);
     const m=[q.reduce((s,p)=>s+p[0],0)/q.length,q.reduce((s,p)=>s+p[1],0)/q.length],hw=(Math.max(...q.map(p=>p[0]))-Math.min(...q.map(p=>p[0])))/2,hh=(Math.max(...q.map(p=>p[1]))-Math.min(...q.map(p=>p[1])))/2,out=([d,y],k)=>[d+(d-m[0])/hw*k,y+(y-m[1])/hh*k],lim=([d,y])=>{d=Math.min(rx[1],Math.max(rx[0],d));return [d,Math.min(ctx.rail(d)[1]-.001,Math.max(low-.02,y))];};
     grid(g,q.map(p=>(close?[[0,.001],[.004,.009],[.012,.012],[.022,.009],[.060,.0085],[far1,.009]]:[[0,.004],[far1,.009]]).map(([k,l])=>P(...lim(out(p,k)),l))),paint,PAINT,false);};
    pane2([[1.185,1.078,.03],[1.880,1.078,.05],[1.880,1.418,.08],[1.400,1.404,.14]],[1.080,1.931]);
    pane2([[1.972,1.082,.04],[2.480,1.094,.10],[2.600,1.170,.09],[2.380,1.350,.16],[1.972,1.416,.05]],[1.931,2.690],.260);
    if(close)draw((d,y,l)=>P(d,y,.0105),[[1.912,1.040],[1.912,ctx.rail(1.912)[1]-.020]],.0045,shut,seal,0);}
   // ---- a rounded window in the back, its rolled rim; louvres under it ----
   {const N=hero?26:close?16:9,cy=1.318,q=range(N,t=>{const a=t*Math.PI-Math.PI/2,c=Math.cos(a),s=Math.sin(a);return [.305*Math.abs(c)**.60,cy+.082*Math.sign(s)*Math.abs(s)**.60];}),K=(k,l)=>q.map(([x,y])=>back(Math.max(0,x*k),cy+(y-cy)*k,l));
    face([K(.02,.004),K(.55,.004),K(.97,.004)],[.018,.022,.028],kit.C(.10,.05,.7),[0,.5,1]);
    face([[1.13,0],[1.09,.009],[1.02,.010],[.96,.004]].map(([k,l])=>q.map(([x,y])=>back(x*(1+(k-1)*.45),cy+(y-cy)*(1+(k-1)*1.5),l))),paint,PAINT,[0,.5,1]);}
   if(hi)for(let j=0;j<(close?(hero?11:8):4);j++){const x=close?.018+j*.030:.04+j*.082;grid(g,[1.196,1.180,1.140,1.120].map((y,i)=>[[-.0105,0],[-.004,i&&i<3?.009:.001],[.006,i&&i<3?.009:.001],[.0085,0]].map(([u,l])=>back(x+u,y,l+.0015))),paint,PAINT,false);if(close)grid(g,[1.186,1.130].map(y=>[.0085,.0135].map(u=>back(x+u,y,.0025))),deep,seal,false);}
   // the line where roof and tail meet, the lid of the boot
   if(hi)grid(g,range(close?14:6,t=>{const x=.425*t,d=3.095-.095*(x/.43)**2,y=BACK(3.095)+.006;return [[-.010,.004],[-.004,.010],[.006,.009],[.014,-.004]].map(([u,l])=>at(x,mix(y,skinAt(3.115-.095*(x/.43)**2,x),unit((u+.010)/.024))+l,d+u*1.2));}),paint,PAINT,true);
   draw(tail,close?dense(HATCH,.06):HATCH,.0065,shut,seal,.004);
   // two plated tail pipes
   drum([.180,.385,3.565],'z',[[.030,-.30],[.030,0],[.024,0],[.024,-.05]],...bright,close?14:7);if(close)drum([.180,.385,3.565],'z',[[.025,-.03],[.0005,-.031]],deep,grille,10);
  });
  if(!far){
   {const Q=[[-.026,.862],[.026,.862],[.034,.850],[.058,.746],[.052,.730],[-.052,.730],[-.058,.746],[-.034,.850]],my=.796,q=[...Q,Q[0]];
    grid(g,[[1.10,.000],[1.0,.026],[.84,.034],[.70,.030],[.64,.012]].map(([k,l])=>q.map(([x,y])=>tail(x*k,my+(y-my)*k,l))),paint,PAINT,false);
    grid(g,[.64,.02].map(k=>q.map(([x,y])=>tail(x*k,my+(y-my)*k,.012))),shut,PAINT,false);}
   if(hi){const p=tail(0,.640,.010);g.lathe(p,[[.008,-.012],[.008,.010],[.015,.014],[.015,.024],[.0005,.028]],{axis:'z',segs:12,c:steel,m:CHROME});}
   // the skirt below the tail
   grid(g,range(close?18:6,t=>{const x=mix(-.44,.44,t);return [[.570,3.500],[.530,3.543],[.480,3.552],[.425,3.530],[.405,3.480]].map(([y,d])=>at(x,mix(y,.560,.92*Math.abs(x/.44)**2.4),d-.080*Math.abs(x/.44)**3));}),paint,PAINT,true);
   // ---- the sunroof: a smoked panel in a thin frame let into the roof ----
   {const P=(t,u,l)=>{const p=screen(1,t,u),q=screen(1,Math.min(1,t+.02),u),r=screen(1,Math.max(0,t-.02),u),dy=q[1]-r[1],dd=q[2]-r[2],k=Math.hypot(dy,dd);return [p[0],p[1]+dd/k*l,p[2]-dy/k*l];},n=close?5:2,box4=[-.62,.62,.080,.560],r=(o,l)=>{const p=rounded([box4[0]-o,box4[1]+o,box4[2]-o*.8,box4[3]+o*.8],.07+o,n);return [...p,p[0]].map(([u,t])=>P(t,u,l));};
    face(range(close?(hero?14:8):5,v=>{const t=mix(box4[2],box4[3],v),e=Math.min(t-box4[2],box4[3]-t),w=.62-.07*(1-Math.sqrt(1-(1-Math.min(1,e/.07))**2));return range(close?(hero?14:8):5,q=>P(t,mix(-w,w,q),.007));}),[.020,.024,.030],kit.C(.08,.06,.85),U);
    if(hi)face([r(.050,.001),r(.040,.012),r(.010,.013),r(-.004,.006)],paint,PAINT,U);}
  }
  // a thin red line in the wall of every tyre
  if(hi)for(const k of [0,1]){const w=k?G.rR:G.rF;hoop(ctx,k,[[w*.835,.0005],[w*.840,.0032],[w*.880,.0032],[w*.885,.0005]],[.72,.030,.020],enamel);}
  if(!hi)return;
  // mirrors, spindles of the wipers
  twin(()=>{if(close)rod([[.600,1.045,1.030],[.660,1.110,1.020],[.715,1.140,1.025]],.006,...chrome,6);drum([.730,1.150,1.035],'z',[[.0005,-.022],[.030,-.016],[.042,0],[.042,.010]],...chrome,close?16:9);drum([.730,1.150,1.035],'z',[[.040,.008],[.0005,.0082]],[.5,.52,.55],kit.C(.05,1,.9),close?16:9);});
 },
 };
}

export function openers19b(kit,{carve}){
 return {
 // The bonnet tips forward round the engine, about the foot of the nose.
 customvw(ctx,parts){
  carve(ctx,[{pick:(c,t)=>t>=parts.features&&t<ctx.frame,hinge:[10,0,.345,.030]}],kit);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES19B,wheels:WHEELS19B,features:features19b,openers:openers19b};
