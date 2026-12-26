// The two-seater of 1962 under its hard top, a collectors' car of 2010, in the form of its sisters of those years: four lamps in the wings' ends, a
// screen that wraps right round, a hollow in the flank behind a row of slats, haunches that fall to a ducktail with four round lamps.
// From a photograph of the casting, the drawing on its card and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.500,.590,unit(d/1.4)),LID=1.400,L0=4.360;
const SEAM=[[1.800,.860],[1.780,.800],[1.772,.270],[1.794,.236],[2.670,.236],[2.696,.262],[2.706,.500],[2.706,.880]];
// The hollow in the flank: its upper and lower edges, how deep it is.
const HIGH=d=>mix(.690,.575,smooth((d-1.20)/1.45)),LOW=d=>mix(.335,.470,smooth((d-1.45)/1.25));
const COVE=(d,y)=>smooth((d-mix(1.330,1.150,unit((y-.34)/.34)))/.050)*(1-smooth((d-2.42)/.24))*smooth((HIGH(d)-y)/.022)*smooth((y-LOW(d))/.050);

export const SHAPES10O={
 vette62:{
  thin:true,front:.660,length:L0,fairing:.12,crisp:.012,clearance:.040,ownDoors:true,eye:.08,
  shoulder:[.120,.095],sill:.225,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.26),b=smooth((d-3.3)/.9);return [.120-.055*e-.030*b,.095-.045*e-.030*b];},
  arches:[[.368,.012,0,1],[.372,.012,0,1]],
  body:[[0,.660,.640,.720],[.05,.722,.700,.790],[.15,.768,.748,.838],[.40,.812,.800,.868],[.80,.846,.846,.886],[1.20,.860,.874,.892],[1.50,.864,.888,.890],[1.90,.860,.872,.886],[2.30,.858,.864,.884],[2.70,.866,.864,.888],[3.00,.880,.868,.890],[3.30,.884,.864,.884],[3.60,.866,.844,.868],[3.90,.818,.800,.838],[4.10,.768,.752,.802],[4.25,.716,.702,.756],[L0,.660,.648,.706]],
  nose:[[.270,.170],[.350,.090],[.440,.040],[.540,.014],[.620,0],[.700,.012]],
  tail:[[.300,.190],[.380,.110],[.470,.050],[.560,.012],[.630,0],[.680,.010]],
  sweep:[.105,.110],
  roof:[[1.640,.950],[1.740,1.052],[1.840,1.142],[1.930,1.198],[2.080,1.234],[2.300,1.250],[2.520,1.244],[2.700,1.214],[2.840,1.146],[2.960,1.044],[3.060,.932]],pull:.050,
  cabin:{a:1.590,b:1.945,c:2.720,d:3.090,base:.690,roof:.545,door:2.420,quarter:2.900,drop:.110,crown:.040,round:.120,blend:.20,margin:[.930,.880],trim:.012,header:.060,pillarless:true,frit:.860},
  columns:10,seat:2.22,trimming:['#1c1d21','#101114'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a raised middle to the lid with a rib down each side of it, wings that swell over the wheels
   const lie=smooth((d-.12)/.2)*(1-smooth((d-1.40)/.10));
   return yc+(yh-yc)*f*f+lie*(.016*(1-smooth((x-.250)/.050))+.012*bump(x-.290,.035))-.012*bump(x-EDGE(d)-.02,.05)*smooth((d-.1)/.3)*(1-smooth((d-1.4)/.3))+.014*bump(d-3.10,.40)*smooth((x-.50)/.2);
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.016*smooth((.080-q)/.060)*smooth((top-.020-y)/.10));});
   return w-.006-.026*COVE(d,y)-.018*unit((y-.760)/.12)**1.6-.060*smooth((.46-y)/.28)+o;
  },
  hem:(d,open)=>Math.max(open,d<.40?mix(.320,.245,smooth(d/.40)):d>3.70?mix(.235,.360,smooth((d-3.70)/.60)):.225),floor:d=>d<.40?.310:d>3.9?.350:.225,
 },
};
export const WHEELS10O={
 // five broad plated spokes in a deep polished dish
 vette62:{polished:true,count:5,width:.0360,lip:.030,twist:0,dish:.030,taper:[.90,1.0,1.10,1.30],caliper:'#1c1d20',cap:'#c9ccd0'},
};

