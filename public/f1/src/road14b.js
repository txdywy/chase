// A square-cut half-ton pick-up of 1983 on tall springs, from the 2014 Red Line Club series: two lamps stacked at each end
// of its grille, a hoop on the bumper, a cream band along each flank and a braced cradle over the rear axle in its bed. In
// the form of road18.js, whose engine bay it shares. From photographs of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {SHAPES18,openers18} from './road18.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2)),T0=SHAPES18.texas;
// The rear edge of the bonnet; the bed: its two ends, half width and floor. How much higher than the donor's its engine sits;
// the centre of the openings over the wheels.
const LID=1.340,BED=[2.800,4.640,.880,1.380],UP=.165,HUB=.780,L0=4.750;
const EDGE=d=>mix(.770,.815,smooth((d-.05)/1.2));

export const SHAPES14B={
 silverado:{
  ...T0,front:.770,length:L0,eye:.46,sill:.870,low:undefined,
  arches:[[.500,.2785,.02,.98],[.500,.2785,.02,.98]],
  body:[[0,1.600,1.565,.955],[.05,1.628,1.585,.968],[.15,1.642,1.596,.978],[.40,1.662,1.612,.984],[.80,1.684,1.634,.988],[1.15,1.700,1.654,.990],[1.38,1.708,1.672,.988],[1.55,1.712,1.686,.986],[2.46,1.716,1.700,.986],[2.60,1.716,1.712,.986],[2.66,1.715,1.715,.986],[4.50,1.715,1.715,.980],[4.70,1.710,1.710,.974],[L0,1.702,1.702,.964]],
  nose:[[.940,.060],[1.010,.032],[1.080,.014],[1.200,.008],[1.480,.004],[1.530,0],[1.565,.008]],
  tail:[[.980,.050],[1.050,.025],[1.120,.008],[1.200,0],[1.640,0],[1.690,.008]],
  sweep:[.030,.022],
  roof:[[1.560,1.835],[1.650,1.975],[1.740,2.095],[1.810,2.168],[1.900,2.206],[2.060,2.226],[2.320,2.232],[2.470,2.226],[2.555,2.204],[2.610,2.140],[2.650,2.015],[2.685,1.830]],
  cabin:{a:1.480,b:1.870,c:2.575,d:2.700,base:.880,roof:.770,door:2.515,quarter:2.570,crown:.026,round:.045,blend:.20,margin:[.930,.680],trim:.016,drop:.080,header:.075,pillarless:true,frit:1.650,pull:[.085,.050,-.010,-.012],low:1.030},
  lid:{open:BED[3]-.006,start:BED[0],end:BED[1],half:()=>BED[2],c:'#000000',m:[.8,0,0]},
  seat:2.18,trimming:['#1b1b1d','#6d6047'],
  bonnet(d,x,{yc,yh,t,f}){
   if(d>2.64)return yh;
   // flat, with a broad low rise down the middle and a fold beside each wing
   const on=smooth((d-.05)/.12)*(1-smooth((d-1.22)/.12));
   return yc+(yh-yc)*f*f+on*(.014*(1-smooth((x-.420)/.060))+.007*bump(x-.720,.030));
  },
  sideWidth(d,y,{w}){
   // a square shoulder, a crease above and below a flat band, tucked in at the sill
   return w-.004+.008*bump(y-1.585,.040)-.008*bump(y-1.36,.10)+.005*bump(y-1.100,.050)-.010*smooth((1.06-y)/.16)-.016*smooth((.950-y)/.08);
  },
  hem:(d,open)=>Math.max(open,d<.30?.930:d>4.36?mix(.910,.985,smooth((d-4.36)/.28)):.870),floor:d=>d<.30?.960:d>4.36?1.000:.890,
 },
};
export const WHEELS14B={
 // five broad plated arms round a deep well
 silverado:{count:5,width:.0330,lip:.036,twist:0,caliper:'#33363a',dish:.060,polished:true,bright:true,hub:true,taper:[1.35,1.05,1.10,1.60],cap:'#8d8f92'},
};

