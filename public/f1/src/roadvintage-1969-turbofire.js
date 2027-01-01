// Original US 1969 production 6259, with hinged rear engine lid and molded
// travel stop. Sources distinguish it from unpainted prototypes and later
// Muky reproductions. All detailing is native geometry, no third-party mesh.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=2';import{fit}from'./road100-sport.js?v=2';import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';import{parts26}from'./road26f.js?v=4';import{lin,STRIDE}from'./mesh.js?v=5';
const key='vintage-6259-us-gold',F=.82,WB=2.81,Z=F+WB,L=4.35,E=3.075,C=2.37,R=.66,W=.57,H=.235;
const cast=lin('#c5c7c3'),grey=lin('#6d7270'),black=lin('#1c1d19'),cream=lin('#e0d1aa'),orange=lin('#df4a19');
const shape=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:F,length:L,sill:.249,clearance:.024,fairing:.067,crisp:.013,shoulder:[.081,.064],sidewall:[.004,.008],arches:[[.343,.012,0,1],[.373,.012,0,1]],well:d=>Math.min(.49,.25+.60*d),columns:18,eye:.24,
 body:[[0,.36,.408,.51],[.09,.409,.457,.65],[.19,.454,.515,.75],[.34,.508,.592,.825],[.53,.568,.675,.892],[.70,.627,.745,.931],[.82,.654,.769,.948],[1.01,.684,.767,.945],[1.19,.694,.755,.928],[1.38,.701,.751,.901],[1.58,.716,.755,.886],[1.78,.729,.764,.887],[1.98,.751,.775,.886],[2.17,.777,.793,.892],[2.37,.802,.809,.899],[2.60,.824,.83,.913],[2.79,.823,.839,.924],[3.025,.826,.849,.941],[3.18,.827,.861,.957],[3.37,.831,.886,.969],[3.63,.842,.915,.976],[3.83,.831,.903,.966],[4.00,.807,.861,.941],[4.20,.752,.783,.918],[4.35,.713,.739,.890]],
 roof:[[C-R,.73],[C-.38,.86],[C-.16,.99],[C+.13,1.04],[C+.39,1.03],[C+R,.83]],
 cabin:{a:C-R,b:C-.17,c:C+.38,d:C+R,base:.57,roof:.43,door:C+.1,quarter:C+.38,open:{opaqueCowl:true},solo:true,low:.09},seat:C,
 lid:{start:C-R*.77,end:C+R*.78,half:d=>W*.90*Math.sqrt(Math.max(0,1-((d-C)/(R*.91))**2)),open:.31,c:'#202220',m:[.58,.03,.20]},
 nose:[[.244,.064],[.31,.021],[.41,.006],[.52,.022]],tail:[[.25,.052],[.39,.015],[.54,.005],[.70,.010]],sweep:[.11,.045],
 shoulderAt:d=>[.078+.053*bump(d-F,.59)+.066*bump(d-Z,.63),.060+.053*bump(d-F,.58)+.057*bump(d-Z,.62)],
 bonnet(d,x,{yc,yh,f,t}){return mix(yc,yh,f*f)+.017*bump(d-1.00,.87)*(1-t)-.025*bump(d-.65,.41)*bump(x,.44)+.027*bump(d-3.61,.53)*bump(x-.644,.165)
   +.021*bump(d-F,.433)*bump(x-.61,.119)-.010*bump(d-3.49,.275)*bump(x,.29);},
 sideWidth(d,y,{w,t,top,axles}){return Math.min(.987,w-.033*t*t+.013*Math.sin(t*Math.PI)
   +.016*bump(y-(.55+.139*smooth((d-1.05)/2.29)),.061)-.030*bump(y-.431,.105)*bump(d-2.04,.819)+lipOver(axles,d,y,top,.009));},
 hem:(d,o)=>Math.max(.249+.029*bump(d,.24)+.030*bump(d-L,.26),o),floor:()=>.25},[.323,.364])(WB);
