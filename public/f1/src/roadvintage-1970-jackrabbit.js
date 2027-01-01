// Original 1970 Jack Rabbit Special 6421: US white enamel / blue stripe,
// light molded interior, early clear angular windscreen, white roll hoop,
// real rear engine hatch and original painted red twin tail marks.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';import{fit}from'./road100-sport.js?v=1';import{five,mix,smooth,bump}from'./road100-trim.js?v=1';import{parts26}from'./road26f.js?v=3';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{facing}from'./road21forms.js?v=1';
const key='vintage-6421-us-white-blue',L=3.95,F=.83,WB=2.32,Z=F+WB,A=1.38,B=2.75,E0=2.99,E1=3.82;
const S=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:F,length:L,sill:.23,clearance:.024,fairing:.063,crisp:.012,shoulder:[.078,.055],sidewall:[.006,.008],columns:18,well:d=>.48+.145*bump(d-F,.48)+.14*bump(d-Z,.47),arches:[[.295,.01,0,1],[.325,.015,0,1]],
 body:[[0,.354,.415,.62],[.065,.395,.453,.715],[.18,.442,.491,.805],[.36,.515,.578,.882],[.58,.603,.665,.935],[.83,.685,.742,.948],[1.05,.707,.757,.947],[1.21,.727,.749,.938],[1.38,.752,.745,.925],[1.63,.762,.740,.905],[1.90,.763,.744,.906],[2.15,.772,.756,.912],[2.42,.790,.764,.931],[2.65,.795,.774,.942],[2.85,.828,.806,.952],[3.15,.849,.850,.962],[3.36,.846,.858,.951],[3.57,.803,.831,.925],[3.77,.744,.790,.876],[3.95,.712,.767,.829]],
 nose:[[.23,.106],[.32,.057],[.37,.028],[.43,.005],[.47,.023]],tail:[[.26,.113],[.40,.074],[.57,.025],[.72,.007]],sweep:[.16,.09],
 cabin:{a:A,b:1.75,c:2.49,d:B,base:.65,roof:.56,door:2.33,quarter:2.58,open:{opaqueCowl:true},solo:true,low:.11},seat:2.13,trimming:['#e1d8b8','#c6ba98',true],
 frontLid:{start:A,end:B,half:d=>.55-.10*bump(d-A,.22)-.05*bump(d-B,.16),open:.32},lid:{start:E0,end:E1,half:d=>.49-.045*bump(d-E1,.15),open:.36,c:'#171b1a',m:[.58,.03,.20]},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.028*bump(d-F,.55)*bump(x-.66,.17)+.016*bump(d-Z,.55)*bump(x-.70,.16);},
 sideWidth(d,y,{w,t,top,axles}){return w-.024*t*t-.030*bump(d-1.99,.64)*bump(y-.52,.19)+lipOver(axles,d,y,top,.011);},hem:(d,o)=>Math.max(.23,o),floor:()=>.232},[.292,.325])(WB);
