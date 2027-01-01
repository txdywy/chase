// Independent original 1968 US bubble cars: 6217 Beatnik Bandit and
// 6209 Silhouette. Both have period clear glazing and dual-carb engines,
// but their proportions, shell, cabin openings, rocker trim and cockpit
// controls are different. These are the original fixed-dome castings,
// not subsequent collector reissues with opening domes.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{lin,STRIDE}from'./mesh.js?v=5';
const band='vintage-6217-us-red',sil='vintage-6209-us-rose',BD={F:.68,WB:2.35,L:3.65,C:2.12,R:.66,W:.585,H:.48,E:.99},SD={F:.89,WB:2.43,L:4.18,C:2.72,R:.78,W:.63,H:.50,E:1.36};
const domeWidth=(D,d)=>D.W*Math.sqrt(Math.max(0,1-((d-D.C)/D.R)**2));
const byStations=(a,d)=>{let k=1;while(k<a.length-1&&d>a[k][0])k++;return mix(a[k-1][1],a[k][1],unit((d-a[k-1][0])/(a[k][0]-a[k-1][0])))};
const common={...shell,eliteCompactLOD:true,ownDoors:true,sill:.238,clearance:.027,sidewall:[.006,.008],fairing:.068,crisp:.012,columns:16,eye:.12,well:.44};
const cockpit=D=>({a:D.C-D.R,b:D.C-.2,c:D.C+.2,d:D.C+D.R,base:D.W,roof:D.W*.76,door:D.C+.2,quarter:D.C+.3,open:{opaqueCowl:true},solo:true,low:.1});
const bandShape=fit({...common,columns:18,rhd:true,front:BD.F,length:BD.L,shoulder:[.071,.052],arches:[[.337,.012,0,1],[.372,.013,0,1]],
 body:[[0,.455,.526,.38],[.10,.492,.560,.51],[.24,.558,.650,.71],[.40,.617,.722,.842],[.55,.669,.755,.887],[.68,.687,.779,.907],[.87,.709,.765,.907],[1.04,.734,.751,.894],[1.24,.759,.746,.867],[1.42,.783,.757,.852],[1.63,.802,.772,.841],[1.83,.821,.792,.842],[2.12,.837,.807,.844],[2.39,.847,.817,.858],[2.58,.855,.850,.878],[2.77,.862,.911,.908],[3.03,.866,.926,.928],[3.24,.859,.915,.927],[3.47,.833,.851,.908],[3.65,.776,.786,.851]],
 nose:[[.25,.068],[.37,.035],[.49,.010],[.60,.022]],tail:[[.26,.095],[.37,.038],[.56,.010],[.73,.013]],sweep:[.105,.030],
 cabin:cockpit(BD),seat:2.25,trimming:['#e0d2ac','#cab991',true],lid:{start:BD.C-BD.R,end:BD.C+BD.R,half:d=>domeWidth(BD,d),open:.31,c:'#202220',m:[.58,.03,.2]},
 bonnet(d,x,{yc,yh,f,t}){return mix(yc,yh,f*f)+.032*Math.sin(Math.PI*t)*bump(d-3.03,.55)+.031*bump(x-.634,.128)*bump(d-.69,.49)*(1-t)-.025*bump(x,.29)*bump(d-BD.E,.34)*(1-t);},
 sideWidth(d,y,{w,t,top,axles}){return Math.min(.941,w-.063*t*t-.060*bump(d-1.95,.73)*bump(y-.43,.25)
   +.021*bump(y-(.569+.158*smooth((d-1.95)/.87)),.067)
   +.021*bump(d-BD.F,.39)+.018*bump(d-3.03,.41)+lipOver(axles,d,y,top,.016));},
 hem:(d,o)=>Math.max(byStations([[0,.41],[.18,.48],[.44,.57],[.68,.64],[.93,.57],[1.12,.43],[1.36,.27],[1.65,.235],[2.30,.235],[2.47,.29],[2.65,.49],[2.86,.67],[3.03,.70],[3.23,.69],[3.44,.64],[3.65,.57]],d),o),floor:()=>.250},[.306,.340])(BD.WB);
