// The compact coupe of 1968, a convention and club car of 2006: a wide grille of level bars between two round lamps, a hip that kicks up behind
// the door, a roof that runs down to a short deck, a thin checked line along each flank. In the form of road06c.js. From photographs of the
// casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {square} from './muscle-lines.js?v=1';
import {RED,any,bare,glazed,grooves,mirrors,pins,redrawn,several,steelies,tinted,wall,windowFrame} from './roadhouse.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
// Half the width of the bonnet, and its rear edge; the length.
const EDGE=d=>mix(.680,.650,unit(d/1.3)),LID=1.390,L0=4.660;
// How far the hips behind the door have risen.
const HIP=d=>smooth((d-2.72)/.50)*(1-smooth((d-3.85)/.75));
const DOOR=[[1.700,.905],[1.682,.840],[1.687,.300],[1.707,.276],[2.800,.276],[2.822,.300],[2.832,.925]];

export const SHAPES06C={
 nova68:square({
  thin:true,front:.840,length:4.660,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.060,.050],sill:.320,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((4.660-d)/.40);return [.060-.030*e-.020*b,.050-.022*e-.016*b];},
  arches:[[.380,.012,0,1],[.386,.012,0,1]],
  body:[[0,.826,.812,.846],[.05,.850,.828,.866],[.15,.874,.846,.884],[.40,.908,.868,.900],[.80,.938,.892,.910],[1.20,.956,.910,.912],[1.45,.962,.920,.912],[1.75,.950,.922,.910],[2.20,.936,.918,.908],[2.60,.936,.920,.910],[2.85,.958,.940,.916],[3.10,.990,.968,.922],[3.40,1.010,.982,.924],[3.65,1.010,.974,.918],[3.95,.994,.950,.908],[4.25,.962,.914,.892],[4.50,.918,.876,.874],[4.660,.880,.850,.858]],
  nose:[[.400,.120],[.460,.060],[.520,.028],[.620,.010],[.700,0],[.770,.004],[.812,.016]],
  tail:[[.400,.100],[.450,.050],[.520,.026],[.620,.008],[.700,0],[.780,.012],[.845,.034]],
  sweep:[.030,.035],
  roof:[[1.700,1.036],[1.820,1.126],[1.940,1.206],[2.060,1.270],[2.240,1.318],[2.480,1.340],[2.740,1.340],[2.980,1.312],[3.200,1.254],[3.420,1.176],[3.640,1.092],[3.800,1.028],[3.880,.996]],pull:.055,
  cabin:{a:1.570,b:2.060,c:3.200,d:3.900,base:.750,roof:.585,door:2.832,quarter:3.180,drop:.300,crown:.038,round:.100,blend:.20,margin:[.930,.800],trim:.012,header:.075,pillarless:true,frit:.930,pull:[.120,.050,-.030,-.050]},
  columns:10,seat:2.40,trimming:['#1b1c1f','#101113'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid lies a little proud of the wings, a broad raised panel down its middle
   const on=smooth((d-.02)/.04)*(1-smooth((d-LID)/.060)),X=EDGE(d);
   return yc+(yh-yc)*f*f+on*.008*(1-smooth((x-X+.030)/.060))+on*.014*(1-smooth((x-.250)/.060))-.008*bump(d-4.02,.12)*(1-smooth((x-.52)/.25));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.016*smooth((.075-q)/.055)*smooth((top-.010-y)/.09));});
   // a rounded crest, a soft edge at half height from wheel to wheel, the foot drawn in
   return w-.010-.026*unit((y-(top-.100))/.11)**1.6-HIP(d)*.016*smooth((y-.83)/.13)-.006*bump(y-.740,.060)+.006*bump(y-.600,.050)-.046*smooth((.48-y)/.22)+o;
  },
  hem:(d,open)=>Math.max(open,d<.56?mix(.430,.330,smooth(d/.50)):d>3.80?mix(.250,.390,smooth((d-3.85)/.70)):.240),floor:d=>d<.50?.360:d>4.05?.370:.235,
 },{nose:[.838,.836,.885],face:[[0,.96,.560,.760,-.026]]}),
};

export const WHEELS06C={
 // a bright steel wheel with five round holes, a red line on the tyre
 nova68:{count:5,width:.054,lip:.034,twist:0,caliper:'#1c1d20',dish:.024,polished:true,hub:true,holes:[.112,.030],cap:'#d6d7d5'},
};

