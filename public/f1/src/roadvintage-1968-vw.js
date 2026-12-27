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
 body:[[0,.59,.562,.20],[.10,.68,.62,.34],[.25,.78,.70,.46],[.45,.864,.76,.51],[.72,.932,.798,.55],[.97,.985,.825,.59],[1.19,1.00,.82,.615],[1.39,1.03,.866,.665],[1.62,1.03,.91,.69],[1.85,1.025,.937,.70],[2.18,1.022,.947,.705],[2.48,1.025,.941,.69],[2.80,1.024,.90,.67],[3.11,.98,.853,.63],[3.35,.906,.795,.57],[3.58,.805,.72,.49],[3.80,.65,.603,.40],[3.95,.515,.50,.27]],
 nose:[[.32,.079],[.40,.039],[.49,.014],[.57,.03]],tail:[[.31,.04],[.45,.032],[.55,.049]],sweep:[.10,.14],
 roof:[[1.45,1.105],[1.62,1.28],[1.78,1.43],[1.99,1.505],[2.25,1.53],[2.52,1.49],[2.84,1.35],[3.02,1.19],[3.22,1.02],[3.42,.825]],
 cabin:{a:1.33,b:1.89,c:2.68,d:3.44,base:.604,roof:.512,door:2.31,quarter:3.01,solo:true,sideOpen:false,crown:.075,round:.11,blend:.27,header:.098,trim:.029,margin:[.78,.59],screenInset:[[.085,.91],[.15,.75]],oval:.55,roofHole:[.065,.55,.47],glassTint:'#8f9e99',plan:d=>.055*bump(d-1.40,.28)+.064*bump(d-3.28,.48),pull:[.075,.044,-.040,-.11]},seat:2.15,trimming:['#e2d5b5','#cebc98'],columns:16,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.026*bump(x,.21)*bump(d-.56,.58);},
 sideWidth(d,y,{w,t}){return w-.030*t*t-.016*bump(d-2.1,.78);},hem:(d,o)=>Math.max(.315,o),floor:()=>.315};
