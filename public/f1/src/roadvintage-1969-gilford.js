// First-year US Ira Gilford concept cars, separate original castings, not later
// ID/NFT/Legends tools. Geometry and material transitions reconstructed from
// original toy side and three-quarter photographs. All fixed features stay fixed.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{lin,STRIDE}from'./mesh.js?v=5';
const TM='vintage-6258-us-aqua',SI='vintage-6261-us-orange';
const T={F:.78,WB:3.02,L:4.62,C:3.30,R:.80,W:.58,H:.29},S={F:.83,WB:2.92,L:4.55,C:3.08,R:1.10,W:.355,H:.245,X:.475};
const zinc=lin('#bfc2bf'),chromed=lin('#d0d1ce'),black=lin('#151918'),clear=lin('#9ba29e'),cream=lin('#e2d5b7'),brown=lin('#392b22'),red=lin('#c14522');
const interp=(a,d)=>{let i=1;while(i<a.length-1&&d>a[i][0])i++;return mix(a[i-1][1],a[i][1],unit((d-a[i-1][0])/(a[i][0]-a[i-1][0])));};
const wheel={...five,count:5,width:.027,holes:undefined,lip:.026,dish:.029,bright:true,polished:true,hub:true,taper:[1.18,.88,1,1.22],cap:'#d7dbdc',tone:'#bfc4c4',caliper:'#383738'};
const common={...shell,eliteCompactLOD:true,ownDoors:true,sill:.245,fairing:.066,crisp:.014,sidewall:[.006,.008],columns:18,eye:.24,well:d=>Math.min(.44,.12+.62*d),clearance:.024};
const cockpit=D=>({a:D.C-D.R,b:D.C-.20,c:D.C+.28,d:D.C+D.R,base:D.W,roof:.42,door:D.C+.25,quarter:D.C+.36,open:{opaqueCowl:true},solo:true,low:.10});
const tmShape=fit({...common,front:T.F,length:T.L,shoulder:[.116,.082],arches:[[.336,.012,0,1],[.393,.013,0,1]],
 body:[[0,.347,.370,.16],[.07,.385,.412,.38],[.18,.430,.47,.60],[.34,.494,.552,.755],[.55,.576,.669,.877],[.78,.645,.723,.940],[.98,.664,.714,.935],[1.18,.645,.666,.894],[1.39,.621,.613,.851],[1.62,.602,.599,.836],[1.86,.596,.611,.825],[2.08,.604,.629,.801],[2.27,.636,.678,.794],[2.49,.674,.727,.808],[2.70,.727,.759,.840],[2.93,.766,.795,.877],[3.16,.781,.820,.900],[3.39,.800,.857,.926],[3.60,.822,.897,.955],[3.80,.831,.940,.965],[4.00,.815,.918,.951],[4.20,.762,.853,.9],[4.39,.695,.738,.787],[4.55,.616,.652,.65],[4.62,.577,.59,.54]],
 nose:[[.245,.08],[.29,.028],[.35,.007],[.43,.036]],tail:[[.245,.12],[.37,.04],[.50,.008],[.64,.015]],sweep:[.082,.09],
 cabin:cockpit(T),seat:T.C, lid:{start:T.C-T.R*.77,end:T.C+T.R*.80,half:d=>T.W*.80*Math.sqrt(Math.max(0,1-((d-T.C)/(T.R*.91))**2)),open:.30,c:'#202220',m:[.58,.03,.20]},
 shoulderAt:d=>[.085+.095*bump(d-.80,.63)+.084*bump(d-3.80,.68),.064+.053*bump(d-.8,.60)+.086*bump(d-3.8,.62)],
 bonnet(d,x,{yc,yh,f,t}){return mix(yc,yh,f*f)+.028*bump(d-.72,.72)*(1-t)
   +.027*bump(x-.63,.16)*bump(d-.73,.49)*(1-t)
   +.034*bump(x-.731,.124)*bump(d-3.83,.62)*(1-t)-.027*bump(d-1.63,.40)*bump(x-.64,.21)*(1-t);},
 sideWidth(d,y,{w,t,top,axles}){return Math.min(.979,w-.042*t*t-.042*bump(d-1.92,.76)*bump(y-.46,.161)+.017*bump(y-(.51+.228*smooth((d-2.02)/1.41)),.052)+lipOver(axles,d,y,top,.012));},
 hem:(d,o)=>Math.max(.239+.045*bump(d,.3)+.085*bump(d-T.L,.39),o),floor:()=>.241},[.317,.369])(T.WB);