export function features14b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,grey,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{tag,turning,block}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.016,.017,.019],amber=[.80,.34,.02],clear=[.78,.80,.82],silver=C(.30,.80,.20),chrome=[steel,CHROME],lampRed=[.52,.012,.014],cream=[.80,.76,.64],bone=[.74,.74,.72];
 const beam=(ctx,f,a,b,n,sec,c,m,k=()=>1)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t),q=k(u);return sec.map(([y,l])=>f(u,y,l>0?l*q:l));}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 silverado(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.15),n=hero?20:close?10:hi?6:4,A=S.front,Z=A+G.WB,[b0,b1,bw,bf]=BED;
  const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};
  // The linings of the openings end with the wings at the nose and the tail.
  for(let i=0;i<g.n;i++){const o=i*17,d=g.v[o+2]-G.z0,y=g.v[o+1];if(g.v[o+16]<.5&&Math.abs(g.v[o])>.86&&Math.abs(g.v[o])<1&&y>.70&&(d<.28||d>4.34))g.v[o+1]=Math.max(y,S.hem(d,0));}
  twin(()=>{
   // Face: a plated frame from side to side; a dark mesh in two halves; two square lamps, one over the other, at each end.
   blob(front,[[-.02,1.150,1.552],[.885,1.150,1.552],[.905,1.166,1.538]],steel,CHROME,.008,{n:close?12:5,across:3,r0:0,r1:.012,rim:[.008,shut,PAINT,.006]});
   blob(front,[[-.02,1.172,1.532],[.590,1.172,1.532],[.604,1.184,1.520]],deep,grille,.014,{n:close?12:5,across:3,r0:0,r1:.012,rim:far?null:[.010,...chrome,.024]});
   if(!far){
    for(let j=1;j<(close?6:3);j++){const y=mix(1.172,1.532,j/(close?6:3)),w=j===3&&close?.012:.005;grid(g,range(close?3:1,t=>{const x=.590*t;return [[y-w,.016],[y-w*.6,.030],[y+w*.6,.030],[y+w,.016]].map(([v,l])=>front(x,v,l));}),...(w>.01?chrome:[[.24,.25,.27],silver]));}
    if(close)for(let i=0;i<14;i++){const x=.021+i*.042;grid(g,[1.176,1.528].map(y=>[-.0024,.0024].map(k=>front(x+k,y,.026))),[.18,.19,.21],silver,true);}
   }
   for(const [a,b] of [[1.182,1.340],[1.364,1.522]]){blob(front,[[.640,a,b],[.862,a,b]],clear,LENS,.016,{n:close?8:3,across:close?5:2,r0:.014,r1:.014,rim:far?null:[.012,...chrome,.030]});
    if(close)for(let i=1;i<6;i++)line(front,[[.640+i*.037,a+.012],[.640+i*.037,b-.012]],.0030,[.55,.57,.60],LENS,.019);}
   blob(prow,[[.910,1.400,1.500],[.990,1.400,1.500]],amber,LENS,.012,{n:4,across:2,r0:.006,r1:.006,rim:far?null:[.006,...chrome,.012]});
   // Bumpers: plated channels.
   const pick=s=>s.filter((_,i)=>close||[0,1,3,5,6].includes(i));
   beam(ctx,prow,0,1.080,n,pick([[1.128,-.012],[1.124,.066],[1.110,.084],[1.040,.092],[.966,.084],[.950,.066],[.946,-.012]]),...chrome,u=>.30+.70*smooth((1.085-u)/.05));
   beam(ctx,stern,0,1.040,n,pick([[1.120,-.012],[1.116,.068],[1.102,.084],[1.040,.092],[.982,.084],[.968,.066],[.964,-.012]]),...chrome,u=>.30+.70*smooth((1.045-u)/.05));
   if(hi)blob(prow,[[.560,1.012,1.066],[.740,1.012,1.066]],amber,LENS,.092,{n:6,across:3,r0:.010,r1:.010,rim:[.006,...chrome,.096]});
   // A hoop of bright tube on the bumper.
   rod([[0,1.468,-.105],[.330,1.468,-.105],[.385,1.450,-.105],[.412,1.400,-.105],[.440,1.200,-.105],[.455,1.040,-.100]],.026,bone,enamel);
   if(hi){rod([[0,1.300,-.105],[.424,1.300,-.105]],.018,bone,enamel);rod([[.250,1.300,-.105],[.250,1.468,-.105]],.014,bone,enamel);}
   // Tail: a tall lamp in each post.
   blob(stern,[[.850,1.200,1.500],[.950,1.200,1.500]],lampRed,LIGHT,.016,{n:close?8:3,across:close?4:2,r0:.012,r1:.012,rim:far?null:[.012,...chrome,.020]});
   if(close)blob(stern,[[.868,1.220,1.275],[.934,1.220,1.275]],clear,LENS,.022,{n:4,across:2,r0:.006,r1:.006});
   // A pressed lip round each opening.
   for(const a of [A,Z]){const m=far?6:hero?23:close?12:hi?7:5,sec=[[.572,-.004],[.560,.018],[.542,.030],[.520,.032],[.504,.026],[.499,-.030]].filter((_,i)=>close||[0,1,3,5].includes(i));
    grid(g,range(m,t=>{const q=mix(.030,.970,t)*Math.PI,k=.35+.65*smooth(Math.min(t,1-t)/.10);return sec.map(([r,l])=>{const y=HUB+r*Math.sin(q),d=Math.max(.012,a-r*Math.cos(q));return side(d,Math.max(.874,y),l>0?l*k:l);});}),paint,PAINT,true);}
   // A lip round the top of the bed.
   line(bonnet,range(close?8:2,t=>[mix(b0,b1,t),.930]),.0100,tint(paint,.7),PAINT,.006);
   if(far)return;
   // Panel lines: bonnet, door, the gap behind the cab.
   line(bonnet,[[.060,0],[.060,.560],[.072,.740],...range(hi?8:3,t=>{const d=mix(.110,LID-.02,t);return [d,EDGE(d)+.004];}),[LID,.780],[LID+.004,0]],.0060,shut,seal,.004);
   const door=[[1.560,1.680],[1.540,1.600],[1.540,.915],[1.556,.898],[2.580,.898],[2.596,.915],[2.596,1.690]];
   if(hi)line(side,close?dense(door,.12):door,.0052,shut,seal,.004);
   line(side,close?dense([[2.735,.875],[2.735,1.700]],.12):[[2.735,.875],[2.735,1.700]],.0085,deep,seal,.004);line(bonnet,[[2.745,0],[2.745,.930]],.0085,deep,seal,.002);
   blob(side,[[2.400,1.600,1.628],[2.420,1.594,1.634],[2.530,1.596,1.632],[2.552,1.600,1.626]],...chrome,.024,{n:10,across:3,r0:.010,r1:.010});
   if(hi)line(side,[[.300,.905],[4.330,.905]].flatMap(([d,y],i,l)=>i?[]:range(8,t=>[mix(1.300,3.200,t),y])),.012,tint(paint,.55),PAINT,.004);
   // A pale moulding right round each side window; painted posts, a quarter light.
   const top=d=>rail(d)[1]-.050,sheet=(a,b,y0,y1,l=.007)=>grid(g,range(close?4:1,u=>{const d=mix(a,b,u);return range(close?5:2,t=>P(d,mix(y0,y1(d),t),l));}),paint,PAINT);
   grid(g,range(close?10:4,t=>{const d=mix(1.590,2.560,t);return [1.690,1.728].map(y=>P(d,y,.007));}),paint,PAINT,true);sheet(2.505,2.572,1.690,top);
   if(hi){const y=top(2.45)-.018;line(P,[[1.655,1.742],[1.730,1.850],[1.830,1.990],[1.905,y-.030],[1.950,y-.004],...range(4,t=>[mix(2.02,2.430,t),y]),[2.474,y-.018],[2.491,y-.060],...range(3,t=>[2.497,mix(2.040,1.790,t)]),[2.487,1.752],[2.450,1.738],...range(4,t=>[mix(2.360,1.720,t),1.736]),[1.655,1.742]],.0125,cream,gloss,.010);
    g.tube([[1.905,1.740],[1.910,1.880],[1.925,2.060]].map(([d,v])=>P(d,v,.005)),.0080,.0080,{sides:close?6:4,c:ink,m:satin,up:[0,1,0]});}
   // Mirrors on their arms.
   rod([[.985,1.600,1.700],[1.100,1.740,1.690],[1.105,1.800,1.690]],.010,...chrome);
   g.loft([[-.026,.55],[-.014,.92],[.006,1],[.016,.95]].map(([v,k])=>({z:dz(1.690+v),x:1.108,w:.130*k,top:1.870+.085*k,bot:1.870-.085*k,e:3.4})),{seg:close?14:8,sub:1,c:steel,m:CHROME});
   if(close)for(let j=0;j<8;j++){const x=.060+j*.085;grid(g,[-1,1].map(k=>[1.385,1.425].map(d=>bonnet(d,x+k*.026,.004))),deep,seal,true);}
   // Tailgate: a band of brushed metal let into it, its seams and the hinge at each end.
   blob(rear,[[-.02,1.340,1.450],[.760,1.340,1.450],[.775,1.350,1.440]],[.50,.51,.52],silver,.006,{n:close?12:4,across:3,r0:0,r1:.010,rim:[.010,...chrome,.010]});
   blob(rear,[[-.02,1.178,1.318],[.766,1.178,1.318],[.778,1.186,1.310]],cream,gloss,.004,{n:close?12:4,across:3,r0:0,r1:.008});
   line(stern,[[.800,1.150],[.800,1.690]],.0065,deep,seal,.004);if(hi)line(rear,[[0,1.160],[.795,1.160]],.0060,deep,seal,.004);
   // A plated tube below the door, on two brackets; a tapering bar from the frame to the rear axle.
   rod([[.930,.760,1.500],[.965,.760,1.560],[.965,.760,2.640],[.930,.760,2.700]],.034,...chrome,hero?14:close?9:5);if(hi)for(const d of [1.700,2.500])rod([[.965,.760,d],[.700,.850,d]],.020,ink,satin,6);
   grid(g,[[1.980,.840,.760],[Z-.10,G.rR+.060,G.rR-.060]].map(([d,a,b])=>[[.640,a],[.700,a],[.700,b],[.640,b]].map(([x,y])=>[x,y,dz(d)])),bone,satin);
   // Two long dampers over each wheel, in their towers.
   for(const a of [A,Z])for(const k of [-.150,.150]){rod([[.690,G.rF+.02,a+k*.6],[.720,1.250,a+k]],.030,bone,satin,close?9:5);if(close)rod([[.708,.900,a+k*.83],[.720,1.250,a+k]],.040,coal,satin,9);}
  });
  if(hi)drum([0,1.300,-.112],'z',[[.0005,-.020],[.062,-.016],[.080,0],[.084,.012]],clear,LENS,hero?20:12);
  // ---- the bed: a painted floor; over the axle a dark opening with a braced cradle, four pale blocks at its corners ----
  const edge=d=>bonnet(d,bw)[2]-dz(0),d0=edge(b0)+.004,d1=edge(b1)-.004,wall=[tint(paint,.62),PAINT],q=.480;
  twin(()=>{
   const top=1.7145,rib=far||!hi?1:close?8:4;grid(g,[d0,d1].map(d=>range(rib*2,t=>{const i=Math.round(t*rib*2);return [t*(bw-.012),bf+(i%2?.010:0),dz(d)];})),...wall,true);
   grid(g,range(far?1:hi?6:2,t=>{const d=mix(d0,d1,t);return [[bw-.018,bf,dz(d)],[bw-.016,top-.028,dz(d)],[bw+.004,top,dz(d)]];}),...wall);
   grid(g,[0,bw].map(x=>[[x,bf,dz(d0)],[x,top-.001,dz(d0)]]),...wall);
   grid(g,[Z-q,Z+q].map(d=>[0,.640].map(x=>[x,bf+.014,dz(d)])),deep,satin,true);
   if(far)return;
   rod([[0,bf+.040,Z-q],[.560,bf+.040,Z-q],[.560,bf+.040,Z+q],[0,bf+.040,Z+q]],.026,bone,enamel,close?8:5);
   for(const s of [-1,1])box(.560,bf+.060,Z+s*(q-.070),.190,.110,.260,bone,enamel);
   rod([[.560,bf+.050,Z],[.560,bf+.200,Z]],.060,coal,satin,close?14:6);if(close)drum([.560,bf+.200,Z],'y',[[.074,-.02],[.074,.012],[.0005,.016]],...chrome,16);
  });
  grid(g,range(3,u=>[bf-.02,1.7135].map(y=>[mix(-bw,bw,u),y,dz(d1)])),...wall);
  if(!far)for(const s of [-1,1])rod([[-.480*s,bf+.055,Z-q+.06],[.480*s,bf+.055,Z+q-.06]],.022,bone,enamel,close?8:5);
  if(hi){box(-.480,bf+.095,b0+.250,.560,.170,.220,[.80,.80,.78],enamel);if(close){box(-.480,bf+.183,b0+.250,.520,.010,.180,[.62,.62,.60],satin);for(const x of [-.60,-.36])box(x,bf+.120,b0+.364,.050,.050,.012,...chrome);}}
  if(far)return;
  if(close)letters(g,(x,y,l)=>rear(x,y,l),'TRAILHAND',0,1.395,.760,.060,ink,enamel,{lift:.012,pen:.20,gap:1.6});
  if(hero)tag(ctx,1.040,rear(0,1.040,.102)[2],1,'LIFT 83',[.10,.012,.014],[.90,.88,.80],.260,.090);
  // ---- underneath: frame, leaf springs, two live axles, shafts to the transfer box ----
  const y=G.rF;
  twin(()=>{
   rod([[.40,.900,.14],[.40,.890,A+.5],[.42,.830,1.60],[.42,.830,Z-.80],[.44,.900,Z-.30],[.44,.920,4.62]],.040,ink,satin,close?8:4);
   for(const a of [A,Z]){const f=a-.56,b=a+.56;if(hi)grid(g,range(close?8:3,t=>{const d=mix(f,b,t),h=y+.070+.160*(2*t-1)**2;return [[.485,h],[.585,h],[.585,h-.040],[.485,h-.040],[.485,h]].map(([x,v])=>[x,v,dz(d)]);}),coal,satin);
    if(close){rod([[.60,y+.02,a+.05],[.54,1.000,a+.18]],.030,[.60,.60,.58],enamel,10);box(.535,y+.02,a,.120,.120,.150,ink,satin);}}
   drum([.560,.880,4.560],'z',[[.036,-.42],[.038,.030],[.030,.030],[.030,-.04]],...chrome,close?14:7);
  });
  for(const [k,a] of [A,Z].entries()){const x=k?0:-.22;rod([[-.74,y,a],[.74,y,a]],.048,ink,satin,close?12:6);if(hi)drum([x,y,a],'z',[[.0005,-.15],[.085,-.14],[.140,-.06],[.150,.02],[.100,.10],[.0005,.13]],ink,satin,hero?18:close?10:6);
   if(hi){const s=k?1:-1,at=[x,y,a+s*.02];drum(at,'z',(s<0?[[.0005,-.165],[.090,-.150],[.146,-.070],[.152,-.050]]:[[.152,.050],[.146,.070],[.090,.150],[.0005,.165]]),[.60,.61,.63],silver,hero?18:close?10:6);}}
  if(hi){box(0,.850,1.900,.36,.20,.56,ink,satin);rod([[-.20,y+.03,A+.12],[-.14,.800,1.66]],.032,ink,satin,8);rod([[0,y+.03,Z-.15],[0,.790,2.16]],.036,ink,satin,8);}
  // The blocks of the tread, pale lettering round each wall.
  for(const k of [0,1])for(const s of [-1,1])if(close)turning(ctx,k,s,()=>{const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=s*(k?G.trackR:G.trackF)/2;
   if(hero)for(let j=0;j<14;j++)for(const q of [-1,1]){const a=j*Math.PI/7+(q>0?.22:0),c=Math.cos(a),e=Math.sin(a);block(g,(u,v,w)=>{const v1=(R-.012+w)*c-u*e,l=(R-.012+w)*e+u*c;return [X+q*.108+v,R+v1,z+l];},.108,.140,.018);}
   for(const [w,turn] of [['TRAIL',0],['BOSS',Math.PI]])letters(g,(u,v,l)=>{const a=turn-s*u/.400,r=.400+v;return [X+s*(.1665+l),R+r*Math.cos(a),z-r*Math.sin(a)*-1];},w,0,0,w==='TRAIL'?.400:.330,.056,[.86,.86,.84],enamel,{lift:.004,pen:.20,gap:1.6});});
 },
 };
}

