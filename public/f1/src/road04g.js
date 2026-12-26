// The luxury off-roader drawn as a caricature, for the 2004 Red Line Club: plated wheels of nine blades nearly as tall as the bonnet, a deep plated
// chin, skirts a hand's breadth off the road and small panes let into a high house. The bonnet opens in the game only. From photographs
// of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.700,.800,unit(d/1.4)),LID=1.400,L0=4.640;

export const SHAPES04G={
 escalade:{
  thin:true,front:.860,length:L0,fairing:.10,crisp:.010,clearance:.026,ownDoors:true,eye:.16,
  shoulder:[.110,.090],sill:.200,flare:[0,.5,.6],sidewall:[.002,.002],
  shoulderAt(d){const e=1-smooth(d/.30);return [.110-.050*e,.090-.045*e];},
  arches:[[.535,.006,0,1],[.535,.006,0,1]],
  body:[[0,1.120,1.060,.840],[.05,1.170,1.104,.890],[.20,1.230,1.158,.936],[.80,1.306,1.232,.980],[1.40,1.366,1.290,.992],[2.20,1.372,1.310,.990],[3.00,1.366,1.316,.988],[3.80,1.360,1.314,.976],[4.30,1.350,1.300,.944],[4.55,1.330,1.280,.900],[L0,1.310,1.260,.866]],
  nose:[[.160,.120],[.240,.060],[.380,.020],[.560,.014],[.640,.022],[.900,.010],[1.040,0],[1.130,.020]],
  tail:[[.200,.120],[.320,.050],[.560,.030],[.800,.012],[1.100,0],[1.310,.020]],
  sweep:[.120,.080],
  roof:[[1.400,1.380],[1.560,1.500],[1.730,1.622],[1.890,1.728],[2.030,1.796],[2.240,1.832],[2.700,1.856],[3.300,1.852],[3.800,1.826],[4.040,1.792],[4.180,1.736],[4.300,1.630],[4.420,1.500],[4.520,1.360]],pull:.060,
  cabin:{a:1.360,b:1.960,c:3.960,d:4.540,base:.880,roof:.700,door:2.700,quarter:4.080,drop:.060,flat:true,crown:.050,round:.110,blend:.16,margin:[.930,.900],trim:.012,header:.090,pillarless:true,frit:1.270,pull:[.060,.050,-.006,-.020]},
  seat:2.350,trimming:['#1a1b1e','#c8ccd2'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a broad raised middle that narrows to the grille, soft shoulders over the wings
   const k=smooth((d-.12)/.40)*(1-smooth((d-1.30)/.10)),h=mix(.420,.600,unit(d/1.3));
   return yc+(yh-yc)*f*f+k*(.030*(1-smooth((x-h+.12)/.240)));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // swollen wings that blend into the doors, a fold low on the flank, skirts that stand out again under it
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.050*smooth((.30-q)/.26)*smooth((1.200-y)/.16));});
   const m=smooth((d-1.36)/.16)*(1-smooth((d-3.40)/.16));
   return w-.034-.050*unit((y-.98)/.26)**1.8-.034*smooth((.66-y)/.10)*m-.020*smooth((.60-y)/.30)*(1-m)+m*.048*smooth((.400-y)/.030)+o;
  },
  hem:(d,open)=>Math.max(open,d>4.0?mix(.196,.260,smooth((d-4.0)/.5)):.196),floor:d=>d>4.0?.270:.196,
 },
};
export const WHEELS04G={
 // nine plated blades from a black cap right out to the edge
 escalade:{polished:true,count:9,width:.0620,lip:.016,twist:.16,dish:.020,taper:[.60,.95,1.25,1.60],caliper:'#1c1d20',cap:'#0c0d0f'},
};

