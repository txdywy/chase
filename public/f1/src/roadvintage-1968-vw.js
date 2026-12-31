// 6220 original American 1968 copper Spectraflame Custom Volkswagen Cheetah.
// Its single centrally mounted seat, broad separate fenders, nose-mounted
// supercharger, cast side pipes and translucent sliding roof are specific
// to this period miniature (not a stock modern Beetle or a later reissue).
import{tailor,shell}from'./road100-tailor.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{lin,STRIDE}from'./mesh.js?v=5';
const key='vintage-6220-us-copper',L=3.95,F=.72,WB=2.39,Z=F+WB;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,central:true,front:F,length:L,sill:.315,well:.18,shoulder:[.061,.051],fairing:.065,crisp:.01,sidewall:[.007,.008],clearance:.022,arches:[[.014,-.22,0,1],[.014,-.22,0,1]],eye:.14,
 body:[[0,.536,.511,.224],[.09,.664,.584,.338],[.212,.799,.686,.439],[.399,.897,.774,.517],[.561,.942,.848,.565],[.72,.963,.884,.596],[.97,.991,.928,.636],[1.195,1.014,.968,.68],[1.365,1.017,.986,.699],[1.626,1.015,.99,.716],[1.943,1.012,.991,.725],[2.28,1.016,.999,.732],[2.553,1.02,1.003,.719],[2.849,1.016,.983,.705],[3.112,.975,.925,.665],[3.347,.923,.845,.62],[3.569,.838,.751,.533],[3.772,.68,.614,.451],[3.894,.527,.487,.353],[3.95,.431,.416,.291]],
 nose:[[.324,.041],[.40,.024],[.471,.008],[.505,.027]],tail:[[.312,.041],[.372,.014],[.417,.024]],sweep:[.084,.112],
 roof:[[1.345,1.04],[1.455,1.227],[1.616,1.392],[1.799,1.486],[1.979,1.527],[2.248,1.559],[2.496,1.55],[2.721,1.507],[2.932,1.417],[3.108,1.272],[3.292,1.067],[3.393,.94]],
 cabin:{a:1.306,b:1.861,c:2.718,d:3.47,base:.667,roof:.553,door:2.268,quarter:3.063,drop:.217,solo:true,sideOpen:false,crown:.066,round:.092,blend:.23,header:.082,trim:.018,margin:[.846,.70],screenInset:[[.069,.879],[.19,.719]],oval:.38,roofHole:[.065,.55,.47],glassTint:'#909996',plan:d=>.034*bump(d-1.346,.29)+.056*bump(d-3.277,.49),pull:[.046,.032,-.035,-.069]},seat:2.15,trimming:['#e2d5b5','#cebc98'],columns:17,
 bonnet(d,x,{yc,yh,f}){
  const nose=1-smooth((d-.398)/.182),rear=smooth((d-3.316)/.18);
  const dish=smooth((d-.484)/.101)*smooth((1.294-d)/.085)*smooth((.437-x)/.089);
  return mix(yc,yh,f*f)+.017*bump(x,.024)*nose-.119*dish+.024*rear*bump(x,.223);
 },
 sideWidth(d,y,{w,t}){
  const sill=smooth((d-1.086)/.245)*smooth((2.919-d)/.329);
  return w-.036*t*t-.014*bump(d-2.1,.78)+sill*(.017*bump(y-.921,.032)-.011*bump(y-.501,.154));
 },hem:(d,o)=>Math.max(.315,o),floor:()=>.315};
