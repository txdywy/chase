// The forward-control pick-up of the 2022 Red Line Club releases, in the form of road26.js: a cab over the front
// wheels, a white scallop along the sills and a blown V8 standing back to front in the bed.
// From the maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {STRIDE} from './mesh.js?v=4';
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {blownV8} from './road22d.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const FINE=[[0,.08,.18,.30,.44,.58,.72,.87,1],[0,.14,.32,.54,.76,1]];
// The bed: its two ends, half its width, its floor. The outline of a door.
const BED=[1.900,4.165,.800,.480],SEAM=[[.218,1.030],[.218,.600],[.240,.572],[1.262,.572],[1.284,.600],[1.284,1.030]];

export const SHAPES22H={
 // A blunt rounded nose under a deep leaning screen, flat sides, a low bed that stops short behind the wheels.
 hauler:{
  thin:true,front:1.033,length:4.277,fairing:.08,crisp:.012,clearance:.030,ownDoors:true,eye:.30,
  well:.560,shoulder:[.040,.036],sill:.120,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.350,-.130,.05,.95],[.425,-.205,.05,.95]],
  body:[[0,.836,.812,.880],[.03,.888,.860,.905],[.07,.930,.900,.922],[.12,.966,.930,.934],[.18,1.000,.950,.942],[.30,1.010,.965,.946],[.70,1.010,.972,.950],[1.29,1.000,.970,.950],[1.72,.985,.966,.950],[1.84,.964,.964,.950],[1.90,.963,.963,.950],[3.0,.958,.958,.950],[4.10,.946,.946,.944],[4.20,.944,.944,.936],[4.277,.936,.936,.922]],
  nose:[[.150,.100],[.180,.074],[.250,.070],[.270,.052],[.520,.040],[.560,.016],[.660,.006],[.760,0],[.812,.004]],
  tail:[[.180,.012],[.300,.006],[.640,0],[.860,.020],[.936,.050]],
  sweep:[.055,.030],
  roof:[[.215,1.110],[.285,1.300],[.350,1.470],[.405,1.590],[.470,1.650],[.62,1.686],[.95,1.708],[1.35,1.706],[1.55,1.690],[1.665,1.650],[1.715,1.560],[1.760,1.360],[1.800,1.080]],pull:.030,
  cabin:{a:.165,b:.420,c:1.660,d:1.835,base:.880,roof:.785,door:1.280,quarter:1.130,drop:.050,closed:true,crown:.040,round:.070,blend:.16,margin:[.935,.60],trim:.016,header:.110,pillarless:true,frit:1.045},
  lid:{open:BED[3]-.006,start:BED[0],end:BED[1],half:()=>BED[2],c:'#000000',m:[.8,0,0]},
  seat:1.280,trimming:['#e4dcc8','#c9bea4',true],cuts:FINE,
  bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f;},
  sideWidth(d,y,{w,axles}){
   // flat, a soft fold a hand under the rail, a lip round each opening, tucked in a little at the sill
   let o=0;axles.forEach(([a],k)=>{const [R,l]=k?[.425,.100]:[.350,.120],q=Math.hypot(d-a,Math.max(0,y-l))-R;o=Math.max(o,.020*smooth((.090-q)/.055));});
   return w-.018+.010*Math.exp(-(((y-.860)/.045)**2))-.012*smooth((y-.88)/.08)+.006*Math.sin(Math.PI*unit((y-.25)/.5))-.012*smooth((.24-y)/.12)+o;
  },
  hem:(d,open)=>Math.max(open,d<.70?.160:d>3.7?mix(.160,.185,unit((d-3.7)/.5)):.120),floor:d=>d>3.6?.300:.165,
 },
};

export const WHEELS22H={
 // plated discs with a ring of round holes, deep behind their rims
 hauler:{count:10,lip:.026,holes:[.122,.0200,1],caliper:'#33363a',dish:.040,polished:true,hub:true},
};

