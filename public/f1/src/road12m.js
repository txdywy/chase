// The stainless gullwing of 1981, one of the 2012 Red Line Club releases, in the form of road12i.js: a flat wedge folded at the
// waist, four square lamps, a slatted back window between two sloping sails, doors that hang from a rib down the roof. From
// photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const FINE=[[0,.05,.12,.22,.32,.40,.46,.51,.57,.66,.77,.88,1],[0,.12,.28,.42,.50,.60,.76,.90,1]];
const L0=4.240,FOLD=.572;
// (marks: where the doors and the glass lie; a car on a shape of its own that says `marks:null` keeps the first drawing of them)
const FIRST={seam:[[1.440,.800],[1.436,.600],[1.500,.352],[1.530,.328],[2.330,.328],[2.366,.350],[2.440,.600],[2.480,.800]],plate:.700};
// the door leans back with the screen, its rear edge runs up and back to the slatted post
const MARKS={seam:[[1.456,.800],[1.516,.600],[1.590,.350],[1.622,.318],[2.462,.318],[2.500,.340],[2.690,.600],[2.826,.800]],plate:.655};

export const SHAPES12M={
 dmc:{
  thin:true,front:.920,length:L0,fairing:.08,crisp:.008,clearance:.034,ownDoors:true,eye:.12,
  shoulder:[.040,.034],sill:.180,flare:[0,.5,.6],sidewall:[.004,.004],
  arches:[[.330,.010,0,1],[.368,.010,0,1]],
  body:[[0,.642,.636,.836],[.04,.664,.656,.862],[.22,.704,.692,.908],[.55,.750,.736,.936],[.90,.796,.780,.946],[1.30,.842,.824,.950],[1.70,.850,.828,.950],[2.40,.856,.832,.950],[3.00,.868,.846,.948],[3.50,.880,.862,.942],[3.90,.888,.874,.926],[4.12,.890,.878,.904],[L0,.886,.874,.886]],
  nose:[[.200,.076],[.270,.026],[.330,.008],[.420,0],[.520,.004],[.536,.034],[.616,.072]],
  tail:[[.250,.100],[.330,.024],[.350,.004],[.520,0],[.545,.022],[.700,.050],[.860,.086]],
  sweep:[.090,.050],
  marks:MARKS,
  roof:[[1.450,.868],[1.620,.936],[1.780,1.000],[1.920,1.054],[2.040,1.098],[2.160,1.124],[2.340,1.134],[2.600,1.138],[2.820,1.130],[3.000,1.110],[3.240,1.066],[3.480,1.020],[3.720,.972],[3.920,.930],[3.990,.912]],pull:.060,
  cabin:{a:1.330,b:2.080,c:2.880,d:4.060,base:.800,roof:.590,door:2.790,quarter:3.840,taper:.760,crown:.012,round:.052,blend:.16,margin:[.945,.760],trim:.010,header:.040,frit:.840,pillarless:true,
   outline:[[1.700,.842,.842],[1.740,.842,.864],[1.880,.843,.940],[2.020,.843,1.012],[2.120,.844,1.052],[2.200,.844,1.070],[2.480,.846,1.080],[2.760,.848,1.080],[2.900,.849,1.074],[3.060,.850,1.050],[3.300,.854,1.004],[3.560,.860,.954],[3.760,.866,.916],[3.820,.870,.898],[3.840,.880,.884]]},
  seat:2.24,trimming:['#1b1c1f','#2c2d31'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a flat sheet with one straight fold on each side of the nose
   return yc+(yh-yc)*f*f-.006*smooth((x-.560)/.030)*smooth((d-.10)/.2)*(1-smooth((d-1.20)/.15));
  },
  sideWidth(d,y,{w,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.070-q)/.030)*smooth((top-.010-y)/.09));});
   // two flat planes that meet at the waist, the upper leaning in more than the lower
   return w+.020-.090*unit((y-FOLD)/.300)-.075*unit((FOLD-y)/.380)+o;
  },
  hem:(d,open)=>Math.max(open,d<.50?mix(.205,.185,smooth(d/.50)):d>3.90?mix(.185,.250,smooth((d-3.90)/.34)):.180),floor:d=>d<.50?.210:d>4?.250:.180,
 },
};
export const WHEELS12M={
 // five bright wedges, broad at the rim, over a dark well
 dmc:{count:5,width:.0300,lip:.026,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.80,1.15,1.75,2.40],cap:'#d9dcdf'},
};

