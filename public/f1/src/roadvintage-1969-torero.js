// 1969 original US Torero: curved Charger III-inspired roof and unusually
// thin front hood with a genuinely moving rectangular cast panel. No modern
// LED lamps or aftermarket body package. Original green factory finish.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=2';import{fit}from'./road100-sport.js?v=2';import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';import{parts26}from'./road26f.js?v=4';import{lin,STRIDE}from'./mesh.js?v=5';
const key='vintage-6260-us-green',F=.89,WB=2.73,Z=F+WB,L=4.48,C=2.92,R=.83,W=.57,H=.30,head=1.63;
const cast=lin('#c2c5c2'),cream=lin('#e0d1b1'),black=lin('#242822'),red=lin('#da501e'),clear=lin('#a2a8a1');
const shape=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:F,length:L,sill:.247,clearance:.025,fairing:.064,crisp:.013,shoulder:[.08,.057],sidewall:[.004,.008],arches:[[.339,.011,0,1],[.371,.013,0,1]],well:d=>Math.min(.48,.19+.62*d),columns:18,eye:.23,
 body:[[0,.355,.433,.48],[.083,.394,.471,.645],[.21,.43,.519,.76],[.37,.501,.586,.827],[.56,.579,.665,.884],[.73,.644,.745,.938],[.89,.682,.786,.946],[1.10,.691,.768,.937],[1.33,.685,.712,.901],[1.51,.673,.684,.864],[1.70,.682,.685,.847],[1.89,.711,.715,.839],[2.10,.739,.741,.846],[2.32,.764,.766,.859],[2.54,.789,.801,.879],[2.75,.815,.833,.899],[2.92,.839,.867,.922],[3.11,.868,.893,.942],[3.32,.901,.923,.959],[3.62,.931,.950,.963],[3.83,.921,.946,.958],[4.03,.882,.909,.928],[4.26,.828,.845,.879],[4.48,.767,.777,.834]],
 cabin:{a:C-R,b:C-.25,c:C+.45,d:C+R,base:W,roof:.52,door:C+.15,quarter:C+.41,open:{opaqueCowl:true},solo:true,low:.10},seat:C,
 lid:{start:C-R*.76,end:C+R*.79,half:d=>W*.83*Math.sqrt(Math.max(0,1-((d-C)/(R*.91))**2)),open:.30,c:'#202220',m:[.58,.03,.20]},
 nose:[[.247,.076],[.34,.031],[.43,.007],[.53,.018]],tail:[[.27,.074],[.40,.024],[.55,.004],[.75,.014]],sweep:[.115,.048],
 shoulderAt:d=>[.067+.076*bump(d-F,.60)+.07*bump(d-Z,.62),.052+.067*bump(d-F,.61)+.066*bump(d-Z,.63)],
 bonnet(d,x,{yc,yh,f,t}){const lid=.038*bump(d-.92,.63)*smooth((d-.25)/.16)*smooth((head-d)/.15)*Math.pow(Math.max(0,1-(x/.49)**5),.8);return mix(yc,yh,f*f)+lid+.029*bump(x-.628,.132)*bump(d-.92,.65)+.019*bump(x-.705,.123)*bump(d-Z,.514);},
 sideWidth(d,y,{w,t,top,axles}){return Math.min(.977,w-.033*t*t-.033*bump(d-1.98,.58)*bump(y-.427,.152)+.017*bump(y-(.565+.181*smooth((d-1.54)/1.84)),.054)+lipOver(axles,d,y,top,.010));},
 hem:(d,o)=>Math.max(.247+.052*bump(d,.27)+.055*bump(d-L,.35),o),floor:()=>.252},[.323,.364])(WB);
