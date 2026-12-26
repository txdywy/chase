// The four-door off-roader of 1988 on tall tyres, a collector car of 2014: slab sides under a deep glasshouse, a full-width plated face with a winch and
// two yellow lamps on the bumper. From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.700,.770,unit(d/1.4)),LID=1.480,L0=4.620;

export const SHAPES14I={
 wagoneer:{
  thin:true,front:.840,length:L0,fairing:.10,crisp:.010,clearance:.040,ownDoors:true,eye:.20,well:.40,
  shoulder:[.044,.038],sill:.765,flare:[0,.5,.6],sidewall:[.002,.002],
  arches:[[.520,.100,.140,.860],[.520,.100,.140,.860]],
  body:[[0,1.332,1.316,.880],[.05,1.358,1.342,.908],[.20,1.380,1.362,.926],[.84,1.402,1.382,.940],[1.50,1.416,1.396,.945],[3.00,1.414,1.402,.945],[4.20,1.408,1.396,.942],[4.55,1.402,1.390,.932],[L0,1.388,1.376,.912]],
  nose:[[.765,.060],[.860,.040],[.960,.030],[1.000,.012],[1.150,0],[1.300,.004]],
  tail:[[.765,.050],[.840,.020],[.960,.006],[1.150,0],[1.360,.012]],
  sweep:[.040,.030],
  roof:[[1.560,1.440],[1.700,1.560],[1.840,1.684],[1.950,1.770],[2.060,1.814],[2.300,1.834],[2.800,1.844],[3.600,1.842],[4.100,1.832],[4.260,1.816],[4.340,1.772],[4.420,1.660],[4.500,1.540],[4.570,1.430]],pull:.040,
  cabin:{a:1.520,b:2.000,c:4.290,d:4.585,base:.866,roof:.716,door:2.660,quarter:4.260,drop:.040,flat:true,crown:.034,round:.070,blend:.14,margin:[.935,.920],trim:.012,header:.090,pillarless:true,frit:1.396,pull:[.060,.040,-.006,-.010]},
  seat:2.300,trimming:['#2a2420','#4a3426'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a broad flat middle between two folds, a shallow step in front of the screen
   const k=smooth((d-.03)/.10)*(1-smooth((d-1.42)/.10));
   return yc+(yh-yc)*f*f+k*(.022*(1-smooth((x-.440)/.060))+.012*bump(x-.800,.050));
  },
  sideWidth(d,y,{w,t,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r-.100))-r;o=Math.max(o,.014*smooth((.075-q)/.050)*smooth((1.300-y)/.10));});
   return w-.004-.010*smooth((y-1.300)/.08)+.006*bump(y-1.262,.022)-.030*smooth((.93-y)/.18)+o;
  },
  hem:(d,open)=>Math.max(open,.765),floor:()=>.775,
 },
};
export const WHEELS14I={
 // a coloured steel disc with six oblong holes in it behind a deep bright lip
 wagoneer:{matt:true,count:6,lip:.030,twist:0,holes:[.122,.0280,1.5],caliper:'#1c1d20',dish:.030,cap:'#c8ccd0',capRadius:.040},
};