export function openers14b(kit,{lid,tools,moving,each}){
 // The donor's bonnet and engine bay, moved up to this truck's height; its block in orange.
 const lift=c=>c&&c[2]===.36?[.60,.13,.015]:c,pts=l=>l.map(([x,y,d])=>[x,y+UP,d]);
 const raised=ctx=>{const t=tools(ctx);return {...t,box:(x,y,d,w,h,l,c,...r)=>t.box(x,y+UP,d,w,h,l,lift(c),...r),rod:(p,...r)=>t.rod(pts(p),...r),pipe:(p,...r)=>t.pipe(pts(p),...r),form:(x,rows,...r)=>t.form(x,rows.map(([d,w,b,q])=>[d,w,b+UP,q+UP]),...r),drum:([x,y,d],...r)=>t.drum([x,y+UP,d],...r),cap:(x,y,...r)=>t.cap(x,y+UP,...r)};};
 const hinge=h=>[h[0],h[1],h[2]+UP,h[3]];
 const donor=openers18({...kit,grid:(g,rows,...r)=>kit.grid(g,rows.map(l=>l.map(([x,y,z])=>[x,y+UP,z])),...r)},{lid:(ctx,parts,o)=>lid(ctx,parts,{...o,hinge:hinge(o.hinge),floor:o.floor+UP}),tools:raised,moving:(ctx,h,f)=>moving(ctx,hinge(h),f),each});
 return {silverado:donor.texas};
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES14B,wheels:WHEELS14B,features:features14b,openers:openers14b};
