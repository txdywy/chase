// The desert truck that a toy maker drew in 1974, copper over bright steel, from a series of the Red Line Club of 2011: a short
// bed, a cage of bright bars for a cab, eight trumpets through the bonnet, its flanks cut high over the wheels. In the form of
// road11k.js, from photographs of the casting and the drawings on its card; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
// The rear edge of the bonnet, the length; the bed: its two ends, half width and floor; where paint gives way to steel.
const LID=1.340,L0=3.980,BED=[2.640,3.850,.760,.800],EDGE=.700;
const SEAM=[[1.560,1.170],[1.545,1.100],[1.545,.760],[1.575,.722],[2.400,.722],[2.430,.750],[2.436,.900],[2.436,1.175]];

export const SHAPES11M={
 bajabruiser:{
  thin:true,front:.810,length:L0,fairing:.10,crisp:.010,clearance:.055,ownDoors:true,eye:.14,
  shoulder:[.070,.055],sill:.420,flare:[0,.5,.6],sidewall:[.004,.004],
  arches:[[.462,.030,0,1],[.462,.030,0,1]],
  body:[[0,.970,.930,.820],[.06,1.012,.972,.850],[.20,1.062,1.020,.872],[.50,1.118,1.076,.888],[.90,1.164,1.122,.898],[1.30,1.188,1.154,.902],[1.60,1.188,1.168,.902],[2.46,1.174,1.162,.902],[2.58,1.166,1.166,.902],[3.60,1.152,1.152,.896],[3.85,1.140,1.140,.884],[L0,1.122,1.122,.864]],
  nose:[[.460,.110],[.560,.050],[.650,.012],[.720,0],[.880,.004],[.940,.020]],
  tail:[[.460,.080],[.540,.036],[.640,.008],[.720,0],[1.060,.004],[1.110,.014]],
  sweep:[.050,.040],
  roof:[[1.520,1.250],[1.620,1.410],[1.700,1.545],[1.760,1.640],[1.820,1.688],[1.920,1.704],[2.100,1.708],[2.340,1.704],[2.440,1.690],[2.490,1.640],[2.520,1.500],[2.550,1.260]],pull:.032,
  cabin:{a:1.450,b:1.770,c:2.470,d:2.585,base:.800,roof:.690,door:2.420,quarter:2.450,crown:.018,round:.040,blend:.20,margin:[.925,.86],trim:.016,drop:.040,header:.060,pillarless:true,frit:1.160,pull:[.060,.040,-.010,-.012],low:.760,paint:'#c2c5c9',roofHole:[.16,.86,.86]},
  lid:{open:BED[3]-.006,start:BED[0],end:BED[1],half:()=>BED[2],c:'#000000',m:[.8,0,0]},
  seat:2.120,trimming:['#1a1b1e','#8c8f94'],
  bonnet(d,x,{yc,yh,t,f}){
   if(d>2.56)return yh;
   // the middle stands proud between two folds that run back from the lamps
   const on=smooth((d-.06)/.14)*(1-smooth((d-1.22)/.14));
   return yc+(yh-yc)*f*f+on*.022*(1-smooth((x-mix(.470,.530,d))/.090));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a crease high on a flank that leans in above and below it
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.026*smooth((.150-q)/.060)*smooth((top-.030-y)/.10));});
   const c=y-.985;return w-.010-(c>0?.090:.050)*Math.abs(c)-.024*smooth((.60-y)/.18)+o;
  },
  hem:(d,open)=>Math.max(open,d<.34?.520:d>3.62?mix(.440,.500,smooth((d-3.62)/.25)):.420),floor:d=>d<.34?.500:d>3.62?.470:.430,
 },
};
export const WHEELS11M={
 // five broad plated blades over dark slots
 bajabruiser:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.026,polished:true,bright:true,hub:true,taper:[.70,1.05,1.55,2.10],cap:'#d9dcdf'},
};