const wheel={...five,width:.033,lip:.017,dish:.04,taper:[1.16,1.29,1.57,1.8],cap:'#d7dbdc',tone:'#c3c6c5',caliper:'#373735',front:{...five,width:.028,lip:.016,dish:.034,cap:'#d7dbdc',taper:[1.12,1.24,1.53,1.69],tone:'#c3c6c5'}};
const cast=lin('#c4c7c5'),black=lin('#202122'),cream=lin('#ded2b0'),creamD=lin('#bfb18e');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,far,twin,grid,range,pick,line,rod,drum,box,paint,PAINT,satin,gloss,clear,LENS,C,screen,side,bonnet}=t,zinc=t.kit.METAL,hide=C(.57,.035,.26);
 // Each broad painted fender is a real swept section, tapering into the central shell.
 twin(()=>{
  for(const [a,R,rear] of [[F,G.rF,false],[Z,G.rR,true]]){
   const n=pick(36,23,10,6),q0=rear?-.077:-.102,q1=rear?Math.PI+.036:Math.PI+.109,ctr=(rear?G.trackR:G.trackF)*.5,W=rear?.245:.242;
   const pt=(q,v,inner)=>{
    const crown=Math.sqrt(Math.max(0,1-v*v)),out=Math.cos(q)*(rear?-1:1),rise=Math.sin(q);
    const lip=R+(rear?.083:.067)+.112*crown-(inner?.029:0);
    const sweep=.152*smooth((out-.07)/.89)*(.73+.27*crown);
    return [ctr+v*W*(.852+.143*rise)-.061*out*out-.018*rise,
     R+lip*rise+.029*crown,dz(a-(lip+sweep)*Math.cos(q))];
   };
   for(const inner of [false,true])grid(g,range(n,u=>range(close?8:4,v=>pt(mix(q0,q1,u),2*v-1,inner))),paint,PAINT,!inner);
   for(const v of [-1,1])grid(g,range(n,u=>[pt(mix(q0,q1,u),v,true),pt(mix(q0,q1,u),v,false)]),paint,PAINT,v>0);
   for(const q of [q0,q1])grid(g,range(6,v=>[pt(q,2*v-1,true),pt(q,2*v-1,false)]),paint,PAINT,q===q0);
  }
  // The US lamp is an upright oval set into a sloping cast nacelle.
  // Section radii follow the tire arch instead of a flat front panel.
  const sections=[[.126,.557,.404],[.153,.583,.303],[.149,.608,.232],[.135,.621,.193],[.124,.623,.181],[.112,.624,.178],[.092,.625,.175],[.069,.627,.165],[.002,.63,.158]];
  const ringPoint=(k,u)=>{
   const [r,y,d]=sections[k],a=u*Math.PI*2;
   return [.66+r*Math.cos(a),y+r*1.116*Math.sin(a),dz(d+.52*r*Math.sin(a))];
  };
  const bands=[[paint,PAINT],[paint,PAINT],[paint,PAINT],[paint,PAINT],[black,satin],[cast,zinc],[clear,LENS],[lin('#d9d8ce'),LENS]];
  for(let k=0;k<bands.length;k++)grid(g,range(pick(26,18,10,6),u=>[ringPoint(k,u),ringPoint(k+1,u)]),...bands[k],true);
  // Fill the return behind the exposed headlight pod into the lower nose.
  g.loft([[.114,.166,.344,.439],[.166,.315,.32,.479],[.285,.481,.313,.568],[.418,.383,.316,.638],[.511,.231,.316,.684]].map(([d,w,bot,top])=>({x:.412,z:dz(d),w,bot,top,e:2.6})),{seg:close?15:8,sub:1,c:paint,m:PAINT});
  box(.650,.343,1.915,.276,.047,1.491,cast,zinc);
  if(hi)for(let j=0;j<4;j++){
   const d=1.339+j*.106;
   rod([[.54,.366,d],[.67,.329,d+.034],[.823,.317,d+.128]],.034,cast,zinc,8);
   drum([.819,.317,d+.128],'x',[[.035,-.008],[.034,.013],[.025,.019],[.023,.002]],cast,zinc,10);
  }
  if(hi){
   line(side,range(19,u=>[mix(1.259,2.819,u),.927+.011*u]),.004,t.tint(paint,.45),satin,.005);
   // Lid shut line curls back toward the centre of the trailing apron.
   line(bonnet,[[3.43,.38],[3.518,.36],[3.677,.312],[3.796,.251],[3.89,.147],[3.928,0]],.005,t.tint(paint,.47),satin,.005);
  }
 });
 if(hi)twin(()=>line(ctx.pane,[[2.268,.992],[2.263,1.181],[2.25,1.405]],.032,paint,PAINT,.009));
 box(0,.31,1.95,1.05,.047,3.35,cast,zinc);
 if(hi)line(bonnet,[[3.623,-.087],[3.627,0],[3.623,.087]],.014,paint,PAINT,.017);
 // Original exposed blown zinc V8, integrated into the front deck.
 const E=.897,y=.943;
 g.loft([[.57,.554,.80,.954],[.619,.689,.779,.984],[.807,.72,.758,1.004],[1.073,.711,.789,1.012],[1.194,.629,.836,.964]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?16:8,sub:1,c:cast,m:zinc});
 twin(()=>{
  g.loft([[.619,.116,.917,1.01],[.682,.173,.918,1.04],[1.076,.162,.931,1.067],[1.152,.116,.924,1.031]].map(([d,w,bot,top])=>({x:.248,z:dz(d),w,bot,top,e:3.6})),{seg:hi?12:6,sub:1,c:cast,m:zinc});
  if(close)for(let j=0;j<5;j++)rod([[.189,1.037+.005*j,.697+j*.084],[.297,1.037+.005*j,.697+j*.084]],.009,cast,zinc,6);
 });
 g.loft([[.65,.192,.953,1.106],[.701,.217,.953,1.14],[.907,.242,.943,1.17],[1.099,.204,.934,1.154]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?14:7,sub:1,c:cast,m:zinc});
 box(0,1.179,.865,.278,.08,.339,cast,zinc);
 box(0,1.187,.692,.198,.039,.012,black,satin);
 drum([0,1.211,.883],'y',[[.046,.001],[.048,.013],[.031,.02],[.001,.02]],cast,zinc,hi?16:8);
 if(hi){
  for(const [r,cy] of [[.083,y+.014],[.061,y+.14]])drum([0,cy,E-.292],'z',[[r,.051],[r,.019],[r*.7,.009],[.001,.008]],cast,zinc,16);
  rod([[-.072,y+.011,E-.289],[-.054,y+.141,E-.289],[.054,y+.141,E-.289],[.072,y+.011,E-.289]],.009,lin('#787a76'),zinc,6);
 }
 // Ivory single-seat insert with central steering.
 box(0,.49,2.23,1.05,.077,1.25,cream,hide);
 box(0,.86,1.56,.93,.17,.205,cream,hide);
 g.loft([[1.84,.26,.54,.72],[1.97,.29,.54,.77],[2.20,.29,.54,.78],[2.39,.265,.55,.75]].map(([d,w,bot,top])=>({z:dz(d),w:1.65*w,bot,top,e:3.3})),{seg:hi?18:8,sub:1,c:cream,m:hide});
 g.loft([[2.33,.25,.73,1.13],[2.43,.285,.71,1.19],[2.52,.27,.71,1.17],[2.59,.22,.72,1.03]].map(([d,w,bot,top])=>({z:dz(d),w:1.65*w,bot,top,e:4})),{seg:hi?18:8,sub:1,c:cream,m:hide});
 if(hi){if(close)for(let j=-3;j<=3;j++)rod([[j*.068,.777,2.02],[j*.068,.772,2.31]],.005,creamD,hide,5);rod([[0,.905,1.57],[0,1.084,1.78]],.015,cream,hide,8);const at=(a,r)=>[r*Math.cos(a),1.084+.81*r*Math.sin(a),dz(1.78-.42*r*Math.sin(a))],start=g.n;g.tube(range(26,u=>at(u*2*Math.PI,.137)),.014,.014,{sides:7,c:cream,m:hide});for(let j=0;j<3;j++)g.tube([at(j*2*Math.PI/3,.012),at(j*2*Math.PI/3,.122)],.011,.011,{sides:5,c:cream,m:hide});if(close)for(let i=start;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=1.084;g.v[o+15]=dz(1.78);g.v[o+16]=3;}}
 const panel=(t,u,l=0)=>{const a=screen(1,t,u);return[a[0],a[1]-.026+l,a[2]]};
 const roofStart=g.n;grid(g,range(close?15:hi?7:5,v=>range(close?16:hi?8:6,u=>panel(mix(.071,.544,v),mix(-.464,.464,u)))),lin('#849b96'),t.kit.GLASS,false);
 if(close){for(const v of [.071,.544])g.tube(range(12,u=>panel(v,mix(-.464,.464,u))),.009,.009,{sides:6,c:lin('#91a5a0'),m:t.kit.GLASS});for(const u of [-.464,.464])g.tube(range(12,v=>panel(mix(.071,.544,v),u)),.009,.009,{sides:6,c:lin('#91a5a0'),m:t.kit.GLASS});}
 if(hero)for(let i=roofStart;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=0;g.v[o+15]=0;g.v[o+16]=28.5;}
 if(hi){const{hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.02,.001],[R-.023,.005],[R-.04,.005],[R-.043,.001]],[.61,.016,.023],t.kit.enamel);}}
}});