export function features12m(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],grey=[.060,.062,.066],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 dmc(ctx){
  const {g,G,S,hero,close,hi,far,paint,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),M=S.marks||FIRST,n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const slab=(f,a,b,y0,y1,c,m,l,o={})=>blob(f,[[a,y0+.004,y1-.004],[a+.008,y0,y1],[b-.008,y0,y1],[b,y0+.004,y1-.004]],c,m,l,{n:close?6:3,across:2,r0:.004,r1:.004,...o});
  twin(()=>{
   // ---- nose: a dark panel between the bumper and the bonnet with two square lamps at each end ----
   blob(prow,[[-.02,.546,.618],[.760,.546,.618],[.800,.550,.612]],coal,satin,.004,{n,across:3,r0:0,r1:.010});
   for(const [a,b] of [[.512,.628],[.642,.758]]){slab(prow,a,b,.550,.616,...chrome,.010);slab(prow,a+.008,b-.008,.557,.609,clear,LENS,.015);if(close)for(let j=1;j<5;j++)line(prow,[[mix(a+.008,b-.008,j/5),.560],[mix(a+.008,b-.008,j/5),.606]],.0016,[.45,.47,.50],METAL,.019);}
   if(hi)for(let j=0;j<(hero?6:close?5:3);j++)line(prow,[[0,mix(.556,.610,j/(hero?5:close?4:2))],[.490,mix(.556,.610,j/(hero?5:close?4:2))]],.0040,grey,satin,.010);
   if(hi)line(prow,[[0,.534],[.400,.534],[.840,.534]],.0060,ink,seal,.004);
   if(hi)slab(prow,.560,.660,.430,.470,amber,LENS,.007,{rim:[.005,ink,satin,.009]});
   if(hi)blob(prow,[[-.02,.262,.312],[.560,.262,.312],[.600,.268,.306]],deep,grille,.004,{n,across:3,r0:0,r1:.012});
   if(hi)line(prow,[[0,.340],[.420,.340],[.820,.342]],.0060,shut,seal,.004);
   // ---- tail: a dark honeycomb of lamps on each side of the plate, the bumper's lip under it ----
   blob(stern,[[-.02,.590,.806],[.780,.590,.806],[.800,.594,.800]],ink,satin,.006,{n,across:4,r0:0,r1:.006});
   {const cols=!hi?1:3,rows=!hi?1:3,x0=.300,x1=.770;for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const a=mix(x0,x1,i/cols)+.006,b=mix(x0,x1,(i+1)/cols)-.006,y0=mix(.604,.792,j/rows)+.005,y1=mix(.604,.792,(j+1)/rows)-.005;
     slab(stern,a,b,y0,y1,j===2&&i>0?amber:j===1&&i===0?clear:ruby,j===1&&i===0?LENS:LIGHT,.012);}}
   if(close)for(const y of [.604,.667,.729,.792])line(stern,[[.296,y],[.774,y]],.0070,ink,satin,.018);
   if(close)for(const x of [.300,.457,.613,.770])line(stern,[[x,.602],[x,.794]],.0070,ink,satin,.018);
   if(hi)line(stern,[[0,.534],[.400,.534],[.850,.534]],.0060,ink,seal,.004);
   // ---- the dark strip along the fold, right round the car ----
   for(const [a,b] of [[.090,.548],[1.300,2.910],[3.750,4.180]])line(side,range(close?10:3,t=>[mix(a,b,t),FOLD]),.0200,ink,satin,.004);
   if(far)return;
   if(hi)for(const [a,b,c] of [[.180,.330,amber],[3.950,4.100,ruby]])blob(side,[[a,.600,.622],[a+.008,.598,.624],[b-.008,.598,.624],[b,.600,.622]],c,LENS,.004,{n:5,across:2,r0:.004,r1:.004,rim:!close?null:[.004,ink,satin,.006]});
   // ---- glass: black surrounds of the door's window, its small drop pane, the slats of the post ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.022,B=.846;
    if(S.marks){
     // the broad bright post behind the door with three black slits in it, a black line round each pane
     const Y=d=>{const o=S.cabin.outline;for(let i=1;i<o.length;i++)if(d<=o[i][0]){const k=(d-o[i-1][0])/(o[i][0]-o[i-1][0]);return [mix(o[i-1][1],o[i][1],k),mix(o[i-1][2],o[i][2],k)];}return o.at(-1).slice(1);};
     grid(g,range(close?4:2,u=>{const d=mix(2.752,3.006,u),[a,b]=Y(d);return range(close?4:1,v=>P(d-.012*v,mix(a-.006,b+.010,v),.005));}),ctx.paint,ctx.PAINT);
     for(const d of hi?[2.892,2.934,2.976]:[2.934])grid(g,[-1,1].map(k=>[.872,.960,1.054].map(y=>P(d+k*(hi?.013:.050)-.10*(y-.872),y,.009))),ink,satin);
     if(hi){const loop=(a,b)=>{const p=[];for(let i=0;i<=10;i++){const d=mix(a,b,i/10);p.push([d,Y(d)[1]]);}for(let i=10;i>=0;i--){const d=mix(a,b,i/10);p.push([d,Y(d)[0]]);}p.push(p[0]);return p;};line(P,loop(1.712,2.748),.013,ink,seal,.006);line(P,loop(3.012,3.830),.012,ink,seal,.006);
      line(P,[[1.950,B+.006],[1.985,.940],[2.480,.950],[2.520,B+.006]],.0085,ink,seal,.006);for(const d of [3.735,3.775,3.812])line(P,[[d,Y(d)[0]+.006],[d-.010,Y(d)[1]-.006]],.0100,coal,satin,.008);}
    }else{
    line(P,[[1.420,B],[1.620,T(1.62)-.012],[1.800,T(1.80)],[2.000,T(2.0)],[2.360,T(2.36)],[2.420,B+.004],[1.900,B],[1.420,B]],!hi?.020:.014,ink,seal,.005);
    if(hi)line(P,[[1.700,B+.012],[1.740,.940],[2.200,.944],[2.240,B+.012]],.0080,ink,seal,.006);
    // the post, broad and dark, with slats
    grid(g,range(2,u=>[B-.010,.960,T(2.5)].map(y=>P(mix(2.440,2.590,u)-.10*(y-B),y,.006))),ink,satin);
    if(close)for(let j=0;j<7;j++){const y=mix(.880,1.060,j/6);line(P,[[2.462-.10*(y-B),y],[2.568-.10*(y-B),y]],.0090,coal,satin,.014);}}}
   // ---- flank: door, bonnet and flap ----
   if(hi)line(side,dense(M.seam,close?.10:.18),.0050,shut,seal,.004);
   if(hi)line(bonnet,dense([[.070,0],[.070,.560],[.110,.590],[1.230,.690],[1.250,.640],[1.256,0]],.16),.0050,shut,seal,.004);
   if(hi)line(bonnet,[[.300,.420],[.300,.540],[.400,.548],[.400,.426],[.300,.420]],.0032,shut,seal,.003);
   if(close)for(const s of [0,.26])rod([[.10+s,.880,1.262],[.24+s,.900,1.330],[.42+s,.916,1.380]],.0050,ink,satin,5);
   {const o=S.marks?.150:0;blob(side,[[2.170+o,.520,.548],[2.180+o,.516,.552],[2.310+o,.516,.552],[2.320+o,.520,.548]],ink,satin,.005,{n:5,across:2,r0:.006,r1:.006});}
   if(hi)line(side,dense([[2.990,.640],[2.990,.760],[3.240,.770]],.1),.0036,shut,seal,.003);
   // door mirrors on short stalks
   if(hi){const o=S.marks?.160:0;rod([[.780,.838,1.560+o],[.880,.868,1.545+o]],.012,ink,satin);g.loft([[-.050,.60],[-.036,.92],[.030,1],[.042,.96]].map(([v,k])=>({z:dz(1.530+o+v),x:.940,w:.160*k,top:.892+.040*k,bot:.892-.040*k,e:4.5})),{seg:close?14:8,sub:close?2:1,c:ink,m:gloss});}
   // a slatted back window: five blades across from sail to sail
   for(let j=0;j<(close?6:hi?4:3);j++){const t=mix(.12,.86,j/(close?5:hi?3:2)),w=close?.105:.13;grid(g,[0,1].map(k=>range(close?6:3,u=>{const p=screen(2,t+w*(k-.5),u*.755);return [p[0],p[1]+(k?.010:.034),p[2]];})),ink,satin);
    if(close)grid(g,[0,1].map(k=>range(6,u=>{const p=screen(2,t-w*.5,u*.755);return [p[0],p[1]+(k?.034:.014),p[2]];})),coal,satin,true);}
   for(const x of [.430,.520])if(hi)drum([x,.250,4.120],'z',[[.0005,-.20],[.026,-.20],[.026,.03],[.021,.034],[.019,0],[.0005,-.01]],...chrome,close?14:8);
  });
  if(!far){
   if(hi)box(0,.180,2.120,1.40,.030,1.60,ink,satin);if(hi)for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.030,coal,gloss,close?12:6);
   drum([0,G.rR,Z+.02],'z',[[.0005,-.15],[.110,-.12],[.140,-.02],[.120,.10],[.0005,.16]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.700,stern(0,M.plate,.010)[2],1,'GULL 81',[.012,.012,.013],[.86,.86,.84],.300,.090);
 },
 };
}

export function openers12m(kit,{doors}){
 return {
 // The doors hang from the rib down the middle of the roof and take a slice of it with them, as on the casting.
 dmc(ctx,parts){doors(ctx,parts,{seam:MARKS.seam,post:1.480,hinge:[9,.090,1.128,2.40],roof:[2.100,2.840,.088],wide:[.400,.800],mirror:[.70,.82,1.60,1.80],tub:{w:.68,y0:.230,d0:1.330,d1:2.880,cushion:.15,ty:.17,rug:[.030,.031,.034]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12M,wheels:WHEELS12M,features:features12m,openers:openers12m};
