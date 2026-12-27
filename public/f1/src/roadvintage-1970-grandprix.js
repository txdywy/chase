// Original 1970 Grand Prix pair. Physical 6417 HK purple raised bodyline
// Ferrari 312P #60, and 6416 US magenta Porsche 917 #18, not modern retools.
// Original rear-hinged cast panels, period cap wheels, molded seats,
// specific physical castings and native painted roundels. No source images.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';import{fit}from'./road100-sport.js?v=1';import{five,mix,smooth,bump}from'./road100-trim.js?v=1';import{parts26}from'./road26f.js?v=3';import{clubTools}from'./roadclub.js?v=5';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';
const fer='vintage-6417-hk-purple',por='vintage-6416-us-magenta';
const cast=lin('#c8c8c2'),black=lin('#1b1d1e'),ink=lin('#101214'),offwhite=lin('#ece9d8'),red=lin('#b42a26'),blueGlass=lin('#4b8ab2'),gold=lin('#e0c447');
// The upper skin clears the actual tread and high inner arch liner.
// The well's inner limit is moved outward at the front arch only, so
// the dark liner does not pierce the low curved bonnet.
const archBlend=(f,d,F)=>mix(f*f,f**.70,bump(d-F,.74));
const frontClear=(base,d,x,F,r)=>base+.019*bump(d-F,.57)*bump(x-.67,.25);
const innerWell=(d,F)=>.48+.205*smooth((.48-Math.abs(d-F))/.11);
const capWheel={...five,count:5,twist:0,width:.028,lip:.030,dish:.033,bright:true,polished:true,hub:true,taper:[1.20,.89,.93,1.25],tone:'#d4d5d1',cap:'#dcddd6',caliper:'#333332'};
const wheels=t=>{const{hoop}=parts26(t.kit);for(let k=0;k<2;k++){const r=k?t.G.rR:t.G.rF;hoop(t.hi?t.ctx:{...t.ctx,hi:true},k,t.hi?[[r-.017,.001],[r-.019,.0035],[r-.033,.0035],[r-.035,.001]]:[[r-.019,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,t.hi?undefined:10);}};
function roundel(t,p,x,y,rx,ry,s,flip=false){const{g,grid,range,pick,C}=t,{letters}=clubTools(t.kit),mat=C(.50,.025,.27);
 grid(g,range(pick(28,20,12,7),u=>{const q=u*Math.PI*2;return[p(x+rx*Math.cos(q),y+ry*Math.sin(q),.012),p(x,y,.012)];}),offwhite,mat,flip);
 letters(g,p,s,x,y,rx*1.40,ry*1.23,ink,mat,{lift:.018,pen:.22,gap:1.12,flip});
}
function sideNo(t,d,y,text,rx=.215,ry=.162){
 for(const s of [-1,1]){const p=(x,y,l)=>{const q=t.side(d-s*x,y,l);return[s*q[0],q[1],q[2]];};roundel(t,p,0,y,rx,ry,text,s<0);}
}
const fern={L:4.18,F:.92,WB:2.35,E:2.44,H:.90,C:1.95};
const fShape=fit({...shell,eliteCompactLOD:true,ownDoors:true,rhd:true,front:fern.F,length:fern.L,sill:.238,clearance:.025,fairing:.052,crisp:.014,shoulder:[.114,.082],sidewall:[.006,.007],arches:[[.325,.010,0,1],[.345,.010,0,1]],well:d=>innerWell(d,fern.F),columns:20,eye:.27,
 body:[[0,.251,.327,.745],[.065,.296,.363,.825],[.21,.350,.447,.877],[.42,.416,.547,.925],[.65,.484,.674,.961],[.92,.539,.749,.973],[1.15,.581,.777,.968],[1.35,.619,.730,.947],[1.52,.647,.689,.928],[1.70,.660,.675,.919],[1.94,.665,.680,.916],[2.16,.670,.687,.931],[2.39,.682,.701,.959],[2.59,.705,.742,.970],[2.81,.723,.775,.982],[3.08,.743,.827,.991],[3.27,.751,.845,.992],[3.47,.742,.838,.980],[3.72,.716,.803,.967],[3.95,.687,.750,.951],[4.18,.655,.700,.934]],
 cabin:{a:1.30,b:1.68,c:1.96,d:2.42,base:.53,roof:.42,door:2.16,quarter:2.39,open:{opaqueCowl:true},solo:true,low:.10},seat:1.96,
 lid:{start:1.56,end:2.38,half:d=>.472*Math.sqrt(Math.max(0,1-((d-1.97)/.42)**4)),open:.26,c:'#17191a',m:[.58,.03,.20]},
 nose:[[.235,.058],[.275,.028],[.33,.010],[.405,.007],[.47,.023]],tail:[[.238,.062],[.36,.029],[.525,.012],[.625,.007]],sweep:[.079,.038],
 bonnet(d,x,{yc,yh,f,t}){const dish=.082*bump(d-.90,.30)*Math.pow(Math.max(0,1-(x/.335)**6),.70),engine=.111*bump(d-2.93,.33)*bump(x,.22);
  // Original raised line lies in the continuous body skin, not a floating decal.
  const raised=.008*bump(x-.55,.045)*bump(d-.75,.62);return frontClear(mix(yc,yh,archBlend(f,d,fern.F))-dish*(1-t)-engine+raised+.029*bump(x-.72,.18)*bump(d-.76,.68)*(1-t),d,x,fern.F,.318);},
 sideWidth(d,y,{w,t,top,axles}){return Math.min(.989,w-.020*t*t-.018*bump(d-1.94,.54)*bump(y-.50,.16)+lipOver(axles,d,y,top,.011));},
 hem:(d,o)=>Math.max(o,.238+.026*bump(d,.33)+.038*bump(d-fern.L,.38)),floor:()=>.239},[.310,.333])(fern.WB);
const fBody=tailor(fer,{shape:fShape,wheel:capWheel,parts:t=>{
 const{g,G,hi,close,hero,dz,twin,grid,range,pick,bonnet,side,prow,stern,rod,box,drum,line,blob,paint,PAINT,satin,C}=t,M=t.kit.METAL,shut=t.tint(paint,.58),mat=C(.44,.06,.38),glass=[K.GLASS,.10,.95,.84];
 twin(()=>{const lamp=[[.555,.193],[.635,.146],[.754,.290],[.803,.440],[.790,.559],[.649,.588],[.566,.464],[.555,.193]];
  const P=(x,d,l)=>bonnet(d,x,l);line(P,lamp,.009,t.tint(paint,.62),satin,.011,true);
  if(hi){line(side,[[1.54,.647],[1.52,.527],[1.60,.297],[2.30,.298],[2.35,.654]],.008,paint,PAINT,.012,true);line(side,[[fern.E,.291],[fern.E,.686]],.007,shut,satin,.011,true);}
 });
 blob(prow,[[-.43,.248,.311],[0,.242,.322],[.43,.248,.311]],ink,satin,.007,{n:pick(12,9,5,3),r0:.008,r1:.009});
 const C0=1.93,A=.52,R=.53;
 grid(g,range(pick(36,24,14,8),u=>range(pick(8,5,4,3),v=>{const a=mix(-1.5,1.5,u),x=A*Math.sin(a)*mix(1,.93,v),d=C0-R*Math.cos(a)+.096*v;return[x,bonnet(d,Math.abs(x))[1]+.011+v*(.038+.152*Math.cos(a)**2),dz(d)];})),blueGlass,glass,true);
 box(0,.314,2.00,.88,.046,.82,black,mat);
 for(const x of [-.235,.235])g.loft([[1.70,.20,.34,.44],[1.92,.29,.33,.48],[2.10,.28,.34,.50],[2.20,.18,.36,.64]].map(([d,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3.4})),{seg:pick(16,12,8,5),sub:1,c:black,m:mat});
 box(0,.592,1.60,.85,.074,.11,black,mat);
 if(close){const x=.235,y=.639,d=1.75;rod([[x,.55,1.62],[x,y,d]],.014,black,mat,8);const first=g.n;g.tube(range(25,u=>[x+.091*Math.cos(u*Math.PI*2),y+.070*Math.sin(u*Math.PI*2),dz(d-.04*Math.sin(u*Math.PI*2))]),.011,.011,{sides:6,c:black,m:mat});for(let j=first;j<g.n;j++){let i=j*STRIDE;g.v[i+13]=x;g.v[i+14]=y;g.v[i+15]=dz(d);g.v[i+16]=3;}}
 blob(stern,[[-.80,.405,.574],[0,.395,.586],[.80,.405,.574]],black,C(.29,.03,.52),.012,{n:pick(20,14,8,4),r0:.010,r1:.010,across:4});
 twin(()=>{for(let j=0;j<3;j++)blob(stern,[[.475+j*.116,.445,.526],[.529+j*.116,.445,.526]],red,t.LIGHT,.018,{n:6,r0:.003,r1:.003});});
 const p=(x,d,l)=>bonnet(d,x,l);roundel(t,p,0,.67,.211,.207,'60',true);sideNo(t,1.96,.479,'60',.194,.137);roundel(t,p,0,3.64,.210,.195,'60',true);
 if(hi){const {letters}=clubTools(t.kit);const d=1.53;grid(g,[[p(-.055,d-.053,.010),p(.055,d-.053,.010)],[p(-.052,d+.051,.010),p(.052,d+.051,.010)]],gold,C(.51,.035,.25),true);letters(g,p,'F',0,d,.060,.075,ink,C(.48,.03,.25),{lift:.015,pen:.18,gap:1.12,flip:true});}
 t.ctx.frame=g.i.length;box(0,.241,2.09,1.45,.036,3.75,cast,M);
 for(const [d,r] of [[fern.F,G.rF],[fern.F+fern.WB,G.rR]])rod([[-.66,r,d],[.66,r,d]],.031,cast,M,pick(10,8,6,4));
 engineBlock(t,2.91,.638,'v12');wheels(t);
}});
function engineBlock(t,d,y,kind){const{g,dz,hi,close,hero,drum,box,rod,pick}=t,M=t.kit.METAL,mat=t.C(.40,.65,.27);
 if(kind==='v12'){
  box(0,y-.15,d,.35,.25,.82,cast,M);
  for(const x of [-.16,.16]){box(x,y-.022,d,.21,.098,.63,cast,mat);for(let j=0;j<(hi?6:3);j++){const D=d-.255+j*(hi?.10:.20);
   drum([x,y+.042,D],'y',[[.031,-.025],[.031,.046],[.042,.080],[.037,.087],[.026,.084],[.021,.069],[.0005,.067]],cast,M,pick(17,12,8,6));}}
 }else{
  box(0,y-.17,d,.48,.22,.76,cast,M);
  for(const s of [-1,1]){box(s*.24,y-.052,d,.24,.16,.64,cast,mat);for(let j=0;j<(hi?6:3);j++){const D=d-.27+j*(hi?.109:.21);box(s*.265,y+.045,D,.24,.014,.05,cast,M);}}
  drum([0,y+.023,d+.20],'y',[[.13,-.03],[.13,.027],[.10,.052],[.021,.055],[.001,.057]],cast,M,pick(22,15,10,6));}
}
const pr={L:4.30,F:.95,WB:2.38,E:2.46};
const pShape=fit({...shell,eliteCompactLOD:true,ownDoors:true,rhd:true,front:pr.F,length:pr.L,sill:.207,clearance:.025,fairing:.064,crisp:.015,shoulder:[.125,.084],sidewall:[.008,.009],arches:[[.326,.009,0,1],[.328,.009,0,1]],well:d=>innerWell(d,pr.F),columns:20,eye:.24,
 body:[[0,.276,.310,.711],[.06,.315,.365,.800],[.20,.372,.466,.885],[.40,.442,.587,.938],[.65,.505,.684,.968],[.95,.563,.761,.979],[1.17,.604,.762,.968],[1.34,.642,.729,.950],[1.52,.663,.728,.928],[1.75,.681,.738,.922],[2.01,.711,.755,.929],[2.25,.733,.787,.930],[2.46,.755,.805,.951],[2.72,.767,.835,.971],[2.98,.771,.861,.984],[3.33,.776,.877,.990],[3.60,.778,.878,.989],[3.85,.775,.853,.976],[4.10,.768,.830,.962],[4.30,.766,.799,.933]],
 roof:[[1.20,.650],[1.35,.769],[1.51,.868],[1.68,.972],[1.86,1.048],[2.03,1.075],[2.24,1.067],[2.46,1.026],[2.72,.983],[3.00,.947],[3.23,.918],[3.48,.901],[3.74,.864]],pull:.087,
 // A real engine aperture lies below the clear triangular rear window.
 lid:{start:2.47,end:3.70,half:d=>mix(.37,.11,smooth((d-2.47)/1.23)),open:.40,c:'#17191a',m:[.56,.03,.18]},
 cabin:{a:1.17,b:1.92,c:2.46,d:3.76,base:.638,roof:.493,door:2.32,quarter:2.43,round:.105,crown:.024,blend:.20,margin:[.96,.69],rearTaper:[1,.24],trim:.012,header:.069,drop:.07,pillarless:true,periodSeat:true,glassTint:null,screenInset:[[.035,.97],[.055,.91]],oval:.10,pull:[.18,.075,-.035,-.06],plan:d=>.09*smooth((d-2.48)/1.15)},seat:2.04,trimming:['#ece8d7','#cac7ba',true],
 nose:[[.207,.049],[.262,.025],[.326,.009],[.403,.008],[.49,.013]],tail:[[.207,.064],[.349,.021],[.52,.012],[.71,.010],[.78,.014]],sweep:[.115,.044],
 bonnet(d,x,{yc,yh,f,t}){const dish=.044*bump(d-.76,.32)*bump(x,.32);return frontClear(mix(yc,yh,archBlend(f,d,pr.F))-dish*(1-t)+.022*bump(x-.67,.18)*bump(d-.76,.68)*(1-t),d,x,pr.F,.315);},
 sideWidth(d,y,{w,t,top,axles}){return Math.min(.997,w-.024*t*t-.012*bump(d-1.88,.57)*bump(y-.43,.15)+lipOver(axles,d,y,top,.013));},
 hem:(d,o)=>Math.max(o,.207+.045*bump(d,.35)+.038*bump(d-pr.L,.32)),floor:()=>.211},[.310,.310])(pr.WB);
const pBody=tailor(por,{shape:pShape,wheel:capWheel,parts:t=>{
 const{g,G,hi,close,hero,grid,range,pick,twin,bonnet,side,prow,stern,blob,line,box,rod,paint,PAINT,satin,C}=t,M=t.kit.METAL,shut=t.tint(paint,.45);
 twin(()=>{const p=(x,d,l)=>bonnet(d,x,l);blob(p,[[.545,.254,.472],[.615,.182,.589],[.680,.166,.585],[.748,.230,.503]],t.tint(paint,.46),satin,.007,{n:pick(18,12,7,4),across:3,r0:.022,r1:.026,rim:[.009,paint,PAINT,.012]});
 if(hi){line(side,[[1.45,.33],[1.46,.676],[2.36,.713],[2.36,.324]],.006,shut,satin,.009,true);line(side,[[pr.E,.275],[pr.E,.789]],.006,shut,satin,.010,true);}});
 blob(prow,[[-.35,.223,.299],[.35,.223,.299]],ink,satin,.009,{n:10,r0:.01,r1:.01});
 blob(stern,[[-.869,.440,.638],[0,.432,.642],[.869,.440,.638]],black,C(.57,.02,.23),.011,{n:pick(22,16,9,5),r0:.010,r1:.012,across:3});
 twin(()=>{for(let i=0;i<2;i++)blob(stern,[[.55+i*.114,.486,.580],[.62+i*.114,.486,.580]],red,t.LIGHT,.018,{n:6,r0:.005,r1:.005});});
 roundel(t,(x,d,l)=>bonnet(d,x,l),0,.655,.192,.186,'18',true);sideNo(t,1.94,.511,'18',.192,.145);
 twin(()=>grid(g,range(pick(24,16,9,4),u=>{const d=mix(1.39,2.92,u);return[side(d,.25,.010),side(d,.303,.010)];}),offwhite,C(.52,.03,.22),true));
 if(hi){const {letters}=clubTools(t.kit);for(const s of [-1,1])letters(g,(x,y,l)=>{const p=side(2.15-s*x,y,l);return[s*p[0],p[1],p[2]];},'PORSCHE',0,.276,.66,.043,ink,C(.48,.03,.22),{lift:.016,pen:.15,gap:1.20,flip:s<0});}
 // Actual rear window surrounded by continuous body-colour sloping shell.
 // The fixed front and original opening rear window meet at the seam.
 twin(()=>grid(g,range(pick(28,20,11,6),u=>{const q=t.screen(2,u,.998),d=q[2]-G.z0,outer=Math.min(.871,t.ctx.B(d).w-.06);return range(pick(14,10,6,4),v=>{const x=mix(q[0]-.004,outer,v),p=bonnet(d,x,.006),y=mix(q[1]+.003,p[1],smooth(v));return[x,y,p[2]];});}),paint,PAINT,true));
 // Clear plastic US period rear/front/side windows.
 for(let i=0;i<g.v.length;i+=STRIDE)if(g.v[i+9]===K.GLASS){const c=lin('#c1c6bd');for(let j=0;j<3;j++)g.v[i+6+j]=c[j];g.v[i+11]=.95;}
 t.ctx.frame=g.i.length;box(0,.211,2.15,1.46,.033,3.89,cast,M);
 for(const [d,r] of [[pr.F,G.rF],[pr.F+pr.WB,G.rR]])rod([[-.68,r,d],[.68,r,d]],.030,cast,M,pick(10,8,6,4));
 engineBlock(t,3.15,.69,'flat12');wheels(t);
}});
function rearOpen(spec){return(kit,api)=>(ctx,parts)=>{
 const {S,G,g,dz}=ctx,r=G.rR,{L,E,F,WB}=spec,Z=F+WB,cut=[[0,0,-1,-E],[0,-1,0,-S.floor(E)]],hinge=[7,0,.34,L-.14];
 api.carve(ctx,[
  {pick:([x,y,d],i)=>i<parts.cabin&&Math.abs(x)<.75&&y<S.floor(d)+.016&&d>E-.02&&d<L-.12},
  {pick:(c,i)=>(i<parts.interior||i>=parts.features&&i<ctx.frame)&&!(i>=parts.features&&(c[1]<S.floor(E)+.03||Math.hypot(c[1]-r,c[2]-Z)<.14&&Math.abs(c[0])<.69)),cut,hinge,back:(row,i)=>i<parts.cabin&&row[12]>.84&&ctx.paint.every((c,j)=>Math.abs(row[6+j]-c)<1e-5)?[.012,cast,kit.METAL]:null}
 ],kit);
 const {box,rod,form}=api.tools(ctx),{grid,range}=kit,m=kit.METAL;
 box(0,S.floor(E)+.026,3.43,1.32,.042,1.60,cast,m);box(0,.365,E+.035,1.08,.20,.055,cast,m);
 // The original exposed zinc chassis has low ribs, not a tall fabricated bulkhead.
 for(const side of [-1,1]){rod([[side*.48,.30,E+.08],[side*.48,.38,E+.52],[side*.47,.44,Z-.16]],.027,cast,m,8);}
 kit.pair(g,()=>{const R=G.rR+.026;grid(g,range(18,u=>{const q=mix(-Math.PI/2,Math.PI/2,u),d=Z+R*Math.sin(q),y=G.rR+R*Math.cos(q);return[[.42,y,dz(d)],[.61,y,dz(d)]]}),cast,m,true);rod([[.38,.34,E+.16],[.45,.35,L-.20]],.029,cast,m,10);});
 form(0,[[3.49,.17,.35,.53],[3.67,.21,.35,.58],[3.94,.21,.35,.56],[L-.17,.13,.34,.48]],cast,m,{seg:16,e:3.1});rod([[-.70,.34,L-.14],[.70,.34,L-.14]],.031,cast,m,10);
};}
export const pack={shapes:{...fBody.shapes,...pBody.shapes},wheels:{...fBody.wheels,...pBody.wheels},features:kit=>({...fBody.features(kit),...pBody.features(kit)}),openers:(kit,api)=>({[fer]:rearOpen(fern)(kit,api),[por]:rearOpen(pr)(kit,api)})};
