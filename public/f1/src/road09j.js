// The Pit Crew Car, a service wagon for a racing team that a toy maker drew in 1971, in its form for the 2009 Red Line Club: a wedge with
// a clear nose of a canopy that runs on into the doors, a plated tray under a plated skin, slats behind the windows, a hatch at the
// back over a rack of tools. In the form of road10o.js. From photographs of the casting from every side; no scans, third-party
// meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
// A smooth curve through [d, value] points.
const flow=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const [a,b]=[l[i],l[i+1]];return mix(a[1],b[1],smooth((d-a[0])/(b[0]-a[0])));};
const L0=4.300,PIN=[1.285,2.900],HATCH=[2.930,4.130];
const wideAt=d=>mix(.520,.500,unit((d-2.9)/1.2));

export const SHAPES09J={
 pitcrew:{
  thin:true,front:.874,length:L0,fairing:.12,crisp:.012,clearance:.034,ownDoors:true,eye:.10,
  shoulder:[.110,.090],sill:.500,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.50),b=1-smooth((L0-d)/.40);return [.110-.060*e-.040*b,.090-.045*e-.030*b];},
  arches:[[.400,.014,0,1],[.450,.014,0,1]],
  body:[[0,.530,.560,.700],[.05,.565,.610,.752],[.14,.640,.690,.806],[.30,.750,.802,.846],[.46,.842,.868,.864],[.60,.880,.898,.874],[.80,.900,.922,.882],[1.30,.918,.932,.886],[2.00,.924,.934,.886],[2.80,.924,.934,.886],[3.40,.924,.936,.886],[3.80,.918,.930,.872],[4.05,.890,.902,.846],[4.18,.830,.846,.818],[4.26,.750,.768,.794],[L0,.660,.676,.772]],
  nose:[[.500,.010],[.540,0],[.600,.004]],
  tail:[[.500,0],[.580,0],[.700,.014],[.860,.040]],
  sweep:[.100,.070],
  roof:[[.540,.905],[.640,.968],[.760,1.030],[.940,1.096],[1.160,1.158],[1.380,1.206],[1.560,1.240],[1.800,1.264],[2.200,1.280],[2.600,1.276],[2.880,1.250],[3.200,1.182],[3.600,1.086],[3.900,1.000],[4.020,.956]],pull:.080,
  cabin:{chrome:true,cover:.742,inset:.17,a:.460,b:1.440,c:2.880,d:4.090,base:.790,roof:.560,door:1.870,quarter:2.700,drop:.120,closed:true,crown:.034,round:.100,blend:.26,margin:[.950,.900],trim:.010,header:.090,pillarless:true,frit:.800,pull:[.17,.10,-.02,-.02]},
  columns:10,seat:1.720,trimming:['#a8c4e0','#8aa8c8'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){return yc+(yh-yc)*f*f;},
  sideWidth(d,y,{w,t,top,axles}){
   // a full flank with a soft lip round each wheel
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.020*smooth((.130-q)/.090)*smooth((top-.020-y)/.12));});
   return w-.012-.030*unit((y-(top-.150))/.16)**1.8-.010*smooth((.60-y)/.10)+o;
  },
  hem:(d,open)=>Math.max(open,.505),floor:()=>.500,
 },
};
export const WHEELS09J={
 // six bright wedges, broad at the lip, over a dark well
 pitcrew:{polished:true,count:6,width:.0360,lip:.026,twist:0,dish:.014,taper:[.60,.95,1.40,1.95],caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features09j(kit){
 const {C,GLASS,glass,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 pitcrew(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  // ---- the canopy: whatever stands ahead of the edge of the roof is clear, and blue like the panes behind it (whole triangles change) ----
  {const tinted=[.020,.110,.420],is=(o,c)=>Math.abs(g.v[o+6]-c[0])+Math.abs(g.v[o+7]-c[1])+Math.abs(g.v[o+8]-c[2])<.003,mine=new Map();
   for(let k=0;k<g.i.length;k+=3){const q=[0,1,2].map(j=>g.i[k+j]*17),m=[0,1,2].map(j=>q.reduce((a,o)=>a+g.v[o+j],0)/3-(j===2?G.z0:0));
    if(q.every(o=>is(o,glass)&&g.v[o+9]===GLASS[0])){q.forEach(o=>{for(let j=0;j<3;j++)g.v[o+6+j]=tinted[j];g.v[o+11]=.9;});continue;}
    if(m[2]<.42||m[2]>(Math.abs(g.v[q[0]+3])>.6?1.76:1.46)||m[1]<bonnet(m[2],.770)[1]-.012||Math.abs(m[1]-bonnet(m[2],Math.abs(m[0]))[1])<.024||g.v[q[0]+4]<-.2||Math.abs(m[0])<.30||!q.every(o=>is(o,paint)))continue;
    q.forEach((o,j)=>{if(!mine.has(o)){mine.set(o,g.n);const c=g.v.slice(o,o+17);for(let k=0;k<3;k++)c[6+k]=tinted[k];for(let k=0;k<4;k++)c[9+k]=k===2?.9:GLASS[k];g.v.push(...c);g.n++;}g.i[k+j]=mine.get(o);});}}
  const plate=(x,rows,e=4)=>g.loft(rows.map(([d,w,b,t,o=0])=>({x:x+(x?o:0),z:dz(d),w,bot:b,top:t,e})),{seg:hero?20:close?12:hi?8:5,sub:hero?2:1,c:steel,m:CHROME});
  // ---- the plated tray it all stands on: a beak of a bumper, an apron, the bumper at the back ----
  plate(0,[[-.020,.40,.400,.470],[.010,.80,.350,.500],[.060,1.04,.320,.512],[.360,1.10,.300,.515],[.420,1.06,.310,.510]],5);
  plate(0,[[-.075,.090,.420,.490],[-.050,.150,.395,.530],[.020,.210,.380,.560],[.120,.180,.400,.600],[.220,.060,.440,.630]],3);
  plate(0,[[3.900,1.10,.330,.505],[3.940,1.16,.310,.510],[4.260,1.30,.330,.512],[4.310,1.30,.350,.505],[4.330,1.24,.370,.490]],5);
  twin(()=>{
   // the prongs either side of the nose, the skirt between the wheels with a ribbed box at its back, the pods behind
   plate(.700,[[-.040,.030,.470,.512,.020],[.040,.110,.430,.520,.012],[.160,.190,.370,.524],[.330,.230,.310,.524,.012],[.440,.220,.300,.520,.026],[.460,.190,.310,.510,.026]],4);
   plate(.790,[[1.300,.140,.300,.505],[1.320,.170,.270,.515],[2.380,.170,.270,.515],[2.400,.140,.300,.505]],6);
   plate(.796,[[2.340,.150,.240,.505],[2.360,.188,.222,.518],[2.920,.188,.222,.518],[2.940,.150,.240,.505]],7);
   if(hi)for(let j=0;j<5;j++){const d=2.430+j*.105;rod([[.884,.250,d],[.898,.268,d],[.898,.474,d],[.884,.494,d]],.0200,...chrome,hero?8:close?6:4);}
   plate(.720,[[3.900,.170,.260,.505,.010],[3.930,.220,.215,.518,.010],[4.120,.230,.205,.520],[4.260,.200,.240,.518,-.010],[4.330,.150,.330,.505,-.020],[4.345,.100,.380,.480,-.024]],4);
   // ---- nose: a square lamp let into the end of each bonnet ridge, a slot under it ----
   {const f=(x,y,l)=>prow(x,y,l);blob(f,[[.230,.530,.590],[.240,.526,.594],[.400,.526,.596],[.410,.530,.592]],[.80,.83,.86],LENS,.012,{n:close?8:4,across:close?4:2,r0:.008,r1:.010,rim:!hi?null:[.011,...chrome,.022]});}
   // ---- tail: a slim bar of a lamp each side over the bumper ----
   blob(stern,[[.360,.555,.610],[.372,.548,.617],[.690,.548,.617],[.704,.556,.608]],ruby,LIGHT,.008,{n:close?9:5,across:close?4:2,r0:.010,r1:.012,rim:!hi?null:[.009,...chrome,.012]});
   // ---- the windows: a painted post between them, a wide pressed frame round the one behind ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.018,B=.952;
    grid(g,range(hi?6:3,t=>{const y=mix(B-.030,T(1.86)+.022,t);return range(hi?4:2,u=>P(mix(1.770+.030*t,1.985-.030*t,u),y,.006));}),paint,PAINT,true);
    if(hi)for(const [a,b] of [[1.775,1.800],[1.980,1.950]])line(P,[[a,B-.010],[b,T(1.86)]],.0080,paint,PAINT,.012);
    line(P,[[2.000,B],[1.968,1.060],[1.958,T(1.96)],...range(close?6:3,t=>{const d=mix(2.04,2.660,t);return [d,T(d)];}),[2.690,T(2.68)-.030],[2.640,1.060],[2.590,B],[2.300,B],[2.000,B]],!hi?.020:.0120,paint,PAINT,.012);
    if(hi)line(P,[[2.012,B+.012],[1.986,1.060],[1.978,T(1.97)-.014],...range(close?6:3,t=>{const d=mix(2.05,2.640,t);return [d,T(d)-.014];}),[2.665,T(2.66)-.040],[2.622,1.060],[2.578,B+.012],[2.300,B+.012],[2.012,B+.012]],.0050,...chrome,.010);
    // the edge of the glass ahead: a bright line low along the door
    line(P,[...range(close?9:4,t=>[mix(.720,1.740,t),B-.004]),[1.772,B+.030],[1.795,T(1.79)-.010]],!hi?.010:.0065,...chrome,.006);
    // four slats behind the windows, standing out like gills
    if(hi)for(let j=0;j<4;j++){const d=2.790+j*.098,y1=T(d)-.050-.006*j,q=[[d-.030,B+.010],[d-.052,y1]];line(P,[q[0],[mix(q[0][0],q[1][0],.5),(q[0][1]+q[1][1])/2],q[1]],.0150,paint,PAINT,.020);line(P,q.map(([a,b])=>[a+.030,b]),.0075,deep,satin,.004);}}
   if(far)return;
   // (the edge of the roof, which stands proud of the glass and comes to a shallow point)
   rod([...range(close?12:6,t=>{const u=mix(0,.985,t),k=.030-.020*u*u,p=screen(1,k,u);return [p[0],p[1]+.012,p[2]-dz(0)-.050*(1-u)];}),...range(4,t=>{const d=mix(1.50,1.80,t),p=pane(d,rail(d)[1]-.006);return [p[0]+.006,p[1]+.004,d];})],.0170,paint,PAINT,hero?8:close?6:4);
   if(hi)line(side,dense([[1.050,.930],[1.110,.800],[1.120,.560],[1.140,.532],[1.900,.532],[1.924,.560],[1.930,.930]],close?.14:.20),.0045,shut,seal,.004);
   blob(side,[[1.780,.800,.818],[1.792,.796,.822],[1.890,.796,.822],[1.902,.800,.818]],...chrome,.010,{n:7,across:3,r0:.008,r1:.008});
   if(hi){rod([[.720,.930,.900],[.830,.960,.880],[.880,.990,.860]],.008,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(.850+v),x:.895,w:.100*k,top:1.006+.038*k,bot:1.006-.038*k,e:2.1})),{seg:close?14:7,sub:close?2:1,c:steel,m:CHROME});}
   if(close)rod([[.18,.808,.455],[.26,.900,.560],[.10,.985,.690]],.0045,ink,satin,5);
  });
  if(!far){
   box(0,.300,2.100,1.30,.080,2.80,coal,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.034,...chrome,close?12:6);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.430,dz(4.336),1,'BOX 71',[.012,.012,.013],[.86,.86,.84],.230,.068);
  // ==== the hatch: a panel of its own that lies on the tail, four louvres a side ====
  const mark=g.n,on=(d,x,l=0)=>{let lo=0,hi2=1;for(let k=0;k<14;k++){const m=(lo+hi2)/2,p=screen(2,m,.3);if(p[2]<dz(d))lo=m;else hi2=m;}const w=screen(2,lo,1)[0],p=screen(2,lo,Math.min(.97,Math.abs(x)/w));return [x,p[1]+.024+.018*smooth((d-3.7)/.43)+l,dz(d)];};
  {const ds=range(hero?22:close?12:hi?6:3,t=>mix(...HATCH,t)),us=range(hero?18:close?12:hi?6:4,t=>mix(-1,1,t));
   grid(g,ds.map(d=>us.map(u=>on(d,u*wideAt(d)))),paint,PAINT);
   const edge=[...us.map(u=>[HATCH[0],u*wideAt(HATCH[0])]),...ds.slice(1).map(d=>[d,wideAt(d)]),...us.slice(0,-1).reverse().map(u=>[HATCH[1],u*wideAt(HATCH[1])]),...ds.slice(1,-1).reverse().map(d=>[d,-wideAt(d)])],E=[...edge,edge[0]];
   grid(g,[0,-.030].map(l=>E.map(([d,x])=>on(d,x,l))),paint,PAINT,true);
   if(hi){rod(E.map(([d,x])=>{const p=on(d,x,-.004);return [p[0],p[1],d];}),.0060,paint,PAINT,hero?6:4);
    grid(g,ds.map(d=>us.map(u=>on(d,u*wideAt(d),-.030))),tint(paint,.45),satin,true);
    if(hero){const R=pts=>rod(pts.map(([d,x])=>{const p=on(d,x,-.034);return [p[0],p[1],d];}),.0130,tint(paint,.7),satin,6);for(const s of [1,-1]){R(range(7,t=>[mix(2.99,4.05,t),s*.440]));R(range(7,t=>[mix(3.04,4.00,t),s*mix(.400,.040,t)]));}for(const d of [2.99,4.05])R(range(5,t=>[d,mix(-.440,.440,t)]));}
    twin(()=>{for(let j=0;j<4;j++){const d=3.330+j*.120,x0=.150,x1=.400;grid(g,[[0,.003],[.020,.022],[.030,.022],[.086,.003]].map(([o,l])=>[x0,x0+.012,x1-.012,x1].map((x,i)=>on(d+o,x,i%3?l:.002))),paint,PAINT);grid(g,[.004,.020].map(l=>[x0+.012,x1-.012].map(x=>on(d+.010,x,l))),deep,satin,true);}});}}
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers09j(kit,{carve,above,tools}){
 const {C,CHROME,steel,red,rubber,enamel,grid,range,pair}=kit,satin=C(.42,.1,.35),silver=C(.22,.92,.30),ink=[.012,.013,.015],chrome=[steel,CHROME],bright=[[.70,.71,.73],silver];
 return {
 // The hatch swings up about its hinges in the roof, over a rack of spanners between two trays.
 pitcrew(ctx,parts){
  const {g,G,dz,paint,PAINT,frame:[a,b]}=ctx;
  for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}
  const W=.455,D0=2.990,D1=4.020,body=paint.map(v=>v*.55);
  carve(ctx,[{pick:([x,y,d],t)=>t<parts.features&&Math.abs(x)<.66&&d>2.8&&d<4.16&&y>.86,cut:above([[W,D0],[W,D1],[-W,D1],[-W,D0]])}],kit);
  const T=tools(ctx),top=d=>mix(1.225,.955,unit((d-D0)/(D1-D0)));
  // the well: walls, a floor, a rubber lip round its mouth
  const rim=[...range(8,t=>[W,mix(D0,D1,t)]),...range(5,t=>[mix(W,-W,t),D1]).slice(1),...range(8,t=>[-W,mix(D1,D0,t)]).slice(1),...range(5,t=>[mix(-W,W,t),D0]).slice(1)];
  grid(g,rim.map(([x,d])=>[top(d)+.012,mix(top(d),.56,.5),.56].map(y=>[x,y,dz(d)])),body,enamel,true);
  T.box(0,.555,(D0+D1)/2,W*2,.012,D1-D0,ink,rubber);
  T.rod(rim.map(([x,d])=>[x,top(d)+.010,d]),.010,ink,rubber,6);
  // the rack: a black board that leans against the front wall with four spanners on it
  const B=(u,v,l=0)=>[u,mix(.600,1.110,v)-l*.35,mix(3.320,3.060,v)+l*.94],bd=(u0,u1,v0,v1,l)=>grid(g,[v0,v1].map(v=>[u0,u1].map(u=>{const p=B(u,v,l);return [p[0],p[1],dz(p[2])];})),ink,satin,true);
  bd(-.215,.215,0,1,0);for(const u of [-.215,.215])T.rod([B(u,0,.004),B(u,1,.004)],.012,...chrome,8);T.rod([B(-.215,1,.004),B(.215,1,.004)],.012,...chrome,8);
  const ring=(u,v,r,h,w,from=0,to=2*Math.PI)=>T.rod(range(15,t=>{const q=mix(from,to,t);return B(u+r*Math.cos(q),v+r*Math.sin(q)/.57,h);}),w,...bright,6);
  for(const [j,s] of [[0,1],[1,.88],[2,.76],[3,.64]]){const v=.86-j*.225,u=.150*s;T.rod([B(-u+.018,v,.016),B(u-.018,v,.016)],.0100*s+.002,...bright,7);ring(-u,v,.026*s,.016,.0090,.5,2*Math.PI-.5);ring(u,v,.024*s,.016,.0085);T.drum(B(0,v,.004),'x',[[.0005,-.012],[.017,-.012],[.017,.012],[.0005,.012]],red,enamel,8);}
  // a tray each side: sockets in a row, a hammer, screwdrivers
  pair(g,()=>{
   T.box(.300,.640,3.640,.250,.030,.560,ink,satin);for(const x of [.180,.420])T.box(x,.680,3.640,.012,.070,.560,ink,satin);for(const d of [3.366,3.914])T.box(.300,.680,d,.250,.070,.012,ink,satin);
   for(let j=0;j<6;j++)T.drum([.240,.655,3.420+j*.088],'y',[[.0005,0],[.030-.002*j,0],[.030-.002*j,.052],[.020-.002*j,.054],[.019-.002*j,.034],[.0005,.034]],...bright,14);
   for(const [x,c] of [[.330,red],[.375,[.85,.55,.03]]]){T.drum([x,.678,3.480],'z',[[.0005,-.070],[.014,-.066],[.016,.060],[.008,.072],[.0005,.074]],c,enamel,12);T.rod([[x,.678,3.550],[x,.678,3.760]],.0055,...bright,6);}
  });
  // between them, a trolley jack and a fuel can at the back
  T.box(0,.600,3.640,.200,.050,.420,red,enamel);for(const x of [-.108,.108])for(const d of [3.480,3.800])T.drum([x,.592,d],'x',[[.0005,-.014],[.034,-.014],[.034,.014],[.0005,.014]],ink,rubber,16);
  T.rod([[0,.630,3.600],[0,.720,3.520]],.020,...chrome,10);T.drum([0,.722,3.516],'y',[[.0005,0],[.044,.004],[.044,.016],[.0005,.018]],...chrome,18);T.rod([[0,.630,3.780],[0,.780,3.940]],.012,...chrome,8);
  // two stays that hold the hatch
  pair(g,()=>T.drum([.420,.860,3.060],'y',[[.0005,-.110],[.012,-.110],[.012,.110],[.0005,.112]],...chrome,8));
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09J,wheels:WHEELS09J,features:features09j,openers:openers09j};
