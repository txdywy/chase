// A hot-rodded half-ton pick-up of 1963, a 2016 collector car of the Red Line Club, in the form of road26.js: a satin
// black cab, bonnet and grille on a bright body, a snapped-down cover over the bed with a spoiler at its end. From
// photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {backlight,daylight} from './roadchevelle.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// The bonnet's lid: half its width, its rear edge; where the bed starts and the skin ends.
const EDGE=d=>mix(.560,.700,unit(d/1.05)),LID=1.080,BED=2.460,L0=4.414;
const SEAM=[[1.250,.940],[1.205,.900],[1.195,.420],[1.225,.292],[2.225,.292],[2.255,.325],[2.260,.985]];

export const SHAPES16D={
 champ63:{
  thin:true,front:.585,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.070,.060],sill:.250,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=smooth((d-2.30)/.20);return [.070-.022*e-.036*b,.060-.016*e-.030*b];},
  arches:[[.372,.016,0,1],[.372,.016,0,1]],
  body:[[0,.846,.828,.862],[.04,.884,.862,.884],[.12,.928,.894,.904],[.30,.964,.918,.920],[.60,.990,.936,.928],[.90,1.008,.946,.930],[1.15,1.014,.950,.930],[1.50,1.000,.950,.930],[2.30,.960,.950,.930],[2.50,.953,.950,.930],[4.20,.953,.950,.928],[4.34,.950,.946,.918],[L0,.938,.934,.898]],
  nose:[[.280,.070],[.320,.030],[.400,.006],[.480,0],[.530,.006],[.562,.040],[.600,.052],[.720,.050],[.800,.030],[.850,.010]],
  tail:[[.290,.040],[.350,.014],[.500,.004],[.800,0],[.900,.006],[.940,.014]],
  sweep:[.070,.028],
  roof:[[1.240,1.044],[1.350,1.186],[1.440,1.306],[1.510,1.406],[1.570,1.458],[1.680,1.486],[1.900,1.500],[2.180,1.500],[2.320,1.484],[2.372,1.430],[2.396,1.270],[2.416,1.080]],pull:.034,
  cabin:{a:1.140,b:1.540,c:2.340,d:2.450,base:.790,roof:.665,door:2.190,quarter:2.225,drop:.040,crown:.034,round:.075,blend:.20,margin:[.925,.860],trim:.012,header:.115,pillarless:true,frit:.960,paint:'#131315',matt:true,pull:[.115,.060,-.008,-.010]},
  seat:1.98,trimming:['#8f1420','#6c0d16'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   if(d>BED)return yh+.003;
   // a broad lid a little proud of the round-topped wings, a soft fold down its middle
   const on=smooth((d-.02)/.05)*(1-smooth((d-LID)/.050)),X=EDGE(d);
   return yc+(yh-yc)*f*f+on*(.014*(1-smooth((x-X+.030)/.055))+.007*bump(x,.05)-.008*bump(x-X-.045,.035));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a rolled lip stands out round each opening; one soft crease runs the length of the truck
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-.372;o=Math.max(o,.026*smooth((.085-q)/.045)*smooth((top-.030-y)/.10));});
   const c=y-.800,k=smooth((d-.25)/.4)*(1-smooth((d-4.15)/.20));
   return w-.010-.012*smooth(c/.12)-.030*smooth((.46-y)/.22)+k*.007*bump(c,.030)-k*.006*bump(c+.070,.050)+o;
  },
  hem:(d,open)=>Math.max(open,d<.35?mix(.300,.285,d/.35):d>3.8?.290:.250),floor:d=>d<.45?.310:d>3.9?.330:.235,
 },
};
export const WHEELS16D={
 // five bright wedges, broad at the lip, over a dark well
 champ63:{count:5,width:.0400,lip:.026,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features16d(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense,blade}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 const cloth=C(.50,.04,.20),black=[.0062,.0062,.0066],alloy=C(.34,.75,.35),bright=[.66,.67,.69];
 return {
 champ63(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // The satin black lid, a skin over the bonnet that rolls down on to the face.
  {const W=close?[0,.05,.12,.22,.34,.46,.58,.70,.82,.92,1]:hi?[0,.12,.34,.60,.85,1]:[0,.5,1],D=[.045,.075,...range(close?15:hi?8:3,t=>mix(.120,1.150,t))];
   const U=[...W.slice(1).map(k=>-k).reverse(),...W];
   grid(g,D.map(d=>U.map(k=>{const p=bonnet(d,Math.min(Math.abs(k)*(EDGE(d)-.006),.775),.0065);return [p[0]*Math.sign(k),p[1],p[2]];})),black,cloth);
   grid(g,[0,1,2,3].map(j=>U.map(u=>{const k=Math.abs(u),s=Math.sign(u)||1,x=k*(EDGE(.045)-.006)*(j>1?.985:1),q=bonnet(.045,x,.0065);if(!j)return [x*s,q[1],q[2]];const y=j===1?.862:j===2?.834:.800,p=prow(x,y,j===3?.004:.016-.006*(j-1));return [x*s,y-.012*k*k,p[2]];})),black,cloth,false);}
  // The cover over the bed: flat cloth, a rolled edge held by bright studs; the spoiler at its end.
  {const X=.838,y=x=>.957+.006*(1-(x/X)**4),D=[BED+.010,BED+.022,...range(close?8:3,t=>mix(BED+.08,4.300,t)),4.360];
   grid(g,D.map((d,i)=>[-1,-.985,-.8,-.4,0,.4,.8,.985,1].map(k=>[k*X,(Math.abs(k)===1||!i||i===D.length-1?.950:y(k*X))+.004,dz(d)])),black,cloth);
   if(hi)for(const s of [-1,1])for(let j=0;j<(close?15:8);j++){const d=mix(2.560,4.000,j/(close?14:7));drum([s*.800,.962,d],'y',[[.013,0],[.012,.006],[.0005,.008]],bright,alloy,close?8:5);}
   const Y=t=>[mix(3.985,4.392,t),.962+.128*smooth(t*1.02)];
   grid(g,[0,.25,.5,.75,1].map(t=>{const [d,h]=Y(t);return [-.852,-.846,-.80,-.60,.60,.80,.846,.852].map(x=>{const a=Math.abs(x);return [x,a>.85?.952:a>.84?h-.012*t:h,dz(d+(a>.85?-.004:0))];});}),black,cloth);
   grid(g,[[1.090,0],[1.086,.014],[1.020,.010],[.955,-.006]].map(([v,o])=>[-.850,-.80,-.60,.60,.80,.850].map(x=>[x,v-(Math.abs(x)>.84?.012:0),dz(4.392+o)])),black,cloth);}
  twin(()=>{
   // The sides of the cab: a small square window under a deep band of the roof, between thick posts.
   ctx.kit=kit;daylight(ctx,[[1.505,.985],[1.700,1.318,.06],[2.150,1.330,.05],[2.200,1.270,.04],[2.214,.985,.03]],{c:ink,m:satin,w:.0075});
   // Face: a black shell that stands forward of the wings, broad under the lid and narrower towards the bumper, open to a mesh set deep in it.
   {const outer=[[0,.848],[.160,.848],[.310,.846],[.376,.834],[.390,.800],[.350,.680],[.292,.556],[.262,.526],[.150,.518],[0,.517]],inner=[[0,.800],[.150,.800],[.262,.799],[.306,.790],[.312,.768],[.276,.670],[.226,.584],[.204,.568],[.120,.563],[0,.562]];
    const at=k=>outer.map((p,i)=>[mix(p[0],inner[i][0],k),mix(p[1],inner[i][1],k)]),rows=far?[[0,-.004],[.2,.040],[1,.040]]:[[0,-.004],[.02,.026],[.16,.042],[.80,.044],[.98,.034],[1,.004]];
    grid(g,rows.map(([k,l])=>at(k).filter((_,i)=>close||i%2===0||i===9).map(([x,y])=>prow(x,y,l))),black,cloth,true);
    blob(prow,[[-.02,.566,.798],[.200,.566,.798],[.240,.604,.798],[.310,.766,.792]],deep,satin,.003,{n:hero?12:close?8:4,across:3,r0:0,r1:.004});
    if(hi)for(let j=-5;j<(close?13:6);j++){const p=j*(close?.030:.06);for(const s of [-1,1]){const at=v=>s>0?p+(v-.570)*.8:p+.16-(v-.570)*.8,seg=[.570,.600,.640,.680,.720,.760,.795].filter(v=>{const x=at(v);return x>=0&&x<mix(.205,.304,unit((v-.570)/.20));});if(seg.length>1)line(prow,seg.map(v=>[at(v),v]),.0032,bright,METAL,.008);}}}
   if(!far)disc(prow,.752,.672,.004,close?[[.104,.100,.002,paint,PAINT],[.100,.088,.022,paint,PAINT],[.088,.080,.024,...chrome],[.080,.074,.016,...chrome],[.074,.048,.018,[.80,.83,.86],LENS],[.048,.022,.026,[.80,.83,.86],LENS],[.022,.0005,.030,[.80,.83,.86],LENS]]:[[.100,.078,.020,paint,PAINT],[.078,.0005,.020,[.80,.83,.86],LENS]]);
   else disc(prow,.752,.672,.008,[[.080,.0005,.008,[.80,.83,.86],LENS]]);
   blob(prow,[[-.02,.404,.462],[.270,.404,.462],[.300,.414,.454]],deep,satin,.004,{n:10,across:3,r0:0,r1:.010});if(close)for(let j=0;j<10;j++)line(prow,[[.015+j*.029,.408],[.015+j*.029,.458]],.0030,bright,METAL,.007);
   blob(prow,[[.580,.412,.448],[.690,.412,.448],[.708,.418,.442]],amber,LENS,.006,{n:8,across:3,r0:.010,r1:.010,rim:far?null:[.005,...chrome,.008]});
   grid(g,[.312,.270,.262].map((y,k)=>range(6,t=>{const p=prow(mix(0,.780,t),.330,.004);return [p[0],y,p[2]+.012+.026*k];})),bright,alloy,true);
   // Tail: a gate between two tall lamps, a plain blade of a bumper.
   blob(stern,[[.800,.560,.800],[.842,.560,.800]],[.74,.030,.022],LIGHT,.014,{n:6,across:close?5:3,r0:.012,r1:.012,rim:far?null:[.008,...chrome,.018]});
   beam(ctx,stern,0,1.060,n,(far?[[.448,.004],[.400,.060],[.312,-.02]]:[[.456,-.01],[.452,.040],[.436,.058],[.386,.060],[.330,.050],[.316,.030],[.312,-.03]]),...chrome,(u,[y,l])=>[y,l>0?l*mix(1,.55,smooth((u-.86)/.14))*(.25+.75*smooth((1.07-u)/.05)):l]);
   if(far)return;
   line(stern,[[0,.520],[.740,.520],[.760,.545],[.760,.890],[.752,.925]],.0060,shut,seal,.009);
   if(hi){line(stern,[[0,.600],[.660,.600],[.680,.620],[.680,.830],[.660,.850],[0,.850]],.0140,tint(paint,.62),PAINT,.004);}
   // ---- bonnet: the line round the lid, a bright vent each side, cowl ----
   line(bonnet,[...range(close?12:hi?10:4,t=>{const d=mix(.060,LID-.035,t);return [d,EDGE(d)+.004];}),[LID+.020,.760]],.0070,deep,seal,.004);
   {const V=[[.232,.640],[.250,.870],[.452,.870],[.418,.640]],P=(d,x,l)=>bonnet(d,x,l+.0035);
    grid(g,[0,.05,.35,.65,.95,1].map(v=>[0,.05,.5,.95,1].map(u=>{const a=mix(V[0][0],V[1][0],v),b=mix(V[3][0],V[2][0],v),edge=u===0||u===1||v===0||v===1;return P(mix(.640,.870,v),mix(a,b,u),edge?0:.012);})),bright,alloy);
    if(close)for(let j=1;j<5;j++){const v=j/5;line(P,[[mix(.640,.870,v),mix(.240,.262,v)],[mix(.640,.870,v),mix(.408,.436,v)]],.0040,[.20,.20,.21],satin,.0135);}}
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.030+j*(close?.0560:.112);line(bonnet,[[1.105,x],[1.135,x+.003]],.0075,deep,seal,.005);}
   if(close)rod([[.24,1.034,1.150],[.32,1.060,1.235],[.05,1.096,1.290]],.0050,ink,satin,5);
   // ---- flank: door, handle, the gap between cab and bed, a mirror, pipes under the sill ----
   if(hi)line(side,dense(SEAM,close?.14:.18),.0050,shut,seal,.003);
   line(side,dense([[BED-.012,.262],[BED-.012,.930]],.14),.0110,deep,seal,.003);
   blob(side,[[2.020,.846,.868],[2.045,.842,.872],[2.170,.842,.872],[2.190,.848,.866]],...chrome,.016,{n:10,across:3,r0:.010,r1:.008});
   if(close)disc((x,y,l)=>side(x,y,l),2.150,.800,.004,[[.014,.010,.004,...chrome],[.010,.0005,.007,...chrome]]);
   if(hi){rod([[.880,.950,1.480],[.955,.998,1.460]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.450+v),x:.975,w:.120*k,top:1.020+.050*k,bot:1.020-.050*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)line(side,range(close?12:6,t=>[mix(1.020,2.980,t),.262]),.0110,...chrome,.006);
   if(hi){rod([[.780,.215,1.300],[.800,.205,2.500],[.850,.200,2.800],[.895,.200,2.930]],.028,...chrome,close?12:8);rod([[.780,.215,1.300],[.800,.205,2.420],[.850,.200,2.700],[.895,.200,2.820]],.028,...chrome,close?12:8);}
  });
  // (the hind window, small and square in its black wall)
  backlight(ctx,{t0:.16,t1:.80,u0:.78,u1:.80,r:.06,apron:2,rise:.004,c:ink,m:satin});
  if(!far){
   box(0,.235,2.10,1.34,.030,1.96,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.690,stern(0,.690,.006)[2],1,'HALF TON',[.012,.012,.013],[.90,.90,.86],.260,.078);
 },
 };
}

export function openers16d(kit,{doors}){
 return {
 // The cab's two doors.
 champ63(ctx,parts){doors(ctx,parts,{seam:SEAM,post:1.560,hinge:[8,.900,.60,1.212],wide:[.430,.940],tub:{w:.76,y0:.275,d0:1.110,d1:2.390,cushion:.20,ty:.06,rug:[.050,.012,.016]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES16D,wheels:WHEELS16D,features:features16d,openers:openers16d};
