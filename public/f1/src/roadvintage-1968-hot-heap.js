// 6219 original 1968 US Hot Heap: Tognotti's King T inspired roadster.
// The period toy's half-round bucket, ivory molded bench, bucket-top
// rectangular windshield, exposed riveted zinc V8 and black radiator,
// full fenders/running boards, unequal bearing redline wheels are modeled
// as independent sculpted surfaces, not the later RLC Hot Heap.
import{tailor,shell}from'./road100-tailor.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{lin,STRIDE}from'./mesh.js?v=5';
const key='vintage-6219-us-gold',L=3.64,F=.54,WB=2.40,Z=F+WB;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,front:F,length:L,sill:.32,well:.21,shoulder:[.052,.039],fairing:.075,crisp:.012,sidewall:[.007,.008],arches:[[.013,-.22,0,1],[.013,-.22,0,1]],clearance:.01,
 body:[[0,.414,.408,.252],[.10,.475,.465,.35],[.28,.528,.513,.41],[.54,.543,.535,.427],[.82,.545,.537,.43],[1.08,.55,.541,.437],[1.29,.57,.565,.462],[1.43,.87,.858,.62],[1.55,1.05,1.035,.786],[1.72,1.147,1.129,.855],[1.95,1.156,1.143,.872],[2.18,1.166,1.151,.861],[2.42,1.18,1.165,.854],[2.60,1.16,1.145,.817],[2.73,.792,.78,.64],[2.90,.794,.783,.65],[3.14,.792,.780,.65],[3.33,.783,.773,.62],[3.52,.757,.749,.57],[3.64,.66,.654,.52]],
 nose:[[.31,.052],[.39,.024],[.47,.014],[.55,.006]],tail:[[.32,.04],[.44,.017],[.57,.013],[.65,.028]],sweep:[.07,.052],
 roof:[[1.53,1.05],[1.58,1.39],[1.68,1.54],[2.05,1.54],[2.52,1.40],[2.62,1.13]],
 cabin:{a:1.48,b:1.66,c:2.55,d:2.65,base:.52,roof:.50,door:2.54,quarter:2.61,solo:true,open:{foot:[1.50,.51],top:[1.55,.51,1.50],bow:.0,bare:true,opaqueCowl:true},crown:.018,round:.042,frit:.85},seat:2.08,trimming:['#e3d7b8','#cfc1a0'],columns:14,
 lid:{start:1.56,end:2.62,half:d=>.495-.06*bump(d-1.58,.15),open:.47,c:'#d3c6a7',m:[.62,.035,.28]}, 
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.01*bump(x,.25);},
 sideWidth(d,y,{w,t}){return w-.02-.021*t*t-.025*bump(d-1.52,.19);},hem:(d,o)=>Math.max(.32,o),floor:()=>.32,eye:.13};