const silShape=fit({...common,columns:18,front:SD.F,length:SD.L,sill:.238,shoulder:[.064,.053],arches:[[.343,.012,0,1],[.375,.013,0,1]],
 body:[[0,.420,.454,.34],[.09,.463,.495,.48],[.24,.518,.555,.63],[.43,.596,.643,.751],[.64,.661,.726,.839],[.89,.713,.773,.875],[1.12,.751,.781,.894],[1.36,.783,.790,.902],[1.60,.815,.812,.907],[1.85,.838,.837,.911],[2.10,.849,.848,.923],[2.40,.867,.869,.934],[2.72,.878,.882,.944],[3.00,.889,.895,.951],[3.32,.902,.915,.947],[3.58,.901,.927,.935],[3.84,.879,.912,.913],[4.04,.819,.851,.821],[4.18,.741,.779,.696]],
 nose:[[.26,.10],[.36,.038],[.46,.012],[.57,.024]],tail:[[.29,.12],[.40,.073],[.60,.021],[.73,.015]],sweep:[.14,.10],
 cabin:cockpit(SD),seat:2.68,trimming:['#e0d2ac','#cab991',true],lid:{start:SD.C-SD.R,end:SD.C+SD.R,half:d=>domeWidth(SD,d),open:.30,c:'#202220',m:[.58,.03,.2]},
 bonnet(d,x,{yc,yh,f,t}){const ridge=(.062*bump(x-.58,.115)*bump(d-.82,.65)+.029*bump(x-.746,.092)*bump(d-3.51,.49))*(1-t);return mix(yc,yh,f*f)+ridge-.019*bump(x,.32)*bump(d-SD.E,.36)*(1-t);},
 sideWidth(d,y,{w,t,top,axles}){return Math.min(.961,w-.035*t*t-.065*bump(d-2.24,.79)*bump(y-.49,.18)
   +.018*bump(y-(.622+.156*smooth((d-1.05)/2.30)),.063)+lipOver(axles,d,y,top,.015));},hem:(d,o)=>Math.max(byStations([[0,.38],[.25,.35],[.60,.43],[.89,.63],[1.12,.57],[1.28,.35],[1.58,.255],[2.85,.255],[3.07,.38],[3.32,.65],[3.5,.69],[3.73,.65],[3.95,.54],[4.18,.49]],d),o),floor:()=>.254},[.315,.342])(SD.WB);
