// A tall off-roader among the 2024 Red Line Club releases, in the form of road26.js: a square body on portal
// axles under a roof rack. From the maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.27,.36,.46,.57,.68,.79,.90,1],[0,.10,.24,.44,.66,.84,1]];
const BELT=1.462;

export const SHAPES24C={
 // Upright panes, flat sides with a rubbing strip, wings a step below the bonnet; everything high off the road.
 g63:{
  front:.670,length:4.420,crown:-.176,columns:12,fairing:.07,crisp:.010,ownDoors:true,eye:.20,
  shoulder:[.040,.036],sill:.640,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.480,.130,0,1],[.480,.130,0,1]],
  body:[[0,1.392,1.378,.806],[.04,1.420,1.402,.838],[.14,1.434,1.414,.866],[.60,1.460,1.434,.880],[1.15,1.484,1.460,.885],[1.40,1.488,1.466,.886],[4.20,1.488,1.466,.886],[4.36,1.480,1.460,.880],[4.420,1.468,1.448,.866]],
  nose:[[.690,.060],[.730,.018],[.800,0],[.950,0],[.980,.030],[1.000,.052],[1.200,.058],[1.375,.066]],
  tail:[[.700,.040],[.760,.008],[.820,0],[.940,0],[.965,.040],[1.000,.056],[1.440,.062]],
  sweep:[.045,.020],
  roof:[[1.300,1.606],[1.400,1.784],[1.480,1.914],[1.545,1.990],[1.640,2.030],[1.80,2.046],[2.60,0],[3.90,2.050],[4.080,2.044],[4.160,2.016],[4.215,1.930],[4.290,1.700]],pull:.028,
  cabin:{a:1.215,b:1.600,c:4.140,d:4.360,base:.836,roof:.768,door:2.320,quarter:4.120,closed:true,crown:.030,round:.036,blend:.10,margin:[.930,.90],trim:.012,drop:.030,header:.082,pillarless:true,frit:1.480,pull:[.070,.045,-.010,-.010]},
  seat:2.020,trimming:['#a24a18','#6a2c0c',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   const lid=smooth((d-.075)/.05)*(1-smooth((d-1.12)/.06));
   return yc+(yh-yc)*f*f+lid*(.010*(1-smooth((x-.600)/.030))+.022*(1-smooth((x-mix(.250,.400,unit(d)))/.110))*smooth((d-.10)/.30));
  },
  sideWidth(d,y,{w,t}){return w-.004+.004*Math.sin(Math.PI*Math.min(1,t*1.1))-.010*smooth((.86-y)/.20);},
  hem:(d,open)=>Math.max(open,mix(.760,0,smooth((d-.10)/.10)),mix(0,.760,smooth((d-4.20)/.10))),floor:()=>.650,
 },
};

export const WHEELS24C={
 // forked black spokes behind a ring of bolts
 g63:{matt:true,count:10,width:.0150,lip:.024,twist:.02,caliper:'#33363a',dish:.036,taper:[1.1,.85,1.1,1.9]},
};

const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);
// Points of the tail by (across, height), over the crease onto the upper half.
const tailOf=({rear,screen})=>(x,y,l=0)=>{
 if(y<=BELT-.012)return rear(x,y,l);
 let lo=0,hi=1;for(let k=0;k<16;k++){const m=(lo+hi)/2;if(screen(2,m,0)[1]>y)lo=m;else hi=m;}
 const w=screen(2,lo,1)[0],p=screen(2,lo,Math.min(1,Math.abs(x)/w));return [x,p[1]+l*.30,p[2]+l*.95];
};