const siShape=fit({...common,front:S.F,length:S.L,shoulder:[.074,.058],arches:[[.337,.012,0,1],[.368,.013,0,1]],
 body:[[0,.351,.448,.70],[.10,.395,.492,.755],[.25,.441,.531,.798],[.45,.501,.624,.875],[.65,.576,.717,.922],[.83,.631,.750,.942],[1.04,.636,.724,.936],[1.25,.635,.679,.902],[1.45,.619,.655,.882],[1.64,.608,.653,.874],[1.87,.613,.663,.87],[2.08,.63,.688,.877],[2.30,.65,.717,.884],[2.52,.674,.747,.897],[2.77,.701,.766,.907],[3.0,.721,.787,.914],[3.23,.747,.809,.924],[3.48,.770,.842,.947],[3.75,.780,.866,.955],[4.0,.769,.850,.944],[4.26,.715,.790,.876],[4.45,.625,.688,.8],[4.55,.579,.602,.75]],
 nose:[[.249,.060],[.34,.018],[.43,.008],[.51,.016]],tail:[[.25,.09],[.40,.032],[.56,.008],[.61,.019]],sweep:[.05,.08],
 relief:(a,y,dir)=>dir<0?-.38*(1-smooth((a-.085)/.29)):0,
 cabin:cockpit(S),seat:S.C,
 bonnet(d,x,{yc,yh,f,t}){const nose=1-smooth((d-.76)/.66);return mix(yc,yh,f*f)+.085*bump(x-.46,.319)*nose-.084*bump(x,.174)*nose
   +.021*bump(x-.48,.25)*bump(d-3.4,1.05)+.028*bump(x-.71,.115)*bump(d-3.78,.47);},
 sideWidth(d,y,{w,t,top,axles}){return Math.min(.969,w-.035*t*t-.024*bump(y-.529,.093)*bump(d-2.09,.87)
   +.016*bump(y-(.538+.187*smooth((d-1.9)/1.8)),.062)+lipOver(axles,d,y,top,.014));},
 hem:(d,o)=>Math.max(.251+.053*bump(d,.3)+.030*bump(d-S.L,.24),o),floor:()=>.25},[.317,.356])(S.WB);