const W={...five,count:5,width:.038,lip:.025,dish:.028,bright:true,polished:true,hub:true,taper:[.64,.96,1.4,2],cap:'#d7d8d0',tone:'#c6c8c1',caliper:'#30302d'};
const cast=lin('#c8c9c3'),black=lin('#1e211e'),cream=lin('#e1d8b8'),blue=lin('#247fb3'),red=lin('#e44b21'),glass=lin('#a5b4aa');
const b=tailor(key,{shape:S,wheel:W,parts:t=>{
 const{g,G,dz,hi,close,hero,grid,range,pick,twin,side,bonnet,prow,stern,rod,box,drum,line,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.53,.05,.22),glassMat=[K.GLASS,.06,.41,.76],face=facing(g,grid);
 // Original deep blue center stripe on the sloped white nose.
 grid(g,range(pick(36,24,13,6),u=>[-.137,.137].map(x=>bonnet(mix(.08,A-.07,u),x,.009))),blue,mat,true);
 twin(()=>{
  // Two clear/metallic cast headlamp recesses at the corners of the prow.
  const f=(x,d,l)=>bonnet(d,x,l);t.blob(f,[[.375,.125,.245],[.420,.100,.294],[.48,.133,.273],[.510,.163,.227]],cast,M,.009,{n:pick(18,12,7,4),across:4,r0:.015,r1:.014});
  line(side,[[1.25,.681],[1.32,.584],[1.43,.467],[2.13,.412],[2.38,.451],[2.58,.613],[2.69,.727]],.008,t.tint(paint,.68),mat,.007);
  if(hi)for(let j=0;j<3;j++)line(side,[[2.61+j*.054,.502],[2.64+j*.054,.671]],.007,t.tint(paint,.46),mat,.010);
  for(let j=0;j<2;j++)t.blob(stern,[[.55+j*.106,.515,.699],[.613+j*.106,.524,.682]],red,C(.46,.03,.45),.017,{n:pick(16,10,6,4),across:3,r0:.012,r1:.011});
 });
 // US period angular wraparound front windscreen. Large flat front pane
 // slopes back to the top edge, the two triangular side panes taper aft.
 const front=(u,v)=>{const q=mix(-1,1,v),x=q*mix(.60,.545,u);return[x,mix(.757,1.125,u)-.017*q*q,dz(mix(A-.065,1.91,u)+.029*q*q)];};
 face(range(pick(16,10,6,3),u=>range(pick(24,15,8,5),v=>front(u,v))),glass,glassMat,[0,0,-1]);for(const v of[0,1])g.tube(range(pick(18,12,7,4),u=>front(u,v)),.006,.006,{sides:hi?6:4,c:lin('#555d58'),m:mat});
 for(const s of[-1,1]){
  const sideGlass=(u,v)=>[s*mix(.601,.548,u),mix(.757,1.125-.345*v,u),dz(mix(A,1.91+.62*v,u))];
  face(range(pick(18,12,7,4),u=>range(pick(12,8,5,3),v=>sideGlass(u,v))),glass,glassMat,[s,0,0]);
 }
 // A single connected thick die-cast white transverse rollover hoop.
 // The matching inner and outer outlines make the truly open center
 // aperture, including rounded upper shoulders and the two thick feet.
 const outer=[[-.67,.755],[-.67,1.035],[-.65,1.098],[-.60,1.139],[-.50,1.165],[-.35,1.174],[0,1.178],[.35,1.174],[.50,1.165],[.60,1.139],[.65,1.098],[.67,1.035],[.67,.755]],inner=[[-.515,.755],[-.515,1.010],[-.497,1.040],[-.455,1.068],[-.39,1.079],[-.28,1.087],[0,1.090],[.28,1.087],[.39,1.079],[.455,1.068],[.497,1.040],[.515,1.010],[.515,.755]];
 const hp=(p,d)=>[p[0],p[1],dz(d+.044*(1-p[1]/1.18))];
 for(const d of[2.574,2.774])face(outer.map((p,i)=>[hp(p,d),hp(inner[i],d)]),paint,PAINT,[0,0,d<2.6?-1:1]);
 for(const [path,n]of[[outer,1],[inner,-1]])face(path.map(p=>[hp(p,2.574),hp(p,2.774)]),paint,PAINT,[0,n,0]);
 for(const k of[0,outer.length-1])face([[hp(outer[k],2.574),hp(inner[k],2.574)],[hp(outer[k],2.774),hp(inner[k],2.774)]],paint,PAINT,[0,-1,0]);
 // Two low original cream bucket seats within the real open cavity.
 box(0,.347,2.12,1.03,.044,1.18,black,mat);
 for(const x of[-.255,.255]){
  g.loft([[1.98,.28,.36,.49],[2.08,.42,.36,.52],[2.29,.42,.36,.58],[2.45,.33,.37,.65]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.7})),{seg:pick(18,12,8,5),sub:1,c:cream,m:mat});
  g.loft([[2.34,.34,.52,.88],[2.40,.34,.52,.90],[2.47,.31,.53,.86]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.3})),{seg:pick(16,10,7,5),sub:1,c:cream,m:mat});
 }
 box(0,.680,1.59,1.06,.095,.13,cream,mat);
 if(hi){const x=-.248,y=.80,d=1.72;rod([[x,.62,1.58],[x,y,d]],.016,cream,mat,7);const j0=g.n;g.tube(range(24,u=>[x+.096*Math.cos(u*Math.PI*2),y+.079*Math.sin(u*Math.PI*2),dz(d-.04*Math.sin(u*Math.PI*2))]),.010,.010,{sides:6,c:cream,m:mat});for(let i=j0;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}
 // Fixed cast engine: low air-cooled block, horizontal fins, twin pipes.
 box(0,.484,3.40,.82,.10,.70,cast,M);twin(()=>{for(let j=0;j<4;j++)box(.275,.568,3.13+j*.142,.24,.082,.096,cast,M);rod([[.15,.43,3.42],[.15,.43,3.74],[.15,.39,3.99]],.052,cast,M,pick(18,13,8,5));});
 for(const d of[3.20,3.47])g.loft([[d-.105,.25,.57,.664],[d+.10,.25,.57,.664]].map(([d,w,bot,top])=>({z:dz(d),w,bot:bot+.035,top:top+.04,e:4})),{seg:pick(14,10,7,5),sub:1,c:cast,m:M});
 // Real thin rear center lid; hinge is the transverse leading edge. The
 // blue racing stripe travels with this panel, while engine stays fixed.
 const start=g.n,half=d=>.49-.045*bump(d-E1,.15),lid=(u,v,o=0)=>{let d=mix(E0+.006,E1-.006,u);return bonnet(d,mix(-1,1,v)*(half(d)-.010),.014+o);};
 face(range(pick(25,15,9,5),u=>range(pick(18,10,6,3),v=>lid(u,v))),paint,PAINT,[0,1,0]);
 face(range(pick(20,12,8,4),u=>range(pick(14,8,5,3),v=>lid(u,v,-.028))),paint,PAINT,[0,-1,0]);
 for(const v of[0,1])face(range(pick(25,15,9,5),u=>[lid(u,v),lid(u,v,-.028)]),paint,PAINT,[v?1:-1,0,0]);
 for(const u of[0,1])face(range(pick(18,10,6,3),v=>[lid(u,v),lid(u,v,-.028)]),paint,PAINT,[0,0,u?1:-1]);
 grid(g,range(pick(25,15,9,5),u=>[-.137,.137].map(x=>bonnet(mix(E0+.012,E1-.012,u),x,.026))),blue,mat,true);
 if(hero)for(let i=start;i<g.n;i++){let k=i*STRIDE;g.v[k+13]=0;g.v[k+14]=bonnet(E0,0)[1];g.v[k+15]=dz(E0);g.v[k+16]=10.5;}
 // Stripe on fixed section of rear deck aligns to the moving lid edge.
 for(const [a,b]of[[2.80,E0-.012],[E1+.012,3.89]])grid(g,range(pick(8,5,4,3),u=>[-.137,.137].map(x=>bonnet(mix(a,b,u),x,.010))),blue,mat,true);
 box(0,.235,2.0,1.45,.035,3.49,cast,M);for(const [d,r]of[[F,G.rF],[Z,G.rR]])rod([[-.65,r,d],[.65,r,d]],.029,cast,M,pick(11,8,6,4));
 const{hoop:ring}=parts26(t.kit);for(let k=0;k<2;k++){const r=k?G.rR:G.rF;ring(hi?t.ctx:{...t.ctx,hi:true},k,hi?[[r-.018,.001],[r-.02,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
}});
export const pack={...b,openers:()=>({[key]:()=>{}})};