export function features10o(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 vette62(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: a wide low mouth of dark mesh in a bright lip, a scoop each side, two pairs of lamps in the wings, blades at the corners ----
   blob(prow,[[-.02,.392,.520],[.360,.392,.520],[.430,.402,.510],[.470,.430,.486]],deep,grille,.003,{n,across:4,r0:0,r1:.030,rim:!hi?null:[.011,...chrome,.018]});
   if(hi)for(let j=0;j<(hero?14:close?10:6);j++){const x=.014+j*.420/(hero?13:close?9:5);line(prow,[[x,.400],[x,.512]],.0035,[.10,.102,.108],METAL,.008);}
   if(hi)line(prow,[[0,.456],[.250,.456],[.448,.456]],.0045,[.10,.102,.108],METAL,.012);
   blob(prow,[[.560,.392,.480],[.580,.384,.490],[.690,.390,.488],[.716,.404,.474]],deep,grille,.003,{n:close?8:4,across:3,r0:.020,r1:.020,rim:!hi?null:[.008,...chrome,.012]});
   for(const x of [.500,.655])disc(prow,x,.632,.004,!hi?[[.064,.0005,.012,clear,LENS]]:[[.074,.066,.012,...chrome],[.066,.054,.024,...chrome],[.054,.026,.012,clear,LENS],[.026,.0005,.022,clear,LENS]]);
   {const P=[[.440,.520,.022],[.520,.530,.030],[.640,.532,.032],[.760,.530,.032],[.860,.526,.030],[.940,.522,.024]];loop(prow,hi?dense(P,close?.06:.2).map(([x,y],i,a)=>[x,y,.020+.014*Math.sin(Math.PI*Math.min(1,.12+i/(a.length-1)*.9))]):P.filter((_,i)=>i%2===0),.052,false);}
   if(hi)blob(prow,[[-.150,.300,.350],[-.140,.294,.356],[.140,.294,.356],[.150,.300,.350]],ink,satin,.003,{n:close?8:4,across:3,r0:.004,r1:.004});
   // ---- tail: two round lamps a side in bright rings, blades at the corners, the plate between them ----
   for(const x of [.420,.560])disc(stern,x,.590,.004,!hi?[[.046,.0005,.010,ruby,LIGHT]]:[[.054,.046,.010,...chrome],[.046,.022,.012,ruby,LIGHT],[.022,.0005,.020,ruby,LIGHT]]);
   {const P=[[.300,.462,.022],[.400,.470,.030],[.540,.474,.032],[.680,.474,.032],[.800,.472,.030],[.900,.470,.024]];loop(stern,hi?dense(P,close?.06:.2).map(([x,y],i,a)=>[x,y,.020+.014*Math.sin(Math.PI*Math.min(1,.12+i/(a.length-1)*.9))]):P.filter((_,i)=>i%2===0),.052,true);}
   if(hi)blob(stern,[[-.200,.420,.540],[-.186,.412,.548],[.186,.412,.548],[.200,.420,.540]],shut,satin,.002,{n:close?8:4,across:3,r0:.010,r1:.010,rim:[.005,...chrome,.006]});
   // ---- the screen's side panes run forward of an upright post; a bright line round the side window ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.022,B=d=>.892+.004*(d-2);
    grid(g,range(hi?6:3,t=>range(hi?3:2,u=>P(mix(1.950,1.900,t)+mix(0,.070,u),mix(B(1.95),T(1.95),t),.007))),paint,PAINT,true);
    if(hi)line(P,[[1.660,B(1.66)],[1.750,.990],[1.840,1.086],[1.890,T(1.89)-.006]],.0110,...chrome,.007);
    line(P,[[2.030,B(2.0)],[2.010,1.02],[1.985,T(1.99)],...range(close?8:3,t=>{const d=mix(2.06,2.600,t);return [d,T(d)];}),[2.700,T(2.70)-.012],[2.790,1.060],[2.860,.970],[2.890,B(2.9)],[2.500,B(2.5)],[2.030,B(2.0)]],!hi?.014:.0080,...chrome,.007);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0075,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, a bright spear on each wing's crest, slots at the cowl, wipers, the boot's lid ----
   line(bonnet,[...(hi?[[.120,0],[.120,.420]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.140,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.560],[LID+.004,0]],.0060,deep,seal,.004);
   if(hi)line(bonnet,range(close?14:7,t=>{const d=mix(.200,1.420,t);return [d,mix(.660,.735,smooth(t*1.6))];}),.0080,...chrome,.008);
   if(hi)for(let j=0;j<(close?10:5);j++){const x=.030+j*(close?.046:.092);line(bonnet,[[1.440,x],[1.466,x]],.0070,deep,seal,.003);}
   if(close)rod([[.22,.925,1.500],[.27,.960,1.590],[.05,1.000,1.660]],.0048,ink,satin,5);
   if(hi)line(bonnet,dense([[3.340,0],[3.340,.440],[3.380,.490],[4.060,.440],[4.100,.390],[4.110,0]],.14),.0044,shut,seal,.004);
   // ---- flank: door, handle with its lock, the bright edge of the hollow, a row of slats at its front, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.2),.0048,shut,seal,.004);
   blob(side,[[2.480,.770,.792],[2.494,.766,.796],[2.600,.766,.796],[2.614,.770,.792]],...chrome,.016,{n:close?8:4,across:3,r0:.009,r1:.009});if(close)disc((x,y,l)=>side(x,y,l),2.590,.730,.004,[[.014,.0005,.004,...chrome]]);
   if(hi)for(let j=0;j<(close?9:5);j++){const y=mix(.400,.650,j/(close?8:4)),d=mix(1.335,1.195,unit((y-.34)/.34))+.030;blob(side,[[d,y-.010,y+.010],[d+.010,y-.012,y+.012],[d+.086,y-.010,y+.010],[d+.096,y-.007,y+.007]],...chrome,.018,{n:close?6:3,across:3,r0:.005,r1:.005});}
   box(.800,.206,2.030,.070,.040,1.840,ink,satin);
   if(hi){rod([[.780,.900,1.700],[.840,.930,1.690],[.880,.950,1.680]],.008,...chrome);g.loft([[-.050,.30],[-.032,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.670+v),x:.890,w:.100*k,top:.976+.042*k,bot:.976-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.440,.520])drum([x,.300,4.240],'z',[[.0005,-.30],[.026,-.30],[.026,.02],[.022,.024],[.018,-.02],[.0005,-.03]],...chrome,close?14:8);
  });
  if(!far){
   box(0,.228,2.000,1.40,.026,1.70,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.030,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.14],[.090,-.11],[.120,-.02],[.100,.06],[.0005,.11]],steel,METAL,close?20:8);}
  // a fine white line round each tyre
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.024,.0010],[R-.026,.0060],[R-.040,.0060],[R-.042,.0010]],[.80,.80,.78],enamel);}
  if(hero)tag(ctx,.480,stern(0,.480,.008)[2],1,'RAY 62',[.012,.012,.013],[.86,.86,.84],.230,.074);
 },
 };
}

export function openers10o(kit,api){
 return {
 // The lid turns up at the cowl, over a painted bay.
 vette62:coupeBay(kit,api,{LID,EDGE,half:.450,high:.846,lip:9,D:.030,Y:-.060,start:.136,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10O,wheels:WHEELS10O,features:features10o,openers:openers10o};
