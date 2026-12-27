// 1969 original US Chaparral 2G 6256. The high white molded plastic wing
// has original thick two posts socketed to the die-cast rear hatch. Both wing
// and physical paper 66 decals move with that real opening hatch.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';import{fit}from'./road100-sport.js?v=1';import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';import{parts26}from'./road26f.js?v=3';import{lin,STRIDE}from'./mesh.js?v=5';
const key='vintage-6256-us-antifreeze',F=.72,WB=2.35,Z=F+WB,L=3.90,E=2.22,C=1.68,R=.50,W=.56;
const cast=lin('#c2c6c1'),black=lin('#222622'),clear=lin('#9ca39e'),paper=lin('#f4f0e5'),wing=lin('#e9e5d8');
const shape=fit({...shell,eliteCompactLOD:true,ownDoors:true,rhd:true,front:F,length:L,sill:.245,clearance:.024,fairing:.061,crisp:.013,shoulder:[.074,.061],sidewall:[.005,.008],arches:[[.335,.011,0,1],[.369,.013,0,1]],well:.46,columns:18,eye:.23,
 body:[[0,.319,.402,.69],[.08,.36,.447,.78],[.18,.405,.525,.85],[.31,.455,.623,.892],[.45,.51,.728,.918],[.58,.543,.794,.928],[.72,.563,.831,.932],[.90,.587,.811,.930],[1.09,.612,.712,.902],[1.28,.635,.669,.877],[1.45,.65,.682,.858],[1.68,.672,.705,.864],[1.90,.692,.738,.883],[2.10,.714,.767,.903],[2.22,.744,.792,.923],[2.38,.779,.816,.932],[2.58,.807,.842,.936],[2.79,.838,.868,.939],[3.07,.850,.899,.941],[3.29,.853,.905,.94],[3.53,.849,.895,.937],[3.74,.826,.869,.924],[3.90,.801,.839,.912]],
 cabin:{a:C-R,b:C-.15,c:C+.19,d:C+R,base:W,roof:.43,door:C+.14,quarter:C+.29,open:{opaqueCowl:true},solo:true,low:.11},seat:C,
 lid:{start:C-R*.72,end:C+R*.75,half:d=>W*.86*Math.sqrt(Math.max(0,1-((d-C)/(R*.90))**2)),open:.30,c:'#202220',m:[.58,.03,.20]},
 nose:[[.24,.055],[.31,.018],[.42,.006],[.49,.014]],tail:[[.25,.043],[.37,.012],[.58,.004],[.79,.011]],sweep:[.098,.029],
 shoulderAt:d=>[.055+.080*bump(d-.72,.51)+.041*bump(d-3.07,.56),.048+.083*bump(d-.72,.49)+.038*bump(d-3.07,.53)],
 bonnet(d,x,{yc,yh,f,t}){return mix(yc,yh,f*f)+.028*bump(x-.64,.17)*bump(d-.69,.46)*(1-t)-.025*bump(d-.55,.29)*bump(x,.28)*(1-t)+.018*bump(d-2.89,.51)*(1-t);},
 sideWidth(d,y,{w,t,top,axles}){return Math.min(.951,w-.027*t*t+lipOver(axles,d,y,top,.009));},hem:(d,o)=>Math.max(.245+.030*bump(d,.22)+.044*bump(d-L,.36),o),floor:()=>.247},[.323,.364])(WB);