export function features24c(kit){
 const {C,LIGHT,LENS,CHROME,METAL,RUBBER,GLASS,black,dark,grey,steel,red,rubber,enamel,grille,seal,smoke,tyre,range,tint,grid}=kit;
 const {letters,spin,turned,shop,stud}=clubTools(kit),{dense}=forms26(kit),{tag,turning,block}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),resin=C(.52,.05,.25),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.020,.021,.024],clear=[.78,.80,.82],silver=C(.30,.80,.20),chrome=[steel,CHROME],lampRed=[.52,.012,.014];
 return {
 g63(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,line,twin,blob,prow,stern,pane}=ctx,{rod,box,drum,lamp}=shop(ctx),back=tailOf(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),axles=[S.front,S.front+G.WB],top=d=>ctx.rail(d)[1]-.012;
  const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};
  const form=(x,rows,c,m,e=5)=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:close?(hero?18:12):7,sub:close?2:1,c,m});
  twin(()=>{
   // Grille of upright bars in a bright frame, round lamps with a cross-cut light inside.
   blob(prow,[[-.02,1.080,1.352],[.420,1.080,1.352],[.448,1.092,1.340]],deep,grille,.004,{n:14,across:4,r0:0,r1:.030,rim:[.013,...chrome,.014]});
   for(let j=0;j<(close?6:3);j++){const x=close?.036+j*.074:.07+j*.15,w=close?.0105:.018;grid(g,range(close?4:1,t=>{const y=mix(1.096,1.338,t);return [[-w,.006],[-w*.7,.034],[w*.7,.034],[w,.006]].map(([o,l])=>front(x+o,y,l));}),steel,CHROME,true);}
   {const p=front(.666,1.232),z=p[2]-dz(0);if(!hi)grid(g,range(8,t=>[1,.001].map(q=>front(.666+.09*q*Math.cos(t*2*Math.PI),1.232+.09*q*Math.sin(t*2*Math.PI),.012))),clear,LENS);
    else{lamp([.666,1.232,z-.004],[.02,0,-1],.096,{ring:ink,ringM:gloss,c:[.09,.10,.11],out:.018,bucket:.03});
     const at=turned([.666,1.232,p[2]-.012],[.02,0,-1]);spin(g,at,[[.094,.008],[.090,.017],[.076,.018],[.073,.010]],close?32:14,[.86,.88,.90],LENS);if(hi)spin(g,at,[[.034,.016],[.026,.023],[.0005,.025]],close?14:8,[.80,.83,.86],LENS);
     if(close)for(const s of [-1,1])grid(g,range(4,t=>[.040,.050].map(r=>{const a=s*mix(.45,Math.PI-.45,t);return front(.666+r*1.05*Math.cos(a),1.232+r*Math.sin(a),.022);})),[.80,.83,.86],LENS,s>0);
     if(hero)for(const s of [-1,1])for(const x of [-.020,0,.020])line(front,[[.666+x,1.232+s*.054],[.666+x,1.232+s*.074]],.0050,[.50,.52,.54],satin,.018);}}
   // Bumper: painted, a gill in each corner, black posts, mesh in the middle.
   blob(prow,[[.520,.756,.904],[.800,.762,.900],[.905,.790,.890]],deep,grille,.003,{n:14,across:4,r0:.026,r1:.030,rim:[.011,paint,PAINT,.012]});
   if(hi)for(const y of [.794,.836,.876])line(prow,[[.540,y],[.880-(.876-y)*.2,y]],.0095,coal,resin,.014);
   if(hi)blob(prow,[[.402,.724,.946],[.478,.724,.946]],ink,resin,.012,{n:6,across:3,r0:.010,r1:.010,rim:[.008,ink,resin,.006]});
   blob(front,[[-.02,.742,.850],[.330,.742,.850],[.372,.756,.850]],deep,grille,.004,{n:10,across:3,r0:0,r1:.014,rim:[.008,paint,PAINT,.010]});
   if(hero)for(let j=0;j<11;j++)for(const s of [-1,1])line(front,[[.004+j*.034,.796-s*.046],[Math.min(.368,.004+j*.034+.034),.796+s*.046]],.0034,coal,satin,.008);
   form(.36,[[.060,.76,.655,.720],[.110,.80,.640,.728],[.420,.80,.630,.700]],ink,resin);
   if(far)return;
   // Indicators standing on the wings; bonnet's shut line, its cowl of slots and the grab strip.
   {const y=bonnet(.170,.770)[1];g.loft([[-.085,.25],[-.070,.70],[-.020,1],[.040,.92],[.110,.40],[.130,.12]].map(([v,k])=>({z:dz(.185+v),x:.772,w:.104*(.45+.55*k),top:y+.052*k,bot:y-.030,e:2.4})),{seg:close?14:7,sub:close?2:1,c:[.82,.80,.76],m:LENS});}
   line(bonnet,dense([[.070,0],[.070,.580],[.100,.612],[1.130,.624],[1.160,.590],[1.162,0]],.12),.0060,shut,seal,.004);
   blob((d,x,l)=>bonnet(d,x,l),[[1.035,-.02,.250],[1.120,-.02,.262]],ink,resin,.007,{n:5,across:8,r0:0,r1:0});
   if(hi)for(let j=0;j<(hero?9:5);j++){const x=.014+j*(hero?.029:.052);line(bonnet,[[1.046,x],[1.110,x+.004]],.0070,deep,seal,.010);}
   // Rubbing strip along the side; painted frames over the glass between the windows.
   for(const [a,b] of [[1.180,1.316],[1.330,2.300],[2.350,3.080],[3.170,4.330]])grid(g,range(close?4:1,t=>{const d=mix(a,b,t);return [[1.206,-.002],[1.210,.018],[1.246,.018],[1.250,-.002]].map(([y,l])=>side(d,y,l));}),ink,resin,true);
   const post=(a,b,l=.014)=>grid(g,range(close?4:2,t=>range(close?2:1,u=>P(mix(a,b,u),mix(1.480,top(mix(a,b,u)),t),l))),paint,PAINT);
   post(2.215,2.336);post(2.340,2.440);post(3.060,3.158);post(3.162,3.290);post(4.030,4.130,.010);
   grid(g,range(close?8:4,t=>[1.468,1.518].map(y=>P(mix(1.420,4.120,t),y,.014))),paint,PAINT,true);
   grid(g,range(close?8:4,t=>{const d=mix(1.640,4.120,t);return [top(d)-.062,top(d)].map(y=>P(d,y,.012));}),paint,PAINT,true);
   if(close)for(const [a,b] of [[2.452,3.048],[3.302,4.018]]){const y0=1.530,y1=top((a+b)/2)-.074,r=.030,q=[...range(3,t=>[a+r*(1-Math.sin(t*Math.PI/2)),y0+r*(1-Math.cos(t*Math.PI/2))])];
    g.tube([[a+r,y0],[b-r,y0],[b,y0+r],[b,y1-r],[b-r,y1],[a+r,y1],[a,y1-r],[a,y0+r],[a+r,y0]].map(([d,y])=>P(d,y,.016)),.011,.007,{sides:close?6:4,c:ink,m:satin});}
   // Doors: the front one square, the rear one cut back over the wheel; outside hinges, push-button handles.
   const door=[[1.316,1.450],[1.316,.790],[1.336,.770],[2.306,.770],[2.324,.790],[2.324,1.450]],rearDoor=[[2.342,1.450],[2.342,.790],[2.360,.770],[2.900,.770],[2.950,.800],[3.160,1.150],[3.166,1.450]];
   if(hi)for(const q of [door,rearDoor])line(side,close?dense(q,hero?.14:.28):q,.0058,shut,seal,.004);
   if(close)for(const d of [1.316,2.334])for(const y of [.960,1.370]){const p=side(d,y,.012);g.lathe([p[0],y,p[2]],[[.0005,-.044],[.014,-.044],[.014,.044],[.0005,.044]],{axis:'y',segs:close?10:6,c:paint,m:PAINT});}
   for(const d of [2.170,3.040]){blob(side,[[d-.080,1.196,1.248],[d+.020,1.196,1.248],[d+.046,1.204,1.240]],ink,satin,.024,{n:8,across:3,r0:.014,r1:.014});rod([[side(d+.030,1.222,.030)[0],1.222,d+.030],[side(d+.030,1.222,.052)[0],1.222,d+.030]],.017,paint,PAINT);}
   // Fuel door in the flank behind the rear door, vent strip on the wing.
   if(hi)line(side,[[3.420,1.300],[3.640,1.300],[3.660,1.320],[3.660,1.400],[3.640,1.420],[3.420,1.420],[3.400,1.400],[3.400,1.320],[3.420,1.300]],.0070,shut,seal,.004);
   // Mirrors on their arms.
   rod([[.850,1.500,1.500],[1.010,1.520,1.470]],.030,ink,resin);
   g.loft([[-.080,.35],[-.062,.78],[-.010,1],[.050,1],[.062,.92]].map(([v,k])=>({z:dz(1.450+v),x:1.050,w:.205*k,top:1.590+.092*k,bot:1.590-.092*k,e:4})),{seg:close?18:8,sub:close?2:1,c:ink,m:resin});
   if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[1.050+q*.082,1.590+k*.070,dz(1.514)])),[.42,.44,.46],CHROME);
   // Side steps.
   grid(g,range(hi?6:3,t=>{const d=mix(1.170,3.010,t);return [side(d,.690,-.004),side(d,.682,.040),side(d,.668,.096),side(d,.644,.100),side(d,.640,-.03)];}),ink,resin,true);
   if(hero)for(const y of [.020,.056])rod([[.886+y,.6855-(y-.02)*.30,1.24],[.886+y,.6855-(y-.02)*.30,2.94]],.0045,coal,satin);
  });
  // Wheel arches: square-cut, a painted edge on the panel, a deep black lip out over the tread.
  twin(()=>{for(const [k,a] of axles.entries()){
   const cy=G.rF+.130,out=k?[[-.640,.650],[-.590,.760],[-.330,1.075],[-.250,1.108],[.230,1.108],[.310,1.080],[.560,.810],[.590,.700]]:[[-.520,.830],[-.500,.880],[-.330,1.085],[-.250,1.112],[.240,1.108],[.320,1.076],[.580,.760],[.640,.650]];
   const pts=close?dense(out,hero?.060:.16):out,mid=[0,.700],In=([u,y],s)=>[u*(1-s*.115),mid[1]+(y-mid[1])*(1-s*.115/.55*.62)];
   const at=([u,y],x)=>[x,y,dz(a+u)],on=([u,y],l)=>side(Math.min(4.34,Math.max(.04,a+u)),Math.max(.70,y),l);
   const wrap=([u])=>k?1:1-.55*smooth((-u-.36)/.20); // (the front pair tucks round the corner)
   grid(g,pts.map(p=>{const q=In(p,-.32),b=on(q,0),e=on(p,.026);const low=y=>Math.max(.70,y);return [[b[0]-.004,low(q[1]),dz(a+q[0])],[b[0]+.014,low(In(p,-.20)[1]),dz(a+In(p,-.20)[0])],[e[0]+.004,low(p[1]),dz(a+p[0])]];}),paint,PAINT);
   grid(g,pts.map(p=>{const e=on(p,.026)[0],w=.112*wrap(p);return [at(p,e+.004),...(close?[at(In(p,.05),e+w*.55)]:[]),at(In(p,.18),e+w*.94),...(close?[at(In(p,.34),e+w)]:[]),at(In(p,.62),e+w),...(close?[at(In(p,.74),e+w-.012)]:[]),at(In(p,.78),.80)];}),ink,resin);
   // the dark behind it, from the lip to the wheel well
   grid(g,range(far?6:close?20:hi?10:6,t=>{const an=mix(-.10,Math.PI+.10,t),u=-Math.cos(an),v=Math.sin(an);return [on([u*.62,Math.min(1.10,cy+v*.60)],.008),on([u*.478,cy+v*.478],.008)];}),deep,rubber);
  }});
  // Tail: lamps in a black surround, reflectors in the bumper, one tall door with its window, a ladder beside it.
  twin(()=>{
   blob(rear,[[.590,1.012,1.082],[.846,1.012,1.082]],ink,gloss,.006,{n:8,across:3,r0:.010,r1:.010});
   blob(rear,[[.604,1.022,1.072],[.838,1.022,1.072]],lampRed,LIGHT,.014,{n:8,across:3,r0:.010,r1:.010});
   if(hi)line(rear,[[.640,1.047],[.800,1.047]],.0070,[.86,.86,.86],LENS,.018);
   blob(stern,[[.600,.846,.878],[.800,.846,.878]],red,LIGHT,.006,{n:6,across:2,r0:.012,r1:.012});
   if(hi)blob(rear,[[.380,.742,.946],[.450,.742,.946]],ink,resin,.012,{n:6,across:3,r0:.010,r1:.010});
   rod([[0,.690,4.470],[.620,.690,4.470],[.860,.706,4.400]],.034,ink,resin,close?10:6);if(close)rod([[.44,.720,4.30],[.44,.690,4.470]],.026,ink,resin);
   if(far)return;
   line(back,dense([[0,1.990],[.560,1.990],[.590,1.960],[.590,1.100],[.560,1.070],[0,1.070]],.08),.0058,shut,seal,.004);
   grid(g,range(4,t=>[1.880,1.935].map(y=>back(.690*t,y,.004))),paint,PAINT);
  });
  if(!far){
   blob(back,[[-.440,1.560,1.920],[.440,1.560,1.920]],[.016,.013,.012],gloss,.006,{n:16,across:6,r0:.040,r1:.040,rim:[.014,ink,satin,.010]});
   const ry=[1.050,2.070],lx=[.612,.790],L=(x,y)=>{const p=back(x,Math.min(1.99,y),.040);return [x,y,p[2]+(y>1.99?-.02:0)];};
   for(const x of lx)g.tube(range(close?8:3,t=>L(x,mix(...ry,t))),.021,.018,{sides:close?6:3,c:ink,m:resin,up:[1,0,0]});
   for(let j=0;j<(close?6:4);j++){const y=mix(1.080,1.960,j/(close?5:3));g.tube([L(lx[0],y),L(lx[1],y)],.017,.017,{sides:close?6:3,c:ink,m:resin,up:[0,1,0]});}
   tag(ctx,.895,rear(0,.890,.010)[2]+.002,1,'MUD 63',[.012,.012,.013],[.86,.87,.88],.460,.100);
   tag(ctx,.905,front(0,.905,.010)[2]-.002,-1,'CHASER',[.012,.012,.013],[.86,.87,.88],.460,.086);
  }
  // Roof: a black tray divided by rails, slotted sides, and a peak in front that carries two light bars.
  {
   const roof=(d,x)=>{const c=S.cabin,p=ctx.screen(1,unit((d-c.b)/(c.c-c.b)),Math.abs(x)/.768);return p[1];},W=.770,T=2.236,d0=1.860,d1=4.230;
   grid(g,range(far?2:6,t=>range(2,u=>[mix(-W+.02,W-.02,u),T-.018,dz(mix(d0,d1-.02,t))])),coal,resin);
   if(hi)grid(g,range(2,t=>range(2,u=>[mix(-W+.02,W-.02,u),T-.060,dz(mix(d0,d1-.02,t))])),ink,resin,true);
   const bar=(p,q,r=.013)=>rod([p,q],r,[.050,.052,.056],satin,close?8:4);
   for(const d of [d0+.020,3.035,d1-.040])bar([-W,T-.010,d],[W,T-.010,d],.018);if(hi)for(const x of [-.255,.255])bar([x,T-.012,d0],[x,T-.012,d1-.04]);
   twin(()=>{
    const F=(x,y)=>range(hi?2:1,t=>[x,y,dz(mix(d0-.02,d1,t))]);
    grid(g,range(2,t=>{const d=mix(d0-.060,d1,t);return [[W-.030,T-.004],[W+.004,T+.018],[W+.034,T+.006],[W+.040,T-.020],[W+.010,T-.036],[W-.030,T-.030]].map(([x,y])=>[x,y,dz(d)]);}),ink,resin,true);
    grid(g,range(2,t=>{const d=mix(d0-.060,d1,t);return [[W-.020,2.106],[W+.030,2.112],[W+.036,2.086],[W+.020,2.066],[W-.020,2.064]].map(([x,y])=>[x,y,dz(d)]);}),ink,resin,true);
    if(!far)for(let j=0;j<6;j++)box(W+.012,2.160,mix(d0-.030,d1-.030,j/5),.050,.150,.056,ink,resin);
    if(!far)grid(g,[2.100,2.226].map(y=>range(2,t=>[W-.024,y,dz(mix(d0,d1,t))])),deep,grille,true);
    // the peak
    grid(g,range(far?3:close?14:4,t=>{const x=mix(0,W+.030,t),e=smooth((t-.86)/.14),o=.030*e;return [[1.880,2.218-o],[1.780,2.226-o],[1.640,2.200-o],[1.500,2.140-o],[1.432,2.084-o*.5],[1.424,2.066],[1.450,2.050],[1.620,2.040]].map(([d,y])=>[x,y,dz(d+.035*t*t)]);}),ink,resin,true);
    grid(g,[[1.880,2.188],[1.780,2.196],[1.640,2.170],[1.500,2.110],[1.432,2.069],[1.424,2.066]].map(([d,y])=>[[W+.030,y,dz(d+.035)],[W+.028,2.046,dz(d+.050)]]),ink,resin);
    if(hi){const Y=d=>mix(2.140,2.200,unit((d-1.500)/.140));grid(g,range(4,t=>{const x=mix(.330,.670,t);return [[1.640,.006],[1.540,.052],[1.500,.052],[1.486,.040],[1.486,.004]].map(([d,h])=>[x,Y(d)+h,dz(d)]);}),ink,resin,true);
     for(const [x,s] of [[.330,1],[.670,-1]])grid(g,[[1.640,.006],[1.540,.052],[1.500,.052],[1.486,.040],[1.486,.004]].map(([d,h])=>[[x,Y(d)+h,dz(d)],[x-s*.050,Y(d)-.004,dz(d)]]),ink,resin,s<0);
     grid(g,range(3,t=>[.012,.044].map(h=>[mix(.345,.655,t),2.138+h,dz(1.482-.003)])),[.92,.93,.94],LENS,true);}
    if(close)rod([[W-.04,2.050,1.95],[W-.04,2.110,1.95]],.022,ink,resin);
   });
  }
  // The spare: knobbly, in a hoop on the door, a woven cover on its hub.
  const sx=-.070,sy=1.440,r=G.rR-.012,sz=4.470,n=hero?36:close?18:hi?10:8;
  box(sx-.16,sy-.05,4.420,.34,.36,.12,ink,resin);
  drum([sx,sy,sz],'z',[[.262,.020],[r-.040,.0],[r-.006,.024],[r,.055],[r,.270],[r-.006,.300],[r-.044,.324],[.290,.312],[.270,.290]],tyre,RUBBER,n);
  drum([sx,sy,sz],'z',[[.276,.296],[.240,.270],[.236,.330],[.228,.384],[.214,.396],[.0005,.398]],[.115,.105,.080],C(.34,.55,.42),n);
  if(hero)for(let j=1;j<10;j++){const o=mix(-.200,.200,j/10),w=Math.sqrt(.208**2-o*o);grid(g,[-1,1].map(q=>[-.0020,.0020].map(v=>[sx+o+v,sy+q*w,dz(sz+.3995)])),[.055,.050,.040],satin,true);grid(g,[-1,1].map(q=>[-.0020,.0020].map(v=>[sx+q*w,sy+o+v,dz(sz+.3995)])),[.055,.050,.040],satin);}
  if(!far){
   if(close)letters(g,(x,y,l)=>[sx+x,sy+y,dz(sz+.400)+l],'4WD',0,-.010,.230,.074,[.80,.80,.76],enamel,{lift:.003,pen:.2,gap:1.3});
   for(const s of [-1,1])g.tube([[sx-.380,sy+s*.120,4.430],[sx-.372,sy+s*.125,4.700],[sx-.300,sy+s*.140,4.840],[sx-.150,sy+s*.150,4.862]].map(([x,y,d])=>[x,y,dz(d)]),.026,.026,{sides:hero?8:close?6:4,c:ink,m:resin,up:[0,1,0]});
   g.tube([[sx+.150,sy+.150,4.862],[sx+.300,sy+.150,4.852],[sx+.372,sy+.090,4.846],[sx+.384,sy,4.844],[sx+.372,sy-.090,4.846],[sx+.300,sy-.150,4.852],[sx+.150,sy-.150,4.862]].map(([x,y,d])=>[x,y,dz(d)]),.026,.026,{sides:hero?8:close?6:4,c:ink,m:resin,up:[0,0,1]});
  }
  // Tread blocks, here and on the road, a ring of bolts in each rim.
  if(hero){
   const o=[sx,sy,dz(sz+.162)];for(let j=0;j<20;j++)for(const s of [-1,1]){const a=j*Math.PI/10+(s>0?.14:0),c=Math.cos(a),q=Math.sin(a);block(g,(u,v,h)=>{const y=(r+h)*c-u*q,x=(r+h)*q+u*c;return [o[0]+x,o[1]+y,o[2]+s*.092+v];},.130,.092,.016);}
   for(const k of [0,1])for(const s of [-1,1])turning(ctx,k,s,()=>{const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=s*(k?G.trackR:G.trackF)/2,h=(k?G.wR:G.wF)/2;
    for(let j=0;j<20;j++)for(const q of [-1,1]){const a=j*Math.PI/10+(q>0?.14:0),c=Math.cos(a),e=Math.sin(a);block(g,(u,v,w)=>{const y=(R-.008+w)*c-u*e,l=(R-.008+w)*e+u*c;return [X+q*.092+v,R+y,z+l];},.120,.086,.018);}
    for(let j=0;j<12;j++){const a=j*Math.PI/6;stud(g,(x,y,l)=>[X+s*(h+.004+l),R+.268*Math.cos(a)+x,z+.268*Math.sin(a)+y],0,0,.008,grey,METAL,5);}
   });
  }
  // Portal axles, rails, springs and a belly pan.
  if(!far){
   box(0,.640,2.20,1.02,.050,3.70,ink,satin);
   if(hi)for(const [k,a] of axles.entries()){const y=(k?G.rR:G.rF)+.110;rod([[-.56,y,a],[.56,y,a]],.056,ink,satin,close?10:5);drum([k?0:.16,y,a],'z',[[.0005,-.17],[.07,-.16],[.135,-.05],[.135,.05],[.09,.12],[.0005,.13]],ink,satin,close?16:8);
    twin(()=>{box(.600,y-.060,a,.090,.290,.200,ink,satin);if(close){rod([[.500,y-.02,a+(k?-.62:.62)],[.540,y-.06,a]],.030,ink,satin);rod([[.470,y,a+.13],[.450,.980,a+.18]],.032,[.50,.10,.02],enamel,close?10:6);}});}
  }
 },
 };
}