const wheel={...five,count:5,holes:[.126,.045,1.18],width:.029,lip:.027,dish:.03,bright:true,polished:true,hub:true,taper:[1.18,.88,1,1.22],cap:'#d7dbdc',tone:'#c3c6c5',caliper:'#373735',front:{...five,count:5,holes:[.121,.040,1.18],width:.026,lip:.024,dish:.025,bright:true,polished:true,hub:true,cap:'#d7dbdc',taper:[1.16,.90,1,1.20],tone:'#c3c6c5'}};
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
 // The four road wheels are fully exposed under the contour-matched
 // fenders: a thin molded panel connected to the long flat board.
 for(const [a,R,isRear] of [[F,G.rF,false],[Z,G.rR,true]]){
  const n=pick(30,21,9,6),sweep=isRear?[-.16,Math.PI+.055]:[-.080,Math.PI+.17],center=.50*(isRear?G.trackR:G.trackF),width=isRear?.205:.170,rad=R+.037;
  const pt=(q,v,h=0)=>[center+v*width*(.94+.06*Math.sin(q)),R+(rad+h)*Math.sin(q),dz(a-(rad+h)*Math.cos(q))];
  grid(g,range(n,u=>range(close?8:4,v=>pt(mix(...sweep,u),2*v-1,.015+.015*Math.sin(Math.PI*v)))),paint,PAINT,true);
  grid(g,range(n,u=>range(close?8:4,v=>pt(mix(...sweep,u),2*v-1,-.007))),paint,PAINT,false);
  for(const side of [-1,1])grid(g,range(n,u=>[pt(mix(...sweep,u),side,-.007),pt(mix(...sweep,u),side,.015)]),paint,PAINT,side>0);
  for(const q of sweep)grid(g,range(7,v=>[pt(q,2*v-1,-.007),pt(q,2*v-1,.015)]),paint,PAINT,q<0);
 }
 box(.659,.357,1.72,.34,.055,1.57,paint,PAINT);
 rod([[.48,.37,.98],[.49,.37,2.55]],.025,paint,PAINT,hi?9:5);
 // US A/B style straight cast side pipes from the engine to under the board.
 if(hi)for(let j=0;j<4;j++){let d=.73+j*.083;rod([[.35,.622,d],[.44,.40,d+.032],[.64,.31,d+.07],[.74,.31,d+.14],[.84,.31,d+.19]],.024,cast,zinc,8);}
 if(!far){rod([[.28,.35,.53],[.64,.35,.53]],.045,cast,zinc,8);rod([[.31,.387,2.94],[.70,.387,2.94]],.049,cast,zinc,8);}
 if(hi){box(.40,.47,3.56,.12,.085,.04,cast,zinc);box(.40,.481,3.60,.079,.049,.013,red,LIGHT);}
 });
 // Cast front axle, adjacent curved chrome bumper and exposed engine block.
 box(0,.359,.09,1.00,.076,.12,cast,zinc);box(0,.332,1.83,1.10,.076,3.10,cast,zinc);
 g.loft([[.41,.19,.45,.745],[.55,.25,.45,.786],[.90,.26,.45,.79],[1.18,.22,.45,.745],[1.28,.18,.45,.68]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?16:8,sub:1,c:cast,m:zinc});
 twin(()=>{box(.226,.774,.84,.16,.09,.64,cast,zinc);if(hi)for(let i=0;i<4;i++)rod([[.21+i*.027,.830,.58],[.21+i*.027,.830,1.10]],.008,cast,zinc,6);});
 box(0,.858,.82,.30,.09,.45,cast,zinc);
 if(hi){for(const [y,r] of [[.56,.079],[.72,.064]])drum([0,y,.355],'z',[[r,-.028],[r*.94,-.043],[r*.55,-.052],[.001,-.052]],cast,zinc,14);rod([[-.057,.56,.294],[-.05,.72,.294],[.05,.72,.294],[.057,.56,.294]],.009,black,satin,6);}
 for(const d of [.67,.87,1.07])drum([0,.92,d],'y',[[.083,-.024],[.084,.038],[.065,.050],[.001,.050]],cast,zinc,hi?14:8);
 // Riveted metal engine butts against small cast rectangle on the vertical firewall.
 box(0,.716,1.33,.46,.36,.10,cast,zinc);box(0,.85,1.43,.91,.46,.09,paint,PAINT);
 // US original upright clear windshield, black fine frame.
 const screen=(u,v)=>[mix(-.49,.49,v),mix(1.11,1.53,u)-.025*Math.pow(v-.5,2),dz(mix(1.48,1.52,u))];
 grid(g,range(hi?10:4,u=>range(hi?14:7,v=>screen(u,v))),lin('#a0b0a9'),t.kit.GLASS,false);
 g.tube([[0,0],[1,0],[1,1],[0,1],[0,0]].map(([u,v])=>screen(u,v)),.012,.012,{sides:hi?7:4,c:black,m:satin});
 // Molded ivory full-width T bucket bench, curved back and scalloped ends.
 g.loft([[1.59,.47,.72,.96],[1.72,.49,.70,1.013],[1.97,.50,.70,1.025],[2.25,.505,.70,1.027],[2.41,.48,.72,1.05]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?16:8,sub:1,c:cream,m:hide});
 const back=(u,v,l=0)=>{const x=mix(-.50,.50,v);return [x,mix(1.04,1.48-.13*Math.pow(Math.abs(x)/.50,3),u),dz(2.44+.12*u-.09*(x/.50)**2+l)];};
 grid(g,range(close?15:hi?9:6,u=>range(close?22:hi?12:8,v=>back(u,v))),cream,hide,true);
 grid(g,range(close?15:hi?9:6,u=>range(close?22:hi?12:8,v=>back(u,v,.045))),cream,hide,false);
 for(const u of [0,1])grid(g,range(close?20:hi?12:8,v=>[back(u,v),back(u,v,.045)]),cream,hide,u>0);
 for(const v of [0,1])grid(g,range(close?15:hi?9:5,u=>[back(u,v),back(u,v,.045)]),cream,hide,v>0);
 if(close)for(let j=0;j<13;j++){const v=(j+.5)/13;g.tube(range(8,u=>back(mix(.18,.93,u),v,-.003)),.004,.004,{sides:4,c:creamD,m:hide});}
 box(0,1.035,1.59,.91,.13,.12,cream,hide);
 grid(g,range(hi?8:4,u=>range(hi?16:8,v=>{const x=mix(-.515,.515,v),y=mix(1.035,1.17-.018*(x/.515)**2,u);return[x,y,dz(mix(2.664,2.592,u)-.025*(x/.515)**2)];})),paint,PAINT,true);
 if(close)twin(()=>rod([[.47,1.03,1.60],[.50,1.05,1.96],[.50,1.05,2.38],[.47,1.12,2.49]],.020,cream,hide,7));
 if(hi){rod([[-.26,.94,1.61],[-.26,1.16,1.76]],.016,cream,hide,8);const i0=g.n,sw=(a,r)=>[-.26+r*Math.cos(a),1.16+r*.83*Math.sin(a),dz(1.76-r*.48*Math.sin(a))];g.tube(range(24,u=>sw(u*Math.PI*2,.129)),.014,.014,{sides:7,c:cream,m:hide});for(let j=0;j<3;j++)g.tube([sw(j*2*Math.PI/3,.02),sw(j*2*Math.PI/3,.115)],.010,.010,{sides:5,c:cream,m:hide});if(close)for(let i=i0;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=-.26;g.v[k+14]=1.16;g.v[k+15]=dz(1.76);g.v[k+16]=3;}}
 // Rear shallow body tray: period molded golden body, not a separate moving lid.
 // Integrate the shallow tray into the cast rear body instead of a floating box.
 box(0,.790,3.025,.99,.032,.73,paint,PAINT);box(0,.822,3.39,1.02,.059,.045,paint,PAINT);
 for(const s of [-1,1])box(s*.505,.819,3.025,.047,.056,.76,paint,PAINT);
 box(0,.37,3.55,1.05,.105,.12,cast,zinc);
 if(hi){const{hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.018,.001],[R-.020,.0035],[R-.033,.0035],[R-.035,.001]],[.61,.016,.023],t.kit.enamel);}}
}});