const wheel={...five,count:5,width:.029,holes:undefined,lip:.027,dish:.027,bright:true,polished:true,hub:true,taper:[1.18,.88,1,1.22],cap:'#d7dbdc',tone:'#bfc4c4',caliper:'#383738'};
const cast=lin('#c2c5c0'),black=lin('#181c1b'),cream=lin('#e0d2ac'),ruby=lin('#b32e25'),gold=lin('#c7bd95'),glass=lin('#747c79');
function bubble(t,D,isSil){
 const{g,G,dz,hi,close,hero,far,twin,grid,range,pick,bonnet,side,rod,drum,box,paint,PAINT,satin,C}=t,zinc=t.kit.METAL,hide=C(.57,.03,.31);
 const N=pick(64,36,20,12),M=pick(26,16,9,6),at=(v,q,l=0)=>{
  let rho=Math.cos(v*Math.PI/2),x=D.W*rho*Math.cos(q),d=D.C+D.R*rho*Math.sin(q);
  return[x,bonnet(d,x)[1]+D.H*Math.sin(v*Math.PI/2)+l,dz(d)];};
 // Genuinely transparent continuous plastic dome with a concave tub underneath.
 grid(g,range(M,v=>range(N,u=>at(v,u*2*Math.PI))),glass,[5,.09,.25,.85],false);
 // Narrow original painted rounding around the clear dome base, not a fake filled window.
 grid(g,range(N,u=>{const q=u*2*Math.PI,x=D.W*Math.cos(q),d=D.R*Math.sin(q);return [.965,1.015,1.105,1.24].map((a,i)=>{const u=x*a,z=D.C+d*a;return[u,bonnet(z,u)[1]+[.018,.032,.022,.013][i],dz(z)];});}),paint,PAINT,true);
 if(!isSil&&hi){
  // Raised rolled seating lip follows the actual elliptical clear moulding.
  grid(g,range(N,u=>{
   const q=2*Math.PI*u;
   return [[.992,.021],[1.004,.041],[1.029,.042],[1.057,.025]].map(([a,h])=>{
    const x=D.W*a*Math.cos(q),d=D.C+D.R*a*Math.sin(q);
    return [x,bonnet(d,x)[1]+h,dz(d)];
   });
  }),paint,PAINT,true);
 }
 if(isSil){
  // The original painted rollover arch divides the front and small rear
  // clear dome; it is a solid fixed cast arch. No fabricated hinge.
  const D0=D.C+.36,steps=pick(46,30,16,10);
  const arch=(u,v,h)=>{
   const q=mix(-Math.PI/2,Math.PI/2,u),foot=Math.sin(q)**6;
   const d=D0+v*(.068+.019*foot),allow=Math.sqrt(1-((d-D.C)/D.R)**2);
   const x=(D.W*allow+h)*Math.sin(q);
   return [x,bonnet(d,x)[1]+(D.H*allow+h)*Math.cos(q)-.005*foot,dz(d)];
  };
  // The flared feet enter the deck. The rolled edges close below the glass.
  const profile=[[-1,-.012],[-1,.015],[-.92,.026],[-.74,.031],[0,.034],[.74,.031],[.92,.026],[1,.015],[1,-.012]];
  grid(g,range(steps,u=>profile.map(([v,h])=>arch(u,v,h))),paint,PAINT,true);
  grid(g,range(steps,u=>[-1,0,1].map(v=>arch(u,v,-.012))),paint,PAINT);

 }
 // Molded two-seat period insert seen through the clear glazing.
 box(0,.36,D.C,1.08,.07,1.16,cream,hide);box(0,.67,D.C-.30,.72,.12,.19,cream,hide);
 for(const x of [-.28,.28]){
  g.loft([[D.C-.39,.22,.47,.64],[D.C-.21,.25,.47,.68],[D.C+.02,.24,.48,.67],[D.C+.09,.20,.48,.63]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.5})),{seg:hi?16:7,sub:1,c:cream,m:hide});
  g.loft([[D.C+.02,.21,.62,.94],[D.C+.14,.24,.61,1.00],[D.C+.21,.23,.63,.97]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.4})),{seg:hi?16:7,sub:1,c:cream,m:hide});
  if(hi)for(let j=-2;j<=2;j++)rod([[x+j*.075,.675,D.C-.25],[x+j*.075,.672,D.C-.04]],.004,lin('#c5b68f'),hide,5);
 }
 if(isSil){if(hi){let x=-.28,y=.993,d=D.C-.34;rod([[x,.78,d-.14],[x,y,d]],.016,cream,hide,8);const P=(a,r)=>[x+r*Math.cos(a),y+.82*r*Math.sin(a),dz(d-.40*r*Math.sin(a))],start=g.n;g.tube(range(26,u=>P(u*Math.PI*2,.126)),.013,.013,{sides:7,c:cream,m:hide});for(const a of[0,Math.PI])g.tube([P(a,.012),P(a,.113)],.011,.011,{sides:6,c:cream,m:hide});if(close)for(let i=start;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=x;g.v[o+14]=y;g.v[o+15]=dz(d);g.v[o+16]=3;}}}
 else{
  // US Beatnik Bandit had an actual control stick, not a round wheel.
  // Attach a cream angled stick to its molded console, with the correct
  // transverse grip; retain the gaming steer animation only on that part.
  const x=.28,d=D.C-.26,y=1.017;
  box(x,.61,d+.11,.14,.20,.20,cream,hide);const start=g.n;
  rod([[x,.65,d+.105],[x,.88,d+.045],[x,y,d]],.027,cream,hide,8);
  rod([[x-.080,y,d],[x+.080,y,d]],.026,cream,hide,8);
  if(close)for(let i=start;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=x;g.v[o+14]=.66;g.v[o+15]=dz(d+.105);g.v[o+16]=3;}
 }
}
function motor(t,D){
 const{g,G,dz,hi,close,hero,twin,grid,range,pick,bonnet,rod,drum,box,satin,C}=t,zinc=t.kit.METAL,e=D.E,
 y=bonnet(e,0)[1];
 // Shallow cast metal pocket with a dark rim exactly around the raised
 // original twin-carb insert, plus independently sculpted banks and carbs.
 grid(g,range(pick(18,12,8,5),u=>range(pick(16,12,8,5),v=>bonnet(mix(e-.28,e+.28,u),mix(-.31,.31,v),.016))),black,satin,true);
 box(0,y+.04,e,.53,.13,.49,cast,zinc);
 g.loft([[e-.23,.19,y-.04,y+.21],[e-.16,.255,y-.04,y+.26],[e+.15,.253,y-.04,y+.25],[e+.23,.185,y-.04,y+.20]].map(([d,w,bot,top])=>({z:dz(d),w,top,bot,e:3.2})),{seg:hi?16:7,sub:1,c:gold,m:zinc});
 twin(()=>{g.loft([[e-.22,.065,y+.07,y+.26],[e-.15,.095,y+.07,y+.29],[e+.16,.092,y+.07,y+.29],[e+.22,.065,y+.07,y+.25]].map(([d,w,bot,top])=>({z:dz(d),x:.235,w,top,bot,e:3.4})),{seg:hi?13:7,sub:1,c:cast,m:zinc});
 if(hi)for(let j=0;j<4;j++){let d=e-.15+j*.10;drum([.235,y+.293,d],'y',[[.018,-.005],[.025,.008],[.018,.014],[.001,.014]],gold,zinc,12);}});
 for(const d of [e-.099,e+.099]){
  // Leave the throat unobstructed below the silver bell mouth.
  const n=pick(24,18,12,8),p=[0,y+.30,d];
  drum(p,'y',[[.002,-.064],[.077,-.061],[.083,-.012],[.078,.019],[.069,.038]],gold,zinc,n);
  drum(p,'y',[[.069,.038],[.078,.045],[.077,.054],[.062,.059],[.051,.054]],cast,zinc,n);
  drum(p,'y',[[.051,.054],[.045,.038],[.042,.012],[.001,.012]],black,satin,n);
 }
}
function details(D,isSil){return t=>{
 const{g,G,ctx,dz,hi,close,far,twin,grid,range,pick,bonnet,side,prow,stern,rod,drum,box,blob,beam,line,paint,PAINT,satin,LENS,LIGHT,C}=t,zinc=t.kit.METAL,metal=[cast,zinc],shut=t.tint(paint,.47);
 if(!isSil){
  // Four sculpted dark lenticular nose heads and the US zinc lower mouth.
  blob(prow,[[-.27,.304,.435],[0,.294,.449],[.27,.304,.435]],black,satin,.014,{n:hi?13:6,r0:.008,r1:.008});
  beam(prow,.31,[[.266,.008],[.295,.039],[.333,.037],[.352,.008]],()=>[0,0,1],metal);
  // Two raised rounded fender pods incorporate the original metal lamps.
  twin(()=>{
   g.loft([[.108,.119,.48,.623],[.136,.157,.466,.644],[.19,.179,.461,.687],[.28,.191,.49,.719],[.40,.163,.55,.736],[.56,.111,.612,.739],[.69,.044,.667,.714]].map(([d,w,bot,top])=>({x:.525+.085*smooth((d-.155)/.54),z:dz(d),w,bot,top,e:2.55})),{seg:hi?16:7,sub:1,c:paint,m:PAINT});
   for(const x of [.464,.588]){
    const p=[x,.554,.113],n=pick(22,16,10,7);
    drum(p,'z',[[.054,.028],[.060,.006],[.059,-.012],[.052,-.018],[.045,-.014]],cast,zinc,n);
    drum(p,'z',[[.045,-.014],[.039,-.018],[.023,-.024],[.001,-.026]],lin('#858884'),LENS,n);
   }
  });
  g.loft([[.02,.25,.31,.44],[.09,.32,.29,.46],[.30,.35,.30,.47],[.49,.30,.32,.45]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.5})),{seg:hi?15:7,sub:1,c:cast,m:zinc});
  // US chassis full-width bright rear with two pairs of short oval reds.
  blob(stern,[[-.76,.408,.708],[0,.40,.722],[.76,.408,.708]],cast,zinc,.015,{n:hi?20:8,r0:.012,r1:.012});
  twin(()=>{for(const y of [.51,.62]){
   if(hi)blob(stern,[[.472,y-.038,y+.038],[.68,y-.038,y+.038]],lin('#666561'),zinc,.020,{n:16,r0:.031,r1:.031});
   blob(stern,[[.485,y-.027,y+.027],[.667,y-.027,y+.027]],ruby,LIGHT,.031,{n:16,r0:.026,r1:.026});
  }});
 }else{
  // Distinct pointed Silhouette nose and large wheel-side sculpted
  // channels. Four cast tail ends, silver inset side rocker.
  if(hi)line(prow,[[-.26,.342],[.26,.342]],.013,shut,satin,.008);
  blob(stern,[[-.50,.557,.685],[0,.551,.702],[.50,.557,.685]],cast,zinc,.013,{n:hi?14:7,r0:.01,r1:.01});
  blob(stern,[[-.47,.592,.652],[0,.589,.655],[.47,.592,.652]],ruby,LIGHT,.022,{n:hi?15:8,r0:.009,r1:.009});
  twin(()=>{grid(g,range(pick(22,16,9,6),u=>[[.337,.002],[.352,.016],[.446,.016],[.462,.002]].map(([y,h])=>side(mix(1.30,2.96,u),y,h))),black,satin,true);grid(g,range(pick(21,15,8,5),u=>[[.361,.018],[.371,.032],[.423,.032],[.436,.018]].map(([y,h])=>side(mix(1.385,2.89,u),y,h))),cast,zinc,true);
   if(hi)line(bonnet,[[.16,.34],[.63,.62],[1.04,.68]],.007,shut,satin,.006);});
 }
 if(!far)box(0,.248,D.L*.52,1.15,.043,D.L-.80,cast,zinc);
 motor(t,D);bubble(t,D,isSil);
 if(hi){const{hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.017,.001],[R-.019,.0035],[R-.032,.0035],[R-.034,.001]],[.61,.016,.023],t.kit.enamel);}}
};}
const builds=[tailor(band,{shape:bandShape,wheel:{...wheel,width:.033,lip:.019,dish:.035,taper:[1.13,1.26,1.57,1.74]},parts:details(BD,false)}),tailor(sil,{shape:silShape,wheel:{...wheel,width:.032,lip:.019,dish:.036,taper:[1.13,1.26,1.57,1.74]},parts:details(SD,true)})];
export const pack={shapes:Object.assign({},...builds.map(p=>p.shapes)),wheels:Object.assign({},...builds.map(p=>p.wheels)),features:kit=>Object.assign({},...builds.map(p=>p.features(kit))),openers:()=>({})};