const tone=(c,k)=>c.map(v=>v*k);

export function openers24c(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,black,grey,steel,red,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),cast=C(.36,.75,.1),alloy=[.42,.43,.45],ink=[.012,.013,.015],coal=[.026,.027,.030],silver=C(.30,.88,.20),scarlet=[.42,.012,.014];
 return {
 // Two turbos in the vee of the engine under a black cover with red-edged ribs, an air box at each side.
 g63(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,1.482,1.160],body=tone(paint,.60);
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.070,0],[.070,.20],[.070,.40],[.070,.570]]),...range(6,t=>[mix(.612,.624,t),mix(.110,1.120,t)]),[.590,1.158],[0,1.162]],hinge,floor:.86,narrow:.58,from:.120,lining:[tone(paint,.50),PAINT],
   ribs:[[.020,[[.05,.14],[.48,.16],[.56,.24],[.57,.98],[.52,1.08],[.05,1.09]]],[.016,[[.08,.26],[.50,.98]]],[.016,[[.50,.28],[.08,.98]]]]});
  moving(ctx,hinge,()=>pair(g,()=>box(.530,1.422,1.085,.030,.05,.12,paint,PAINT)));
  pair(g,()=>{
   grid(g,range(8,t=>{const d=mix(.150,1.120,t),y=ctx.bonnet(d,.60)[1]-.070;return [[.596,y],[.550,y-.012],[.520,y-.110],[.500,.900]].map(([x,v])=>[x,v,dz(d)]);}),body,PAINT,true);
   form(.430,[[.520,.14,.92,1.200],[.560,.20,.92,1.250],[.800,.20,.92,1.262],[.850,.14,.92,1.220]],body,PAINT,{e:3,seg:16});drum([.430,1.254,.680],'y',[[.046,0],[.046,.010],[.018,.014],[.012,.030],[.0005,.032]],steel,METAL,16);
   // air boxes ahead of the towers, their ducts to the middle
   form(.400,[[.200,.18,1.06,1.270],[.220,.24,1.05,1.300],[.460,.24,1.05,1.310],[.480,.18,1.06,1.280]],ink,satin,{e:4.5,seg:16});for(const d of [.27,.33,.39])rod([[.300,1.312,d],[.500,1.310,d]],.0055,coal,gloss,6);
   pipe([[.300,1.230,.440],[.215,1.250,.500],[.170,1.230,.600]],.046,ink,rubber,12);
  });
  box(0,1.180,.190,.86,.300,.060,ink,grille);form(0,[[.150,.84,1.310,1.345],[.170,.90,1.305,1.352],[.220,.90,1.305,1.352],[.240,.84,1.310,1.345]],ink,gloss,{e:4,seg:14});box(0,1.340,.126,1.10,.022,.060,body,PAINT);
  // Heads, plenum cover in two halves, ribs with a red edge, a silver plate between them.
  box(0,1.040,.700,.52,.26,.66,alloy,cast);
  pair(g,()=>{form(.215,[[.420,.10,1.120,1.225],[.440,.13,1.110,1.240],[.980,.13,1.110,1.250],[1.000,.10,1.120,1.235]],alloy,silver,{e:3.6,seg:16});each(4,.50,.92,d=>{drum([.215,1.244,d],'y',[[.020,-.01],[.020,.014],[.012,.018],[.0005,.018]],scarlet,enamel,12);pipe([[.215,1.262,d],[.262,1.270,d+.02],[.290,1.200,d+.04]],.0075,ink,rubber,6);});
   form(.092,[[.440,.110,1.180,1.292],[.462,.150,1.175,1.318],[.940,.150,1.180,1.326],[.962,.110,1.185,1.300]],ink,gloss,{e:4,seg:16});each(5,.520,.880,d=>{box(.092,1.324,d,.110,.012,.030,coal,satin);box(.092,1.330,d-.017,.112,.004,.004,scarlet,enamel);});});
  form(0,[[.470,.034,1.250,1.318],[.490,.042,1.250,1.334],[.920,.042,1.250,1.340],[.940,.034,1.250,1.322]],alloy,silver,{e:4,seg:12});
  // Turbo housings at the back of the vee, with the pipe that joins them.
  pair(g,()=>drum([.090,1.250,1.010],'z',[[.0005,-.045],[.030,-.045],[.062,-.030],[.066,.010],[.050,.040]],[.36,.34,.32],cast,18));pipe([[-.150,1.260,1.020],[0,1.300,1.040],[.150,1.260,1.020]],.026,alloy,silver,12);
  // Front of the engine: pulleys and belt; coolant bottle, battery box, servo, hoses, a pair of struts.
  for(const [x,y,r] of [[0,1.030,.074],[-.140,1.160,.044],[.145,1.150,.046],[.020,1.200,.036]])drum([x,y,.345],'z',[[.0005,-.022],[r*.8,-.020],[r,-.012],[r,.014]],ink,enamel,18);pipe([[-.140,1.206,.335],[.020,1.238,.335],[.150,1.196,.335],[.192,1.140,.335],[.074,1.010,.335],[-.074,1.010,.335],[-.184,1.150,.335],[-.140,1.206,.335]],.007,ink,rubber,28);
  drum([.440,1.190,.960],'y',[[.080,-.12],[.084,-.10],[.084,.06],[.060,.086],[.0005,.088]],[.70,.70,.66],enamel,20);cap(.440,1.282,.960,.030,black);form(-.430,[[.880,.15,1.02,1.260],[.900,.19,1.01,1.278],[1.060,.19,1.01,1.284],[1.080,.15,1.02,1.266]],ink,satin,{e:4.5,seg:14});for(const x of [-.480,-.380])cap(x,1.284,.980,.013,x<-.4?red:grey,enamel);
  pipe([[.170,1.180,.380],[.250,1.150,.300],[.280,1.090,.240]],.024,ink,rubber,12);pipe([[-.170,1.150,.380],[-.250,1.100,.310],[-.280,1.040,.240]],.024,ink,rubber,12);
  pair(g,()=>rod([[.545,1.330,1.020],[.545,1.240,.640]],.010,steel,CHROME,8));rod([[-.430,1.272,.700],[-.150,1.350,1.080],[.150,1.350,1.080],[.430,1.272,.700]],.013,ink,gloss,8);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES24C,wheels:WHEELS24C,features:features24c,openers:openers24c};