function motor(t,d,x,scale=1){
 const{g,dz,hero,hi,pick,range,rod,drum,box,satin,chrome}=t,m=t.kit.METAL,base=t.bonnet(d,Math.abs(x))[1];
 // Raised chrome plastic supercharger block with beveled ends and ribbed casting.
 const w=.22*scale,l=.35*scale,h=base+.13;
 box(x,base-.008,d,w*2.15,.13,l*1.73,zinc,m);
 g.loft([[d-l,.13,base-.025,h],[d-l*.76,.205,base-.035,h+.054],[d+l*.67,.205,base-.035,h+.053],[d+l,.13,base-.015,h]].map(([z,w0,bot,top])=>({x,z:dz(z),w:w0*scale,bot,top,e:3.4})),{seg:pick(20,13,8,5),sub:1,c:chromed,m});
 if(hi)for(const a of [-1,1])for(let j=0;j<5;j++){let z=d-l*.72+j*l*.35;rod([[x+a*w*.84,h-.13,z],[x+a*w*1.15,h-.10,z+.025],[x+a*w*1.04,h-.022,z+.06]],.014*scale,chromed,m,hero?9:6);}
 g.loft([[d-l*.62,.11,h,h+.077],[d-l*.47,.146,h-.014,h+.11],[d+l*.53,.147,h-.014,h+.105],[d+l*.70,.11,h,h+.077]].map(([z,w0,bot,top])=>({x,z:dz(z),w:w0*scale,top,bot,e:3.8})),{seg:pick(18,12,7,5),sub:1,c:chromed,m});
 // Cut-out dual raised intake openings, drive pulley and cast manifolds.
 for(const a of[-1,1]){
  const cx=x+a*.061*scale,cz=d-l*.25;
  // Raised lips stand proud of the chrome blower. The inner well remains dark.
  const rings=range(pick(24,16,10,6),u=>{
   const q=u*2*Math.PI,round=v=>Math.sign(v)*Math.abs(v)**.51;
   return [[.055,.104],[.052,.144],[.043,.149],[.037,.144],[.034,.116],[0,.116]].map(([r,y])=>
    [cx+scale*r*round(Math.cos(q)),h+y,dz(cz+scale*1.81*r*round(Math.sin(q)))]);
  });
  t.grid(g,rings.map(row=>row.slice(0,4)),chromed,m,true);
  t.grid(g,rings.map(row=>row.slice(3)),black,satin,true);
 if(hi)rod([[x+a*.139*scale,h+.078,d-l*.48],[x+a*.139*scale,h+.079,d+l*.49]],.008,chromed,m,7);}
 drum([x,h-.05,d-l-.012],'z',[[.001,.005],[.078*scale,.008],[.08*scale,-.024],[.066*scale,-.038],[.001,-.038]],zinc,m,pick(18,12,8,6));
}
function pod(t,D,x,c,kind){
 const{g,dz,grid,range,pick,bonnet,rod,box,paint,PAINT,C,hi,close}=t,glassmat=[5,.09,.25,.87],interior=C(.57,.03,.27),N=kind==='twin'?pick(60,36,20,12):pick(52,32,18,12),M=kind==='twin'?pick(24,15,9,6):pick(22,14,8,6),D0=D.C;
 const p=(v,q,l=0)=>{const r=Math.cos(v*Math.PI/2),a=x+D.W*r*Math.sin(q),d=D0+D.R*r*Math.cos(q),b=bonnet(d,Math.abs(a));return [a,b[1]+D.H*Math.sin(v*Math.PI/2)+l,dz(d)];};
 // Clear fixed moulded wraparound windshield. The roof is an independent
 // solid casting occupying only the aft half, leaving the transparent sweep.
 grid(g,range(M,v=>range(N,u=>p(v,u*2*Math.PI))),clear,glassmat,true);
 const roof=(v,q)=>p(v,q,.018);
 if(kind==='twin'){
  // One continuous roof grid avoids a crease between the crown and the tail.
  const radius=d=>Math.sqrt(Math.max(0,1-((d-D.C)/D.R)**2));
  const stations=[...range(pick(30,20,12,8),u=>mix(D.C-.16,D.C+D.R*.68,u)),
   ...range(pick(18,12,7,4),u=>mix(D.C+D.R*.68,D.C+D.R*1.21,u)).slice(1)];
  const cap=(d,f,h=0)=>{
   const k=radius(d),fade=smooth(((d-D.C)/D.R-.76)/.45);
   const xx=x+mix(D.W*.79*k,.21,fade)*f;
   const crown=D.H*k*Math.sqrt(1-(f*.79)**2);
   return [xx,bonnet(d,Math.abs(xx))[1]+crown+.024*(1-fade)+h,dz(d)];
  };
  const across=pick(24,14,9,6);
  grid(g,stations.map(d=>range(across,v=>cap(d,2*v-1))),paint,PAINT);
  for(const sign of [-1,1])grid(g,stations.map(d=>[cap(d,sign,-.028),cap(d,sign)]),paint,PAINT,sign>0);
  // Native cast collar covers the rectangular sampling corners of the
  // custom seat cavity but leaves the elliptical clear aperture exposed.
  grid(g,range(pick(48,32,20,12),u=>{const q=u*Math.PI*2,si=Math.sin(q),co=Math.cos(q),outer=Math.min(.69/(D.W*Math.max(.001,Math.abs(si))),.91/(D.R*Math.max(.001,Math.abs(co))));return range(pick(12,8,5,3),i=>{const a=mix(1.015,outer,i),x=D.W*a*si,d=D.C+D.R*a*co;return[x,bonnet(d,x)[1]+.013+.007*(1-i),dz(d)];});}),paint,PAINT,true);
  const d=D.C-.16,k=radius(d);g.tube(range(pick(22,14,8,6),u=>{let a=mix(-.79,.79,u),xx=x+D.W*k*a;return[xx,bonnet(d,Math.abs(xx))[1]+D.H*k*Math.sqrt(1-a*a)+.024,dz(d)];}),.009,.006,{sides:5,c:paint,m:PAINT});
 }else{
  // Original two clear ribbed canopy mouldings with short painted rear cowls.
  const edge=v=>.79-.08*smooth(v);
  grid(g,range(M,v=>range(pick(22,14,8,6),u=>roof(v,(2*u-1)*edge(v)))),paint,PAINT,true);
  for(const sign of [-1,1])grid(g,range(M,v=>{
   const q=sign*edge(v);
   return [p(v,q,-.005),p(v,q,.018)];
  }),paint,PAINT,sign<0);
  if(hi)for(let j=0;j<7;j++){const d=D.C+.16+j*.083,coef=Math.sqrt(Math.max(0,1-((d-D.C)/D.R)**2));const path=range(pick(20,13,8,6),u=>{let a=mix(-1.1,1.1,u),xx=x+D.W*coef*Math.sin(a);return[xx,bonnet(d,Math.abs(xx))[1]+D.H*coef*Math.cos(a)+.007,dz(d)];});g.tube(path,.005,.004,{sides:5,c:lin('#a7aeaa'),m:glassmat});}
 }
 grid(g,range(N,u=>{const q=u*2*Math.PI;return [1,1.065,1.12].map((k,i)=>{const a=x+k*D.W*Math.sin(q),d=D0+k*D.R*Math.cos(q);return[a,bonnet(d,Math.abs(a))[1]+[.009,.021,.003][i],dz(d)];});}),paint,PAINT,true);
 // Molded seat and instrument shelf inside the transparent volume. No
 // unsupported opening canopy or mechanical hinge is invented.
 const Y=bonnet(D0,Math.abs(x))[1]-(kind==='twin'?.18:.050),seatX=kind==='twin'?x-.22:x;
 const seats=kind==='twin'?[-.22,.22]:[0];for(const s of seats){let xx=x+s;
  g.loft([[D0-.39,.17,Y+.015,Y+.08],[D0-.23,.20,Y+.012,Y+.09],[D0+.02,.20,Y+.014,Y+.10],[D0+.11,.16,Y+.021,Y+.09]].map(([d,w,bot,top])=>({x:xx,z:dz(d),w,top,bot,e:3.5})),{seg:pick(16,10,7,5),sub:1,c,m:interior});
  g.loft([[D0+.02,.175,Y+.06,Y+.22],[D0+.10,.196,Y+.05,Y+.28],[D0+.20,.17,Y+.05,Y+.24]].map(([d,w,bot,top])=>({x:xx,z:dz(d),w,top,bot,e:3.4})),{seg:pick(16,10,7,5),sub:1,c,m:interior});}
 box(x,Y+.046,D0-.47,D.W*1.22,.08,.15,c,interior);
 if(close){const y=Y+.109,d=D0-.39,R=.085,start=g.n,P=(a,r)=>[seatX+r*Math.cos(a),y+.8*r*Math.sin(a),dz(d-.52*r*Math.sin(a))];rod([[seatX,Y+.026,d-.14],[seatX,y,d]],.014,c,interior,8);g.tube(range(22,u=>P(u*Math.PI*2,R)),.009,.009,{sides:6,c,m:interior});for(let a of[0,Math.PI])g.tube([P(a,.008),P(a,R*.9)],.008,.008,{sides:5,c,m:interior});for(let i=start;i<g.n;i++){let o=i*STRIDE;g.v[o+13]=seatX;g.v[o+14]=y;g.v[o+15]=dz(d);g.v[o+16]=3;}}
}
function details(t,kind){const{g,G,dz,hero,close,hi,far,twin,grid,range,pick,bonnet,side,prow,stern,rod,drum,box,blob,line,paint,PAINT,satin,seal,LIGHT,LENS,C}=t,m=t.kit.METAL;
 if(kind==='twin'){
  // Two offset engines lie beside the central spine, as on the first die-cast.
  for(const x of[-.62,.62])motor(t,1.48,x,.91);pod(t,T,0,cream,'twin');
  twin(()=>{
   // Twin raised ridges follow the recessed chrome rail between the wheels.
   const railY=d=>.355+.02*bump(d-2.3,.4)+.026*bump(d-1.20,.22);
   const railH=d=>.081+.034*bump(d-1.42,.30);
   grid(g,range(pick(28,16,9,5),u=>{
    const d=mix(1.20,2.46,u),b=railY(d),h=b+railH(d);
    return [[b,.005],[b+.012,.023],[h-.013,.023],[h,.004]].map(([y,l])=>side(d,y,l));
   }),zinc,m,true);
   for(const k of [.265,.735]){
    const path=range(pick(19,13,7,4),u=>{
     const d=mix(1.225,2.455,u);
     return side(d,railY(d)+railH(d)*k,.027);
    });
    g.tube(path,.013,.015,{sides:pick(10,8,5,4),c:chromed,m});
   }
   // Half orange tail bar on the main body; the lower cast half is paint.
   blob(stern,[[.40,.435,.56],[.45,.435,.575],[.49,.44,.55]],red,LIGHT,.010,{n:8,r0:.007,r1:.007});
   blob(stern,[[.401,.335,.424],[.45,.325,.424],[.489,.342,.424]],paint,PAINT,.010,{n:8,r0:.008,r1:.008});
   if(hi)line(stern,[[.395,.427],[.45,.427],[.492,.427]],.003,t.tint(paint,.44),seal,.014);
  });
  // Painted lower die-cast base, matching the upper body, not a modern chrome chassis.
  box(0,.250,2.36,1.45,.036,3.77,paint,PAINT);
  if(hi)twin(()=>line(side,[[.29,.341],[.45,.369],[.61,.408]],.004,t.tint(paint,.53),seal,.008));
 }else{
  motor(t,1.36,0,1.08);for(const x of[-S.X,S.X])pod(t,S,x,brown,'split');
  // Chrome paired pipes between the two original canopy pods, attached to
  // the blown engine and running down the central casting, not a dark gap.
  grid(g,range(pick(35,22,13,7),u=>{const d=mix(1.78,4.15,u),w=.209-.034*bump(d-3.05,.76);return range(7,v=>{const x=mix(-w,w,v);return [x,bonnet(d,Math.abs(x))[1]+.018+.010*(1-Math.abs(x/w)),dz(d)];});}),paint,PAINT);
  for(const a of [-1,1]){
   const pipe=d=>{
    const x=a*(.047+.025*smooth((d-3.84)/.33));
    return [x,bonnet(d,Math.abs(x))[1]+.063+.034*bump(d-2.03,.34),dz(d)];
   };
   const n=pick(14,10,6,5),end=4.164;
   g.tube(range(pick(41,24,14,7),u=>pipe(mix(1.73,end,u))),.034,.034,{sides:n,c:chromed,m});
   const [x,y]=pipe(end);
   t.drum([x,y,end],'z',[[.034,-.023],[.041,-.008],[.041,.016],[.027,.019]],chromed,m,n);
   t.drum([x,y,end],'z',[[.027,.019],[.023,.006],[.001,.006]],black,satin,n);
  }
  twin(()=>grid(g,range(pick(18,12,8,5),u=>range(5,v=>prow(mix(.24,.70,u),mix(.284,.369,v),.012))),zinc,m,true));
  // Rectangular original cast headlights are body-coloured on this later
  // orange sample, not modern transparent LED pods.
  twin(()=>{
   const corners=[[.174,.371],[.174,.592],[.192,.621],[.485,.625],[.521,.602],[.542,.368],[.516,.347],[.192,.347],[.174,.371]];
   line(bonnet,t.dense(corners,.034),.005,t.tint(paint,.55),seal,.011);
   grid(g,range(pick(10,7,5,4),u=>range(5,v=>bonnet(mix(.20,.49,u),mix(.37,.60,v),.010))),paint,PAINT,true);
   // Zinc alloy lower body follows the actual wheel cutouts. It must not
   // bridge across the black tyres or paint the complete upper shell silver.
   const base=lin('#aeb1ac'),A=S.F,Z=S.F+S.WB;
   const low=d=>{let o=.255;for(const [ax,r]of [[A,G.rF],[Z,G.rR]]){const h=r+.025;if(Math.abs(d-ax)<h)o=Math.max(o,r+Math.sqrt(h*h-(d-ax)**2)+.012);}return o;};
   for(const [a,b]of [[.12,A-(G.rF+.035)],[A+G.rF+.035,Z-G.rR-.035],[Z+G.rR+.035,S.L-.04]])if(b>a){
    grid(g,range(pick(36,18,10,5),u=>{const d=mix(a,b,u),y=low(d),top=Math.max(y+.001,t.ctx.B(d).yh-.19);const limit=Math.min(top,.448+.033*bump(d-2.96,.53));
     return [[0,.002],[.085,.013],[.82,.015],[.955,.011],[1,.002]].map(([v,h])=>side(d,mix(y,limit,v),h));
    }),base,m,true);}
   blob(stern,[[.40,.47,.54],[.58,.47,.55],[.65,.48,.54]],red,LIGHT,.013,{n:9,r0:.005,r1:.005});
   if(hi){for(let j=0;j<4;j++)rod([[.13,.70+j*.011,1.55+j*.02],[.16,.68,1.78+j*.02]],.009,chromed,m,7);}
  });
  box(0,.258,2.28,1.48,.039,3.74,zinc,m);
 }
 if(hi){const{hoop}=parts26(t.kit);for(const k of[0,1]){let R=k?G.rR:G.rF;hoop(t.ctx,k,[[R-.016,.001],[R-.018,.0035],[R-.032,.0035],[R-.034,.001]],[.61,.016,.023],t.kit.enamel);}}
}
const tp=tailor(TM,{shape:tmShape,wheel:{...wheel,width:.033,lip:.018,dish:.036,taper:[1.13,1.26,1.57,1.74]},parts:t=>details(t,'twin')}),sp=tailor(SI,{shape:siShape,wheel:{...wheel,width:.032,lip:.019,dish:.034,taper:[1.13,1.26,1.57,1.74]},parts:t=>details(t,'split')});
export const pack={shapes:{...tp.shapes,...sp.shapes},wheels:{...tp.wheels,...sp.wheels},features:kit=>({...tp.features(kit),...sp.features(kit)}),openers:()=>({})};