export function features14i(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022],milk=[.80,.78,.71],yolk=[.88,.62,.04];
 return {
 wagoneer(ctx){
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
   // ---- face: one plated frame from wing to wing round square lamps and a black opening with level bars; amber lamps under the lamps ----
   blob(prow,[[-.02,1.040,1.296],[.800,1.040,1.296],[.862,1.052,1.286]],...chrome,.010,{n,across:4,r0:0,r1:.018,rim:!hi?null:[.008,...chrome,.004]});
   blob(prow,[[-.02,1.078,1.276],[.520,1.078,1.276],[.536,1.086,1.270]],deep,grille,.014,{n,across:3,r0:0,r1:.008,rim:!hi?null:[.006,...chrome,.022]});
   for(let j=0;j<(close?4:hi?3:1);j++){const y=mix(1.112,1.242,j/(close?3:2))||1.18;beam(prow,0,.520,[[y-.010,.012],[y-.007,.026],[y+.007,.028],[y+.010,.012]]);}
   if(close)for(let j=0;j<9;j++)line(prow,[[.030+j*.058,1.084],[.030+j*.058,1.270]],.0024,[.20,.21,.22],METAL,.018);
   pill(prow,.572,.812,1.108,1.278,[ink,satin],.014,[.008,...chrome,.026]);pill(prow,.592,.792,1.124,1.262,[clear,LENS],.022,[.005,...chrome,.026]);
   if(close)for(let j=0;j<5;j++)line(prow,[[.614+j*.039,1.130],[.614+j*.039,1.256]],.0018,[.62,.64,.66],LENS,.0245);
   pill(prow,.600,.812,1.052,1.088,[amber,LENS],.016,[.005,...chrome,.020],.006);
   // ---- the front bumper turns the corner; on it a winch and two yellow lamps ----
   beam(prow,0,1.110,close?[[.792,-.03],[.796,.070],[.812,.104],[.850,.116],[.900,.112],[.926,.096],[.934,.060],[.936,-.03]]:[[.792,-.02],[.810,.104],[.920,.100],[.936,-.02]]);
   if(hi){const p=prow(.420,1.030,0)[2]-dz(0),q=prow(0,.95,0)[2]-dz(0);
    drum([.420,1.026,p-.050],'z',[[.0005,.060],[.050,.052],[.080,.024],[.088,-.006],[.082,-.014]],...chrome,close?22:10);drum([.420,1.026,p-.050],'z',[[.082,-.012],[.050,-.022],[.0005,-.026]],yolk,LENS,close?22:10);rod([[.420,.930,p-.050],[.420,.950,p-.050]],.014,ink,satin,5);
    drum([0,.990,q-.050],'x',[[.0005,-.24],[.050,-.24],[.050,.24],[.0005,.24]],ink,satin,close?18:9);box(.200,.985,q-.046,.070,.110,.110,...chrome);box(.075,.985,q-.046,.030,.120,.120,...chrome);drum([.140,.990,q-.050],'x',[[.0005,-.03],[.058,-.028],[.058,.028],[.0005,.03]],[.30,.31,.33],METAL,close?18:9);
    rod([[.05,.935,q-.110],[.05,.965,q-.095]],.012,steel,CHROME,5);}
   // ---- tail: the gate, tall lamps in the corners, a bumper with a step ----
   beam(stern,0,1.080,close?[[.792,-.03],[.796,.060],[.812,.090],[.850,.100],[.900,.096],[.926,.082],[.934,.050],[.936,-.03]]:[[.792,-.02],[.810,.090],[.920,.086],[.936,-.02]]);
   pill(stern,.760,.868,1.010,1.260,[ruby,LIGHT],.010,[.007,...chrome,.018],.014);if(hi)pill(stern,.774,.854,1.024,1.080,[clear,LENS],.014,[.003,...chrome,.016],.006);
   if(hi)line(stern,dense([[0,.965],[.690,.965],[.716,.990],[.716,1.340],[.690,1.366]],.1),.0060,deep,seal,.004);
   if(hi)pill(stern,-.02,.120,1.262,1.296,[ink,satin],.006,[.004,...chrome,.012],.006);
   // ---- the glass of the four doors and the load bay: painted posts between the panes, one bright line round them ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,m=close?8:3,slant=y=>1.700+.330*unit((y-1.432)/.33);
    for(const [a,b] of [[2.600,2.690],[3.420,3.500]])grid(g,range(hi?6:3,t=>range(hi?3:1,u=>{const d=mix(a,b,u);return P(d,mix(1.415,T(d)+.024,t),.004);})),paint,PAINT,true);
    const w=!hi?.012:.0070,box4=(a,b,f,h)=>line(P,[[f?f(1.440):a,1.440],...(f?range(hi?5:2,t=>{const y=mix(1.46,T(2.05)-.02,t);return [f(y),y];}):[[a,1.60],[a,T(a)]]),...range(m,t=>{const d=mix((f?2.08:a)+.03,h?h(T(b)):b,t);return [d,T(d)];}),...(h?range(hi?4:2,t=>{const y=mix(T(b)-.02,1.46,t);return [h(y),y];}):[[b,1.60]]),[h?h(1.44):b,1.440],[f?f(1.440):a,1.440]],w,...chrome,.006);
    box4(0,2.590,slant);box4(2.700,3.410);box4(3.510,4.18,null,y=>4.400-.210*unit((y-1.44)/.34));
    if(hi)line(P,[[1.905,1.445],[1.905,1.660]],.0060,ink,seal,.005);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers ----
   line(bonnet,[...(hi?[[.080,0],[.080,.600]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.100,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.740],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)for(let j=0;j<(close?10:6);j++){const x=.040+j*(close?.0660:.108);line(bonnet,[[1.505,x],[1.530,x]],.0080,deep,seal,.003);}
   if(close)rod([[.30,1.436,1.560],[.36,1.486,1.640],[.06,1.530,1.690]],.0050,ink,satin,5);
   // ---- flank: four doors, their handles, a thin strip, lamps at the ends ----
   if(hi){line(side,dense([[1.660,1.400],[1.620,1.330],[1.610,.820],[1.640,.790],[2.630,.790],[2.646,.830],[2.646,1.400]],close?.14:.24),.0052,shut,seal,.004);
    line(side,dense([[2.646,.800],[3.020,.800],[3.080,.960],[3.260,1.100],[3.440,1.180],[3.460,1.400]],close?.10:.2),.0052,shut,seal,.004);}
   for(const d of [2.440,3.250])blob(side,[[d,1.330,1.356],[d+.010,1.326,1.360],[d+.140,1.326,1.360],[d+.150,1.330,1.356]],...chrome,.016,{n:8,across:3,r0:.010,r1:.010});
   if(hi){line(side,[[.140,1.262],[1.6,1.264],[3.2,1.264],[4.52,1.260]],.0062,...chrome,.006);
    for(const [a,b,c] of [[.090,.190,amber],[4.400,4.500,ruby]])blob(side,[[a,1.120,1.156],[a+.008,1.116,1.160],[b-.008,1.116,1.160],[b,1.120,1.156]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
    rod([[.860,1.420,1.900],[.950,1.450,1.880],[1.000,1.500,1.870]],.010,...chrome);g.loft([[-.050,.30],[-.032,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.860+v),x:1.010,w:.130*k,top:1.520+.080*k,bot:1.520-.080*k,e:3})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});
    rod([[.52,.700,3.70],[.60,.690,4.20],[.60,.700,4.66]],.030,...chrome,close?12:6);}
  });
  // shallow ribs pressed along the roof
  const ribY=(x,d)=>{let lo=0,up=1;for(let k=0;k<14;k++){const m=(lo+up)/2;if(screen(1,m,0)[2]-dz(0)<d)lo=m;else up=m;}return screen(1,lo,Math.min(.98,Math.abs(x)/Math.max(.01,screen(1,lo,1)[0])))[1];};
  if(hi)for(let j=-3;j<4;j++){const x=j*.140;rod(range(6,t=>{const d=mix(2.40,4.05,t);return [x,ribY(x,d)+.003,d];}),.0090,paint,PAINT,4);}
  // ---- frame, two solid axles on long springs, orange shock absorbers ----
  if(!far){const hot=[.86,.30,.012],k=close?10:hi?6:4;box(0,.740,2.30,1.30,.040,3.30,ink,satin);
   for(const s of [-1,1]){box(s*.42,.690,2.30,.090,.110,4.10,coal,satin);
    for(const d of [A,Z]){rod([[s*.42,.660,d-.60],[s*.42,.560,d-.24],[s*.42,.530,d],[s*.42,.560,d+.24],[s*.42,.660,d+.60]],.022,coal,satin,k);if(hi){rod([[s*.52,G.rF+.02,d+.10],[s*.48,.800,d+.16]],.028,hot,gloss,k);rod([[s*.52,G.rF-.02,d+.09],[s*.51,.560,d+.115]],.015,...chrome,k);}}}
   for(const [d,q] of [[A,.16],[Z,0]]){rod([[-.74,G.rF,d],[.74,G.rF,d]],.048,coal,gloss,k);drum([q,G.rF,d],'z',[[.0005,-.17],[.090,-.14],[.146,-.04],[.136,.06],[.080,.13],[.0005,.15]],steel,METAL,close?20:8);}
   rod([[.16,G.rF+.02,A+.14],[.08,.600,2.0],[0,G.rF+.02,Z-.16]],.032,steel,METAL,k);box(.04,.620,2.05,.34,.20,.46,coal,satin);}
  if(hero)tag(ctx,1.110,stern(0,1.110,.016)[2],1,'RIDGE 88',[.012,.012,.013],[.90,.74,.05],.260,.090);
 },
 };
}

export function openers14i(kit,api){
 return {
 // The lid turns up at the cowl, over a painted bay.
 wagoneer:coupeBay(kit,api,{LID,EDGE,half:.690,high:1.392,lip:9,D:.020,Y:.440,start:.086,shelf:-.030,floor:.800}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES14I,wheels:WHEELS14I,features:features14i,openers:openers14i};