export function features06c(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense,blade}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 nova68(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?22:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  const amber=[.98,.36,.02],ruby=[.66,.028,.020],clear=[.80,.83,.86];
  if(!far)grid(g,[[.512,.056],[.504,.070],[.400,.064],[.390,.030]].map(([y,l])=>[-.158,-.150,.150,.158].map((x,i)=>prow(x,y,i%3?l:l-.030))),ink,satin,true);
  twin(()=>{

   // Face: a wide shallow mouth of level bars in a slim bright frame, a round lamp in a plated bezel at each end of it.
   blob(prow,[[-.02,.552,.742],[.500,.552,.742],[.790,.548,.746],[.822,.570,.724]],...chrome,.008,{n:hero?20:close?13:hi?9:5,across:close?6:3,r0:0,r1:.046,rim:far?null:[.010,...chrome,.002]});
   blob(prow,[[-.02,.566,.728],[.500,.566,.728],[.784,.562,.732],[.810,.580,.714]],ink,satin,.016,{n:hero?20:close?13:hi?9:4,across:close?6:3,r0:0,r1:.040,rim:far?null:[.010,...chrome,.022]});
   if(hi)for(let i=0;i<(hero?8:close?6:3);i++){const y=mix(.582,.712,i/(hero?7:close?5:2));grid(g,[-.0030,.0030].map(k=>range(close?6:3,t=>prow(mix(0,.560,t),y+k,.0245))),chrome[0],METAL);}
   if(hi)for(const x of [.190,.380])line(prow,[[x,.572],[x,.722]],.0045,ink,satin,.0265);
   disc(prow,.685,.647,.014,[[.098,.090,.004,...chrome],[.090,.084,.026,...chrome],[.084,.076,.020,...chrome],[.076,.040,.020,clear,LENS],[.040,.0005,.028,clear,LENS]]);
   // The bumper: one slim plated blade, a long amber lamp in each half, a painted pan under it.
   beam(ctx,prow,0,1.180,n,(far?[[.544,.010],[.470,.052],[.400,-.02]]:[[.548,.004],[.544,.040],[.530,.056],[.500,.060],[.470,.052],[.430,.040],[.404,.018],[.392,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.86)/.26);return [y,l>0?l*mix(1,.42,k)*(.25+.75*smooth((1.19-u)/.05)):l];});
   blob(prow,[[.470,.452,.500],[.486,.446,.506],[.690,.446,.506],[.706,.452,.500]],amber,LIGHT,.066,{n:close?7:3,across:3,r0:.010,r1:.010,rim:close?[.006,...chrome,.062]:null});
   grid(g,[.400,.370,.336].map((y,k)=>range(6,t=>{const p=prow(mix(0,.800,t),.420,.004);return [p[0],y,p[2]+.012*k];})),paint,PAINT,true);
   // Tail: a long low lamp in each end of the painted panel, a clear block in its inner end, a plated bumper that wraps round.
   blob(stern,[[.408,.640,.742],[.424,.630,.752],[.764,.632,.754],[.786,.646,.742]],...chrome,.006,{n:hero?14:close?10:hi?6:4,across:close?4:hi?3:2,r0:.014,r1:.022});
   blob(stern,[[.500,.648,.734],[.512,.644,.738],[.756,.646,.740],[.770,.656,.732]],ruby,LIGHT,.016,{n:hero?12:close?8:4,across:close?4:2,r0:.008,r1:.014});
   if(hi)blob(stern,[[.426,.650,.732],[.434,.644,.738],[.482,.644,.738],[.490,.648,.734]],clear,LENS,.016,{n:close?5:3,across:close?4:2,r0:.008,r1:.008});
   if(close)line(stern,[[.500,.691],[.766,.693]],.0035,...chrome,.0195);
   if(hi){line(stern,[[0,.606],[.800,.612]],.0050,shut,seal,.003);if(close)line(stern,range(9,t=>[.026*Math.sin(t*Math.PI),.700+.026*Math.cos(t*Math.PI)]),.0050,...chrome,.008);}
   beam(ctx,stern,0,1.060,n,(far?[[.590,.004],[.510,.060],[.420,-.02]]:[[.596,-.01],[.592,.034],[.576,.054],[.536,.062],[.490,.052],[.444,.030],[.426,-.03]]),...chrome,(u,[y,l])=>[y,l>0?l*mix(1,.55,smooth((u-.88)/.14))*(.25+.75*smooth((1.07-u)/.05)):l]);
   if(!far)grid(g,[.432,.414,.396].map((y,k)=>range(5,t=>{const p=stern(mix(0,.780,t),.440,.002);return [p[0],y,p[2]+.014*k];})),paint,PAINT,false);
   if(far)return;
   // ---- bonnet: its shut line, the bulge, cowl ----
   line(bonnet,[...range(close?12:hi?10:4,t=>{const d=mix(.045,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.630],[LID+.004,0]],.0085,deep,seal,.003);
   if(hi){for(let j=0;j<(close?10:5);j++){const x=.030+j*(close?.062:.124);line(bonnet,[[1.435,x],[1.470,x+.004]],.0100,deep,seal,.003);}}
   if(close)rod([[.28,.968,1.560],[.33,1.000,1.640],[.08,1.036,1.690]],.0050,ink,satin,5);
   // Bright bead round the windscreen's glass and along the edge of the covered roof.
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.940);return [p[0]+.002,p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.920,0,t));return [p[0],p[1]+.006,p[2]];})],.008,.0065,{sides:hero?6:4,c:tint(paint,.7),m:PAINT});
   if(hi)g.tube(range(close?12:6,t=>{const d=mix(2.910,3.790,t),p=pane(d,bonnet(d,.77)[1]-.004);return [p[0]+.010,p[1],p[2]];}),.0060,.0060,{sides:4,c:ink,m:satin,up:[0,1,0]});
   // ---- flank: door, handle, the raised middle of the boot ----
   if(hi)line(side,dense(DOOR,close?.14:.20),.0050,shut,seal,.003);
   blob(side,[[2.610,.782,.800],[2.626,.777,.805],[2.752,.777,.805],[2.768,.784,.800]],...chrome,.014,{n:10,across:3,r0:.010,r1:.008});
   if(hi)line(bonnet,dense([[3.930,0],[3.930,.640],[3.970,.680],[4.580,.680]],.14),.0050,shut,seal,.003);
   // ---- the scoop: broad and flat, open at the front, sinking away towards the screen ----
   {const D0=.560,D1=1.300,X=d=>mix(.330,.270,unit((d-D0)/(D1-D0))),H=d=>.074*(1-unit((d-D0-.05)/(D1-D0-.05))**1.5)+.004,top=(d,x)=>bonnet(d,x)[1],ds=(close?[0,.03,.10,.22,.36,.5,.65,.8,.92,1]:hi?[0,.06,.3,.6,1]:[0,.5,1]).map(t=>mix(D0,D1,t));
    const sec=close?[[1.14,0],[1.04,.40],[1.0,.72],[.96,.92],[.88,1],[.60,1.03],[.30,1.05],[0,1.06]]:[[1.12,0],[.96,.92],[.6,1.02],[0,1.05]];
    grid(g,ds.map(d=>sec.map(([k,h])=>[X(d)*k,top(d,X(d)*k)-.004+(H(d)+.004)*h,dz(d)])),paint,PAINT,true);
    const ring=(k,l)=>sec.map(([x,h])=>[X(D0)*x*(x>1?1:k),top(D0,X(D0)*x)-.004+(H(D0)+.004)*(h?h*k:.12*(1-k)*8),dz(D0+l)]);
    grid(g,[ring(1,0),ring(.93,0),ring(.90,.030)],paint,PAINT,true);grid(g,[ring(.90,.030),sec.map(([x])=>[X(D0)*x*.8,top(D0,0)+.010,dz(D0+.03)])],deep,grille,true);}
   // Mirror on the door.
   if(hi){rod([[.850,.915,1.800],[.925,.956,1.790]],.009,...chrome);g.loft([[-.045,.30],[-.030,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.785+v),x:.940,w:.120*k,top:.972+.042*k,bot:.972-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   // ---- side lamps, three short slots behind the front wheel ----
   if(hi){blob(side,[[.180,.560,.602],[.194,.554,.608],[.330,.554,.608],[.344,.560,.602]],amber,LIGHT,.010,{n:close?6:3,across:3,r0:.006,r1:.006,rim:close?[.006,...chrome,.012]:null});blob(side,[[4.250,.560,.602],[4.264,.554,.608],[4.400,.554,.608],[4.414,.560,.602]],ruby,LIGHT,.010,{n:close?6:3,across:3,r0:.006,r1:.006,rim:close?[.006,...chrome,.012]:null});}
   // ---- the side glass in a slim bright frame: an upright behind the door, a pointed pane behind that ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.014,B=d=>bonnet(d,.80)[1]+.012,m=close?10:hi?6:3;
    line(P,[...range(m,t=>{const d=mix(2.090,3.010,t);return [d,T(d)];}),[3.120,T(3.12)-.012],[3.190,T(3.19)-.060],[3.236,1.030],[3.244,B(3.24)],...range(hi?4:2,t=>{const d=mix(3.14,1.76,t);return [d,B(d)];}),...range(hi?4:2,t=>{const d=mix(1.80,2.06,t);return [d,T(d)-.004];})],hi?.0115:.015,...chrome,.006);
    line(P,[[2.836,B(2.83)],[2.832,1.1],[2.815,T(2.815)]],hi?.0130:.016,...chrome,.008);}
  });
  // (the brow over the grille takes its picture from above, like the lid behind it)
  for(let i=0;i<g.n;i++){const k=i*17,[nx,ny,nz]=[g.v[k+3],g.v[k+4],g.v[k+5]];if(g.v[k+9]===PAINT[0]&&nz<-.5&&ny<.44&&ny>-.3&&g.v[k+1]>.735&&g.v[k+2]<dz(.25)&&Math.abs(g.v[k])<.80){const q=Math.sqrt((1-.44**2)/(nx*nx+nz*nz));g.v[k+3]=nx*q;g.v[k+4]=.44;g.v[k+5]=nz*q;}}
  if(!far){
   // ---- what hangs under it: a plated pan, axles, sump, final drive on its springs, the long shaft ----
   box(0,.232,2.27,1.40,.026,1.80,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.74,r,d],[.74,r,d]],.032,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);rod([[0,G.rR,Z-.14],[0,.270,2.45],[0,.275,1.50]],.030,coal,gloss,close?10:6);
   if(hi){box(0,.300,1.080,.40,.150,.62,coal,gloss);for(const x of [-.46,.46])rod([[x,.250,1.55],[x,.225,2.6],[x,.330,3.30],[x,.400,Z],[x,.350,4.35],[x*1.1,.360,4.58]],.030,...chrome,close?9:6);}
  }
  // Red line round each tyre, the plates.
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.520,stern(0,.520,.066)[2],1,'NEO 68',[.012,.012,.013],[.86,.86,.84],.220,.070);
 },
 };
}