const wheel={...five,count:5,width:.027,holes:undefined,lip:.026,dish:.029,bright:true,polished:true,hub:true,taper:[1.18,.88,1,1.22],cap:'#d7dbdc',tone:'#bfc4c4',caliper:'#383738'};
const base=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,dz,hi,close,hero,far,twin,grid,range,pick,bonnet,side,prow,stern,rod,drum,box,blob,line,paint,PAINT,satin,C:mat}=t,m=t.kit.METAL,plastic=mat(.42,.02,.36),glass=[5,.09,.25,.87],hide=mat(.57,.03,.27),shut=t.tint(paint,.50);
 // Raised bulbous front fenders and curved lower chin; lamps are shallow
 // original molded outlines in metal rather than modern added lenses.
 twin(()=>{if(hi){line(bonnet,[[.19,.53],[.28,.49],[.39,.52],[.43,.68],[.35,.77],[.24,.74],[.19,.53]],.007,shut,satin,.010);line(side,[[1.19,.35],[1.19,.62],[2.17,.68],[2.17,.35]],.004,shut,satin,.008);}});
 t.beam(prow,.66,[[.248,.003],[.272,.023],[.31,.028],[.335,.005]],u=>[.013*u,.009*(1-u),1],[paint,PAINT]);
 // Actual transparent wrap windscreen: higher at the front, tapers at the
 // side edges. Molded black seats sit below the glass in an open pocket.
 const P=(u,v)=>{const q=mix(-1.57,1.57,u),x=W*Math.sin(q)*mix(1,.94,v),d=C-R*Math.cos(q)+.085*v*(.65+.35*Math.cos(q));return[x,bonnet(d,Math.abs(x))[1]+.010+v*(.026+.135*Math.cos(q)**2),dz(d)];};
 grid(g,range(pick(36,24,16,9),u=>range(pick(11,8,5,3),v=>P(u,v))),clear,glass,false);
 for(const sign of[-1,1]){const at=(u,v)=>{const x=sign*mix(W,W*.94,u),d=C+.34*u+.055*v*(1-u);return[x,bonnet(d,Math.abs(x))[1]+.012+v*mix(.026,.009,u),dz(d)];};grid(g,range(pick(12,9,6,4),u=>range(pick(6,4,3,2),v=>at(u,v))),clear,glass,sign<0);}
 grid(g,range(pick(44,30,18,12),u=>{const q=u*Math.PI*2,si=Math.sin(q),co=Math.cos(q),outer=Math.min(.69/(W*Math.max(.001,Math.abs(si))),.60/(R*Math.max(.001,Math.abs(co))));return range(pick(11,7,5,3),i=>{const a=mix(.93,outer,i),x=W*a*si,d=Math.min(E-.011,C+R*a*co);return[x,bonnet(d,x)[1]+.010+.007*(1-i),dz(d)];});}),paint,PAINT,true);
 box(0,.37,C,.91,.05,.80,black,hide);for(const x of[-.25,.25]){
  g.loft([[C-.26,.16,.41,.50],[C-.12,.20,.41,.52],[C+.08,.18,.42,.53],[C+.14,.15,.43,.51]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.4})),{seg:pick(16,11,8,5),sub:1,c:black,m:hide});
  g.loft([[C+.09,.17,.49,.665],[C+.17,.19,.49,.705],[C+.235,.16,.49,.682]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.4})),{seg:pick(16,11,8,5),sub:1,c:black,m:hide});}
 box(0,.595,C-.27,.75,.075,.14,black,hide);if(close){const x=.245,y=.68,d=C-.20,R=.080,start=g.n;rod([[x,.56,d-.08],[x,y,d]],.013,black,hide,7);g.tube(range(24,u=>[x+R*Math.cos(u*2*Math.PI),y+.8*R*Math.sin(u*2*Math.PI),dz(d-.45*R*Math.sin(u*2*Math.PI))]),.011,.011,{sides:6,c:black,m:hide});for(let i=start;i<g.n;i++){let o=i*STRIDE;g.v[o+13]=x;g.v[o+14]=y;g.v[o+15]=dz(d);g.v[o+16]=3;}}
 // Original white injection-molded spoiler: sculpted cambered blade with
 // two white uprights and integral painted socket bosses on rear lid.
 const wingD=2.99,Y=1.565;for(const x of[-.46,.46]){
  const B=bonnet(wingD,Math.abs(x))[1];drum([x,B+.046,wingD],'y',[[.002,-.040],[.086,-.037],[.086,.055],[.065,.065],[.001,.065]],paint,PAINT,pick(18,12,8,6));
  // Original narrow upright has a white rectangular cross-section taper.
  g.loft([[wingD-.038,.042,B+.087,Y-.034],[wingD,.049,B+.080,Y-.022],[wingD+.057,.040,B+.087,Y-.014]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.4})),{seg:pick(14,10,7,5),sub:1,c:wing,m:plastic});
  box(x,Y-.038,wingD,.115,.067,.16,wing,plastic);
 }
 // Spanwise cambered molded plastic wing, rounded short tips, no oversized
 // modern carbon/endplates. It remains mechanically attached to the posts.
 grid(g,range(pick(34,22,13,7),u=>{const x=mix(-.87,.87,u),k=.72+.28*Math.pow(Math.max(0,1-Math.abs(x/.87)**8),.5);return range(pick(14,9,6,4),v=>{const q=mix(-1,1,v);return[x,Y+.036*k*Math.sqrt(Math.max(0,1-q*q))+.027*q,dz(wingD+.26*k*q)];});}),wing,plastic,true);
 grid(g,range(pick(34,22,13,7),u=>{const x=mix(-.87,.87,u),k=.72+.28*Math.pow(Math.max(0,1-Math.abs(x/.87)**8),.5);return range(pick(14,9,6,4),v=>{const q=mix(-1,1,v);return[x,Y-.026*k*Math.sqrt(Math.max(0,1-q*q))+.027*q,dz(wingD+.26*k*q)];});}),wing,plastic,false);
 for(const x of[-.87,.87])grid(g,range(pick(13,9,6,4),u=>{const q=mix(-1,1,u),d=wingD+.26*.72*q;return [[x,Y-.018*Math.sqrt(Math.max(0,1-q*q))+.027*q,dz(d)],[x,Y+.026*Math.sqrt(Math.max(0,1-q*q))+.027*q,dz(d)]]}),wing,plastic,x>0);
 // Real applied paper 66 sticker on each hatch side, not simulated body paint.
 for(const sign of[-1,1]){const center=2.50,f=(d,y,l)=>{const p=side(center-sign*(d-center),y,l);return[p[0]*sign,p[1],p[2]];},r=.145,cy=.627;
  grid(g,range(pick(28,18,12,8),u=>{const a=u*Math.PI*2;return [1,.62,.24,.001].map(k=>f(center+r*k*Math.cos(a),cy+r*k*Math.sin(a),.012));}),paper,satin,true);
  for(const offset of[-.046,.046]){const dx=center+offset;const a=(x,y)=>f(dx+x,cy+y,.024);const top=[[.020,.068],[.005,.073],[-.014,.062],[-.029,.038],[-.034,.008],[-.027,-.039]].map(([x,y])=>a(x,y));const loop=range(pick(24,18,11,7),u=>{const q=mix(Math.PI*1.05,Math.PI*3.04,u);return a(.031*Math.cos(q),-.029+.041*Math.sin(q));});g.tube([...top,...loop],.0052,.0052,{sides:5,c:black,m:satin});}
 }
 if(hi){twin(()=>line(side,[[E,.35],[E,.78]],.005,shut,satin,.009));for(let j=0;j<9;j++)line(bonnet,[[2.38+j*.035,-.23],[2.38+j*.035,.23]],.006,shut,satin,.010);}
 // US zinc base and body-colored shallow cast rear lamp outline; no light lenses.
 box(0,.248,2.02,1.37,.035,3.42,cast,m);twin(()=>{line(stern,[[.45,.54],[.68,.54]],.008,paint,PAINT,.008);line(stern,[[.41,.25],[.41,.43],[.84,.43],[.84,.25]],.005,shut,satin,.009);});
 if(hi){const{hoop}=parts26(t.kit);for(let k of[0,1]){let r=k?G.rR:G.rF;hoop(t.ctx,k,[[r-.016,.001],[r-.018,.0035],[r-.032,.0035],[r-.034,.001]],[.61,.016,.023],t.kit.enamel);}}
}});
export const pack={...base,openers:(kit,api)=>({[key]:(ctx,parts)=>{
 const{S}=ctx,r=ctx.G.rR;api.carve(ctx,[{pick:([x,y,d],i)=>i<parts.cabin&&Math.abs(x)<.73&&y<S.floor(d)+.017&&d>E-.02&&d<L-.14},
 {pick:(c,i)=>(i<parts.cabin||i>=parts.features)&&!(i>=parts.features&&(c[1]<.272||Math.abs(c[0])<.71&&(c[1]<.335&&c[2]<E+.58||Math.hypot(c[1]-r,c[2]-Z)<.145&&Math.abs(c[0])<.70))),cut:[[0,0,-1,-E],[0,-1,0,-.245]],hinge:[7,0,.34,L-.12],back:(row,i)=>i<parts.cabin&&row[9]===kit.PAINTED&&row[12]>.84&&ctx.paint.every((c,j)=>Math.abs(row[6+j]-c)<1e-5)?[.014,cast,kit.METAL]:null}],kit);
 const{g,G,dz}=ctx,{box,rod,drum,form}=api.tools(ctx),{grid,range}=kit,m=kit.METAL;
 box(0,.282,3.0,1.31,.049,1.42,cast,m);box(0,.445,E+.025,1.15,.34,.073,cast,m);box(0,.44,2.80,.51,.20,.75,cast,m);
 kit.pair(g,()=>{form(.21,[[2.44,.11,.45,.59],[2.58,.17,.45,.665],[2.97,.16,.45,.645],[3.10,.12,.44,.58]],cast,m,{seg:18,e:3.4});for(let j=0;j<4;j++)drum([.18,.672,2.55+j*.112],'y',[[.022,-.025],[.034,-.025],[.035,.019],[.025,.022],[.019,.006]],cast,m,16);
 // Short US exhaust headers terminate before the rear edge rather than the HK extended profile.
 rod([[.32,.54,2.58],[.43,.49,2.70],[.44,.40,3.42],[.49,.39,3.62]],.039,cast,m,10);const R=G.rR+.026;grid(g,range(18,u=>{let q=mix(-Math.PI/2,Math.PI/2,u),d=Z+R*Math.sin(q),y=G.rR+R*Math.cos(q);return[[.40,y,dz(d)],[.61,y,dz(d)]]}),cast,m,true);});
 form(0,[[3.06,.18,.35,.55],[3.29,.23,.34,.60],[3.49,.20,.34,.54],[3.65,.15,.34,.48]],cast,m,{seg:18,e:3.5});rod([[-.73,.34,L-.12],[.73,.34,L-.12]],.031,cast,m,10);box(0,.42,3.71,.145,.103,.10,cast,m);
 }})};