// The front edge of the cab's side at a height.
const rim=y=>{const R=[[.226,.960],[.232,1.110],[.300,1.300],[.366,1.470],[.421,1.590],[.462,1.650]],i=Math.max(1,R.findIndex(p=>p[1]>=y)),[a,b]=[R[i-1],R[i]];return mix(a[0],b[0],unit((y-a[1])/(b[1]-a[1])));};
// Points of the outside by (distance from the nose, height) over the belt too, and of the cab's back by (across, height).
const outside=ctx=>{
 const {side,pane,screen,bonnet}=ctx;
 const wall=(d,y,l=0)=>{if(y<=bonnet(d,.93)[1])return side(d,y,l);const p=pane(d,y);return [p[0]+l,p[1],p[2]];};
 const cab=(x,y,l=0)=>{let lo=0,hi=1;for(let k=0;k<16;k++){const m=(lo+hi)/2;if(screen(2,m,0)[1]>y)lo=m;else hi=m;}const w=screen(2,lo,1)[0],p=screen(2,lo,Math.min(1,Math.abs(x)/w));return [x,p[1],p[2]+l];};
 return {wall,cab};
};

export function features22h(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const tools=clubTools(kit),{letters}=tools,{dense}=forms26(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],clear=[.80,.81,.82],white=[.86,.855,.84],WHITE=C(.2,.02,.85),amber=[.86,.40,.02],orange=[.86,.14,.03],chrome=[steel,CHROME];
 const disc=(ctx,f,x,y,r,rings)=>{const {g,close,hero,hi}=ctx,n=close?(hero?22:12):hi?9:4;for(const [r0,r1,l0,l1,c,m] of rings)grid(g,range(n,t=>[[r0,l0],[r1,l1]].map(([k,l])=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l))),c,m);};
 return {
 hauler(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=tools.shop(ctx),{wall,cab}=outside(ctx),shut=tint(paint,.12);
  const at=(x,y,d)=>[x,y,dz(d)],[b0,b1,bw,bf]=BED,Z=S.front+G.WB;
  twin(()=>{
   // ---- face: lamps in long eyes that point at each other, four slats, a plain bumper ----
   {const n=close?(hero?9:5):hi?3:2,eye=(k,l)=>{const p=[];for(let j=0;j<=n;j++){const a=mix(-Math.PI/2,Math.PI/2,j/n);p.push(prow(.722+(.118+k)*Math.cos(a),.678+(.120+k)*Math.sin(a),l));}
     for(const [x,y] of [[.560,.782],[.430,.742],[.318,.686],[.306,.678],[.318,.670],[.430,.614],[.560,.574]])p.push(prow(x-(x<.45?k*1.2:0),y+Math.sign(y-.678)*(Math.abs(y-.678)>.001?k:0),l));p.push(p[0]);return p;};
    grid(g,(!hi?[[.012,.004],[0,.014]]:close?[[.030,.001],[.026,.014],[.014,.022],[.004,.018],[0,.006]]:[[.028,.002],[.016,.022],[0,.006]]).map(([k,l])=>eye(k,l)),hi?paint:steel,hi?PAINT:CHROME,true);
    if(hi)grid(g,[[.006,.019],[-.004,.022],[-.010,.007]].map(([k,l])=>eye(k,l)),...chrome,true);
    {const r=eye(-.006,.006),m=prow(.620,.678,.006);grid(g,[r,r.map(()=>m)],[.050,.054,.060],satin,true);}
    if(hi)for(let j=0;j<(close?5:3);j++){const y=.678+(j-(close?2:1))*(close?.034:.055),h=Math.abs(y-.678);line(prow,[[.345+h*1.9,y],[.640,y]],.0062,steel,METAL,.014);}
    disc(ctx,prow,.728,.678,.098,!hi?[[.0005,1,.030,.026,clear,LENS]]:[[.86,1.06,.024,.012,...chrome],[.0005,.88,.036,.024,clear,LENS]]);}
   {const ys=[.290,.352,.414,.476],end=.905;
    if(hi)blob(prow,[[-.01,.286,.500],[.500,.286,.500],[.515,.290,.496]],deep,grille,.004,{n:8,across:4,r0:0,r1:.006});
    for(const y of far?[.320,.440]:ys)grid(g,range(close?(hero?12:9):hi?6:2,t=>{const x=mix(0,end,t);return (close?[[-.004,.002],[.002,.026],[.014,.034],[.026,.030],[.034,.004]]:[[-.004,.002],[.014,.034],[.034,.004]]).map(([v,l])=>prow(x,y+v,l*(t===1?.3:1)));}),paint,PAINT,true);
    grid(g,range(close?12:hi?6:2,t=>{const x=mix(0,.915,t),k=t===1?.4:1;return (close?[[.158,.004],[.166,.030],[.200,.044],[.236,.042],[.254,.030],[.262,.004]]:[[.158,.004],[.200,.044],[.262,.004]]).map(([y,l])=>prow(x,y,l*k));}),paint,PAINT,true);
    blob(prow,[[.835,.392,.442],[.925,.392,.442]],amber,LENS,.034,{n:hi?6:2,across:3,r0:.012,r1:.012,rim:far?undefined:[.006,...chrome,.010]});}
   // ---- cab: white frame of the screen, white roof with a gutter, blank panel behind the door ----
   {const ts=range(close?9:hi?4:1,t=>mix(.02,1,t)),row=(t,u,l)=>{const p=screen(0,t,u);return [p[0]+l*.5,p[1]+l*.4,p[2]-l];};
    grid(g,ts.map(t=>[[.938,.003],[.952,.010],[.985,.012],[1.004,.004]].map(([u,l])=>row(t,u,l))),white,WHITE,false);
    grid(g,range(close?10:hi?3:1,u=>[[0,.006,.034],[0,.008,0],[.030,.010,0],[.095,.011,0],[.110,.004,0]].map(([t,l,h])=>{const p=row(t,u,l);return [p[0],p[1]-h,p[2]];})),white,WHITE,false);
    const n=close?(hero?8:6):hi?4:3,us=close?[0,.25,.5,.72,.88,.97,1]:hi?[0,.5,.9,1]:[0,.7,1];
    // (from the top of the screen back over the roof to the top of its rear face)
    const over=[...(far?[[0,.95]]:[[0,.915],[0,.930],[0,.965],[0,.990]]),...(far?range(n,t=>[1,t]):[[1,0],[1,.02],[1,.05],...range(n,t=>[1,mix(.10,.90,t)]),[1,.95],[1,.98],[1,1]]),...(far?[[2,.06]]:[[2,.02],[2,.05],[2,.085]])].map(([k,t],i,a)=>us.map(u=>{const p=screen(k,t,u),l=i===0||i===a.length-1?.002:.010;return [p[0]+(u===1?.004:0),p[1]+(k===1?l:.007),p[2]+(k-1)*l];}));
    grid(g,over,white,WHITE,true);
    const gut=range(close?6:3,t=>rail(mix(.520,1.620,t)));
    if(hi)grid(g,gut.map(p=>[[.002,.008],[.016,.002],[.018,-.014],[.004,-.022]].map(([l,h])=>[p[0]+l,p[1]+h,p[2]])),white,WHITE,true);}
   if(far)return;
   // The painted frame of the door's glass and the blank window pressed into the panel behind it. A ring runs from a
   // rounded opening `q` (lower front, lower rear, upper rear, upper front) out to `out`, by [share of the way, height].
   {const n=close?(hero?4:3):1,m=close?(hero?6:4):hi?2:1,dir=[[-1,-1],[1,-1],[1,1],[-1,1]];
    const ring=(q,out,rr,sec,front)=>{const I=[],O=[];q.forEach(([d,y],i)=>{const [u,v]=dir[i],e=q[(i+1)%4],o=out[(i+1)%4];
      for(let j=0;j<=n;j++){const a=j/n*Math.PI/2,s=i%2?Math.sin(a):Math.cos(a),c=i%2?Math.cos(a):Math.sin(a);I.push([d-u*rr+u*rr*s,y-v*rr+v*rr*c]);O.push(out[i]);}
      for(let j=1;j<m;j++){const t=j/m,h=mix(out[i][1],o[1],t);I.push([mix(d,e[0],t),mix(y,e[1],t)]);O.push([front&&i===3?rim(h):mix(out[i][0],o[0],t),h]);}});
     I.push(I[0]);O.push(O[0]);grid(g,(hi?sec:sec.slice(-2)).map(([k,l])=>I.map((p,i)=>wall(mix(p[0],O[i][0],k),mix(p[1],O[i][1],k),l))),paint,PAINT,false);};
    ring([[.352,1.122],[1.112,1.122],[1.082,1.556],[.462,1.556]],[[rim(.970),.970],[1.282,.970],[1.282,1.622],[rim(1.622),1.622]],.045,close?[[1,.004],[.55,.0045],[.12,.005],[.09,.012],[.03,.013],[0,.004]]:[[1,.005],[0,.006]],true);
    if(hi)ring([[1.372,1.105],[1.655,1.105],[1.622,1.515],[1.354,1.515]],[[1.340,1.073],[1.687,1.073],[1.654,1.547],[1.322,1.547]],.030,close?[[1,.001],[.72,.014],[.32,.014],[0,.001]]:[[1,.001],[.5,.012],[0,.001]]);}
   // Doors, the pressed frame round their glass, hinges, handle, the blank window behind them.
   if(hi){line(side,close?dense([...SEAM.slice(1,-1),[1.284,.950]],.10):[...SEAM.slice(1,-1),[1.284,.950]],.0052,shut,seal,.004);line(side,close?dense([[.218,.960],[.218,.185]],.10):[[.218,.960],[.218,.185]],.0060,shut,seal,.004);
    line(wall,close?dense([[1.286,1.600],[1.286,.985]],.08):[[1.286,1.600],[1.286,.985]],.0060,shut,seal,.010);}
   for(const y of [.905,.440]){const p=side(.222,y);if(hi)drum([p[0]+.006,y,.222],'y',[[.0005,-.052],[.022,-.048],[.026,-.020],[.026,.020],[.022,.048],[.0005,.052]],paint,PAINT,close?12:6);}
   if(hi)blob(side,[[1.080,.898,.922],[1.100,.892,.926],[1.225,.896,.924],[1.245,.900,.920]],...chrome,.024,{n:10,across:3,r0:.010,r1:.008});
   if(hi)blob(side,[[1.205,.858,.896],[1.232,.858,.896]],...chrome,.016,{n:4,across:3,r0:.006,r1:.006});
   // Wipers.
   if(close)g.tube(range(6,t=>{const p=screen(0,mix(.10,.22,t),mix(.05,.62,t));return [p[0],p[1]+.010,p[2]-.010];}),.0050,.0040,{sides:4,c:ink,m:satin,up:[0,1,0]});
   // The back of the cab: a wide window in a pressed frame.
   {const n=close?6:2,W=.430,y0=1.110,y1=1.470,r=.050,ring=(k,l)=>{const p=[[-.003,y1+k]];for(const [cy,a] of [[y1-r,0],[y0+r,1]])for(let j=0;j<=n;j++){const q=(a+j/n)*Math.PI/2;p.push([W-r+(r+k)*Math.sin(q),cy+(r+k)*Math.cos(q)]);}p.push([-.003,y0-k]);return p.map(([x,y])=>cab(x,y,l));};
    grid(g,[ring(.036,.001),ring(.028,.014),ring(.008,.014),ring(0,.006)],paint,PAINT,true);const v=ring(.002,.007);grid(g,[1,.5,0].map(k=>v.map(p=>{const q=cab(p[0]*k,p[1],.007);return q;})),[.050,.060,.070],gloss,true);
    if(close)grid(g,[ring(.002,.0125),ring(-.010,.0125)],ink,satin,true);}
   // ---- tail: a gate between two posts, round lamps, a ledge under it ----
   if(hi){line(stern,close?dense([[.690,.400],[.690,.925]],.08):[[.690,.400],[.690,.925]],.0070,shut,seal,.004);
    for(const x of [.715])grid(g,range(close?8:3,t=>[[-.012,.001],[-.006,.012],[.006,.012],[.012,.001]].map(([k,l])=>stern(x+k,mix(.400,.925,t),l))),paint,PAINT,true);}
   {const n=close?4:2,R=(w,a,b,r,l)=>{const p=[[-.003,b]];for(const [cy,s] of [[b-r,0],[a+r,1]])for(let j=0;j<=n;j++){const q=(s+j/n)*Math.PI/2;p.push([w-r+r*Math.sin(q),cy+r*Math.cos(q)]);}p.push([-.003,a]);return p.map(([x,y])=>stern(x,y,l));};
    if(hi)grid(g,[R(.505,.455,.690,.030,.001),R(.497,.463,.682,.028,.012),R(.485,.475,.670,.026,.012),R(.477,.483,.662,.024,.002)],paint,PAINT,false);}
   grid(g,range(close?10:4,t=>{const x=mix(0,.790,t);return (close?[[.330,.002],[.336,.036],[.350,.044],[.388,.044],[.400,.036],[.404,.002]]:[[.330,.002],[.366,.044],[.404,.002]]).map(([y,l])=>stern(x,y,l*(t===1?.5:1)));}),paint,PAINT,false);
   disc(ctx,stern,.850,.752,.066,!hi?[[.0005,1,.046,.036,orange,LIGHT]]:[[.90,1.28,.030,.002,paint,PAINT],[.84,.94,.036,.030,...chrome],[.0005,.88,.046,.036,orange,LIGHT]]);
   if(hi)for(const x of [.560,.640])grid(g,range(3,t=>[[-.014,.001],[-.006,.012],[.006,.012],[.014,.001]].map(([k,l])=>stern(x+k,mix(.200,.318,t),l))),paint,PAINT,true);
   if(hi)blob(stern,[[-.01,.186,.300],[.420,.186,.300],[.470,.186,.260]],deep,grille,.004,{n:8,across:3,r0:0,r1:.020});
   rod([[.290,.150,4.05],[.290,.150,4.305]],.036,...chrome,close?10:6);
   drum([.290,.150,4.305],'z',[[.036,-.020],[.036,0],[.025,.002]],...chrome,close?12:8);drum([.290,.150,4.304],'z',[[.027,0],[.0005,.001]],deep,grille,close?12:6);
  });
  // ---- the bed ----
  const edge=d=>bonnet(d,bw)[2]-dz(0),d0=edge(b0)+.004,d1=edge(b1)-.004,body=[tint(paint,.62),PAINT];
  twin(()=>{
   const y=d=>bonnet(d,bw)[1];
   grid(g,[d0,d1].map(d=>[[0,bf,dz(d)],[bw-.004,bf,dz(d)]]),...body);
   grid(g,range(far?1:hi?6:2,t=>{const d=mix(d0,d1,t);return [[bw-.022,bf,dz(d)],[bw-.018,y(d)-.040,dz(d)],[bw+.004,y(d)+.001,dz(d)]];}),...body);
   grid(g,[0,bw].map(x=>[[x,bf,dz(d0)],[x,y(d0),dz(d0)]]),...body);
   if(far)return;
   // tubs over the big rear tyres, round as barrels
   {const R=.400,N=hero?20:close?10:hi?6:4,arc=(r,x)=>range(N,t=>{const a=Math.PI*t;return [x,Math.max(bf+.002,.340+Math.sin(a)*r),dz(Z-Math.cos(a)*r)];});
    const rows=[arc(R,bw-.012),arc(R,.500),arc(R-.012,.482),arc(R-.050,.474)];grid(g,rows,...body,true);grid(g,[rows[3],rows[3].map(([x,,z])=>[x-.002,bf+.002,z])],...body);
    if(hi)grid(g,[arc(R+.006,.660),arc(R+.006,.640)],shut,seal,true);}
   // frame rails with a kick over the axle, cross members
   if(hi){grid(g,[[2.02,.500],[2.90,.500],[3.20,.560],[4.10,.560]].map(([d,h])=>[[.330,bf],[.330,h+.050],[.400,h+.050],[.400,bf]].map(([x,v])=>at(x,v,d))),paint,PAINT,true);
    for(const d of [2.16,2.40,3.95])box(.180,.520,d,.36,.050,.060,paint,PAINT);}
  });
  grid(g,range(3,u=>[bf-.02,bonnet(b1,bw)[1]-.004].map(v=>[mix(-bw,bw,u),v,dz(d1)])),...body);
  // ---- the engine, blower drive to the rear, scoop to the front, on its own cradle ----
  {const D=2.900,Y=1.150,s=g.n;blownV8(kit,ctx,tools,{D,Y,magneto:[.010,.011,.013]});
   // (turned about, and drawn up taller than those of the hot rods)
   const k=[1.12,1.38,.94],z=dz(D);for(let i=s;i<g.n;i++){const o=i*STRIDE,v=g.v;v[o]*=-k[0];v[o+1]=Y+(v[o+1]-Y)*(v[o+1]>Y?k[1]:1);v[o+2]=z-(v[o+2]-z)*k[2];const n=[-v[o+3]/k[0],v[o+4]/k[1],-v[o+5]/k[2]],l=Math.hypot(...n)||1;for(let j=0;j<3;j++)v[o+3+j]=n[j]/l;}
   const F=(rows,c,m,e=4)=>g.loft(rows.map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e})),{seg:far?6:hero?24:close?14:8,sub:1,c,m});
   box(0,.760,D+.02,.32,.36,.56,[.30,.31,.33],C(.36,.75,.1));
   if(hi){F([[2.10,.16,.560,.760],[2.30,.22,.540,.800],[2.52,.32,.520,.900],[2.60,.40,.520,.940]],[.40,.41,.43],C(.36,.75,.1),3);box(0,.560,D+.05,.40,.080,.60,ink,satin);}
   if(!far){F([[D-.150,.19,1.362,1.440],[D-.130,.21,1.362,1.446],[D+.150,.21,1.362,1.446],[D+.170,.19,1.362,1.440]],...chrome,5);
    if(close)for(const d of [D-.070,D+.080])box(0,1.400,d,.250,.044,.050,...chrome);}
   // the scoop: a rolled lip at its mouth, a flat wedge closing behind
   F([[2.655,.300,1.470,1.622],[2.642,.330,1.456,1.636],[2.656,.342,1.450,1.642],[2.686,.326,1.456,1.634],[2.800,.300,1.446,1.622],[3.060,.280,1.440,1.612],[3.110,.260,1.448,1.600],[3.122,.20,1.470,1.580]],...chrome,3.6);
   F([[2.662,.290,1.476,1.616],[2.668,.004,1.545,1.549]],deep,grille,3.6);
   if(close)for(const x of [-.075,0,.075])rod([[x,1.476,2.652],[x,1.616,2.652]],.0050,...chrome,5);
   twin(()=>{
    // Four pipes a side into one that runs back over the tub and out as a trumpet.
    const r=far?.046:.036;for(let j=0;j<4;j++)if(close||j%3===0){const d=D-.200+j*.130;g.tube([at(.270,1.030,d),at(.365,1.010,d+.030),at(.430,1.060+j*.012,d+.110),at(.462,1.120,3.180+j*.012)].filter((_,i)=>!far||i!==1),r,r,{sides:hero?10:close?6:4,c:steel,m:CHROME});}
    const p=[[.462,1.110,3.110],[.466,1.142,3.240],[.468,1.172,3.420],[.468,1.196,3.640],[.470,1.210,3.845]],w=[.056,.066,.060,.058,.062];
    g.loft(p.map(([x,y,d],i)=>({x,z:dz(d),w:w[i]*2,bot:y-w[i],top:y+w[i],e:2})),{seg:far?6:hero?20:close?11:8,sub:close?2:1,c:steel,m:CHROME});
    if(!far)drum([.470,1.212,3.878],'z',[[.062,-.012],[.069,-.004],[.067,.006],[.054,.004],[.050,-.030]],...chrome,close?(hero?20:12):7);
    if(!far)drum([.470,1.212,3.850],'z',[[.054,0],[.0005,.001]],deep,grille,10);
   });}
  if(far)return;
  // A cooler lying across the tail of the bed, its hoses; the word on the gate.
  if(hi){box(0,.640,4.060,.52,.220,.060,ink,grille);box(0,.756,4.060,.56,.022,.076,...chrome);rod([[-.200,.740,4.030],[-.190,.900,3.640],[-.090,1.030,3.240]],.022,ink,rubber,close?8:5);}
  if(close){letters(g,(x,y,l)=>stern(x,y,l),'CHASER',0,.573,.780,.110,white,enamel,{lift:.006,pen:.13});letters(g,(x,y,l)=>prow(-x,y,l),'CHASER',0,.660,.400,.062,...chrome,{lift:.005,pen:.10});}
  // ---- underneath ----
  box(0,.140,2.10,1.40,.020,1.70,ink,satin);rod([[-.70,G.rR,Z],[.70,G.rR,Z]],.046,ink,satin);drum([0,G.rR,Z+.03],'z',[[.130,-.10],[.130,.02],[.096,.066],[.0005,.084]],steel,METAL);rod([[-.70,G.rF,S.front],[.70,G.rF,S.front]],.030,ink,satin);
  // A bright ring of studs in each wheel's lip.
  for(const k of [0,1])hoop(ctx,k,[[(k?.236:.198)-.004,-.004],[(k?.236:.198),.006],[(k?.236:.198)+.006,.004]],...chrome,hero?30:close?20:12);
 },
 };
}

export function openers22h(kit,{doors}){
 return {
 // Two doors on a pale cabin perched over the front wheels.
 hauler(ctx,parts){
  doors(ctx,parts,{seam:SEAM,post:.250,top:1.600,hinge:[8,.925,.70,.222],wide:[.600,.960],lining:[.70,.66,.56],
   tub:{w:.780,y0:.500,d0:.300,d1:1.690,cushion:.20,ty:.05,rug:[.030,.031,.034]}});
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES22H,wheels:WHEELS22H,features:features22h,openers:openers22h};
