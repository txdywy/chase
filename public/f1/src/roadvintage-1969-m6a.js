// First-year American 6255 McLaren M6A, orange enamel body, brown molded
// cockpit and original integral raised lamp shapes. Not the HK casting or
// the later M6GT tool. Original rear metal shell opens on real casting hinge.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';import{fit}from'./road100-sport.js?v=1';import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';import{parts26}from'./road26f.js?v=3';import{lin,STRIDE}from'./mesh.js?v=5';
const key='vintage-6255-us-orange-enamel',F=.88,WB=2.60,Z=F+WB,L=4.35,E=2.65,C=2.015,R=.61,W=.62;
const cast=lin('#c3c6c3'),brown=lin('#392a24'),brown2=lin('#534238'),black=lin('#242724'),clear=lin('#9ca19c');
const shape=fit({...shell,eliteCompactLOD:true,ownDoors:true,rhd:true,front:F,length:L,sill:.248,clearance:.026,fairing:.055,crisp:.015,shoulder:[.075,.051],sidewall:[.006,.009],arches:[[.337,.011,0,1],[.371,.013,0,1]],well:.48,columns:18,eye:.25,
 body:[[0,.328,.410,.81],[.10,.358,.442,.865],[.24,.421,.494,.903],[.43,.489,.583,.934],[.65,.551,.706,.954],[.88,.61,.788,.967],[1.10,.652,.756,.963],[1.30,.675,.701,.937],[1.53,.680,.69,.914],[1.70,.695,.70,.905],[1.88,.706,.72,.901],[2.08,.720,.731,.909],[2.28,.728,.745,.920],[2.47,.743,.767,.943],[2.65,.755,.788,.953],[2.82,.763,.811,.961],[3.04,.777,.849,.970],[3.28,.792,.883,.974],[3.48,.799,.903,.977],[3.69,.789,.891,.974],[3.93,.771,.860,.968],[4.13,.750,.824,.952],[4.35,.726,.777,.942]],
 cabin:{a:C-R,b:C-.24,c:C+.24,d:C+R,base:.622,roof:.44,door:C+.18,quarter:C+.32,open:{opaqueCowl:true},solo:true,low:.10},seat:C,
 lid:{start:C-R*.71,end:C+R*.74,half:d=>W*.87*Math.sqrt(Math.max(0,1-((d-C)/(R*.88))**2)),open:.31,c:'#202220',m:[.58,.03,.20]},
 nose:[[.248,.048],[.315,.020],[.395,.007],[.48,.018]],tail:[[.249,.055],[.388,.018],[.583,.006],[.751,.015]],sweep:[.075,.035],
 shoulderAt:d=>[.055+.065*bump(d-F,.60)+.04*bump(d-Z,.66),.047+.060*bump(d-F,.57)+.032*bump(d-Z,.59)],
 bonnet(d,x,{yc,yh,f,t}){const fender=.049*bump(x-.69,.153)*bump(d-F,.64)*(1-t),dish=.060*bump(d-1.07,.28)*Math.pow(Math.max(0,1-(x/.33)**8),.6),centre=.025*bump(d-3.36,.78)*(1-t);return mix(yc,yh,f*f)+fender-dish+centre+.022*bump(x-.706,.155)*bump(d-Z,.582)*(1-t);},
 sideWidth(d,y,{w,t,top,axles}){return Math.min(.983,w-.026*t*t-.032*bump(d-1.95,.54)*bump(y-.49,.14)+.014*bump(y-.328,.052)*bump(d-2.06,.81)+lipOver(axles,d,y,top,.008));},
 hem:(d,o)=>Math.max(.248+.023*bump(d,.24)+.041*bump(d-L,.34),o),floor:()=>.249},[.323,.364])(WB);
