// 6219 original 1968 US Hot Heap: Tognotti's King T inspired roadster.
// The period toy's half-round bucket, ivory molded bench, bucket-top
// rectangular windshield, exposed riveted zinc V8 and black radiator,
// full fenders/running boards, unequal bearing redline wheels are modeled
// as independent sculpted surfaces, not the later RLC Hot Heap.
import{tailor,shell}from'./road100-tailor.js?v=2';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=4';
import{lin,STRIDE}from'./mesh.js?v=5';
const key='vintage-6219-us-gold',L=3.64,F=.54,WB=2.40,Z=F+WB;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,front:F,length:L,sill:.32,well:.21,shoulder:[.052,.039],fairing:.075,crisp:.012,sidewall:[.007,.008],arches:[[.013,-.22,0,1],[.013,-.22,0,1]],clearance:.01,
 body:[[0,.414,.408,.252],[.10,.475,.465,.35],[.28,.528,.513,.41],[.54,.543,.535,.427],[.82,.545,.537,.43],[1.08,.55,.541,.437],[1.28,.566,.558,.452],[1.371,.588,.574,.485],[1.415,.825,.819,.527],[1.47,1.051,1.046,.573],[1.552,1.095,1.083,.605],[1.735,1.104,1.085,.639],[1.991,1.122,1.112,.66],[2.218,1.175,1.162,.661],[2.437,1.238,1.222,.625],[2.557,1.247,1.218,.587],[2.623,1.131,1.11,.563],[2.69,.81,.803,.523],[2.81,.787,.781,.497],[3.105,.777,.764,.479],[3.33,.747,.736,.463],[3.435,.688,.68,.442],[3.545,.518,.51,.416],[3.64,.48,.47,.377]],
 nose:[[.31,.052],[.39,.024],[.47,.014],[.55,.006]],tail:[[.32,.04],[.44,.017],[.57,.013],[.65,.028]],sweep:[.07,.052],
 roof:[[1.53,1.05],[1.58,1.39],[1.68,1.54],[2.05,1.54],[2.52,1.40],[2.62,1.13]],
 cabin:{a:1.48,b:1.66,c:2.55,d:2.65,base:.52,roof:.50,door:2.54,quarter:2.61,solo:true,open:{foot:[1.50,.51],top:[1.55,.51,1.50],bow:.0,bare:true,opaqueCowl:true},crown:.018,round:.042,frit:.85},seat:2.08,trimming:['#e3d7b8','#cfc1a0'],columns:14,
 lid:{start:1.56,end:2.62,half:d=>.495-.06*bump(d-1.58,.15),open:.47,c:'#d3c6a7',m:[.62,.035,.28]}, 
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.01*bump(x,.25);},
 sideWidth(d,y,{w,t}){const tub=smooth((d-1.363)/.165)*(1-smooth((d-2.55)/.16));
  return w-.019-.024*t*t-tub*(.106*smooth((.88-y)/.345)+.022*bump(y-.57,.073));},hem:(d,o)=>Math.max(.32,o),floor:()=>.32,eye:.13};
const wheel={...five,width:.036,lip:.019,dish:.041,taper:[1.13,1.26,1.59,1.72],cap:'#d7dbdc',tone:'#c3c6c5',caliper:'#373735',
 front:{...five,width:.029,lip:.016,dish:.031,taper:[1.12,1.22,1.54,1.70],cap:'#d7dbdc',tone:'#c3c6c5'}};