export function features11m(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.016,.017,.019],amber=[.94,.34,.02],clear=[.80,.83,.86],silver=C(.22,.80,.30),alloy=[.56,.57,.59],chrome=[steel,CHROME],ruby=[.66,.020,.016],orange=[.82,.200,.014];
 return {
 bajabruiser(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,side,screen,rail,pane,bonnet,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),A=S.front,Z=A+G.WB,[b0,b1,bw,bf]=BED,pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,n=pick(20,12,7,4);
  const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];},form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:6,sub:1,c,m});
  const frame=['#c2c5c9'].map(()=>[.539,.558,.584])[0],bar=[frame,C(.24,.62,.35)];
  for(let i=0;i<g.n;i++){const o=i*17,d=g.v[o+2]-G.z0,y=g.v[o+1];if(g.v[o+16]<.5&&Math.abs(g.v[o])>.70&&Math.abs(g.v[o])<1&&y>.30&&(d<A-.36||d>Z+.36))g.v[o+1]=Math.max(y,S.hem(d,0));}
  twin(()=>{
   // ---- face: a dark opening from lamp to lamp, bars down it, round lamps in square cups, a plated bumper with a skid under it ----
   blob(front,[[-.02,.690,.880],[.800,.690,.880],[.824,.704,.866]],...chrome,.006,{n:close?12:5,across:3,r0:0,r1:.014});
   blob(front,[[-.02,.706,.864],[.560,.706,.864],[.574,.716,.854]],deep,grille,.012,{n:close?12:5,across:3,r0:0,r1:.010});
   if(!far)for(let i=0;i<pick(15,10,5,1);i++){const x=.020+i*pick(.0365,.055,.11,.2);grid(g,[.708,.862].map(y=>[[-.0055,.013],[0,.026],[.0055,.013]].map(([k,l])=>front(x+k,y,l))),...chrome,true);}
   if(hi)line(front,[[0,.785],[.560,.785]],.0070,...chrome,.026);
   {const m=pick(26,18,9,5),o=[.694,.785],r=.076,ring=(a,b,la,lb,c,q)=>grid(g,range(m,t=>[[a,la],[b,lb]].map(([k,l])=>front(o[0]+k*Math.cos(t*2*Math.PI),o[1]+k*Math.sin(t*2*Math.PI),l))),c,q);
    if(hi){ring(r+.010,r,.010,.040,...chrome);ring(r,r-.010,.040,.030,...chrome);}ring(r-.008,r*.5,.030,.042,clear,LENS);ring(r*.5,.0005,.042,.046,clear,LENS);}
   if(hi)blob(prow,[[.580,.930,.962],[.700,.924,.956]],amber,LENS,.008,{n:5,across:2,r0:.008,r1:.008,rim:[.005,...chrome,.010]});
   const beam=(f,a,sec,flip)=>grid(g,range(n,t=>{const u=a*t,q=.30+.70*smooth((a+.03-u)/.08);return sec.map(([y,l])=>f(u,y,l>0?l*q:l));}),...chrome,flip);
   beam(prow,1.03,far?[[.590,.02],[.625,.070],[.660,.02]]:[[.578,-.012],[.584,.050],[.600,.070],[.625,.076],[.650,.070],[.664,.050],[.670,-.012]],true);
   beam(stern,1.03,far?[[.560,.02],[.600,.060],[.640,.02]]:[[.552,-.012],[.558,.044],[.574,.062],[.600,.068],[.626,.062],[.640,.044],[.646,-.012]],false);
   grid(g,[[.120,.580],[.150,.500],[.260,.430],[.420,.410]].map(([d,y])=>[0,.30,.56].map(x=>[x,y,dz(d)])),alloy,silver);
   if(close)for(let i=0;i<3;i++)rod([[.10+i*.17,.560,.110],[.10+i*.17,.440,.250]],.012,...chrome,6);
   for(const [f,flip] of [[prow,true],[stern,false]])grid(g,(far?[.590,.462]:[.590,.560,.510,.466]).map((y,k)=>range(n,t=>f(.93*t,y,t>.99?-.01:k?.012:.004))),alloy,silver,flip);
   blob(stern,[[.690,.760,.980],[.800,.760,.980]],ruby,LIGHT,.014,{n:pick(8,6,3,2),across:close?4:2,r0:.012,r1:.012,rim:far?null:[.010,...chrome,.018]});
   if(close)blob(stern,[[.706,.780,.830],[.784,.780,.830]],clear,LENS,.020,{n:4,across:2,r0:.006,r1:.006});
   // ---- the steel below the paint: a sheet along the sill, a wide lip that climbs over each wheel in straight cuts ----
   const cut=[[-.640,.520],[-.560,.690],[-.400,.905],[.400,.905],[.560,.690],[.640,.520]],hole=[[-.500,.520],[-.452,.650],[-.330,.810],[.330,.810],[.452,.650],[.500,.520]];
   const R=.468,H=.425;for(const a of [A,Z]){const m=pick(26,16,9,5),end=a===A?a:a;
    grid(g,range(m,t=>{const q=mix(-.03,1.03,t)*Math.PI,cx=-Math.cos(q),sy=Math.sin(q);
     // a rounded rectangle rather than a circle for the outer edge
     const k=1/Math.pow(Math.abs(cx)**3.4+Math.abs(sy)**3.4,1/3.4),o=[a+cx*k*.565,H+sy*k*.505],i=[a+cx*R,H+sy*R];
     return (close?[[0,.001],[.05,.016],[.18,.022],[.60,.020],[.94,.026],[1,.010]]:[[0,.001],[.12,.020],[.94,.022],[1,.006]]).map(([v,l])=>{const d=Math.min(L0-.02,Math.max(.030,mix(o[0],i[0],v))),y=Math.max(S.hem(d,0)+.004,mix(o[1],i[1],v));return side(d,y,l);});}),alloy,silver,true);}
   const s0=A+.555,s1=Z-.555;grid(g,range(pick(10,7,4,2),t=>{const d=mix(s0,s1,t);return (close?[[EDGE+.006,.001],[EDGE-.004,.014],[EDGE-.030,.018],[.560,.018],[.440,.018],[.424,.002]]:[[EDGE+.004,.002],[EDGE-.020,.017],[.424,.010]]).map(([y,l])=>side(d,y,l));}),alloy,silver,true);
   for(const [p,q] of [[.030,.270],[Z+.545,L0-.030]])grid(g,range(3,t=>{const d=mix(p,q,t);return [[EDGE+.004,.001],[EDGE-.014,.013],[.560,.012],[.524,.002]].map(([y,l])=>side(d,y,l));}),alloy,silver,true);
   if(far)return;
   // four short pipes let into the sill behind the front wheel
   blob(side,[[1.450,.460,.560],[1.480,.440,.580],[1.880,.440,.580],[1.910,.460,.560]],deep,satin,.021,{n:close?8:4,across:3,r0:.012,r1:.012,rim:!hi?null:[.008,alloy,silver,.030]});
   for(let j=0;j<(hi?4:2);j++){const d=1.520+j*(hi?.095:.19);rod([[.860,.560,d],[.900,.520,d+.012],[.916,.455,d+.030]],.032,...chrome,pick(12,9,6,4));if(close)drum([.918,.424,d+.036],'y',[[.030,.03],[.020,.004],[.0005,.004]],deep,satin,10);}
   // ---- panel lines: bonnet, the doors, the joint of the bed; handles; the rim ----
   line(bonnet,dense([[.075,0],[.075,.560],[.095,.730],...range(hi?8:3,t=>{const d=mix(.14,LID-.02,t);return [d,mix(.752,.800,t)];}),[LID,.770],[LID+.004,0]],close?.07:.25),.0055,shut,seal,.004);
   if(hi)line(side,close?dense(SEAM,.12):SEAM,.0050,shut,seal,.004);line(side,dense([[2.590,.710],[2.590,1.150]],.12),.0060,deep,seal,.004);line(bonnet,[[2.604,0],[2.604,.860]],.0070,deep,seal,.002);
   blob(side,[[2.250,1.030,1.056],[2.264,1.024,1.062],[2.370,1.024,1.062],[2.384,1.030,1.056]],...chrome,.016,{n:8,across:3,r0:.010,r1:.010});
   line(bonnet,range(close?8:2,t=>[mix(b0,b1,t),.790]),.0110,alloy,silver,.008);
   // ---- the cage: bright sheet over the edges of the side opening, a round bead inside it, a bar above ----
   {const T=d=>rail(d)[1]-.004,y1=1.612,m=pick(12,8,4,2);
    grid(g,range(m,t=>{const d=mix(1.740,2.500,t);return range(3,u=>P(d,mix(Math.min(y1,T(d)-.004),T(d),u),.006));}),...bar);
    grid(g,range(3,t=>{const d=mix(2.392,2.500,t);return range(5,u=>P(d,mix(1.170,T(d),u),.006));}),...bar);
    if(hi)g.tube(dense([[1.590,1.222],[1.660,1.360],[1.752,1.545],[1.800,1.605],[1.850,1.620],[2.340,1.616],[2.384,1.590],[2.392,1.230],[2.360,1.206],[1.620,1.206],[1.590,1.222]],close?.10:.3).map(([d,y])=>P(d,Math.min(y,rail(d)[1]-.02),.008)),.0130,.010,{sides:pick(7,6,4,4),c:frame,m:silver});
    if(hi)g.tube([...range(8,t=>{const p=screen(0,mix(0,.97,t),.965);return [p[0]+.002,p[1]+.008,p[2]-.004];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.008,p[2]];})],.0170,.013,{sides:pick(8,6,4,4),c:frame,m:silver});}
   if(close)rod([[.24,1.196,1.460],[.32,1.250,1.540],[.05,1.310,1.590]],.0055,ink,satin,5);
   // ---- the bed's walls, two tall dampers over each back wheel ----
   const wall=[alloy,silver],e0=b0+.006,e1=b1-.006;
   grid(g,range(pick(8,5,3,1),t=>{const d=mix(e0,e1,t);return [[bw+.004,1.150-.008*t,dz(d)],[bw-.016,1.126-.008*t,dz(d)],[bw-.018,bf,dz(d)]];}),...wall);
   grid(g,range(pick(18,10,5,2),t=>[0,bw-.014].map(x=>[x,bf+(Math.round(t*18)%2&&close?.010:0),dz(mix(e0,e1,t))])),...wall);
   for(const k of [-.13,.13]){rod([[.600,bf-.02,Z+k*.6],[.560,1.270,Z+k]],.030,...chrome,pick(12,9,6,4));if(hi)rod([[.590,.880,Z+k*.7],[.568,1.170,Z+k*.93]],.046,orange,enamel,close?10:6);}
   rod([[.560,1.275,Z-.200],[.560,1.275,Z+.200]],.026,frame,silver,close?9:5);rod([[.560,1.275,Z+.170],[.640,.830,3.780]],.022,frame,silver,close?8:5);rod([[.560,1.275,Z-.170],[.705,1.480,2.500]],.024,frame,silver,close?9:5);
   // ---- the trumpets: a plated tray that stands on the bonnet, four to a side, each on its flange ----
   for(let j=0;j<4;j++){const d=.640+j*.125,y=bonnet(d,.10)[1]+.120;drum([.120,y,d],'y',far?[[.030,0],[.044,.260]]:hi?[[.040,-.020],[.040,.006],[.027,.014],[.026,.190],[.034,.226],[.047,.252],[.049,.260],[.042,.258],[.026,.215],...(close?[[.024,.10],[.0005,.10]]:[])]:[[.030,0],[.046,.260]],...chrome,pick(20,13,6,5));
    if(close)rod([[.120,y+.075,d],[.196,y+.030,d+.012]],.0085,...chrome,6);}
   if(hi)rod([[.200,bonnet(.6,.1)[1]+.146,.580],[.200,bonnet(1.05,.1)[1]+.146,1.080]],.014,...chrome,close?9:5);
  });
  {const h=d=>bonnet(d,0)[1];form(0,[[.560,.42,h(.56)-.03,h(.56)+.060],[.580,.46,h(.58)-.03,h(.58)+.076],[1.080,.46,h(1.08)-.03,h(1.08)+.076],[1.100,.42,h(1.10)-.03,h(1.10)+.060]],...chrome,{e:7,seg:18});
   form(0,[[.590,.32,h(.59)+.06,h(.59)+.112],[.604,.34,h(.60)+.06,h(.60)+.122],[1.056,.34,h(1.05)+.06,h(1.05)+.122],[1.070,.32,h(1.07)+.06,h(1.07)+.112]],...chrome,{e:6,seg:16});
   if(hi)twin(()=>line(bonnet,dense([[.520,0],[.520,.262],[1.136,.262],[1.136,0]],close?.05:.15),.0070,deep,seal,.005));
   if(hi)drum([0,h(.83)+.110,.828],'y',[[.034,0],[.040,.010],[.040,.050],[.026,.066],[.0005,.068]],orange,enamel,pick(18,12,7,5));}
  // ---- a round lamp in a copper pod on the front bar ----
  {const y=1.768,d=1.840;drum([0,y,d],'z',far?[[.0005,-.05],[.07,-.05],[.07,.03],[.0005,.08]]:[[.060,-.052],[.074,-.052],[.076,-.030],[.070,.020],[.048,.062],[.018,.082],[.0005,.084]],paint,PAINT,pick(28,18,9,6));drum([0,y,d-.050],'z',[[.0005,-.016],[.036,-.012],[.062,.002]],clear,LENS,pick(24,16,8,6));if(hi)box(0,1.700,d,.050,.030,.060,...chrome);}
  // ---- the load: a drum of fuel, the spare, a toolbox; the tail wall of the bed ----
  grid(g,range(3,u=>[bf-.02,1.140].map(y=>[mix(-bw,bw,u),y,dz(b1-.006)])),alloy,silver);grid(g,range(3,u=>[bf-.02,1.150].map(y=>[mix(-bw,bw,u),y,dz(b0+.006)])),alloy,silver,true);
  if(!far){
   drum([.020,.960,3.330],'y',[[.170,-.110],[.318,-.108],[.350,-.060],[.350,.040],[.322,.092],[.215,.096],[.205,.066]],ink,rubber,pick(36,22,10,6));drum([.020,.960,3.330],'y',[[.206,.066],[.196,.080],[.150,.040],[.080,.050],[.070,.080],[.0005,.084]],...chrome,pick(30,18,9,6));
   form(-.010,[[2.700,1.00,bf,bf+.250],[2.715,1.04,bf,bf+.262],[2.905,1.04,bf,bf+.262],[2.920,1.00,bf,bf+.250]],orange,enamel,{e:9,seg:16});if(close){for(const x of [-.34,.32])box(x,bf+.265,2.810,.040,.010,.214,...chrome);drum([.140,bf+.262,2.810],'y',[[.034,0],[.034,.022],[.0005,.026]],...chrome,16);}
   box(0,.450,2.05,1.30,.030,1.70,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.042,coal,satin,close?12:6);
   if(hi){drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.140,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);drum([-.22,G.rF,A],'z',[[.0005,-.12],[.100,-.06],[.140,.02],[.100,.12],[.0005,.15]],steel,METAL,close?20:8);rod([[0,G.rR+.02,Z-.15],[0,.480,1.90]],.036,ink,satin,8);}
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.060,.0010],[R-.062,.0060],[R-.080,.0060],[R-.082,.0010]],[.76,.050,.030],enamel);}
  if(hero)tag(ctx,.720,stern(0,.720,.012)[2],1,'BAJA 74',[.70,.18,.02],[.05,.05,.05],.240,.072);
 },
 };
}

export function openers11m(kit,{doors}){
 return {
 // Two short doors in the cage.
 bajabruiser(ctx,parts){doors(ctx,parts,{seam:SEAM,post:1.720,hinge:[8,.870,.95,1.560],wide:[.760,1.120],tub:{w:.74,y0:.480,d0:1.440,d1:2.560,cushion:.24,ty:.10,rug:[.030,.031,.034]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES11M,wheels:WHEELS11M,features:features11m,openers:openers11m};