const wheel={...five,count:5,width:.032,holes:undefined,lip:.019,dish:.035,bright:true,polished:true,hub:true,taper:[1.13,1.26,1.57,1.74],cap:'#d7dbdc',tone:'#bfc4c4',caliper:'#383738'};
const base=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,dz,hi,close,hero,far,twin,grid,range,pick,bonnet,side,prow,stern,rod,box,blob,line,paint,PAINT,satin,C:mat}=t,m=t.kit.METAL,glass=[5,.09,.25,.87],hide=mat(.57,.03,.27),shut=t.tint(paint,.50);
 // Two raised rounded US front fenders surround an open radiator recess.
 const X=.335;
 // Both sets of cast slats follow the surface on either side of the hinge.
 const vent=(d,a,b,w)=>{
  const rows=range(pick(12,7,3,2),u=>{
   const k=.32+.68*smooth(u/.17)*smooth((1-u)/.17);
   return [[-.48,.004],[-.22,.005],[.06,.016],[.21,.017],[.48,.003]].map(([f,h])=>
    bonnet(d+f*w*k,mix(a,b,u),h*k));
  });
  grid(g,rows.map(r=>r.slice(0,3)),t.tint(paint,.31),satin,true);
  grid(g,rows.map(r=>r.slice(2)),paint,PAINT,true);
 };
 grid(g,range(pick(16,12,8,5),u=>range(12,v=>bonnet(mix(.82,1.25,u),mix(-X,X,v),.005))),t.tint(paint,.67),satin,false);
 for(const d of [.79,1.28])line(bonnet,[[d,-X],[d,X]],.014,paint,PAINT,.014);twin(()=>{
  line(bonnet,[[.81,X],[1.26,X]],.014,paint,PAINT,.013);
  // Original integral unpainted little nose studs (not glass headlights).
  if(hi){const p=bonnet(.21,.67);g.loft([[.18,.028,p[1],p[1]+.028],[.215,.041,p[1],p[1]+.035],[.25,.027,p[1],p[1]+.022]].map(([d,w,bot,top])=>({x:.67,z:dz(d),w,bot,top,e:3})),{seg:12,sub:1,c:paint,m:PAINT});
   // US versions alone have these small rectangular front fender vents.
   line(bonnet,[[1.27,.55],[1.27,.72],[1.49,.70],[1.49,.55],[1.27,.55]],.006,shut,satin,.012);
   for(let j=0;j<4;j++)vent(1.30+j*.049,.564,.697,.036);
   line(side,[[1.57,.36],[1.57,.63],[2.49,.63],[2.49,.36]],.006,shut,satin,.009);
  }
 });
 // Circular U-shaped molded clear windscreen, open cockpit behind. The
 // substantial low windshield is not a closed coupe or a fake black roof.
 // Include the two tapered returns in the same grid as the curved front.
 // At +/- pi/2 the arc and the side have precisely the same top and foot.
 const arc=pick(52,32,18,10),end=pick(12,8,5,3),steps=pick(12,8,4,3);
 const path=[...range(end,u=>-2+u),...range(arc,u=>2*u-1).slice(1),...range(end,u=>1+u).slice(1)];
 const glassP=(u,v)=>{
  const q=Math.max(-1,Math.min(1,u))*Math.PI/2,k=Math.max(0,Math.abs(u)-1);
  const x=W*Math.sin(q)*(1-.06*v*(1-k)-.03*k);
  const d=C-R*Math.cos(q)+.41*k+.105*v*(.65+.35*Math.cos(q))*(1-k);
  return [x,bonnet(d,Math.abs(x))[1]+.012+v*(.037+.145*Math.cos(q)**2-.028*k),dz(d)];
 };
 grid(g,path.map(u=>range(steps,v=>glassP(u,v))),clear,glass,true);
 for(const edge of [0,1])g.tube(path.map(u=>glassP(u,edge)),.007,.006,{sides:5,c:lin('#a0a49e'),m:glass});

 // Rectangular sampling corners filled with body collar, true recessed dark interior remains open.
 grid(g,range(pick(44,30,18,12),u=>{const q=u*Math.PI*2,si=Math.sin(q),co=Math.cos(q),outer=Math.min(.74/(W*Math.max(.001,Math.abs(si))),.75/(R*Math.max(.001,Math.abs(co))));return range(pick(11,7,5,3),i=>{const a=mix(.94,outer,i),x=W*a*si,d=Math.min(E-.012,C+R*a*co);return[x,bonnet(d,x)[1]+.011+.006*(1-i),dz(d)];});}),paint,PAINT,true);
 box(0,.39,C,.99,.055,1.00,brown,hide);for(const x of[-.27,.27]){
  g.loft([[C-.35,.17,.43,.51],[C-.22,.21,.42,.545],[C+.03,.20,.42,.555],[C+.11,.18,.43,.53]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.4})),{seg:pick(16,12,8,5),sub:1,c:brown,m:hide});
  g.loft([[C+.06,.20,.51,.695],[C+.16,.21,.51,.733],[C+.25,.18,.51,.714]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.3})),{seg:pick(16,12,8,5),sub:1,c:brown,m:hide});
  if(hi)for(const u of[-.10,-.05,0,.05,.10])rod([[x+u,.556,C-.21],[x+u,.558,C+.035]],.005,brown2,hide,6);
 }
 box(0,.62,C-.40,.82,.085,.19,brown,hide);if(close){const x=.28,y=.745,d=C-.29,R=.085,start=g.n;rod([[x,.61,d-.10],[x,y,d]],.013,brown,hide,7);g.tube(range(25,u=>[x+R*Math.cos(u*2*Math.PI),y+.81*R*Math.sin(u*2*Math.PI),dz(d-.45*R*Math.sin(u*2*Math.PI))]),.011,.011,{sides:7,c:brown,m:hide});for(let i=start;i<g.n;i++){let o=i*STRIDE;g.v[o+13]=x;g.v[o+14]=y;g.v[o+15]=dz(d);g.v[o+16]=3;}}
 // Original cast wall behind the cockpit and raised rear deck shoulders.
 grid(g,range(pick(8,6,4,3),u=>range(pick(18,12,8,5),v=>bonnet(mix(E-.073,E-.009,u),mix(-.65,.65,v),.012))),paint,PAINT,false);box(0,.752,E-.065,1.24,.13,.075,paint,PAINT);if(hi){for(let j=0;j<12;j++)vent(2.91+j*.032,-.27,.27,.026);twin(()=>line(side,[[E,.35],[E,.765]],.006,shut,satin,.010));}
 // Body-coloured shallow tail relief and original silver base. No invented lights.
 twin(()=>{line(stern,[[.16,.498],[.64,.498]],.010,paint,PAINT,.007);line(stern,[[.39,.25],[.39,.45],[.84,.45],[.84,.26]],.005,shut,satin,.009);});
 box(0,.249,2.15,1.43,.035,3.87,cast,m);t.beam(prow,.35,[[.25,.005],[.279,.014],[.31,.014],[.33,.003]],()=>[0,0,1],[cast,m]);
 if(hi){const{hoop}=parts26(t.kit);for(let k of[0,1]){let r=k?G.rR:G.rF;hoop(t.ctx,k,[[r-.016,.001],[r-.018,.0035],[r-.032,.0035],[r-.034,.001]],[.61,.016,.023],t.kit.enamel);}}
}});
export const pack={...base,openers:(kit,api)=>({[key]:(ctx,parts)=>{
 const {S}=ctx,r=ctx.G.rR;api.carve(ctx,[{pick:([x,y,d],i)=>i<parts.cabin&&Math.abs(x)<.77&&y<S.floor(d)+.017&&d>E-.02&&d<L-.13},
 {pick:(c,i)=>(i<parts.cabin||i>=parts.features)&&!(i>=parts.features&&(c[1]<.275||Math.abs(c[0])<.73&&(c[1]<.335&&c[2]<E+.5||Math.hypot(c[1]-r,c[2]-Z)<.14&&Math.abs(c[0])<.71))),cut:[[0,0,-1,-E],[0,-1,0,-.249]],hinge:[7,0,.34,L-.14],back:(row,i)=>i<parts.cabin&&row[9]===kit.PAINTED&&row[12]>.84&&ctx.paint.every((c,j)=>Math.abs(row[6+j]-c)<1e-5)?[.014,cast,kit.METAL]:null}],kit);
 const{g,G,dz}=ctx,{box,rod,drum,form}=api.tools(ctx),{grid,range}=kit,m=kit.METAL;
 // Original die-cast metal base itself forms the shallow intake trumpets,
 // square motor and wheel wells; no modern detailed fake V8 installation.
 box(0,.28,3.49,1.38,.050,1.55,cast,m);box(0,.47,E+.035,1.22,.38,.08,cast,m);box(0,.42,3.23,.52,.20,.76,cast,m);
 kit.pair(g,()=>{form(.23,[[2.89,.12,.45,.59],[3.01,.18,.45,.665],[3.45,.16,.45,.645],[3.57,.12,.43,.58]],cast,m,{seg:18,e:3.4});for(let j=0;j<4;j++){
  const p=[.19,.68,2.99+j*.117];
  drum(p,'y',[[.032,-.052],[.028,-.012],[.037,.012],[.038,.020],[.027,.023]],cast,m,18);
  drum(p,'y',[[.027,.023],[.021,.007],[.019,-.009],[.001,-.009]],lin('#646662'),m,18);
 }rod([[.33,.54,3.03],[.45,.49,3.20],[.44,.41,3.85],[.49,.38,4.08]],.037,cast,m,10);
 const R=G.rR+.027;grid(g,range(18,u=>{let q=mix(-Math.PI/2,Math.PI/2,u),d=Z+R*Math.sin(q),y=G.rR+R*Math.cos(q);return[[.42,y,dz(d)],[.60,y,dz(d)]]}),cast,m,true);});
 form(0,[[3.53,.18,.35,.55],[3.72,.25,.34,.59],[3.91,.23,.34,.55],[4.09,.16,.34,.48]],cast,m,{seg:16,e:3.7});rod([[-.73,.34,L-.14],[.73,.34,L-.14]],.035,cast,m,10);box(0,.43,4.13,.165,.12,.11,cast,m);
 }})};