const wheel={...five,count:5,width:.033,holes:undefined,lip:.019,dish:.036,bright:true,polished:true,hub:true,taper:[1.13,1.26,1.57,1.74],cap:'#d7dbdc',tone:'#bfc4c4',caliper:'#383738'};
const tpack=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,dz,hi,close,hero,far,twin,grid,range,pick,bonnet,side,prow,stern,rod,box,blob,line,paint,PAINT,satin,C:material}=t,m=t.kit.METAL,glass=[5,.09,.25,.87],hide=material(.53,.03,.28),clear=lin('#9ba29e');
 const p=(v,q,l=0)=>{const f=Math.cos(v*Math.PI/2),x=W*f*Math.sin(q),d=C+R*f*Math.cos(q);return[x,bonnet(d,x)[1]+H*Math.sin(v*Math.PI/2)+l,dz(d)];};
 // Continuous clear wrap glass, a broad fixed roof cap with the rear edge
 // attached to the actual die-cast engine-bay bulkhead.
 grid(g,range(pick(25,16,9,6),v=>range(pick(60,36,20,12),u=>p(v,u*Math.PI*2))),clear,glass,true);
 const rad=d=>Math.sqrt(Math.max(0,1-((d-C)/R)**2));
 const cap=(u,f,h=0)=>{
  const d=mix(C-.03,E-.025,u),k=rad(d),blend=smooth((d-C-R*.61)/(.39*R));
  const x=mix(W*k*.88,.43,blend)*f;
  const crown=H*k*Math.sqrt(1-(f*.88)**2);
  return [x,bonnet(d,Math.abs(x))[1]+crown+.021*(1-smooth((d-C-R*.82)/(.18*R)))+h,dz(d)];
 };
 const rows=pick(36,22,13,8),cols=pick(26,16,10,7);
 grid(g,range(rows,u=>range(cols,v=>cap(u,2*v-1))),paint,PAINT);
 for(const sign of [-1,1])grid(g,range(rows,u=>[cap(u,sign,-.025),cap(u,sign)]),paint,PAINT,sign>0);
 grid(g,range(cols,v=>[cap(0,2*v-1),cap(0,2*v-1,-.026)]),paint,PAINT);
 grid(g,range(pick(48,32,20,12),u=>{const q=u*Math.PI*2,si=Math.sin(q),co=Math.cos(q),outer=Math.min(.69/(W*Math.max(.001,Math.abs(si))),.76/(R*Math.max(.001,Math.abs(co))));return range(pick(12,8,5,3),i=>{const a=mix(1.015,outer,i),x=W*a*si,d=Math.min(E-.008,C+R*a*co);return[x,bonnet(d,x)[1]+.012+.009*(1-i),dz(d)];});}),paint,PAINT,true);
 // Molded white interior is below the screen, one molded steering yoke.
 box(0,.47,C,1.02,.07,.92,cream,hide);for(const x of[-.255,.255]){
  g.loft([[C-.37,.17,.49,.60],[C-.24,.20,.49,.62],[C+.01,.19,.50,.63],[C+.07,.15,.51,.61]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.5})),{seg:hi?14:7,sub:1,c:cream,m:hide});
  g.loft([[C+.01,.17,.56,.82],[C+.08,.20,.55,.89],[C+.17,.18,.55,.86]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.5})),{seg:hi?14:7,sub:1,c:cream,m:hide});}
 box(0,.665,C-.36,.78,.09,.16,cream,hide);if(close){const x=-.27,y=.786,d=C-.28,s=.086,start=g.n;rod([[x,.64,d-.08],[x,y,d]],.013,cream,hide,7);g.tube(range(22,u=>[x+s*Math.cos(u*2*Math.PI),y+s*.8*Math.sin(u*2*Math.PI),dz(d-s*.6*Math.sin(u*2*Math.PI))]),.010,.010,{sides:6,c:cream,m:hide});for(let i=start;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=x;g.v[o+14]=y;g.v[o+15]=dz(d);g.v[o+16]=3;}}
 // Plain production casting has no separate front lamps; rectangular
 // raised bonnet ribs and a shallow zinc underside nose only.
 // Bare production nose is smooth, without added modern lamps.
 t.beam(prow,.48,[[.251,.002],[.275,.016],[.305,.019],[.331,.003]],x=>[.008*x,.002,1],[cast,m]);
 // Unpainted cast base beneath doorless body and full-width orange rear lens.
 box(0,.251,2.15,1.46,.034,3.86,cast,m);
 twin(()=>{line(side,[[1.26,.313],[1.80,.308],[2.65,.31],[E-.02,.34]],.009,cast,m,.01);if(hi)line(side,[[E,.36],[E,.84]],.004,t.tint(paint,.35),satin,.009);});
 blob(stern,[[-.741,.526,.558],[-.713,.48,.597],[-.646,.462,.616],[-.41,.448,.635],[0,.443,.641],[.41,.448,.635],[.646,.462,.616],[.713,.48,.597],[.741,.526,.558]],orange,t.LIGHT,.012,{n:pick(40,24,14,8),r0:.036,r1:.036,across:4,rim:[.012,paint,PAINT,.006]});
 if(hi){
  // Die-cast louvres follow the moving panel even across its crown.
  for(let j=0;j<10;j++){
   const d=3.27+j*.047,width=.272+.027*Math.sin(Math.PI*j/9);
   const slots=range(pick(14,8,4,3),u=>{
    const f=.32+.68*smooth(u/.135)*smooth((1-u)/.135);
    return [[-.019,.003],[-.008,.005],[.001,.021],[.008,.022],[.020,.003]]
      .map(([offset,h])=>bonnet(d+offset*f,width*(2*u-1),h*f));
   });
   grid(g,slots.map(row=>row.slice(0,3)),t.tint(paint,.32),satin,true);
   grid(g,slots.map(row=>row.slice(2)),paint,PAINT,true);
  }
  const{hoop}=parts26(t.kit);for(let k of[0,1]){const r=k?G.rR:G.rF;hoop(t.ctx,k,[[r-.016,.001],[r-.018,.0035],[r-.032,.0035],[r-.034,.001]],[.61,.016,.023],t.kit.enamel);}}
}});
export const pack={...tpack,openers:(kit,api)=>({[key]:(ctx,parts)=>{
 const {S}=ctx,r=ctx.G.rR;api.carve(ctx,[{pick:([x,y,d],i)=>i<parts.cabin&&Math.abs(x)<.76&&y<S.floor(d)+.017&&d>E-.02&&d<L-.13},
 {pick:(c,i)=>(i<parts.cabin||i>=parts.features)&&!(i>=parts.features&&(c[1]<.275||Math.abs(c[0])<.73&&(c[1]<.335&&c[2]<E+.6||Math.hypot(c[1]-r,c[2]-Z)<.16&&Math.abs(c[0])<.71))),cut:[[0,0,-1,-E],[0,-1,0,-.25]],hinge:[7,0,.34,L-.12],back:(row,i)=>i<parts.cabin?[.0045,cast,kit.METAL]:null}],kit);
 const{g,G,dz}=ctx,{box,rod,drum,form}=api.tools(ctx),{grid,range}=kit,m=kit.METAL;
 // One compact cast turbine with cylindrical sections and raised housing;
 // original model's cast wheel tubs, short exhausts and central travel stop.
 box(0,.285,3.65,1.39,.047,1.23,cast,m);box(0,.43,E-.04,1.25,.32,.065,cast,m);
 form(0,[[3.03,.21,.36,.57],[3.13,.29,.34,.70],[3.34,.31,.35,.72],[3.50,.255,.36,.67],[3.71,.22,.35,.60],[3.91,.19,.34,.53],[4.03,.15,.34,.46]],cast,m,{seg:22,e:3.6});
 for(const [d,radius] of [[3.20,.219],[3.36,.225],[3.53,.212],[3.71,.189]]){
  drum([0,.51,d],'z',[[radius-.035,-.026],[radius,-.019],[radius+.012,-.009],[radius+.012,.012],[radius,.021],[radius-.033,.024]],cast,m,28);
 }
 // Recessed pair of tailpipe bores cast into the stationary chassis.

 kit.pair(g,()=>{const R=G.rR+.029;grid(g,range(20,u=>{const q=mix(-Math.PI/2,Math.PI/2,u),d=Z+R*Math.sin(q),y=G.rR+R*Math.cos(q);return [[.43,y,dz(d)],[.64,y,dz(d)]]}),cast,m,true);for(let j=0;j<3;j++)box(.41,.43+j*.048,3.26+j*.13,.12,.085,.23,cast,m);rod([[.20,.49,3.73],[.31,.44,3.95],[.49,.38,4.19]],.052,cast,m,12);
 drum([.49,.38,4.19],'z',[[.052,-.015],[.059,.004],[.057,.018],[.041,.021]],cast,m,16);
 drum([.49,.38,4.19],'z',[[.041,.021],[.037,.006],[.001,.006]],grey,m,16);});
 // Rear hinge and actual stop are on fixed metal base, not animated wheels.
 rod([[-.73,.34,L-.12],[.73,.34,L-.12]],.032,cast,m,12);box(0,.40,4.13,.185,.16,.19,cast,m);box(0,.49,4.16,.12,.04,.08,grey,m);
 }})};