const wheel={...five,count:5,holes:[.126,.045,1.18],width:.029,lip:.027,dish:.030,bright:true,polished:true,hub:true,taper:[1.18,.88,1,1.22],cap:'#d7dbdc',tone:'#c3c6c5',caliper:'#373735',front:{...five,count:5,holes:[.115,.040,1.18],width:.025,lip:.024,dish:.025,bright:true,polished:true,hub:true,cap:'#d7dbdc',taper:[1.16,.90,1,1.20],tone:'#c3c6c5'}};
const cast=lin('#c4c7c5'),black=lin('#202122'),cream=lin('#ded2b0'),creamD=lin('#bfb18e'),ruby=lin('#9e2624');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,far,twin,grid,range,pick,line,rod,drum,box,paint,PAINT,satin,gloss,clear,LENS,LIGHT,C,screen,side,bonnet}=t,zinc=t.kit.METAL,hide=C(.57,.035,.26);
 // Each broad painted fender is a real swept section, tapering into the central shell.
 twin(()=>{
  for(const [a,R,rear] of [[F,G.rF,false],[Z,G.rR,true]]){
   const n=pick(32,22,9,6),q0=rear?-.11:-.09,q1=rear?Math.PI+.09:Math.PI+.14,ctr=(rear?G.trackR:G.trackF)*.5,W=rear?.248:.243,RAD=R+.057,
   pt=(q,v,inner)=>{const u=(v+1)*.5,arch=RAD+.066*Math.sin(Math.PI*u),rise=.036*Math.sin(Math.PI*u);return[ctr+v*W*(.91+.09*Math.sin(q)),R+(arch-(inner?.025:0))*Math.sin(q)+rise,dz(a-(arch-(inner?.025:0))*Math.cos(q))];};
   for(const inner of [false,true])grid(g,range(n,u=>range(close?8:4,v=>pt(mix(q0,q1,u),2*v-1,inner))),paint,PAINT,!inner);
   for(const v of [-1,1])grid(g,range(n,u=>[pt(mix(q0,q1,u),v,true),pt(mix(q0,q1,u),v,false)]),paint,PAINT,v>0);
   for(const q of [q0,q1])grid(g,range(6,v=>[pt(q,2*v-1,true),pt(q,2*v-1,false)]),paint,PAINT,q===q0);
  }
  const lampPt=[.565,.625,.31];
  drum(lampPt,'z',[[.090,.032],[.111,.008],[.109,-.005],[.101,-.016],[.071,-.025],[.001,-.028]],cast,zinc,hi?22:10);
  drum([.565,.625,.285],'z',[[.084,-.012],[.071,-.021],[.001,-.024]],clear,LENS,hi?20:8);
  drum([.54,.59,3.64],'z',[[.063,-.022],[.067,.006],[.051,.025],[.001,.029]],cast,zinc,hi?14:8);
  drum([.54,.59,3.669],'z',[[.047,-.005],[.038,.008],[.001,.014]],ruby,LIGHT,hi?14:8);
  box(.650,.344,1.92,.255,.049,1.49,cast,zinc);
  if(hi)for(let j=0;j<4;j++){let d=1.57+j*.130;rod([[.50,.405,d],[.65,.325,d+.024],[.79,.322,d+.14],[.85,.322,d+.19]],.030,cast,zinc,8);}
  if(hi){line(side,[[1.35,.841],[1.43,.55],[1.54,.375],[2.47,.375],[2.55,.56],[2.55,.899]],.005,t.tint(paint,.40),satin,.006);line(side,[[2.28,.858],[2.40,.859]],.012,cast,zinc,.016);}
 });
 if(hi)twin(()=>{const d=2.31,lo=bonnet(d,.604,0)[1]-.019,top=ctx.rail(d)[1]-.06;line(ctx.pane,[[d,lo],[d-.018,top]],.041,paint,PAINT,.009);});
 box(0,.31,1.95,1.05,.047,3.35,cast,zinc);
 // Original exposed blown zinc V8, integrated into the front deck.
 const E=.96,y=1.035;
 g.loft([[-.32,.175,-.14,.04],[-.25,.249,-.16,.085],[0,.269,-.16,.095],[.24,.245,-.15,.07],[.31,.17,-.13,.035]].map(([d,w,bot,top])=>({z:dz(E+d),w,bot:y+bot,top:y+top,e:3.4})),{seg:hi?16:8,sub:1,c:cast,m:zinc});
 twin(()=>{g.loft([[-.31,.055,.018,.065],[-.27,.090,.022,.085],[0,.097,.023,.097],[.27,.085,.020,.080],[.31,.049,.016,.060]].map(([d,w,bot,top])=>({x:.24,z:dz(E+d),w,bot:y+bot,top:y+top,e:3.4})),{seg:hi?12:6,sub:1,c:cast,m:zinc});if(close)for(let j=0;j<6;j++)rod([[.215,y+.107,E-.26+j*.104],[.31,y+.107,E-.26+j*.104]],.012,cast,zinc,5);});
 g.loft([[-.23,.135,.07,.13],[-.185,.195,.05,.17],[0,.205,.05,.18],[.185,.195,.05,.17],[.23,.135,.07,.13]].map(([d,w,bot,top])=>({z:dz(E+d),w,bot:y+bot,top:y+top,e:3.3})),{seg:hi?14:7,sub:1,c:cast,m:zinc});
 for(const x of [-.09,.09])for(const d of [.84,1.08])drum([x,y+.20,d],'y',[[.072,-.027],[.078,.005],[.061,.023],[.001,.024]],cast,zinc,hi?16:8);
 if(hi){for(const [r,cy] of [[.081,y-.01],[.052,y+.09]])drum([0,cy,E-.36],'z',[[r,.021],[r,-.014],[.001,-.016]],cast,zinc,16);rod([[-.055,y-.01,E-.38],[-.05,y+.09,E-.38],[.05,y+.09,E-.38],[.055,y-.01,E-.38]],.009,black,satin,5);}
 // Ivory single-seat insert with central steering.
 box(0,.49,2.23,1.05,.077,1.25,cream,hide);
 box(0,.86,1.56,.93,.17,.205,cream,hide);
 g.loft([[1.84,.26,.54,.72],[1.97,.29,.54,.77],[2.20,.29,.54,.78],[2.39,.265,.55,.75]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.3})),{seg:hi?18:8,sub:1,c:cream,m:hide});
 g.loft([[2.33,.25,.73,1.13],[2.43,.285,.71,1.19],[2.52,.27,.71,1.17],[2.59,.22,.72,1.03]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?18:8,sub:1,c:cream,m:hide});
 if(hi){if(close)for(let j=-3;j<=3;j++)rod([[j*.068,.777,2.02],[j*.068,.772,2.31]],.005,creamD,hide,5);rod([[0,.905,1.57],[0,1.084,1.78]],.015,cream,hide,8);const at=(a,r)=>[r*Math.cos(a),1.084+.81*r*Math.sin(a),dz(1.78-.42*r*Math.sin(a))],start=g.n;g.tube(range(26,u=>at(u*2*Math.PI,.137)),.014,.014,{sides:7,c:cream,m:hide});for(let j=0;j<3;j++)g.tube([at(j*2*Math.PI/3,.012),at(j*2*Math.PI/3,.122)],.011,.011,{sides:5,c:cream,m:hide});if(close)for(let i=start;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=1.084;g.v[o+15]=dz(1.78);g.v[o+16]=3;}}
 const panel=(t,u,l=0)=>{const a=screen(1,t,u);return[a[0],a[1]-.026+l,a[2]]};
 const roofStart=g.n;grid(g,range(close?15:hi?7:5,v=>range(close?16:hi?8:6,u=>panel(mix(.071,.544,v),mix(-.464,.464,u)))),lin('#849b96'),t.kit.GLASS,false);
 if(close){for(const v of [.071,.544])g.tube(range(12,u=>panel(v,mix(-.464,.464,u))),.009,.009,{sides:6,c:lin('#91a5a0'),m:t.kit.GLASS});for(const u of [-.464,.464])g.tube(range(12,v=>panel(mix(.071,.544,v),u)),.009,.009,{sides:6,c:lin('#91a5a0'),m:t.kit.GLASS});}
 if(hero)for(let i=roofStart;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=0;g.v[o+15]=0;g.v[o+16]=28.5;}
 if(hi){const{hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.018,.001],[R-.020,.0035],[R-.033,.0035],[R-.035,.001]],[.61,.016,.023],t.kit.enamel);}}
}});