export function openers06c(kit,api){
 return {
 // The lid turns up at the cowl with its scoop, over a painted bay.
 nova68:coupeBay(kit,api,{LID,EDGE,half:.640,high:.900,lip:9,D:.020,Y:-.045,start:.066,shelf:-.030,also:(x,y,d,{bonnet})=>Math.abs(x)<.39&&d>.545&&d<1.32&&y>bonnet(d,Math.abs(x))[1]-.0035&&y>.86}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const donor={shapes:SHAPES06C,wheels:WHEELS06C,features:features06c,openers:openers06c};
// The coupe of 2006 after its photographs: nose down on tall hind tyres, deep plated steel wheels, a red cabin, slim frames round a window in three panes.
export const pack=redrawn(donor,'nova68',{
 shape:{rake:-.030,trimming:['#c01424','#96101c',true],arches:[[.384,-.004,0,1],[.424,-.052,0,1]],
  roof:[[1.700,1.040],[1.800,1.128],[1.900,1.212],[2.000,1.274],[2.180,1.318],[2.480,1.338],[2.800,1.338],[3.020,1.318],[3.220,1.262],[3.420,1.184],[3.640,1.094],[3.800,1.028],[3.880,.996]],
  cabin:{door:2.700,quarter:3.140,drop:undefined,taper:.240,slant:true}},
 wheel:bare,drop:any(mirrors(1.66,1.88),tinted(RED),(p,c)=>c[3]===4&&p.every(([x,y,d])=>x>.45&&y>.945&&d>1.72&&d<3.30)),
 after:several(steelies(),wall('#77797c',.800,.012),glazed('#5c2c38',.85),grooves(.48),pins([[.170,.500]],.024),
  windowFrame([[[[1.760,.948],[1.900,1.090],[2.060,null],[2.250,null],[2.500,null],[2.750,null],[2.905,null,.004],[3.010,1.175],[3.120,1.000],[3.110,.962],[2.900,.952],[2.400,.944],[1.760,.948]],.95],[[[2.700,.950],[2.700,1.10],[2.696,null]],1.9],[[[2.030,.948],[2.030,1.08],[2.028,null,.006]],1.0]])),
});