export function features04g(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022],milk=[.80,.78,.71],yolk=[.88,.62,.04];
 return {
 escalade(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  // A bar across nose or tail with one section [height, stand-off] all the way, its far end drawn in.
  const beam=(f,x0,x1,sec,c=chrome,bend=(u,y,l)=>[y,l])=>grid(g,range(n,t=>{const u=mix(x0,x1,t),e=.25+.75*smooth((x1-u)/.07+.02);return sec.map(([y,l])=>{const [a,b]=bend(u,y,l);return f(u,a,b>0?b*e:b);});}),...c,(sec[0][0]<sec.at(-1)[0])!==(f===rear||f===stern));
  const pill=(f,x0,x1,y0,y1,c,l,rim,q=.010)=>blob(f,[[x0,y0+q,y1-q],[x0+q,y0,y1],[x1-q,y0,y1],[x1,y0+q,y1-q]],...c,l,{n:close?8:4,across:close?3:2,r0:q,r1:q,rim:hi&&rim?rim:null});
  twin(()=>{
   // ---- face: an upright grille of plated squares in a heavy frame, a tall dark lamp each side, a deep plated chin that wraps the corners ----
   blob(prow,[[-.02,.632,1.040],[.420,.632,1.040],[.500,.690,1.010]],...chrome,.016,{n,across:4,r0:0,r1:.030,rim:!hi?null:[.010,...chrome,.008]});
   blob(prow,[[-.02,.672,1.004],[.390,.672,1.004],[.452,.724,.976]],deep,grille,.022,{n,across:3,r0:0,r1:.016});
   if(hi)for(let j=0;j<4;j++){const y=.714+j*.076;line(prow,[[0,y],[.200,y],[.436,y]],.0135,...chrome,.032);}
   if(hi)for(const x of [.020,.130,.240,.350])line(prow,[[x,.676],[x,1.000]],.0110,...chrome,.034);
   {const p=prow(0,.852,.050);if(hi)drum([.0005,.852,p[2]-dz(0)],'z',[[.0005,-.014],[.050,-.010],[.066,.004],[.070,.020]],...chrome,close?22:10);}
   blob(prow,[[.556,.710,.965],[.574,.660,.985],[.790,.660,.972],[.862,.690,.940]],ink,gloss,.010,{n:close?10:5,across:close?5:3,r0:.020,r1:.040,rim:!hi?null:[.008,shut,PAINT,.012]});
   for(const y of [.892,.752])disc(prow,.690,y,.018,!hi?[[.056,.0005,.004,clear,LENS]]:[[.066,.056,.004,...chrome],[.056,.026,.014,clear,LENS],[.026,.0005,.022,clear,LENS]]);
   if(hi)pill(prow,.784,.836,.720,.940,[amber,LENS],.018,null,.012);
   beam(prow,0,1.150,close?[[.206,-.03],[.212,.030],[.240,.052],[.330,.064],[.420,.060],[.440,.050],[.452,.066],[.540,.074],[.590,.062],[.606,.030],[.610,-.03]]:[[.210,-.02],[.250,.052],[.560,.070],[.610,-.02]]);
   if(hi){pill(prow,-.02,.300,.270,.330,[deep,grille],.066,[.006,...chrome,.074],.010);pill(prow,.480,.640,.270,.350,[deep,satin],.066,[.006,...chrome,.074],.020);pill(prow,.500,.620,.284,.336,[clear,LENS],.070,null,.014);}
   // ---- tail: the gate, tall lamps in the corners, a plated bumper ----
   beam(stern,0,1.120,close?[[.262,-.03],[.268,.040],[.300,.060],[.420,.068],[.500,.064],[.536,.050],[.546,.020],[.548,-.03]]:[[.262,-.02],[.300,.060],[.500,.060],[.548,-.02]]);
   blob(stern,[[.690,.760,1.180],[.704,.740,1.200],[.800,.740,1.196],[.830,.760,1.176]],ruby,LIGHT,.010,{n:close?8:4,across:close?5:3,r0:.014,r1:.020,rim:!hi?null:[.007,...chrome,.016]});if(hi)pill(stern,.708,.806,.900,.970,[clear,LENS],.015,null,.010);
   if(hi)line(stern,dense([[0,.600],[.620,.600],[.660,.640],[.660,1.230]],.1),.0060,deep,seal,.004);
   if(hi)pill(stern,-.02,.260,1.060,1.092,chrome,.012,null,.010);
   // ---- the glass of the four doors and the load bay: painted posts between the panes, one bright line round them ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,m=close?8:3,slant=y=>1.700+.330*unit((y-1.432)/.33);
    // (the windows are small: a wide painted frame all round them)
    const sheet=(a,b,y0,y1,k=.004)=>grid(g,range(hi?6:3,t=>range(hi?4:1,u=>{const y=mix(y0,y1,t),d=mix(typeof a==='number'?a:a(y),typeof b==='number'?b:b(y),u);return P(d,Math.min(y,T(d)+.028),k);})),paint,PAINT,true);
    const tilt=y=>1.690+.330*unit((y-1.400)/.34);
    sheet(y=>1.44+.55*unit((y-1.36)/.42),tilt,1.350,1.800);sheet(2.460,2.680,1.350,1.860);sheet(3.120,3.340,1.350,1.860);sheet(y=>4.170-.20*unit((y-1.40)/.34),y=>4.500-.36*unit((y-1.36)/.44),1.350,1.820);
    grid(g,range(hi?14:6,t=>{const d=mix(1.60,4.56,t);return [1.262,1.350,1.440].map(y=>P(d,y,.0045));}),paint,PAINT,true);
    grid(g,range(hi?8:4,t=>{const d=mix(3.90,4.58,t);return [[P(d,1.300,.0045)],[side(d,1.215,.003)],[side(d,1.150,.002)]].map(q=>q[0]);}),paint,PAINT,true);
    const w=!hi?.012:.0085,box4=(f,h)=>line(P,[...range(hi?4:2,t=>{const y=mix(1.446,T(2.3)-.03,t);return [f(y),y];}),...range(m,t=>{const d=mix(f(1.75)+.05,h(1.74)-.05,t);return [d,T(d)];}),...range(hi?4:2,t=>{const y=mix(T(2.6)-.03,1.446,t);return [h(y),y];}),[mix(f(1.44),h(1.44),.5),1.440],[f(1.446),1.446]],w,tint(paint,.5),PAINT,.010);
    box4(tilt,()=>2.460);box4(()=>2.680,()=>3.120);box4(()=>3.340,y=>4.160-.20*unit((y-1.40)/.34));
   }
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers ----
   line(bonnet,[...(hi?range(6,t=>[.150,t*.620]):[]),...range(close?12:hi?9:4,t=>{const d=mix(.170,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.780],[LID+.004,0]],.0070,deep,seal,.010);
   if(hi)for(let j=0;j<(close?10:6);j++){const x=.040+j*(close?.0640:.100);line(bonnet,[[1.420,x],[1.440,x]],.0080,deep,seal,.003);}
   if(close)rod([[.30,1.396,1.440],[.36,1.460,1.560],[.06,1.530,1.640]],.0050,ink,satin,5);
   // ---- flank: two doors a side whose shut lines are deep grooves, handles, the mirror, a plated strip on the skirt ----
   if(hi){line(side,dense([[1.560,1.330],[1.520,1.200],[1.500,.900],[1.560,.640],[1.560,.420],[2.560,.420],[2.570,.640],[2.560,1.330]],close?.10:.2),.0080,shut,seal,.004);
    line(side,dense([[2.570,.420],[3.080,.420],[3.110,.640],[3.200,.900],[3.330,1.100],[3.400,1.330]],close?.10:.2),.0080,shut,seal,.004);line(side,dense([[1.450,.402],[3.300,.402]],.2),.0060,shut,seal,.004);}
   for(const d of [2.360,3.140])blob(side,[[d,1.196,1.236],[d+.012,1.190,1.242],[d+.150,1.190,1.242],[d+.162,1.196,1.236]],paint,PAINT,.024,{n:8,across:3,r0:.014,r1:.014});
   if(hi){line(side,[[1.480,.250],[2.4,.250],[3.240,.250]],.0100,...chrome,.004);
    blob(side,[[.140,.720,.960],[.150,.700,.980],[.210,.700,.960],[.230,.730,.930]],amber,LENS,.006,{n:6,across:3,r0:.010,r1:.020});
    rod([[.880,1.330,1.720],[.980,1.360,1.700],[1.030,1.380,1.690]],.024,paint,PAINT);g.loft([[-.080,.30],[-.050,.82],[.020,1],[.050,.80]].map(([v,k])=>({z:dz(1.690+v),x:1.040,w:.170*k,top:1.420+.085*k,bot:1.420-.085*k,e:2.6})),{seg:close?16:8,sub:close?2:1,c:paint,m:PAINT});}
  });
  // shallow ribs pressed along the roof
  const ribY=(x,d)=>{let lo=0,up=1;for(let k=0;k<14;k++){const m=(lo+up)/2;if(screen(1,m,0)[2]-dz(0)<d)lo=m;else up=m;}return screen(1,lo,Math.min(.98,Math.abs(x)/Math.max(.01,screen(1,lo,1)[0])))[1];};
  if(hi)for(let j=-4;j<5;j++){const x=j*.120;rod(range(6,t=>{const d=mix(2.560,3.900,t);return [x,ribY(x,d)+.004,d];}),.0115,...(j%4?[paint,PAINT]:chrome),close?6:4);}
  if(hi)grid(g,range(close?10:6,t=>{const x=mix(-.42,.42,t);return [2.120,2.240,2.360].map(d=>[x,ribY(x,d)+.004,dz(d)]);}),[.016,.018,.022],gloss,true);
  if(!far){box(0,.215,2.30,1.40,.040,2.00,ink,satin);for(const d of [A,Z])rod([[-.70,G.rF,d],[.70,G.rF,d]],.048,coal,gloss,close?12:6);drum([0,G.rR,Z],'z',[[.0005,-.17],[.110,-.14],[.146,-.04],[.120,.08],[.0005,.15]],steel,METAL,close?20:8);
   for(const s of [-1,1])drum([s*.56,.250,4.560],'z',[[.0005,-.30],[.036,-.30],[.036,.10],[.030,.104],[.026,.06],[.0005,.05]],...chrome,close?16:6);}
  if(hero)tag(ctx,.800,stern(0,.800,.016)[2],1,'BLING 1',[.012,.012,.013],[.90,.74,.05],.260,.090);
 },
 };
}

export function openers04g(kit,api){
 return {
 // The lid turns up at the cowl, over a painted bay.
 escalade:coupeBay(kit,api,{LID,EDGE,half:.690,high:1.318,lip:9,D:-.010,Y:.370,start:.150,shelf:-.060,floor:.700}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES04G,wheels:WHEELS04G,features:features04g,openers:openers04g};