const wheel={...five,count:5,width:.032,holes:undefined,lip:.018,dish:.036,bright:true,polished:true,hub:true,taper:[1.13,1.26,1.57,1.74],cap:'#d7dbdc',tone:'#bfc4c4',caliper:'#383738'};
const outline=[[0,.18],[.40,.18],[.52,.30],[.56,1.40],[.52,head],[0,head+.012]];
const tpack=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,dz,hi,close,far,twin,grid,range,pick,bonnet,side,prow,stern,rod,box,blob,line,paint,PAINT,satin,seal,C:mat}=t,m=t.kit.METAL,glass=[5,.09,.25,.87],interior=mat(.57,.03,.27);
 // Smooth wrap glass insert and short round roof, continuous with the long
 // cast engine-side rear body. Deliberate cap coverage leaves side windows.
 const P=(v,q)=>{let a=Math.cos(v*Math.PI/2),x=W*a*Math.sin(q),d=C+R*a*Math.cos(q);return[x,bonnet(d,x)[1]+H*Math.sin(v*Math.PI/2),dz(d)];};
 grid(g,range(pick(26,16,9,6),v=>range(pick(60,36,20,12),u=>P(v,u*2*Math.PI))),clear,glass,true);
 // Match the glass tangent at 80% of the canopy radius. The final
 // section rolls down to the deck with zero slope instead of a cusp.
 const rear=C+R*1.30,profile=d=>{
  const u=(d-C)/R,v=unit((u-.8)/.5);
  const a=u<.8?Math.sqrt(1-u*u):(.60+.533333*v)*(1-v)**2;
  const blend=smooth((u-.55)/.65);
  return [a,mix(W*a*.88,.64,blend)];
 };
 const cap=(d,f,h=0)=>{
  const [a,w]=profile(d),x=w*f;
  return [x,bonnet(d,Math.abs(x))[1]+H*a*Math.sqrt(1-(f*.88)**2)+.026*(1-smooth(((d-C)/R-.82)/.48))+h,dz(d)];
 };
 const rows=pick(42,26,15,9),cols=pick(24,16,10,7),station=u=>mix(C-.10,rear,u);
 grid(g,range(rows,u=>range(cols,v=>cap(station(u),2*v-1))),paint,PAINT);
 for(const sign of [-1,1])grid(g,range(rows,u=>[cap(station(u),sign,-.029),cap(station(u),sign)]),paint,PAINT,sign>0);
 grid(g,range(cols,v=>[cap(C-.10,2*v-1),cap(C-.10,2*v-1,-.028)]),paint,PAINT);
 // Die-cast collar fills the sampling corners of the cavity; it must never
 // leave black rectangular holes protruding past the original glass outline.
 grid(g,range(pick(48,32,20,12),u=>{const q=u*Math.PI*2,si=Math.sin(q),co=Math.cos(q),outer=Math.min(.70/(W*Math.max(.001,Math.abs(si))),.92/(R*Math.max(.001,Math.abs(co))));return range(pick(12,8,5,3),i=>{const a=mix(1.015,outer,i),x=W*a*si,d=C+R*a*co;return[x,bonnet(d,x)[1]+.012+.008*(1-i),dz(d)];});}),paint,PAINT,true);
 box(0,.48,C,1.00,.07,1.03,cream,interior);for(const x of[-.258,.258]){
  g.loft([[C-.42,.17,.51,.62],[C-.26,.20,.50,.64],[C+.04,.20,.50,.65],[C+.12,.17,.52,.63]].map(([d,w,bot,top])=>({x,z:dz(d),w,top,bot,e:3.4})),{seg:pick(16,11,8,5),sub:1,c:cream,m:interior});
  g.loft([[C+.02,.18,.59,.83],[C+.13,.21,.58,.91],[C+.22,.18,.59,.87]].map(([d,w,bot,top])=>({x,z:dz(d),w,top,bot,e:3.5})),{seg:pick(16,11,8,5),sub:1,c:cream,m:interior});}
 box(0,.70,C-.47,.79,.12,.17,cream,interior);if(close){const x=-.26,y=.82,d=C-.38,R=.093,start=g.n;rod([[x,.66,d-.10],[x,y,d]],.014,cream,interior,8);g.tube(range(26,u=>[x+R*Math.cos(u*2*Math.PI),y+.82*R*Math.sin(u*2*Math.PI),dz(d-.4*R*Math.sin(u*2*Math.PI))]),.011,.011,{sides:7,c:cream,m:interior});for(let i=start;i<g.n;i++){let o=i*STRIDE;g.v[o+13]=x;g.v[o+14]=y;g.v[o+15]=dz(d);g.v[o+16]=3;}}
 // Rectangular factory opening bonnet: no unverified painted louvers.
 if(hi)twin(()=>line(bonnet,outline.slice(0,-1).map(([x,d])=>[d,x]),.004,t.tint(paint,.46),seal,.013));
 if(hi)twin(()=>{
  const shade=t.tint(paint,.36);
  for(let j=0;j<4;j++){
   const d=1.373+j*.094;
   const slot=range(pick(12,8,4,3),u=>{
    const k=.28+.72*smooth(u/.17)*smooth((1-u)/.17);
    return [[-.023,.003],[-.008,.004],[.006,.021],[.018,.022],[.034,.003]].map(([a,h])=>
     side(d+.039*u+a*k,mix(.339,.614,u),h*k));
   });
   grid(g,slot.map(row=>row.slice(0,3)),shade,satin);
   grid(g,slot.map(row=>row.slice(2)),paint,PAINT);
  }
  for(let j=0;j<3;j++){
   const rib=range(pick(18,10,5,3),u=>{
    const x=mix(.116,.464,u),k=.25+.75*smooth(u/.12)*smooth((1-u)/.12);
    return [[-.023,.004],[-.011,.005],[.005,.022],[.014,.023],[.029,.004]].map(([a,h])=>{
     const d=3.765+j*.103+.056*u+a*k;
     return d<=rear?cap(d,x/profile(d)[1],h*k):bonnet(d,x,h*k);
    });
   });
   grid(g,rib.map(row=>row.slice(0,3)),shade,satin,true);
   grid(g,rib.map(row=>row.slice(2)),paint,PAINT,true);
  }
 });
 // Unpainted zinc lower chassis, subtle cast silver nose and single factory
 // red/orange rear lamp section (green edition has painted tail trim).
 box(0,.252,2.25,1.43,.036,3.98,cast,m);t.beam(prow,.43,[[.249,.004],[.278,.020],[.307,.021],[.329,.003]],()=>[0,0,1],[cast,m]);
 twin(()=>line(side,[[1.30,.29],[1.85,.288],[2.55,.30],[3.15,.315]],.011,cast,m,.010));
 blob(stern,[[-.71,.52,.64],[-.52,.50,.65],[0,.50,.64],[.52,.50,.65],[.71,.52,.64]],red,t.LIGHT,.012,{n:pick(24,16,10,6),r0:.009,r1:.009,across:4});
 if(hi){const{hoop}=parts26(t.kit);for(let k of[0,1]){let r=k?G.rR:G.rF;hoop(t.ctx,k,[[r-.016,.001],[r-.018,.0035],[r-.032,.0035],[r-.034,.001]],[.61,.016,.023],t.kit.enamel);}}
}});
export const pack={...tpack,openers:(kit,api)=>({[key]:(ctx,parts)=>{
 const{g,bonnet}=ctx,{box,rod,drum,form}=api.tools(ctx),{pair}=kit,m=kit.METAL,ey=bonnet(head,0)[1];
 // Original straight rectangular inset hatch. The engine is a single shallow
 // metal casting, not a fully scaled modern engine bay. Match the toy's hinge.
 api.lid(ctx,parts,{outline,hinge:[7,0,ey-.024,head],floor:.34,narrow:.45,from:.22,depth:.041,lining:[cast,m],ribs:[[.013,[[.10,.35],[.38,.39],[.40,1.40],[.10,1.42]]]]});
 box(0,.365,.92,.95,.046,1.10,cast,m);box(0,.44,.95,.48,.18,.73,cast,m);
 pair(g,()=>{form(.21,[[.60,.105,.44,.55],[.72,.15,.44,.59],[1.19,.15,.44,.59],[1.30,.11,.44,.55]],cast,m,{seg:16,e:3.4});for(let j=0;j<4;j++)rod([[.18+j*.036,.59,.76],[.18+j*.036,.59,1.14]],.007,cast,m,7);box(.43,.43,.94,.065,.16,.86,cast,m);});
 drum([0,.607,.96],'y',[[.002,-.015],[.134,-.014],[.146,.006],[.146,.013],[.138,.021],[.124,.021],[.114,.028],[.044,.028],[.033,.032],[.001,.032]],cast,m,32);box(0,.385,.36,.83,.13,.065,cast,m);box(0,.49,1.45,.78,.16,.055,cast,m);
 }})};