const cast=lin('#c5c7c5'),black=lin('#1c1d1d'),cream=lin('#e2d4ad'),creamD=lin('#c8b994'),red=lin('#a13530');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,far,twin,grid,range,pick,line,rod,drum,blob,disc,box,paint,PAINT,ink,satin,gloss,clear,LENS,LIGHT,C}=t,zinc=t.kit.METAL,metal=[cast,zinc],hide=C(.60,.035,.26),dark=[black,satin];
 // Upright radiator and headlights integrated into the original zinc base.
 const P=(x,y,z=0)=>[x,y,dz(.10-z)];
 const border=[[-.30,.42],[-.30,.91],[-.245,1.00],[.245,1.00],[.30,.91],[.30,.42],[-.30,.42]];
 g.plateZ(dz(.12),border.slice(0,-1),.095,cast,zinc);
 g.plateZ(dz(.056),[[-.238,.49],[-.238,.88],[-.204,.932],[.204,.932],[.238,.88],[.238,.49]],.023,black,satin);
 g.tube(border.map(([x,y])=>P(x,y,.065)),.026,.026,{sides:hi?8:4,c:cast,m:zinc});
 if(hi)for(let i=-6;i<=6;i++)rod([[i*.032,.512,.052],[i*.032,.887,.052]],.005,black,satin,5);
 twin(()=>{drum([.425,.789,.115],'z',[[.096,-.016],[.118,-.027],[.113,.039],[.073,.069]],cast,zinc,hi?22:9);
 drum([.425,.789,.115],'z',[[.090,-.040],[.082,-.054],[.0005,-.068]],clear,LENS,hi?20:8);
 // One stamped strip. Its free tips expose the tires and the inside
 // edge runs continuously from the front apron into the rear step.
 // Each station stores distance, upper height, tangent, inner and outer x.
 const strip=[[.104,.743,.27,.486,.854],[.323,.787,.134,.482,.858],
  [.56,.797,-.075,.475,.858],[.724,.763,-.427,.464,.856],
  [1.158,.459,-.627,.425,.848],[1.299,.398,0,.421,.85],
  [2.248,.409,.028,.429,.879],[2.37,.47,1.486,.441,.902],
  [2.502,.759,1.404,.485,.959],[2.659,.89,.454,.501,.978],
  [2.926,.966,.106,.516,.991],[3.225,.979,-.018,.53,.987],[3.494,.966,-.07,.547,.975]];
 const path=[];
 for(let i=1;i<strip.length;i++){
  const [d,y,m,x,w]=strip[i-1],[e,h,k,a,b]=strip[i],n=i===6?2:pick(6,4,2,1);
  for(let j=0;j<n;j++){
   const u=j/n,v=1-u;
   path.push([mix(d,e,u),mix(y,h,smooth(u))+(e-d)*u*v*(m*v-k*u),mix(x,a,u),mix(w,b,u)]);
  }
 }
 path.push([3.494,.966,.547,.975]);
 const ribbon=([d,y,x,w],u,l)=>[mix(x,w,u),y+.013*Math.sin(Math.PI*u)+l,dz(d)];
 for(const l of [0,-.047])grid(g,path.map(p=>range(close?7:3,u=>ribbon(p,u,l))),paint,PAINT,l===0);
 for(const u of [0,1])grid(g,path.map(p=>[ribbon(p,u,-.047),ribbon(p,u,0)]),paint,PAINT,u===1);
 for(const p of [path[0],path.at(-1)])grid(g,range(6,u=>[ribbon(p,u,-.047),ribbon(p,u,0)]),paint,PAINT,p===path[0]);
 // Fold the inboard edge into the chassis and rear tray.
 for(const section of [path.filter(p=>p[0]<1.16),path.filter(p=>p[0]>2.50)]){
  grid(g,section.map(([d,y,x])=>{
   const h=d<1.16?.502:.725;
   return [[x-.003,y-.012,dz(d)],[x-.066,mix(y,h,.74),dz(d)],[x-.161,h,dz(d)]];
  }),paint,PAINT);
 }
 if(close)rod(path.map(p=>[p[3]-.011,p[1]-.008,p[0]]),.013,paint,PAINT,7);
 rod([[.521,.419,1.247],[.557,.436,1.488],[.565,.441,2.289],[.56,.472,2.405]],.035,paint,PAINT,hi?9:5);
 // US A/B style straight cast side pipes from the engine to under the board.
 if(hi)for(let j=0;j<4;j++){let d=.73+j*.083;rod([[.35,.622,d],[.44,.40,d+.032],[.64,.31,d+.07],[.74,.31,d+.14],[.84,.31,d+.19]],.024,cast,zinc,8);}
 if(!far){rod([[.28,.35,.53],[.64,.35,.53]],.045,cast,zinc,8);rod([[.31,.387,2.94],[.70,.387,2.94]],.049,cast,zinc,8);}
 if(hi){box(.40,.47,3.56,.12,.085,.04,cast,zinc);box(.40,.481,3.60,.079,.049,.013,red,LIGHT);}
 });
 // Cast front axle, adjacent curved chrome bumper and exposed engine block.
 box(0,.359,.09,1.00,.076,.12,cast,zinc);box(0,.332,1.83,1.10,.076,3.10,cast,zinc);
 g.loft([[.41,.19,.45,.745],[.55,.25,.45,.786],[.90,.26,.45,.79],[1.18,.22,.45,.745],[1.28,.18,.45,.68]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?16:8,sub:1,c:cast,m:zinc});
 twin(()=>{
  g.loft([[.43,.105,.567,.797],[.505,.181,.551,.859],[.982,.182,.556,.876],[1.105,.131,.548,.823]].map(([d,w,bot,top])=>({x:.248,z:dz(d),w,bot,top,e:4})),{seg:hi?13:6,sub:1,c:cast,m:zinc});
  if(close)for(let i=0;i<3;i++)drum([.255,.866,.563+i*.192],'y',[[.025,-.015],[.025,.01],[.018,.017],[.001,.017]],cast,zinc,10);
 });
 g.loft([[.437,.197,.662,.873],[.54,.26,.684,.952],[.779,.284,.709,.996],[.916,.286,.682,.984],[1.084,.308,.652,.931],[1.151,.273,.681,.849]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.5})),{seg:close?18:8,sub:1,c:cast,m:zinc});
 if(hi){
  for(const x of [-.086,.086])rod([[x,.951,.595],[x,.988,.824],[x,.96,.946]],.016,cast,zinc,8);
  rod([[-.177,.953,1.04],[0,.983,1.04],[.177,.953,1.04]],.026,cast,zinc,8);
  drum([0,.968,1.041],'y',[[.059,0],[.061,.034],[.049,.055],[.001,.059]],cast,zinc,18);
  rod([[-.278,.476,.028],[-.196,.413,.025],[0,.391,.023],[.196,.413,.025],[.278,.476,.028]],.017,cast,zinc,8);
 }
 // Riveted metal engine butts against small cast rectangle on the vertical firewall.
 box(0,.716,1.33,.46,.36,.10,cast,zinc);box(0,.85,1.43,.91,.46,.09,paint,PAINT);
 // US original upright clear windshield, black fine frame.
 const screen=(u,v)=>[mix(-.49,.49,v),mix(1.11,1.53,u)-.025*Math.pow(v-.5,2),dz(mix(1.48,1.52,u))];
 grid(g,range(hi?10:4,u=>range(hi?14:7,v=>screen(u,v))),lin('#a0b0a9'),t.kit.GLASS,false);
 g.tube([[0,0],[1,0],[1,1],[0,1],[0,0]].map(([u,v])=>screen(u,v)),.012,.012,{sides:hi?7:4,c:black,m:satin});
 // Molded ivory full-width T bucket bench, curved back and scalloped ends.
 g.loft([[1.59,.47,.72,.96],[1.72,.49,.70,1.013],[1.97,.50,.70,1.025],[2.25,.505,.70,1.027],[2.41,.48,.72,1.05]].map(([d,w,bot,top])=>({z:dz(d),w:w*2.08,bot,top,e:4})),{seg:hi?16:8,sub:1,c:cream,m:hide});
 const back=(u,v,l=0)=>{const x=mix(-.548,.548,v);return [x,mix(1.04,1.391-.073*Math.pow(Math.abs(x)/.50,3),u),dz(2.44+.12*u-.096*(x/.548)**2+l)];};
 grid(g,range(close?15:hi?9:6,u=>range(close?22:hi?12:8,v=>back(u,v))),cream,hide,true);
 grid(g,range(close?15:hi?9:6,u=>range(close?22:hi?12:8,v=>back(u,v,.045))),cream,hide,false);
 for(const u of [0,1])grid(g,range(close?20:hi?12:8,v=>[back(u,v),back(u,v,.045)]),cream,hide,u>0);
 for(const v of [0,1])grid(g,range(close?15:hi?9:5,u=>[back(u,v),back(u,v,.045)]),cream,hide,v>0);
 if(close)for(let j=0;j<13;j++){const v=(j+.5)/13;g.tube(range(8,u=>back(mix(.18,.93,u),v,-.003)),.004,.004,{sides:4,c:creamD,m:hide});}
 box(0,1.035,1.59,.91,.13,.12,cream,hide);
 grid(g,range(hi?8:4,u=>range(hi?16:8,v=>{const x=mix(-.515,.515,v),y=mix(.768,1.238-.018*(x/.515)**2,u);return[x,y,dz(mix(2.705,2.637,u)-.025*(x/.515)**2)];})),paint,PAINT,true);
 twin(()=>{
  const lip=[[1.503,.526,1.119],[1.683,.575,1.132],[1.946,.598,1.149],[2.153,.598,1.204],[2.364,.566,1.27],[2.512,.518,1.305]];
  g.loft(lip.map(([d,x,h])=>({x,z:dz(d),w:.12,bot:h-.101,top:h,e:3.1})),{seg:close?12:6,sub:close?2:1,c:cream,m:hide});
 });
 if(close)for(let j=-5;j<=5;j++)rod([[j*.069,1.013,1.791],[j*.069,1.028,2.197],[j*.069,1.044,2.38]],.005,creamD,hide,5);
 if(hi){rod([[-.26,.94,1.61],[-.26,1.16,1.76]],.016,cream,hide,8);const i0=g.n,sw=(a,r)=>[-.26+r*Math.cos(a),1.16+r*.83*Math.sin(a),dz(1.76-r*.48*Math.sin(a))];g.tube(range(24,u=>sw(u*Math.PI*2,.129)),.014,.014,{sides:7,c:cream,m:hide});for(let j=0;j<3;j++)g.tube([sw(j*2*Math.PI/3,.02),sw(j*2*Math.PI/3,.115)],.010,.010,{sides:5,c:cream,m:hide});if(close)for(let i=i0;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=-.26;g.v[k+14]=1.16;g.v[k+15]=dz(1.76);g.v[k+16]=3;}}
 // Rear shallow body tray: period molded golden body, not a separate moving lid.
 // Integrate the shallow tray into the cast rear body instead of a floating box.
 box(0,.790,3.025,.99,.032,.73,paint,PAINT);box(0,.822,3.39,1.02,.059,.045,paint,PAINT);
 for(const s of [-1,1])box(s*.505,.819,3.025,.047,.056,.76,paint,PAINT);
 box(0,.37,3.55,1.05,.105,.12,cast,zinc);
 if(hi){const{hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.022,.001],[R-.024,.005],[R-.044,.005],[R-.047,.001]],[.61,.016,.023],t.kit.enamel);}}
}});
